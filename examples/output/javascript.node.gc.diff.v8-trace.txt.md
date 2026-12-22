# Trace diff

Recorded 5,627 → 5,643 events (+16, +0.3%) over 11.84s → 12.60s (+758.00ms, +6.4%).

| Category                 | Change |     Delta |             % |            Time |         Count |
| ------------------------ | -----: | --------: | ------------: | --------------: | ------------: |
| Compilation              |  -6.8% | -466.58ms | 57.9% → 50.7% |   6.86s → 6.39s | 3,196 → 3,193 |
| Garbage collection       | +22.4% | +300.08ms | 11.3% → 13.0% |   1.34s → 1.64s |     129 → 130 |
| Garbage collection pause | +21.3% | +204.43ms |   8.1% → 9.2% | 959.2ms → 1.16s | 2,302 → 2,320 |

## Threads

Threads with the largest change in time in spans.

| Change |     Delta |           % |            Time |         Count | Thread      |
| -----: | --------: | ----------: | --------------: | ------------: | ----------- |
| +21.3% | +204.43ms | 8.1% → 9.2% | 959.2ms → 1.16s | 2,302 → 2,320 | `Isolate 1` |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

#### Regressions

Thread spans with the largest increase in time, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

|   Change |     Delta |            % |              Time |     Count |              Mean |               Max | Span                                    |
| -------: | --------: | -----------: | ----------------: | --------: | ----------------: | ----------------: | --------------------------------------- |
|   +66.0% | +262.22ms |  3.4% → 5.2% | 397.5ms → 659.7ms | 121 → 122 |     3.3ms → 5.4ms |   20.4ms → 34.1ms | `scavenge.parallel`                     |
|   +23.7% | +218.48ms |  7.8% → 9.1% |   921.8ms → 1.14s | 121 → 122 |     7.6ms → 9.3ms |  42.3ms → 119.4ms | `background.scavenge.parallel`          |
|   +19.4% |  +81.00ms |  3.5% → 4.0% | 417.9ms → 498.9ms |         2 | 209.0ms → 249.5ms | 357.8ms → 413.7ms | `background.mark`                       |
| +1041.9% |  +32.30ms | <0.1% → 0.3% |    3.1ms → 35.4ms |         2 |    1.6ms → 17.7ms |    2.8ms → 35.1ms | `clear.weak_references`                 |
|  +644.7% |  +30.30ms | <0.1% → 0.3% |    4.7ms → 35.0ms |         2 |    2.4ms → 17.5ms |    4.7ms → 34.1ms | `Incremental marking`                   |
|  +600.0% |   +7.20ms | <0.1% → 0.1% |     1.2ms → 8.4ms |         2 |     0.6ms → 4.2ms |     1.1ms → 7.3ms | `mark.full_closure_parallel`            |
|      new |   +5.10ms | 0.0% → <0.1% |       0ms → 5.1ms |         2 |       0ms → 2.6ms |       0ms → 5.1ms | `finish.sweep_array_buffers`            |
|      new |   +3.16ms | 0.0% → <0.1% |       0ms → 3.2ms | 121 → 122 |      0ms → 25.9µs |       0ms → 2.8ms | `scavenge.update_refs`                  |
|  +750.0% |   +3.00ms |        <0.1% |     0.4ms → 3.4ms |         2 |     0.2ms → 1.7ms |     0.4ms → 3.4ms | `sweep.old`                             |
|   +47.2% |   +2.44ms | <0.1% → 0.1% |     5.2ms → 7.6ms | 121 → 122 |    42.7µs → 0.1ms |     0.5ms → 0.7ms | `scavenge.free_remembered_set`          |
|   +77.8% |   +0.70ms |        <0.1% |     0.9ms → 1.6ms |         2 |     0.5ms → 0.8ms |     0.5ms → 1.2ms | `evacuate.update_pointers.to_new_roots` |
|  +100.0% |   +0.50ms |        <0.1% |     0.5ms → 1.0ms |         2 |     0.3ms → 0.5ms |     0.3ms → 0.7ms | `mark.roots`                            |
|  +250.0% |   +0.50ms |        <0.1% |     0.2ms → 0.7ms |         2 |     0.1ms → 0.4ms |     0.2ms → 0.7ms | `incremental.embedder_tracing`          |
|      new |   +0.47ms | 0.0% → <0.1% |       0ms → 0.5ms |         2 |       0ms → 0.2ms |       0ms → 0.5ms | `Mark-Compact`                          |
|   +23.5% |   +0.40ms |        <0.1% |     1.7ms → 2.1ms |         2 |     0.9ms → 1.1ms |     1.7ms → 1.9ms | `background.evacuate.copy`              |
|   +14.8% |   +0.40ms |        <0.1% |     2.7ms → 3.1ms |         2 |     1.4ms → 1.6ms |     1.6ms → 2.8ms | `evacuate.rebalance`                    |
|      new |   +0.30ms | 0.0% → <0.1% |       0ms → 0.3ms |         2 |       0ms → 0.2ms |       0ms → 0.3ms | `background.sweep`                      |
|      new |   +0.10ms | 0.0% → <0.1% |       0ms → 0.1ms |         2 |       0ms → 0.1ms |       0ms → 0.1ms | `evacuate.update_pointers`              |
|   +50.0% |   +0.10ms |        <0.1% |     0.2ms → 0.3ms |         2 |     0.1ms → 0.2ms |     0.1ms → 0.2ms | `evacuate.prologue`                     |
|  +100.0% |   +0.10ms |        <0.1% |     0.1ms → 0.2ms |         2 |             0.1ms |             0.1ms | `mark.ephemeron.marking`                |

##### Garbage collection

| Change |     Delta |            % |              Time |     Count |              Mean |               Max | Span                           |
| -----: | --------: | -----------: | ----------------: | --------: | ----------------: | ----------------: | ------------------------------ |
| +23.7% | +218.48ms |  7.8% → 9.1% |   921.8ms → 1.14s | 121 → 122 |     7.6ms → 9.3ms |  42.3ms → 119.4ms | `background.scavenge.parallel` |
| +19.4% |  +81.00ms |  3.5% → 4.0% | 417.9ms → 498.9ms |         2 | 209.0ms → 249.5ms | 357.8ms → 413.7ms | `background.mark`              |
| +23.5% |   +0.40ms |        <0.1% |     1.7ms → 2.1ms |         2 |     0.9ms → 1.1ms |     1.7ms → 1.9ms | `background.evacuate.copy`     |
|    new |   +0.30ms | 0.0% → <0.1% |       0ms → 0.3ms |         2 |       0ms → 0.2ms |       0ms → 0.3ms | `background.sweep`             |

##### Garbage collection pause

|   Change |     Delta |            % |              Time |     Count |           Mean |             Max | Span                                    |
| -------: | --------: | -----------: | ----------------: | --------: | -------------: | --------------: | --------------------------------------- |
|   +66.0% | +262.22ms |  3.4% → 5.2% | 397.5ms → 659.7ms | 121 → 122 |  3.3ms → 5.4ms | 20.4ms → 34.1ms | `scavenge.parallel`                     |
| +1041.9% |  +32.30ms | <0.1% → 0.3% |    3.1ms → 35.4ms |         2 | 1.6ms → 17.7ms |  2.8ms → 35.1ms | `clear.weak_references`                 |
|  +644.7% |  +30.30ms | <0.1% → 0.3% |    4.7ms → 35.0ms |         2 | 2.4ms → 17.5ms |  4.7ms → 34.1ms | `Incremental marking`                   |
|  +600.0% |   +7.20ms | <0.1% → 0.1% |     1.2ms → 8.4ms |         2 |  0.6ms → 4.2ms |   1.1ms → 7.3ms | `mark.full_closure_parallel`            |
|      new |   +5.10ms | 0.0% → <0.1% |       0ms → 5.1ms |         2 |    0ms → 2.6ms |     0ms → 5.1ms | `finish.sweep_array_buffers`            |
|      new |   +3.16ms | 0.0% → <0.1% |       0ms → 3.2ms | 121 → 122 |   0ms → 25.9µs |     0ms → 2.8ms | `scavenge.update_refs`                  |
|  +750.0% |   +3.00ms |        <0.1% |     0.4ms → 3.4ms |         2 |  0.2ms → 1.7ms |   0.4ms → 3.4ms | `sweep.old`                             |
|   +47.2% |   +2.44ms | <0.1% → 0.1% |     5.2ms → 7.6ms | 121 → 122 | 42.7µs → 0.1ms |   0.5ms → 0.7ms | `scavenge.free_remembered_set`          |
|   +77.8% |   +0.70ms |        <0.1% |     0.9ms → 1.6ms |         2 |  0.5ms → 0.8ms |   0.5ms → 1.2ms | `evacuate.update_pointers.to_new_roots` |
|  +100.0% |   +0.50ms |        <0.1% |     0.5ms → 1.0ms |         2 |  0.3ms → 0.5ms |   0.3ms → 0.7ms | `mark.roots`                            |
|  +250.0% |   +0.50ms |        <0.1% |     0.2ms → 0.7ms |         2 |  0.1ms → 0.4ms |   0.2ms → 0.7ms | `incremental.embedder_tracing`          |
|      new |   +0.47ms | 0.0% → <0.1% |       0ms → 0.5ms |         2 |    0ms → 0.2ms |     0ms → 0.5ms | `Mark-Compact`                          |
|   +14.8% |   +0.40ms |        <0.1% |     2.7ms → 3.1ms |         2 |  1.4ms → 1.6ms |   1.6ms → 2.8ms | `evacuate.rebalance`                    |
|      new |   +0.10ms | 0.0% → <0.1% |       0ms → 0.1ms |         2 |    0ms → 0.1ms |     0ms → 0.1ms | `evacuate.update_pointers`              |
|   +50.0% |   +0.10ms |        <0.1% |     0.2ms → 0.3ms |         2 |  0.1ms → 0.2ms |   0.1ms → 0.2ms | `evacuate.prologue`                     |
|  +100.0% |   +0.10ms |        <0.1% |     0.1ms → 0.2ms |         2 |          0.1ms |           0.1ms | `mark.ephemeron.marking`                |
|      new |   +0.10ms | 0.0% → <0.1% |       0ms → 0.1ms |         2 |    0ms → 0.1ms |     0ms → 0.1ms | `mark.embedder_prologue`                |
|  +100.0% |   +0.10ms |        <0.1% |     0.1ms → 0.2ms |         2 |          0.1ms |   0.1ms → 0.2ms | `clear`                                 |
|      new |  +10.00µs | 0.0% → <0.1% |      0ms → 10.0µs | 123 → 124 |    0ms → 0.1µs |    0ms → 10.0µs | `heap.prologue`                         |
|      new |  +<0.01µs | 0.0% → <0.1% |      0ms → <0.1µs |         2 |   0ms → <0.1µs |    0ms → <0.1µs | `evacuate`                              |

#### Improvements

Thread spans with the largest decrease in time, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |             % |              Time |         Count |            Mean |              Max | Span                                  |
| ------: | --------: | ------------: | ----------------: | ------------: | --------------: | ---------------: | ------------------------------------- |
|   -6.8% | -465.08ms | 57.9% → 50.7% |     6.85s → 6.39s | 1,595 → 1,590 |   4.3ms → 4.0ms | 111.5ms → 76.8ms | `turbofan`                            |
|  -22.7% |  -96.94ms |   3.6% → 2.6% | 427.9ms → 330.9ms |     121 → 122 |   3.5ms → 2.7ms |  20.9ms → 16.6ms | `scavenge`                            |
|  -36.7% |   -9.09ms |   0.2% → 0.1% |   24.8ms → 15.7ms |     121 → 122 |   0.2ms → 0.1ms |    7.5ms → 0.6ms | `scavenge.roots`                      |
|  -14.8% |   -7.27ms |   0.4% → 0.3% |   49.0ms → 41.8ms |     121 → 122 |   0.4ms → 0.3ms |    6.8ms → 5.5ms | `Scavenge`                            |
|  -67.0% |   -6.50ms |  0.1% → <0.1% |     9.7ms → 3.2ms |             2 |   4.9ms → 1.6ms |    7.8ms → 2.1ms | `evacuate.copy`                       |
|  -90.0% |   -5.93ms |  0.1% → <0.1% |     6.6ms → 0.7ms |     121 → 122 |   0.1ms → 5.4µs |    3.7ms → 0.5ms | `scavenge.sweep_array_buffers`        |
| removed |   -5.00ms |  <0.1% → 0.0% |       5.0ms → 0ms |             2 |     2.5ms → 0ms |      5.0ms → 0ms | `sweep.start_jobs`                    |
|  -89.3% |   -5.00ms |         <0.1% |     5.6ms → 0.6ms |             2 |   2.8ms → 0.3ms |    5.1ms → 0.4ms | `finish`                              |
|  -58.0% |   -4.00ms |  0.1% → <0.1% |     6.9ms → 2.9ms |             2 |   3.5ms → 1.5ms |    6.5ms → 2.5ms | `incremental.sweep_array_buffers`     |
|  -86.1% |   -3.10ms |         <0.1% |     3.6ms → 0.5ms |             2 |   1.8ms → 0.3ms |    3.6ms → 0.4ms | `sweep`                               |
|  -35.5% |   -1.50ms |         <0.1% |     4.2ms → 2.7ms |             2 |   2.1ms → 1.4ms |    2.4ms → 1.7ms | `turbofan OSR`                        |
|  -66.7% |   -0.80ms |         <0.1% |     1.2ms → 0.4ms |             2 |   0.6ms → 0.2ms |    0.6ms → 0.4ms | `clear.join_job`                      |
|  -40.0% |   -0.20ms |         <0.1% |     0.5ms → 0.3ms |             2 |   0.3ms → 0.2ms |    0.5ms → 0.2ms | `clear.maps`                          |
|  -16.7% |   -0.20ms |         <0.1% |     1.2ms → 1.0ms |             2 |   0.6ms → 0.5ms |    0.9ms → 0.8ms | `evacuate.update_pointers.slots.main` |
| removed |   -0.20ms |  <0.1% → 0.0% |       0.2ms → 0ms |             2 |     0.1ms → 0ms |      0.2ms → 0ms | `mark`                                |
| removed |   -0.10ms |  <0.1% → 0.0% |       0.1ms → 0ms |             2 |     0.1ms → 0ms |      0.1ms → 0ms | `mark.full_closure`                   |
| removed |   -0.10ms |  <0.1% → 0.0% |       0.1ms → 0ms |             2 |     0.1ms → 0ms |      0.1ms → 0ms | `background.evacuate.update_pointers` |
| removed |  -30.00µs |  <0.1% → 0.0% |      30.0µs → 0ms |     123 → 124 |     0.2µs → 0ms |     30.0µs → 0ms | `time_to_safepoint`                   |
|  -20.0% |  -10.00µs |         <0.1% |    0.1ms → 40.0µs |             2 | 25.0µs → 20.0µs |  30.0µs → 20.0µs | `heap.embedder_tracing_epilogue`      |

##### Compilation

| Change |     Delta |             % |          Time |         Count |          Mean |              Max | Span           |
| -----: | --------: | ------------: | ------------: | ------------: | ------------: | ---------------: | -------------- |
|  -6.8% | -465.08ms | 57.9% → 50.7% | 6.85s → 6.39s | 1,595 → 1,590 | 4.3ms → 4.0ms | 111.5ms → 76.8ms | `turbofan`     |
| -35.5% |   -1.50ms |         <0.1% | 4.2ms → 2.7ms |             2 | 2.1ms → 1.4ms |    2.4ms → 1.7ms | `turbofan OSR` |

##### Garbage collection

|  Change |   Delta |            % |        Time | Count |        Mean |         Max | Span                                  |
| ------: | ------: | -----------: | ----------: | ----: | ----------: | ----------: | ------------------------------------- |
| removed | -0.10ms | <0.1% → 0.0% | 0.1ms → 0ms |     2 | 0.1ms → 0ms | 0.1ms → 0ms | `background.evacuate.update_pointers` |

##### Garbage collection pause

|  Change |    Delta |            % |              Time |     Count |            Mean |             Max | Span                                  |
| ------: | -------: | -----------: | ----------------: | --------: | --------------: | --------------: | ------------------------------------- |
|  -22.7% | -96.94ms |  3.6% → 2.6% | 427.9ms → 330.9ms | 121 → 122 |   3.5ms → 2.7ms | 20.9ms → 16.6ms | `scavenge`                            |
|  -36.7% |  -9.09ms |  0.2% → 0.1% |   24.8ms → 15.7ms | 121 → 122 |   0.2ms → 0.1ms |   7.5ms → 0.6ms | `scavenge.roots`                      |
|  -14.8% |  -7.27ms |  0.4% → 0.3% |   49.0ms → 41.8ms | 121 → 122 |   0.4ms → 0.3ms |   6.8ms → 5.5ms | `Scavenge`                            |
|  -67.0% |  -6.50ms | 0.1% → <0.1% |     9.7ms → 3.2ms |         2 |   4.9ms → 1.6ms |   7.8ms → 2.1ms | `evacuate.copy`                       |
|  -90.0% |  -5.93ms | 0.1% → <0.1% |     6.6ms → 0.7ms | 121 → 122 |   0.1ms → 5.4µs |   3.7ms → 0.5ms | `scavenge.sweep_array_buffers`        |
| removed |  -5.00ms | <0.1% → 0.0% |       5.0ms → 0ms |         2 |     2.5ms → 0ms |     5.0ms → 0ms | `sweep.start_jobs`                    |
|  -89.3% |  -5.00ms |        <0.1% |     5.6ms → 0.6ms |         2 |   2.8ms → 0.3ms |   5.1ms → 0.4ms | `finish`                              |
|  -58.0% |  -4.00ms | 0.1% → <0.1% |     6.9ms → 2.9ms |         2 |   3.5ms → 1.5ms |   6.5ms → 2.5ms | `incremental.sweep_array_buffers`     |
|  -86.1% |  -3.10ms |        <0.1% |     3.6ms → 0.5ms |         2 |   1.8ms → 0.3ms |   3.6ms → 0.4ms | `sweep`                               |
|  -66.7% |  -0.80ms |        <0.1% |     1.2ms → 0.4ms |         2 |   0.6ms → 0.2ms |   0.6ms → 0.4ms | `clear.join_job`                      |
|  -40.0% |  -0.20ms |        <0.1% |     0.5ms → 0.3ms |         2 |   0.3ms → 0.2ms |   0.5ms → 0.2ms | `clear.maps`                          |
|  -16.7% |  -0.20ms |        <0.1% |     1.2ms → 1.0ms |         2 |   0.6ms → 0.5ms |   0.9ms → 0.8ms | `evacuate.update_pointers.slots.main` |
| removed |  -0.20ms | <0.1% → 0.0% |       0.2ms → 0ms |         2 |     0.1ms → 0ms |     0.2ms → 0ms | `mark`                                |
| removed |  -0.10ms | <0.1% → 0.0% |       0.1ms → 0ms |         2 |     0.1ms → 0ms |     0.1ms → 0ms | `mark.full_closure`                   |
| removed | -30.00µs | <0.1% → 0.0% |      30.0µs → 0ms | 123 → 124 |     0.2µs → 0ms |    30.0µs → 0ms | `time_to_safepoint`                   |
|  -20.0% | -10.00µs |        <0.1% |    0.1ms → 40.0µs |         2 | 25.0µs → 20.0µs | 30.0µs → 20.0µs | `heap.embedder_tracing_epilogue`      |

#### Parents

Parent spans with the largest change in contribution to each span's self time.

##### `scavenge.parallel`

| Change |     Delta |      % |              Time |     Count |          Mean |             Max | Parent     |
| -----: | --------: | -----: | ----------------: | --------: | ------------: | --------------: | ---------- |
| +66.0% | +262.22ms | 100.0% | 397.5ms → 659.7ms | 121 → 122 | 3.3ms → 5.4ms | 20.4ms → 34.1ms | `scavenge` |

##### `clear.weak_references`

|   Change |    Delta |      % |           Time | Count |           Mean |            Max | Parent  |
| -------: | -------: | -----: | -------------: | ----: | -------------: | -------------: | ------- |
| +1041.9% | +32.30ms | 100.0% | 3.1ms → 35.4ms |     2 | 1.6ms → 17.7ms | 2.8ms → 35.1ms | `clear` |

##### `mark.full_closure_parallel`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------ |
| +600.0% | +7.20ms | 100.0% | 1.2ms → 8.4ms |     2 | 0.6ms → 4.2ms | 1.1ms → 7.3ms | `mark` |

##### `finish.sweep_array_buffers`

| Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent   |
| -----: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | -------- |
|    new | +5.10ms | 0.0% → 100.0% | 0ms → 5.1ms |     2 | 0ms → 2.6ms | 0ms → 5.1ms | `finish` |

##### `scavenge.update_refs`

| Change |   Delta |             % |        Time |     Count |         Mean |         Max | Parent     |
| -----: | ------: | ------------: | ----------: | --------: | -----------: | ----------: | ---------- |
|    new | +3.16ms | 0.0% → 100.0% | 0ms → 3.2ms | 121 → 122 | 0ms → 25.9µs | 0ms → 2.8ms | `scavenge` |

##### `sweep.old`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent  |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------- |
| +750.0% | +3.00ms | 100.0% | 0.4ms → 3.4ms |     2 | 0.2ms → 1.7ms | 0.4ms → 3.4ms | `sweep` |

##### `scavenge.free_remembered_set`

