# Trace diff

Recorded 2,006 → 1,878 events (-128, -6.4%) over 9.16s → 7.85s (-1.313s, -14.3%).

| Category                 | Change |     Delta |             % |              Time |         Count |
| ------------------------ | -----: | --------: | ------------: | ----------------: | ------------: |
| Garbage collection       | -28.1% |   -1.489s | 57.9% → 48.6% |     5.31s → 3.82s |     596 → 569 |
| Garbage collection pause | -52.2% | -149.20ms |   3.1% → 1.7% | 285.9ms → 136.7ms |     230 → 214 |
| Other                    | -64.7% |  -75.93ms |   1.3% → 0.5% |  117.3ms → 41.3ms | 1,180 → 1,095 |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

#### Regressions

Thread spans with the largest increase in time, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |    Delta |           % |            Time |   Count |          Mean |            Max | Span                      |
| ------: | -------: | ----------: | --------------: | ------: | ------------: | -------------: | ------------------------- |
| +203.8% | +13.53ms | 0.1% → 0.3% |  6.6ms → 20.2ms | 16 → 19 | 0.4ms → 1.1ms |  2.3ms → 6.9ms | `Concurrent strong roots` |
|  +19.3% |  +2.29ms | 0.1% → 0.2% | 11.8ms → 14.1ms | 87 → 84 | 0.1ms → 0.2ms | 7.9ms → 10.1ms | `Concurrent cleanup`      |
|   +6.6% |  +1.93ms | 0.3% → 0.4% | 29.4ms → 31.4ms | 16 → 19 | 1.8ms → 1.7ms | 5.7ms → 12.1ms | `Concurrent thread roots` |
|   +7.9% |  +0.10ms |       <0.1% |   1.3ms → 1.4ms | 16 → 19 |         0.1ms |  0.2ms → 0.1ms | `Pause Final Update Refs` |

##### Garbage collection

|  Change |    Delta |           % |            Time |   Count |          Mean |            Max | Span                      |
| ------: | -------: | ----------: | --------------: | ------: | ------------: | -------------: | ------------------------- |
| +203.8% | +13.53ms | 0.1% → 0.3% |  6.6ms → 20.2ms | 16 → 19 | 0.4ms → 1.1ms |  2.3ms → 6.9ms | `Concurrent strong roots` |
|  +19.3% |  +2.29ms | 0.1% → 0.2% | 11.8ms → 14.1ms | 87 → 84 | 0.1ms → 0.2ms | 7.9ms → 10.1ms | `Concurrent cleanup`      |
|   +6.6% |  +1.93ms | 0.3% → 0.4% | 29.4ms → 31.4ms | 16 → 19 | 1.8ms → 1.7ms | 5.7ms → 12.1ms | `Concurrent thread roots` |

##### Garbage collection pause

| Change |   Delta |     % |          Time |   Count |  Mean |           Max | Span                      |
| -----: | ------: | ----: | ------------: | ------: | ----: | ------------: | ------------------------- |
|  +7.9% | +0.10ms | <0.1% | 1.3ms → 1.4ms | 16 → 19 | 0.1ms | 0.2ms → 0.1ms | `Pause Final Update Refs` |

#### Improvements

Thread spans with the largest decrease in time, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

| Change |     Delta |             % |              Time |     Count |            Mean |               Max | Span                                  |
| -----: | --------: | ------------: | ----------------: | --------: | --------------: | ----------------: | ------------------------------------- |
| -27.8% | -954.71ms | 37.5% → 31.5% |     3.43s → 2.48s |   72 → 65 | 47.6ms → 38.1ms | 112.2ms → 108.1ms | `Concurrent marking (unload classes)` |
| -46.7% | -148.64ms |   3.5% → 2.2% | 318.2ms → 169.6ms |   71 → 65 |   4.5ms → 2.6ms |   17.8ms → 14.1ms | `Concurrent class unloading`          |
| -53.2% | -144.72ms |   3.0% → 1.6% | 272.3ms → 127.6ms |   71 → 65 |   3.8ms → 2.0ms |   11.8ms → 13.0ms | `Pause Final Mark (unload classes)`   |
| -55.6% | -103.60ms |   2.0% → 1.1% |  186.4ms → 82.8ms |   72 → 65 |   2.6ms → 1.3ms |   25.7ms → 12.6ms | `Concurrent marking roots`            |
| -38.5% |  -81.40ms |   2.3% → 1.7% | 211.7ms → 130.3ms |   71 → 65 |   3.0ms → 2.0ms |   13.8ms → 28.8ms | `Concurrent weak roots`               |
| -44.9% |  -78.21ms |   1.9% → 1.2% |  174.2ms → 96.0ms |   72 → 65 |   2.4ms → 1.5ms |    11.1ms → 5.4ms | `Concurrent reset`                    |
| -67.9% |  -72.57ms |   1.2% → 0.4% |  106.8ms → 34.2ms | 236 → 219 |   0.5ms → 0.2ms |    12.2ms → 9.0ms | `Reaching safepoint`                  |
|  -9.2% |  -64.78ms |   7.7% → 8.2% | 706.7ms → 642.0ms |   16 → 19 | 44.2ms → 33.8ms |   76.6ms → 56.1ms | `Concurrent update references`        |
| -39.2% |  -44.31ms |   1.2% → 0.9% |  113.0ms → 68.7ms |   71 → 65 |   1.6ms → 1.1ms |    12.5ms → 9.7ms | `Concurrent weak references`          |
| -52.6% |  -25.08ms |   0.5% → 0.3% |   47.7ms → 22.6ms |   16 → 19 |   3.0ms → 1.2ms |    17.4ms → 4.4ms | `Concurrent update thread roots`      |
|  -8.8% |   -6.08ms |          0.8% |   69.2ms → 63.1ms |   16 → 19 |   4.3ms → 3.3ms |   10.4ms → 18.7ms | `Concurrent evacuation`               |
| -33.4% |   -2.91ms |          0.1% |     8.7ms → 5.8ms |   72 → 65 |           0.1ms |     1.0ms → 0.4ms | `Pause Init Mark (unload classes)`    |
| -51.9% |   -1.35ms |         <0.1% |     2.6ms → 1.3ms | 236 → 219 |  11.0µs → 5.7µs |     1.2ms → 0.1ms | `Leaving safepoint`                   |
| -44.1% |   -1.05ms |         <0.1% |     2.4ms → 1.3ms | 236 → 219 |  10.1µs → 6.1µs |     0.3ms → 0.1ms | `Safepoint cleanup`                   |
| -17.6% |   -0.96ms |          0.1% |     5.5ms → 4.5ms | 236 → 219 | 23.2µs → 20.6µs |     0.9ms → 0.8ms | `At safepoint`                        |
| -47.9% |   -0.90ms |         <0.1% |     1.9ms → 1.0ms |   16 → 19 |           0.1ms |     0.8ms → 0.1ms | `Pause Init Update Refs`              |
| -43.1% |   -0.77ms |         <0.1% |     1.8ms → 1.0ms |   55 → 46 | 32.4µs → 22.0µs |             0.1ms | `Pause Final Roots`                   |

##### Garbage collection

| Change |     Delta |             % |              Time |   Count |            Mean |               Max | Span                                  |
| -----: | --------: | ------------: | ----------------: | ------: | --------------: | ----------------: | ------------------------------------- |
| -27.8% | -954.71ms | 37.5% → 31.5% |     3.43s → 2.48s | 72 → 65 | 47.6ms → 38.1ms | 112.2ms → 108.1ms | `Concurrent marking (unload classes)` |
| -46.7% | -148.64ms |   3.5% → 2.2% | 318.2ms → 169.6ms | 71 → 65 |   4.5ms → 2.6ms |   17.8ms → 14.1ms | `Concurrent class unloading`          |
| -55.6% | -103.60ms |   2.0% → 1.1% |  186.4ms → 82.8ms | 72 → 65 |   2.6ms → 1.3ms |   25.7ms → 12.6ms | `Concurrent marking roots`            |
| -38.5% |  -81.40ms |   2.3% → 1.7% | 211.7ms → 130.3ms | 71 → 65 |   3.0ms → 2.0ms |   13.8ms → 28.8ms | `Concurrent weak roots`               |
| -44.9% |  -78.21ms |   1.9% → 1.2% |  174.2ms → 96.0ms | 72 → 65 |   2.4ms → 1.5ms |    11.1ms → 5.4ms | `Concurrent reset`                    |
|  -9.2% |  -64.78ms |   7.7% → 8.2% | 706.7ms → 642.0ms | 16 → 19 | 44.2ms → 33.8ms |   76.6ms → 56.1ms | `Concurrent update references`        |
| -39.2% |  -44.31ms |   1.2% → 0.9% |  113.0ms → 68.7ms | 71 → 65 |   1.6ms → 1.1ms |    12.5ms → 9.7ms | `Concurrent weak references`          |
| -52.6% |  -25.08ms |   0.5% → 0.3% |   47.7ms → 22.6ms | 16 → 19 |   3.0ms → 1.2ms |    17.4ms → 4.4ms | `Concurrent update thread roots`      |
|  -8.8% |   -6.08ms |          0.8% |   69.2ms → 63.1ms | 16 → 19 |   4.3ms → 3.3ms |   10.4ms → 18.7ms | `Concurrent evacuation`               |

##### Garbage collection pause

| Change |     Delta |           % |              Time |   Count |            Mean |             Max | Span                                |
| -----: | --------: | ----------: | ----------------: | ------: | --------------: | --------------: | ----------------------------------- |
| -53.2% | -144.72ms | 3.0% → 1.6% | 272.3ms → 127.6ms | 71 → 65 |   3.8ms → 2.0ms | 11.8ms → 13.0ms | `Pause Final Mark (unload classes)` |
| -33.4% |   -2.91ms |        0.1% |     8.7ms → 5.8ms | 72 → 65 |           0.1ms |   1.0ms → 0.4ms | `Pause Init Mark (unload classes)`  |
| -47.9% |   -0.90ms |       <0.1% |     1.9ms → 1.0ms | 16 → 19 |           0.1ms |   0.8ms → 0.1ms | `Pause Init Update Refs`            |
| -43.1% |   -0.77ms |       <0.1% |     1.8ms → 1.0ms | 55 → 46 | 32.4µs → 22.0µs |           0.1ms | `Pause Final Roots`                 |

##### Other

| Change |    Delta |           % |             Time |     Count |            Mean |            Max | Span                 |
| -----: | -------: | ----------: | ---------------: | --------: | --------------: | -------------: | -------------------- |
| -67.9% | -72.57ms | 1.2% → 0.4% | 106.8ms → 34.2ms | 236 → 219 |   0.5ms → 0.2ms | 12.2ms → 9.0ms | `Reaching safepoint` |
| -51.9% |  -1.35ms |       <0.1% |    2.6ms → 1.3ms | 236 → 219 |  11.0µs → 5.7µs |  1.2ms → 0.1ms | `Leaving safepoint`  |
| -44.1% |  -1.05ms |       <0.1% |    2.4ms → 1.3ms | 236 → 219 |  10.1µs → 6.1µs |  0.3ms → 0.1ms | `Safepoint cleanup`  |
| -17.6% |  -0.96ms |        0.1% |    5.5ms → 4.5ms | 236 → 219 | 23.2µs → 20.6µs |  0.9ms → 0.8ms | `At safepoint`       |

#### Parents

Parent spans with the largest change in contribution to each span's self time.

##### `Pause Final Update Refs`

| Change |   Delta |      % |          Time |   Count |  Mean |           Max | Parent         |
| -----: | ------: | -----: | ------------: | ------: | ----: | ------------: | -------------- |
|  +7.9% | +0.10ms | 100.0% | 1.3ms → 1.4ms | 16 → 19 | 0.1ms | 0.2ms → 0.1ms | `At safepoint` |

##### `Pause Final Mark (unload classes)`

| Change |     Delta |      % |              Time |   Count |          Mean |             Max | Parent         |
| -----: | --------: | -----: | ----------------: | ------: | ------------: | --------------: | -------------- |
| -53.2% | -144.72ms | 100.0% | 272.3ms → 127.6ms | 71 → 65 | 3.8ms → 2.0ms | 11.8ms → 13.0ms | `At safepoint` |

##### `Reaching safepoint`

| Change |    Delta |      % |             Time |     Count |          Mean |            Max | Parent      |
| -----: | -------: | -----: | ---------------: | --------: | ------------: | -------------: | ----------- |
| -67.9% | -72.57ms | 100.0% | 106.8ms → 34.2ms | 236 → 219 | 0.5ms → 0.2ms | 12.2ms → 9.0ms | `Safepoint` |

##### `Pause Init Mark (unload classes)`

| Change |   Delta |      % |          Time |   Count |  Mean |           Max | Parent         |
| -----: | ------: | -----: | ------------: | ------: | ----: | ------------: | -------------- |
| -33.4% | -2.91ms | 100.0% | 8.7ms → 5.8ms | 72 → 65 | 0.1ms | 1.0ms → 0.4ms | `At safepoint` |

##### `Leaving safepoint`

| Change |   Delta |      % |          Time |     Count |           Mean |           Max | Parent      |
| -----: | ------: | -----: | ------------: | --------: | -------------: | ------------: | ----------- |
| -51.9% | -1.35ms | 100.0% | 2.6ms → 1.3ms | 236 → 219 | 11.0µs → 5.7µs | 1.2ms → 0.1ms | `Safepoint` |

##### `Safepoint cleanup`

| Change |   Delta |      % |          Time |     Count |           Mean |           Max | Parent      |
| -----: | ------: | -----: | ------------: | --------: | -------------: | ------------: | ----------- |
| -44.1% | -1.05ms | 100.0% | 2.4ms → 1.3ms | 236 → 219 | 10.1µs → 6.1µs | 0.3ms → 0.1ms | `Safepoint` |

##### `At safepoint`

| Change |   Delta |      % |          Time |     Count |            Mean |           Max | Parent      |
| -----: | ------: | -----: | ------------: | --------: | --------------: | ------------: | ----------- |
| -17.6% | -0.96ms | 100.0% | 5.5ms → 4.5ms | 236 → 219 | 23.2µs → 20.6µs | 0.9ms → 0.8ms | `Safepoint` |

##### `Pause Init Update Refs`

| Change |   Delta |      % |          Time |   Count |  Mean |           Max | Parent         |
| -----: | ------: | -----: | ------------: | ------: | ----: | ------------: | -------------- |
| -47.9% | -0.90ms | 100.0% | 1.9ms → 1.0ms | 16 → 19 | 0.1ms | 0.8ms → 0.1ms | `At safepoint` |

##### `Pause Final Roots`

| Change |   Delta |      % |          Time |   Count |            Mean |   Max | Parent         |
| -----: | ------: | -----: | ------------: | ------: | --------------: | ----: | -------------- |
| -43.1% | -0.77ms | 100.0% | 1.8ms → 1.0ms | 55 → 46 | 32.4µs → 22.0µs | 0.1ms | `At safepoint` |

### Total time

#### Regressions

Thread spans with the largest increase in time, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |    Delta |           % |            Time |   Count |          Mean |            Max | Span                      |
| ------: | -------: | ----------: | --------------: | ------: | ------------: | -------------: | ------------------------- |
| +203.8% | +13.53ms | 0.1% → 0.3% |  6.6ms → 20.2ms | 16 → 19 | 0.4ms → 1.1ms |  2.3ms → 6.9ms | `Concurrent strong roots` |
|  +19.3% |  +2.29ms | 0.1% → 0.2% | 11.8ms → 14.1ms | 87 → 84 | 0.1ms → 0.2ms | 7.9ms → 10.1ms | `Concurrent cleanup`      |
|   +6.6% |  +1.93ms | 0.3% → 0.4% | 29.4ms → 31.4ms | 16 → 19 | 1.8ms → 1.7ms | 5.7ms → 12.1ms | `Concurrent thread roots` |
|   +7.9% |  +0.10ms |       <0.1% |   1.3ms → 1.4ms | 16 → 19 |         0.1ms |  0.2ms → 0.1ms | `Pause Final Update Refs` |

##### Garbage collection

|  Change |    Delta |           % |            Time |   Count |          Mean |            Max | Span                      |
| ------: | -------: | ----------: | --------------: | ------: | ------------: | -------------: | ------------------------- |
| +203.8% | +13.53ms | 0.1% → 0.3% |  6.6ms → 20.2ms | 16 → 19 | 0.4ms → 1.1ms |  2.3ms → 6.9ms | `Concurrent strong roots` |
|  +19.3% |  +2.29ms | 0.1% → 0.2% | 11.8ms → 14.1ms | 87 → 84 | 0.1ms → 0.2ms | 7.9ms → 10.1ms | `Concurrent cleanup`      |
|   +6.6% |  +1.93ms | 0.3% → 0.4% | 29.4ms → 31.4ms | 16 → 19 | 1.8ms → 1.7ms | 5.7ms → 12.1ms | `Concurrent thread roots` |

##### Garbage collection pause

| Change |   Delta |     % |          Time |   Count |  Mean |           Max | Span                      |
| -----: | ------: | ----: | ------------: | ------: | ----: | ------------: | ------------------------- |
|  +7.9% | +0.10ms | <0.1% | 1.3ms → 1.4ms | 16 → 19 | 0.1ms | 0.2ms → 0.1ms | `Pause Final Update Refs` |

#### Improvements

Thread spans with the largest decrease in time, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

| Change |     Delta |             % |              Time |     Count |            Mean |               Max | Span                                  |
| -----: | --------: | ------------: | ----------------: | --------: | --------------: | ----------------: | ------------------------------------- |
| -27.8% | -954.71ms | 37.5% → 31.5% |     3.43s → 2.48s |   72 → 65 | 47.6ms → 38.1ms | 112.2ms → 108.1ms | `Concurrent marking (unload classes)` |
| -55.8% | -225.13ms |   4.4% → 2.3% | 403.2ms → 178.1ms | 236 → 219 |   1.7ms → 0.8ms |   17.7ms → 13.2ms | `Safepoint`                           |
| -51.5% | -150.16ms |   3.2% → 1.8% | 291.4ms → 141.2ms | 236 → 219 |   1.2ms → 0.6ms |   11.8ms → 13.0ms | `At safepoint`                        |
| -46.7% | -148.64ms |   3.5% → 2.2% | 318.2ms → 169.6ms |   71 → 65 |   4.5ms → 2.6ms |   17.8ms → 14.1ms | `Concurrent class unloading`          |
| -53.2% | -144.72ms |   3.0% → 1.6% | 272.3ms → 127.6ms |   71 → 65 |   3.8ms → 2.0ms |   11.8ms → 13.0ms | `Pause Final Mark (unload classes)`   |
| -55.6% | -103.60ms |   2.0% → 1.1% |  186.4ms → 82.8ms |   72 → 65 |   2.6ms → 1.3ms |   25.7ms → 12.6ms | `Concurrent marking roots`            |
| -38.5% |  -81.40ms |   2.3% → 1.7% | 211.7ms → 130.3ms |   71 → 65 |   3.0ms → 2.0ms |   13.8ms → 28.8ms | `Concurrent weak roots`               |
| -44.9% |  -78.21ms |   1.9% → 1.2% |  174.2ms → 96.0ms |   72 → 65 |   2.4ms → 1.5ms |    11.1ms → 5.4ms | `Concurrent reset`                    |
| -67.9% |  -72.57ms |   1.2% → 0.4% |  106.8ms → 34.2ms | 236 → 219 |   0.5ms → 0.2ms |    12.2ms → 9.0ms | `Reaching safepoint`                  |
|  -9.2% |  -64.78ms |   7.7% → 8.2% | 706.7ms → 642.0ms |   16 → 19 | 44.2ms → 33.8ms |   76.6ms → 56.1ms | `Concurrent update references`        |
| -39.2% |  -44.31ms |   1.2% → 0.9% |  113.0ms → 68.7ms |   71 → 65 |   1.6ms → 1.1ms |    12.5ms → 9.7ms | `Concurrent weak references`          |
| -52.6% |  -25.08ms |   0.5% → 0.3% |   47.7ms → 22.6ms |   16 → 19 |   3.0ms → 1.2ms |    17.4ms → 4.4ms | `Concurrent update thread roots`      |
|  -8.8% |   -6.08ms |          0.8% |   69.2ms → 63.1ms |   16 → 19 |   4.3ms → 3.3ms |   10.4ms → 18.7ms | `Concurrent evacuation`               |
| -33.4% |   -2.91ms |          0.1% |     8.7ms → 5.8ms |   72 → 65 |           0.1ms |     1.0ms → 0.4ms | `Pause Init Mark (unload classes)`    |
| -51.9% |   -1.35ms |         <0.1% |     2.6ms → 1.3ms | 236 → 219 |  11.0µs → 5.7µs |     1.2ms → 0.1ms | `Leaving safepoint`                   |
| -44.1% |   -1.05ms |         <0.1% |     2.4ms → 1.3ms | 236 → 219 |  10.1µs → 6.1µs |     0.3ms → 0.1ms | `Safepoint cleanup`                   |
| -47.9% |   -0.90ms |         <0.1% |     1.9ms → 1.0ms |   16 → 19 |           0.1ms |     0.8ms → 0.1ms | `Pause Init Update Refs`              |
| -43.1% |   -0.77ms |         <0.1% |     1.8ms → 1.0ms |   55 → 46 | 32.4µs → 22.0µs |             0.1ms | `Pause Final Roots`                   |

##### Garbage collection

| Change |     Delta |             % |              Time |   Count |            Mean |               Max | Span                                  |
| -----: | --------: | ------------: | ----------------: | ------: | --------------: | ----------------: | ------------------------------------- |
| -27.8% | -954.71ms | 37.5% → 31.5% |     3.43s → 2.48s | 72 → 65 | 47.6ms → 38.1ms | 112.2ms → 108.1ms | `Concurrent marking (unload classes)` |
| -46.7% | -148.64ms |   3.5% → 2.2% | 318.2ms → 169.6ms | 71 → 65 |   4.5ms → 2.6ms |   17.8ms → 14.1ms | `Concurrent class unloading`          |
| -55.6% | -103.60ms |   2.0% → 1.1% |  186.4ms → 82.8ms | 72 → 65 |   2.6ms → 1.3ms |   25.7ms → 12.6ms | `Concurrent marking roots`            |
| -38.5% |  -81.40ms |   2.3% → 1.7% | 211.7ms → 130.3ms | 71 → 65 |   3.0ms → 2.0ms |   13.8ms → 28.8ms | `Concurrent weak roots`               |
| -44.9% |  -78.21ms |   1.9% → 1.2% |  174.2ms → 96.0ms | 72 → 65 |   2.4ms → 1.5ms |    11.1ms → 5.4ms | `Concurrent reset`                    |
|  -9.2% |  -64.78ms |   7.7% → 8.2% | 706.7ms → 642.0ms | 16 → 19 | 44.2ms → 33.8ms |   76.6ms → 56.1ms | `Concurrent update references`        |
| -39.2% |  -44.31ms |   1.2% → 0.9% |  113.0ms → 68.7ms | 71 → 65 |   1.6ms → 1.1ms |    12.5ms → 9.7ms | `Concurrent weak references`          |
| -52.6% |  -25.08ms |   0.5% → 0.3% |   47.7ms → 22.6ms | 16 → 19 |   3.0ms → 1.2ms |    17.4ms → 4.4ms | `Concurrent update thread roots`      |
|  -8.8% |   -6.08ms |          0.8% |   69.2ms → 63.1ms | 16 → 19 |   4.3ms → 3.3ms |   10.4ms → 18.7ms | `Concurrent evacuation`               |

##### Garbage collection pause

| Change |     Delta |           % |              Time |   Count |            Mean |             Max | Span                                |
| -----: | --------: | ----------: | ----------------: | ------: | --------------: | --------------: | ----------------------------------- |
| -53.2% | -144.72ms | 3.0% → 1.6% | 272.3ms → 127.6ms | 71 → 65 |   3.8ms → 2.0ms | 11.8ms → 13.0ms | `Pause Final Mark (unload classes)` |
| -33.4% |   -2.91ms |        0.1% |     8.7ms → 5.8ms | 72 → 65 |           0.1ms |   1.0ms → 0.4ms | `Pause Init Mark (unload classes)`  |
| -47.9% |   -0.90ms |       <0.1% |     1.9ms → 1.0ms | 16 → 19 |           0.1ms |   0.8ms → 0.1ms | `Pause Init Update Refs`            |
| -43.1% |   -0.77ms |       <0.1% |     1.8ms → 1.0ms | 55 → 46 | 32.4µs → 22.0µs |           0.1ms | `Pause Final Roots`                 |

##### Other

| Change |     Delta |           % |              Time |     Count |           Mean |             Max | Span                 |
| -----: | --------: | ----------: | ----------------: | --------: | -------------: | --------------: | -------------------- |
| -55.8% | -225.13ms | 4.4% → 2.3% | 403.2ms → 178.1ms | 236 → 219 |  1.7ms → 0.8ms | 17.7ms → 13.2ms | `Safepoint`          |
| -51.5% | -150.16ms | 3.2% → 1.8% | 291.4ms → 141.2ms | 236 → 219 |  1.2ms → 0.6ms | 11.8ms → 13.0ms | `At safepoint`       |
| -67.9% |  -72.57ms | 1.2% → 0.4% |  106.8ms → 34.2ms | 236 → 219 |  0.5ms → 0.2ms |  12.2ms → 9.0ms | `Reaching safepoint` |
| -51.9% |   -1.35ms |       <0.1% |     2.6ms → 1.3ms | 236 → 219 | 11.0µs → 5.7µs |   1.2ms → 0.1ms | `Leaving safepoint`  |
| -44.1% |   -1.05ms |       <0.1% |     2.4ms → 1.3ms | 236 → 219 | 10.1µs → 6.1µs |   0.3ms → 0.1ms | `Safepoint cleanup`  |

#### Attribute values

Attribute values with the largest change in contribution to each span's total time.

##### `Safepoint`

| Change |     Delta |             % |              Time |   Count |          Mean |             Max | Attribute   | Value                            |
| -----: | --------: | ------------: | ----------------: | ------: | ------------: | --------------: | ----------- | -------------------------------- |
| -55.9% | -170.00ms | 75.4% → 75.2% | 303.9ms → 133.9ms | 71 → 65 | 4.3ms → 2.1ms | 17.7ms → 13.2ms | `operation` | `ShenandoahFinalMarkStartEvac`   |
| -58.9% |  -33.57ms | 14.1% → 13.2% |   57.0ms → 23.4ms | 72 → 65 | 0.8ms → 0.4ms |   5.0ms → 9.1ms | `operation` | `ShenandoahInitMark`             |
| -57.0% |  -14.45ms |   6.3% → 6.1% |   25.3ms → 10.9ms | 16 → 19 | 1.6ms → 0.6ms |  12.5ms → 5.4ms | `operation` | `ShenandoahFinalUpdateRefs`      |
| -63.7% |   -4.69ms |   1.8% → 1.5% |     7.4ms → 2.7ms | 55 → 46 |         0.1ms |   1.1ms → 0.2ms | `operation` | `ShenandoahFinalRoots`           |
| -57.9% |   -2.02ms |   0.9% → 0.8% |     3.5ms → 1.5ms |   4 → 3 | 0.9ms → 0.5ms |   2.6ms → 0.9ms | `operation` | `CleanClassLoaderDataMetaspaces` |

#### Attribute amounts

Attribute amounts of each span with the largest relative change.

##### `Concurrent cleanup`

|      % |            Time |   Count | Attribute   | Change |   Delta |              Total |              Mean |               Max |
| -----: | --------------: | ------: | ----------- | -----: | ------: | -----------------: | ----------------: | ----------------: |
| 100.0% | 11.8ms → 14.1ms | 87 → 84 | `reclaimed` |  -0.4% | -39 MiB | 9.73 GiB → 9.7 GiB | 115 MiB → 118 MiB | 242 MiB → 240 MiB |

#### Parents

Parent spans with the largest change in contribution to each span's total time.

##### `Pause Final Update Refs`

| Change |   Delta |      % |          Time |   Count |  Mean |           Max | Parent         |
| -----: | ------: | -----: | ------------: | ------: | ----: | ------------: | -------------- |
|  +7.9% | +0.10ms | 100.0% | 1.3ms → 1.4ms | 16 → 19 | 0.1ms | 0.2ms → 0.1ms | `At safepoint` |

##### `At safepoint`

| Change |     Delta |      % |              Time |     Count |          Mean |             Max | Parent      |
| -----: | --------: | -----: | ----------------: | --------: | ------------: | --------------: | ----------- |
| -51.5% | -150.16ms | 100.0% | 291.4ms → 141.2ms | 236 → 219 | 1.2ms → 0.6ms | 11.8ms → 13.0ms | `Safepoint` |

##### `Pause Final Mark (unload classes)`

| Change |     Delta |      % |              Time |   Count |          Mean |             Max | Parent         |
| -----: | --------: | -----: | ----------------: | ------: | ------------: | --------------: | -------------- |
| -53.2% | -144.72ms | 100.0% | 272.3ms → 127.6ms | 71 → 65 | 3.8ms → 2.0ms | 11.8ms → 13.0ms | `At safepoint` |

##### `Reaching safepoint`

| Change |    Delta |      % |             Time |     Count |          Mean |            Max | Parent      |
| -----: | -------: | -----: | ---------------: | --------: | ------------: | -------------: | ----------- |
| -67.9% | -72.57ms | 100.0% | 106.8ms → 34.2ms | 236 → 219 | 0.5ms → 0.2ms | 12.2ms → 9.0ms | `Safepoint` |

##### `Pause Init Mark (unload classes)`

| Change |   Delta |      % |          Time |   Count |  Mean |           Max | Parent         |
| -----: | ------: | -----: | ------------: | ------: | ----: | ------------: | -------------- |
| -33.4% | -2.91ms | 100.0% | 8.7ms → 5.8ms | 72 → 65 | 0.1ms | 1.0ms → 0.4ms | `At safepoint` |

##### `Leaving safepoint`

| Change |   Delta |      % |          Time |     Count |           Mean |           Max | Parent      |
| -----: | ------: | -----: | ------------: | --------: | -------------: | ------------: | ----------- |
| -51.9% | -1.35ms | 100.0% | 2.6ms → 1.3ms | 236 → 219 | 11.0µs → 5.7µs | 1.2ms → 0.1ms | `Safepoint` |

##### `Safepoint cleanup`

| Change |   Delta |      % |          Time |     Count |           Mean |           Max | Parent      |
| -----: | ------: | -----: | ------------: | --------: | -------------: | ------------: | ----------- |
| -44.1% | -1.05ms | 100.0% | 2.4ms → 1.3ms | 236 → 219 | 10.1µs → 6.1µs | 0.3ms → 0.1ms | `Safepoint` |

##### `Pause Init Update Refs`

| Change |   Delta |      % |          Time |   Count |  Mean |           Max | Parent         |
| -----: | ------: | -----: | ------------: | ------: | ----: | ------------: | -------------- |
| -47.9% | -0.90ms | 100.0% | 1.9ms → 1.0ms | 16 → 19 | 0.1ms | 0.8ms → 0.1ms | `At safepoint` |

##### `Pause Final Roots`

| Change |   Delta |      % |          Time |   Count |            Mean |   Max | Parent         |
| -----: | ------: | -----: | ------------: | ------: | --------------: | ----: | -------------- |
| -43.1% | -0.77ms | 100.0% | 1.8ms → 1.0ms | 55 → 46 | 32.4µs → 22.0µs | 0.1ms | `At safepoint` |

#### Children

Child spans with the largest change in contribution to each span's total time.

##### `Safepoint`

| Change |     Delta |             % |              Time |     Count |           Mean |             Max | Child                |
| -----: | --------: | ------------: | ----------------: | --------: | -------------: | --------------: | -------------------- |
| -51.5% | -150.16ms | 72.3% → 79.3% | 291.4ms → 141.2ms | 236 → 219 |  1.2ms → 0.6ms | 11.8ms → 13.0ms | `At safepoint`       |
| -67.9% |  -72.57ms | 26.5% → 19.2% |  106.8ms → 34.2ms | 236 → 219 |  0.5ms → 0.2ms |  12.2ms → 9.0ms | `Reaching safepoint` |
| -51.9% |   -1.35ms |   0.6% → 0.7% |     2.6ms → 1.3ms | 236 → 219 | 11.0µs → 5.7µs |   1.2ms → 0.1ms | `Leaving safepoint`  |
| -44.1% |   -1.05ms |   0.6% → 0.7% |     2.4ms → 1.3ms | 236 → 219 | 10.1µs → 6.1µs |   0.3ms → 0.1ms | `Safepoint cleanup`  |

##### `At safepoint`

| Change |     Delta |             % |              Time |   Count |            Mean |             Max | Child                               |
| -----: | --------: | ------------: | ----------------: | ------: | --------------: | --------------: | ----------------------------------- |
| -53.2% | -144.72ms | 93.4% → 90.3% | 272.3ms → 127.6ms | 71 → 65 |   3.8ms → 2.0ms | 11.8ms → 13.0ms | `Pause Final Mark (unload classes)` |
| -33.4% |   -2.91ms |   3.0% → 4.1% |     8.7ms → 5.8ms | 72 → 65 |           0.1ms |   1.0ms → 0.4ms | `Pause Init Mark (unload classes)`  |
| -47.9% |   -0.90ms |   0.6% → 0.7% |     1.9ms → 1.0ms | 16 → 19 |           0.1ms |   0.8ms → 0.1ms | `Pause Init Update Refs`            |
| -43.1% |   -0.77ms |   0.6% → 0.7% |     1.8ms → 1.0ms | 55 → 46 | 32.4µs → 22.0µs |           0.1ms | `Pause Final Roots`                 |
|  +7.9% |   +0.10ms |   0.4% → 1.0% |     1.3ms → 1.4ms | 16 → 19 |           0.1ms |   0.2ms → 0.1ms | `Pause Final Update Refs`           |

### Count

#### Regressions

Thread spans with the largest increase in occurrences recorded. Categories account for at least 1.0% of self time on the base or the current side.

| Change | Delta |           % |   Count | Span                             |
| -----: | ----: | ----------: | ------: | -------------------------------- |
| +18.8% |    +3 | 0.8% → 1.0% | 16 → 19 | `Concurrent thread roots`        |
| +18.8% |    +3 | 0.8% → 1.0% | 16 → 19 | `Concurrent strong roots`        |
| +18.8% |    +3 | 0.8% → 1.0% | 16 → 19 | `Concurrent evacuation`          |
| +18.8% |    +3 | 0.8% → 1.0% | 16 → 19 | `Pause Init Update Refs`         |
| +18.8% |    +3 | 0.8% → 1.0% | 16 → 19 | `Concurrent update references`   |
| +18.8% |    +3 | 0.8% → 1.0% | 16 → 19 | `Concurrent update thread roots` |
| +18.8% |    +3 | 0.8% → 1.0% | 16 → 19 | `Pause Final Update Refs`        |

##### Garbage collection

| Change | Delta |           % |   Count | Span                             |
| -----: | ----: | ----------: | ------: | -------------------------------- |
| +18.8% |    +3 | 0.8% → 1.0% | 16 → 19 | `Concurrent thread roots`        |
| +18.8% |    +3 | 0.8% → 1.0% | 16 → 19 | `Concurrent strong roots`        |
| +18.8% |    +3 | 0.8% → 1.0% | 16 → 19 | `Concurrent evacuation`          |
| +18.8% |    +3 | 0.8% → 1.0% | 16 → 19 | `Concurrent update references`   |
| +18.8% |    +3 | 0.8% → 1.0% | 16 → 19 | `Concurrent update thread roots` |

##### Garbage collection pause

| Change | Delta |           % |   Count | Span                      |
| -----: | ----: | ----------: | ------: | ------------------------- |
| +18.8% |    +3 | 0.8% → 1.0% | 16 → 19 | `Pause Init Update Refs`  |
| +18.8% |    +3 | 0.8% → 1.0% | 16 → 19 | `Pause Final Update Refs` |

#### Improvements

Thread spans with the largest decrease in occurrences recorded. Categories account for at least 1.0% of self time on the base or the current side.

| Change | Delta |             % |     Count | Span                                  |
| -----: | ----: | ------------: | --------: | ------------------------------------- |
|  -7.2% |   -17 | 11.8% → 11.7% | 236 → 219 | `Safepoint`                           |
|  -7.2% |   -17 | 11.8% → 11.7% | 236 → 219 | `Reaching safepoint`                  |
|  -7.2% |   -17 | 11.8% → 11.7% | 236 → 219 | `Safepoint cleanup`                   |
|  -7.2% |   -17 | 11.8% → 11.7% | 236 → 219 | `At safepoint`                        |
|  -7.2% |   -17 | 11.8% → 11.7% | 236 → 219 | `Leaving safepoint`                   |
| -16.4% |    -9 |   2.7% → 2.4% |   55 → 46 | `Pause Final Roots`                   |
|  -9.7% |    -7 |   3.6% → 3.5% |   72 → 65 | `Concurrent reset`                    |
|  -9.7% |    -7 |   3.6% → 3.5% |   72 → 65 | `Pause Init Mark (unload classes)`    |
|  -9.7% |    -7 |   3.6% → 3.5% |   72 → 65 | `Concurrent marking roots`            |
|  -9.7% |    -7 |   3.6% → 3.5% |   72 → 65 | `Concurrent marking (unload classes)` |
|  -8.5% |    -6 |          3.5% |   71 → 65 | `Pause Final Mark (unload classes)`   |
|  -8.5% |    -6 |          3.5% |   71 → 65 | `Concurrent weak references`          |
|  -8.5% |    -6 |          3.5% |   71 → 65 | `Concurrent weak roots`               |
|  -8.5% |    -6 |          3.5% |   71 → 65 | `Concurrent class unloading`          |
|  -3.4% |    -3 |   4.3% → 4.5% |   87 → 84 | `Concurrent cleanup`                  |

##### Garbage collection

| Change | Delta |           % |   Count | Span                                  |
| -----: | ----: | ----------: | ------: | ------------------------------------- |
|  -9.7% |    -7 | 3.6% → 3.5% | 72 → 65 | `Concurrent reset`                    |
|  -9.7% |    -7 | 3.6% → 3.5% | 72 → 65 | `Concurrent marking roots`            |
|  -9.7% |    -7 | 3.6% → 3.5% | 72 → 65 | `Concurrent marking (unload classes)` |
|  -8.5% |    -6 |        3.5% | 71 → 65 | `Concurrent weak references`          |
|  -8.5% |    -6 |        3.5% | 71 → 65 | `Concurrent weak roots`               |
|  -8.5% |    -6 |        3.5% | 71 → 65 | `Concurrent class unloading`          |
|  -3.4% |    -3 | 4.3% → 4.5% | 87 → 84 | `Concurrent cleanup`                  |

##### Garbage collection pause

| Change | Delta |           % |   Count | Span                                |
| -----: | ----: | ----------: | ------: | ----------------------------------- |
| -16.4% |    -9 | 2.7% → 2.4% | 55 → 46 | `Pause Final Roots`                 |
|  -9.7% |    -7 | 3.6% → 3.5% | 72 → 65 | `Pause Init Mark (unload classes)`  |
|  -8.5% |    -6 |        3.5% | 71 → 65 | `Pause Final Mark (unload classes)` |

##### Other

| Change | Delta |             % |     Count | Span                 |
| -----: | ----: | ------------: | --------: | -------------------- |
|  -7.2% |   -17 | 11.8% → 11.7% | 236 → 219 | `Safepoint`          |
|  -7.2% |   -17 | 11.8% → 11.7% | 236 → 219 | `Reaching safepoint` |
|  -7.2% |   -17 | 11.8% → 11.7% | 236 → 219 | `Safepoint cleanup`  |
|  -7.2% |   -17 | 11.8% → 11.7% | 236 → 219 | `At safepoint`       |
|  -7.2% |   -17 | 11.8% → 11.7% | 236 → 219 | `Leaving safepoint`  |

## Gauges

Gauges with the largest relative change in their last reading. Means are weighted by how long each level lasted.

| Gauge                            | Change |   Delta | Readings |                                   Min |              Mean |                                   Max |             First |              Last | Trend                                         |
| -------------------------------- | -----: | ------: | -------: | ------------------------------------: | ----------------: | ------------------------------------: | ----------------: | ----------------: | --------------------------------------------- |
| `Heap used before collection`    | +42.1% | +82 MiB |  87 → 84 | 118 MiB at 934.0ms → 122 MiB at 2.11s | 261 MiB → 266 MiB |   351 MiB at 3.59s → 343 MiB at 4.27s | 118 MiB → 127 MiB | 195 MiB → 277 MiB | `··▃▂▇▇██▆▇▆▇▆▇▆▆▆▆▇▆ → ····▂▂▅▆▇▇█▆▇▇▇▆▇▆█▇` |
| `Heap used after collection`     | -14.4% | -18 MiB |  87 → 84 |    103 MiB at 2.34s → 93 MiB at 7.22s | 138 MiB → 134 MiB |   334 MiB at 3.45s → 245 MiB at 6.19s | 116 MiB → 125 MiB | 125 MiB → 107 MiB | `··▃▃▄▅██▃▂▃▃▂▂▃▂▂▂▆▆ → ····▂▂▄▅▃▂▂▄▃▂▅▅▅▃▂▁` |
| `Heap capacity after collection` |   0.0% |     0 B |  87 → 84 | 400 MiB at 934.0ms → 400 MiB at 1.93s |           400 MiB | 400 MiB at 934.0ms → 400 MiB at 1.93s |           400 MiB |           400 MiB | `··▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄ → ····▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄` |
