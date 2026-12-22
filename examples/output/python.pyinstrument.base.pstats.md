# Sampling profile

Spent 6.87s.

| Category    |     % |    Time |
| ----------- | ----: | ------: |
| Ours        | 95.9% |   6.59s |
| Native      |  4.1% | 283.0ms |
| Third-party | <0.1% |   2.0ms |

Paths starting with `./` or `../` are relative to `/src/black/src/`.

`—` stands for a recursive call's cost, which may be overcounted.

## Hottest functions

### Self time

Functions with the most time spent within the function body, excluding callees.

|     % |    Time | Function                         | Location                           |
| ----: | ------: | -------------------------------- | ---------------------------------- |
| 19.9% |   1.37s | `visit`                          | `./black/nodes.py:163`             |
|  9.2% | 632.7ms | `_addtoken`                      | `./blib2to3/pgen2/parse.py:290`    |
|  7.4% | 510.6ms | `_stringify_ast`                 | `./black/parsing.py:174`           |
|  6.9% | 472.4ms | `visit_default`                  | `./black/linegen.py:134`           |
|  4.6% | 318.1ms | `pop`                            | `./blib2to3/pgen2/parse.py:398`    |
|  4.3% | 292.8ms | `generate_tokens`                | `./blib2to3/pgen2/tokenize.py:565` |
|  4.1% | 282.5ms | `transform_line`                 | `./black/linegen.py:601`           |
|  3.7% | 257.6ms | `convert`                        | `./blib2to3/pytree.py:486`         |
|  3.7% | 254.1ms | `__init__`                       | `./blib2to3/pytree.py:400`         |
|  3.4% | 230.2ms | `get_features_used`              | `./black/__init__.py:1307`         |
|  3.3% | 227.7ms | `_stringify_ast_with_new_parent` | `./black/parsing.py:166`           |
|  3.0% | 209.5ms | `compile`                        | `<built-in>`                       |
|  2.9% | 199.4ms | `parse_tokens`                   | `./blib2to3/pgen2/driver.py:114`   |
|  2.7% | 186.6ms | `_format_str_once`               | `./black/__init__.py:1236`         |
|  2.1% | 144.6ms | `visit_stmt`                     | `./black/linegen.py:199`           |
|  1.9% | 133.2ms | `push`                           | `./blib2to3/pgen2/parse.py:386`    |
|  1.7% | 116.7ms | `pre_order`                      | `./blib2to3/pytree.py:314`         |
|  1.6% | 110.3ms | `run_transformer`                | `./black/linegen.py:1755`          |
|  1.5% | 101.8ms | `update_sibling_maps`            | `./blib2to3/pytree.py:369`         |
|  1.3% |  90.9ms | `addtoken`                       | `./blib2to3/pgen2/parse.py:242`    |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Ours

|     % |    Time | Function                         | Location                           |
| ----: | ------: | -------------------------------- | ---------------------------------- |
| 19.9% |   1.37s | `visit`                          | `./black/nodes.py:163`             |
|  9.2% | 632.7ms | `_addtoken`                      | `./blib2to3/pgen2/parse.py:290`    |
|  7.4% | 510.6ms | `_stringify_ast`                 | `./black/parsing.py:174`           |
|  6.9% | 472.4ms | `visit_default`                  | `./black/linegen.py:134`           |
|  4.6% | 318.1ms | `pop`                            | `./blib2to3/pgen2/parse.py:398`    |
|  4.3% | 292.8ms | `generate_tokens`                | `./blib2to3/pgen2/tokenize.py:565` |
|  4.1% | 282.5ms | `transform_line`                 | `./black/linegen.py:601`           |
|  3.7% | 257.6ms | `convert`                        | `./blib2to3/pytree.py:486`         |
|  3.7% | 254.1ms | `__init__`                       | `./blib2to3/pytree.py:400`         |
|  3.4% | 230.2ms | `get_features_used`              | `./black/__init__.py:1307`         |
|  3.3% | 227.7ms | `_stringify_ast_with_new_parent` | `./black/parsing.py:166`           |
|  2.9% | 199.4ms | `parse_tokens`                   | `./blib2to3/pgen2/driver.py:114`   |
|  2.7% | 186.6ms | `_format_str_once`               | `./black/__init__.py:1236`         |
|  2.1% | 144.6ms | `visit_stmt`                     | `./black/linegen.py:199`           |
|  1.9% | 133.2ms | `push`                           | `./blib2to3/pgen2/parse.py:386`    |
|  1.7% | 116.7ms | `pre_order`                      | `./blib2to3/pytree.py:314`         |
|  1.6% | 110.3ms | `run_transformer`                | `./black/linegen.py:1755`          |
|  1.5% | 101.8ms | `update_sibling_maps`            | `./blib2to3/pytree.py:369`         |
|  1.3% |  90.9ms | `addtoken`                       | `./blib2to3/pgen2/parse.py:242`    |
|  1.2% |  85.0ms | `_maybe_empty_lines`             | `./black/lines.py:610`             |

##### Native

|    % |    Time | Function        | Location     |
| ---: | ------: | --------------- | ------------ |
| 3.0% | 209.5ms | `compile`       | `<built-in>` |
| 1.1% |  73.4ms | `Pattern.match` | `<built-in>` |

### Total time

Functions with the most time spent within the function and its callees, excluding recursive calls.

|      % |  Time | Function                          | Location                                                    |
| -----: | ----: | --------------------------------- | ----------------------------------------------------------- |
| 100.0% | 6.87s | `<module>`                        | `/venv/bin/black:1`                                         |
|  98.9% | 6.80s | `__call__`                        | `/venv/lib/python3.11/site-packages/click/core.py:1651`     |
|  98.9% | 6.80s | `main`                            | `/venv/lib/python3.11/site-packages/click/core.py:1483`     |
|  98.9% | 6.80s | `patched_main`                    | `./black/__init__.py:1594`                                  |
|  98.9% | 6.80s | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py:861`      |
|  98.9% | 6.80s | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py:1400`     |
|  98.9% | 6.80s | `main`                            | `./black/__init__.py:244`                                   |
|  98.9% | 6.80s | `new_func`                        | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |
|  98.9% | 6.80s | `reformat_one`                    | `./black/__init__.py:860`                                   |
|  98.9% | 6.79s | `format_file_in_place`            | `./black/__init__.py:917`                                   |
|  98.8% | 6.79s | `format_file_contents`            | `./black/__init__.py:1054`                                  |
|  84.6% | 5.81s | `_format_str_once`                | `./black/__init__.py:1236`                                  |
|  58.9% | 4.05s | `format_str`                      | `./black/__init__.py:1189`                                  |
|  40.0% | 2.75s | `check_stability_and_equivalence` | `./black/__init__.py:1037`                                  |
|  34.1% | 2.35s | `lib2to3_parse`                   | `./black/parsing.py:55`                                     |
|  34.1% | 2.35s | `parse_string`                    | `./blib2to3/pgen2/driver.py:198`                            |
|  34.1% | 2.34s | `parse_tokens`                    | `./blib2to3/pgen2/driver.py:114`                            |
|  33.7% | 2.32s | `visit`                           | `./black/nodes.py:163`                                      |
|  25.8% | 1.77s | `assert_stable`                   | `./black/__init__.py:1557`                                  |
|  25.3% | 1.74s | `addtoken`                        | `./blib2to3/pgen2/parse.py:242`                             |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Ours

|      % |    Time | Function                          | Location                         |
| -----: | ------: | --------------------------------- | -------------------------------- |
| 100.0% |   6.87s | `<module>`                        | `/venv/bin/black:1`              |
|  98.9% |   6.80s | `patched_main`                    | `./black/__init__.py:1594`       |
|  98.9% |   6.80s | `main`                            | `./black/__init__.py:244`        |
|  98.9% |   6.80s | `reformat_one`                    | `./black/__init__.py:860`        |
|  98.9% |   6.79s | `format_file_in_place`            | `./black/__init__.py:917`        |
|  98.8% |   6.79s | `format_file_contents`            | `./black/__init__.py:1054`       |
|  84.6% |   5.81s | `_format_str_once`                | `./black/__init__.py:1236`       |
|  58.9% |   4.05s | `format_str`                      | `./black/__init__.py:1189`       |
|  40.0% |   2.75s | `check_stability_and_equivalence` | `./black/__init__.py:1037`       |
|  34.1% |   2.35s | `lib2to3_parse`                   | `./black/parsing.py:55`          |
|  34.1% |   2.35s | `parse_string`                    | `./blib2to3/pgen2/driver.py:198` |
|  34.1% |   2.34s | `parse_tokens`                    | `./blib2to3/pgen2/driver.py:114` |
|  33.7% |   2.32s | `visit`                           | `./black/nodes.py:163`           |
|  25.8% |   1.77s | `assert_stable`                   | `./black/__init__.py:1557`       |
|  25.3% |   1.74s | `addtoken`                        | `./blib2to3/pgen2/parse.py:242`  |
|  24.0% |   1.65s | `_addtoken`                       | `./blib2to3/pgen2/parse.py:290`  |
|  14.1% | 966.7ms | `assert_equivalent`               | `./black/__init__.py:1524`       |
|  10.7% | 738.3ms | `_stringify_ast`                  | `./black/parsing.py:174`         |
|  10.5% | 719.9ms | `visit_default`                   | `./black/linegen.py:134`         |
|   7.4% | 511.7ms | `convert`                         | `./blib2to3/pytree.py:486`       |

##### Native

|    % |    Time | Function        | Location     |
| ---: | ------: | --------------- | ------------ |
| 3.0% | 209.5ms | `compile`       | `<built-in>` |
| 1.1% |  73.4ms | `Pattern.match` | `<built-in>` |

#### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise.

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py:1651`)

|      % |  Time | Caller         | Location                   |
| -----: | ----: | -------------- | -------------------------- |
| 100.0% | 6.80s | `patched_main` | `./black/__init__.py:1594` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py:1483`)

|      % |  Time | Caller     | Location                                                |
| -----: | ----: | ---------- | ------------------------------------------------------- |
| 100.0% | 6.80s | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py:1651` |

##### `patched_main` (`./black/__init__.py:1594`)

|      % |  Time | Caller     | Location            |
| -----: | ----: | ---------- | ------------------- |
| 100.0% | 6.80s | `<module>` | `/venv/bin/black:1` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:861`)

|      % |  Time | Caller   | Location                                                |
| -----: | ----: | -------- | ------------------------------------------------------- |
| 100.0% | 6.80s | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py:1400` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:1400`)

|      % |  Time | Caller | Location                                                |
| -----: | ----: | ------ | ------------------------------------------------------- |
| 100.0% | 6.80s | `main` | `/venv/lib/python3.11/site-packages/click/core.py:1483` |

##### `main` (`./black/__init__.py:244`)

|      % |  Time | Caller     | Location                                                    |
| -----: | ----: | ---------- | ----------------------------------------------------------- |
| 100.0% | 6.80s | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`)

|      % |  Time | Caller   | Location                                               |
| -----: | ----: | -------- | ------------------------------------------------------ |
| 100.0% | 6.80s | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py:861` |

##### `reformat_one` (`./black/__init__.py:860`)

|      % |  Time | Caller | Location                  |
| -----: | ----: | ------ | ------------------------- |
| 100.0% | 6.80s | `main` | `./black/__init__.py:244` |

##### `format_file_in_place` (`./black/__init__.py:917`)

|      % |  Time | Caller         | Location                  |
| -----: | ----: | -------------- | ------------------------- |
| 100.0% | 6.79s | `reformat_one` | `./black/__init__.py:860` |

##### `format_file_contents` (`./black/__init__.py:1054`)

|      % |  Time | Caller                 | Location                  |
| -----: | ----: | ---------------------- | ------------------------- |
| 100.0% | 6.79s | `format_file_in_place` | `./black/__init__.py:917` |

##### `_format_str_once` (`./black/__init__.py:1236`)

|     % |  Time | Caller          | Location                   |
| ----: | ----: | --------------- | -------------------------- |
| 69.5% | 4.04s | `format_str`    | `./black/__init__.py:1189` |
| 30.5% | 1.77s | `assert_stable` | `./black/__init__.py:1557` |

##### `format_str` (`./black/__init__.py:1189`)

|      % |  Time | Caller                 | Location                   |
| -----: | ----: | ---------------------- | -------------------------- |
| 100.0% | 4.05s | `format_file_contents` | `./black/__init__.py:1054` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1037`)

|      % |  Time | Caller                 | Location                   |
| -----: | ----: | ---------------------- | -------------------------- |
| 100.0% | 2.75s | `format_file_contents` | `./black/__init__.py:1054` |

##### `lib2to3_parse` (`./black/parsing.py:55`)

|      % |  Time | Caller             | Location                   |
| -----: | ----: | ------------------ | -------------------------- |
| 100.0% | 2.35s | `_format_str_once` | `./black/__init__.py:1236` |

##### `parse_string` (`./blib2to3/pgen2/driver.py:198`)

|      % |  Time | Caller          | Location                |
| -----: | ----: | --------------- | ----------------------- |
| 100.0% | 2.35s | `lib2to3_parse` | `./black/parsing.py:55` |

##### `parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

|      % |  Time | Caller         | Location                         |
| -----: | ----: | -------------- | -------------------------------- |
| 100.0% | 2.34s | `parse_string` | `./blib2to3/pgen2/driver.py:198` |

##### `visit` (`./black/nodes.py:163`)

|      % |  Time | Caller             | Location                   |
| -----: | ----: | ------------------ | -------------------------- |
| 100.0% | 2.32s | `_format_str_once` | `./black/__init__.py:1236` |
|      — |     — | `visit_default`    | `./black/nodes.py:187`     |
|      — |     — | `visit_funcdef`    | `./black/linegen.py:254`   |
|      — |     — | `visit_stmt`       | `./black/linegen.py:199`   |

##### `assert_stable` (`./black/__init__.py:1557`)

|      % |  Time | Caller                            | Location                   |
| -----: | ----: | --------------------------------- | -------------------------- |
| 100.0% | 1.77s | `check_stability_and_equivalence` | `./black/__init__.py:1037` |

##### `addtoken` (`./blib2to3/pgen2/parse.py:242`)

|      % |  Time | Caller         | Location                         |
| -----: | ----: | -------------- | -------------------------------- |
| 100.0% | 1.74s | `parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `_addtoken` (`./blib2to3/pgen2/parse.py:290`)

|      % |  Time | Caller     | Location                        |
| -----: | ----: | ---------- | ------------------------------- |
| 100.0% | 1.65s | `addtoken` | `./blib2to3/pgen2/parse.py:242` |

##### `assert_equivalent` (`./black/__init__.py:1524`)

|      % |    Time | Caller                            | Location                   |
| -----: | ------: | --------------------------------- | -------------------------- |
| 100.0% | 966.7ms | `check_stability_and_equivalence` | `./black/__init__.py:1037` |

##### `_stringify_ast` (`./black/parsing.py:174`)

|      % |    Time | Caller                           | Location                   |
| -----: | ------: | -------------------------------- | -------------------------- |
| 100.0% | 738.3ms | `assert_equivalent`              | `./black/__init__.py:1524` |
|      — |       — | `_stringify_ast_with_new_parent` | `./black/parsing.py:166`   |

##### `visit_default` (`./black/linegen.py:134`)

|  % | Time | Caller              | Location                 |
| -: | ---: | ------------------- | ------------------------ |
|  — |    — | `visit`             | `./black/nodes.py:163`   |
|  — |    — | `visit_power`       | `./black/linegen.py:341` |
|  — |    — | `visit_simple_stmt` | `./black/linegen.py:295` |
|  — |    — | `visit_suite`       | `./black/linegen.py:288` |

##### `convert` (`./blib2to3/pytree.py:486`)

|     % |    Time | Caller  | Location                        |
| ----: | ------: | ------- | ------------------------------- |
| 75.1% | 384.2ms | `shift` | `./blib2to3/pgen2/parse.py:373` |
| 24.9% | 127.5ms | `pop`   | `./blib2to3/pgen2/parse.py:398` |

##### `compile` (`<built-in>`)

|      % |    Time | Caller  | Location                        |
| -----: | ------: | ------- | ------------------------------- |
| 100.0% | 209.5ms | `parse` | `/usr/lib/python3.11/ast.py:33` |

##### `Pattern.match` (`<built-in>`)

|      % |   Time | Caller            | Location                           |
| -----: | -----: | ----------------- | ---------------------------------- |
| 100.0% | 73.4ms | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:565` |

#### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise.

##### `<module>` (`/venv/bin/black:1`)

|     % |   Time | Callee         | Location                   |
| ----: | -----: | -------------- | -------------------------- |
| 98.9% |  6.80s | `patched_main` | `./black/__init__.py:1594` |
|  1.1% | 75.0ms | `<module>`     | `./black/__init__.py:1`    |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py:1651`)

|      % |  Time | Callee | Location                                                |
| -----: | ----: | ------ | ------------------------------------------------------- |
| 100.0% | 6.80s | `main` | `/venv/lib/python3.11/site-packages/click/core.py:1483` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py:1483`)

|      % |  Time | Callee   | Location                                                |
| -----: | ----: | -------- | ------------------------------------------------------- |
| 100.0% | 6.80s | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py:1400` |

##### `patched_main` (`./black/__init__.py:1594`)

|      % |  Time | Callee     | Location                                                |
| -----: | ----: | ---------- | ------------------------------------------------------- |
| 100.0% | 6.80s | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py:1651` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:861`)

|      % |  Time | Callee     | Location                                                    |
| -----: | ----: | ---------- | ----------------------------------------------------------- |
| 100.0% | 6.80s | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:1400`)

|      % |  Time | Callee   | Location                                               |
| -----: | ----: | -------- | ------------------------------------------------------ |
| 100.0% | 6.80s | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py:861` |

##### `main` (`./black/__init__.py:244`)

|      % |  Time | Callee         | Location                  |
| -----: | ----: | -------------- | ------------------------- |
| 100.0% | 6.80s | `reformat_one` | `./black/__init__.py:860` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`)

|      % |  Time | Callee | Location                  |
| -----: | ----: | ------ | ------------------------- |
| 100.0% | 6.80s | `main` | `./black/__init__.py:244` |

##### `reformat_one` (`./black/__init__.py:860`)

|      % |  Time | Callee                 | Location                  |
| -----: | ----: | ---------------------- | ------------------------- |
| 100.0% | 6.79s | `format_file_in_place` | `./black/__init__.py:917` |

##### `format_file_in_place` (`./black/__init__.py:917`)

|      % |  Time | Callee                 | Location                   |
| -----: | ----: | ---------------------- | -------------------------- |
| 100.0% | 6.79s | `format_file_contents` | `./black/__init__.py:1054` |

##### `format_file_contents` (`./black/__init__.py:1054`)

|     % |  Time | Callee                            | Location                   |
| ----: | ----: | --------------------------------- | -------------------------- |
| 59.6% | 4.05s | `format_str`                      | `./black/__init__.py:1189` |
| 40.4% | 2.75s | `check_stability_and_equivalence` | `./black/__init__.py:1037` |

##### `_format_str_once` (`./black/__init__.py:1236`)

|     % |    Time | Callee                   | Location                   |
| ----: | ------: | ------------------------ | -------------------------- |
| 40.4% |   2.35s | `lib2to3_parse`          | `./black/parsing.py:55`    |
| 39.9% |   2.32s | `visit`                  | `./black/nodes.py:163`     |
|  6.8% | 392.8ms | `transform_line`         | `./black/linegen.py:601`   |
|  6.0% | 347.0ms | `detect_target_versions` | `./black/__init__.py:1464` |
|  1.9% | 113.0ms | `normalize_fmt_off`      | `./black/comments.py:168`  |

##### `format_str` (`./black/__init__.py:1189`)

|     % |  Time | Callee             | Location                   |
| ----: | ----: | ------------------ | -------------------------- |
| 99.8% | 4.04s | `_format_str_once` | `./black/__init__.py:1236` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1037`)

|     % |    Time | Callee              | Location                   |
| ----: | ------: | ------------------- | -------------------------- |
| 64.6% |   1.77s | `assert_stable`     | `./black/__init__.py:1557` |
| 35.2% | 966.7ms | `assert_equivalent` | `./black/__init__.py:1524` |

##### `lib2to3_parse` (`./black/parsing.py:55`)

|      % |  Time | Callee         | Location                         |
| -----: | ----: | -------------- | -------------------------------- |
| 100.0% | 2.35s | `parse_string` | `./blib2to3/pgen2/driver.py:198` |

##### `parse_string` (`./blib2to3/pgen2/driver.py:198`)

|      % |  Time | Callee         | Location                         |
| -----: | ----: | -------------- | -------------------------------- |
| 100.0% | 2.34s | `parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

|     % |    Time | Callee     | Location                        |
| ----: | ------: | ---------- | ------------------------------- |
| 74.3% |   1.74s | `addtoken` | `./blib2to3/pgen2/parse.py:242` |
| 17.2% | 404.2ms | `__next__` | `./blib2to3/pgen2/driver.py:80` |

##### `visit` (`./black/nodes.py:163`)

|  % | Time | Callee              | Location                 |
| -: | ---: | ------------------- | ------------------------ |
|  — |    — | `visit_default`     | `./black/linegen.py:134` |
|  — |    — | `visit_funcdef`     | `./black/linegen.py:254` |
|  — |    — | `visit_power`       | `./black/linegen.py:341` |
|  — |    — | `visit_simple_stmt` | `./black/linegen.py:295` |
|  — |    — | `visit_stmt`        | `./black/linegen.py:199` |

##### `assert_stable` (`./black/__init__.py:1557`)

|     % |  Time | Callee             | Location                   |
| ----: | ----: | ------------------ | -------------------------- |
| 99.8% | 1.77s | `_format_str_once` | `./black/__init__.py:1236` |

##### `addtoken` (`./blib2to3/pgen2/parse.py:242`)

|     % |  Time | Callee      | Location                        |
| ----: | ----: | ----------- | ------------------------------- |
| 94.8% | 1.65s | `_addtoken` | `./blib2to3/pgen2/parse.py:290` |

##### `_addtoken` (`./blib2to3/pgen2/parse.py:290`)

|     % |    Time | Callee  | Location                        |
| ----: | ------: | ------- | ------------------------------- |
| 27.0% | 445.7ms | `pop`   | `./blib2to3/pgen2/parse.py:398` |
| 26.6% | 438.2ms | `shift` | `./blib2to3/pgen2/parse.py:373` |
|  8.1% | 133.2ms | `push`  | `./blib2to3/pgen2/parse.py:386` |

##### `assert_equivalent` (`./black/__init__.py:1524`)

|     % |    Time | Callee           | Location                 |
| ----: | ------: | ---------------- | ------------------------ |
| 76.4% | 738.3ms | `_stringify_ast` | `./black/parsing.py:174` |
| 21.7% | 209.7ms | `parse_ast`      | `./black/parsing.py:129` |

##### `_stringify_ast` (`./black/parsing.py:174`)

|  % | Time | Callee                           | Location                 |
| -: | ---: | -------------------------------- | ------------------------ |
|  — |    — | `_stringify_ast_with_new_parent` | `./black/parsing.py:166` |

##### `visit_default` (`./black/linegen.py:134`)

|     % |    Time | Callee              | Location                 |
| ----: | ------: | ------------------- | ------------------------ |
| 24.6% | 176.8ms | `append`            | `./black/lines.py:63`    |
|  9.8% |  70.7ms | `generate_comments` | `./black/comments.py:52` |
|     — |       — | `visit_default`     | `./black/nodes.py:187`   |

##### `convert` (`./blib2to3/pytree.py:486`)

|     % |    Time | Callee     | Location                   |
| ----: | ------: | ---------- | -------------------------- |
| 49.7% | 254.1ms | `__init__` | `./blib2to3/pytree.py:400` |
