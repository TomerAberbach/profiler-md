# Trace diff

Recorded 578 → 584 events (+6, +1.0%) over 5.07s → 10.52s (+5.446s, +107.4%).

| Category                 |   Change |     Delta |           % |              Time |     Count |
| ------------------------ | -------: | --------: | ----------: | ----------------: | --------: |
| Garbage collection pause |  +272.4% | +550.69ms | 4.0% → 7.2% | 202.1ms → 752.8ms |   98 → 99 |
| Other                    | +1000.0% | +249.84ms | 0.5% → 2.6% |  25.0ms → 274.8ms | 480 → 485 |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

#### Regressions

Thread spans with the largest increase in time, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

|   Change |     Delta |           % |              Time |   Count |             Mean |              Max | Span                                    |
| -------: | --------: | ----------: | ----------------: | ------: | ---------------: | ---------------: | --------------------------------------- |
|  +828.5% | +252.87ms | 0.6% → 2.7% |  30.5ms → 283.4ms |       1 | 30.5ms → 283.4ms | 30.5ms → 283.4ms | `Phase 1: Mark live objects`            |
| +1163.0% | +244.12ms | 0.4% → 2.5% |  21.0ms → 265.1ms | 96 → 97 |    0.2ms → 2.7ms |   6.1ms → 47.9ms | `Reaching safepoint`                    |
|  +203.4% | +208.93ms | 2.0% → 3.0% | 102.7ms → 311.6ms | 93 → 94 |    1.1ms → 3.3ms | 47.8ms → 160.8ms | `Pause Young`                           |
|  +392.6% | +105.75ms | 0.5% → 1.3% |  26.9ms → 132.7ms |       1 | 26.9ms → 132.7ms | 26.9ms → 132.7ms | `Phase 2: Compute new object addresses` |
|  +175.1% |   +4.70ms |        0.1% |     2.7ms → 7.4ms | 96 → 97 |   27.9µs → 0.1ms |    0.1ms → 3.3ms | `At safepoint`                          |
|  +168.9% |   +0.82ms |       <0.1% |     0.5ms → 1.3ms | 96 → 97 |   5.1µs → 13.5µs |   16.3µs → 0.7ms | `Leaving safepoint`                     |
|   +73.4% |   +0.58ms |       <0.1% |     0.8ms → 1.4ms |       1 |    0.8ms → 1.4ms |    0.8ms → 1.4ms | `Pause Full`                            |
|   +24.5% |   +0.20ms |       <0.1% |     0.8ms → 1.0ms | 96 → 97 |   8.6µs → 10.6µs |            0.1ms | `Safepoint cleanup`                     |

##### Garbage collection pause

|  Change |     Delta |           % |              Time |   Count |             Mean |              Max | Span                                    |
| ------: | --------: | ----------: | ----------------: | ------: | ---------------: | ---------------: | --------------------------------------- |
| +828.5% | +252.87ms | 0.6% → 2.7% |  30.5ms → 283.4ms |       1 | 30.5ms → 283.4ms | 30.5ms → 283.4ms | `Phase 1: Mark live objects`            |
| +203.4% | +208.93ms | 2.0% → 3.0% | 102.7ms → 311.6ms | 93 → 94 |    1.1ms → 3.3ms | 47.8ms → 160.8ms | `Pause Young`                           |
| +392.6% | +105.75ms | 0.5% → 1.3% |  26.9ms → 132.7ms |       1 | 26.9ms → 132.7ms | 26.9ms → 132.7ms | `Phase 2: Compute new object addresses` |
|  +73.4% |   +0.58ms |       <0.1% |     0.8ms → 1.4ms |       1 |    0.8ms → 1.4ms |    0.8ms → 1.4ms | `Pause Full`                            |

##### Other

