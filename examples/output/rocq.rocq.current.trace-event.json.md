# Trace

Recorded 10,623 events over 1.66s.

| Category    |     % |    Time | Count |
| ----------- | ----: | ------: | ----: |
| Compilation | 88.8% |   1.47s | 9,915 |
| Parsing     | 11.2% | 186.2ms |   708 |

## Threads

Threads with the most time in spans.

|      % |  Time |  Count | Thread      |
| -----: | ----: | -----: | ----------- |
| 100.0% | 1.66s | 10,623 | `(unnamed)` |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|     % |    Time | Count |    Mean |     Max | Span                           |
| ----: | ------: | ----: | ------: | ------: | ------------------------------ |
| 37.1% | 615.2ms |   451 |   1.4ms |  61.6ms | `Proofview.apply`              |
| 11.2% | 186.2ms |   708 |   0.3ms |  60.2ms | `parse_command`                |
|  8.8% | 145.3ms |   707 |   0.2ms |  20.9ms | `command`                      |
|  8.2% | 135.8ms |   635 |   0.2ms |  40.1ms | `interp`                       |
|  6.9% | 113.8ms |     1 | 113.8ms | 113.8ms | `process`                      |
|  5.3% |  87.2ms |   635 |   0.1ms |  60.5ms | `synterp`                      |
|  4.3% |  70.9ms | 2,845 |  24.9µs |   9.3ms | `pretyping`                    |
|  3.7% |  61.4ms |   967 |   0.1ms |  16.9ms | `intern`                       |
|  3.2% |  53.2ms |   854 |   0.1ms |   6.2ms | `unfreeze_full_state`          |
|  2.5% |  41.4ms | 1,083 |  38.2µs |   6.8ms | `kernel`                       |
|  2.0% |  33.2ms |    72 |   0.5ms |   8.0ms | `interp-delayed-qed`           |
|  1.3% |  22.1ms |   192 |   0.1ms |   9.2ms | `Typeops.execute`              |
|  1.2% |  19.6ms |   228 |   0.1ms |   8.7ms | `Constr.hcons`                 |
|  1.1% |  18.3ms |   144 |   0.1ms |  11.6ms | `close_proof`                  |
|  1.0% |  17.0ms |   426 |  39.8µs |   9.6ms | `sort_and_universes_of_constr` |
|  0.8% |  13.9ms |     1 |  13.9ms |  13.9ms | `init`                         |
|  0.6% |  10.7ms |   192 |   0.1ms |   0.6ms | `HConstr.of_constr`            |
|  0.4% |   6.8ms |   231 |  29.3µs |   1.5ms | `vm_compile`                   |
|  0.2% |   3.8ms |   192 |  19.8µs |   0.1ms | `check-wf-univs`               |
|  0.1% |   1.1ms |    12 |   0.1ms |   0.2ms | `vm_conv`                      |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % |    Time | Count |    Mean |     Max | Span                           |
| ----: | ------: | ----: | ------: | ------: | ------------------------------ |
| 37.1% | 615.2ms |   451 |   1.4ms |  61.6ms | `Proofview.apply`              |
|  8.8% | 145.3ms |   707 |   0.2ms |  20.9ms | `command`                      |
|  8.2% | 135.8ms |   635 |   0.2ms |  40.1ms | `interp`                       |
|  6.9% | 113.8ms |     1 | 113.8ms | 113.8ms | `process`                      |
|  5.3% |  87.2ms |   635 |   0.1ms |  60.5ms | `synterp`                      |
|  4.3% |  70.9ms | 2,845 |  24.9µs |   9.3ms | `pretyping`                    |
|  3.7% |  61.4ms |   967 |   0.1ms |  16.9ms | `intern`                       |
|  3.2% |  53.2ms |   854 |   0.1ms |   6.2ms | `unfreeze_full_state`          |
|  2.5% |  41.4ms | 1,083 |  38.2µs |   6.8ms | `kernel`                       |
|  2.0% |  33.2ms |    72 |   0.5ms |   8.0ms | `interp-delayed-qed`           |
|  1.3% |  22.1ms |   192 |   0.1ms |   9.2ms | `Typeops.execute`              |
|  1.2% |  19.6ms |   228 |   0.1ms |   8.7ms | `Constr.hcons`                 |
|  1.1% |  18.3ms |   144 |   0.1ms |  11.6ms | `close_proof`                  |
|  1.0% |  17.0ms |   426 |  39.8µs |   9.6ms | `sort_and_universes_of_constr` |
|  0.8% |  13.9ms |     1 |  13.9ms |  13.9ms | `init`                         |
|  0.6% |  10.7ms |   192 |   0.1ms |   0.6ms | `HConstr.of_constr`            |
|  0.4% |   6.8ms |   231 |  29.3µs |   1.5ms | `vm_compile`                   |
|  0.2% |   3.8ms |   192 |  19.8µs |   0.1ms | `check-wf-univs`               |
|  0.1% |   1.1ms |    12 |   0.1ms |   0.2ms | `vm_conv`                      |
| <0.1% |   0.7ms |    25 |  28.6µs |   0.1ms | `typeclass search`             |

##### Parsing

|     % |    Time | Count |  Mean |    Max | Span            |
| ----: | ------: | ----: | ----: | -----: | --------------- |
| 11.2% | 186.2ms |   708 | 0.3ms | 60.2ms | `parse_command` |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `Proofview.apply`

|     % |    Time | Count |  Mean |    Max | Parent             |
| ----: | ------: | ----: | ----: | -----: | ------------------ |
| 86.3% | 531.0ms |   408 | 1.3ms | 61.6ms | `interp`           |
| 13.3% |  82.0ms |    25 | 3.3ms | 19.4ms | `typeclass search` |
|  0.3% |   2.0ms |    17 | 0.1ms |  0.6ms | `Proofview.apply`  |
| <0.1% |   0.2ms |     1 | 0.2ms |  0.2ms | `pretyping`        |

##### `parse_command`

|      % |    Time | Count |  Mean |    Max | Parent    |
| -----: | ------: | ----: | ----: | -----: | --------- |
| 100.0% | 186.2ms |   708 | 0.3ms | 60.2ms | `process` |

##### `command`

|      % |    Time | Count |  Mean |    Max | Parent    |
| -----: | ------: | ----: | ----: | -----: | --------- |
| 100.0% | 145.3ms |   707 | 0.2ms | 20.9ms | `process` |

##### `interp`

|      % |    Time | Count |  Mean |    Max | Parent    |
| -----: | ------: | ----: | ----: | -----: | --------- |
| 100.0% | 135.8ms |   635 | 0.2ms | 40.1ms | `command` |

##### `synterp`

|      % |   Time | Count |  Mean |    Max | Parent    |
| -----: | -----: | ----: | ----: | -----: | --------- |
| 100.0% | 87.2ms |   635 | 0.1ms | 60.5ms | `command` |

##### `pretyping`

|     % |   Time | Count |   Mean |   Max | Parent            |
| ----: | -----: | ----: | -----: | ----: | ----------------- |
| 89.5% | 63.5ms | 2,703 | 23.5µs | 9.3ms | `Proofview.apply` |
| 10.5% |  7.5ms |   142 |  0.1ms | 0.5ms | `interp`          |

##### `intern`

|     % |   Time | Count |  Mean |    Max | Parent            |
| ----: | -----: | ----: | ----: | -----: | ----------------- |
| 80.0% | 49.1ms |   828 | 0.1ms | 16.9ms | `Proofview.apply` |
| 20.0% | 12.3ms |   135 | 0.1ms |  4.1ms | `interp`          |
|  0.1% | 35.0µs |     4 | 8.8µs | 11.0µs | `intern`          |

##### `unfreeze_full_state`

|     % |   Time | Count |   Mean |   Max | Parent    |
| ----: | -----: | ----: | -----: | ----: | --------- |
| 99.8% | 53.1ms |   851 |  0.1ms | 6.2ms | `command` |
|  0.2% |  0.1ms |     3 | 38.3µs | 0.1ms | `process` |

##### `kernel`

|     % |   Time | Count |   Mean |   Max | Parent                |
| ----: | -----: | ----: | -----: | ----: | --------------------- |
| 44.4% | 18.4ms |   284 |  0.1ms | 6.8ms | `interp-delayed-qed`  |
| 34.6% | 14.3ms |   191 |  0.1ms | 1.3ms | `interp`              |
| 17.1% |  7.1ms |   576 | 12.3µs | 1.3ms | `unfreeze_full_state` |
|  3.9% |  1.6ms |    32 |  0.1ms | 0.5ms | `process`             |

##### `interp-delayed-qed`

|      % |   Time | Count |  Mean |   Max | Parent    |
| -----: | -----: | ----: | ----: | ----: | --------- |
| 100.0% | 33.2ms |    72 | 0.5ms | 8.0ms | `command` |

##### `Typeops.execute`

|     % |   Time | Count |   Mean |    Max | Parent               |
| ----: | -----: | ----: | -----: | -----: | -------------------- |
| 85.3% | 18.9ms |    68 |  0.3ms |  9.2ms | `interp-delayed-qed` |
| 13.4% |  3.0ms |   110 | 26.9µs |  0.5ms | `kernel`             |
|  1.3% |  0.3ms |    14 | 20.6µs | 29.0µs | `interp`             |

##### `Constr.hcons`

