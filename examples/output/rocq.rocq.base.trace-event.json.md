# Trace

Recorded 10,338 events over 1.02s.

| Category    |     % |    Time | Count |
| ----------- | ----: | ------: | ----: |
| Compilation | 95.4% | 973.0ms | 9,630 |
| Parsing     |  4.6% |  46.6ms |   708 |

## Threads

Threads with the most time in spans.

|      % |  Time |  Count | Thread      |
| -----: | ----: | -----: | ----------- |
| 100.0% | 1.02s | 10,338 | `(unnamed)` |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|     % |    Time | Count |   Mean |    Max | Span                           |
| ----: | ------: | ----: | -----: | -----: | ------------------------------ |
| 46.2% | 470.9ms |   451 |  1.0ms | 56.5ms | `Proofview.apply`              |
| 10.5% | 106.6ms |   635 |  0.2ms | 43.4ms | `interp`                       |
|  9.0% |  91.4ms |     1 | 91.4ms | 91.4ms | `process`                      |
|  7.5% |  76.2ms |   635 |  0.1ms | 54.4ms | `synterp`                      |
|  4.9% |  49.8ms |   707 |  0.1ms |  0.6ms | `command`                      |
|  4.6% |  46.6ms |   708 |  0.1ms |  0.7ms | `parse_command`                |
|  4.2% |  43.0ms | 2,845 | 15.1µs |  1.8ms | `pretyping`                    |
|  2.5% |  25.5ms |   854 | 29.8µs |  0.4ms | `unfreeze_full_state`          |
|  2.2% |  22.1ms |   935 | 23.7µs |  1.3ms | `kernel`                       |
|  1.9% |  19.2ms |   967 | 19.9µs |  0.5ms | `intern`                       |
|  1.3% |  13.5ms |    72 |  0.2ms |  0.5ms | `interp-delayed-qed`           |
|  1.1% |  11.6ms |   192 |  0.1ms |  0.5ms | `Typeops.execute`              |
|  1.0% |  10.2ms |   228 | 44.8µs |  0.5ms | `Constr.hcons`                 |
|  0.9% |   8.9ms |   192 | 46.3µs |  0.4ms | `HConstr.of_constr`            |
|  0.6% |   6.5ms |     1 |  6.5ms |  6.5ms | `init`                         |
|  0.6% |   5.6ms |   144 | 39.0µs |  0.3ms | `close_proof`                  |
|  0.4% |   4.1ms |   426 |  9.6µs |  0.2ms | `sort_and_universes_of_constr` |
|  0.4% |   3.6ms |   192 | 18.8µs |  0.3ms | `check-wf-univs`               |
|  0.2% |   2.4ms |    94 | 25.0µs |  0.2ms | `vm_compile`                   |
|  0.1% |   1.0ms |    12 |  0.1ms |  0.2ms | `vm_conv`                      |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % |    Time | Count |   Mean |    Max | Span                           |
| ----: | ------: | ----: | -----: | -----: | ------------------------------ |
| 46.2% | 470.9ms |   451 |  1.0ms | 56.5ms | `Proofview.apply`              |
| 10.5% | 106.6ms |   635 |  0.2ms | 43.4ms | `interp`                       |
|  9.0% |  91.4ms |     1 | 91.4ms | 91.4ms | `process`                      |
|  7.5% |  76.2ms |   635 |  0.1ms | 54.4ms | `synterp`                      |
|  4.9% |  49.8ms |   707 |  0.1ms |  0.6ms | `command`                      |
|  4.2% |  43.0ms | 2,845 | 15.1µs |  1.8ms | `pretyping`                    |
|  2.5% |  25.5ms |   854 | 29.8µs |  0.4ms | `unfreeze_full_state`          |
|  2.2% |  22.1ms |   935 | 23.7µs |  1.3ms | `kernel`                       |
|  1.9% |  19.2ms |   967 | 19.9µs |  0.5ms | `intern`                       |
|  1.3% |  13.5ms |    72 |  0.2ms |  0.5ms | `interp-delayed-qed`           |
|  1.1% |  11.6ms |   192 |  0.1ms |  0.5ms | `Typeops.execute`              |
|  1.0% |  10.2ms |   228 | 44.8µs |  0.5ms | `Constr.hcons`                 |
|  0.9% |   8.9ms |   192 | 46.3µs |  0.4ms | `HConstr.of_constr`            |
|  0.6% |   6.5ms |     1 |  6.5ms |  6.5ms | `init`                         |
|  0.6% |   5.6ms |   144 | 39.0µs |  0.3ms | `close_proof`                  |
|  0.4% |   4.1ms |   426 |  9.6µs |  0.2ms | `sort_and_universes_of_constr` |
|  0.4% |   3.6ms |   192 | 18.8µs |  0.3ms | `check-wf-univs`               |
|  0.2% |   2.4ms |    94 | 25.0µs |  0.2ms | `vm_compile`                   |
|  0.1% |   1.0ms |    12 |  0.1ms |  0.2ms | `vm_conv`                      |
|  0.1% |   0.6ms |    25 | 24.8µs | 34.0µs | `typeclass search`             |

##### Parsing

|    % |   Time | Count |  Mean |   Max | Span            |
| ---: | -----: | ----: | ----: | ----: | --------------- |
| 4.6% | 46.6ms |   708 | 0.1ms | 0.7ms | `parse_command` |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `Proofview.apply`

|     % |    Time | Count |  Mean |    Max | Parent             |
| ----: | ------: | ----: | ----: | -----: | ------------------ |
| 78.1% | 367.7ms |   408 | 0.9ms | 56.5ms | `interp`           |
| 21.6% | 101.6ms |    25 | 4.1ms | 55.6ms | `typeclass search` |
|  0.3% |   1.3ms |    17 | 0.1ms |  0.2ms | `Proofview.apply`  |
| <0.1% |   0.2ms |     1 | 0.2ms |  0.2ms | `pretyping`        |

##### `interp`

|      % |    Time | Count |  Mean |    Max | Parent    |
| -----: | ------: | ----: | ----: | -----: | --------- |
| 100.0% | 106.6ms |   635 | 0.2ms | 43.4ms | `command` |

##### `synterp`

|      % |   Time | Count |  Mean |    Max | Parent    |
| -----: | -----: | ----: | ----: | -----: | --------- |
| 100.0% | 76.2ms |   635 | 0.1ms | 54.4ms | `command` |

##### `command`

|      % |   Time | Count |  Mean |   Max | Parent    |
| -----: | -----: | ----: | ----: | ----: | --------- |
| 100.0% | 49.8ms |   707 | 0.1ms | 0.6ms | `process` |

##### `parse_command`

|      % |   Time | Count |  Mean |   Max | Parent    |
| -----: | -----: | ----: | ----: | ----: | --------- |
| 100.0% | 46.6ms |   708 | 0.1ms | 0.7ms | `process` |

##### `pretyping`

|     % |   Time | Count |   Mean |   Max | Parent            |
| ----: | -----: | ----: | -----: | ----: | ----------------- |
| 86.0% | 37.0ms | 2,703 | 13.7µs | 1.8ms | `Proofview.apply` |
| 14.0% |  6.0ms |   142 | 42.5µs | 0.2ms | `interp`          |

##### `unfreeze_full_state`

|     % |   Time | Count |   Mean |    Max | Parent    |
| ----: | -----: | ----: | -----: | -----: | --------- |
| 99.7% | 25.4ms |   851 | 29.9µs |  0.4ms | `command` |
|  0.3% |  0.1ms |     3 | 22.3µs | 28.0µs | `process` |

##### `kernel`

|     % |   Time | Count |   Mean |   Max | Parent                |
| ----: | -----: | ----: | -----: | ----: | --------------------- |
| 52.4% | 11.6ms |   189 |  0.1ms | 1.3ms | `interp`              |
| 27.5% |  6.1ms |   284 | 21.4µs | 0.3ms | `interp-delayed-qed`  |
| 13.7% |  3.0ms |   432 |  7.0µs | 0.2ms | `unfreeze_full_state` |
|  6.3% |  1.4ms |    30 | 46.8µs | 0.6ms | `process`             |

##### `intern`

|     % |   Time | Count |   Mean |    Max | Parent            |
| ----: | -----: | ----: | -----: | -----: | ----------------- |
| 69.1% | 13.3ms |   828 | 16.0µs |  0.5ms | `Proofview.apply` |
| 30.7% |  5.9ms |   135 | 43.7µs |  0.2ms | `interp`          |
|  0.2% | 33.0µs |     4 |  8.3µs | 13.0µs | `intern`          |

##### `interp-delayed-qed`

|      % |   Time | Count |  Mean |   Max | Parent    |
| -----: | -----: | ----: | ----: | ----: | --------- |
| 100.0% | 13.5ms |    72 | 0.2ms | 0.5ms | `command` |

##### `Typeops.execute`

|     % |  Time | Count |   Mean |    Max | Parent               |
| ----: | ----: | ----: | -----: | -----: | -------------------- |
| 73.2% | 8.5ms |    68 |  0.1ms |  0.5ms | `interp-delayed-qed` |
| 24.0% | 2.8ms |   110 | 25.3µs |  0.5ms | `kernel`             |
|  2.8% | 0.3ms |    14 | 23.1µs | 38.0µs | `interp`             |

##### `Constr.hcons`

|     % |  Time | Count |   Mean |    Max | Parent               |
| ----: | ----: | ----: | -----: | -----: | -------------------- |
| 64.6% | 6.6ms |    68 |  0.1ms |  0.5ms | `interp-delayed-qed` |
| 31.4% | 3.2ms |   140 | 22.9µs |  0.5ms | `kernel`             |
|  4.0% | 0.4ms |    20 | 20.5µs | 26.0µs | `interp`             |

##### `HConstr.of_constr`

|     % |  Time | Count |   Mean |    Max | Parent               |
| ----: | ----: | ----: | -----: | -----: | -------------------- |
| 60.2% | 5.4ms |    68 |  0.1ms |  0.3ms | `interp-delayed-qed` |
| 35.3% | 3.1ms |   110 | 28.5µs |  0.4ms | `kernel`             |
|  4.5% | 0.4ms |    14 | 28.5µs | 40.0µs | `interp`             |

##### `init`

|      % |  Time | Count |  Mean |   Max | Parent    |
| -----: | ----: | ----: | ----: | ----: | --------- |
| 100.0% | 6.5ms |     1 | 6.5ms | 6.5ms | `process` |

##### `close_proof`

|     % |  Time | Count |   Mean |    Max | Parent        |
| ----: | ----: | ----: | -----: | -----: | ------------- |
| 78.9% | 4.4ms |    72 |  0.1ms |  0.3ms | `close_proof` |
| 21.1% | 1.2ms |    72 | 16.4µs | 48.0µs | `command`     |

##### `sort_and_universes_of_constr`

|     % |  Time | Count |   Mean |    Max | Parent               |
| ----: | ----: | ----: | -----: | -----: | -------------------- |
| 40.7% | 1.7ms |   192 |  8.6µs | 33.0µs | `check-wf-univs`     |
| 36.3% | 1.5ms |   144 | 10.3µs | 36.0µs | `interp-delayed-qed` |
| 23.0% | 0.9ms |    90 | 10.4µs |  0.2ms | `interp`             |

##### `check-wf-univs`

|     % |  Time | Count |   Mean |    Max | Parent               |
| ----: | ----: | ----: | -----: | -----: | -------------------- |
| 61.6% | 2.2ms |   110 | 20.3µs |  0.3ms | `kernel`             |
| 32.2% | 1.2ms |    68 | 17.2µs |  0.1ms | `interp-delayed-qed` |
|  6.1% | 0.2ms |    14 | 15.8µs | 18.0µs | `interp`             |

##### `vm_compile`

|     % |  Time | Count |   Mean |    Max | Parent            |
| ----: | ----: | ----: | -----: | -----: | ----------------- |
| 31.6% | 0.7ms |    24 | 31.0µs |  0.1ms | `Proofview.apply` |
| 28.3% | 0.7ms |    38 | 17.5µs |  0.1ms | `vm_conv`         |
| 22.1% | 0.5ms |    10 |  0.1ms |  0.2ms | `kernel`          |
| 10.1% | 0.2ms |    14 | 16.9µs | 25.0µs | `interp`          |
|  7.9% | 0.2ms |     8 | 23.3µs |  0.1ms | `pretyping`       |

##### `vm_conv`

|      % |  Time | Count |  Mean |   Max | Parent            |
| -----: | ----: | ----: | ----: | ----: | ----------------- |
| 100.0% | 1.0ms |    12 | 0.1ms | 0.2ms | `Typeops.execute` |

##### `typeclass search`

|      % |  Time | Count |   Mean |    Max | Parent            |
| -----: | ----: | ----: | -----: | -----: | ----------------- |
| 100.0% | 0.6ms |    25 | 24.8µs | 34.0µs | `Proofview.apply` |

### Total time

Thread spans with the most time, including child spans.

|      % |    Time | Count |   Mean |     Max | Span                           |
| -----: | ------: | ----: | -----: | ------: | ------------------------------ |
| 100.0% |   1.02s |     1 |  1.02s |   1.02s | `process`                      |
|  85.7% | 873.6ms |   707 |  1.2ms | 104.2ms | `command`                      |
|  64.5% | 658.0ms |   635 |  1.0ms |  58.8ms | `interp`                       |
|  51.3% | 522.8ms |   451 |  1.2ms |  58.8ms | `Proofview.apply`              |
|  10.6% | 108.5ms |    25 |  4.3ms |  58.3ms | `typeclass search`             |
|   7.5% |  76.2ms |   635 |  0.1ms |  54.4ms | `synterp`                      |
|   5.4% |  55.6ms |    72 |  0.8ms |   2.1ms | `interp-delayed-qed`           |
|   4.6% |  46.6ms |   708 |  0.1ms |   0.7ms | `parse_command`                |
|   4.3% |  43.4ms | 2,845 | 15.3µs |   1.8ms | `pretyping`                    |
|   3.4% |  34.8ms |   935 | 37.3µs |   1.8ms | `kernel`                       |
|   2.8% |  28.5ms |   854 | 33.4µs |   0.4ms | `unfreeze_full_state`          |
|   1.9% |  19.2ms |   967 | 19.9µs |   0.5ms | `intern`                       |
|   1.3% |  13.3ms |   192 |  0.1ms |   1.0ms | `Typeops.execute`              |
|   1.0% |  10.2ms |   228 | 44.8µs |   0.5ms | `Constr.hcons`                 |
|   0.9% |   8.9ms |   192 | 46.3µs |   0.4ms | `HConstr.of_constr`            |
|   0.6% |   6.5ms |     1 |  6.5ms |   6.5ms | `init`                         |
|   0.6% |   5.6ms |   144 | 39.0µs |   0.4ms | `close_proof`                  |
|   0.5% |   5.3ms |   192 | 27.5µs |   0.3ms | `check-wf-univs`               |
|   0.4% |   4.1ms |   426 |  9.6µs |   0.2ms | `sort_and_universes_of_constr` |
|   0.2% |   2.4ms |    94 | 25.0µs |   0.2ms | `vm_compile`                   |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|      % |    Time | Count |   Mean |     Max | Span                           |
| -----: | ------: | ----: | -----: | ------: | ------------------------------ |
| 100.0% |   1.02s |     1 |  1.02s |   1.02s | `process`                      |
|  85.7% | 873.6ms |   707 |  1.2ms | 104.2ms | `command`                      |
|  64.5% | 658.0ms |   635 |  1.0ms |  58.8ms | `interp`                       |
|  51.3% | 522.8ms |   451 |  1.2ms |  58.8ms | `Proofview.apply`              |
|  10.6% | 108.5ms |    25 |  4.3ms |  58.3ms | `typeclass search`             |
|   7.5% |  76.2ms |   635 |  0.1ms |  54.4ms | `synterp`                      |
|   5.4% |  55.6ms |    72 |  0.8ms |   2.1ms | `interp-delayed-qed`           |
|   4.3% |  43.4ms | 2,845 | 15.3µs |   1.8ms | `pretyping`                    |
|   3.4% |  34.8ms |   935 | 37.3µs |   1.8ms | `kernel`                       |
|   2.8% |  28.5ms |   854 | 33.4µs |   0.4ms | `unfreeze_full_state`          |
|   1.9% |  19.2ms |   967 | 19.9µs |   0.5ms | `intern`                       |
|   1.3% |  13.3ms |   192 |  0.1ms |   1.0ms | `Typeops.execute`              |
|   1.0% |  10.2ms |   228 | 44.8µs |   0.5ms | `Constr.hcons`                 |
|   0.9% |   8.9ms |   192 | 46.3µs |   0.4ms | `HConstr.of_constr`            |
|   0.6% |   6.5ms |     1 |  6.5ms |   6.5ms | `init`                         |
|   0.6% |   5.6ms |   144 | 39.0µs |   0.4ms | `close_proof`                  |
|   0.5% |   5.3ms |   192 | 27.5µs |   0.3ms | `check-wf-univs`               |
|   0.4% |   4.1ms |   426 |  9.6µs |   0.2ms | `sort_and_universes_of_constr` |
|   0.2% |   2.4ms |    94 | 25.0µs |   0.2ms | `vm_compile`                   |
|   0.2% |   1.7ms |    12 |  0.1ms |   0.3ms | `vm_conv`                      |

##### Parsing

|    % |   Time | Count |  Mean |   Max | Span            |
| ---: | -----: | ----: | ----: | ----: | --------------- |
| 4.6% | 46.6ms |   708 | 0.1ms | 0.7ms | `parse_command` |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `process`

|      % |  Time | Count |  Mean |   Max | Attribute | Value          |
| -----: | ----: | ----: | ----: | ----: | --------- | -------------- |
| 100.0% | 1.02s |     1 | 1.02s | 1.02s | `fname`   | `profile.json` |

##### `command`

|     % |    Time | Count |    Mean |     Max | Attribute | Value                               |
| ----: | ------: | ----: | ------: | ------: | --------- | ----------------------------------- |
| 13.1% | 114.9ms |     2 |  57.4ms | 104.2ms | `cmd`     | `From~Stdlib~Require~Import~ZAr...` |
|  8.4% |  73.0ms |    68 |   1.1ms |   2.5ms | `cmd`     | `Qed.`                              |
|  6.8% |  59.4ms |     2 |  29.7ms |  58.9ms | `cmd`     | `rewrite~<-~H;~apply~Zgcd_is_gcd.`  |
|  6.7% |  58.7ms |     6 |   9.8ms |  56.7ms | `cmd`     | `constructor;~auto~with~zarith.`    |
|  4.5% |  39.3ms |     1 |  39.3ms |  39.3ms | `cmd`     | `intros~b~d~q~r;~destruct~1~as~...` |
| 11.9% | 104.2ms |     1 | 104.2ms | 104.2ms | `line`    | `13`                                |
|  6.8% |  59.2ms |     2 |  29.6ms |  58.9ms | `line`    | `412`                               |
|  6.5% |  57.1ms |     2 |  28.5ms |  56.7ms | `line`    | `392`                               |
|  4.5% |  39.3ms |     1 |  39.3ms |  39.3ms | `line`    | `311`                               |
|  3.6% |  31.4ms |     2 |  15.7ms |  31.3ms | `line`    | `513`                               |

#### Attribute amounts

Attribute amounts with the largest contribution to each span's total time.

##### `process`

|      % |  Time | Count | Attribute       |       Total |        Mean |         Max |
| -----: | ----: | ----: | --------------- | ----------: | ----------: | ----------: |
| 100.0% | 1.02s |     1 | `major_collect` |           2 |           2 |           2 |
| 100.0% | 1.02s |     1 | `major_words`   |  14,400,000 |  14,400,000 |  14,400,000 |
| 100.0% | 1.02s |     1 | `minor_collect` |          13 |          13 |          13 |
| 100.0% | 1.02s |     1 | `minor_words`   | 320,000,000 | 320,000,000 | 320,000,000 |

##### `command`

|      % |    Time | Count | Attribute       |       Total |        Mean |        Max |
| -----: | ------: | ----: | --------------- | ----------: | ----------: | ---------: |
| 100.0% | 873.6ms |   707 | `major_collect` |           2 |       0.003 |          1 |
| 100.0% | 873.6ms |   707 | `major_words`   |  10,193,354 |  14,417.757 |  7,970,000 |
| 100.0% | 873.6ms |   707 | `minor_collect` |           9 |       0.013 |          1 |
| 100.0% | 873.6ms |   707 | `minor_words`   | 295,737,600 | 418,299.293 | 35,800,000 |

##### `interp`

|      % |    Time | Count | Attribute       |       Total |        Mean |        Max |
| -----: | ------: | ----: | --------------- | ----------: | ----------: | ---------: |
| 100.0% | 658.0ms |   635 | `major_collect` |           1 |       0.002 |          1 |
| 100.0% | 658.0ms |   635 | `major_words`   |     853,704 |   1,344.416 |    200,000 |
| 100.0% | 658.0ms |   635 | `minor_collect` |           8 |       0.013 |          1 |
| 100.0% | 658.0ms |   635 | `minor_words`   | 257,727,270 | 405,869.717 | 35,700,000 |

##### `Proofview.apply`

|      % |    Time | Count | Attribute       |       Total |        Mean |        Max |
| -----: | ------: | ----: | --------------- | ----------: | ----------: | ---------: |
| 100.0% | 522.8ms |   451 | `major_collect` |           1 |       0.002 |          1 |
| 100.0% | 522.8ms |   451 | `major_words`   |     850,590 |   1,886.009 |    200,000 |
| 100.0% | 522.8ms |   451 | `minor_collect` |           8 |       0.018 |          1 |
| 100.0% | 522.8ms |   451 | `minor_words`   | 226,895,897 | 503,095.115 | 35,700,000 |

##### `typeclass search`

|      % |    Time | Count | Attribute       |      Total |      Mean |       Max |
| -----: | ------: | ----: | --------------- | ---------: | --------: | --------: |
| 100.0% | 108.5ms |    25 | `major_collect` |          0 |         0 |         0 |
| 100.0% | 108.5ms |    25 | `major_words`   |         30 |       1.2 |        10 |
| 100.0% | 108.5ms |    25 | `minor_collect` |          0 |         0 |         0 |
| 100.0% | 108.5ms |    25 | `minor_words`   | 28,188,300 | 1,127,532 | 9,040,000 |

##### `synterp`

|      % |   Time | Count | Attribute       |     Total |       Mean |       Max |
| -----: | -----: | ----: | --------------- | --------: | ---------: | --------: |
| 100.0% | 76.2ms |   635 | `major_collect` |         1 |      0.002 |         1 |
| 100.0% | 76.2ms |   635 | `major_words`   | 9,299,450 | 14,644.803 | 7,970,000 |
| 100.0% | 76.2ms |   635 | `minor_collect` |         1 |      0.002 |         1 |
| 100.0% | 76.2ms |   635 | `minor_words`   | 1,143,160 |  1,800.252 |   630,000 |

##### `interp-delayed-qed`

|      % |   Time | Count | Attribute       |      Total |        Mean |     Max |
| -----: | -----: | ----: | --------------- | ---------: | ----------: | ------: |
| 100.0% | 55.6ms |    72 | `major_collect` |          0 |           0 |       0 |
| 100.0% | 55.6ms |    72 | `major_words`   |     40,200 |     558.333 |   4,790 |
| 100.0% | 55.6ms |    72 | `minor_collect` |          0 |           0 |       0 |
| 100.0% | 55.6ms |    72 | `minor_words`   | 15,369,000 | 213,458.333 | 606,000 |

##### `parse_command`

|      % |   Time | Count | Attribute       |     Total |       Mean |    Max |
| -----: | -----: | ----: | --------------- | --------: | ---------: | -----: |
| 100.0% | 46.6ms |   708 | `major_collect` |         0 |          0 |      0 |
| 100.0% | 46.6ms |   708 | `major_words`   |    16,050 |     22.669 |  8,190 |
| 100.0% | 46.6ms |   708 | `minor_collect` |         0 |          0 |      0 |
| 100.0% | 46.6ms |   708 | `minor_words`   | 7,378,675 | 10,421.857 | 76,800 |

##### `pretyping`

|      % |   Time | Count | Attribute       |     Total |      Mean |     Max |
| -----: | -----: | ----: | --------------- | --------: | --------: | ------: |
| 100.0% | 43.4ms | 2,845 | `major_collect` |         0 |         0 |       0 |
| 100.0% | 43.4ms | 2,845 | `major_words`   |    20,052 |     7.048 |  19,300 |
| 100.0% | 43.4ms | 2,845 | `minor_collect` |         0 |         0 |       0 |
| 100.0% | 43.4ms | 2,845 | `minor_words`   | 6,201,084 | 2,179.643 | 124,000 |

##### `kernel`

|      % |   Time | Count | Attribute       |     Total |      Mean |     Max |
| -----: | -----: | ----: | --------------- | --------: | --------: | ------: |
| 100.0% | 34.8ms |   935 | `major_collect` |         0 |         0 |       0 |
| 100.0% | 34.8ms |   935 | `major_words`   |    12,018 |    12.853 |   4,790 |
| 100.0% | 34.8ms |   935 | `minor_collect` |         0 |         0 |       0 |
| 100.0% | 34.8ms |   935 | `minor_words`   | 7,851,222 | 8,397.029 | 567,000 |

##### `unfreeze_full_state`

|      % |   Time | Count | Attribute       |     Total |      Mean |    Max |
| -----: | -----: | ----: | --------------- | --------: | --------: | -----: |
| 100.0% | 28.5ms |   854 | `major_collect` |         0 |         0 |      0 |
| 100.0% | 28.5ms |   854 | `major_words`   |         0 |         0 |      0 |
| 100.0% | 28.5ms |   854 | `minor_collect` |         0 |         0 |      0 |
| 100.0% | 28.5ms |   854 | `minor_words`   | 3,545,092 | 4,151.162 | 34,000 |

##### `intern`

|      % |   Time | Count | Attribute       |     Total |      Mean |    Max |
| -----: | -----: | ----: | --------------- | --------: | --------: | -----: |
| 100.0% | 19.2ms |   967 | `major_collect` |         0 |         0 |      0 |
| 100.0% | 19.2ms |   967 | `major_words`   |         0 |         0 |      0 |
| 100.0% | 19.2ms |   967 | `minor_collect` |         0 |         0 |      0 |
| 100.0% | 19.2ms |   967 | `minor_words`   | 1,695,310 | 1,753.164 | 27,500 |

##### `Typeops.execute`

|      % |   Time | Count | Attribute       |     Total |       Mean |     Max |
| -----: | -----: | ----: | --------------- | --------: | ---------: | ------: |
| 100.0% | 13.3ms |   192 | `major_collect` |         0 |          0 |       0 |
| 100.0% | 13.3ms |   192 | `major_words`   |         0 |          0 |       0 |
| 100.0% | 13.3ms |   192 | `minor_collect` |         0 |          0 |       0 |
| 100.0% | 13.3ms |   192 | `minor_words`   | 5,152,773 | 26,837.359 | 315,000 |

##### `Constr.hcons`

|      % |   Time | Count | Attribute       |     Total |      Mean |    Max |
| -----: | -----: | ----: | --------------- | --------: | --------: | -----: |
| 100.0% | 10.2ms |   228 | `major_collect` |         0 |         0 |      0 |
| 100.0% | 10.2ms |   228 | `major_words`   |    35,564 |   155.982 |  2,480 |
| 100.0% | 10.2ms |   228 | `minor_collect` |         0 |         0 |      0 |
| 100.0% | 10.2ms |   228 | `minor_words`   | 1,638,276 | 7,185.421 | 97,500 |

##### `HConstr.of_constr`

|      % |  Time | Count | Attribute       |     Total |      Mean |     Max |
| -----: | ----: | ----: | --------------- | --------: | --------: | ------: |
| 100.0% | 8.9ms |   192 | `major_collect` |         0 |         0 |       0 |
| 100.0% | 8.9ms |   192 | `major_words`   |     3,766 |    19.615 |     370 |
| 100.0% | 8.9ms |   192 | `minor_collect` |         0 |         0 |       0 |
| 100.0% | 8.9ms |   192 | `minor_words`   | 1,805,892 | 9,405.688 | 114,000 |

##### `init`

|      % |  Time | Count | Attribute       |   Total |    Mean |     Max |
| -----: | ----: | ----: | --------------- | ------: | ------: | ------: |
| 100.0% | 6.5ms |     1 | `major_collect` |       0 |       0 |       0 |
| 100.0% | 6.5ms |     1 | `major_words`   | 265,000 | 265,000 | 265,000 |
| 100.0% | 6.5ms |     1 | `minor_collect` |       3 |       3 |       3 |
| 100.0% | 6.5ms |     1 | `minor_words`   | 596,000 | 596,000 | 596,000 |

##### `close_proof`

|      % |  Time | Count | Attribute       |     Total |       Mean |     Max |
| -----: | ----: | ----: | --------------- | --------: | ---------: | ------: |
| 100.0% | 5.6ms |   144 | `major_collect` |         0 |          0 |       0 |
| 100.0% | 5.6ms |   144 | `major_words`   |         0 |          0 |       0 |
| 100.0% | 5.6ms |   144 | `minor_collect` |         0 |          0 |       0 |
| 100.0% | 5.6ms |   144 | `minor_words`   | 1,650,820 | 11,464.028 | 136,000 |

##### `check-wf-univs`

|      % |  Time | Count | Attribute       |     Total |  Mean |   Max |
| -----: | ----: | ----: | --------------- | --------: | ----: | ----: |
| 100.0% | 5.3ms |   192 | `major_collect` |         0 |     0 |     0 |
| 100.0% | 5.3ms |   192 | `major_words`   |         0 |     0 |     0 |
| 100.0% | 5.3ms |   192 | `minor_collect` |         0 |     0 |     0 |
| 100.0% | 5.3ms |   192 | `minor_words`   | 1,078,080 | 5,615 | 8,880 |

##### `sort_and_universes_of_constr`

|      % |  Time | Count | Attribute       |   Total |    Mean |   Max |
| -----: | ----: | ----: | --------------- | ------: | ------: | ----: |
| 100.0% | 4.1ms |   426 | `major_collect` |       0 |       0 |     0 |
| 100.0% | 4.1ms |   426 | `major_words`   |       0 |       0 |     0 |
| 100.0% | 4.1ms |   426 | `minor_collect` |       0 |       0 |     0 |
| 100.0% | 4.1ms |   426 | `minor_words`   | 124,993 | 293.411 | 3,580 |

##### `vm_compile`

|      % |  Time | Count | Attribute       |   Total |      Mean |    Max |
| -----: | ----: | ----: | --------------- | ------: | --------: | -----: |
| 100.0% | 2.4ms |    94 | `major_collect` |       0 |         0 |      0 |
| 100.0% | 2.4ms |    94 | `major_words`   |   3,014 |    32.064 |  2,070 |
| 100.0% | 2.4ms |    94 | `minor_collect` |       0 |         0 |      0 |
| 100.0% | 2.4ms |    94 | `minor_words`   | 365,141 | 3,884.479 | 55,000 |

##### `vm_conv`

|      % |  Time | Count | Attribute       |   Total |       Mean |    Max |
| -----: | ----: | ----: | --------------- | ------: | ---------: | -----: |
| 100.0% | 1.7ms |    12 | `major_collect` |       0 |          0 |      0 |
| 100.0% | 1.7ms |    12 | `major_words`   |       0 |          0 |      0 |
| 100.0% | 1.7ms |    12 | `minor_collect` |       0 |          0 |      0 |
| 100.0% | 1.7ms |    12 | `minor_words`   | 354,100 | 29,508.333 | 64,800 |

#### Threads

Threads with the largest contribution to each span's total time.

##### `process`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 1.02s |     1 | 1.02s | 1.02s | `(unnamed)` |

##### `command`

|      % |    Time | Count |  Mean |     Max | Thread      |
| -----: | ------: | ----: | ----: | ------: | ----------- |
| 100.0% | 873.6ms |   707 | 1.2ms | 104.2ms | `(unnamed)` |

##### `interp`

|      % |    Time | Count |  Mean |    Max | Thread      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 658.0ms |   635 | 1.0ms | 58.8ms | `(unnamed)` |

##### `Proofview.apply`

|      % |    Time | Count |  Mean |    Max | Thread      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 522.8ms |   451 | 1.2ms | 58.8ms | `(unnamed)` |

##### `typeclass search`

|      % |    Time | Count |  Mean |    Max | Thread      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 108.5ms |    25 | 4.3ms | 58.3ms | `(unnamed)` |

##### `synterp`

|      % |   Time | Count |  Mean |    Max | Thread      |
| -----: | -----: | ----: | ----: | -----: | ----------- |
| 100.0% | 76.2ms |   635 | 0.1ms | 54.4ms | `(unnamed)` |

##### `interp-delayed-qed`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 55.6ms |    72 | 0.8ms | 2.1ms | `(unnamed)` |

##### `parse_command`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 46.6ms |   708 | 0.1ms | 0.7ms | `(unnamed)` |

##### `pretyping`

|      % |   Time | Count |   Mean |   Max | Thread      |
| -----: | -----: | ----: | -----: | ----: | ----------- |
| 100.0% | 43.4ms | 2,845 | 15.3µs | 1.8ms | `(unnamed)` |

##### `kernel`

|      % |   Time | Count |   Mean |   Max | Thread      |
| -----: | -----: | ----: | -----: | ----: | ----------- |
| 100.0% | 34.8ms |   935 | 37.3µs | 1.8ms | `(unnamed)` |

##### `unfreeze_full_state`

|      % |   Time | Count |   Mean |   Max | Thread      |
| -----: | -----: | ----: | -----: | ----: | ----------- |
| 100.0% | 28.5ms |   854 | 33.4µs | 0.4ms | `(unnamed)` |

##### `intern`

|      % |   Time | Count |   Mean |   Max | Thread      |
| -----: | -----: | ----: | -----: | ----: | ----------- |
| 100.0% | 19.2ms |   967 | 19.9µs | 0.5ms | `(unnamed)` |

##### `Typeops.execute`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 13.3ms |   192 | 0.1ms | 1.0ms | `(unnamed)` |

##### `Constr.hcons`

|      % |   Time | Count |   Mean |   Max | Thread      |
| -----: | -----: | ----: | -----: | ----: | ----------- |
| 100.0% | 10.2ms |   228 | 44.8µs | 0.5ms | `(unnamed)` |

##### `HConstr.of_constr`

|      % |  Time | Count |   Mean |   Max | Thread      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 8.9ms |   192 | 46.3µs | 0.4ms | `(unnamed)` |

##### `init`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 6.5ms |     1 | 6.5ms | 6.5ms | `(unnamed)` |

##### `close_proof`

|      % |  Time | Count |   Mean |   Max | Thread      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 5.6ms |   144 | 39.0µs | 0.4ms | `(unnamed)` |

##### `check-wf-univs`

|      % |  Time | Count |   Mean |   Max | Thread      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 5.3ms |   192 | 27.5µs | 0.3ms | `(unnamed)` |

##### `sort_and_universes_of_constr`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 4.1ms |   426 | 9.6µs | 0.2ms | `(unnamed)` |

##### `vm_compile`

|      % |  Time | Count |   Mean |   Max | Thread      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 2.4ms |    94 | 25.0µs | 0.2ms | `(unnamed)` |

##### `vm_conv`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 1.7ms |    12 | 0.1ms | 0.3ms | `(unnamed)` |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `command`

|      % |    Time | Count |  Mean |     Max | Parent    |
| -----: | ------: | ----: | ----: | ------: | --------- |
| 100.0% | 873.6ms |   707 | 1.2ms | 104.2ms | `process` |

##### `interp`

|      % |    Time | Count |  Mean |    Max | Parent    |
| -----: | ------: | ----: | ----: | -----: | --------- |
| 100.0% | 658.0ms |   635 | 1.0ms | 58.8ms | `command` |

##### `Proofview.apply`

|      % |    Time | Count |  Mean |    Max | Parent             |
| -----: | ------: | ----: | ----: | -----: | ------------------ |
| 100.0% | 522.8ms |   408 | 1.3ms | 58.8ms | `interp`           |
|  20.6% | 107.9ms |    25 | 4.3ms | 58.2ms | `typeclass search` |
|   0.3% |   1.3ms |    17 | 0.1ms |  0.2ms | `Proofview.apply`  |
|  <0.1% |   0.2ms |     1 | 0.2ms |  0.2ms | `pretyping`        |

##### `typeclass search`

|      % |    Time | Count |  Mean |    Max | Parent            |
| -----: | ------: | ----: | ----: | -----: | ----------------- |
| 100.0% | 108.5ms |    25 | 4.3ms | 58.3ms | `Proofview.apply` |

##### `synterp`

|      % |   Time | Count |  Mean |    Max | Parent    |
| -----: | -----: | ----: | ----: | -----: | --------- |
| 100.0% | 76.2ms |   635 | 0.1ms | 54.4ms | `command` |

##### `interp-delayed-qed`

|      % |   Time | Count |  Mean |   Max | Parent    |
| -----: | -----: | ----: | ----: | ----: | --------- |
| 100.0% | 55.6ms |    72 | 0.8ms | 2.1ms | `command` |

##### `parse_command`

|      % |   Time | Count |  Mean |   Max | Parent    |
| -----: | -----: | ----: | ----: | ----: | --------- |
| 100.0% | 46.6ms |   708 | 0.1ms | 0.7ms | `process` |

##### `pretyping`

|     % |   Time | Count |   Mean |   Max | Parent            |
| ----: | -----: | ----: | -----: | ----: | ----------------- |
| 86.1% | 37.4ms | 2,703 | 13.8µs | 1.8ms | `Proofview.apply` |
| 13.9% |  6.0ms |   142 | 42.5µs | 0.2ms | `interp`          |

##### `kernel`

|     % |   Time | Count |   Mean |   Max | Parent                |
| ----: | -----: | ----: | -----: | ----: | --------------------- |
| 47.3% | 16.5ms |   284 |  0.1ms | 1.8ms | `interp-delayed-qed`  |
| 39.9% | 13.9ms |   189 |  0.1ms | 1.3ms | `interp`              |
|  8.7% |  3.0ms |   432 |  7.0µs | 0.2ms | `unfreeze_full_state` |
|  4.0% |  1.4ms |    30 | 46.8µs | 0.6ms | `process`             |

##### `unfreeze_full_state`

|     % |   Time | Count |   Mean |    Max | Parent    |
| ----: | -----: | ----: | -----: | -----: | --------- |
| 99.8% | 28.5ms |   851 | 33.4µs |  0.4ms | `command` |
|  0.2% |  0.1ms |     3 | 22.3µs | 28.0µs | `process` |

##### `intern`

|     % |   Time | Count |   Mean |    Max | Parent            |
| ----: | -----: | ----: | -----: | -----: | ----------------- |
| 69.3% | 13.3ms |   828 | 16.1µs |  0.5ms | `Proofview.apply` |
| 30.7% |  5.9ms |   135 | 43.7µs |  0.2ms | `interp`          |
|  0.2% | 33.0µs |     4 |  8.3µs | 13.0µs | `intern`          |

##### `Typeops.execute`

|     % |   Time | Count |   Mean |    Max | Parent               |
| ----: | -----: | ----: | -----: | -----: | -------------------- |
| 76.6% | 10.2ms |    68 |  0.1ms |  1.0ms | `interp-delayed-qed` |
| 21.0% |  2.8ms |   110 | 25.3µs |  0.5ms | `kernel`             |
|  2.4% |  0.3ms |    14 | 23.1µs | 38.0µs | `interp`             |

##### `Constr.hcons`

|     % |  Time | Count |   Mean |    Max | Parent               |
| ----: | ----: | ----: | -----: | -----: | -------------------- |
| 64.6% | 6.6ms |    68 |  0.1ms |  0.5ms | `interp-delayed-qed` |
| 31.4% | 3.2ms |   140 | 22.9µs |  0.5ms | `kernel`             |
|  4.0% | 0.4ms |    20 | 20.5µs | 26.0µs | `interp`             |

##### `HConstr.of_constr`

|     % |  Time | Count |   Mean |    Max | Parent               |
| ----: | ----: | ----: | -----: | -----: | -------------------- |
| 60.2% | 5.4ms |    68 |  0.1ms |  0.3ms | `interp-delayed-qed` |
| 35.3% | 3.1ms |   110 | 28.5µs |  0.4ms | `kernel`             |
|  4.5% | 0.4ms |    14 | 28.5µs | 40.0µs | `interp`             |

##### `init`

|      % |  Time | Count |  Mean |   Max | Parent    |
| -----: | ----: | ----: | ----: | ----: | --------- |
| 100.0% | 6.5ms |     1 | 6.5ms | 6.5ms | `process` |

##### `close_proof`

|      % |  Time | Count |  Mean |   Max | Parent        |
| -----: | ----: | ----: | ----: | ----: | ------------- |
| 100.0% | 5.6ms |    72 | 0.1ms | 0.4ms | `command`     |
|  78.9% | 4.4ms |    72 | 0.1ms | 0.3ms | `close_proof` |

##### `check-wf-univs`

|     % |  Time | Count |   Mean |    Max | Parent               |
| ----: | ----: | ----: | -----: | -----: | -------------------- |
| 57.7% | 3.0ms |   110 | 27.7µs |  0.3ms | `kernel`             |
| 36.2% | 1.9ms |    68 | 28.1µs |  0.1ms | `interp-delayed-qed` |
|  6.1% | 0.3ms |    14 | 23.1µs | 26.0µs | `interp`             |

##### `sort_and_universes_of_constr`

|     % |  Time | Count |   Mean |    Max | Parent               |
| ----: | ----: | ----: | -----: | -----: | -------------------- |
| 40.7% | 1.7ms |   192 |  8.6µs | 33.0µs | `check-wf-univs`     |
| 36.3% | 1.5ms |   144 | 10.3µs | 36.0µs | `interp-delayed-qed` |
| 23.0% | 0.9ms |    90 | 10.4µs |  0.2ms | `interp`             |

##### `vm_compile`

|     % |  Time | Count |   Mean |    Max | Parent            |
| ----: | ----: | ----: | -----: | -----: | ----------------- |
| 31.6% | 0.7ms |    24 | 31.0µs |  0.1ms | `Proofview.apply` |
| 28.3% | 0.7ms |    38 | 17.5µs |  0.1ms | `vm_conv`         |
| 22.1% | 0.5ms |    10 |  0.1ms |  0.2ms | `kernel`          |
| 10.1% | 0.2ms |    14 | 16.9µs | 25.0µs | `interp`          |
|  7.9% | 0.2ms |     8 | 23.3µs |  0.1ms | `pretyping`       |

##### `vm_conv`

|      % |  Time | Count |  Mean |   Max | Parent            |
| -----: | ----: | ----: | ----: | ----: | ----------------- |
| 100.0% | 1.7ms |    12 | 0.1ms | 0.3ms | `Typeops.execute` |

#### Children

Child spans with the largest contribution to each span's total time.

##### `process`

|     % |    Time | Count |   Mean |     Max | Child                 |
| ----: | ------: | ----: | -----: | ------: | --------------------- |
| 85.7% | 873.6ms |   707 |  1.2ms | 104.2ms | `command`             |
|  4.6% |  46.6ms |   708 |  0.1ms |   0.7ms | `parse_command`       |
|  0.6% |   6.5ms |     1 |  6.5ms |   6.5ms | `init`                |
|  0.1% |   1.4ms |    30 | 46.8µs |   0.6ms | `kernel`              |
| <0.1% |   0.1ms |     3 | 22.3µs |  28.0µs | `unfreeze_full_state` |

##### `command`

|     % |    Time | Count |   Mean |    Max | Child                 |
| ----: | ------: | ----: | -----: | -----: | --------------------- |
| 75.3% | 658.0ms |   635 |  1.0ms | 58.8ms | `interp`              |
|  8.7% |  76.2ms |   635 |  0.1ms | 54.4ms | `synterp`             |
|  6.4% |  55.6ms |    72 |  0.8ms |  2.1ms | `interp-delayed-qed`  |
|  3.3% |  28.5ms |   851 | 33.4µs |  0.4ms | `unfreeze_full_state` |
|  0.6% |   5.6ms |    72 |  0.1ms |  0.4ms | `close_proof`         |

##### `interp`

|     % |    Time | Count |   Mean |    Max | Child                          |
| ----: | ------: | ----: | -----: | -----: | ------------------------------ |
| 79.4% | 522.8ms |   408 |  1.3ms | 58.8ms | `Proofview.apply`              |
|  2.1% |  13.9ms |   189 |  0.1ms |  1.3ms | `kernel`                       |
|  0.9% |   6.0ms |   142 | 42.5µs |  0.2ms | `pretyping`                    |
|  0.9% |   5.9ms |   135 | 43.7µs |  0.2ms | `intern`                       |
|  0.1% |   0.9ms |    90 | 10.4µs |  0.2ms | `sort_and_universes_of_constr` |

##### `Proofview.apply`

|     % |    Time | Count |   Mean |    Max | Child              |
| ----: | ------: | ----: | -----: | -----: | ------------------ |
| 20.7% | 108.5ms |    25 |  4.3ms | 58.3ms | `typeclass search` |
|  7.2% |  37.4ms | 2,703 | 13.8µs |  1.8ms | `pretyping`        |
|  2.5% |  13.3ms |   828 | 16.1µs |  0.5ms | `intern`           |
|  0.3% |   1.3ms |    17 |  0.1ms |  0.2ms | `Proofview.apply`  |
|  0.1% |   0.7ms |    24 | 31.0µs |  0.1ms | `vm_compile`       |

##### `typeclass search`

|     % |    Time | Count |  Mean |    Max | Child             |
| ----: | ------: | ----: | ----: | -----: | ----------------- |
| 99.4% | 107.9ms |    25 | 4.3ms | 58.2ms | `Proofview.apply` |

##### `interp-delayed-qed`

|     % |   Time | Count |   Mean |   Max | Child               |
| ----: | -----: | ----: | -----: | ----: | ------------------- |
| 29.7% | 16.5ms |   284 |  0.1ms | 1.8ms | `kernel`            |
| 18.3% | 10.2ms |    68 |  0.1ms | 1.0ms | `Typeops.execute`   |
| 11.9% |  6.6ms |    68 |  0.1ms | 0.5ms | `Constr.hcons`      |
|  9.6% |  5.4ms |    68 |  0.1ms | 0.3ms | `HConstr.of_constr` |
|  3.4% |  1.9ms |    68 | 28.1µs | 0.1ms | `check-wf-univs`    |

##### `pretyping`

|    % |  Time | Count |   Mean |   Max | Child             |
| ---: | ----: | ----: | -----: | ----: | ----------------- |
| 0.5% | 0.2ms |     1 |  0.2ms | 0.2ms | `Proofview.apply` |
| 0.4% | 0.2ms |     8 | 23.3µs | 0.1ms | `vm_compile`      |

##### `kernel`

|    % |  Time | Count |   Mean |   Max | Child               |
| ---: | ----: | ----: | -----: | ----: | ------------------- |
| 9.2% | 3.2ms |   140 | 22.9µs | 0.5ms | `Constr.hcons`      |
| 9.0% | 3.1ms |   110 | 28.5µs | 0.4ms | `HConstr.of_constr` |
| 8.7% | 3.0ms |   110 | 27.7µs | 0.3ms | `check-wf-univs`    |
| 8.0% | 2.8ms |   110 | 25.3µs | 0.5ms | `Typeops.execute`   |
| 1.5% | 0.5ms |    10 |  0.1ms | 0.2ms | `vm_compile`        |

##### `unfreeze_full_state`

|     % |  Time | Count |  Mean |   Max | Child    |
| ----: | ----: | ----: | ----: | ----: | -------- |
| 10.7% | 3.0ms |   432 | 7.0µs | 0.2ms | `kernel` |

##### `intern`

|    % |   Time | Count |  Mean |    Max | Child    |
| ---: | -----: | ----: | ----: | -----: | -------- |
| 0.2% | 33.0µs |     4 | 8.3µs | 13.0µs | `intern` |

##### `Typeops.execute`

|     % |  Time | Count |  Mean |   Max | Child     |
| ----: | ----: | ----: | ----: | ----: | --------- |
| 12.5% | 1.7ms |    12 | 0.1ms | 0.3ms | `vm_conv` |

##### `close_proof`

|     % |  Time | Count |  Mean |   Max | Child         |
| ----: | ----: | ----: | ----: | ----: | ------------- |
| 78.9% | 4.4ms |    72 | 0.1ms | 0.3ms | `close_proof` |

##### `check-wf-univs`

|     % |  Time | Count |  Mean |    Max | Child                          |
| ----: | ----: | ----: | ----: | -----: | ------------------------------ |
| 31.4% | 1.7ms |   192 | 8.6µs | 33.0µs | `sort_and_universes_of_constr` |

##### `vm_conv`

|     % |  Time | Count |   Mean |   Max | Child        |
| ----: | ----: | ----: | -----: | ----: | ------------ |
| 40.3% | 0.7ms |    38 | 17.5µs | 0.1ms | `vm_compile` |

#### Longest instances

Instances of each span with the most time.

##### `process`

|      % |  Time | Start | Thread      | Attributes                                                                                                                                   |
| -----: | ----: | ----: | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.02s |   0ms | `(unnamed)` | `major_words=14,400,000 words, minor_words=320,000,000 words, major_collect=2 collections, minor_collect=13 collections, fname=profile.json` |

##### `command`

|     % |    Time |   Start | Thread      | Attributes                                                                                                                                                          |
| ----: | ------: | ------: | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 11.9% | 104.2ms |  27.8ms | `(unnamed)` | `cmd=From~Stdlib~Require~Import~ZAr..., major_words=7,970,000 words, minor_words=14,200,000 words, major_collect=1 collection, minor_collect=1 collection, line=13` |
|  6.7% |  58.9ms | 599.4ms | `(unnamed)` | `cmd=rewrite~<-~H;~apply~Zgcd_is_gcd., major_words=10 words, minor_words=9,210,000 words, major_collect=0 collections, minor_collect=0 collections, line=412`       |
|  6.5% |  56.7ms | 513.9ms | `(unnamed)` | `cmd=constructor;~auto~with~zarith., major_words=21,200 words, minor_words=35,800,000 words, major_collect=1 collection, minor_collect=1 collection, line=392`      |
|  4.5% |  39.3ms | 406.2ms | `(unnamed)` | `cmd=intros~b~d~q~r;~destruct~1~as~..., major_words=60,200 words, minor_words=24,400,000 words, major_collect=0 collections, minor_collect=1 collection, line=311`  |
|  3.6% |  31.3ms | 734.5ms | `(unnamed)` | `cmd=replace~g~with~(1~*~g)~in~Hx';..., major_words=64 words, minor_words=6,670,000 words, major_collect=0 collections, minor_collect=0 collections, line=513`      |

##### `interp`

|    % |   Time |   Start | Thread      | Attributes                                                                                                        |
| ---: | -----: | ------: | ----------- | ----------------------------------------------------------------------------------------------------------------- |
| 8.9% | 58.8ms | 599.5ms | `(unnamed)` | `major_words=10 words, minor_words=9,180,000 words, major_collect=0 collections, minor_collect=0 collections`     |
| 8.6% | 56.6ms | 513.9ms | `(unnamed)` | `major_words=21,200 words, minor_words=35,700,000 words, major_collect=1 collection, minor_collect=1 collection`  |
| 7.6% | 49.7ms |  82.2ms | `(unnamed)` | `major_words=0 words, minor_words=13,500,000 words, major_collect=0 collections, minor_collect=0 collections`     |
| 6.0% | 39.2ms | 406.3ms | `(unnamed)` | `major_words=60,200 words, minor_words=24,400,000 words, major_collect=0 collections, minor_collect=1 collection` |
| 4.7% | 31.1ms | 734.6ms | `(unnamed)` | `major_words=64 words, minor_words=6,650,000 words, major_collect=0 collections, minor_collect=0 collections`     |

##### `Proofview.apply`

|     % |   Time |   Start | Thread      | Attributes                                                                                                        |
| ----: | -----: | ------: | ----------- | ----------------------------------------------------------------------------------------------------------------- |
| 11.2% | 58.8ms | 599.5ms | `(unnamed)` | `major_words=10 words, minor_words=9,170,000 words, major_collect=0 collections, minor_collect=0 collections`     |
| 11.1% | 58.2ms | 599.8ms | `(unnamed)` | `major_words=10 words, minor_words=9,030,000 words, major_collect=0 collections, minor_collect=0 collections`     |
| 10.8% | 56.5ms | 513.9ms | `(unnamed)` | `major_words=21,200 words, minor_words=35,700,000 words, major_collect=1 collection, minor_collect=1 collection`  |
|  7.5% | 39.2ms | 406.3ms | `(unnamed)` | `major_words=60,200 words, minor_words=24,400,000 words, major_collect=0 collections, minor_collect=1 collection` |
|  5.9% | 31.1ms | 734.6ms | `(unnamed)` | `major_words=64 words, minor_words=6,640,000 words, major_collect=0 collections, minor_collect=0 collections`     |

##### `typeclass search`

|     % |   Time |   Start | Thread      | Attributes                                                                                                    |
| ----: | -----: | ------: | ----------- | ------------------------------------------------------------------------------------------------------------- |
| 53.7% | 58.3ms | 599.7ms | `(unnamed)` | `major_words=10 words, minor_words=9,040,000 words, major_collect=0 collections, minor_collect=0 collections` |
| 15.6% | 16.9ms | 295.1ms | `(unnamed)` | `major_words=0 words, minor_words=4,050,000 words, major_collect=0 collections, minor_collect=0 collections`  |
|  9.4% | 10.2ms | 277.4ms | `(unnamed)` | `major_words=0 words, minor_words=4,990,000 words, major_collect=0 collections, minor_collect=0 collections`  |
|  7.6% |  8.3ms | 267.9ms | `(unnamed)` | `major_words=0 words, minor_words=4,250,000 words, major_collect=0 collections, minor_collect=0 collections`  |
|  2.8% |  3.0ms | 904.3ms | `(unnamed)` | `major_words=10 words, minor_words=1,410,000 words, major_collect=0 collections, minor_collect=0 collections` |

##### `synterp`

|     % |   Time |   Start | Thread      | Attributes                                                                                                       |
| ----: | -----: | ------: | ----------- | ---------------------------------------------------------------------------------------------------------------- |
| 71.4% | 54.4ms |  27.8ms | `(unnamed)` | `major_words=7,970,000 words, minor_words=630,000 words, major_collect=1 collection, minor_collect=1 collection` |
| 11.5% |  8.8ms | 147.3ms | `(unnamed)` | `major_words=513,000 words, minor_words=98,200 words, major_collect=0 collections, minor_collect=0 collections`  |
|  6.2% |  4.7ms | 132.1ms | `(unnamed)` | `major_words=572,000 words, minor_words=71,000 words, major_collect=0 collections, minor_collect=0 collections`  |
|  3.9% |  3.0ms | 163.8ms | `(unnamed)` | `major_words=213,000 words, minor_words=209,000 words, major_collect=0 collections, minor_collect=0 collections` |
|  0.4% |  0.3ms | 143.3ms | `(unnamed)` | `major_words=26,500 words, minor_words=21,100 words, major_collect=0 collections, minor_collect=0 collections`   |

##### `interp-delayed-qed`

|    % |  Time |   Start | Thread      | Attributes                                                                                                     |
| ---: | ----: | ------: | ----------- | -------------------------------------------------------------------------------------------------------------- |
| 3.8% | 2.1ms | 870.3ms | `(unnamed)` | `major_words=1,750 words, minor_words=560,000 words, major_collect=0 collections, minor_collect=0 collections` |
| 3.7% | 2.0ms | 978.3ms | `(unnamed)` | `major_words=4,790 words, minor_words=606,000 words, major_collect=0 collections, minor_collect=0 collections` |
| 3.5% | 1.9ms | 853.1ms | `(unnamed)` | `major_words=1,630 words, minor_words=452,000 words, major_collect=0 collections, minor_collect=0 collections` |
| 3.2% | 1.8ms | 768.6ms | `(unnamed)` | `major_words=2,640 words, minor_words=594,000 words, major_collect=0 collections, minor_collect=0 collections` |
| 3.1% | 1.7ms | 510.4ms | `(unnamed)` | `major_words=1,650 words, minor_words=546,000 words, major_collect=0 collections, minor_collect=0 collections` |

##### `parse_command`

|    % |  Time |   Start | Thread      | Attributes                                                                                                    |
| ---: | ----: | ------: | ----------- | ------------------------------------------------------------------------------------------------------------- |
| 1.4% | 0.7ms | 790.7ms | `(unnamed)` | `major_words=8,190 words, minor_words=6,590 words, major_collect=0 collections, minor_collect=0 collections`  |
| 0.7% | 0.3ms | 226.0ms | `(unnamed)` | `major_words=10 words, minor_words=39,900 words, major_collect=0 collections, minor_collect=0 collections`    |
| 0.6% | 0.3ms | 222.6ms | `(unnamed)` | `major_words=2,050 words, minor_words=39,700 words, major_collect=0 collections, minor_collect=0 collections` |
| 0.6% | 0.3ms | 163.1ms | `(unnamed)` | `major_words=0 words, minor_words=3,470 words, major_collect=0 collections, minor_collect=0 collections`      |
| 0.5% | 0.2ms | 406.0ms | `(unnamed)` | `major_words=4,100 words, minor_words=18,800 words, major_collect=0 collections, minor_collect=0 collections` |

##### `pretyping`

|    % |  Time |   Start | Thread      | Attributes                                                                                                      |
| ---: | ----: | ------: | ----------- | --------------------------------------------------------------------------------------------------------------- |
| 4.2% | 1.8ms | 485.9ms | `(unnamed)` | `major_words=0 words, minor_words=1,460 words, major_collect=0 collections, minor_collect=0 collections`        |
| 2.3% | 1.0ms | 867.9ms | `(unnamed)` | `major_words=19,300 words, minor_words=124,000 words, major_collect=0 collections, minor_collect=0 collections` |
| 1.4% | 0.6ms | 579.5ms | `(unnamed)` | `major_words=0 words, minor_words=2,350 words, major_collect=0 collections, minor_collect=0 collections`        |
| 1.1% | 0.5ms | 869.2ms | `(unnamed)` | `major_words=102 words, minor_words=111,000 words, major_collect=0 collections, minor_collect=0 collections`    |
| 0.7% | 0.3ms | 589.5ms | `(unnamed)` | `major_words=0 words, minor_words=720 words, major_collect=0 collections, minor_collect=0 collections`          |

##### `kernel`

|    % |  Time |   Start | Thread      | Attributes                                                                                                     |
| ---: | ----: | ------: | ----------- | -------------------------------------------------------------------------------------------------------------- |
| 5.3% | 1.8ms | 978.4ms | `(unnamed)` | `major_words=4,790 words, minor_words=567,000 words, major_collect=0 collections, minor_collect=0 collections` |
| 3.7% | 1.3ms | 111.7ms | `(unnamed)` | `major_words=0 words, minor_words=248,000 words, major_collect=0 collections, minor_collect=0 collections`     |
| 2.7% | 0.9ms | 989.7ms | `(unnamed)` | `major_words=1,000 words, minor_words=281,000 words, major_collect=0 collections, minor_collect=0 collections` |
| 2.7% | 0.9ms | 213.6ms | `(unnamed)` | `major_words=1,360 words, minor_words=244,000 words, major_collect=0 collections, minor_collect=0 collections` |
| 2.5% | 0.9ms | 329.8ms | `(unnamed)` | `major_words=124 words, minor_words=277,000 words, major_collect=0 collections, minor_collect=0 collections`   |

##### `unfreeze_full_state`

|    % |  Time |   Start | Thread      | Attributes                                                                                                |
| ---: | ----: | ------: | ----------- | --------------------------------------------------------------------------------------------------------- |
| 1.5% | 0.4ms | 327.4ms | `(unnamed)` | `major_words=0 words, minor_words=33,900 words, major_collect=0 collections, minor_collect=0 collections` |
| 1.4% | 0.4ms | 335.1ms | `(unnamed)` | `major_words=0 words, minor_words=33,900 words, major_collect=0 collections, minor_collect=0 collections` |
| 0.9% | 0.2ms | 343.2ms | `(unnamed)` | `major_words=0 words, minor_words=1,390 words, major_collect=0 collections, minor_collect=0 collections`  |
| 0.6% | 0.2ms | 258.6ms | `(unnamed)` | `major_words=0 words, minor_words=1,390 words, major_collect=0 collections, minor_collect=0 collections`  |
| 0.6% | 0.2ms | 349.6ms | `(unnamed)` | `major_words=0 words, minor_words=33,900 words, major_collect=0 collections, minor_collect=0 collections` |

##### `intern`

|    % |  Time |   Start | Thread      | Attributes                                                                                                |
| ---: | ----: | ------: | ----------- | --------------------------------------------------------------------------------------------------------- |
| 2.5% | 0.5ms | 981.4ms | `(unnamed)` | `major_words=0 words, minor_words=6,160 words, major_collect=0 collections, minor_collect=0 collections`  |
| 1.3% | 0.2ms | 822.4ms | `(unnamed)` | `major_words=0 words, minor_words=379 words, major_collect=0 collections, minor_collect=0 collections`    |
| 1.0% | 0.2ms | 913.1ms | `(unnamed)` | `major_words=0 words, minor_words=379 words, major_collect=0 collections, minor_collect=0 collections`    |
| 0.8% | 0.2ms | 855.5ms | `(unnamed)` | `major_words=0 words, minor_words=24,400 words, major_collect=0 collections, minor_collect=0 collections` |
| 0.8% | 0.1ms | 929.5ms | `(unnamed)` | `major_words=0 words, minor_words=23,500 words, major_collect=0 collections, minor_collect=0 collections` |

##### `Typeops.execute`

|    % |  Time |   Start | Thread      | Attributes                                                                                                 |
| ---: | ----: | ------: | ----------- | ---------------------------------------------------------------------------------------------------------- |
| 7.5% | 1.0ms | 871.0ms | `(unnamed)` | `major_words=0 words, minor_words=311,000 words, major_collect=0 collections, minor_collect=0 collections` |
| 5.1% | 0.7ms | 511.0ms | `(unnamed)` | `major_words=0 words, minor_words=306,000 words, major_collect=0 collections, minor_collect=0 collections` |
| 5.1% | 0.7ms | 595.6ms | `(unnamed)` | `major_words=0 words, minor_words=315,000 words, major_collect=0 collections, minor_collect=0 collections` |
| 3.9% | 0.5ms | 702.0ms | `(unnamed)` | `major_words=0 words, minor_words=222,000 words, major_collect=0 collections, minor_collect=0 collections` |
| 3.9% | 0.5ms | 769.3ms | `(unnamed)` | `major_words=0 words, minor_words=291,000 words, major_collect=0 collections, minor_collect=0 collections` |

##### `Constr.hcons`

|    % |  Time |   Start | Thread      | Attributes                                                                                                    |
| ---: | ----: | ------: | ----------- | ------------------------------------------------------------------------------------------------------------- |
| 4.8% | 0.5ms | 769.8ms | `(unnamed)` | `major_words=2,480 words, minor_words=97,500 words, major_collect=0 collections, minor_collect=0 collections` |
| 4.8% | 0.5ms | 979.7ms | `(unnamed)` | `major_words=2,470 words, minor_words=93,900 words, major_collect=0 collections, minor_collect=0 collections` |
| 3.7% | 0.4ms | 854.5ms | `(unnamed)` | `major_words=1,520 words, minor_words=67,800 words, major_collect=0 collections, minor_collect=0 collections` |
| 3.5% | 0.4ms | 511.7ms | `(unnamed)` | `major_words=1,560 words, minor_words=67,200 words, major_collect=0 collections, minor_collect=0 collections` |
| 3.1% | 0.3ms | 596.3ms | `(unnamed)` | `major_words=1,400 words, minor_words=69,900 words, major_collect=0 collections, minor_collect=0 collections` |

##### `HConstr.of_constr`

|    % |  Time |   Start | Thread      | Attributes                                                                                                   |
| ---: | ----: | ------: | ----------- | ------------------------------------------------------------------------------------------------------------ |
| 4.6% | 0.4ms | 978.4ms | `(unnamed)` | `major_words=174 words, minor_words=114,000 words, major_collect=0 collections, minor_collect=0 collections` |
| 3.5% | 0.3ms | 768.9ms | `(unnamed)` | `major_words=92 words, minor_words=93,400 words, major_collect=0 collections, minor_collect=0 collections`   |
| 3.4% | 0.3ms | 853.6ms | `(unnamed)` | `major_words=56 words, minor_words=78,900 words, major_collect=0 collections, minor_collect=0 collections`   |
| 3.0% | 0.3ms | 870.7ms | `(unnamed)` | `major_words=362 words, minor_words=73,000 words, major_collect=0 collections, minor_collect=0 collections`  |
| 2.8% | 0.2ms |   1.02s | `(unnamed)` | `major_words=0 words, minor_words=72,800 words, major_collect=0 collections, minor_collect=0 collections`    |

##### `init`

|      % |  Time | Start | Thread      | Attributes                                                                                                       |
| -----: | ----: | ----: | ----------- | ---------------------------------------------------------------------------------------------------------------- |
| 100.0% | 6.5ms |   0ms | `(unnamed)` | `major_words=265,000 words, minor_words=596,000 words, major_collect=0 collections, minor_collect=3 collections` |

##### `close_proof`

|    % |  Time |   Start | Thread      | Attributes                                                                                                 |
| ---: | ----: | ------: | ----------- | ---------------------------------------------------------------------------------------------------------- |
| 6.4% | 0.4ms | 594.5ms | `(unnamed)` | `major_words=0 words, minor_words=136,000 words, major_collect=0 collections, minor_collect=0 collections` |
| 6.1% | 0.3ms | 594.5ms | `(unnamed)` | `major_words=0 words, minor_words=131,000 words, major_collect=0 collections, minor_collect=0 collections` |
| 5.4% | 0.3ms | 509.9ms | `(unnamed)` | `major_words=0 words, minor_words=109,000 words, major_collect=0 collections, minor_collect=0 collections` |
| 5.1% | 0.3ms | 509.9ms | `(unnamed)` | `major_words=0 words, minor_words=104,000 words, major_collect=0 collections, minor_collect=0 collections` |
| 4.2% | 0.2ms | 768.2ms | `(unnamed)` | `major_words=0 words, minor_words=61,300 words, major_collect=0 collections, minor_collect=0 collections`  |

##### `check-wf-univs`

|    % |  Time |   Start | Thread      | Attributes                                                                                               |
| ---: | ----: | ------: | ----------- | -------------------------------------------------------------------------------------------------------- |
| 6.6% | 0.3ms | 779.3ms | `(unnamed)` | `major_words=0 words, minor_words=5,350 words, major_collect=0 collections, minor_collect=0 collections` |
| 1.2% | 0.1ms | 370.2ms | `(unnamed)` | `major_words=0 words, minor_words=5,670 words, major_collect=0 collections, minor_collect=0 collections` |
| 1.2% | 0.1ms | 786.3ms | `(unnamed)` | `major_words=0 words, minor_words=5,360 words, major_collect=0 collections, minor_collect=0 collections` |
| 1.0% | 0.1ms | 187.5ms | `(unnamed)` | `major_words=0 words, minor_words=5,500 words, major_collect=0 collections, minor_collect=0 collections` |
| 1.0% | 0.1ms | 870.9ms | `(unnamed)` | `major_words=0 words, minor_words=8,750 words, major_collect=0 collections, minor_collect=0 collections` |

##### `sort_and_universes_of_constr`

|    % |   Time |   Start | Thread      | Attributes                                                                                               |
| ---: | -----: | ------: | ----------- | -------------------------------------------------------------------------------------------------------- |
| 5.4% |  0.2ms | 947.9ms | `(unnamed)` | `major_words=0 words, minor_words=71 words, major_collect=0 collections, minor_collect=0 collections`    |
| 0.9% | 36.0µs | 978.3ms | `(unnamed)` | `major_words=0 words, minor_words=3,580 words, major_collect=0 collections, minor_collect=0 collections` |
| 0.8% | 33.0µs | 870.9ms | `(unnamed)` | `major_words=0 words, minor_words=3,450 words, major_collect=0 collections, minor_collect=0 collections` |
| 0.8% | 31.0µs | 978.8ms | `(unnamed)` | `major_words=0 words, minor_words=3,580 words, major_collect=0 collections, minor_collect=0 collections` |
| 0.7% | 30.0µs | 853.1ms | `(unnamed)` | `major_words=0 words, minor_words=2,400 words, major_collect=0 collections, minor_collect=0 collections` |

##### `vm_compile`

|    % |  Time |   Start | Thread      | Attributes                                                                                                    |
| ---: | ----: | ------: | ----------- | ------------------------------------------------------------------------------------------------------------- |
| 8.0% | 0.2ms | 979.5ms | `(unnamed)` | `major_words=2,070 words, minor_words=55,000 words, major_collect=0 collections, minor_collect=0 collections` |
| 4.0% | 0.1ms | 214.2ms | `(unnamed)` | `major_words=268 words, minor_words=20,400 words, major_collect=0 collections, minor_collect=0 collections`   |
| 3.8% | 0.1ms | 990.3ms | `(unnamed)` | `major_words=258 words, minor_words=21,500 words, major_collect=0 collections, minor_collect=0 collections`   |
| 3.1% | 0.1ms | 700.7ms | `(unnamed)` | `major_words=12 words, minor_words=6,790 words, major_collect=0 collections, minor_collect=0 collections`     |
| 2.4% | 0.1ms | 584.4ms | `(unnamed)` | `major_words=42 words, minor_words=6,860 words, major_collect=0 collections, minor_collect=0 collections`     |

##### `vm_conv`

|     % |  Time |   Start | Thread      | Attributes                                                                                                |
| ----: | ----: | ------: | ----------- | --------------------------------------------------------------------------------------------------------- |
| 19.5% | 0.3ms | 871.6ms | `(unnamed)` | `major_words=0 words, minor_words=64,800 words, major_collect=0 collections, minor_collect=0 collections` |
| 14.2% | 0.2ms | 871.2ms | `(unnamed)` | `major_words=0 words, minor_words=43,500 words, major_collect=0 collections, minor_collect=0 collections` |
|  7.6% | 0.1ms | 806.0ms | `(unnamed)` | `major_words=0 words, minor_words=25,500 words, major_collect=0 collections, minor_collect=0 collections` |
|  7.2% | 0.1ms | 328.4ms | `(unnamed)` | `major_words=0 words, minor_words=23,600 words, major_collect=0 collections, minor_collect=0 collections` |
|  7.0% | 0.1ms | 404.5ms | `(unnamed)` | `major_words=0 words, minor_words=24,100 words, major_collect=0 collections, minor_collect=0 collections` |

### Count

Thread spans with the most occurrences recorded.

|     % | Count | Span                                |
| ----: | ----: | ----------------------------------- |
| 27.5% | 2,845 | `pretyping`                         |
|  9.4% |   967 | `intern`                            |
|  9.0% |   935 | `kernel`                            |
|  8.3% |   854 | `unfreeze_full_state`               |
|  6.8% |   708 | `parse_command`                     |
|  6.8% |   707 | `command`                           |
|  6.1% |   635 | `interp`                            |
|  6.1% |   635 | `synterp`                           |
|  4.4% |   451 | `Proofview.apply`                   |
|  4.1% |   426 | `sort_and_universes_of_constr`      |
|  2.2% |   228 | `Constr.hcons`                      |
|  1.9% |   192 | `HConstr.of_constr`                 |
|  1.9% |   192 | `Typeops.execute`                   |
|  1.9% |   192 | `check-wf-univs`                    |
|  1.4% |   144 | `close_proof`                       |
|  0.9% |    94 | `vm_compile`                        |
|  0.7% |    72 | `interp-delayed-qed`                |
|  0.2% |    25 | `typeclass search`                  |
|  0.1% |    12 | `vm_conv`                           |
|  0.1% |    11 | `compute_implicits_explanation_gen` |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % | Count | Span                                |
| ----: | ----: | ----------------------------------- |
| 27.5% | 2,845 | `pretyping`                         |
|  9.4% |   967 | `intern`                            |
|  9.0% |   935 | `kernel`                            |
|  8.3% |   854 | `unfreeze_full_state`               |
|  6.8% |   707 | `command`                           |
|  6.1% |   635 | `interp`                            |
|  6.1% |   635 | `synterp`                           |
|  4.4% |   451 | `Proofview.apply`                   |
|  4.1% |   426 | `sort_and_universes_of_constr`      |
|  2.2% |   228 | `Constr.hcons`                      |
|  1.9% |   192 | `HConstr.of_constr`                 |
|  1.9% |   192 | `Typeops.execute`                   |
|  1.9% |   192 | `check-wf-univs`                    |
|  1.4% |   144 | `close_proof`                       |
|  0.9% |    94 | `vm_compile`                        |
|  0.7% |    72 | `interp-delayed-qed`                |
|  0.2% |    25 | `typeclass search`                  |
|  0.1% |    12 | `vm_conv`                           |
|  0.1% |    11 | `compute_implicits_explanation_gen` |
|  0.1% |    11 | `compute_implicits_names`           |

##### Parsing

|    % | Count | Span            |
| ---: | ----: | --------------- |
| 6.8% |   708 | `parse_command` |
