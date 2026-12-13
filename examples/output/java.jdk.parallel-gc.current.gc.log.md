# Trace

Recorded 604 events over 10.48s.

| Category                 |     % |    Time | Count |
| ------------------------ | ----: | ------: | ----: |
| Garbage collection pause | 11.9% |   1.24s |   104 |
| Other                    |  2.4% | 246.4ms |   500 |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|     % |    Time | Count |    Mean |     Max | Span                 |
| ----: | ------: | ----: | ------: | ------: | -------------------- |
|  8.9% | 931.8ms |    98 |   9.5ms |  61.9ms | `Pause Young`        |
|  2.2% | 233.8ms |   100 |   2.3ms |  19.9ms | `Reaching safepoint` |
|  1.4% | 148.2ms |     1 | 148.2ms | 148.2ms | `Compaction Phase`   |
|  1.4% | 147.4ms |     1 | 147.4ms | 147.4ms | `Marking Phase`      |
|  0.1% |  11.4ms |     1 |  11.4ms |  11.4ms | `Adjust Roots`       |
|  0.1% |  10.9ms |   100 |   0.1ms |   3.1ms | `At safepoint`       |
| <0.1% |   3.8ms |     1 |   3.8ms |   3.8ms | `Pause Full`         |
| <0.1% |   1.2ms |     1 |   1.2ms |   1.2ms | `Post Compact`       |
| <0.1% |   1.1ms |   100 |  10.9µs |   0.1ms | `Safepoint cleanup`  |
| <0.1% |   0.6ms |   100 |   6.4µs |  19.6µs | `Leaving safepoint`  |
| <0.1% |  46.0µs |     1 |  46.0µs |  46.0µs | `Summary Phase`      |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection pause

|     % |    Time | Count |    Mean |     Max | Span               |
| ----: | ------: | ----: | ------: | ------: | ------------------ |
|  8.9% | 931.8ms |    98 |   9.5ms |  61.9ms | `Pause Young`      |
|  1.4% | 148.2ms |     1 | 148.2ms | 148.2ms | `Compaction Phase` |
|  1.4% | 147.4ms |     1 | 147.4ms | 147.4ms | `Marking Phase`    |
|  0.1% |  11.4ms |     1 |  11.4ms |  11.4ms | `Adjust Roots`     |
| <0.1% |   3.8ms |     1 |   3.8ms |   3.8ms | `Pause Full`       |
| <0.1% |   1.2ms |     1 |   1.2ms |   1.2ms | `Post Compact`     |
| <0.1% |  46.0µs |     1 |  46.0µs |  46.0µs | `Summary Phase`    |

##### Other

|     % |    Time | Count |   Mean |    Max | Span                 |
| ----: | ------: | ----: | -----: | -----: | -------------------- |
|  2.2% | 233.8ms |   100 |  2.3ms | 19.9ms | `Reaching safepoint` |
|  0.1% |  10.9ms |   100 |  0.1ms |  3.1ms | `At safepoint`       |
| <0.1% |   1.1ms |   100 | 10.9µs |  0.1ms | `Safepoint cleanup`  |
| <0.1% |   0.6ms |   100 |  6.4µs | 19.6µs | `Leaving safepoint`  |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `Pause Young`

|      % |    Time | Count |  Mean |    Max | Parent         |
| -----: | ------: | ----: | ----: | -----: | -------------- |
| 100.0% | 931.8ms |    98 | 9.5ms | 61.9ms | `At safepoint` |

##### `Reaching safepoint`

|      % |    Time | Count |  Mean |    Max | Parent      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 233.8ms |   100 | 2.3ms | 19.9ms | `Safepoint` |

##### `Compaction Phase`

|      % |    Time | Count |    Mean |     Max | Parent       |
| -----: | ------: | ----: | ------: | ------: | ------------ |
| 100.0% | 148.2ms |     1 | 148.2ms | 148.2ms | `Pause Full` |

##### `Marking Phase`

|      % |    Time | Count |    Mean |     Max | Parent       |
| -----: | ------: | ----: | ------: | ------: | ------------ |
| 100.0% | 147.4ms |     1 | 147.4ms | 147.4ms | `Pause Full` |

##### `Adjust Roots`

|      % |   Time | Count |   Mean |    Max | Parent       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 11.4ms |     1 | 11.4ms | 11.4ms | `Pause Full` |

##### `At safepoint`

|      % |   Time | Count |  Mean |   Max | Parent      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 10.9ms |   100 | 0.1ms | 3.1ms | `Safepoint` |

##### `Pause Full`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 3.8ms |     1 | 3.8ms | 3.8ms | `At safepoint` |

##### `Post Compact`

|      % |  Time | Count |  Mean |   Max | Parent       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 1.2ms |     1 | 1.2ms | 1.2ms | `Pause Full` |

##### `Safepoint cleanup`

|      % |  Time | Count |   Mean |   Max | Parent      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 1.1ms |   100 | 10.9µs | 0.1ms | `Safepoint` |

##### `Leaving safepoint`

|      % |  Time | Count |  Mean |    Max | Parent      |
| -----: | ----: | ----: | ----: | -----: | ----------- |
| 100.0% | 0.6ms |   100 | 6.4µs | 19.6µs | `Safepoint` |

##### `Summary Phase`

|      % |   Time | Count |   Mean |    Max | Parent       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 46.0µs |     1 | 46.0µs | 46.0µs | `Pause Full` |

### Total time

Thread spans with the most time, including child spans.

|     % |    Time | Count |    Mean |     Max | Span                 |
| ----: | ------: | ----: | ------: | ------: | -------------------- |
| 14.2% |   1.49s |   100 |  14.9ms | 340.0ms | `Safepoint`          |
| 12.0% |   1.25s |   100 |  12.5ms | 340.0ms | `At safepoint`       |
|  8.9% | 931.8ms |    98 |   9.5ms |  61.9ms | `Pause Young`        |
|  3.0% | 312.1ms |     1 | 312.1ms | 312.1ms | `Pause Full`         |
|  2.2% | 233.8ms |   100 |   2.3ms |  19.9ms | `Reaching safepoint` |
|  1.4% | 148.2ms |     1 | 148.2ms | 148.2ms | `Compaction Phase`   |
|  1.4% | 147.4ms |     1 | 147.4ms | 147.4ms | `Marking Phase`      |
|  0.1% |  11.4ms |     1 |  11.4ms |  11.4ms | `Adjust Roots`       |
| <0.1% |   1.2ms |     1 |   1.2ms |   1.2ms | `Post Compact`       |
| <0.1% |   1.1ms |   100 |  10.9µs |   0.1ms | `Safepoint cleanup`  |
| <0.1% |   0.6ms |   100 |   6.4µs |  19.6µs | `Leaving safepoint`  |
| <0.1% |  46.0µs |     1 |  46.0µs |  46.0µs | `Summary Phase`      |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection pause

|     % |    Time | Count |    Mean |     Max | Span               |
| ----: | ------: | ----: | ------: | ------: | ------------------ |
|  8.9% | 931.8ms |    98 |   9.5ms |  61.9ms | `Pause Young`      |
|  3.0% | 312.1ms |     1 | 312.1ms | 312.1ms | `Pause Full`       |
|  1.4% | 148.2ms |     1 | 148.2ms | 148.2ms | `Compaction Phase` |
|  1.4% | 147.4ms |     1 | 147.4ms | 147.4ms | `Marking Phase`    |
|  0.1% |  11.4ms |     1 |  11.4ms |  11.4ms | `Adjust Roots`     |
| <0.1% |   1.2ms |     1 |   1.2ms |   1.2ms | `Post Compact`     |
| <0.1% |  46.0µs |     1 |  46.0µs |  46.0µs | `Summary Phase`    |

##### Other

|     % |    Time | Count |   Mean |     Max | Span                 |
| ----: | ------: | ----: | -----: | ------: | -------------------- |
| 14.2% |   1.49s |   100 | 14.9ms | 340.0ms | `Safepoint`          |
| 12.0% |   1.25s |   100 | 12.5ms | 340.0ms | `At safepoint`       |
|  2.2% | 233.8ms |   100 |  2.3ms |  19.9ms | `Reaching safepoint` |
| <0.1% |   1.1ms |   100 | 10.9µs |   0.1ms | `Safepoint cleanup`  |
| <0.1% |   0.6ms |   100 |  6.4µs |  19.6µs | `Leaving safepoint`  |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `Safepoint`

|     % |    Time | Count |    Mean |     Max | Attribute   | Value                        |
| ----: | ------: | ----: | ------: | ------: | ----------- | ---------------------------- |
| 77.2% |   1.15s |    97 |  11.9ms |  62.0ms | `operation` | `ParallelGCFailedAllocation` |
| 22.8% | 340.0ms |     1 | 340.0ms | 340.0ms | `operation` | `ParallelGCSystemGC`         |
| <0.1% |   0.2ms |     2 |   0.1ms |   0.1ms | `operation` | `ICBufferFull`               |

