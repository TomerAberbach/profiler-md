# Trace

Recorded 1,878 events over 7.85s.

| Category                 |     % |    Time | Count |
| ------------------------ | ----: | ------: | ----: |
| Garbage collection       | 48.6% |   3.82s |   569 |
| Garbage collection pause |  1.7% | 136.7ms |   214 |
| Other                    |  0.5% |  41.3ms | 1,095 |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|     % |    Time | Count |   Mean |     Max | Span                                  |
| ----: | ------: | ----: | -----: | ------: | ------------------------------------- |
| 31.5% |   2.48s |    65 | 38.1ms | 108.1ms | `Concurrent marking (unload classes)` |
|  8.2% | 642.0ms |    19 | 33.8ms |  56.1ms | `Concurrent update references`        |
|  2.2% | 169.6ms |    65 |  2.6ms |  14.1ms | `Concurrent class unloading`          |
|  1.7% | 130.3ms |    65 |  2.0ms |  28.8ms | `Concurrent weak roots`               |
|  1.6% | 127.6ms |    65 |  2.0ms |  13.0ms | `Pause Final Mark (unload classes)`   |
|  1.2% |  96.0ms |    65 |  1.5ms |   5.4ms | `Concurrent reset`                    |
|  1.1% |  82.8ms |    65 |  1.3ms |  12.6ms | `Concurrent marking roots`            |
|  0.9% |  68.7ms |    65 |  1.1ms |   9.7ms | `Concurrent weak references`          |
|  0.8% |  63.1ms |    19 |  3.3ms |  18.7ms | `Concurrent evacuation`               |
|  0.4% |  34.2ms |   219 |  0.2ms |   9.0ms | `Reaching safepoint`                  |
|  0.4% |  31.4ms |    19 |  1.7ms |  12.1ms | `Concurrent thread roots`             |
|  0.3% |  22.6ms |    19 |  1.2ms |   4.4ms | `Concurrent update thread roots`      |
|  0.3% |  20.2ms |    19 |  1.1ms |   6.9ms | `Concurrent strong roots`             |
|  0.2% |  14.1ms |    84 |  0.2ms |  10.1ms | `Concurrent cleanup`                  |
|  0.1% |   5.8ms |    65 |  0.1ms |   0.4ms | `Pause Init Mark (unload classes)`    |
|  0.1% |   4.5ms |   219 | 20.6µs |   0.8ms | `At safepoint`                        |
| <0.1% |   1.4ms |    19 |  0.1ms |   0.1ms | `Pause Final Update Refs`             |
| <0.1% |   1.3ms |   219 |  6.1µs |   0.1ms | `Safepoint cleanup`                   |
| <0.1% |   1.3ms |   219 |  5.7µs |   0.1ms | `Leaving safepoint`                   |
| <0.1% |   1.0ms |    46 | 22.0µs |   0.1ms | `Pause Final Roots`                   |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection

|     % |    Time | Count |   Mean |     Max | Span                                  |
| ----: | ------: | ----: | -----: | ------: | ------------------------------------- |
| 31.5% |   2.48s |    65 | 38.1ms | 108.1ms | `Concurrent marking (unload classes)` |
|  8.2% | 642.0ms |    19 | 33.8ms |  56.1ms | `Concurrent update references`        |
|  2.2% | 169.6ms |    65 |  2.6ms |  14.1ms | `Concurrent class unloading`          |
|  1.7% | 130.3ms |    65 |  2.0ms |  28.8ms | `Concurrent weak roots`               |
|  1.2% |  96.0ms |    65 |  1.5ms |   5.4ms | `Concurrent reset`                    |
|  1.1% |  82.8ms |    65 |  1.3ms |  12.6ms | `Concurrent marking roots`            |
|  0.9% |  68.7ms |    65 |  1.1ms |   9.7ms | `Concurrent weak references`          |
|  0.8% |  63.1ms |    19 |  3.3ms |  18.7ms | `Concurrent evacuation`               |
|  0.4% |  31.4ms |    19 |  1.7ms |  12.1ms | `Concurrent thread roots`             |
|  0.3% |  22.6ms |    19 |  1.2ms |   4.4ms | `Concurrent update thread roots`      |
|  0.3% |  20.2ms |    19 |  1.1ms |   6.9ms | `Concurrent strong roots`             |
|  0.2% |  14.1ms |    84 |  0.2ms |  10.1ms | `Concurrent cleanup`                  |

##### Garbage collection pause

|     % |    Time | Count |   Mean |    Max | Span                                |
| ----: | ------: | ----: | -----: | -----: | ----------------------------------- |
|  1.6% | 127.6ms |    65 |  2.0ms | 13.0ms | `Pause Final Mark (unload classes)` |
|  0.1% |   5.8ms |    65 |  0.1ms |  0.4ms | `Pause Init Mark (unload classes)`  |
| <0.1% |   1.4ms |    19 |  0.1ms |  0.1ms | `Pause Final Update Refs`           |
| <0.1% |   1.0ms |    46 | 22.0µs |  0.1ms | `Pause Final Roots`                 |
| <0.1% |   1.0ms |    19 |  0.1ms |  0.1ms | `Pause Init Update Refs`            |

##### Other

|     % |   Time | Count |   Mean |   Max | Span                 |
| ----: | -----: | ----: | -----: | ----: | -------------------- |
|  0.4% | 34.2ms |   219 |  0.2ms | 9.0ms | `Reaching safepoint` |
|  0.1% |  4.5ms |   219 | 20.6µs | 0.8ms | `At safepoint`       |
| <0.1% |  1.3ms |   219 |  6.1µs | 0.1ms | `Safepoint cleanup`  |
| <0.1% |  1.3ms |   219 |  5.7µs | 0.1ms | `Leaving safepoint`  |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `Pause Final Mark (unload classes)`

|      % |    Time | Count |  Mean |    Max | Parent         |
| -----: | ------: | ----: | ----: | -----: | -------------- |
| 100.0% | 127.6ms |    65 | 2.0ms | 13.0ms | `At safepoint` |

##### `Reaching safepoint`

|      % |   Time | Count |  Mean |   Max | Parent      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 34.2ms |   219 | 0.2ms | 9.0ms | `Safepoint` |

##### `Pause Init Mark (unload classes)`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 5.8ms |    65 | 0.1ms | 0.4ms | `At safepoint` |

##### `At safepoint`

|      % |  Time | Count |   Mean |   Max | Parent      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 4.5ms |   219 | 20.6µs | 0.8ms | `Safepoint` |

##### `Pause Final Update Refs`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 1.4ms |    19 | 0.1ms | 0.1ms | `At safepoint` |

##### `Safepoint cleanup`

|      % |  Time | Count |  Mean |   Max | Parent      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 1.3ms |   219 | 6.1µs | 0.1ms | `Safepoint` |

##### `Leaving safepoint`

|      % |  Time | Count |  Mean |   Max | Parent      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 1.3ms |   219 | 5.7µs | 0.1ms | `Safepoint` |

##### `Pause Final Roots`

|      % |  Time | Count |   Mean |   Max | Parent         |
| -----: | ----: | ----: | -----: | ----: | -------------- |
| 100.0% | 1.0ms |    46 | 22.0µs | 0.1ms | `At safepoint` |

##### `Pause Init Update Refs`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 1.0ms |    19 | 0.1ms | 0.1ms | `At safepoint` |

### Total time

Thread spans with the most time, including child spans.

|     % |    Time | Count |   Mean |     Max | Span                                  |
| ----: | ------: | ----: | -----: | ------: | ------------------------------------- |
| 31.5% |   2.48s |    65 | 38.1ms | 108.1ms | `Concurrent marking (unload classes)` |
|  8.2% | 642.0ms |    19 | 33.8ms |  56.1ms | `Concurrent update references`        |
|  2.3% | 178.1ms |   219 |  0.8ms |  13.2ms | `Safepoint`                           |
|  2.2% | 169.6ms |    65 |  2.6ms |  14.1ms | `Concurrent class unloading`          |
|  1.8% | 141.2ms |   219 |  0.6ms |  13.0ms | `At safepoint`                        |
|  1.7% | 130.3ms |    65 |  2.0ms |  28.8ms | `Concurrent weak roots`               |
|  1.6% | 127.6ms |    65 |  2.0ms |  13.0ms | `Pause Final Mark (unload classes)`   |
|  1.2% |  96.0ms |    65 |  1.5ms |   5.4ms | `Concurrent reset`                    |
|  1.1% |  82.8ms |    65 |  1.3ms |  12.6ms | `Concurrent marking roots`            |
|  0.9% |  68.7ms |    65 |  1.1ms |   9.7ms | `Concurrent weak references`          |
|  0.8% |  63.1ms |    19 |  3.3ms |  18.7ms | `Concurrent evacuation`               |
|  0.4% |  34.2ms |   219 |  0.2ms |   9.0ms | `Reaching safepoint`                  |
|  0.4% |  31.4ms |    19 |  1.7ms |  12.1ms | `Concurrent thread roots`             |
|  0.3% |  22.6ms |    19 |  1.2ms |   4.4ms | `Concurrent update thread roots`      |
|  0.3% |  20.2ms |    19 |  1.1ms |   6.9ms | `Concurrent strong roots`             |
|  0.2% |  14.1ms |    84 |  0.2ms |  10.1ms | `Concurrent cleanup`                  |
|  0.1% |   5.8ms |    65 |  0.1ms |   0.4ms | `Pause Init Mark (unload classes)`    |
| <0.1% |   1.4ms |    19 |  0.1ms |   0.1ms | `Pause Final Update Refs`             |
| <0.1% |   1.3ms |   219 |  6.1µs |   0.1ms | `Safepoint cleanup`                   |
| <0.1% |   1.3ms |   219 |  5.7µs |   0.1ms | `Leaving safepoint`                   |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection

|     % |    Time | Count |   Mean |     Max | Span                                  |
| ----: | ------: | ----: | -----: | ------: | ------------------------------------- |
| 31.5% |   2.48s |    65 | 38.1ms | 108.1ms | `Concurrent marking (unload classes)` |
|  8.2% | 642.0ms |    19 | 33.8ms |  56.1ms | `Concurrent update references`        |
|  2.2% | 169.6ms |    65 |  2.6ms |  14.1ms | `Concurrent class unloading`          |
|  1.7% | 130.3ms |    65 |  2.0ms |  28.8ms | `Concurrent weak roots`               |
|  1.2% |  96.0ms |    65 |  1.5ms |   5.4ms | `Concurrent reset`                    |
|  1.1% |  82.8ms |    65 |  1.3ms |  12.6ms | `Concurrent marking roots`            |
|  0.9% |  68.7ms |    65 |  1.1ms |   9.7ms | `Concurrent weak references`          |
|  0.8% |  63.1ms |    19 |  3.3ms |  18.7ms | `Concurrent evacuation`               |
|  0.4% |  31.4ms |    19 |  1.7ms |  12.1ms | `Concurrent thread roots`             |
|  0.3% |  22.6ms |    19 |  1.2ms |   4.4ms | `Concurrent update thread roots`      |
|  0.3% |  20.2ms |    19 |  1.1ms |   6.9ms | `Concurrent strong roots`             |
|  0.2% |  14.1ms |    84 |  0.2ms |  10.1ms | `Concurrent cleanup`                  |

##### Garbage collection pause

|     % |    Time | Count |   Mean |    Max | Span                                |
| ----: | ------: | ----: | -----: | -----: | ----------------------------------- |
|  1.6% | 127.6ms |    65 |  2.0ms | 13.0ms | `Pause Final Mark (unload classes)` |
|  0.1% |   5.8ms |    65 |  0.1ms |  0.4ms | `Pause Init Mark (unload classes)`  |
| <0.1% |   1.4ms |    19 |  0.1ms |  0.1ms | `Pause Final Update Refs`           |
| <0.1% |   1.0ms |    46 | 22.0µs |  0.1ms | `Pause Final Roots`                 |
| <0.1% |   1.0ms |    19 |  0.1ms |  0.1ms | `Pause Init Update Refs`            |

##### Other

|     % |    Time | Count |  Mean |    Max | Span                 |
| ----: | ------: | ----: | ----: | -----: | -------------------- |
|  2.3% | 178.1ms |   219 | 0.8ms | 13.2ms | `Safepoint`          |
|  1.8% | 141.2ms |   219 | 0.6ms | 13.0ms | `At safepoint`       |
|  0.4% |  34.2ms |   219 | 0.2ms |  9.0ms | `Reaching safepoint` |
| <0.1% |   1.3ms |   219 | 6.1µs |  0.1ms | `Safepoint cleanup`  |
| <0.1% |   1.3ms |   219 | 5.7µs |  0.1ms | `Leaving safepoint`  |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `Safepoint`

|     % |    Time | Count |  Mean |    Max | Attribute   | Value                          |
| ----: | ------: | ----: | ----: | -----: | ----------- | ------------------------------ |
| 75.2% | 133.9ms |    65 | 2.1ms | 13.2ms | `operation` | `ShenandoahFinalMarkStartEvac` |
| 13.2% |  23.4ms |    65 | 0.4ms |  9.1ms | `operation` | `ShenandoahInitMark`           |
|  6.1% |  10.9ms |    19 | 0.6ms |  5.4ms | `operation` | `ShenandoahFinalUpdateRefs`    |
|  3.1% |   5.4ms |    19 | 0.3ms |  2.9ms | `operation` | `ShenandoahInitUpdateRefs`     |
|  1.5% |   2.7ms |    46 | 0.1ms |  0.2ms | `operation` | `ShenandoahFinalRoots`         |

#### Attribute amounts

Attribute amounts with the largest contribution to each span's total time.

##### `Concurrent cleanup`

|      % |   Time | Count | Attribute   |   Total |    Mean |     Max |
| -----: | -----: | ----: | ----------- | ------: | ------: | ------: |
| 100.0% | 14.1ms |    84 | `reclaimed` | 9.7 GiB | 118 MiB | 240 MiB |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `At safepoint`

|      % |    Time | Count |  Mean |    Max | Parent      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 141.2ms |   219 | 0.6ms | 13.0ms | `Safepoint` |

##### `Pause Final Mark (unload classes)`

|      % |    Time | Count |  Mean |    Max | Parent         |
| -----: | ------: | ----: | ----: | -----: | -------------- |
| 100.0% | 127.6ms |    65 | 2.0ms | 13.0ms | `At safepoint` |

##### `Reaching safepoint`

|      % |   Time | Count |  Mean |   Max | Parent      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 34.2ms |   219 | 0.2ms | 9.0ms | `Safepoint` |

##### `Pause Init Mark (unload classes)`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 5.8ms |    65 | 0.1ms | 0.4ms | `At safepoint` |

##### `Pause Final Update Refs`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 1.4ms |    19 | 0.1ms | 0.1ms | `At safepoint` |

##### `Safepoint cleanup`

|      % |  Time | Count |  Mean |   Max | Parent      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 1.3ms |   219 | 6.1µs | 0.1ms | `Safepoint` |

##### `Leaving safepoint`

|      % |  Time | Count |  Mean |   Max | Parent      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 1.3ms |   219 | 5.7µs | 0.1ms | `Safepoint` |

##### `Pause Final Roots`

|      % |  Time | Count |   Mean |   Max | Parent         |
| -----: | ----: | ----: | -----: | ----: | -------------- |
| 100.0% | 1.0ms |    46 | 22.0µs | 0.1ms | `At safepoint` |

##### `Pause Init Update Refs`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 1.0ms |    19 | 0.1ms | 0.1ms | `At safepoint` |

#### Children

Child spans with the largest contribution to each span's total time.

##### `Safepoint`

|     % |    Time | Count |  Mean |    Max | Child                |
| ----: | ------: | ----: | ----: | -----: | -------------------- |
| 79.3% | 141.2ms |   219 | 0.6ms | 13.0ms | `At safepoint`       |
| 19.2% |  34.2ms |   219 | 0.2ms |  9.0ms | `Reaching safepoint` |
|  0.7% |   1.3ms |   219 | 6.1µs |  0.1ms | `Safepoint cleanup`  |
|  0.7% |   1.3ms |   219 | 5.7µs |  0.1ms | `Leaving safepoint`  |

##### `At safepoint`

|     % |    Time | Count |   Mean |    Max | Child                               |
| ----: | ------: | ----: | -----: | -----: | ----------------------------------- |
| 90.3% | 127.6ms |    65 |  2.0ms | 13.0ms | `Pause Final Mark (unload classes)` |
|  4.1% |   5.8ms |    65 |  0.1ms |  0.4ms | `Pause Init Mark (unload classes)`  |
|  1.0% |   1.4ms |    19 |  0.1ms |  0.1ms | `Pause Final Update Refs`           |
|  0.7% |   1.0ms |    46 | 22.0µs |  0.1ms | `Pause Final Roots`                 |
|  0.7% |   1.0ms |    19 |  0.1ms |  0.1ms | `Pause Init Update Refs`            |

#### Longest instances

Instances of each span with the most time.

##### `Concurrent marking (unload classes)`

|    % |    Time | Start |
| ---: | ------: | ----: |
| 4.4% | 108.1ms | 2.18s |
| 2.7% |  67.5ms | 4.33s |
| 2.6% |  64.7ms | 4.19s |
| 2.6% |  63.6ms | 2.58s |
| 2.3% |  58.0ms | 2.82s |

##### `Concurrent update references`

|    % |   Time | Start |
| ---: | -----: | ----: |
| 8.7% | 56.1ms | 5.74s |
| 7.9% | 50.6ms | 6.14s |
| 6.8% | 43.4ms | 6.24s |
| 6.6% | 42.6ms | 6.42s |
| 6.0% | 38.8ms | 2.77s |

##### `Safepoint`

|    % |   Time | Start | Attributes                               |
| ---: | -----: | ----: | ---------------------------------------- |
| 7.4% | 13.2ms | 2.64s | `operation=ShenandoahFinalMarkStartEvac` |
| 6.7% | 11.9ms | 5.84s | `operation=ShenandoahFinalMarkStartEvac` |
| 6.0% | 10.7ms | 6.11s | `operation=ShenandoahFinalMarkStartEvac` |
| 5.9% | 10.4ms | 4.58s | `operation=ShenandoahFinalMarkStartEvac` |
| 5.7% | 10.2ms | 5.60s | `operation=ShenandoahFinalMarkStartEvac` |

##### `Concurrent class unloading`

|    % |   Time | Start |
| ---: | -----: | ----: |
| 8.3% | 14.1ms | 2.40s |
| 7.2% | 12.2ms | 5.62s |
| 6.1% | 10.4ms | 5.02s |
| 5.0% |  8.5ms | 5.09s |
| 4.6% |  7.9ms | 7.48s |

##### `At safepoint`

|    % |   Time | Start |
| ---: | -----: | ----: |
| 9.2% | 13.0ms | 2.64s |
| 8.4% | 11.8ms | 5.84s |
| 7.5% | 10.5ms | 6.11s |
| 7.4% | 10.4ms | 4.58s |
| 7.2% | 10.2ms | 5.60s |

##### `Concurrent weak roots`

|     % |   Time | Start |
| ----: | -----: | ----: |
| 22.1% | 28.8ms | 7.45s |
|  8.3% | 10.8ms | 2.29s |
|  5.2% |  6.8ms | 6.67s |
|  5.1% |  6.7ms | 5.01s |
|  5.1% |  6.6ms | 5.86s |

##### `Pause Final Mark (unload classes)`

|     % |   Time | Start |
| ----: | -----: | ----: |
| 10.2% | 13.0ms | 2.64s |
|  9.2% | 11.8ms | 5.84s |
|  8.3% | 10.5ms | 6.11s |
|  8.2% | 10.4ms | 4.58s |
|  8.0% | 10.2ms | 5.60s |

##### `Concurrent reset`

|    % |  Time | Start |
| ---: | ----: | ----: |
| 5.7% | 5.4ms | 5.13s |
| 5.3% | 5.1ms | 3.20s |
| 5.3% | 5.0ms | 5.46s |
| 5.1% | 4.9ms | 6.55s |
| 4.9% | 4.7ms | 7.57s |

##### `Concurrent marking roots`

|     % |   Time | Start |
| ----: | -----: | ----: |
| 15.2% | 12.6ms | 2.17s |
|  9.2% |  7.6ms | 2.46s |
|  7.3% |  6.0ms | 4.44s |
|  6.7% |  5.6ms | 4.90s |
|  6.0% |  5.0ms | 2.73s |

##### `Concurrent weak references`

|     % |  Time | Start |
| ----: | ----: | ----: |
| 14.1% | 9.7ms | 4.26s |
| 11.0% | 7.6ms | 5.38s |
| 10.9% | 7.5ms | 2.50s |
|  9.9% | 6.8ms | 2.39s |
|  8.1% | 5.5ms | 5.17s |

##### `Concurrent evacuation`

|     % |   Time | Start |
| ----: | -----: | ----: |
| 29.6% | 18.7ms | 2.67s |
| 12.2% |  7.7ms | 2.11s |
| 11.6% |  7.3ms | 1.93s |
|  9.3% |  5.9ms | 2.00s |
|  8.4% |  5.3ms | 2.05s |

##### `Reaching safepoint`

|     % |  Time | Start |
| ----: | ----: | ----: |
| 26.3% | 9.0ms | 2.16s |
| 15.3% | 5.2ms | 6.05s |
|  7.8% | 2.7ms | 2.69s |
|  7.8% | 2.7ms | 2.35s |
|  7.6% | 2.6ms | 1.99s |

##### `Concurrent thread roots`

|     % |   Time | Start |
| ----: | -----: | ----: |
| 38.6% | 12.1ms | 2.65s |
| 14.4% |  4.5ms | 2.50s |
| 13.8% |  4.3ms | 6.13s |
| 12.1% |  3.8ms | 2.77s |
|  8.9% |  2.8ms | 2.39s |

##### `Concurrent update thread roots`

|     % |  Time | Start |
| ----: | ----: | ----: |
| 19.6% | 4.4ms | 4.70s |
| 12.5% | 2.8ms | 5.67s |
| 11.6% | 2.6ms | 2.91s |
| 11.4% | 2.6ms | 6.05s |
| 11.4% | 2.6ms | 2.57s |

##### `Concurrent strong roots`

|     % |  Time | Start |
| ----: | ----: | ----: |
| 34.0% | 6.9ms | 2.52s |
| 20.4% | 4.1ms | 2.67s |
| 13.0% | 2.6ms | 6.50s |
|  9.2% | 1.9ms | 2.88s |
|  7.8% | 1.6ms | 5.63s |

##### `Concurrent cleanup`

|     % |   Time | Start | Attributes          |
| ----: | -----: | ----: | ------------------- |
| 71.2% | 10.1ms | 5.86s | `reclaimed=123 MiB` |
|  2.3% |  0.3ms | 6.74s | `reclaimed=157 MiB` |
|  1.7% |  0.2ms | 7.48s | `reclaimed=219 MiB` |
|  1.2% |  0.2ms | 2.77s | `reclaimed=97 MiB`  |
|  0.9% |  0.1ms | 5.62s | `reclaimed=131 MiB` |

##### `Pause Init Mark (unload classes)`

|    % |  Time | Start |
| ---: | ----: | ----: |
| 6.3% | 0.4ms | 1.91s |
| 5.9% | 0.3ms | 6.55s |
| 4.0% | 0.2ms | 5.23s |
| 3.9% | 0.2ms | 3.94s |
| 3.3% | 0.2ms | 4.97s |

##### `Pause Final Update Refs`

|     % |  Time | Start |
| ----: | ----: | ----: |
| 10.1% | 0.1ms | 6.05s |
| 10.0% | 0.1ms | 2.35s |
|  9.4% | 0.1ms | 2.57s |
|  6.9% | 0.1ms | 5.67s |
|  6.3% | 0.1ms | 6.55s |

##### `Safepoint cleanup`

|    % |   Time |   Start |
| ---: | -----: | ------: |
| 8.7% |  0.1ms | 622.9ms |
| 6.2% |  0.1ms |   1.49s |
| 4.7% |  0.1ms |   1.91s |
| 3.4% | 45.8µs |   2.31s |
| 2.9% | 38.8µs |   2.41s |

##### `Leaving safepoint`

|    % |   Time | Start |
| ---: | -----: | ----: |
| 9.7% |  0.1ms | 4.67s |
| 7.3% |  0.1ms | 2.70s |
| 2.1% | 25.7µs | 4.02s |
| 2.0% | 25.4µs | 4.48s |
| 1.8% | 23.0µs | 5.10s |

##### `Pause Final Roots`

|     % |   Time | Start |
| ----: | -----: | ----: |
| 11.3% |  0.1ms | 4.27s |
|  9.3% |  0.1ms | 5.03s |
|  5.5% |  0.1ms | 4.14s |
|  4.9% |  0.1ms | 5.10s |
|  3.9% | 40.0µs | 6.67s |

##### `Pause Init Update Refs`

|     % |  Time | Start |
| ----: | ----: | ----: |
| 13.4% | 0.1ms | 6.42s |
| 11.6% | 0.1ms | 2.70s |
| 11.3% | 0.1ms | 2.53s |
|  8.0% | 0.1ms | 6.33s |
|  6.6% | 0.1ms | 6.14s |

### Count

Thread spans with the most occurrences recorded.

|     % | Count | Span                                  |
| ----: | ----: | ------------------------------------- |
| 11.7% |   219 | `At safepoint`                        |
| 11.7% |   219 | `Leaving safepoint`                   |
| 11.7% |   219 | `Reaching safepoint`                  |
| 11.7% |   219 | `Safepoint`                           |
| 11.7% |   219 | `Safepoint cleanup`                   |
|  4.5% |    84 | `Concurrent cleanup`                  |
|  3.5% |    65 | `Concurrent class unloading`          |
|  3.5% |    65 | `Concurrent marking (unload classes)` |
|  3.5% |    65 | `Concurrent marking roots`            |
|  3.5% |    65 | `Concurrent reset`                    |
|  3.5% |    65 | `Concurrent weak references`          |
|  3.5% |    65 | `Concurrent weak roots`               |
|  3.5% |    65 | `Pause Final Mark (unload classes)`   |
|  3.5% |    65 | `Pause Init Mark (unload classes)`    |
|  2.4% |    46 | `Pause Final Roots`                   |
|  1.0% |    19 | `Concurrent evacuation`               |
|  1.0% |    19 | `Concurrent strong roots`             |
|  1.0% |    19 | `Concurrent thread roots`             |
|  1.0% |    19 | `Concurrent update references`        |
|  1.0% |    19 | `Concurrent update thread roots`      |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection

|    % | Count | Span                                  |
| ---: | ----: | ------------------------------------- |
| 4.5% |    84 | `Concurrent cleanup`                  |
| 3.5% |    65 | `Concurrent class unloading`          |
| 3.5% |    65 | `Concurrent marking (unload classes)` |
| 3.5% |    65 | `Concurrent marking roots`            |
| 3.5% |    65 | `Concurrent reset`                    |
| 3.5% |    65 | `Concurrent weak references`          |
| 3.5% |    65 | `Concurrent weak roots`               |
| 1.0% |    19 | `Concurrent evacuation`               |
| 1.0% |    19 | `Concurrent strong roots`             |
| 1.0% |    19 | `Concurrent thread roots`             |
| 1.0% |    19 | `Concurrent update references`        |
| 1.0% |    19 | `Concurrent update thread roots`      |

##### Garbage collection pause

|    % | Count | Span                                |
| ---: | ----: | ----------------------------------- |
| 3.5% |    65 | `Pause Final Mark (unload classes)` |
| 3.5% |    65 | `Pause Init Mark (unload classes)`  |
| 2.4% |    46 | `Pause Final Roots`                 |
| 1.0% |    19 | `Pause Final Update Refs`           |
| 1.0% |    19 | `Pause Init Update Refs`            |

##### Other

|     % | Count | Span                 |
| ----: | ----: | -------------------- |
| 11.7% |   219 | `At safepoint`       |
| 11.7% |   219 | `Leaving safepoint`  |
| 11.7% |   219 | `Reaching safepoint` |
| 11.7% |   219 | `Safepoint`          |
| 11.7% |   219 | `Safepoint cleanup`  |

## Gauges

Gauges with the most readings. Means are weighted by how long each level lasted.

| Gauge                            | Readings |              Min |    Mean |              Max |   First |    Last | Trend                  |
| -------------------------------- | -------: | ---------------: | ------: | ---------------: | ------: | ------: | ---------------------- |
| `Heap capacity after collection` |       84 | 400 MiB at 1.93s | 400 MiB | 400 MiB at 1.93s | 400 MiB | 400 MiB | `····▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄` |
| `Heap used after collection`     |       84 |  93 MiB at 7.22s | 134 MiB | 245 MiB at 6.19s | 125 MiB | 107 MiB | `····▂▃▆▇▄▃▃▅▄▃▇█▇▄▃▂` |
| `Heap used before collection`    |       84 | 122 MiB at 2.11s | 266 MiB | 343 MiB at 4.27s | 127 MiB | 277 MiB | `····▂▂▅▆█▇█▇▇▇█▆█▇█▇` |