|   Change |     Delta |           % |             Time |   Count |           Mean |            Max | Span                 |
| -------: | --------: | ----------: | ---------------: | ------: | -------------: | -------------: | -------------------- |
| +1163.0% | +244.12ms | 0.4% → 2.5% | 21.0ms → 265.1ms | 96 → 97 |  0.2ms → 2.7ms | 6.1ms → 47.9ms | `Reaching safepoint` |
|  +175.1% |   +4.70ms |        0.1% |    2.7ms → 7.4ms | 96 → 97 | 27.9µs → 0.1ms |  0.1ms → 3.3ms | `At safepoint`       |
|  +168.9% |   +0.82ms |       <0.1% |    0.5ms → 1.3ms | 96 → 97 | 5.1µs → 13.5µs | 16.3µs → 0.7ms | `Leaving safepoint`  |
|   +24.5% |   +0.20ms |       <0.1% |    0.8ms → 1.0ms | 96 → 97 | 8.6µs → 10.6µs |          0.1ms | `Safepoint cleanup`  |

#### Improvements

Thread spans with the largest decrease in time, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

##### Garbage collection pause

| Change |    Delta |           % |            Time | Count |            Mean |             Max | Span                       |
| -----: | -------: | ----------: | --------------: | ----: | --------------: | --------------: | -------------------------- |
| -66.7% | -12.58ms | 0.4% → 0.1% |  18.9ms → 6.3ms |     1 |  18.9ms → 6.3ms |  18.9ms → 6.3ms | `Phase 4: Move objects`    |
| -21.8% |  -4.86ms | 0.4% → 0.2% | 22.3ms → 17.5ms |     1 | 22.3ms → 17.5ms | 22.3ms → 17.5ms | `Phase 3: Adjust pointers` |

#### Parents

Parent spans with the largest change in contribution to each span's self time.

##### `Phase 1: Mark live objects`

|  Change |     Delta |      % |             Time | Count |             Mean |              Max | Parent       |
| ------: | --------: | -----: | ---------------: | ----: | ---------------: | ---------------: | ------------ |
| +828.5% | +252.87ms | 100.0% | 30.5ms → 283.4ms |     1 | 30.5ms → 283.4ms | 30.5ms → 283.4ms | `Pause Full` |

##### `Reaching safepoint`

|   Change |     Delta |      % |             Time |   Count |          Mean |            Max | Parent      |
| -------: | --------: | -----: | ---------------: | ------: | ------------: | -------------: | ----------- |
| +1163.0% | +244.12ms | 100.0% | 21.0ms → 265.1ms | 96 → 97 | 0.2ms → 2.7ms | 6.1ms → 47.9ms | `Safepoint` |

##### `Pause Young`

|  Change |     Delta |      % |              Time |   Count |          Mean |              Max | Parent         |
| ------: | --------: | -----: | ----------------: | ------: | ------------: | ---------------: | -------------- |
| +203.4% | +208.93ms | 100.0% | 102.7ms → 311.6ms | 93 → 94 | 1.1ms → 3.3ms | 47.8ms → 160.8ms | `At safepoint` |

##### `Phase 2: Compute new object addresses`

|  Change |     Delta |      % |             Time | Count |             Mean |              Max | Parent       |
| ------: | --------: | -----: | ---------------: | ----: | ---------------: | ---------------: | ------------ |
| +392.6% | +105.75ms | 100.0% | 26.9ms → 132.7ms |     1 | 26.9ms → 132.7ms | 26.9ms → 132.7ms | `Pause Full` |

##### `At safepoint`

|  Change |   Delta |      % |          Time |   Count |           Mean |           Max | Parent      |
| ------: | ------: | -----: | ------------: | ------: | -------------: | ------------: | ----------- |
| +175.1% | +4.70ms | 100.0% | 2.7ms → 7.4ms | 96 → 97 | 27.9µs → 0.1ms | 0.1ms → 3.3ms | `Safepoint` |

##### `Leaving safepoint`

|  Change |   Delta |      % |          Time |   Count |           Mean |            Max | Parent      |
| ------: | ------: | -----: | ------------: | ------: | -------------: | -------------: | ----------- |
| +168.9% | +0.82ms | 100.0% | 0.5ms → 1.3ms | 96 → 97 | 5.1µs → 13.5µs | 16.3µs → 0.7ms | `Safepoint` |

##### `Pause Full`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent         |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | -------------- |
| +73.4% | +0.58ms | 100.0% | 0.8ms → 1.4ms |     1 | 0.8ms → 1.4ms | 0.8ms → 1.4ms | `At safepoint` |

##### `Safepoint cleanup`

| Change |   Delta |      % |          Time |   Count |           Mean |   Max | Parent      |
| -----: | ------: | -----: | ------------: | ------: | -------------: | ----: | ----------- |
| +24.5% | +0.20ms | 100.0% | 0.8ms → 1.0ms | 96 → 97 | 8.6µs → 10.6µs | 0.1ms | `Safepoint` |

##### `Phase 4: Move objects`

| Change |    Delta |      % |           Time | Count |           Mean |            Max | Parent       |
| -----: | -------: | -----: | -------------: | ----: | -------------: | -------------: | ------------ |
| -66.7% | -12.58ms | 100.0% | 18.9ms → 6.3ms |     1 | 18.9ms → 6.3ms | 18.9ms → 6.3ms | `Pause Full` |

##### `Phase 3: Adjust pointers`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Parent       |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ------------ |
| -21.8% | -4.86ms | 100.0% | 22.3ms → 17.5ms |     1 | 22.3ms → 17.5ms | 22.3ms → 17.5ms | `Pause Full` |

### Total time

#### Regressions

Thread spans with the largest increase in time, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

|   Change |     Delta |           % |              Time |   Count |             Mean |              Max | Span                                    |
| -------: | --------: | ----------: | ----------------: | ------: | ---------------: | ---------------: | --------------------------------------- |
|  +352.5% | +800.53ms | 4.5% → 9.8% |   227.1ms → 1.03s | 96 → 97 |   2.4ms → 10.6ms | 99.5ms → 441.3ms | `Safepoint`                             |
|  +271.2% | +555.39ms | 4.0% → 7.2% | 204.8ms → 760.2ms | 96 → 97 |    2.1ms → 7.8ms | 99.5ms → 441.3ms | `At safepoint`                          |
|  +343.7% | +341.76ms | 2.0% → 4.2% |  99.4ms → 441.2ms |       1 | 99.4ms → 441.2ms | 99.4ms → 441.2ms | `Pause Full`                            |
|  +828.5% | +252.87ms | 0.6% → 2.7% |  30.5ms → 283.4ms |       1 | 30.5ms → 283.4ms | 30.5ms → 283.4ms | `Phase 1: Mark live objects`            |
| +1163.0% | +244.12ms | 0.4% → 2.5% |  21.0ms → 265.1ms | 96 → 97 |    0.2ms → 2.7ms |   6.1ms → 47.9ms | `Reaching safepoint`                    |
|  +203.4% | +208.93ms | 2.0% → 3.0% | 102.7ms → 311.6ms | 93 → 94 |    1.1ms → 3.3ms | 47.8ms → 160.8ms | `Pause Young`                           |
|  +392.6% | +105.75ms | 0.5% → 1.3% |  26.9ms → 132.7ms |       1 | 26.9ms → 132.7ms | 26.9ms → 132.7ms | `Phase 2: Compute new object addresses` |
|  +168.9% |   +0.82ms |       <0.1% |     0.5ms → 1.3ms | 96 → 97 |   5.1µs → 13.5µs |   16.3µs → 0.7ms | `Leaving safepoint`                     |
|   +24.5% |   +0.20ms |       <0.1% |     0.8ms → 1.0ms | 96 → 97 |   8.6µs → 10.6µs |            0.1ms | `Safepoint cleanup`                     |

##### Garbage collection pause

|  Change |     Delta |           % |              Time |   Count |             Mean |              Max | Span                                    |
| ------: | --------: | ----------: | ----------------: | ------: | ---------------: | ---------------: | --------------------------------------- |
| +343.7% | +341.76ms | 2.0% → 4.2% |  99.4ms → 441.2ms |       1 | 99.4ms → 441.2ms | 99.4ms → 441.2ms | `Pause Full`                            |
| +828.5% | +252.87ms | 0.6% → 2.7% |  30.5ms → 283.4ms |       1 | 30.5ms → 283.4ms | 30.5ms → 283.4ms | `Phase 1: Mark live objects`            |
| +203.4% | +208.93ms | 2.0% → 3.0% | 102.7ms → 311.6ms | 93 → 94 |    1.1ms → 3.3ms | 47.8ms → 160.8ms | `Pause Young`                           |
| +392.6% | +105.75ms | 0.5% → 1.3% |  26.9ms → 132.7ms |       1 | 26.9ms → 132.7ms | 26.9ms → 132.7ms | `Phase 2: Compute new object addresses` |

##### Other

|   Change |     Delta |           % |              Time |   Count |           Mean |              Max | Span                 |
| -------: | --------: | ----------: | ----------------: | ------: | -------------: | ---------------: | -------------------- |
|  +352.5% | +800.53ms | 4.5% → 9.8% |   227.1ms → 1.03s | 96 → 97 | 2.4ms → 10.6ms | 99.5ms → 441.3ms | `Safepoint`          |
|  +271.2% | +555.39ms | 4.0% → 7.2% | 204.8ms → 760.2ms | 96 → 97 |  2.1ms → 7.8ms | 99.5ms → 441.3ms | `At safepoint`       |
| +1163.0% | +244.12ms | 0.4% → 2.5% |  21.0ms → 265.1ms | 96 → 97 |  0.2ms → 2.7ms |   6.1ms → 47.9ms | `Reaching safepoint` |
|  +168.9% |   +0.82ms |       <0.1% |     0.5ms → 1.3ms | 96 → 97 | 5.1µs → 13.5µs |   16.3µs → 0.7ms | `Leaving safepoint`  |
|   +24.5% |   +0.20ms |       <0.1% |     0.8ms → 1.0ms | 96 → 97 | 8.6µs → 10.6µs |            0.1ms | `Safepoint cleanup`  |

#### Improvements

Thread spans with the largest decrease in time, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

##### Garbage collection pause

| Change |    Delta |           % |            Time | Count |            Mean |             Max | Span                       |
| -----: | -------: | ----------: | --------------: | ----: | --------------: | --------------: | -------------------------- |
| -66.7% | -12.58ms | 0.4% → 0.1% |  18.9ms → 6.3ms |     1 |  18.9ms → 6.3ms |  18.9ms → 6.3ms | `Phase 4: Move objects`    |
| -21.8% |  -4.86ms | 0.4% → 0.2% | 22.3ms → 17.5ms |     1 | 22.3ms → 17.5ms | 22.3ms → 17.5ms | `Phase 3: Adjust pointers` |

#### Attribute values

Attribute values with the largest change in contribution to each span's total time.

##### `Safepoint`

|  Change |     Delta |             % |              Time |   Count |             Mean |              Max | Attribute   | Value                     |
| ------: | --------: | ------------: | ----------------: | ------: | ---------------: | ---------------: | ----------- | ------------------------- |
| +360.5% | +458.87ms | 56.1% → 57.0% | 127.3ms → 586.2ms | 93 → 94 |    1.4ms → 6.2ms | 47.9ms → 160.8ms | `operation` | `GenCollectForAllocation` |
| +343.6% | +341.82ms | 43.8% → 42.9% |  99.5ms → 441.3ms |       1 | 99.5ms → 441.3ms | 99.5ms → 441.3ms | `operation` | `GenCollectFull`          |
|  -45.9% |   -0.16ms |  0.2% → <0.1% |     0.3ms → 0.2ms |       2 |    0.2ms → 0.1ms |    0.2ms → 0.1ms | `operation` | `ICBufferFull`            |

##### `Pause Full`

|  Change |     Delta |      % |             Time | Count |             Mean |              Max | Attribute | Value         |
| ------: | --------: | -----: | ---------------: | ----: | ---------------: | ---------------: | --------- | ------------- |
| +343.7% | +341.76ms | 100.0% | 99.4ms → 441.2ms |     1 | 99.4ms → 441.2ms | 99.4ms → 441.2ms | `cause`   | `System.gc()` |

##### `Pause Young`

|  Change |     Delta |      % |              Time |   Count |          Mean |              Max | Attribute | Value                |
| ------: | --------: | -----: | ----------------: | ------: | ------------: | ---------------: | --------- | -------------------- |
| +203.4% | +208.93ms | 100.0% | 102.7ms → 311.6ms | 93 → 94 | 1.1ms → 3.3ms | 47.8ms → 160.8ms | `cause`   | `Allocation Failure` |

