# Trace diff

Recorded 2,762 → 2,595 events (-167, -6.0%) over 28.76s → 7.59s (-21.170s, -73.6%).

| Category                 | Change |     Delta |               % |              Time |         Count |
| ------------------------ | -----: | --------: | --------------: | ----------------: | ------------: |
| Garbage collection pause | -81.9% |  -52.693s | 223.8% → 153.7% | 1m 4.36s → 11.67s |     735 → 672 |
| Garbage collection       | -80.3% |  -18.483s |   80.0% → 59.7% |    23.02s → 4.53s |     637 → 603 |
| Other                    | -93.4% | -412.58ms |     1.5% → 0.4% |  441.9ms → 29.3ms | 1,390 → 1,320 |

Threads run concurrently, so percentages can sum to more than 100%.

## Threads

Threads with the largest change in time in spans.

| Change |     Delta |             % |            Time |   Count | Thread                     |
| -----: | --------: | ------------: | --------------: | ------: | -------------------------- |
| -81.5% |  -10.934s | 46.6% → 32.7% |  13.41s → 2.48s | 79 → 77 | `ForkJoinPool-1-worker-1`  |
| -83.0% |   -5.231s | 21.9% → 14.1% |   6.30s → 1.07s | 45 → 40 | `ForkJoinPool-1-worker-8`  |
| -84.9% |   -5.049s | 20.7% → 11.9% | 5.95s → 900.7ms | 44 → 35 | `ForkJoinPool-1-worker-7`  |
| -83.6% |   -5.000s | 20.8% → 12.9% | 5.98s → 977.7ms | 44 → 38 | `ForkJoinPool-1-worker-4`  |
| -82.6% |   -4.851s | 20.4% → 13.5% |   5.88s → 1.02s | 46 → 36 | `ForkJoinPool-1-worker-3`  |
| -82.7% |   -4.600s | 19.3% → 12.7% | 5.56s → 962.8ms | 43 → 35 | `ForkJoinPool-1-worker-9`  |
| -84.7% |   -4.570s | 18.8% → 10.9% | 5.40s → 824.9ms | 41 → 34 | `ForkJoinPool-1-worker-5`  |
| -85.7% |   -4.566s | 18.5% → 10.0% | 5.33s → 760.9ms | 42 → 30 | `ForkJoinPool-1-worker-2`  |
| -80.8% |   -4.543s | 19.6% → 14.2% |   5.62s → 1.08s | 38 → 39 | `ForkJoinPool-1-worker-6`  |
| -77.0% |   -3.779s | 17.1% → 14.9% |   4.91s → 1.13s | 40 → 39 | `ForkJoinPool-1-worker-10` |
|    new | +245.43ms |   0.0% → 3.2% |   0ms → 245.4ms |   0 → 5 | `ForkJoinPool-1-worker-12` |
|    new | +202.57ms |   0.0% → 2.7% |   0ms → 202.6ms |   0 → 5 | `ForkJoinPool-1-worker-11` |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

#### Improvements

Thread spans with the largest decrease in time, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |               % |              Time |     Count |             Mean |               Max | Span                                       |
| ------: | --------: | --------------: | ----------------: | --------: | ---------------: | ----------------: | ------------------------------------------ |
|  -81.9% |  -52.661s | 223.7% → 153.6% | 1m 4.32s → 11.66s | 458 → 413 | 140.4ms → 28.2ms | 799.8ms → 135.6ms | `Allocation Stall`                         |
|  -79.3% |  -14.521s |   63.6% → 49.8% |    18.30s → 3.78s |   91 → 86 | 201.1ms → 44.0ms | 676.8ms → 131.9ms | `Concurrent Mark`                          |
|  -91.4% |   -2.364s |     9.0% → 2.9% |   2.59s → 221.6ms |   91 → 86 |   28.4ms → 2.6ms |  192.8ms → 18.1ms | `Concurrent Process Non-Strong References` |
|  -75.7% | -942.54ms |     4.3% → 4.0% |   1.25s → 303.3ms |   91 → 86 |   13.7ms → 3.5ms |   64.1ms → 32.3ms | `Concurrent Relocate`                      |
|  -74.1% | -653.79ms |     3.1% → 3.0% | 882.2ms → 228.4ms |   91 → 86 |    9.7ms → 2.7ms |   46.1ms → 10.8ms | `Concurrent Select Relocation Set`         |
|  -95.3% | -362.89ms |     1.3% → 0.2% |  380.7ms → 17.8ms | 278 → 264 |    1.4ms → 0.1ms |    30.2ms → 2.9ms | `Reaching safepoint`                       |
|  -83.5% |  -37.32ms |     0.2% → 0.1% |    44.7ms → 7.4ms | 278 → 264 |   0.2ms → 27.9µs |     6.3ms → 0.8ms | `At safepoint`                             |
|  -89.2% |  -18.33ms |    0.1% → <0.1% |    20.5ms → 2.2ms |   91 → 87 |   0.2ms → 25.4µs |     6.9ms → 0.1ms | `Pause Mark Start`                         |
| removed |  -12.57ms |    <0.1% → 0.0% |      12.6ms → 0ms |     4 → 0 |      3.1ms → 0ms |       3.4ms → 0ms | `Relocation Stall`                         |
|  -74.0% |   -8.20ms |           <0.1% |    11.1ms → 2.9ms | 278 → 264 |  39.9µs → 10.9µs |     8.1ms → 1.4ms | `Safepoint cleanup`                        |
|  -77.5% |   -4.16ms |           <0.1% |     5.4ms → 1.2ms | 278 → 264 |   19.3µs → 4.6µs |     2.5ms → 0.1ms | `Leaving safepoint`                        |
|  -92.0% |   -2.35ms |           <0.1% |     2.6ms → 0.2ms |   91 → 86 |   28.1µs → 2.4µs |    1.9ms → 30.0µs | `Concurrent Reset Relocation Set`          |
|  -52.8% |   -0.96ms |           <0.1% |     1.8ms → 0.9ms |   91 → 86 |   19.9µs → 9.9µs |    0.5ms → 23.0µs | `Pause Mark End`                           |
|  -31.2% |   -0.26ms |           <0.1% |     0.8ms → 0.6ms |   91 → 86 |    9.0µs → 6.6µs |    0.1ms → 43.0µs | `Pause Relocate Start`                     |
|  -57.9% |  -44.00µs |           <0.1% |    0.1ms → 32.0µs |   91 → 86 |    0.8µs → 0.4µs |             2.0µs | `Concurrent Mark Free`                     |

