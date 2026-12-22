# Trace

Recorded 2,595 events over 7.59s.

| Category                 |      % |   Time | Count |
| ------------------------ | -----: | -----: | ----: |
| Garbage collection pause | 153.7% | 11.67s |   672 |
| Garbage collection       |  59.7% |  4.53s |   603 |
| Other                    |   0.4% | 29.3ms | 1,320 |

Threads run concurrently, so percentages can sum to more than 100%.

## Threads

Threads with the most time in spans.

|     % |    Time | Count | Thread                     |
| ----: | ------: | ----: | -------------------------- |
| 32.7% |   2.48s |    77 | `ForkJoinPool-1-worker-1`  |
| 14.9% |   1.13s |    39 | `ForkJoinPool-1-worker-10` |
| 14.2% |   1.08s |    39 | `ForkJoinPool-1-worker-6`  |
| 14.1% |   1.07s |    40 | `ForkJoinPool-1-worker-8`  |
| 13.5% |   1.02s |    36 | `ForkJoinPool-1-worker-3`  |
| 12.9% | 977.7ms |    38 | `ForkJoinPool-1-worker-4`  |
| 12.7% | 962.8ms |    35 | `ForkJoinPool-1-worker-9`  |
| 11.9% | 900.7ms |    35 | `ForkJoinPool-1-worker-7`  |
| 10.9% | 824.9ms |    34 | `ForkJoinPool-1-worker-5`  |
| 10.0% | 760.9ms |    30 | `ForkJoinPool-1-worker-2`  |
|  3.2% | 245.4ms |     5 | `ForkJoinPool-1-worker-12` |
|  2.7% | 202.6ms |     5 | `ForkJoinPool-1-worker-11` |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|      % |    Time | Count |   Mean |     Max | Span                                       |
| -----: | ------: | ----: | -----: | ------: | ------------------------------------------ |
| 153.6% |  11.66s |   413 | 28.2ms | 135.6ms | `Allocation Stall`                         |
|  49.8% |   3.78s |    86 | 44.0ms | 131.9ms | `Concurrent Mark`                          |
|   4.0% | 303.3ms |    86 |  3.5ms |  32.3ms | `Concurrent Relocate`                      |
|   3.0% | 228.4ms |    86 |  2.7ms |  10.8ms | `Concurrent Select Relocation Set`         |
|   2.9% | 221.6ms |    86 |  2.6ms |  18.1ms | `Concurrent Process Non-Strong References` |
|   0.2% |  17.8ms |   264 |  0.1ms |   2.9ms | `Reaching safepoint`                       |
|   0.1% |   7.4ms |   264 | 27.9µs |   0.8ms | `At safepoint`                             |
|  <0.1% |   2.9ms |   264 | 10.9µs |   1.4ms | `Safepoint cleanup`                        |
|  <0.1% |   2.2ms |    87 | 25.4µs |   0.1ms | `Pause Mark Start`                         |
|  <0.1% |   1.2ms |   264 |  4.6µs |   0.1ms | `Leaving safepoint`                        |
|  <0.1% |   0.9ms |    86 |  9.9µs |  23.0µs | `Pause Mark End`                           |
|  <0.1% |   0.6ms |    86 |  6.6µs |  43.0µs | `Pause Relocate Start`                     |
|  <0.1% |   0.2ms |    86 |  2.4µs |  30.0µs | `Concurrent Reset Relocation Set`          |
|  <0.1% |  32.0µs |    86 |  0.4µs |   2.0µs | `Concurrent Mark Free`                     |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection pause

|      % |   Time | Count |   Mean |     Max | Span                   |
| -----: | -----: | ----: | -----: | ------: | ---------------------- |
| 153.6% | 11.66s |   413 | 28.2ms | 135.6ms | `Allocation Stall`     |
|  <0.1% |  2.2ms |    87 | 25.4µs |   0.1ms | `Pause Mark Start`     |
|  <0.1% |  0.9ms |    86 |  9.9µs |  23.0µs | `Pause Mark End`       |
|  <0.1% |  0.6ms |    86 |  6.6µs |  43.0µs | `Pause Relocate Start` |

##### Garbage collection

|     % |    Time | Count |   Mean |     Max | Span                                       |
| ----: | ------: | ----: | -----: | ------: | ------------------------------------------ |
| 49.8% |   3.78s |    86 | 44.0ms | 131.9ms | `Concurrent Mark`                          |
|  4.0% | 303.3ms |    86 |  3.5ms |  32.3ms | `Concurrent Relocate`                      |
|  3.0% | 228.4ms |    86 |  2.7ms |  10.8ms | `Concurrent Select Relocation Set`         |
|  2.9% | 221.6ms |    86 |  2.6ms |  18.1ms | `Concurrent Process Non-Strong References` |
| <0.1% |   0.2ms |    86 |  2.4µs |  30.0µs | `Concurrent Reset Relocation Set`          |
| <0.1% |  32.0µs |    86 |  0.4µs |   2.0µs | `Concurrent Mark Free`                     |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `Concurrent Mark`

|      % |  Time | Count |   Mean |     Max | Parent               |
| -----: | ----: | ----: | -----: | ------: | -------------------- |
| 100.0% | 3.78s |    86 | 44.0ms | 131.9ms | `Garbage Collection` |

##### `Concurrent Relocate`

|      % |    Time | Count |  Mean |    Max | Parent               |
| -----: | ------: | ----: | ----: | -----: | -------------------- |
| 100.0% | 303.3ms |    86 | 3.5ms | 32.3ms | `Garbage Collection` |

##### `Concurrent Select Relocation Set`

|      % |    Time | Count |  Mean |    Max | Parent               |
| -----: | ------: | ----: | ----: | -----: | -------------------- |
| 100.0% | 228.4ms |    86 | 2.7ms | 10.8ms | `Garbage Collection` |

##### `Concurrent Process Non-Strong References`

|      % |    Time | Count |  Mean |    Max | Parent               |
| -----: | ------: | ----: | ----: | -----: | -------------------- |
| 100.0% | 221.6ms |    86 | 2.6ms | 18.1ms | `Garbage Collection` |

##### `Reaching safepoint`

|      % |   Time | Count |  Mean |   Max | Parent      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 17.8ms |   264 | 0.1ms | 2.9ms | `Safepoint` |

##### `At safepoint`

|      % |  Time | Count |   Mean |   Max | Parent      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 7.4ms |   264 | 27.9µs | 0.8ms | `Safepoint` |

##### `Safepoint cleanup`

|      % |  Time | Count |   Mean |   Max | Parent      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 2.9ms |   264 | 10.9µs | 1.4ms | `Safepoint` |

##### `Pause Mark Start`

|      % |  Time | Count |   Mean |   Max | Parent         |
| -----: | ----: | ----: | -----: | ----: | -------------- |
| 100.0% | 2.2ms |    87 | 25.4µs | 0.1ms | `At safepoint` |

##### `Leaving safepoint`

|      % |  Time | Count |  Mean |   Max | Parent      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 1.2ms |   264 | 4.6µs | 0.1ms | `Safepoint` |

##### `Pause Mark End`

|      % |  Time | Count |  Mean |    Max | Parent         |
| -----: | ----: | ----: | ----: | -----: | -------------- |
| 100.0% | 0.9ms |    86 | 9.9µs | 23.0µs | `At safepoint` |

##### `Pause Relocate Start`

|      % |  Time | Count |  Mean |    Max | Parent         |
| -----: | ----: | ----: | ----: | -----: | -------------- |
| 100.0% | 0.6ms |    86 | 6.6µs | 43.0µs | `At safepoint` |

##### `Concurrent Reset Relocation Set`

|      % |  Time | Count |  Mean |    Max | Parent               |
| -----: | ----: | ----: | ----: | -----: | -------------------- |
| 100.0% | 0.2ms |    86 | 2.4µs | 30.0µs | `Garbage Collection` |

##### `Concurrent Mark Free`

|      % |   Time | Count |  Mean |   Max | Parent               |
| -----: | -----: | ----: | ----: | ----: | -------------------- |
| 100.0% | 32.0µs |    86 | 0.4µs | 2.0µs | `Garbage Collection` |

### Total time

Thread spans with the most time, including child spans.

|      % |    Time | Count |   Mean |     Max | Span                                       |
| -----: | ------: | ----: | -----: | ------: | ------------------------------------------ |
| 153.6% |  11.66s |   413 | 28.2ms | 135.6ms | `Allocation Stall`                         |
|  49.8% |   3.78s |    86 | 44.0ms | 131.9ms | `Concurrent Mark`                          |
|   4.0% | 303.3ms |    86 |  3.5ms |  32.3ms | `Concurrent Relocate`                      |
|   3.0% | 228.4ms |    86 |  2.7ms |  10.8ms | `Concurrent Select Relocation Set`         |
|   2.9% | 221.6ms |    86 |  2.6ms |  18.1ms | `Concurrent Process Non-Strong References` |
|   0.4% |  32.9ms |   264 |  0.1ms |   3.1ms | `Safepoint`                                |
|   0.2% |  17.8ms |   264 |  0.1ms |   2.9ms | `Reaching safepoint`                       |
|   0.1% |  11.0ms |   264 | 41.6µs |   0.8ms | `At safepoint`                             |
|  <0.1% |   2.9ms |   264 | 10.9µs |   1.4ms | `Safepoint cleanup`                        |
|  <0.1% |   2.2ms |    87 | 25.4µs |   0.1ms | `Pause Mark Start`                         |
|  <0.1% |   1.2ms |   264 |  4.6µs |   0.1ms | `Leaving safepoint`                        |
|  <0.1% |   0.9ms |    86 |  9.9µs |  23.0µs | `Pause Mark End`                           |
|  <0.1% |   0.6ms |    86 |  6.6µs |  43.0µs | `Pause Relocate Start`                     |
|  <0.1% |   0.2ms |    86 |  2.4µs |  30.0µs | `Concurrent Reset Relocation Set`          |
|  <0.1% |  32.0µs |    86 |  0.4µs |   2.0µs | `Concurrent Mark Free`                     |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection pause

|      % |   Time | Count |   Mean |     Max | Span                   |
| -----: | -----: | ----: | -----: | ------: | ---------------------- |
| 153.6% | 11.66s |   413 | 28.2ms | 135.6ms | `Allocation Stall`     |
|  <0.1% |  2.2ms |    87 | 25.4µs |   0.1ms | `Pause Mark Start`     |
|  <0.1% |  0.9ms |    86 |  9.9µs |  23.0µs | `Pause Mark End`       |
|  <0.1% |  0.6ms |    86 |  6.6µs |  43.0µs | `Pause Relocate Start` |

##### Garbage collection

|     % |    Time | Count |   Mean |     Max | Span                                       |
| ----: | ------: | ----: | -----: | ------: | ------------------------------------------ |
| 49.8% |   3.78s |    86 | 44.0ms | 131.9ms | `Concurrent Mark`                          |
|  4.0% | 303.3ms |    86 |  3.5ms |  32.3ms | `Concurrent Relocate`                      |
|  3.0% | 228.4ms |    86 |  2.7ms |  10.8ms | `Concurrent Select Relocation Set`         |
|  2.9% | 221.6ms |    86 |  2.6ms |  18.1ms | `Concurrent Process Non-Strong References` |
| <0.1% |   0.2ms |    86 |  2.4µs |  30.0µs | `Concurrent Reset Relocation Set`          |
| <0.1% |  32.0µs |    86 |  0.4µs |   2.0µs | `Concurrent Mark Free`                     |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `Safepoint`

|     % |   Time | Count |  Mean |   Max | Attribute   | Value                            |
| ----: | -----: | ----: | ----: | ----: | ----------- | -------------------------------- |
| 49.0% | 16.1ms |    87 | 0.2ms | 3.1ms | `operation` | `XMarkStart`                     |
| 31.1% | 10.2ms |    86 | 0.1ms | 1.0ms | `operation` | `XRelocateStart`                 |
| 13.4% |  4.4ms |    86 | 0.1ms | 0.3ms | `operation` | `XMarkEnd`                       |
|  6.1% |  2.0ms |     3 | 0.7ms | 1.8ms | `operation` | `CleanClassLoaderDataMetaspaces` |
|  0.4% |  0.1ms |     2 | 0.1ms | 0.1ms | `operation` | `ICBufferFull`                   |

#### Threads

Threads with the largest contribution to each span's total time.

##### `Allocation Stall`

|     % |  Time | Count |   Mean |     Max | Thread                     |
| ----: | ----: | ----: | -----: | ------: | -------------------------- |
| 21.3% | 2.48s |    77 | 32.2ms | 135.6ms | `ForkJoinPool-1-worker-1`  |
|  9.7% | 1.13s |    39 | 28.9ms |  97.1ms | `ForkJoinPool-1-worker-10` |
|  9.3% | 1.08s |    39 | 27.7ms |  86.7ms | `ForkJoinPool-1-worker-6`  |
|  9.2% | 1.07s |    40 | 26.8ms |  67.4ms | `ForkJoinPool-1-worker-8`  |
|  8.8% | 1.02s |    36 | 28.5ms |  96.9ms | `ForkJoinPool-1-worker-3`  |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `Concurrent Mark`

|      % |  Time | Count |   Mean |     Max | Parent               |
| -----: | ----: | ----: | -----: | ------: | -------------------- |
| 100.0% | 3.78s |    86 | 44.0ms | 131.9ms | `Garbage Collection` |

##### `Concurrent Relocate`

|      % |    Time | Count |  Mean |    Max | Parent               |
| -----: | ------: | ----: | ----: | -----: | -------------------- |
| 100.0% | 303.3ms |    86 | 3.5ms | 32.3ms | `Garbage Collection` |

##### `Concurrent Select Relocation Set`

|      % |    Time | Count |  Mean |    Max | Parent               |
| -----: | ------: | ----: | ----: | -----: | -------------------- |
| 100.0% | 228.4ms |    86 | 2.7ms | 10.8ms | `Garbage Collection` |

##### `Concurrent Process Non-Strong References`

|      % |    Time | Count |  Mean |    Max | Parent               |
| -----: | ------: | ----: | ----: | -----: | -------------------- |
| 100.0% | 221.6ms |    86 | 2.6ms | 18.1ms | `Garbage Collection` |

##### `Reaching safepoint`

|      % |   Time | Count |  Mean |   Max | Parent      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 17.8ms |   264 | 0.1ms | 2.9ms | `Safepoint` |

##### `At safepoint`

|      % |   Time | Count |   Mean |   Max | Parent      |
| -----: | -----: | ----: | -----: | ----: | ----------- |
| 100.0% | 11.0ms |   264 | 41.6µs | 0.8ms | `Safepoint` |

##### `Safepoint cleanup`

|      % |  Time | Count |   Mean |   Max | Parent      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 2.9ms |   264 | 10.9µs | 1.4ms | `Safepoint` |

##### `Pause Mark Start`

|      % |  Time | Count |   Mean |   Max | Parent         |
| -----: | ----: | ----: | -----: | ----: | -------------- |
| 100.0% | 2.2ms |    87 | 25.4µs | 0.1ms | `At safepoint` |

##### `Leaving safepoint`

|      % |  Time | Count |  Mean |   Max | Parent      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 1.2ms |   264 | 4.6µs | 0.1ms | `Safepoint` |

##### `Pause Mark End`

|      % |  Time | Count |  Mean |    Max | Parent         |
| -----: | ----: | ----: | ----: | -----: | -------------- |
| 100.0% | 0.9ms |    86 | 9.9µs | 23.0µs | `At safepoint` |

##### `Pause Relocate Start`

|      % |  Time | Count |  Mean |    Max | Parent         |
| -----: | ----: | ----: | ----: | -----: | -------------- |
| 100.0% | 0.6ms |    86 | 6.6µs | 43.0µs | `At safepoint` |

##### `Concurrent Reset Relocation Set`

|      % |  Time | Count |  Mean |    Max | Parent               |
| -----: | ----: | ----: | ----: | -----: | -------------------- |
| 100.0% | 0.2ms |    86 | 2.4µs | 30.0µs | `Garbage Collection` |

##### `Concurrent Mark Free`

|      % |   Time | Count |  Mean |   Max | Parent               |
| -----: | -----: | ----: | ----: | ----: | -------------------- |
| 100.0% | 32.0µs |    86 | 0.4µs | 2.0µs | `Garbage Collection` |

#### Children

Child spans with the largest contribution to each span's total time.

##### `Safepoint`

|     % |   Time | Count |   Mean |   Max | Child                |
| ----: | -----: | ----: | -----: | ----: | -------------------- |
| 54.2% | 17.8ms |   264 |  0.1ms | 2.9ms | `Reaching safepoint` |
| 33.4% | 11.0ms |   264 | 41.6µs | 0.8ms | `At safepoint`       |
|  8.8% |  2.9ms |   264 | 10.9µs | 1.4ms | `Safepoint cleanup`  |
|  3.7% |  1.2ms |   264 |  4.6µs | 0.1ms | `Leaving safepoint`  |

##### `At safepoint`

|     % |  Time | Count |   Mean |    Max | Child                  |
| ----: | ----: | ----: | -----: | -----: | ---------------------- |
| 20.1% | 2.2ms |    87 | 25.4µs |  0.1ms | `Pause Mark Start`     |
|  7.8% | 0.9ms |    86 |  9.9µs | 23.0µs | `Pause Mark End`       |
|  5.1% | 0.6ms |    86 |  6.6µs | 43.0µs | `Pause Relocate Start` |

#### Longest instances

Instances of each span with the most time.

##### `Allocation Stall`

|    % |    Time | Start | Thread                     |
| ---: | ------: | ----: | -------------------------- |
| 1.2% | 135.6ms | 5.10s | `ForkJoinPool-1-worker-1`  |
| 0.9% | 105.9ms | 6.05s | `ForkJoinPool-1-worker-1`  |
| 0.8% |  98.3ms | 6.83s | `ForkJoinPool-1-worker-9`  |
| 0.8% |  97.1ms | 6.83s | `ForkJoinPool-1-worker-10` |
| 0.8% |  96.9ms | 6.83s | `ForkJoinPool-1-worker-5`  |

##### `Concurrent Mark`

|    % |    Time | Start |
| ---: | ------: | ----: |
| 3.5% | 131.9ms | 6.02s |
| 3.2% | 122.9ms | 5.11s |
| 2.7% | 101.2ms | 6.82s |
| 2.4% |  90.8ms | 6.32s |
| 2.2% |  82.3ms | 5.81s |

##### `Concurrent Relocate`

|     % |   Time |   Start |
| ----: | -----: | ------: |
| 10.6% | 32.3ms | 602.7ms |
|  8.1% | 24.5ms | 811.5ms |
|  5.5% | 16.7ms |   6.68s |
|  5.1% | 15.4ms |   6.00s |
|  4.2% | 12.7ms |   6.78s |

##### `Concurrent Select Relocation Set`

|    % |   Time |   Start |
| ---: | -----: | ------: |
| 4.7% | 10.8ms |   1.02s |
| 3.9% |  8.9ms |   6.16s |
| 3.5% |  8.0ms |   7.16s |
| 3.1% |  7.1ms | 595.9ms |
| 3.1% |  7.1ms |   1.71s |

##### `Concurrent Process Non-Strong References`

|    % |   Time |   Start |
| ---: | -----: | ------: |
| 8.2% | 18.1ms |   6.41s |
| 7.3% | 16.1ms |   6.27s |
| 5.9% | 13.0ms | 583.0ms |
| 4.3% |  9.6ms |   5.79s |
| 4.0% |  8.8ms |   3.07s |

##### `Safepoint`

|    % |  Time |   Start | Attributes                                 |
| ---: | ----: | ------: | ------------------------------------------ |
| 9.3% | 3.1ms | 891.9ms | `operation=XMarkStart`                     |
| 8.1% | 2.7ms |   5.42s | `operation=XMarkStart`                     |
| 5.6% | 1.8ms | 598.2ms | `operation=CleanClassLoaderDataMetaspaces` |
| 2.9% | 1.0ms |   4.54s | `operation=XRelocateStart`                 |
| 2.8% | 0.9ms |   7.51s | `operation=XMarkStart`                     |

##### `Reaching safepoint`

|     % |  Time |   Start |
| ----: | ----: | ------: |
| 16.5% | 2.9ms | 891.9ms |
| 14.2% | 2.5ms |   5.42s |
|  4.6% | 0.8ms |   7.51s |
|  4.4% | 0.8ms |   6.43s |
|  3.0% | 0.5ms |   1.20s |

##### `At safepoint`

|    % |  Time |   Start |
| ---: | ----: | ------: |
| 7.4% | 0.8ms |   4.54s |
| 3.8% | 0.4ms | 599.6ms |
| 1.4% | 0.2ms |   7.05s |
| 1.2% | 0.1ms |   5.11s |
| 1.1% | 0.1ms |   5.92s |

##### `Safepoint cleanup`

|     % |  Time |   Start |
| ----: | ----: | ------: |
| 48.9% | 1.4ms | 598.2ms |
|  3.4% | 0.1ms | 522.9ms |
|  2.2% | 0.1ms | 174.9ms |
|  2.1% | 0.1ms | 794.9ms |
|  2.1% | 0.1ms | 319.9ms |

##### `Pause Mark Start`

|    % |  Time | Start |
| ---: | ----: | ----: |
| 4.6% | 0.1ms | 5.11s |
| 4.0% | 0.1ms | 5.62s |
| 3.8% | 0.1ms | 4.68s |
| 3.8% | 0.1ms | 5.51s |
| 3.8% | 0.1ms | 5.92s |

##### `Leaving safepoint`

|    % |   Time |   Start |
| ---: | -----: | ------: |
| 5.0% |  0.1ms |   5.92s |
| 2.9% | 35.3µs |   6.28s |
| 2.3% | 27.8µs |   2.01s |
| 2.2% | 26.9µs | 923.0ms |
| 2.0% | 24.3µs |   1.20s |

##### `Pause Mark End`

|    % |   Time | Start |
| ---: | -----: | ----: |
| 2.7% | 23.0µs | 5.23s |
| 2.1% | 18.0µs | 5.59s |
| 2.0% | 17.0µs | 5.99s |
| 2.0% | 17.0µs | 6.41s |
| 2.0% | 17.0µs | 6.92s |

##### `Pause Relocate Start`

|    % |   Time | Start |
| ---: | -----: | ----: |
| 7.6% | 43.0µs | 7.06s |
| 2.0% | 11.0µs | 1.20s |
| 1.8% | 10.0µs | 4.94s |
| 1.8% | 10.0µs | 5.34s |
| 1.8% | 10.0µs | 5.91s |

##### `Concurrent Reset Relocation Set`

|     % |   Time |   Start |
| ----: | -----: | ------: |
| 14.6% | 30.0µs | 693.0ms |
|  2.9% |  6.0µs |   7.28s |
|  2.4% |  5.0µs |   1.02s |
|  2.4% |  5.0µs |   5.80s |
|  2.4% |  5.0µs |   6.42s |

##### `Concurrent Mark Free`

|    % |  Time |   Start |
| ---: | ----: | ------: |
| 6.3% | 2.0µs |   1.12s |
| 3.1% | 1.0µs | 582.0ms |
| 3.1% | 1.0µs |   1.02s |
| 3.1% | 1.0µs |   1.20s |
| 3.1% | 1.0µs |   1.39s |

### Count

Thread spans with the most occurrences recorded.

|     % | Count | Span                                       |
| ----: | ----: | ------------------------------------------ |
| 16.5% |   413 | `Allocation Stall`                         |
| 10.5% |   264 | `At safepoint`                             |
| 10.5% |   264 | `Leaving safepoint`                        |
| 10.5% |   264 | `Reaching safepoint`                       |
| 10.5% |   264 | `Safepoint`                                |
| 10.5% |   264 | `Safepoint cleanup`                        |
|  3.5% |    87 | `Pause Mark Start`                         |
|  3.4% |    86 | `Concurrent Mark`                          |
|  3.4% |    86 | `Concurrent Mark Free`                     |
|  3.4% |    86 | `Concurrent Process Non-Strong References` |
|  3.4% |    86 | `Concurrent Relocate`                      |
|  3.4% |    86 | `Concurrent Reset Relocation Set`          |
|  3.4% |    86 | `Concurrent Select Relocation Set`         |
|  3.4% |    86 | `Pause Mark End`                           |
|  3.4% |    86 | `Pause Relocate Start`                     |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection pause

|     % | Count | Span                   |
| ----: | ----: | ---------------------- |
| 16.5% |   413 | `Allocation Stall`     |
|  3.5% |    87 | `Pause Mark Start`     |
|  3.4% |    86 | `Pause Mark End`       |
|  3.4% |    86 | `Pause Relocate Start` |

##### Garbage collection

|    % | Count | Span                                       |
| ---: | ----: | ------------------------------------------ |
| 3.4% |    86 | `Concurrent Mark`                          |
| 3.4% |    86 | `Concurrent Mark Free`                     |
| 3.4% |    86 | `Concurrent Process Non-Strong References` |
| 3.4% |    86 | `Concurrent Relocate`                      |
| 3.4% |    86 | `Concurrent Reset Relocation Set`          |
| 3.4% |    86 | `Concurrent Select Relocation Set`         |

## Longest async spans

Spans of operations that stay pending while threads do other work. Async spans overlap one another, so their times can sum to more than the trace's duration.

### Elapsed time

Async spans with the most time elapsed from start to end.

|  Time | Count |   Mean |     Max | Span                 |
| ----: | ----: | -----: | ------: | -------------------- |
| 4.81s |    87 | 55.3ms | 147.0ms | `Garbage Collection` |

#### Attribute values

Attribute values with the largest contribution to each span's elapsed time.

##### `Garbage Collection`

|     % |    Time | Count |   Mean |     Max | Attribute | Value              |
| ----: | ------: | ----: | -----: | ------: | --------- | ------------------ |
| 72.5% |   3.49s |    66 | 52.8ms | 147.0ms | `cause`   | `Allocation Stall` |
| 20.2% | 973.0ms |    17 | 57.2ms | 119.0ms | `cause`   | `Allocation Rate`  |
|  6.0% | 290.0ms |     3 | 96.7ms | 114.0ms | `cause`   | `Warmup`           |
|  1.2% |  60.0ms |     1 | 60.0ms |  60.0ms | `cause`   | `System.gc()`      |
|  1.6% |  76.0ms |     1 | 76.0ms |  76.0ms | `outcome` | `aborted`          |

#### Attribute amounts

Attribute amounts with the largest contribution to each span's elapsed time.

##### `Garbage Collection`

|     % |  Time | Count | Attribute   |    Total |    Mean |     Max |
| ----: | ----: | ----: | ----------- | -------: | ------: | ------: |
| 98.4% | 4.73s |    86 | `reclaimed` | 14.1 GiB | 168 MiB | 280 MiB |

#### Children

Child spans with the largest contribution to each span's elapsed time.

##### `Garbage Collection`

|     % |    Time | Count |   Mean |     Max | Child                                      |
| ----: | ------: | ----: | -----: | ------: | ------------------------------------------ |
| 78.6% |   3.78s |    86 | 44.0ms | 131.9ms | `Concurrent Mark`                          |
|  6.3% | 303.3ms |    86 |  3.5ms |  32.3ms | `Concurrent Relocate`                      |
|  4.7% | 228.4ms |    86 |  2.7ms |  10.8ms | `Concurrent Select Relocation Set`         |
|  4.6% | 221.6ms |    86 |  2.6ms |  18.1ms | `Concurrent Process Non-Strong References` |
| <0.1% |   0.2ms |    86 |  2.4µs |  30.0µs | `Concurrent Reset Relocation Set`          |

#### Longest instances

Instances of each span with the most time.

##### `Garbage Collection`

|    % |    Time |   Start | Attributes                                  |
| ---: | ------: | ------: | ------------------------------------------- |
| 3.1% | 147.0ms |   6.02s | `cause=Allocation Stall, reclaimed=40 MiB`  |
| 2.8% | 135.0ms |   5.10s | `cause=Allocation Stall, reclaimed=276 MiB` |
| 2.5% | 119.0ms |   6.31s | `cause=Allocation Rate, reclaimed=0 B`      |
| 2.4% | 114.0ms | 723.0ms | `cause=Warmup, reclaimed=0 B`               |
| 2.3% | 113.0ms | 522.0ms | `cause=Warmup, reclaimed=166 MiB`           |

### Count

Async spans with the most occurrences recorded.

|      % | Count | Span                 |
| -----: | ----: | -------------------- |
| 100.0% |    87 | `Garbage Collection` |

## Gauges

Gauges with the most readings. Means are weighted by how long each level lasted.

| Gauge                             | Readings |                Min |    Mean |                Max |   First |    Last | Trend                  |
| --------------------------------- | -------: | -----------------: | ------: | -----------------: | ------: | ------: | ---------------------- |
| `Heap used after collection`      |       86 | 100 MiB at 696.0ms | 191 MiB |   392 MiB at 2.78s | 106 MiB | 174 MiB | `·▁▃█▇▇▆████▅▆█▆▆▅▄▂▄` |
| `Heap used before collection`     |       86 | 106 MiB at 636.0ms | 329 MiB | 400 MiB at 892.0ms | 272 MiB | 342 MiB | `·▅████████████▇▆███▇` |
| `Metaspace used after collection` |       86 |  12 MiB at 635.0ms |  12 MiB |  12 MiB at 635.0ms |  12 MiB |  12 MiB | `·▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄` |
