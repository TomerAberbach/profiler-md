# Trace diff

Recorded 263 → 163 events (-100, -38.0%) over 21.71s → 9.21s (-12.501s, -57.6%).

| Category                 | Change |    Delta |             % |           Time |     Count |
| ------------------------ | -----: | -------: | ------------: | -------------: | --------: |
| Garbage collection pause | -81.4% | -10.642s | 60.2% → 26.3% | 13.07s → 2.43s | 263 → 163 |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Total time

#### Improvements

Thread spans with the largest decrease in time. Categories account for at least 1.0% of self time on the base or the current side.

##### Garbage collection pause

| Change |   Delta |             % |           Time |     Count |            Mean |              Max | Span                   |
| -----: | ------: | ------------: | -------------: | --------: | --------------: | ---------------: | ---------------------- |
| -86.1% | -8.840s | 47.3% → 15.5% | 10.27s → 1.43s |  130 → 52 | 79.0ms → 27.4ms | 519.1ms → 63.3ms | `Pause Full GC`        |
| -64.3% | -1.801s | 12.9% → 10.9% |  2.80s → 1.00s | 133 → 111 |  21.1ms → 9.0ms | 121.2ms → 34.7ms | `Pause Incremental GC` |

#### Attribute values

Attribute values with the largest change in contribution to each span's total time.

##### `Pause Full GC`

| Change |   Delta |      % |           Time |    Count |            Mean |              Max | Attribute | Value                   |
| -----: | ------: | -----: | -------------: | -------: | --------------: | ---------------: | --------- | ----------------------- |
| -86.1% | -8.840s | 100.0% | 10.27s → 1.43s | 130 → 52 | 79.0ms → 27.4ms | 519.1ms → 63.3ms | `cause`   | `Collect on allocation` |

##### `Pause Incremental GC`

| Change |   Delta |      % |          Time |     Count |           Mean |              Max | Attribute | Value                   |
| -----: | ------: | -----: | ------------: | --------: | -------------: | ---------------: | --------- | ----------------------- |
| -64.3% | -1.801s | 100.0% | 2.80s → 1.00s | 133 → 111 | 21.1ms → 9.0ms | 121.2ms → 34.7ms | `cause`   | `Collect on allocation` |

#### Attribute amounts

Attribute amounts of each span with the largest relative change.

##### `Pause Full GC`

|      % |           Time |    Count | Attribute   | Change |      Delta |            Total |                Mean |               Max |
| -----: | -------------: | -------: | ----------- | -----: | ---------: | ---------------: | ------------------: | ----------------: |
| 100.0% | 10.27s → 1.43s | 130 → 52 | `reclaimed` | -60.5% | -6.124 GiB | 10.1 GiB → 4 GiB | 79.7 MiB → 78.7 MiB | 166 MiB → 104 MiB |

##### `Pause Incremental GC`

|      % |          Time |     Count | Attribute   | Change |        Delta |               Total |                Mean |                 Max |
| -----: | ------------: | --------: | ----------- | -----: | -----------: | ------------------: | ------------------: | ------------------: |
| 100.0% | 2.80s → 1.00s | 133 → 111 | `reclaimed` |  -7.1% | -513.169 MiB | 7.09 GiB → 6.59 GiB | 54.6 MiB → 60.8 MiB | 72.4 MiB → 76.5 MiB |

### Count

#### Improvements

Thread spans with the largest decrease in occurrences recorded. Categories account for at least 1.0% of self time on the base or the current side.

##### Garbage collection pause

| Change | Delta |             % |     Count | Span                   |
| -----: | ----: | ------------: | --------: | ---------------------- |
| -60.0% |   -78 | 49.4% → 31.9% |  130 → 52 | `Pause Full GC`        |
| -16.5% |   -22 | 50.6% → 68.1% | 133 → 111 | `Pause Incremental GC` |

## Gauges

Gauges with the largest relative change in their last reading. Means are weighted by how long each level lasted.

| Gauge                         | Change |        Delta |  Readings |                                     Min |                Mean |                                  Max |               First |                Last | Trend                                         |
| ----------------------------- | -----: | -----------: | --------: | --------------------------------------: | ------------------: | -----------------------------------: | ------------------: | ------------------: | --------------------------------------------- |
| `Heap used before collection` | +52.4% |   +38.41 MiB | 263 → 163 |       48.6 MiB at 0ms → 48.4 MiB at 0ms |  107 MiB → 94.4 MiB |  176 MiB at 6.92s → 123 MiB at 4.95s | 48.6 MiB → 48.4 MiB |  73.3 MiB → 112 MiB | `▃▄▄▅▅▇█▆▅▅██▆▅▅▄▅▅▆▄ → ▃▃▄▅▃▂▄▄▄▄▅▅▄▄▅▅▅▅▄▄` |
| `Heap used after collection`  |  -1.8% | -696.319 KiB | 263 → 163 | 5.54 MiB at 8.97s → 5.87 MiB at 736.2ms | 39.1 MiB → 26.7 MiB | 107 MiB at 6.87s → 52.2 MiB at 3.79s |   14 MiB → 14.1 MiB | 36.8 MiB → 36.1 MiB | `▂▂▃▄▄▆█▅▃▄▇█▅▄▄▃▄▄▄▄ → ▂▂▃▄▂▃▃▄▄▄▄▄▃▃▃▃▃▄▃▃` |