##### Garbage collection pause

|  Change |    Delta |               % |              Time |     Count |             Mean |               Max | Span                   |
| ------: | -------: | --------------: | ----------------: | --------: | ---------------: | ----------------: | ---------------------- |
|  -81.9% | -52.661s | 223.7% → 153.6% | 1m 4.32s → 11.66s | 458 → 413 | 140.4ms → 28.2ms | 799.8ms → 135.6ms | `Allocation Stall`     |
|  -89.2% | -18.33ms |    0.1% → <0.1% |    20.5ms → 2.2ms |   91 → 87 |   0.2ms → 25.4µs |     6.9ms → 0.1ms | `Pause Mark Start`     |
| removed | -12.57ms |    <0.1% → 0.0% |      12.6ms → 0ms |     4 → 0 |      3.1ms → 0ms |       3.4ms → 0ms | `Relocation Stall`     |
|  -52.8% |  -0.96ms |           <0.1% |     1.8ms → 0.9ms |   91 → 86 |   19.9µs → 9.9µs |    0.5ms → 23.0µs | `Pause Mark End`       |
|  -31.2% |  -0.26ms |           <0.1% |     0.8ms → 0.6ms |   91 → 86 |    9.0µs → 6.6µs |    0.1ms → 43.0µs | `Pause Relocate Start` |

##### Garbage collection

| Change |     Delta |             % |              Time |   Count |             Mean |               Max | Span                                       |
| -----: | --------: | ------------: | ----------------: | ------: | ---------------: | ----------------: | ------------------------------------------ |
| -79.3% |  -14.521s | 63.6% → 49.8% |    18.30s → 3.78s | 91 → 86 | 201.1ms → 44.0ms | 676.8ms → 131.9ms | `Concurrent Mark`                          |
| -91.4% |   -2.364s |   9.0% → 2.9% |   2.59s → 221.6ms | 91 → 86 |   28.4ms → 2.6ms |  192.8ms → 18.1ms | `Concurrent Process Non-Strong References` |
| -75.7% | -942.54ms |   4.3% → 4.0% |   1.25s → 303.3ms | 91 → 86 |   13.7ms → 3.5ms |   64.1ms → 32.3ms | `Concurrent Relocate`                      |
| -74.1% | -653.79ms |   3.1% → 3.0% | 882.2ms → 228.4ms | 91 → 86 |    9.7ms → 2.7ms |   46.1ms → 10.8ms | `Concurrent Select Relocation Set`         |
| -92.0% |   -2.35ms |         <0.1% |     2.6ms → 0.2ms | 91 → 86 |   28.1µs → 2.4µs |    1.9ms → 30.0µs | `Concurrent Reset Relocation Set`          |
| -57.9% |  -44.00µs |         <0.1% |    0.1ms → 32.0µs | 91 → 86 |    0.8µs → 0.4µs |             2.0µs | `Concurrent Mark Free`                     |

#### Parents

Parent spans with the largest change in contribution to each span's self time.

##### `Concurrent Mark`

| Change |    Delta |      % |           Time |   Count |             Mean |               Max | Parent               |
| -----: | -------: | -----: | -------------: | ------: | ---------------: | ----------------: | -------------------- |
| -79.3% | -14.521s | 100.0% | 18.30s → 3.78s | 91 → 86 | 201.1ms → 44.0ms | 676.8ms → 131.9ms | `Garbage Collection` |

##### `Concurrent Process Non-Strong References`

| Change |   Delta |      % |            Time |   Count |           Mean |              Max | Parent               |
| -----: | ------: | -----: | --------------: | ------: | -------------: | ---------------: | -------------------- |
| -91.4% | -2.364s | 100.0% | 2.59s → 221.6ms | 91 → 86 | 28.4ms → 2.6ms | 192.8ms → 18.1ms | `Garbage Collection` |

##### `Concurrent Relocate`

| Change |     Delta |      % |            Time |   Count |           Mean |             Max | Parent               |
| -----: | --------: | -----: | --------------: | ------: | -------------: | --------------: | -------------------- |
| -75.7% | -942.54ms | 100.0% | 1.25s → 303.3ms | 91 → 86 | 13.7ms → 3.5ms | 64.1ms → 32.3ms | `Garbage Collection` |

