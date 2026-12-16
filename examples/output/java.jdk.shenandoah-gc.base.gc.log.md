# Trace

Recorded 2,006 events over 9.16s.

| Category                 |     % |    Time | Count |
| ------------------------ | ----: | ------: | ----: |
| Garbage collection       | 57.9% |   5.31s |   596 |
| Garbage collection pause |  3.1% | 285.9ms |   230 |
| Other                    |  1.3% | 117.3ms | 1,180 |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|     % |    Time | Count |   Mean |     Max | Span                                  |
| ----: | ------: | ----: | -----: | ------: | ------------------------------------- |
| 37.5% |   3.43s |    72 | 47.6ms | 112.2ms | `Concurrent marking (unload classes)` |
|  7.7% | 706.7ms |    16 | 44.2ms |  76.6ms | `Concurrent update references`        |
|  3.5% | 318.2ms |    71 |  4.5ms |  17.8ms | `Concurrent class unloading`          |
|  3.0% | 272.3ms |    71 |  3.8ms |  11.8ms | `Pause Final Mark (unload classes)`   |
|  2.3% | 211.7ms |    71 |  3.0ms |  13.8ms | `Concurrent weak roots`               |
|  2.0% | 186.4ms |    72 |  2.6ms |  25.7ms | `Concurrent marking roots`            |
|  1.9% | 174.2ms |    72 |  2.4ms |  11.1ms | `Concurrent reset`                    |
|  1.2% | 113.0ms |    71 |  1.6ms |  12.5ms | `Concurrent weak references`          |
|  1.2% | 106.8ms |   236 |  0.5ms |  12.2ms | `Reaching safepoint`                  |
|  0.8% |  69.2ms |    16 |  4.3ms |  10.4ms | `Concurrent evacuation`               |
|  0.5% |  47.7ms |    16 |  3.0ms |  17.4ms | `Concurrent update thread roots`      |
|  0.3% |  29.4ms |    16 |  1.8ms |   5.7ms | `Concurrent thread roots`             |
|  0.1% |  11.8ms |    87 |  0.1ms |   7.9ms | `Concurrent cleanup`                  |
|  0.1% |   8.7ms |    72 |  0.1ms |   1.0ms | `Pause Init Mark (unload classes)`    |
|  0.1% |   6.6ms |    16 |  0.4ms |   2.3ms | `Concurrent strong roots`             |
|  0.1% |   5.5ms |   236 | 23.2µs |   0.9ms | `At safepoint`                        |
| <0.1% |   2.6ms |   236 | 11.0µs |   1.2ms | `Leaving safepoint`                   |
| <0.1% |   2.4ms |   236 | 10.1µs |   0.3ms | `Safepoint cleanup`                   |
| <0.1% |   1.9ms |    16 |  0.1ms |   0.8ms | `Pause Init Update Refs`              |
| <0.1% |   1.8ms |    55 | 32.4µs |   0.1ms | `Pause Final Roots`                   |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection

|     % |    Time | Count |   Mean |     Max | Span                                  |
| ----: | ------: | ----: | -----: | ------: | ------------------------------------- |
| 37.5% |   3.43s |    72 | 47.6ms | 112.2ms | `Concurrent marking (unload classes)` |
|  7.7% | 706.7ms |    16 | 44.2ms |  76.6ms | `Concurrent update references`        |
|  3.5% | 318.2ms |    71 |  4.5ms |  17.8ms | `Concurrent class unloading`          |
|  2.3% | 211.7ms |    71 |  3.0ms |  13.8ms | `Concurrent weak roots`               |
|  2.0% | 186.4ms |    72 |  2.6ms |  25.7ms | `Concurrent marking roots`            |
|  1.9% | 174.2ms |    72 |  2.4ms |  11.1ms | `Concurrent reset`                    |
|  1.2% | 113.0ms |    71 |  1.6ms |  12.5ms | `Concurrent weak references`          |
|  0.8% |  69.2ms |    16 |  4.3ms |  10.4ms | `Concurrent evacuation`               |
|  0.5% |  47.7ms |    16 |  3.0ms |  17.4ms | `Concurrent update thread roots`      |
|  0.3% |  29.4ms |    16 |  1.8ms |   5.7ms | `Concurrent thread roots`             |
|  0.1% |  11.8ms |    87 |  0.1ms |   7.9ms | `Concurrent cleanup`                  |
|  0.1% |   6.6ms |    16 |  0.4ms |   2.3ms | `Concurrent strong roots`             |

##### Garbage collection pause

|     % |    Time | Count |   Mean |    Max | Span                                |
| ----: | ------: | ----: | -----: | -----: | ----------------------------------- |
|  3.0% | 272.3ms |    71 |  3.8ms | 11.8ms | `Pause Final Mark (unload classes)` |
|  0.1% |   8.7ms |    72 |  0.1ms |  1.0ms | `Pause Init Mark (unload classes)`  |
| <0.1% |   1.9ms |    16 |  0.1ms |  0.8ms | `Pause Init Update Refs`            |
| <0.1% |   1.8ms |    55 | 32.4µs |  0.1ms | `Pause Final Roots`                 |
| <0.1% |   1.3ms |    16 |  0.1ms |  0.2ms | `Pause Final Update Refs`           |

##### Other

|     % |    Time | Count |   Mean |    Max | Span                 |
| ----: | ------: | ----: | -----: | -----: | -------------------- |
|  1.2% | 106.8ms |   236 |  0.5ms | 12.2ms | `Reaching safepoint` |
|  0.1% |   5.5ms |   236 | 23.2µs |  0.9ms | `At safepoint`       |
| <0.1% |   2.6ms |   236 | 11.0µs |  1.2ms | `Leaving safepoint`  |
| <0.1% |   2.4ms |   236 | 10.1µs |  0.3ms | `Safepoint cleanup`  |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `Pause Final Mark (unload classes)`

|      % |    Time | Count |  Mean |    Max | Parent         |
| -----: | ------: | ----: | ----: | -----: | -------------- |
| 100.0% | 272.3ms |    71 | 3.8ms | 11.8ms | `At safepoint` |

##### `Reaching safepoint`

|      % |    Time | Count |  Mean |    Max | Parent      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 106.8ms |   236 | 0.5ms | 12.2ms | `Safepoint` |

##### `Pause Init Mark (unload classes)`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 8.7ms |    72 | 0.1ms | 1.0ms | `At safepoint` |

##### `At safepoint`

|      % |  Time | Count |   Mean |   Max | Parent      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 5.5ms |   236 | 23.2µs | 0.9ms | `Safepoint` |

##### `Leaving safepoint`

|      % |  Time | Count |   Mean |   Max | Parent      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 2.6ms |   236 | 11.0µs | 1.2ms | `Safepoint` |

##### `Safepoint cleanup`

|      % |  Time | Count |   Mean |   Max | Parent      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 2.4ms |   236 | 10.1µs | 0.3ms | `Safepoint` |

##### `Pause Init Update Refs`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 1.9ms |    16 | 0.1ms | 0.8ms | `At safepoint` |

##### `Pause Final Roots`

|      % |  Time | Count |   Mean |   Max | Parent         |
| -----: | ----: | ----: | -----: | ----: | -------------- |
| 100.0% | 1.8ms |    55 | 32.4µs | 0.1ms | `At safepoint` |

##### `Pause Final Update Refs`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 1.3ms |    16 | 0.1ms | 0.2ms | `At safepoint` |

### Total time

Thread spans with the most time, including child spans.

