# Trace

Recorded 604 events over 6.65s.

| Category                 |     % |    Time | Count |
| ------------------------ | ----: | ------: | ----: |
| Garbage collection pause | 12.0% | 797.1ms |   104 |
| Other                    |  0.9% |  60.3ms |   500 |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|     % |    Time | Count |   Mean |    Max | Span                 |
| ----: | ------: | ----: | -----: | -----: | -------------------- |
|  9.5% | 630.0ms |    98 |  6.4ms | 42.2ms | `Pause Young`        |
|  1.3% |  85.5ms |     1 | 85.5ms | 85.5ms | `Marking Phase`      |
|  1.2% |  78.5ms |     1 | 78.5ms | 78.5ms | `Compaction Phase`   |
|  0.8% |  50.0ms |   100 |  0.5ms |  5.6ms | `Reaching safepoint` |
|  0.1% |   8.6ms |   100 |  0.1ms |  0.5ms | `At safepoint`       |
| <0.1% |   2.2ms |     1 |  2.2ms |  2.2ms | `Adjust Roots`       |
| <0.1% |   1.1ms |   100 | 10.8µs |  0.2ms | `Safepoint cleanup`  |
| <0.1% |   0.7ms |   100 |  7.3µs |  0.1ms | `Leaving safepoint`  |
| <0.1% |   0.4ms |     1 |  0.4ms |  0.4ms | `Post Compact`       |
| <0.1% |   0.4ms |     1 |  0.4ms |  0.4ms | `Pause Full`         |
| <0.1% |  14.0µs |     1 | 14.0µs | 14.0µs | `Summary Phase`      |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection pause

|     % |    Time | Count |   Mean |    Max | Span               |
| ----: | ------: | ----: | -----: | -----: | ------------------ |
|  9.5% | 630.0ms |    98 |  6.4ms | 42.2ms | `Pause Young`      |
|  1.3% |  85.5ms |     1 | 85.5ms | 85.5ms | `Marking Phase`    |
|  1.2% |  78.5ms |     1 | 78.5ms | 78.5ms | `Compaction Phase` |
| <0.1% |   2.2ms |     1 |  2.2ms |  2.2ms | `Adjust Roots`     |
| <0.1% |   0.4ms |     1 |  0.4ms |  0.4ms | `Post Compact`     |
| <0.1% |   0.4ms |     1 |  0.4ms |  0.4ms | `Pause Full`       |
| <0.1% |  14.0µs |     1 | 14.0µs | 14.0µs | `Summary Phase`    |

##### Other

|     % |   Time | Count |   Mean |   Max | Span                 |
| ----: | -----: | ----: | -----: | ----: | -------------------- |
|  0.8% | 50.0ms |   100 |  0.5ms | 5.6ms | `Reaching safepoint` |
|  0.1% |  8.6ms |   100 |  0.1ms | 0.5ms | `At safepoint`       |
| <0.1% |  1.1ms |   100 | 10.8µs | 0.2ms | `Safepoint cleanup`  |
| <0.1% |  0.7ms |   100 |  7.3µs | 0.1ms | `Leaving safepoint`  |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `Pause Young`

|      % |    Time | Count |  Mean |    Max | Parent         |
| -----: | ------: | ----: | ----: | -----: | -------------- |
| 100.0% | 630.0ms |    98 | 6.4ms | 42.2ms | `At safepoint` |

##### `Marking Phase`

|      % |   Time | Count |   Mean |    Max | Parent       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 85.5ms |     1 | 85.5ms | 85.5ms | `Pause Full` |

##### `Compaction Phase`

|      % |   Time | Count |   Mean |    Max | Parent       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 78.5ms |     1 | 78.5ms | 78.5ms | `Pause Full` |

##### `Reaching safepoint`

|      % |   Time | Count |  Mean |   Max | Parent      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 50.0ms |   100 | 0.5ms | 5.6ms | `Safepoint` |

##### `At safepoint`

|      % |  Time | Count |  Mean |   Max | Parent      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 8.6ms |   100 | 0.1ms | 0.5ms | `Safepoint` |

##### `Adjust Roots`

|      % |  Time | Count |  Mean |   Max | Parent       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 2.2ms |     1 | 2.2ms | 2.2ms | `Pause Full` |

##### `Safepoint cleanup`

|      % |  Time | Count |   Mean |   Max | Parent      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 1.1ms |   100 | 10.8µs | 0.2ms | `Safepoint` |

##### `Leaving safepoint`

|      % |  Time | Count |  Mean |   Max | Parent      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.7ms |   100 | 7.3µs | 0.1ms | `Safepoint` |

##### `Post Compact`

|      % |  Time | Count |  Mean |   Max | Parent       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 0.4ms |     1 | 0.4ms | 0.4ms | `Pause Full` |

##### `Pause Full`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 0.4ms |     1 | 0.4ms | 0.4ms | `At safepoint` |

##### `Summary Phase`

|      % |   Time | Count |   Mean |    Max | Parent       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 14.0µs |     1 | 14.0µs | 14.0µs | `Pause Full` |

### Total time

Thread spans with the most time, including child spans.

|     % |    Time | Count |    Mean |     Max | Span                 |
| ----: | ------: | ----: | ------: | ------: | -------------------- |
| 12.9% | 857.4ms |   100 |   8.6ms | 187.2ms | `Safepoint`          |
| 12.1% | 805.6ms |   100 |   8.1ms | 187.2ms | `At safepoint`       |
|  9.5% | 630.0ms |    98 |   6.4ms |  42.2ms | `Pause Young`        |
|  2.5% | 167.1ms |     1 | 167.1ms | 167.1ms | `Pause Full`         |
|  1.3% |  85.5ms |     1 |  85.5ms |  85.5ms | `Marking Phase`      |
|  1.2% |  78.5ms |     1 |  78.5ms |  78.5ms | `Compaction Phase`   |
|  0.8% |  50.0ms |   100 |   0.5ms |   5.6ms | `Reaching safepoint` |
| <0.1% |   2.2ms |     1 |   2.2ms |   2.2ms | `Adjust Roots`       |
| <0.1% |   1.1ms |   100 |  10.8µs |   0.2ms | `Safepoint cleanup`  |
| <0.1% |   0.7ms |   100 |   7.3µs |   0.1ms | `Leaving safepoint`  |
| <0.1% |   0.4ms |     1 |   0.4ms |   0.4ms | `Post Compact`       |
| <0.1% |  14.0µs |     1 |  14.0µs |  14.0µs | `Summary Phase`      |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection pause

|     % |    Time | Count |    Mean |     Max | Span               |
| ----: | ------: | ----: | ------: | ------: | ------------------ |
|  9.5% | 630.0ms |    98 |   6.4ms |  42.2ms | `Pause Young`      |
|  2.5% | 167.1ms |     1 | 167.1ms | 167.1ms | `Pause Full`       |
|  1.3% |  85.5ms |     1 |  85.5ms |  85.5ms | `Marking Phase`    |
|  1.2% |  78.5ms |     1 |  78.5ms |  78.5ms | `Compaction Phase` |
| <0.1% |   2.2ms |     1 |   2.2ms |   2.2ms | `Adjust Roots`     |
| <0.1% |   0.4ms |     1 |   0.4ms |   0.4ms | `Post Compact`     |
| <0.1% |  14.0µs |     1 |  14.0µs |  14.0µs | `Summary Phase`    |

##### Other

|     % |    Time | Count |   Mean |     Max | Span                 |
| ----: | ------: | ----: | -----: | ------: | -------------------- |
| 12.9% | 857.4ms |   100 |  8.6ms | 187.2ms | `Safepoint`          |
| 12.1% | 805.6ms |   100 |  8.1ms | 187.2ms | `At safepoint`       |
|  0.8% |  50.0ms |   100 |  0.5ms |   5.6ms | `Reaching safepoint` |
| <0.1% |   1.1ms |   100 | 10.8µs |   0.2ms | `Safepoint cleanup`  |
| <0.1% |   0.7ms |   100 |  7.3µs |   0.1ms | `Leaving safepoint`  |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `Safepoint`

|     % |    Time | Count |    Mean |     Max | Attribute   | Value                        |
| ----: | ------: | ----: | ------: | ------: | ----------- | ---------------------------- |
| 78.1% | 670.0ms |    97 |   6.9ms |  42.6ms | `operation` | `ParallelGCFailedAllocation` |
| 21.8% | 187.2ms |     1 | 187.2ms | 187.2ms | `operation` | `ParallelGCSystemGC`         |
| <0.1% |   0.2ms |     2 |   0.1ms |   0.1ms | `operation` | `ICBufferFull`               |

##### `Pause Young`

|     % |    Time | Count |   Mean |    Max | Attribute | Value                |
| ----: | ------: | ----: | -----: | -----: | --------- | -------------------- |
| 96.9% | 610.4ms |    97 |  6.3ms | 42.2ms | `cause`   | `Allocation Failure` |
|  3.1% |  19.6ms |     1 | 19.6ms | 19.6ms | `cause`   | `System.gc()`        |

##### `Pause Full`

|      % |    Time | Count |    Mean |     Max | Attribute | Value         |
| -----: | ------: | ----: | ------: | ------: | --------- | ------------- |
| 100.0% | 167.1ms |     1 | 167.1ms | 167.1ms | `cause`   | `System.gc()` |

#### Attribute amounts

Attribute amounts with the largest contribution to each span's total time.

##### `Pause Young`

|      % |    Time | Count | Attribute         |    Total |    Mean |     Max |
| -----: | ------: | ----: | ----------------- | -------: | ------: | ------: |
| 100.0% | 630.0ms |    98 | `user CPU time`   |  440.0ms |   4.5ms | 200.0ms |
| 100.0% | 630.0ms |    98 | `system CPU time` |   90.0ms |   0.9ms |  20.0ms |
| 100.0% | 630.0ms |    98 | `reclaimed`       | 9.74 GiB | 102 MiB | 128 MiB |

##### `Pause Full`

|      % |    Time | Count | Attribute         |   Total |    Mean |     Max |
| -----: | ------: | ----: | ----------------- | ------: | ------: | ------: |
| 100.0% | 167.1ms |     1 | `user CPU time`   | 420.0ms | 420.0ms | 420.0ms |
| 100.0% | 167.1ms |     1 | `system CPU time` |  10.0ms |  10.0ms |  10.0ms |
| 100.0% | 167.1ms |     1 | `reclaimed`       |     0 B |     0 B |     0 B |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `At safepoint`

|      % |    Time | Count |  Mean |     Max | Parent      |
| -----: | ------: | ----: | ----: | ------: | ----------- |
| 100.0% | 805.6ms |   100 | 8.1ms | 187.2ms | `Safepoint` |

##### `Pause Young`

|      % |    Time | Count |  Mean |    Max | Parent         |
| -----: | ------: | ----: | ----: | -----: | -------------- |
| 100.0% | 630.0ms |    98 | 6.4ms | 42.2ms | `At safepoint` |

##### `Pause Full`

|      % |    Time | Count |    Mean |     Max | Parent         |
| -----: | ------: | ----: | ------: | ------: | -------------- |
| 100.0% | 167.1ms |     1 | 167.1ms | 167.1ms | `At safepoint` |

##### `Marking Phase`

|      % |   Time | Count |   Mean |    Max | Parent       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 85.5ms |     1 | 85.5ms | 85.5ms | `Pause Full` |

##### `Compaction Phase`

|      % |   Time | Count |   Mean |    Max | Parent       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 78.5ms |     1 | 78.5ms | 78.5ms | `Pause Full` |

##### `Reaching safepoint`

|      % |   Time | Count |  Mean |   Max | Parent      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 50.0ms |   100 | 0.5ms | 5.6ms | `Safepoint` |

##### `Adjust Roots`

|      % |  Time | Count |  Mean |   Max | Parent       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 2.2ms |     1 | 2.2ms | 2.2ms | `Pause Full` |

##### `Safepoint cleanup`

|      % |  Time | Count |   Mean |   Max | Parent      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 1.1ms |   100 | 10.8µs | 0.2ms | `Safepoint` |

##### `Leaving safepoint`

|      % |  Time | Count |  Mean |   Max | Parent      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.7ms |   100 | 7.3µs | 0.1ms | `Safepoint` |

##### `Post Compact`

|      % |  Time | Count |  Mean |   Max | Parent       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 0.4ms |     1 | 0.4ms | 0.4ms | `Pause Full` |

##### `Summary Phase`

|      % |   Time | Count |   Mean |    Max | Parent       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 14.0µs |     1 | 14.0µs | 14.0µs | `Pause Full` |

#### Children

Child spans with the largest contribution to each span's total time.

##### `Safepoint`

|     % |    Time | Count |   Mean |     Max | Child                |
| ----: | ------: | ----: | -----: | ------: | -------------------- |
| 94.0% | 805.6ms |   100 |  8.1ms | 187.2ms | `At safepoint`       |
|  5.8% |  50.0ms |   100 |  0.5ms |   5.6ms | `Reaching safepoint` |
|  0.1% |   1.1ms |   100 | 10.8µs |   0.2ms | `Safepoint cleanup`  |
|  0.1% |   0.7ms |   100 |  7.3µs |   0.1ms | `Leaving safepoint`  |

##### `At safepoint`

|     % |    Time | Count |    Mean |     Max | Child         |
| ----: | ------: | ----: | ------: | ------: | ------------- |
| 78.2% | 630.0ms |    98 |   6.4ms |  42.2ms | `Pause Young` |
| 20.7% | 167.1ms |     1 | 167.1ms | 167.1ms | `Pause Full`  |

##### `Pause Full`

|     % |   Time | Count |   Mean |    Max | Child              |
| ----: | -----: | ----: | -----: | -----: | ------------------ |
| 51.2% | 85.5ms |     1 | 85.5ms | 85.5ms | `Marking Phase`    |
| 47.0% | 78.5ms |     1 | 78.5ms | 78.5ms | `Compaction Phase` |
|  1.3% |  2.2ms |     1 |  2.2ms |  2.2ms | `Adjust Roots`     |
|  0.3% |  0.4ms |     1 |  0.4ms |  0.4ms | `Post Compact`     |
| <0.1% | 14.0µs |     1 | 14.0µs | 14.0µs | `Summary Phase`    |

#### Longest instances

Instances of each span with the most time.

##### `Safepoint`

|     % |    Time |   Start | Attributes                             |
| ----: | ------: | ------: | -------------------------------------- |
| 21.8% | 187.2ms |   1.04s | `operation=ParallelGCSystemGC`         |
|  5.0% |  42.6ms | 971.4ms | `operation=ParallelGCFailedAllocation` |
|  3.6% |  31.0ms | 859.0ms | `operation=ParallelGCFailedAllocation` |
|  2.4% |  20.3ms |   6.42s | `operation=ParallelGCFailedAllocation` |
|  2.0% |  17.4ms |   5.32s | `operation=ParallelGCFailedAllocation` |

##### `At safepoint`

|     % |    Time |   Start |
| ----: | ------: | ------: |
| 23.2% | 187.2ms |   1.04s |
|  5.3% |  42.6ms | 971.4ms |
|  3.8% |  31.0ms | 859.0ms |
|  2.1% |  17.2ms |   5.32s |
|  2.1% |  16.5ms |   2.69s |

##### `Pause Young`

|    % |   Time |   Start | Attributes                                                                                  |
| ---: | -----: | ------: | ------------------------------------------------------------------------------------------- |
| 6.7% | 42.2ms | 971.8ms | `user CPU time=200.0ms, system CPU time=20.0ms, cause=Allocation Failure, reclaimed=56 MiB` |
| 4.9% | 30.9ms | 859.1ms | `user CPU time=60.0ms, system CPU time=10.0ms, cause=Allocation Failure, reclaimed=68 MiB`  |
| 3.1% | 19.6ms |   1.04s | `user CPU time=30.0ms, system CPU time=10.0ms, cause=System.gc(), reclaimed=8 MiB`          |
| 2.7% | 17.1ms |   5.32s | `user CPU time=0ms, system CPU time=0ms, cause=Allocation Failure, reclaimed=125 MiB`       |
| 2.6% | 16.5ms |   2.69s | `user CPU time=10.0ms, system CPU time=0ms, cause=Allocation Failure, reclaimed=102 MiB`    |

##### `Pause Full`

|      % |    Time | Start | Attributes                                                                        |
| -----: | ------: | ----: | --------------------------------------------------------------------------------- |
| 100.0% | 167.1ms | 1.06s | `user CPU time=420.0ms, system CPU time=10.0ms, cause=System.gc(), reclaimed=0 B` |

##### `Marking Phase`

|      % |   Time | Start |
| -----: | -----: | ----: |
| 100.0% | 85.5ms | 1.06s |

##### `Compaction Phase`

|      % |   Time | Start |
| -----: | -----: | ----: |
| 100.0% | 78.5ms | 1.15s |

##### `Reaching safepoint`

|     % |  Time | Start |
| ----: | ----: | ----: |
| 11.2% | 5.6ms | 2.40s |
|  9.7% | 4.8ms | 2.59s |
|  9.7% | 4.8ms | 5.12s |
|  8.6% | 4.3ms | 2.64s |
|  8.4% | 4.2ms | 6.42s |

##### `Adjust Roots`

|      % |  Time | Start |
| -----: | ----: | ----: |
| 100.0% | 2.2ms | 1.14s |

##### `Safepoint cleanup`

|     % |   Time |   Start |
| ----: | -----: | ------: |
| 19.3% |  0.2ms |   5.83s |
|  6.9% |  0.1ms | 751.9ms |
|  6.7% |  0.1ms | 445.9ms |
|  5.6% |  0.1ms |   1.53s |
|  3.9% | 41.7µs |   1.04s |

##### `Leaving safepoint`

|     % |   Time | Start |
| ----: | -----: | ----: |
| 17.2% |  0.1ms | 3.16s |
|  5.1% | 37.2µs | 5.88s |
|  3.1% | 22.8µs | 5.02s |
|  2.7% | 19.6µs | 1.71s |
|  2.6% | 19.1µs | 4.57s |

##### `Post Compact`

|      % |  Time | Start |
| -----: | ----: | ----: |
| 100.0% | 0.4ms | 1.23s |

##### `Summary Phase`

|      % |   Time | Start |
| -----: | -----: | ----: |
| 100.0% | 14.0µs | 1.14s |

### Count

Thread spans with the most occurrences recorded.

|     % | Count | Span                 |
| ----: | ----: | -------------------- |
| 16.6% |   100 | `Safepoint`          |
| 16.6% |   100 | `Reaching safepoint` |
| 16.6% |   100 | `Safepoint cleanup`  |
| 16.6% |   100 | `At safepoint`       |
| 16.6% |   100 | `Leaving safepoint`  |
| 16.2% |    98 | `Pause Young`        |
|  0.2% |     1 | `Pause Full`         |
|  0.2% |     1 | `Marking Phase`      |
|  0.2% |     1 | `Summary Phase`      |
|  0.2% |     1 | `Adjust Roots`       |
|  0.2% |     1 | `Compaction Phase`   |
|  0.2% |     1 | `Post Compact`       |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection pause

|     % | Count | Span               |
| ----: | ----: | ------------------ |
| 16.2% |    98 | `Pause Young`      |
|  0.2% |     1 | `Pause Full`       |
|  0.2% |     1 | `Marking Phase`    |
|  0.2% |     1 | `Summary Phase`    |
|  0.2% |     1 | `Adjust Roots`     |
|  0.2% |     1 | `Compaction Phase` |
|  0.2% |     1 | `Post Compact`     |

##### Other

|     % | Count | Span                 |
| ----: | ----: | -------------------- |
| 16.6% |   100 | `Safepoint`          |
| 16.6% |   100 | `Reaching safepoint` |
| 16.6% |   100 | `Safepoint cleanup`  |
| 16.6% |   100 | `At safepoint`       |
| 16.6% |   100 | `Leaving safepoint`  |

## Gauges

Gauges with the most readings. Means are weighted by how long each level lasted.

| Gauge                             | Readings |                 Min |     Mean |               Max |    First |     Last | Trend                  |
| --------------------------------- | -------: | ------------------: | -------: | ----------------: | -------: | -------: | ---------------------- |
| `Metaspace used after collection` |       99 | 8.65 MiB at 890.0ms | 11.4 MiB | 11.7 MiB at 5.59s | 8.65 MiB | 11.7 MiB | `··▁▁████████████████` |
| `Heap used before collection`     |       99 |     82 MiB at 1.06s |  185 MiB |  213 MiB at 4.88s |  101 MiB |  212 MiB | `··▄▁▇▄▆▇▇███████████` |
| `Heap used after collection`      |       99 |   33 MiB at 890.0ms | 84.7 MiB |   88 MiB at 5.59s |   33 MiB |   87 MiB | `··▁▇████████████████` |
| `Heap capacity after collection`  |       99 |    314 MiB at 1.92s |  387 MiB |  396 MiB at 4.24s |  383 MiB |  396 MiB | `··▇▇▇▅▆▇▇███████████` |