##### `Pause Young`

|     % |    Time | Count |   Mean |    Max | Attribute | Value                |
| ----: | ------: | ----: | -----: | -----: | --------- | -------------------- |
| 97.0% | 904.0ms |    97 |  9.3ms | 61.9ms | `cause`   | `Allocation Failure` |
|  3.0% |  27.8ms |     1 | 27.8ms | 27.8ms | `cause`   | `System.gc()`        |

##### `Pause Full`

|      % |    Time | Count |    Mean |     Max | Attribute | Value         |
| -----: | ------: | ----: | ------: | ------: | --------- | ------------- |
| 100.0% | 312.1ms |     1 | 312.1ms | 312.1ms | `cause`   | `System.gc()` |

#### Attribute amounts

Attribute amounts with the largest contribution to each span's total time.

##### `Pause Young`

|      % |    Time | Count | Attribute         |    Total |    Mean |     Max |
| -----: | ------: | ----: | ----------------- | -------: | ------: | ------: |
| 100.0% | 931.8ms |    98 | `reclaimed`       | 9.76 GiB | 102 MiB | 128 MiB |
| 100.0% | 931.8ms |    98 | `system CPU time` |  120.0ms |   1.2ms |  50.0ms |
| 100.0% | 931.8ms |    98 | `user CPU time`   |  440.0ms |   4.5ms | 200.0ms |

##### `Pause Full`

|      % |    Time | Count | Attribute         |   Total |    Mean |     Max |
| -----: | ------: | ----: | ----------------- | ------: | ------: | ------: |
| 100.0% | 312.1ms |     1 | `reclaimed`       |     0 B |     0 B |     0 B |
| 100.0% | 312.1ms |     1 | `system CPU time` |  10.0ms |  10.0ms |  10.0ms |
| 100.0% | 312.1ms |     1 | `user CPU time`   | 400.0ms | 400.0ms | 400.0ms |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `At safepoint`

|      % |  Time | Count |   Mean |     Max | Parent      |
| -----: | ----: | ----: | -----: | ------: | ----------- |
| 100.0% | 1.25s |   100 | 12.5ms | 340.0ms | `Safepoint` |

##### `Pause Young`

|      % |    Time | Count |  Mean |    Max | Parent         |
| -----: | ------: | ----: | ----: | -----: | -------------- |
| 100.0% | 931.8ms |    98 | 9.5ms | 61.9ms | `At safepoint` |

##### `Pause Full`

|      % |    Time | Count |    Mean |     Max | Parent         |
| -----: | ------: | ----: | ------: | ------: | -------------- |
| 100.0% | 312.1ms |     1 | 312.1ms | 312.1ms | `At safepoint` |

##### `Reaching safepoint`

|      % |    Time | Count |  Mean |    Max | Parent      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 233.8ms |   100 | 2.3ms | 19.9ms | `Safepoint` |

##### `Compaction Phase`

|      % |    Time | Count |    Mean |     Max | Parent       |
| -----: | ------: | ----: | ------: | ------: | ------------ |
| 100.0% | 148.2ms |     1 | 148.2ms | 148.2ms | `Pause Full` |

##### `Marking Phase`

|      % |    Time | Count |    Mean |     Max | Parent       |
| -----: | ------: | ----: | ------: | ------: | ------------ |
| 100.0% | 147.4ms |     1 | 147.4ms | 147.4ms | `Pause Full` |

##### `Adjust Roots`

|      % |   Time | Count |   Mean |    Max | Parent       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 11.4ms |     1 | 11.4ms | 11.4ms | `Pause Full` |

##### `Post Compact`

|      % |  Time | Count |  Mean |   Max | Parent       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 1.2ms |     1 | 1.2ms | 1.2ms | `Pause Full` |

##### `Safepoint cleanup`

|      % |  Time | Count |   Mean |   Max | Parent      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 1.1ms |   100 | 10.9µs | 0.1ms | `Safepoint` |

##### `Leaving safepoint`

|      % |  Time | Count |  Mean |    Max | Parent      |
| -----: | ----: | ----: | ----: | -----: | ----------- |
| 100.0% | 0.6ms |   100 | 6.4µs | 19.6µs | `Safepoint` |

##### `Summary Phase`

|      % |   Time | Count |   Mean |    Max | Parent       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 46.0µs |     1 | 46.0µs | 46.0µs | `Pause Full` |

#### Children

Child spans with the largest contribution to each span's total time.

##### `Safepoint`

|     % |    Time | Count |   Mean |     Max | Child                |
| ----: | ------: | ----: | -----: | ------: | -------------------- |
| 84.2% |   1.25s |   100 | 12.5ms | 340.0ms | `At safepoint`       |
| 15.7% | 233.8ms |   100 |  2.3ms |  19.9ms | `Reaching safepoint` |
|  0.1% |   1.1ms |   100 | 10.9µs |   0.1ms | `Safepoint cleanup`  |
| <0.1% |   0.6ms |   100 |  6.4µs |  19.6µs | `Leaving safepoint`  |

##### `At safepoint`

|     % |    Time | Count |    Mean |     Max | Child         |
| ----: | ------: | ----: | ------: | ------: | ------------- |
| 74.3% | 931.8ms |    98 |   9.5ms |  61.9ms | `Pause Young` |
| 24.9% | 312.1ms |     1 | 312.1ms | 312.1ms | `Pause Full`  |

##### `Pause Full`

|     % |    Time | Count |    Mean |     Max | Child              |
| ----: | ------: | ----: | ------: | ------: | ------------------ |
| 47.5% | 148.2ms |     1 | 148.2ms | 148.2ms | `Compaction Phase` |
| 47.2% | 147.4ms |     1 | 147.4ms | 147.4ms | `Marking Phase`    |
|  3.7% |  11.4ms |     1 |  11.4ms |  11.4ms | `Adjust Roots`     |
|  0.4% |   1.2ms |     1 |   1.2ms |   1.2ms | `Post Compact`     |
| <0.1% |  46.0µs |     1 |  46.0µs |  46.0µs | `Summary Phase`    |

#### Longest instances

Instances of each span with the most time.

##### `Safepoint`

|     % |    Time | Start | Attributes                             |
| ----: | ------: | ----: | -------------------------------------- |
| 22.8% | 340.0ms | 1.78s | `operation=ParallelGCSystemGC`         |
|  4.2% |  62.0ms | 1.45s | `operation=ParallelGCFailedAllocation` |
|  3.3% |  49.5ms | 2.33s | `operation=ParallelGCFailedAllocation` |
|  1.9% |  28.3ms | 4.08s | `operation=ParallelGCFailedAllocation` |
|  1.8% |  27.2ms | 9.15s | `operation=ParallelGCFailedAllocation` |

##### `At safepoint`

|     % |    Time | Start |
| ----: | ------: | ----: |
| 27.1% | 340.0ms | 1.78s |
|  4.9% |  62.0ms | 1.45s |
|  3.9% |  49.4ms | 2.33s |
|  1.7% |  21.5ms | 1.36s |
|  1.2% |  15.1ms | 5.51s |

##### `Pause Young`

|    % |   Time | Start | Attributes                                                                                  |
| ---: | -----: | ----: | ------------------------------------------------------------------------------------------- |
| 6.6% | 61.9ms | 1.45s | `user CPU time=200.0ms, system CPU time=10.0ms, cause=Allocation Failure, reclaimed=57 MiB` |
| 5.3% | 49.4ms | 2.33s | `user CPU time=0ms, system CPU time=50.0ms, cause=Allocation Failure, reclaimed=98 MiB`     |
| 3.0% | 27.8ms | 1.78s | `user CPU time=30.0ms, system CPU time=10.0ms, cause=System.gc(), reclaimed=14 MiB`         |
| 2.3% | 21.5ms | 1.36s | `user CPU time=60.0ms, system CPU time=10.0ms, cause=Allocation Failure, reclaimed=71 MiB`  |
| 1.6% | 15.0ms | 5.51s | `user CPU time=0ms, system CPU time=0ms, cause=Allocation Failure, reclaimed=116 MiB`       |

##### `Pause Full`

|      % |    Time | Start | Attributes                                                                        |
| -----: | ------: | ----: | --------------------------------------------------------------------------------- |
| 100.0% | 312.1ms | 1.81s | `user CPU time=400.0ms, system CPU time=10.0ms, cause=System.gc(), reclaimed=0 B` |

##### `Reaching safepoint`

|    % |   Time | Start |
| ---: | -----: | ----: |
| 8.5% | 19.9ms | 4.08s |
| 7.1% | 16.7ms | 9.15s |
| 6.7% | 15.7ms | 6.38s |
| 6.2% | 14.5ms | 5.74s |
| 5.9% | 13.7ms | 3.41s |