|     % |    Time | Count |   Mean |     Max | Span                                  |
| ----: | ------: | ----: | -----: | ------: | ------------------------------------- |
| 37.5% |   3.43s |    72 | 47.6ms | 112.2ms | `Concurrent marking (unload classes)` |
|  7.7% | 706.7ms |    16 | 44.2ms |  76.6ms | `Concurrent update references`        |
|  4.4% | 403.2ms |   236 |  1.7ms |  17.7ms | `Safepoint`                           |
|  3.5% | 318.2ms |    71 |  4.5ms |  17.8ms | `Concurrent class unloading`          |
|  3.2% | 291.4ms |   236 |  1.2ms |  11.8ms | `At safepoint`                        |
|  3.0% | 272.3ms |    71 |  3.8ms |  11.8ms | `Pause Final Mark (unload classes)`   |
|  2.3% | 211.7ms |    71 |  3.0ms |  13.8ms | `Concurrent weak roots`               |
|  2.0% | 186.4ms |    72 |  2.6ms |  25.7ms | `Concurrent marking roots`            |
|  1.9% | 174.2ms |    72 |  2.4ms |  11.1ms | `Concurrent reset`                    |
|  1.2% | 113.0ms |    71 |  1.6ms |  12.5ms | `Concurrent weak references`          |
|  1.2% | 106.8ms |   236 |  0.5ms |  12.2ms | `Reaching safepoint`                  |
|  0.8% |  69.2ms |    16 |  4.3ms |  10.4ms | `Concurrent evacuation`               |
|  0.5% |  47.7ms |    16 |  3.0ms |  17.4ms | `Concurrent update thread roots`      |
|  0.3% |  29.4ms |    16 |  1.8ms |   5.7ms | `Concurrent thread roots`             |
|  0.1% |  11.8ms |    87 |  0.1ms |   7.9ms | `Concurrent cleanup`                  |
|  0.1% |   8.7ms |    72 |  0.1ms |   1.0ms | `Pause Init Mark (unload classes)`    |
|  0.1% |   6.6ms |    16 |  0.4ms |   2.3ms | `Concurrent strong roots`             |
| <0.1% |   2.6ms |   236 | 11.0µs |   1.2ms | `Leaving safepoint`                   |
| <0.1% |   2.4ms |   236 | 10.1µs |   0.3ms | `Safepoint cleanup`                   |
| <0.1% |   1.9ms |    16 |  0.1ms |   0.8ms | `Pause Init Update Refs`              |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection

|     % |    Time | Count |   Mean |     Max | Span                                  |
| ----: | ------: | ----: | -----: | ------: | ------------------------------------- |
| 37.5% |   3.43s |    72 | 47.6ms | 112.2ms | `Concurrent marking (unload classes)` |
|  7.7% | 706.7ms |    16 | 44.2ms |  76.6ms | `Concurrent update references`        |
|  3.5% | 318.2ms |    71 |  4.5ms |  17.8ms | `Concurrent class unloading`          |
|  2.3% | 211.7ms |    71 |  3.0ms |  13.8ms | `Concurrent weak roots`               |
|  2.0% | 186.4ms |    72 |  2.6ms |  25.7ms | `Concurrent marking roots`            |
|  1.9% | 174.2ms |    72 |  2.4ms |  11.1ms | `Concurrent reset`                    |
|  1.2% | 113.0ms |    71 |  1.6ms |  12.5ms | `Concurrent weak references`          |
|  0.8% |  69.2ms |    16 |  4.3ms |  10.4ms | `Concurrent evacuation`               |
|  0.5% |  47.7ms |    16 |  3.0ms |  17.4ms | `Concurrent update thread roots`      |
|  0.3% |  29.4ms |    16 |  1.8ms |   5.7ms | `Concurrent thread roots`             |
|  0.1% |  11.8ms |    87 |  0.1ms |   7.9ms | `Concurrent cleanup`                  |
|  0.1% |   6.6ms |    16 |  0.4ms |   2.3ms | `Concurrent strong roots`             |

##### Garbage collection pause

|     % |    Time | Count |   Mean |    Max | Span                                |
| ----: | ------: | ----: | -----: | -----: | ----------------------------------- |
|  3.0% | 272.3ms |    71 |  3.8ms | 11.8ms | `Pause Final Mark (unload classes)` |
|  0.1% |   8.7ms |    72 |  0.1ms |  1.0ms | `Pause Init Mark (unload classes)`  |
| <0.1% |   1.9ms |    16 |  0.1ms |  0.8ms | `Pause Init Update Refs`            |
| <0.1% |   1.8ms |    55 | 32.4µs |  0.1ms | `Pause Final Roots`                 |
| <0.1% |   1.3ms |    16 |  0.1ms |  0.2ms | `Pause Final Update Refs`           |

##### Other

|     % |    Time | Count |   Mean |    Max | Span                 |
| ----: | ------: | ----: | -----: | -----: | -------------------- |
|  4.4% | 403.2ms |   236 |  1.7ms | 17.7ms | `Safepoint`          |
|  3.2% | 291.4ms |   236 |  1.2ms | 11.8ms | `At safepoint`       |
|  1.2% | 106.8ms |   236 |  0.5ms | 12.2ms | `Reaching safepoint` |
| <0.1% |   2.6ms |   236 | 11.0µs |  1.2ms | `Leaving safepoint`  |
| <0.1% |   2.4ms |   236 | 10.1µs |  0.3ms | `Safepoint cleanup`  |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `Safepoint`

|     % |    Time | Count |  Mean |    Max | Attribute   | Value                          |
| ----: | ------: | ----: | ----: | -----: | ----------- | ------------------------------ |
| 75.4% | 303.9ms |    71 | 4.3ms | 17.7ms | `operation` | `ShenandoahFinalMarkStartEvac` |
| 14.1% |  57.0ms |    72 | 0.8ms |  5.0ms | `operation` | `ShenandoahInitMark`           |
|  6.3% |  25.3ms |    16 | 1.6ms | 12.5ms | `operation` | `ShenandoahFinalUpdateRefs`    |
|  1.8% |   7.4ms |    55 | 0.1ms |  1.1ms | `operation` | `ShenandoahFinalRoots`         |
|  1.4% |   5.8ms |    16 | 0.4ms |  1.9ms | `operation` | `ShenandoahInitUpdateRefs`     |

#### Attribute amounts

Attribute amounts with the largest contribution to each span's total time.

##### `Concurrent cleanup`

|      % |   Time | Count | Attribute   |    Total |    Mean |     Max |
| -----: | -----: | ----: | ----------- | -------: | ------: | ------: |
| 100.0% | 11.8ms |    87 | `reclaimed` | 9.73 GiB | 115 MiB | 242 MiB |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `At safepoint`

|      % |    Time | Count |  Mean |    Max | Parent      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 291.4ms |   236 | 1.2ms | 11.8ms | `Safepoint` |

##### `Pause Final Mark (unload classes)`

|      % |    Time | Count |  Mean |    Max | Parent         |
| -----: | ------: | ----: | ----: | -----: | -------------- |
| 100.0% | 272.3ms |    71 | 3.8ms | 11.8ms | `At safepoint` |

##### `Reaching safepoint`

|      % |    Time | Count |  Mean |    Max | Parent      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 106.8ms |   236 | 0.5ms | 12.2ms | `Safepoint` |

##### `Pause Init Mark (unload classes)`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 8.7ms |    72 | 0.1ms | 1.0ms | `At safepoint` |

##### `Leaving safepoint`

|      % |  Time | Count |   Mean |   Max | Parent      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 2.6ms |   236 | 11.0µs | 1.2ms | `Safepoint` |

##### `Safepoint cleanup`

|      % |  Time | Count |   Mean |   Max | Parent      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 2.4ms |   236 | 10.1µs | 0.3ms | `Safepoint` |

##### `Pause Init Update Refs`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 1.9ms |    16 | 0.1ms | 0.8ms | `At safepoint` |

##### `Pause Final Roots`

|      % |  Time | Count |   Mean |   Max | Parent         |
| -----: | ----: | ----: | -----: | ----: | -------------- |
| 100.0% | 1.8ms |    55 | 32.4µs | 0.1ms | `At safepoint` |

##### `Pause Final Update Refs`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 1.3ms |    16 | 0.1ms | 0.2ms | `At safepoint` |

#### Children

Child spans with the largest contribution to each span's total time.

##### `Safepoint`

|     % |    Time | Count |   Mean |    Max | Child                |
| ----: | ------: | ----: | -----: | -----: | -------------------- |
| 72.3% | 291.4ms |   236 |  1.2ms | 11.8ms | `At safepoint`       |
| 26.5% | 106.8ms |   236 |  0.5ms | 12.2ms | `Reaching safepoint` |
|  0.6% |   2.6ms |   236 | 11.0µs |  1.2ms | `Leaving safepoint`  |
|  0.6% |   2.4ms |   236 | 10.1µs |  0.3ms | `Safepoint cleanup`  |

##### `At safepoint`

|     % |    Time | Count |   Mean |    Max | Child                               |
| ----: | ------: | ----: | -----: | -----: | ----------------------------------- |
| 93.4% | 272.3ms |    71 |  3.8ms | 11.8ms | `Pause Final Mark (unload classes)` |
|  3.0% |   8.7ms |    72 |  0.1ms |  1.0ms | `Pause Init Mark (unload classes)`  |
|  0.6% |   1.9ms |    16 |  0.1ms |  0.8ms | `Pause Init Update Refs`            |
|  0.6% |   1.8ms |    55 | 32.4µs |  0.1ms | `Pause Final Roots`                 |
|  0.4% |   1.3ms |    16 |  0.1ms |  0.2ms | `Pause Final Update Refs`           |

#### Longest instances

Instances of each span with the most time.

##### `Concurrent marking (unload classes)`

|    % |    Time | Start |
| ---: | ------: | ----: |
| 3.3% | 112.2ms | 1.66s |
| 3.2% | 110.6ms | 3.11s |
| 3.1% | 105.1ms | 6.56s |
| 2.8% |  97.2ms | 3.46s |
| 2.8% |  96.1ms | 3.64s |

##### `Concurrent update references`

|     % |   Time | Start |
| ----: | -----: | ----: |
| 10.8% | 76.6ms | 3.37s |
|  9.7% | 68.2ms | 2.71s |
|  9.6% | 67.9ms | 3.04s |
|  9.0% | 63.4ms | 8.75s |
|  7.7% | 54.3ms | 2.94s |

##### `Safepoint`

|    % |   Time | Start | Attributes                               |
| ---: | -----: | ----: | ---------------------------------------- |
| 4.4% | 17.7ms | 1.06s | `operation=ShenandoahFinalMarkStartEvac` |
| 3.8% | 15.3ms | 3.56s | `operation=ShenandoahFinalMarkStartEvac` |
| 3.1% | 12.5ms | 1.64s | `operation=ShenandoahFinalUpdateRefs`    |
| 2.8% | 11.2ms | 2.84s | `operation=ShenandoahFinalMarkStartEvac` |
| 2.8% | 11.1ms | 4.72s | `operation=ShenandoahFinalMarkStartEvac` |

##### `Concurrent class unloading`

|    % |   Time | Start |
| ---: | -----: | ----: |
| 5.6% | 17.8ms | 6.29s |
| 5.1% | 16.1ms | 5.22s |
| 4.0% | 12.7ms | 4.92s |
| 3.8% | 12.0ms | 9.02s |
| 3.1% | 10.0ms | 4.86s |

##### `At safepoint`

|    % |   Time | Start |
| ---: | -----: | ----: |
| 4.1% | 11.8ms | 3.56s |
| 3.8% | 11.2ms | 2.84s |
| 3.6% | 10.6ms | 7.92s |
| 3.6% | 10.6ms | 5.02s |
| 3.6% | 10.4ms | 6.04s |

##### `Pause Final Mark (unload classes)`

|    % |   Time | Start |
| ---: | -----: | ----: |
| 4.3% | 11.8ms | 3.56s |
| 4.1% | 11.2ms | 2.84s |
| 3.9% | 10.6ms | 7.92s |
| 3.9% | 10.6ms | 5.02s |
| 3.8% | 10.4ms | 6.04s |

##### `Concurrent weak roots`

|    % |   Time | Start |
| ---: | -----: | ----: |
| 6.5% | 13.8ms | 5.32s |
| 5.9% | 12.6ms | 9.01s |
| 5.1% | 10.8ms | 3.74s |
| 4.9% | 10.3ms | 2.70s |
| 4.9% | 10.3ms | 3.25s |

##### `Concurrent marking roots`

|     % |   Time |   Start |
| ----: | -----: | ------: |
| 13.8% | 25.7ms | 884.3ms |
|  7.9% | 14.8ms |   4.56s |
|  7.5% | 13.9ms |   8.24s |
|  4.4% |  8.2ms |   7.21s |
|  4.3% |  8.0ms |   5.26s |

##### `Concurrent reset`

|    % |   Time | Start |
| ---: | -----: | ----: |
| 6.4% | 11.1ms | 1.92s |
| 5.9% | 10.3ms | 1.35s |
| 4.3% |  7.6ms | 5.54s |
| 3.7% |  6.4ms | 8.55s |
| 3.5% |  6.1ms | 6.34s |

##### `Concurrent weak references`

|     % |   Time | Start |
| ----: | -----: | ----: |
| 11.1% | 12.5ms | 3.23s |
| 10.7% | 12.1ms | 3.35s |
|  6.3% |  7.1ms | 8.73s |
|  5.8% |  6.6ms | 4.05s |
|  5.1% |  5.7ms | 3.57s |

##### `Reaching safepoint`

|     % |   Time | Start |
| ----: | -----: | ----: |
| 11.4% | 12.2ms | 1.64s |
|  8.2% |  8.8ms | 1.06s |
|  6.3% |  6.7ms | 1.51s |
|  4.5% |  4.8ms | 5.55s |
|  4.1% |  4.4ms | 3.11s |

##### `Concurrent evacuation`

|     % |   Time |   Start |
| ----: | -----: | ------: |
| 15.1% | 10.4ms | 935.6ms |
| 15.0% | 10.4ms |   1.10s |
| 14.4% | 10.0ms |   1.26s |
| 12.2% |  8.4ms |   1.18s |
| 12.0% |  8.3ms |   8.41s |

##### `Concurrent update thread roots`

|     % |   Time | Start |
| ----: | -----: | ----: |
| 36.5% | 17.4ms | 1.31s |
| 26.4% | 12.6ms | 1.62s |
| 12.6% |  6.0ms | 1.50s |
|  8.7% |  4.1ms | 8.94s |
|  4.7% |  2.3ms | 8.81s |

##### `Concurrent thread roots`

|     % |  Time | Start |
| ----: | ----: | ----: |
| 19.4% | 5.7ms | 1.25s |
| 15.4% | 4.5ms | 8.60s |
| 14.7% | 4.3ms | 1.08s |
|  9.7% | 2.9ms | 2.92s |
|  7.6% | 2.3ms | 2.70s |

##### `Concurrent cleanup`

|     % |  Time | Start | Attributes          |
| ----: | ----: | ----: | ------------------- |
| 66.4% | 7.9ms | 2.18s | `reclaimed=129 MiB` |
|  1.0% | 0.1ms | 5.13s | `reclaimed=150 MiB` |
|  1.0% | 0.1ms | 2.00s | `reclaimed=196 MiB` |
|  0.9% | 0.1ms | 6.06s | `reclaimed=164 MiB` |
|  0.8% | 0.1ms | 1.09s | `reclaimed=3 MiB`   |

##### `Pause Init Mark (unload classes)`

|     % |  Time |   Start |
| ----: | ----: | ------: |
| 11.2% | 1.0ms | 883.0ms |
|  6.7% | 0.6ms |   8.12s |
|  4.0% | 0.3ms |   5.67s |
|  3.1% | 0.3ms |   6.21s |
|  2.9% | 0.3ms |   4.56s |

##### `Concurrent strong roots`

|     % |  Time | Start |
| ----: | ----: | ----: |
| 34.0% | 2.3ms | 1.26s |
| 15.4% | 1.0ms | 1.79s |
| 12.8% | 0.9ms | 3.37s |
| 11.1% | 0.7ms | 1.18s |
|  5.9% | 0.4ms | 1.10s |

##### `Leaving safepoint`

|     % |   Time | Start |
| ----: | -----: | ----: |
| 47.0% |  1.2ms | 4.73s |
|  2.8% |  0.1ms | 8.42s |
|  1.5% | 38.6µs | 1.65s |
|  1.1% | 28.7µs | 8.46s |
|  1.1% | 28.5µs | 2.87s |

##### `Safepoint cleanup`

|     % |  Time |   Start |
| ----: | ----: | ------: |
| 12.8% | 0.3ms |   5.21s |
|  8.4% | 0.2ms |   1.80s |
|  5.4% | 0.1ms |   8.56s |
|  5.3% | 0.1ms | 777.9ms |
|  4.5% | 0.1ms |   4.65s |

##### `Pause Init Update Refs`

|     % |  Time |   Start |
| ----: | ----: | ------: |
| 43.1% | 0.8ms | 946.2ms |
| 13.6% | 0.3ms |   1.48s |
|  9.7% | 0.2ms |   1.11s |
|  5.5% | 0.1ms |   1.27s |
|  4.4% | 0.1ms |   1.59s |

##### `Pause Final Roots`

|    % |  Time | Start |
| ---: | ----: | ----: |
| 5.5% | 0.1ms | 6.48s |
| 5.3% | 0.1ms | 5.05s |
| 5.2% | 0.1ms | 4.07s |
| 4.8% | 0.1ms | 6.16s |
| 4.6% | 0.1ms | 4.74s |

##### `Pause Final Update Refs`