##### `Concurrent Select Relocation Set`

| Change |     Delta |      % |              Time |   Count |          Mean |             Max | Parent               |
| -----: | --------: | -----: | ----------------: | ------: | ------------: | --------------: | -------------------- |
| -74.1% | -653.79ms | 100.0% | 882.2ms → 228.4ms | 91 → 86 | 9.7ms → 2.7ms | 46.1ms → 10.8ms | `Garbage Collection` |

##### `Reaching safepoint`

| Change |     Delta |      % |             Time |     Count |          Mean |            Max | Parent      |
| -----: | --------: | -----: | ---------------: | --------: | ------------: | -------------: | ----------- |
| -95.3% | -362.89ms | 100.0% | 380.7ms → 17.8ms | 278 → 264 | 1.4ms → 0.1ms | 30.2ms → 2.9ms | `Safepoint` |

##### `At safepoint`

| Change |    Delta |      % |           Time |     Count |           Mean |           Max | Parent      |
| -----: | -------: | -----: | -------------: | --------: | -------------: | ------------: | ----------- |
| -83.5% | -37.32ms | 100.0% | 44.7ms → 7.4ms | 278 → 264 | 0.2ms → 27.9µs | 6.3ms → 0.8ms | `Safepoint` |

##### `Pause Mark Start`

| Change |    Delta |      % |           Time |   Count |           Mean |           Max | Parent         |
| -----: | -------: | -----: | -------------: | ------: | -------------: | ------------: | -------------- |
| -89.2% | -18.33ms | 100.0% | 20.5ms → 2.2ms | 91 → 87 | 0.2ms → 25.4µs | 6.9ms → 0.1ms | `At safepoint` |

##### `Safepoint cleanup`

| Change |   Delta |      % |           Time |     Count |            Mean |           Max | Parent      |
| -----: | ------: | -----: | -------------: | --------: | --------------: | ------------: | ----------- |
| -74.0% | -8.20ms | 100.0% | 11.1ms → 2.9ms | 278 → 264 | 39.9µs → 10.9µs | 8.1ms → 1.4ms | `Safepoint` |

##### `Leaving safepoint`

| Change |   Delta |      % |          Time |     Count |           Mean |           Max | Parent      |
| -----: | ------: | -----: | ------------: | --------: | -------------: | ------------: | ----------- |
| -77.5% | -4.16ms | 100.0% | 5.4ms → 1.2ms | 278 → 264 | 19.3µs → 4.6µs | 2.5ms → 0.1ms | `Safepoint` |

##### `Concurrent Reset Relocation Set`

| Change |   Delta |      % |          Time |   Count |           Mean |            Max | Parent               |
| -----: | ------: | -----: | ------------: | ------: | -------------: | -------------: | -------------------- |
| -92.0% | -2.35ms | 100.0% | 2.6ms → 0.2ms | 91 → 86 | 28.1µs → 2.4µs | 1.9ms → 30.0µs | `Garbage Collection` |

##### `Pause Mark End`

| Change |   Delta |      % |          Time |   Count |           Mean |            Max | Parent         |
| -----: | ------: | -----: | ------------: | ------: | -------------: | -------------: | -------------- |
| -52.8% | -0.96ms | 100.0% | 1.8ms → 0.9ms | 91 → 86 | 19.9µs → 9.9µs | 0.5ms → 23.0µs | `At safepoint` |

##### `Pause Relocate Start`

| Change |   Delta |      % |          Time |   Count |          Mean |            Max | Parent         |
| -----: | ------: | -----: | ------------: | ------: | ------------: | -------------: | -------------- |
| -31.2% | -0.26ms | 100.0% | 0.8ms → 0.6ms | 91 → 86 | 9.0µs → 6.6µs | 0.1ms → 43.0µs | `At safepoint` |

##### `Concurrent Mark Free`

| Change |    Delta |      % |           Time |   Count |          Mean |   Max | Parent               |
| -----: | -------: | -----: | -------------: | ------: | ------------: | ----: | -------------------- |
| -57.9% | -44.00µs | 100.0% | 0.1ms → 32.0µs | 91 → 86 | 0.8µs → 0.4µs | 2.0µs | `Garbage Collection` |

### Total time

#### Improvements

