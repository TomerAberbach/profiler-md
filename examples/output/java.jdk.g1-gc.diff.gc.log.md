# Trace diff

Recorded 973 → 895 events (-78, -8.0%) over 8.00s → 9.89s (+1.895s, +23.7%).

| Category                 |  Change |     Delta |             % |              Time |     Count |
| ------------------------ | ------: | --------: | ------------: | ----------------: | --------: |
| Garbage collection       |  +10.4% | +123.32ms | 14.8% → 13.2% |     1.18s → 1.31s |   97 → 73 |
| Garbage collection pause |   +7.7% |  +29.86ms |   4.9% → 4.2% | 389.7ms → 419.5ms | 396 → 377 |
| Other                    | +106.9% | +128.04ms |   1.5% → 2.5% | 119.8ms → 247.8ms | 480 → 445 |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

#### Regressions

Thread spans with the largest increase in time, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |           % |              Time |   Count |            Mean |             Max | Span                                                   |
| ------: | --------: | ----------: | ----------------: | ------: | --------------: | --------------: | ------------------------------------------------------ |
|  +97.1% | +223.08ms | 2.9% → 4.6% | 229.7ms → 452.8ms |  10 → 8 | 23.0ms → 56.6ms | 53.4ms → 95.4ms | `Concurrent Rebuild Remembered Sets and Scrub Regions` |
| +115.9% | +129.27ms | 1.4% → 2.4% | 111.5ms → 240.8ms | 96 → 89 |   1.2ms → 2.7ms | 60.8ms → 26.6ms | `Reaching safepoint`                                   |
|  +18.0% |  +43.30ms | 3.0% → 2.9% | 240.2ms → 283.5ms | 74 → 71 |   3.2ms → 4.0ms | 16.4ms → 17.7ms | `Evacuate Collection Set`                              |
| +184.6% |  +27.92ms | 0.2% → 0.4% |   15.1ms → 43.0ms |  11 → 8 |   1.4ms → 5.4ms |  3.9ms → 13.8ms | `Concurrent Mark`                                      |
| +222.3% |  +20.26ms | 0.1% → 0.3% |    9.1ms → 29.4ms |  10 → 8 |   0.9ms → 3.7ms |  1.8ms → 10.7ms | `Pause Remark`                                         |
|  +39.9% |  +19.27ms | 0.6% → 0.7% |   48.3ms → 67.6ms | 14 → 11 |   3.5ms → 6.1ms | 11.9ms → 15.6ms | `Concurrent Cleanup for Next Mark`                     |
|  +60.5% |   +1.53ms |       <0.1% |     2.5ms → 4.1ms |       8 |   0.3ms → 0.5ms |   0.6ms → 1.7ms | `Pause Young (Prepare Mixed)`                          |
|   +7.0% |   +1.39ms |        0.2% |   20.0ms → 21.4ms | 43 → 45 |           0.5ms |   1.9ms → 2.9ms | `Pause Young (Normal)`                                 |
|  +14.0% |   +0.43ms |       <0.1% |     3.1ms → 3.5ms |       1 |   3.1ms → 3.5ms |   3.1ms → 3.5ms | `Phase 5: Reset Metadata`                              |
|   +3.2% |   +0.29ms |        0.1% |     9.2ms → 9.5ms |       1 |   9.2ms → 9.5ms |   9.2ms → 9.5ms | `Phase 3: Adjust pointers`                             |
|   +7.6% |   +0.24ms |       <0.1% |     3.2ms → 3.4ms |       1 |   3.2ms → 3.4ms |   3.2ms → 3.4ms | `Phase 2: Prepare compaction`                          |
|   +8.3% |   +0.14ms |       <0.1% |     1.6ms → 1.8ms |  10 → 8 |           0.2ms |   0.3ms → 0.4ms | `Pause Cleanup`                                        |
|  +11.4% |   +0.06ms |       <0.1% |             0.5ms | 14 → 11 | 35.0µs → 49.6µs |           0.1ms | `Concurrent Clear Claimed Marks`                       |
|   +2.0% |  +21.76µs |       <0.1% |             1.1ms | 96 → 89 | 11.5µs → 12.6µs |   0.1ms → 0.2ms | `Safepoint cleanup`                                    |

##### Garbage collection

|  Change |     Delta |           % |              Time |   Count |            Mean |             Max | Span                                                   |
| ------: | --------: | ----------: | ----------------: | ------: | --------------: | --------------: | ------------------------------------------------------ |
|  +97.1% | +223.08ms | 2.9% → 4.6% | 229.7ms → 452.8ms |  10 → 8 | 23.0ms → 56.6ms | 53.4ms → 95.4ms | `Concurrent Rebuild Remembered Sets and Scrub Regions` |
| +184.6% |  +27.92ms | 0.2% → 0.4% |   15.1ms → 43.0ms |  11 → 8 |   1.4ms → 5.4ms |  3.9ms → 13.8ms | `Concurrent Mark`                                      |
|  +39.9% |  +19.27ms | 0.6% → 0.7% |   48.3ms → 67.6ms | 14 → 11 |   3.5ms → 6.1ms | 11.9ms → 15.6ms | `Concurrent Cleanup for Next Mark`                     |
|  +11.4% |   +0.06ms |       <0.1% |             0.5ms | 14 → 11 | 35.0µs → 49.6µs |           0.1ms | `Concurrent Clear Claimed Marks`                       |

##### Garbage collection pause

|  Change |    Delta |           % |              Time |   Count |          Mean |             Max | Span                          |
| ------: | -------: | ----------: | ----------------: | ------: | ------------: | --------------: | ----------------------------- |
|  +18.0% | +43.30ms | 3.0% → 2.9% | 240.2ms → 283.5ms | 74 → 71 | 3.2ms → 4.0ms | 16.4ms → 17.7ms | `Evacuate Collection Set`     |
| +222.3% | +20.26ms | 0.1% → 0.3% |    9.1ms → 29.4ms |  10 → 8 | 0.9ms → 3.7ms |  1.8ms → 10.7ms | `Pause Remark`                |
|  +60.5% |  +1.53ms |       <0.1% |     2.5ms → 4.1ms |       8 | 0.3ms → 0.5ms |   0.6ms → 1.7ms | `Pause Young (Prepare Mixed)` |
|   +7.0% |  +1.39ms |        0.2% |   20.0ms → 21.4ms | 43 → 45 |         0.5ms |   1.9ms → 2.9ms | `Pause Young (Normal)`        |
|  +14.0% |  +0.43ms |       <0.1% |     3.1ms → 3.5ms |       1 | 3.1ms → 3.5ms |   3.1ms → 3.5ms | `Phase 5: Reset Metadata`     |
|   +3.2% |  +0.29ms |        0.1% |     9.2ms → 9.5ms |       1 | 9.2ms → 9.5ms |   9.2ms → 9.5ms | `Phase 3: Adjust pointers`    |
|   +7.6% |  +0.24ms |       <0.1% |     3.2ms → 3.4ms |       1 | 3.2ms → 3.4ms |   3.2ms → 3.4ms | `Phase 2: Prepare compaction` |
|   +8.3% |  +0.14ms |       <0.1% |     1.6ms → 1.8ms |  10 → 8 |         0.2ms |   0.3ms → 0.4ms | `Pause Cleanup`               |

##### Other

|  Change |     Delta |           % |              Time |   Count |            Mean |             Max | Span                 |
| ------: | --------: | ----------: | ----------------: | ------: | --------------: | --------------: | -------------------- |
| +115.9% | +129.27ms | 1.4% → 2.4% | 111.5ms → 240.8ms | 96 → 89 |   1.2ms → 2.7ms | 60.8ms → 26.6ms | `Reaching safepoint` |
|   +2.0% |  +21.76µs |       <0.1% |             1.1ms | 96 → 89 | 11.5µs → 12.6µs |   0.1ms → 0.2ms | `Safepoint cleanup`  |

#### Improvements

Thread spans with the largest decrease in time, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

| Change |    Delta |            % |              Time |   Count |            Mean |               Max | Span                             |
| -----: | -------: | -----------: | ----------------: | ------: | --------------: | ----------------: | -------------------------------- |
| -11.4% | -77.98ms |  8.6% → 6.2% | 686.6ms → 608.7ms |  11 → 8 | 62.4ms → 76.1ms | 120.6ms → 172.5ms | `Concurrent Mark From Roots`     |
| -33.8% | -68.99ms |  2.6% → 1.4% | 204.1ms → 135.1ms |  11 → 8 | 18.6ms → 16.9ms |   31.1ms → 25.2ms | `Concurrent Scan Root Regions`   |
| -41.8% | -10.42ms |  0.3% → 0.1% |   24.9ms → 14.5ms | 74 → 71 |   0.3ms → 0.2ms |     3.4ms → 0.9ms | `Post Evacuate Collection Set`   |
| -41.5% |  -8.13ms |  0.2% → 0.1% |   19.6ms → 11.4ms | 74 → 71 |   0.3ms → 0.2ms |     5.3ms → 1.2ms | `Pre Evacuate Collection Set`    |
| -30.5% |  -7.46ms |  0.3% → 0.2% |   24.5ms → 17.0ms |       1 | 24.5ms → 17.0ms |   24.5ms → 17.0ms | `Phase 1: Mark live objects`     |
| -47.6% |  -5.21ms |         0.1% |    11.0ms → 5.7ms |       1 |  11.0ms → 5.7ms |    11.0ms → 5.7ms | `Phase 4: Compact heap`          |
| -41.5% |  -3.10ms | 0.1% → <0.1% |     7.5ms → 4.4ms |   8 → 7 |   0.9ms → 0.6ms |     3.9ms → 2.7ms | `Pause Young (Mixed)`            |
| -33.2% |  -1.70ms | 0.1% → <0.1% |     5.1ms → 3.4ms | 15 → 11 |           0.3ms |     0.7ms → 0.5ms | `Pause Young (Concurrent Start)` |
| -22.4% |  -1.54ms |         0.1% |     6.9ms → 5.3ms | 74 → 71 |           0.1ms |             0.3ms | `Merge Heap Roots`               |
| -13.4% |  -0.79ms |         0.1% |     5.9ms → 5.1ms | 96 → 89 |           0.1ms |             0.4ms | `At safepoint`                   |
| -37.5% |  -0.46ms |        <0.1% |     1.2ms → 0.8ms | 96 → 89 |  12.7µs → 8.6µs |     0.3ms → 0.1ms | `Leaving safepoint`              |
| -10.9% |  -0.15ms |        <0.1% |     1.4ms → 1.3ms |       1 |   1.4ms → 1.3ms |     1.4ms → 1.3ms | `Pause Full`                     |
| -19.1% | -44.00µs |        <0.1% |             0.2ms |  10 → 8 | 23.0µs → 23.3µs |   28.0µs → 41.0µs | `Concurrent Preclean`            |

##### Garbage collection

| Change |    Delta |           % |              Time |  Count |            Mean |               Max | Span                           |
| -----: | -------: | ----------: | ----------------: | -----: | --------------: | ----------------: | ------------------------------ |
| -11.4% | -77.98ms | 8.6% → 6.2% | 686.6ms → 608.7ms | 11 → 8 | 62.4ms → 76.1ms | 120.6ms → 172.5ms | `Concurrent Mark From Roots`   |
| -33.8% | -68.99ms | 2.6% → 1.4% | 204.1ms → 135.1ms | 11 → 8 | 18.6ms → 16.9ms |   31.1ms → 25.2ms | `Concurrent Scan Root Regions` |
| -19.1% | -44.00µs |       <0.1% |             0.2ms | 10 → 8 | 23.0µs → 23.3µs |   28.0µs → 41.0µs | `Concurrent Preclean`          |

##### Garbage collection pause

| Change |    Delta |            % |            Time |   Count |            Mean |             Max | Span                             |
| -----: | -------: | -----------: | --------------: | ------: | --------------: | --------------: | -------------------------------- |
| -41.8% | -10.42ms |  0.3% → 0.1% | 24.9ms → 14.5ms | 74 → 71 |   0.3ms → 0.2ms |   3.4ms → 0.9ms | `Post Evacuate Collection Set`   |
| -41.5% |  -8.13ms |  0.2% → 0.1% | 19.6ms → 11.4ms | 74 → 71 |   0.3ms → 0.2ms |   5.3ms → 1.2ms | `Pre Evacuate Collection Set`    |
| -30.5% |  -7.46ms |  0.3% → 0.2% | 24.5ms → 17.0ms |       1 | 24.5ms → 17.0ms | 24.5ms → 17.0ms | `Phase 1: Mark live objects`     |
| -47.6% |  -5.21ms |         0.1% |  11.0ms → 5.7ms |       1 |  11.0ms → 5.7ms |  11.0ms → 5.7ms | `Phase 4: Compact heap`          |
| -41.5% |  -3.10ms | 0.1% → <0.1% |   7.5ms → 4.4ms |   8 → 7 |   0.9ms → 0.6ms |   3.9ms → 2.7ms | `Pause Young (Mixed)`            |
| -33.2% |  -1.70ms | 0.1% → <0.1% |   5.1ms → 3.4ms | 15 → 11 |           0.3ms |   0.7ms → 0.5ms | `Pause Young (Concurrent Start)` |
| -22.4% |  -1.54ms |         0.1% |   6.9ms → 5.3ms | 74 → 71 |           0.1ms |           0.3ms | `Merge Heap Roots`               |
| -10.9% |  -0.15ms |        <0.1% |   1.4ms → 1.3ms |       1 |   1.4ms → 1.3ms |   1.4ms → 1.3ms | `Pause Full`                     |

##### Other

| Change |   Delta |     % |          Time |   Count |           Mean |           Max | Span                |
| -----: | ------: | ----: | ------------: | ------: | -------------: | ------------: | ------------------- |
| -13.4% | -0.79ms |  0.1% | 5.9ms → 5.1ms | 96 → 89 |          0.1ms |         0.4ms | `At safepoint`      |
| -37.5% | -0.46ms | <0.1% | 1.2ms → 0.8ms | 96 → 89 | 12.7µs → 8.6µs | 0.3ms → 0.1ms | `Leaving safepoint` |

#### Parents

Parent spans with the largest change in contribution to each span's self time.

##### `Concurrent Rebuild Remembered Sets and Scrub Regions`

| Change |     Delta |      % |              Time |  Count |            Mean |             Max | Parent                  |
| -----: | --------: | -----: | ----------------: | -----: | --------------: | --------------: | ----------------------- |
| +97.1% | +223.08ms | 100.0% | 229.7ms → 452.8ms | 10 → 8 | 23.0ms → 56.6ms | 53.4ms → 95.4ms | `Concurrent Mark Cycle` |

##### `Reaching safepoint`

|  Change |     Delta |      % |              Time |   Count |          Mean |             Max | Parent      |
| ------: | --------: | -----: | ----------------: | ------: | ------------: | --------------: | ----------- |
| +115.9% | +129.27ms | 100.0% | 111.5ms → 240.8ms | 96 → 89 | 1.2ms → 2.7ms | 60.8ms → 26.6ms | `Safepoint` |

##### `Evacuate Collection Set`

|  Change |    Delta |             % |              Time |   Count |          Mean |             Max | Parent                           |
| ------: | -------: | ------------: | ----------------: | ------: | ------------: | --------------: | -------------------------------- |
| +118.5% | +35.10ms | 12.3% → 22.8% |   29.6ms → 64.7ms | 15 → 11 | 2.0ms → 5.9ms |  7.1ms → 17.7ms | `Pause Young (Concurrent Start)` |
|   +6.2% | +10.91ms | 73.4% → 66.1% | 176.4ms → 187.3ms | 43 → 45 | 4.1ms → 4.2ms | 16.4ms → 16.5ms | `Pause Young (Normal)`           |
|  -16.0% |  -2.76ms |   7.2% → 5.1% |   17.3ms → 14.5ms |   8 → 7 | 2.2ms → 2.1ms |   3.4ms → 5.3ms | `Pause Young (Mixed)`            |
|   +0.3% |  +0.05ms |   7.1% → 6.0% |   16.9ms → 17.0ms |       8 |         2.1ms |   4.7ms → 5.1ms | `Pause Young (Prepare Mixed)`    |

##### `Concurrent Mark`

|  Change |    Delta |      % |            Time |  Count |          Mean |            Max | Parent                  |
| ------: | -------: | -----: | --------------: | -----: | ------------: | -------------: | ----------------------- |
| +184.6% | +27.92ms | 100.0% | 15.1ms → 43.0ms | 11 → 8 | 1.4ms → 5.4ms | 3.9ms → 13.8ms | `Concurrent Mark Cycle` |

##### `Pause Remark`

|  Change |    Delta |      % |           Time |  Count |          Mean |            Max | Parent         |
| ------: | -------: | -----: | -------------: | -----: | ------------: | -------------: | -------------- |
| +222.3% | +20.26ms | 100.0% | 9.1ms → 29.4ms | 10 → 8 | 0.9ms → 3.7ms | 1.8ms → 10.7ms | `At safepoint` |

##### `Concurrent Cleanup for Next Mark`

| Change |    Delta |             % |            Time |  Count |           Mean |             Max | Parent                  |
| -----: | -------: | ------------: | --------------: | -----: | -------------: | --------------: | ----------------------- |
| +40.9% | +19.58ms | 99.1% → 99.8% | 47.9ms → 67.5ms | 10 → 8 |  4.8ms → 8.4ms | 11.9ms → 15.6ms | `Concurrent Mark Cycle` |
| -73.7% |  -0.31ms |   0.9% → 0.2% |   0.4ms → 0.1ms |  4 → 3 | 0.1ms → 36.3µs |   0.2ms → 0.1ms | `Concurrent Undo Cycle` |

##### `Pause Young (Prepare Mixed)`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent         |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | -------------- |
| +60.5% | +1.53ms | 100.0% | 2.5ms → 4.1ms |     8 | 0.3ms → 0.5ms | 0.6ms → 1.7ms | `At safepoint` |

##### `Pause Young (Normal)`

| Change |   Delta |      % |            Time |   Count |  Mean |           Max | Parent         |
| -----: | ------: | -----: | --------------: | ------: | ----: | ------------: | -------------- |
|  +7.0% | +1.39ms | 100.0% | 20.0ms → 21.4ms | 43 → 45 | 0.5ms | 1.9ms → 2.9ms | `At safepoint` |

##### `Phase 5: Reset Metadata`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent       |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------------ |
| +14.0% | +0.43ms | 100.0% | 3.1ms → 3.5ms |     1 | 3.1ms → 3.5ms | 3.1ms → 3.5ms | `Pause Full` |

##### `Phase 3: Adjust pointers`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent       |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------------ |
|  +3.2% | +0.29ms | 100.0% | 9.2ms → 9.5ms |     1 | 9.2ms → 9.5ms | 9.2ms → 9.5ms | `Pause Full` |

##### `Phase 2: Prepare compaction`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent       |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------------ |
|  +7.6% | +0.24ms | 100.0% | 3.2ms → 3.4ms |     1 | 3.2ms → 3.4ms | 3.2ms → 3.4ms | `Pause Full` |

##### `Pause Cleanup`

| Change |   Delta |      % |          Time |  Count |  Mean |           Max | Parent         |
| -----: | ------: | -----: | ------------: | -----: | ----: | ------------: | -------------- |
|  +8.3% | +0.14ms | 100.0% | 1.6ms → 1.8ms | 10 → 8 | 0.2ms | 0.3ms → 0.4ms | `At safepoint` |

##### `Concurrent Clear Claimed Marks`

| Change |   Delta |             % |          Time |  Count |           Mean |            Max | Parent                  |
| -----: | ------: | ------------: | ------------: | -----: | -------------: | -------------: | ----------------------- |
| +68.9% | +0.19ms | 57.1% → 86.6% | 0.3ms → 0.5ms | 10 → 8 | 28.0µs → 0.1ms |          0.1ms | `Concurrent Mark Cycle` |
| -65.2% | -0.14ms | 42.9% → 13.4% | 0.2ms → 0.1ms |  4 → 3 | 0.1ms → 24.3µs | 0.1ms → 32.0µs | `Concurrent Undo Cycle` |

##### `Safepoint cleanup`

| Change |    Delta |      % |  Time |   Count |            Mean |           Max | Parent      |
| -----: | -------: | -----: | ----: | ------: | --------------: | ------------: | ----------- |
|  +2.0% | +21.76µs | 100.0% | 1.1ms | 96 → 89 | 11.5µs → 12.6µs | 0.1ms → 0.2ms | `Safepoint` |

##### `Concurrent Mark From Roots`

| Change |    Delta |      % |              Time |  Count |            Mean |               Max | Parent            |
| -----: | -------: | -----: | ----------------: | -----: | --------------: | ----------------: | ----------------- |
| -11.4% | -77.98ms | 100.0% | 686.6ms → 608.7ms | 11 → 8 | 62.4ms → 76.1ms | 120.6ms → 172.5ms | `Concurrent Mark` |

##### `Concurrent Scan Root Regions`

| Change |    Delta |      % |              Time |  Count |            Mean |             Max | Parent                  |
| -----: | -------: | -----: | ----------------: | -----: | --------------: | --------------: | ----------------------- |
| -33.8% | -68.99ms | 100.0% | 204.1ms → 135.1ms | 11 → 8 | 18.6ms → 16.9ms | 31.1ms → 25.2ms | `Concurrent Mark Cycle` |

##### `Post Evacuate Collection Set`

| Change |   Delta |             % |            Time |   Count |          Mean |           Max | Parent                           |
| -----: | ------: | ------------: | --------------: | ------: | ------------: | ------------: | -------------------------------- |
| -39.3% | -6.51ms | 66.5% → 69.4% | 16.6ms → 10.1ms | 43 → 45 | 0.4ms → 0.2ms | 3.4ms → 0.9ms | `Pause Young (Normal)`           |
| -55.9% | -2.04ms | 14.7% → 11.1% |   3.7ms → 1.6ms | 15 → 11 | 0.2ms → 0.1ms | 1.1ms → 0.5ms | `Pause Young (Concurrent Start)` |
| -46.4% | -1.08ms |   9.4% → 8.6% |   2.3ms → 1.3ms |       8 | 0.3ms → 0.2ms | 0.4ms → 0.3ms | `Pause Young (Prepare Mixed)`    |
| -33.3% | -0.79ms |  9.5% → 10.9% |   2.4ms → 1.6ms |   8 → 7 | 0.3ms → 0.2ms | 0.7ms → 0.6ms | `Pause Young (Mixed)`            |

##### `Pre Evacuate Collection Set`

| Change |   Delta |             % |           Time |   Count |          Mean |           Max | Parent                           |
| -----: | ------: | ------------: | -------------: | ------: | ------------: | ------------: | -------------------------------- |
| -49.5% | -7.15ms | 73.8% → 63.7% | 14.4ms → 7.3ms | 43 → 45 | 0.3ms → 0.2ms | 5.3ms → 1.2ms | `Pause Young (Normal)`           |
| -38.7% | -0.48ms |   6.3% → 6.6% |  1.2ms → 0.8ms |       8 | 0.2ms → 0.1ms | 0.6ms → 0.2ms | `Pause Young (Prepare Mixed)`    |
| -11.5% | -0.29ms | 12.9% → 19.6% |  2.5ms → 2.2ms | 15 → 11 |         0.2ms | 0.9ms → 1.0ms | `Pause Young (Concurrent Start)` |
| -15.4% | -0.21ms |  6.9% → 10.1% |  1.4ms → 1.2ms |   8 → 7 |         0.2ms | 0.6ms → 0.4ms | `Pause Young (Mixed)`            |

##### `Phase 1: Mark live objects`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Parent       |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ------------ |
| -30.5% | -7.46ms | 100.0% | 24.5ms → 17.0ms |     1 | 24.5ms → 17.0ms | 24.5ms → 17.0ms | `Pause Full` |

##### `Phase 4: Compact heap`

| Change |   Delta |      % |           Time | Count |           Mean |            Max | Parent       |
| -----: | ------: | -----: | -------------: | ----: | -------------: | -------------: | ------------ |
| -47.6% | -5.21ms | 100.0% | 11.0ms → 5.7ms |     1 | 11.0ms → 5.7ms | 11.0ms → 5.7ms | `Pause Full` |

##### `Pause Young (Mixed)`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent         |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | -------------- |
| -41.5% | -3.10ms | 100.0% | 7.5ms → 4.4ms | 8 → 7 | 0.9ms → 0.6ms | 3.9ms → 2.7ms | `At safepoint` |

##### `Pause Young (Concurrent Start)`

| Change |   Delta |      % |          Time |   Count |  Mean |           Max | Parent         |
| -----: | ------: | -----: | ------------: | ------: | ----: | ------------: | -------------- |
| -33.2% | -1.70ms | 100.0% | 5.1ms → 3.4ms | 15 → 11 | 0.3ms | 0.7ms → 0.5ms | `At safepoint` |

##### `Merge Heap Roots`

| Change |   Delta |             % |          Time |   Count |            Mean |           Max | Parent                           |
| -----: | ------: | ------------: | ------------: | ------: | --------------: | ------------: | -------------------------------- |
| -26.4% | -1.28ms | 70.7% → 67.1% | 4.9ms → 3.6ms | 43 → 45 |           0.1ms |         0.3ms | `Pause Young (Normal)`           |
| -27.5% | -0.22ms | 11.7% → 10.9% | 0.8ms → 0.6ms |       8 |           0.1ms | 0.2ms → 0.1ms | `Pause Young (Prepare Mixed)`    |
| -32.1% | -0.18ms |   8.2% → 7.1% | 0.6ms → 0.4ms | 15 → 11 | 37.3µs → 34.5µs |         0.1ms | `Pause Young (Concurrent Start)` |
| +21.5% | +0.14ms |  9.5% → 14.8% | 0.7ms → 0.8ms |   8 → 7 |           0.1ms | 0.2ms → 0.3ms | `Pause Young (Mixed)`            |

##### `At safepoint`

| Change |   Delta |      % |          Time |   Count |  Mean |   Max | Parent      |
| -----: | ------: | -----: | ------------: | ------: | ----: | ----: | ----------- |
| -13.4% | -0.79ms | 100.0% | 5.9ms → 5.1ms | 96 → 89 | 0.1ms | 0.4ms | `Safepoint` |

##### `Leaving safepoint`

| Change |   Delta |      % |          Time |   Count |           Mean |           Max | Parent      |
| -----: | ------: | -----: | ------------: | ------: | -------------: | ------------: | ----------- |
| -37.5% | -0.46ms | 100.0% | 1.2ms → 0.8ms | 96 → 89 | 12.7µs → 8.6µs | 0.3ms → 0.1ms | `Safepoint` |

##### `Pause Full`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent         |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | -------------- |
| -10.9% | -0.15ms | 100.0% | 1.4ms → 1.3ms |     1 | 1.4ms → 1.3ms | 1.4ms → 1.3ms | `At safepoint` |

##### `Concurrent Preclean`

| Change |    Delta |      % |  Time |  Count |            Mean |             Max | Parent            |
| -----: | -------: | -----: | ----: | -----: | --------------: | --------------: | ----------------- |
| -19.1% | -44.00µs | 100.0% | 0.2ms | 10 → 8 | 23.0µs → 23.3µs | 28.0µs → 41.0µs | `Concurrent Mark` |

### Total time

#### Regressions

Thread spans with the largest increase in time, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |           % |              Time |   Count |            Mean |             Max | Span                                                   |
| ------: | --------: | ----------: | ----------------: | ------: | --------------: | --------------: | ------------------------------------------------------ |
|  +97.1% | +223.08ms | 2.9% → 4.6% | 229.7ms → 452.8ms |  10 → 8 | 23.0ms → 56.6ms | 53.4ms → 95.4ms | `Concurrent Rebuild Remembered Sets and Scrub Regions` |
|  +31.0% | +157.90ms | 6.4% → 6.7% | 509.4ms → 667.3ms | 96 → 89 |   5.3ms → 7.5ms | 76.2ms → 40.5ms | `Safepoint`                                            |
| +115.9% | +129.27ms | 1.4% → 2.4% | 111.5ms → 240.8ms | 96 → 89 |   1.2ms → 2.7ms | 60.8ms → 26.6ms | `Reaching safepoint`                                   |
|  +18.0% |  +43.30ms | 3.0% → 2.9% | 240.2ms → 283.5ms | 74 → 71 |   3.2ms → 4.0ms | 16.4ms → 17.7ms | `Evacuate Collection Set`                              |
|  +74.5% |  +30.89ms | 0.5% → 0.7% |   41.5ms → 72.4ms | 15 → 11 |   2.8ms → 6.6ms |  7.9ms → 18.4ms | `Pause Young (Concurrent Start)`                       |
|   +7.3% |  +29.06ms | 4.9% → 4.3% | 395.6ms → 424.7ms | 96 → 89 |   4.1ms → 4.8ms | 52.3ms → 40.5ms | `At safepoint`                                         |
| +222.3% |  +20.26ms | 0.1% → 0.3% |    9.1ms → 29.4ms |  10 → 8 |   0.9ms → 3.7ms |  1.8ms → 10.7ms | `Pause Remark`                                         |
|  +39.9% |  +19.27ms | 0.6% → 0.7% |   48.3ms → 67.6ms | 14 → 11 |   3.5ms → 6.1ms | 11.9ms → 15.6ms | `Concurrent Cleanup for Next Mark`                     |
|  +14.0% |   +0.43ms |       <0.1% |     3.1ms → 3.5ms |       1 |   3.1ms → 3.5ms |   3.1ms → 3.5ms | `Phase 5: Reset Metadata`                              |
|   +3.2% |   +0.29ms |        0.1% |     9.2ms → 9.5ms |       1 |   9.2ms → 9.5ms |   9.2ms → 9.5ms | `Phase 3: Adjust pointers`                             |
|   +7.6% |   +0.24ms |       <0.1% |     3.2ms → 3.4ms |       1 |   3.2ms → 3.4ms |   3.2ms → 3.4ms | `Phase 2: Prepare compaction`                          |
|   +8.3% |   +0.14ms |       <0.1% |     1.6ms → 1.8ms |  10 → 8 |           0.2ms |   0.3ms → 0.4ms | `Pause Cleanup`                                        |
|  +11.4% |   +0.06ms |       <0.1% |             0.5ms | 14 → 11 | 35.0µs → 49.6µs |           0.1ms | `Concurrent Clear Claimed Marks`                       |
|   +2.0% |  +21.76µs |       <0.1% |             1.1ms | 96 → 89 | 11.5µs → 12.6µs |   0.1ms → 0.2ms | `Safepoint cleanup`                                    |

##### Garbage collection

| Change |     Delta |           % |              Time |   Count |            Mean |             Max | Span                                                   |
| -----: | --------: | ----------: | ----------------: | ------: | --------------: | --------------: | ------------------------------------------------------ |
| +97.1% | +223.08ms | 2.9% → 4.6% | 229.7ms → 452.8ms |  10 → 8 | 23.0ms → 56.6ms | 53.4ms → 95.4ms | `Concurrent Rebuild Remembered Sets and Scrub Regions` |
| +39.9% |  +19.27ms | 0.6% → 0.7% |   48.3ms → 67.6ms | 14 → 11 |   3.5ms → 6.1ms | 11.9ms → 15.6ms | `Concurrent Cleanup for Next Mark`                     |
| +11.4% |   +0.06ms |       <0.1% |             0.5ms | 14 → 11 | 35.0µs → 49.6µs |           0.1ms | `Concurrent Clear Claimed Marks`                       |

##### Garbage collection pause

|  Change |    Delta |           % |              Time |   Count |          Mean |             Max | Span                             |
| ------: | -------: | ----------: | ----------------: | ------: | ------------: | --------------: | -------------------------------- |
|  +18.0% | +43.30ms | 3.0% → 2.9% | 240.2ms → 283.5ms | 74 → 71 | 3.2ms → 4.0ms | 16.4ms → 17.7ms | `Evacuate Collection Set`        |
|  +74.5% | +30.89ms | 0.5% → 0.7% |   41.5ms → 72.4ms | 15 → 11 | 2.8ms → 6.6ms |  7.9ms → 18.4ms | `Pause Young (Concurrent Start)` |
| +222.3% | +20.26ms | 0.1% → 0.3% |    9.1ms → 29.4ms |  10 → 8 | 0.9ms → 3.7ms |  1.8ms → 10.7ms | `Pause Remark`                   |
|  +14.0% |  +0.43ms |       <0.1% |     3.1ms → 3.5ms |       1 | 3.1ms → 3.5ms |   3.1ms → 3.5ms | `Phase 5: Reset Metadata`        |
|   +3.2% |  +0.29ms |        0.1% |     9.2ms → 9.5ms |       1 | 9.2ms → 9.5ms |   9.2ms → 9.5ms | `Phase 3: Adjust pointers`       |
|   +7.6% |  +0.24ms |       <0.1% |     3.2ms → 3.4ms |       1 | 3.2ms → 3.4ms |   3.2ms → 3.4ms | `Phase 2: Prepare compaction`    |
|   +8.3% |  +0.14ms |       <0.1% |     1.6ms → 1.8ms |  10 → 8 |         0.2ms |   0.3ms → 0.4ms | `Pause Cleanup`                  |

##### Other

|  Change |     Delta |           % |              Time |   Count |            Mean |             Max | Span                 |
| ------: | --------: | ----------: | ----------------: | ------: | --------------: | --------------: | -------------------- |
|  +31.0% | +157.90ms | 6.4% → 6.7% | 509.4ms → 667.3ms | 96 → 89 |   5.3ms → 7.5ms | 76.2ms → 40.5ms | `Safepoint`          |
| +115.9% | +129.27ms | 1.4% → 2.4% | 111.5ms → 240.8ms | 96 → 89 |   1.2ms → 2.7ms | 60.8ms → 26.6ms | `Reaching safepoint` |
|   +7.3% |  +29.06ms | 4.9% → 4.3% | 395.6ms → 424.7ms | 96 → 89 |   4.1ms → 4.8ms | 52.3ms → 40.5ms | `At safepoint`       |
|   +2.0% |  +21.76µs |       <0.1% |             1.1ms | 96 → 89 | 11.5µs → 12.6µs |   0.1ms → 0.2ms | `Safepoint cleanup`  |

#### Improvements

Thread spans with the largest decrease in time, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

| Change |    Delta |           % |              Time |   Count |            Mean |               Max | Span                           |
| -----: | -------: | ----------: | ----------------: | ------: | --------------: | ----------------: | ------------------------------ |
| -11.4% | -77.98ms | 8.6% → 6.2% | 686.6ms → 608.7ms |  11 → 8 | 62.4ms → 76.1ms | 120.6ms → 172.5ms | `Concurrent Mark From Roots`   |
| -33.8% | -68.99ms | 2.6% → 1.4% | 204.1ms → 135.1ms |  11 → 8 | 18.6ms → 16.9ms |   31.1ms → 25.2ms | `Concurrent Scan Root Regions` |
|  -7.1% | -50.03ms | 8.8% → 6.6% | 701.9ms → 651.9ms |  11 → 8 | 63.8ms → 81.5ms | 121.5ms → 173.8ms | `Concurrent Mark`              |
| -22.7% | -11.87ms | 0.7% → 0.4% |   52.3ms → 40.4ms |       1 | 52.3ms → 40.4ms |   52.3ms → 40.4ms | `Pause Full`                   |
| -41.8% | -10.42ms | 0.3% → 0.1% |   24.9ms → 14.5ms | 74 → 71 |   0.3ms → 0.2ms |     3.4ms → 0.9ms | `Post Evacuate Collection Set` |
| -41.5% |  -8.13ms | 0.2% → 0.1% |   19.6ms → 11.4ms | 74 → 71 |   0.3ms → 0.2ms |     5.3ms → 1.2ms | `Pre Evacuate Collection Set`  |
| -30.5% |  -7.46ms | 0.3% → 0.2% |   24.5ms → 17.0ms |       1 | 24.5ms → 17.0ms |   24.5ms → 17.0ms | `Phase 1: Mark live objects`   |
| -23.1% |  -6.72ms | 0.4% → 0.2% |   29.1ms → 22.4ms |   8 → 7 |   3.6ms → 3.2ms |     7.4ms → 6.8ms | `Pause Young (Mixed)`          |
| -47.6% |  -5.21ms |        0.1% |    11.0ms → 5.7ms |       1 |  11.0ms → 5.7ms |    11.0ms → 5.7ms | `Phase 4: Compact heap`        |
|  -1.1% |  -2.64ms | 2.9% → 2.3% | 232.2ms → 229.6ms | 43 → 45 |   5.4ms → 5.1ms |   19.3ms → 18.5ms | `Pause Young (Normal)`         |
| -22.4% |  -1.54ms |        0.1% |     6.9ms → 5.3ms | 74 → 71 |           0.1ms |             0.3ms | `Merge Heap Roots`             |
| -37.5% |  -0.46ms |       <0.1% |     1.2ms → 0.8ms | 96 → 89 |  12.7µs → 8.6µs |     0.3ms → 0.1ms | `Leaving safepoint`            |
|  -0.8% |  -0.20ms | 0.3% → 0.2% |   23.8ms → 23.6ms |       8 |           3.0ms |     5.1ms → 6.3ms | `Pause Young (Prepare Mixed)`  |
| -19.1% | -44.00µs |       <0.1% |             0.2ms |  10 → 8 | 23.0µs → 23.3µs |   28.0µs → 41.0µs | `Concurrent Preclean`          |

##### Garbage collection

| Change |    Delta |           % |              Time |  Count |            Mean |               Max | Span                           |
| -----: | -------: | ----------: | ----------------: | -----: | --------------: | ----------------: | ------------------------------ |
| -11.4% | -77.98ms | 8.6% → 6.2% | 686.6ms → 608.7ms | 11 → 8 | 62.4ms → 76.1ms | 120.6ms → 172.5ms | `Concurrent Mark From Roots`   |
| -33.8% | -68.99ms | 2.6% → 1.4% | 204.1ms → 135.1ms | 11 → 8 | 18.6ms → 16.9ms |   31.1ms → 25.2ms | `Concurrent Scan Root Regions` |
|  -7.1% | -50.03ms | 8.8% → 6.6% | 701.9ms → 651.9ms | 11 → 8 | 63.8ms → 81.5ms | 121.5ms → 173.8ms | `Concurrent Mark`              |
| -19.1% | -44.00µs |       <0.1% |             0.2ms | 10 → 8 | 23.0µs → 23.3µs |   28.0µs → 41.0µs | `Concurrent Preclean`          |

##### Garbage collection pause

| Change |    Delta |           % |              Time |   Count |            Mean |             Max | Span                           |
| -----: | -------: | ----------: | ----------------: | ------: | --------------: | --------------: | ------------------------------ |
| -22.7% | -11.87ms | 0.7% → 0.4% |   52.3ms → 40.4ms |       1 | 52.3ms → 40.4ms | 52.3ms → 40.4ms | `Pause Full`                   |
| -41.8% | -10.42ms | 0.3% → 0.1% |   24.9ms → 14.5ms | 74 → 71 |   0.3ms → 0.2ms |   3.4ms → 0.9ms | `Post Evacuate Collection Set` |
| -41.5% |  -8.13ms | 0.2% → 0.1% |   19.6ms → 11.4ms | 74 → 71 |   0.3ms → 0.2ms |   5.3ms → 1.2ms | `Pre Evacuate Collection Set`  |
| -30.5% |  -7.46ms | 0.3% → 0.2% |   24.5ms → 17.0ms |       1 | 24.5ms → 17.0ms | 24.5ms → 17.0ms | `Phase 1: Mark live objects`   |
| -23.1% |  -6.72ms | 0.4% → 0.2% |   29.1ms → 22.4ms |   8 → 7 |   3.6ms → 3.2ms |   7.4ms → 6.8ms | `Pause Young (Mixed)`          |
| -47.6% |  -5.21ms |        0.1% |    11.0ms → 5.7ms |       1 |  11.0ms → 5.7ms |  11.0ms → 5.7ms | `Phase 4: Compact heap`        |
|  -1.1% |  -2.64ms | 2.9% → 2.3% | 232.2ms → 229.6ms | 43 → 45 |   5.4ms → 5.1ms | 19.3ms → 18.5ms | `Pause Young (Normal)`         |
| -22.4% |  -1.54ms |        0.1% |     6.9ms → 5.3ms | 74 → 71 |           0.1ms |           0.3ms | `Merge Heap Roots`             |
|  -0.8% |  -0.20ms | 0.3% → 0.2% |   23.8ms → 23.6ms |       8 |           3.0ms |   5.1ms → 6.3ms | `Pause Young (Prepare Mixed)`  |

##### Other

| Change |   Delta |     % |          Time |   Count |           Mean |           Max | Span                |
| -----: | ------: | ----: | ------------: | ------: | -------------: | ------------: | ------------------- |
| -37.5% | -0.46ms | <0.1% | 1.2ms → 0.8ms | 96 → 89 | 12.7µs → 8.6µs | 0.3ms → 0.1ms | `Leaving safepoint` |

#### Attribute values

Attribute values with the largest change in contribution to each span's total time.

##### `Safepoint`

|  Change |    Delta |             % |              Time |   Count |          Mean |             Max | Attribute   | Value                    |
| ------: | -------: | ------------: | ----------------: | ------: | ------------: | --------------: | ----------- | ------------------------ |
|  +19.2% | +76.01ms | 77.9% → 70.8% | 396.7ms → 472.7ms | 59 → 60 | 6.7ms → 7.9ms | 76.2ms → 33.0ms | `operation` | `G1CollectForAllocation` |
|  +72.2% | +30.67ms |  8.3% → 11.0% |   42.5ms → 73.1ms | 15 → 11 | 2.8ms → 6.6ms |  8.0ms → 18.4ms | `operation` | `G1TryInitiateConcMark`  |
| +200.2% | +27.87ms |   2.7% → 6.3% |   13.9ms → 41.8ms |  10 → 8 | 1.4ms → 5.2ms |  3.8ms → 13.5ms | `operation` | `G1PauseRemark`          |
|     new | +17.85ms |   0.0% → 2.7% |      0ms → 17.9ms |   0 → 1 |  0ms → 17.9ms |    0ms → 17.9ms | `operation` | `Cleanup`                |
| +444.2% | +17.42ms |   0.8% → 3.2% |    3.9ms → 21.3ms |  10 → 8 | 0.4ms → 2.7ms |  1.0ms → 12.6ms | `operation` | `G1PauseCleanup`         |

##### `Pause Young (Concurrent Start)`

| Change |    Delta |      % |            Time |   Count |          Mean |            Max | Attribute | Value                     |
| -----: | -------: | -----: | --------------: | ------: | ------------: | -------------: | --------- | ------------------------- |
| +74.5% | +30.89ms | 100.0% | 41.5ms → 72.4ms | 15 → 11 | 2.8ms → 6.6ms | 7.9ms → 18.4ms | `cause`   | `G1 Humongous Allocation` |

##### `Concurrent Mark`

|  Change |    Delta |           % |         Time | Count |         Mean |          Max | Attribute | Value     |
| ------: | -------: | ----------: | -----------: | ----: | -----------: | -----------: | --------- | --------- |
| removed | -54.00ms | 7.7% → 0.0% | 54.0ms → 0ms | 1 → 0 | 54.0ms → 0ms | 54.0ms → 0ms | `outcome` | `aborted` |

##### `Pause Full`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Attribute | Value         |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | --------- | ------------- |
| -22.7% | -11.87ms | 100.0% | 52.3ms → 40.4ms |     1 | 52.3ms → 40.4ms | 52.3ms → 40.4ms | `cause`   | `System.gc()` |

##### `Pause Young (Mixed)`

| Change |   Delta |      % |            Time | Count |          Mean |           Max | Attribute | Value                 |
| -----: | ------: | -----: | --------------: | ----: | ------------: | ------------: | --------- | --------------------- |
| -23.1% | -6.72ms | 100.0% | 29.1ms → 22.4ms | 8 → 7 | 3.6ms → 3.2ms | 7.4ms → 6.8ms | `cause`   | `G1 Evacuation Pause` |

##### `Pause Young (Normal)`

| Change |   Delta |      % |              Time |   Count |          Mean |             Max | Attribute | Value                 |
| -----: | ------: | -----: | ----------------: | ------: | ------------: | --------------: | --------- | --------------------- |
|  -1.1% | -2.64ms | 100.0% | 232.2ms → 229.6ms | 43 → 45 | 5.4ms → 5.1ms | 19.3ms → 18.5ms | `cause`   | `G1 Evacuation Pause` |

##### `Pause Young (Prepare Mixed)`

| Change |   Delta |      % |            Time | Count |  Mean |           Max | Attribute | Value                 |
| -----: | ------: | -----: | --------------: | ----: | ----: | ------------: | --------- | --------------------- |
|  -0.8% | -0.20ms | 100.0% | 23.8ms → 23.6ms |     8 | 3.0ms | 5.1ms → 6.3ms | `cause`   | `G1 Evacuation Pause` |

#### Attribute amounts

Attribute amounts of each span with the largest relative change.

##### `Pause Young (Concurrent Start)`

|      % |            Time |   Count | Attribute         |  Change |    Delta |             Total |              Mean |              Max |
| -----: | --------------: | ------: | ----------------- | ------: | -------: | ----------------: | ----------------: | ---------------: |
| 100.0% | 41.5ms → 72.4ms | 15 → 11 | `system CPU time` | +100.0% | +10.00ms |   10.0ms → 20.0ms |     0.7ms → 1.8ms |           10.0ms |
| 100.0% | 41.5ms → 72.4ms | 15 → 11 | `reclaimed`       |  -49.5% | -371 MiB | 750 MiB → 379 MiB | 50 MiB → 34.5 MiB | 135 MiB → 53 MiB |
| 100.0% | 41.5ms → 72.4ms | 15 → 11 | `user CPU time`   |  -45.5% | -50.00ms |  110.0ms → 60.0ms |     7.3ms → 5.5ms |           10.0ms |

##### `Pause Remark`

|      % |           Time |  Count | Attribute         | Change |    Delta |             Total |                Mean |             Max |
| -----: | -------------: | -----: | ----------------- | -----: | -------: | ----------------: | ------------------: | --------------: |
| 100.0% | 9.1ms → 29.4ms | 10 → 8 | `user CPU time`   |    new | +10.00ms |      0ms → 10.0ms |         0ms → 1.3ms |    0ms → 10.0ms |
| 100.0% | 9.1ms → 29.4ms | 10 → 8 | `reclaimed`       |  +1.1% |   +2 MiB | 189 MiB → 191 MiB | 18.9 MiB → 23.9 MiB | 45 MiB → 46 MiB |
| 100.0% | 9.1ms → 29.4ms | 10 → 8 | `system CPU time` |      — |      0ms |               0ms |                 0ms |             0ms |

##### `Pause Cleanup`

|      % |          Time |  Count | Attribute         | Change | Delta | Total | Mean | Max |
| -----: | ------------: | -----: | ----------------- | -----: | ----: | ----: | ---: | --: |
| 100.0% | 1.6ms → 1.8ms | 10 → 8 | `user CPU time`   |      — |   0ms |   0ms |  0ms | 0ms |
| 100.0% | 1.6ms → 1.8ms | 10 → 8 | `system CPU time` |      — |   0ms |   0ms |  0ms | 0ms |
| 100.0% | 1.6ms → 1.8ms | 10 → 8 | `reclaimed`       |      — |   0 B |   0 B |  0 B | 0 B |

##### `Pause Full`

|      % |            Time | Count | Attribute         | Change |    Delta |             Total |              Mean |               Max |
| -----: | --------------: | ----: | ----------------- | -----: | -------: | ----------------: | ----------------: | ----------------: |
| 100.0% | 52.3ms → 40.4ms |     1 | `reclaimed`       |  -7.9% |   -3 MiB |   38 MiB → 35 MiB |   38 MiB → 35 MiB |   38 MiB → 35 MiB |
| 100.0% | 52.3ms → 40.4ms |     1 | `user CPU time`   |  -6.7% | -10.00ms | 150.0ms → 140.0ms | 150.0ms → 140.0ms | 150.0ms → 140.0ms |
| 100.0% | 52.3ms → 40.4ms |     1 | `system CPU time` |   0.0% |      0ms |            10.0ms |            10.0ms |            10.0ms |

##### `Pause Young (Mixed)`

|      % |            Time | Count | Attribute         |  Change |    Delta |               Total |              Mean |               Max |
| -----: | --------------: | ----: | ----------------- | ------: | -------: | ------------------: | ----------------: | ----------------: |
| 100.0% | 29.1ms → 22.4ms | 8 → 7 | `system CPU time` | removed | -10.00ms |        10.0ms → 0ms |       1.3ms → 0ms |      10.0ms → 0ms |
| 100.0% | 29.1ms → 22.4ms | 8 → 7 | `user CPU time`   |  -25.0% | -10.00ms |     40.0ms → 30.0ms |     5.0ms → 4.3ms |            10.0ms |
| 100.0% | 29.1ms → 22.4ms | 8 → 7 | `reclaimed`       |   -9.6% | -134 MiB | 1.37 GiB → 1.24 GiB | 175 MiB → 181 MiB | 176 MiB → 188 MiB |

##### `Pause Young (Normal)`

|      % |              Time |   Count | Attribute         | Change |    Delta |               Total |              Mean |               Max |
| -----: | ----------------: | ------: | ----------------- | -----: | -------: | ------------------: | ----------------: | ----------------: |
| 100.0% | 232.2ms → 229.6ms | 43 → 45 | `system CPU time` | -66.7% | -40.00ms |     60.0ms → 20.0ms |     1.4ms → 0.4ms |            10.0ms |
| 100.0% | 232.2ms → 229.6ms | 43 → 45 | `reclaimed`       |  +6.6% | +417 MiB | 6.18 GiB → 6.59 GiB | 147 MiB → 150 MiB | 175 MiB → 187 MiB |
| 100.0% | 232.2ms → 229.6ms | 43 → 45 | `user CPU time`   |  -3.1% | -10.00ms |   320.0ms → 310.0ms |     7.4ms → 6.9ms |            30.0ms |

##### `Pause Young (Prepare Mixed)`

|      % |            Time | Count | Attribute         |  Change |    Delta |               Total |              Mean |               Max |
| -----: | --------------: | ----: | ----------------- | ------: | -------: | ------------------: | ----------------: | ----------------: |
| 100.0% | 23.8ms → 23.6ms |     8 | `system CPU time` | removed | -10.00ms |        10.0ms → 0ms |       1.3ms → 0ms |      10.0ms → 0ms |
| 100.0% | 23.8ms → 23.6ms |     8 | `user CPU time`   |  -50.0% | -30.00ms |     60.0ms → 30.0ms |     7.5ms → 3.8ms |            10.0ms |
| 100.0% | 23.8ms → 23.6ms |     8 | `reclaimed`       |   +8.9% | +115 MiB | 1.26 GiB → 1.38 GiB | 162 MiB → 176 MiB | 174 MiB → 186 MiB |

#### Parents

Parent spans with the largest change in contribution to each span's total time.

##### `Concurrent Rebuild Remembered Sets and Scrub Regions`

| Change |     Delta |      % |              Time |  Count |            Mean |             Max | Parent                  |
| -----: | --------: | -----: | ----------------: | -----: | --------------: | --------------: | ----------------------- |
| +97.1% | +223.08ms | 100.0% | 229.7ms → 452.8ms | 10 → 8 | 23.0ms → 56.6ms | 53.4ms → 95.4ms | `Concurrent Mark Cycle` |

##### `Reaching safepoint`

|  Change |     Delta |      % |              Time |   Count |          Mean |             Max | Parent      |
| ------: | --------: | -----: | ----------------: | ------: | ------------: | --------------: | ----------- |
| +115.9% | +129.27ms | 100.0% | 111.5ms → 240.8ms | 96 → 89 | 1.2ms → 2.7ms | 60.8ms → 26.6ms | `Safepoint` |

##### `Evacuate Collection Set`

|  Change |    Delta |             % |              Time |   Count |          Mean |             Max | Parent                           |
| ------: | -------: | ------------: | ----------------: | ------: | ------------: | --------------: | -------------------------------- |
| +118.5% | +35.10ms | 12.3% → 22.8% |   29.6ms → 64.7ms | 15 → 11 | 2.0ms → 5.9ms |  7.1ms → 17.7ms | `Pause Young (Concurrent Start)` |
|   +6.2% | +10.91ms | 73.4% → 66.1% | 176.4ms → 187.3ms | 43 → 45 | 4.1ms → 4.2ms | 16.4ms → 16.5ms | `Pause Young (Normal)`           |
|  -16.0% |  -2.76ms |   7.2% → 5.1% |   17.3ms → 14.5ms |   8 → 7 | 2.2ms → 2.1ms |   3.4ms → 5.3ms | `Pause Young (Mixed)`            |
|   +0.3% |  +0.05ms |   7.1% → 6.0% |   16.9ms → 17.0ms |       8 |         2.1ms |   4.7ms → 5.1ms | `Pause Young (Prepare Mixed)`    |

##### `Pause Young (Concurrent Start)`

| Change |    Delta |      % |            Time |   Count |          Mean |            Max | Parent         |
| -----: | -------: | -----: | --------------: | ------: | ------------: | -------------: | -------------- |
| +74.5% | +30.89ms | 100.0% | 41.5ms → 72.4ms | 15 → 11 | 2.8ms → 6.6ms | 7.9ms → 18.4ms | `At safepoint` |

##### `At safepoint`

| Change |    Delta |      % |              Time |   Count |          Mean |             Max | Parent      |
| -----: | -------: | -----: | ----------------: | ------: | ------------: | --------------: | ----------- |
|  +7.3% | +29.06ms | 100.0% | 395.6ms → 424.7ms | 96 → 89 | 4.1ms → 4.8ms | 52.3ms → 40.5ms | `Safepoint` |

##### `Pause Remark`

|  Change |    Delta |      % |           Time |  Count |          Mean |            Max | Parent         |
| ------: | -------: | -----: | -------------: | -----: | ------------: | -------------: | -------------- |
| +222.3% | +20.26ms | 100.0% | 9.1ms → 29.4ms | 10 → 8 | 0.9ms → 3.7ms | 1.8ms → 10.7ms | `At safepoint` |

##### `Concurrent Cleanup for Next Mark`

| Change |    Delta |             % |            Time |  Count |           Mean |             Max | Parent                  |
| -----: | -------: | ------------: | --------------: | -----: | -------------: | --------------: | ----------------------- |
| +40.9% | +19.58ms | 99.1% → 99.8% | 47.9ms → 67.5ms | 10 → 8 |  4.8ms → 8.4ms | 11.9ms → 15.6ms | `Concurrent Mark Cycle` |
| -73.7% |  -0.31ms |   0.9% → 0.2% |   0.4ms → 0.1ms |  4 → 3 | 0.1ms → 36.3µs |   0.2ms → 0.1ms | `Concurrent Undo Cycle` |

##### `Phase 5: Reset Metadata`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent       |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------------ |
| +14.0% | +0.43ms | 100.0% | 3.1ms → 3.5ms |     1 | 3.1ms → 3.5ms | 3.1ms → 3.5ms | `Pause Full` |

##### `Phase 3: Adjust pointers`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent       |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------------ |
|  +3.2% | +0.29ms | 100.0% | 9.2ms → 9.5ms |     1 | 9.2ms → 9.5ms | 9.2ms → 9.5ms | `Pause Full` |

##### `Phase 2: Prepare compaction`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent       |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------------ |
|  +7.6% | +0.24ms | 100.0% | 3.2ms → 3.4ms |     1 | 3.2ms → 3.4ms | 3.2ms → 3.4ms | `Pause Full` |

##### `Pause Cleanup`

| Change |   Delta |      % |          Time |  Count |  Mean |           Max | Parent         |
| -----: | ------: | -----: | ------------: | -----: | ----: | ------------: | -------------- |
|  +8.3% | +0.14ms | 100.0% | 1.6ms → 1.8ms | 10 → 8 | 0.2ms | 0.3ms → 0.4ms | `At safepoint` |

##### `Concurrent Clear Claimed Marks`

| Change |   Delta |             % |          Time |  Count |           Mean |            Max | Parent                  |
| -----: | ------: | ------------: | ------------: | -----: | -------------: | -------------: | ----------------------- |
| +68.9% | +0.19ms | 57.1% → 86.6% | 0.3ms → 0.5ms | 10 → 8 | 28.0µs → 0.1ms |          0.1ms | `Concurrent Mark Cycle` |
| -65.2% | -0.14ms | 42.9% → 13.4% | 0.2ms → 0.1ms |  4 → 3 | 0.1ms → 24.3µs | 0.1ms → 32.0µs | `Concurrent Undo Cycle` |

##### `Safepoint cleanup`

| Change |    Delta |      % |  Time |   Count |            Mean |           Max | Parent      |
| -----: | -------: | -----: | ----: | ------: | --------------: | ------------: | ----------- |
|  +2.0% | +21.76µs | 100.0% | 1.1ms | 96 → 89 | 11.5µs → 12.6µs | 0.1ms → 0.2ms | `Safepoint` |

##### `Concurrent Mark From Roots`

| Change |    Delta |      % |              Time |  Count |            Mean |               Max | Parent            |
| -----: | -------: | -----: | ----------------: | -----: | --------------: | ----------------: | ----------------- |
| -11.4% | -77.98ms | 100.0% | 686.6ms → 608.7ms | 11 → 8 | 62.4ms → 76.1ms | 120.6ms → 172.5ms | `Concurrent Mark` |

##### `Concurrent Scan Root Regions`

| Change |    Delta |      % |              Time |  Count |            Mean |             Max | Parent                  |
| -----: | -------: | -----: | ----------------: | -----: | --------------: | --------------: | ----------------------- |
| -33.8% | -68.99ms | 100.0% | 204.1ms → 135.1ms | 11 → 8 | 18.6ms → 16.9ms | 31.1ms → 25.2ms | `Concurrent Mark Cycle` |

##### `Concurrent Mark`

| Change |    Delta |      % |              Time |  Count |            Mean |               Max | Parent                  |
| -----: | -------: | -----: | ----------------: | -----: | --------------: | ----------------: | ----------------------- |
|  -7.1% | -50.03ms | 100.0% | 701.9ms → 651.9ms | 11 → 8 | 63.8ms → 81.5ms | 121.5ms → 173.8ms | `Concurrent Mark Cycle` |

##### `Pause Full`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Parent         |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | -------------- |
| -22.7% | -11.87ms | 100.0% | 52.3ms → 40.4ms |     1 | 52.3ms → 40.4ms | 52.3ms → 40.4ms | `At safepoint` |

##### `Post Evacuate Collection Set`

| Change |   Delta |             % |            Time |   Count |          Mean |           Max | Parent                           |
| -----: | ------: | ------------: | --------------: | ------: | ------------: | ------------: | -------------------------------- |
| -39.3% | -6.51ms | 66.5% → 69.4% | 16.6ms → 10.1ms | 43 → 45 | 0.4ms → 0.2ms | 3.4ms → 0.9ms | `Pause Young (Normal)`           |
| -55.9% | -2.04ms | 14.7% → 11.1% |   3.7ms → 1.6ms | 15 → 11 | 0.2ms → 0.1ms | 1.1ms → 0.5ms | `Pause Young (Concurrent Start)` |
| -46.4% | -1.08ms |   9.4% → 8.6% |   2.3ms → 1.3ms |       8 | 0.3ms → 0.2ms | 0.4ms → 0.3ms | `Pause Young (Prepare Mixed)`    |
| -33.3% | -0.79ms |  9.5% → 10.9% |   2.4ms → 1.6ms |   8 → 7 | 0.3ms → 0.2ms | 0.7ms → 0.6ms | `Pause Young (Mixed)`            |

##### `Pre Evacuate Collection Set`

| Change |   Delta |             % |           Time |   Count |          Mean |           Max | Parent                           |
| -----: | ------: | ------------: | -------------: | ------: | ------------: | ------------: | -------------------------------- |
| -49.5% | -7.15ms | 73.8% → 63.7% | 14.4ms → 7.3ms | 43 → 45 | 0.3ms → 0.2ms | 5.3ms → 1.2ms | `Pause Young (Normal)`           |
| -38.7% | -0.48ms |   6.3% → 6.6% |  1.2ms → 0.8ms |       8 | 0.2ms → 0.1ms | 0.6ms → 0.2ms | `Pause Young (Prepare Mixed)`    |
| -11.5% | -0.29ms | 12.9% → 19.6% |  2.5ms → 2.2ms | 15 → 11 |         0.2ms | 0.9ms → 1.0ms | `Pause Young (Concurrent Start)` |
| -15.4% | -0.21ms |  6.9% → 10.1% |  1.4ms → 1.2ms |   8 → 7 |         0.2ms | 0.6ms → 0.4ms | `Pause Young (Mixed)`            |

##### `Phase 1: Mark live objects`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Parent       |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ------------ |
| -30.5% | -7.46ms | 100.0% | 24.5ms → 17.0ms |     1 | 24.5ms → 17.0ms | 24.5ms → 17.0ms | `Pause Full` |

##### `Pause Young (Mixed)`

| Change |   Delta |      % |            Time | Count |          Mean |           Max | Parent         |
| -----: | ------: | -----: | --------------: | ----: | ------------: | ------------: | -------------- |
| -23.1% | -6.72ms | 100.0% | 29.1ms → 22.4ms | 8 → 7 | 3.6ms → 3.2ms | 7.4ms → 6.8ms | `At safepoint` |

##### `Phase 4: Compact heap`

| Change |   Delta |      % |           Time | Count |           Mean |            Max | Parent       |
| -----: | ------: | -----: | -------------: | ----: | -------------: | -------------: | ------------ |
| -47.6% | -5.21ms | 100.0% | 11.0ms → 5.7ms |     1 | 11.0ms → 5.7ms | 11.0ms → 5.7ms | `Pause Full` |

##### `Pause Young (Normal)`

| Change |   Delta |      % |              Time |   Count |          Mean |             Max | Parent         |
| -----: | ------: | -----: | ----------------: | ------: | ------------: | --------------: | -------------- |
|  -1.1% | -2.64ms | 100.0% | 232.2ms → 229.6ms | 43 → 45 | 5.4ms → 5.1ms | 19.3ms → 18.5ms | `At safepoint` |

##### `Merge Heap Roots`

| Change |   Delta |             % |          Time |   Count |            Mean |           Max | Parent                           |
| -----: | ------: | ------------: | ------------: | ------: | --------------: | ------------: | -------------------------------- |
| -26.4% | -1.28ms | 70.7% → 67.1% | 4.9ms → 3.6ms | 43 → 45 |           0.1ms |         0.3ms | `Pause Young (Normal)`           |
| -27.5% | -0.22ms | 11.7% → 10.9% | 0.8ms → 0.6ms |       8 |           0.1ms | 0.2ms → 0.1ms | `Pause Young (Prepare Mixed)`    |
| -32.1% | -0.18ms |   8.2% → 7.1% | 0.6ms → 0.4ms | 15 → 11 | 37.3µs → 34.5µs |         0.1ms | `Pause Young (Concurrent Start)` |
| +21.5% | +0.14ms |  9.5% → 14.8% | 0.7ms → 0.8ms |   8 → 7 |           0.1ms | 0.2ms → 0.3ms | `Pause Young (Mixed)`            |

##### `Leaving safepoint`

| Change |   Delta |      % |          Time |   Count |           Mean |           Max | Parent      |
| -----: | ------: | -----: | ------------: | ------: | -------------: | ------------: | ----------- |
| -37.5% | -0.46ms | 100.0% | 1.2ms → 0.8ms | 96 → 89 | 12.7µs → 8.6µs | 0.3ms → 0.1ms | `Safepoint` |

##### `Pause Young (Prepare Mixed)`

| Change |   Delta |      % |            Time | Count |  Mean |           Max | Parent         |
| -----: | ------: | -----: | --------------: | ----: | ----: | ------------: | -------------- |
|  -0.8% | -0.20ms | 100.0% | 23.8ms → 23.6ms |     8 | 3.0ms | 5.1ms → 6.3ms | `At safepoint` |

##### `Concurrent Preclean`

| Change |    Delta |      % |  Time |  Count |            Mean |             Max | Parent            |
| -----: | -------: | -----: | ----: | -----: | --------------: | --------------: | ----------------- |
| -19.1% | -44.00µs | 100.0% | 0.2ms | 10 → 8 | 23.0µs → 23.3µs | 28.0µs → 41.0µs | `Concurrent Mark` |

#### Children

Child spans with the largest change in contribution to each span's total time.

##### `Safepoint`

|  Change |     Delta |             % |              Time |   Count |            Mean |             Max | Child                |
| ------: | --------: | ------------: | ----------------: | ------: | --------------: | --------------: | -------------------- |
| +115.9% | +129.27ms | 21.9% → 36.1% | 111.5ms → 240.8ms | 96 → 89 |   1.2ms → 2.7ms | 60.8ms → 26.6ms | `Reaching safepoint` |
|   +7.3% |  +29.06ms | 77.7% → 63.6% | 395.6ms → 424.7ms | 96 → 89 |   4.1ms → 4.8ms | 52.3ms → 40.5ms | `At safepoint`       |
|  -37.5% |   -0.46ms |   0.2% → 0.1% |     1.2ms → 0.8ms | 96 → 89 |  12.7µs → 8.6µs |   0.3ms → 0.1ms | `Leaving safepoint`  |
|   +2.0% |  +21.76µs |          0.2% |             1.1ms | 96 → 89 | 11.5µs → 12.6µs |   0.1ms → 0.2ms | `Safepoint cleanup`  |

##### `Pause Young (Concurrent Start)`

|  Change |    Delta |             % |            Time |   Count |            Mean |            Max | Child                          |
| ------: | -------: | ------------: | --------------: | ------: | --------------: | -------------: | ------------------------------ |
| +118.5% | +35.10ms | 71.4% → 89.4% | 29.6ms → 64.7ms | 15 → 11 |   2.0ms → 5.9ms | 7.1ms → 17.7ms | `Evacuate Collection Set`      |
|  -55.9% |  -2.04ms |   8.8% → 2.2% |   3.7ms → 1.6ms | 15 → 11 |   0.2ms → 0.1ms |  1.1ms → 0.5ms | `Post Evacuate Collection Set` |
|  -11.5% |  -0.29ms |   6.1% → 3.1% |   2.5ms → 2.2ms | 15 → 11 |           0.2ms |  0.9ms → 1.0ms | `Pre Evacuate Collection Set`  |
|  -32.1% |  -0.18ms |   1.4% → 0.5% |   0.6ms → 0.4ms | 15 → 11 | 37.3µs → 34.5µs |          0.1ms | `Merge Heap Roots`             |

##### `At safepoint`

|  Change |    Delta |             % |              Time |   Count |            Mean |             Max | Child                            |
| ------: | -------: | ------------: | ----------------: | ------: | --------------: | --------------: | -------------------------------- |
|  +74.5% | +30.89ms | 10.5% → 17.0% |   41.5ms → 72.4ms | 15 → 11 |   2.8ms → 6.6ms |  7.9ms → 18.4ms | `Pause Young (Concurrent Start)` |
| +222.3% | +20.26ms |   2.3% → 6.9% |    9.1ms → 29.4ms |  10 → 8 |   0.9ms → 3.7ms |  1.8ms → 10.7ms | `Pause Remark`                   |
|  -22.7% | -11.87ms |  13.2% → 9.5% |   52.3ms → 40.4ms |       1 | 52.3ms → 40.4ms | 52.3ms → 40.4ms | `Pause Full`                     |
|  -23.1% |  -6.72ms |   7.4% → 5.3% |   29.1ms → 22.4ms |   8 → 7 |   3.6ms → 3.2ms |   7.4ms → 6.8ms | `Pause Young (Mixed)`            |
|   -1.1% |  -2.64ms | 58.7% → 54.1% | 232.2ms → 229.6ms | 43 → 45 |   5.4ms → 5.1ms | 19.3ms → 18.5ms | `Pause Young (Normal)`           |

##### `Concurrent Mark`

| Change |    Delta |             % |              Time |  Count |            Mean |               Max | Child                        |
| -----: | -------: | ------------: | ----------------: | -----: | --------------: | ----------------: | ---------------------------- |
| -11.4% | -77.98ms | 97.8% → 93.4% | 686.6ms → 608.7ms | 11 → 8 | 62.4ms → 76.1ms | 120.6ms → 172.5ms | `Concurrent Mark From Roots` |
| -19.1% | -44.00µs |         <0.1% |             0.2ms | 10 → 8 | 23.0µs → 23.3µs |   28.0µs → 41.0µs | `Concurrent Preclean`        |

##### `Pause Full`

| Change |   Delta |             % |            Time | Count |            Mean |             Max | Child                         |
| -----: | ------: | ------------: | --------------: | ----: | --------------: | --------------: | ----------------------------- |
| -30.5% | -7.46ms | 46.8% → 42.1% | 24.5ms → 17.0ms |     1 | 24.5ms → 17.0ms | 24.5ms → 17.0ms | `Phase 1: Mark live objects`  |
| -47.6% | -5.21ms | 21.0% → 14.2% |  11.0ms → 5.7ms |     1 |  11.0ms → 5.7ms |  11.0ms → 5.7ms | `Phase 4: Compact heap`       |
| +14.0% | +0.43ms |   5.9% → 8.6% |   3.1ms → 3.5ms |     1 |   3.1ms → 3.5ms |   3.1ms → 3.5ms | `Phase 5: Reset Metadata`     |
|  +3.2% | +0.29ms | 17.6% → 23.5% |   9.2ms → 9.5ms |     1 |   9.2ms → 9.5ms |   9.2ms → 9.5ms | `Phase 3: Adjust pointers`    |
|  +7.6% | +0.24ms |   6.0% → 8.4% |   3.2ms → 3.4ms |     1 |   3.2ms → 3.4ms |   3.2ms → 3.4ms | `Phase 2: Prepare compaction` |

##### `Pause Young (Mixed)`

| Change |   Delta |             % |            Time | Count |          Mean |           Max | Child                          |
| -----: | ------: | ------------: | --------------: | ----: | ------------: | ------------: | ------------------------------ |
| -16.0% | -2.76ms | 59.3% → 64.8% | 17.3ms → 14.5ms | 8 → 7 | 2.2ms → 2.1ms | 3.4ms → 5.3ms | `Evacuate Collection Set`      |
| -33.3% | -0.79ms |   8.1% → 7.1% |   2.4ms → 1.6ms | 8 → 7 | 0.3ms → 0.2ms | 0.7ms → 0.6ms | `Post Evacuate Collection Set` |
| -15.4% | -0.21ms |   4.7% → 5.1% |   1.4ms → 1.2ms | 8 → 7 |         0.2ms | 0.6ms → 0.4ms | `Pre Evacuate Collection Set`  |
| +21.5% | +0.14ms |   2.2% → 3.5% |   0.7ms → 0.8ms | 8 → 7 |         0.1ms | 0.2ms → 0.3ms | `Merge Heap Roots`             |

##### `Pause Young (Normal)`

| Change |    Delta |             % |              Time |   Count |          Mean |             Max | Child                          |
| -----: | -------: | ------------: | ----------------: | ------: | ------------: | --------------: | ------------------------------ |
|  +6.2% | +10.91ms | 76.0% → 81.6% | 176.4ms → 187.3ms | 43 → 45 | 4.1ms → 4.2ms | 16.4ms → 16.5ms | `Evacuate Collection Set`      |
| -49.5% |  -7.15ms |   6.2% → 3.2% |    14.4ms → 7.3ms | 43 → 45 | 0.3ms → 0.2ms |   5.3ms → 1.2ms | `Pre Evacuate Collection Set`  |
| -39.3% |  -6.51ms |   7.1% → 4.4% |   16.6ms → 10.1ms | 43 → 45 | 0.4ms → 0.2ms |   3.4ms → 0.9ms | `Post Evacuate Collection Set` |
| -26.4% |  -1.28ms |   2.1% → 1.6% |     4.9ms → 3.6ms | 43 → 45 |         0.1ms |           0.3ms | `Merge Heap Roots`             |

##### `Pause Young (Prepare Mixed)`

| Change |   Delta |             % |            Time | Count |          Mean |           Max | Child                          |
| -----: | ------: | ------------: | --------------: | ----: | ------------: | ------------: | ------------------------------ |
| -46.4% | -1.08ms |   9.8% → 5.3% |   2.3ms → 1.3ms |     8 | 0.3ms → 0.2ms | 0.4ms → 0.3ms | `Post Evacuate Collection Set` |
| -38.7% | -0.48ms |   5.2% → 3.2% |   1.2ms → 0.8ms |     8 | 0.2ms → 0.1ms | 0.6ms → 0.2ms | `Pre Evacuate Collection Set`  |
| -27.5% | -0.22ms |   3.4% → 2.5% |   0.8ms → 0.6ms |     8 |         0.1ms | 0.2ms → 0.1ms | `Merge Heap Roots`             |
|  +0.3% | +0.05ms | 71.1% → 71.9% | 16.9ms → 17.0ms |     8 |         2.1ms | 4.7ms → 5.1ms | `Evacuate Collection Set`      |

### Count

#### Regressions

Thread spans with the largest increase in occurrences recorded. Categories account for at least 1.0% of self time on the base or the current side.

##### Garbage collection pause

| Change | Delta |           % |   Count | Span                   |
| -----: | ----: | ----------: | ------: | ---------------------- |
|  +4.7% |    +2 | 4.5% → 5.1% | 43 → 45 | `Pause Young (Normal)` |

#### Improvements

Thread spans with the largest decrease in occurrences recorded. Categories account for at least 1.0% of self time on the base or the current side.

| Change | Delta |             % |   Count | Span                                                   |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------ |
|  -7.3% |    -7 | 10.0% → 10.1% | 96 → 89 | `Safepoint`                                            |
|  -7.3% |    -7 | 10.0% → 10.1% | 96 → 89 | `Reaching safepoint`                                   |
|  -7.3% |    -7 | 10.0% → 10.1% | 96 → 89 | `Safepoint cleanup`                                    |
|  -7.3% |    -7 | 10.0% → 10.1% | 96 → 89 | `At safepoint`                                         |
|  -7.3% |    -7 | 10.0% → 10.1% | 96 → 89 | `Leaving safepoint`                                    |
| -26.7% |    -4 |   1.6% → 1.2% | 15 → 11 | `Pause Young (Concurrent Start)`                       |
|  -4.1% |    -3 |   7.7% → 8.0% | 74 → 71 | `Pre Evacuate Collection Set`                          |
|  -4.1% |    -3 |   7.7% → 8.0% | 74 → 71 | `Merge Heap Roots`                                     |
|  -4.1% |    -3 |   7.7% → 8.0% | 74 → 71 | `Evacuate Collection Set`                              |
|  -4.1% |    -3 |   7.7% → 8.0% | 74 → 71 | `Post Evacuate Collection Set`                         |
| -21.4% |    -3 |   1.5% → 1.2% | 14 → 11 | `Concurrent Clear Claimed Marks`                       |
| -21.4% |    -3 |   1.5% → 1.2% | 14 → 11 | `Concurrent Cleanup for Next Mark`                     |
| -27.3% |    -3 |   1.1% → 0.9% |  11 → 8 | `Concurrent Scan Root Regions`                         |
| -27.3% |    -3 |   1.1% → 0.9% |  11 → 8 | `Concurrent Mark`                                      |
| -27.3% |    -3 |   1.1% → 0.9% |  11 → 8 | `Concurrent Mark From Roots`                           |
| -20.0% |    -2 |   1.0% → 0.9% |  10 → 8 | `Concurrent Preclean`                                  |
| -20.0% |    -2 |   1.0% → 0.9% |  10 → 8 | `Concurrent Rebuild Remembered Sets and Scrub Regions` |
| -20.0% |    -2 |   1.0% → 0.9% |  10 → 8 | `Pause Remark`                                         |
| -20.0% |    -2 |   1.0% → 0.9% |  10 → 8 | `Pause Cleanup`                                        |
| -12.5% |    -1 |          0.8% |   8 → 7 | `Pause Young (Mixed)`                                  |

##### Garbage collection

| Change | Delta |           % |   Count | Span                                                   |
| -----: | ----: | ----------: | ------: | ------------------------------------------------------ |
| -21.4% |    -3 | 1.5% → 1.2% | 14 → 11 | `Concurrent Clear Claimed Marks`                       |
| -21.4% |    -3 | 1.5% → 1.2% | 14 → 11 | `Concurrent Cleanup for Next Mark`                     |
| -27.3% |    -3 | 1.1% → 0.9% |  11 → 8 | `Concurrent Scan Root Regions`                         |
| -27.3% |    -3 | 1.1% → 0.9% |  11 → 8 | `Concurrent Mark`                                      |
| -27.3% |    -3 | 1.1% → 0.9% |  11 → 8 | `Concurrent Mark From Roots`                           |
| -20.0% |    -2 | 1.0% → 0.9% |  10 → 8 | `Concurrent Preclean`                                  |
| -20.0% |    -2 | 1.0% → 0.9% |  10 → 8 | `Concurrent Rebuild Remembered Sets and Scrub Regions` |

##### Garbage collection pause

| Change | Delta |           % |   Count | Span                             |
| -----: | ----: | ----------: | ------: | -------------------------------- |
| -26.7% |    -4 | 1.6% → 1.2% | 15 → 11 | `Pause Young (Concurrent Start)` |
|  -4.1% |    -3 | 7.7% → 8.0% | 74 → 71 | `Pre Evacuate Collection Set`    |
|  -4.1% |    -3 | 7.7% → 8.0% | 74 → 71 | `Merge Heap Roots`               |
|  -4.1% |    -3 | 7.7% → 8.0% | 74 → 71 | `Evacuate Collection Set`        |
|  -4.1% |    -3 | 7.7% → 8.0% | 74 → 71 | `Post Evacuate Collection Set`   |
| -20.0% |    -2 | 1.0% → 0.9% |  10 → 8 | `Pause Remark`                   |
| -20.0% |    -2 | 1.0% → 0.9% |  10 → 8 | `Pause Cleanup`                  |
| -12.5% |    -1 |        0.8% |   8 → 7 | `Pause Young (Mixed)`            |

##### Other

| Change | Delta |             % |   Count | Span                 |
| -----: | ----: | ------------: | ------: | -------------------- |
|  -7.3% |    -7 | 10.0% → 10.1% | 96 → 89 | `Safepoint`          |
|  -7.3% |    -7 | 10.0% → 10.1% | 96 → 89 | `Reaching safepoint` |
|  -7.3% |    -7 | 10.0% → 10.1% | 96 → 89 | `Safepoint cleanup`  |
|  -7.3% |    -7 | 10.0% → 10.1% | 96 → 89 | `At safepoint`       |
|  -7.3% |    -7 | 10.0% → 10.1% | 96 → 89 | `Leaving safepoint`  |

## Longest async spans

Spans of operations that stay pending while threads do other work. Async spans overlap one another, so their times can sum to more than the trace's duration.

### Elapsed time

#### Regressions

Async spans with the largest increase in time elapsed from start to end.

| Change |     Delta |          Time |  Count |              Mean |               Max | Span                    |
| -----: | --------: | ------------: | -----: | ----------------: | ----------------: | ----------------------- |
| +12.1% | +145.19ms | 1.20s → 1.34s | 11 → 8 | 108.8ms → 167.7ms | 174.2ms → 288.7ms | `Concurrent Mark Cycle` |

#### Improvements

Async spans with the largest decrease in time elapsed from start to end.

| Change |   Delta |          Time | Count |          Mean |           Max | Span                    |
| -----: | ------: | ------------: | ----: | ------------: | ------------: | ----------------------- |
| -64.0% | -0.67ms | 1.1ms → 0.4ms | 4 → 3 | 0.3ms → 0.1ms | 0.4ms → 0.2ms | `Concurrent Undo Cycle` |

#### Children

Child spans with the largest change in contribution to each span's elapsed time.

##### `Concurrent Mark Cycle`

| Change |     Delta |             % |              Time |  Count |            Mean |               Max | Child                                                  |
| -----: | --------: | ------------: | ----------------: | -----: | --------------: | ----------------: | ------------------------------------------------------ |
| +97.1% | +223.08ms | 19.2% → 33.7% | 229.7ms → 452.8ms | 10 → 8 | 23.0ms → 56.6ms |   53.4ms → 95.4ms | `Concurrent Rebuild Remembered Sets and Scrub Regions` |
| -33.8% |  -68.99ms | 17.1% → 10.1% | 204.1ms → 135.1ms | 11 → 8 | 18.6ms → 16.9ms |   31.1ms → 25.2ms | `Concurrent Scan Root Regions`                         |
|  -7.1% |  -50.03ms | 58.7% → 48.6% | 701.9ms → 651.9ms | 11 → 8 | 63.8ms → 81.5ms | 121.5ms → 173.8ms | `Concurrent Mark`                                      |
| +40.9% |  +19.58ms |   4.0% → 5.0% |   47.9ms → 67.5ms | 10 → 8 |   4.8ms → 8.4ms |   11.9ms → 15.6ms | `Concurrent Cleanup for Next Mark`                     |
| +68.9% |   +0.19ms |         <0.1% |     0.3ms → 0.5ms | 10 → 8 |  28.0µs → 0.1ms |             0.1ms | `Concurrent Clear Claimed Marks`                       |

##### `Concurrent Undo Cycle`

| Change |   Delta |             % |          Time | Count |           Mean |            Max | Child                              |
| -----: | ------: | ------------: | ------------: | ----: | -------------: | -------------: | ---------------------------------- |
| -73.7% | -0.31ms | 39.4% → 28.8% | 0.4ms → 0.1ms | 4 → 3 | 0.1ms → 36.3µs |  0.2ms → 0.1ms | `Concurrent Cleanup for Next Mark` |
| -65.2% | -0.14ms | 19.9% → 19.3% | 0.2ms → 0.1ms | 4 → 3 | 0.1ms → 24.3µs | 0.1ms → 32.0µs | `Concurrent Clear Claimed Marks`   |

### Count

#### Improvements

Async spans with the largest decrease in occurrences recorded.

| Change | Delta |             % |  Count | Span                    |
| -----: | ----: | ------------: | -----: | ----------------------- |
| -27.3% |    -3 | 73.3% → 72.7% | 11 → 8 | `Concurrent Mark Cycle` |
| -25.0% |    -1 | 26.7% → 27.3% |  4 → 3 | `Concurrent Undo Cycle` |

## Most frequent instants

### Count

#### Improvements

Instants with the largest decrease in occurrences recorded. Categories account for at least 1.0% of instants on the base or the current side.

##### Garbage collection

|  Change | Delta |             % | Count | Instant                 |
| ------: | ----: | ------------: | ----: | ----------------------- |
| removed |    -1 | 100.0% → 0.0% | 1 → 0 | `Concurrent Mark Abort` |

## Gauges

Gauges with the largest relative change in their last reading. Means are weighted by how long each level lasted.

| Gauge                             | Change |    Delta | Readings |                                    Min |                Mean |                                   Max |              First |                Last | Trend                                         |
| --------------------------------- | -----: | -------: | -------: | -------------------------------------: | ------------------: | ------------------------------------: | -----------------: | ------------------: | --------------------------------------------- |
| `Heap used before collection`     | +87.7% | +128 MiB |  95 → 88 |    24 MiB at 577.7ms → 24 MiB at 1.72s |   227 MiB → 220 MiB |   278 MiB at 4.99s → 291 MiB at 8.64s |             24 MiB |   146 MiB → 274 MiB | `·▂▄▇███▇███▇███▇▇▇▇█ → ···▁▃▇██████▇███████` |
| `Metaspace used after collection` |  +6.4% | +761 KiB |  75 → 72 | 8.6 MiB at 597.0ms → 8.54 MiB at 1.73s | 11.4 MiB → 12.2 MiB | 11.7 MiB at 6.76s → 12.4 MiB at 8.41s | 8.6 MiB → 8.54 MiB | 11.7 MiB → 12.4 MiB | `·▁▁▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇ → ···▁████████████████` |
| `Heap capacity after collection`  |  +3.4% |  +10 MiB |  95 → 88 |  294 MiB at 997.0ms → 297 MiB at 2.49s |   300 MiB → 309 MiB | 400 MiB at 597.0ms → 400 MiB at 1.73s |            400 MiB |   294 MiB → 304 MiB | `·██▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁ → ···██▁▁▁▁▁▁▁▁▁▁▁▃▂▂▂` |
| `Heap used after collection`      |  -3.1% |   -3 MiB |  95 → 88 |      4 MiB at 597.0ms → 4 MiB at 1.73s |   107 MiB → 103 MiB |   259 MiB at 7.01s → 250 MiB at 8.73s |              4 MiB |     96 MiB → 93 MiB | `·▂▃▃▄▄▅▃▄▄▄▅▄▄▅▆▇█▇▇ → ···▁▃▃▄▄▅▆▄▄▅▄▄▆▅█▆▇` |