##### `Compaction Phase`

|      % |    Time | Start |
| -----: | ------: | ----: |
| 100.0% | 148.2ms | 1.97s |

##### `Marking Phase`

|      % |    Time | Start |
| -----: | ------: | ----: |
| 100.0% | 147.4ms | 1.81s |

##### `Adjust Roots`

|      % |   Time | Start |
| -----: | -----: | ----: |
| 100.0% | 11.4ms | 1.96s |

##### `Post Compact`

|      % |  Time | Start |
| -----: | ----: | ----: |
| 100.0% | 1.2ms | 2.12s |

##### `Safepoint cleanup`

|     % |   Time |   Start |
| ----: | -----: | ------: |
| 10.7% |  0.1ms | 578.9ms |
|  7.8% |  0.1ms |   1.25s |
|  4.4% | 48.4µs |   2.33s |
|  2.7% | 29.6µs |   4.91s |
|  2.6% | 27.8µs |   1.36s |

##### `Leaving safepoint`

|    % |   Time | Start |
| ---: | -----: | ----: |
| 3.1% | 19.6µs | 5.07s |
| 2.9% | 18.4µs | 7.93s |
| 2.8% | 17.8µs | 2.80s |
| 2.6% | 16.8µs | 9.30s |
| 2.6% | 16.3µs | 4.92s |

##### `Summary Phase`

|      % |   Time | Start |
| -----: | -----: | ----: |
| 100.0% | 46.0µs | 1.96s |

### Count

Thread spans with the most occurrences recorded.

|     % | Count | Span                 |
| ----: | ----: | -------------------- |
| 16.6% |   100 | `At safepoint`       |
| 16.6% |   100 | `Leaving safepoint`  |
| 16.6% |   100 | `Reaching safepoint` |
| 16.6% |   100 | `Safepoint`          |
| 16.6% |   100 | `Safepoint cleanup`  |
| 16.2% |    98 | `Pause Young`        |
|  0.2% |     1 | `Adjust Roots`       |
|  0.2% |     1 | `Compaction Phase`   |
|  0.2% |     1 | `Marking Phase`      |
|  0.2% |     1 | `Pause Full`         |
|  0.2% |     1 | `Post Compact`       |
|  0.2% |     1 | `Summary Phase`      |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection pause

|     % | Count | Span               |
| ----: | ----: | ------------------ |
| 16.2% |    98 | `Pause Young`      |
|  0.2% |     1 | `Adjust Roots`     |
|  0.2% |     1 | `Compaction Phase` |
|  0.2% |     1 | `Marking Phase`    |
|  0.2% |     1 | `Pause Full`       |
|  0.2% |     1 | `Post Compact`     |
|  0.2% |     1 | `Summary Phase`    |

##### Other

|     % | Count | Span                 |
| ----: | ----: | -------------------- |
| 16.6% |   100 | `At safepoint`       |
| 16.6% |   100 | `Leaving safepoint`  |
| 16.6% |   100 | `Reaching safepoint` |
| 16.6% |   100 | `Safepoint`          |
| 16.6% |   100 | `Safepoint cleanup`  |

## Gauges

Gauges with the most readings. Means are weighted by how long each level lasted.

| Gauge                             | Readings |               Min |     Mean |                Max |    First |     Last | Trend                  |
| --------------------------------- | -------: | ----------------: | -------: | -----------------: | -------: | -------: | ---------------------- |
| `Heap capacity after collection`  |       99 |  314 MiB at 3.07s |  386 MiB |   396 MiB at 6.98s |  383 MiB |  396 MiB | `··▇▇▇▅▆▇▇▇██████████` |
| `Heap used after collection`      |       99 |   30 MiB at 1.39s |   85 MiB |    88 MiB at 5.58s |   30 MiB |   85 MiB | `··▆▇████████████████` |
| `Heap used before collection`     |       99 |   83 MiB at 1.81s |  186 MiB |   213 MiB at 8.10s |  101 MiB |  211 MiB | `··▄▂▆▆▅▆▇▇██████████` |
| `Metaspace used after collection` |       99 | 12.2 MiB at 1.39s | 12.4 MiB | 12.8 MiB at 10.47s | 12.2 MiB | 12.8 MiB | `··▁▁▃▃▃▃▃▃▃▃▃▃▃▃▃▃▃█` |