Thread spans with the largest decrease in time, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |               % |              Time |     Count |             Mean |               Max | Span                                       |
| ------: | --------: | --------------: | ----------------: | --------: | ---------------: | ----------------: | ------------------------------------------ |
|  -81.9% |  -52.661s | 223.7% → 153.6% | 1m 4.32s → 11.66s | 458 → 413 | 140.4ms → 28.2ms | 799.8ms → 135.6ms | `Allocation Stall`                         |
|  -79.3% |  -14.521s |   63.6% → 49.8% |    18.30s → 3.78s |   91 → 86 | 201.1ms → 44.0ms | 676.8ms → 131.9ms | `Concurrent Mark`                          |
|  -91.4% |   -2.364s |     9.0% → 2.9% |   2.59s → 221.6ms |   91 → 86 |   28.4ms → 2.6ms |  192.8ms → 18.1ms | `Concurrent Process Non-Strong References` |
|  -75.7% | -942.54ms |     4.3% → 4.0% |   1.25s → 303.3ms |   91 → 86 |   13.7ms → 3.5ms |   64.1ms → 32.3ms | `Concurrent Relocate`                      |
|  -74.1% | -653.79ms |     3.1% → 3.0% | 882.2ms → 228.4ms |   91 → 86 |    9.7ms → 2.7ms |   46.1ms → 10.8ms | `Concurrent Select Relocation Set`         |
|  -92.9% | -432.12ms |     1.6% → 0.4% |  465.0ms → 32.9ms | 278 → 264 |    1.7ms → 0.1ms |    30.8ms → 3.1ms | `Safepoint`                                |
|  -95.3% | -362.89ms |     1.3% → 0.2% |  380.7ms → 17.8ms | 278 → 264 |    1.4ms → 0.1ms |    30.2ms → 2.9ms | `Reaching safepoint`                       |
|  -83.8% |  -56.86ms |     0.2% → 0.1% |   67.8ms → 11.0ms | 278 → 264 |   0.2ms → 41.6µs |     6.9ms → 0.8ms | `At safepoint`                             |
|  -89.2% |  -18.33ms |    0.1% → <0.1% |    20.5ms → 2.2ms |   91 → 87 |   0.2ms → 25.4µs |     6.9ms → 0.1ms | `Pause Mark Start`                         |
| removed |  -12.57ms |    <0.1% → 0.0% |      12.6ms → 0ms |     4 → 0 |      3.1ms → 0ms |       3.4ms → 0ms | `Relocation Stall`                         |
|  -74.0% |   -8.20ms |           <0.1% |    11.1ms → 2.9ms | 278 → 264 |  39.9µs → 10.9µs |     8.1ms → 1.4ms | `Safepoint cleanup`                        |
|  -77.5% |   -4.16ms |           <0.1% |     5.4ms → 1.2ms | 278 → 264 |   19.3µs → 4.6µs |     2.5ms → 0.1ms | `Leaving safepoint`                        |
|  -92.0% |   -2.35ms |           <0.1% |     2.6ms → 0.2ms |   91 → 86 |   28.1µs → 2.4µs |    1.9ms → 30.0µs | `Concurrent Reset Relocation Set`          |
|  -52.8% |   -0.96ms |           <0.1% |     1.8ms → 0.9ms |   91 → 86 |   19.9µs → 9.9µs |    0.5ms → 23.0µs | `Pause Mark End`                           |
|  -31.2% |   -0.26ms |           <0.1% |     0.8ms → 0.6ms |   91 → 86 |    9.0µs → 6.6µs |    0.1ms → 43.0µs | `Pause Relocate Start`                     |
|  -57.9% |  -44.00µs |           <0.1% |    0.1ms → 32.0µs |   91 → 86 |    0.8µs → 0.4µs |             2.0µs | `Concurrent Mark Free`                     |

##### Garbage collection pause

|  Change |    Delta |               % |              Time |     Count |             Mean |               Max | Span                   |
| ------: | -------: | --------------: | ----------------: | --------: | ---------------: | ----------------: | ---------------------- |
|  -81.9% | -52.661s | 223.7% → 153.6% | 1m 4.32s → 11.66s | 458 → 413 | 140.4ms → 28.2ms | 799.8ms → 135.6ms | `Allocation Stall`     |
|  -89.2% | -18.33ms |    0.1% → <0.1% |    20.5ms → 2.2ms |   91 → 87 |   0.2ms → 25.4µs |     6.9ms → 0.1ms | `Pause Mark Start`     |
| removed | -12.57ms |    <0.1% → 0.0% |      12.6ms → 0ms |     4 → 0 |      3.1ms → 0ms |       3.4ms → 0ms | `Relocation Stall`     |
|  -52.8% |  -0.96ms |           <0.1% |     1.8ms → 0.9ms |   91 → 86 |   19.9µs → 9.9µs |    0.5ms → 23.0µs | `Pause Mark End`       |
|  -31.2% |  -0.26ms |           <0.1% |     0.8ms → 0.6ms |   91 → 86 |    9.0µs → 6.6µs |    0.1ms → 43.0µs | `Pause Relocate Start` |

##### Garbage collection

| Change |     Delta |             % |              Time |   Count |             Mean |               Max | Span                                       |
| -----: | --------: | ------------: | ----------------: | ------: | ---------------: | ----------------: | ------------------------------------------ |
| -79.3% |  -14.521s | 63.6% → 49.8% |    18.30s → 3.78s | 91 → 86 | 201.1ms → 44.0ms | 676.8ms → 131.9ms | `Concurrent Mark`                          |
| -91.4% |   -2.364s |   9.0% → 2.9% |   2.59s → 221.6ms | 91 → 86 |   28.4ms → 2.6ms |  192.8ms → 18.1ms | `Concurrent Process Non-Strong References` |
| -75.7% | -942.54ms |   4.3% → 4.0% |   1.25s → 303.3ms | 91 → 86 |   13.7ms → 3.5ms |   64.1ms → 32.3ms | `Concurrent Relocate`                      |
| -74.1% | -653.79ms |   3.1% → 3.0% | 882.2ms → 228.4ms | 91 → 86 |    9.7ms → 2.7ms |   46.1ms → 10.8ms | `Concurrent Select Relocation Set`         |
| -92.0% |   -2.35ms |         <0.1% |     2.6ms → 0.2ms | 91 → 86 |   28.1µs → 2.4µs |    1.9ms → 30.0µs | `Concurrent Reset Relocation Set`          |
| -57.9% |  -44.00µs |         <0.1% |    0.1ms → 32.0µs | 91 → 86 |    0.8µs → 0.4µs |             2.0µs | `Concurrent Mark Free`                     |

#### Attribute values

Attribute values with the largest change in contribution to each span's total time.

##### `Safepoint`

| Change |     Delta |             % |             Time |   Count |          Mean |            Max | Attribute   | Value                            |
| -----: | --------: | ------------: | ---------------: | ------: | ------------: | -------------: | ----------- | -------------------------------- |
| -94.5% | -275.22ms | 62.7% → 49.0% | 291.4ms → 16.1ms | 91 → 87 | 3.2ms → 0.2ms | 30.8ms → 3.1ms | `operation` | `XMarkStart`                     |
| -92.5% | -125.73ms | 29.2% → 31.1% | 136.0ms → 10.2ms | 91 → 86 | 1.5ms → 0.1ms | 25.7ms → 1.0ms | `operation` | `XRelocateStart`                 |
| -91.0% |  -20.38ms |   4.8% → 6.1% |   22.4ms → 2.0ms |       3 | 7.5ms → 0.7ms | 16.5ms → 1.8ms | `operation` | `CleanClassLoaderDataMetaspaces` |
| -71.0% |  -10.77ms |  3.3% → 13.4% |   15.2ms → 4.4ms | 91 → 86 | 0.2ms → 0.1ms |  2.8ms → 0.3ms | `operation` | `XMarkEnd`                       |
|  -8.5% |  -12.25µs |  <0.1% → 0.4% |            0.1ms |       2 |         0.1ms |          0.1ms | `operation` | `ICBufferFull`                   |

#### Threads

Threads with the largest change in contribution to each span's total time.

##### `Allocation Stall`

| Change |    Delta |             % |            Time |   Count |             Mean |               Max | Thread                    |
| -----: | -------: | ------------: | --------------: | ------: | ---------------: | ----------------: | ------------------------- |
| -81.5% | -10.934s | 20.9% → 21.3% |  13.41s → 2.48s | 79 → 77 | 169.8ms → 32.2ms | 799.8ms → 135.6ms | `ForkJoinPool-1-worker-1` |
| -83.0% |  -5.227s |   9.8% → 9.2% |   6.30s → 1.07s | 44 → 40 | 143.2ms → 26.8ms |  394.8ms → 67.4ms | `ForkJoinPool-1-worker-8` |
| -84.9% |  -5.045s |   9.2% → 7.7% | 5.95s → 900.7ms | 43 → 35 | 138.3ms → 25.7ms |  452.5ms → 86.7ms | `ForkJoinPool-1-worker-7` |
| -83.6% |  -4.997s |   9.3% → 8.4% | 5.97s → 977.7ms | 43 → 38 | 138.9ms → 25.7ms |  395.2ms → 61.4ms | `ForkJoinPool-1-worker-4` |
| -82.6% |  -4.851s |   9.1% → 8.8% |   5.88s → 1.02s | 46 → 36 | 127.7ms → 28.5ms |  449.6ms → 96.9ms | `ForkJoinPool-1-worker-3` |

##### `Relocation Stall`

|  Change |   Delta |            % |        Time | Count |        Mean |         Max | Thread                    |
| ------: | ------: | -----------: | ----------: | ----: | ----------: | ----------: | ------------------------- |
| removed | -3.39ms | 27.0% → 0.0% | 3.4ms → 0ms | 1 → 0 | 3.4ms → 0ms | 3.4ms → 0ms | `ForkJoinPool-1-worker-4` |
| removed | -3.39ms | 27.0% → 0.0% | 3.4ms → 0ms | 1 → 0 | 3.4ms → 0ms | 3.4ms → 0ms | `ForkJoinPool-1-worker-7` |
| removed | -3.27ms | 26.0% → 0.0% | 3.3ms → 0ms | 1 → 0 | 3.3ms → 0ms | 3.3ms → 0ms | `ForkJoinPool-1-worker-8` |
| removed | -2.52ms | 20.1% → 0.0% | 2.5ms → 0ms | 1 → 0 | 2.5ms → 0ms | 2.5ms → 0ms | `ForkJoinPool-1-worker-9` |

#### Parents

Parent spans with the largest change in contribution to each span's total time.

##### `Concurrent Mark`

| Change |    Delta |      % |           Time |   Count |             Mean |               Max | Parent               |
| -----: | -------: | -----: | -------------: | ------: | ---------------: | ----------------: | -------------------- |
| -79.3% | -14.521s | 100.0% | 18.30s → 3.78s | 91 → 86 | 201.1ms → 44.0ms | 676.8ms → 131.9ms | `Garbage Collection` |

##### `Concurrent Process Non-Strong References`

| Change |   Delta |      % |            Time |   Count |           Mean |              Max | Parent               |
| -----: | ------: | -----: | --------------: | ------: | -------------: | ---------------: | -------------------- |
| -91.4% | -2.364s | 100.0% | 2.59s → 221.6ms | 91 → 86 | 28.4ms → 2.6ms | 192.8ms → 18.1ms | `Garbage Collection` |

##### `Concurrent Relocate`