|     % |   Time | Count |   Mean |    Max | Parent               |
| ----: | -----: | ----: | -----: | -----: | -------------------- |
| 60.9% | 12.0ms |   140 |  0.1ms |  8.7ms | `kernel`             |
| 37.3% |  7.3ms |    68 |  0.1ms |  0.4ms | `interp-delayed-qed` |
|  1.9% |  0.4ms |    20 | 18.3µs | 26.0µs | `interp`             |

##### `close_proof`

|     % |   Time | Count |   Mean |    Max | Parent        |
| ----: | -----: | ----: | -----: | -----: | ------------- |
| 88.1% | 16.1ms |    72 |  0.2ms | 11.6ms | `close_proof` |
| 11.9% |  2.2ms |    72 | 30.2µs |  0.7ms | `command`     |

##### `sort_and_universes_of_constr`

|     % |   Time | Count |   Mean |   Max | Parent               |
| ----: | -----: | ----: | -----: | ----: | -------------------- |
| 78.3% | 13.3ms |    90 |  0.1ms | 9.6ms | `interp`             |
| 11.3% |  1.9ms |   192 | 10.0µs | 0.1ms | `check-wf-univs`     |
| 10.4% |  1.8ms |   144 | 12.2µs | 0.1ms | `interp-delayed-qed` |

##### `init`

|      % |   Time | Count |   Mean |    Max | Parent    |
| -----: | -----: | ----: | -----: | -----: | --------- |
| 100.0% | 13.9ms |     1 | 13.9ms | 13.9ms | `process` |

##### `HConstr.of_constr`

|     % |  Time | Count |   Mean |    Max | Parent               |
| ----: | ----: | ----: | -----: | -----: | -------------------- |
| 63.9% | 6.9ms |    68 |  0.1ms |  0.6ms | `interp-delayed-qed` |
| 32.8% | 3.5ms |   110 | 32.0µs |  0.4ms | `kernel`             |
|  3.4% | 0.4ms |    14 | 25.7µs | 45.0µs | `interp`             |

##### `vm_compile`

|     % |  Time | Count |   Mean |    Max | Parent            |
| ----: | ----: | ----: | -----: | -----: | ----------------- |
| 42.1% | 2.8ms |   137 | 20.8µs |  0.1ms | `intern`          |
| 33.0% | 2.2ms |    38 |  0.1ms |  1.5ms | `vm_conv`         |
| 11.7% | 0.8ms |    24 | 32.9µs |  0.1ms | `Proofview.apply` |
|  7.8% | 0.5ms |    10 |  0.1ms |  0.2ms | `kernel`          |
|  3.0% | 0.2ms |    14 | 14.3µs | 22.0µs | `interp`          |

##### `check-wf-univs`

|     % |  Time | Count |   Mean |    Max | Parent               |
| ----: | ----: | ----: | -----: | -----: | -------------------- |
| 56.9% | 2.2ms |   110 | 19.7µs |  0.1ms | `kernel`             |
| 36.8% | 1.4ms |    68 | 20.6µs |  0.1ms | `interp-delayed-qed` |
|  6.3% | 0.2ms |    14 | 17.0µs | 26.0µs | `interp`             |

##### `vm_conv`

|      % |  Time | Count |  Mean |   Max | Parent            |
| -----: | ----: | ----: | ----: | ----: | ----------------- |
| 100.0% | 1.1ms |    12 | 0.1ms | 0.2ms | `Typeops.execute` |

##### `typeclass search`

|      % |  Time | Count |   Mean |   Max | Parent            |
| -----: | ----: | ----: | -----: | ----: | ----------------- |
| 100.0% | 0.7ms |    25 | 28.6µs | 0.1ms | `Proofview.apply` |

### Total time

Thread spans with the most time, including child spans.

|      % |    Time | Count |   Mean |     Max | Span                           |
| -----: | ------: | ----: | -----: | ------: | ------------------------------ |
| 100.0% |   1.66s |     1 |  1.66s |   1.66s | `process`                      |
|  81.0% |   1.34s |   707 |  1.9ms | 108.6ms | `command`                      |
|  55.5% | 919.6ms |   635 |  1.4ms |  61.7ms | `interp`                       |
|  44.1% | 731.1ms |   451 |  1.6ms |  61.6ms | `Proofview.apply`              |
|  11.2% | 186.2ms |   708 |  0.3ms |  60.2ms | `parse_command`                |
|   6.7% | 111.6ms |    72 |  1.6ms |  10.3ms | `interp-delayed-qed`           |
|   6.1% | 100.9ms |    25 |  4.0ms |  21.9ms | `typeclass search`             |
|   5.3% |  87.2ms |   635 |  0.1ms |  60.5ms | `synterp`                      |
|   4.3% |  71.3ms | 2,845 | 25.1µs |   9.3ms | `pretyping`                    |
|   3.9% |  64.2ms |   967 |  0.1ms |  16.9ms | `intern`                       |
|   3.8% |  63.5ms | 1,083 |  0.1ms |  10.0ms | `kernel`                       |
|   3.6% |  60.3ms |   854 |  0.1ms |   6.2ms | `unfreeze_full_state`          |
|   1.5% |  25.5ms |   192 |  0.1ms |   9.2ms | `Typeops.execute`              |
|   1.2% |  19.6ms |   228 |  0.1ms |   8.7ms | `Constr.hcons`                 |
|   1.1% |  18.3ms |   144 |  0.1ms |  11.7ms | `close_proof`                  |
|   1.0% |  17.0ms |   426 | 39.8µs |   9.6ms | `sort_and_universes_of_constr` |
|   0.8% |  13.9ms |     1 | 13.9ms |  13.9ms | `init`                         |
|   0.6% |  10.7ms |   192 |  0.1ms |   0.6ms | `HConstr.of_constr`            |
|   0.4% |   6.8ms |   231 | 29.3µs |   1.5ms | `vm_compile`                   |
|   0.3% |   5.7ms |   192 | 29.8µs |   0.1ms | `check-wf-univs`               |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|      % |    Time | Count |   Mean |     Max | Span                           |
| -----: | ------: | ----: | -----: | ------: | ------------------------------ |
| 100.0% |   1.66s |     1 |  1.66s |   1.66s | `process`                      |
|  81.0% |   1.34s |   707 |  1.9ms | 108.6ms | `command`                      |
|  55.5% | 919.6ms |   635 |  1.4ms |  61.7ms | `interp`                       |
|  44.1% | 731.1ms |   451 |  1.6ms |  61.6ms | `Proofview.apply`              |
|   6.7% | 111.6ms |    72 |  1.6ms |  10.3ms | `interp-delayed-qed`           |
|   6.1% | 100.9ms |    25 |  4.0ms |  21.9ms | `typeclass search`             |
|   5.3% |  87.2ms |   635 |  0.1ms |  60.5ms | `synterp`                      |
|   4.3% |  71.3ms | 2,845 | 25.1µs |   9.3ms | `pretyping`                    |
|   3.9% |  64.2ms |   967 |  0.1ms |  16.9ms | `intern`                       |
|   3.8% |  63.5ms | 1,083 |  0.1ms |  10.0ms | `kernel`                       |
|   3.6% |  60.3ms |   854 |  0.1ms |   6.2ms | `unfreeze_full_state`          |
|   1.5% |  25.5ms |   192 |  0.1ms |   9.2ms | `Typeops.execute`              |
|   1.2% |  19.6ms |   228 |  0.1ms |   8.7ms | `Constr.hcons`                 |
|   1.1% |  18.3ms |   144 |  0.1ms |  11.7ms | `close_proof`                  |
|   1.0% |  17.0ms |   426 | 39.8µs |   9.6ms | `sort_and_universes_of_constr` |
|   0.8% |  13.9ms |     1 | 13.9ms |  13.9ms | `init`                         |
|   0.6% |  10.7ms |   192 |  0.1ms |   0.6ms | `HConstr.of_constr`            |
|   0.4% |   6.8ms |   231 | 29.3µs |   1.5ms | `vm_compile`                   |
|   0.3% |   5.7ms |   192 | 29.8µs |   0.1ms | `check-wf-univs`               |
|   0.2% |   3.4ms |    12 |  0.3ms |   1.7ms | `vm_conv`                      |

##### Parsing

|     % |    Time | Count |  Mean |    Max | Span            |
| ----: | ------: | ----: | ----: | -----: | --------------- |
| 11.2% | 186.2ms |   708 | 0.3ms | 60.2ms | `parse_command` |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `process`

|      % |  Time | Count |  Mean |   Max | Attribute | Value          |
| -----: | ----: | ----: | ----: | ----: | --------- | -------------- |
| 100.0% | 1.66s |     1 | 1.66s | 1.66s | `fname`   | `profile.json` |

##### `command`

|     % |    Time | Count |    Mean |     Max | Attribute | Value                               |
| ----: | ------: | ----: | ------: | ------: | --------- | ----------------------------------- |
| 11.7% | 157.6ms |    68 |   2.3ms |  10.7ms | `cmd`     | `Qed.`                              |
|  8.9% | 119.4ms |     2 |  59.7ms | 108.6ms | `cmd`     | `From~Stdlib~Require~Import~ZAr...` |
|  4.8% |  64.4ms |     6 |  10.7ms |  61.8ms | `cmd`     | `constructor;~auto~with~zarith.`    |
|  3.7% |  49.3ms |     1 |  49.3ms |  49.3ms | `cmd`     | `replace~g~with~(1~*~g)~in~Hx';...` |
|  3.6% |  48.6ms |     1 |  48.6ms |  48.6ms | `cmd`     | `destruct~~(Zis_gcd_uniqueness_...` |
|  8.1% | 108.6ms |     1 | 108.6ms | 108.6ms | `line`    | `13`                                |
|  4.6% |  62.2ms |     2 |  31.1ms |  61.8ms | `line`    | `392`                               |
|  3.7% |  49.4ms |     2 |  24.7ms |  49.3ms | `line`    | `513`                               |
|  3.6% |  48.6ms |     1 |  48.6ms |  48.6ms | `line`    | `382`                               |
|  2.9% |  38.6ms |     1 |  38.6ms |  38.6ms | `line`    | `311`                               |

