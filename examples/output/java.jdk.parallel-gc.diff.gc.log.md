# Trace diff

Recorded 604 events over 6.65s → 10.48s (+3.826s, +57.5%).

| Category                 |  Change |     Delta |             % |             Time | Count |
| ------------------------ | ------: | --------: | ------------: | ---------------: | ----: |
| Garbage collection pause |  +56.1% | +446.80ms | 12.0% → 11.9% |  797.1ms → 1.24s |   104 |
| Other                    | +308.5% | +186.08ms |   0.9% → 2.4% | 60.3ms → 246.4ms |   500 |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

#### Regressions

Thread spans with the largest increase in time, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |            % |              Time | Count |             Mean |              Max | Span                 |
| ------: | --------: | -----------: | ----------------: | ----: | ---------------: | ---------------: | -------------------- |
|  +47.9% | +301.81ms |  9.5% → 8.9% | 630.0ms → 931.8ms |    98 |    6.4ms → 9.5ms |  42.2ms → 61.9ms | `Pause Young`        |
| +368.0% | +183.82ms |  0.8% → 2.2% |  50.0ms → 233.8ms |   100 |    0.5ms → 2.3ms |   5.6ms → 19.9ms | `Reaching safepoint` |
|  +88.8% |  +69.70ms |  1.2% → 1.4% |  78.5ms → 148.2ms |     1 | 78.5ms → 148.2ms | 78.5ms → 148.2ms | `Compaction Phase`   |
|  +72.4% |  +61.91ms |  1.3% → 1.4% |  85.5ms → 147.4ms |     1 | 85.5ms → 147.4ms | 85.5ms → 147.4ms | `Marking Phase`      |
| +412.6% |   +9.20ms | <0.1% → 0.1% |    2.2ms → 11.4ms |     1 |   2.2ms → 11.4ms |   2.2ms → 11.4ms | `Adjust Roots`       |
| +903.7% |   +3.39ms |        <0.1% |     0.4ms → 3.8ms |     1 |    0.4ms → 3.8ms |    0.4ms → 3.8ms | `Pause Full`         |
|  +27.5% |   +2.35ms |         0.1% |    8.6ms → 10.9ms |   100 |            0.1ms |    0.5ms → 3.1ms | `At safepoint`       |
| +173.1% |   +0.75ms |        <0.1% |     0.4ms → 1.2ms |     1 |    0.4ms → 1.2ms |    0.4ms → 1.2ms | `Post Compact`       |
| +228.6% |  +32.00µs |        <0.1% |   14.0µs → 46.0µs |     1 |  14.0µs → 46.0µs |  14.0µs → 46.0µs | `Summary Phase`      |
|   +0.7% |   +7.59µs |        <0.1% |             1.1ms |   100 |  10.8µs → 10.9µs |    0.2ms → 0.1ms | `Safepoint cleanup`  |

##### Garbage collection pause

|  Change |     Delta |            % |              Time | Count |             Mean |              Max | Span               |
| ------: | --------: | -----------: | ----------------: | ----: | ---------------: | ---------------: | ------------------ |
|  +47.9% | +301.81ms |  9.5% → 8.9% | 630.0ms → 931.8ms |    98 |    6.4ms → 9.5ms |  42.2ms → 61.9ms | `Pause Young`      |
|  +88.8% |  +69.70ms |  1.2% → 1.4% |  78.5ms → 148.2ms |     1 | 78.5ms → 148.2ms | 78.5ms → 148.2ms | `Compaction Phase` |
|  +72.4% |  +61.91ms |  1.3% → 1.4% |  85.5ms → 147.4ms |     1 | 85.5ms → 147.4ms | 85.5ms → 147.4ms | `Marking Phase`    |
| +412.6% |   +9.20ms | <0.1% → 0.1% |    2.2ms → 11.4ms |     1 |   2.2ms → 11.4ms |   2.2ms → 11.4ms | `Adjust Roots`     |
| +903.7% |   +3.39ms |        <0.1% |     0.4ms → 3.8ms |     1 |    0.4ms → 3.8ms |    0.4ms → 3.8ms | `Pause Full`       |
| +173.1% |   +0.75ms |        <0.1% |     0.4ms → 1.2ms |     1 |    0.4ms → 1.2ms |    0.4ms → 1.2ms | `Post Compact`     |
| +228.6% |  +32.00µs |        <0.1% |   14.0µs → 46.0µs |     1 |  14.0µs → 46.0µs |  14.0µs → 46.0µs | `Summary Phase`    |

