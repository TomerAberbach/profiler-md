# Trace

Recorded 584 events over 10.52s.

| Category                 |    % |    Time | Count |
| ------------------------ | ---: | ------: | ----: |
| Garbage collection pause | 7.2% | 752.8ms |    99 |
| Other                    | 2.6% | 274.8ms |   485 |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|     % |    Time | Count |    Mean |     Max | Span                                    |
| ----: | ------: | ----: | ------: | ------: | --------------------------------------- |
|  3.0% | 311.6ms |    94 |   3.3ms | 160.8ms | `Pause Young`                           |
|  2.7% | 283.4ms |     1 | 283.4ms | 283.4ms | `Phase 1: Mark live objects`            |
|  2.5% | 265.1ms |    97 |   2.7ms |  47.9ms | `Reaching safepoint`                    |
|  1.3% | 132.7ms |     1 | 132.7ms | 132.7ms | `Phase 2: Compute new object addresses` |
|  0.2% |  17.5ms |     1 |  17.5ms |  17.5ms | `Phase 3: Adjust pointers`              |
|  0.1% |   7.4ms |    97 |   0.1ms |   3.3ms | `At safepoint`                          |
|  0.1% |   6.3ms |     1 |   6.3ms |   6.3ms | `Phase 4: Move objects`                 |
| <0.1% |   1.4ms |     1 |   1.4ms |   1.4ms | `Pause Full`                            |
| <0.1% |   1.3ms |    97 |  13.5µs |   0.7ms | `Leaving safepoint`                     |
| <0.1% |   1.0ms |    97 |  10.6µs |   0.1ms | `Safepoint cleanup`                     |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection pause

|     % |    Time | Count |    Mean |     Max | Span                                    |
| ----: | ------: | ----: | ------: | ------: | --------------------------------------- |
|  3.0% | 311.6ms |    94 |   3.3ms | 160.8ms | `Pause Young`                           |
|  2.7% | 283.4ms |     1 | 283.4ms | 283.4ms | `Phase 1: Mark live objects`            |
|  1.3% | 132.7ms |     1 | 132.7ms | 132.7ms | `Phase 2: Compute new object addresses` |
|  0.2% |  17.5ms |     1 |  17.5ms |  17.5ms | `Phase 3: Adjust pointers`              |
|  0.1% |   6.3ms |     1 |   6.3ms |   6.3ms | `Phase 4: Move objects`                 |
| <0.1% |   1.4ms |     1 |   1.4ms |   1.4ms | `Pause Full`                            |

##### Other

|     % |    Time | Count |   Mean |    Max | Span                 |
| ----: | ------: | ----: | -----: | -----: | -------------------- |
|  2.5% | 265.1ms |    97 |  2.7ms | 47.9ms | `Reaching safepoint` |
|  0.1% |   7.4ms |    97 |  0.1ms |  3.3ms | `At safepoint`       |
| <0.1% |   1.3ms |    97 | 13.5µs |  0.7ms | `Leaving safepoint`  |
| <0.1% |   1.0ms |    97 | 10.6µs |  0.1ms | `Safepoint cleanup`  |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `Pause Young`

|      % |    Time | Count |  Mean |     Max | Parent         |
| -----: | ------: | ----: | ----: | ------: | -------------- |
| 100.0% | 311.6ms |    94 | 3.3ms | 160.8ms | `At safepoint` |

##### `Phase 1: Mark live objects`

|      % |    Time | Count |    Mean |     Max | Parent       |
| -----: | ------: | ----: | ------: | ------: | ------------ |
| 100.0% | 283.4ms |     1 | 283.4ms | 283.4ms | `Pause Full` |

##### `Reaching safepoint`

|      % |    Time | Count |  Mean |    Max | Parent      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 265.1ms |    97 | 2.7ms | 47.9ms | `Safepoint` |

##### `Phase 2: Compute new object addresses`

|      % |    Time | Count |    Mean |     Max | Parent       |
| -----: | ------: | ----: | ------: | ------: | ------------ |
| 100.0% | 132.7ms |     1 | 132.7ms | 132.7ms | `Pause Full` |

##### `Phase 3: Adjust pointers`

|      % |   Time | Count |   Mean |    Max | Parent       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 17.5ms |     1 | 17.5ms | 17.5ms | `Pause Full` |

