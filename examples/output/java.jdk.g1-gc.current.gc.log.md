# Trace

Recorded 895 events over 9.89s.

| Category                 |     % |    Time | Count |
| ------------------------ | ----: | ------: | ----: |
| Garbage collection       | 13.2% |   1.31s |    73 |
| Garbage collection pause |  4.2% | 419.5ms |   377 |
| Other                    |  2.5% | 247.8ms |   445 |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|     % |    Time | Count |   Mean |     Max | Span                                                   |
| ----: | ------: | ----: | -----: | ------: | ------------------------------------------------------ |
|  6.2% | 608.7ms |     8 | 76.1ms | 172.5ms | `Concurrent Mark From Roots`                           |
|  4.6% | 452.8ms |     8 | 56.6ms |  95.4ms | `Concurrent Rebuild Remembered Sets and Scrub Regions` |
|  2.9% | 283.5ms |    71 |  4.0ms |  17.7ms | `Evacuate Collection Set`                              |
|  2.4% | 240.8ms |    89 |  2.7ms |  26.6ms | `Reaching safepoint`                                   |
|  1.4% | 135.1ms |     8 | 16.9ms |  25.2ms | `Concurrent Scan Root Regions`                         |
|  0.7% |  67.6ms |    11 |  6.1ms |  15.6ms | `Concurrent Cleanup for Next Mark`                     |
|  0.4% |  43.0ms |     8 |  5.4ms |  13.8ms | `Concurrent Mark`                                      |
|  0.3% |  29.4ms |     8 |  3.7ms |  10.7ms | `Pause Remark`                                         |
|  0.2% |  21.4ms |    45 |  0.5ms |   2.9ms | `Pause Young (Normal)`                                 |
|  0.2% |  17.0ms |     1 | 17.0ms |  17.0ms | `Phase 1: Mark live objects`                           |
|  0.1% |  14.5ms |    71 |  0.2ms |   0.9ms | `Post Evacuate Collection Set`                         |
|  0.1% |  11.4ms |    71 |  0.2ms |   1.2ms | `Pre Evacuate Collection Set`                          |
|  0.1% |   9.5ms |     1 |  9.5ms |   9.5ms | `Phase 3: Adjust pointers`                             |
|  0.1% |   5.7ms |     1 |  5.7ms |   5.7ms | `Phase 4: Compact heap`                                |
|  0.1% |   5.3ms |    71 |  0.1ms |   0.3ms | `Merge Heap Roots`                                     |
|  0.1% |   5.1ms |    89 |  0.1ms |   0.4ms | `At safepoint`                                         |
| <0.1% |   4.4ms |     7 |  0.6ms |   2.7ms | `Pause Young (Mixed)`                                  |
| <0.1% |   4.1ms |     8 |  0.5ms |   1.7ms | `Pause Young (Prepare Mixed)`                          |
| <0.1% |   3.5ms |     1 |  3.5ms |   3.5ms | `Phase 5: Reset Metadata`                              |
| <0.1% |   3.4ms |    11 |  0.3ms |   0.5ms | `Pause Young (Concurrent Start)`                       |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection

|     % |    Time | Count |   Mean |     Max | Span                                                   |
| ----: | ------: | ----: | -----: | ------: | ------------------------------------------------------ |
|  6.2% | 608.7ms |     8 | 76.1ms | 172.5ms | `Concurrent Mark From Roots`                           |
|  4.6% | 452.8ms |     8 | 56.6ms |  95.4ms | `Concurrent Rebuild Remembered Sets and Scrub Regions` |
|  1.4% | 135.1ms |     8 | 16.9ms |  25.2ms | `Concurrent Scan Root Regions`                         |
|  0.7% |  67.6ms |    11 |  6.1ms |  15.6ms | `Concurrent Cleanup for Next Mark`                     |
|  0.4% |  43.0ms |     8 |  5.4ms |  13.8ms | `Concurrent Mark`                                      |
| <0.1% |   0.5ms |    11 | 49.6µs |   0.1ms | `Concurrent Clear Claimed Marks`                       |
| <0.1% |   0.2ms |     8 | 23.3µs |  41.0µs | `Concurrent Preclean`                                  |

##### Garbage collection pause

|     % |    Time | Count |   Mean |    Max | Span                             |
| ----: | ------: | ----: | -----: | -----: | -------------------------------- |
|  2.9% | 283.5ms |    71 |  4.0ms | 17.7ms | `Evacuate Collection Set`        |
|  0.3% |  29.4ms |     8 |  3.7ms | 10.7ms | `Pause Remark`                   |
|  0.2% |  21.4ms |    45 |  0.5ms |  2.9ms | `Pause Young (Normal)`           |
|  0.2% |  17.0ms |     1 | 17.0ms | 17.0ms | `Phase 1: Mark live objects`     |
|  0.1% |  14.5ms |    71 |  0.2ms |  0.9ms | `Post Evacuate Collection Set`   |
|  0.1% |  11.4ms |    71 |  0.2ms |  1.2ms | `Pre Evacuate Collection Set`    |
|  0.1% |   9.5ms |     1 |  9.5ms |  9.5ms | `Phase 3: Adjust pointers`       |
|  0.1% |   5.7ms |     1 |  5.7ms |  5.7ms | `Phase 4: Compact heap`          |
|  0.1% |   5.3ms |    71 |  0.1ms |  0.3ms | `Merge Heap Roots`               |
| <0.1% |   4.4ms |     7 |  0.6ms |  2.7ms | `Pause Young (Mixed)`            |
| <0.1% |   4.1ms |     8 |  0.5ms |  1.7ms | `Pause Young (Prepare Mixed)`    |
| <0.1% |   3.5ms |     1 |  3.5ms |  3.5ms | `Phase 5: Reset Metadata`        |
| <0.1% |   3.4ms |    11 |  0.3ms |  0.5ms | `Pause Young (Concurrent Start)` |
| <0.1% |   3.4ms |     1 |  3.4ms |  3.4ms | `Phase 2: Prepare compaction`    |
| <0.1% |   1.8ms |     8 |  0.2ms |  0.4ms | `Pause Cleanup`                  |
| <0.1% |   1.3ms |     1 |  1.3ms |  1.3ms | `Pause Full`                     |

##### Other

|     % |    Time | Count |   Mean |    Max | Span                 |
| ----: | ------: | ----: | -----: | -----: | -------------------- |
|  2.4% | 240.8ms |    89 |  2.7ms | 26.6ms | `Reaching safepoint` |
|  0.1% |   5.1ms |    89 |  0.1ms |  0.4ms | `At safepoint`       |
| <0.1% |   1.1ms |    89 | 12.6µs |  0.2ms | `Safepoint cleanup`  |
| <0.1% |   0.8ms |    89 |  8.6µs |  0.1ms | `Leaving safepoint`  |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `Concurrent Mark From Roots`

|      % |    Time | Count |   Mean |     Max | Parent            |
| -----: | ------: | ----: | -----: | ------: | ----------------- |
| 100.0% | 608.7ms |     8 | 76.1ms | 172.5ms | `Concurrent Mark` |

##### `Concurrent Rebuild Remembered Sets and Scrub Regions`

|      % |    Time | Count |   Mean |    Max | Parent                  |
| -----: | ------: | ----: | -----: | -----: | ----------------------- |
| 100.0% | 452.8ms |     8 | 56.6ms | 95.4ms | `Concurrent Mark Cycle` |

##### `Evacuate Collection Set`

|     % |    Time | Count |  Mean |    Max | Parent                           |
| ----: | ------: | ----: | ----: | -----: | -------------------------------- |
| 66.1% | 187.3ms |    45 | 4.2ms | 16.5ms | `Pause Young (Normal)`           |
| 22.8% |  64.7ms |    11 | 5.9ms | 17.7ms | `Pause Young (Concurrent Start)` |
|  6.0% |  17.0ms |     8 | 2.1ms |  5.1ms | `Pause Young (Prepare Mixed)`    |
|  5.1% |  14.5ms |     7 | 2.1ms |  5.3ms | `Pause Young (Mixed)`            |

##### `Reaching safepoint`

|      % |    Time | Count |  Mean |    Max | Parent      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 240.8ms |    89 | 2.7ms | 26.6ms | `Safepoint` |

##### `Concurrent Scan Root Regions`

|      % |    Time | Count |   Mean |    Max | Parent                  |
| -----: | ------: | ----: | -----: | -----: | ----------------------- |
| 100.0% | 135.1ms |     8 | 16.9ms | 25.2ms | `Concurrent Mark Cycle` |

##### `Concurrent Cleanup for Next Mark`

|     % |   Time | Count |   Mean |    Max | Parent                  |
| ----: | -----: | ----: | -----: | -----: | ----------------------- |
| 99.8% | 67.5ms |     8 |  8.4ms | 15.6ms | `Concurrent Mark Cycle` |
|  0.2% |  0.1ms |     3 | 36.3µs |  0.1ms | `Concurrent Undo Cycle` |

##### `Concurrent Mark`

|      % |   Time | Count |  Mean |    Max | Parent                  |
| -----: | -----: | ----: | ----: | -----: | ----------------------- |
| 100.0% | 43.0ms |     8 | 5.4ms | 13.8ms | `Concurrent Mark Cycle` |

##### `Pause Remark`

|      % |   Time | Count |  Mean |    Max | Parent         |
| -----: | -----: | ----: | ----: | -----: | -------------- |
| 100.0% | 29.4ms |     8 | 3.7ms | 10.7ms | `At safepoint` |

##### `Pause Young (Normal)`

|      % |   Time | Count |  Mean |   Max | Parent         |
| -----: | -----: | ----: | ----: | ----: | -------------- |
| 100.0% | 21.4ms |    45 | 0.5ms | 2.9ms | `At safepoint` |

##### `Phase 1: Mark live objects`

|      % |   Time | Count |   Mean |    Max | Parent       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 17.0ms |     1 | 17.0ms | 17.0ms | `Pause Full` |

##### `Post Evacuate Collection Set`

|     % |   Time | Count |  Mean |   Max | Parent                           |
| ----: | -----: | ----: | ----: | ----: | -------------------------------- |
| 69.4% | 10.1ms |    45 | 0.2ms | 0.9ms | `Pause Young (Normal)`           |
| 11.1% |  1.6ms |    11 | 0.1ms | 0.5ms | `Pause Young (Concurrent Start)` |
| 10.9% |  1.6ms |     7 | 0.2ms | 0.6ms | `Pause Young (Mixed)`            |
|  8.6% |  1.3ms |     8 | 0.2ms | 0.3ms | `Pause Young (Prepare Mixed)`    |

##### `Pre Evacuate Collection Set`

|     % |  Time | Count |  Mean |   Max | Parent                           |
| ----: | ----: | ----: | ----: | ----: | -------------------------------- |
| 63.7% | 7.3ms |    45 | 0.2ms | 1.2ms | `Pause Young (Normal)`           |
| 19.6% | 2.2ms |    11 | 0.2ms | 1.0ms | `Pause Young (Concurrent Start)` |
| 10.1% | 1.2ms |     7 | 0.2ms | 0.4ms | `Pause Young (Mixed)`            |
|  6.6% | 0.8ms |     8 | 0.1ms | 0.2ms | `Pause Young (Prepare Mixed)`    |

##### `Phase 3: Adjust pointers`

|      % |  Time | Count |  Mean |   Max | Parent       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 9.5ms |     1 | 9.5ms | 9.5ms | `Pause Full` |

##### `Phase 4: Compact heap`

|      % |  Time | Count |  Mean |   Max | Parent       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 5.7ms |     1 | 5.7ms | 5.7ms | `Pause Full` |

##### `Merge Heap Roots`

|     % |  Time | Count |   Mean |   Max | Parent                           |
| ----: | ----: | ----: | -----: | ----: | -------------------------------- |
| 67.1% | 3.6ms |    45 |  0.1ms | 0.3ms | `Pause Young (Normal)`           |
| 14.8% | 0.8ms |     7 |  0.1ms | 0.3ms | `Pause Young (Mixed)`            |
| 10.9% | 0.6ms |     8 |  0.1ms | 0.1ms | `Pause Young (Prepare Mixed)`    |
|  7.1% | 0.4ms |    11 | 34.5µs | 0.1ms | `Pause Young (Concurrent Start)` |

##### `At safepoint`

|      % |  Time | Count |  Mean |   Max | Parent      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 5.1ms |    89 | 0.1ms | 0.4ms | `Safepoint` |

##### `Pause Young (Mixed)`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 4.4ms |     7 | 0.6ms | 2.7ms | `At safepoint` |

##### `Pause Young (Prepare Mixed)`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 4.1ms |     8 | 0.5ms | 1.7ms | `At safepoint` |

##### `Phase 5: Reset Metadata`

|      % |  Time | Count |  Mean |   Max | Parent       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 3.5ms |     1 | 3.5ms | 3.5ms | `Pause Full` |

##### `Pause Young (Concurrent Start)`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 3.4ms |    11 | 0.3ms | 0.5ms | `At safepoint` |

##### `Phase 2: Prepare compaction`

|      % |  Time | Count |  Mean |   Max | Parent       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 3.4ms |     1 | 3.4ms | 3.4ms | `Pause Full` |

##### `Pause Cleanup`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 1.8ms |     8 | 0.2ms | 0.4ms | `At safepoint` |

##### `Pause Full`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 1.3ms |     1 | 1.3ms | 1.3ms | `At safepoint` |

##### `Safepoint cleanup`

|      % |  Time | Count |   Mean |   Max | Parent      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 1.1ms |    89 | 12.6µs | 0.2ms | `Safepoint` |

##### `Leaving safepoint`

|      % |  Time | Count |  Mean |   Max | Parent      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.8ms |    89 | 8.6µs | 0.1ms | `Safepoint` |

##### `Concurrent Clear Claimed Marks`

|     % |  Time | Count |   Mean |    Max | Parent                  |
| ----: | ----: | ----: | -----: | -----: | ----------------------- |
| 86.6% | 0.5ms |     8 |  0.1ms |  0.1ms | `Concurrent Mark Cycle` |
| 13.4% | 0.1ms |     3 | 24.3µs | 32.0µs | `Concurrent Undo Cycle` |

##### `Concurrent Preclean`

|      % |  Time | Count |   Mean |    Max | Parent            |
| -----: | ----: | ----: | -----: | -----: | ----------------- |
| 100.0% | 0.2ms |     8 | 23.3µs | 41.0µs | `Concurrent Mark` |

### Total time

Thread spans with the most time, including child spans.

|    % |    Time | Count |   Mean |     Max | Span                                                   |
| ---: | ------: | ----: | -----: | ------: | ------------------------------------------------------ |
| 6.7% | 667.3ms |    89 |  7.5ms |  40.5ms | `Safepoint`                                            |
| 6.6% | 651.9ms |     8 | 81.5ms | 173.8ms | `Concurrent Mark`                                      |
| 6.2% | 608.7ms |     8 | 76.1ms | 172.5ms | `Concurrent Mark From Roots`                           |
| 4.6% | 452.8ms |     8 | 56.6ms |  95.4ms | `Concurrent Rebuild Remembered Sets and Scrub Regions` |
| 4.3% | 424.7ms |    89 |  4.8ms |  40.5ms | `At safepoint`                                         |
| 2.9% | 283.5ms |    71 |  4.0ms |  17.7ms | `Evacuate Collection Set`                              |
| 2.4% | 240.8ms |    89 |  2.7ms |  26.6ms | `Reaching safepoint`                                   |
| 2.3% | 229.6ms |    45 |  5.1ms |  18.5ms | `Pause Young (Normal)`                                 |
| 1.4% | 135.1ms |     8 | 16.9ms |  25.2ms | `Concurrent Scan Root Regions`                         |
| 0.7% |  72.4ms |    11 |  6.6ms |  18.4ms | `Pause Young (Concurrent Start)`                       |
| 0.7% |  67.6ms |    11 |  6.1ms |  15.6ms | `Concurrent Cleanup for Next Mark`                     |
| 0.4% |  40.4ms |     1 | 40.4ms |  40.4ms | `Pause Full`                                           |
| 0.3% |  29.4ms |     8 |  3.7ms |  10.7ms | `Pause Remark`                                         |
| 0.2% |  23.6ms |     8 |  3.0ms |   6.3ms | `Pause Young (Prepare Mixed)`                          |
| 0.2% |  22.4ms |     7 |  3.2ms |   6.8ms | `Pause Young (Mixed)`                                  |
| 0.2% |  17.0ms |     1 | 17.0ms |  17.0ms | `Phase 1: Mark live objects`                           |
| 0.1% |  14.5ms |    71 |  0.2ms |   0.9ms | `Post Evacuate Collection Set`                         |
| 0.1% |  11.4ms |    71 |  0.2ms |   1.2ms | `Pre Evacuate Collection Set`                          |
| 0.1% |   9.5ms |     1 |  9.5ms |   9.5ms | `Phase 3: Adjust pointers`                             |
| 0.1% |   5.7ms |     1 |  5.7ms |   5.7ms | `Phase 4: Compact heap`                                |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection

|     % |    Time | Count |   Mean |     Max | Span                                                   |
| ----: | ------: | ----: | -----: | ------: | ------------------------------------------------------ |
|  6.6% | 651.9ms |     8 | 81.5ms | 173.8ms | `Concurrent Mark`                                      |
|  6.2% | 608.7ms |     8 | 76.1ms | 172.5ms | `Concurrent Mark From Roots`                           |
|  4.6% | 452.8ms |     8 | 56.6ms |  95.4ms | `Concurrent Rebuild Remembered Sets and Scrub Regions` |
|  1.4% | 135.1ms |     8 | 16.9ms |  25.2ms | `Concurrent Scan Root Regions`                         |
|  0.7% |  67.6ms |    11 |  6.1ms |  15.6ms | `Concurrent Cleanup for Next Mark`                     |
| <0.1% |   0.5ms |    11 | 49.6µs |   0.1ms | `Concurrent Clear Claimed Marks`                       |
| <0.1% |   0.2ms |     8 | 23.3µs |  41.0µs | `Concurrent Preclean`                                  |

##### Garbage collection pause

|     % |    Time | Count |   Mean |    Max | Span                             |
| ----: | ------: | ----: | -----: | -----: | -------------------------------- |
|  2.9% | 283.5ms |    71 |  4.0ms | 17.7ms | `Evacuate Collection Set`        |
|  2.3% | 229.6ms |    45 |  5.1ms | 18.5ms | `Pause Young (Normal)`           |
|  0.7% |  72.4ms |    11 |  6.6ms | 18.4ms | `Pause Young (Concurrent Start)` |
|  0.4% |  40.4ms |     1 | 40.4ms | 40.4ms | `Pause Full`                     |
|  0.3% |  29.4ms |     8 |  3.7ms | 10.7ms | `Pause Remark`                   |
|  0.2% |  23.6ms |     8 |  3.0ms |  6.3ms | `Pause Young (Prepare Mixed)`    |
|  0.2% |  22.4ms |     7 |  3.2ms |  6.8ms | `Pause Young (Mixed)`            |
|  0.2% |  17.0ms |     1 | 17.0ms | 17.0ms | `Phase 1: Mark live objects`     |
|  0.1% |  14.5ms |    71 |  0.2ms |  0.9ms | `Post Evacuate Collection Set`   |
|  0.1% |  11.4ms |    71 |  0.2ms |  1.2ms | `Pre Evacuate Collection Set`    |
|  0.1% |   9.5ms |     1 |  9.5ms |  9.5ms | `Phase 3: Adjust pointers`       |
|  0.1% |   5.7ms |     1 |  5.7ms |  5.7ms | `Phase 4: Compact heap`          |
|  0.1% |   5.3ms |    71 |  0.1ms |  0.3ms | `Merge Heap Roots`               |
| <0.1% |   3.5ms |     1 |  3.5ms |  3.5ms | `Phase 5: Reset Metadata`        |
| <0.1% |   3.4ms |     1 |  3.4ms |  3.4ms | `Phase 2: Prepare compaction`    |
| <0.1% |   1.8ms |     8 |  0.2ms |  0.4ms | `Pause Cleanup`                  |

##### Other

|     % |    Time | Count |   Mean |    Max | Span                 |
| ----: | ------: | ----: | -----: | -----: | -------------------- |
|  6.7% | 667.3ms |    89 |  7.5ms | 40.5ms | `Safepoint`          |
|  4.3% | 424.7ms |    89 |  4.8ms | 40.5ms | `At safepoint`       |
|  2.4% | 240.8ms |    89 |  2.7ms | 26.6ms | `Reaching safepoint` |
| <0.1% |   1.1ms |    89 | 12.6µs |  0.2ms | `Safepoint cleanup`  |
| <0.1% |   0.8ms |    89 |  8.6µs |  0.1ms | `Leaving safepoint`  |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `Safepoint`

|     % |    Time | Count |   Mean |    Max | Attribute   | Value                    |
| ----: | ------: | ----: | -----: | -----: | ----------- | ------------------------ |
| 70.8% | 472.7ms |    60 |  7.9ms | 33.0ms | `operation` | `G1CollectForAllocation` |
| 11.0% |  73.1ms |    11 |  6.6ms | 18.4ms | `operation` | `G1TryInitiateConcMark`  |
|  6.3% |  41.8ms |     8 |  5.2ms | 13.5ms | `operation` | `G1PauseRemark`          |
|  6.1% |  40.5ms |     1 | 40.5ms | 40.5ms | `operation` | `G1CollectFull`          |
|  3.2% |  21.3ms |     8 |  2.7ms | 12.6ms | `operation` | `G1PauseCleanup`         |

##### `Pause Young (Normal)`

|      % |    Time | Count |  Mean |    Max | Attribute | Value                 |
| -----: | ------: | ----: | ----: | -----: | --------- | --------------------- |
| 100.0% | 229.6ms |    45 | 5.1ms | 18.5ms | `cause`   | `G1 Evacuation Pause` |

##### `Pause Young (Concurrent Start)`

|      % |   Time | Count |  Mean |    Max | Attribute | Value                     |
| -----: | -----: | ----: | ----: | -----: | --------- | ------------------------- |
| 100.0% | 72.4ms |    11 | 6.6ms | 18.4ms | `cause`   | `G1 Humongous Allocation` |

##### `Pause Full`

|      % |   Time | Count |   Mean |    Max | Attribute | Value         |
| -----: | -----: | ----: | -----: | -----: | --------- | ------------- |
| 100.0% | 40.4ms |     1 | 40.4ms | 40.4ms | `cause`   | `System.gc()` |

##### `Pause Young (Prepare Mixed)`

|      % |   Time | Count |  Mean |   Max | Attribute | Value                 |
| -----: | -----: | ----: | ----: | ----: | --------- | --------------------- |
| 100.0% | 23.6ms |     8 | 3.0ms | 6.3ms | `cause`   | `G1 Evacuation Pause` |

##### `Pause Young (Mixed)`

|      % |   Time | Count |  Mean |   Max | Attribute | Value                 |
| -----: | -----: | ----: | ----: | ----: | --------- | --------------------- |
| 100.0% | 22.4ms |     7 | 3.2ms | 6.8ms | `cause`   | `G1 Evacuation Pause` |

#### Attribute amounts

Attribute amounts with the largest contribution to each span's total time.

##### `Pause Young (Normal)`

|      % |    Time | Count | Attribute         |    Total |    Mean |     Max |
| -----: | ------: | ----: | ----------------- | -------: | ------: | ------: |
| 100.0% | 229.6ms |    45 | `user CPU time`   |  310.0ms |   6.9ms |  30.0ms |
| 100.0% | 229.6ms |    45 | `system CPU time` |   20.0ms |   0.4ms |  10.0ms |
| 100.0% | 229.6ms |    45 | `reclaimed`       | 6.59 GiB | 150 MiB | 187 MiB |

##### `Pause Young (Concurrent Start)`

|      % |   Time | Count | Attribute         |   Total |     Mean |    Max |
| -----: | -----: | ----: | ----------------- | ------: | -------: | -----: |
| 100.0% | 72.4ms |    11 | `user CPU time`   |  60.0ms |    5.5ms | 10.0ms |
| 100.0% | 72.4ms |    11 | `system CPU time` |  20.0ms |    1.8ms | 10.0ms |
| 100.0% | 72.4ms |    11 | `reclaimed`       | 379 MiB | 34.5 MiB | 53 MiB |

##### `Pause Full`

|      % |   Time | Count | Attribute         |   Total |    Mean |     Max |
| -----: | -----: | ----: | ----------------- | ------: | ------: | ------: |
| 100.0% | 40.4ms |     1 | `user CPU time`   | 140.0ms | 140.0ms | 140.0ms |
| 100.0% | 40.4ms |     1 | `system CPU time` |  10.0ms |  10.0ms |  10.0ms |
| 100.0% | 40.4ms |     1 | `reclaimed`       |  35 MiB |  35 MiB |  35 MiB |

##### `Pause Remark`

|      % |   Time | Count | Attribute         |   Total |     Mean |    Max |
| -----: | -----: | ----: | ----------------- | ------: | -------: | -----: |
| 100.0% | 29.4ms |     8 | `user CPU time`   |  10.0ms |    1.3ms | 10.0ms |
| 100.0% | 29.4ms |     8 | `system CPU time` |     0ms |      0ms |    0ms |
| 100.0% | 29.4ms |     8 | `reclaimed`       | 191 MiB | 23.9 MiB | 46 MiB |

##### `Pause Young (Prepare Mixed)`

|      % |   Time | Count | Attribute         |    Total |    Mean |     Max |
| -----: | -----: | ----: | ----------------- | -------: | ------: | ------: |
| 100.0% | 23.6ms |     8 | `user CPU time`   |   30.0ms |   3.8ms |  10.0ms |
| 100.0% | 23.6ms |     8 | `system CPU time` |      0ms |     0ms |     0ms |
| 100.0% | 23.6ms |     8 | `reclaimed`       | 1.38 GiB | 176 MiB | 186 MiB |

##### `Pause Young (Mixed)`

|      % |   Time | Count | Attribute         |    Total |    Mean |     Max |
| -----: | -----: | ----: | ----------------- | -------: | ------: | ------: |
| 100.0% | 22.4ms |     7 | `user CPU time`   |   30.0ms |   4.3ms |  10.0ms |
| 100.0% | 22.4ms |     7 | `system CPU time` |      0ms |     0ms |     0ms |
| 100.0% | 22.4ms |     7 | `reclaimed`       | 1.24 GiB | 181 MiB | 188 MiB |

##### `Pause Cleanup`

|      % |  Time | Count | Attribute         | Total | Mean | Max |
| -----: | ----: | ----: | ----------------- | ----: | ---: | --: |
| 100.0% | 1.8ms |     8 | `user CPU time`   |   0ms |  0ms | 0ms |
| 100.0% | 1.8ms |     8 | `system CPU time` |   0ms |  0ms | 0ms |
| 100.0% | 1.8ms |     8 | `reclaimed`       |   0 B |  0 B | 0 B |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `Concurrent Mark`

|      % |    Time | Count |   Mean |     Max | Parent                  |
| -----: | ------: | ----: | -----: | ------: | ----------------------- |
| 100.0% | 651.9ms |     8 | 81.5ms | 173.8ms | `Concurrent Mark Cycle` |

##### `Concurrent Mark From Roots`

|      % |    Time | Count |   Mean |     Max | Parent            |
| -----: | ------: | ----: | -----: | ------: | ----------------- |
| 100.0% | 608.7ms |     8 | 76.1ms | 172.5ms | `Concurrent Mark` |

##### `Concurrent Rebuild Remembered Sets and Scrub Regions`

|      % |    Time | Count |   Mean |    Max | Parent                  |
| -----: | ------: | ----: | -----: | -----: | ----------------------- |
| 100.0% | 452.8ms |     8 | 56.6ms | 95.4ms | `Concurrent Mark Cycle` |

##### `At safepoint`

|      % |    Time | Count |  Mean |    Max | Parent      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 424.7ms |    89 | 4.8ms | 40.5ms | `Safepoint` |

##### `Evacuate Collection Set`

|     % |    Time | Count |  Mean |    Max | Parent                           |
| ----: | ------: | ----: | ----: | -----: | -------------------------------- |
| 66.1% | 187.3ms |    45 | 4.2ms | 16.5ms | `Pause Young (Normal)`           |
| 22.8% |  64.7ms |    11 | 5.9ms | 17.7ms | `Pause Young (Concurrent Start)` |
|  6.0% |  17.0ms |     8 | 2.1ms |  5.1ms | `Pause Young (Prepare Mixed)`    |
|  5.1% |  14.5ms |     7 | 2.1ms |  5.3ms | `Pause Young (Mixed)`            |

##### `Reaching safepoint`

|      % |    Time | Count |  Mean |    Max | Parent      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 240.8ms |    89 | 2.7ms | 26.6ms | `Safepoint` |

##### `Pause Young (Normal)`

|      % |    Time | Count |  Mean |    Max | Parent         |
| -----: | ------: | ----: | ----: | -----: | -------------- |
| 100.0% | 229.6ms |    45 | 5.1ms | 18.5ms | `At safepoint` |

##### `Concurrent Scan Root Regions`

|      % |    Time | Count |   Mean |    Max | Parent                  |
| -----: | ------: | ----: | -----: | -----: | ----------------------- |
| 100.0% | 135.1ms |     8 | 16.9ms | 25.2ms | `Concurrent Mark Cycle` |

##### `Pause Young (Concurrent Start)`

|      % |   Time | Count |  Mean |    Max | Parent         |
| -----: | -----: | ----: | ----: | -----: | -------------- |
| 100.0% | 72.4ms |    11 | 6.6ms | 18.4ms | `At safepoint` |

##### `Concurrent Cleanup for Next Mark`

|     % |   Time | Count |   Mean |    Max | Parent                  |
| ----: | -----: | ----: | -----: | -----: | ----------------------- |
| 99.8% | 67.5ms |     8 |  8.4ms | 15.6ms | `Concurrent Mark Cycle` |
|  0.2% |  0.1ms |     3 | 36.3µs |  0.1ms | `Concurrent Undo Cycle` |

##### `Pause Full`

|      % |   Time | Count |   Mean |    Max | Parent         |
| -----: | -----: | ----: | -----: | -----: | -------------- |
| 100.0% | 40.4ms |     1 | 40.4ms | 40.4ms | `At safepoint` |