#### Attribute amounts

Attribute amounts with the largest contribution to each span's total time.

##### `process`

|      % |  Time | Count | Attribute       |       Total |        Mean |         Max |
| -----: | ----: | ----: | --------------- | ----------: | ----------: | ----------: |
| 100.0% | 1.66s |     1 | `major_collect` |           2 |           2 |           2 |
| 100.0% | 1.66s |     1 | `major_words`   |  14,600,000 |  14,600,000 |  14,600,000 |
| 100.0% | 1.66s |     1 | `minor_collect` |          13 |          13 |          13 |
| 100.0% | 1.66s |     1 | `minor_words`   | 318,000,000 | 318,000,000 | 318,000,000 |

##### `command`

|      % |  Time | Count | Attribute       |       Total |       Mean |        Max |
| -----: | ----: | ----: | --------------- | ----------: | ---------: | ---------: |
| 100.0% | 1.34s |   707 | `major_collect` |           2 |      0.003 |          1 |
| 100.0% | 1.34s |   707 | `major_words`   |  10,248,542 | 14,495.816 |  7,940,000 |
| 100.0% | 1.34s |   707 | `minor_collect` |           9 |      0.013 |          1 |
| 100.0% | 1.34s |   707 | `minor_words`   | 293,453,500 |  415,068.6 | 34,800,000 |

##### `interp`

|      % |    Time | Count | Attribute       |       Total |        Mean |        Max |
| -----: | ------: | ----: | --------------- | ----------: | ----------: | ---------: |
| 100.0% | 919.6ms |   635 | `major_collect` |           1 |       0.002 |          1 |
| 100.0% | 919.6ms |   635 | `major_words`   |     973,814 |   1,533.565 |    185,000 |
| 100.0% | 919.6ms |   635 | `minor_collect` |           8 |       0.013 |          1 |
| 100.0% | 919.6ms |   635 | `minor_words`   | 253,923,490 | 399,879.512 | 34,800,000 |

##### `Proofview.apply`

|      % |    Time | Count | Attribute       |       Total |        Mean |        Max |
| -----: | ------: | ----: | --------------- | ----------: | ----------: | ---------: |
| 100.0% | 731.1ms |   451 | `major_collect` |           1 |       0.002 |          1 |
| 100.0% | 731.1ms |   451 | `major_words`   |     778,572 |   1,726.324 |    185,000 |
| 100.0% | 731.1ms |   451 | `minor_collect` |           7 |       0.016 |          1 |
| 100.0% | 731.1ms |   451 | `minor_words`   | 222,763,804 | 493,933.047 | 34,800,000 |

##### `parse_command`

|      % |    Time | Count | Attribute       |     Total |       Mean |       Max |
| -----: | ------: | ----: | --------------- | --------: | ---------: | --------: |
| 100.0% | 186.2ms |   708 | `major_collect` |         0 |          0 |         0 |
| 100.0% | 186.2ms |   708 | `major_words`   | 3,358,476 |   4,743.61 | 3,340,000 |
| 100.0% | 186.2ms |   708 | `minor_collect` |         1 |      0.001 |         1 |
| 100.0% | 186.2ms |   708 | `minor_words`   | 7,361,036 | 10,396.944 |    76,100 |

##### `interp-delayed-qed`

|      % |    Time | Count | Attribute       |      Total |        Mean |     Max |
| -----: | ------: | ----: | --------------- | ---------: | ----------: | ------: |
| 100.0% | 111.6ms |    72 | `major_collect` |          0 |           0 |       0 |
| 100.0% | 111.6ms |    72 | `major_words`   |     40,758 |     566.083 |   4,820 |
| 100.0% | 111.6ms |    72 | `minor_collect` |          0 |           0 |       0 |
| 100.0% | 111.6ms |    72 | `minor_words`   | 15,503,000 | 215,319.444 | 598,000 |

##### `typeclass search`

|      % |    Time | Count | Attribute       |      Total |      Mean |       Max |
| -----: | ------: | ----: | --------------- | ---------: | --------: | --------: |
| 100.0% | 100.9ms |    25 | `major_collect` |          0 |         0 |         0 |
| 100.0% | 100.9ms |    25 | `major_words`   |         30 |       1.2 |        10 |
| 100.0% | 100.9ms |    25 | `minor_collect` |          0 |         0 |         0 |
| 100.0% | 100.9ms |    25 | `minor_words`   | 27,999,800 | 1,119,992 | 8,910,000 |

##### `synterp`

|      % |   Time | Count | Attribute       |     Total |       Mean |       Max |
| -----: | -----: | ----: | --------------- | --------: | ---------: | --------: |
| 100.0% | 87.2ms |   635 | `major_collect` |         1 |      0.002 |         1 |
| 100.0% | 87.2ms |   635 | `major_words`   | 9,227,340 | 14,531.244 | 7,900,000 |
| 100.0% | 87.2ms |   635 | `minor_collect` |         1 |      0.002 |         1 |
| 100.0% | 87.2ms |   635 | `minor_words`   | 1,172,306 |  1,846.151 |   649,000 |

##### `pretyping`

|      % |   Time | Count | Attribute       |     Total |      Mean |     Max |
| -----: | -----: | ----: | --------------- | --------: | --------: | ------: |
| 100.0% | 71.3ms | 2,845 | `major_collect` |         0 |         0 |       0 |
| 100.0% | 71.3ms | 2,845 | `major_words`   |    99,572 |    34.999 |  80,500 |
| 100.0% | 71.3ms | 2,845 | `minor_collect` |         1 |    <0.001 |       1 |
| 100.0% | 71.3ms | 2,845 | `minor_words`   | 5,529,837 | 1,943.704 | 122,000 |

##### `intern`

|      % |   Time | Count | Attribute       |     Total |      Mean |    Max |
| -----: | -----: | ----: | --------------- | --------: | --------: | -----: |
| 100.0% | 64.2ms |   967 | `major_collect` |         0 |         0 |      0 |
| 100.0% | 64.2ms |   967 | `major_words`   |     5,450 |     5.636 |  5,450 |
| 100.0% | 64.2ms |   967 | `minor_collect` |         0 |         0 |      0 |
| 100.0% | 64.2ms |   967 | `minor_words`   | 2,413,794 | 2,496.168 | 48,200 |

##### `kernel`

|      % |   Time | Count | Attribute       |     Total |      Mean |     Max |
| -----: | -----: | ----: | --------------- | --------: | --------: | ------: |
| 100.0% | 63.5ms | 1,083 | `major_collect` |         0 |         0 |       0 |
| 100.0% | 63.5ms | 1,083 | `major_words`   |    64,842 |    59.873 |   9,920 |
| 100.0% | 63.5ms | 1,083 | `minor_collect` |         0 |         0 |       0 |
| 100.0% | 63.5ms | 1,083 | `minor_words`   | 8,086,254 | 7,466.532 | 557,000 |

##### `unfreeze_full_state`

|      % |   Time | Count | Attribute       |     Total |      Mean |    Max |
| -----: | -----: | ----: | --------------- | --------: | --------: | -----: |
| 100.0% | 60.3ms |   854 | `major_collect` |         0 |         0 |      0 |
| 100.0% | 60.3ms |   854 | `major_words`   |         0 |         0 |      0 |
| 100.0% | 60.3ms |   854 | `minor_collect` |         0 |         0 |      0 |
| 100.0% | 60.3ms |   854 | `minor_words`   | 4,369,545 | 5,116.563 | 46,300 |

##### `Typeops.execute`

|      % |   Time | Count | Attribute       |     Total |       Mean |     Max |
| -----: | -----: | ----: | --------------- | --------: | ---------: | ------: |
| 100.0% | 25.5ms |   192 | `major_collect` |         0 |          0 |       0 |
| 100.0% | 25.5ms |   192 | `major_words`   |         0 |          0 |       0 |
| 100.0% | 25.5ms |   192 | `minor_collect` |         0 |          0 |       0 |
| 100.0% | 25.5ms |   192 | `minor_words`   | 5,118,825 | 26,660.547 | 315,000 |

##### `Constr.hcons`

|      % |   Time | Count | Attribute       |     Total |      Mean |    Max |
| -----: | -----: | ----: | --------------- | --------: | --------: | -----: |
| 100.0% | 19.6ms |   228 | `major_collect` |         0 |         0 |      0 |
| 100.0% | 19.6ms |   228 | `major_words`   |    35,752 |   156.807 |  2,490 |
| 100.0% | 19.6ms |   228 | `minor_collect` |         0 |         0 |      0 |
| 100.0% | 19.6ms |   228 | `minor_words`   | 1,535,478 | 6,734.553 | 89,900 |

##### `close_proof`