##### `At safepoint`

|      % |  Time | Count |  Mean |   Max | Parent      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 7.4ms |    97 | 0.1ms | 3.3ms | `Safepoint` |

##### `Phase 4: Move objects`

|      % |  Time | Count |  Mean |   Max | Parent       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 6.3ms |     1 | 6.3ms | 6.3ms | `Pause Full` |

##### `Pause Full`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 1.4ms |     1 | 1.4ms | 1.4ms | `At safepoint` |

##### `Leaving safepoint`

|      % |  Time | Count |   Mean |   Max | Parent      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 1.3ms |    97 | 13.5µs | 0.7ms | `Safepoint` |

##### `Safepoint cleanup`

|      % |  Time | Count |   Mean |   Max | Parent      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 1.0ms |    97 | 10.6µs | 0.1ms | `Safepoint` |

### Total time

Thread spans with the most time, including child spans.

|     % |    Time | Count |    Mean |     Max | Span                                    |
| ----: | ------: | ----: | ------: | ------: | --------------------------------------- |
|  9.8% |   1.03s |    97 |  10.6ms | 441.3ms | `Safepoint`                             |
|  7.2% | 760.2ms |    97 |   7.8ms | 441.3ms | `At safepoint`                          |
|  4.2% | 441.2ms |     1 | 441.2ms | 441.2ms | `Pause Full`                            |
|  3.0% | 311.6ms |    94 |   3.3ms | 160.8ms | `Pause Young`                           |
|  2.7% | 283.4ms |     1 | 283.4ms | 283.4ms | `Phase 1: Mark live objects`            |
|  2.5% | 265.1ms |    97 |   2.7ms |  47.9ms | `Reaching safepoint`                    |
|  1.3% | 132.7ms |     1 | 132.7ms | 132.7ms | `Phase 2: Compute new object addresses` |
|  0.2% |  17.5ms |     1 |  17.5ms |  17.5ms | `Phase 3: Adjust pointers`              |
|  0.1% |   6.3ms |     1 |   6.3ms |   6.3ms | `Phase 4: Move objects`                 |
| <0.1% |   1.3ms |    97 |  13.5µs |   0.7ms | `Leaving safepoint`                     |
| <0.1% |   1.0ms |    97 |  10.6µs |   0.1ms | `Safepoint cleanup`                     |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection pause

|    % |    Time | Count |    Mean |     Max | Span                                    |
| ---: | ------: | ----: | ------: | ------: | --------------------------------------- |
| 4.2% | 441.2ms |     1 | 441.2ms | 441.2ms | `Pause Full`                            |
| 3.0% | 311.6ms |    94 |   3.3ms | 160.8ms | `Pause Young`                           |
| 2.7% | 283.4ms |     1 | 283.4ms | 283.4ms | `Phase 1: Mark live objects`            |
| 1.3% | 132.7ms |     1 | 132.7ms | 132.7ms | `Phase 2: Compute new object addresses` |
| 0.2% |  17.5ms |     1 |  17.5ms |  17.5ms | `Phase 3: Adjust pointers`              |
| 0.1% |   6.3ms |     1 |   6.3ms |   6.3ms | `Phase 4: Move objects`                 |

##### Other

|     % |    Time | Count |   Mean |     Max | Span                 |
| ----: | ------: | ----: | -----: | ------: | -------------------- |
|  9.8% |   1.03s |    97 | 10.6ms | 441.3ms | `Safepoint`          |
|  7.2% | 760.2ms |    97 |  7.8ms | 441.3ms | `At safepoint`       |
|  2.5% | 265.1ms |    97 |  2.7ms |  47.9ms | `Reaching safepoint` |
| <0.1% |   1.3ms |    97 | 13.5µs |   0.7ms | `Leaving safepoint`  |
| <0.1% |   1.0ms |    97 | 10.6µs |   0.1ms | `Safepoint cleanup`  |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `Safepoint`

|     % |    Time | Count |    Mean |     Max | Attribute   | Value                     |
| ----: | ------: | ----: | ------: | ------: | ----------- | ------------------------- |
| 57.0% | 586.2ms |    94 |   6.2ms | 160.8ms | `operation` | `GenCollectForAllocation` |
| 42.9% | 441.3ms |     1 | 441.3ms | 441.3ms | `operation` | `GenCollectFull`          |
| <0.1% |   0.2ms |     2 |   0.1ms |   0.1ms | `operation` | `ICBufferFull`            |

##### `Pause Full`

|      % |    Time | Count |    Mean |     Max | Attribute | Value         |
| -----: | ------: | ----: | ------: | ------: | --------- | ------------- |
| 100.0% | 441.2ms |     1 | 441.2ms | 441.2ms | `cause`   | `System.gc()` |

##### `Pause Young`

|      % |    Time | Count |  Mean |     Max | Attribute | Value                |
| -----: | ------: | ----: | ----: | ------: | --------- | -------------------- |
| 100.0% | 311.6ms |    94 | 3.3ms | 160.8ms | `cause`   | `Allocation Failure` |

#### Attribute amounts

Attribute amounts with the largest contribution to each span's total time.

##### `Pause Full`

|      % |    Time | Count | Attribute         |  Total |   Mean |    Max |
| -----: | ------: | ----: | ----------------- | -----: | -----: | -----: |
| 100.0% | 441.2ms |     1 | `user CPU time`   | 70.0ms | 70.0ms | 70.0ms |
| 100.0% | 441.2ms |     1 | `system CPU time` | 10.0ms | 10.0ms | 10.0ms |
| 100.0% | 441.2ms |     1 | `reclaimed`       |  6 MiB |  6 MiB |  6 MiB |

##### `Pause Young`

|      % |    Time | Count | Attribute         |    Total |    Mean |     Max |
| -----: | ------: | ----: | ----------------- | -------: | ------: | ------: |
| 100.0% | 311.6ms |    94 | `user CPU time`   |  180.0ms |   1.9ms |  60.0ms |
| 100.0% | 311.6ms |    94 | `system CPU time` |   60.0ms |   0.6ms |  10.0ms |
| 100.0% | 311.6ms |    94 | `reclaimed`       | 9.71 GiB | 106 MiB | 109 MiB |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `At safepoint`

|      % |    Time | Count |  Mean |     Max | Parent      |
| -----: | ------: | ----: | ----: | ------: | ----------- |
| 100.0% | 760.2ms |    97 | 7.8ms | 441.3ms | `Safepoint` |

##### `Pause Full`

|      % |    Time | Count |    Mean |     Max | Parent         |
| -----: | ------: | ----: | ------: | ------: | -------------- |
| 100.0% | 441.2ms |     1 | 441.2ms | 441.2ms | `At safepoint` |

##### `Pause Young`

|      % |    Time | Count |  Mean |     Max | Parent         |
| -----: | ------: | ----: | ----: | ------: | -------------- |
| 100.0% | 311.6ms |    94 | 3.3ms | 160.8ms | `At safepoint` |

##### `Phase 1: Mark live objects`

|      % |    Time | Count |    Mean |     Max | Parent       |
| -----: | ------: | ----: | ------: | ------: | ------------ |
| 100.0% | 283.4ms |     1 | 283.4ms | 283.4ms | `Pause Full` |

##### `Reaching safepoint`

|      % |    Time | Count |  Mean |    Max | Parent      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 265.1ms |    97 | 2.7ms | 47.9ms | `Safepoint` |

##### `Phase 2: Compute new object addresses`

|      % |    Time | Count |    Mean |     Max | Parent       |
| -----: | ------: | ----: | ------: | ------: | ------------ |
| 100.0% | 132.7ms |     1 | 132.7ms | 132.7ms | `Pause Full` |

##### `Phase 3: Adjust pointers`

|      % |   Time | Count |   Mean |    Max | Parent       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 17.5ms |     1 | 17.5ms | 17.5ms | `Pause Full` |

##### `Phase 4: Move objects`

|      % |  Time | Count |  Mean |   Max | Parent       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 6.3ms |     1 | 6.3ms | 6.3ms | `Pause Full` |

##### `Leaving safepoint`

|      % |  Time | Count |   Mean |   Max | Parent      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 1.3ms |    97 | 13.5µs | 0.7ms | `Safepoint` |

##### `Safepoint cleanup`

|      % |  Time | Count |   Mean |   Max | Parent      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 1.0ms |    97 | 10.6µs | 0.1ms | `Safepoint` |

#### Children

Child spans with the largest contribution to each span's total time.

##### `Safepoint`

|     % |    Time | Count |   Mean |     Max | Child                |
| ----: | ------: | ----: | -----: | ------: | -------------------- |
| 74.0% | 760.2ms |    97 |  7.8ms | 441.3ms | `At safepoint`       |
| 25.8% | 265.1ms |    97 |  2.7ms |  47.9ms | `Reaching safepoint` |
|  0.1% |   1.3ms |    97 | 13.5µs |   0.7ms | `Leaving safepoint`  |
|  0.1% |   1.0ms |    97 | 10.6µs |   0.1ms | `Safepoint cleanup`  |

##### `At safepoint`

|     % |    Time | Count |    Mean |     Max | Child         |
| ----: | ------: | ----: | ------: | ------: | ------------- |
| 58.0% | 441.2ms |     1 | 441.2ms | 441.2ms | `Pause Full`  |
| 41.0% | 311.6ms |    94 |   3.3ms | 160.8ms | `Pause Young` |

##### `Pause Full`

|     % |    Time | Count |    Mean |     Max | Child                                   |
| ----: | ------: | ----: | ------: | ------: | --------------------------------------- |
| 64.2% | 283.4ms |     1 | 283.4ms | 283.4ms | `Phase 1: Mark live objects`            |
| 30.1% | 132.7ms |     1 | 132.7ms | 132.7ms | `Phase 2: Compute new object addresses` |
|  4.0% |  17.5ms |     1 |  17.5ms |  17.5ms | `Phase 3: Adjust pointers`              |
|  1.4% |   6.3ms |     1 |   6.3ms |   6.3ms | `Phase 4: Move objects`                 |

#### Longest instances

Instances of each span with the most time.

##### `Safepoint`

|     % |    Time |  Start | Attributes                          |
| ----: | ------: | -----: | ----------------------------------- |
| 42.9% | 441.3ms |  2.73s | `operation=GenCollectFull`          |
| 15.7% | 160.8ms |  2.55s | `operation=GenCollectForAllocation` |
|  4.7% |  48.6ms | 10.20s | `operation=GenCollectForAllocation` |
|  4.4% |  45.1ms |  2.44s | `operation=GenCollectForAllocation` |
|  4.1% |  42.4ms |  6.14s | `operation=GenCollectForAllocation` |

##### `At safepoint`

|     % |    Time | Start |
| ----: | ------: | ----: |
| 58.0% | 441.3ms | 2.73s |
| 21.2% | 160.8ms | 2.55s |
|  5.9% |  45.0ms | 2.44s |
|  1.1% |   8.0ms | 6.17s |
|  0.6% |   4.5ms | 4.06s |

##### `Pause Full`

|      % |    Time | Start | Attributes                                                                         |
| -----: | ------: | ----: | ---------------------------------------------------------------------------------- |
| 100.0% | 441.2ms | 2.73s | `user CPU time=70.0ms, system CPU time=10.0ms, cause=System.gc(), reclaimed=6 MiB` |

##### `Pause Young`

|     % |    Time | Start | Attributes                                                                                 |
| ----: | ------: | ----: | ------------------------------------------------------------------------------------------ |
| 51.6% | 160.8ms | 2.55s | `user CPU time=60.0ms, system CPU time=10.0ms, cause=Allocation Failure, reclaimed=60 MiB` |
| 13.4% |  41.7ms | 2.44s | `user CPU time=30.0ms, system CPU time=10.0ms, cause=Allocation Failure, reclaimed=74 MiB` |
|  2.5% |   7.9ms | 6.17s | `user CPU time=10.0ms, system CPU time=0ms, cause=Allocation Failure, reclaimed=106 MiB`   |
|  1.4% |   4.4ms | 4.06s | `user CPU time=0ms, system CPU time=0ms, cause=Allocation Failure, reclaimed=106 MiB`      |
|  1.4% |   4.3ms | 9.75s | `user CPU time=0ms, system CPU time=0ms, cause=Allocation Failure, reclaimed=106 MiB`      |

##### `Phase 1: Mark live objects`

|      % |    Time | Start |
| -----: | ------: | ----: |
| 100.0% | 283.4ms | 2.73s |

##### `Reaching safepoint`

|     % |   Time |  Start |
| ----: | -----: | -----: |
| 18.1% | 47.9ms | 10.20s |
| 13.0% | 34.4ms |  6.14s |
|  6.5% | 17.2ms |  8.00s |
|  6.0% | 15.8ms |  7.38s |
|  5.5% | 14.5ms | 10.01s |

##### `Phase 2: Compute new object addresses`

|      % |    Time | Start |
| -----: | ------: | ----: |
| 100.0% | 132.7ms | 3.01s |

##### `Phase 3: Adjust pointers`

|      % |   Time | Start |
| -----: | -----: | ----: |
| 100.0% | 17.5ms | 3.15s |

##### `Phase 4: Move objects`

|      % |  Time | Start |
| -----: | ----: | ----: |
| 100.0% | 6.3ms | 3.16s |

##### `Leaving safepoint`

|     % |   Time |  Start |
| ----: | -----: | -----: |
| 56.1% |  0.7ms |  7.79s |
|  1.9% | 24.7µs |  7.93s |
|  1.6% | 20.7µs |  7.51s |
|  1.4% | 18.5µs | 10.16s |
|  1.3% | 17.5µs |  8.91s |

##### `Safepoint cleanup`

|    % |   Time | Start |
| ---: | -----: | ----: |
| 7.6% |  0.1ms | 3.50s |
| 7.5% |  0.1ms | 2.24s |
| 6.6% |  0.1ms | 1.15s |
| 4.2% | 43.5µs | 5.99s |
| 3.8% | 38.9µs | 2.44s |

### Count

Thread spans with the most occurrences recorded.

|     % | Count | Span                                    |
| ----: | ----: | --------------------------------------- |
| 16.6% |    97 | `Safepoint`                             |
| 16.6% |    97 | `Reaching safepoint`                    |
| 16.6% |    97 | `Safepoint cleanup`                     |
| 16.6% |    97 | `At safepoint`                          |
| 16.6% |    97 | `Leaving safepoint`                     |
| 16.1% |    94 | `Pause Young`                           |
|  0.2% |     1 | `Pause Full`                            |
|  0.2% |     1 | `Phase 1: Mark live objects`            |
|  0.2% |     1 | `Phase 2: Compute new object addresses` |
|  0.2% |     1 | `Phase 3: Adjust pointers`              |
|  0.2% |     1 | `Phase 4: Move objects`                 |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection pause

|     % | Count | Span                                    |
| ----: | ----: | --------------------------------------- |
| 16.1% |    94 | `Pause Young`                           |
|  0.2% |     1 | `Pause Full`                            |
|  0.2% |     1 | `Phase 1: Mark live objects`            |
|  0.2% |     1 | `Phase 2: Compute new object addresses` |
|  0.2% |     1 | `Phase 3: Adjust pointers`              |
|  0.2% |     1 | `Phase 4: Move objects`                 |

##### Other

|     % | Count | Span                 |
| ----: | ----: | -------------------- |
| 16.6% |    97 | `Safepoint`          |
| 16.6% |    97 | `Reaching safepoint` |
| 16.6% |    97 | `Safepoint cleanup`  |
| 16.6% |    97 | `At safepoint`       |
| 16.6% |    97 | `Leaving safepoint`  |

## Gauges

Gauges with the most readings. Means are weighted by how long each level lasted.

| Gauge                             | Readings |               Min |     Mean |               Max |    First |     Last | Trend                  |
| --------------------------------- | -------: | ----------------: | -------: | ----------------: | -------: | -------: | ---------------------- |
| `Metaspace used after collection` |       95 | 12.2 MiB at 2.49s | 12.4 MiB | 12.4 MiB at 9.07s | 12.2 MiB | 12.4 MiB | `····▁▁▇█████████████` |
| `Heap used before collection`     |       95 |   89 MiB at 2.73s |  179 MiB |  192 MiB at 3.93s |  107 MiB |  190 MiB | `····▄▁██████████████` |
| `Heap used after collection`      |       95 |   33 MiB at 2.49s | 82.5 MiB |   86 MiB at 8.65s |   33 MiB |   84 MiB | `····▁▇██████████████` |
| `Heap capacity after collection`  |       95 |  386 MiB at 2.49s |  386 MiB |  386 MiB at 2.49s |  386 MiB |  386 MiB | `····▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄` |
