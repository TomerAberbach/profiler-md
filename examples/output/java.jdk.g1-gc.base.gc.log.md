# Trace

Recorded 973 events over 8.00s.

| Category                 |     % |    Time | Count |
| ------------------------ | ----: | ------: | ----: |
| Garbage collection       | 14.8% |   1.18s |    97 |
| Garbage collection pause |  4.9% | 389.7ms |   396 |
| Other                    |  1.5% | 119.8ms |   480 |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|     % |    Time | Count |   Mean |     Max | Span                                                   |
| ----: | ------: | ----: | -----: | ------: | ------------------------------------------------------ |
|  8.6% | 686.6ms |    11 | 62.4ms | 120.6ms | `Concurrent Mark From Roots`                           |
|  3.0% | 240.2ms |    74 |  3.2ms |  16.4ms | `Evacuate Collection Set`                              |
|  2.9% | 229.7ms |    10 | 23.0ms |  53.4ms | `Concurrent Rebuild Remembered Sets and Scrub Regions` |
|  2.6% | 204.1ms |    11 | 18.6ms |  31.1ms | `Concurrent Scan Root Regions`                         |
|  1.4% | 111.5ms |    96 |  1.2ms |  60.8ms | `Reaching safepoint`                                   |
|  0.6% |  48.3ms |    14 |  3.5ms |  11.9ms | `Concurrent Cleanup for Next Mark`                     |
|  0.3% |  24.9ms |    74 |  0.3ms |   3.4ms | `Post Evacuate Collection Set`                         |
|  0.3% |  24.5ms |     1 | 24.5ms |  24.5ms | `Phase 1: Mark live objects`                           |
|  0.2% |  20.0ms |    43 |  0.5ms |   1.9ms | `Pause Young (Normal)`                                 |
|  0.2% |  19.6ms |    74 |  0.3ms |   5.3ms | `Pre Evacuate Collection Set`                          |
|  0.2% |  15.1ms |    11 |  1.4ms |   3.9ms | `Concurrent Mark`                                      |
|  0.1% |  11.0ms |     1 | 11.0ms |  11.0ms | `Phase 4: Compact heap`                                |
|  0.1% |   9.2ms |     1 |  9.2ms |   9.2ms | `Phase 3: Adjust pointers`                             |
|  0.1% |   9.1ms |    10 |  0.9ms |   1.8ms | `Pause Remark`                                         |
|  0.1% |   7.5ms |     8 |  0.9ms |   3.9ms | `Pause Young (Mixed)`                                  |
|  0.1% |   6.9ms |    74 |  0.1ms |   0.3ms | `Merge Heap Roots`                                     |
|  0.1% |   5.9ms |    96 |  0.1ms |   0.4ms | `At safepoint`                                         |
|  0.1% |   5.1ms |    15 |  0.3ms |   0.7ms | `Pause Young (Concurrent Start)`                       |
| <0.1% |   3.2ms |     1 |  3.2ms |   3.2ms | `Phase 2: Prepare compaction`                          |
| <0.1% |   3.1ms |     1 |  3.1ms |   3.1ms | `Phase 5: Reset Metadata`                              |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection

|     % |    Time | Count |   Mean |     Max | Span                                                   |
| ----: | ------: | ----: | -----: | ------: | ------------------------------------------------------ |
|  8.6% | 686.6ms |    11 | 62.4ms | 120.6ms | `Concurrent Mark From Roots`                           |
|  2.9% | 229.7ms |    10 | 23.0ms |  53.4ms | `Concurrent Rebuild Remembered Sets and Scrub Regions` |
|  2.6% | 204.1ms |    11 | 18.6ms |  31.1ms | `Concurrent Scan Root Regions`                         |
|  0.6% |  48.3ms |    14 |  3.5ms |  11.9ms | `Concurrent Cleanup for Next Mark`                     |
|  0.2% |  15.1ms |    11 |  1.4ms |   3.9ms | `Concurrent Mark`                                      |
| <0.1% |   0.5ms |    14 | 35.0µs |   0.1ms | `Concurrent Clear Claimed Marks`                       |
| <0.1% |   0.2ms |    10 | 23.0µs |  28.0µs | `Concurrent Preclean`                                  |

##### Garbage collection pause

|     % |    Time | Count |   Mean |    Max | Span                             |
| ----: | ------: | ----: | -----: | -----: | -------------------------------- |
|  3.0% | 240.2ms |    74 |  3.2ms | 16.4ms | `Evacuate Collection Set`        |
|  0.3% |  24.9ms |    74 |  0.3ms |  3.4ms | `Post Evacuate Collection Set`   |
|  0.3% |  24.5ms |     1 | 24.5ms | 24.5ms | `Phase 1: Mark live objects`     |
|  0.2% |  20.0ms |    43 |  0.5ms |  1.9ms | `Pause Young (Normal)`           |
|  0.2% |  19.6ms |    74 |  0.3ms |  5.3ms | `Pre Evacuate Collection Set`    |
|  0.1% |  11.0ms |     1 | 11.0ms | 11.0ms | `Phase 4: Compact heap`          |
|  0.1% |   9.2ms |     1 |  9.2ms |  9.2ms | `Phase 3: Adjust pointers`       |
|  0.1% |   9.1ms |    10 |  0.9ms |  1.8ms | `Pause Remark`                   |
|  0.1% |   7.5ms |     8 |  0.9ms |  3.9ms | `Pause Young (Mixed)`            |
|  0.1% |   6.9ms |    74 |  0.1ms |  0.3ms | `Merge Heap Roots`               |
|  0.1% |   5.1ms |    15 |  0.3ms |  0.7ms | `Pause Young (Concurrent Start)` |
| <0.1% |   3.2ms |     1 |  3.2ms |  3.2ms | `Phase 2: Prepare compaction`    |
| <0.1% |   3.1ms |     1 |  3.1ms |  3.1ms | `Phase 5: Reset Metadata`        |
| <0.1% |   2.5ms |     8 |  0.3ms |  0.6ms | `Pause Young (Prepare Mixed)`    |
| <0.1% |   1.6ms |    10 |  0.2ms |  0.3ms | `Pause Cleanup`                  |
| <0.1% |   1.4ms |     1 |  1.4ms |  1.4ms | `Pause Full`                     |

##### Other

|     % |    Time | Count |   Mean |    Max | Span                 |
| ----: | ------: | ----: | -----: | -----: | -------------------- |
|  1.4% | 111.5ms |    96 |  1.2ms | 60.8ms | `Reaching safepoint` |
|  0.1% |   5.9ms |    96 |  0.1ms |  0.4ms | `At safepoint`       |
| <0.1% |   1.2ms |    96 | 12.7µs |  0.3ms | `Leaving safepoint`  |
| <0.1% |   1.1ms |    96 | 11.5µs |  0.1ms | `Safepoint cleanup`  |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `Concurrent Mark From Roots`

|      % |    Time | Count |   Mean |     Max | Parent            |
| -----: | ------: | ----: | -----: | ------: | ----------------- |
| 100.0% | 686.6ms |    11 | 62.4ms | 120.6ms | `Concurrent Mark` |

##### `Evacuate Collection Set`

|     % |    Time | Count |  Mean |    Max | Parent                           |
| ----: | ------: | ----: | ----: | -----: | -------------------------------- |
| 73.4% | 176.4ms |    43 | 4.1ms | 16.4ms | `Pause Young (Normal)`           |
| 12.3% |  29.6ms |    15 | 2.0ms |  7.1ms | `Pause Young (Concurrent Start)` |
|  7.2% |  17.3ms |     8 | 2.2ms |  3.4ms | `Pause Young (Mixed)`            |
|  7.1% |  16.9ms |     8 | 2.1ms |  4.7ms | `Pause Young (Prepare Mixed)`    |

##### `Concurrent Rebuild Remembered Sets and Scrub Regions`

|      % |    Time | Count |   Mean |    Max | Parent                  |
| -----: | ------: | ----: | -----: | -----: | ----------------------- |
| 100.0% | 229.7ms |    10 | 23.0ms | 53.4ms | `Concurrent Mark Cycle` |

##### `Concurrent Scan Root Regions`

|      % |    Time | Count |   Mean |    Max | Parent                  |
| -----: | ------: | ----: | -----: | -----: | ----------------------- |
| 100.0% | 204.1ms |    11 | 18.6ms | 31.1ms | `Concurrent Mark Cycle` |

##### `Reaching safepoint`

|      % |    Time | Count |  Mean |    Max | Parent      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 111.5ms |    96 | 1.2ms | 60.8ms | `Safepoint` |

##### `Concurrent Cleanup for Next Mark`

|     % |   Time | Count |  Mean |    Max | Parent                  |
| ----: | -----: | ----: | ----: | -----: | ----------------------- |
| 99.1% | 47.9ms |    10 | 4.8ms | 11.9ms | `Concurrent Mark Cycle` |
|  0.9% |  0.4ms |     4 | 0.1ms |  0.2ms | `Concurrent Undo Cycle` |

##### `Post Evacuate Collection Set`

|     % |   Time | Count |  Mean |   Max | Parent                           |
| ----: | -----: | ----: | ----: | ----: | -------------------------------- |
| 66.5% | 16.6ms |    43 | 0.4ms | 3.4ms | `Pause Young (Normal)`           |
| 14.7% |  3.7ms |    15 | 0.2ms | 1.1ms | `Pause Young (Concurrent Start)` |
|  9.5% |  2.4ms |     8 | 0.3ms | 0.7ms | `Pause Young (Mixed)`            |
|  9.4% |  2.3ms |     8 | 0.3ms | 0.4ms | `Pause Young (Prepare Mixed)`    |

##### `Phase 1: Mark live objects`

|      % |   Time | Count |   Mean |    Max | Parent       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 24.5ms |     1 | 24.5ms | 24.5ms | `Pause Full` |

##### `Pause Young (Normal)`

|      % |   Time | Count |  Mean |   Max | Parent         |
| -----: | -----: | ----: | ----: | ----: | -------------- |
| 100.0% | 20.0ms |    43 | 0.5ms | 1.9ms | `At safepoint` |

##### `Pre Evacuate Collection Set`

|     % |   Time | Count |  Mean |   Max | Parent                           |
| ----: | -----: | ----: | ----: | ----: | -------------------------------- |
| 73.8% | 14.4ms |    43 | 0.3ms | 5.3ms | `Pause Young (Normal)`           |
| 12.9% |  2.5ms |    15 | 0.2ms | 0.9ms | `Pause Young (Concurrent Start)` |
|  6.9% |  1.4ms |     8 | 0.2ms | 0.6ms | `Pause Young (Mixed)`            |
|  6.3% |  1.2ms |     8 | 0.2ms | 0.6ms | `Pause Young (Prepare Mixed)`    |

##### `Concurrent Mark`

|      % |   Time | Count |  Mean |   Max | Parent                  |
| -----: | -----: | ----: | ----: | ----: | ----------------------- |
| 100.0% | 15.1ms |    11 | 1.4ms | 3.9ms | `Concurrent Mark Cycle` |

##### `Phase 4: Compact heap`

|      % |   Time | Count |   Mean |    Max | Parent       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 11.0ms |     1 | 11.0ms | 11.0ms | `Pause Full` |

##### `Phase 3: Adjust pointers`

|      % |  Time | Count |  Mean |   Max | Parent       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 9.2ms |     1 | 9.2ms | 9.2ms | `Pause Full` |

##### `Pause Remark`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 9.1ms |    10 | 0.9ms | 1.8ms | `At safepoint` |

##### `Pause Young (Mixed)`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 7.5ms |     8 | 0.9ms | 3.9ms | `At safepoint` |

##### `Merge Heap Roots`

|     % |  Time | Count |   Mean |   Max | Parent                           |
| ----: | ----: | ----: | -----: | ----: | -------------------------------- |
| 70.7% | 4.9ms |    43 |  0.1ms | 0.3ms | `Pause Young (Normal)`           |
| 11.7% | 0.8ms |     8 |  0.1ms | 0.2ms | `Pause Young (Prepare Mixed)`    |
|  9.5% | 0.7ms |     8 |  0.1ms | 0.2ms | `Pause Young (Mixed)`            |
|  8.2% | 0.6ms |    15 | 37.3µs | 0.1ms | `Pause Young (Concurrent Start)` |

##### `At safepoint`

|      % |  Time | Count |  Mean |   Max | Parent      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 5.9ms |    96 | 0.1ms | 0.4ms | `Safepoint` |

##### `Pause Young (Concurrent Start)`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 5.1ms |    15 | 0.3ms | 0.7ms | `At safepoint` |

##### `Phase 2: Prepare compaction`

|      % |  Time | Count |  Mean |   Max | Parent       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 3.2ms |     1 | 3.2ms | 3.2ms | `Pause Full` |

##### `Phase 5: Reset Metadata`

|      % |  Time | Count |  Mean |   Max | Parent       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 3.1ms |     1 | 3.1ms | 3.1ms | `Pause Full` |

##### `Pause Young (Prepare Mixed)`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 2.5ms |     8 | 0.3ms | 0.6ms | `At safepoint` |

##### `Pause Cleanup`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 1.6ms |    10 | 0.2ms | 0.3ms | `At safepoint` |

##### `Pause Full`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 1.4ms |     1 | 1.4ms | 1.4ms | `At safepoint` |

##### `Leaving safepoint`

|      % |  Time | Count |   Mean |   Max | Parent      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 1.2ms |    96 | 12.7µs | 0.3ms | `Safepoint` |

##### `Safepoint cleanup`

|      % |  Time | Count |   Mean |   Max | Parent      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 1.1ms |    96 | 11.5µs | 0.1ms | `Safepoint` |

##### `Concurrent Clear Claimed Marks`

|     % |  Time | Count |   Mean |   Max | Parent                  |
| ----: | ----: | ----: | -----: | ----: | ----------------------- |
| 57.1% | 0.3ms |    10 | 28.0µs | 0.1ms | `Concurrent Mark Cycle` |
| 42.9% | 0.2ms |     4 |  0.1ms | 0.1ms | `Concurrent Undo Cycle` |

##### `Concurrent Preclean`

|      % |  Time | Count |   Mean |    Max | Parent            |
| -----: | ----: | ----: | -----: | -----: | ----------------- |
| 100.0% | 0.2ms |    10 | 23.0µs | 28.0µs | `Concurrent Mark` |

### Total time

Thread spans with the most time, including child spans.