| Change |   Delta |      % |          Time |     Count |           Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | --------: | -------------: | ------------: | ---------- |
| +47.2% | +2.44ms | 100.0% | 5.2ms → 7.6ms | 121 → 122 | 42.7µs → 0.1ms | 0.5ms → 0.7ms | `scavenge` |

##### `evacuate.update_pointers.to_new_roots`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | -------------------------- |
| +77.8% | +0.70ms | 100.0% | 0.9ms → 1.6ms |     2 | 0.5ms → 0.8ms | 0.5ms → 1.2ms | `evacuate.update_pointers` |

##### `mark.roots`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------ |
| +100.0% | +0.50ms | 100.0% | 0.5ms → 1.0ms |     2 | 0.3ms → 0.5ms | 0.3ms → 0.7ms | `mark` |

##### `incremental.embedder_tracing`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | --------------------- |
| +250.0% | +0.50ms | 100.0% | 0.2ms → 0.7ms |     2 | 0.1ms → 0.4ms | 0.2ms → 0.7ms | `Incremental marking` |

##### `evacuate.rebalance`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------- |
| +14.8% | +0.40ms | 100.0% | 2.7ms → 3.1ms |     2 | 1.4ms → 1.6ms | 1.6ms → 2.8ms | `evacuate` |

##### `evacuate.update_pointers`

| Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent     |
| -----: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ---------- |
|    new | +0.10ms | 0.0% → 100.0% | 0ms → 0.1ms |     2 | 0ms → 0.1ms | 0ms → 0.1ms | `evacuate` |

##### `evacuate.prologue`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------- |
| +50.0% | +0.10ms | 100.0% | 0.2ms → 0.3ms |     2 | 0.1ms → 0.2ms | 0.1ms → 0.2ms | `evacuate` |

##### `mark.ephemeron.marking`

|  Change |   Delta |      % |          Time | Count |  Mean |   Max | Parent |
| ------: | ------: | -----: | ------------: | ----: | ----: | ----: | ------ |
| +100.0% | +0.10ms | 100.0% | 0.1ms → 0.2ms |     2 | 0.1ms | 0.1ms | `mark` |

##### `mark.embedder_prologue`

| Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent |
| -----: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ------ |
|    new | +0.10ms | 0.0% → 100.0% | 0ms → 0.1ms |     2 | 0ms → 0.1ms | 0ms → 0.1ms | `mark` |

##### `clear`

|  Change |   Delta |      % |          Time | Count |  Mean |           Max | Parent         |
| ------: | ------: | -----: | ------------: | ----: | ----: | ------------: | -------------- |
| +100.0% | +0.10ms | 100.0% | 0.1ms → 0.2ms |     2 | 0.1ms | 0.1ms → 0.2ms | `Mark-Compact` |

##### `heap.prologue`

| Change |    Delta |             % |         Time | Count |        Mean |          Max | Parent         |
| -----: | -------: | ------------: | -----------: | ----: | ----------: | -----------: | -------------- |
|    new | +10.00µs | 0.0% → 100.0% | 0ms → 10.0µs |     2 | 0ms → 5.0µs | 0ms → 10.0µs | `Mark-Compact` |

##### `evacuate`

| Change |    Delta |             % |         Time | Count |         Mean |          Max | Parent         |
| -----: | -------: | ------------: | -----------: | ----: | -----------: | -----------: | -------------- |
|    new | +<0.01µs | 0.0% → 100.0% | 0ms → <0.1µs |     2 | 0ms → <0.1µs | 0ms → <0.1µs | `Mark-Compact` |

##### `scavenge`

| Change |    Delta |      % |              Time |     Count |          Mean |             Max | Parent     |
| -----: | -------: | -----: | ----------------: | --------: | ------------: | --------------: | ---------- |
| -22.7% | -96.94ms | 100.0% | 427.9ms → 330.9ms | 121 → 122 | 3.5ms → 2.7ms | 20.9ms → 16.6ms | `Scavenge` |

##### `scavenge.roots`

| Change |   Delta |      % |            Time |     Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | --------------: | --------: | ------------: | ------------: | ---------- |
| -36.7% | -9.09ms | 100.0% | 24.8ms → 15.7ms | 121 → 122 | 0.2ms → 0.1ms | 7.5ms → 0.6ms | `scavenge` |

##### `evacuate.copy`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------- |
| -67.0% | -6.50ms | 100.0% | 9.7ms → 3.2ms |     2 | 4.9ms → 1.6ms | 7.8ms → 2.1ms | `evacuate` |

##### `scavenge.sweep_array_buffers`

| Change |   Delta |      % |          Time |     Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | --------: | ------------: | ------------: | ---------- |
| -90.0% | -5.93ms | 100.0% | 6.6ms → 0.7ms | 121 → 122 | 0.1ms → 5.4µs | 3.7ms → 0.5ms | `scavenge` |

##### `sweep.start_jobs`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent  |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ------- |
| removed | -5.00ms | 100.0% → 0.0% | 5.0ms → 0ms |     2 | 2.5ms → 0ms | 5.0ms → 0ms | `sweep` |

##### `finish`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent         |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | -------------- |
| -89.3% | -5.00ms | 100.0% | 5.6ms → 0.6ms |     2 | 2.8ms → 0.3ms | 5.1ms → 0.4ms | `Mark-Compact` |

##### `incremental.sweep_array_buffers`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | --------------------- |
| -58.0% | -4.00ms | 100.0% | 6.9ms → 2.9ms |     2 | 3.5ms → 1.5ms | 6.5ms → 2.5ms | `Incremental marking` |

##### `sweep`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent         |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | -------------- |
| -86.1% | -3.10ms | 100.0% | 3.6ms → 0.5ms |     2 | 1.8ms → 0.3ms | 3.6ms → 0.4ms | `Mark-Compact` |

##### `clear.join_job`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent  |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------- |
| -66.7% | -0.80ms | 100.0% | 1.2ms → 0.4ms |     2 | 0.6ms → 0.2ms | 0.6ms → 0.4ms | `clear` |

##### `clear.maps`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent  |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------- |
| -40.0% | -0.20ms | 100.0% | 0.5ms → 0.3ms |     2 | 0.3ms → 0.2ms | 0.5ms → 0.2ms | `clear` |

##### `evacuate.update_pointers.slots.main`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | -------------------------- |
| -16.7% | -0.20ms | 100.0% | 1.2ms → 1.0ms |     2 | 0.6ms → 0.5ms | 0.9ms → 0.8ms | `evacuate.update_pointers` |

##### `mark`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent         |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | -------------- |
| removed | -0.20ms | 100.0% → 0.0% | 0.2ms → 0ms |     2 | 0.1ms → 0ms | 0.2ms → 0ms | `Mark-Compact` |

##### `mark.full_closure`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ------ |
| removed | -0.10ms | 100.0% → 0.0% | 0.1ms → 0ms |     2 | 0.1ms → 0ms | 0.1ms → 0ms | `mark` |

##### `time_to_safepoint`

|  Change |    Delta |             % |         Time | Count |         Mean |          Max | Parent         |
| ------: | -------: | ------------: | -----------: | ----: | -----------: | -----------: | -------------- |
| removed | -30.00µs | 100.0% → 0.0% | 30.0µs → 0ms |     2 | 15.0µs → 0ms | 30.0µs → 0ms | `Mark-Compact` |

##### `heap.embedder_tracing_epilogue`

| Change |    Delta |      % |           Time | Count |            Mean |             Max | Parent         |
| -----: | -------: | -----: | -------------: | ----: | --------------: | --------------: | -------------- |
| -20.0% | -10.00µs | 100.0% | 0.1ms → 40.0µs |     2 | 25.0µs → 20.0µs | 30.0µs → 20.0µs | `Mark-Compact` |

### Total time

#### Regressions

Thread spans with the largest increase in time, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

|   Change |     Delta |            % |              Time |     Count |              Mean |               Max | Span                                    |
| -------: | --------: | -----------: | ----------------: | --------: | ----------------: | ----------------: | --------------------------------------- |
|   +66.0% | +262.22ms |  3.4% → 5.2% | 397.5ms → 659.7ms | 121 → 122 |     3.3ms → 5.4ms |   20.4ms → 34.1ms | `scavenge.parallel`                     |
|   +23.7% | +218.48ms |  7.8% → 9.1% |   921.8ms → 1.14s | 121 → 122 |     7.6ms → 9.3ms |  42.3ms → 119.4ms | `background.scavenge.parallel`          |
|   +18.1% | +155.86ms |  7.3% → 8.1% |   861.8ms → 1.02s | 121 → 122 |     7.1ms → 8.3ms |   26.4ms → 38.7ms | `scavenge`                              |
|   +16.3% | +148.60ms |  7.7% → 8.4% |   910.9ms → 1.06s | 121 → 122 |     7.5ms → 8.7ms |   26.6ms → 38.9ms | `Scavenge`                              |
|   +19.4% |  +81.00ms |  3.5% → 4.0% | 417.9ms → 498.9ms |         2 | 209.0ms → 249.5ms | 357.8ms → 413.7ms | `background.mark`                       |
| +1041.9% |  +32.30ms | <0.1% → 0.3% |    3.1ms → 35.4ms |         2 |    1.6ms → 17.7ms |    2.8ms → 35.1ms | `clear.weak_references`                 |
|  +493.8% |  +32.10ms |  0.1% → 0.3% |    6.5ms → 38.6ms |         2 |    3.3ms → 19.3ms |    5.1ms → 37.3ms | `Incremental marking`                   |
|   +75.7% |  +20.60ms |  0.2% → 0.4% |   27.2ms → 47.8ms |         2 |   13.6ms → 23.9ms |   16.5ms → 37.7ms | `Mark-Compact`                          |
|  +375.0% |  +15.00ms | <0.1% → 0.2% |    4.0ms → 19.0ms |         2 |     2.0ms → 9.5ms |    3.0ms → 18.0ms | `clear`                                 |
|  +347.6% |   +7.30ms | <0.1% → 0.1% |     2.1ms → 9.4ms |         2 |     1.1ms → 4.7ms |     1.8ms → 8.0ms | `mark`                                  |
|  +600.0% |   +7.20ms | <0.1% → 0.1% |     1.2ms → 8.4ms |         2 |     0.6ms → 4.2ms |     1.1ms → 7.3ms | `mark.full_closure_parallel`            |
|      new |   +5.10ms | 0.0% → <0.1% |       0ms → 5.1ms |         2 |       0ms → 2.6ms |       0ms → 5.1ms | `finish.sweep_array_buffers`            |
|      new |   +3.16ms | 0.0% → <0.1% |       0ms → 3.2ms | 121 → 122 |      0ms → 25.9µs |       0ms → 2.8ms | `scavenge.update_refs`                  |
|  +750.0% |   +3.00ms |        <0.1% |     0.4ms → 3.4ms |         2 |     0.2ms → 1.7ms |     0.4ms → 3.4ms | `sweep.old`                             |
|   +47.2% |   +2.44ms | <0.1% → 0.1% |     5.2ms → 7.6ms | 121 → 122 |    42.7µs → 0.1ms |     0.5ms → 0.7ms | `scavenge.free_remembered_set`          |
|   +77.8% |   +0.70ms |        <0.1% |     0.9ms → 1.6ms |         2 |     0.5ms → 0.8ms |     0.5ms → 1.2ms | `evacuate.update_pointers.to_new_roots` |
|   +28.6% |   +0.60ms |        <0.1% |     2.1ms → 2.7ms |         2 |     1.1ms → 1.4ms |     1.4ms → 2.1ms | `evacuate.update_pointers`              |
|  +100.0% |   +0.50ms |        <0.1% |     0.5ms → 1.0ms |         2 |     0.3ms → 0.5ms |     0.3ms → 0.7ms | `mark.roots`                            |
|  +250.0% |   +0.50ms |        <0.1% |     0.2ms → 0.7ms |         2 |     0.1ms → 0.4ms |     0.2ms → 0.7ms | `incremental.embedder_tracing`          |
|   +23.5% |   +0.40ms |        <0.1% |     1.7ms → 2.1ms |         2 |     0.9ms → 1.1ms |     1.7ms → 1.9ms | `background.evacuate.copy`              |

##### Garbage collection

| Change |     Delta |            % |              Time |     Count |              Mean |               Max | Span                           |
| -----: | --------: | -----------: | ----------------: | --------: | ----------------: | ----------------: | ------------------------------ |
| +23.7% | +218.48ms |  7.8% → 9.1% |   921.8ms → 1.14s | 121 → 122 |     7.6ms → 9.3ms |  42.3ms → 119.4ms | `background.scavenge.parallel` |
| +19.4% |  +81.00ms |  3.5% → 4.0% | 417.9ms → 498.9ms |         2 | 209.0ms → 249.5ms | 357.8ms → 413.7ms | `background.mark`              |
| +23.5% |   +0.40ms |        <0.1% |     1.7ms → 2.1ms |         2 |     0.9ms → 1.1ms |     1.7ms → 1.9ms | `background.evacuate.copy`     |
|    new |   +0.30ms | 0.0% → <0.1% |       0ms → 0.3ms |         2 |       0ms → 0.2ms |       0ms → 0.3ms | `background.sweep`             |

##### Garbage collection pause

|   Change |     Delta |            % |              Time |     Count |            Mean |             Max | Span                                    |
| -------: | --------: | -----------: | ----------------: | --------: | --------------: | --------------: | --------------------------------------- |
|   +66.0% | +262.22ms |  3.4% → 5.2% | 397.5ms → 659.7ms | 121 → 122 |   3.3ms → 5.4ms | 20.4ms → 34.1ms | `scavenge.parallel`                     |
|   +18.1% | +155.86ms |  7.3% → 8.1% |   861.8ms → 1.02s | 121 → 122 |   7.1ms → 8.3ms | 26.4ms → 38.7ms | `scavenge`                              |
|   +16.3% | +148.60ms |  7.7% → 8.4% |   910.9ms → 1.06s | 121 → 122 |   7.5ms → 8.7ms | 26.6ms → 38.9ms | `Scavenge`                              |
| +1041.9% |  +32.30ms | <0.1% → 0.3% |    3.1ms → 35.4ms |         2 |  1.6ms → 17.7ms |  2.8ms → 35.1ms | `clear.weak_references`                 |
|  +493.8% |  +32.10ms |  0.1% → 0.3% |    6.5ms → 38.6ms |         2 |  3.3ms → 19.3ms |  5.1ms → 37.3ms | `Incremental marking`                   |
|   +75.7% |  +20.60ms |  0.2% → 0.4% |   27.2ms → 47.8ms |         2 | 13.6ms → 23.9ms | 16.5ms → 37.7ms | `Mark-Compact`                          |
|  +375.0% |  +15.00ms | <0.1% → 0.2% |    4.0ms → 19.0ms |         2 |   2.0ms → 9.5ms |  3.0ms → 18.0ms | `clear`                                 |
|  +347.6% |   +7.30ms | <0.1% → 0.1% |     2.1ms → 9.4ms |         2 |   1.1ms → 4.7ms |   1.8ms → 8.0ms | `mark`                                  |
|  +600.0% |   +7.20ms | <0.1% → 0.1% |     1.2ms → 8.4ms |         2 |   0.6ms → 4.2ms |   1.1ms → 7.3ms | `mark.full_closure_parallel`            |
|      new |   +5.10ms | 0.0% → <0.1% |       0ms → 5.1ms |         2 |     0ms → 2.6ms |     0ms → 5.1ms | `finish.sweep_array_buffers`            |
|      new |   +3.16ms | 0.0% → <0.1% |       0ms → 3.2ms | 121 → 122 |    0ms → 25.9µs |     0ms → 2.8ms | `scavenge.update_refs`                  |
|  +750.0% |   +3.00ms |        <0.1% |     0.4ms → 3.4ms |         2 |   0.2ms → 1.7ms |   0.4ms → 3.4ms | `sweep.old`                             |
|   +47.2% |   +2.44ms | <0.1% → 0.1% |     5.2ms → 7.6ms | 121 → 122 |  42.7µs → 0.1ms |   0.5ms → 0.7ms | `scavenge.free_remembered_set`          |
|   +77.8% |   +0.70ms |        <0.1% |     0.9ms → 1.6ms |         2 |   0.5ms → 0.8ms |   0.5ms → 1.2ms | `evacuate.update_pointers.to_new_roots` |
|   +28.6% |   +0.60ms |        <0.1% |     2.1ms → 2.7ms |         2 |   1.1ms → 1.4ms |   1.4ms → 2.1ms | `evacuate.update_pointers`              |
|  +100.0% |   +0.50ms |        <0.1% |     0.5ms → 1.0ms |         2 |   0.3ms → 0.5ms |   0.3ms → 0.7ms | `mark.roots`                            |
|  +250.0% |   +0.50ms |        <0.1% |     0.2ms → 0.7ms |         2 |   0.1ms → 0.4ms |   0.2ms → 0.7ms | `incremental.embedder_tracing`          |
|   +14.8% |   +0.40ms |        <0.1% |     2.7ms → 3.1ms |         2 |   1.4ms → 1.6ms |   1.6ms → 2.8ms | `evacuate.rebalance`                    |
|    +1.8% |   +0.10ms |        <0.1% |     5.6ms → 5.7ms |         2 |   2.8ms → 2.9ms |   5.1ms → 5.5ms | `finish`                                |
|   +50.0% |   +0.10ms |        <0.1% |     0.2ms → 0.3ms |         2 |   0.1ms → 0.2ms |   0.1ms → 0.2ms | `evacuate.prologue`                     |

#### Improvements

Thread spans with the largest decrease in time, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |             % |            Time |         Count |            Mean |              Max | Span                                  |
| ------: | --------: | ------------: | --------------: | ------------: | --------------: | ---------------: | ------------------------------------- |
|   -6.8% | -465.08ms | 57.9% → 50.7% |   6.85s → 6.39s | 1,595 → 1,590 |   4.3ms → 4.0ms | 111.5ms → 76.8ms | `turbofan`                            |
|  -36.7% |   -9.09ms |   0.2% → 0.1% | 24.8ms → 15.7ms |     121 → 122 |   0.2ms → 0.1ms |    7.5ms → 0.6ms | `scavenge.roots`                      |
|  -67.0% |   -6.50ms |  0.1% → <0.1% |   9.7ms → 3.2ms |             2 |   4.9ms → 1.6ms |    7.8ms → 2.1ms | `evacuate.copy`                       |
|  -90.0% |   -5.93ms |  0.1% → <0.1% |   6.6ms → 0.7ms |     121 → 122 |   0.1ms → 5.4µs |    3.7ms → 0.5ms | `scavenge.sweep_array_buffers`        |
|  -36.3% |   -5.30ms |          0.1% |  14.6ms → 9.3ms |             2 |   7.3ms → 4.7ms |   10.4ms → 7.2ms | `evacuate`                            |
| removed |   -5.00ms |  <0.1% → 0.0% |     5.0ms → 0ms |             2 |     2.5ms → 0ms |      5.0ms → 0ms | `sweep.start_jobs`                    |
|  -58.0% |   -4.00ms |  0.1% → <0.1% |   6.9ms → 2.9ms |             2 |   3.5ms → 1.5ms |    6.5ms → 2.5ms | `incremental.sweep_array_buffers`     |
|  -35.5% |   -1.50ms |         <0.1% |   4.2ms → 2.7ms |             2 |   2.1ms → 1.4ms |    2.4ms → 1.7ms | `turbofan OSR`                        |
|  -66.7% |   -0.80ms |         <0.1% |   1.2ms → 0.4ms |             2 |   0.6ms → 0.2ms |    0.6ms → 0.4ms | `clear.join_job`                      |
|  -40.0% |   -0.20ms |         <0.1% |   0.5ms → 0.3ms |             2 |   0.3ms → 0.2ms |    0.5ms → 0.2ms | `clear.maps`                          |
|  -16.7% |   -0.20ms |         <0.1% |   1.2ms → 1.0ms |             2 |   0.6ms → 0.5ms |    0.9ms → 0.8ms | `evacuate.update_pointers.slots.main` |
|   -4.9% |   -0.20ms |         <0.1% |   4.1ms → 3.9ms |             2 |   2.1ms → 2.0ms |    4.0ms → 3.8ms | `sweep`                               |
| removed |   -0.10ms |  <0.1% → 0.0% |     0.1ms → 0ms |             2 |     0.1ms → 0ms |      0.1ms → 0ms | `mark.full_closure`                   |
| removed |   -0.10ms |  <0.1% → 0.0% |     0.1ms → 0ms |             2 |     0.1ms → 0ms |      0.1ms → 0ms | `background.evacuate.update_pointers` |
| removed |  -30.00µs |  <0.1% → 0.0% |    30.0µs → 0ms |     123 → 124 |     0.2µs → 0ms |     30.0µs → 0ms | `time_to_safepoint`                   |
|  -20.0% |  -10.00µs |         <0.1% |  0.1ms → 40.0µs |             2 | 25.0µs → 20.0µs |  30.0µs → 20.0µs | `heap.embedder_tracing_epilogue`      |

##### Compilation

| Change |     Delta |             % |          Time |         Count |          Mean |              Max | Span           |
| -----: | --------: | ------------: | ------------: | ------------: | ------------: | ---------------: | -------------- |
|  -6.8% | -465.08ms | 57.9% → 50.7% | 6.85s → 6.39s | 1,595 → 1,590 | 4.3ms → 4.0ms | 111.5ms → 76.8ms | `turbofan`     |
| -35.5% |   -1.50ms |         <0.1% | 4.2ms → 2.7ms |             2 | 2.1ms → 1.4ms |    2.4ms → 1.7ms | `turbofan OSR` |

##### Garbage collection

|  Change |   Delta |            % |        Time | Count |        Mean |         Max | Span                                  |
| ------: | ------: | -----------: | ----------: | ----: | ----------: | ----------: | ------------------------------------- |
| removed | -0.10ms | <0.1% → 0.0% | 0.1ms → 0ms |     2 | 0.1ms → 0ms | 0.1ms → 0ms | `background.evacuate.update_pointers` |

##### Garbage collection pause

|  Change |    Delta |            % |            Time |     Count |            Mean |             Max | Span                                  |
| ------: | -------: | -----------: | --------------: | --------: | --------------: | --------------: | ------------------------------------- |
|  -36.7% |  -9.09ms |  0.2% → 0.1% | 24.8ms → 15.7ms | 121 → 122 |   0.2ms → 0.1ms |   7.5ms → 0.6ms | `scavenge.roots`                      |
|  -67.0% |  -6.50ms | 0.1% → <0.1% |   9.7ms → 3.2ms |         2 |   4.9ms → 1.6ms |   7.8ms → 2.1ms | `evacuate.copy`                       |
|  -90.0% |  -5.93ms | 0.1% → <0.1% |   6.6ms → 0.7ms | 121 → 122 |   0.1ms → 5.4µs |   3.7ms → 0.5ms | `scavenge.sweep_array_buffers`        |
|  -36.3% |  -5.30ms |         0.1% |  14.6ms → 9.3ms |         2 |   7.3ms → 4.7ms |  10.4ms → 7.2ms | `evacuate`                            |
| removed |  -5.00ms | <0.1% → 0.0% |     5.0ms → 0ms |         2 |     2.5ms → 0ms |     5.0ms → 0ms | `sweep.start_jobs`                    |
|  -58.0% |  -4.00ms | 0.1% → <0.1% |   6.9ms → 2.9ms |         2 |   3.5ms → 1.5ms |   6.5ms → 2.5ms | `incremental.sweep_array_buffers`     |
|  -66.7% |  -0.80ms |        <0.1% |   1.2ms → 0.4ms |         2 |   0.6ms → 0.2ms |   0.6ms → 0.4ms | `clear.join_job`                      |
|  -40.0% |  -0.20ms |        <0.1% |   0.5ms → 0.3ms |         2 |   0.3ms → 0.2ms |   0.5ms → 0.2ms | `clear.maps`                          |
|  -16.7% |  -0.20ms |        <0.1% |   1.2ms → 1.0ms |         2 |   0.6ms → 0.5ms |   0.9ms → 0.8ms | `evacuate.update_pointers.slots.main` |
|   -4.9% |  -0.20ms |        <0.1% |   4.1ms → 3.9ms |         2 |   2.1ms → 2.0ms |   4.0ms → 3.8ms | `sweep`                               |
| removed |  -0.10ms | <0.1% → 0.0% |     0.1ms → 0ms |         2 |     0.1ms → 0ms |     0.1ms → 0ms | `mark.full_closure`                   |
| removed | -30.00µs | <0.1% → 0.0% |    30.0µs → 0ms | 123 → 124 |     0.2µs → 0ms |    30.0µs → 0ms | `time_to_safepoint`                   |
|  -20.0% | -10.00µs |        <0.1% |  0.1ms → 40.0µs |         2 | 25.0µs → 20.0µs | 30.0µs → 20.0µs | `heap.embedder_tracing_epilogue`      |

#### Attribute values

Attribute values with the largest change in contribution to each span's total time.

##### `Scavenge`

| Change |    Delta |           % |         Time | Count |         Mean |          Max | Attribute | Value         |
| -----: | -------: | ----------: | -----------: | ----: | -----------: | -----------: | --------- | ------------- |
|    new | +49.70ms | 0.0% → 4.7% | 0ms → 49.7ms | 0 → 2 | 0ms → 24.9ms | 0ms → 34.0ms | `mode`    | `interleaved` |

#### Attribute amounts

Attribute amounts of each span with the largest relative change.

##### `Scavenge`

|      % |            Time |     Count | Attribute   | Change |      Delta |               Total |     Mean |                 Max |
| -----: | --------------: | --------: | ----------- | -----: | ---------: | ------------------: | -------: | ------------------: |
| 100.0% | 910.9ms → 1.06s | 121 → 122 | `reclaimed` |  +0.7% | +9.941 MiB | 1.32 GiB → 1.33 GiB | 11.2 MiB | 15.2 MiB → 15.3 MiB |

##### `Mark-Compact`

|      % |            Time | Count | Attribute   | Change |      Delta |               Total |                Mean |                 Max |
| -----: | --------------: | ----: | ----------- | -----: | ---------: | ------------------: | ------------------: | ------------------: |
| 100.0% | 27.2ms → 47.8ms |     2 | `reclaimed` | -11.9% | -1.437 MiB | 12.1 MiB → 10.6 MiB | 6.04 MiB → 5.32 MiB | 10.1 MiB → 8.62 MiB |

##### `turbofan`

|      % |          Time |         Count | Attribute  | Change |     Delta |             Total |          Mean |              Max |
| -----: | ------------: | ------------: | ---------- | -----: | --------: | ----------------: | ------------: | ---------------: |
| 100.0% | 6.85s → 6.39s | 1,595 → 1,590 | `finalize` | -28.5% |  -52.88ms | 185.8ms → 132.9ms |         0.1ms |   23.4ms → 5.5ms |
| 100.0% | 6.85s → 6.39s | 1,595 → 1,590 | `execute`  |  -6.2% | -411.96ms |     6.66s → 6.24s | 4.2ms → 3.9ms | 111.3ms → 76.0ms |
| 100.0% | 6.85s → 6.39s | 1,595 → 1,590 | `prepare`  |  -1.8% |   -0.24ms |   13.1ms → 12.9ms | 8.2µs → 8.1µs |    0.9ms → 0.4ms |

##### `turbofan OSR`

|      % |          Time | Count | Attribute  | Change |   Delta |           Total |           Mean |            Max |
| -----: | ------------: | ----: | ---------- | -----: | ------: | --------------: | -------------: | -------------: |
| 100.0% | 4.2ms → 2.7ms |     2 | `finalize` | -47.8% | -0.07ms |           0.1ms | 0.1ms → 35.5µs |          0.1ms |
| 100.0% | 4.2ms → 2.7ms |     2 | `execute`  | -35.4% | -1.44ms |   4.1ms → 2.6ms |  2.0ms → 1.3ms |  2.3ms → 1.7ms |
| 100.0% | 4.2ms → 2.7ms |     2 | `prepare`  | +33.3% | +5.00µs | 15.0µs → 20.0µs | 7.5µs → 10.0µs | 9.0µs → 17.0µs |

#### Functions

Functions with the largest change in contribution to each span's total time.

##### `turbofan`

|   Change |    Delta |            % |              Time | Count |            Mean |              Max | Function                         | Location                                         |
| -------: | -------: | -----------: | ----------------: | ----: | --------------: | ---------------: | -------------------------------- | ------------------------------------------------ |
|   -91.6% | -89.19ms |  1.4% → 0.1% |    97.4ms → 8.2ms |     2 |  48.7ms → 4.1ms |   89.8ms → 4.8ms | `isInstantiatedGenericParameter` | `/zod/node_modules/typescript/lib/typescript.js` |
|  +200.5% | +59.81ms |  0.4% → 1.4% |   29.8ms → 89.6ms |     3 |  9.9ms → 29.9ms |  10.4ms → 46.0ms | `checkIdentifier`                | `/zod/node_modules/typescript/lib/typescript.js` |
|   -97.4% | -57.28ms | 0.9% → <0.1% |    58.8ms → 1.5ms |     1 |  58.8ms → 1.5ms |   58.8ms → 1.5ms | `isReachableFlowNodeWorker`      | `/zod/node_modules/typescript/lib/typescript.js` |
|   -18.1% | -50.04ms |  4.0% → 3.6% | 276.9ms → 226.8ms |     4 | 69.2ms → 56.7ms | 111.5ms → 76.8ms | `structuredTypeRelatedToWorker`  | `/zod/node_modules/typescript/lib/typescript.js` |
| +1901.8% | +40.62ms | <0.1% → 0.7% |    2.1ms → 42.8ms |     2 |  1.1ms → 21.4ms |   1.1ms → 40.0ms | `isObjectTypeWithInferableIndex` | `/zod/node_modules/typescript/lib/typescript.js` |

##### `turbofan OSR`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Function            | Location                                         |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------------------- | ------------------------------------------------ |
| -35.5% | -1.50ms | 100.0% | 4.2ms → 2.7ms |     2 | 2.1ms → 1.4ms | 2.4ms → 1.7ms | `computeLineStarts` | `/zod/node_modules/typescript/lib/typescript.js` |

#### Threads

Threads with the largest change in contribution to each span's total time.

##### `scavenge.parallel`

| Change |     Delta |      % |              Time |     Count |          Mean |             Max | Thread      |
| -----: | --------: | -----: | ----------------: | --------: | ------------: | --------------: | ----------- |
| +66.0% | +262.22ms | 100.0% | 397.5ms → 659.7ms | 121 → 122 | 3.3ms → 5.4ms | 20.4ms → 34.1ms | `Isolate 1` |

##### `scavenge`

| Change |     Delta |      % |            Time |     Count |          Mean |             Max | Thread      |
| -----: | --------: | -----: | --------------: | --------: | ------------: | --------------: | ----------- |
| +18.1% | +155.86ms | 100.0% | 861.8ms → 1.02s | 121 → 122 | 7.1ms → 8.3ms | 26.4ms → 38.7ms | `Isolate 1` |

##### `Scavenge`

| Change |     Delta |      % |            Time |     Count |          Mean |             Max | Thread      |
| -----: | --------: | -----: | --------------: | --------: | ------------: | --------------: | ----------- |
| +16.3% | +148.60ms | 100.0% | 910.9ms → 1.06s | 121 → 122 | 7.5ms → 8.7ms | 26.6ms → 38.9ms | `Isolate 1` |

##### `clear.weak_references`

|   Change |    Delta |      % |           Time | Count |           Mean |            Max | Thread      |
| -------: | -------: | -----: | -------------: | ----: | -------------: | -------------: | ----------- |
| +1041.9% | +32.30ms | 100.0% | 3.1ms → 35.4ms |     2 | 1.6ms → 17.7ms | 2.8ms → 35.1ms | `Isolate 1` |

##### `Incremental marking`

|  Change |    Delta |      % |           Time | Count |           Mean |            Max | Thread      |
| ------: | -------: | -----: | -------------: | ----: | -------------: | -------------: | ----------- |
| +493.8% | +32.10ms | 100.0% | 6.5ms → 38.6ms |     2 | 3.3ms → 19.3ms | 5.1ms → 37.3ms | `Isolate 1` |

##### `Mark-Compact`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Thread      |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | ----------- |
| +75.7% | +20.60ms | 100.0% | 27.2ms → 47.8ms |     2 | 13.6ms → 23.9ms | 16.5ms → 37.7ms | `Isolate 1` |

##### `clear`

|  Change |    Delta |      % |           Time | Count |          Mean |            Max | Thread      |
| ------: | -------: | -----: | -------------: | ----: | ------------: | -------------: | ----------- |
| +375.0% | +15.00ms | 100.0% | 4.0ms → 19.0ms |     2 | 2.0ms → 9.5ms | 3.0ms → 18.0ms | `Isolate 1` |

##### `mark`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| +347.6% | +7.30ms | 100.0% | 2.1ms → 9.4ms |     2 | 1.1ms → 4.7ms | 1.8ms → 8.0ms | `Isolate 1` |

##### `mark.full_closure_parallel`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| +600.0% | +7.20ms | 100.0% | 1.2ms → 8.4ms |     2 | 0.6ms → 4.2ms | 1.1ms → 7.3ms | `Isolate 1` |

##### `finish.sweep_array_buffers`

| Change |   Delta |             % |        Time | Count |        Mean |         Max | Thread      |
| -----: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ----------- |
|    new | +5.10ms | 0.0% → 100.0% | 0ms → 5.1ms |     2 | 0ms → 2.6ms | 0ms → 5.1ms | `Isolate 1` |

##### `scavenge.update_refs`

| Change |   Delta |             % |        Time |     Count |         Mean |         Max | Thread      |
| -----: | ------: | ------------: | ----------: | --------: | -----------: | ----------: | ----------- |
|    new | +3.16ms | 0.0% → 100.0% | 0ms → 3.2ms | 121 → 122 | 0ms → 25.9µs | 0ms → 2.8ms | `Isolate 1` |

##### `sweep.old`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| +750.0% | +3.00ms | 100.0% | 0.4ms → 3.4ms |     2 | 0.2ms → 1.7ms | 0.4ms → 3.4ms | `Isolate 1` |

##### `scavenge.free_remembered_set`

| Change |   Delta |      % |          Time |     Count |           Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | --------: | -------------: | ------------: | ----------- |
| +47.2% | +2.44ms | 100.0% | 5.2ms → 7.6ms | 121 → 122 | 42.7µs → 0.1ms | 0.5ms → 0.7ms | `Isolate 1` |

##### `evacuate.update_pointers.to_new_roots`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| +77.8% | +0.70ms | 100.0% | 0.9ms → 1.6ms |     2 | 0.5ms → 0.8ms | 0.5ms → 1.2ms | `Isolate 1` |

##### `evacuate.update_pointers`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| +28.6% | +0.60ms | 100.0% | 2.1ms → 2.7ms |     2 | 1.1ms → 1.4ms | 1.4ms → 2.1ms | `Isolate 1` |

##### `mark.roots`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| +100.0% | +0.50ms | 100.0% | 0.5ms → 1.0ms |     2 | 0.3ms → 0.5ms | 0.3ms → 0.7ms | `Isolate 1` |

##### `incremental.embedder_tracing`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| +250.0% | +0.50ms | 100.0% | 0.2ms → 0.7ms |     2 | 0.1ms → 0.4ms | 0.2ms → 0.7ms | `Isolate 1` |

##### `evacuate.rebalance`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| +14.8% | +0.40ms | 100.0% | 2.7ms → 3.1ms |     2 | 1.4ms → 1.6ms | 1.6ms → 2.8ms | `Isolate 1` |

##### `finish`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
|  +1.8% | +0.10ms | 100.0% | 5.6ms → 5.7ms |     2 | 2.8ms → 2.9ms | 5.1ms → 5.5ms | `Isolate 1` |

##### `evacuate.prologue`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| +50.0% | +0.10ms | 100.0% | 0.2ms → 0.3ms |     2 | 0.1ms → 0.2ms | 0.1ms → 0.2ms | `Isolate 1` |

##### `scavenge.roots`

| Change |   Delta |      % |            Time |     Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | --------------: | --------: | ------------: | ------------: | ----------- |
| -36.7% | -9.09ms | 100.0% | 24.8ms → 15.7ms | 121 → 122 | 0.2ms → 0.1ms | 7.5ms → 0.6ms | `Isolate 1` |

##### `evacuate.copy`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -67.0% | -6.50ms | 100.0% | 9.7ms → 3.2ms |     2 | 4.9ms → 1.6ms | 7.8ms → 2.1ms | `Isolate 1` |

##### `scavenge.sweep_array_buffers`

| Change |   Delta |      % |          Time |     Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | --------: | ------------: | ------------: | ----------- |
| -90.0% | -5.93ms | 100.0% | 6.6ms → 0.7ms | 121 → 122 | 0.1ms → 5.4µs | 3.7ms → 0.5ms | `Isolate 1` |

##### `evacuate`

| Change |   Delta |      % |           Time | Count |          Mean |            Max | Thread      |
| -----: | ------: | -----: | -------------: | ----: | ------------: | -------------: | ----------- |
| -36.3% | -5.30ms | 100.0% | 14.6ms → 9.3ms |     2 | 7.3ms → 4.7ms | 10.4ms → 7.2ms | `Isolate 1` |

##### `sweep.start_jobs`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Thread      |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ----------- |
| removed | -5.00ms | 100.0% → 0.0% | 5.0ms → 0ms |     2 | 2.5ms → 0ms | 5.0ms → 0ms | `Isolate 1` |

##### `incremental.sweep_array_buffers`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -58.0% | -4.00ms | 100.0% | 6.9ms → 2.9ms |     2 | 3.5ms → 1.5ms | 6.5ms → 2.5ms | `Isolate 1` |

##### `clear.join_job`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -66.7% | -0.80ms | 100.0% | 1.2ms → 0.4ms |     2 | 0.6ms → 0.2ms | 0.6ms → 0.4ms | `Isolate 1` |

##### `clear.maps`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -40.0% | -0.20ms | 100.0% | 0.5ms → 0.3ms |     2 | 0.3ms → 0.2ms | 0.5ms → 0.2ms | `Isolate 1` |

##### `evacuate.update_pointers.slots.main`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -16.7% | -0.20ms | 100.0% | 1.2ms → 1.0ms |     2 | 0.6ms → 0.5ms | 0.9ms → 0.8ms | `Isolate 1` |

##### `sweep`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
|  -4.9% | -0.20ms | 100.0% | 4.1ms → 3.9ms |     2 | 2.1ms → 2.0ms | 4.0ms → 3.8ms | `Isolate 1` |

##### `mark.full_closure`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Thread      |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ----------- |
| removed | -0.10ms | 100.0% → 0.0% | 0.1ms → 0ms |     2 | 0.1ms → 0ms | 0.1ms → 0ms | `Isolate 1` |

##### `time_to_safepoint`

|  Change |    Delta |             % |         Time |     Count |        Mean |          Max | Thread      |
| ------: | -------: | ------------: | -----------: | --------: | ----------: | -----------: | ----------- |
| removed | -30.00µs | 100.0% → 0.0% | 30.0µs → 0ms | 123 → 124 | 0.2µs → 0ms | 30.0µs → 0ms | `Isolate 1` |

##### `heap.embedder_tracing_epilogue`

| Change |    Delta |      % |           Time | Count |            Mean |             Max | Thread      |
| -----: | -------: | -----: | -------------: | ----: | --------------: | --------------: | ----------- |
| -20.0% | -10.00µs | 100.0% | 0.1ms → 40.0µs |     2 | 25.0µs → 20.0µs | 30.0µs → 20.0µs | `Isolate 1` |

#### Parents

Parent spans with the largest change in contribution to each span's total time.

##### `scavenge.parallel`

| Change |     Delta |      % |              Time |     Count |          Mean |             Max | Parent     |
| -----: | --------: | -----: | ----------------: | --------: | ------------: | --------------: | ---------- |
| +66.0% | +262.22ms | 100.0% | 397.5ms → 659.7ms | 121 → 122 | 3.3ms → 5.4ms | 20.4ms → 34.1ms | `scavenge` |

##### `scavenge`

| Change |     Delta |      % |            Time |     Count |          Mean |             Max | Parent     |
| -----: | --------: | -----: | --------------: | --------: | ------------: | --------------: | ---------- |
| +18.1% | +155.86ms | 100.0% | 861.8ms → 1.02s | 121 → 122 | 7.1ms → 8.3ms | 26.4ms → 38.7ms | `Scavenge` |

##### `clear.weak_references`

|   Change |    Delta |      % |           Time | Count |           Mean |            Max | Parent  |
| -------: | -------: | -----: | -------------: | ----: | -------------: | -------------: | ------- |
| +1041.9% | +32.30ms | 100.0% | 3.1ms → 35.4ms |     2 | 1.6ms → 17.7ms | 2.8ms → 35.1ms | `clear` |

##### `clear`

|  Change |    Delta |      % |           Time | Count |          Mean |            Max | Parent         |
| ------: | -------: | -----: | -------------: | ----: | ------------: | -------------: | -------------- |
| +375.0% | +15.00ms | 100.0% | 4.0ms → 19.0ms |     2 | 2.0ms → 9.5ms | 3.0ms → 18.0ms | `Mark-Compact` |

##### `mark`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent         |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | -------------- |
| +347.6% | +7.30ms | 100.0% | 2.1ms → 9.4ms |     2 | 1.1ms → 4.7ms | 1.8ms → 8.0ms | `Mark-Compact` |

##### `mark.full_closure_parallel`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------ |
| +600.0% | +7.20ms | 100.0% | 1.2ms → 8.4ms |     2 | 0.6ms → 4.2ms | 1.1ms → 7.3ms | `mark` |

##### `finish.sweep_array_buffers`

| Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent   |
| -----: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | -------- |
|    new | +5.10ms | 0.0% → 100.0% | 0ms → 5.1ms |     2 | 0ms → 2.6ms | 0ms → 5.1ms | `finish` |

##### `scavenge.update_refs`

| Change |   Delta |             % |        Time |     Count |         Mean |         Max | Parent     |
| -----: | ------: | ------------: | ----------: | --------: | -----------: | ----------: | ---------- |
|    new | +3.16ms | 0.0% → 100.0% | 0ms → 3.2ms | 121 → 122 | 0ms → 25.9µs | 0ms → 2.8ms | `scavenge` |

##### `sweep.old`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent  |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------- |
| +750.0% | +3.00ms | 100.0% | 0.4ms → 3.4ms |     2 | 0.2ms → 1.7ms | 0.4ms → 3.4ms | `sweep` |

##### `scavenge.free_remembered_set`

| Change |   Delta |      % |          Time |     Count |           Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | --------: | -------------: | ------------: | ---------- |
| +47.2% | +2.44ms | 100.0% | 5.2ms → 7.6ms | 121 → 122 | 42.7µs → 0.1ms | 0.5ms → 0.7ms | `scavenge` |

##### `evacuate.update_pointers.to_new_roots`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | -------------------------- |
| +77.8% | +0.70ms | 100.0% | 0.9ms → 1.6ms |     2 | 0.5ms → 0.8ms | 0.5ms → 1.2ms | `evacuate.update_pointers` |

##### `evacuate.update_pointers`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------- |
| +28.6% | +0.60ms | 100.0% | 2.1ms → 2.7ms |     2 | 1.1ms → 1.4ms | 1.4ms → 2.1ms | `evacuate` |

##### `mark.roots`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------ |
| +100.0% | +0.50ms | 100.0% | 0.5ms → 1.0ms |     2 | 0.3ms → 0.5ms | 0.3ms → 0.7ms | `mark` |

##### `incremental.embedder_tracing`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | --------------------- |
| +250.0% | +0.50ms | 100.0% | 0.2ms → 0.7ms |     2 | 0.1ms → 0.4ms | 0.2ms → 0.7ms | `Incremental marking` |

##### `evacuate.rebalance`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------- |
| +14.8% | +0.40ms | 100.0% | 2.7ms → 3.1ms |     2 | 1.4ms → 1.6ms | 1.6ms → 2.8ms | `evacuate` |

##### `finish`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent         |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | -------------- |
|  +1.8% | +0.10ms | 100.0% | 5.6ms → 5.7ms |     2 | 2.8ms → 2.9ms | 5.1ms → 5.5ms | `Mark-Compact` |

##### `evacuate.prologue`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------- |
| +50.0% | +0.10ms | 100.0% | 0.2ms → 0.3ms |     2 | 0.1ms → 0.2ms | 0.1ms → 0.2ms | `evacuate` |

##### `scavenge.roots`

| Change |   Delta |      % |            Time |     Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | --------------: | --------: | ------------: | ------------: | ---------- |
| -36.7% | -9.09ms | 100.0% | 24.8ms → 15.7ms | 121 → 122 | 0.2ms → 0.1ms | 7.5ms → 0.6ms | `scavenge` |

##### `evacuate.copy`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------- |
| -67.0% | -6.50ms | 100.0% | 9.7ms → 3.2ms |     2 | 4.9ms → 1.6ms | 7.8ms → 2.1ms | `evacuate` |

##### `scavenge.sweep_array_buffers`

| Change |   Delta |      % |          Time |     Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | --------: | ------------: | ------------: | ---------- |
| -90.0% | -5.93ms | 100.0% | 6.6ms → 0.7ms | 121 → 122 | 0.1ms → 5.4µs | 3.7ms → 0.5ms | `scavenge` |

##### `evacuate`

| Change |   Delta |      % |           Time | Count |          Mean |            Max | Parent         |
| -----: | ------: | -----: | -------------: | ----: | ------------: | -------------: | -------------- |
| -36.3% | -5.30ms | 100.0% | 14.6ms → 9.3ms |     2 | 7.3ms → 4.7ms | 10.4ms → 7.2ms | `Mark-Compact` |

##### `sweep.start_jobs`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent  |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ------- |
| removed | -5.00ms | 100.0% → 0.0% | 5.0ms → 0ms |     2 | 2.5ms → 0ms | 5.0ms → 0ms | `sweep` |

##### `incremental.sweep_array_buffers`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | --------------------- |
| -58.0% | -4.00ms | 100.0% | 6.9ms → 2.9ms |     2 | 3.5ms → 1.5ms | 6.5ms → 2.5ms | `Incremental marking` |

##### `clear.join_job`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent  |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------- |
| -66.7% | -0.80ms | 100.0% | 1.2ms → 0.4ms |     2 | 0.6ms → 0.2ms | 0.6ms → 0.4ms | `clear` |

##### `clear.maps`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent  |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------- |
| -40.0% | -0.20ms | 100.0% | 0.5ms → 0.3ms |     2 | 0.3ms → 0.2ms | 0.5ms → 0.2ms | `clear` |

##### `evacuate.update_pointers.slots.main`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | -------------------------- |
| -16.7% | -0.20ms | 100.0% | 1.2ms → 1.0ms |     2 | 0.6ms → 0.5ms | 0.9ms → 0.8ms | `evacuate.update_pointers` |

##### `sweep`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent         |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | -------------- |
|  -4.9% | -0.20ms | 100.0% | 4.1ms → 3.9ms |     2 | 2.1ms → 2.0ms | 4.0ms → 3.8ms | `Mark-Compact` |

##### `mark.full_closure`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ------ |
| removed | -0.10ms | 100.0% → 0.0% | 0.1ms → 0ms |     2 | 0.1ms → 0ms | 0.1ms → 0ms | `mark` |

##### `time_to_safepoint`

|  Change |    Delta |             % |         Time | Count |         Mean |          Max | Parent         |
| ------: | -------: | ------------: | -----------: | ----: | -----------: | -----------: | -------------- |
| removed | -30.00µs | 100.0% → 0.0% | 30.0µs → 0ms |     2 | 15.0µs → 0ms | 30.0µs → 0ms | `Mark-Compact` |

##### `heap.embedder_tracing_epilogue`

| Change |    Delta |      % |           Time | Count |            Mean |             Max | Parent         |
| -----: | -------: | -----: | -------------: | ----: | --------------: | --------------: | -------------- |
| -20.0% | -10.00µs | 100.0% | 0.1ms → 40.0µs |     2 | 25.0µs → 20.0µs | 30.0µs → 20.0µs | `Mark-Compact` |

#### Children

Child spans with the largest change in contribution to each span's total time.

##### `scavenge`

| Change |     Delta |             % |              Time |     Count |           Mean |             Max | Child                          |
| -----: | --------: | ------------: | ----------------: | --------: | -------------: | --------------: | ------------------------------ |
| +66.0% | +262.22ms | 46.1% → 64.8% | 397.5ms → 659.7ms | 121 → 122 |  3.3ms → 5.4ms | 20.4ms → 34.1ms | `scavenge.parallel`            |
| -36.7% |   -9.09ms |   2.9% → 1.5% |   24.8ms → 15.7ms | 121 → 122 |  0.2ms → 0.1ms |   7.5ms → 0.6ms | `scavenge.roots`               |
| -90.0% |   -5.93ms |   0.8% → 0.1% |     6.6ms → 0.7ms | 121 → 122 |  0.1ms → 5.4µs |   3.7ms → 0.5ms | `scavenge.sweep_array_buffers` |
|    new |   +3.16ms |   0.0% → 0.3% |       0ms → 3.2ms | 121 → 122 |   0ms → 25.9µs |     0ms → 2.8ms | `scavenge.update_refs`         |
| +47.2% |   +2.44ms |   0.6% → 0.7% |     5.2ms → 7.6ms | 121 → 122 | 42.7µs → 0.1ms |   0.5ms → 0.7ms | `scavenge.free_remembered_set` |

##### `Scavenge`

| Change |     Delta |             % |            Time |     Count |          Mean |             Max | Child      |
| -----: | --------: | ------------: | --------------: | --------: | ------------: | --------------: | ---------- |
| +18.1% | +155.86ms | 94.6% → 96.1% | 861.8ms → 1.02s | 121 → 122 | 7.1ms → 8.3ms | 26.4ms → 38.7ms | `scavenge` |

##### `Incremental marking`

|  Change |   Delta |             % |          Time | Count |          Mean |           Max | Child                             |
| ------: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | --------------------------------- |
|  -58.0% | -4.00ms | 106.2% → 7.5% | 6.9ms → 2.9ms |     2 | 3.5ms → 1.5ms | 6.5ms → 2.5ms | `incremental.sweep_array_buffers` |
| +250.0% | +0.50ms |   3.1% → 1.8% | 0.2ms → 0.7ms |     2 | 0.1ms → 0.4ms | 0.2ms → 0.7ms | `incremental.embedder_tracing`    |

##### `Mark-Compact`

|  Change |    Delta |             % |           Time | Count |          Mean |            Max | Child      |
| ------: | -------: | ------------: | -------------: | ----: | ------------: | -------------: | ---------- |
| +375.0% | +15.00ms | 14.7% → 39.7% | 4.0ms → 19.0ms |     2 | 2.0ms → 9.5ms | 3.0ms → 18.0ms | `clear`    |
| +347.6% |  +7.30ms |  7.7% → 19.7% |  2.1ms → 9.4ms |     2 | 1.1ms → 4.7ms |  1.8ms → 8.0ms | `mark`     |
|  -36.3% |  -5.30ms | 53.7% → 19.5% | 14.6ms → 9.3ms |     2 | 7.3ms → 4.7ms | 10.4ms → 7.2ms | `evacuate` |
|   -4.9% |  -0.20ms |  15.1% → 8.2% |  4.1ms → 3.9ms |     2 | 2.1ms → 2.0ms |  4.0ms → 3.8ms | `sweep`    |
|   +1.8% |  +0.10ms | 20.6% → 11.9% |  5.6ms → 5.7ms |     2 | 2.8ms → 2.9ms |  5.1ms → 5.5ms | `finish`   |

##### `clear`

|   Change |    Delta |              % |           Time | Count |           Mean |            Max | Child                   |
| -------: | -------: | -------------: | -------------: | ----: | -------------: | -------------: | ----------------------- |
| +1041.9% | +32.30ms | 77.5% → 186.3% | 3.1ms → 35.4ms |     2 | 1.6ms → 17.7ms | 2.8ms → 35.1ms | `clear.weak_references` |
|   -66.7% |  -0.80ms |   30.0% → 2.1% |  1.2ms → 0.4ms |     2 |  0.6ms → 0.2ms |  0.6ms → 0.4ms | `clear.join_job`        |
|   -40.0% |  -0.20ms |   12.5% → 1.6% |  0.5ms → 0.3ms |     2 |  0.3ms → 0.2ms |  0.5ms → 0.2ms | `clear.maps`            |

##### `mark`

|  Change |   Delta |             % |          Time | Count |          Mean |           Max | Child                        |
| ------: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | ---------------------------- |
| +600.0% | +7.20ms | 57.1% → 89.4% | 1.2ms → 8.4ms |     2 | 0.6ms → 4.2ms | 1.1ms → 7.3ms | `mark.full_closure_parallel` |
| +100.0% | +0.50ms | 23.8% → 10.6% | 0.5ms → 1.0ms |     2 | 0.3ms → 0.5ms | 0.3ms → 0.7ms | `mark.roots`                 |
| removed | -0.10ms |   4.8% → 0.0% |   0.1ms → 0ms |     2 |   0.1ms → 0ms |   0.1ms → 0ms | `mark.full_closure`          |
| +100.0% | +0.10ms |   4.8% → 2.1% | 0.1ms → 0.2ms |     2 |         0.1ms |         0.1ms | `mark.ephemeron.marking`     |
|     new | +0.10ms |   0.0% → 1.1% |   0ms → 0.1ms |     2 |   0ms → 0.1ms |   0ms → 0.1ms | `mark.embedder_prologue`     |

##### `evacuate.update_pointers`

| Change |   Delta |             % |          Time | Count |          Mean |           Max | Child                                   |
| -----: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | --------------------------------------- |
| +77.8% | +0.70ms | 42.9% → 59.3% | 0.9ms → 1.6ms |     2 | 0.5ms → 0.8ms | 0.5ms → 1.2ms | `evacuate.update_pointers.to_new_roots` |
| -16.7% | -0.20ms | 57.1% → 37.0% | 1.2ms → 1.0ms |     2 | 0.6ms → 0.5ms | 0.9ms → 0.8ms | `evacuate.update_pointers.slots.main`   |

##### `finish`

| Change |   Delta |            % |        Time | Count |        Mean |         Max | Child                        |
| -----: | ------: | -----------: | ----------: | ----: | ----------: | ----------: | ---------------------------- |
|    new | +5.10ms | 0.0% → 89.5% | 0ms → 5.1ms |     2 | 0ms → 2.6ms | 0ms → 5.1ms | `finish.sweep_array_buffers` |

##### `evacuate`

| Change |   Delta |             % |          Time | Count |          Mean |           Max | Child                      |
| -----: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | -------------------------- |
| -67.0% | -6.50ms | 66.4% → 34.4% | 9.7ms → 3.2ms |     2 | 4.9ms → 1.6ms | 7.8ms → 2.1ms | `evacuate.copy`            |
| +28.6% | +0.60ms | 14.4% → 29.0% | 2.1ms → 2.7ms |     2 | 1.1ms → 1.4ms | 1.4ms → 2.1ms | `evacuate.update_pointers` |
| +14.8% | +0.40ms | 18.5% → 33.3% | 2.7ms → 3.1ms |     2 | 1.4ms → 1.6ms | 1.6ms → 2.8ms | `evacuate.rebalance`       |
| +50.0% | +0.10ms |   1.4% → 3.2% | 0.2ms → 0.3ms |     2 | 0.1ms → 0.2ms | 0.1ms → 0.2ms | `evacuate.prologue`        |

##### `sweep`

|  Change |   Delta |             % |          Time | Count |          Mean |           Max | Child              |
| ------: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | ------------------ |
| removed | -5.00ms | 122.0% → 0.0% |   5.0ms → 0ms |     2 |   2.5ms → 0ms |   5.0ms → 0ms | `sweep.start_jobs` |
| +750.0% | +3.00ms |  9.8% → 87.2% | 0.4ms → 3.4ms |     2 | 0.2ms → 1.7ms | 0.4ms → 3.4ms | `sweep.old`        |

### Count

#### Regressions

Thread spans with the largest increase in occurrences recorded. Categories account for at least 1.0% of self time on the base or the current side.

| Change | Delta |    % |     Count | Span                                    |
| -----: | ----: | ---: | --------: | --------------------------------------- |
|  +0.8% |    +1 | 3.0% | 121 → 122 | `Scavenge`                              |
|  +0.8% |    +1 | 3.1% | 123 → 124 | `time_to_safepoint`                     |
|  +0.8% |    +1 | 3.1% | 123 → 124 | `heap.prologue`                         |
|  +0.8% |    +1 | 3.1% | 123 → 124 | `heap.epilogue`                         |
|  +0.8% |    +1 | 3.1% | 123 → 124 | `heap.epilogue.reduce_new_space`        |
|  +0.8% |    +1 | 3.1% | 123 → 124 | `heap.external.prologue`                |
|  +0.8% |    +1 | 3.1% | 123 → 124 | `heap.external.epilogue`                |
|  +0.8% |    +1 | 3.0% | 121 → 122 | `heap.external_weak_global_handles`     |
|  +0.8% |    +1 | 3.1% | 123 → 124 | `complete.sweep_array_buffers`          |
|  +0.8% |    +1 | 3.0% | 121 → 122 | `scavenge`                              |
|  +0.8% |    +1 | 3.0% | 121 → 122 | `scavenge.free_remembered_set`          |
|  +0.8% |    +1 | 3.0% | 121 → 122 | `scavenge.roots`                        |
|  +0.8% |    +1 | 3.0% | 121 → 122 | `scavenge.weak`                         |
|  +0.8% |    +1 | 3.0% | 121 → 122 | `scavenge.weak_global_handles.identify` |
|  +0.8% |    +1 | 3.0% | 121 → 122 | `scavenge.weak_global_handles.process`  |
|  +0.8% |    +1 | 3.0% | 121 → 122 | `scavenge.parallel`                     |
|  +0.8% |    +1 | 3.0% | 121 → 122 | `scavenge.update_refs`                  |
|  +0.8% |    +1 | 3.0% | 121 → 122 | `scavenge.sweep_array_buffers`          |
|  +0.8% |    +1 | 3.0% | 121 → 122 | `background.scavenge.parallel`          |

##### Garbage collection

| Change | Delta |    % |     Count | Span                           |
| -----: | ----: | ---: | --------: | ------------------------------ |
|  +0.8% |    +1 | 3.0% | 121 → 122 | `background.scavenge.parallel` |

##### Garbage collection pause

| Change | Delta |    % |     Count | Span                                    |
| -----: | ----: | ---: | --------: | --------------------------------------- |
|  +0.8% |    +1 | 3.0% | 121 → 122 | `Scavenge`                              |
|  +0.8% |    +1 | 3.1% | 123 → 124 | `time_to_safepoint`                     |
|  +0.8% |    +1 | 3.1% | 123 → 124 | `heap.prologue`                         |
|  +0.8% |    +1 | 3.1% | 123 → 124 | `heap.epilogue`                         |
|  +0.8% |    +1 | 3.1% | 123 → 124 | `heap.epilogue.reduce_new_space`        |
|  +0.8% |    +1 | 3.1% | 123 → 124 | `heap.external.prologue`                |
|  +0.8% |    +1 | 3.1% | 123 → 124 | `heap.external.epilogue`                |
|  +0.8% |    +1 | 3.0% | 121 → 122 | `heap.external_weak_global_handles`     |
|  +0.8% |    +1 | 3.1% | 123 → 124 | `complete.sweep_array_buffers`          |
|  +0.8% |    +1 | 3.0% | 121 → 122 | `scavenge`                              |
|  +0.8% |    +1 | 3.0% | 121 → 122 | `scavenge.free_remembered_set`          |
|  +0.8% |    +1 | 3.0% | 121 → 122 | `scavenge.roots`                        |
|  +0.8% |    +1 | 3.0% | 121 → 122 | `scavenge.weak`                         |
|  +0.8% |    +1 | 3.0% | 121 → 122 | `scavenge.weak_global_handles.identify` |
|  +0.8% |    +1 | 3.0% | 121 → 122 | `scavenge.weak_global_handles.process`  |
|  +0.8% |    +1 | 3.0% | 121 → 122 | `scavenge.parallel`                     |
|  +0.8% |    +1 | 3.0% | 121 → 122 | `scavenge.update_refs`                  |
|  +0.8% |    +1 | 3.0% | 121 → 122 | `scavenge.sweep_array_buffers`          |

#### Improvements

Thread spans with the largest decrease in occurrences recorded. Categories account for at least 1.0% of self time on the base or the current side.

##### Compilation

| Change | Delta |             % |         Count | Span       |
| -----: | ----: | ------------: | ------------: | ---------- |
|  -0.3% |    -5 | 39.6% → 39.3% | 1,595 → 1,590 | `turbofan` |

## Most frequent instants

### Count

#### Regressions

Instants with the largest increase in occurrences recorded. Categories account for at least 1.0% of instants on the base or the current side.

##### Compilation

| Change | Delta |      % |         Count | Instant                    |
| -----: | ----: | -----: | ------------: | -------------------------- |
|  +0.1% |    +2 | 100.0% | 1,599 → 1,601 | `marking for optimization` |

#### Attribute values

Attribute values with the largest change in contribution to each instant's count.

##### `marking for optimization`

| Change | Delta |      % |         Count | Attribute | Value            |
| -----: | ----: | -----: | ------------: | --------- | ---------------- |
|  +0.1% |    +2 | 100.0% | 1,599 → 1,601 | `tier`    | `turbofan`       |
|  +0.1% |    +2 | 100.0% | 1,599 → 1,601 | `reason`  | `hot and stable` |

#### Functions

Functions with the largest change in contribution to each instant's count.

##### `marking for optimization`

|  Change | Delta |           % |   Count | Function                        | Location                                         |
| ------: | ----: | ----------: | ------: | ------------------------------- | ------------------------------------------------ |
|   -2.7% |    -2 | 4.6% → 4.4% | 73 → 71 | `(anonymous)`                   | `/zod/node_modules/typescript/lib/typescript.js` |
|  -11.1% |    -1 | 0.6% → 0.5% |   9 → 8 | `scan`                          | `/zod/node_modules/typescript/lib/typescript.js` |
|  +33.3% |    +1 |        0.2% |   3 → 4 | `TokenOrIdentifierObject`       | `/zod/node_modules/typescript/lib/typescript.js` |
| +100.0% |    +1 |        0.1% |   1 → 2 | `parseIdentifierName`           | `/zod/node_modules/typescript/lib/typescript.js` |
|  -50.0% |    -1 |        0.1% |   2 → 1 | `parseMemberExpressionOrHigher` | `/zod/node_modules/typescript/lib/typescript.js` |

## Gauges

Gauges with the largest relative change in their last reading. Means are weighted by how long each level lasted.

| Gauge                         | Change |        Delta |  Readings |                                       Min |              Mean |                                   Max |               First |              Last | Trend                                         |
| ----------------------------- | -----: | -----------: | --------: | ----------------------------------------: | ----------------: | ------------------------------------: | ------------------: | ----------------: | --------------------------------------------- |
| `Heap used after collection`  |  +0.9% |   +2.367 MiB | 123 → 124 | 16.9 MiB at 334.0ms → 17.1 MiB at 381.0ms | 142 MiB → 134 MiB | 259 MiB at 11.84s → 261 MiB at 12.60s | 16.9 MiB → 17.1 MiB | 259 MiB → 261 MiB | `▁▁▂▂▃▃▄▄▅▅▅▆▆▆▆▆▇▇██ → ▁▁▂▂▂▃▃▃▄▄▅▅▆▆▆▆▇▇▇█` |
| `Heap used before collection` |  +0.2% | +487.046 KiB | 123 → 124 | 17.2 MiB at 332.5ms → 17.4 MiB at 379.0ms | 151 MiB → 143 MiB | 274 MiB at 11.83s → 275 MiB at 12.56s | 17.2 MiB → 17.4 MiB | 274 MiB → 275 MiB | `▁▁▂▂▃▃▄▄▅▅▅▆▆▆▆▆▇▇██ → ▁▁▂▂▂▃▃▄▄▅▅▅▆▆▆▆▇▇▇█` |