##### Other

|  Change |     Delta |           % |             Time | Count |            Mean |            Max | Span                 |
| ------: | --------: | ----------: | ---------------: | ----: | --------------: | -------------: | -------------------- |
| +368.0% | +183.82ms | 0.8% → 2.2% | 50.0ms → 233.8ms |   100 |   0.5ms → 2.3ms | 5.6ms → 19.9ms | `Reaching safepoint` |
|  +27.5% |   +2.35ms |        0.1% |   8.6ms → 10.9ms |   100 |           0.1ms |  0.5ms → 3.1ms | `At safepoint`       |
|   +0.7% |   +7.59µs |       <0.1% |            1.1ms |   100 | 10.8µs → 10.9µs |  0.2ms → 0.1ms | `Safepoint cleanup`  |

#### Improvements

Thread spans with the largest decrease in time, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

##### Other

| Change |   Delta |     % |          Time | Count |          Mean |            Max | Span                |
| -----: | ------: | ----: | ------------: | ----: | ------------: | -------------: | ------------------- |
| -13.4% | -0.10ms | <0.1% | 0.7ms → 0.6ms |   100 | 7.3µs → 6.4µs | 0.1ms → 19.6µs | `Leaving safepoint` |

#### Parents

Parent spans with the largest change in contribution to each span's self time.

##### `Pause Young`

| Change |     Delta |      % |              Time | Count |          Mean |             Max | Parent         |
| -----: | --------: | -----: | ----------------: | ----: | ------------: | --------------: | -------------- |
| +47.9% | +301.81ms | 100.0% | 630.0ms → 931.8ms |    98 | 6.4ms → 9.5ms | 42.2ms → 61.9ms | `At safepoint` |

##### `Reaching safepoint`

|  Change |     Delta |      % |             Time | Count |          Mean |            Max | Parent      |
| ------: | --------: | -----: | ---------------: | ----: | ------------: | -------------: | ----------- |
| +368.0% | +183.82ms | 100.0% | 50.0ms → 233.8ms |   100 | 0.5ms → 2.3ms | 5.6ms → 19.9ms | `Safepoint` |

##### `Compaction Phase`

| Change |    Delta |      % |             Time | Count |             Mean |              Max | Parent       |
| -----: | -------: | -----: | ---------------: | ----: | ---------------: | ---------------: | ------------ |
| +88.8% | +69.70ms | 100.0% | 78.5ms → 148.2ms |     1 | 78.5ms → 148.2ms | 78.5ms → 148.2ms | `Pause Full` |

##### `Marking Phase`

| Change |    Delta |      % |             Time | Count |             Mean |              Max | Parent       |
| -----: | -------: | -----: | ---------------: | ----: | ---------------: | ---------------: | ------------ |
| +72.4% | +61.91ms | 100.0% | 85.5ms → 147.4ms |     1 | 85.5ms → 147.4ms | 85.5ms → 147.4ms | `Pause Full` |

##### `Adjust Roots`

|  Change |   Delta |      % |           Time | Count |           Mean |            Max | Parent       |
| ------: | ------: | -----: | -------------: | ----: | -------------: | -------------: | ------------ |
| +412.6% | +9.20ms | 100.0% | 2.2ms → 11.4ms |     1 | 2.2ms → 11.4ms | 2.2ms → 11.4ms | `Pause Full` |

##### `Pause Full`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent         |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | -------------- |
| +903.7% | +3.39ms | 100.0% | 0.4ms → 3.8ms |     1 | 0.4ms → 3.8ms | 0.4ms → 3.8ms | `At safepoint` |

##### `At safepoint`

| Change |   Delta |      % |           Time | Count |  Mean |           Max | Parent      |
| -----: | ------: | -----: | -------------: | ----: | ----: | ------------: | ----------- |
| +27.5% | +2.35ms | 100.0% | 8.6ms → 10.9ms |   100 | 0.1ms | 0.5ms → 3.1ms | `Safepoint` |

##### `Post Compact`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent       |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------------ |
| +173.1% | +0.75ms | 100.0% | 0.4ms → 1.2ms |     1 | 0.4ms → 1.2ms | 0.4ms → 1.2ms | `Pause Full` |

##### `Summary Phase`

|  Change |    Delta |      % |            Time | Count |            Mean |             Max | Parent       |
| ------: | -------: | -----: | --------------: | ----: | --------------: | --------------: | ------------ |
| +228.6% | +32.00µs | 100.0% | 14.0µs → 46.0µs |     1 | 14.0µs → 46.0µs | 14.0µs → 46.0µs | `Pause Full` |

##### `Safepoint cleanup`

| Change |   Delta |      % |  Time | Count |            Mean |           Max | Parent      |
| -----: | ------: | -----: | ----: | ----: | --------------: | ------------: | ----------- |
|  +0.7% | +7.59µs | 100.0% | 1.1ms |   100 | 10.8µs → 10.9µs | 0.2ms → 0.1ms | `Safepoint` |

##### `Leaving safepoint`

| Change |   Delta |      % |          Time | Count |          Mean |            Max | Parent      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | -------------: | ----------- |
| -13.4% | -0.10ms | 100.0% | 0.7ms → 0.6ms |   100 | 7.3µs → 6.4µs | 0.1ms → 19.6µs | `Safepoint` |

### Total time

#### Regressions

Thread spans with the largest increase in time, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |             % |              Time | Count |              Mean |               Max | Span                 |
| ------: | --------: | ------------: | ----------------: | ----: | ----------------: | ----------------: | -------------------- |
|  +73.8% | +632.88ms | 12.9% → 14.2% |   857.4ms → 1.49s |   100 |    8.6ms → 14.9ms | 187.2ms → 340.0ms | `Safepoint`          |
|  +55.8% | +449.15ms | 12.1% → 12.0% |   805.6ms → 1.25s |   100 |    8.1ms → 12.5ms | 187.2ms → 340.0ms | `At safepoint`       |
|  +47.9% | +301.81ms |   9.5% → 8.9% | 630.0ms → 931.8ms |    98 |     6.4ms → 9.5ms |   42.2ms → 61.9ms | `Pause Young`        |
| +368.0% | +183.82ms |   0.8% → 2.2% |  50.0ms → 233.8ms |   100 |     0.5ms → 2.3ms |    5.6ms → 19.9ms | `Reaching safepoint` |
|  +86.8% | +144.99ms |   2.5% → 3.0% | 167.1ms → 312.1ms |     1 | 167.1ms → 312.1ms | 167.1ms → 312.1ms | `Pause Full`         |
|  +88.8% |  +69.70ms |   1.2% → 1.4% |  78.5ms → 148.2ms |     1 |  78.5ms → 148.2ms |  78.5ms → 148.2ms | `Compaction Phase`   |
|  +72.4% |  +61.91ms |   1.3% → 1.4% |  85.5ms → 147.4ms |     1 |  85.5ms → 147.4ms |  85.5ms → 147.4ms | `Marking Phase`      |
| +412.6% |   +9.20ms |  <0.1% → 0.1% |    2.2ms → 11.4ms |     1 |    2.2ms → 11.4ms |    2.2ms → 11.4ms | `Adjust Roots`       |
| +173.1% |   +0.75ms |         <0.1% |     0.4ms → 1.2ms |     1 |     0.4ms → 1.2ms |     0.4ms → 1.2ms | `Post Compact`       |
| +228.6% |  +32.00µs |         <0.1% |   14.0µs → 46.0µs |     1 |   14.0µs → 46.0µs |   14.0µs → 46.0µs | `Summary Phase`      |
|   +0.7% |   +7.59µs |         <0.1% |             1.1ms |   100 |   10.8µs → 10.9µs |     0.2ms → 0.1ms | `Safepoint cleanup`  |

##### Garbage collection pause

|  Change |     Delta |            % |              Time | Count |              Mean |               Max | Span               |
| ------: | --------: | -----------: | ----------------: | ----: | ----------------: | ----------------: | ------------------ |
|  +47.9% | +301.81ms |  9.5% → 8.9% | 630.0ms → 931.8ms |    98 |     6.4ms → 9.5ms |   42.2ms → 61.9ms | `Pause Young`      |
|  +86.8% | +144.99ms |  2.5% → 3.0% | 167.1ms → 312.1ms |     1 | 167.1ms → 312.1ms | 167.1ms → 312.1ms | `Pause Full`       |
|  +88.8% |  +69.70ms |  1.2% → 1.4% |  78.5ms → 148.2ms |     1 |  78.5ms → 148.2ms |  78.5ms → 148.2ms | `Compaction Phase` |
|  +72.4% |  +61.91ms |  1.3% → 1.4% |  85.5ms → 147.4ms |     1 |  85.5ms → 147.4ms |  85.5ms → 147.4ms | `Marking Phase`    |
| +412.6% |   +9.20ms | <0.1% → 0.1% |    2.2ms → 11.4ms |     1 |    2.2ms → 11.4ms |    2.2ms → 11.4ms | `Adjust Roots`     |
| +173.1% |   +0.75ms |        <0.1% |     0.4ms → 1.2ms |     1 |     0.4ms → 1.2ms |     0.4ms → 1.2ms | `Post Compact`     |
| +228.6% |  +32.00µs |        <0.1% |   14.0µs → 46.0µs |     1 |   14.0µs → 46.0µs |   14.0µs → 46.0µs | `Summary Phase`    |

##### Other

|  Change |     Delta |             % |             Time | Count |            Mean |               Max | Span                 |
| ------: | --------: | ------------: | ---------------: | ----: | --------------: | ----------------: | -------------------- |
|  +73.8% | +632.88ms | 12.9% → 14.2% |  857.4ms → 1.49s |   100 |  8.6ms → 14.9ms | 187.2ms → 340.0ms | `Safepoint`          |
|  +55.8% | +449.15ms | 12.1% → 12.0% |  805.6ms → 1.25s |   100 |  8.1ms → 12.5ms | 187.2ms → 340.0ms | `At safepoint`       |
| +368.0% | +183.82ms |   0.8% → 2.2% | 50.0ms → 233.8ms |   100 |   0.5ms → 2.3ms |    5.6ms → 19.9ms | `Reaching safepoint` |
|   +0.7% |   +7.59µs |         <0.1% |            1.1ms |   100 | 10.8µs → 10.9µs |     0.2ms → 0.1ms | `Safepoint cleanup`  |

#### Improvements

Thread spans with the largest decrease in time, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

##### Other

| Change |   Delta |     % |          Time | Count |          Mean |            Max | Span                |
| -----: | ------: | ----: | ------------: | ----: | ------------: | -------------: | ------------------- |
| -13.4% | -0.10ms | <0.1% | 0.7ms → 0.6ms |   100 | 7.3µs → 6.4µs | 0.1ms → 19.6µs | `Leaving safepoint` |

#### Attribute values

Attribute values with the largest change in contribution to each span's total time.

##### `Safepoint`

| Change |     Delta |             % |              Time | Count |              Mean |               Max | Attribute   | Value                        |
| -----: | --------: | ------------: | ----------------: | ----: | ----------------: | ----------------: | ----------- | ---------------------------- |
| +71.7% | +480.11ms | 78.1% → 77.2% |   670.0ms → 1.15s |    97 |    6.9ms → 11.9ms |   42.6ms → 62.0ms | `operation` | `ParallelGCFailedAllocation` |
| +81.6% | +152.75ms | 21.8% → 22.8% | 187.2ms → 340.0ms |     1 | 187.2ms → 340.0ms | 187.2ms → 340.0ms | `operation` | `ParallelGCSystemGC`         |
|  +9.9% |  +19.71µs |         <0.1% |             0.2ms |     2 |             0.1ms |             0.1ms | `operation` | `ICBufferFull`               |