|     % |  Time | Start |
| ----: | ----: | ----: |
| 19.8% | 0.2ms | 1.33s |
| 13.4% | 0.2ms | 1.65s |
|  9.5% | 0.1ms | 8.82s |
|  6.9% | 0.1ms | 1.13s |
|  6.8% | 0.1ms | 8.95s |

### Count

Thread spans with the most occurrences recorded.

|     % | Count | Span                                  |
| ----: | ----: | ------------------------------------- |
| 11.8% |   236 | `Safepoint`                           |
| 11.8% |   236 | `Reaching safepoint`                  |
| 11.8% |   236 | `Safepoint cleanup`                   |
| 11.8% |   236 | `At safepoint`                        |
| 11.8% |   236 | `Leaving safepoint`                   |
|  4.3% |    87 | `Concurrent cleanup`                  |
|  3.6% |    72 | `Concurrent reset`                    |
|  3.6% |    72 | `Pause Init Mark (unload classes)`    |
|  3.6% |    72 | `Concurrent marking roots`            |
|  3.6% |    72 | `Concurrent marking (unload classes)` |
|  3.5% |    71 | `Pause Final Mark (unload classes)`   |
|  3.5% |    71 | `Concurrent weak references`          |
|  3.5% |    71 | `Concurrent weak roots`               |
|  3.5% |    71 | `Concurrent class unloading`          |
|  2.7% |    55 | `Pause Final Roots`                   |
|  0.8% |    16 | `Concurrent thread roots`             |
|  0.8% |    16 | `Concurrent strong roots`             |
|  0.8% |    16 | `Concurrent evacuation`               |
|  0.8% |    16 | `Pause Init Update Refs`              |
|  0.8% |    16 | `Concurrent update references`        |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection

|    % | Count | Span                                  |
| ---: | ----: | ------------------------------------- |
| 4.3% |    87 | `Concurrent cleanup`                  |
| 3.6% |    72 | `Concurrent reset`                    |
| 3.6% |    72 | `Concurrent marking roots`            |
| 3.6% |    72 | `Concurrent marking (unload classes)` |
| 3.5% |    71 | `Concurrent weak references`          |
| 3.5% |    71 | `Concurrent weak roots`               |
| 3.5% |    71 | `Concurrent class unloading`          |
| 0.8% |    16 | `Concurrent thread roots`             |
| 0.8% |    16 | `Concurrent strong roots`             |
| 0.8% |    16 | `Concurrent evacuation`               |
| 0.8% |    16 | `Concurrent update references`        |
| 0.8% |    16 | `Concurrent update thread roots`      |

##### Garbage collection pause

|    % | Count | Span                                |
| ---: | ----: | ----------------------------------- |
| 3.6% |    72 | `Pause Init Mark (unload classes)`  |
| 3.5% |    71 | `Pause Final Mark (unload classes)` |
| 2.7% |    55 | `Pause Final Roots`                 |
| 0.8% |    16 | `Pause Init Update Refs`            |
| 0.8% |    16 | `Pause Final Update Refs`           |

##### Other

|     % | Count | Span                 |
| ----: | ----: | -------------------- |
| 11.8% |   236 | `Safepoint`          |
| 11.8% |   236 | `Reaching safepoint` |
| 11.8% |   236 | `Safepoint cleanup`  |
| 11.8% |   236 | `At safepoint`       |
| 11.8% |   236 | `Leaving safepoint`  |

## Gauges

Gauges with the most readings. Means are weighted by how long each level lasted.

| Gauge                            | Readings |                Min |    Mean |                Max |   First |    Last | Trend                  |
| -------------------------------- | -------: | -----------------: | ------: | -----------------: | ------: | ------: | ---------------------- |
| `Heap used before collection`    |       87 | 118 MiB at 934.0ms | 261 MiB |   351 MiB at 3.59s | 118 MiB | 195 MiB | `··▃▂▇▇██▆▇▆▇▆▇▆▆▆▆▇▆` |
| `Heap used after collection`     |       87 |   103 MiB at 2.34s | 138 MiB |   334 MiB at 3.45s | 116 MiB | 125 MiB | `··▃▂▃▅██▂▂▃▂▂▂▂▂▁▂▆▆` |
| `Heap capacity after collection` |       87 | 400 MiB at 934.0ms | 400 MiB | 400 MiB at 934.0ms | 400 MiB | 400 MiB | `··▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄` |
