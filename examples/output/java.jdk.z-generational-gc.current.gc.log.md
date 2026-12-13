# Trace

Recorded 9,906 events over 10.66s.

| Category                 |      % |   Time | Count |
| ------------------------ | -----: | -----: | ----: |
| Garbage collection       | 120.3% | 12.83s | 2,811 |
| Other                    |  14.2% |  1.51s | 5,915 |
| Garbage collection pause |   0.2% | 19.7ms | 1,180 |

Threads run concurrently, so percentages can sum to more than 100%.

## Threads

Threads with the most time in spans.

|     % |  Time | Count | Thread                    |
| ----: | ----: | ----: | ------------------------- |
| <0.1% | 1.4ms |     1 | `ForkJoinPool-1-worker-1` |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|      % |    Time | Count |   Mean |     Max | Span                               |
| -----: | ------: | ----: | -----: | ------: | ---------------------------------- |
| 103.1% |  10.99s |   399 | 27.5ms | 640.4ms | `Concurrent Mark`                  |
|  12.9% |   1.37s | 1,183 |  1.2ms |  71.5ms | `Reaching safepoint`               |
|   9.1% | 965.7ms |   399 |  2.4ms |  16.3ms | `Concurrent Select Relocation Set` |
|   5.0% | 535.1ms |   399 |  1.3ms |  60.5ms | `Concurrent Relocate`              |
|   2.0% | 213.6ms |    18 | 11.9ms |  32.4ms | `Concurrent Process Non-Strong`    |
|   1.1% | 122.4ms |    18 |  6.8ms |  14.8ms | `Concurrent Remap Roots`           |
|   0.8% |  90.5ms | 1,183 |  0.1ms |   7.6ms | `At safepoint`                     |
|   0.4% |  41.2ms | 1,183 | 34.8µs |   9.6ms | `Leaving safepoint`                |
|   0.1% |   7.5ms |   399 | 18.8µs |   0.5ms | `Pause Mark End`                   |
|   0.1% |   7.1ms | 1,183 |  6.0µs |   0.1ms | `Safepoint cleanup`                |
|   0.1% |   5.5ms |   362 | 15.3µs |   1.1ms | `Pause Mark Start`                 |
|  <0.1% |   5.1ms |   399 | 12.7µs |   0.3ms | `Pause Relocate Start`             |
|  <0.1% |   1.4ms |     1 |  1.4ms |   1.4ms | `Allocation Stall`                 |
|  <0.1% |   0.9ms |   399 |  2.2µs |  30.0µs | `Concurrent Reset Relocation Set`  |
|  <0.1% |   0.4ms |   399 |  1.0µs |   0.1ms | `Concurrent Mark Free`             |
|  <0.1% |   0.2ms |    19 | 10.8µs |  22.0µs | `Pause Mark Start (Major)`         |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection

|      % |    Time | Count |   Mean |     Max | Span                               |
| -----: | ------: | ----: | -----: | ------: | ---------------------------------- |
| 103.1% |  10.99s |   399 | 27.5ms | 640.4ms | `Concurrent Mark`                  |
|   9.1% | 965.7ms |   399 |  2.4ms |  16.3ms | `Concurrent Select Relocation Set` |
|   5.0% | 535.1ms |   399 |  1.3ms |  60.5ms | `Concurrent Relocate`              |
|   2.0% | 213.6ms |    18 | 11.9ms |  32.4ms | `Concurrent Process Non-Strong`    |
|   1.1% | 122.4ms |    18 |  6.8ms |  14.8ms | `Concurrent Remap Roots`           |
|  <0.1% |   0.9ms |   399 |  2.2µs |  30.0µs | `Concurrent Reset Relocation Set`  |
|  <0.1% |   0.4ms |   399 |  1.0µs |   0.1ms | `Concurrent Mark Free`             |

##### Other

|     % |   Time | Count |   Mean |    Max | Span                 |
| ----: | -----: | ----: | -----: | -----: | -------------------- |
| 12.9% |  1.37s | 1,183 |  1.2ms | 71.5ms | `Reaching safepoint` |
|  0.8% | 90.5ms | 1,183 |  0.1ms |  7.6ms | `At safepoint`       |
|  0.4% | 41.2ms | 1,183 | 34.8µs |  9.6ms | `Leaving safepoint`  |
|  0.1% |  7.1ms | 1,183 |  6.0µs |  0.1ms | `Safepoint cleanup`  |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `Concurrent Mark`

|     % |   Time | Count |    Mean |     Max | Parent                             |
| ----: | -----: | ----: | ------: | ------: | ---------------------------------- |
| 57.6% |  6.33s |    18 | 351.5ms | 640.4ms | `Old Generation`                   |
| 41.8% |  4.60s |   379 |  12.1ms |  59.8ms | `Young Generation`                 |
|  0.4% | 43.8ms |     1 |  43.8ms |  43.8ms | `Young Generation (Promote All)`   |
|  0.2% | 20.9ms |     1 |  20.9ms |  20.9ms | `Young Generation (Collect Roots)` |

##### `Reaching safepoint`

|      % |  Time | Count |  Mean |    Max | Parent      |
| -----: | ----: | ----: | ----: | -----: | ----------- |
| 100.0% | 1.37s | 1,183 | 1.2ms | 71.5ms | `Safepoint` |

##### `Concurrent Select Relocation Set`

|     % |    Time | Count |   Mean |    Max | Parent                             |
| ----: | ------: | ----: | -----: | -----: | ---------------------------------- |
| 94.8% | 915.7ms |   379 |  2.4ms | 16.3ms | `Young Generation`                 |
|  3.6% |  34.8ms |    18 |  1.9ms |  4.0ms | `Old Generation`                   |
|  1.3% |  12.3ms |     1 | 12.3ms | 12.3ms | `Young Generation (Promote All)`   |
|  0.3% |   2.9ms |     1 |  2.9ms |  2.9ms | `Young Generation (Collect Roots)` |

##### `Concurrent Relocate`

|     % |    Time | Count |   Mean |    Max | Parent                             |
| ----: | ------: | ----: | -----: | -----: | ---------------------------------- |
| 79.8% | 426.8ms |   379 |  1.1ms | 26.7ms | `Young Generation`                 |
| 11.3% |  60.5ms |     1 | 60.5ms | 60.5ms | `Young Generation (Promote All)`   |
|  8.9% |  47.7ms |    18 |  2.7ms | 12.3ms | `Old Generation`                   |
| <0.1% |   0.1ms |     1 |  0.1ms |  0.1ms | `Young Generation (Collect Roots)` |

##### `Concurrent Process Non-Strong`

|      % |    Time | Count |   Mean |    Max | Parent           |
| -----: | ------: | ----: | -----: | -----: | ---------------- |
| 100.0% | 213.6ms |    18 | 11.9ms | 32.4ms | `Old Generation` |

##### `Concurrent Remap Roots`

|      % |    Time | Count |  Mean |    Max | Parent           |
| -----: | ------: | ----: | ----: | -----: | ---------------- |
| 100.0% | 122.4ms |    18 | 6.8ms | 14.8ms | `Old Generation` |

##### `At safepoint`

|      % |   Time | Count |  Mean |   Max | Parent      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 90.5ms | 1,183 | 0.1ms | 7.6ms | `Safepoint` |

##### `Leaving safepoint`

|      % |   Time | Count |   Mean |   Max | Parent      |
| -----: | -----: | ----: | -----: | ----: | ----------- |
| 100.0% | 41.2ms | 1,183 | 34.8µs | 9.6ms | `Safepoint` |

##### `Pause Mark End`

|      % |  Time | Count |   Mean |   Max | Parent         |
| -----: | ----: | ----: | -----: | ----: | -------------- |
| 100.0% | 7.5ms |   399 | 18.8µs | 0.5ms | `At safepoint` |

##### `Safepoint cleanup`

|      % |  Time | Count |  Mean |   Max | Parent      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 7.1ms | 1,183 | 6.0µs | 0.1ms | `Safepoint` |

##### `Pause Mark Start`

|      % |  Time | Count |   Mean |   Max | Parent         |
| -----: | ----: | ----: | -----: | ----: | -------------- |
| 100.0% | 5.5ms |   362 | 15.3µs | 1.1ms | `At safepoint` |

##### `Pause Relocate Start`

|      % |  Time | Count |   Mean |   Max | Parent         |
| -----: | ----: | ----: | -----: | ----: | -------------- |
| 100.0% | 5.1ms |   399 | 12.7µs | 0.3ms | `At safepoint` |

##### `Concurrent Reset Relocation Set`

|     % |   Time | Count |   Mean |    Max | Parent                             |
| ----: | -----: | ----: | -----: | -----: | ---------------------------------- |
| 90.8% |  0.8ms |   379 |  2.1µs | 24.0µs | `Young Generation`                 |
|  3.4% | 30.0µs |     1 | 30.0µs | 30.0µs | `Young Generation (Collect Roots)` |
|  3.2% | 29.0µs |     1 | 29.0µs | 29.0µs | `Young Generation (Promote All)`   |
|  2.6% | 23.0µs |    18 |  1.3µs |  3.0µs | `Old Generation`                   |

##### `Concurrent Mark Free`

|     % |   Time | Count |  Mean |    Max | Parent                             |
| ----: | -----: | ----: | ----: | -----: | ---------------------------------- |
| 72.0% |  0.3ms |   379 | 0.8µs | 16.0µs | `Young Generation`                 |
| 21.6% |  0.1ms |     1 | 0.1ms |  0.1ms | `Young Generation (Collect Roots)` |
|  6.1% | 25.0µs |    18 | 1.4µs | 17.0µs | `Old Generation`                   |
|  0.2% |  1.0µs |     1 | 1.0µs |  1.0µs | `Young Generation (Promote All)`   |

##### `Pause Mark Start (Major)`

|      % |  Time | Count |   Mean |    Max | Parent         |
| -----: | ----: | ----: | -----: | -----: | -------------- |
| 100.0% | 0.2ms |    19 | 10.8µs | 22.0µs | `At safepoint` |

### Total time

Thread spans with the most time, including child spans.

|      % |    Time | Count |   Mean |     Max | Span                               |
| -----: | ------: | ----: | -----: | ------: | ---------------------------------- |
| 103.1% |  10.99s |   399 | 27.5ms | 640.4ms | `Concurrent Mark`                  |
|  14.3% |   1.53s | 1,183 |  1.3ms |  71.6ms | `Safepoint`                        |
|  12.9% |   1.37s | 1,183 |  1.2ms |  71.5ms | `Reaching safepoint`               |
|   9.1% | 965.7ms |   399 |  2.4ms |  16.3ms | `Concurrent Select Relocation Set` |
|   5.0% | 535.1ms |   399 |  1.3ms |  60.5ms | `Concurrent Relocate`              |
|   2.0% | 213.6ms |    18 | 11.9ms |  32.4ms | `Concurrent Process Non-Strong`    |
|   1.1% | 122.4ms |    18 |  6.8ms |  14.8ms | `Concurrent Remap Roots`           |
|   1.0% | 108.9ms | 1,183 |  0.1ms |   7.7ms | `At safepoint`                     |
|   0.4% |  41.2ms | 1,183 | 34.8µs |   9.6ms | `Leaving safepoint`                |
|   0.1% |   7.5ms |   399 | 18.8µs |   0.5ms | `Pause Mark End`                   |
|   0.1% |   7.1ms | 1,183 |  6.0µs |   0.1ms | `Safepoint cleanup`                |
|   0.1% |   5.5ms |   362 | 15.3µs |   1.1ms | `Pause Mark Start`                 |
|  <0.1% |   5.1ms |   399 | 12.7µs |   0.3ms | `Pause Relocate Start`             |
|  <0.1% |   1.4ms |     1 |  1.4ms |   1.4ms | `Allocation Stall`                 |
|  <0.1% |   0.9ms |   399 |  2.2µs |  30.0µs | `Concurrent Reset Relocation Set`  |
|  <0.1% |   0.4ms |   399 |  1.0µs |   0.1ms | `Concurrent Mark Free`             |
|  <0.1% |   0.2ms |    19 | 10.8µs |  22.0µs | `Pause Mark Start (Major)`         |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection

|      % |    Time | Count |   Mean |     Max | Span                               |
| -----: | ------: | ----: | -----: | ------: | ---------------------------------- |
| 103.1% |  10.99s |   399 | 27.5ms | 640.4ms | `Concurrent Mark`                  |
|   9.1% | 965.7ms |   399 |  2.4ms |  16.3ms | `Concurrent Select Relocation Set` |
|   5.0% | 535.1ms |   399 |  1.3ms |  60.5ms | `Concurrent Relocate`              |
|   2.0% | 213.6ms |    18 | 11.9ms |  32.4ms | `Concurrent Process Non-Strong`    |
|   1.1% | 122.4ms |    18 |  6.8ms |  14.8ms | `Concurrent Remap Roots`           |
|  <0.1% |   0.9ms |   399 |  2.2µs |  30.0µs | `Concurrent Reset Relocation Set`  |
|  <0.1% |   0.4ms |   399 |  1.0µs |   0.1ms | `Concurrent Mark Free`             |

##### Other

|     % |    Time | Count |   Mean |    Max | Span                 |
| ----: | ------: | ----: | -----: | -----: | -------------------- |
| 14.3% |   1.53s | 1,183 |  1.3ms | 71.6ms | `Safepoint`          |
| 12.9% |   1.37s | 1,183 |  1.2ms | 71.5ms | `Reaching safepoint` |
|  1.0% | 108.9ms | 1,183 |  0.1ms |  7.7ms | `At safepoint`       |
|  0.4% |  41.2ms | 1,183 | 34.8µs |  9.6ms | `Leaving safepoint`  |
|  0.1% |   7.1ms | 1,183 |  6.0µs |  0.1ms | `Safepoint cleanup`  |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `Concurrent Mark`

|     % |  Time | Count |    Mean |     Max | Attribute    | Value   |
| ----: | ----: | ----: | ------: | ------: | ------------ | ------- |
| 57.6% | 6.33s |    18 | 351.5ms | 640.4ms | `generation` | `old`   |
| 42.4% | 4.66s |   381 |  12.2ms |  59.8ms | `generation` | `young` |

##### `Safepoint`

|     % |    Time | Count |  Mean |    Max | Attribute   | Value                   |
| ----: | ------: | ----: | ----: | -----: | ----------- | ----------------------- |
| 41.6% | 636.7ms |   362 | 1.8ms | 71.6ms | `operation` | `ZMarkStartYoung`       |
| 33.3% | 509.5ms |   381 | 1.3ms | 14.9ms | `operation` | `ZRelocateStartYoung`   |
| 22.4% | 342.6ms |   381 | 0.9ms | 26.7ms | `operation` | `ZMarkEndYoung`         |
|  1.0% |  14.6ms |    18 | 0.8ms |  4.1ms | `operation` | `ZRelocateStartOld`     |
|  0.7% |  11.4ms |    19 | 0.6ms |  5.9ms | `operation` | `ZMarkStartYoungAndOld` |

##### `Concurrent Select Relocation Set`

|     % |    Time | Count |  Mean |    Max | Attribute    | Value   |
| ----: | ------: | ----: | ----: | -----: | ------------ | ------- |
| 96.4% | 930.9ms |   381 | 2.4ms | 16.3ms | `generation` | `young` |
|  3.6% |  34.8ms |    18 | 1.9ms |  4.0ms | `generation` | `old`   |

##### `Concurrent Relocate`

|     % |    Time | Count |  Mean |    Max | Attribute    | Value   |
| ----: | ------: | ----: | ----: | -----: | ------------ | ------- |
| 91.1% | 487.4ms |   381 | 1.3ms | 60.5ms | `generation` | `young` |
|  8.9% |  47.7ms |    18 | 2.7ms | 12.3ms | `generation` | `old`   |

##### `Concurrent Process Non-Strong`

|      % |    Time | Count |   Mean |    Max | Attribute    | Value |
| -----: | ------: | ----: | -----: | -----: | ------------ | ----- |
| 100.0% | 213.6ms |    18 | 11.9ms | 32.4ms | `generation` | `old` |

##### `Concurrent Remap Roots`

|      % |    Time | Count |  Mean |    Max | Attribute    | Value |
| -----: | ------: | ----: | ----: | -----: | ------------ | ----- |
| 100.0% | 122.4ms |    18 | 6.8ms | 14.8ms | `generation` | `old` |

##### `Pause Mark End`

|     % |  Time | Count |   Mean |   Max | Attribute    | Value   |
| ----: | ----: | ----: | -----: | ----: | ------------ | ------- |
| 91.6% | 6.9ms |   381 | 18.0µs | 0.5ms | `generation` | `young` |
|  8.4% | 0.6ms |    18 | 35.1µs | 0.4ms | `generation` | `old`   |

##### `Pause Mark Start`

|      % |  Time | Count |   Mean |   Max | Attribute    | Value   |
| -----: | ----: | ----: | -----: | ----: | ------------ | ------- |
| 100.0% | 5.5ms |   362 | 15.3µs | 1.1ms | `generation` | `young` |

##### `Pause Relocate Start`

|     % |  Time | Count |   Mean |   Max | Attribute    | Value   |
| ----: | ----: | ----: | -----: | ----: | ------------ | ------- |
| 89.4% | 4.5ms |   381 | 11.9µs | 0.3ms | `generation` | `young` |
| 10.6% | 0.5ms |    18 | 30.0µs | 0.2ms | `generation` | `old`   |

##### `Concurrent Reset Relocation Set`

|     % |   Time | Count |  Mean |    Max | Attribute    | Value   |
| ----: | -----: | ----: | ----: | -----: | ------------ | ------- |
| 97.4% |  0.9ms |   381 | 2.3µs | 30.0µs | `generation` | `young` |
|  2.6% | 23.0µs |    18 | 1.3µs |  3.0µs | `generation` | `old`   |

##### `Concurrent Mark Free`

|     % |   Time | Count |  Mean |    Max | Attribute    | Value   |
| ----: | -----: | ----: | ----: | -----: | ------------ | ------- |
| 93.9% |  0.4ms |   381 | 1.0µs |  0.1ms | `generation` | `young` |
|  6.1% | 25.0µs |    18 | 1.4µs | 17.0µs | `generation` | `old`   |

##### `Pause Mark Start (Major)`

|      % |  Time | Count |   Mean |    Max | Attribute    | Value   |
| -----: | ----: | ----: | -----: | -----: | ------------ | ------- |
| 100.0% | 0.2ms |    19 | 10.8µs | 22.0µs | `generation` | `young` |

#### Threads

Threads with the largest contribution to each span's total time.

##### `Allocation Stall`

|      % |  Time | Count |  Mean |   Max | Thread                    |
| -----: | ----: | ----: | ----: | ----: | ------------------------- |
| 100.0% | 1.4ms |     1 | 1.4ms | 1.4ms | `ForkJoinPool-1-worker-1` |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `Concurrent Mark`

|     % |   Time | Count |    Mean |     Max | Parent                             |
| ----: | -----: | ----: | ------: | ------: | ---------------------------------- |
| 57.6% |  6.33s |    18 | 351.5ms | 640.4ms | `Old Generation`                   |
| 41.8% |  4.60s |   379 |  12.1ms |  59.8ms | `Young Generation`                 |
|  0.4% | 43.8ms |     1 |  43.8ms |  43.8ms | `Young Generation (Promote All)`   |
|  0.2% | 20.9ms |     1 |  20.9ms |  20.9ms | `Young Generation (Collect Roots)` |

##### `Reaching safepoint`

|      % |  Time | Count |  Mean |    Max | Parent      |
| -----: | ----: | ----: | ----: | -----: | ----------- |
| 100.0% | 1.37s | 1,183 | 1.2ms | 71.5ms | `Safepoint` |

##### `Concurrent Select Relocation Set`

|     % |    Time | Count |   Mean |    Max | Parent                             |
| ----: | ------: | ----: | -----: | -----: | ---------------------------------- |
| 94.8% | 915.7ms |   379 |  2.4ms | 16.3ms | `Young Generation`                 |
|  3.6% |  34.8ms |    18 |  1.9ms |  4.0ms | `Old Generation`                   |
|  1.3% |  12.3ms |     1 | 12.3ms | 12.3ms | `Young Generation (Promote All)`   |
|  0.3% |   2.9ms |     1 |  2.9ms |  2.9ms | `Young Generation (Collect Roots)` |

##### `Concurrent Relocate`

|     % |    Time | Count |   Mean |    Max | Parent                             |
| ----: | ------: | ----: | -----: | -----: | ---------------------------------- |
| 79.8% | 426.8ms |   379 |  1.1ms | 26.7ms | `Young Generation`                 |
| 11.3% |  60.5ms |     1 | 60.5ms | 60.5ms | `Young Generation (Promote All)`   |
|  8.9% |  47.7ms |    18 |  2.7ms | 12.3ms | `Old Generation`                   |
| <0.1% |   0.1ms |     1 |  0.1ms |  0.1ms | `Young Generation (Collect Roots)` |

##### `Concurrent Process Non-Strong`

|      % |    Time | Count |   Mean |    Max | Parent           |
| -----: | ------: | ----: | -----: | -----: | ---------------- |
| 100.0% | 213.6ms |    18 | 11.9ms | 32.4ms | `Old Generation` |

##### `Concurrent Remap Roots`

|      % |    Time | Count |  Mean |    Max | Parent           |
| -----: | ------: | ----: | ----: | -----: | ---------------- |
| 100.0% | 122.4ms |    18 | 6.8ms | 14.8ms | `Old Generation` |

##### `At safepoint`

|      % |    Time | Count |  Mean |   Max | Parent      |
| -----: | ------: | ----: | ----: | ----: | ----------- |
| 100.0% | 108.9ms | 1,183 | 0.1ms | 7.7ms | `Safepoint` |

##### `Leaving safepoint`

|      % |   Time | Count |   Mean |   Max | Parent      |
| -----: | -----: | ----: | -----: | ----: | ----------- |
| 100.0% | 41.2ms | 1,183 | 34.8µs | 9.6ms | `Safepoint` |

##### `Pause Mark End`

|      % |  Time | Count |   Mean |   Max | Parent         |
| -----: | ----: | ----: | -----: | ----: | -------------- |
| 100.0% | 7.5ms |   399 | 18.8µs | 0.5ms | `At safepoint` |

##### `Safepoint cleanup`

|      % |  Time | Count |  Mean |   Max | Parent      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 7.1ms | 1,183 | 6.0µs | 0.1ms | `Safepoint` |

##### `Pause Mark Start`

|      % |  Time | Count |   Mean |   Max | Parent         |
| -----: | ----: | ----: | -----: | ----: | -------------- |
| 100.0% | 5.5ms |   362 | 15.3µs | 1.1ms | `At safepoint` |

##### `Pause Relocate Start`

|      % |  Time | Count |   Mean |   Max | Parent         |
| -----: | ----: | ----: | -----: | ----: | -------------- |
| 100.0% | 5.1ms |   399 | 12.7µs | 0.3ms | `At safepoint` |

##### `Concurrent Reset Relocation Set`

|     % |   Time | Count |   Mean |    Max | Parent                             |
| ----: | -----: | ----: | -----: | -----: | ---------------------------------- |
| 90.8% |  0.8ms |   379 |  2.1µs | 24.0µs | `Young Generation`                 |
|  3.4% | 30.0µs |     1 | 30.0µs | 30.0µs | `Young Generation (Collect Roots)` |
|  3.2% | 29.0µs |     1 | 29.0µs | 29.0µs | `Young Generation (Promote All)`   |
|  2.6% | 23.0µs |    18 |  1.3µs |  3.0µs | `Old Generation`                   |

##### `Concurrent Mark Free`

|     % |   Time | Count |  Mean |    Max | Parent                             |
| ----: | -----: | ----: | ----: | -----: | ---------------------------------- |
| 72.0% |  0.3ms |   379 | 0.8µs | 16.0µs | `Young Generation`                 |
| 21.6% |  0.1ms |     1 | 0.1ms |  0.1ms | `Young Generation (Collect Roots)` |
|  6.1% | 25.0µs |    18 | 1.4µs | 17.0µs | `Old Generation`                   |
|  0.2% |  1.0µs |     1 | 1.0µs |  1.0µs | `Young Generation (Promote All)`   |

##### `Pause Mark Start (Major)`

|      % |  Time | Count |   Mean |    Max | Parent         |
| -----: | ----: | ----: | -----: | -----: | -------------- |
| 100.0% | 0.2ms |    19 | 10.8µs | 22.0µs | `At safepoint` |

#### Children

Child spans with the largest contribution to each span's total time.

##### `Safepoint`

|     % |    Time | Count |   Mean |    Max | Child                |
| ----: | ------: | ----: | -----: | -----: | -------------------- |
| 89.7% |   1.37s | 1,183 |  1.2ms | 71.5ms | `Reaching safepoint` |
|  7.1% | 108.9ms | 1,183 |  0.1ms |  7.7ms | `At safepoint`       |
|  2.7% |  41.2ms | 1,183 | 34.8µs |  9.6ms | `Leaving safepoint`  |
|  0.5% |   7.1ms | 1,183 |  6.0µs |  0.1ms | `Safepoint cleanup`  |

##### `At safepoint`

|    % |  Time | Count |   Mean |    Max | Child                      |
| ---: | ----: | ----: | -----: | -----: | -------------------------- |
| 6.9% | 7.5ms |   399 | 18.8µs |  0.5ms | `Pause Mark End`           |
| 5.1% | 5.5ms |   362 | 15.3µs |  1.1ms | `Pause Mark Start`         |
| 4.7% | 5.1ms |   399 | 12.7µs |  0.3ms | `Pause Relocate Start`     |
| 0.2% | 0.2ms |    19 | 10.8µs | 22.0µs | `Pause Mark Start (Major)` |

#### Longest instances

Instances of each span with the most time.

##### `Concurrent Mark`

|    % |    Time | Start | Attributes       |
| ---: | ------: | ----: | ---------------- |
| 5.8% | 640.4ms | 6.56s | `generation=old` |
| 5.1% | 558.6ms | 7.86s | `generation=old` |
| 5.0% | 548.9ms | 9.03s | `generation=old` |
| 4.8% | 524.5ms | 4.16s | `generation=old` |
| 4.6% | 504.8ms | 9.63s | `generation=old` |

##### `Safepoint`

|    % |   Time | Start | Attributes                  |
| ---: | -----: | ----: | --------------------------- |
| 4.7% | 71.6ms | 1.95s | `operation=ZMarkStartYoung` |
| 2.3% | 35.3ms | 3.97s | `operation=ZMarkStartYoung` |
| 1.7% | 26.7ms | 6.84s | `operation=ZMarkEndYoung`   |
| 1.3% | 20.2ms | 6.07s | `operation=ZMarkStartYoung` |
| 1.3% | 20.1ms | 7.66s | `operation=ZMarkStartYoung` |

##### `Reaching safepoint`

|    % |   Time | Start |
| ---: | -----: | ----: |
| 5.2% | 71.5ms | 1.95s |
| 2.6% | 35.2ms | 3.97s |
| 1.9% | 26.5ms | 6.84s |
| 1.5% | 20.1ms | 6.07s |
| 1.5% | 20.0ms | 7.66s |

##### `Concurrent Select Relocation Set`

|    % |   Time | Start | Attributes         |
| ---: | -----: | ----: | ------------------ |
| 1.7% | 16.3ms | 8.78s | `generation=young` |
| 1.3% | 12.3ms | 1.45s | `generation=young` |
| 1.2% | 12.0ms | 9.31s | `generation=young` |
| 1.2% | 11.5ms | 5.53s | `generation=young` |
| 1.2% | 11.2ms | 2.16s | `generation=young` |

##### `Concurrent Relocate`

|     % |   Time | Start | Attributes         |
| ----: | -----: | ----: | ------------------ |
| 11.3% | 60.5ms | 1.47s | `generation=young` |
|  5.0% | 26.7ms | 1.37s | `generation=young` |
|  2.5% | 13.3ms | 7.93s | `generation=young` |
|  2.4% | 12.7ms | 1.25s | `generation=young` |
|  2.3% | 12.3ms | 1.60s | `generation=old`   |

##### `Concurrent Process Non-Strong`

|     % |   Time | Start | Attributes       |
| ----: | -----: | ----: | ---------------- |
| 15.2% | 32.4ms | 6.36s | `generation=old` |
| 13.0% | 27.7ms | 4.69s | `generation=old` |
| 12.9% | 27.5ms | 2.46s | `generation=old` |
| 12.3% | 26.2ms | 7.66s | `generation=old` |
| 12.0% | 25.7ms | 5.86s | `generation=old` |

##### `Concurrent Remap Roots`

|     % |   Time | Start | Attributes       |
| ----: | -----: | ----: | ---------------- |
| 12.1% | 14.8ms | 5.89s | `generation=old` |
| 10.6% | 12.9ms | 6.40s | `generation=old` |
|  9.1% | 11.1ms | 7.69s | `generation=old` |
|  8.2% | 10.0ms | 2.50s | `generation=old` |
|  7.4% |  9.1ms | 4.10s | `generation=old` |

##### `At safepoint`

|    % |  Time | Start |
| ---: | ----: | ----: |
| 7.0% | 7.7ms | 6.99s |
| 4.1% | 4.5ms | 4.91s |
| 2.9% | 3.1ms | 6.37s |
| 2.6% | 2.8ms | 1.46s |
| 1.9% | 2.1ms | 4.97s |

##### `Leaving safepoint`

|     % |  Time | Start |
| ----: | ----: | ----: |
| 23.2% | 9.6ms | 2.65s |
| 19.4% | 8.0ms | 6.81s |
|  9.1% | 3.7ms | 5.37s |
|  6.4% | 2.6ms | 2.35s |
|  5.0% | 2.1ms | 2.92s |

##### `Pause Mark End`

|    % |  Time | Start | Attributes         |
| ---: | ----: | ----: | ------------------ |
| 6.1% | 0.5ms | 7.17s | `generation=young` |
| 5.6% | 0.4ms | 4.69s | `generation=old`   |
| 4.1% | 0.3ms | 4.28s | `generation=young` |
| 1.9% | 0.1ms | 2.74s | `generation=young` |
| 1.4% | 0.1ms | 9.83s | `generation=young` |

##### `Safepoint cleanup`

|    % |  Time | Start |
| ---: | ----: | ----: |
| 2.1% | 0.1ms | 8.29s |
| 2.0% | 0.1ms | 1.15s |
| 1.7% | 0.1ms | 7.62s |
| 1.7% | 0.1ms | 7.35s |
| 1.7% | 0.1ms | 3.52s |

##### `Pause Mark Start`

|     % |  Time |  Start | Attributes         |
| ----: | ----: | -----: | ------------------ |
| 19.5% | 1.1ms |  8.01s | `generation=young` |
| 15.6% | 0.9ms |  8.69s | `generation=young` |
|  1.4% | 0.1ms |  6.35s | `generation=young` |
|  1.2% | 0.1ms |  7.38s | `generation=young` |
|  1.2% | 0.1ms | 10.26s | `generation=young` |

##### `Pause Relocate Start`

|    % |  Time | Start | Attributes         |
| ---: | ----: | ----: | ------------------ |
| 5.4% | 0.3ms | 4.84s | `generation=young` |
| 3.7% | 0.2ms | 5.91s | `generation=old`   |
| 2.8% | 0.1ms | 9.59s | `generation=old`   |
| 2.3% | 0.1ms | 3.33s | `generation=young` |
| 2.0% | 0.1ms | 8.11s | `generation=young` |

##### `Allocation Stall`

|      % |  Time | Start | Thread                    |
| -----: | ----: | ----: | ------------------------- |
| 100.0% | 1.4ms | 5.74s | `ForkJoinPool-1-worker-1` |

##### `Concurrent Reset Relocation Set`

|    % |   Time | Start | Attributes         |
| ---: | -----: | ----: | ------------------ |
| 3.4% | 30.0µs | 1.55s | `generation=young` |
| 3.2% | 29.0µs | 1.45s | `generation=young` |
| 2.7% | 24.0µs | 2.60s | `generation=young` |
| 2.0% | 18.0µs | 8.53s | `generation=young` |
| 1.6% | 14.0µs | 7.17s | `generation=young` |

##### `Concurrent Mark Free`

|     % |   Time | Start | Attributes         |
| ----: | -----: | ----: | ------------------ |
| 21.6% |  0.1ms | 1.55s | `generation=young` |
|  4.2% | 17.0µs | 1.18s | `generation=old`   |
|  3.9% | 16.0µs | 2.88s | `generation=young` |
|  0.5% |  2.0µs | 2.55s | `generation=young` |
|  0.5% |  2.0µs | 3.94s | `generation=young` |

##### `Pause Mark Start (Major)`

|     % |   Time | Start | Attributes         |
| ----: | -----: | ----: | ------------------ |
| 10.7% | 22.0µs | 7.31s | `generation=young` |
|  7.3% | 15.0µs | 9.01s | `generation=young` |
|  6.8% | 14.0µs | 3.65s | `generation=young` |
|  5.9% | 12.0µs | 1.16s | `generation=young` |
|  5.9% | 12.0µs | 1.22s | `generation=young` |

### Count

Thread spans with the most occurrences recorded.

|     % | Count | Span                               |
| ----: | ----: | ---------------------------------- |
| 13.0% | 1,183 | `At safepoint`                     |
| 13.0% | 1,183 | `Leaving safepoint`                |
| 13.0% | 1,183 | `Reaching safepoint`               |
| 13.0% | 1,183 | `Safepoint`                        |
| 13.0% | 1,183 | `Safepoint cleanup`                |
|  4.4% |   399 | `Concurrent Mark`                  |
|  4.4% |   399 | `Concurrent Mark Free`             |
|  4.4% |   399 | `Concurrent Relocate`              |
|  4.4% |   399 | `Concurrent Reset Relocation Set`  |
|  4.4% |   399 | `Concurrent Select Relocation Set` |
|  4.4% |   399 | `Pause Mark End`                   |
|  4.4% |   399 | `Pause Relocate Start`             |
|  4.0% |   362 | `Pause Mark Start`                 |
|  0.2% |    19 | `Pause Mark Start (Major)`         |
|  0.2% |    18 | `Concurrent Process Non-Strong`    |
|  0.2% |    18 | `Concurrent Remap Roots`           |
| <0.1% |     1 | `Allocation Stall`                 |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection

|    % | Count | Span                               |
| ---: | ----: | ---------------------------------- |
| 4.4% |   399 | `Concurrent Mark`                  |
| 4.4% |   399 | `Concurrent Mark Free`             |
| 4.4% |   399 | `Concurrent Relocate`              |
| 4.4% |   399 | `Concurrent Reset Relocation Set`  |
| 4.4% |   399 | `Concurrent Select Relocation Set` |
| 0.2% |    18 | `Concurrent Process Non-Strong`    |
| 0.2% |    18 | `Concurrent Remap Roots`           |

##### Other

|     % | Count | Span                 |
| ----: | ----: | -------------------- |
| 13.0% | 1,183 | `At safepoint`       |
| 13.0% | 1,183 | `Leaving safepoint`  |
| 13.0% | 1,183 | `Reaching safepoint` |
| 13.0% | 1,183 | `Safepoint`          |
| 13.0% | 1,183 | `Safepoint cleanup`  |

## Longest async spans

Spans of operations that stay pending while threads do other work. Async spans overlap one another, so their times can sum to more than the trace's duration.

### Elapsed time

Async spans with the most time elapsed from start to end.

|    Time | Count |    Mean |     Max | Span                               |
| ------: | ----: | ------: | ------: | ---------------------------------- |
|   8.14s |    19 | 428.2ms | 723.0ms | `Major Collection`                 |
|   7.98s |   379 |  21.0ms |  94.0ms | `Young Generation`                 |
|   7.76s |   361 |  21.5ms |  86.0ms | `Minor Collection`                 |
|   7.52s |    19 | 395.9ms | 699.0ms | `Old Generation`                   |
| 120.0ms |     1 | 120.0ms | 120.0ms | `Young Generation (Promote All)`   |
|  25.0ms |     1 |  25.0ms |  25.0ms | `Young Generation (Collect Roots)` |

#### Attribute values

Attribute values with the largest contribution to each span's elapsed time.

##### `Major Collection`

|     % |    Time | Count |    Mean |     Max | Attribute | Value             |
| ----: | ------: | ----: | ------: | ------: | --------- | ----------------- |
| 95.2% |   7.74s |    15 | 516.1ms | 723.0ms | `cause`   | `Allocation Rate` |
|  2.6% | 210.0ms |     1 | 210.0ms | 210.0ms | `cause`   | `System.gc()`     |
|  2.3% | 184.0ms |     3 |  61.3ms | 105.0ms | `cause`   | `Warmup`          |
|  5.1% | 415.0ms |     1 | 415.0ms | 415.0ms | `outcome` | `aborted`         |

##### `Young Generation`

|      % |  Time | Count |   Mean |    Max | Attribute    | Value   |
| -----: | ----: | ----: | -----: | -----: | ------------ | ------- |
| 100.0% | 7.98s |   379 | 21.0ms | 94.0ms | `generation` | `young` |

##### `Minor Collection`

|      % |  Time | Count |   Mean |    Max | Attribute | Value             |
| -----: | ----: | ----: | -----: | -----: | --------- | ----------------- |
| 100.0% | 7.76s |   361 | 21.5ms | 86.0ms | `cause`   | `Allocation Rate` |

##### `Old Generation`

|      % |    Time | Count |    Mean |     Max | Attribute    | Value     |
| -----: | ------: | ----: | ------: | ------: | ------------ | --------- |
| 100.0% |   7.52s |    19 | 395.9ms | 699.0ms | `generation` | `old`     |
|   5.3% | 395.0ms |     1 | 395.0ms | 395.0ms | `outcome`    | `aborted` |

##### `Young Generation (Promote All)`

|      % |    Time | Count |    Mean |     Max | Attribute    | Value   |
| -----: | ------: | ----: | ------: | ------: | ------------ | ------- |
| 100.0% | 120.0ms |     1 | 120.0ms | 120.0ms | `generation` | `young` |

##### `Young Generation (Collect Roots)`

|      % |   Time | Count |   Mean |    Max | Attribute    | Value   |
| -----: | -----: | ----: | -----: | -----: | ------------ | ------- |
| 100.0% | 25.0ms |     1 | 25.0ms | 25.0ms | `generation` | `young` |

#### Attribute amounts

Attribute amounts with the largest contribution to each span's elapsed time.

##### `Major Collection`

|     % |  Time | Count | Attribute   |   Total |     Mean |    Max |
| ----: | ----: | ----: | ----------- | ------: | -------: | -----: |
| 94.9% | 7.72s |    18 | `reclaimed` | 514 MiB | 28.6 MiB | 88 MiB |

##### `Young Generation`

|    % |   Time | Count | Attribute   |  Total |   Mean |    Max |
| ---: | -----: | ----: | ----------- | -----: | -----: | -----: |
| 0.2% | 19.0ms |     1 | `reclaimed` | 62 MiB | 62 MiB | 62 MiB |

##### `Minor Collection`

|      % |  Time | Count | Attribute   |    Total |     Mean |     Max |
| -----: | ----: | ----: | ----------- | -------: | -------: | ------: |
| 100.0% | 7.76s |   361 | `reclaimed` | 8.72 GiB | 24.7 MiB | 156 MiB |

#### Parents

Parent spans with the largest contribution to each span's elapsed time.

##### `Young Generation`

|     % |    Time | Count |   Mean |    Max | Parent             |
| ----: | ------: | ----: | -----: | -----: | ------------------ |
| 94.4% |   7.53s |   361 | 20.9ms | 85.0ms | `Minor Collection` |
|  5.6% | 448.0ms |    18 | 24.9ms | 94.0ms | `Major Collection` |

##### `Old Generation`

|      % |  Time | Count |    Mean |     Max | Parent             |
| -----: | ----: | ----: | ------: | ------: | ------------------ |
| 100.0% | 7.52s |    19 | 395.9ms | 699.0ms | `Major Collection` |

##### `Young Generation (Promote All)`

|      % |    Time | Count |    Mean |     Max | Parent             |
| -----: | ------: | ----: | ------: | ------: | ------------------ |
| 100.0% | 120.0ms |     1 | 120.0ms | 120.0ms | `Major Collection` |

##### `Young Generation (Collect Roots)`

|      % |   Time | Count |   Mean |    Max | Parent             |
| -----: | -----: | ----: | -----: | -----: | ------------------ |
| 100.0% | 25.0ms |     1 | 25.0ms | 25.0ms | `Major Collection` |

#### Children

Child spans with the largest contribution to each span's elapsed time.

##### `Major Collection`

|     % |    Time | Count |    Mean |     Max | Child                              |
| ----: | ------: | ----: | ------: | ------: | ---------------------------------- |
| 92.5% |   7.52s |    19 | 395.9ms | 699.0ms | `Old Generation`                   |
|  5.5% | 448.0ms |    18 |  24.9ms |  94.0ms | `Young Generation`                 |
|  1.5% | 120.0ms |     1 | 120.0ms | 120.0ms | `Young Generation (Promote All)`   |
|  0.3% |  25.0ms |     1 |  25.0ms |  25.0ms | `Young Generation (Collect Roots)` |

##### `Young Generation`

|     % |    Time | Count |   Mean |    Max | Child                              |
| ----: | ------: | ----: | -----: | -----: | ---------------------------------- |
| 57.7% |   4.60s |   379 | 12.1ms | 59.8ms | `Concurrent Mark`                  |
| 11.5% | 915.7ms |   379 |  2.4ms | 16.3ms | `Concurrent Select Relocation Set` |
|  5.4% | 426.8ms |   379 |  1.1ms | 26.7ms | `Concurrent Relocate`              |
| <0.1% |   0.8ms |   379 |  2.1µs | 24.0µs | `Concurrent Reset Relocation Set`  |
| <0.1% |   0.3ms |   379 |  0.8µs | 16.0µs | `Concurrent Mark Free`             |

##### `Minor Collection`

|     % |  Time | Count |   Mean |    Max | Child              |
| ----: | ----: | ----: | -----: | -----: | ------------------ |
| 97.0% | 7.53s |   361 | 20.9ms | 85.0ms | `Young Generation` |

##### `Old Generation`

|     % |    Time | Count |    Mean |     Max | Child                              |
| ----: | ------: | ----: | ------: | ------: | ---------------------------------- |
| 84.1% |   6.33s |    18 | 351.5ms | 640.4ms | `Concurrent Mark`                  |
|  2.8% | 213.6ms |    18 |  11.9ms |  32.4ms | `Concurrent Process Non-Strong`    |
|  1.6% | 122.4ms |    18 |   6.8ms |  14.8ms | `Concurrent Remap Roots`           |
|  0.6% |  47.7ms |    18 |   2.7ms |  12.3ms | `Concurrent Relocate`              |
|  0.5% |  34.8ms |    18 |   1.9ms |   4.0ms | `Concurrent Select Relocation Set` |

##### `Young Generation (Promote All)`

|     % |   Time | Count |   Mean |    Max | Child                              |
| ----: | -----: | ----: | -----: | -----: | ---------------------------------- |
| 50.4% | 60.5ms |     1 | 60.5ms | 60.5ms | `Concurrent Relocate`              |
| 36.5% | 43.8ms |     1 | 43.8ms | 43.8ms | `Concurrent Mark`                  |
| 10.3% | 12.3ms |     1 | 12.3ms | 12.3ms | `Concurrent Select Relocation Set` |
| <0.1% | 29.0µs |     1 | 29.0µs | 29.0µs | `Concurrent Reset Relocation Set`  |
| <0.1% |  1.0µs |     1 |  1.0µs |  1.0µs | `Concurrent Mark Free`             |

##### `Young Generation (Collect Roots)`

|     % |   Time | Count |   Mean |    Max | Child                              |
| ----: | -----: | ----: | -----: | -----: | ---------------------------------- |
| 83.6% | 20.9ms |     1 | 20.9ms | 20.9ms | `Concurrent Mark`                  |
| 11.4% |  2.9ms |     1 |  2.9ms |  2.9ms | `Concurrent Select Relocation Set` |
|  0.4% |  0.1ms |     1 |  0.1ms |  0.1ms | `Concurrent Relocate`              |
|  0.4% |  0.1ms |     1 |  0.1ms |  0.1ms | `Concurrent Mark Free`             |
|  0.1% | 30.0µs |     1 | 30.0µs | 30.0µs | `Concurrent Reset Relocation Set`  |

#### Longest instances

Instances of each span with the most time.

##### `Major Collection`

|    % |    Time | Start | Attributes                               |
| ---: | ------: | ----: | ---------------------------------------- |
| 8.9% | 723.0ms | 6.54s | `cause=Allocation Rate, reclaimed=0 B`   |
| 8.1% | 659.0ms | 4.14s | `cause=Allocation Rate, reclaimed=2 MiB` |
| 7.7% | 630.0ms | 7.83s | `cause=Allocation Rate, reclaimed=0 B`   |
| 7.4% | 601.0ms | 9.01s | `cause=Allocation Rate, reclaimed=0 B`   |
| 7.3% | 590.0ms | 5.33s | `cause=Allocation Rate, reclaimed=0 B`   |

##### `Young Generation`

|    % |   Time | Start | Attributes         |
| ---: | -----: | ----: | ------------------ |
| 1.2% | 94.0ms | 1.30s | `generation=young` |
| 1.1% | 85.0ms | 1.95s | `generation=young` |
| 0.9% | 68.0ms | 1.78s | `generation=young` |
| 0.8% | 60.0ms | 7.88s | `generation=young` |
| 0.7% | 57.0ms | 4.68s | `generation=young` |

##### `Minor Collection`

|    % |   Time | Start | Attributes                                |
| ---: | -----: | ----: | ----------------------------------------- |
| 1.1% | 86.0ms | 1.95s | `cause=Allocation Rate, reclaimed=20 MiB` |
| 0.9% | 68.0ms | 1.78s | `cause=Allocation Rate, reclaimed=52 MiB` |
| 0.8% | 60.0ms | 7.88s | `cause=Allocation Rate, reclaimed=0 B`    |
| 0.7% | 57.0ms | 4.68s | `cause=Allocation Rate, reclaimed=2 MiB`  |
| 0.7% | 56.0ms | 5.51s | `cause=Allocation Rate, reclaimed=0 B`    |

##### `Old Generation`

|    % |    Time | Start | Attributes       |
| ---: | ------: | ----: | ---------------- |
| 9.3% | 699.0ms | 6.56s | `generation=old` |
| 8.4% | 634.0ms | 4.16s | `generation=old` |
| 8.0% | 603.0ms | 7.86s | `generation=old` |
| 7.7% | 582.0ms | 9.03s | `generation=old` |
| 7.5% | 567.0ms | 5.36s | `generation=old` |

##### `Young Generation (Promote All)`

|      % |    Time | Start | Attributes         |
| -----: | ------: | ----: | ------------------ |
| 100.0% | 120.0ms | 1.41s | `generation=young` |

##### `Young Generation (Collect Roots)`

|      % |   Time | Start | Attributes         |
| -----: | -----: | ----: | ------------------ |
| 100.0% | 25.0ms | 1.53s | `generation=young` |

### Count

Async spans with the most occurrences recorded.

|     % | Count | Span                               |
| ----: | ----: | ---------------------------------- |
| 48.6% |   379 | `Young Generation`                 |
| 46.3% |   361 | `Minor Collection`                 |
|  2.4% |    19 | `Major Collection`                 |
|  2.4% |    19 | `Old Generation`                   |
|  0.1% |     1 | `Young Generation (Collect Roots)` |
|  0.1% |     1 | `Young Generation (Promote All)`   |

## Gauges

Gauges with the most readings. Means are weighted by how long each level lasted.

| Gauge                             | Readings |             Min |    Mean |              Max |  First |    Last | Trend                  |
| --------------------------------- | -------: | --------------: | ------: | ---------------: | -----: | ------: | ---------------------- |
| `Metaspace used after collection` |      399 | 12 MiB at 1.18s |  12 MiB |  12 MiB at 1.18s | 12 MiB |  12 MiB | `··▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄` |
| `Heap used after collection`      |      380 | 40 MiB at 1.19s | 197 MiB | 370 MiB at 5.56s | 40 MiB | 126 MiB | `··▄▅▆▆▆▆▆▆█▆▅▅▅▆▆▆▆▅` |
| `Heap used before collection`     |      380 | 42 MiB at 1.16s | 202 MiB | 370 MiB at 5.56s | 42 MiB | 148 MiB | `··▄▅▆▆▆▆▆▆█▆▅▅▅▆▆▆▆▅` |
