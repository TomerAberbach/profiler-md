# Trace

Recorded 578 events over 5.07s.

| Category                 |    % |    Time | Count |
| ------------------------ | ---: | ------: | ----: |
| Garbage collection pause | 4.0% | 202.1ms |    98 |
| Other                    | 0.5% |  25.0ms |   480 |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|     % |    Time | Count |   Mean |    Max | Span                                    |
| ----: | ------: | ----: | -----: | -----: | --------------------------------------- |
|  2.0% | 102.7ms |    93 |  1.1ms | 47.8ms | `Pause Young`                           |
|  0.6% |  30.5ms |     1 | 30.5ms | 30.5ms | `Phase 1: Mark live objects`            |
|  0.5% |  26.9ms |     1 | 26.9ms | 26.9ms | `Phase 2: Compute new object addresses` |
|  0.4% |  22.3ms |     1 | 22.3ms | 22.3ms | `Phase 3: Adjust pointers`              |
|  0.4% |  21.0ms |    96 |  0.2ms |  6.1ms | `Reaching safepoint`                    |
|  0.4% |  18.9ms |     1 | 18.9ms | 18.9ms | `Phase 4: Move objects`                 |
|  0.1% |   2.7ms |    96 | 27.9µs |  0.1ms | `At safepoint`                          |
| <0.1% |   0.8ms |    96 |  8.6µs |  0.1ms | `Safepoint cleanup`                     |
| <0.1% |   0.8ms |     1 |  0.8ms |  0.8ms | `Pause Full`                            |
| <0.1% |   0.5ms |    96 |  5.1µs | 16.3µs | `Leaving safepoint`                     |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection pause

|     % |    Time | Count |   Mean |    Max | Span                                    |
| ----: | ------: | ----: | -----: | -----: | --------------------------------------- |
|  2.0% | 102.7ms |    93 |  1.1ms | 47.8ms | `Pause Young`                           |
|  0.6% |  30.5ms |     1 | 30.5ms | 30.5ms | `Phase 1: Mark live objects`            |
|  0.5% |  26.9ms |     1 | 26.9ms | 26.9ms | `Phase 2: Compute new object addresses` |
|  0.4% |  22.3ms |     1 | 22.3ms | 22.3ms | `Phase 3: Adjust pointers`              |
|  0.4% |  18.9ms |     1 | 18.9ms | 18.9ms | `Phase 4: Move objects`                 |
| <0.1% |   0.8ms |     1 |  0.8ms |  0.8ms | `Pause Full`                            |

##### Other

|     % |   Time | Count |   Mean |    Max | Span                 |
| ----: | -----: | ----: | -----: | -----: | -------------------- |
|  0.4% | 21.0ms |    96 |  0.2ms |  6.1ms | `Reaching safepoint` |
|  0.1% |  2.7ms |    96 | 27.9µs |  0.1ms | `At safepoint`       |
| <0.1% |  0.8ms |    96 |  8.6µs |  0.1ms | `Safepoint cleanup`  |
| <0.1% |  0.5ms |    96 |  5.1µs | 16.3µs | `Leaving safepoint`  |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `Pause Young`

|      % |    Time | Count |  Mean |    Max | Parent         |
| -----: | ------: | ----: | ----: | -----: | -------------- |
| 100.0% | 102.7ms |    93 | 1.1ms | 47.8ms | `At safepoint` |

##### `Phase 1: Mark live objects`

|      % |   Time | Count |   Mean |    Max | Parent       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 30.5ms |     1 | 30.5ms | 30.5ms | `Pause Full` |

##### `Phase 2: Compute new object addresses`

|      % |   Time | Count |   Mean |    Max | Parent       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 26.9ms |     1 | 26.9ms | 26.9ms | `Pause Full` |

##### `Phase 3: Adjust pointers`

|      % |   Time | Count |   Mean |    Max | Parent       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 22.3ms |     1 | 22.3ms | 22.3ms | `Pause Full` |

##### `Reaching safepoint`

|      % |   Time | Count |  Mean |   Max | Parent      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 21.0ms |    96 | 0.2ms | 6.1ms | `Safepoint` |

