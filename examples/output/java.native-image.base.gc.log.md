# Trace

Recorded 263 events over 21.71s.

| Category                 |     % |   Time | Count |
| ------------------------ | ----: | -----: | ----: |
| Garbage collection pause | 60.2% | 13.07s |   263 |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Total time

Thread spans with the most time.

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection pause

|     % |   Time | Count |   Mean |     Max | Span                   |
| ----: | -----: | ----: | -----: | ------: | ---------------------- |
| 47.3% | 10.27s |   130 | 79.0ms | 519.1ms | `Pause Full GC`        |
| 12.9% |  2.80s |   133 | 21.1ms | 121.2ms | `Pause Incremental GC` |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `Pause Full GC`

|      % |   Time | Count |   Mean |     Max | Attribute | Value                   |
| -----: | -----: | ----: | -----: | ------: | --------- | ----------------------- |
| 100.0% | 10.27s |   130 | 79.0ms | 519.1ms | `cause`   | `Collect on allocation` |

##### `Pause Incremental GC`

|      % |  Time | Count |   Mean |     Max | Attribute | Value                   |
| -----: | ----: | ----: | -----: | ------: | --------- | ----------------------- |
| 100.0% | 2.80s |   133 | 21.1ms | 121.2ms | `cause`   | `Collect on allocation` |

#### Attribute amounts

Attribute amounts with the largest contribution to each span's total time.

##### `Pause Full GC`

|      % |   Time | Count | Attribute   |    Total |     Mean |     Max |
| -----: | -----: | ----: | ----------- | -------: | -------: | ------: |
| 100.0% | 10.27s |   130 | `reclaimed` | 10.1 GiB | 79.7 MiB | 166 MiB |

##### `Pause Incremental GC`

|      % |  Time | Count | Attribute   |    Total |     Mean |      Max |
| -----: | ----: | ----: | ----------- | -------: | -------: | -------: |
| 100.0% | 2.80s |   133 | `reclaimed` | 7.09 GiB | 54.6 MiB | 72.4 MiB |

#### Longest instances

Instances of each span with the most time.

##### `Pause Full GC`

|    % |    Time |   Start | Attributes                                        |
| ---: | ------: | ------: | ------------------------------------------------- |
| 5.1% | 519.1ms |   1.51s | `cause=Collect on allocation, reclaimed=81.4 MiB` |
| 4.6% | 474.2ms |   3.77s | `cause=Collect on allocation, reclaimed=56.8 MiB` |
| 4.2% | 428.3ms | 306.4ms | `cause=Collect on allocation, reclaimed=55.6 MiB` |
| 3.9% | 399.9ms | 807.8ms | `cause=Collect on allocation, reclaimed=65.9 MiB` |
| 3.9% | 397.1ms |   2.51s | `cause=Collect on allocation, reclaimed=75.5 MiB` |

##### `Pause Incremental GC`

|    % |    Time |  Start | Attributes                                        |
| ---: | ------: | -----: | ------------------------------------------------- |
| 4.3% | 121.2ms | 11.04s | `cause=Collect on allocation, reclaimed=60.5 MiB` |
| 3.9% | 108.7ms | 11.56s | `cause=Collect on allocation, reclaimed=56.7 MiB` |
| 3.9% | 108.4ms | 13.78s | `cause=Collect on allocation, reclaimed=53.1 MiB` |
| 2.8% |  77.8ms |  8.13s | `cause=Collect on allocation, reclaimed=55.4 MiB` |
| 2.4% |  68.3ms |  7.63s | `cause=Collect on allocation, reclaimed=60.6 MiB` |

### Count

Thread spans with the most occurrences recorded.

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection pause

|     % | Count | Span                   |
| ----: | ----: | ---------------------- |
| 50.6% |   133 | `Pause Incremental GC` |
| 49.4% |   130 | `Pause Full GC`        |

## Gauges

Gauges with the most readings. Means are weighted by how long each level lasted.

| Gauge                         | Readings |               Min |     Mean |              Max |    First |     Last | Trend                  |
| ----------------------------- | -------: | ----------------: | -------: | ---------------: | -------: | -------: | ---------------------- |
| `Heap used after collection`  |      263 | 5.54 MiB at 8.97s | 39.1 MiB | 107 MiB at 6.87s |   14 MiB | 36.8 MiB | `▂▂▃▄▄▆█▅▃▄▇█▅▄▄▃▄▄▄▄` |
| `Heap used before collection` |      263 |   48.6 MiB at 0ms |  107 MiB | 176 MiB at 6.92s | 48.6 MiB | 73.3 MiB | `▃▄▄▅▅▇█▆▅▅██▆▅▅▄▅▅▆▄` |
