# Trace

Recorded 2,762 events over 28.76s.

| Category                 |      % |     Time | Count |
| ------------------------ | -----: | -------: | ----: |
| Garbage collection pause | 223.8% | 1m 4.36s |   735 |
| Garbage collection       |  80.0% |   23.02s |   637 |
| Other                    |   1.5% |  441.9ms | 1,390 |

Threads run concurrently, so percentages can sum to more than 100%.

## Threads

Threads with the most time in spans.

|     % |   Time | Count | Thread                     |
| ----: | -----: | ----: | -------------------------- |
| 46.6% | 13.41s |    79 | `ForkJoinPool-1-worker-1`  |
| 21.9% |  6.30s |    45 | `ForkJoinPool-1-worker-8`  |
| 20.8% |  5.98s |    44 | `ForkJoinPool-1-worker-4`  |
| 20.7% |  5.95s |    44 | `ForkJoinPool-1-worker-7`  |
| 20.4% |  5.88s |    46 | `ForkJoinPool-1-worker-3`  |
| 19.6% |  5.62s |    38 | `ForkJoinPool-1-worker-6`  |
| 19.3% |  5.56s |    43 | `ForkJoinPool-1-worker-9`  |
| 18.8% |  5.40s |    41 | `ForkJoinPool-1-worker-5`  |
| 18.5% |  5.33s |    42 | `ForkJoinPool-1-worker-2`  |
| 17.1% |  4.91s |    40 | `ForkJoinPool-1-worker-10` |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|      % |     Time | Count |    Mean |     Max | Span                                       |
| -----: | -------: | ----: | ------: | ------: | ------------------------------------------ |
| 223.7% | 1m 4.32s |   458 | 140.4ms | 799.8ms | `Allocation Stall`                         |
|  63.6% |   18.30s |    91 | 201.1ms | 676.8ms | `Concurrent Mark`                          |
|   9.0% |    2.59s |    91 |  28.4ms | 192.8ms | `Concurrent Process Non-Strong References` |
|   4.3% |    1.25s |    91 |  13.7ms |  64.1ms | `Concurrent Relocate`                      |
|   3.1% |  882.2ms |    91 |   9.7ms |  46.1ms | `Concurrent Select Relocation Set`         |
|   1.3% |  380.7ms |   278 |   1.4ms |  30.2ms | `Reaching safepoint`                       |
|   0.2% |   44.7ms |   278 |   0.2ms |   6.3ms | `At safepoint`                             |
|   0.1% |   20.5ms |    91 |   0.2ms |   6.9ms | `Pause Mark Start`                         |
|  <0.1% |   12.6ms |     4 |   3.1ms |   3.4ms | `Relocation Stall`                         |
|  <0.1% |   11.1ms |   278 |  39.9µs |   8.1ms | `Safepoint cleanup`                        |
|  <0.1% |    5.4ms |   278 |  19.3µs |   2.5ms | `Leaving safepoint`                        |
|  <0.1% |    2.6ms |    91 |  28.1µs |   1.9ms | `Concurrent Reset Relocation Set`          |
|  <0.1% |    1.8ms |    91 |  19.9µs |   0.5ms | `Pause Mark End`                           |
|  <0.1% |    0.8ms |    91 |   9.0µs |   0.1ms | `Pause Relocate Start`                     |
|  <0.1% |    0.1ms |    91 |   0.8µs |   2.0µs | `Concurrent Mark Free`                     |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection pause

|      % |     Time | Count |    Mean |     Max | Span                   |
| -----: | -------: | ----: | ------: | ------: | ---------------------- |
| 223.7% | 1m 4.32s |   458 | 140.4ms | 799.8ms | `Allocation Stall`     |
|   0.1% |   20.5ms |    91 |   0.2ms |   6.9ms | `Pause Mark Start`     |
|  <0.1% |   12.6ms |     4 |   3.1ms |   3.4ms | `Relocation Stall`     |
|  <0.1% |    1.8ms |    91 |  19.9µs |   0.5ms | `Pause Mark End`       |
|  <0.1% |    0.8ms |    91 |   9.0µs |   0.1ms | `Pause Relocate Start` |

##### Garbage collection

|     % |    Time | Count |    Mean |     Max | Span                                       |
| ----: | ------: | ----: | ------: | ------: | ------------------------------------------ |
| 63.6% |  18.30s |    91 | 201.1ms | 676.8ms | `Concurrent Mark`                          |
|  9.0% |   2.59s |    91 |  28.4ms | 192.8ms | `Concurrent Process Non-Strong References` |
|  4.3% |   1.25s |    91 |  13.7ms |  64.1ms | `Concurrent Relocate`                      |
|  3.1% | 882.2ms |    91 |   9.7ms |  46.1ms | `Concurrent Select Relocation Set`         |
| <0.1% |   2.6ms |    91 |  28.1µs |   1.9ms | `Concurrent Reset Relocation Set`          |
| <0.1% |   0.1ms |    91 |   0.8µs |   2.0µs | `Concurrent Mark Free`                     |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `Concurrent Mark`

|      % |   Time | Count |    Mean |     Max | Parent               |
| -----: | -----: | ----: | ------: | ------: | -------------------- |
| 100.0% | 18.30s |    91 | 201.1ms | 676.8ms | `Garbage Collection` |

##### `Concurrent Process Non-Strong References`

|      % |  Time | Count |   Mean |     Max | Parent               |
| -----: | ----: | ----: | -----: | ------: | -------------------- |
| 100.0% | 2.59s |    91 | 28.4ms | 192.8ms | `Garbage Collection` |

##### `Concurrent Relocate`

|      % |  Time | Count |   Mean |    Max | Parent               |
| -----: | ----: | ----: | -----: | -----: | -------------------- |
| 100.0% | 1.25s |    91 | 13.7ms | 64.1ms | `Garbage Collection` |

##### `Concurrent Select Relocation Set`

|      % |    Time | Count |  Mean |    Max | Parent               |
| -----: | ------: | ----: | ----: | -----: | -------------------- |
| 100.0% | 882.2ms |    91 | 9.7ms | 46.1ms | `Garbage Collection` |

##### `Reaching safepoint`

|      % |    Time | Count |  Mean |    Max | Parent      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 380.7ms |   278 | 1.4ms | 30.2ms | `Safepoint` |

##### `At safepoint`

|      % |   Time | Count |  Mean |   Max | Parent      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 44.7ms |   278 | 0.2ms | 6.3ms | `Safepoint` |

##### `Pause Mark Start`

|      % |   Time | Count |  Mean |   Max | Parent         |
| -----: | -----: | ----: | ----: | ----: | -------------- |
| 100.0% | 20.5ms |    91 | 0.2ms | 6.9ms | `At safepoint` |

##### `Safepoint cleanup`

|      % |   Time | Count |   Mean |   Max | Parent      |
| -----: | -----: | ----: | -----: | ----: | ----------- |
| 100.0% | 11.1ms |   278 | 39.9µs | 8.1ms | `Safepoint` |

##### `Leaving safepoint`

|      % |  Time | Count |   Mean |   Max | Parent      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 5.4ms |   278 | 19.3µs | 2.5ms | `Safepoint` |

##### `Concurrent Reset Relocation Set`

|      % |  Time | Count |   Mean |   Max | Parent               |
| -----: | ----: | ----: | -----: | ----: | -------------------- |
| 100.0% | 2.6ms |    91 | 28.1µs | 1.9ms | `Garbage Collection` |

##### `Pause Mark End`

|      % |  Time | Count |   Mean |   Max | Parent         |
| -----: | ----: | ----: | -----: | ----: | -------------- |
| 100.0% | 1.8ms |    91 | 19.9µs | 0.5ms | `At safepoint` |

##### `Pause Relocate Start`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 0.8ms |    91 | 9.0µs | 0.1ms | `At safepoint` |

##### `Concurrent Mark Free`

|      % |  Time | Count |  Mean |   Max | Parent               |
| -----: | ----: | ----: | ----: | ----: | -------------------- |
| 100.0% | 0.1ms |    91 | 0.8µs | 2.0µs | `Garbage Collection` |

### Total time

Thread spans with the most time, including child spans.

|      % |     Time | Count |    Mean |     Max | Span                                       |
| -----: | -------: | ----: | ------: | ------: | ------------------------------------------ |
| 223.7% | 1m 4.32s |   458 | 140.4ms | 799.8ms | `Allocation Stall`                         |
|  63.6% |   18.30s |    91 | 201.1ms | 676.8ms | `Concurrent Mark`                          |
|   9.0% |    2.59s |    91 |  28.4ms | 192.8ms | `Concurrent Process Non-Strong References` |
|   4.3% |    1.25s |    91 |  13.7ms |  64.1ms | `Concurrent Relocate`                      |
|   3.1% |  882.2ms |    91 |   9.7ms |  46.1ms | `Concurrent Select Relocation Set`         |
|   1.6% |  465.0ms |   278 |   1.7ms |  30.8ms | `Safepoint`                                |
|   1.3% |  380.7ms |   278 |   1.4ms |  30.2ms | `Reaching safepoint`                       |
|   0.2% |   67.8ms |   278 |   0.2ms |   6.9ms | `At safepoint`                             |
|   0.1% |   20.5ms |    91 |   0.2ms |   6.9ms | `Pause Mark Start`                         |
|  <0.1% |   12.6ms |     4 |   3.1ms |   3.4ms | `Relocation Stall`                         |
|  <0.1% |   11.1ms |   278 |  39.9µs |   8.1ms | `Safepoint cleanup`                        |
|  <0.1% |    5.4ms |   278 |  19.3µs |   2.5ms | `Leaving safepoint`                        |
|  <0.1% |    2.6ms |    91 |  28.1µs |   1.9ms | `Concurrent Reset Relocation Set`          |
|  <0.1% |    1.8ms |    91 |  19.9µs |   0.5ms | `Pause Mark End`                           |
|  <0.1% |    0.8ms |    91 |   9.0µs |   0.1ms | `Pause Relocate Start`                     |
|  <0.1% |    0.1ms |    91 |   0.8µs |   2.0µs | `Concurrent Mark Free`                     |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection pause

|      % |     Time | Count |    Mean |     Max | Span                   |
| -----: | -------: | ----: | ------: | ------: | ---------------------- |
| 223.7% | 1m 4.32s |   458 | 140.4ms | 799.8ms | `Allocation Stall`     |
|   0.1% |   20.5ms |    91 |   0.2ms |   6.9ms | `Pause Mark Start`     |
|  <0.1% |   12.6ms |     4 |   3.1ms |   3.4ms | `Relocation Stall`     |
|  <0.1% |    1.8ms |    91 |  19.9µs |   0.5ms | `Pause Mark End`       |
|  <0.1% |    0.8ms |    91 |   9.0µs |   0.1ms | `Pause Relocate Start` |

##### Garbage collection

|     % |    Time | Count |    Mean |     Max | Span                                       |
| ----: | ------: | ----: | ------: | ------: | ------------------------------------------ |
| 63.6% |  18.30s |    91 | 201.1ms | 676.8ms | `Concurrent Mark`                          |
|  9.0% |   2.59s |    91 |  28.4ms | 192.8ms | `Concurrent Process Non-Strong References` |
|  4.3% |   1.25s |    91 |  13.7ms |  64.1ms | `Concurrent Relocate`                      |
|  3.1% | 882.2ms |    91 |   9.7ms |  46.1ms | `Concurrent Select Relocation Set`         |
| <0.1% |   2.6ms |    91 |  28.1µs |   1.9ms | `Concurrent Reset Relocation Set`          |
| <0.1% |   0.1ms |    91 |   0.8µs |   2.0µs | `Concurrent Mark Free`                     |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `Safepoint`

|     % |    Time | Count |  Mean |    Max | Attribute   | Value                            |
| ----: | ------: | ----: | ----: | -----: | ----------- | -------------------------------- |
| 62.7% | 291.4ms |    91 | 3.2ms | 30.8ms | `operation` | `XMarkStart`                     |
| 29.2% | 136.0ms |    91 | 1.5ms | 25.7ms | `operation` | `XRelocateStart`                 |
|  4.8% |  22.4ms |     3 | 7.5ms | 16.5ms | `operation` | `CleanClassLoaderDataMetaspaces` |
|  3.3% |  15.2ms |    91 | 0.2ms |  2.8ms | `operation` | `XMarkEnd`                       |
| <0.1% |   0.1ms |     2 | 0.1ms |  0.1ms | `operation` | `ICBufferFull`                   |

#### Threads

Threads with the largest contribution to each span's total time.

##### `Allocation Stall`

|     % |   Time | Count |    Mean |     Max | Thread                    |
| ----: | -----: | ----: | ------: | ------: | ------------------------- |
| 20.9% | 13.41s |    79 | 169.8ms | 799.8ms | `ForkJoinPool-1-worker-1` |
|  9.8% |  6.30s |    44 | 143.2ms | 394.8ms | `ForkJoinPool-1-worker-8` |
|  9.3% |  5.97s |    43 | 138.9ms | 395.2ms | `ForkJoinPool-1-worker-4` |
|  9.2% |  5.95s |    43 | 138.3ms | 452.5ms | `ForkJoinPool-1-worker-7` |
|  9.1% |  5.88s |    46 | 127.7ms | 449.6ms | `ForkJoinPool-1-worker-3` |

##### `Relocation Stall`

|     % |  Time | Count |  Mean |   Max | Thread                    |
| ----: | ----: | ----: | ----: | ----: | ------------------------- |
| 27.0% | 3.4ms |     1 | 3.4ms | 3.4ms | `ForkJoinPool-1-worker-4` |
| 27.0% | 3.4ms |     1 | 3.4ms | 3.4ms | `ForkJoinPool-1-worker-7` |
| 26.0% | 3.3ms |     1 | 3.3ms | 3.3ms | `ForkJoinPool-1-worker-8` |
| 20.1% | 2.5ms |     1 | 2.5ms | 2.5ms | `ForkJoinPool-1-worker-9` |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `Concurrent Mark`

|      % |   Time | Count |    Mean |     Max | Parent               |
| -----: | -----: | ----: | ------: | ------: | -------------------- |
| 100.0% | 18.30s |    91 | 201.1ms | 676.8ms | `Garbage Collection` |

##### `Concurrent Process Non-Strong References`

|      % |  Time | Count |   Mean |     Max | Parent               |
| -----: | ----: | ----: | -----: | ------: | -------------------- |
| 100.0% | 2.59s |    91 | 28.4ms | 192.8ms | `Garbage Collection` |

##### `Concurrent Relocate`

|      % |  Time | Count |   Mean |    Max | Parent               |
| -----: | ----: | ----: | -----: | -----: | -------------------- |
| 100.0% | 1.25s |    91 | 13.7ms | 64.1ms | `Garbage Collection` |

##### `Concurrent Select Relocation Set`

|      % |    Time | Count |  Mean |    Max | Parent               |
| -----: | ------: | ----: | ----: | -----: | -------------------- |
| 100.0% | 882.2ms |    91 | 9.7ms | 46.1ms | `Garbage Collection` |

##### `Reaching safepoint`

|      % |    Time | Count |  Mean |    Max | Parent      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 380.7ms |   278 | 1.4ms | 30.2ms | `Safepoint` |

##### `At safepoint`

|      % |   Time | Count |  Mean |   Max | Parent      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 67.8ms |   278 | 0.2ms | 6.9ms | `Safepoint` |

##### `Pause Mark Start`

|      % |   Time | Count |  Mean |   Max | Parent         |
| -----: | -----: | ----: | ----: | ----: | -------------- |
| 100.0% | 20.5ms |    91 | 0.2ms | 6.9ms | `At safepoint` |

##### `Safepoint cleanup`

|      % |   Time | Count |   Mean |   Max | Parent      |
| -----: | -----: | ----: | -----: | ----: | ----------- |
| 100.0% | 11.1ms |   278 | 39.9µs | 8.1ms | `Safepoint` |

##### `Leaving safepoint`

|      % |  Time | Count |   Mean |   Max | Parent      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 5.4ms |   278 | 19.3µs | 2.5ms | `Safepoint` |

##### `Concurrent Reset Relocation Set`

|      % |  Time | Count |   Mean |   Max | Parent               |
| -----: | ----: | ----: | -----: | ----: | -------------------- |
| 100.0% | 2.6ms |    91 | 28.1µs | 1.9ms | `Garbage Collection` |

##### `Pause Mark End`

|      % |  Time | Count |   Mean |   Max | Parent         |
| -----: | ----: | ----: | -----: | ----: | -------------- |
| 100.0% | 1.8ms |    91 | 19.9µs | 0.5ms | `At safepoint` |

##### `Pause Relocate Start`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 0.8ms |    91 | 9.0µs | 0.1ms | `At safepoint` |

##### `Concurrent Mark Free`

|      % |  Time | Count |  Mean |   Max | Parent               |
| -----: | ----: | ----: | ----: | ----: | -------------------- |
| 100.0% | 0.1ms |    91 | 0.8µs | 2.0µs | `Garbage Collection` |

#### Children

Child spans with the largest contribution to each span's total time.

##### `Safepoint`

|     % |    Time | Count |   Mean |    Max | Child                |
| ----: | ------: | ----: | -----: | -----: | -------------------- |
| 81.9% | 380.7ms |   278 |  1.4ms | 30.2ms | `Reaching safepoint` |
| 14.6% |  67.8ms |   278 |  0.2ms |  6.9ms | `At safepoint`       |
|  2.4% |  11.1ms |   278 | 39.9µs |  8.1ms | `Safepoint cleanup`  |
|  1.2% |   5.4ms |   278 | 19.3µs |  2.5ms | `Leaving safepoint`  |

##### `At safepoint`

|     % |   Time | Count |   Mean |   Max | Child                  |
| ----: | -----: | ----: | -----: | ----: | ---------------------- |
| 30.3% | 20.5ms |    91 |  0.2ms | 6.9ms | `Pause Mark Start`     |
|  2.7% |  1.8ms |    91 | 19.9µs | 0.5ms | `Pause Mark End`       |
|  1.2% |  0.8ms |    91 |  9.0µs | 0.1ms | `Pause Relocate Start` |

#### Longest instances

Instances of each span with the most time.

##### `Allocation Stall`

|    % |    Time |  Start | Thread                    |
| ---: | ------: | -----: | ------------------------- |
| 1.2% | 799.8ms | 11.02s | `ForkJoinPool-1-worker-1` |
| 0.7% | 479.2ms | 24.08s | `ForkJoinPool-1-worker-1` |
| 0.7% | 452.5ms | 11.91s | `ForkJoinPool-1-worker-7` |
| 0.7% | 449.6ms |  8.56s | `ForkJoinPool-1-worker-3` |
| 0.7% | 449.0ms |  8.56s | `ForkJoinPool-1-worker-6` |

##### `Concurrent Mark`

|    % |    Time |  Start |
| ---: | ------: | -----: |
| 3.7% | 676.8ms | 10.94s |
| 2.6% | 478.3ms | 11.85s |
| 2.5% | 466.3ms |  9.34s |
| 2.5% | 461.5ms | 12.75s |
| 2.4% | 448.2ms |  8.54s |

##### `Concurrent Process Non-Strong References`

|    % |    Time |  Start |
| ---: | ------: | -----: |
| 7.5% | 192.8ms | 11.62s |
| 4.9% | 127.0ms | 21.40s |
| 4.5% | 116.9ms | 13.97s |
| 3.4% |  89.1ms |  6.72s |
| 3.2% |  83.9ms | 10.81s |

##### `Concurrent Relocate`

|    % |   Time |  Start |
| ---: | -----: | -----: |
| 5.1% | 64.1ms |  8.48s |
| 4.0% | 49.4ms | 24.58s |
| 3.0% | 37.6ms |  1.09s |
| 3.0% | 36.9ms | 25.53s |
| 3.0% | 36.9ms |  9.86s |

##### `Concurrent Select Relocation Set`

|    % |   Time |  Start |
| ---: | -----: | -----: |
| 5.2% | 46.1ms | 10.28s |
| 4.6% | 41.0ms | 16.03s |
| 3.7% | 32.5ms | 21.52s |
| 3.3% | 28.8ms | 15.14s |
| 2.8% | 24.8ms | 18.22s |

##### `Safepoint`

|    % |   Time |  Start | Attributes                 |
| ---: | -----: | -----: | -------------------------- |
| 6.6% | 30.8ms | 19.56s | `operation=XMarkStart`     |
| 5.5% | 25.7ms | 19.47s | `operation=XRelocateStart` |
| 4.6% | 21.4ms | 23.25s | `operation=XMarkStart`     |
| 4.3% | 20.0ms |  8.24s | `operation=XMarkStart`     |
| 3.9% | 18.0ms | 22.64s | `operation=XMarkStart`     |

##### `Reaching safepoint`

|    % |   Time |  Start |
| ---: | -----: | -----: |
| 7.9% | 30.2ms | 19.56s |
| 6.7% | 25.6ms | 19.47s |
| 5.6% | 21.3ms | 23.25s |
| 5.2% | 19.9ms |  8.24s |
| 4.7% | 17.9ms | 22.64s |

##### `At safepoint`

|     % |  Time |  Start |
| ----: | ----: | -----: |
| 10.2% | 6.9ms | 17.66s |
|  9.4% | 6.4ms |  6.47s |
|  9.3% | 6.3ms | 27.26s |
|  6.5% | 4.4ms |  6.36s |
|  6.3% | 4.3ms | 18.73s |

##### `Pause Mark Start`

|     % |  Time |  Start |
| ----: | ----: | -----: |
| 33.4% | 6.9ms | 17.66s |
| 20.7% | 4.3ms |  6.47s |
| 12.5% | 2.6ms |  7.54s |
|  2.7% | 0.6ms | 21.15s |
|  2.5% | 0.5ms | 25.25s |

##### `Relocation Stall`

|     % |  Time |  Start | Thread                    |
| ----: | ----: | -----: | ------------------------- |
| 27.0% | 3.4ms | 13.22s | `ForkJoinPool-1-worker-4` |
| 27.0% | 3.4ms | 13.22s | `ForkJoinPool-1-worker-7` |
| 26.0% | 3.3ms | 13.22s | `ForkJoinPool-1-worker-8` |
| 20.1% | 2.5ms | 13.22s | `ForkJoinPool-1-worker-9` |

##### `Safepoint cleanup`

|     % |  Time |   Start |
| ----: | ----: | ------: |
| 73.0% | 8.1ms |   1.64s |
|  5.0% | 0.6ms |  25.46s |
|  0.7% | 0.1ms |   1.58s |
|  0.6% | 0.1ms | 616.9ms |
|  0.6% | 0.1ms | 884.9ms |

##### `Leaving safepoint`

|     % |  Time |  Start |
| ----: | ----: | -----: |
| 46.4% | 2.5ms | 11.85s |
| 18.8% | 1.0ms | 21.15s |
|  8.3% | 0.4ms | 21.10s |
|  1.2% | 0.1ms | 23.57s |
|  1.1% | 0.1ms |  1.15s |

##### `Concurrent Reset Relocation Set`

|     % |   Time |  Start |
| ----: | -----: | -----: |
| 75.9% |  1.9ms |  6.36s |
|  8.5% |  0.2ms | 22.61s |
|  0.8% | 21.0µs | 11.82s |
|  0.7% | 19.0µs |  1.38s |
|  0.7% | 18.0µs | 10.90s |

##### `Pause Mark End`

|     % |   Time |  Start |
| ----: | -----: | -----: |
| 26.2% |  0.5ms | 25.46s |
|  3.5% |  0.1ms | 28.50s |
|  3.3% |  0.1ms | 12.33s |
|  2.3% | 41.0µs | 16.27s |
|  2.2% | 40.0µs | 11.62s |

##### `Pause Relocate Start`

|    % |   Time |  Start |
| ---: | -----: | -----: |
| 7.3% |  0.1ms |  2.48s |
| 7.2% |  0.1ms |  9.86s |
| 2.4% | 20.0µs |  4.43s |
| 1.8% | 15.0µs |  7.68s |
| 1.7% | 14.0µs | 26.56s |

##### `Concurrent Mark Free`

|    % |  Time | Start |
| ---: | ----: | ----: |
| 2.6% | 2.0µs | 2.83s |
| 2.6% | 2.0µs | 3.95s |
| 2.6% | 2.0µs | 4.42s |
| 2.6% | 2.0µs | 4.99s |
| 2.6% | 2.0µs | 8.45s |

### Count

Thread spans with the most occurrences recorded.

|     % | Count | Span                                       |
| ----: | ----: | ------------------------------------------ |
| 17.1% |   458 | `Allocation Stall`                         |
| 10.4% |   278 | `Safepoint`                                |
| 10.4% |   278 | `Reaching safepoint`                       |
| 10.4% |   278 | `Safepoint cleanup`                        |
| 10.4% |   278 | `At safepoint`                             |
| 10.4% |   278 | `Leaving safepoint`                        |
|  3.4% |    91 | `Concurrent Mark`                          |
|  3.4% |    91 | `Concurrent Mark Free`                     |
|  3.4% |    91 | `Concurrent Process Non-Strong References` |
|  3.4% |    91 | `Concurrent Reset Relocation Set`          |
|  3.4% |    91 | `Concurrent Select Relocation Set`         |
|  3.4% |    91 | `Concurrent Relocate`                      |
|  3.4% |    91 | `Pause Mark Start`                         |
|  3.4% |    91 | `Pause Mark End`                           |
|  3.4% |    91 | `Pause Relocate Start`                     |
|  0.1% |     4 | `Relocation Stall`                         |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection pause

|     % | Count | Span                   |
| ----: | ----: | ---------------------- |
| 17.1% |   458 | `Allocation Stall`     |
|  3.4% |    91 | `Pause Mark Start`     |
|  3.4% |    91 | `Pause Mark End`       |
|  3.4% |    91 | `Pause Relocate Start` |
|  0.1% |     4 | `Relocation Stall`     |

##### Garbage collection

|    % | Count | Span                                       |
| ---: | ----: | ------------------------------------------ |
| 3.4% |    91 | `Concurrent Mark`                          |
| 3.4% |    91 | `Concurrent Mark Free`                     |
| 3.4% |    91 | `Concurrent Process Non-Strong References` |
| 3.4% |    91 | `Concurrent Reset Relocation Set`          |
| 3.4% |    91 | `Concurrent Select Relocation Set`         |
| 3.4% |    91 | `Concurrent Relocate`                      |

## Longest async spans

Spans of operations that stay pending while threads do other work. Async spans overlap one another, so their times can sum to more than the trace's duration.

### Elapsed time

Async spans with the most time elapsed from start to end.

|   Time | Count |    Mean |     Max | Span                 |
| -----: | ----: | ------: | ------: | -------------------- |
| 24.20s |    91 | 265.9ms | 882.0ms | `Garbage Collection` |

#### Attribute values

Attribute values with the largest contribution to each span's elapsed time.

##### `Garbage Collection`

|     % |    Time | Count |    Mean |     Max | Attribute | Value              |
| ----: | ------: | ----: | ------: | ------: | --------- | ------------------ |
| 84.9% |  20.54s |    75 | 273.9ms | 882.0ms | `cause`   | `Allocation Stall` |
| 12.5% |   3.02s |    12 | 251.5ms | 448.0ms | `cause`   | `Allocation Rate`  |
|  2.2% | 529.0ms |     3 | 176.3ms | 243.0ms | `cause`   | `Warmup`           |
|  0.5% | 111.0ms |     1 | 111.0ms | 111.0ms | `cause`   | `System.gc()`      |

#### Attribute amounts

Attribute amounts with the largest contribution to each span's elapsed time.

##### `Garbage Collection`

|      % |   Time | Count | Attribute   |    Total |    Mean |     Max |
| -----: | -----: | ----: | ----------- | -------: | ------: | ------: |
| 100.0% | 24.20s |    91 | `reclaimed` | 10.4 GiB | 116 MiB | 280 MiB |

#### Children

Child spans with the largest contribution to each span's elapsed time.

##### `Garbage Collection`

|     % |    Time | Count |    Mean |     Max | Child                                      |
| ----: | ------: | ----: | ------: | ------: | ------------------------------------------ |
| 75.6% |  18.30s |    91 | 201.1ms | 676.8ms | `Concurrent Mark`                          |
| 10.7% |   2.59s |    91 |  28.4ms | 192.8ms | `Concurrent Process Non-Strong References` |
|  5.1% |   1.25s |    91 |  13.7ms |  64.1ms | `Concurrent Relocate`                      |
|  3.6% | 882.2ms |    91 |   9.7ms |  46.1ms | `Concurrent Select Relocation Set`         |
| <0.1% |   2.6ms |    91 |  28.1µs |   1.9ms | `Concurrent Reset Relocation Set`          |

#### Longest instances

Instances of each span with the most time.

##### `Garbage Collection`

|    % |    Time |  Start | Attributes                                 |
| ---: | ------: | -----: | ------------------------------------------ |
| 3.6% | 882.0ms | 10.94s | `cause=Allocation Stall, reclaimed=94 MiB` |
| 2.3% | 562.0ms |  9.34s | `cause=Allocation Stall, reclaimed=0 B`    |
| 2.3% | 553.0ms | 24.08s | `cause=Allocation Stall, reclaimed=96 MiB` |
| 2.2% | 542.0ms | 11.84s | `cause=Allocation Stall, reclaimed=32 MiB` |
| 2.2% | 532.0ms | 21.65s | `cause=Allocation Stall, reclaimed=2 MiB`  |

### Count

Async spans with the most occurrences recorded.

|      % | Count | Span                 |
| -----: | ----: | -------------------- |
| 100.0% |    91 | `Garbage Collection` |

## Gauges

Gauges with the most readings. Means are weighted by how long each level lasted.

| Gauge                             | Readings |               Min |    Mean |               Max |  First |    Last | Trend                  |
| --------------------------------- | -------: | ----------------: | ------: | ----------------: | -----: | ------: | ---------------------- |
| `Metaspace used after collection` |       91 |  8 MiB at 978.0ms |  11 MiB |   11 MiB at 1.38s |  8 MiB |  11 MiB | `████████████████████` |
| `Heap used before collection`     |       91 | 86 MiB at 936.0ms | 320 MiB |  400 MiB at 1.92s | 86 MiB | 192 MiB | `▄███▆██▆██████▆█████` |
| `Heap used after collection`      |       91 | 88 MiB at 979.0ms | 231 MiB | 400 MiB at 28.42s | 88 MiB | 328 MiB | `▃▆▆▆▅▆█▆▄█▆▅▆▇▆█▅▆▆█` |