| Change |     Delta |      % |            Time |   Count |           Mean |             Max | Parent               |
| -----: | --------: | -----: | --------------: | ------: | -------------: | --------------: | -------------------- |
| -75.7% | -942.54ms | 100.0% | 1.25s → 303.3ms | 91 → 86 | 13.7ms → 3.5ms | 64.1ms → 32.3ms | `Garbage Collection` |

##### `Concurrent Select Relocation Set`

| Change |     Delta |      % |              Time |   Count |          Mean |             Max | Parent               |
| -----: | --------: | -----: | ----------------: | ------: | ------------: | --------------: | -------------------- |
| -74.1% | -653.79ms | 100.0% | 882.2ms → 228.4ms | 91 → 86 | 9.7ms → 2.7ms | 46.1ms → 10.8ms | `Garbage Collection` |

##### `Reaching safepoint`

| Change |     Delta |      % |             Time |     Count |          Mean |            Max | Parent      |
| -----: | --------: | -----: | ---------------: | --------: | ------------: | -------------: | ----------- |
| -95.3% | -362.89ms | 100.0% | 380.7ms → 17.8ms | 278 → 264 | 1.4ms → 0.1ms | 30.2ms → 2.9ms | `Safepoint` |

##### `At safepoint`

| Change |    Delta |      % |            Time |     Count |           Mean |           Max | Parent      |
| -----: | -------: | -----: | --------------: | --------: | -------------: | ------------: | ----------- |
| -83.8% | -56.86ms | 100.0% | 67.8ms → 11.0ms | 278 → 264 | 0.2ms → 41.6µs | 6.9ms → 0.8ms | `Safepoint` |

##### `Pause Mark Start`

| Change |    Delta |      % |           Time |   Count |           Mean |           Max | Parent         |
| -----: | -------: | -----: | -------------: | ------: | -------------: | ------------: | -------------- |
| -89.2% | -18.33ms | 100.0% | 20.5ms → 2.2ms | 91 → 87 | 0.2ms → 25.4µs | 6.9ms → 0.1ms | `At safepoint` |

##### `Safepoint cleanup`

| Change |   Delta |      % |           Time |     Count |            Mean |           Max | Parent      |
| -----: | ------: | -----: | -------------: | --------: | --------------: | ------------: | ----------- |
| -74.0% | -8.20ms | 100.0% | 11.1ms → 2.9ms | 278 → 264 | 39.9µs → 10.9µs | 8.1ms → 1.4ms | `Safepoint` |

##### `Leaving safepoint`

| Change |   Delta |      % |          Time |     Count |           Mean |           Max | Parent      |
| -----: | ------: | -----: | ------------: | --------: | -------------: | ------------: | ----------- |
| -77.5% | -4.16ms | 100.0% | 5.4ms → 1.2ms | 278 → 264 | 19.3µs → 4.6µs | 2.5ms → 0.1ms | `Safepoint` |

##### `Concurrent Reset Relocation Set`

| Change |   Delta |      % |          Time |   Count |           Mean |            Max | Parent               |
| -----: | ------: | -----: | ------------: | ------: | -------------: | -------------: | -------------------- |
| -92.0% | -2.35ms | 100.0% | 2.6ms → 0.2ms | 91 → 86 | 28.1µs → 2.4µs | 1.9ms → 30.0µs | `Garbage Collection` |

##### `Pause Mark End`

| Change |   Delta |      % |          Time |   Count |           Mean |            Max | Parent         |
| -----: | ------: | -----: | ------------: | ------: | -------------: | -------------: | -------------- |
| -52.8% | -0.96ms | 100.0% | 1.8ms → 0.9ms | 91 → 86 | 19.9µs → 9.9µs | 0.5ms → 23.0µs | `At safepoint` |

##### `Pause Relocate Start`

| Change |   Delta |      % |          Time |   Count |          Mean |            Max | Parent         |
| -----: | ------: | -----: | ------------: | ------: | ------------: | -------------: | -------------- |
| -31.2% | -0.26ms | 100.0% | 0.8ms → 0.6ms | 91 → 86 | 9.0µs → 6.6µs | 0.1ms → 43.0µs | `At safepoint` |

##### `Concurrent Mark Free`

| Change |    Delta |      % |           Time |   Count |          Mean |   Max | Parent               |
| -----: | -------: | -----: | -------------: | ------: | ------------: | ----: | -------------------- |
| -57.9% | -44.00µs | 100.0% | 0.1ms → 32.0µs | 91 → 86 | 0.8µs → 0.4µs | 2.0µs | `Garbage Collection` |

#### Children

Child spans with the largest change in contribution to each span's total time.

##### `Safepoint`

| Change |     Delta |             % |             Time |     Count |            Mean |            Max | Child                |
| -----: | --------: | ------------: | ---------------: | --------: | --------------: | -------------: | -------------------- |
| -95.3% | -362.89ms | 81.9% → 54.2% | 380.7ms → 17.8ms | 278 → 264 |   1.4ms → 0.1ms | 30.2ms → 2.9ms | `Reaching safepoint` |
| -83.8% |  -56.86ms | 14.6% → 33.4% |  67.8ms → 11.0ms | 278 → 264 |  0.2ms → 41.6µs |  6.9ms → 0.8ms | `At safepoint`       |
| -74.0% |   -8.20ms |   2.4% → 8.8% |   11.1ms → 2.9ms | 278 → 264 | 39.9µs → 10.9µs |  8.1ms → 1.4ms | `Safepoint cleanup`  |
| -77.5% |   -4.16ms |   1.2% → 3.7% |    5.4ms → 1.2ms | 278 → 264 |  19.3µs → 4.6µs |  2.5ms → 0.1ms | `Leaving safepoint`  |

##### `At safepoint`

| Change |    Delta |             % |           Time |   Count |           Mean |            Max | Child                  |
| -----: | -------: | ------------: | -------------: | ------: | -------------: | -------------: | ---------------------- |
| -89.2% | -18.33ms | 30.3% → 20.1% | 20.5ms → 2.2ms | 91 → 87 | 0.2ms → 25.4µs |  6.9ms → 0.1ms | `Pause Mark Start`     |
| -52.8% |  -0.96ms |   2.7% → 7.8% |  1.8ms → 0.9ms | 91 → 86 | 19.9µs → 9.9µs | 0.5ms → 23.0µs | `Pause Mark End`       |
| -31.2% |  -0.26ms |   1.2% → 5.1% |  0.8ms → 0.6ms | 91 → 86 |  9.0µs → 6.6µs | 0.1ms → 43.0µs | `Pause Relocate Start` |

### Count

#### Improvements

Thread spans with the largest decrease in occurrences recorded. Categories account for at least 1.0% of self time on the base or the current side.

|  Change | Delta |             % |     Count | Span                                       |
| ------: | ----: | ------------: | --------: | ------------------------------------------ |
|   -9.8% |   -45 | 17.1% → 16.5% | 458 → 413 | `Allocation Stall`                         |
|   -5.0% |   -14 | 10.4% → 10.5% | 278 → 264 | `At safepoint`                             |
|   -5.0% |   -14 | 10.4% → 10.5% | 278 → 264 | `Leaving safepoint`                        |
|   -5.0% |   -14 | 10.4% → 10.5% | 278 → 264 | `Reaching safepoint`                       |
|   -5.0% |   -14 | 10.4% → 10.5% | 278 → 264 | `Safepoint`                                |
|   -5.0% |   -14 | 10.4% → 10.5% | 278 → 264 | `Safepoint cleanup`                        |
|   -5.5% |    -5 |          3.4% |   91 → 86 | `Concurrent Mark`                          |
|   -5.5% |    -5 |          3.4% |   91 → 86 | `Concurrent Mark Free`                     |
|   -5.5% |    -5 |          3.4% |   91 → 86 | `Concurrent Process Non-Strong References` |
|   -5.5% |    -5 |          3.4% |   91 → 86 | `Concurrent Relocate`                      |
|   -5.5% |    -5 |          3.4% |   91 → 86 | `Concurrent Reset Relocation Set`          |
|   -5.5% |    -5 |          3.4% |   91 → 86 | `Concurrent Select Relocation Set`         |
|   -5.5% |    -5 |          3.4% |   91 → 86 | `Pause Mark End`                           |
|   -5.5% |    -5 |          3.4% |   91 → 86 | `Pause Relocate Start`                     |
|   -4.4% |    -4 |   3.4% → 3.5% |   91 → 87 | `Pause Mark Start`                         |
| removed |    -4 |   0.1% → 0.0% |     4 → 0 | `Relocation Stall`                         |

##### Garbage collection pause

|  Change | Delta |             % |     Count | Span                   |
| ------: | ----: | ------------: | --------: | ---------------------- |
|   -9.8% |   -45 | 17.1% → 16.5% | 458 → 413 | `Allocation Stall`     |
|   -5.5% |    -5 |          3.4% |   91 → 86 | `Pause Mark End`       |
|   -5.5% |    -5 |          3.4% |   91 → 86 | `Pause Relocate Start` |
|   -4.4% |    -4 |   3.4% → 3.5% |   91 → 87 | `Pause Mark Start`     |
| removed |    -4 |   0.1% → 0.0% |     4 → 0 | `Relocation Stall`     |

##### Garbage collection

| Change | Delta |    % |   Count | Span                                       |
| -----: | ----: | ---: | ------: | ------------------------------------------ |
|  -5.5% |    -5 | 3.4% | 91 → 86 | `Concurrent Mark`                          |
|  -5.5% |    -5 | 3.4% | 91 → 86 | `Concurrent Mark Free`                     |
|  -5.5% |    -5 | 3.4% | 91 → 86 | `Concurrent Process Non-Strong References` |
|  -5.5% |    -5 | 3.4% | 91 → 86 | `Concurrent Relocate`                      |
|  -5.5% |    -5 | 3.4% | 91 → 86 | `Concurrent Reset Relocation Set`          |
|  -5.5% |    -5 | 3.4% | 91 → 86 | `Concurrent Select Relocation Set`         |

## Longest async spans

Spans of operations that stay pending while threads do other work. Async spans overlap one another, so their times can sum to more than the trace's duration.

### Elapsed time

#### Improvements

Async spans with the largest decrease in time elapsed from start to end.

| Change |    Delta |           Time |   Count |             Mean |               Max | Span                 |
| -----: | -------: | -------------: | ------: | ---------------: | ----------------: | -------------------- |
| -80.1% | -19.388s | 24.20s → 4.81s | 91 → 87 | 265.9ms → 55.3ms | 882.0ms → 147.0ms | `Garbage Collection` |

#### Attribute values

Attribute values with the largest change in contribution to each span's elapsed time.

##### `Garbage Collection`

| Change |     Delta |             % |              Time |   Count |             Mean |               Max | Attribute | Value              |
| -----: | --------: | ------------: | ----------------: | ------: | ---------------: | ----------------: | --------- | ------------------ |
| -83.0% |  -17.053s | 84.9% → 72.5% |    20.54s → 3.49s | 75 → 66 | 273.9ms → 52.8ms | 882.0ms → 147.0ms | `cause`   | `Allocation Stall` |
| -67.8% |   -2.045s | 12.5% → 20.2% |   3.02s → 973.0ms | 12 → 17 | 251.5ms → 57.2ms | 448.0ms → 119.0ms | `cause`   | `Allocation Rate`  |
| -45.2% | -239.00ms |   2.2% → 6.0% | 529.0ms → 290.0ms |       3 | 176.3ms → 96.7ms | 243.0ms → 114.0ms | `cause`   | `Warmup`           |
| -45.9% |  -51.00ms |   0.5% → 1.2% |  111.0ms → 60.0ms |       1 | 111.0ms → 60.0ms |  111.0ms → 60.0ms | `cause`   | `System.gc()`      |
|    new |  +76.00ms |   0.0% → 1.6% |      0ms → 76.0ms |   0 → 1 |     0ms → 76.0ms |      0ms → 76.0ms | `outcome` | `aborted`          |

#### Attribute amounts

Attribute amounts of each span with the largest relative change.

##### `Garbage Collection`

|              % |           Time |   Count | Attribute   | Change |      Delta |               Total |              Mean |     Max |
| -------------: | -------------: | ------: | ----------- | -----: | ---------: | ------------------: | ----------------: | ------: |
| 100.0% → 98.4% | 24.20s → 4.73s | 91 → 86 | `reclaimed` | +36.6% | +3.791 GiB | 10.4 GiB → 14.1 GiB | 116 MiB → 168 MiB | 280 MiB |

#### Children

Child spans with the largest change in contribution to each span's elapsed time.

##### `Garbage Collection`

| Change |     Delta |             % |              Time |   Count |             Mean |               Max | Child                                      |
| -----: | --------: | ------------: | ----------------: | ------: | ---------------: | ----------------: | ------------------------------------------ |
| -79.3% |  -14.521s | 75.6% → 78.6% |    18.30s → 3.78s | 91 → 86 | 201.1ms → 44.0ms | 676.8ms → 131.9ms | `Concurrent Mark`                          |
| -91.4% |   -2.364s |  10.7% → 4.6% |   2.59s → 221.6ms | 91 → 86 |   28.4ms → 2.6ms |  192.8ms → 18.1ms | `Concurrent Process Non-Strong References` |
| -75.7% | -942.54ms |   5.1% → 6.3% |   1.25s → 303.3ms | 91 → 86 |   13.7ms → 3.5ms |   64.1ms → 32.3ms | `Concurrent Relocate`                      |
| -74.1% | -653.79ms |   3.6% → 4.7% | 882.2ms → 228.4ms | 91 → 86 |    9.7ms → 2.7ms |   46.1ms → 10.8ms | `Concurrent Select Relocation Set`         |
| -92.0% |   -2.35ms |         <0.1% |     2.6ms → 0.2ms | 91 → 86 |   28.1µs → 2.4µs |    1.9ms → 30.0µs | `Concurrent Reset Relocation Set`          |

### Count

#### Improvements

Async spans with the largest decrease in occurrences recorded.

| Change | Delta |      % |   Count | Span                 |
| -----: | ----: | -----: | ------: | -------------------- |
|  -4.4% |    -4 | 100.0% | 91 → 87 | `Garbage Collection` |

## Gauges

Gauges with the largest relative change in their last reading. Means are weighted by how long each level lasted.

| Gauge                             | Change |    Delta | Readings |                                    Min |              Mean |                                   Max |            First |              Last | Trend                                         |
| --------------------------------- | -----: | -------: | -------: | -------------------------------------: | ----------------: | ------------------------------------: | ---------------: | ----------------: | --------------------------------------------- |
| `Heap used before collection`     | +78.1% | +150 MiB |  91 → 86 | 86 MiB at 936.0ms → 106 MiB at 636.0ms | 320 MiB → 329 MiB | 400 MiB at 1.92s → 400 MiB at 892.0ms | 86 MiB → 272 MiB | 192 MiB → 342 MiB | `▄███▆██▆██████▆█████ → ·▅████████████▇▇███▇` |
| `Heap used after collection`      | -47.0% | -154 MiB |  91 → 86 | 88 MiB at 979.0ms → 100 MiB at 696.0ms | 231 MiB → 191 MiB |  400 MiB at 28.42s → 392 MiB at 2.78s | 88 MiB → 106 MiB | 328 MiB → 174 MiB | `▃▆▆▆▅▆█▆▄█▆▅▆▇▆█▅▆▆█ → ·▁▄█▇▇▆████▅▆█▆▆▅▄▃▄` |
| `Metaspace used after collection` |  +9.1% |   +1 MiB |  91 → 86 |   8 MiB at 978.0ms → 12 MiB at 635.0ms |   11 MiB → 12 MiB |   11 MiB at 1.38s → 12 MiB at 635.0ms |   8 MiB → 12 MiB |   11 MiB → 12 MiB | `▆▆▆▆▆▆▆▆▆▆▆▆▆▆▆▆▆▆▆▆ → ·███████████████████` |