##### `Phase 4: Move objects`

|      % |   Time | Count |   Mean |    Max | Parent       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 18.9ms |     1 | 18.9ms | 18.9ms | `Pause Full` |

##### `At safepoint`

|      % |  Time | Count |   Mean |   Max | Parent      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 2.7ms |    96 | 27.9µs | 0.1ms | `Safepoint` |

##### `Safepoint cleanup`

|      % |  Time | Count |  Mean |   Max | Parent      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.8ms |    96 | 8.6µs | 0.1ms | `Safepoint` |

##### `Pause Full`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 0.8ms |     1 | 0.8ms | 0.8ms | `At safepoint` |

##### `Leaving safepoint`

|      % |  Time | Count |  Mean |    Max | Parent      |
| -----: | ----: | ----: | ----: | -----: | ----------- |
| 100.0% | 0.5ms |    96 | 5.1µs | 16.3µs | `Safepoint` |

### Total time

Thread spans with the most time, including child spans.

|     % |    Time | Count |   Mean |    Max | Span                                    |
| ----: | ------: | ----: | -----: | -----: | --------------------------------------- |
|  4.5% | 227.1ms |    96 |  2.4ms | 99.5ms | `Safepoint`                             |
|  4.0% | 204.8ms |    96 |  2.1ms | 99.5ms | `At safepoint`                          |
|  2.0% | 102.7ms |    93 |  1.1ms | 47.8ms | `Pause Young`                           |
|  2.0% |  99.4ms |     1 | 99.4ms | 99.4ms | `Pause Full`                            |
|  0.6% |  30.5ms |     1 | 30.5ms | 30.5ms | `Phase 1: Mark live objects`            |
|  0.5% |  26.9ms |     1 | 26.9ms | 26.9ms | `Phase 2: Compute new object addresses` |
|  0.4% |  22.3ms |     1 | 22.3ms | 22.3ms | `Phase 3: Adjust pointers`              |
|  0.4% |  21.0ms |    96 |  0.2ms |  6.1ms | `Reaching safepoint`                    |
|  0.4% |  18.9ms |     1 | 18.9ms | 18.9ms | `Phase 4: Move objects`                 |
| <0.1% |   0.8ms |    96 |  8.6µs |  0.1ms | `Safepoint cleanup`                     |
| <0.1% |   0.5ms |    96 |  5.1µs | 16.3µs | `Leaving safepoint`                     |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection pause

|    % |    Time | Count |   Mean |    Max | Span                                    |
| ---: | ------: | ----: | -----: | -----: | --------------------------------------- |
| 2.0% | 102.7ms |    93 |  1.1ms | 47.8ms | `Pause Young`                           |
| 2.0% |  99.4ms |     1 | 99.4ms | 99.4ms | `Pause Full`                            |
| 0.6% |  30.5ms |     1 | 30.5ms | 30.5ms | `Phase 1: Mark live objects`            |
| 0.5% |  26.9ms |     1 | 26.9ms | 26.9ms | `Phase 2: Compute new object addresses` |
| 0.4% |  22.3ms |     1 | 22.3ms | 22.3ms | `Phase 3: Adjust pointers`              |
| 0.4% |  18.9ms |     1 | 18.9ms | 18.9ms | `Phase 4: Move objects`                 |

##### Other

|     % |    Time | Count |  Mean |    Max | Span                 |
| ----: | ------: | ----: | ----: | -----: | -------------------- |
|  4.5% | 227.1ms |    96 | 2.4ms | 99.5ms | `Safepoint`          |
|  4.0% | 204.8ms |    96 | 2.1ms | 99.5ms | `At safepoint`       |
|  0.4% |  21.0ms |    96 | 0.2ms |  6.1ms | `Reaching safepoint` |
| <0.1% |   0.8ms |    96 | 8.6µs |  0.1ms | `Safepoint cleanup`  |
| <0.1% |   0.5ms |    96 | 5.1µs | 16.3µs | `Leaving safepoint`  |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `Safepoint`

|     % |    Time | Count |   Mean |    Max | Attribute   | Value                     |
| ----: | ------: | ----: | -----: | -----: | ----------- | ------------------------- |
| 56.1% | 127.3ms |    93 |  1.4ms | 47.9ms | `operation` | `GenCollectForAllocation` |
| 43.8% |  99.5ms |     1 | 99.5ms | 99.5ms | `operation` | `GenCollectFull`          |
|  0.2% |   0.3ms |     2 |  0.2ms |  0.2ms | `operation` | `ICBufferFull`            |

##### `Pause Young`

|      % |    Time | Count |  Mean |    Max | Attribute | Value                |
| -----: | ------: | ----: | ----: | -----: | --------- | -------------------- |
| 100.0% | 102.7ms |    93 | 1.1ms | 47.8ms | `cause`   | `Allocation Failure` |

##### `Pause Full`

|      % |   Time | Count |   Mean |    Max | Attribute | Value         |
| -----: | -----: | ----: | -----: | -----: | --------- | ------------- |
| 100.0% | 99.4ms |     1 | 99.4ms | 99.4ms | `cause`   | `System.gc()` |

#### Attribute amounts

Attribute amounts with the largest contribution to each span's total time.

##### `Pause Young`

|      % |    Time | Count | Attribute         |    Total |    Mean |     Max |
| -----: | ------: | ----: | ----------------- | -------: | ------: | ------: |
| 100.0% | 102.7ms |    93 | `user CPU time`   |   50.0ms |   0.5ms |  30.0ms |
| 100.0% | 102.7ms |    93 | `system CPU time` |   20.0ms |   0.2ms |  20.0ms |
| 100.0% | 102.7ms |    93 | `reclaimed`       | 9.66 GiB | 106 MiB | 109 MiB |

##### `Pause Full`

|      % |   Time | Count | Attribute         |  Total |   Mean |    Max |
| -----: | -----: | ----: | ----------------- | -----: | -----: | -----: |
| 100.0% | 99.4ms |     1 | `user CPU time`   | 90.0ms | 90.0ms | 90.0ms |
| 100.0% | 99.4ms |     1 | `system CPU time` |    0ms |    0ms |    0ms |
| 100.0% | 99.4ms |     1 | `reclaimed`       | 61 MiB | 61 MiB | 61 MiB |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `At safepoint`

|      % |    Time | Count |  Mean |    Max | Parent      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 204.8ms |    96 | 2.1ms | 99.5ms | `Safepoint` |

##### `Pause Young`

|      % |    Time | Count |  Mean |    Max | Parent         |
| -----: | ------: | ----: | ----: | -----: | -------------- |
| 100.0% | 102.7ms |    93 | 1.1ms | 47.8ms | `At safepoint` |

##### `Pause Full`

|      % |   Time | Count |   Mean |    Max | Parent         |
| -----: | -----: | ----: | -----: | -----: | -------------- |
| 100.0% | 99.4ms |     1 | 99.4ms | 99.4ms | `At safepoint` |

##### `Phase 1: Mark live objects`

|      % |   Time | Count |   Mean |    Max | Parent       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 30.5ms |     1 | 30.5ms | 30.5ms | `Pause Full` |

##### `Phase 2: Compute new object addresses`

|      % |   Time | Count |   Mean |    Max | Parent       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 26.9ms |     1 | 26.9ms | 26.9ms | `Pause Full` |

##### `Phase 3: Adjust pointers`

|      % |   Time | Count |   Mean |    Max | Parent       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 22.3ms |     1 | 22.3ms | 22.3ms | `Pause Full` |

##### `Reaching safepoint`

|      % |   Time | Count |  Mean |   Max | Parent      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 21.0ms |    96 | 0.2ms | 6.1ms | `Safepoint` |

##### `Phase 4: Move objects`

|      % |   Time | Count |   Mean |    Max | Parent       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 18.9ms |     1 | 18.9ms | 18.9ms | `Pause Full` |

##### `Safepoint cleanup`

|      % |  Time | Count |  Mean |   Max | Parent      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.8ms |    96 | 8.6µs | 0.1ms | `Safepoint` |

##### `Leaving safepoint`

|      % |  Time | Count |  Mean |    Max | Parent      |
| -----: | ----: | ----: | ----: | -----: | ----------- |
| 100.0% | 0.5ms |    96 | 5.1µs | 16.3µs | `Safepoint` |

#### Children

Child spans with the largest contribution to each span's total time.

##### `Safepoint`

|     % |    Time | Count |  Mean |    Max | Child                |
| ----: | ------: | ----: | ----: | -----: | -------------------- |
| 90.2% | 204.8ms |    96 | 2.1ms | 99.5ms | `At safepoint`       |
|  9.2% |  21.0ms |    96 | 0.2ms |  6.1ms | `Reaching safepoint` |
|  0.4% |   0.8ms |    96 | 8.6µs |  0.1ms | `Safepoint cleanup`  |
|  0.2% |   0.5ms |    96 | 5.1µs | 16.3µs | `Leaving safepoint`  |

##### `At safepoint`

|     % |    Time | Count |   Mean |    Max | Child         |
| ----: | ------: | ----: | -----: | -----: | ------------- |
| 50.1% | 102.7ms |    93 |  1.1ms | 47.8ms | `Pause Young` |
| 48.5% |  99.4ms |     1 | 99.4ms | 99.4ms | `Pause Full`  |

##### `Pause Full`

|     % |   Time | Count |   Mean |    Max | Child                                   |
| ----: | -----: | ----: | -----: | -----: | --------------------------------------- |
| 30.7% | 30.5ms |     1 | 30.5ms | 30.5ms | `Phase 1: Mark live objects`            |
| 27.1% | 26.9ms |     1 | 26.9ms | 26.9ms | `Phase 2: Compute new object addresses` |
| 22.4% | 22.3ms |     1 | 22.3ms | 22.3ms | `Phase 3: Adjust pointers`              |
| 19.0% | 18.9ms |     1 | 18.9ms | 18.9ms | `Phase 4: Move objects`                 |

#### Longest instances

Instances of each span with the most time.

##### `Safepoint`

|     % |   Time |   Start | Attributes                          |
| ----: | -----: | ------: | ----------------------------------- |
| 43.8% | 99.5ms | 738.5ms | `operation=GenCollectFull`          |
| 21.1% | 47.9ms | 642.1ms | `operation=GenCollectForAllocation` |
|  3.2% |  7.4ms |   1.59s | `operation=GenCollectForAllocation` |
|  2.3% |  5.2ms |   1.16s | `operation=GenCollectForAllocation` |
|  1.0% |  2.2ms |   1.32s | `operation=GenCollectForAllocation` |

##### `At safepoint`

|     % |   Time |   Start |
| ----: | -----: | ------: |
| 48.6% | 99.5ms | 738.5ms |
| 23.4% | 47.8ms | 642.2ms |
|  1.0% |  1.9ms |   1.16s |
|  0.6% |  1.3ms |   1.42s |
|  0.6% |  1.2ms |   1.60s |

##### `Pause Young`

|     % |   Time |   Start | Attributes                                                                                 |
| ----: | -----: | ------: | ------------------------------------------------------------------------------------------ |
| 46.5% | 47.8ms | 642.2ms | `user CPU time=30.0ms, system CPU time=20.0ms, cause=Allocation Failure, reclaimed=71 MiB` |
|  1.8% |  1.9ms |   1.16s | `user CPU time=0ms, system CPU time=0ms, cause=Allocation Failure, reclaimed=103 MiB`      |
|  1.2% |  1.2ms |   1.42s | `user CPU time=0ms, system CPU time=0ms, cause=Allocation Failure, reclaimed=106 MiB`      |
|  1.2% |  1.2ms |   1.60s | `user CPU time=0ms, system CPU time=0ms, cause=Allocation Failure, reclaimed=106 MiB`      |
|  1.2% |  1.2ms |   1.64s | `user CPU time=0ms, system CPU time=0ms, cause=Allocation Failure, reclaimed=106 MiB`      |

##### `Pause Full`

|      % |   Time |   Start | Attributes                                                                       |
| -----: | -----: | ------: | -------------------------------------------------------------------------------- |
| 100.0% | 99.4ms | 738.6ms | `user CPU time=90.0ms, system CPU time=0ms, cause=System.gc(), reclaimed=61 MiB` |

##### `Phase 1: Mark live objects`

|      % |   Time |   Start |
| -----: | -----: | ------: |
| 100.0% | 30.5ms | 739.5ms |

##### `Phase 2: Compute new object addresses`

|      % |   Time |   Start |
| -----: | -----: | ------: |
| 100.0% | 26.9ms | 770.1ms |

##### `Phase 3: Adjust pointers`

|      % |   Time |   Start |
| -----: | -----: | ------: |
| 100.0% | 22.3ms | 796.7ms |

##### `Reaching safepoint`

|     % |  Time | Start |
| ----: | ----: | ----: |
| 29.2% | 6.1ms | 1.59s |
| 15.5% | 3.3ms | 1.16s |
|  5.3% | 1.1ms | 1.32s |
|  4.5% | 0.9ms | 2.39s |
|  4.0% | 0.8ms | 4.43s |

##### `Phase 4: Move objects`

|      % |   Time |   Start |
| -----: | -----: | ------: |
| 100.0% | 18.9ms | 819.1ms |

##### `Safepoint cleanup`

|     % |   Time |   Start |
| ----: | -----: | ------: |
| 15.5% |  0.1ms | 554.9ms |
| 14.5% |  0.1ms | 354.9ms |
|  5.0% | 41.5µs | 642.1ms |
|  4.7% | 38.9µs |   1.16s |
|  2.2% | 18.4µs |   2.17s |

##### `Leaving safepoint`

|    % |   Time | Start |
| ---: | -----: | ----: |
| 3.4% | 16.3µs | 4.05s |
| 3.0% | 14.6µs | 1.26s |
| 2.8% | 13.8µs | 4.55s |
| 2.4% | 11.5µs | 4.59s |
| 2.1% | 10.2µs | 3.38s |

### Count

Thread spans with the most occurrences recorded.

|     % | Count | Span                                    |
| ----: | ----: | --------------------------------------- |
| 16.6% |    96 | `Safepoint`                             |
| 16.6% |    96 | `Reaching safepoint`                    |
| 16.6% |    96 | `Safepoint cleanup`                     |
| 16.6% |    96 | `At safepoint`                          |
| 16.6% |    96 | `Leaving safepoint`                     |
| 16.1% |    93 | `Pause Young`                           |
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
| 16.1% |    93 | `Pause Young`                           |
|  0.2% |     1 | `Pause Full`                            |
|  0.2% |     1 | `Phase 1: Mark live objects`            |
|  0.2% |     1 | `Phase 2: Compute new object addresses` |
|  0.2% |     1 | `Phase 3: Adjust pointers`              |
|  0.2% |     1 | `Phase 4: Move objects`                 |

##### Other

|     % | Count | Span                 |
| ----: | ----: | -------------------- |
| 16.6% |    96 | `Safepoint`          |
| 16.6% |    96 | `Reaching safepoint` |
| 16.6% |    96 | `Safepoint cleanup`  |
| 16.6% |    96 | `At safepoint`       |
| 16.6% |    96 | `Leaving safepoint`  |

## Gauges

Gauges with the most readings. Means are weighted by how long each level lasted.

| Gauge                             | Readings |                 Min |     Mean |                Max |    First |     Last | Trend                  |
| --------------------------------- | -------: | ------------------: | -------: | -----------------: | -------: | -------: | ---------------------- |
| `Metaspace used after collection` |       94 | 8.61 MiB at 690.0ms | 11.4 MiB |  11.7 MiB at 4.16s | 8.61 MiB | 11.7 MiB | `··▁▁████████████████` |
| `Heap used before collection`     |       94 |  107 MiB at 642.2ms |  184 MiB |   192 MiB at 1.23s |  107 MiB |  192 MiB | `··▄▄████████████████` |
| `Heap used after collection`      |       94 |   36 MiB at 690.0ms | 82.4 MiB |    85 MiB at 1.16s |   36 MiB |   83 MiB | `··▁█████████████████` |
| `Heap capacity after collection`  |       94 |  386 MiB at 690.0ms |  386 MiB | 386 MiB at 690.0ms |  386 MiB |  386 MiB | `··▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄` |
