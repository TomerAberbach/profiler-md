# Sampling profile diff

Spent 6.87s → 7.28s (+403.34ms, +5.9%).

| Category    | Change |     Delta |             % |              Time |
| ----------- | -----: | --------: | ------------: | ----------------: |
| Ours        |  +6.9% | +454.74ms | 95.9% → 96.8% |     6.59s → 7.04s |
| Native      | -18.2% |  -51.41ms |   4.1% → 3.2% | 283.0ms → 231.5ms |
| Third-party |  +0.6% |  +12.33µs |         <0.1% |             2.0ms |

Paths starting with `./` or `../` are relative to `/src/black/src/`.

## Hottest functions

### Self time

#### Regressions

Functions with the largest increase in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |            % |              Time | Function                         | Location                                 |
| ------: | --------: | -----------: | ----------------: | -------------------------------- | ---------------------------------------- |
|  +54.4% | +257.04ms | 6.9% → 10.0% | 472.4ms → 729.4ms | `visit_default`                  | `./black/linegen.py:134`                 |
|  +16.9% | +106.81ms | 9.2% → 10.2% | 632.7ms → 739.5ms | `_addtoken`                      | `./blib2to3/pgen2/parse.py:290 → 278`    |
|  +35.9% | +105.06ms |  4.3% → 5.5% | 292.8ms → 397.9ms | `generate_tokens`                | `./blib2to3/pgen2/tokenize.py:565 → 554` |
|     new |  +81.41ms |  0.0% → 1.1% |      0ms → 81.4ms | `is_def`                         | `./black/lines.py:149`                   |
|  +50.7% |  +73.34ms |  2.1% → 3.0% | 144.6ms → 217.9ms | `visit_stmt`                     | `./black/linegen.py:199`                 |
| +580.1% |  +68.97ms |  0.2% → 1.1% |   11.9ms → 80.9ms | `visit_suite`                    | `./black/linegen.py:288`                 |
|  +24.6% |  +63.37ms |  3.7% → 4.4% | 257.6ms → 321.0ms | `convert`                        | `./blib2to3/pytree.py:486 → 475`         |
|  +21.5% |  +40.21ms |  2.7% → 3.1% | 186.6ms → 226.8ms | `_format_str_once`               | `./black/__init__.py:1236 → 1215`        |
|  +14.9% |  +34.23ms |  3.4% → 3.6% | 230.2ms → 264.5ms | `get_features_used`              | `./black/__init__.py:1307 → 1286`        |
|  +12.1% |  +27.62ms |  3.3% → 3.5% | 227.7ms → 255.3ms | `_stringify_ast_with_new_parent` | `./black/parsing.py:166 → 174`           |
|   +7.8% |  +24.78ms |  4.6% → 4.7% | 318.1ms → 342.9ms | `pop`                            | `./blib2to3/pgen2/parse.py:398 → 386`    |
|  +10.5% |  +22.00ms |  3.0% → 3.2% | 209.5ms → 231.5ms | `compile`                        | `<built-in>`                             |
|  +22.9% |  +20.81ms |  1.3% → 1.5% |  90.9ms → 111.7ms | `addtoken`                       | `./blib2to3/pgen2/parse.py:242 → 230`    |
|  +28.8% |  +20.35ms |  1.0% → 1.3% |   70.7ms → 91.1ms | `prefix`                         | `./blib2to3/pytree.py:480 → 469`         |
|  +17.0% |  +19.82ms |  1.7% → 1.9% | 116.7ms → 136.6ms | `pre_order`                      | `./blib2to3/pytree.py:314 → 303`         |
|   +2.8% |  +14.42ms |  7.4% → 7.2% | 510.6ms → 525.1ms | `_stringify_ast`                 | `./black/parsing.py:174 → 182`           |
|  +70.2% |  +13.17ms |  0.3% → 0.4% |   18.7ms → 31.9ms | `assert_equivalent`              | `./black/__init__.py:1524 → 1510`        |
|  +16.0% |  +11.99ms |  1.1% → 1.2% |   75.0ms → 87.0ms | `<module>`                       | `./black/__init__.py:1`                  |
|   +5.9% |  +11.69ms |         2.9% | 199.4ms → 211.0ms | `parse_tokens`                   | `./blib2to3/pgen2/driver.py:114`         |
|  +11.0% |   +8.31ms |  1.1% → 1.2% |   75.6ms → 83.9ms | `leaves`                         | `./blib2to3/pytree.py:221 → 210`         |

##### Ours

|  Change |     Delta |            % |              Time | Function                         | Location                                 |
| ------: | --------: | -----------: | ----------------: | -------------------------------- | ---------------------------------------- |
|  +54.4% | +257.04ms | 6.9% → 10.0% | 472.4ms → 729.4ms | `visit_default`                  | `./black/linegen.py:134`                 |
|  +16.9% | +106.81ms | 9.2% → 10.2% | 632.7ms → 739.5ms | `_addtoken`                      | `./blib2to3/pgen2/parse.py:290 → 278`    |
|  +35.9% | +105.06ms |  4.3% → 5.5% | 292.8ms → 397.9ms | `generate_tokens`                | `./blib2to3/pgen2/tokenize.py:565 → 554` |
|     new |  +81.41ms |  0.0% → 1.1% |      0ms → 81.4ms | `is_def`                         | `./black/lines.py:149`                   |
|  +50.7% |  +73.34ms |  2.1% → 3.0% | 144.6ms → 217.9ms | `visit_stmt`                     | `./black/linegen.py:199`                 |
| +580.1% |  +68.97ms |  0.2% → 1.1% |   11.9ms → 80.9ms | `visit_suite`                    | `./black/linegen.py:288`                 |
|  +24.6% |  +63.37ms |  3.7% → 4.4% | 257.6ms → 321.0ms | `convert`                        | `./blib2to3/pytree.py:486 → 475`         |
|  +21.5% |  +40.21ms |  2.7% → 3.1% | 186.6ms → 226.8ms | `_format_str_once`               | `./black/__init__.py:1236 → 1215`        |
|  +14.9% |  +34.23ms |  3.4% → 3.6% | 230.2ms → 264.5ms | `get_features_used`              | `./black/__init__.py:1307 → 1286`        |
|  +12.1% |  +27.62ms |  3.3% → 3.5% | 227.7ms → 255.3ms | `_stringify_ast_with_new_parent` | `./black/parsing.py:166 → 174`           |
|   +7.8% |  +24.78ms |  4.6% → 4.7% | 318.1ms → 342.9ms | `pop`                            | `./blib2to3/pgen2/parse.py:398 → 386`    |
|  +22.9% |  +20.81ms |  1.3% → 1.5% |  90.9ms → 111.7ms | `addtoken`                       | `./blib2to3/pgen2/parse.py:242 → 230`    |
|  +28.8% |  +20.35ms |  1.0% → 1.3% |   70.7ms → 91.1ms | `prefix`                         | `./blib2to3/pytree.py:480 → 469`         |
|  +17.0% |  +19.82ms |  1.7% → 1.9% | 116.7ms → 136.6ms | `pre_order`                      | `./blib2to3/pytree.py:314 → 303`         |
|   +2.8% |  +14.42ms |  7.4% → 7.2% | 510.6ms → 525.1ms | `_stringify_ast`                 | `./black/parsing.py:174 → 182`           |
|  +70.2% |  +13.17ms |  0.3% → 0.4% |   18.7ms → 31.9ms | `assert_equivalent`              | `./black/__init__.py:1524 → 1510`        |
|  +16.0% |  +11.99ms |  1.1% → 1.2% |   75.0ms → 87.0ms | `<module>`                       | `./black/__init__.py:1`                  |
|   +5.9% |  +11.69ms |         2.9% | 199.4ms → 211.0ms | `parse_tokens`                   | `./blib2to3/pgen2/driver.py:114`         |
|  +11.0% |   +8.31ms |  1.1% → 1.2% |   75.6ms → 83.9ms | `leaves`                         | `./blib2to3/pytree.py:221 → 210`         |
|  +13.8% |   +5.25ms |         0.6% |   38.0ms → 43.2ms | `__next__`                       | `./blib2to3/pgen2/driver.py:80`          |

##### Native

| Change |    Delta |           % |              Time | Function  | Location     |
| -----: | -------: | ----------: | ----------------: | --------- | ------------ |
| +10.5% | +22.00ms | 3.0% → 3.2% | 209.5ms → 231.5ms | `compile` | `<built-in>` |

#### Improvements

Functions with the largest decrease in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |             % |              Time | Function                          | Location                              |
| ------: | --------: | ------------: | ----------------: | --------------------------------- | ------------------------------------- |
|  -19.2% | -262.94ms | 19.9% → 15.2% |     1.37s → 1.10s | `visit`                           | `./black/nodes.py:163 → 152`          |
| removed | -101.79ms |   1.5% → 0.0% |     101.8ms → 0ms | `update_sibling_maps`             | `./blib2to3/pytree.py:369`            |
| removed |  -73.41ms |   1.1% → 0.0% |      73.4ms → 0ms | `Pattern.match`                   | `<built-in>`                          |
| removed |  -72.82ms |   1.1% → 0.0% |      72.8ms → 0ms | `preceding_leaf`                  | `./black/nodes.py:441`                |
|  -14.1% |  -35.95ms |   3.7% → 3.0% | 254.1ms → 218.2ms | `__init__`                        | `./blib2to3/pytree.py:400 → 389`      |
|  -25.3% |  -21.53ms |   1.2% → 0.9% |   85.0ms → 63.4ms | `_maybe_empty_lines`              | `./black/lines.py:610 → 599`          |
|  -14.6% |  -19.47ms |   1.9% → 1.6% | 133.2ms → 113.8ms | `push`                            | `./blib2to3/pgen2/parse.py:386 → 374` |
|  -50.7% |  -14.33ms |   0.4% → 0.2% |   28.3ms → 13.9ms | `visit_simple_stmt`               | `./black/linegen.py:295`              |
|  -23.5% |   -8.02ms |   0.5% → 0.4% |   34.1ms → 26.0ms | `visit_default`                   | `./black/nodes.py:187 → 176`          |
|  -87.6% |   -7.05ms |  0.1% → <0.1% |     8.1ms → 1.0ms | `visit_funcdef`                   | `./black/linegen.py:254`              |
|   -4.7% |   -5.16ms |   1.6% → 1.4% | 110.3ms → 105.1ms | `run_transformer`                 | `./black/linegen.py:1755 → 1771`      |
|   -7.5% |   -4.03ms |   0.8% → 0.7% |   54.0ms → 50.0ms | `shift`                           | `./blib2to3/pgen2/parse.py:373 → 361` |
|  -12.0% |   -2.62ms |          0.3% |   21.8ms → 19.2ms | `maybe_empty_lines`               | `./black/lines.py:560 → 549`          |
| removed |   -2.18ms |  <0.1% → 0.0% |       2.2ms → 0ms | `append`                          | `./black/lines.py:63`                 |
|  -18.8% |   -1.04ms |          0.1% |     5.5ms → 4.5ms | `check_stability_and_equivalence` | `./black/__init__.py:1037 → 1042`     |
|   -0.2% |   -0.68ms |   4.1% → 3.9% | 282.5ms → 281.8ms | `transform_line`                  | `./black/linegen.py:601`              |
|   -0.9% |   -0.35ms |          0.5% |   37.4ms → 37.0ms | `convert_one_fmt_off_pair`        | `./black/comments.py:177`             |
| removed |   -0.11ms |  <0.1% → 0.0% |       0.1ms → 0ms | `_parse_single_version`           | `./black/parsing.py:117 → 125`        |

##### Ours

|  Change |     Delta |             % |              Time | Function                          | Location                              |
| ------: | --------: | ------------: | ----------------: | --------------------------------- | ------------------------------------- |
|  -19.2% | -262.94ms | 19.9% → 15.2% |     1.37s → 1.10s | `visit`                           | `./black/nodes.py:163 → 152`          |
| removed | -101.79ms |   1.5% → 0.0% |     101.8ms → 0ms | `update_sibling_maps`             | `./blib2to3/pytree.py:369`            |
| removed |  -72.82ms |   1.1% → 0.0% |      72.8ms → 0ms | `preceding_leaf`                  | `./black/nodes.py:441`                |
|  -14.1% |  -35.95ms |   3.7% → 3.0% | 254.1ms → 218.2ms | `__init__`                        | `./blib2to3/pytree.py:400 → 389`      |
|  -25.3% |  -21.53ms |   1.2% → 0.9% |   85.0ms → 63.4ms | `_maybe_empty_lines`              | `./black/lines.py:610 → 599`          |
|  -14.6% |  -19.47ms |   1.9% → 1.6% | 133.2ms → 113.8ms | `push`                            | `./blib2to3/pgen2/parse.py:386 → 374` |
|  -50.7% |  -14.33ms |   0.4% → 0.2% |   28.3ms → 13.9ms | `visit_simple_stmt`               | `./black/linegen.py:295`              |
|  -23.5% |   -8.02ms |   0.5% → 0.4% |   34.1ms → 26.0ms | `visit_default`                   | `./black/nodes.py:187 → 176`          |
|  -87.6% |   -7.05ms |  0.1% → <0.1% |     8.1ms → 1.0ms | `visit_funcdef`                   | `./black/linegen.py:254`              |
|   -4.7% |   -5.16ms |   1.6% → 1.4% | 110.3ms → 105.1ms | `run_transformer`                 | `./black/linegen.py:1755 → 1771`      |
|   -7.5% |   -4.03ms |   0.8% → 0.7% |   54.0ms → 50.0ms | `shift`                           | `./blib2to3/pgen2/parse.py:373 → 361` |
|  -12.0% |   -2.62ms |          0.3% |   21.8ms → 19.2ms | `maybe_empty_lines`               | `./black/lines.py:560 → 549`          |
| removed |   -2.18ms |  <0.1% → 0.0% |       2.2ms → 0ms | `append`                          | `./black/lines.py:63`                 |
|  -18.8% |   -1.04ms |          0.1% |     5.5ms → 4.5ms | `check_stability_and_equivalence` | `./black/__init__.py:1037 → 1042`     |
|   -0.2% |   -0.68ms |   4.1% → 3.9% | 282.5ms → 281.8ms | `transform_line`                  | `./black/linegen.py:601`              |
|   -0.9% |   -0.35ms |          0.5% |   37.4ms → 37.0ms | `convert_one_fmt_off_pair`        | `./black/comments.py:177`             |
| removed |   -0.11ms |  <0.1% → 0.0% |       0.1ms → 0ms | `_parse_single_version`           | `./black/parsing.py:117 → 125`        |

##### Native

|  Change |    Delta |           % |         Time | Function        | Location     |
| ------: | -------: | ----------: | -----------: | --------------- | ------------ |
| removed | -73.41ms | 1.1% → 0.0% | 73.4ms → 0ms | `Pattern.match` | `<built-in>` |

### Total time

#### Regressions

Functions with the largest increase in time spent within the function and its callees, excluding recursive calls. Categories account for at least 1.0% of self time on the base or the current side.

| Change |     Delta |             % |              Time | Function                          | Location                                                    |
| -----: | --------: | ------------: | ----------------: | --------------------------------- | ----------------------------------------------------------- |
|  +5.9% | +403.34ms |        100.0% |     6.87s → 7.28s | `<module>`                        | `/venv/bin/black:1`                                         |
|  +5.7% | +390.07ms | 98.9% → 98.8% |     6.80s → 7.19s | `__call__`                        | `/venv/lib/python3.11/site-packages/click/core.py:1651`     |
|  +5.7% | +390.07ms | 98.9% → 98.8% |     6.80s → 7.19s | `main`                            | `/venv/lib/python3.11/site-packages/click/core.py:1483`     |
|  +5.7% | +390.07ms | 98.9% → 98.8% |     6.80s → 7.19s | `patched_main`                    | `./black/__init__.py:1594 → 1580`                           |
|  +5.7% | +390.06ms | 98.9% → 98.8% |     6.80s → 7.19s | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py:861`      |
|  +5.7% | +390.06ms | 98.9% → 98.8% |     6.80s → 7.19s | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py:1400`     |
|  +5.7% | +390.06ms | 98.9% → 98.8% |     6.80s → 7.19s | `main`                            | `./black/__init__.py:244 → 240`                             |
|  +5.7% | +390.06ms | 98.9% → 98.8% |     6.80s → 7.19s | `new_func`                        | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |
|  +5.7% | +389.01ms | 98.9% → 98.7% |     6.80s → 7.18s | `reformat_one`                    | `./black/__init__.py:860 → 865`                             |
|  +5.7% | +389.00ms | 98.9% → 98.7% |     6.79s → 7.18s | `format_file_in_place`            | `./black/__init__.py:917 → 922`                             |
|  +5.7% | +388.98ms | 98.8% → 98.7% |     6.79s → 7.18s | `format_file_contents`            | `./black/__init__.py:1054 → 1059`                           |
|  +5.4% | +312.43ms | 84.6% → 84.2% |     5.81s → 6.12s | `_format_str_once`                | `./black/__init__.py:1236 → 1215`                           |
| +10.6% | +291.72ms | 40.0% → 41.8% |     2.75s → 3.04s | `check_stability_and_equivalence` | `./black/__init__.py:1037 → 1042`                           |
| +12.2% | +215.66ms | 25.8% → 27.4% |     1.77s → 1.99s | `assert_stable`                   | `./black/__init__.py:1557 → 1543`                           |
|  +8.8% | +205.82ms | 34.1% → 35.1% |     2.35s → 2.55s | `lib2to3_parse`                   | `./black/parsing.py:55`                                     |
|  +8.8% | +205.82ms | 34.1% → 35.1% |     2.35s → 2.55s | `parse_string`                    | `./blib2to3/pgen2/driver.py:198`                            |
|  +8.7% | +204.90ms | 34.1% → 35.0% |     2.34s → 2.55s | `parse_tokens`                    | `./blib2to3/pgen2/driver.py:114`                            |
|  +9.0% | +156.31ms | 25.3% → 26.1% |     1.74s → 1.90s | `addtoken`                        | `./blib2to3/pgen2/parse.py:242 → 230`                       |
|  +8.2% | +135.50ms | 24.0% → 24.5% |     1.65s → 1.79s | `_addtoken`                       | `./blib2to3/pgen2/parse.py:290 → 278`                       |
| +14.0% | +100.59ms | 10.5% → 11.3% | 719.9ms → 820.5ms | `visit_default`                   | `./black/linegen.py:134`                                    |

##### Ours

|  Change |     Delta |             % |              Time | Function                          | Location                              |
| ------: | --------: | ------------: | ----------------: | --------------------------------- | ------------------------------------- |
|   +5.9% | +403.34ms |        100.0% |     6.87s → 7.28s | `<module>`                        | `/venv/bin/black:1`                   |
|   +5.7% | +390.07ms | 98.9% → 98.8% |     6.80s → 7.19s | `patched_main`                    | `./black/__init__.py:1594 → 1580`     |
|   +5.7% | +390.06ms | 98.9% → 98.8% |     6.80s → 7.19s | `main`                            | `./black/__init__.py:244 → 240`       |
|   +5.7% | +389.01ms | 98.9% → 98.7% |     6.80s → 7.18s | `reformat_one`                    | `./black/__init__.py:860 → 865`       |
|   +5.7% | +389.00ms | 98.9% → 98.7% |     6.79s → 7.18s | `format_file_in_place`            | `./black/__init__.py:917 → 922`       |
|   +5.7% | +388.98ms | 98.8% → 98.7% |     6.79s → 7.18s | `format_file_contents`            | `./black/__init__.py:1054 → 1059`     |
|   +5.4% | +312.43ms | 84.6% → 84.2% |     5.81s → 6.12s | `_format_str_once`                | `./black/__init__.py:1236 → 1215`     |
|  +10.6% | +291.72ms | 40.0% → 41.8% |     2.75s → 3.04s | `check_stability_and_equivalence` | `./black/__init__.py:1037 → 1042`     |
|  +12.2% | +215.66ms | 25.8% → 27.4% |     1.77s → 1.99s | `assert_stable`                   | `./black/__init__.py:1557 → 1543`     |
|   +8.8% | +205.82ms | 34.1% → 35.1% |     2.35s → 2.55s | `lib2to3_parse`                   | `./black/parsing.py:55`               |
|   +8.8% | +205.82ms | 34.1% → 35.1% |     2.35s → 2.55s | `parse_string`                    | `./blib2to3/pgen2/driver.py:198`      |
|   +8.7% | +204.90ms | 34.1% → 35.0% |     2.34s → 2.55s | `parse_tokens`                    | `./blib2to3/pgen2/driver.py:114`      |
|   +9.0% | +156.31ms | 25.3% → 26.1% |     1.74s → 1.90s | `addtoken`                        | `./blib2to3/pgen2/parse.py:242 → 230` |
|   +8.2% | +135.50ms | 24.0% → 24.5% |     1.65s → 1.79s | `_addtoken`                       | `./blib2to3/pgen2/parse.py:290 → 278` |
|  +14.0% | +100.59ms | 10.5% → 11.3% | 719.9ms → 820.5ms | `visit_default`                   | `./black/linegen.py:134`              |
|   +2.4% |  +97.26ms | 58.9% → 56.9% |     4.05s → 4.14s | `format_str`                      | `./black/__init__.py:1189 → 1168`     |
|     new |  +81.41ms |   0.0% → 1.1% |      0ms → 81.4ms | `is_def`                          | `./black/lines.py:149`                |
|   +8.0% |  +77.10ms | 14.1% → 14.3% |   966.7ms → 1.04s | `assert_equivalent`               | `./black/__init__.py:1524 → 1510`     |
|  +50.7% |  +73.34ms |   2.1% → 3.0% | 144.6ms → 217.9ms | `visit_stmt`                      | `./black/linegen.py:199`              |
| +580.1% |  +68.97ms |   0.2% → 1.1% |   11.9ms → 80.9ms | `visit_suite`                     | `./black/linegen.py:288`              |

##### Native

| Change |    Delta |           % |              Time | Function  | Location     |
| -----: | -------: | ----------: | ----------------: | --------- | ------------ |
| +10.5% | +22.00ms | 3.0% → 3.2% | 209.5ms → 231.5ms | `compile` | `<built-in>` |

#### Improvements

Functions with the largest decrease in time spent within the function and its callees, excluding recursive calls. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |             % |              Time | Function              | Location                              |
| ------: | --------: | ------------: | ----------------: | --------------------- | ------------------------------------- |
| removed | -176.80ms |   2.6% → 0.0% |     176.8ms → 0ms | `append`              | `./black/lines.py:63`                 |
| removed | -174.61ms |   2.5% → 0.0% |     174.6ms → 0ms | `preceding_leaf`      | `./black/nodes.py:441`                |
| removed | -174.61ms |   2.5% → 0.0% |     174.6ms → 0ms | `whitespace`          | `./black/nodes.py:194`                |
| removed | -101.79ms |   1.5% → 0.0% |     101.8ms → 0ms | `prev_sibling`        | `./blib2to3/pytree.py:207`            |
| removed | -101.79ms |   1.5% → 0.0% |     101.8ms → 0ms | `update_sibling_maps` | `./blib2to3/pytree.py:369`            |
| removed |  -73.41ms |   1.1% → 0.0% |      73.4ms → 0ms | `Pattern.match`       | `<built-in>`                          |
|   -2.0% |  -47.03ms | 33.7% → 31.2% |     2.32s → 2.27s | `visit`               | `./black/nodes.py:163 → 152`          |
|  -14.1% |  -35.95ms |   3.7% → 3.0% | 254.1ms → 218.2ms | `__init__`            | `./blib2to3/pytree.py:400 → 389`      |
|  -14.6% |  -19.47ms |   1.9% → 1.6% | 133.2ms → 113.8ms | `push`                | `./blib2to3/pgen2/parse.py:386 → 374` |
|  -50.7% |  -14.33ms |   0.4% → 0.2% |   28.3ms → 13.9ms | `visit_simple_stmt`   | `./black/linegen.py:295`              |
|   -2.2% |   -9.46ms |   6.4% → 5.9% | 438.2ms → 428.7ms | `shift`               | `./blib2to3/pgen2/parse.py:373 → 361` |
|  -23.5% |   -8.02ms |   0.5% → 0.4% |   34.1ms → 26.0ms | `visit_default`       | `./black/nodes.py:187 → 176`          |
|  -87.6% |   -7.05ms |  0.1% → <0.1% |     8.1ms → 1.0ms | `visit_funcdef`       | `./black/linegen.py:254`              |
|   -1.5% |   -5.85ms |   5.7% → 5.3% | 392.8ms → 386.9ms | `transform_line`      | `./black/linegen.py:601`              |
|   -4.7% |   -5.16ms |   1.6% → 1.4% | 110.3ms → 105.1ms | `run_transformer`     | `./black/linegen.py:1755 → 1771`      |

##### Ours

|  Change |     Delta |             % |              Time | Function              | Location                              |
| ------: | --------: | ------------: | ----------------: | --------------------- | ------------------------------------- |
| removed | -176.80ms |   2.6% → 0.0% |     176.8ms → 0ms | `append`              | `./black/lines.py:63`                 |
| removed | -174.61ms |   2.5% → 0.0% |     174.6ms → 0ms | `preceding_leaf`      | `./black/nodes.py:441`                |
| removed | -174.61ms |   2.5% → 0.0% |     174.6ms → 0ms | `whitespace`          | `./black/nodes.py:194`                |
| removed | -101.79ms |   1.5% → 0.0% |     101.8ms → 0ms | `prev_sibling`        | `./blib2to3/pytree.py:207`            |
| removed | -101.79ms |   1.5% → 0.0% |     101.8ms → 0ms | `update_sibling_maps` | `./blib2to3/pytree.py:369`            |
|   -2.0% |  -47.03ms | 33.7% → 31.2% |     2.32s → 2.27s | `visit`               | `./black/nodes.py:163 → 152`          |
|  -14.1% |  -35.95ms |   3.7% → 3.0% | 254.1ms → 218.2ms | `__init__`            | `./blib2to3/pytree.py:400 → 389`      |
|  -14.6% |  -19.47ms |   1.9% → 1.6% | 133.2ms → 113.8ms | `push`                | `./blib2to3/pgen2/parse.py:386 → 374` |
|  -50.7% |  -14.33ms |   0.4% → 0.2% |   28.3ms → 13.9ms | `visit_simple_stmt`   | `./black/linegen.py:295`              |
|   -2.2% |   -9.46ms |   6.4% → 5.9% | 438.2ms → 428.7ms | `shift`               | `./blib2to3/pgen2/parse.py:373 → 361` |
|  -23.5% |   -8.02ms |   0.5% → 0.4% |   34.1ms → 26.0ms | `visit_default`       | `./black/nodes.py:187 → 176`          |
|  -87.6% |   -7.05ms |  0.1% → <0.1% |     8.1ms → 1.0ms | `visit_funcdef`       | `./black/linegen.py:254`              |
|   -1.5% |   -5.85ms |   5.7% → 5.3% | 392.8ms → 386.9ms | `transform_line`      | `./black/linegen.py:601`              |
|   -4.7% |   -5.16ms |   1.6% → 1.4% | 110.3ms → 105.1ms | `run_transformer`     | `./black/linegen.py:1755 → 1771`      |

##### Native

|  Change |    Delta |           % |         Time | Function        | Location     |
| ------: | -------: | ----------: | -----------: | --------------- | ------------ |
| removed | -73.41ms | 1.1% → 0.0% | 73.4ms → 0ms | `Pattern.match` | `<built-in>` |

#### Callers

Callers with the largest change in contribution to each function's total time. Inlining can make caller attribution imprecise.

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py:1651`)

| Change |     Delta |      % |          Time | Caller         | Location                          |
| -----: | --------: | -----: | ------------: | -------------- | --------------------------------- |
|  +5.7% | +390.07ms | 100.0% | 6.80s → 7.19s | `patched_main` | `./black/__init__.py:1594 → 1580` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py:1483`)

| Change |     Delta |      % |          Time | Caller     | Location                                                |
| -----: | --------: | -----: | ------------: | ---------- | ------------------------------------------------------- |
|  +5.7% | +390.07ms | 100.0% | 6.80s → 7.19s | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py:1651` |

##### `patched_main` (`./black/__init__.py:1580`)

| Change |     Delta |      % |          Time | Caller     | Location            |
| -----: | --------: | -----: | ------------: | ---------- | ------------------- |
|  +5.7% | +390.07ms | 100.0% | 6.80s → 7.19s | `<module>` | `/venv/bin/black:1` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:861`)

| Change |     Delta |      % |          Time | Caller   | Location                                                |
| -----: | --------: | -----: | ------------: | -------- | ------------------------------------------------------- |
|  +5.7% | +390.06ms | 100.0% | 6.80s → 7.19s | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py:1400` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:1400`)

| Change |     Delta |      % |          Time | Caller | Location                                                |
| -----: | --------: | -----: | ------------: | ------ | ------------------------------------------------------- |
|  +5.7% | +390.06ms | 100.0% | 6.80s → 7.19s | `main` | `/venv/lib/python3.11/site-packages/click/core.py:1483` |

##### `main` (`./black/__init__.py:240`)

| Change |     Delta |      % |          Time | Caller     | Location                                                    |
| -----: | --------: | -----: | ------------: | ---------- | ----------------------------------------------------------- |
|  +5.7% | +390.06ms | 100.0% | 6.80s → 7.19s | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`)

| Change |     Delta |      % |          Time | Caller   | Location                                               |
| -----: | --------: | -----: | ------------: | -------- | ------------------------------------------------------ |
|  +5.7% | +390.06ms | 100.0% | 6.80s → 7.19s | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py:861` |

##### `reformat_one` (`./black/__init__.py:865`)

| Change |     Delta |      % |          Time | Caller | Location                        |
| -----: | --------: | -----: | ------------: | ------ | ------------------------------- |
|  +5.7% | +389.01ms | 100.0% | 6.80s → 7.18s | `main` | `./black/__init__.py:244 → 240` |

##### `format_file_in_place` (`./black/__init__.py:922`)

| Change |     Delta |      % |          Time | Caller         | Location                        |
| -----: | --------: | -----: | ------------: | -------------- | ------------------------------- |
|  +5.7% | +389.00ms | 100.0% | 6.79s → 7.18s | `reformat_one` | `./black/__init__.py:860 → 865` |

##### `format_file_contents` (`./black/__init__.py:1059`)

| Change |     Delta |      % |          Time | Caller                 | Location                        |
| -----: | --------: | -----: | ------------: | ---------------------- | ------------------------------- |
|  +5.7% | +388.98ms | 100.0% | 6.79s → 7.18s | `format_file_in_place` | `./black/__init__.py:917 → 922` |

##### `_format_str_once` (`./black/__init__.py:1215`)

| Change |     Delta |             % |          Time | Caller          | Location                          |
| -----: | --------: | ------------: | ------------: | --------------- | --------------------------------- |
| +12.2% | +215.54ms | 30.5% → 32.4% | 1.77s → 1.99s | `assert_stable` | `./black/__init__.py:1557 → 1543` |
|  +2.4% |  +96.88ms | 69.5% → 67.6% | 4.04s → 4.14s | `format_str`    | `./black/__init__.py:1189 → 1168` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1042`)

| Change |     Delta |      % |          Time | Caller                 | Location                          |
| -----: | --------: | -----: | ------------: | ---------------------- | --------------------------------- |
| +10.6% | +291.72ms | 100.0% | 2.75s → 3.04s | `format_file_contents` | `./black/__init__.py:1054 → 1059` |

##### `assert_stable` (`./black/__init__.py:1543`)

| Change |     Delta |      % |          Time | Caller                            | Location                          |
| -----: | --------: | -----: | ------------: | --------------------------------- | --------------------------------- |
| +12.2% | +215.66ms | 100.0% | 1.77s → 1.99s | `check_stability_and_equivalence` | `./black/__init__.py:1037 → 1042` |

##### `lib2to3_parse` (`./black/parsing.py:55`)

| Change |     Delta |      % |          Time | Caller             | Location                          |
| -----: | --------: | -----: | ------------: | ------------------ | --------------------------------- |
|  +8.8% | +205.82ms | 100.0% | 2.35s → 2.55s | `_format_str_once` | `./black/__init__.py:1236 → 1215` |

##### `parse_string` (`./blib2to3/pgen2/driver.py:198`)

| Change |     Delta |      % |          Time | Caller          | Location                |
| -----: | --------: | -----: | ------------: | --------------- | ----------------------- |
|  +8.8% | +205.82ms | 100.0% | 2.35s → 2.55s | `lib2to3_parse` | `./black/parsing.py:55` |

##### `parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

| Change |     Delta |      % |          Time | Caller         | Location                         |
| -----: | --------: | -----: | ------------: | -------------- | -------------------------------- |
|  +8.7% | +204.90ms | 100.0% | 2.34s → 2.55s | `parse_string` | `./blib2to3/pgen2/driver.py:198` |

##### `addtoken` (`./blib2to3/pgen2/parse.py:230`)

| Change |     Delta |      % |          Time | Caller         | Location                         |
| -----: | --------: | -----: | ------------: | -------------- | -------------------------------- |
|  +9.0% | +156.31ms | 100.0% | 1.74s → 1.90s | `parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `_addtoken` (`./blib2to3/pgen2/parse.py:278`)

| Change |     Delta |      % |          Time | Caller     | Location                              |
| -----: | --------: | -----: | ------------: | ---------- | ------------------------------------- |
|  +8.2% | +135.50ms | 100.0% | 1.65s → 1.79s | `addtoken` | `./blib2to3/pgen2/parse.py:242 → 230` |

##### `format_str` (`./black/__init__.py:1168`)

| Change |    Delta |      % |          Time | Caller                 | Location                          |
| -----: | -------: | -----: | ------------: | ---------------------- | --------------------------------- |
|  +2.4% | +97.26ms | 100.0% | 4.05s → 4.14s | `format_file_contents` | `./black/__init__.py:1054 → 1059` |

##### `is_def` (`./black/lines.py:149`)

| Change |    Delta |             % |         Time | Caller               | Location               |
| -----: | -------: | ------------: | -----------: | -------------------- | ---------------------- |
|    new | +81.41ms | 0.0% → 100.0% | 0ms → 81.4ms | `_maybe_empty_lines` | `./black/lines.py:599` |

##### `assert_equivalent` (`./black/__init__.py:1510`)

| Change |    Delta |      % |            Time | Caller                            | Location                          |
| -----: | -------: | -----: | --------------: | --------------------------------- | --------------------------------- |
|  +8.0% | +77.10ms | 100.0% | 966.7ms → 1.04s | `check_stability_and_equivalence` | `./black/__init__.py:1037 → 1042` |

##### `compile` (`<built-in>`)

| Change |    Delta |      % |              Time | Caller  | Location                        |
| -----: | -------: | -----: | ----------------: | ------- | ------------------------------- |
| +10.5% | +22.00ms | 100.0% | 209.5ms → 231.5ms | `parse` | `/usr/lib/python3.11/ast.py:33` |

##### `append` (`./black/lines.py:63`)

|  Change |     Delta |             % |          Time | Caller          | Location                 |
| ------: | --------: | ------------: | ------------: | --------------- | ------------------------ |
| removed | -176.80ms | 100.0% → 0.0% | 176.8ms → 0ms | `visit_default` | `./black/linegen.py:134` |

##### `preceding_leaf` (`./black/nodes.py:441`)

|  Change |     Delta |             % |          Time | Caller       | Location               |
| ------: | --------: | ------------: | ------------: | ------------ | ---------------------- |
| removed | -174.61ms | 100.0% → 0.0% | 174.6ms → 0ms | `whitespace` | `./black/nodes.py:194` |

##### `whitespace` (`./black/nodes.py:194`)

|  Change |     Delta |             % |          Time | Caller   | Location              |
| ------: | --------: | ------------: | ------------: | -------- | --------------------- |
| removed | -174.61ms | 100.0% → 0.0% | 174.6ms → 0ms | `append` | `./black/lines.py:63` |

##### `prev_sibling` (`./blib2to3/pytree.py:207`)

|  Change |     Delta |             % |          Time | Caller           | Location               |
| ------: | --------: | ------------: | ------------: | ---------------- | ---------------------- |
| removed | -101.79ms | 100.0% → 0.0% | 101.8ms → 0ms | `preceding_leaf` | `./black/nodes.py:441` |

##### `update_sibling_maps` (`./blib2to3/pytree.py:369`)

|  Change |     Delta |             % |          Time | Caller         | Location                   |
| ------: | --------: | ------------: | ------------: | -------------- | -------------------------- |
| removed | -101.79ms | 100.0% → 0.0% | 101.8ms → 0ms | `prev_sibling` | `./blib2to3/pytree.py:207` |

##### `Pattern.match` (`<built-in>`)

|  Change |    Delta |             % |         Time | Caller            | Location                           |
| ------: | -------: | ------------: | -----------: | ----------------- | ---------------------------------- |
| removed | -73.41ms | 100.0% → 0.0% | 73.4ms → 0ms | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:565` |

##### `visit` (`./black/nodes.py:152`)

| Change |    Delta |      % |          Time | Caller             | Location                          |
| -----: | -------: | -----: | ------------: | ------------------ | --------------------------------- |
|  -2.0% | -47.03ms | 100.0% | 2.32s → 2.27s | `_format_str_once` | `./black/__init__.py:1236 → 1215` |

##### `__init__` (`./blib2to3/pytree.py:389`)

| Change |    Delta |      % |              Time | Caller    | Location                         |
| -----: | -------: | -----: | ----------------: | --------- | -------------------------------- |
| -14.1% | -35.95ms | 100.0% | 254.1ms → 218.2ms | `convert` | `./blib2to3/pytree.py:486 → 475` |

##### `push` (`./blib2to3/pgen2/parse.py:374`)

| Change |    Delta |      % |              Time | Caller      | Location                              |
| -----: | -------: | -----: | ----------------: | ----------- | ------------------------------------- |
| -14.6% | -19.47ms | 100.0% | 133.2ms → 113.8ms | `_addtoken` | `./blib2to3/pgen2/parse.py:290 → 278` |

##### `shift` (`./blib2to3/pgen2/parse.py:361`)

| Change |   Delta |      % |              Time | Caller      | Location                              |
| -----: | ------: | -----: | ----------------: | ----------- | ------------------------------------- |
|  -2.2% | -9.46ms | 100.0% | 438.2ms → 428.7ms | `_addtoken` | `./blib2to3/pgen2/parse.py:290 → 278` |

##### `transform_line` (`./black/linegen.py:601`)

| Change |   Delta |      % |              Time | Caller             | Location                          |
| -----: | ------: | -----: | ----------------: | ------------------ | --------------------------------- |
|  -1.5% | -5.85ms | 100.0% | 392.8ms → 386.9ms | `_format_str_once` | `./black/__init__.py:1236 → 1215` |

##### `run_transformer` (`./black/linegen.py:1771`)

| Change |   Delta |      % |              Time | Caller           | Location                 |
| -----: | ------: | -----: | ----------------: | ---------------- | ------------------------ |
|  -4.7% | -5.16ms | 100.0% | 110.3ms → 105.1ms | `transform_line` | `./black/linegen.py:601` |

#### Callees

Callees with the largest change in contribution to each function's total time. Inlining can make callee attribution imprecise.

##### `<module>` (`/venv/bin/black:1`)

| Change |     Delta |             % |            Time | Callee         | Location                          |
| -----: | --------: | ------------: | --------------: | -------------- | --------------------------------- |
|  +5.7% | +390.07ms | 98.9% → 98.8% |   6.80s → 7.19s | `patched_main` | `./black/__init__.py:1594 → 1580` |
| +16.0% |  +11.99ms |   1.1% → 1.2% | 75.0ms → 87.0ms | `<module>`     | `./black/__init__.py:1`           |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py:1651`)

| Change |     Delta |      % |          Time | Callee | Location                                                |
| -----: | --------: | -----: | ------------: | ------ | ------------------------------------------------------- |
|  +5.7% | +390.07ms | 100.0% | 6.80s → 7.19s | `main` | `/venv/lib/python3.11/site-packages/click/core.py:1483` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py:1483`)

| Change |     Delta |      % |          Time | Callee   | Location                                                |
| -----: | --------: | -----: | ------------: | -------- | ------------------------------------------------------- |
|  +5.7% | +390.06ms | 100.0% | 6.80s → 7.19s | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py:1400` |

##### `patched_main` (`./black/__init__.py:1580`)

| Change |     Delta |      % |          Time | Callee     | Location                                                |
| -----: | --------: | -----: | ------------: | ---------- | ------------------------------------------------------- |
|  +5.7% | +390.07ms | 100.0% | 6.80s → 7.19s | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py:1651` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:861`)

| Change |     Delta |      % |          Time | Callee     | Location                                                    |
| -----: | --------: | -----: | ------------: | ---------- | ----------------------------------------------------------- |
|  +5.7% | +390.06ms | 100.0% | 6.80s → 7.19s | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:1400`)

| Change |     Delta |      % |          Time | Callee   | Location                                               |
| -----: | --------: | -----: | ------------: | -------- | ------------------------------------------------------ |
|  +5.7% | +390.06ms | 100.0% | 6.80s → 7.19s | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py:861` |

##### `main` (`./black/__init__.py:240`)

| Change |     Delta |      % |          Time | Callee         | Location                        |
| -----: | --------: | -----: | ------------: | -------------- | ------------------------------- |
|  +5.7% | +389.01ms | 100.0% | 6.80s → 7.18s | `reformat_one` | `./black/__init__.py:860 → 865` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`)

| Change |     Delta |      % |          Time | Callee | Location                        |
| -----: | --------: | -----: | ------------: | ------ | ------------------------------- |
|  +5.7% | +390.06ms | 100.0% | 6.80s → 7.19s | `main` | `./black/__init__.py:244 → 240` |

##### `reformat_one` (`./black/__init__.py:865`)

| Change |     Delta |      % |          Time | Callee                 | Location                        |
| -----: | --------: | -----: | ------------: | ---------------------- | ------------------------------- |
|  +5.7% | +389.00ms | 100.0% | 6.79s → 7.18s | `format_file_in_place` | `./black/__init__.py:917 → 922` |

##### `format_file_in_place` (`./black/__init__.py:922`)

| Change |     Delta |      % |          Time | Callee                 | Location                          |
| -----: | --------: | -----: | ------------: | ---------------------- | --------------------------------- |
|  +5.7% | +388.98ms | 100.0% | 6.79s → 7.18s | `format_file_contents` | `./black/__init__.py:1054 → 1059` |

##### `format_file_contents` (`./black/__init__.py:1059`)

| Change |     Delta |             % |          Time | Callee                            | Location                          |
| -----: | --------: | ------------: | ------------: | --------------------------------- | --------------------------------- |
| +10.6% | +291.72ms | 40.4% → 42.3% | 2.75s → 3.04s | `check_stability_and_equivalence` | `./black/__init__.py:1037 → 1042` |
|  +2.4% |  +97.26ms | 59.6% → 57.7% | 4.05s → 4.14s | `format_str`                      | `./black/__init__.py:1189 → 1168` |

##### `_format_str_once` (`./black/__init__.py:1215`)

| Change |     Delta |             % |              Time | Callee                   | Location                          |
| -----: | --------: | ------------: | ----------------: | ------------------------ | --------------------------------- |
|  +8.8% | +205.82ms | 40.4% → 41.7% |     2.35s → 2.55s | `lib2to3_parse`          | `./black/parsing.py:55`           |
| +53.6% |  +57.26ms |   1.8% → 2.7% | 106.8ms → 164.0ms | `maybe_empty_lines`      | `./black/lines.py:560 → 549`      |
| +15.6% |  +54.05ms |   6.0% → 6.5% | 347.0ms → 401.0ms | `detect_target_versions` | `./black/__init__.py:1464 → 1443` |
|  -2.0% |  -47.03ms | 39.9% → 37.1% |     2.32s → 2.27s | `visit`                  | `./black/nodes.py:163 → 152`      |
|  +7.0% |   +7.96ms |   1.9% → 2.0% | 113.0ms → 121.0ms | `normalize_fmt_off`      | `./black/comments.py:168`         |

##### `check_stability_and_equivalence` (`./black/__init__.py:1042`)

| Change |     Delta |             % |            Time | Callee              | Location                          |
| -----: | --------: | ------------: | --------------: | ------------------- | --------------------------------- |
| +12.2% | +215.66ms | 64.6% → 65.5% |   1.77s → 1.99s | `assert_stable`     | `./black/__init__.py:1557 → 1543` |
|  +8.0% |  +77.10ms | 35.2% → 34.4% | 966.7ms → 1.04s | `assert_equivalent` | `./black/__init__.py:1524 → 1510` |

##### `assert_stable` (`./black/__init__.py:1543`)

| Change |     Delta |     % |          Time | Callee             | Location                          |
| -----: | --------: | ----: | ------------: | ------------------ | --------------------------------- |
| +12.2% | +215.54ms | 99.8% | 1.77s → 1.99s | `_format_str_once` | `./black/__init__.py:1236 → 1215` |

##### `lib2to3_parse` (`./black/parsing.py:55`)

| Change |     Delta |      % |          Time | Callee         | Location                         |
| -----: | --------: | -----: | ------------: | -------------- | -------------------------------- |
|  +8.8% | +205.82ms | 100.0% | 2.35s → 2.55s | `parse_string` | `./blib2to3/pgen2/driver.py:198` |

##### `parse_string` (`./blib2to3/pgen2/driver.py:198`)

| Change |     Delta |              % |          Time | Callee         | Location                         |
| -----: | --------: | -------------: | ------------: | -------------- | -------------------------------- |
|  +8.7% | +204.90ms | 100.0% → 99.9% | 2.34s → 2.55s | `parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

| Change |     Delta |             % |              Time | Callee     | Location                              |
| -----: | --------: | ------------: | ----------------: | ---------- | ------------------------------------- |
|  +9.0% | +156.31ms | 74.3% → 74.4% |     1.74s → 1.90s | `addtoken` | `./blib2to3/pgen2/parse.py:242 → 230` |
|  +9.1% |  +36.90ms | 17.2% → 17.3% | 404.2ms → 441.1ms | `__next__` | `./blib2to3/pgen2/driver.py:80`       |

##### `addtoken` (`./blib2to3/pgen2/parse.py:230`)

| Change |     Delta |             % |          Time | Callee      | Location                              |
| -----: | --------: | ------------: | ------------: | ----------- | ------------------------------------- |
|  +8.2% | +135.50ms | 94.8% → 94.1% | 1.65s → 1.79s | `_addtoken` | `./blib2to3/pgen2/parse.py:290 → 278` |

##### `_addtoken` (`./blib2to3/pgen2/parse.py:278`)

| Change |    Delta |             % |              Time | Callee  | Location                              |
| -----: | -------: | ------------: | ----------------: | ------- | ------------------------------------- |
| +12.9% | +57.62ms | 27.0% → 28.2% | 445.7ms → 503.3ms | `pop`   | `./blib2to3/pgen2/parse.py:398 → 386` |
| -14.6% | -19.47ms |   8.1% → 6.4% | 133.2ms → 113.8ms | `push`  | `./blib2to3/pgen2/parse.py:386 → 374` |
|  -2.2% |  -9.46ms | 26.6% → 24.0% | 438.2ms → 428.7ms | `shift` | `./blib2to3/pgen2/parse.py:373 → 361` |

##### `visit_default` (`./black/linegen.py:134`)

|  Change |     Delta |            % |            Time | Callee              | Location                 |
| ------: | --------: | -----------: | --------------: | ------------------- | ------------------------ |
| removed | -176.80ms | 24.6% → 0.0% |   176.8ms → 0ms | `append`            | `./black/lines.py:63`    |
|  +28.8% |  +20.35ms | 9.8% → 11.1% | 70.7ms → 91.1ms | `generate_comments` | `./black/comments.py:52` |

##### `format_str` (`./black/__init__.py:1168`)

| Change |    Delta |     % |          Time | Callee             | Location                          |
| -----: | -------: | ----: | ------------: | ------------------ | --------------------------------- |
|  +2.4% | +96.88ms | 99.8% | 4.04s → 4.14s | `_format_str_once` | `./black/__init__.py:1236 → 1215` |

##### `assert_equivalent` (`./black/__init__.py:1510`)

| Change |    Delta |             % |              Time | Callee           | Location                       |
| -----: | -------: | ------------: | ----------------: | ---------------- | ------------------------------ |
|  +5.7% | +42.04ms | 76.4% → 74.8% | 738.3ms → 780.4ms | `_stringify_ast` | `./black/parsing.py:174 → 182` |
| +10.4% | +21.90ms | 21.7% → 22.2% | 209.7ms → 231.5ms | `parse_ast`      | `./black/parsing.py:129 → 137` |

##### `append` (`./black/lines.py:63`)

|  Change |     Delta |            % |          Time | Callee       | Location               |
| ------: | --------: | -----------: | ------------: | ------------ | ---------------------- |
| removed | -174.61ms | 98.8% → 0.0% | 174.6ms → 0ms | `whitespace` | `./black/nodes.py:194` |

##### `preceding_leaf` (`./black/nodes.py:441`)

|  Change |     Delta |            % |          Time | Callee         | Location                   |
| ------: | --------: | -----------: | ------------: | -------------- | -------------------------- |
| removed | -101.79ms | 58.3% → 0.0% | 101.8ms → 0ms | `prev_sibling` | `./blib2to3/pytree.py:207` |

##### `whitespace` (`./black/nodes.py:194`)

|  Change |     Delta |             % |          Time | Callee           | Location               |
| ------: | --------: | ------------: | ------------: | ---------------- | ---------------------- |
| removed | -174.61ms | 100.0% → 0.0% | 174.6ms → 0ms | `preceding_leaf` | `./black/nodes.py:441` |

##### `prev_sibling` (`./blib2to3/pytree.py:207`)

|  Change |     Delta |             % |          Time | Callee                | Location                   |
| ------: | --------: | ------------: | ------------: | --------------------- | -------------------------- |
| removed | -101.79ms | 100.0% → 0.0% | 101.8ms → 0ms | `update_sibling_maps` | `./blib2to3/pytree.py:369` |

##### `shift` (`./blib2to3/pgen2/parse.py:361`)

| Change |   Delta |             % |              Time | Callee    | Location                         |
| -----: | ------: | ------------: | ----------------: | --------- | -------------------------------- |
|  -1.4% | -5.43ms | 87.7% → 88.3% | 384.2ms → 378.8ms | `convert` | `./blib2to3/pytree.py:486 → 475` |

##### `transform_line` (`./black/linegen.py:601`)

| Change |   Delta |             % |              Time | Callee            | Location                         |
| -----: | ------: | ------------: | ----------------: | ----------------- | -------------------------------- |
|  -4.7% | -5.16ms | 28.1% → 27.2% | 110.3ms → 105.1ms | `run_transformer` | `./black/linegen.py:1755 → 1771` |