|    % |    Time | Count |   Mean |     Max | Span                                                   |
| ---: | ------: | ----: | -----: | ------: | ------------------------------------------------------ |
| 8.8% | 701.9ms |    11 | 63.8ms | 121.5ms | `Concurrent Mark`                                      |
| 8.6% | 686.6ms |    11 | 62.4ms | 120.6ms | `Concurrent Mark From Roots`                           |
| 6.4% | 509.4ms |    96 |  5.3ms |  76.2ms | `Safepoint`                                            |
| 4.9% | 395.6ms |    96 |  4.1ms |  52.3ms | `At safepoint`                                         |
| 3.0% | 240.2ms |    74 |  3.2ms |  16.4ms | `Evacuate Collection Set`                              |
| 2.9% | 232.2ms |    43 |  5.4ms |  19.3ms | `Pause Young (Normal)`                                 |
| 2.9% | 229.7ms |    10 | 23.0ms |  53.4ms | `Concurrent Rebuild Remembered Sets and Scrub Regions` |
| 2.6% | 204.1ms |    11 | 18.6ms |  31.1ms | `Concurrent Scan Root Regions`                         |
| 1.4% | 111.5ms |    96 |  1.2ms |  60.8ms | `Reaching safepoint`                                   |
| 0.7% |  52.3ms |     1 | 52.3ms |  52.3ms | `Pause Full`                                           |
| 0.6% |  48.3ms |    14 |  3.5ms |  11.9ms | `Concurrent Cleanup for Next Mark`                     |
| 0.5% |  41.5ms |    15 |  2.8ms |   7.9ms | `Pause Young (Concurrent Start)`                       |
| 0.4% |  29.1ms |     8 |  3.6ms |   7.4ms | `Pause Young (Mixed)`                                  |
| 0.3% |  24.9ms |    74 |  0.3ms |   3.4ms | `Post Evacuate Collection Set`                         |
| 0.3% |  24.5ms |     1 | 24.5ms |  24.5ms | `Phase 1: Mark live objects`                           |
| 0.3% |  23.8ms |     8 |  3.0ms |   5.1ms | `Pause Young (Prepare Mixed)`                          |
| 0.2% |  19.6ms |    74 |  0.3ms |   5.3ms | `Pre Evacuate Collection Set`                          |
| 0.1% |  11.0ms |     1 | 11.0ms |  11.0ms | `Phase 4: Compact heap`                                |
| 0.1% |   9.2ms |     1 |  9.2ms |   9.2ms | `Phase 3: Adjust pointers`                             |
| 0.1% |   9.1ms |    10 |  0.9ms |   1.8ms | `Pause Remark`                                         |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection

|     % |    Time | Count |   Mean |     Max | Span                                                   |
| ----: | ------: | ----: | -----: | ------: | ------------------------------------------------------ |
|  8.8% | 701.9ms |    11 | 63.8ms | 121.5ms | `Concurrent Mark`                                      |
|  8.6% | 686.6ms |    11 | 62.4ms | 120.6ms | `Concurrent Mark From Roots`                           |
|  2.9% | 229.7ms |    10 | 23.0ms |  53.4ms | `Concurrent Rebuild Remembered Sets and Scrub Regions` |
|  2.6% | 204.1ms |    11 | 18.6ms |  31.1ms | `Concurrent Scan Root Regions`                         |
|  0.6% |  48.3ms |    14 |  3.5ms |  11.9ms | `Concurrent Cleanup for Next Mark`                     |
| <0.1% |   0.5ms |    14 | 35.0µs |   0.1ms | `Concurrent Clear Claimed Marks`                       |
| <0.1% |   0.2ms |    10 | 23.0µs |  28.0µs | `Concurrent Preclean`                                  |

##### Garbage collection pause

|     % |    Time | Count |   Mean |    Max | Span                             |
| ----: | ------: | ----: | -----: | -----: | -------------------------------- |
|  3.0% | 240.2ms |    74 |  3.2ms | 16.4ms | `Evacuate Collection Set`        |
|  2.9% | 232.2ms |    43 |  5.4ms | 19.3ms | `Pause Young (Normal)`           |
|  0.7% |  52.3ms |     1 | 52.3ms | 52.3ms | `Pause Full`                     |
|  0.5% |  41.5ms |    15 |  2.8ms |  7.9ms | `Pause Young (Concurrent Start)` |
|  0.4% |  29.1ms |     8 |  3.6ms |  7.4ms | `Pause Young (Mixed)`            |
|  0.3% |  24.9ms |    74 |  0.3ms |  3.4ms | `Post Evacuate Collection Set`   |
|  0.3% |  24.5ms |     1 | 24.5ms | 24.5ms | `Phase 1: Mark live objects`     |
|  0.3% |  23.8ms |     8 |  3.0ms |  5.1ms | `Pause Young (Prepare Mixed)`    |
|  0.2% |  19.6ms |    74 |  0.3ms |  5.3ms | `Pre Evacuate Collection Set`    |
|  0.1% |  11.0ms |     1 | 11.0ms | 11.0ms | `Phase 4: Compact heap`          |
|  0.1% |   9.2ms |     1 |  9.2ms |  9.2ms | `Phase 3: Adjust pointers`       |
|  0.1% |   9.1ms |    10 |  0.9ms |  1.8ms | `Pause Remark`                   |
|  0.1% |   6.9ms |    74 |  0.1ms |  0.3ms | `Merge Heap Roots`               |
| <0.1% |   3.2ms |     1 |  3.2ms |  3.2ms | `Phase 2: Prepare compaction`    |
| <0.1% |   3.1ms |     1 |  3.1ms |  3.1ms | `Phase 5: Reset Metadata`        |
| <0.1% |   1.6ms |    10 |  0.2ms |  0.3ms | `Pause Cleanup`                  |

##### Other

|     % |    Time | Count |   Mean |    Max | Span                 |
| ----: | ------: | ----: | -----: | -----: | -------------------- |
|  6.4% | 509.4ms |    96 |  5.3ms | 76.2ms | `Safepoint`          |
|  4.9% | 395.6ms |    96 |  4.1ms | 52.3ms | `At safepoint`       |
|  1.4% | 111.5ms |    96 |  1.2ms | 60.8ms | `Reaching safepoint` |
| <0.1% |   1.2ms |    96 | 12.7µs |  0.3ms | `Leaving safepoint`  |
| <0.1% |   1.1ms |    96 | 11.5µs |  0.1ms | `Safepoint cleanup`  |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `Concurrent Mark`

|    % |   Time | Count |   Mean |    Max | Attribute | Value     |
| ---: | -----: | ----: | -----: | -----: | --------- | --------- |
| 7.7% | 54.0ms |     1 | 54.0ms | 54.0ms | `outcome` | `aborted` |

##### `Safepoint`

|     % |    Time | Count |   Mean |    Max | Attribute   | Value                    |
| ----: | ------: | ----: | -----: | -----: | ----------- | ------------------------ |
| 77.9% | 396.7ms |    59 |  6.7ms | 76.2ms | `operation` | `G1CollectForAllocation` |
| 10.3% |  52.3ms |     1 | 52.3ms | 52.3ms | `operation` | `G1CollectFull`          |
|  8.3% |  42.5ms |    15 |  2.8ms |  8.0ms | `operation` | `G1TryInitiateConcMark`  |
|  2.7% |  13.9ms |    10 |  1.4ms |  3.8ms | `operation` | `G1PauseRemark`          |
|  0.8% |   3.9ms |    10 |  0.4ms |  1.0ms | `operation` | `G1PauseCleanup`         |

##### `Pause Young (Normal)`

|      % |    Time | Count |  Mean |    Max | Attribute | Value                 |
| -----: | ------: | ----: | ----: | -----: | --------- | --------------------- |
| 100.0% | 232.2ms |    43 | 5.4ms | 19.3ms | `cause`   | `G1 Evacuation Pause` |

##### `Pause Full`

|      % |   Time | Count |   Mean |    Max | Attribute | Value         |
| -----: | -----: | ----: | -----: | -----: | --------- | ------------- |
| 100.0% | 52.3ms |     1 | 52.3ms | 52.3ms | `cause`   | `System.gc()` |

##### `Pause Young (Concurrent Start)`

|      % |   Time | Count |  Mean |   Max | Attribute | Value                     |
| -----: | -----: | ----: | ----: | ----: | --------- | ------------------------- |
| 100.0% | 41.5ms |    15 | 2.8ms | 7.9ms | `cause`   | `G1 Humongous Allocation` |

##### `Pause Young (Mixed)`

|      % |   Time | Count |  Mean |   Max | Attribute | Value                 |
| -----: | -----: | ----: | ----: | ----: | --------- | --------------------- |
| 100.0% | 29.1ms |     8 | 3.6ms | 7.4ms | `cause`   | `G1 Evacuation Pause` |

##### `Pause Young (Prepare Mixed)`

|      % |   Time | Count |  Mean |   Max | Attribute | Value                 |
| -----: | -----: | ----: | ----: | ----: | --------- | --------------------- |
| 100.0% | 23.8ms |     8 | 3.0ms | 5.1ms | `cause`   | `G1 Evacuation Pause` |

#### Attribute amounts

Attribute amounts with the largest contribution to each span's total time.

##### `Pause Young (Normal)`

|      % |    Time | Count | Attribute         |    Total |    Mean |     Max |
| -----: | ------: | ----: | ----------------- | -------: | ------: | ------: |
| 100.0% | 232.2ms |    43 | `reclaimed`       | 6.18 GiB | 147 MiB | 175 MiB |
| 100.0% | 232.2ms |    43 | `system CPU time` |   60.0ms |   1.4ms |  10.0ms |
| 100.0% | 232.2ms |    43 | `user CPU time`   |  320.0ms |   7.4ms |  30.0ms |

##### `Pause Full`

|      % |   Time | Count | Attribute         |   Total |    Mean |     Max |
| -----: | -----: | ----: | ----------------- | ------: | ------: | ------: |
| 100.0% | 52.3ms |     1 | `reclaimed`       |  38 MiB |  38 MiB |  38 MiB |
| 100.0% | 52.3ms |     1 | `system CPU time` |  10.0ms |  10.0ms |  10.0ms |
| 100.0% | 52.3ms |     1 | `user CPU time`   | 150.0ms | 150.0ms | 150.0ms |

##### `Pause Young (Concurrent Start)`

|      % |   Time | Count | Attribute         |   Total |   Mean |     Max |
| -----: | -----: | ----: | ----------------- | ------: | -----: | ------: |
| 100.0% | 41.5ms |    15 | `reclaimed`       | 750 MiB | 50 MiB | 135 MiB |
| 100.0% | 41.5ms |    15 | `system CPU time` |  10.0ms |  0.7ms |  10.0ms |
| 100.0% | 41.5ms |    15 | `user CPU time`   | 110.0ms |  7.3ms |  10.0ms |

##### `Pause Young (Mixed)`

|      % |   Time | Count | Attribute         |    Total |    Mean |     Max |
| -----: | -----: | ----: | ----------------- | -------: | ------: | ------: |
| 100.0% | 29.1ms |     8 | `reclaimed`       | 1.37 GiB | 175 MiB | 176 MiB |
| 100.0% | 29.1ms |     8 | `system CPU time` |   10.0ms |   1.3ms |  10.0ms |
| 100.0% | 29.1ms |     8 | `user CPU time`   |   40.0ms |   5.0ms |  10.0ms |

##### `Pause Young (Prepare Mixed)`

|      % |   Time | Count | Attribute         |    Total |    Mean |     Max |
| -----: | -----: | ----: | ----------------- | -------: | ------: | ------: |
| 100.0% | 23.8ms |     8 | `reclaimed`       | 1.26 GiB | 162 MiB | 174 MiB |
| 100.0% | 23.8ms |     8 | `system CPU time` |   10.0ms |   1.3ms |  10.0ms |
| 100.0% | 23.8ms |     8 | `user CPU time`   |   60.0ms |   7.5ms |  10.0ms |

##### `Pause Remark`

|      % |  Time | Count | Attribute         |   Total |     Mean |    Max |
| -----: | ----: | ----: | ----------------- | ------: | -------: | -----: |
| 100.0% | 9.1ms |    10 | `reclaimed`       | 189 MiB | 18.9 MiB | 45 MiB |
| 100.0% | 9.1ms |    10 | `system CPU time` |     0ms |      0ms |    0ms |
| 100.0% | 9.1ms |    10 | `user CPU time`   |     0ms |      0ms |    0ms |

##### `Pause Cleanup`

|      % |  Time | Count | Attribute         | Total | Mean | Max |
| -----: | ----: | ----: | ----------------- | ----: | ---: | --: |
| 100.0% | 1.6ms |    10 | `reclaimed`       |   0 B |  0 B | 0 B |
| 100.0% | 1.6ms |    10 | `system CPU time` |   0ms |  0ms | 0ms |
| 100.0% | 1.6ms |    10 | `user CPU time`   |   0ms |  0ms | 0ms |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `Concurrent Mark`

|      % |    Time | Count |   Mean |     Max | Parent                  |
| -----: | ------: | ----: | -----: | ------: | ----------------------- |
| 100.0% | 701.9ms |    11 | 63.8ms | 121.5ms | `Concurrent Mark Cycle` |

##### `Concurrent Mark From Roots`

|      % |    Time | Count |   Mean |     Max | Parent            |
| -----: | ------: | ----: | -----: | ------: | ----------------- |
| 100.0% | 686.6ms |    11 | 62.4ms | 120.6ms | `Concurrent Mark` |

##### `At safepoint`

|      % |    Time | Count |  Mean |    Max | Parent      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 395.6ms |    96 | 4.1ms | 52.3ms | `Safepoint` |

##### `Evacuate Collection Set`

|     % |    Time | Count |  Mean |    Max | Parent                           |
| ----: | ------: | ----: | ----: | -----: | -------------------------------- |
| 73.4% | 176.4ms |    43 | 4.1ms | 16.4ms | `Pause Young (Normal)`           |
| 12.3% |  29.6ms |    15 | 2.0ms |  7.1ms | `Pause Young (Concurrent Start)` |
|  7.2% |  17.3ms |     8 | 2.2ms |  3.4ms | `Pause Young (Mixed)`            |
|  7.1% |  16.9ms |     8 | 2.1ms |  4.7ms | `Pause Young (Prepare Mixed)`    |

##### `Pause Young (Normal)`

|      % |    Time | Count |  Mean |    Max | Parent         |
| -----: | ------: | ----: | ----: | -----: | -------------- |
| 100.0% | 232.2ms |    43 | 5.4ms | 19.3ms | `At safepoint` |

##### `Concurrent Rebuild Remembered Sets and Scrub Regions`

|      % |    Time | Count |   Mean |    Max | Parent                  |
| -----: | ------: | ----: | -----: | -----: | ----------------------- |
| 100.0% | 229.7ms |    10 | 23.0ms | 53.4ms | `Concurrent Mark Cycle` |

##### `Concurrent Scan Root Regions`

|      % |    Time | Count |   Mean |    Max | Parent                  |
| -----: | ------: | ----: | -----: | -----: | ----------------------- |
| 100.0% | 204.1ms |    11 | 18.6ms | 31.1ms | `Concurrent Mark Cycle` |

##### `Reaching safepoint`

|      % |    Time | Count |  Mean |    Max | Parent      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 111.5ms |    96 | 1.2ms | 60.8ms | `Safepoint` |

##### `Pause Full`

|      % |   Time | Count |   Mean |    Max | Parent         |
| -----: | -----: | ----: | -----: | -----: | -------------- |
| 100.0% | 52.3ms |     1 | 52.3ms | 52.3ms | `At safepoint` |

##### `Concurrent Cleanup for Next Mark`

|     % |   Time | Count |  Mean |    Max | Parent                  |
| ----: | -----: | ----: | ----: | -----: | ----------------------- |
| 99.1% | 47.9ms |    10 | 4.8ms | 11.9ms | `Concurrent Mark Cycle` |
|  0.9% |  0.4ms |     4 | 0.1ms |  0.2ms | `Concurrent Undo Cycle` |

##### `Pause Young (Concurrent Start)`

|      % |   Time | Count |  Mean |   Max | Parent         |
| -----: | -----: | ----: | ----: | ----: | -------------- |
| 100.0% | 41.5ms |    15 | 2.8ms | 7.9ms | `At safepoint` |

##### `Pause Young (Mixed)`

|      % |   Time | Count |  Mean |   Max | Parent         |
| -----: | -----: | ----: | ----: | ----: | -------------- |
| 100.0% | 29.1ms |     8 | 3.6ms | 7.4ms | `At safepoint` |

##### `Post Evacuate Collection Set`

|     % |   Time | Count |  Mean |   Max | Parent                           |
| ----: | -----: | ----: | ----: | ----: | -------------------------------- |
| 66.5% | 16.6ms |    43 | 0.4ms | 3.4ms | `Pause Young (Normal)`           |
| 14.7% |  3.7ms |    15 | 0.2ms | 1.1ms | `Pause Young (Concurrent Start)` |
|  9.5% |  2.4ms |     8 | 0.3ms | 0.7ms | `Pause Young (Mixed)`            |
|  9.4% |  2.3ms |     8 | 0.3ms | 0.4ms | `Pause Young (Prepare Mixed)`    |

##### `Phase 1: Mark live objects`

|      % |   Time | Count |   Mean |    Max | Parent       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 24.5ms |     1 | 24.5ms | 24.5ms | `Pause Full` |

##### `Pause Young (Prepare Mixed)`

|      % |   Time | Count |  Mean |   Max | Parent         |
| -----: | -----: | ----: | ----: | ----: | -------------- |
| 100.0% | 23.8ms |     8 | 3.0ms | 5.1ms | `At safepoint` |

##### `Pre Evacuate Collection Set`

|     % |   Time | Count |  Mean |   Max | Parent                           |
| ----: | -----: | ----: | ----: | ----: | -------------------------------- |
| 73.8% | 14.4ms |    43 | 0.3ms | 5.3ms | `Pause Young (Normal)`           |
| 12.9% |  2.5ms |    15 | 0.2ms | 0.9ms | `Pause Young (Concurrent Start)` |
|  6.9% |  1.4ms |     8 | 0.2ms | 0.6ms | `Pause Young (Mixed)`            |
|  6.3% |  1.2ms |     8 | 0.2ms | 0.6ms | `Pause Young (Prepare Mixed)`    |

##### `Phase 4: Compact heap`

|      % |   Time | Count |   Mean |    Max | Parent       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 11.0ms |     1 | 11.0ms | 11.0ms | `Pause Full` |

##### `Phase 3: Adjust pointers`

|      % |  Time | Count |  Mean |   Max | Parent       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 9.2ms |     1 | 9.2ms | 9.2ms | `Pause Full` |

##### `Pause Remark`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 9.1ms |    10 | 0.9ms | 1.8ms | `At safepoint` |

##### `Merge Heap Roots`

|     % |  Time | Count |   Mean |   Max | Parent                           |
| ----: | ----: | ----: | -----: | ----: | -------------------------------- |
| 70.7% | 4.9ms |    43 |  0.1ms | 0.3ms | `Pause Young (Normal)`           |
| 11.7% | 0.8ms |     8 |  0.1ms | 0.2ms | `Pause Young (Prepare Mixed)`    |
|  9.5% | 0.7ms |     8 |  0.1ms | 0.2ms | `Pause Young (Mixed)`            |
|  8.2% | 0.6ms |    15 | 37.3µs | 0.1ms | `Pause Young (Concurrent Start)` |

##### `Phase 2: Prepare compaction`

|      % |  Time | Count |  Mean |   Max | Parent       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 3.2ms |     1 | 3.2ms | 3.2ms | `Pause Full` |

##### `Phase 5: Reset Metadata`

|      % |  Time | Count |  Mean |   Max | Parent       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 3.1ms |     1 | 3.1ms | 3.1ms | `Pause Full` |

##### `Pause Cleanup`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 1.6ms |    10 | 0.2ms | 0.3ms | `At safepoint` |

##### `Leaving safepoint`

|      % |  Time | Count |   Mean |   Max | Parent      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 1.2ms |    96 | 12.7µs | 0.3ms | `Safepoint` |

##### `Safepoint cleanup`

|      % |  Time | Count |   Mean |   Max | Parent      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 1.1ms |    96 | 11.5µs | 0.1ms | `Safepoint` |

##### `Concurrent Clear Claimed Marks`

|     % |  Time | Count |   Mean |   Max | Parent                  |
| ----: | ----: | ----: | -----: | ----: | ----------------------- |
| 57.1% | 0.3ms |    10 | 28.0µs | 0.1ms | `Concurrent Mark Cycle` |
| 42.9% | 0.2ms |     4 |  0.1ms | 0.1ms | `Concurrent Undo Cycle` |

##### `Concurrent Preclean`

|      % |  Time | Count |   Mean |    Max | Parent            |
| -----: | ----: | ----: | -----: | -----: | ----------------- |
| 100.0% | 0.2ms |    10 | 23.0µs | 28.0µs | `Concurrent Mark` |

#### Children

Child spans with the largest contribution to each span's total time.

##### `Concurrent Mark`

|     % |    Time | Count |   Mean |     Max | Child                        |
| ----: | ------: | ----: | -----: | ------: | ---------------------------- |
| 97.8% | 686.6ms |    11 | 62.4ms | 120.6ms | `Concurrent Mark From Roots` |
| <0.1% |   0.2ms |    10 | 23.0µs |  28.0µs | `Concurrent Preclean`        |

##### `Safepoint`

|     % |    Time | Count |   Mean |    Max | Child                |
| ----: | ------: | ----: | -----: | -----: | -------------------- |
| 77.7% | 395.6ms |    96 |  4.1ms | 52.3ms | `At safepoint`       |
| 21.9% | 111.5ms |    96 |  1.2ms | 60.8ms | `Reaching safepoint` |
|  0.2% |   1.2ms |    96 | 12.7µs |  0.3ms | `Leaving safepoint`  |
|  0.2% |   1.1ms |    96 | 11.5µs |  0.1ms | `Safepoint cleanup`  |

##### `At safepoint`

|     % |    Time | Count |   Mean |    Max | Child                            |
| ----: | ------: | ----: | -----: | -----: | -------------------------------- |
| 58.7% | 232.2ms |    43 |  5.4ms | 19.3ms | `Pause Young (Normal)`           |
| 13.2% |  52.3ms |     1 | 52.3ms | 52.3ms | `Pause Full`                     |
| 10.5% |  41.5ms |    15 |  2.8ms |  7.9ms | `Pause Young (Concurrent Start)` |
|  7.4% |  29.1ms |     8 |  3.6ms |  7.4ms | `Pause Young (Mixed)`            |
|  6.0% |  23.8ms |     8 |  3.0ms |  5.1ms | `Pause Young (Prepare Mixed)`    |

##### `Pause Young (Normal)`

|     % |    Time | Count |  Mean |    Max | Child                          |
| ----: | ------: | ----: | ----: | -----: | ------------------------------ |
| 76.0% | 176.4ms |    43 | 4.1ms | 16.4ms | `Evacuate Collection Set`      |
|  7.1% |  16.6ms |    43 | 0.4ms |  3.4ms | `Post Evacuate Collection Set` |
|  6.2% |  14.4ms |    43 | 0.3ms |  5.3ms | `Pre Evacuate Collection Set`  |
|  2.1% |   4.9ms |    43 | 0.1ms |  0.3ms | `Merge Heap Roots`             |

##### `Pause Full`

|     % |   Time | Count |   Mean |    Max | Child                         |
| ----: | -----: | ----: | -----: | -----: | ----------------------------- |
| 46.8% | 24.5ms |     1 | 24.5ms | 24.5ms | `Phase 1: Mark live objects`  |
| 21.0% | 11.0ms |     1 | 11.0ms | 11.0ms | `Phase 4: Compact heap`       |
| 17.6% |  9.2ms |     1 |  9.2ms |  9.2ms | `Phase 3: Adjust pointers`    |
|  6.0% |  3.2ms |     1 |  3.2ms |  3.2ms | `Phase 2: Prepare compaction` |
|  5.9% |  3.1ms |     1 |  3.1ms |  3.1ms | `Phase 5: Reset Metadata`     |

##### `Pause Young (Concurrent Start)`

|     % |   Time | Count |   Mean |   Max | Child                          |
| ----: | -----: | ----: | -----: | ----: | ------------------------------ |
| 71.4% | 29.6ms |    15 |  2.0ms | 7.1ms | `Evacuate Collection Set`      |
|  8.8% |  3.7ms |    15 |  0.2ms | 1.1ms | `Post Evacuate Collection Set` |
|  6.1% |  2.5ms |    15 |  0.2ms | 0.9ms | `Pre Evacuate Collection Set`  |
|  1.4% |  0.6ms |    15 | 37.3µs | 0.1ms | `Merge Heap Roots`             |

##### `Pause Young (Mixed)`

|     % |   Time | Count |  Mean |   Max | Child                          |
| ----: | -----: | ----: | ----: | ----: | ------------------------------ |
| 59.3% | 17.3ms |     8 | 2.2ms | 3.4ms | `Evacuate Collection Set`      |
|  8.1% |  2.4ms |     8 | 0.3ms | 0.7ms | `Post Evacuate Collection Set` |
|  4.7% |  1.4ms |     8 | 0.2ms | 0.6ms | `Pre Evacuate Collection Set`  |
|  2.2% |  0.7ms |     8 | 0.1ms | 0.2ms | `Merge Heap Roots`             |

##### `Pause Young (Prepare Mixed)`

|     % |   Time | Count |  Mean |   Max | Child                          |
| ----: | -----: | ----: | ----: | ----: | ------------------------------ |
| 71.1% | 16.9ms |     8 | 2.1ms | 4.7ms | `Evacuate Collection Set`      |
|  9.8% |  2.3ms |     8 | 0.3ms | 0.4ms | `Post Evacuate Collection Set` |
|  5.2% |  1.2ms |     8 | 0.2ms | 0.6ms | `Pre Evacuate Collection Set`  |
|  3.4% |  0.8ms |     8 | 0.1ms | 0.2ms | `Merge Heap Roots`             |

#### Longest instances

Instances of each span with the most time.

##### `Concurrent Mark`

|     % |    Time | Start | Attributes        |
| ----: | ------: | ----: | ----------------- |
| 17.3% | 121.5ms | 7.11s |                   |
| 15.6% | 109.4ms | 7.69s |                   |
|  9.9% |  69.8ms | 7.44s |                   |
|  7.8% |  55.0ms | 4.42s |                   |
|  7.7% |  54.0ms | 7.94s | `outcome=aborted` |

##### `Concurrent Mark From Roots`

|     % |    Time | Start |
| ----: | ------: | ----: |
| 17.6% | 120.6ms | 7.11s |
| 15.8% | 108.6ms | 7.69s |
| 10.1% |  69.1ms | 7.44s |
|  7.9% |  54.1ms | 7.94s |
|  7.7% |  52.6ms | 6.43s |

##### `Safepoint`

|     % |   Time |   Start | Attributes                         |
| ----: | -----: | ------: | ---------------------------------- |
| 15.0% | 76.2ms |   3.87s | `operation=G1CollectForAllocation` |
| 10.3% | 52.3ms | 944.7ms | `operation=G1CollectFull`          |
|  3.8% | 19.5ms | 577.5ms | `operation=G1CollectForAllocation` |
|  3.5% | 17.8ms |   4.89s | `operation=G1CollectForAllocation` |
|  3.4% | 17.4ms |   7.52s | `operation=G1CollectForAllocation` |

##### `At safepoint`

|     % |   Time |   Start |
| ----: | -----: | ------: |
| 13.2% | 52.3ms | 944.7ms |
|  4.9% | 19.4ms | 577.6ms |
|  4.5% | 17.7ms |   4.89s |
|  3.9% | 15.5ms |   3.94s |
|  3.2% | 12.7ms |   5.10s |

##### `Evacuate Collection Set`

|    % |   Time |
| ---: | -----: |
| 6.8% | 16.4ms |
| 5.1% | 12.2ms |
| 4.8% | 11.5ms |
| 4.8% | 11.5ms |
| 4.7% | 11.3ms |

##### `Pause Young (Normal)`

|    % |   Time |   Start | Attributes                                                                                |
| ---: | -----: | ------: | ----------------------------------------------------------------------------------------- |
| 8.3% | 19.3ms | 577.7ms | `user CPU time=10.0ms, system CPU time=0ms, cause=G1 Evacuation Pause, reclaimed=20 MiB`  |
| 7.6% | 17.6ms |   4.89s | `user CPU time=0ms, system CPU time=0ms, cause=G1 Evacuation Pause, reclaimed=173 MiB`    |
| 6.6% | 15.4ms |   3.94s | `user CPU time=10.0ms, system CPU time=0ms, cause=G1 Evacuation Pause, reclaimed=158 MiB` |
| 5.4% | 12.7ms |   5.10s | `user CPU time=10.0ms, system CPU time=0ms, cause=G1 Evacuation Pause, reclaimed=170 MiB` |
| 5.1% | 11.7ms |   5.83s | `user CPU time=10.0ms, system CPU time=0ms, cause=G1 Evacuation Pause, reclaimed=148 MiB` |

##### `Concurrent Rebuild Remembered Sets and Scrub Regions`

|     % |   Time | Start |
| ----: | -----: | ----: |
| 23.2% | 53.4ms | 7.51s |
| 14.3% | 32.9ms | 7.80s |
| 13.9% | 32.0ms | 6.97s |
| 11.0% | 25.2ms | 6.48s |
|  7.9% | 18.0ms | 2.76s |

##### `Concurrent Scan Root Regions`

|     % |   Time | Start |
| ----: | -----: | ----: |
| 15.2% | 31.1ms | 7.66s |
| 13.9% | 28.3ms | 7.41s |
| 13.8% | 28.2ms | 6.89s |
| 11.0% | 22.4ms | 6.41s |
|  7.3% | 14.8ms | 6.66s |

##### `Reaching safepoint`

|     % |   Time | Start |
| ----: | -----: | ----: |
| 54.5% | 60.8ms | 3.87s |
| 11.9% | 13.3ms | 7.52s |
|  6.2% |  6.9ms | 5.35s |
|  3.5% |  3.9ms | 4.69s |
|  3.5% |  3.9ms | 5.56s |

##### `Pause Full`

|      % |   Time |   Start | Attributes                                                                           |
| -----: | -----: | ------: | ------------------------------------------------------------------------------------ |
| 100.0% | 52.3ms | 944.7ms | `user CPU time=150.0ms, system CPU time=10.0ms, cause=System.gc(), reclaimed=38 MiB` |

##### `Concurrent Cleanup for Next Mark`

|     % |   Time | Start |
| ----: | -----: | ----: |
| 24.6% | 11.9ms | 7.25s |
| 22.9% | 11.0ms | 7.57s |
| 15.3% |  7.4ms | 7.00s |
| 14.2% |  6.9ms | 6.74s |
| 10.8% |  5.2ms | 6.21s |

##### `Pause Young (Concurrent Start)`

|     % |  Time | Start | Attributes                                                                                      |
| ----: | ----: | ----: | ----------------------------------------------------------------------------------------------- |
| 19.1% | 7.9ms | 2.70s | `user CPU time=10.0ms, system CPU time=10.0ms, cause=G1 Humongous Allocation, reclaimed=50 MiB` |
| 11.9% | 5.0ms | 4.41s | `user CPU time=10.0ms, system CPU time=0ms, cause=G1 Humongous Allocation, reclaimed=48 MiB`    |
|  7.4% | 3.1ms | 7.90s | `user CPU time=0ms, system CPU time=0ms, cause=G1 Humongous Allocation, reclaimed=40 MiB`       |
|  7.4% | 3.1ms | 2.66s | `user CPU time=10.0ms, system CPU time=0ms, cause=G1 Humongous Allocation, reclaimed=81 MiB`    |
|  7.0% | 2.9ms | 7.66s | `user CPU time=10.0ms, system CPU time=0ms, cause=G1 Humongous Allocation, reclaimed=39 MiB`    |

##### `Pause Young (Mixed)`

|     % |  Time | Start | Attributes                                                                                   |
| ----: | ----: | ----: | -------------------------------------------------------------------------------------------- |
| 25.5% | 7.4ms | 7.39s | `user CPU time=0ms, system CPU time=0ms, cause=G1 Evacuation Pause, reclaimed=175 MiB`       |
| 16.7% | 4.9ms | 4.69s | `user CPU time=10.0ms, system CPU time=0ms, cause=G1 Evacuation Pause, reclaimed=174 MiB`    |
| 14.8% | 4.3ms | 6.39s | `user CPU time=0ms, system CPU time=0ms, cause=G1 Evacuation Pause, reclaimed=176 MiB`       |
| 12.1% | 3.5ms | 2.99s | `user CPU time=10.0ms, system CPU time=10.0ms, cause=G1 Evacuation Pause, reclaimed=174 MiB` |
| 10.6% | 3.1ms | 7.08s | `user CPU time=10.0ms, system CPU time=0ms, cause=G1 Evacuation Pause, reclaimed=175 MiB`    |

##### `Post Evacuate Collection Set`

|     % |  Time |
| ----: | ----: |
| 13.5% | 3.4ms |
|  6.2% | 1.6ms |
|  4.5% | 1.1ms |
|  3.0% | 0.7ms |
|  2.6% | 0.7ms |

##### `Phase 1: Mark live objects`

|      % |   Time |   Start |
| -----: | -----: | ------: |
| 100.0% | 24.5ms | 944.5ms |

##### `Pause Young (Prepare Mixed)`

|     % |  Time | Start | Attributes                                                                                   |
| ----: | ----: | ----: | -------------------------------------------------------------------------------------------- |
| 21.6% | 5.1ms | 4.56s | `user CPU time=10.0ms, system CPU time=0ms, cause=G1 Evacuation Pause, reclaimed=143 MiB`    |
| 20.8% | 5.0ms | 2.84s | `user CPU time=10.0ms, system CPU time=0ms, cause=G1 Evacuation Pause, reclaimed=141 MiB`    |
| 12.3% | 2.9ms | 6.76s | `user CPU time=10.0ms, system CPU time=10.0ms, cause=G1 Evacuation Pause, reclaimed=174 MiB` |
| 10.8% | 2.6ms | 6.55s | `user CPU time=0ms, system CPU time=0ms, cause=G1 Evacuation Pause, reclaimed=173 MiB`       |
| 10.2% | 2.4ms | 7.01s | `user CPU time=10.0ms, system CPU time=0ms, cause=G1 Evacuation Pause, reclaimed=174 MiB`    |

##### `Pre Evacuate Collection Set`

|     % |  Time |
| ----: | ----: |
| 26.8% | 5.3ms |
|  8.3% | 1.6ms |
|  4.5% | 0.9ms |
|  3.1% | 0.6ms |
|  3.1% | 0.6ms |

##### `Phase 4: Compact heap`

|      % |   Time |   Start |
| -----: | -----: | ------: |
| 100.0% | 11.0ms | 982.0ms |

##### `Phase 3: Adjust pointers`

|      % |  Time |   Start |
| -----: | ----: | ------: |
| 100.0% | 9.2ms | 972.8ms |

##### `Pause Remark`

|     % |  Time | Start | Attributes                                                 |
| ----: | ----: | ----: | ---------------------------------------------------------- |
| 19.7% | 1.8ms | 6.19s | `user CPU time=0ms, system CPU time=0ms, reclaimed=7 MiB`  |
| 18.1% | 1.7ms | 2.76s | `user CPU time=0ms, system CPU time=0ms, reclaimed=45 MiB` |
| 12.9% | 1.2ms | 4.48s | `user CPU time=0ms, system CPU time=0ms, reclaimed=44 MiB` |
| 10.3% | 0.9ms | 6.48s | `user CPU time=0ms, system CPU time=0ms, reclaimed=8 MiB`  |
|  7.9% | 0.7ms | 7.23s | `user CPU time=0ms, system CPU time=0ms, reclaimed=8 MiB`  |

##### `Merge Heap Roots`

|    % |  Time |
| ---: | ----: |
| 4.5% | 0.3ms |
| 4.1% | 0.3ms |
| 3.8% | 0.3ms |
| 3.2% | 0.2ms |
| 3.2% | 0.2ms |

##### `Phase 2: Prepare compaction`

|      % |  Time |   Start |
| -----: | ----: | ------: |
| 100.0% | 3.2ms | 969.8ms |

##### `Phase 5: Reset Metadata`

|      % |  Time |   Start |
| -----: | ----: | ------: |
| 100.0% | 3.1ms | 992.9ms |

##### `Pause Cleanup`

|     % |  Time | Start | Attributes                                              |
| ----: | ----: | ----: | ------------------------------------------------------- |
| 16.1% | 0.3ms | 5.96s | `user CPU time=0ms, system CPU time=0ms, reclaimed=0 B` |
| 14.6% | 0.2ms | 4.49s | `user CPU time=0ms, system CPU time=0ms, reclaimed=0 B` |
| 14.6% | 0.2ms | 6.51s | `user CPU time=0ms, system CPU time=0ms, reclaimed=0 B` |
| 11.2% | 0.2ms | 6.20s | `user CPU time=0ms, system CPU time=0ms, reclaimed=0 B` |
| 10.7% | 0.2ms | 7.25s | `user CPU time=0ms, system CPU time=0ms, reclaimed=0 B` |

##### `Leaving safepoint`

|     % |   Time | Start |
| ----: | -----: | ----: |
| 22.2% |  0.3ms | 7.54s |
|  2.0% | 24.6µs | 5.96s |
|  1.9% | 23.1µs | 2.12s |
|  1.8% | 21.8µs | 4.31s |
|  1.7% | 21.1µs | 4.99s |

##### `Safepoint cleanup`

|    % |  Time |   Start |
| ---: | ----: | ------: |
| 6.8% | 0.1ms | 577.5ms |
| 5.7% | 0.1ms | 410.9ms |
| 5.0% | 0.1ms |   5.36s |
| 4.8% | 0.1ms |   6.64s |
| 4.7% | 0.1ms |   3.67s |

##### `Concurrent Clear Claimed Marks`

|     % |   Time | Start |
| ----: | -----: | ----: |
| 19.0% |  0.1ms | 7.90s |
| 13.5% |  0.1ms | 4.38s |
| 10.6% |  0.1ms | 6.20s |
|  8.8% | 43.0µs | 7.84s |
|  8.2% | 40.0µs | 2.66s |

##### `Concurrent Preclean`

|     % |   Time | Start |
| ----: | -----: | ----: |
| 12.2% | 28.0µs | 5.94s |
| 11.7% | 27.0µs | 6.48s |
| 10.9% | 25.0µs | 6.72s |
| 10.9% | 25.0µs | 6.97s |
| 10.9% | 25.0µs | 7.51s |

### Count

Thread spans with the most occurrences recorded.

|     % | Count | Span                                                   |
| ----: | ----: | ------------------------------------------------------ |
| 10.0% |    96 | `At safepoint`                                         |
| 10.0% |    96 | `Leaving safepoint`                                    |
| 10.0% |    96 | `Reaching safepoint`                                   |
| 10.0% |    96 | `Safepoint`                                            |
| 10.0% |    96 | `Safepoint cleanup`                                    |
|  7.7% |    74 | `Evacuate Collection Set`                              |
|  7.7% |    74 | `Merge Heap Roots`                                     |
|  7.7% |    74 | `Post Evacuate Collection Set`                         |
|  7.7% |    74 | `Pre Evacuate Collection Set`                          |
|  4.5% |    43 | `Pause Young (Normal)`                                 |
|  1.6% |    15 | `Pause Young (Concurrent Start)`                       |
|  1.5% |    14 | `Concurrent Cleanup for Next Mark`                     |
|  1.5% |    14 | `Concurrent Clear Claimed Marks`                       |
|  1.1% |    11 | `Concurrent Mark`                                      |
|  1.1% |    11 | `Concurrent Mark From Roots`                           |
|  1.1% |    11 | `Concurrent Scan Root Regions`                         |
|  1.0% |    10 | `Concurrent Preclean`                                  |
|  1.0% |    10 | `Concurrent Rebuild Remembered Sets and Scrub Regions` |
|  1.0% |    10 | `Pause Cleanup`                                        |
|  1.0% |    10 | `Pause Remark`                                         |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection

|    % | Count | Span                                                   |
| ---: | ----: | ------------------------------------------------------ |
| 1.5% |    14 | `Concurrent Cleanup for Next Mark`                     |
| 1.5% |    14 | `Concurrent Clear Claimed Marks`                       |
| 1.1% |    11 | `Concurrent Mark`                                      |
| 1.1% |    11 | `Concurrent Mark From Roots`                           |
| 1.1% |    11 | `Concurrent Scan Root Regions`                         |
| 1.0% |    10 | `Concurrent Preclean`                                  |
| 1.0% |    10 | `Concurrent Rebuild Remembered Sets and Scrub Regions` |

##### Garbage collection pause

|    % | Count | Span                             |
| ---: | ----: | -------------------------------- |
| 7.7% |    74 | `Evacuate Collection Set`        |
| 7.7% |    74 | `Merge Heap Roots`               |
| 7.7% |    74 | `Post Evacuate Collection Set`   |
| 7.7% |    74 | `Pre Evacuate Collection Set`    |
| 4.5% |    43 | `Pause Young (Normal)`           |
| 1.6% |    15 | `Pause Young (Concurrent Start)` |
| 1.0% |    10 | `Pause Cleanup`                  |
| 1.0% |    10 | `Pause Remark`                   |
| 0.8% |     8 | `Pause Young (Mixed)`            |
| 0.8% |     8 | `Pause Young (Prepare Mixed)`    |
| 0.1% |     1 | `Pause Full`                     |
| 0.1% |     1 | `Phase 1: Mark live objects`     |
| 0.1% |     1 | `Phase 2: Prepare compaction`    |
| 0.1% |     1 | `Phase 3: Adjust pointers`       |
| 0.1% |     1 | `Phase 4: Compact heap`          |
| 0.1% |     1 | `Phase 5: Reset Metadata`        |

##### Other

|     % | Count | Span                 |
| ----: | ----: | -------------------- |
| 10.0% |    96 | `At safepoint`       |
| 10.0% |    96 | `Leaving safepoint`  |
| 10.0% |    96 | `Reaching safepoint` |
| 10.0% |    96 | `Safepoint`          |
| 10.0% |    96 | `Safepoint cleanup`  |

## Longest async spans

Spans of operations that stay pending while threads do other work. Async spans overlap one another, so their times can sum to more than the trace's duration.

### Elapsed time

Async spans with the most time elapsed from start to end.

|  Time | Count |    Mean |     Max | Span                    |
| ----: | ----: | ------: | ------: | ----------------------- |
| 1.20s |    11 | 108.8ms | 174.2ms | `Concurrent Mark Cycle` |
| 1.1ms |     4 |   0.3ms |   0.4ms | `Concurrent Undo Cycle` |

#### Children

Child spans with the largest contribution to each span's elapsed time.

##### `Concurrent Mark Cycle`

|     % |    Time | Count |   Mean |     Max | Child                                                  |
| ----: | ------: | ----: | -----: | ------: | ------------------------------------------------------ |
| 58.7% | 701.9ms |    11 | 63.8ms | 121.5ms | `Concurrent Mark`                                      |
| 19.2% | 229.7ms |    10 | 23.0ms |  53.4ms | `Concurrent Rebuild Remembered Sets and Scrub Regions` |
| 17.1% | 204.1ms |    11 | 18.6ms |  31.1ms | `Concurrent Scan Root Regions`                         |
|  4.0% |  47.9ms |    10 |  4.8ms |  11.9ms | `Concurrent Cleanup for Next Mark`                     |
| <0.1% |   0.3ms |    10 | 28.0µs |   0.1ms | `Concurrent Clear Claimed Marks`                       |

##### `Concurrent Undo Cycle`

|     % |  Time | Count |  Mean |   Max | Child                              |
| ----: | ----: | ----: | ----: | ----: | ---------------------------------- |
| 39.4% | 0.4ms |     4 | 0.1ms | 0.2ms | `Concurrent Cleanup for Next Mark` |
| 19.9% | 0.2ms |     4 | 0.1ms | 0.1ms | `Concurrent Clear Claimed Marks`   |

#### Longest instances

Instances of each span with the most time.

##### `Concurrent Mark Cycle`

|     % |    Time | Start |
| ----: | ------: | ----: |
| 14.6% | 174.2ms | 7.66s |
| 13.6% | 162.9ms | 7.41s |
| 13.5% | 161.9ms | 7.10s |
| 10.0% | 119.9ms | 6.89s |
|  8.6% | 103.1ms | 6.41s |

##### `Concurrent Undo Cycle`

|     % |  Time | Start |
| ----: | ----: | ----: |
| 35.9% | 0.4ms | 7.90s |
| 30.8% | 0.3ms | 4.38s |
| 25.5% | 0.3ms | 2.66s |
|  7.9% | 0.1ms | 5.85s |

### Count

Async spans with the most occurrences recorded.

|     % | Count | Span                    |
| ----: | ----: | ----------------------- |
| 73.3% |    11 | `Concurrent Mark Cycle` |
| 26.7% |     4 | `Concurrent Undo Cycle` |

## Most frequent instants

### Count

Instants with the most occurrences recorded.

#### Categories

Categories accounting for at least 1.0% of instants.

##### Garbage collection

|      % | Count | Instant                 |
| -----: | ----: | ----------------------- |
| 100.0% |     1 | `Concurrent Mark Abort` |

## Gauges

Gauges with the most readings. Means are weighted by how long each level lasted.

| Gauge                             | Readings |                Min |     Mean |                Max |   First |     Last | Trend                  |
| --------------------------------- | -------: | -----------------: | -------: | -----------------: | ------: | -------: | ---------------------- |
| `Heap capacity after collection`  |       95 | 294 MiB at 997.0ms |  300 MiB | 400 MiB at 597.0ms | 400 MiB |  294 MiB | `·██▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁` |
| `Heap used after collection`      |       95 |   4 MiB at 597.0ms |  107 MiB |   259 MiB at 7.01s |   4 MiB |   96 MiB | `·▂▃▃▄▄▅▃▄▄▄▅▄▄▅▆▇█▇▇` |
| `Heap used before collection`     |       95 |  24 MiB at 577.7ms |  227 MiB |   278 MiB at 4.99s |  24 MiB |  146 MiB | `·▂▄█████████████████` |
| `Metaspace used after collection` |       75 | 8.6 MiB at 597.0ms | 11.4 MiB |  11.7 MiB at 6.76s | 8.6 MiB | 11.7 MiB | `·▁▁█████████████████` |
