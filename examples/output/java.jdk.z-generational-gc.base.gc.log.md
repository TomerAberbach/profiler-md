# Trace

Recorded 10,899 events over 23.02s.

| Category                 |      % |   Time | Count |
| ------------------------ | -----: | -----: | ----: |
| Garbage collection       | 116.4% | 26.78s | 3,074 |
| Other                    |  24.8% |  5.70s | 6,450 |
| Garbage collection pause |   5.5% |  1.26s | 1,375 |

Threads run concurrently, so percentages can sum to more than 100%.

## Threads

Threads with the most time in spans.

|    % |    Time | Count | Thread                     |
| ---: | ------: | ----: | -------------------------- |
| 1.1% | 261.4ms |    12 | `ForkJoinPool-1-worker-1`  |
| 0.6% | 133.5ms |     8 | `ForkJoinPool-1-worker-8`  |
| 0.6% | 133.0ms |     7 | `ForkJoinPool-1-worker-3`  |
| 0.4% | 103.3ms |     6 | `ForkJoinPool-1-worker-7`  |
| 0.4% |  99.5ms |     9 | `ForkJoinPool-1-worker-10` |
| 0.4% |  90.5ms |     7 | `ForkJoinPool-1-worker-6`  |
| 0.4% |  83.5ms |     6 | `ForkJoinPool-1-worker-9`  |
| 0.4% |  82.1ms |     7 | `ForkJoinPool-1-worker-2`  |
| 0.3% |  69.5ms |     9 | `ForkJoinPool-1-worker-5`  |
| 0.3% |  63.8ms |     7 | `ForkJoinPool-1-worker-11` |
| 0.3% |  62.9ms |     6 | `ForkJoinPool-1-worker-4`  |
| 0.2% |  41.6ms |     5 | `ForkJoinPool-1-worker-12` |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|      % |    Time | Count |   Mean |    Max | Span                               |
| -----: | ------: | ----: | -----: | -----: | ---------------------------------- |
| 100.3% |  23.09s |   436 | 53.0ms |  1.09s | `Concurrent Mark`                  |
|  23.7% |   5.45s | 1,290 |  4.2ms | 86.4ms | `Reaching safepoint`               |
|   8.0% |   1.84s |   436 |  4.2ms | 74.2ms | `Concurrent Select Relocation Set` |
|   5.6% |   1.28s |   436 |  2.9ms | 83.3ms | `Concurrent Relocate`              |
|   5.3% |   1.22s |    89 | 13.8ms | 49.4ms | `Allocation Stall`                 |
|   1.8% | 403.8ms |    22 | 18.4ms | 74.8ms | `Concurrent Process Non-Strong`    |
|   0.7% | 165.2ms |    22 |  7.5ms | 17.0ms | `Concurrent Remap Roots`           |
|   0.7% | 159.3ms | 1,290 |  0.1ms | 10.5ms | `At safepoint`                     |
|   0.2% |  54.9ms | 1,290 | 42.6µs | 14.6ms | `Leaving safepoint`                |
|   0.1% |  32.7ms | 1,290 | 25.3µs |  7.2ms | `Safepoint cleanup`                |
|   0.1% |  14.5ms |   391 | 37.0µs |  7.5ms | `Pause Mark Start`                 |
|   0.1% |  12.1ms |   436 | 27.8µs |  1.1ms | `Pause Mark End`                   |
|  <0.1% |   6.8ms |   436 | 15.6µs |  0.9ms | `Pause Relocate Start`             |
|  <0.1% |   1.7ms |   436 |  3.9µs |  0.5ms | `Concurrent Reset Relocation Set`  |
|  <0.1% |   0.8ms |   436 |  1.8µs |  0.2ms | `Concurrent Mark Free`             |
|  <0.1% |   0.3ms |    23 | 12.8µs | 29.0µs | `Pause Mark Start (Major)`         |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection

|      % |    Time | Count |   Mean |    Max | Span                               |
| -----: | ------: | ----: | -----: | -----: | ---------------------------------- |
| 100.3% |  23.09s |   436 | 53.0ms |  1.09s | `Concurrent Mark`                  |
|   8.0% |   1.84s |   436 |  4.2ms | 74.2ms | `Concurrent Select Relocation Set` |
|   5.6% |   1.28s |   436 |  2.9ms | 83.3ms | `Concurrent Relocate`              |
|   1.8% | 403.8ms |    22 | 18.4ms | 74.8ms | `Concurrent Process Non-Strong`    |
|   0.7% | 165.2ms |    22 |  7.5ms | 17.0ms | `Concurrent Remap Roots`           |
|  <0.1% |   1.7ms |   436 |  3.9µs |  0.5ms | `Concurrent Reset Relocation Set`  |
|  <0.1% |   0.8ms |   436 |  1.8µs |  0.2ms | `Concurrent Mark Free`             |

##### Other

|     % |    Time | Count |   Mean |    Max | Span                 |
| ----: | ------: | ----: | -----: | -----: | -------------------- |
| 23.7% |   5.45s | 1,290 |  4.2ms | 86.4ms | `Reaching safepoint` |
|  0.7% | 159.3ms | 1,290 |  0.1ms | 10.5ms | `At safepoint`       |
|  0.2% |  54.9ms | 1,290 | 42.6µs | 14.6ms | `Leaving safepoint`  |
|  0.1% |  32.7ms | 1,290 | 25.3µs |  7.2ms | `Safepoint cleanup`  |

##### Garbage collection pause

|     % |   Time | Count |   Mean |    Max | Span                       |
| ----: | -----: | ----: | -----: | -----: | -------------------------- |
|  5.3% |  1.22s |    89 | 13.8ms | 49.4ms | `Allocation Stall`         |
|  0.1% | 14.5ms |   391 | 37.0µs |  7.5ms | `Pause Mark Start`         |
|  0.1% | 12.1ms |   436 | 27.8µs |  1.1ms | `Pause Mark End`           |
| <0.1% |  6.8ms |   436 | 15.6µs |  0.9ms | `Pause Relocate Start`     |
| <0.1% |  0.3ms |    23 | 12.8µs | 29.0µs | `Pause Mark Start (Major)` |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `Concurrent Mark`

|     % |    Time | Count |    Mean |     Max | Parent                             |
| ----: | ------: | ----: | ------: | ------: | ---------------------------------- |
| 62.1% |  14.33s |    22 | 651.5ms |   1.09s | `Old Generation`                   |
| 37.0% |   8.54s |   412 |  20.7ms | 503.0ms | `Young Generation`                 |
|  0.8% | 178.5ms |     1 | 178.5ms | 178.5ms | `Young Generation (Promote All)`   |
|  0.2% |  42.7ms |     1 |  42.7ms |  42.7ms | `Young Generation (Collect Roots)` |

##### `Reaching safepoint`

|      % |  Time | Count |  Mean |    Max | Parent      |
| -----: | ----: | ----: | ----: | -----: | ----------- |
| 100.0% | 5.45s | 1,290 | 4.2ms | 86.4ms | `Safepoint` |

##### `Concurrent Select Relocation Set`

|     % |   Time | Count |   Mean |    Max | Parent                             |
| ----: | -----: | ----: | -----: | -----: | ---------------------------------- |
| 92.9% |  1.71s |   412 |  4.2ms | 74.2ms | `Young Generation`                 |
|  4.1% | 75.2ms |    22 |  3.4ms | 10.5ms | `Old Generation`                   |
|  2.0% | 36.2ms |     1 | 36.2ms | 36.2ms | `Young Generation (Collect Roots)` |
|  1.1% | 20.1ms |     1 | 20.1ms | 20.1ms | `Young Generation (Promote All)`   |

##### `Concurrent Relocate`

|     % |    Time | Count |   Mean |    Max | Parent                             |
| ----: | ------: | ----: | -----: | -----: | ---------------------------------- |
| 77.5% | 992.6ms |   412 |  2.4ms | 83.3ms | `Young Generation`                 |
| 19.1% | 244.1ms |    22 | 11.1ms | 72.5ms | `Old Generation`                   |
|  3.1% |  39.8ms |     1 | 39.8ms | 39.8ms | `Young Generation (Promote All)`   |
|  0.3% |   3.9ms |     1 |  3.9ms |  3.9ms | `Young Generation (Collect Roots)` |

##### `Concurrent Process Non-Strong`

|      % |    Time | Count |   Mean |    Max | Parent           |
| -----: | ------: | ----: | -----: | -----: | ---------------- |
| 100.0% | 403.8ms |    22 | 18.4ms | 74.8ms | `Old Generation` |

##### `Concurrent Remap Roots`

|      % |    Time | Count |  Mean |    Max | Parent           |
| -----: | ------: | ----: | ----: | -----: | ---------------- |
| 100.0% | 165.2ms |    22 | 7.5ms | 17.0ms | `Old Generation` |

##### `At safepoint`

|      % |    Time | Count |  Mean |    Max | Parent      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 159.3ms | 1,290 | 0.1ms | 10.5ms | `Safepoint` |

##### `Leaving safepoint`

|      % |   Time | Count |   Mean |    Max | Parent      |
| -----: | -----: | ----: | -----: | -----: | ----------- |
| 100.0% | 54.9ms | 1,290 | 42.6µs | 14.6ms | `Safepoint` |

##### `Safepoint cleanup`

|      % |   Time | Count |   Mean |   Max | Parent      |
| -----: | -----: | ----: | -----: | ----: | ----------- |
| 100.0% | 32.7ms | 1,290 | 25.3µs | 7.2ms | `Safepoint` |

##### `Pause Mark Start`

|      % |   Time | Count |   Mean |   Max | Parent         |
| -----: | -----: | ----: | -----: | ----: | -------------- |
| 100.0% | 14.5ms |   391 | 37.0µs | 7.5ms | `At safepoint` |

##### `Pause Mark End`

|      % |   Time | Count |   Mean |   Max | Parent         |
| -----: | -----: | ----: | -----: | ----: | -------------- |
| 100.0% | 12.1ms |   436 | 27.8µs | 1.1ms | `At safepoint` |

##### `Pause Relocate Start`

|      % |  Time | Count |   Mean |   Max | Parent         |
| -----: | ----: | ----: | -----: | ----: | -------------- |
| 100.0% | 6.8ms |   436 | 15.6µs | 0.9ms | `At safepoint` |

##### `Concurrent Reset Relocation Set`

|     % |   Time | Count |   Mean |    Max | Parent                             |
| ----: | -----: | ----: | -----: | -----: | ---------------------------------- |
| 85.6% |  1.4ms |   412 |  3.5µs |  0.5ms | `Young Generation`                 |
|  9.2% |  0.2ms |    22 |  7.1µs |  0.1ms | `Old Generation`                   |
|  4.3% |  0.1ms |     1 |  0.1ms |  0.1ms | `Young Generation (Promote All)`   |
|  0.9% | 15.0µs |     1 | 15.0µs | 15.0µs | `Young Generation (Collect Roots)` |

##### `Concurrent Mark Free`

|     % |   Time | Count |  Mean |   Max | Parent                             |
| ----: | -----: | ----: | ----: | ----: | ---------------------------------- |
| 72.2% |  0.6ms |   412 | 1.3µs | 0.2ms | `Young Generation`                 |
| 25.4% |  0.2ms |     1 | 0.2ms | 0.2ms | `Young Generation (Collect Roots)` |
|  2.4% | 18.0µs |    22 | 0.8µs | 8.0µs | `Old Generation`                   |
|  0.1% |  1.0µs |     1 | 1.0µs | 1.0µs | `Young Generation (Promote All)`   |

##### `Pause Mark Start (Major)`

|      % |  Time | Count |   Mean |    Max | Parent         |
| -----: | ----: | ----: | -----: | -----: | -------------- |
| 100.0% | 0.3ms |    23 | 12.8µs | 29.0µs | `At safepoint` |

### Total time

Thread spans with the most time, including child spans.

|      % |    Time | Count |   Mean |    Max | Span                               |
| -----: | ------: | ----: | -----: | -----: | ---------------------------------- |
| 100.3% |  23.09s |   436 | 53.0ms |  1.09s | `Concurrent Mark`                  |
|  24.9% |   5.74s | 1,290 |  4.4ms | 87.5ms | `Safepoint`                        |
|  23.7% |   5.45s | 1,290 |  4.2ms | 86.4ms | `Reaching safepoint`               |
|   8.0% |   1.84s |   436 |  4.2ms | 74.2ms | `Concurrent Select Relocation Set` |
|   5.6% |   1.28s |   436 |  2.9ms | 83.3ms | `Concurrent Relocate`              |
|   5.3% |   1.22s |    89 | 13.8ms | 49.4ms | `Allocation Stall`                 |
|   1.8% | 403.8ms |    22 | 18.4ms | 74.8ms | `Concurrent Process Non-Strong`    |
|   0.8% | 193.0ms | 1,290 |  0.1ms | 10.5ms | `At safepoint`                     |
|   0.7% | 165.2ms |    22 |  7.5ms | 17.0ms | `Concurrent Remap Roots`           |
|   0.2% |  54.9ms | 1,290 | 42.6µs | 14.6ms | `Leaving safepoint`                |
|   0.1% |  32.7ms | 1,290 | 25.3µs |  7.2ms | `Safepoint cleanup`                |
|   0.1% |  14.5ms |   391 | 37.0µs |  7.5ms | `Pause Mark Start`                 |
|   0.1% |  12.1ms |   436 | 27.8µs |  1.1ms | `Pause Mark End`                   |
|  <0.1% |   6.8ms |   436 | 15.6µs |  0.9ms | `Pause Relocate Start`             |
|  <0.1% |   1.7ms |   436 |  3.9µs |  0.5ms | `Concurrent Reset Relocation Set`  |
|  <0.1% |   0.8ms |   436 |  1.8µs |  0.2ms | `Concurrent Mark Free`             |
|  <0.1% |   0.3ms |    23 | 12.8µs | 29.0µs | `Pause Mark Start (Major)`         |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection

|      % |    Time | Count |   Mean |    Max | Span                               |
| -----: | ------: | ----: | -----: | -----: | ---------------------------------- |
| 100.3% |  23.09s |   436 | 53.0ms |  1.09s | `Concurrent Mark`                  |
|   8.0% |   1.84s |   436 |  4.2ms | 74.2ms | `Concurrent Select Relocation Set` |
|   5.6% |   1.28s |   436 |  2.9ms | 83.3ms | `Concurrent Relocate`              |
|   1.8% | 403.8ms |    22 | 18.4ms | 74.8ms | `Concurrent Process Non-Strong`    |
|   0.7% | 165.2ms |    22 |  7.5ms | 17.0ms | `Concurrent Remap Roots`           |
|  <0.1% |   1.7ms |   436 |  3.9µs |  0.5ms | `Concurrent Reset Relocation Set`  |
|  <0.1% |   0.8ms |   436 |  1.8µs |  0.2ms | `Concurrent Mark Free`             |

##### Other

|     % |    Time | Count |   Mean |    Max | Span                 |
| ----: | ------: | ----: | -----: | -----: | -------------------- |
| 24.9% |   5.74s | 1,290 |  4.4ms | 87.5ms | `Safepoint`          |
| 23.7% |   5.45s | 1,290 |  4.2ms | 86.4ms | `Reaching safepoint` |
|  0.8% | 193.0ms | 1,290 |  0.1ms | 10.5ms | `At safepoint`       |
|  0.2% |  54.9ms | 1,290 | 42.6µs | 14.6ms | `Leaving safepoint`  |
|  0.1% |  32.7ms | 1,290 | 25.3µs |  7.2ms | `Safepoint cleanup`  |

##### Garbage collection pause

|     % |   Time | Count |   Mean |    Max | Span                       |
| ----: | -----: | ----: | -----: | -----: | -------------------------- |
|  5.3% |  1.22s |    89 | 13.8ms | 49.4ms | `Allocation Stall`         |
|  0.1% | 14.5ms |   391 | 37.0µs |  7.5ms | `Pause Mark Start`         |
|  0.1% | 12.1ms |   436 | 27.8µs |  1.1ms | `Pause Mark End`           |
| <0.1% |  6.8ms |   436 | 15.6µs |  0.9ms | `Pause Relocate Start`     |
| <0.1% |  0.3ms |    23 | 12.8µs | 29.0µs | `Pause Mark Start (Major)` |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `Concurrent Mark`

|     % |   Time | Count |    Mean |     Max | Attribute    | Value   |
| ----: | -----: | ----: | ------: | ------: | ------------ | ------- |
| 62.1% | 14.33s |    22 | 651.5ms |   1.09s | `generation` | `old`   |
| 37.9% |  8.76s |   414 |  21.2ms | 503.0ms | `generation` | `young` |

##### `Safepoint`

|     % |    Time | Count |  Mean |    Max | Attribute   | Value                   |
| ----: | ------: | ----: | ----: | -----: | ----------- | ----------------------- |
| 35.1% |   2.01s |   391 | 5.1ms | 87.5ms | `operation` | `ZMarkStartYoung`       |
| 31.3% |   1.79s |   414 | 4.3ms | 57.1ms | `operation` | `ZMarkEndYoung`         |
| 29.5% |   1.69s |   414 | 4.1ms | 65.0ms | `operation` | `ZRelocateStartYoung`   |
|  2.6% | 148.7ms |    23 | 6.5ms | 49.4ms | `operation` | `ZMarkStartYoungAndOld` |
|  0.9% |  52.3ms |    22 | 2.4ms | 17.8ms | `operation` | `ZRelocateStartOld`     |

##### `Concurrent Select Relocation Set`

|     % |   Time | Count |  Mean |    Max | Attribute    | Value   |
| ----: | -----: | ----: | ----: | -----: | ------------ | ------- |
| 95.9% |  1.77s |   414 | 4.3ms | 74.2ms | `generation` | `young` |
|  4.1% | 75.2ms |    22 | 3.4ms | 10.5ms | `generation` | `old`   |

##### `Concurrent Relocate`

|     % |    Time | Count |   Mean |    Max | Attribute    | Value   |
| ----: | ------: | ----: | -----: | -----: | ------------ | ------- |
| 80.9% |   1.04s |   414 |  2.5ms | 83.3ms | `generation` | `young` |
| 19.1% | 244.1ms |    22 | 11.1ms | 72.5ms | `generation` | `old`   |

##### `Concurrent Process Non-Strong`

|      % |    Time | Count |   Mean |    Max | Attribute    | Value |
| -----: | ------: | ----: | -----: | -----: | ------------ | ----- |
| 100.0% | 403.8ms |    22 | 18.4ms | 74.8ms | `generation` | `old` |

##### `Concurrent Remap Roots`

|      % |    Time | Count |  Mean |    Max | Attribute    | Value |
| -----: | ------: | ----: | ----: | -----: | ------------ | ----- |
| 100.0% | 165.2ms |    22 | 7.5ms | 17.0ms | `generation` | `old` |

##### `Pause Mark Start`

|      % |   Time | Count |   Mean |   Max | Attribute    | Value   |
| -----: | -----: | ----: | -----: | ----: | ------------ | ------- |
| 100.0% | 14.5ms |   391 | 37.0µs | 7.5ms | `generation` | `young` |

##### `Pause Mark End`

|     % |   Time | Count |   Mean |   Max | Attribute    | Value   |
| ----: | -----: | ----: | -----: | ----: | ------------ | ------- |
| 97.4% | 11.8ms |   414 | 28.5µs | 1.1ms | `generation` | `young` |
|  2.6% |  0.3ms |    22 | 14.3µs | 0.1ms | `generation` | `old`   |

##### `Pause Relocate Start`

|     % |  Time | Count |   Mean |   Max | Attribute    | Value   |
| ----: | ----: | ----: | -----: | ----: | ------------ | ------- |
| 94.9% | 6.4ms |   414 | 15.5µs | 0.9ms | `generation` | `young` |
|  5.1% | 0.3ms |    22 | 15.6µs | 0.1ms | `generation` | `old`   |

##### `Concurrent Reset Relocation Set`

|     % |  Time | Count |  Mean |   Max | Attribute    | Value   |
| ----: | ----: | ----: | ----: | ----: | ------------ | ------- |
| 90.8% | 1.5ms |   414 | 3.7µs | 0.5ms | `generation` | `young` |
|  9.2% | 0.2ms |    22 | 7.1µs | 0.1ms | `generation` | `old`   |

##### `Concurrent Mark Free`

|     % |   Time | Count |  Mean |   Max | Attribute    | Value   |
| ----: | -----: | ----: | ----: | ----: | ------------ | ------- |
| 97.6% |  0.7ms |   414 | 1.8µs | 0.2ms | `generation` | `young` |
|  2.4% | 18.0µs |    22 | 0.8µs | 8.0µs | `generation` | `old`   |

##### `Pause Mark Start (Major)`

|      % |  Time | Count |   Mean |    Max | Attribute    | Value   |
| -----: | ----: | ----: | -----: | -----: | ------------ | ------- |
| 100.0% | 0.3ms |    23 | 12.8µs | 29.0µs | `generation` | `young` |

#### Threads

Threads with the largest contribution to each span's total time.

##### `Allocation Stall`

|     % |    Time | Count |   Mean |    Max | Thread                     |
| ----: | ------: | ----: | -----: | -----: | -------------------------- |
| 21.3% | 261.4ms |    12 | 21.8ms | 45.2ms | `ForkJoinPool-1-worker-1`  |
| 10.9% | 133.5ms |     8 | 16.7ms | 49.4ms | `ForkJoinPool-1-worker-8`  |
| 10.9% | 133.0ms |     7 | 19.0ms | 46.7ms | `ForkJoinPool-1-worker-3`  |
|  8.4% | 103.3ms |     6 | 17.2ms | 41.7ms | `ForkJoinPool-1-worker-7`  |
|  8.1% |  99.5ms |     9 | 11.1ms | 27.9ms | `ForkJoinPool-1-worker-10` |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `Concurrent Mark`

|     % |    Time | Count |    Mean |     Max | Parent                             |
| ----: | ------: | ----: | ------: | ------: | ---------------------------------- |
| 62.1% |  14.33s |    22 | 651.5ms |   1.09s | `Old Generation`                   |
| 37.0% |   8.54s |   412 |  20.7ms | 503.0ms | `Young Generation`                 |
|  0.8% | 178.5ms |     1 | 178.5ms | 178.5ms | `Young Generation (Promote All)`   |
|  0.2% |  42.7ms |     1 |  42.7ms |  42.7ms | `Young Generation (Collect Roots)` |

##### `Reaching safepoint`

|      % |  Time | Count |  Mean |    Max | Parent      |
| -----: | ----: | ----: | ----: | -----: | ----------- |
| 100.0% | 5.45s | 1,290 | 4.2ms | 86.4ms | `Safepoint` |

##### `Concurrent Select Relocation Set`

|     % |   Time | Count |   Mean |    Max | Parent                             |
| ----: | -----: | ----: | -----: | -----: | ---------------------------------- |
| 92.9% |  1.71s |   412 |  4.2ms | 74.2ms | `Young Generation`                 |
|  4.1% | 75.2ms |    22 |  3.4ms | 10.5ms | `Old Generation`                   |
|  2.0% | 36.2ms |     1 | 36.2ms | 36.2ms | `Young Generation (Collect Roots)` |
|  1.1% | 20.1ms |     1 | 20.1ms | 20.1ms | `Young Generation (Promote All)`   |

##### `Concurrent Relocate`

|     % |    Time | Count |   Mean |    Max | Parent                             |
| ----: | ------: | ----: | -----: | -----: | ---------------------------------- |
| 77.5% | 992.6ms |   412 |  2.4ms | 83.3ms | `Young Generation`                 |
| 19.1% | 244.1ms |    22 | 11.1ms | 72.5ms | `Old Generation`                   |
|  3.1% |  39.8ms |     1 | 39.8ms | 39.8ms | `Young Generation (Promote All)`   |
|  0.3% |   3.9ms |     1 |  3.9ms |  3.9ms | `Young Generation (Collect Roots)` |

##### `Concurrent Process Non-Strong`

|      % |    Time | Count |   Mean |    Max | Parent           |
| -----: | ------: | ----: | -----: | -----: | ---------------- |
| 100.0% | 403.8ms |    22 | 18.4ms | 74.8ms | `Old Generation` |

##### `At safepoint`

|      % |    Time | Count |  Mean |    Max | Parent      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 193.0ms | 1,290 | 0.1ms | 10.5ms | `Safepoint` |

##### `Concurrent Remap Roots`

|      % |    Time | Count |  Mean |    Max | Parent           |
| -----: | ------: | ----: | ----: | -----: | ---------------- |
| 100.0% | 165.2ms |    22 | 7.5ms | 17.0ms | `Old Generation` |

##### `Leaving safepoint`

|      % |   Time | Count |   Mean |    Max | Parent      |
| -----: | -----: | ----: | -----: | -----: | ----------- |
| 100.0% | 54.9ms | 1,290 | 42.6µs | 14.6ms | `Safepoint` |

##### `Safepoint cleanup`

|      % |   Time | Count |   Mean |   Max | Parent      |
| -----: | -----: | ----: | -----: | ----: | ----------- |
| 100.0% | 32.7ms | 1,290 | 25.3µs | 7.2ms | `Safepoint` |

##### `Pause Mark Start`

|      % |   Time | Count |   Mean |   Max | Parent         |
| -----: | -----: | ----: | -----: | ----: | -------------- |
| 100.0% | 14.5ms |   391 | 37.0µs | 7.5ms | `At safepoint` |

##### `Pause Mark End`

|      % |   Time | Count |   Mean |   Max | Parent         |
| -----: | -----: | ----: | -----: | ----: | -------------- |
| 100.0% | 12.1ms |   436 | 27.8µs | 1.1ms | `At safepoint` |

##### `Pause Relocate Start`

|      % |  Time | Count |   Mean |   Max | Parent         |
| -----: | ----: | ----: | -----: | ----: | -------------- |
| 100.0% | 6.8ms |   436 | 15.6µs | 0.9ms | `At safepoint` |

##### `Concurrent Reset Relocation Set`

|     % |   Time | Count |   Mean |    Max | Parent                             |
| ----: | -----: | ----: | -----: | -----: | ---------------------------------- |
| 85.6% |  1.4ms |   412 |  3.5µs |  0.5ms | `Young Generation`                 |
|  9.2% |  0.2ms |    22 |  7.1µs |  0.1ms | `Old Generation`                   |
|  4.3% |  0.1ms |     1 |  0.1ms |  0.1ms | `Young Generation (Promote All)`   |
|  0.9% | 15.0µs |     1 | 15.0µs | 15.0µs | `Young Generation (Collect Roots)` |

##### `Concurrent Mark Free`

|     % |   Time | Count |  Mean |   Max | Parent                             |
| ----: | -----: | ----: | ----: | ----: | ---------------------------------- |
| 72.2% |  0.6ms |   412 | 1.3µs | 0.2ms | `Young Generation`                 |
| 25.4% |  0.2ms |     1 | 0.2ms | 0.2ms | `Young Generation (Collect Roots)` |
|  2.4% | 18.0µs |    22 | 0.8µs | 8.0µs | `Old Generation`                   |
|  0.1% |  1.0µs |     1 | 1.0µs | 1.0µs | `Young Generation (Promote All)`   |

##### `Pause Mark Start (Major)`

|      % |  Time | Count |   Mean |    Max | Parent         |
| -----: | ----: | ----: | -----: | -----: | -------------- |
| 100.0% | 0.3ms |    23 | 12.8µs | 29.0µs | `At safepoint` |

#### Children

Child spans with the largest contribution to each span's total time.

##### `Safepoint`

|     % |    Time | Count |   Mean |    Max | Child                |
| ----: | ------: | ----: | -----: | -----: | -------------------- |
| 95.1% |   5.45s | 1,290 |  4.2ms | 86.4ms | `Reaching safepoint` |
|  3.4% | 193.0ms | 1,290 |  0.1ms | 10.5ms | `At safepoint`       |
|  1.0% |  54.9ms | 1,290 | 42.6µs | 14.6ms | `Leaving safepoint`  |
|  0.6% |  32.7ms | 1,290 | 25.3µs |  7.2ms | `Safepoint cleanup`  |

##### `At safepoint`

|    % |   Time | Count |   Mean |    Max | Child                      |
| ---: | -----: | ----: | -----: | -----: | -------------------------- |
| 7.5% | 14.5ms |   391 | 37.0µs |  7.5ms | `Pause Mark Start`         |
| 6.3% | 12.1ms |   436 | 27.8µs |  1.1ms | `Pause Mark End`           |
| 3.5% |  6.8ms |   436 | 15.6µs |  0.9ms | `Pause Relocate Start`     |
| 0.2% |  0.3ms |    23 | 12.8µs | 29.0µs | `Pause Mark Start (Major)` |

#### Longest instances

Instances of each span with the most time.

##### `Concurrent Mark`

|    % |    Time |  Start | Attributes       |
| ---: | ------: | -----: | ---------------- |
| 4.7% |   1.09s |  8.34s | `generation=old` |
| 4.3% |   1.00s |  7.15s | `generation=old` |
| 4.1% | 955.1ms |  9.58s | `generation=old` |
| 4.0% | 915.7ms | 13.65s | `generation=old` |
| 4.0% | 913.6ms | 14.66s | `generation=old` |

##### `Safepoint`

|    % |   Time |  Start | Attributes                      |
| ---: | -----: | -----: | ------------------------------- |
| 1.5% | 87.5ms | 18.91s | `operation=ZMarkStartYoung`     |
| 1.1% | 65.0ms | 17.35s | `operation=ZRelocateStartYoung` |
| 1.1% | 63.1ms | 18.42s | `operation=ZRelocateStartYoung` |
| 1.0% | 58.9ms | 13.53s | `operation=ZMarkStartYoung`     |
| 1.0% | 57.3ms | 11.02s | `operation=ZMarkStartYoung`     |

##### `Reaching safepoint`

|    % |   Time |  Start |
| ---: | -----: | -----: |
| 1.6% | 86.4ms | 18.91s |
| 1.2% | 63.0ms | 18.42s |
| 1.1% | 62.7ms | 17.35s |
| 1.1% | 58.6ms | 13.53s |
| 1.0% | 57.0ms | 18.18s |

##### `Concurrent Select Relocation Set`

|    % |   Time |  Start | Attributes         |
| ---: | -----: | -----: | ------------------ |
| 4.0% | 74.2ms |  3.03s | `generation=young` |
| 2.0% | 36.2ms |  4.12s | `generation=young` |
| 1.5% | 27.7ms |  6.30s | `generation=young` |
| 1.4% | 25.8ms | 21.97s | `generation=young` |
| 1.4% | 25.6ms | 14.84s | `generation=young` |

##### `Concurrent Relocate`

|    % |   Time |  Start | Attributes         |
| ---: | -----: | -----: | ------------------ |
| 6.5% | 83.3ms |  3.72s | `generation=young` |
| 5.7% | 73.0ms |  3.11s | `generation=young` |
| 5.7% | 72.5ms | 13.52s | `generation=old`   |
| 3.1% | 39.8ms |  4.01s | `generation=young` |
| 2.6% | 33.3ms |  9.74s | `generation=young` |

##### `Allocation Stall`

|    % |   Time |  Start | Thread                    |
| ---: | -----: | -----: | ------------------------- |
| 4.0% | 49.4ms | 18.51s | `ForkJoinPool-1-worker-8` |
| 3.8% | 46.7ms | 18.52s | `ForkJoinPool-1-worker-3` |
| 3.7% | 45.2ms | 21.20s | `ForkJoinPool-1-worker-1` |
| 3.4% | 41.7ms | 18.52s | `ForkJoinPool-1-worker-7` |
| 3.1% | 38.2ms | 18.54s | `ForkJoinPool-1-worker-1` |

##### `Concurrent Process Non-Strong`

|     % |   Time |  Start | Attributes       |
| ----: | -----: | -----: | ---------------- |
| 18.5% | 74.8ms | 12.36s | `generation=old` |
| 10.9% | 44.2ms |  8.16s | `generation=old` |
| 10.4% | 42.2ms |  6.97s | `generation=old` |
|  8.0% | 32.2ms | 17.85s | `generation=old` |
|  5.6% | 22.8ms |  9.43s | `generation=old` |

##### `At safepoint`

|    % |   Time |  Start |
| ---: | -----: | -----: |
| 5.4% | 10.5ms | 16.52s |
| 4.0% |  7.6ms |  4.74s |
| 2.9% |  5.7ms |  9.23s |
| 2.4% |  4.7ms |  5.59s |
| 1.9% |  3.8ms | 12.87s |

##### `Concurrent Remap Roots`

|     % |   Time |  Start | Attributes       |
| ----: | -----: | -----: | ---------------- |
| 10.3% | 17.0ms | 10.58s | `generation=old` |
|  8.8% | 14.5ms |  6.11s | `generation=old` |
|  8.5% | 14.0ms |  7.03s | `generation=old` |
|  7.7% | 12.7ms | 15.59s | `generation=old` |
|  7.4% | 12.3ms | 12.45s | `generation=old` |

##### `Leaving safepoint`

|     % |   Time |  Start |
| ----: | -----: | -----: |
| 26.5% | 14.6ms | 12.95s |
| 14.2% |  7.8ms | 22.36s |
| 13.7% |  7.6ms | 17.05s |
|  4.5% |  2.5ms | 19.50s |
|  4.3% |  2.4ms |  9.71s |

##### `Safepoint cleanup`

|     % |  Time |  Start |
| ----: | ----: | -----: |
| 22.2% | 7.2ms |  9.51s |
| 15.1% | 5.0ms |  5.86s |
|  8.3% | 2.7ms | 11.07s |
|  7.2% | 2.4ms |  6.91s |
|  4.7% | 1.5ms |  9.70s |

##### `Pause Mark Start`

|     % |  Time |  Start | Attributes         |
| ----: | ----: | -----: | ------------------ |
| 51.6% | 7.5ms |  4.74s | `generation=young` |
|  9.0% | 1.3ms | 11.99s | `generation=young` |
|  7.8% | 1.1ms |  5.94s | `generation=young` |
|  1.0% | 0.1ms | 12.21s | `generation=young` |
|  0.6% | 0.1ms | 12.98s | `generation=young` |

##### `Pause Mark End`

|    % |  Time |  Start | Attributes         |
| ---: | ----: | -----: | ------------------ |
| 9.3% | 1.1ms |  6.78s | `generation=young` |
| 7.1% | 0.9ms | 16.71s | `generation=young` |
| 6.9% | 0.8ms |  5.68s | `generation=young` |
| 4.2% | 0.5ms |  6.18s | `generation=young` |
| 2.8% | 0.3ms | 17.87s | `generation=young` |

##### `Pause Relocate Start`

|     % |  Time |  Start | Attributes         |
| ----: | ----: | -----: | ------------------ |
| 14.0% | 0.9ms | 13.25s | `generation=young` |
|  7.4% | 0.5ms |  7.87s | `generation=young` |
|  4.3% | 0.3ms |  6.35s | `generation=young` |
|  2.1% | 0.1ms | 11.32s | `generation=young` |
|  1.3% | 0.1ms | 11.43s | `generation=young` |

##### `Concurrent Reset Relocation Set`

|     % |   Time |  Start | Attributes         |
| ----: | -----: | -----: | ------------------ |
| 32.4% |  0.5ms |  9.25s | `generation=young` |
|  7.7% |  0.1ms |  4.23s | `generation=old`   |
|  4.3% |  0.1ms |  3.99s | `generation=young` |
|  1.5% | 26.0µs | 22.41s | `generation=young` |
|  1.3% | 22.0µs |  3.71s | `generation=young` |

##### `Concurrent Mark Free`

|     % |   Time |  Start | Attributes         |
| ----: | -----: | -----: | ------------------ |
| 28.4% |  0.2ms | 16.25s | `generation=young` |
| 25.4% |  0.2ms |  4.12s | `generation=young` |
|  4.1% | 31.0µs | 13.78s | `generation=young` |
|  1.0% |  8.0µs |  2.29s | `generation=old`   |
|  0.3% |  2.0µs |  2.64s | `generation=young` |

##### `Pause Mark Start (Major)`

|    % |   Time |  Start | Attributes         |
| ---: | -----: | -----: | ------------------ |
| 9.8% | 29.0µs |  2.19s | `generation=young` |
| 8.1% | 24.0µs |  4.07s | `generation=young` |
| 7.1% | 21.0µs | 18.63s | `generation=young` |
| 7.1% | 21.0µs | 21.12s | `generation=young` |
| 5.4% | 16.0µs | 20.43s | `generation=young` |

### Count

Thread spans with the most occurrences recorded.

|     % | Count | Span                               |
| ----: | ----: | ---------------------------------- |
| 12.8% | 1,290 | `Safepoint`                        |
| 12.8% | 1,290 | `Reaching safepoint`               |
| 12.8% | 1,290 | `Safepoint cleanup`                |
| 12.8% | 1,290 | `At safepoint`                     |
| 12.8% | 1,290 | `Leaving safepoint`                |
|  4.3% |   436 | `Concurrent Mark`                  |
|  4.3% |   436 | `Concurrent Mark Free`             |
|  4.3% |   436 | `Concurrent Reset Relocation Set`  |
|  4.3% |   436 | `Concurrent Select Relocation Set` |
|  4.3% |   436 | `Concurrent Relocate`              |
|  4.3% |   436 | `Pause Mark End`                   |
|  4.3% |   436 | `Pause Relocate Start`             |
|  3.9% |   391 | `Pause Mark Start`                 |
|  0.9% |    89 | `Allocation Stall`                 |
|  0.2% |    23 | `Pause Mark Start (Major)`         |
|  0.2% |    22 | `Concurrent Process Non-Strong`    |
|  0.2% |    22 | `Concurrent Remap Roots`           |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection

|    % | Count | Span                               |
| ---: | ----: | ---------------------------------- |
| 4.3% |   436 | `Concurrent Mark`                  |
| 4.3% |   436 | `Concurrent Mark Free`             |
| 4.3% |   436 | `Concurrent Reset Relocation Set`  |
| 4.3% |   436 | `Concurrent Select Relocation Set` |
| 4.3% |   436 | `Concurrent Relocate`              |
| 0.2% |    22 | `Concurrent Process Non-Strong`    |
| 0.2% |    22 | `Concurrent Remap Roots`           |

##### Other

|     % | Count | Span                 |
| ----: | ----: | -------------------- |
| 12.8% | 1,290 | `Safepoint`          |
| 12.8% | 1,290 | `Reaching safepoint` |
| 12.8% | 1,290 | `Safepoint cleanup`  |
| 12.8% | 1,290 | `At safepoint`       |
| 12.8% | 1,290 | `Leaving safepoint`  |

##### Garbage collection pause

|    % | Count | Span                       |
| ---: | ----: | -------------------------- |
| 4.3% |   436 | `Pause Mark End`           |
| 4.3% |   436 | `Pause Relocate Start`     |
| 3.9% |   391 | `Pause Mark Start`         |
| 0.9% |    89 | `Allocation Stall`         |
| 0.2% |    23 | `Pause Mark Start (Major)` |

## Longest async spans

Spans of operations that stay pending while threads do other work. Async spans overlap one another, so their times can sum to more than the trace's duration.

### Elapsed time

Async spans with the most time elapsed from start to end.

|    Time | Count |    Mean |     Max | Span                               |
| ------: | ----: | ------: | ------: | ---------------------------------- |
|  18.59s |    23 | 808.0ms |   1.28s | `Major Collection`                 |
|  17.89s |   412 |  43.4ms | 604.0ms | `Young Generation`                 |
|  16.72s |    23 | 726.9ms |   1.22s | `Old Generation`                   |
|  16.70s |   390 |  42.8ms | 606.0ms | `Minor Collection`                 |
| 240.0ms |     1 | 240.0ms | 240.0ms | `Young Generation (Promote All)`   |
| 100.0ms |     1 | 100.0ms | 100.0ms | `Young Generation (Collect Roots)` |

#### Attribute values

Attribute values with the largest contribution to each span's elapsed time.

##### `Major Collection`

|     % |    Time | Count |    Mean |     Max | Attribute | Value             |
| ----: | ------: | ----: | ------: | ------: | --------- | ----------------- |
| 89.8% |  16.69s |    19 | 878.5ms |   1.28s | `cause`   | `Allocation Rate` |
|  7.8% |   1.45s |     3 | 482.7ms |   1.11s | `cause`   | `Warmup`          |
|  2.4% | 446.0ms |     1 | 446.0ms | 446.0ms | `cause`   | `System.gc()`     |
|  1.8% | 336.0ms |     1 | 336.0ms | 336.0ms | `outcome` | `aborted`         |

##### `Young Generation`

|      % |   Time | Count |   Mean |     Max | Attribute    | Value   |
| -----: | -----: | ----: | -----: | ------: | ------------ | ------- |
| 100.0% | 17.89s |   412 | 43.4ms | 604.0ms | `generation` | `young` |

##### `Old Generation`

|      % |    Time | Count |    Mean |     Max | Attribute    | Value     |
| -----: | ------: | ----: | ------: | ------: | ------------ | --------- |
| 100.0% |  16.72s |    23 | 726.9ms |   1.22s | `generation` | `old`     |
|   1.7% | 281.0ms |     1 | 281.0ms | 281.0ms | `outcome`    | `aborted` |

##### `Minor Collection`

|     % |   Time | Count |   Mean |     Max | Attribute | Value              |
| ----: | -----: | ----: | -----: | ------: | --------- | ------------------ |
| 99.6% | 16.63s |   389 | 42.7ms | 606.0ms | `cause`   | `Allocation Rate`  |
|  0.4% | 69.0ms |     1 | 69.0ms |  69.0ms | `cause`   | `Allocation Stall` |

##### `Young Generation (Promote All)`

|      % |    Time | Count |    Mean |     Max | Attribute    | Value   |
| -----: | ------: | ----: | ------: | ------: | ------------ | ------- |
| 100.0% | 240.0ms |     1 | 240.0ms | 240.0ms | `generation` | `young` |

##### `Young Generation (Collect Roots)`

|      % |    Time | Count |    Mean |     Max | Attribute    | Value   |
| -----: | ------: | ----: | ------: | ------: | ------------ | ------- |
| 100.0% | 100.0ms |     1 | 100.0ms | 100.0ms | `generation` | `young` |

#### Attribute amounts

Attribute amounts with the largest contribution to each span's elapsed time.

##### `Major Collection`

|     % |   Time | Count | Attribute   |   Total |     Mean |     Max |
| ----: | -----: | ----: | ----------- | ------: | -------: | ------: |
| 98.2% | 18.25s |    22 | `reclaimed` | 558 MiB | 25.4 MiB | 108 MiB |

##### `Young Generation`

|    % |   Time | Count | Attribute   | Total | Mean | Max |
| ---: | -----: | ----: | ----------- | ----: | ---: | --: |
| 0.3% | 53.0ms |     1 | `reclaimed` |   0 B |  0 B | 0 B |

##### `Minor Collection`

|      % |   Time | Count | Attribute   |    Total |     Mean |     Max |
| -----: | -----: | ----: | ----------- | -------: | -------: | ------: |
| 100.0% | 16.70s |   390 | `reclaimed` | 10.2 GiB | 26.8 MiB | 216 MiB |

#### Parents

Parent spans with the largest contribution to each span's elapsed time.

##### `Young Generation`

|     % |   Time | Count |   Mean |     Max | Parent             |
| ----: | -----: | ----: | -----: | ------: | ------------------ |
| 91.8% | 16.42s |   390 | 42.1ms | 604.0ms | `Minor Collection` |
|  8.2% |  1.47s |    22 | 66.7ms | 483.0ms | `Major Collection` |

##### `Old Generation`

|      % |   Time | Count |    Mean |   Max | Parent             |
| -----: | -----: | ----: | ------: | ----: | ------------------ |
| 100.0% | 16.72s |    23 | 726.9ms | 1.22s | `Major Collection` |

##### `Young Generation (Promote All)`

|      % |    Time | Count |    Mean |     Max | Parent             |
| -----: | ------: | ----: | ------: | ------: | ------------------ |
| 100.0% | 240.0ms |     1 | 240.0ms | 240.0ms | `Major Collection` |

##### `Young Generation (Collect Roots)`

|      % |    Time | Count |    Mean |     Max | Parent             |
| -----: | ------: | ----: | ------: | ------: | ------------------ |
| 100.0% | 100.0ms |     1 | 100.0ms | 100.0ms | `Major Collection` |

#### Children

Child spans with the largest contribution to each span's elapsed time.

##### `Major Collection`

|     % |    Time | Count |    Mean |     Max | Child                              |
| ----: | ------: | ----: | ------: | ------: | ---------------------------------- |
| 90.0% |  16.72s |    23 | 726.9ms |   1.22s | `Old Generation`                   |
|  7.9% |   1.47s |    22 |  66.7ms | 483.0ms | `Young Generation`                 |
|  1.3% | 240.0ms |     1 | 240.0ms | 240.0ms | `Young Generation (Promote All)`   |
|  0.5% | 100.0ms |     1 | 100.0ms | 100.0ms | `Young Generation (Collect Roots)` |

##### `Young Generation`

|     % |    Time | Count |   Mean |     Max | Child                              |
| ----: | ------: | ----: | -----: | ------: | ---------------------------------- |
| 47.7% |   8.54s |   412 | 20.7ms | 503.0ms | `Concurrent Mark`                  |
|  9.6% |   1.71s |   412 |  4.2ms |  74.2ms | `Concurrent Select Relocation Set` |
|  5.5% | 992.6ms |   412 |  2.4ms |  83.3ms | `Concurrent Relocate`              |
| <0.1% |   1.4ms |   412 |  3.5µs |   0.5ms | `Concurrent Reset Relocation Set`  |
| <0.1% |   0.6ms |   412 |  1.3µs |   0.2ms | `Concurrent Mark Free`             |

##### `Old Generation`

|     % |    Time | Count |    Mean |    Max | Child                              |
| ----: | ------: | ----: | ------: | -----: | ---------------------------------- |
| 85.7% |  14.33s |    22 | 651.5ms |  1.09s | `Concurrent Mark`                  |
|  2.4% | 403.8ms |    22 |  18.4ms | 74.8ms | `Concurrent Process Non-Strong`    |
|  1.5% | 244.1ms |    22 |  11.1ms | 72.5ms | `Concurrent Relocate`              |
|  1.0% | 165.2ms |    22 |   7.5ms | 17.0ms | `Concurrent Remap Roots`           |
|  0.4% |  75.2ms |    22 |   3.4ms | 10.5ms | `Concurrent Select Relocation Set` |

##### `Minor Collection`

|     % |   Time | Count |   Mean |     Max | Child              |
| ----: | -----: | ----: | -----: | ------: | ------------------ |
| 98.4% | 16.42s |   390 | 42.1ms | 604.0ms | `Young Generation` |

##### `Young Generation (Promote All)`

|     % |    Time | Count |    Mean |     Max | Child                              |
| ----: | ------: | ----: | ------: | ------: | ---------------------------------- |
| 74.4% | 178.5ms |     1 | 178.5ms | 178.5ms | `Concurrent Mark`                  |
| 16.6% |  39.8ms |     1 |  39.8ms |  39.8ms | `Concurrent Relocate`              |
|  8.4% |  20.1ms |     1 |  20.1ms |  20.1ms | `Concurrent Select Relocation Set` |
| <0.1% |   0.1ms |     1 |   0.1ms |   0.1ms | `Concurrent Reset Relocation Set`  |
| <0.1% |   1.0µs |     1 |   1.0µs |   1.0µs | `Concurrent Mark Free`             |

##### `Young Generation (Collect Roots)`

|     % |   Time | Count |   Mean |    Max | Child                              |
| ----: | -----: | ----: | -----: | -----: | ---------------------------------- |
| 42.7% | 42.7ms |     1 | 42.7ms | 42.7ms | `Concurrent Mark`                  |
| 36.2% | 36.2ms |     1 | 36.2ms | 36.2ms | `Concurrent Select Relocation Set` |
|  3.9% |  3.9ms |     1 |  3.9ms |  3.9ms | `Concurrent Relocate`              |
|  0.2% |  0.2ms |     1 |  0.2ms |  0.2ms | `Concurrent Mark Free`             |
| <0.1% | 15.0µs |     1 | 15.0µs | 15.0µs | `Concurrent Reset Relocation Set`  |

#### Longest instances

Instances of each span with the most time.

##### `Major Collection`

|    % |  Time |  Start | Attributes                                 |
| ---: | ----: | -----: | ------------------------------------------ |
| 6.9% | 1.28s |  8.28s | `cause=Allocation Rate, reclaimed=108 MiB` |
| 6.3% | 1.18s |  7.10s | `cause=Allocation Rate, reclaimed=0 B`     |
| 6.0% | 1.11s |  2.70s | `cause=Warmup, reclaimed=42 MiB`           |
| 5.8% | 1.07s |  9.56s | `cause=Allocation Rate, reclaimed=0 B`     |
| 5.7% | 1.06s | 12.54s | `cause=Allocation Rate, reclaimed=44 MiB`  |

##### `Young Generation`

|    % |    Time |  Start | Attributes         |
| ---: | ------: | -----: | ------------------ |
| 3.4% | 604.0ms |  3.20s | `generation=young` |
| 2.7% | 483.0ms |  2.70s | `generation=young` |
| 1.0% | 184.0ms | 18.91s | `generation=young` |
| 1.0% | 178.0ms |  2.50s | `generation=young` |
| 0.9% | 162.0ms |  7.16s | `generation=young` |

##### `Old Generation`

|    % |    Time |  Start | Attributes       |
| ---: | ------: | -----: | ---------------- |
| 7.3% |   1.22s |  8.34s | `generation=old` |
| 6.7% |   1.12s |  7.15s | `generation=old` |
| 6.3% |   1.06s |  9.58s | `generation=old` |
| 5.9% | 987.0ms | 12.62s | `generation=old` |
| 5.8% | 974.0ms | 16.96s | `generation=old` |

##### `Minor Collection`

|    % |    Time |  Start | Attributes                                |
| ---: | ------: | -----: | ----------------------------------------- |
| 3.6% | 606.0ms |  3.20s | `cause=Allocation Rate, reclaimed=38 MiB` |
| 1.1% | 184.0ms | 18.91s | `cause=Allocation Rate, reclaimed=44 MiB` |
| 1.0% | 162.0ms |  7.16s | `cause=Allocation Rate, reclaimed=70 MiB` |
| 0.9% | 149.0ms | 21.31s | `cause=Allocation Rate, reclaimed=4 MiB`  |
| 0.8% | 138.0ms |  9.64s | `cause=Allocation Rate, reclaimed=0 B`    |

##### `Young Generation (Promote All)`

|      % |    Time | Start | Attributes         |
| -----: | ------: | ----: | ------------------ |
| 100.0% | 240.0ms | 3.83s | `generation=young` |

##### `Young Generation (Collect Roots)`

|      % |    Time | Start | Attributes         |
| -----: | ------: | ----: | ------------------ |
| 100.0% | 100.0ms | 4.07s | `generation=young` |

### Count

Async spans with the most occurrences recorded.

|     % | Count | Span                               |
| ----: | ----: | ---------------------------------- |
| 48.5% |   412 | `Young Generation`                 |
| 45.9% |   390 | `Minor Collection`                 |
|  2.7% |    23 | `Major Collection`                 |
|  2.7% |    23 | `Old Generation`                   |
|  0.1% |     1 | `Young Generation (Promote All)`   |
|  0.1% |     1 | `Young Generation (Collect Roots)` |

## Gauges

Gauges with the most readings. Means are weighted by how long each level lasted.

| Gauge                             | Readings |             Min |     Mean |               Max |  First |    Last | Trend                  |
| --------------------------------- | -------: | --------------: | -------: | ----------------: | -----: | ------: | ---------------------- |
| `Metaspace used after collection` |      436 |  8 MiB at 2.26s | 10.7 MiB |   11 MiB at 4.52s |  8 MiB |  11 MiB | `·▁▁█████████████████` |
| `Heap used before collection`     |      413 | 40 MiB at 2.19s |  212 MiB | 400 MiB at 18.50s | 40 MiB | 174 MiB | `·▁▃▃▅▆▇▆▆▆▇▆▆▇▆█████` |
| `Heap used after collection`      |      413 | 38 MiB at 2.33s |  205 MiB | 398 MiB at 21.53s | 38 MiB | 150 MiB | `··▃▃▅▆▇▆▆▆▇▆▆▇▆█████` |