##### `Pause Remark`

|      % |   Time | Count |  Mean |    Max | Parent         |
| -----: | -----: | ----: | ----: | -----: | -------------- |
| 100.0% | 29.4ms |     8 | 3.7ms | 10.7ms | `At safepoint` |

##### `Pause Young (Prepare Mixed)`

|      % |   Time | Count |  Mean |   Max | Parent         |
| -----: | -----: | ----: | ----: | ----: | -------------- |
| 100.0% | 23.6ms |     8 | 3.0ms | 6.3ms | `At safepoint` |

##### `Pause Young (Mixed)`

|      % |   Time | Count |  Mean |   Max | Parent         |
| -----: | -----: | ----: | ----: | ----: | -------------- |
| 100.0% | 22.4ms |     7 | 3.2ms | 6.8ms | `At safepoint` |

##### `Phase 1: Mark live objects`

|      % |   Time | Count |   Mean |    Max | Parent       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 17.0ms |     1 | 17.0ms | 17.0ms | `Pause Full` |

##### `Post Evacuate Collection Set`

|     % |   Time | Count |  Mean |   Max | Parent                           |
| ----: | -----: | ----: | ----: | ----: | -------------------------------- |
| 69.4% | 10.1ms |    45 | 0.2ms | 0.9ms | `Pause Young (Normal)`           |
| 11.1% |  1.6ms |    11 | 0.1ms | 0.5ms | `Pause Young (Concurrent Start)` |
| 10.9% |  1.6ms |     7 | 0.2ms | 0.6ms | `Pause Young (Mixed)`            |
|  8.6% |  1.3ms |     8 | 0.2ms | 0.3ms | `Pause Young (Prepare Mixed)`    |

##### `Pre Evacuate Collection Set`

|     % |  Time | Count |  Mean |   Max | Parent                           |
| ----: | ----: | ----: | ----: | ----: | -------------------------------- |
| 63.7% | 7.3ms |    45 | 0.2ms | 1.2ms | `Pause Young (Normal)`           |
| 19.6% | 2.2ms |    11 | 0.2ms | 1.0ms | `Pause Young (Concurrent Start)` |
| 10.1% | 1.2ms |     7 | 0.2ms | 0.4ms | `Pause Young (Mixed)`            |
|  6.6% | 0.8ms |     8 | 0.1ms | 0.2ms | `Pause Young (Prepare Mixed)`    |

##### `Phase 3: Adjust pointers`

|      % |  Time | Count |  Mean |   Max | Parent       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 9.5ms |     1 | 9.5ms | 9.5ms | `Pause Full` |

##### `Phase 4: Compact heap`

|      % |  Time | Count |  Mean |   Max | Parent       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 5.7ms |     1 | 5.7ms | 5.7ms | `Pause Full` |

##### `Merge Heap Roots`

|     % |  Time | Count |   Mean |   Max | Parent                           |
| ----: | ----: | ----: | -----: | ----: | -------------------------------- |
| 67.1% | 3.6ms |    45 |  0.1ms | 0.3ms | `Pause Young (Normal)`           |
| 14.8% | 0.8ms |     7 |  0.1ms | 0.3ms | `Pause Young (Mixed)`            |
| 10.9% | 0.6ms |     8 |  0.1ms | 0.1ms | `Pause Young (Prepare Mixed)`    |
|  7.1% | 0.4ms |    11 | 34.5µs | 0.1ms | `Pause Young (Concurrent Start)` |

##### `Phase 5: Reset Metadata`

|      % |  Time | Count |  Mean |   Max | Parent       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 3.5ms |     1 | 3.5ms | 3.5ms | `Pause Full` |

##### `Phase 2: Prepare compaction`

|      % |  Time | Count |  Mean |   Max | Parent       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 3.4ms |     1 | 3.4ms | 3.4ms | `Pause Full` |

##### `Pause Cleanup`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 1.8ms |     8 | 0.2ms | 0.4ms | `At safepoint` |

##### `Safepoint cleanup`

|      % |  Time | Count |   Mean |   Max | Parent      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 1.1ms |    89 | 12.6µs | 0.2ms | `Safepoint` |

##### `Leaving safepoint`

|      % |  Time | Count |  Mean |   Max | Parent      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.8ms |    89 | 8.6µs | 0.1ms | `Safepoint` |

##### `Concurrent Clear Claimed Marks`

|     % |  Time | Count |   Mean |    Max | Parent                  |
| ----: | ----: | ----: | -----: | -----: | ----------------------- |
| 86.6% | 0.5ms |     8 |  0.1ms |  0.1ms | `Concurrent Mark Cycle` |
| 13.4% | 0.1ms |     3 | 24.3µs | 32.0µs | `Concurrent Undo Cycle` |

##### `Concurrent Preclean`

|      % |  Time | Count |   Mean |    Max | Parent            |
| -----: | ----: | ----: | -----: | -----: | ----------------- |
| 100.0% | 0.2ms |     8 | 23.3µs | 41.0µs | `Concurrent Mark` |

#### Children

Child spans with the largest contribution to each span's total time.

##### `Safepoint`

|     % |    Time | Count |   Mean |    Max | Child                |
| ----: | ------: | ----: | -----: | -----: | -------------------- |
| 63.6% | 424.7ms |    89 |  4.8ms | 40.5ms | `At safepoint`       |
| 36.1% | 240.8ms |    89 |  2.7ms | 26.6ms | `Reaching safepoint` |
|  0.2% |   1.1ms |    89 | 12.6µs |  0.2ms | `Safepoint cleanup`  |
|  0.1% |   0.8ms |    89 |  8.6µs |  0.1ms | `Leaving safepoint`  |

##### `Concurrent Mark`

|     % |    Time | Count |   Mean |     Max | Child                        |
| ----: | ------: | ----: | -----: | ------: | ---------------------------- |
| 93.4% | 608.7ms |     8 | 76.1ms | 172.5ms | `Concurrent Mark From Roots` |
| <0.1% |   0.2ms |     8 | 23.3µs |  41.0µs | `Concurrent Preclean`        |

##### `At safepoint`

|     % |    Time | Count |   Mean |    Max | Child                            |
| ----: | ------: | ----: | -----: | -----: | -------------------------------- |
| 54.1% | 229.6ms |    45 |  5.1ms | 18.5ms | `Pause Young (Normal)`           |
| 17.0% |  72.4ms |    11 |  6.6ms | 18.4ms | `Pause Young (Concurrent Start)` |
|  9.5% |  40.4ms |     1 | 40.4ms | 40.4ms | `Pause Full`                     |
|  6.9% |  29.4ms |     8 |  3.7ms | 10.7ms | `Pause Remark`                   |
|  5.6% |  23.6ms |     8 |  3.0ms |  6.3ms | `Pause Young (Prepare Mixed)`    |

##### `Pause Young (Normal)`

|     % |    Time | Count |  Mean |    Max | Child                          |
| ----: | ------: | ----: | ----: | -----: | ------------------------------ |
| 81.6% | 187.3ms |    45 | 4.2ms | 16.5ms | `Evacuate Collection Set`      |
|  4.4% |  10.1ms |    45 | 0.2ms |  0.9ms | `Post Evacuate Collection Set` |
|  3.2% |   7.3ms |    45 | 0.2ms |  1.2ms | `Pre Evacuate Collection Set`  |
|  1.6% |   3.6ms |    45 | 0.1ms |  0.3ms | `Merge Heap Roots`             |

##### `Pause Young (Concurrent Start)`

|     % |   Time | Count |   Mean |    Max | Child                          |
| ----: | -----: | ----: | -----: | -----: | ------------------------------ |
| 89.4% | 64.7ms |    11 |  5.9ms | 17.7ms | `Evacuate Collection Set`      |
|  3.1% |  2.2ms |    11 |  0.2ms |  1.0ms | `Pre Evacuate Collection Set`  |
|  2.2% |  1.6ms |    11 |  0.1ms |  0.5ms | `Post Evacuate Collection Set` |
|  0.5% |  0.4ms |    11 | 34.5µs |  0.1ms | `Merge Heap Roots`             |

##### `Pause Full`

|     % |   Time | Count |   Mean |    Max | Child                         |
| ----: | -----: | ----: | -----: | -----: | ----------------------------- |
| 42.1% | 17.0ms |     1 | 17.0ms | 17.0ms | `Phase 1: Mark live objects`  |
| 23.5% |  9.5ms |     1 |  9.5ms |  9.5ms | `Phase 3: Adjust pointers`    |
| 14.2% |  5.7ms |     1 |  5.7ms |  5.7ms | `Phase 4: Compact heap`       |
|  8.6% |  3.5ms |     1 |  3.5ms |  3.5ms | `Phase 5: Reset Metadata`     |
|  8.4% |  3.4ms |     1 |  3.4ms |  3.4ms | `Phase 2: Prepare compaction` |

##### `Pause Young (Prepare Mixed)`

|     % |   Time | Count |  Mean |   Max | Child                          |
| ----: | -----: | ----: | ----: | ----: | ------------------------------ |
| 71.9% | 17.0ms |     8 | 2.1ms | 5.1ms | `Evacuate Collection Set`      |
|  5.3% |  1.3ms |     8 | 0.2ms | 0.3ms | `Post Evacuate Collection Set` |
|  3.2% |  0.8ms |     8 | 0.1ms | 0.2ms | `Pre Evacuate Collection Set`  |
|  2.5% |  0.6ms |     8 | 0.1ms | 0.1ms | `Merge Heap Roots`             |

##### `Pause Young (Mixed)`

|     % |   Time | Count |  Mean |   Max | Child                          |
| ----: | -----: | ----: | ----: | ----: | ------------------------------ |
| 64.8% | 14.5ms |     7 | 2.1ms | 5.3ms | `Evacuate Collection Set`      |
|  7.1% |  1.6ms |     7 | 0.2ms | 0.6ms | `Post Evacuate Collection Set` |
|  5.1% |  1.2ms |     7 | 0.2ms | 0.4ms | `Pre Evacuate Collection Set`  |
|  3.5% |  0.8ms |     7 | 0.1ms | 0.3ms | `Merge Heap Roots`             |

#### Longest instances

Instances of each span with the most time.

##### `Safepoint`

|    % |   Time | Start | Attributes                         |
| ---: | -----: | ----: | ---------------------------------- |
| 6.1% | 40.5ms | 2.45s | `operation=G1CollectFull`          |
| 5.0% | 33.0ms | 6.18s | `operation=G1CollectForAllocation` |
| 3.6% | 24.3ms | 7.17s | `operation=G1CollectForAllocation` |
| 3.5% | 23.3ms | 8.27s | `operation=G1CollectForAllocation` |
| 2.8% | 18.7ms | 1.71s | `operation=G1CollectForAllocation` |

##### `Concurrent Mark`

|     % |    Time | Start |
| ----: | ------: | ----: |
| 26.7% | 173.8ms | 8.04s |
| 22.7% | 148.3ms | 8.54s |
| 11.0% |  71.6ms | 9.64s |
|  8.9% |  58.1ms | 5.97s |
|  8.0% |  52.3ms | 9.30s |

##### `Concurrent Mark From Roots`

|     % |    Time | Start |
| ----: | ------: | ----: |
| 28.3% | 172.5ms | 8.04s |
| 24.2% | 147.2ms | 8.54s |
|  9.5% |  57.8ms | 9.64s |
|  8.3% |  50.6ms | 9.30s |
|  8.0% |  48.4ms | 7.85s |

##### `Concurrent Rebuild Remembered Sets and Scrub Regions`

|     % |   Time | Start |
| ----: | -----: | ----: |
| 21.1% | 95.4ms | 9.36s |
| 19.3% | 87.2ms | 6.03s |
| 18.4% | 83.2ms | 8.21s |
| 12.6% | 57.0ms | 4.47s |
| 10.1% | 45.8ms | 9.71s |

##### `At safepoint`

|    % |   Time | Start |
| ---: | -----: | ----: |
| 9.5% | 40.5ms | 2.45s |
| 4.4% | 18.5ms | 2.37s |
| 4.3% | 18.4ms | 8.95s |
| 4.3% | 18.1ms | 5.94s |
| 4.1% | 17.3ms | 7.18s |

##### `Evacuate Collection Set`

|    % |   Time |
| ---: | -----: |
| 6.2% | 17.7ms |
| 6.1% | 17.4ms |
| 5.8% | 16.5ms |
| 5.5% | 15.7ms |
| 5.4% | 15.4ms |

##### `Reaching safepoint`

|     % |   Time | Start |
| ----: | -----: | ----: |
| 11.1% | 26.6ms | 6.18s |
|  7.4% | 17.7ms | 1.02s |
|  5.5% | 13.1ms | 8.16s |
|  5.0% | 12.1ms | 6.12s |
|  4.9% | 11.7ms | 5.02s |

##### `Pause Young (Normal)`

|    % |   Time | Start | Attributes                                                                                |
| ---: | -----: | ----: | ----------------------------------------------------------------------------------------- |
| 8.0% | 18.5ms | 2.37s | `user CPU time=30.0ms, system CPU time=0ms, cause=G1 Evacuation Pause, reclaimed=24 MiB`  |
| 7.5% | 17.2ms | 7.18s | `user CPU time=0ms, system CPU time=0ms, cause=G1 Evacuation Pause, reclaimed=164 MiB`    |
| 7.4% | 17.0ms | 8.28s | `user CPU time=10.0ms, system CPU time=0ms, cause=G1 Evacuation Pause, reclaimed=187 MiB` |
| 6.0% | 13.8ms | 2.21s | `user CPU time=10.0ms, system CPU time=0ms, cause=G1 Evacuation Pause, reclaimed=26 MiB`  |
| 5.5% | 12.7ms | 6.88s | `user CPU time=10.0ms, system CPU time=0ms, cause=G1 Evacuation Pause, reclaimed=172 MiB` |

##### `Concurrent Scan Root Regions`

|     % |   Time | Start |
| ----: | -----: | ----: |
| 18.7% | 25.2ms | 8.51s |
| 17.0% | 22.9ms | 9.61s |
| 14.8% | 20.0ms | 9.28s |
| 13.6% | 18.4ms | 8.02s |
| 10.3% | 13.9ms | 4.41s |

##### `Pause Young (Concurrent Start)`

|     % |   Time | Start | Attributes                                                                                      |
| ----: | -----: | ----: | ----------------------------------------------------------------------------------------------- |
| 25.4% | 18.4ms | 8.95s | `user CPU time=10.0ms, system CPU time=0ms, cause=G1 Humongous Allocation, reclaimed=26 MiB`    |
| 24.9% | 18.1ms | 5.94s | `user CPU time=10.0ms, system CPU time=0ms, cause=G1 Humongous Allocation, reclaimed=50 MiB`    |
| 16.2% | 11.7ms | 9.60s | `user CPU time=0ms, system CPU time=0ms, cause=G1 Humongous Allocation, reclaimed=42 MiB`       |
|  9.0% |  6.5ms | 5.91s | `user CPU time=10.0ms, system CPU time=10.0ms, cause=G1 Humongous Allocation, reclaimed=10 MiB` |
|  8.2% |  6.0ms | 7.77s | `user CPU time=0ms, system CPU time=0ms, cause=G1 Humongous Allocation, reclaimed=53 MiB`       |

##### `Concurrent Cleanup for Next Mark`

|     % |   Time | Start |
| ----: | -----: | ----: |
| 23.1% | 15.6ms | 6.13s |
| 21.9% | 14.8ms | 4.53s |
| 18.8% | 12.7ms | 8.30s |
| 13.4% |  9.1ms | 7.91s |
|  9.7% |  6.5ms | 9.45s |

##### `Pause Full`

|      % |   Time | Start | Attributes                                                                           |
| -----: | -----: | ----: | ------------------------------------------------------------------------------------ |
| 100.0% | 40.4ms | 2.45s | `user CPU time=140.0ms, system CPU time=10.0ms, cause=System.gc(), reclaimed=35 MiB` |

##### `Pause Remark`

|     % |   Time | Start | Attributes                                                    |
| ----: | -----: | ----: | ------------------------------------------------------------- |
| 36.5% | 10.7ms | 9.70s | `user CPU time=0ms, system CPU time=0ms, reclaimed=12 MiB`    |
| 36.5% | 10.7ms | 6.02s | `user CPU time=10.0ms, system CPU time=0ms, reclaimed=45 MiB` |
| 11.7% |  3.4ms | 9.03s | `user CPU time=0ms, system CPU time=0ms, reclaimed=12 MiB`    |
|  4.1% |  1.2ms | 9.35s | `user CPU time=0ms, system CPU time=0ms, reclaimed=8 MiB`     |
|  3.7% |  1.1ms | 8.21s | `user CPU time=0ms, system CPU time=0ms, reclaimed=7 MiB`     |

##### `Pause Young (Prepare Mixed)`

|     % |  Time | Start | Attributes                                                                                |
| ----: | ----: | ----: | ----------------------------------------------------------------------------------------- |
| 26.6% | 6.3ms | 6.20s | `user CPU time=10.0ms, system CPU time=0ms, cause=G1 Evacuation Pause, reclaimed=175 MiB` |
| 22.4% | 5.3ms | 8.75s | `user CPU time=10.0ms, system CPU time=0ms, cause=G1 Evacuation Pause, reclaimed=185 MiB` |
| 15.1% | 3.6ms | 7.94s | `user CPU time=0ms, system CPU time=0ms, cause=G1 Evacuation Pause, reclaimed=144 MiB`    |
| 12.7% | 3.0ms | 4.63s | `user CPU time=10.0ms, system CPU time=0ms, cause=G1 Evacuation Pause, reclaimed=176 MiB` |
|  6.4% | 1.5ms | 9.17s | `user CPU time=0ms, system CPU time=0ms, cause=G1 Evacuation Pause, reclaimed=180 MiB`    |

##### `Pause Young (Mixed)`

|     % |  Time | Start | Attributes                                                                                |
| ----: | ----: | ----: | ----------------------------------------------------------------------------------------- |
| 30.4% | 6.8ms | 8.94s | `user CPU time=10.0ms, system CPU time=0ms, cause=G1 Evacuation Pause, reclaimed=187 MiB` |
| 26.9% | 6.0ms | 8.01s | `user CPU time=10.0ms, system CPU time=0ms, cause=G1 Evacuation Pause, reclaimed=175 MiB` |
| 15.2% | 3.4ms | 9.59s | `user CPU time=0ms, system CPU time=0ms, cause=G1 Evacuation Pause, reclaimed=181 MiB`    |
|  9.0% | 2.0ms | 9.27s | `user CPU time=10.0ms, system CPU time=0ms, cause=G1 Evacuation Pause, reclaimed=180 MiB` |
|  7.6% | 1.7ms | 4.76s | `user CPU time=0ms, system CPU time=0ms, cause=G1 Evacuation Pause, reclaimed=177 MiB`    |

##### `Phase 1: Mark live objects`

|      % |   Time | Start |
| -----: | -----: | ----: |
| 100.0% | 17.0ms | 2.44s |

##### `Post Evacuate Collection Set`

|    % |  Time |
| ---: | ----: |
| 5.9% | 0.9ms |
| 5.7% | 0.8ms |
| 4.6% | 0.7ms |
| 4.1% | 0.6ms |
| 3.7% | 0.5ms |

##### `Pre Evacuate Collection Set`

|     % |  Time |
| ----: | ----: |
| 10.7% | 1.2ms |
|  9.2% | 1.1ms |
|  9.1% | 1.0ms |
|  3.1% | 0.4ms |
|  3.0% | 0.3ms |

##### `Phase 3: Adjust pointers`

|      % |  Time | Start |
| -----: | ----: | ----: |
| 100.0% | 9.5ms | 2.47s |

##### `Phase 4: Compact heap`

|      % |  Time | Start |
| -----: | ----: | ----: |
| 100.0% | 5.7ms | 2.48s |

##### `Merge Heap Roots`

|    % |  Time |
| ---: | ----: |
| 5.1% | 0.3ms |
| 4.9% | 0.3ms |
| 4.1% | 0.2ms |
| 3.2% | 0.2ms |
| 3.2% | 0.2ms |

##### `Phase 5: Reset Metadata`

|      % |  Time | Start |
| -----: | ----: | ----: |
| 100.0% | 3.5ms | 2.48s |

##### `Phase 2: Prepare compaction`

|      % |  Time | Start |
| -----: | ----: | ----: |
| 100.0% | 3.4ms | 2.46s |

##### `Pause Cleanup`

|     % |  Time | Start | Attributes                                              |
| ----: | ----: | ----: | ------------------------------------------------------- |
| 24.7% | 0.4ms | 6.13s | `user CPU time=0ms, system CPU time=0ms, reclaimed=0 B` |
| 21.5% | 0.4ms | 9.07s | `user CPU time=0ms, system CPU time=0ms, reclaimed=0 B` |
| 17.9% | 0.3ms | 7.91s | `user CPU time=0ms, system CPU time=0ms, reclaimed=0 B` |
|  8.5% | 0.2ms | 8.73s | `user CPU time=0ms, system CPU time=0ms, reclaimed=0 B` |
|  8.4% | 0.1ms | 4.53s | `user CPU time=0ms, system CPU time=0ms, reclaimed=0 B` |

##### `Safepoint cleanup`

|     % |   Time | Start |
| ----: | -----: | ----: |
| 13.4% |  0.2ms | 1.72s |
| 12.3% |  0.1ms | 1.04s |
|  7.8% |  0.1ms | 2.62s |
|  3.5% | 39.2µs | 2.21s |
|  2.4% | 27.3µs | 2.86s |

##### `Leaving safepoint`

|    % |   Time | Start |
| ---: | -----: | ----: |
| 7.1% |  0.1ms | 7.91s |
| 4.8% | 36.4µs | 2.63s |
| 3.9% | 29.9µs | 9.59s |
| 3.1% | 24.0µs | 8.94s |
| 3.1% | 23.6µs | 3.48s |

##### `Concurrent Clear Claimed Marks`

|     % |   Time | Start |
| ----: | -----: | ----: |
| 26.2% |  0.1ms | 8.30s |
| 16.7% |  0.1ms | 7.91s |
| 10.8% |  0.1ms | 8.73s |
|  9.0% | 49.0µs | 6.13s |
|  7.3% | 40.0µs | 9.07s |

##### `Concurrent Preclean`

|     % |   Time | Start |
| ----: | -----: | ----: |
| 22.0% | 41.0µs | 9.69s |
| 14.0% | 26.0µs | 8.69s |
| 13.4% | 25.0µs | 4.47s |
| 13.4% | 25.0µs | 9.35s |
| 12.4% | 23.0µs | 8.21s |

### Count

Thread spans with the most occurrences recorded.

|     % | Count | Span                                                   |
| ----: | ----: | ------------------------------------------------------ |
| 10.1% |    89 | `Safepoint`                                            |
| 10.1% |    89 | `Reaching safepoint`                                   |
| 10.1% |    89 | `Safepoint cleanup`                                    |
| 10.1% |    89 | `At safepoint`                                         |
| 10.1% |    89 | `Leaving safepoint`                                    |
|  8.0% |    71 | `Pre Evacuate Collection Set`                          |
|  8.0% |    71 | `Merge Heap Roots`                                     |
|  8.0% |    71 | `Evacuate Collection Set`                              |
|  8.0% |    71 | `Post Evacuate Collection Set`                         |
|  5.1% |    45 | `Pause Young (Normal)`                                 |
|  1.2% |    11 | `Concurrent Clear Claimed Marks`                       |
|  1.2% |    11 | `Concurrent Cleanup for Next Mark`                     |
|  1.2% |    11 | `Pause Young (Concurrent Start)`                       |
|  0.9% |     8 | `Concurrent Scan Root Regions`                         |
|  0.9% |     8 | `Concurrent Mark`                                      |
|  0.9% |     8 | `Concurrent Mark From Roots`                           |
|  0.9% |     8 | `Concurrent Preclean`                                  |
|  0.9% |     8 | `Concurrent Rebuild Remembered Sets and Scrub Regions` |
|  0.9% |     8 | `Pause Remark`                                         |
|  0.9% |     8 | `Pause Cleanup`                                        |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection

|    % | Count | Span                                                   |
| ---: | ----: | ------------------------------------------------------ |
| 1.2% |    11 | `Concurrent Clear Claimed Marks`                       |
| 1.2% |    11 | `Concurrent Cleanup for Next Mark`                     |
| 0.9% |     8 | `Concurrent Scan Root Regions`                         |
| 0.9% |     8 | `Concurrent Mark`                                      |
| 0.9% |     8 | `Concurrent Mark From Roots`                           |
| 0.9% |     8 | `Concurrent Preclean`                                  |
| 0.9% |     8 | `Concurrent Rebuild Remembered Sets and Scrub Regions` |

##### Garbage collection pause

|    % | Count | Span                             |
| ---: | ----: | -------------------------------- |
| 8.0% |    71 | `Pre Evacuate Collection Set`    |
| 8.0% |    71 | `Merge Heap Roots`               |
| 8.0% |    71 | `Evacuate Collection Set`        |
| 8.0% |    71 | `Post Evacuate Collection Set`   |
| 5.1% |    45 | `Pause Young (Normal)`           |
| 1.2% |    11 | `Pause Young (Concurrent Start)` |
| 0.9% |     8 | `Pause Remark`                   |
| 0.9% |     8 | `Pause Cleanup`                  |
| 0.9% |     8 | `Pause Young (Prepare Mixed)`    |
| 0.8% |     7 | `Pause Young (Mixed)`            |
| 0.1% |     1 | `Pause Full`                     |
| 0.1% |     1 | `Phase 1: Mark live objects`     |
| 0.1% |     1 | `Phase 2: Prepare compaction`    |
| 0.1% |     1 | `Phase 3: Adjust pointers`       |
| 0.1% |     1 | `Phase 4: Compact heap`          |
| 0.1% |     1 | `Phase 5: Reset Metadata`        |

##### Other

|     % | Count | Span                 |
| ----: | ----: | -------------------- |
| 10.1% |    89 | `Safepoint`          |
| 10.1% |    89 | `Reaching safepoint` |
| 10.1% |    89 | `Safepoint cleanup`  |
| 10.1% |    89 | `At safepoint`       |
| 10.1% |    89 | `Leaving safepoint`  |

## Longest async spans

Spans of operations that stay pending while threads do other work. Async spans overlap one another, so their times can sum to more than the trace's duration.

### Elapsed time

Async spans with the most time elapsed from start to end.

|  Time | Count |    Mean |     Max | Span                    |
| ----: | ----: | ------: | ------: | ----------------------- |
| 1.34s |     8 | 167.7ms | 288.7ms | `Concurrent Mark Cycle` |
| 0.4ms |     3 |   0.1ms |   0.2ms | `Concurrent Undo Cycle` |

#### Children

Child spans with the largest contribution to each span's elapsed time.

##### `Concurrent Mark Cycle`

|     % |    Time | Count |   Mean |     Max | Child                                                  |
| ----: | ------: | ----: | -----: | ------: | ------------------------------------------------------ |
| 48.6% | 651.9ms |     8 | 81.5ms | 173.8ms | `Concurrent Mark`                                      |
| 33.7% | 452.8ms |     8 | 56.6ms |  95.4ms | `Concurrent Rebuild Remembered Sets and Scrub Regions` |
| 10.1% | 135.1ms |     8 | 16.9ms |  25.2ms | `Concurrent Scan Root Regions`                         |
|  5.0% |  67.5ms |     8 |  8.4ms |  15.6ms | `Concurrent Cleanup for Next Mark`                     |
| <0.1% |   0.5ms |     8 |  0.1ms |   0.1ms | `Concurrent Clear Claimed Marks`                       |

##### `Concurrent Undo Cycle`

|     % |  Time | Count |   Mean |    Max | Child                              |
| ----: | ----: | ----: | -----: | -----: | ---------------------------------- |
| 28.8% | 0.1ms |     3 | 36.3µs |  0.1ms | `Concurrent Cleanup for Next Mark` |
| 19.3% | 0.1ms |     3 | 24.3µs | 32.0µs | `Concurrent Clear Claimed Marks`   |

#### Longest instances

Instances of each span with the most time.

##### `Concurrent Mark Cycle`

|     % |    Time | Start |
| ----: | ------: | ----: |
| 21.5% | 288.7ms | 8.02s |
| 16.1% | 215.7ms | 8.51s |
| 14.2% | 190.6ms | 5.96s |
| 13.2% | 177.2ms | 9.28s |
| 10.9% | 146.6ms | 9.61s |

##### `Concurrent Undo Cycle`

|     % |  Time | Start |
| ----: | ----: | ----: |
| 55.7% | 0.2ms | 5.91s |
| 26.9% | 0.1ms | 7.78s |
| 17.4% | 0.1ms | 4.39s |

### Count

Async spans with the most occurrences recorded.

|     % | Count | Span                    |
| ----: | ----: | ----------------------- |
| 72.7% |     8 | `Concurrent Mark Cycle` |
| 27.3% |     3 | `Concurrent Undo Cycle` |

## Gauges

Gauges with the most readings. Means are weighted by how long each level lasted.

| Gauge                             | Readings |               Min |     Mean |               Max |    First |     Last | Trend                  |
| --------------------------------- | -------: | ----------------: | -------: | ----------------: | -------: | -------: | ---------------------- |
| `Heap used before collection`     |       88 |   24 MiB at 1.72s |  220 MiB |  291 MiB at 8.64s |   24 MiB |  274 MiB | `···▁▃▇██████▇███████` |
| `Heap used after collection`      |       88 |    4 MiB at 1.73s |  103 MiB |  250 MiB at 8.73s |    4 MiB |   93 MiB | `···▁▃▃▄▄▅▆▄▅▅▄▄▆▅█▆█` |
| `Heap capacity after collection`  |       88 |  297 MiB at 2.49s |  309 MiB |  400 MiB at 1.73s |  400 MiB |  304 MiB | `···██▁▁▁▁▁▁▁▁▁▁▁▂▂▂▁` |
| `Metaspace used after collection` |       72 | 8.54 MiB at 1.73s | 12.2 MiB | 12.4 MiB at 8.41s | 8.54 MiB | 12.4 MiB | `···▁████████████████` |
