# Trace diff

Recorded 10,899 → 9,906 events (-993, -9.1%) over 23.02s → 10.66s (-12.357s, -53.7%).

| Category                 | Change |    Delta |               % |            Time |         Count |
| ------------------------ | -----: | -------: | --------------: | --------------: | ------------: |
| Garbage collection       | -52.1% | -13.956s | 116.4% → 120.3% | 26.78s → 12.83s | 3,074 → 2,811 |
| Other                    | -73.5% |  -4.191s |   24.8% → 14.2% |   5.70s → 1.51s | 6,450 → 5,915 |
| Garbage collection pause | -98.4% |  -1.238s |     5.5% → 0.2% |  1.26s → 19.7ms | 1,375 → 1,180 |

Threads run concurrently, so percentages can sum to more than 100%.

## Threads

Threads with the largest change in time in spans.

|  Change |     Delta |            % |            Time |  Count | Thread                     |
| ------: | --------: | -----------: | --------------: | -----: | -------------------------- |
|  -99.5% | -260.01ms | 1.1% → <0.1% | 261.4ms → 1.4ms | 12 → 1 | `ForkJoinPool-1-worker-1`  |
| removed | -133.48ms |  0.6% → 0.0% |   133.5ms → 0ms |  8 → 0 | `ForkJoinPool-1-worker-8`  |
| removed | -133.03ms |  0.6% → 0.0% |   133.0ms → 0ms |  7 → 0 | `ForkJoinPool-1-worker-3`  |
| removed | -103.27ms |  0.4% → 0.0% |   103.3ms → 0ms |  6 → 0 | `ForkJoinPool-1-worker-7`  |
| removed |  -99.54ms |  0.4% → 0.0% |    99.5ms → 0ms |  9 → 0 | `ForkJoinPool-1-worker-10` |
| removed |  -90.48ms |  0.4% → 0.0% |    90.5ms → 0ms |  7 → 0 | `ForkJoinPool-1-worker-6`  |
| removed |  -83.47ms |  0.4% → 0.0% |    83.5ms → 0ms |  6 → 0 | `ForkJoinPool-1-worker-9`  |
| removed |  -82.08ms |  0.4% → 0.0% |    82.1ms → 0ms |  7 → 0 | `ForkJoinPool-1-worker-2`  |
| removed |  -69.45ms |  0.3% → 0.0% |    69.5ms → 0ms |  9 → 0 | `ForkJoinPool-1-worker-5`  |
| removed |  -63.77ms |  0.3% → 0.0% |    63.8ms → 0ms |  7 → 0 | `ForkJoinPool-1-worker-11` |
| removed |  -62.93ms |  0.3% → 0.0% |    62.9ms → 0ms |  6 → 0 | `ForkJoinPool-1-worker-4`  |
| removed |  -41.62ms |  0.2% → 0.0% |    41.6ms → 0ms |  5 → 0 | `ForkJoinPool-1-worker-12` |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

#### Improvements

Thread spans with the largest decrease in time, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

| Change |     Delta |               % |              Time |         Count |            Mean |             Max | Span                               |
| -----: | --------: | --------------: | ----------------: | ------------: | --------------: | --------------: | ---------------------------------- |
| -52.4% |  -12.099s | 100.3% → 103.1% |   23.09s → 10.99s |     436 → 399 | 53.0ms → 27.5ms | 1.09s → 640.4ms | `Concurrent Mark`                  |
| -74.8% |   -4.083s |   23.7% → 12.9% |     5.45s → 1.37s | 1,290 → 1,183 |   4.2ms → 1.2ms | 86.4ms → 71.5ms | `Reaching safepoint`               |
| -99.9% |   -1.223s |    5.3% → <0.1% |     1.22s → 1.4ms |        89 → 1 |  13.8ms → 1.4ms |  49.4ms → 1.4ms | `Allocation Stall`                 |
| -47.6% | -877.67ms |     8.0% → 9.1% |   1.84s → 965.7ms |     436 → 399 |   4.2ms → 2.4ms | 74.2ms → 16.3ms | `Concurrent Select Relocation Set` |
| -58.2% | -745.26ms |     5.6% → 5.0% |   1.28s → 535.1ms |     436 → 399 |   2.9ms → 1.3ms | 83.3ms → 60.5ms | `Concurrent Relocate`              |
| -47.1% | -190.12ms |     1.8% → 2.0% | 403.8ms → 213.6ms |       22 → 18 | 18.4ms → 11.9ms | 74.8ms → 32.4ms | `Concurrent Process Non-Strong`    |
| -43.2% |  -68.78ms |     0.7% → 0.8% |  159.3ms → 90.5ms | 1,290 → 1,183 |           0.1ms |  10.5ms → 7.6ms | `At safepoint`                     |
| -25.9% |  -42.86ms |     0.7% → 1.1% | 165.2ms → 122.4ms |       22 → 18 |   7.5ms → 6.8ms | 17.0ms → 14.8ms | `Concurrent Remap Roots`           |
| -78.4% |  -25.64ms |            0.1% |    32.7ms → 7.1ms | 1,290 → 1,183 |  25.3µs → 6.0µs |   7.2ms → 0.1ms | `Safepoint cleanup`                |
| -25.0% |  -13.71ms |     0.2% → 0.4% |   54.9ms → 41.2ms | 1,290 → 1,183 | 42.6µs → 34.8µs |  14.6ms → 9.6ms | `Leaving safepoint`                |
| -61.8% |   -8.94ms |            0.1% |    14.5ms → 5.5ms |     391 → 362 | 37.0µs → 15.3µs |   7.5ms → 1.1ms | `Pause Mark Start`                 |
| -38.1% |   -4.61ms |            0.1% |    12.1ms → 7.5ms |     436 → 399 | 27.8µs → 18.8µs |   1.1ms → 0.5ms | `Pause Mark End`                   |
| -25.0% |   -1.69ms |           <0.1% |     6.8ms → 5.1ms |     436 → 399 | 15.6µs → 12.7µs |   0.9ms → 0.3ms | `Pause Relocate Start`             |
| -47.1% |   -0.80ms |           <0.1% |     1.7ms → 0.9ms |     436 → 399 |   3.9µs → 2.2µs |  0.5ms → 30.0µs | `Concurrent Reset Relocation Set`  |
| -46.8% |   -0.36ms |           <0.1% |     0.8ms → 0.4ms |     436 → 399 |   1.8µs → 1.0µs |   0.2ms → 0.1ms | `Concurrent Mark Free`             |
| -30.5% |   -0.09ms |           <0.1% |     0.3ms → 0.2ms |       23 → 19 | 12.8µs → 10.8µs | 29.0µs → 22.0µs | `Pause Mark Start (Major)`         |

##### Garbage collection

| Change |     Delta |               % |              Time |     Count |            Mean |             Max | Span                               |
| -----: | --------: | --------------: | ----------------: | --------: | --------------: | --------------: | ---------------------------------- |
| -52.4% |  -12.099s | 100.3% → 103.1% |   23.09s → 10.99s | 436 → 399 | 53.0ms → 27.5ms | 1.09s → 640.4ms | `Concurrent Mark`                  |
| -47.6% | -877.67ms |     8.0% → 9.1% |   1.84s → 965.7ms | 436 → 399 |   4.2ms → 2.4ms | 74.2ms → 16.3ms | `Concurrent Select Relocation Set` |
| -58.2% | -745.26ms |     5.6% → 5.0% |   1.28s → 535.1ms | 436 → 399 |   2.9ms → 1.3ms | 83.3ms → 60.5ms | `Concurrent Relocate`              |
| -47.1% | -190.12ms |     1.8% → 2.0% | 403.8ms → 213.6ms |   22 → 18 | 18.4ms → 11.9ms | 74.8ms → 32.4ms | `Concurrent Process Non-Strong`    |
| -25.9% |  -42.86ms |     0.7% → 1.1% | 165.2ms → 122.4ms |   22 → 18 |   7.5ms → 6.8ms | 17.0ms → 14.8ms | `Concurrent Remap Roots`           |
| -47.1% |   -0.80ms |           <0.1% |     1.7ms → 0.9ms | 436 → 399 |   3.9µs → 2.2µs |  0.5ms → 30.0µs | `Concurrent Reset Relocation Set`  |
| -46.8% |   -0.36ms |           <0.1% |     0.8ms → 0.4ms | 436 → 399 |   1.8µs → 1.0µs |   0.2ms → 0.1ms | `Concurrent Mark Free`             |

##### Other

| Change |    Delta |             % |             Time |         Count |            Mean |             Max | Span                 |
| -----: | -------: | ------------: | ---------------: | ------------: | --------------: | --------------: | -------------------- |
| -74.8% |  -4.083s | 23.7% → 12.9% |    5.45s → 1.37s | 1,290 → 1,183 |   4.2ms → 1.2ms | 86.4ms → 71.5ms | `Reaching safepoint` |
| -43.2% | -68.78ms |   0.7% → 0.8% | 159.3ms → 90.5ms | 1,290 → 1,183 |           0.1ms |  10.5ms → 7.6ms | `At safepoint`       |
| -78.4% | -25.64ms |          0.1% |   32.7ms → 7.1ms | 1,290 → 1,183 |  25.3µs → 6.0µs |   7.2ms → 0.1ms | `Safepoint cleanup`  |
| -25.0% | -13.71ms |   0.2% → 0.4% |  54.9ms → 41.2ms | 1,290 → 1,183 | 42.6µs → 34.8µs |  14.6ms → 9.6ms | `Leaving safepoint`  |

##### Garbage collection pause

| Change |   Delta |            % |           Time |     Count |            Mean |             Max | Span                       |
| -----: | ------: | -----------: | -------------: | --------: | --------------: | --------------: | -------------------------- |
| -99.9% | -1.223s | 5.3% → <0.1% |  1.22s → 1.4ms |    89 → 1 |  13.8ms → 1.4ms |  49.4ms → 1.4ms | `Allocation Stall`         |
| -61.8% | -8.94ms |         0.1% | 14.5ms → 5.5ms | 391 → 362 | 37.0µs → 15.3µs |   7.5ms → 1.1ms | `Pause Mark Start`         |
| -38.1% | -4.61ms |         0.1% | 12.1ms → 7.5ms | 436 → 399 | 27.8µs → 18.8µs |   1.1ms → 0.5ms | `Pause Mark End`           |
| -25.0% | -1.69ms |        <0.1% |  6.8ms → 5.1ms | 436 → 399 | 15.6µs → 12.7µs |   0.9ms → 0.3ms | `Pause Relocate Start`     |
| -30.5% | -0.09ms |        <0.1% |  0.3ms → 0.2ms |   23 → 19 | 12.8µs → 10.8µs | 29.0µs → 22.0µs | `Pause Mark Start (Major)` |

#### Parents

Parent spans with the largest change in contribution to each span's self time.

##### `Concurrent Mark`

| Change |     Delta |             % |             Time |     Count |              Mean |              Max | Parent                             |
| -----: | --------: | ------------: | ---------------: | --------: | ----------------: | ---------------: | ---------------------------------- |
| -55.9% |   -8.005s | 62.1% → 57.6% |   14.33s → 6.33s |   22 → 18 | 651.5ms → 351.5ms |  1.09s → 640.4ms | `Old Generation`                   |
| -46.1% |   -3.937s | 37.0% → 41.8% |    8.54s → 4.60s | 412 → 379 |   20.7ms → 12.1ms | 503.0ms → 59.8ms | `Young Generation`                 |
| -75.5% | -134.77ms |   0.8% → 0.4% | 178.5ms → 43.8ms |         1 |  178.5ms → 43.8ms | 178.5ms → 43.8ms | `Young Generation (Promote All)`   |
| -51.1% |  -21.80ms |          0.2% |  42.7ms → 20.9ms |         1 |   42.7ms → 20.9ms |  42.7ms → 20.9ms | `Young Generation (Collect Roots)` |

##### `Reaching safepoint`

| Change |   Delta |      % |          Time |         Count |          Mean |             Max | Parent      |
| -----: | ------: | -----: | ------------: | ------------: | ------------: | --------------: | ----------- |
| -74.8% | -4.083s | 100.0% | 5.45s → 1.37s | 1,290 → 1,183 | 4.2ms → 1.2ms | 86.4ms → 71.5ms | `Safepoint` |

##### `Concurrent Select Relocation Set`

| Change |     Delta |             % |            Time |     Count |            Mean |             Max | Parent                             |
| -----: | --------: | ------------: | --------------: | --------: | --------------: | --------------: | ---------------------------------- |
| -46.5% | -796.16ms | 92.9% → 94.8% | 1.71s → 915.7ms | 412 → 379 |   4.2ms → 2.4ms | 74.2ms → 16.3ms | `Young Generation`                 |
| -53.8% |  -40.43ms |   4.1% → 3.6% | 75.2ms → 34.8ms |   22 → 18 |   3.4ms → 1.9ms |  10.5ms → 4.0ms | `Old Generation`                   |
| -92.1% |  -33.33ms |   2.0% → 0.3% |  36.2ms → 2.9ms |         1 |  36.2ms → 2.9ms |  36.2ms → 2.9ms | `Young Generation (Collect Roots)` |
| -38.6% |   -7.76ms |   1.1% → 1.3% | 20.1ms → 12.3ms |         1 | 20.1ms → 12.3ms | 20.1ms → 12.3ms | `Young Generation (Promote All)`   |

##### `Concurrent Relocate`

| Change |     Delta |             % |              Time |     Count |            Mean |             Max | Parent                             |
| -----: | --------: | ------------: | ----------------: | --------: | --------------: | --------------: | ---------------------------------- |
| -57.0% | -565.77ms | 77.5% → 79.8% | 992.6ms → 426.8ms | 412 → 379 |   2.4ms → 1.1ms | 83.3ms → 26.7ms | `Young Generation`                 |
| -80.4% | -196.34ms |  19.1% → 8.9% |  244.1ms → 47.7ms |   22 → 18 |  11.1ms → 2.7ms | 72.5ms → 12.3ms | `Old Generation`                   |
| +51.9% |  +20.68ms |  3.1% → 11.3% |   39.8ms → 60.5ms |         1 | 39.8ms → 60.5ms | 39.8ms → 60.5ms | `Young Generation (Promote All)`   |
| -97.7% |   -3.82ms |  0.3% → <0.1% |     3.9ms → 0.1ms |         1 |   3.9ms → 0.1ms |   3.9ms → 0.1ms | `Young Generation (Collect Roots)` |

##### `Concurrent Process Non-Strong`

| Change |     Delta |      % |              Time |   Count |            Mean |             Max | Parent           |
| -----: | --------: | -----: | ----------------: | ------: | --------------: | --------------: | ---------------- |
| -47.1% | -190.12ms | 100.0% | 403.8ms → 213.6ms | 22 → 18 | 18.4ms → 11.9ms | 74.8ms → 32.4ms | `Old Generation` |

##### `At safepoint`

| Change |    Delta |      % |             Time |         Count |  Mean |            Max | Parent      |
| -----: | -------: | -----: | ---------------: | ------------: | ----: | -------------: | ----------- |
| -43.2% | -68.78ms | 100.0% | 159.3ms → 90.5ms | 1,290 → 1,183 | 0.1ms | 10.5ms → 7.6ms | `Safepoint` |

##### `Concurrent Remap Roots`

| Change |    Delta |      % |              Time |   Count |          Mean |             Max | Parent           |
| -----: | -------: | -----: | ----------------: | ------: | ------------: | --------------: | ---------------- |
| -25.9% | -42.86ms | 100.0% | 165.2ms → 122.4ms | 22 → 18 | 7.5ms → 6.8ms | 17.0ms → 14.8ms | `Old Generation` |

##### `Safepoint cleanup`

| Change |    Delta |      % |           Time |         Count |           Mean |           Max | Parent      |
| -----: | -------: | -----: | -------------: | ------------: | -------------: | ------------: | ----------- |
| -78.4% | -25.64ms | 100.0% | 32.7ms → 7.1ms | 1,290 → 1,183 | 25.3µs → 6.0µs | 7.2ms → 0.1ms | `Safepoint` |

##### `Leaving safepoint`

| Change |    Delta |      % |            Time |         Count |            Mean |            Max | Parent      |
| -----: | -------: | -----: | --------------: | ------------: | --------------: | -------------: | ----------- |
| -25.0% | -13.71ms | 100.0% | 54.9ms → 41.2ms | 1,290 → 1,183 | 42.6µs → 34.8µs | 14.6ms → 9.6ms | `Safepoint` |

##### `Pause Mark Start`

| Change |   Delta |      % |           Time |     Count |            Mean |           Max | Parent         |
| -----: | ------: | -----: | -------------: | --------: | --------------: | ------------: | -------------- |
| -61.8% | -8.94ms | 100.0% | 14.5ms → 5.5ms | 391 → 362 | 37.0µs → 15.3µs | 7.5ms → 1.1ms | `At safepoint` |

##### `Pause Mark End`

| Change |   Delta |      % |           Time |     Count |            Mean |           Max | Parent         |
| -----: | ------: | -----: | -------------: | --------: | --------------: | ------------: | -------------- |
| -38.1% | -4.61ms | 100.0% | 12.1ms → 7.5ms | 436 → 399 | 27.8µs → 18.8µs | 1.1ms → 0.5ms | `At safepoint` |

##### `Pause Relocate Start`

| Change |   Delta |      % |          Time |     Count |            Mean |           Max | Parent         |
| -----: | ------: | -----: | ------------: | --------: | --------------: | ------------: | -------------- |
| -25.0% | -1.69ms | 100.0% | 6.8ms → 5.1ms | 436 → 399 | 15.6µs → 12.7µs | 0.9ms → 0.3ms | `At safepoint` |

##### `Concurrent Reset Relocation Set`

|  Change |    Delta |             % |            Time |     Count |            Mean |             Max | Parent                             |
| ------: | -------: | ------------: | --------------: | --------: | --------------: | --------------: | ---------------------------------- |
|  -43.9% |  -0.63ms | 85.6% → 90.8% |   1.4ms → 0.8ms | 412 → 379 |   3.5µs → 2.1µs |  0.5ms → 24.0µs | `Young Generation`                 |
|  -85.3% |  -0.13ms |   9.2% → 2.6% |  0.2ms → 23.0µs |   22 → 18 |   7.1µs → 1.3µs |   0.1ms → 3.0µs | `Old Generation`                   |
|  -60.3% | -44.00µs |   4.3% → 3.2% |  0.1ms → 29.0µs |         1 |  0.1ms → 29.0µs |  0.1ms → 29.0µs | `Young Generation (Promote All)`   |
| +100.0% | +15.00µs |   0.9% → 3.4% | 15.0µs → 30.0µs |         1 | 15.0µs → 30.0µs | 15.0µs → 30.0µs | `Young Generation (Collect Roots)` |

##### `Concurrent Mark Free`

| Change |   Delta |             % |            Time |     Count |          Mean |            Max | Parent                             |
| -----: | ------: | ------------: | --------------: | --------: | ------------: | -------------: | ---------------------------------- |
| -46.9% | -0.26ms | 72.2% → 72.0% |   0.6ms → 0.3ms | 412 → 379 | 1.3µs → 0.8µs | 0.2ms → 16.0µs | `Young Generation`                 |
| -54.6% | -0.11ms | 25.4% → 21.6% |   0.2ms → 0.1ms |         1 | 0.2ms → 0.1ms |  0.2ms → 0.1ms | `Young Generation (Collect Roots)` |
| +38.9% | +7.00µs |   2.4% → 6.1% | 18.0µs → 25.0µs |   22 → 18 | 0.8µs → 1.4µs | 8.0µs → 17.0µs | `Old Generation`                   |

##### `Pause Mark Start (Major)`

| Change |   Delta |      % |          Time |   Count |            Mean |             Max | Parent         |
| -----: | ------: | -----: | ------------: | ------: | --------------: | --------------: | -------------- |
| -30.5% | -0.09ms | 100.0% | 0.3ms → 0.2ms | 23 → 19 | 12.8µs → 10.8µs | 29.0µs → 22.0µs | `At safepoint` |

### Total time

#### Improvements

Thread spans with the largest decrease in time, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

| Change |     Delta |               % |              Time |         Count |            Mean |             Max | Span                               |
| -----: | --------: | --------------: | ----------------: | ------------: | --------------: | --------------: | ---------------------------------- |
| -52.4% |  -12.099s | 100.3% → 103.1% |   23.09s → 10.99s |     436 → 399 | 53.0ms → 27.5ms | 1.09s → 640.4ms | `Concurrent Mark`                  |
| -73.3% |   -4.206s |   24.9% → 14.3% |     5.74s → 1.53s | 1,290 → 1,183 |   4.4ms → 1.3ms | 87.5ms → 71.6ms | `Safepoint`                        |
| -74.8% |   -4.083s |   23.7% → 12.9% |     5.45s → 1.37s | 1,290 → 1,183 |   4.2ms → 1.2ms | 86.4ms → 71.5ms | `Reaching safepoint`               |
| -99.9% |   -1.223s |    5.3% → <0.1% |     1.22s → 1.4ms |        89 → 1 |  13.8ms → 1.4ms |  49.4ms → 1.4ms | `Allocation Stall`                 |
| -47.6% | -877.67ms |     8.0% → 9.1% |   1.84s → 965.7ms |     436 → 399 |   4.2ms → 2.4ms | 74.2ms → 16.3ms | `Concurrent Select Relocation Set` |
| -58.2% | -745.26ms |     5.6% → 5.0% |   1.28s → 535.1ms |     436 → 399 |   2.9ms → 1.3ms | 83.3ms → 60.5ms | `Concurrent Relocate`              |
| -47.1% | -190.12ms |     1.8% → 2.0% | 403.8ms → 213.6ms |       22 → 18 | 18.4ms → 11.9ms | 74.8ms → 32.4ms | `Concurrent Process Non-Strong`    |
| -43.6% |  -84.12ms |     0.8% → 1.0% | 193.0ms → 108.9ms | 1,290 → 1,183 |           0.1ms |  10.5ms → 7.7ms | `At safepoint`                     |
| -25.9% |  -42.86ms |     0.7% → 1.1% | 165.2ms → 122.4ms |       22 → 18 |   7.5ms → 6.8ms | 17.0ms → 14.8ms | `Concurrent Remap Roots`           |
| -78.4% |  -25.64ms |            0.1% |    32.7ms → 7.1ms | 1,290 → 1,183 |  25.3µs → 6.0µs |   7.2ms → 0.1ms | `Safepoint cleanup`                |
| -25.0% |  -13.71ms |     0.2% → 0.4% |   54.9ms → 41.2ms | 1,290 → 1,183 | 42.6µs → 34.8µs |  14.6ms → 9.6ms | `Leaving safepoint`                |
| -61.8% |   -8.94ms |            0.1% |    14.5ms → 5.5ms |     391 → 362 | 37.0µs → 15.3µs |   7.5ms → 1.1ms | `Pause Mark Start`                 |
| -38.1% |   -4.61ms |            0.1% |    12.1ms → 7.5ms |     436 → 399 | 27.8µs → 18.8µs |   1.1ms → 0.5ms | `Pause Mark End`                   |
| -25.0% |   -1.69ms |           <0.1% |     6.8ms → 5.1ms |     436 → 399 | 15.6µs → 12.7µs |   0.9ms → 0.3ms | `Pause Relocate Start`             |
| -47.1% |   -0.80ms |           <0.1% |     1.7ms → 0.9ms |     436 → 399 |   3.9µs → 2.2µs |  0.5ms → 30.0µs | `Concurrent Reset Relocation Set`  |
| -46.8% |   -0.36ms |           <0.1% |     0.8ms → 0.4ms |     436 → 399 |   1.8µs → 1.0µs |   0.2ms → 0.1ms | `Concurrent Mark Free`             |
| -30.5% |   -0.09ms |           <0.1% |     0.3ms → 0.2ms |       23 → 19 | 12.8µs → 10.8µs | 29.0µs → 22.0µs | `Pause Mark Start (Major)`         |

##### Garbage collection

| Change |     Delta |               % |              Time |     Count |            Mean |             Max | Span                               |
| -----: | --------: | --------------: | ----------------: | --------: | --------------: | --------------: | ---------------------------------- |
| -52.4% |  -12.099s | 100.3% → 103.1% |   23.09s → 10.99s | 436 → 399 | 53.0ms → 27.5ms | 1.09s → 640.4ms | `Concurrent Mark`                  |
| -47.6% | -877.67ms |     8.0% → 9.1% |   1.84s → 965.7ms | 436 → 399 |   4.2ms → 2.4ms | 74.2ms → 16.3ms | `Concurrent Select Relocation Set` |
| -58.2% | -745.26ms |     5.6% → 5.0% |   1.28s → 535.1ms | 436 → 399 |   2.9ms → 1.3ms | 83.3ms → 60.5ms | `Concurrent Relocate`              |
| -47.1% | -190.12ms |     1.8% → 2.0% | 403.8ms → 213.6ms |   22 → 18 | 18.4ms → 11.9ms | 74.8ms → 32.4ms | `Concurrent Process Non-Strong`    |
| -25.9% |  -42.86ms |     0.7% → 1.1% | 165.2ms → 122.4ms |   22 → 18 |   7.5ms → 6.8ms | 17.0ms → 14.8ms | `Concurrent Remap Roots`           |
| -47.1% |   -0.80ms |           <0.1% |     1.7ms → 0.9ms | 436 → 399 |   3.9µs → 2.2µs |  0.5ms → 30.0µs | `Concurrent Reset Relocation Set`  |
| -46.8% |   -0.36ms |           <0.1% |     0.8ms → 0.4ms | 436 → 399 |   1.8µs → 1.0µs |   0.2ms → 0.1ms | `Concurrent Mark Free`             |

##### Other

| Change |    Delta |             % |              Time |         Count |            Mean |             Max | Span                 |
| -----: | -------: | ------------: | ----------------: | ------------: | --------------: | --------------: | -------------------- |
| -73.3% |  -4.206s | 24.9% → 14.3% |     5.74s → 1.53s | 1,290 → 1,183 |   4.4ms → 1.3ms | 87.5ms → 71.6ms | `Safepoint`          |
| -74.8% |  -4.083s | 23.7% → 12.9% |     5.45s → 1.37s | 1,290 → 1,183 |   4.2ms → 1.2ms | 86.4ms → 71.5ms | `Reaching safepoint` |
| -43.6% | -84.12ms |   0.8% → 1.0% | 193.0ms → 108.9ms | 1,290 → 1,183 |           0.1ms |  10.5ms → 7.7ms | `At safepoint`       |
| -78.4% | -25.64ms |          0.1% |    32.7ms → 7.1ms | 1,290 → 1,183 |  25.3µs → 6.0µs |   7.2ms → 0.1ms | `Safepoint cleanup`  |
| -25.0% | -13.71ms |   0.2% → 0.4% |   54.9ms → 41.2ms | 1,290 → 1,183 | 42.6µs → 34.8µs |  14.6ms → 9.6ms | `Leaving safepoint`  |

##### Garbage collection pause

| Change |   Delta |            % |           Time |     Count |            Mean |             Max | Span                       |
| -----: | ------: | -----------: | -------------: | --------: | --------------: | --------------: | -------------------------- |
| -99.9% | -1.223s | 5.3% → <0.1% |  1.22s → 1.4ms |    89 → 1 |  13.8ms → 1.4ms |  49.4ms → 1.4ms | `Allocation Stall`         |
| -61.8% | -8.94ms |         0.1% | 14.5ms → 5.5ms | 391 → 362 | 37.0µs → 15.3µs |   7.5ms → 1.1ms | `Pause Mark Start`         |
| -38.1% | -4.61ms |         0.1% | 12.1ms → 7.5ms | 436 → 399 | 27.8µs → 18.8µs |   1.1ms → 0.5ms | `Pause Mark End`           |
| -25.0% | -1.69ms |        <0.1% |  6.8ms → 5.1ms | 436 → 399 | 15.6µs → 12.7µs |   0.9ms → 0.3ms | `Pause Relocate Start`     |
| -30.5% | -0.09ms |        <0.1% |  0.3ms → 0.2ms |   23 → 19 | 12.8µs → 10.8µs | 29.0µs → 22.0µs | `Pause Mark Start (Major)` |

#### Attribute values

Attribute values with the largest change in contribution to each span's total time.

##### `Concurrent Mark`

| Change |   Delta |             % |           Time |     Count |              Mean |              Max | Attribute    | Value   |
| -----: | ------: | ------------: | -------------: | --------: | ----------------: | ---------------: | ------------ | ------- |
| -55.9% | -8.005s | 62.1% → 57.6% | 14.33s → 6.33s |   22 → 18 | 651.5ms → 351.5ms |  1.09s → 640.4ms | `generation` | `old`   |
| -46.7% | -4.094s | 37.9% → 42.4% |  8.76s → 4.66s | 414 → 381 |   21.2ms → 12.2ms | 503.0ms → 59.8ms | `generation` | `young` |

##### `Safepoint`

| Change |     Delta |             % |             Time |     Count |          Mean |             Max | Attribute   | Value                   |
| -----: | --------: | ------------: | ---------------: | --------: | ------------: | --------------: | ----------- | ----------------------- |
| -80.9% |   -1.452s | 31.3% → 22.4% |  1.79s → 342.6ms | 414 → 381 | 4.3ms → 0.9ms | 57.1ms → 26.7ms | `operation` | `ZMarkEndYoung`         |
| -68.4% |   -1.376s | 35.1% → 41.6% |  2.01s → 636.7ms | 391 → 362 | 5.1ms → 1.8ms | 87.5ms → 71.6ms | `operation` | `ZMarkStartYoung`       |
| -69.9% |   -1.183s | 29.5% → 33.3% |  1.69s → 509.5ms | 414 → 381 | 4.1ms → 1.3ms | 65.0ms → 14.9ms | `operation` | `ZRelocateStartYoung`   |
| -92.4% | -137.33ms |   2.6% → 0.7% | 148.7ms → 11.4ms |   23 → 19 | 6.5ms → 0.6ms |  49.4ms → 5.9ms | `operation` | `ZMarkStartYoungAndOld` |
| -72.1% |  -37.65ms |   0.9% → 1.0% |  52.3ms → 14.6ms |   22 → 18 | 2.4ms → 0.8ms |  17.8ms → 4.1ms | `operation` | `ZRelocateStartOld`     |

##### `Concurrent Select Relocation Set`

| Change |     Delta |             % |            Time |     Count |          Mean |             Max | Attribute    | Value   |
| -----: | --------: | ------------: | --------------: | --------: | ------------: | --------------: | ------------ | ------- |
| -47.4% | -837.25ms | 95.9% → 96.4% | 1.77s → 930.9ms | 414 → 381 | 4.3ms → 2.4ms | 74.2ms → 16.3ms | `generation` | `young` |
| -53.8% |  -40.43ms |   4.1% → 3.6% | 75.2ms → 34.8ms |   22 → 18 | 3.4ms → 1.9ms |  10.5ms → 4.0ms | `generation` | `old`   |

##### `Concurrent Relocate`

| Change |     Delta |             % |             Time |     Count |           Mean |             Max | Attribute    | Value   |
| -----: | --------: | ------------: | ---------------: | --------: | -------------: | --------------: | ------------ | ------- |
| -53.0% | -548.92ms | 80.9% → 91.1% |  1.04s → 487.4ms | 414 → 381 |  2.5ms → 1.3ms | 83.3ms → 60.5ms | `generation` | `young` |
| -80.4% | -196.34ms |  19.1% → 8.9% | 244.1ms → 47.7ms |   22 → 18 | 11.1ms → 2.7ms | 72.5ms → 12.3ms | `generation` | `old`   |

##### `Concurrent Process Non-Strong`

| Change |     Delta |      % |              Time |   Count |            Mean |             Max | Attribute    | Value |
| -----: | --------: | -----: | ----------------: | ------: | --------------: | --------------: | ------------ | ----- |
| -47.1% | -190.12ms | 100.0% | 403.8ms → 213.6ms | 22 → 18 | 18.4ms → 11.9ms | 74.8ms → 32.4ms | `generation` | `old` |

##### `Concurrent Remap Roots`

| Change |    Delta |      % |              Time |   Count |          Mean |             Max | Attribute    | Value |
| -----: | -------: | -----: | ----------------: | ------: | ------------: | --------------: | ------------ | ----- |
| -25.9% | -42.86ms | 100.0% | 165.2ms → 122.4ms | 22 → 18 | 7.5ms → 6.8ms | 17.0ms → 14.8ms | `generation` | `old` |

##### `Pause Mark Start`

| Change |   Delta |      % |           Time |     Count |            Mean |           Max | Attribute    | Value   |
| -----: | ------: | -----: | -------------: | --------: | --------------: | ------------: | ------------ | ------- |
| -61.8% | -8.94ms | 100.0% | 14.5ms → 5.5ms | 391 → 362 | 37.0µs → 15.3µs | 7.5ms → 1.1ms | `generation` | `young` |

##### `Pause Mark End`

|  Change |   Delta |             % |           Time |     Count |            Mean |           Max | Attribute    | Value   |
| ------: | ------: | ------------: | -------------: | --------: | --------------: | ------------: | ------------ | ------- |
|  -41.8% | -4.92ms | 97.4% → 91.6% | 11.8ms → 6.9ms | 414 → 381 | 28.5µs → 18.0µs | 1.1ms → 0.5ms | `generation` | `young` |
| +100.6% | +0.32ms |   2.6% → 8.4% |  0.3ms → 0.6ms |   22 → 18 | 14.3µs → 35.1µs | 0.1ms → 0.4ms | `generation` | `old`   |

##### `Pause Relocate Start`

| Change |   Delta |             % |          Time |     Count |            Mean |           Max | Attribute    | Value   |
| -----: | ------: | ------------: | ------------: | --------: | --------------: | ------------: | ------------ | ------- |
| -29.4% | -1.89ms | 94.9% → 89.4% | 6.4ms → 4.5ms | 414 → 381 | 15.5µs → 11.9µs | 0.9ms → 0.3ms | `generation` | `young` |
| +57.4% | +0.20ms |  5.1% → 10.6% | 0.3ms → 0.5ms |   22 → 18 | 15.6µs → 30.0µs | 0.1ms → 0.2ms | `generation` | `old`   |

##### `Concurrent Reset Relocation Set`

| Change |   Delta |             % |           Time |     Count |          Mean |            Max | Attribute    | Value   |
| -----: | ------: | ------------: | -------------: | --------: | ------------: | -------------: | ------------ | ------- |
| -43.2% | -0.66ms | 90.8% → 97.4% |  1.5ms → 0.9ms | 414 → 381 | 3.7µs → 2.3µs | 0.5ms → 30.0µs | `generation` | `young` |
| -85.3% | -0.13ms |   9.2% → 2.6% | 0.2ms → 23.0µs |   22 → 18 | 7.1µs → 1.3µs |  0.1ms → 3.0µs | `generation` | `old`   |

##### `Concurrent Mark Free`

| Change |   Delta |             % |            Time |     Count |          Mean |            Max | Attribute    | Value   |
| -----: | ------: | ------------: | --------------: | --------: | ------------: | -------------: | ------------ | ------- |
| -48.9% | -0.37ms | 97.6% → 93.9% |   0.7ms → 0.4ms | 414 → 381 | 1.8µs → 1.0µs |  0.2ms → 0.1ms | `generation` | `young` |
| +38.9% | +7.00µs |   2.4% → 6.1% | 18.0µs → 25.0µs |   22 → 18 | 0.8µs → 1.4µs | 8.0µs → 17.0µs | `generation` | `old`   |

##### `Pause Mark Start (Major)`

| Change |   Delta |      % |          Time |   Count |            Mean |             Max | Attribute    | Value   |
| -----: | ------: | -----: | ------------: | ------: | --------------: | --------------: | ------------ | ------- |
| -30.5% | -0.09ms | 100.0% | 0.3ms → 0.2ms | 23 → 19 | 12.8µs → 10.8µs | 29.0µs → 22.0µs | `generation` | `young` |

#### Threads

Threads with the largest change in contribution to each span's total time.

##### `Allocation Stall`

|  Change |     Delta |              % |            Time |  Count |           Mean |            Max | Thread                     |
| ------: | --------: | -------------: | --------------: | -----: | -------------: | -------------: | -------------------------- |
|  -99.5% | -260.01ms | 21.3% → 100.0% | 261.4ms → 1.4ms | 12 → 1 | 21.8ms → 1.4ms | 45.2ms → 1.4ms | `ForkJoinPool-1-worker-1`  |
| removed | -133.48ms |   10.9% → 0.0% |   133.5ms → 0ms |  8 → 0 |   16.7ms → 0ms |   49.4ms → 0ms | `ForkJoinPool-1-worker-8`  |
| removed | -133.03ms |   10.9% → 0.0% |   133.0ms → 0ms |  7 → 0 |   19.0ms → 0ms |   46.7ms → 0ms | `ForkJoinPool-1-worker-3`  |
| removed | -103.27ms |    8.4% → 0.0% |   103.3ms → 0ms |  6 → 0 |   17.2ms → 0ms |   41.7ms → 0ms | `ForkJoinPool-1-worker-7`  |
| removed |  -99.54ms |    8.1% → 0.0% |    99.5ms → 0ms |  9 → 0 |   11.1ms → 0ms |   27.9ms → 0ms | `ForkJoinPool-1-worker-10` |

#### Parents

Parent spans with the largest change in contribution to each span's total time.

##### `Concurrent Mark`

| Change |     Delta |             % |             Time |     Count |              Mean |              Max | Parent                             |
| -----: | --------: | ------------: | ---------------: | --------: | ----------------: | ---------------: | ---------------------------------- |
| -55.9% |   -8.005s | 62.1% → 57.6% |   14.33s → 6.33s |   22 → 18 | 651.5ms → 351.5ms |  1.09s → 640.4ms | `Old Generation`                   |
| -46.1% |   -3.937s | 37.0% → 41.8% |    8.54s → 4.60s | 412 → 379 |   20.7ms → 12.1ms | 503.0ms → 59.8ms | `Young Generation`                 |
| -75.5% | -134.77ms |   0.8% → 0.4% | 178.5ms → 43.8ms |         1 |  178.5ms → 43.8ms | 178.5ms → 43.8ms | `Young Generation (Promote All)`   |
| -51.1% |  -21.80ms |          0.2% |  42.7ms → 20.9ms |         1 |   42.7ms → 20.9ms |  42.7ms → 20.9ms | `Young Generation (Collect Roots)` |

##### `Reaching safepoint`

| Change |   Delta |      % |          Time |         Count |          Mean |             Max | Parent      |
| -----: | ------: | -----: | ------------: | ------------: | ------------: | --------------: | ----------- |
| -74.8% | -4.083s | 100.0% | 5.45s → 1.37s | 1,290 → 1,183 | 4.2ms → 1.2ms | 86.4ms → 71.5ms | `Safepoint` |

##### `Concurrent Select Relocation Set`

| Change |     Delta |             % |            Time |     Count |            Mean |             Max | Parent                             |
| -----: | --------: | ------------: | --------------: | --------: | --------------: | --------------: | ---------------------------------- |
| -46.5% | -796.16ms | 92.9% → 94.8% | 1.71s → 915.7ms | 412 → 379 |   4.2ms → 2.4ms | 74.2ms → 16.3ms | `Young Generation`                 |
| -53.8% |  -40.43ms |   4.1% → 3.6% | 75.2ms → 34.8ms |   22 → 18 |   3.4ms → 1.9ms |  10.5ms → 4.0ms | `Old Generation`                   |
| -92.1% |  -33.33ms |   2.0% → 0.3% |  36.2ms → 2.9ms |         1 |  36.2ms → 2.9ms |  36.2ms → 2.9ms | `Young Generation (Collect Roots)` |
| -38.6% |   -7.76ms |   1.1% → 1.3% | 20.1ms → 12.3ms |         1 | 20.1ms → 12.3ms | 20.1ms → 12.3ms | `Young Generation (Promote All)`   |

##### `Concurrent Relocate`

| Change |     Delta |             % |              Time |     Count |            Mean |             Max | Parent                             |
| -----: | --------: | ------------: | ----------------: | --------: | --------------: | --------------: | ---------------------------------- |
| -57.0% | -565.77ms | 77.5% → 79.8% | 992.6ms → 426.8ms | 412 → 379 |   2.4ms → 1.1ms | 83.3ms → 26.7ms | `Young Generation`                 |
| -80.4% | -196.34ms |  19.1% → 8.9% |  244.1ms → 47.7ms |   22 → 18 |  11.1ms → 2.7ms | 72.5ms → 12.3ms | `Old Generation`                   |
| +51.9% |  +20.68ms |  3.1% → 11.3% |   39.8ms → 60.5ms |         1 | 39.8ms → 60.5ms | 39.8ms → 60.5ms | `Young Generation (Promote All)`   |
| -97.7% |   -3.82ms |  0.3% → <0.1% |     3.9ms → 0.1ms |         1 |   3.9ms → 0.1ms |   3.9ms → 0.1ms | `Young Generation (Collect Roots)` |

##### `Concurrent Process Non-Strong`

| Change |     Delta |      % |              Time |   Count |            Mean |             Max | Parent           |
| -----: | --------: | -----: | ----------------: | ------: | --------------: | --------------: | ---------------- |
| -47.1% | -190.12ms | 100.0% | 403.8ms → 213.6ms | 22 → 18 | 18.4ms → 11.9ms | 74.8ms → 32.4ms | `Old Generation` |

##### `At safepoint`

| Change |    Delta |      % |              Time |         Count |  Mean |            Max | Parent      |
| -----: | -------: | -----: | ----------------: | ------------: | ----: | -------------: | ----------- |
| -43.6% | -84.12ms | 100.0% | 193.0ms → 108.9ms | 1,290 → 1,183 | 0.1ms | 10.5ms → 7.7ms | `Safepoint` |

##### `Concurrent Remap Roots`

| Change |    Delta |      % |              Time |   Count |          Mean |             Max | Parent           |
| -----: | -------: | -----: | ----------------: | ------: | ------------: | --------------: | ---------------- |
| -25.9% | -42.86ms | 100.0% | 165.2ms → 122.4ms | 22 → 18 | 7.5ms → 6.8ms | 17.0ms → 14.8ms | `Old Generation` |

##### `Safepoint cleanup`

| Change |    Delta |      % |           Time |         Count |           Mean |           Max | Parent      |
| -----: | -------: | -----: | -------------: | ------------: | -------------: | ------------: | ----------- |
| -78.4% | -25.64ms | 100.0% | 32.7ms → 7.1ms | 1,290 → 1,183 | 25.3µs → 6.0µs | 7.2ms → 0.1ms | `Safepoint` |

##### `Leaving safepoint`

| Change |    Delta |      % |            Time |         Count |            Mean |            Max | Parent      |
| -----: | -------: | -----: | --------------: | ------------: | --------------: | -------------: | ----------- |
| -25.0% | -13.71ms | 100.0% | 54.9ms → 41.2ms | 1,290 → 1,183 | 42.6µs → 34.8µs | 14.6ms → 9.6ms | `Safepoint` |

##### `Pause Mark Start`

| Change |   Delta |      % |           Time |     Count |            Mean |           Max | Parent         |
| -----: | ------: | -----: | -------------: | --------: | --------------: | ------------: | -------------- |
| -61.8% | -8.94ms | 100.0% | 14.5ms → 5.5ms | 391 → 362 | 37.0µs → 15.3µs | 7.5ms → 1.1ms | `At safepoint` |

##### `Pause Mark End`

| Change |   Delta |      % |           Time |     Count |            Mean |           Max | Parent         |
| -----: | ------: | -----: | -------------: | --------: | --------------: | ------------: | -------------- |
| -38.1% | -4.61ms | 100.0% | 12.1ms → 7.5ms | 436 → 399 | 27.8µs → 18.8µs | 1.1ms → 0.5ms | `At safepoint` |

##### `Pause Relocate Start`

| Change |   Delta |      % |          Time |     Count |            Mean |           Max | Parent         |
| -----: | ------: | -----: | ------------: | --------: | --------------: | ------------: | -------------- |
| -25.0% | -1.69ms | 100.0% | 6.8ms → 5.1ms | 436 → 399 | 15.6µs → 12.7µs | 0.9ms → 0.3ms | `At safepoint` |

##### `Concurrent Reset Relocation Set`

|  Change |    Delta |             % |            Time |     Count |            Mean |             Max | Parent                             |
| ------: | -------: | ------------: | --------------: | --------: | --------------: | --------------: | ---------------------------------- |
|  -43.9% |  -0.63ms | 85.6% → 90.8% |   1.4ms → 0.8ms | 412 → 379 |   3.5µs → 2.1µs |  0.5ms → 24.0µs | `Young Generation`                 |
|  -85.3% |  -0.13ms |   9.2% → 2.6% |  0.2ms → 23.0µs |   22 → 18 |   7.1µs → 1.3µs |   0.1ms → 3.0µs | `Old Generation`                   |
|  -60.3% | -44.00µs |   4.3% → 3.2% |  0.1ms → 29.0µs |         1 |  0.1ms → 29.0µs |  0.1ms → 29.0µs | `Young Generation (Promote All)`   |
| +100.0% | +15.00µs |   0.9% → 3.4% | 15.0µs → 30.0µs |         1 | 15.0µs → 30.0µs | 15.0µs → 30.0µs | `Young Generation (Collect Roots)` |

##### `Concurrent Mark Free`

| Change |   Delta |             % |            Time |     Count |          Mean |            Max | Parent                             |
| -----: | ------: | ------------: | --------------: | --------: | ------------: | -------------: | ---------------------------------- |
| -46.9% | -0.26ms | 72.2% → 72.0% |   0.6ms → 0.3ms | 412 → 379 | 1.3µs → 0.8µs | 0.2ms → 16.0µs | `Young Generation`                 |
| -54.6% | -0.11ms | 25.4% → 21.6% |   0.2ms → 0.1ms |         1 | 0.2ms → 0.1ms |  0.2ms → 0.1ms | `Young Generation (Collect Roots)` |
| +38.9% | +7.00µs |   2.4% → 6.1% | 18.0µs → 25.0µs |   22 → 18 | 0.8µs → 1.4µs | 8.0µs → 17.0µs | `Old Generation`                   |

##### `Pause Mark Start (Major)`

| Change |   Delta |      % |          Time |   Count |            Mean |             Max | Parent         |
| -----: | ------: | -----: | ------------: | ------: | --------------: | --------------: | -------------- |
| -30.5% | -0.09ms | 100.0% | 0.3ms → 0.2ms | 23 → 19 | 12.8µs → 10.8µs | 29.0µs → 22.0µs | `At safepoint` |

#### Children

Child spans with the largest change in contribution to each span's total time.

##### `Safepoint`

| Change |    Delta |             % |              Time |         Count |            Mean |             Max | Child                |
| -----: | -------: | ------------: | ----------------: | ------------: | --------------: | --------------: | -------------------- |
| -74.8% |  -4.083s | 95.1% → 89.7% |     5.45s → 1.37s | 1,290 → 1,183 |   4.2ms → 1.2ms | 86.4ms → 71.5ms | `Reaching safepoint` |
| -43.6% | -84.12ms |   3.4% → 7.1% | 193.0ms → 108.9ms | 1,290 → 1,183 |           0.1ms |  10.5ms → 7.7ms | `At safepoint`       |
| -78.4% | -25.64ms |   0.6% → 0.5% |    32.7ms → 7.1ms | 1,290 → 1,183 |  25.3µs → 6.0µs |   7.2ms → 0.1ms | `Safepoint cleanup`  |
| -25.0% | -13.71ms |   1.0% → 2.7% |   54.9ms → 41.2ms | 1,290 → 1,183 | 42.6µs → 34.8µs |  14.6ms → 9.6ms | `Leaving safepoint`  |

##### `At safepoint`

| Change |   Delta |           % |           Time |     Count |            Mean |             Max | Child                      |
| -----: | ------: | ----------: | -------------: | --------: | --------------: | --------------: | -------------------------- |
| -61.8% | -8.94ms | 7.5% → 5.1% | 14.5ms → 5.5ms | 391 → 362 | 37.0µs → 15.3µs |   7.5ms → 1.1ms | `Pause Mark Start`         |
| -38.1% | -4.61ms | 6.3% → 6.9% | 12.1ms → 7.5ms | 436 → 399 | 27.8µs → 18.8µs |   1.1ms → 0.5ms | `Pause Mark End`           |
| -25.0% | -1.69ms | 3.5% → 4.7% |  6.8ms → 5.1ms | 436 → 399 | 15.6µs → 12.7µs |   0.9ms → 0.3ms | `Pause Relocate Start`     |
| -30.5% | -0.09ms |        0.2% |  0.3ms → 0.2ms |   23 → 19 | 12.8µs → 10.8µs | 29.0µs → 22.0µs | `Pause Mark Start (Major)` |

### Count

#### Improvements

Thread spans with the largest decrease in occurrences recorded. Categories account for at least 1.0% of self time on the base or the current side.

| Change | Delta |             % |         Count | Span                               |
| -----: | ----: | ------------: | ------------: | ---------------------------------- |
|  -8.3% |  -107 | 12.8% → 13.0% | 1,290 → 1,183 | `Safepoint`                        |
|  -8.3% |  -107 | 12.8% → 13.0% | 1,290 → 1,183 | `Reaching safepoint`               |
|  -8.3% |  -107 | 12.8% → 13.0% | 1,290 → 1,183 | `Safepoint cleanup`                |
|  -8.3% |  -107 | 12.8% → 13.0% | 1,290 → 1,183 | `At safepoint`                     |
|  -8.3% |  -107 | 12.8% → 13.0% | 1,290 → 1,183 | `Leaving safepoint`                |
| -98.9% |   -88 |  0.9% → <0.1% |        89 → 1 | `Allocation Stall`                 |
|  -8.5% |   -37 |   4.3% → 4.4% |     436 → 399 | `Concurrent Mark`                  |
|  -8.5% |   -37 |   4.3% → 4.4% |     436 → 399 | `Concurrent Mark Free`             |
|  -8.5% |   -37 |   4.3% → 4.4% |     436 → 399 | `Concurrent Reset Relocation Set`  |
|  -8.5% |   -37 |   4.3% → 4.4% |     436 → 399 | `Concurrent Select Relocation Set` |
|  -8.5% |   -37 |   4.3% → 4.4% |     436 → 399 | `Concurrent Relocate`              |
|  -8.5% |   -37 |   4.3% → 4.4% |     436 → 399 | `Pause Mark End`                   |
|  -8.5% |   -37 |   4.3% → 4.4% |     436 → 399 | `Pause Relocate Start`             |
|  -7.4% |   -29 |   3.9% → 4.0% |     391 → 362 | `Pause Mark Start`                 |
| -18.2% |    -4 |          0.2% |       22 → 18 | `Concurrent Process Non-Strong`    |
| -18.2% |    -4 |          0.2% |       22 → 18 | `Concurrent Remap Roots`           |
| -17.4% |    -4 |          0.2% |       23 → 19 | `Pause Mark Start (Major)`         |

##### Garbage collection

| Change | Delta |           % |     Count | Span                               |
| -----: | ----: | ----------: | --------: | ---------------------------------- |
|  -8.5% |   -37 | 4.3% → 4.4% | 436 → 399 | `Concurrent Mark`                  |
|  -8.5% |   -37 | 4.3% → 4.4% | 436 → 399 | `Concurrent Mark Free`             |
|  -8.5% |   -37 | 4.3% → 4.4% | 436 → 399 | `Concurrent Reset Relocation Set`  |
|  -8.5% |   -37 | 4.3% → 4.4% | 436 → 399 | `Concurrent Select Relocation Set` |
|  -8.5% |   -37 | 4.3% → 4.4% | 436 → 399 | `Concurrent Relocate`              |
| -18.2% |    -4 |        0.2% |   22 → 18 | `Concurrent Process Non-Strong`    |
| -18.2% |    -4 |        0.2% |   22 → 18 | `Concurrent Remap Roots`           |

##### Other

| Change | Delta |             % |         Count | Span                 |
| -----: | ----: | ------------: | ------------: | -------------------- |
|  -8.3% |  -107 | 12.8% → 13.0% | 1,290 → 1,183 | `Safepoint`          |
|  -8.3% |  -107 | 12.8% → 13.0% | 1,290 → 1,183 | `Reaching safepoint` |
|  -8.3% |  -107 | 12.8% → 13.0% | 1,290 → 1,183 | `Safepoint cleanup`  |
|  -8.3% |  -107 | 12.8% → 13.0% | 1,290 → 1,183 | `At safepoint`       |
|  -8.3% |  -107 | 12.8% → 13.0% | 1,290 → 1,183 | `Leaving safepoint`  |

##### Garbage collection pause

| Change | Delta |            % |     Count | Span                       |
| -----: | ----: | -----------: | --------: | -------------------------- |
| -98.9% |   -88 | 0.9% → <0.1% |    89 → 1 | `Allocation Stall`         |
|  -8.5% |   -37 |  4.3% → 4.4% | 436 → 399 | `Pause Mark End`           |
|  -8.5% |   -37 |  4.3% → 4.4% | 436 → 399 | `Pause Relocate Start`     |
|  -7.4% |   -29 |  3.9% → 4.0% | 391 → 362 | `Pause Mark Start`         |
| -17.4% |    -4 |         0.2% |   23 → 19 | `Pause Mark Start (Major)` |

## Longest async spans

Spans of operations that stay pending while threads do other work. Async spans overlap one another, so their times can sum to more than the trace's duration.

### Elapsed time

#### Improvements

Async spans with the largest decrease in time elapsed from start to end.

| Change |     Delta |              Time |     Count |              Mean |               Max | Span                               |
| -----: | --------: | ----------------: | --------: | ----------------: | ----------------: | ---------------------------------- |
| -56.2% |  -10.449s |    18.59s → 8.14s |   23 → 19 | 808.0ms → 428.2ms |   1.28s → 723.0ms | `Major Collection`                 |
| -55.4% |   -9.917s |    17.89s → 7.98s | 412 → 379 |   43.4ms → 21.0ms |  604.0ms → 94.0ms | `Young Generation`                 |
| -55.0% |   -9.195s |    16.72s → 7.52s |   23 → 19 | 726.9ms → 395.9ms |   1.22s → 699.0ms | `Old Generation`                   |
| -53.5% |   -8.937s |    16.70s → 7.76s | 390 → 361 |   42.8ms → 21.5ms |  606.0ms → 86.0ms | `Minor Collection`                 |
| -50.0% | -120.00ms | 240.0ms → 120.0ms |         1 | 240.0ms → 120.0ms | 240.0ms → 120.0ms | `Young Generation (Promote All)`   |
| -75.0% |  -75.00ms |  100.0ms → 25.0ms |         1 |  100.0ms → 25.0ms |  100.0ms → 25.0ms | `Young Generation (Collect Roots)` |

#### Attribute values

Attribute values with the largest change in contribution to each span's elapsed time.

##### `Major Collection`

| Change |     Delta |             % |              Time |   Count |              Mean |               Max | Attribute | Value             |
| -----: | --------: | ------------: | ----------------: | ------: | ----------------: | ----------------: | --------- | ----------------- |
| -53.6% |   -8.949s | 89.8% → 95.2% |    16.69s → 7.74s | 19 → 15 | 878.5ms → 516.1ms |   1.28s → 723.0ms | `cause`   | `Allocation Rate` |
| -87.3% |   -1.264s |   7.8% → 2.3% |   1.45s → 184.0ms |       3 |  482.7ms → 61.3ms |   1.11s → 105.0ms | `cause`   | `Warmup`          |
| -52.9% | -236.00ms |   2.4% → 2.6% | 446.0ms → 210.0ms |       1 | 446.0ms → 210.0ms | 446.0ms → 210.0ms | `cause`   | `System.gc()`     |
| +23.5% |  +79.00ms |   1.8% → 5.1% | 336.0ms → 415.0ms |       1 | 336.0ms → 415.0ms | 336.0ms → 415.0ms | `outcome` | `aborted`         |

##### `Young Generation`

| Change |   Delta |      % |           Time |     Count |            Mean |              Max | Attribute    | Value   |
| -----: | ------: | -----: | -------------: | --------: | --------------: | ---------------: | ------------ | ------- |
| -55.4% | -9.917s | 100.0% | 17.89s → 7.98s | 412 → 379 | 43.4ms → 21.0ms | 604.0ms → 94.0ms | `generation` | `young` |

##### `Old Generation`

| Change |     Delta |           % |              Time |   Count |              Mean |               Max | Attribute    | Value     |
| -----: | --------: | ----------: | ----------------: | ------: | ----------------: | ----------------: | ------------ | --------- |
| -55.0% |   -9.195s |      100.0% |    16.72s → 7.52s | 23 → 19 | 726.9ms → 395.9ms |   1.22s → 699.0ms | `generation` | `old`     |
| +40.6% | +114.00ms | 1.7% → 5.3% | 281.0ms → 395.0ms |       1 | 281.0ms → 395.0ms | 281.0ms → 395.0ms | `outcome`    | `aborted` |

##### `Minor Collection`

|  Change |    Delta |              % |           Time |     Count |            Mean |              Max | Attribute | Value              |
| ------: | -------: | -------------: | -------------: | --------: | --------------: | ---------------: | --------- | ------------------ |
|  -53.3% |  -8.868s | 99.6% → 100.0% | 16.63s → 7.76s | 389 → 361 | 42.7ms → 21.5ms | 606.0ms → 86.0ms | `cause`   | `Allocation Rate`  |
| removed | -69.00ms |    0.4% → 0.0% |   69.0ms → 0ms |     1 → 0 |    69.0ms → 0ms |     69.0ms → 0ms | `cause`   | `Allocation Stall` |

##### `Young Generation (Promote All)`

| Change |     Delta |      % |              Time | Count |              Mean |               Max | Attribute    | Value   |
| -----: | --------: | -----: | ----------------: | ----: | ----------------: | ----------------: | ------------ | ------- |
| -50.0% | -120.00ms | 100.0% | 240.0ms → 120.0ms |     1 | 240.0ms → 120.0ms | 240.0ms → 120.0ms | `generation` | `young` |

##### `Young Generation (Collect Roots)`

| Change |    Delta |      % |             Time | Count |             Mean |              Max | Attribute    | Value   |
| -----: | -------: | -----: | ---------------: | ----: | ---------------: | ---------------: | ------------ | ------- |
| -75.0% | -75.00ms | 100.0% | 100.0ms → 25.0ms |     1 | 100.0ms → 25.0ms | 100.0ms → 25.0ms | `generation` | `young` |

#### Attribute amounts

Attribute amounts of each span with the largest relative change.

##### `Major Collection`

|             % |           Time |   Count | Attribute   | Change |   Delta |             Total |                Mean |              Max |
| ------------: | -------------: | ------: | ----------- | -----: | ------: | ----------------: | ------------------: | ---------------: |
| 98.2% → 94.9% | 18.25s → 7.72s | 22 → 18 | `reclaimed` |  -7.9% | -44 MiB | 558 MiB → 514 MiB | 25.4 MiB → 28.6 MiB | 108 MiB → 88 MiB |

##### `Young Generation`

|           % |            Time | Count | Attribute   | Change |   Delta |        Total |         Mean |          Max |
| ----------: | --------------: | ----: | ----------- | -----: | ------: | -----------: | -----------: | -----------: |
| 0.3% → 0.2% | 53.0ms → 19.0ms |     1 | `reclaimed` |    new | +62 MiB | 0 B → 62 MiB | 0 B → 62 MiB | 0 B → 62 MiB |

##### `Minor Collection`

|      % |           Time |     Count | Attribute   | Change |      Delta |               Total |                Mean |               Max |
| -----: | -------------: | --------: | ----------- | -----: | ---------: | ------------------: | ------------------: | ----------------: |
| 100.0% | 16.70s → 7.76s | 390 → 361 | `reclaimed` | -14.6% | -1.492 GiB | 10.2 GiB → 8.72 GiB | 26.8 MiB → 24.7 MiB | 216 MiB → 156 MiB |

#### Parents

Parent spans with the largest change in contribution to each span's elapsed time.

##### `Young Generation`

| Change |   Delta |             % |            Time |     Count |            Mean |              Max | Parent             |
| -----: | ------: | ------------: | --------------: | --------: | --------------: | ---------------: | ------------------ |
| -54.2% | -8.897s | 91.8% → 94.4% |  16.42s → 7.53s | 390 → 361 | 42.1ms → 20.9ms | 604.0ms → 85.0ms | `Minor Collection` |
| -69.5% | -1.020s |   8.2% → 5.6% | 1.47s → 448.0ms |   22 → 18 | 66.7ms → 24.9ms | 483.0ms → 94.0ms | `Major Collection` |

##### `Old Generation`

| Change |   Delta |      % |           Time |   Count |              Mean |             Max | Parent             |
| -----: | ------: | -----: | -------------: | ------: | ----------------: | --------------: | ------------------ |
| -55.0% | -9.195s | 100.0% | 16.72s → 7.52s | 23 → 19 | 726.9ms → 395.9ms | 1.22s → 699.0ms | `Major Collection` |

##### `Young Generation (Promote All)`

| Change |     Delta |      % |              Time | Count |              Mean |               Max | Parent             |
| -----: | --------: | -----: | ----------------: | ----: | ----------------: | ----------------: | ------------------ |
| -50.0% | -120.00ms | 100.0% | 240.0ms → 120.0ms |     1 | 240.0ms → 120.0ms | 240.0ms → 120.0ms | `Major Collection` |

##### `Young Generation (Collect Roots)`

| Change |    Delta |      % |             Time | Count |             Mean |              Max | Parent             |
| -----: | -------: | -----: | ---------------: | ----: | ---------------: | ---------------: | ------------------ |
| -75.0% | -75.00ms | 100.0% | 100.0ms → 25.0ms |     1 | 100.0ms → 25.0ms | 100.0ms → 25.0ms | `Major Collection` |

#### Children

Child spans with the largest change in contribution to each span's elapsed time.

##### `Major Collection`

| Change |     Delta |             % |              Time |   Count |              Mean |               Max | Child                              |
| -----: | --------: | ------------: | ----------------: | ------: | ----------------: | ----------------: | ---------------------------------- |
| -55.0% |   -9.195s | 90.0% → 92.5% |    16.72s → 7.52s | 23 → 19 | 726.9ms → 395.9ms |   1.22s → 699.0ms | `Old Generation`                   |
| -69.5% |   -1.020s |   7.9% → 5.5% |   1.47s → 448.0ms | 22 → 18 |   66.7ms → 24.9ms |  483.0ms → 94.0ms | `Young Generation`                 |
| -50.0% | -120.00ms |   1.3% → 1.5% | 240.0ms → 120.0ms |       1 | 240.0ms → 120.0ms | 240.0ms → 120.0ms | `Young Generation (Promote All)`   |
| -75.0% |  -75.00ms |   0.5% → 0.3% |  100.0ms → 25.0ms |       1 |  100.0ms → 25.0ms |  100.0ms → 25.0ms | `Young Generation (Collect Roots)` |

##### `Young Generation`

| Change |     Delta |             % |              Time |     Count |            Mean |              Max | Child                              |
| -----: | --------: | ------------: | ----------------: | --------: | --------------: | ---------------: | ---------------------------------- |
| -46.1% |   -3.937s | 47.7% → 57.7% |     8.54s → 4.60s | 412 → 379 | 20.7ms → 12.1ms | 503.0ms → 59.8ms | `Concurrent Mark`                  |
| -46.5% | -796.16ms |  9.6% → 11.5% |   1.71s → 915.7ms | 412 → 379 |   4.2ms → 2.4ms |  74.2ms → 16.3ms | `Concurrent Select Relocation Set` |
| -57.0% | -565.77ms |   5.5% → 5.4% | 992.6ms → 426.8ms | 412 → 379 |   2.4ms → 1.1ms |  83.3ms → 26.7ms | `Concurrent Relocate`              |
| -43.9% |   -0.63ms |         <0.1% |     1.4ms → 0.8ms | 412 → 379 |   3.5µs → 2.1µs |   0.5ms → 24.0µs | `Concurrent Reset Relocation Set`  |
| -46.9% |   -0.26ms |         <0.1% |     0.6ms → 0.3ms | 412 → 379 |   1.3µs → 0.8µs |   0.2ms → 16.0µs | `Concurrent Mark Free`             |

##### `Old Generation`

| Change |     Delta |             % |              Time |   Count |              Mean |             Max | Child                              |
| -----: | --------: | ------------: | ----------------: | ------: | ----------------: | --------------: | ---------------------------------- |
| -55.9% |   -8.005s | 85.7% → 84.1% |    14.33s → 6.33s | 22 → 18 | 651.5ms → 351.5ms | 1.09s → 640.4ms | `Concurrent Mark`                  |
| -80.4% | -196.34ms |   1.5% → 0.6% |  244.1ms → 47.7ms | 22 → 18 |    11.1ms → 2.7ms | 72.5ms → 12.3ms | `Concurrent Relocate`              |
| -47.1% | -190.12ms |   2.4% → 2.8% | 403.8ms → 213.6ms | 22 → 18 |   18.4ms → 11.9ms | 74.8ms → 32.4ms | `Concurrent Process Non-Strong`    |
| -25.9% |  -42.86ms |   1.0% → 1.6% | 165.2ms → 122.4ms | 22 → 18 |     7.5ms → 6.8ms | 17.0ms → 14.8ms | `Concurrent Remap Roots`           |
| -53.8% |  -40.43ms |   0.4% → 0.5% |   75.2ms → 34.8ms | 22 → 18 |     3.4ms → 1.9ms |  10.5ms → 4.0ms | `Concurrent Select Relocation Set` |

##### `Minor Collection`

| Change |   Delta |             % |           Time |     Count |            Mean |              Max | Child              |
| -----: | ------: | ------------: | -------------: | --------: | --------------: | ---------------: | ------------------ |
| -54.2% | -8.897s | 98.4% → 97.0% | 16.42s → 7.53s | 390 → 361 | 42.1ms → 20.9ms | 604.0ms → 85.0ms | `Young Generation` |

##### `Young Generation (Promote All)`

| Change |     Delta |             % |             Time | Count |             Mean |              Max | Child                              |
| -----: | --------: | ------------: | ---------------: | ----: | ---------------: | ---------------: | ---------------------------------- |
| -75.5% | -134.77ms | 74.4% → 36.5% | 178.5ms → 43.8ms |     1 | 178.5ms → 43.8ms | 178.5ms → 43.8ms | `Concurrent Mark`                  |
| +51.9% |  +20.68ms | 16.6% → 50.4% |  39.8ms → 60.5ms |     1 |  39.8ms → 60.5ms |  39.8ms → 60.5ms | `Concurrent Relocate`              |
| -38.6% |   -7.76ms |  8.4% → 10.3% |  20.1ms → 12.3ms |     1 |  20.1ms → 12.3ms |  20.1ms → 12.3ms | `Concurrent Select Relocation Set` |
| -60.3% |  -44.00µs |         <0.1% |   0.1ms → 29.0µs |     1 |   0.1ms → 29.0µs |   0.1ms → 29.0µs | `Concurrent Reset Relocation Set`  |

##### `Young Generation (Collect Roots)`

|  Change |    Delta |             % |            Time | Count |            Mean |             Max | Child                              |
| ------: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | ---------------------------------- |
|  -92.1% | -33.33ms | 36.2% → 11.4% |  36.2ms → 2.9ms |     1 |  36.2ms → 2.9ms |  36.2ms → 2.9ms | `Concurrent Select Relocation Set` |
|  -51.1% | -21.80ms | 42.7% → 83.6% | 42.7ms → 20.9ms |     1 | 42.7ms → 20.9ms | 42.7ms → 20.9ms | `Concurrent Mark`                  |
|  -97.7% |  -3.82ms |   3.9% → 0.4% |   3.9ms → 0.1ms |     1 |   3.9ms → 0.1ms |   3.9ms → 0.1ms | `Concurrent Relocate`              |
|  -54.6% |  -0.11ms |   0.2% → 0.4% |   0.2ms → 0.1ms |     1 |   0.2ms → 0.1ms |   0.2ms → 0.1ms | `Concurrent Mark Free`             |
| +100.0% | +15.00µs |  <0.1% → 0.1% | 15.0µs → 30.0µs |     1 | 15.0µs → 30.0µs | 15.0µs → 30.0µs | `Concurrent Reset Relocation Set`  |

### Count

#### Improvements

Async spans with the largest decrease in occurrences recorded.

| Change | Delta |             % |     Count | Span               |
| -----: | ----: | ------------: | --------: | ------------------ |
|  -8.0% |   -33 | 48.5% → 48.6% | 412 → 379 | `Young Generation` |
|  -7.4% |   -29 | 45.9% → 46.3% | 390 → 361 | `Minor Collection` |
| -17.4% |    -4 |   2.7% → 2.4% |   23 → 19 | `Major Collection` |
| -17.4% |    -4 |   2.7% → 2.4% |   23 → 19 | `Old Generation`   |

## Gauges

Gauges with the largest relative change in their last reading. Means are weighted by how long each level lasted.

| Gauge                             | Change |   Delta |  Readings |                               Min |              Mean |                                  Max |           First |              Last | Trend                                         |
| --------------------------------- | -----: | ------: | --------: | --------------------------------: | ----------------: | -----------------------------------: | --------------: | ----------------: | --------------------------------------------- |
| `Heap used after collection`      | -16.0% | -24 MiB | 413 → 380 | 38 MiB at 2.33s → 40 MiB at 1.19s | 205 MiB → 197 MiB | 398 MiB at 21.53s → 370 MiB at 5.56s | 38 MiB → 40 MiB | 150 MiB → 126 MiB | `··▃▃▅▆▇▆▆▆▇▆▆▇▆█████ → ··▃▄▅▅▅▆▅▆▇▅▅▅▅▆▆▅▅▅` |
| `Heap used before collection`     | -14.9% | -26 MiB | 413 → 380 | 40 MiB at 2.19s → 42 MiB at 1.16s | 212 MiB → 202 MiB | 400 MiB at 18.50s → 370 MiB at 5.56s | 40 MiB → 42 MiB | 174 MiB → 148 MiB | `·▁▃▃▅▆▇▆▆▆▇▆▆▇▆█████ → ··▃▄▅▅▅▆▅▆▇▆▅▅▅▆▆▆▅▅` |
| `Metaspace used after collection` |  +9.1% |  +1 MiB | 436 → 399 |  8 MiB at 2.26s → 12 MiB at 1.18s | 10.7 MiB → 12 MiB |    11 MiB at 4.52s → 12 MiB at 1.18s |  8 MiB → 12 MiB |   11 MiB → 12 MiB | `·▁▁▆▆▆▆▆▆▆▆▆▆▆▆▆▆▆▆▆ → ··██████████████████` |