#### Attribute amounts

Attribute amounts of each span with the largest relative change.

##### `Pause Full`

|      % |             Time | Count | Attribute         | Change |    Delta |           Total |            Mean |             Max |
| -----: | ---------------: | ----: | ----------------- | -----: | -------: | --------------: | --------------: | --------------: |
| 100.0% | 99.4ms → 441.2ms |     1 | `system CPU time` |    new | +10.00ms |    0ms → 10.0ms |    0ms → 10.0ms |    0ms → 10.0ms |
| 100.0% | 99.4ms → 441.2ms |     1 | `reclaimed`       | -90.2% |  -55 MiB |  61 MiB → 6 MiB |  61 MiB → 6 MiB |  61 MiB → 6 MiB |
| 100.0% | 99.4ms → 441.2ms |     1 | `user CPU time`   | -22.2% | -20.00ms | 90.0ms → 70.0ms | 90.0ms → 70.0ms | 90.0ms → 70.0ms |

##### `Pause Young`

|      % |              Time |   Count | Attribute         |  Change |     Delta |               Total |          Mean |             Max |
| -----: | ----------------: | ------: | ----------------- | ------: | --------: | ------------------: | ------------: | --------------: |
| 100.0% | 102.7ms → 311.6ms | 93 → 94 | `user CPU time`   | +260.0% | +130.00ms |    50.0ms → 180.0ms | 0.5ms → 1.9ms | 30.0ms → 60.0ms |
| 100.0% | 102.7ms → 311.6ms | 93 → 94 | `system CPU time` | +200.0% |  +40.00ms |     20.0ms → 60.0ms | 0.2ms → 0.6ms | 20.0ms → 10.0ms |
| 100.0% | 102.7ms → 311.6ms | 93 → 94 | `reclaimed`       |   +0.5% |   +53 MiB | 9.66 GiB → 9.71 GiB |       106 MiB |         109 MiB |

#### Parents

Parent spans with the largest change in contribution to each span's total time.

##### `At safepoint`

|  Change |     Delta |      % |              Time |   Count |          Mean |              Max | Parent      |
| ------: | --------: | -----: | ----------------: | ------: | ------------: | ---------------: | ----------- |
| +271.2% | +555.39ms | 100.0% | 204.8ms → 760.2ms | 96 → 97 | 2.1ms → 7.8ms | 99.5ms → 441.3ms | `Safepoint` |

##### `Pause Full`

|  Change |     Delta |      % |             Time | Count |             Mean |              Max | Parent         |
| ------: | --------: | -----: | ---------------: | ----: | ---------------: | ---------------: | -------------- |
| +343.7% | +341.76ms | 100.0% | 99.4ms → 441.2ms |     1 | 99.4ms → 441.2ms | 99.4ms → 441.2ms | `At safepoint` |

##### `Phase 1: Mark live objects`

|  Change |     Delta |      % |             Time | Count |             Mean |              Max | Parent       |
| ------: | --------: | -----: | ---------------: | ----: | ---------------: | ---------------: | ------------ |
| +828.5% | +252.87ms | 100.0% | 30.5ms → 283.4ms |     1 | 30.5ms → 283.4ms | 30.5ms → 283.4ms | `Pause Full` |

##### `Reaching safepoint`

|   Change |     Delta |      % |             Time |   Count |          Mean |            Max | Parent      |
| -------: | --------: | -----: | ---------------: | ------: | ------------: | -------------: | ----------- |
| +1163.0% | +244.12ms | 100.0% | 21.0ms → 265.1ms | 96 → 97 | 0.2ms → 2.7ms | 6.1ms → 47.9ms | `Safepoint` |

##### `Pause Young`

|  Change |     Delta |      % |              Time |   Count |          Mean |              Max | Parent         |
| ------: | --------: | -----: | ----------------: | ------: | ------------: | ---------------: | -------------- |
| +203.4% | +208.93ms | 100.0% | 102.7ms → 311.6ms | 93 → 94 | 1.1ms → 3.3ms | 47.8ms → 160.8ms | `At safepoint` |

##### `Phase 2: Compute new object addresses`

|  Change |     Delta |      % |             Time | Count |             Mean |              Max | Parent       |
| ------: | --------: | -----: | ---------------: | ----: | ---------------: | ---------------: | ------------ |
| +392.6% | +105.75ms | 100.0% | 26.9ms → 132.7ms |     1 | 26.9ms → 132.7ms | 26.9ms → 132.7ms | `Pause Full` |

##### `Leaving safepoint`

|  Change |   Delta |      % |          Time |   Count |           Mean |            Max | Parent      |
| ------: | ------: | -----: | ------------: | ------: | -------------: | -------------: | ----------- |
| +168.9% | +0.82ms | 100.0% | 0.5ms → 1.3ms | 96 → 97 | 5.1µs → 13.5µs | 16.3µs → 0.7ms | `Safepoint` |

##### `Safepoint cleanup`

| Change |   Delta |      % |          Time |   Count |           Mean |   Max | Parent      |
| -----: | ------: | -----: | ------------: | ------: | -------------: | ----: | ----------- |
| +24.5% | +0.20ms | 100.0% | 0.8ms → 1.0ms | 96 → 97 | 8.6µs → 10.6µs | 0.1ms | `Safepoint` |

##### `Phase 4: Move objects`

| Change |    Delta |      % |           Time | Count |           Mean |            Max | Parent       |
| -----: | -------: | -----: | -------------: | ----: | -------------: | -------------: | ------------ |
| -66.7% | -12.58ms | 100.0% | 18.9ms → 6.3ms |     1 | 18.9ms → 6.3ms | 18.9ms → 6.3ms | `Pause Full` |

##### `Phase 3: Adjust pointers`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Parent       |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ------------ |
| -21.8% | -4.86ms | 100.0% | 22.3ms → 17.5ms |     1 | 22.3ms → 17.5ms | 22.3ms → 17.5ms | `Pause Full` |

#### Children

Child spans with the largest change in contribution to each span's total time.

##### `Safepoint`

|   Change |     Delta |             % |              Time |   Count |           Mean |              Max | Child                |
| -------: | --------: | ------------: | ----------------: | ------: | -------------: | ---------------: | -------------------- |
|  +271.2% | +555.39ms | 90.2% → 74.0% | 204.8ms → 760.2ms | 96 → 97 |  2.1ms → 7.8ms | 99.5ms → 441.3ms | `At safepoint`       |
| +1163.0% | +244.12ms |  9.2% → 25.8% |  21.0ms → 265.1ms | 96 → 97 |  0.2ms → 2.7ms |   6.1ms → 47.9ms | `Reaching safepoint` |
|  +168.9% |   +0.82ms |   0.2% → 0.1% |     0.5ms → 1.3ms | 96 → 97 | 5.1µs → 13.5µs |   16.3µs → 0.7ms | `Leaving safepoint`  |
|   +24.5% |   +0.20ms |   0.4% → 0.1% |     0.8ms → 1.0ms | 96 → 97 | 8.6µs → 10.6µs |            0.1ms | `Safepoint cleanup`  |

##### `At safepoint`

|  Change |     Delta |             % |              Time |   Count |             Mean |              Max | Child         |
| ------: | --------: | ------------: | ----------------: | ------: | ---------------: | ---------------: | ------------- |
| +343.7% | +341.76ms | 48.5% → 58.0% |  99.4ms → 441.2ms |       1 | 99.4ms → 441.2ms | 99.4ms → 441.2ms | `Pause Full`  |
| +203.4% | +208.93ms | 50.1% → 41.0% | 102.7ms → 311.6ms | 93 → 94 |    1.1ms → 3.3ms | 47.8ms → 160.8ms | `Pause Young` |

##### `Pause Full`

|  Change |     Delta |             % |             Time | Count |             Mean |              Max | Child                                   |
| ------: | --------: | ------------: | ---------------: | ----: | ---------------: | ---------------: | --------------------------------------- |
| +828.5% | +252.87ms | 30.7% → 64.2% | 30.5ms → 283.4ms |     1 | 30.5ms → 283.4ms | 30.5ms → 283.4ms | `Phase 1: Mark live objects`            |
| +392.6% | +105.75ms | 27.1% → 30.1% | 26.9ms → 132.7ms |     1 | 26.9ms → 132.7ms | 26.9ms → 132.7ms | `Phase 2: Compute new object addresses` |
|  -66.7% |  -12.58ms |  19.0% → 1.4% |   18.9ms → 6.3ms |     1 |   18.9ms → 6.3ms |   18.9ms → 6.3ms | `Phase 4: Move objects`                 |
|  -21.8% |   -4.86ms |  22.4% → 4.0% |  22.3ms → 17.5ms |     1 |  22.3ms → 17.5ms |  22.3ms → 17.5ms | `Phase 3: Adjust pointers`              |

### Count

#### Regressions

Thread spans with the largest increase in occurrences recorded. Categories account for at least 1.0% of self time on the base or the current side.

| Change | Delta |     % |   Count | Span                 |
| -----: | ----: | ----: | ------: | -------------------- |
|  +1.0% |    +1 | 16.6% | 96 → 97 | `Safepoint`          |
|  +1.0% |    +1 | 16.6% | 96 → 97 | `Reaching safepoint` |
|  +1.0% |    +1 | 16.6% | 96 → 97 | `Safepoint cleanup`  |
|  +1.0% |    +1 | 16.6% | 96 → 97 | `At safepoint`       |
|  +1.0% |    +1 | 16.6% | 96 → 97 | `Leaving safepoint`  |
|  +1.1% |    +1 | 16.1% | 93 → 94 | `Pause Young`        |

##### Garbage collection pause

| Change | Delta |     % |   Count | Span          |
| -----: | ----: | ----: | ------: | ------------- |
|  +1.1% |    +1 | 16.1% | 93 → 94 | `Pause Young` |

##### Other

| Change | Delta |     % |   Count | Span                 |
| -----: | ----: | ----: | ------: | -------------------- |
|  +1.0% |    +1 | 16.6% | 96 → 97 | `Safepoint`          |
|  +1.0% |    +1 | 16.6% | 96 → 97 | `Reaching safepoint` |
|  +1.0% |    +1 | 16.6% | 96 → 97 | `Safepoint cleanup`  |
|  +1.0% |    +1 | 16.6% | 96 → 97 | `At safepoint`       |
|  +1.0% |    +1 | 16.6% | 96 → 97 | `Leaving safepoint`  |

## Gauges

Gauges with the largest relative change in their last reading. Means are weighted by how long each level lasted.

| Gauge                             | Change |    Delta | Readings |                                     Min |                Mean |                                   Max |               First |                Last | Trend                                         |
| --------------------------------- | -----: | -------: | -------: | --------------------------------------: | ------------------: | ------------------------------------: | ------------------: | ------------------: | --------------------------------------------- |
| `Metaspace used after collection` |  +6.4% | +762 KiB |  94 → 95 | 8.61 MiB at 690.0ms → 12.2 MiB at 2.49s | 11.4 MiB → 12.4 MiB | 11.7 MiB at 4.16s → 12.4 MiB at 9.07s | 8.61 MiB → 12.2 MiB | 11.7 MiB → 12.4 MiB | `··▁▁▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇ → ····████████████████` |
| `Heap used after collection`      |  +1.2% |   +1 MiB |  94 → 95 |     36 MiB at 690.0ms → 33 MiB at 2.49s | 82.4 MiB → 82.5 MiB |     85 MiB at 1.16s → 86 MiB at 8.65s |     36 MiB → 33 MiB |     83 MiB → 84 MiB | `··▁▇████████████████ → ····▁▇██████████████` |
| `Heap used before collection`     |  -1.0% |   -2 MiB |  94 → 95 |    107 MiB at 642.2ms → 89 MiB at 2.73s |   184 MiB → 179 MiB |   192 MiB at 1.23s → 192 MiB at 3.93s |             107 MiB |   192 MiB → 190 MiB | `··▅▅████████████████ → ····▄▁██████████████` |
| `Heap capacity after collection`  |   0.0% |      0 B |  94 → 95 |   386 MiB at 690.0ms → 386 MiB at 2.49s |             386 MiB | 386 MiB at 690.0ms → 386 MiB at 2.49s |             386 MiB |             386 MiB | `··▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄ → ····▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄` |
