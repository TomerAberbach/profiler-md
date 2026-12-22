# Trace

Recorded 163 events over 9.21s.

| Category                 |     % |  Time | Count |
| ------------------------ | ----: | ----: | ----: |
| Garbage collection pause | 26.3% | 2.43s |   163 |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Total time

Thread spans with the most time.

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection pause

|     % |  Time | Count |   Mean |    Max | Span                   |
| ----: | ----: | ----: | -----: | -----: | ---------------------- |
| 15.5% | 1.43s |    52 | 27.4ms | 63.3ms | `Pause Full GC`        |
| 10.9% | 1.00s |   111 |  9.0ms | 34.7ms | `Pause Incremental GC` |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `Pause Full GC`

|      % |  Time | Count |   Mean |    Max | Attribute | Value                   |
| -----: | ----: | ----: | -----: | -----: | --------- | ----------------------- |
| 100.0% | 1.43s |    52 | 27.4ms | 63.3ms | `cause`   | `Collect on allocation` |

##### `Pause Incremental GC`

|      % |  Time | Count |  Mean |    Max | Attribute | Value                   |
| -----: | ----: | ----: | ----: | -----: | --------- | ----------------------- |
| 100.0% | 1.00s |   111 | 9.0ms | 34.7ms | `cause`   | `Collect on allocation` |

#### Attribute amounts

Attribute amounts with the largest contribution to each span's total time.

##### `Pause Full GC`

|      % |  Time | Count | Attribute   | Total |     Mean |     Max |
| -----: | ----: | ----: | ----------- | ----: | -------: | ------: |
| 100.0% | 1.43s |    52 | `reclaimed` | 4 GiB | 78.7 MiB | 104 MiB |

##### `Pause Incremental GC`

|      % |  Time | Count | Attribute   |    Total |     Mean |      Max |
| -----: | ----: | ----: | ----------- | -------: | -------: | -------: |
| 100.0% | 1.00s |   111 | `reclaimed` | 6.59 GiB | 60.8 MiB | 76.5 MiB |

#### Longest instances

Instances of each span with the most time.

##### `Pause Full GC`

|    % |   Time |   Start | Attributes                                        |
| ---: | -----: | ------: | ------------------------------------------------- |
| 4.4% | 63.3ms |   3.27s | `cause=Collect on allocation, reclaimed=66.8 MiB` |
| 3.6% | 51.7ms |   3.86s | `cause=Collect on allocation, reclaimed=74.1 MiB` |
| 3.5% | 49.7ms |   4.03s | `cause=Collect on allocation, reclaimed=66.5 MiB` |
| 3.4% | 49.1ms | 270.1ms | `cause=Collect on allocation, reclaimed=68.8 MiB` |
| 3.4% | 47.9ms |   3.65s | `cause=Collect on allocation, reclaimed=69 MiB`   |

##### `Pause Incremental GC`

|    % |   Time | Start | Attributes                                        |
| ---: | -----: | ----: | ------------------------------------------------- |
| 3.5% | 34.7ms | 3.75s | `cause=Collect on allocation, reclaimed=45.9 MiB` |
| 2.9% | 28.6ms | 1.38s | `cause=Collect on allocation, reclaimed=54.2 MiB` |
| 2.8% | 28.1ms | 3.45s | `cause=Collect on allocation, reclaimed=52 MiB`   |
| 2.6% | 25.6ms | 4.44s | `cause=Collect on allocation, reclaimed=37.3 MiB` |
| 2.3% | 23.4ms | 7.03s | `cause=Collect on allocation, reclaimed=65.5 MiB` |

### Count

Thread spans with the most occurrences recorded.

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection pause

|     % | Count | Span                   |
| ----: | ----: | ---------------------- |
| 68.1% |   111 | `Pause Incremental GC` |
| 31.9% |    52 | `Pause Full GC`        |

## Gauges

Gauges with the most readings. Means are weighted by how long each level lasted.

| Gauge                         | Readings |                 Min |     Mean |               Max |    First |     Last | Trend                  |
| ----------------------------- | -------: | ------------------: | -------: | ----------------: | -------: | -------: | ---------------------- |
| `Heap used after collection`  |      163 | 5.87 MiB at 736.2ms | 26.7 MiB | 52.2 MiB at 3.79s | 14.1 MiB | 36.1 MiB | `▃▃▆█▄▄▅▇██▇▇▄▅▆▆▆▇▅▆` |
| `Heap used before collection` |      163 |     48.4 MiB at 0ms | 94.4 MiB |  123 MiB at 4.95s | 48.4 MiB |  112 MiB | `▅▅▆█▄▃▆▇▇▆██▆▇▇▇▇█▇▇` |