##### `Pause Young`

| Change |     Delta |             % |              Time | Count |            Mean |             Max | Attribute | Value                |
| -----: | --------: | ------------: | ----------------: | ----: | --------------: | --------------: | --------- | -------------------- |
| +48.1% | +293.62ms | 96.9% → 97.0% | 610.4ms → 904.0ms |    97 |   6.3ms → 9.3ms | 42.2ms → 61.9ms | `cause`   | `Allocation Failure` |
| +41.8% |   +8.19ms |   3.1% → 3.0% |   19.6ms → 27.8ms |     1 | 19.6ms → 27.8ms | 19.6ms → 27.8ms | `cause`   | `System.gc()`        |

##### `Pause Full`

| Change |     Delta |      % |              Time | Count |              Mean |               Max | Attribute | Value         |
| -----: | --------: | -----: | ----------------: | ----: | ----------------: | ----------------: | --------- | ------------- |
| +86.8% | +144.99ms | 100.0% | 167.1ms → 312.1ms |     1 | 167.1ms → 312.1ms | 167.1ms → 312.1ms | `cause`   | `System.gc()` |

#### Attribute amounts

Attribute amounts of each span with the largest relative change.

##### `Pause Young`

|      % |              Time | Count | Attribute         | Change |    Delta |               Total |          Mean |             Max |
| -----: | ----------------: | ----: | ----------------- | -----: | -------: | ------------------: | ------------: | --------------: |
| 100.0% | 630.0ms → 931.8ms |    98 | `system CPU time` | +33.3% | +30.00ms |    90.0ms → 120.0ms | 0.9ms → 1.2ms | 20.0ms → 50.0ms |
| 100.0% | 630.0ms → 931.8ms |    98 | `reclaimed`       |  +0.2% |  +21 MiB | 9.74 GiB → 9.76 GiB |       102 MiB |         128 MiB |
| 100.0% | 630.0ms → 931.8ms |    98 | `user CPU time`   |   0.0% |      0ms |             440.0ms |         4.5ms |         200.0ms |

##### `Pause Full`

|      % |              Time | Count | Attribute         | Change |    Delta |             Total |              Mean |               Max |
| -----: | ----------------: | ----: | ----------------- | -----: | -------: | ----------------: | ----------------: | ----------------: |
| 100.0% | 167.1ms → 312.1ms |     1 | `user CPU time`   |  -4.8% | -20.00ms | 420.0ms → 400.0ms | 420.0ms → 400.0ms | 420.0ms → 400.0ms |
| 100.0% | 167.1ms → 312.1ms |     1 | `reclaimed`       |      — |      0 B |               0 B |               0 B |               0 B |
| 100.0% | 167.1ms → 312.1ms |     1 | `system CPU time` |   0.0% |      0ms |            10.0ms |            10.0ms |            10.0ms |

#### Parents

Parent spans with the largest change in contribution to each span's total time.

##### `At safepoint`

| Change |     Delta |      % |            Time | Count |           Mean |               Max | Parent      |
| -----: | --------: | -----: | --------------: | ----: | -------------: | ----------------: | ----------- |
| +55.8% | +449.15ms | 100.0% | 805.6ms → 1.25s |   100 | 8.1ms → 12.5ms | 187.2ms → 340.0ms | `Safepoint` |

##### `Pause Young`

| Change |     Delta |      % |              Time | Count |          Mean |             Max | Parent         |
| -----: | --------: | -----: | ----------------: | ----: | ------------: | --------------: | -------------- |
| +47.9% | +301.81ms | 100.0% | 630.0ms → 931.8ms |    98 | 6.4ms → 9.5ms | 42.2ms → 61.9ms | `At safepoint` |

##### `Reaching safepoint`

|  Change |     Delta |      % |             Time | Count |          Mean |            Max | Parent      |
| ------: | --------: | -----: | ---------------: | ----: | ------------: | -------------: | ----------- |
| +368.0% | +183.82ms | 100.0% | 50.0ms → 233.8ms |   100 | 0.5ms → 2.3ms | 5.6ms → 19.9ms | `Safepoint` |

##### `Pause Full`

| Change |     Delta |      % |              Time | Count |              Mean |               Max | Parent         |
| -----: | --------: | -----: | ----------------: | ----: | ----------------: | ----------------: | -------------- |
| +86.8% | +144.99ms | 100.0% | 167.1ms → 312.1ms |     1 | 167.1ms → 312.1ms | 167.1ms → 312.1ms | `At safepoint` |

##### `Compaction Phase`

| Change |    Delta |      % |             Time | Count |             Mean |              Max | Parent       |
| -----: | -------: | -----: | ---------------: | ----: | ---------------: | ---------------: | ------------ |
| +88.8% | +69.70ms | 100.0% | 78.5ms → 148.2ms |     1 | 78.5ms → 148.2ms | 78.5ms → 148.2ms | `Pause Full` |

##### `Marking Phase`

| Change |    Delta |      % |             Time | Count |             Mean |              Max | Parent       |
| -----: | -------: | -----: | ---------------: | ----: | ---------------: | ---------------: | ------------ |
| +72.4% | +61.91ms | 100.0% | 85.5ms → 147.4ms |     1 | 85.5ms → 147.4ms | 85.5ms → 147.4ms | `Pause Full` |

##### `Adjust Roots`

|  Change |   Delta |      % |           Time | Count |           Mean |            Max | Parent       |
| ------: | ------: | -----: | -------------: | ----: | -------------: | -------------: | ------------ |
| +412.6% | +9.20ms | 100.0% | 2.2ms → 11.4ms |     1 | 2.2ms → 11.4ms | 2.2ms → 11.4ms | `Pause Full` |

##### `Post Compact`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent       |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------------ |
| +173.1% | +0.75ms | 100.0% | 0.4ms → 1.2ms |     1 | 0.4ms → 1.2ms | 0.4ms → 1.2ms | `Pause Full` |

##### `Summary Phase`

|  Change |    Delta |      % |            Time | Count |            Mean |             Max | Parent       |
| ------: | -------: | -----: | --------------: | ----: | --------------: | --------------: | ------------ |
| +228.6% | +32.00µs | 100.0% | 14.0µs → 46.0µs |     1 | 14.0µs → 46.0µs | 14.0µs → 46.0µs | `Pause Full` |

##### `Safepoint cleanup`

| Change |   Delta |      % |  Time | Count |            Mean |           Max | Parent      |
| -----: | ------: | -----: | ----: | ----: | --------------: | ------------: | ----------- |
|  +0.7% | +7.59µs | 100.0% | 1.1ms |   100 | 10.8µs → 10.9µs | 0.2ms → 0.1ms | `Safepoint` |

##### `Leaving safepoint`

| Change |   Delta |      % |          Time | Count |          Mean |            Max | Parent      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | -------------: | ----------- |
| -13.4% | -0.10ms | 100.0% | 0.7ms → 0.6ms |   100 | 7.3µs → 6.4µs | 0.1ms → 19.6µs | `Safepoint` |

#### Children

Child spans with the largest change in contribution to each span's total time.

##### `Safepoint`

|  Change |     Delta |             % |             Time | Count |            Mean |               Max | Child                |
| ------: | --------: | ------------: | ---------------: | ----: | --------------: | ----------------: | -------------------- |
|  +55.8% | +449.15ms | 94.0% → 84.2% |  805.6ms → 1.25s |   100 |  8.1ms → 12.5ms | 187.2ms → 340.0ms | `At safepoint`       |
| +368.0% | +183.82ms |  5.8% → 15.7% | 50.0ms → 233.8ms |   100 |   0.5ms → 2.3ms |    5.6ms → 19.9ms | `Reaching safepoint` |
|  -13.4% |   -0.10ms |  0.1% → <0.1% |    0.7ms → 0.6ms |   100 |   7.3µs → 6.4µs |    0.1ms → 19.6µs | `Leaving safepoint`  |
|   +0.7% |   +7.59µs |          0.1% |            1.1ms |   100 | 10.8µs → 10.9µs |     0.2ms → 0.1ms | `Safepoint cleanup`  |

##### `At safepoint`

| Change |     Delta |             % |              Time | Count |              Mean |               Max | Child         |
| -----: | --------: | ------------: | ----------------: | ----: | ----------------: | ----------------: | ------------- |
| +47.9% | +301.81ms | 78.2% → 74.3% | 630.0ms → 931.8ms |    98 |     6.4ms → 9.5ms |   42.2ms → 61.9ms | `Pause Young` |
| +86.8% | +144.99ms | 20.7% → 24.9% | 167.1ms → 312.1ms |     1 | 167.1ms → 312.1ms | 167.1ms → 312.1ms | `Pause Full`  |

##### `Pause Full`

|  Change |    Delta |             % |             Time | Count |             Mean |              Max | Child              |
| ------: | -------: | ------------: | ---------------: | ----: | ---------------: | ---------------: | ------------------ |
|  +88.8% | +69.70ms | 47.0% → 47.5% | 78.5ms → 148.2ms |     1 | 78.5ms → 148.2ms | 78.5ms → 148.2ms | `Compaction Phase` |
|  +72.4% | +61.91ms | 51.2% → 47.2% | 85.5ms → 147.4ms |     1 | 85.5ms → 147.4ms | 85.5ms → 147.4ms | `Marking Phase`    |
| +412.6% |  +9.20ms |   1.3% → 3.7% |   2.2ms → 11.4ms |     1 |   2.2ms → 11.4ms |   2.2ms → 11.4ms | `Adjust Roots`     |
| +173.1% |  +0.75ms |   0.3% → 0.4% |    0.4ms → 1.2ms |     1 |    0.4ms → 1.2ms |    0.4ms → 1.2ms | `Post Compact`     |
| +228.6% | +32.00µs |         <0.1% |  14.0µs → 46.0µs |     1 |  14.0µs → 46.0µs |  14.0µs → 46.0µs | `Summary Phase`    |

### Count

No thread span differed in occurrences recorded.

## Gauges

Gauges with the largest relative change in their last reading. Means are weighted by how long each level lasted.

| Gauge                             | Change |      Delta | Readings |                                     Min |                Mean |                                    Max |               First |                Last | Trend                                         |
| --------------------------------- | -----: | ---------: | -------: | --------------------------------------: | ------------------: | -------------------------------------: | ------------------: | ------------------: | --------------------------------------------- |
| `Metaspace used after collection` |  +9.6% | +1.128 MiB |       99 | 8.65 MiB at 890.0ms → 12.2 MiB at 1.39s | 11.4 MiB → 12.4 MiB | 11.7 MiB at 5.59s → 12.8 MiB at 10.47s | 8.65 MiB → 12.2 MiB | 11.7 MiB → 12.8 MiB | `··▁▁▆▆▆▆▆▆▆▆▆▆▆▆▆▆▆▆ → ··▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇█` |
| `Heap used after collection`      |  -2.3% |     -2 MiB |       99 |     33 MiB at 890.0ms → 30 MiB at 1.39s |   84.7 MiB → 85 MiB |      88 MiB at 5.59s → 88 MiB at 5.58s |     33 MiB → 30 MiB |     87 MiB → 85 MiB | `··▁▇████████████████ → ··▆▇████████████████` |
| `Heap used before collection`     |  -0.5% |     -1 MiB |       99 |       82 MiB at 1.06s → 83 MiB at 1.81s |   185 MiB → 186 MiB |    213 MiB at 4.88s → 213 MiB at 8.10s |             101 MiB |   212 MiB → 211 MiB | `··▄▁▇▄▆▇▇███████████ → ··▄▂▇▇▅▆▇▇██████████` |
| `Heap capacity after collection`  |   0.0% |        0 B |       99 |     314 MiB at 1.92s → 314 MiB at 3.07s |   387 MiB → 386 MiB |    396 MiB at 4.24s → 396 MiB at 6.98s |             383 MiB |             396 MiB | `··▇▇▇▅▆▇▇███████████ → ··▇▇▇▅▆▇▇▇██████████` |