|      % |   Time | Count | Attribute       |     Total |       Mean |     Max |
| -----: | -----: | ----: | --------------- | --------: | ---------: | ------: |
| 100.0% | 18.3ms |   144 | `major_collect` |         0 |          0 |       0 |
| 100.0% | 18.3ms |   144 | `major_words`   |         0 |          0 |       0 |
| 100.0% | 18.3ms |   144 | `minor_collect` |         0 |          0 |       0 |
| 100.0% | 18.3ms |   144 | `minor_words`   | 1,609,150 | 11,174.653 | 116,000 |

##### `sort_and_universes_of_constr`

|      % |   Time | Count | Attribute       |   Total |    Mean |   Max |
| -----: | -----: | ----: | --------------- | ------: | ------: | ----: |
| 100.0% | 17.0ms |   426 | `major_collect` |       0 |       0 |     0 |
| 100.0% | 17.0ms |   426 | `major_words`   |       0 |       0 |     0 |
| 100.0% | 17.0ms |   426 | `minor_collect` |       0 |       0 |     0 |
| 100.0% | 17.0ms |   426 | `minor_words`   | 127,023 | 298.176 | 3,580 |

##### `init`

|      % |   Time | Count | Attribute       |   Total |    Mean |     Max |
| -----: | -----: | ----: | --------------- | ------: | ------: | ------: |
| 100.0% | 13.9ms |     1 | `major_collect` |       0 |       0 |       0 |
| 100.0% | 13.9ms |     1 | `major_words`   | 273,000 | 273,000 | 273,000 |
| 100.0% | 13.9ms |     1 | `minor_collect` |       3 |       3 |       3 |
| 100.0% | 13.9ms |     1 | `minor_words`   | 597,000 | 597,000 | 597,000 |

##### `HConstr.of_constr`

|      % |   Time | Count | Attribute       |     Total |      Mean |     Max |
| -----: | -----: | ----: | --------------- | --------: | --------: | ------: |
| 100.0% | 10.7ms |   192 | `major_collect` |         0 |         0 |       0 |
| 100.0% | 10.7ms |   192 | `major_words`   |     3,806 |    19.823 |     370 |
| 100.0% | 10.7ms |   192 | `minor_collect` |         0 |         0 |       0 |
| 100.0% | 10.7ms |   192 | `minor_words`   | 1,809,403 | 9,423.974 | 114,000 |

##### `vm_compile`

|      % |  Time | Count | Attribute       |   Total |      Mean |    Max |
| -----: | ----: | ----: | --------------- | ------: | --------: | -----: |
| 100.0% | 6.8ms |   231 | `major_collect` |       0 |         0 |      0 |
| 100.0% | 6.8ms |   231 | `major_words`   |   3,054 |    13.221 |  2,100 |
| 100.0% | 6.8ms |   231 | `minor_collect` |       0 |         0 |      0 |
| 100.0% | 6.8ms |   231 | `minor_words`   | 500,014 | 2,164.563 | 54,500 |

##### `check-wf-univs`

|      % |  Time | Count | Attribute       |     Total |      Mean |   Max |
| -----: | ----: | ----: | --------------- | --------: | --------: | ----: |
| 100.0% | 5.7ms |   192 | `major_collect` |         0 |         0 |     0 |
| 100.0% | 5.7ms |   192 | `major_words`   |         0 |         0 |     0 |
| 100.0% | 5.7ms |   192 | `minor_collect` |         0 |         0 |     0 |
| 100.0% | 5.7ms |   192 | `minor_words`   | 1,123,330 | 5,850.677 | 9,110 |

##### `vm_conv`

|      % |  Time | Count | Attribute       |   Total |   Mean |    Max |
| -----: | ----: | ----: | --------------- | ------: | -----: | -----: |
| 100.0% | 3.4ms |    12 | `major_collect` |       0 |      0 |      0 |
| 100.0% | 3.4ms |    12 | `major_words`   |       0 |      0 |      0 |
| 100.0% | 3.4ms |    12 | `minor_collect` |       0 |      0 |      0 |
| 100.0% | 3.4ms |    12 | `minor_words`   | 362,700 | 30,225 | 65,900 |

#### Threads

Threads with the largest contribution to each span's total time.

##### `process`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 1.66s |     1 | 1.66s | 1.66s | `(unnamed)` |

##### `command`

|      % |  Time | Count |  Mean |     Max | Thread      |
| -----: | ----: | ----: | ----: | ------: | ----------- |
| 100.0% | 1.34s |   707 | 1.9ms | 108.6ms | `(unnamed)` |

##### `interp`

|      % |    Time | Count |  Mean |    Max | Thread      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 919.6ms |   635 | 1.4ms | 61.7ms | `(unnamed)` |

##### `Proofview.apply`

|      % |    Time | Count |  Mean |    Max | Thread      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 731.1ms |   451 | 1.6ms | 61.6ms | `(unnamed)` |

##### `parse_command`

|      % |    Time | Count |  Mean |    Max | Thread      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 186.2ms |   708 | 0.3ms | 60.2ms | `(unnamed)` |

##### `interp-delayed-qed`

|      % |    Time | Count |  Mean |    Max | Thread      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 111.6ms |    72 | 1.6ms | 10.3ms | `(unnamed)` |

##### `typeclass search`

|      % |    Time | Count |  Mean |    Max | Thread      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 100.9ms |    25 | 4.0ms | 21.9ms | `(unnamed)` |

##### `synterp`

|      % |   Time | Count |  Mean |    Max | Thread      |
| -----: | -----: | ----: | ----: | -----: | ----------- |
| 100.0% | 87.2ms |   635 | 0.1ms | 60.5ms | `(unnamed)` |

##### `pretyping`

|      % |   Time | Count |   Mean |   Max | Thread      |
| -----: | -----: | ----: | -----: | ----: | ----------- |
| 100.0% | 71.3ms | 2,845 | 25.1µs | 9.3ms | `(unnamed)` |

##### `intern`

|      % |   Time | Count |  Mean |    Max | Thread      |
| -----: | -----: | ----: | ----: | -----: | ----------- |
| 100.0% | 64.2ms |   967 | 0.1ms | 16.9ms | `(unnamed)` |

##### `kernel`

|      % |   Time | Count |  Mean |    Max | Thread      |
| -----: | -----: | ----: | ----: | -----: | ----------- |
| 100.0% | 63.5ms | 1,083 | 0.1ms | 10.0ms | `(unnamed)` |

##### `unfreeze_full_state`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 60.3ms |   854 | 0.1ms | 6.2ms | `(unnamed)` |

##### `Typeops.execute`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 25.5ms |   192 | 0.1ms | 9.2ms | `(unnamed)` |

##### `Constr.hcons`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 19.6ms |   228 | 0.1ms | 8.7ms | `(unnamed)` |

##### `close_proof`

|      % |   Time | Count |  Mean |    Max | Thread      |
| -----: | -----: | ----: | ----: | -----: | ----------- |
| 100.0% | 18.3ms |   144 | 0.1ms | 11.7ms | `(unnamed)` |

##### `sort_and_universes_of_constr`

|      % |   Time | Count |   Mean |   Max | Thread      |
| -----: | -----: | ----: | -----: | ----: | ----------- |
| 100.0% | 17.0ms |   426 | 39.8µs | 9.6ms | `(unnamed)` |

##### `init`

|      % |   Time | Count |   Mean |    Max | Thread      |
| -----: | -----: | ----: | -----: | -----: | ----------- |
| 100.0% | 13.9ms |     1 | 13.9ms | 13.9ms | `(unnamed)` |

##### `HConstr.of_constr`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 10.7ms |   192 | 0.1ms | 0.6ms | `(unnamed)` |

##### `vm_compile`

|      % |  Time | Count |   Mean |   Max | Thread      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 6.8ms |   231 | 29.3µs | 1.5ms | `(unnamed)` |

##### `check-wf-univs`

|      % |  Time | Count |   Mean |   Max | Thread      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 5.7ms |   192 | 29.8µs | 0.1ms | `(unnamed)` |

##### `vm_conv`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 3.4ms |    12 | 0.3ms | 1.7ms | `(unnamed)` |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `command`

|      % |  Time | Count |  Mean |     Max | Parent    |
| -----: | ----: | ----: | ----: | ------: | --------- |
| 100.0% | 1.34s |   707 | 1.9ms | 108.6ms | `process` |

##### `interp`

|      % |    Time | Count |  Mean |    Max | Parent    |
| -----: | ------: | ----: | ----: | -----: | --------- |
| 100.0% | 919.6ms |   635 | 1.4ms | 61.7ms | `command` |

##### `Proofview.apply`

|      % |    Time | Count |  Mean |    Max | Parent             |
| -----: | ------: | ----: | ----: | -----: | ------------------ |
| 100.0% | 731.1ms |   408 | 1.8ms | 61.6ms | `interp`           |
|  13.7% | 100.2ms |    25 | 4.0ms | 21.9ms | `typeclass search` |
|   0.3% |   2.0ms |    17 | 0.1ms |  0.6ms | `Proofview.apply`  |
|  <0.1% |   0.2ms |     1 | 0.2ms |  0.2ms | `pretyping`        |

##### `parse_command`

|      % |    Time | Count |  Mean |    Max | Parent    |
| -----: | ------: | ----: | ----: | -----: | --------- |
| 100.0% | 186.2ms |   708 | 0.3ms | 60.2ms | `process` |

##### `interp-delayed-qed`

|      % |    Time | Count |  Mean |    Max | Parent    |
| -----: | ------: | ----: | ----: | -----: | --------- |
| 100.0% | 111.6ms |    72 | 1.6ms | 10.3ms | `command` |

##### `typeclass search`

|      % |    Time | Count |  Mean |    Max | Parent            |
| -----: | ------: | ----: | ----: | -----: | ----------------- |
| 100.0% | 100.9ms |    25 | 4.0ms | 21.9ms | `Proofview.apply` |

##### `synterp`

|      % |   Time | Count |  Mean |    Max | Parent    |
| -----: | -----: | ----: | ----: | -----: | --------- |
| 100.0% | 87.2ms |   635 | 0.1ms | 60.5ms | `command` |

##### `pretyping`

|     % |   Time | Count |   Mean |   Max | Parent            |
| ----: | -----: | ----: | -----: | ----: | ----------------- |
| 89.6% | 63.9ms | 2,703 | 23.6µs | 9.3ms | `Proofview.apply` |
| 10.4% |  7.5ms |   142 |  0.1ms | 0.5ms | `interp`          |

##### `intern`

|     % |   Time | Count |  Mean |    Max | Parent            |
| ----: | -----: | ----: | ----: | -----: | ----------------- |
| 79.0% | 50.7ms |   828 | 0.1ms | 16.9ms | `Proofview.apply` |
| 21.0% | 13.5ms |   135 | 0.1ms |  4.1ms | `interp`          |
|  0.1% | 35.0µs |     4 | 8.8µs | 11.0µs | `intern`          |

##### `kernel`

|     % |   Time | Count |   Mean |    Max | Parent                |
| ----: | -----: | ----: | -----: | -----: | --------------------- |
| 59.8% | 37.9ms |   284 |  0.1ms | 10.0ms | `interp-delayed-qed`  |
| 26.5% | 16.8ms |   191 |  0.1ms |  1.3ms | `interp`              |
| 11.2% |  7.1ms |   576 | 12.3µs |  1.3ms | `unfreeze_full_state` |
|  2.6% |  1.6ms |    32 |  0.1ms |  0.5ms | `process`             |

##### `unfreeze_full_state`

|     % |   Time | Count |   Mean |   Max | Parent    |
| ----: | -----: | ----: | -----: | ----: | --------- |
| 99.8% | 60.2ms |   851 |  0.1ms | 6.2ms | `command` |
|  0.2% |  0.1ms |     3 | 38.3µs | 0.1ms | `process` |

##### `Typeops.execute`

|     % |   Time | Count |   Mean |    Max | Parent               |
| ----: | -----: | ----: | -----: | -----: | -------------------- |
| 87.3% | 22.2ms |    68 |  0.3ms |  9.2ms | `interp-delayed-qed` |
| 11.6% |  3.0ms |   110 | 26.9µs |  0.5ms | `kernel`             |
|  1.1% |  0.3ms |    14 | 20.6µs | 29.0µs | `interp`             |

##### `Constr.hcons`

|     % |   Time | Count |   Mean |    Max | Parent               |
| ----: | -----: | ----: | -----: | -----: | -------------------- |
| 60.9% | 12.0ms |   140 |  0.1ms |  8.7ms | `kernel`             |
| 37.3% |  7.3ms |    68 |  0.1ms |  0.4ms | `interp-delayed-qed` |
|  1.9% |  0.4ms |    20 | 18.3µs | 26.0µs | `interp`             |

##### `close_proof`

|      % |   Time | Count |  Mean |    Max | Parent        |
| -----: | -----: | ----: | ----: | -----: | ------------- |
| 100.0% | 18.3ms |    72 | 0.3ms | 11.7ms | `command`     |
|  88.1% | 16.1ms |    72 | 0.2ms | 11.6ms | `close_proof` |

##### `sort_and_universes_of_constr`

|     % |   Time | Count |   Mean |   Max | Parent               |
| ----: | -----: | ----: | -----: | ----: | -------------------- |
| 78.3% | 13.3ms |    90 |  0.1ms | 9.6ms | `interp`             |
| 11.3% |  1.9ms |   192 | 10.0µs | 0.1ms | `check-wf-univs`     |
| 10.4% |  1.8ms |   144 | 12.2µs | 0.1ms | `interp-delayed-qed` |

##### `init`

|      % |   Time | Count |   Mean |    Max | Parent    |
| -----: | -----: | ----: | -----: | -----: | --------- |
| 100.0% | 13.9ms |     1 | 13.9ms | 13.9ms | `process` |

##### `HConstr.of_constr`

|     % |  Time | Count |   Mean |    Max | Parent               |
| ----: | ----: | ----: | -----: | -----: | -------------------- |
| 63.9% | 6.9ms |    68 |  0.1ms |  0.6ms | `interp-delayed-qed` |
| 32.8% | 3.5ms |   110 | 32.0µs |  0.4ms | `kernel`             |
|  3.4% | 0.4ms |    14 | 25.7µs | 45.0µs | `interp`             |

##### `vm_compile`

|     % |  Time | Count |   Mean |    Max | Parent            |
| ----: | ----: | ----: | -----: | -----: | ----------------- |
| 42.1% | 2.8ms |   137 | 20.8µs |  0.1ms | `intern`          |
| 33.0% | 2.2ms |    38 |  0.1ms |  1.5ms | `vm_conv`         |
| 11.7% | 0.8ms |    24 | 32.9µs |  0.1ms | `Proofview.apply` |
|  7.8% | 0.5ms |    10 |  0.1ms |  0.2ms | `kernel`          |
|  3.0% | 0.2ms |    14 | 14.3µs | 22.0µs | `interp`          |

##### `check-wf-univs`

|     % |  Time | Count |   Mean |    Max | Parent               |
| ----: | ----: | ----: | -----: | -----: | -------------------- |
| 53.9% | 3.1ms |   110 | 28.0µs |  0.1ms | `kernel`             |
| 40.3% | 2.3ms |    68 | 33.9µs |  0.1ms | `interp-delayed-qed` |
|  5.8% | 0.3ms |    14 | 23.9µs | 33.0µs | `interp`             |

##### `vm_conv`

|      % |  Time | Count |  Mean |   Max | Parent            |
| -----: | ----: | ----: | ----: | ----: | ----------------- |
| 100.0% | 3.4ms |    12 | 0.3ms | 1.7ms | `Typeops.execute` |

#### Children

Child spans with the largest contribution to each span's total time.

##### `process`

|     % |    Time | Count |   Mean |     Max | Child                 |
| ----: | ------: | ----: | -----: | ------: | --------------------- |
| 81.0% |   1.34s |   707 |  1.9ms | 108.6ms | `command`             |
| 11.2% | 186.2ms |   708 |  0.3ms |  60.2ms | `parse_command`       |
|  0.8% |  13.9ms |     1 | 13.9ms |  13.9ms | `init`                |
|  0.1% |   1.6ms |    32 |  0.1ms |   0.5ms | `kernel`              |
| <0.1% |   0.1ms |     3 | 38.3µs |   0.1ms | `unfreeze_full_state` |

##### `command`

|     % |    Time | Count |  Mean |    Max | Child                 |
| ----: | ------: | ----: | ----: | -----: | --------------------- |
| 68.5% | 919.6ms |   635 | 1.4ms | 61.7ms | `interp`              |
|  8.3% | 111.6ms |    72 | 1.6ms | 10.3ms | `interp-delayed-qed`  |
|  6.5% |  87.2ms |   635 | 0.1ms | 60.5ms | `synterp`             |
|  4.5% |  60.2ms |   851 | 0.1ms |  6.2ms | `unfreeze_full_state` |
|  1.4% |  18.3ms |    72 | 0.3ms | 11.7ms | `close_proof`         |

##### `interp`

|     % |    Time | Count |  Mean |    Max | Child                          |
| ----: | ------: | ----: | ----: | -----: | ------------------------------ |
| 79.5% | 731.1ms |   408 | 1.8ms | 61.6ms | `Proofview.apply`              |
|  1.8% |  16.8ms |   191 | 0.1ms |  1.3ms | `kernel`                       |
|  1.5% |  13.5ms |   135 | 0.1ms |  4.1ms | `intern`                       |
|  1.4% |  13.3ms |    90 | 0.1ms |  9.6ms | `sort_and_universes_of_constr` |
|  0.8% |   7.5ms |   142 | 0.1ms |  0.5ms | `pretyping`                    |

##### `Proofview.apply`

|     % |    Time | Count |   Mean |    Max | Child              |
| ----: | ------: | ----: | -----: | -----: | ------------------ |
| 13.8% | 100.9ms |    25 |  4.0ms | 21.9ms | `typeclass search` |
|  8.7% |  63.9ms | 2,703 | 23.6µs |  9.3ms | `pretyping`        |
|  6.9% |  50.7ms |   828 |  0.1ms | 16.9ms | `intern`           |
|  0.3% |   2.0ms |    17 |  0.1ms |  0.6ms | `Proofview.apply`  |
|  0.1% |   0.8ms |    24 | 32.9µs |  0.1ms | `vm_compile`       |

##### `interp-delayed-qed`

|     % |   Time | Count |   Mean |    Max | Child               |
| ----: | -----: | ----: | -----: | -----: | ------------------- |
| 34.0% | 37.9ms |   284 |  0.1ms | 10.0ms | `kernel`            |
| 19.9% | 22.2ms |    68 |  0.3ms |  9.2ms | `Typeops.execute`   |
|  6.6% |  7.3ms |    68 |  0.1ms |  0.4ms | `Constr.hcons`      |
|  6.1% |  6.9ms |    68 |  0.1ms |  0.6ms | `HConstr.of_constr` |
|  2.1% |  2.3ms |    68 | 33.9µs |  0.1ms | `check-wf-univs`    |

##### `typeclass search`

|     % |    Time | Count |  Mean |    Max | Child             |
| ----: | ------: | ----: | ----: | -----: | ----------------- |
| 99.3% | 100.2ms |    25 | 4.0ms | 21.9ms | `Proofview.apply` |

##### `pretyping`

|    % |  Time | Count |   Mean |   Max | Child             |
| ---: | ----: | ----: | -----: | ----: | ----------------- |
| 0.3% | 0.2ms |     1 |  0.2ms | 0.2ms | `Proofview.apply` |
| 0.2% | 0.2ms |     8 | 20.5µs | 0.1ms | `vm_compile`      |

##### `intern`

|    % |   Time | Count |   Mean |    Max | Child        |
| ---: | -----: | ----: | -----: | -----: | ------------ |
| 4.4% |  2.8ms |   137 | 20.8µs |  0.1ms | `vm_compile` |
| 0.1% | 35.0µs |     4 |  8.8µs | 11.0µs | `intern`     |

##### `kernel`

|     % |   Time | Count |   Mean |   Max | Child               |
| ----: | -----: | ----: | -----: | ----: | ------------------- |
| 18.8% | 12.0ms |   140 |  0.1ms | 8.7ms | `Constr.hcons`      |
|  5.5% |  3.5ms |   110 | 32.0µs | 0.4ms | `HConstr.of_constr` |
|  4.9% |  3.1ms |   110 | 28.0µs | 0.1ms | `check-wf-univs`    |
|  4.7% |  3.0ms |   110 | 26.9µs | 0.5ms | `Typeops.execute`   |
|  0.8% |  0.5ms |    10 |  0.1ms | 0.2ms | `vm_compile`        |

##### `unfreeze_full_state`

|     % |  Time | Count |   Mean |   Max | Child    |
| ----: | ----: | ----: | -----: | ----: | -------- |
| 11.8% | 7.1ms |   576 | 12.3µs | 1.3ms | `kernel` |

##### `Typeops.execute`

|     % |  Time | Count |  Mean |   Max | Child     |
| ----: | ----: | ----: | ----: | ----: | --------- |
| 13.2% | 3.4ms |    12 | 0.3ms | 1.7ms | `vm_conv` |

##### `close_proof`

|     % |   Time | Count |  Mean |    Max | Child         |
| ----: | -----: | ----: | ----: | -----: | ------------- |
| 88.1% | 16.1ms |    72 | 0.2ms | 11.6ms | `close_proof` |

##### `check-wf-univs`

|     % |  Time | Count |   Mean |   Max | Child                          |
| ----: | ----: | ----: | -----: | ----: | ------------------------------ |
| 33.5% | 1.9ms |   192 | 10.0µs | 0.1ms | `sort_and_universes_of_constr` |

##### `vm_conv`

|     % |  Time | Count |  Mean |   Max | Child        |
| ----: | ----: | ----: | ----: | ----: | ------------ |
| 66.6% | 2.2ms |    38 | 0.1ms | 1.5ms | `vm_compile` |

#### Longest instances

Instances of each span with the most time.

##### `process`

|      % |  Time | Start | Thread      | Attributes                                                                                                                                   |
| -----: | ----: | ----: | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.66s |   0ms | `(unnamed)` | `major_words=14,600,000 words, minor_words=318,000,000 words, major_collect=2 collections, minor_collect=13 collections, fname=profile.json` |

##### `command`

|    % |    Time |   Start | Thread      | Attributes                                                                                                                                                          |
| ---: | ------: | ------: | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 8.1% | 108.6ms |  48.1ms | `(unnamed)` | `cmd=From~Stdlib~Require~Import~ZAr..., major_words=7,940,000 words, minor_words=14,300,000 words, major_collect=1 collection, minor_collect=1 collection, line=13` |
| 4.6% |  61.8ms | 756.1ms | `(unnamed)` | `cmd=constructor;~auto~with~zarith., major_words=20,900 words, minor_words=34,800,000 words, major_collect=1 collection, minor_collect=1 collection, line=392`      |
| 3.7% |  49.3ms |   1.11s | `(unnamed)` | `cmd=replace~g~with~(1~*~g)~in~Hx';..., major_words=64 words, minor_words=6,490,000 words, major_collect=0 collections, minor_collect=0 collections, line=513`      |
| 3.6% |  48.6ms | 699.3ms | `(unnamed)` | `cmd=destruct~~(Zis_gcd_uniqueness_..., major_words=155,000 words, minor_words=13,100,000 words, major_collect=0 collections, minor_collect=1 collection, line=382` |
| 2.9% |  38.6ms | 563.1ms | `(unnamed)` | `cmd=intros~b~d~q~r;~destruct~1~as~..., major_words=55,800 words, minor_words=23,800,000 words, major_collect=0 collections, minor_collect=1 collection, line=311`  |

##### `interp`

|    % |   Time |   Start | Thread      | Attributes                                                                                                         |
| ---: | -----: | ------: | ----------- | ------------------------------------------------------------------------------------------------------------------ |
| 6.7% | 61.7ms | 756.1ms | `(unnamed)` | `major_words=20,900 words, minor_words=34,800,000 words, major_collect=1 collection, minor_collect=1 collection`   |
| 5.3% | 49.1ms |   1.11s | `(unnamed)` | `major_words=64 words, minor_words=6,470,000 words, major_collect=0 collections, minor_collect=0 collections`      |
| 5.3% | 48.5ms | 699.4ms | `(unnamed)` | `major_words=155,000 words, minor_words=13,100,000 words, major_collect=0 collections, minor_collect=1 collection` |
| 5.2% | 48.0ms | 108.7ms | `(unnamed)` | `major_words=33,600 words, minor_words=13,600,000 words, major_collect=0 collections, minor_collect=0 collections` |
| 4.2% | 38.5ms | 563.2ms | `(unnamed)` | `major_words=55,800 words, minor_words=23,800,000 words, major_collect=0 collections, minor_collect=1 collection`  |

##### `Proofview.apply`

|    % |   Time |   Start | Thread      | Attributes                                                                                                         |
| ---: | -----: | ------: | ----------- | ------------------------------------------------------------------------------------------------------------------ |
| 8.4% | 61.6ms | 756.1ms | `(unnamed)` | `major_words=20,900 words, minor_words=34,800,000 words, major_collect=1 collection, minor_collect=1 collection`   |
| 6.7% | 48.9ms |   1.11s | `(unnamed)` | `major_words=64 words, minor_words=6,450,000 words, major_collect=0 collections, minor_collect=0 collections`      |
| 6.6% | 48.5ms | 699.4ms | `(unnamed)` | `major_words=155,000 words, minor_words=13,100,000 words, major_collect=0 collections, minor_collect=1 collection` |
| 5.2% | 38.4ms | 563.2ms | `(unnamed)` | `major_words=55,800 words, minor_words=23,800,000 words, major_collect=0 collections, minor_collect=1 collection`  |
| 3.5% | 25.3ms | 977.9ms | `(unnamed)` | `major_words=106,000 words, minor_words=7,300,000 words, major_collect=0 collections, minor_collect=1 collection`  |

##### `parse_command`

|     % |   Time |   Start | Thread      | Attributes                                                                                                      |
| ----: | -----: | ------: | ----------- | --------------------------------------------------------------------------------------------------------------- |
| 32.3% | 60.2ms | 889.9ms | `(unnamed)` | `major_words=0 words, minor_words=2,660 words, major_collect=0 collections, minor_collect=0 collections`        |
| 30.3% | 56.5ms | 291.1ms | `(unnamed)` | `major_words=3,340,000 words, minor_words=7,220 words, major_collect=0 collections, minor_collect=1 collection` |
|  2.9% |  5.4ms |   1.54s | `(unnamed)` | `major_words=0 words, minor_words=21,000 words, major_collect=0 collections, minor_collect=0 collections`       |
|  1.5% |  2.9ms |   1.05s | `(unnamed)` | `major_words=0 words, minor_words=48,800 words, major_collect=0 collections, minor_collect=0 collections`       |
|  1.0% |  1.9ms |   1.21s | `(unnamed)` | `major_words=8,190 words, minor_words=6,570 words, major_collect=0 collections, minor_collect=0 collections`    |

##### `interp-delayed-qed`

|    % |   Time |   Start | Thread      | Attributes                                                                                                     |
| ---: | -----: | ------: | ----------- | -------------------------------------------------------------------------------------------------------------- |
| 9.3% | 10.3ms |   1.56s | `(unnamed)` | `major_words=4,820 words, minor_words=598,000 words, major_collect=0 collections, minor_collect=0 collections` |
| 8.7% |  9.7ms |   1.32s | `(unnamed)` | `major_words=206 words, minor_words=138,000 words, major_collect=0 collections, minor_collect=0 collections`   |
| 8.5% |  9.5ms | 848.4ms | `(unnamed)` | `major_words=1,500 words, minor_words=548,000 words, major_collect=0 collections, minor_collect=0 collections` |
| 7.6% |  8.5ms |   1.27s | `(unnamed)` | `major_words=690 words, minor_words=218,000 words, major_collect=0 collections, minor_collect=0 collections`   |
| 5.8% |  6.4ms | 553.4ms | `(unnamed)` | `major_words=592 words, minor_words=286,000 words, major_collect=0 collections, minor_collect=0 collections`   |

##### `typeclass search`

|     % |   Time |   Start | Thread      | Attributes                                                                                                    |
| ----: | -----: | ------: | ----------- | ------------------------------------------------------------------------------------------------------------- |
| 21.7% | 21.9ms | 860.7ms | `(unnamed)` | `major_words=10 words, minor_words=8,910,000 words, major_collect=0 collections, minor_collect=0 collections` |
| 18.5% | 18.7ms | 425.6ms | `(unnamed)` | `major_words=0 words, minor_words=4,030,000 words, major_collect=0 collections, minor_collect=0 collections`  |
| 18.0% | 18.2ms | 372.8ms | `(unnamed)` | `major_words=0 words, minor_words=4,240,000 words, major_collect=0 collections, minor_collect=0 collections`  |
| 15.5% | 15.6ms | 242.2ms | `(unnamed)` | `major_words=10 words, minor_words=1,030,000 words, major_collect=0 collections, minor_collect=0 collections` |
| 12.4% | 12.5ms | 392.3ms | `(unnamed)` | `major_words=0 words, minor_words=4,970,000 words, major_collect=0 collections, minor_collect=0 collections`  |

##### `synterp`

|     % |   Time |   Start | Thread      | Attributes                                                                                                       |
| ----: | -----: | ------: | ----------- | ---------------------------------------------------------------------------------------------------------------- |
| 69.4% | 60.5ms |  48.1ms | `(unnamed)` | `major_words=7,900,000 words, minor_words=649,000 words, major_collect=1 collection, minor_collect=1 collection` |
| 13.5% | 11.7ms | 173.6ms | `(unnamed)` | `major_words=512,000 words, minor_words=97,200 words, major_collect=0 collections, minor_collect=0 collections`  |
|  5.8% |  5.1ms | 156.9ms | `(unnamed)` | `major_words=571,000 words, minor_words=70,500 words, major_collect=0 collections, minor_collect=0 collections`  |
|  4.4% |  3.8ms | 193.5ms | `(unnamed)` | `major_words=213,000 words, minor_words=219,000 words, major_collect=0 collections, minor_collect=0 collections` |
|  0.3% |  0.3ms | 168.2ms | `(unnamed)` | `major_words=26,400 words, minor_words=22,700 words, major_collect=0 collections, minor_collect=0 collections`   |

##### `pretyping`

|     % |  Time |   Start | Thread      | Attributes                                                                                                      |
| ----: | ----: | ------: | ----------- | --------------------------------------------------------------------------------------------------------------- |
| 13.1% | 9.3ms |   1.06s | `(unnamed)` | `major_words=0 words, minor_words=5,610 words, major_collect=0 collections, minor_collect=0 collections`        |
| 12.6% | 9.0ms | 247.7ms | `(unnamed)` | `major_words=0 words, minor_words=345 words, major_collect=0 collections, minor_collect=0 collections`          |
|  5.2% | 3.7ms |   1.49s | `(unnamed)` | `major_words=0 words, minor_words=514 words, major_collect=0 collections, minor_collect=0 collections`          |
|  3.4% | 2.4ms |   1.01s | `(unnamed)` | `major_words=0 words, minor_words=345 words, major_collect=0 collections, minor_collect=0 collections`          |
|  1.3% | 0.9ms |   1.32s | `(unnamed)` | `major_words=18,300 words, minor_words=122,000 words, major_collect=0 collections, minor_collect=0 collections` |

##### `intern`

|     % |   Time |   Start | Thread      | Attributes                                                                                                |
| ----: | -----: | ------: | ----------- | --------------------------------------------------------------------------------------------------------- |
| 26.4% | 16.9ms | 672.6ms | `(unnamed)` | `major_words=0 words, minor_words=1,090 words, major_collect=0 collections, minor_collect=0 collections`  |
| 10.9% |  7.0ms | 699.5ms | `(unnamed)` | `major_words=0 words, minor_words=745 words, major_collect=0 collections, minor_collect=0 collections`    |
|  9.9% |  6.4ms |   1.18s | `(unnamed)` | `major_words=0 words, minor_words=10,600 words, major_collect=0 collections, minor_collect=0 collections` |
|  6.4% |  4.1ms | 231.3ms | `(unnamed)` | `major_words=0 words, minor_words=4,860 words, major_collect=0 collections, minor_collect=0 collections`  |
|  2.2% |  1.4ms | 365.8ms | `(unnamed)` | `major_words=0 words, minor_words=610 words, major_collect=0 collections, minor_collect=0 collections`    |

##### `kernel`

|     % |   Time |   Start | Thread      | Attributes                                                                                                     |
| ----: | -----: | ------: | ----------- | -------------------------------------------------------------------------------------------------------------- |
| 15.8% | 10.0ms |   1.56s | `(unnamed)` | `major_words=4,820 words, minor_words=557,000 words, major_collect=0 collections, minor_collect=0 collections` |
| 11.1% |  7.1ms |   1.27s | `(unnamed)` | `major_words=40 words, minor_words=38,100 words, major_collect=0 collections, minor_collect=0 collections`     |
|  6.5% |  4.1ms | 553.5ms | `(unnamed)` | `major_words=0 words, minor_words=49 words, major_collect=0 collections, minor_collect=0 collections`          |
|  2.0% |  1.3ms | 286.5ms | `(unnamed)` | `major_words=0 words, minor_words=47 words, major_collect=0 collections, minor_collect=0 collections`          |
|  2.0% |  1.3ms | 128.6ms | `(unnamed)` | `major_words=9,920 words, minor_words=304,000 words, major_collect=0 collections, minor_collect=0 collections` |

##### `unfreeze_full_state`

|     % |  Time |   Start | Thread      | Attributes                                                                                                |
| ----: | ----: | ------: | ----------- | --------------------------------------------------------------------------------------------------------- |
| 10.3% | 6.2ms |   1.36s | `(unnamed)` | `major_words=0 words, minor_words=46,200 words, major_collect=0 collections, minor_collect=0 collections` |
|  9.8% | 5.9ms |   1.56s | `(unnamed)` | `major_words=0 words, minor_words=46,200 words, major_collect=0 collections, minor_collect=0 collections` |
|  7.8% | 4.7ms | 505.1ms | `(unnamed)` | `major_words=0 words, minor_words=46,200 words, major_collect=0 collections, minor_collect=0 collections` |
|  3.2% | 1.9ms | 622.7ms | `(unnamed)` | `major_words=0 words, minor_words=46,300 words, major_collect=0 collections, minor_collect=0 collections` |
|  2.4% | 1.5ms | 286.4ms | `(unnamed)` | `major_words=0 words, minor_words=46,200 words, major_collect=0 collections, minor_collect=0 collections` |

##### `Typeops.execute`

|     % |  Time |   Start | Thread      | Attributes                                                                                                 |
| ----: | ----: | ------: | ----------- | ---------------------------------------------------------------------------------------------------------- |
| 36.3% | 9.2ms |   1.32s | `(unnamed)` | `major_words=0 words, minor_words=16,200 words, major_collect=0 collections, minor_collect=0 collections`  |
| 10.4% | 2.6ms | 751.5ms | `(unnamed)` | `major_words=0 words, minor_words=307,000 words, major_collect=0 collections, minor_collect=0 collections` |
|  3.5% | 0.9ms |   1.32s | `(unnamed)` | `major_words=0 words, minor_words=310,000 words, major_collect=0 collections, minor_collect=0 collections` |
|  3.0% | 0.8ms | 558.4ms | `(unnamed)` | `major_words=0 words, minor_words=124,000 words, major_collect=0 collections, minor_collect=0 collections` |
|  2.6% | 0.7ms | 848.9ms | `(unnamed)` | `major_words=0 words, minor_words=315,000 words, major_collect=0 collections, minor_collect=0 collections` |

##### `Constr.hcons`

|     % |  Time |   Start | Thread      | Attributes                                                                                                    |
| ----: | ----: | ------: | ----------- | ------------------------------------------------------------------------------------------------------------- |
| 44.1% | 8.7ms |   1.57s | `(unnamed)` | `major_words=2,450 words, minor_words=85,500 words, major_collect=0 collections, minor_collect=0 collections` |
|  2.1% | 0.4ms |   1.16s | `(unnamed)` | `major_words=2,490 words, minor_words=89,900 words, major_collect=0 collections, minor_collect=0 collections` |
|  2.0% | 0.4ms | 559.2ms | `(unnamed)` | `major_words=514 words, minor_words=26,600 words, major_collect=0 collections, minor_collect=0 collections`   |
|  1.6% | 0.3ms |   1.21s | `(unnamed)` | `major_words=610 words, minor_words=23,300 words, major_collect=0 collections, minor_collect=0 collections`   |
|  1.6% | 0.3ms | 849.6ms | `(unnamed)` | `major_words=1,400 words, minor_words=65,600 words, major_collect=0 collections, minor_collect=0 collections` |

##### `close_proof`

|     % |   Time |   Start | Thread      | Attributes                                                                                                 |
| ----: | -----: | ------: | ----------- | ---------------------------------------------------------------------------------------------------------- |
| 63.7% | 11.7ms |   1.55s | `(unnamed)` | `major_words=0 words, minor_words=67,100 words, major_collect=0 collections, minor_collect=0 collections`  |
| 63.5% | 11.6ms |   1.55s | `(unnamed)` | `major_words=0 words, minor_words=61,600 words, major_collect=0 collections, minor_collect=0 collections`  |
|  4.0% |  0.7ms |   1.47s | `(unnamed)` | `major_words=0 words, minor_words=22,700 words, major_collect=0 collections, minor_collect=0 collections`  |
|  1.7% |  0.3ms | 847.8ms | `(unnamed)` | `major_words=0 words, minor_words=116,000 words, major_collect=0 collections, minor_collect=0 collections` |
|  1.6% |  0.3ms | 847.9ms | `(unnamed)` | `major_words=0 words, minor_words=110,000 words, major_collect=0 collections, minor_collect=0 collections` |

##### `sort_and_universes_of_constr`

|     % |  Time |   Start | Thread      | Attributes                                                                                               |
| ----: | ----: | ------: | ----------- | -------------------------------------------------------------------------------------------------------- |
| 56.8% | 9.6ms | 413.0ms | `(unnamed)` | `major_words=0 words, minor_words=93 words, major_collect=0 collections, minor_collect=0 collections`    |
| 15.3% | 2.6ms |   1.26s | `(unnamed)` | `major_words=0 words, minor_words=193 words, major_collect=0 collections, minor_collect=0 collections`   |
|  0.8% | 0.1ms | 889.4ms | `(unnamed)` | `major_words=0 words, minor_words=69 words, major_collect=0 collections, minor_collect=0 collections`    |
|  0.6% | 0.1ms | 215.9ms | `(unnamed)` | `major_words=0 words, minor_words=66 words, major_collect=0 collections, minor_collect=0 collections`    |
|  0.4% | 0.1ms |   1.56s | `(unnamed)` | `major_words=0 words, minor_words=3,580 words, major_collect=0 collections, minor_collect=0 collections` |

##### `init`

|      % |   Time | Start | Thread      | Attributes                                                                                                       |
| -----: | -----: | ----: | ----------- | ---------------------------------------------------------------------------------------------------------------- |
| 100.0% | 13.9ms |   0ms | `(unnamed)` | `major_words=273,000 words, minor_words=597,000 words, major_collect=0 collections, minor_collect=3 collections` |

##### `HConstr.of_constr`

|    % |  Time |   Start | Thread      | Attributes                                                                                                   |
| ---: | ----: | ------: | ----------- | ------------------------------------------------------------------------------------------------------------ |
| 5.8% | 0.6ms | 750.7ms | `(unnamed)` | `major_words=60 words, minor_words=66,800 words, major_collect=0 collections, minor_collect=0 collections`   |
| 5.7% | 0.6ms |   1.21s | `(unnamed)` | `major_words=6 words, minor_words=30,500 words, major_collect=0 collections, minor_collect=0 collections`    |
| 4.0% | 0.4ms |   1.56s | `(unnamed)` | `major_words=174 words, minor_words=114,000 words, major_collect=0 collections, minor_collect=0 collections` |
| 2.7% | 0.3ms |   1.16s | `(unnamed)` | `major_words=92 words, minor_words=94,200 words, major_collect=0 collections, minor_collect=0 collections`   |
| 2.6% | 0.3ms |   1.31s | `(unnamed)` | `major_words=56 words, minor_words=78,500 words, major_collect=0 collections, minor_collect=0 collections`   |

##### `vm_compile`

|     % |  Time |   Start | Thread      | Attributes                                                                                                    |
| ----: | ----: | ------: | ----------- | ------------------------------------------------------------------------------------------------------------- |
| 22.7% | 1.5ms | 752.0ms | `(unnamed)` | `major_words=0 words, minor_words=6,100 words, major_collect=0 collections, minor_collect=0 collections`      |
|  2.8% | 0.2ms |   1.56s | `(unnamed)` | `major_words=2,100 words, minor_words=54,500 words, major_collect=0 collections, minor_collect=0 collections` |
|  1.5% | 0.1ms |   1.35s | `(unnamed)` | `major_words=0 words, minor_words=1,040 words, major_collect=0 collections, minor_collect=0 collections`      |
|  1.5% | 0.1ms | 279.7ms | `(unnamed)` | `major_words=268 words, minor_words=19,600 words, major_collect=0 collections, minor_collect=0 collections`   |
|  1.4% | 0.1ms | 737.8ms | `(unnamed)` | `major_words=0 words, minor_words=6,070 words, major_collect=0 collections, minor_collect=0 collections`      |

##### `check-wf-univs`

|    % |  Time |   Start | Thread      | Attributes                                                                                               |
| ---: | ----: | ------: | ----------- | -------------------------------------------------------------------------------------------------------- |
| 1.8% | 0.1ms |   1.46s | `(unnamed)` | `major_words=0 words, minor_words=6,030 words, major_collect=0 collections, minor_collect=0 collections` |
| 1.6% | 0.1ms | 751.4ms | `(unnamed)` | `major_words=0 words, minor_words=7,970 words, major_collect=0 collections, minor_collect=0 collections` |
| 1.5% | 0.1ms | 219.0ms | `(unnamed)` | `major_words=0 words, minor_words=5,600 words, major_collect=0 collections, minor_collect=0 collections` |
| 1.2% | 0.1ms |   1.21s | `(unnamed)` | `major_words=0 words, minor_words=6,700 words, major_collect=0 collections, minor_collect=0 collections` |
| 1.1% | 0.1ms | 630.6ms | `(unnamed)` | `major_words=0 words, minor_words=5,700 words, major_collect=0 collections, minor_collect=0 collections` |

##### `vm_conv`

|     % |  Time |   Start | Thread      | Attributes                                                                                                |
| ----: | ----: | ------: | ----------- | --------------------------------------------------------------------------------------------------------- |
| 50.9% | 1.7ms | 752.0ms | `(unnamed)` | `major_words=0 words, minor_words=25,100 words, major_collect=0 collections, minor_collect=0 collections` |
|  9.1% | 0.3ms |   1.32s | `(unnamed)` | `major_words=0 words, minor_words=65,900 words, major_collect=0 collections, minor_collect=0 collections` |
|  7.8% | 0.3ms | 558.7ms | `(unnamed)` | `major_words=0 words, minor_words=24,800 words, major_collect=0 collections, minor_collect=0 collections` |
|  6.3% | 0.2ms |   1.32s | `(unnamed)` | `major_words=0 words, minor_words=44,500 words, major_collect=0 collections, minor_collect=0 collections` |
|  3.5% | 0.1ms | 616.7ms | `(unnamed)` | `major_words=0 words, minor_words=24,700 words, major_collect=0 collections, minor_collect=0 collections` |

### Count

Thread spans with the most occurrences recorded.

|     % | Count | Span                                |
| ----: | ----: | ----------------------------------- |
| 26.8% | 2,845 | `pretyping`                         |
| 10.2% | 1,083 | `kernel`                            |
|  9.1% |   967 | `intern`                            |
|  8.0% |   854 | `unfreeze_full_state`               |
|  6.7% |   708 | `parse_command`                     |
|  6.7% |   707 | `command`                           |
|  6.0% |   635 | `interp`                            |
|  6.0% |   635 | `synterp`                           |
|  4.2% |   451 | `Proofview.apply`                   |
|  4.0% |   426 | `sort_and_universes_of_constr`      |
|  2.2% |   231 | `vm_compile`                        |
|  2.1% |   228 | `Constr.hcons`                      |
|  1.8% |   192 | `HConstr.of_constr`                 |
|  1.8% |   192 | `Typeops.execute`                   |
|  1.8% |   192 | `check-wf-univs`                    |
|  1.4% |   144 | `close_proof`                       |
|  0.7% |    72 | `interp-delayed-qed`                |
|  0.2% |    25 | `typeclass search`                  |
|  0.1% |    12 | `vm_conv`                           |
|  0.1% |    11 | `compute_implicits_explanation_gen` |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % | Count | Span                                |
| ----: | ----: | ----------------------------------- |
| 26.8% | 2,845 | `pretyping`                         |
| 10.2% | 1,083 | `kernel`                            |
|  9.1% |   967 | `intern`                            |
|  8.0% |   854 | `unfreeze_full_state`               |
|  6.7% |   707 | `command`                           |
|  6.0% |   635 | `interp`                            |
|  6.0% |   635 | `synterp`                           |
|  4.2% |   451 | `Proofview.apply`                   |
|  4.0% |   426 | `sort_and_universes_of_constr`      |
|  2.2% |   231 | `vm_compile`                        |
|  2.1% |   228 | `Constr.hcons`                      |
|  1.8% |   192 | `HConstr.of_constr`                 |
|  1.8% |   192 | `Typeops.execute`                   |
|  1.8% |   192 | `check-wf-univs`                    |
|  1.4% |   144 | `close_proof`                       |
|  0.7% |    72 | `interp-delayed-qed`                |
|  0.2% |    25 | `typeclass search`                  |
|  0.1% |    12 | `vm_conv`                           |
|  0.1% |    11 | `compute_implicits_explanation_gen` |
|  0.1% |    11 | `compute_implicits_names`           |

##### Parsing

|    % | Count | Span            |
| ---: | ----: | --------------- |
| 6.7% |   708 | `parse_command` |

## Gauges

Gauges with the most readings. Means are weighted by how long each level lasted.

| Gauge       | Readings |               Min |           Mean |                   Max |   First |       Last | Trend                  |
| ----------- | -------: | ----------------: | -------------: | --------------------: | ------: | ---------: | ---------------------- |
| `Heap size` |   10,623 | 633,344 at 13.9ms | 14,370,792.461 | 15,871,488 at 347.6ms | 633,344 | 15,871,488 | `▁▆▆▆████████████████` |
