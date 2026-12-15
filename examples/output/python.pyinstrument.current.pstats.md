# Sampling profile

Spent 7.28s.

| Category    |     % |    Time |
| ----------- | ----: | ------: |
| Ours        | 96.8% |   7.04s |
| Native      |  3.2% | 231.5ms |
| Third-party | <0.1% |   2.0ms |

Paths starting with `./` or `../` are relative to `/src/black/src/`.

`—` stands for a recursive call's cost, which may be overcounted.

## Hottest functions

### Self time

Functions with the most time spent within the function body, excluding callees.

|     % |    Time | Function                         | Location                           |
| ----: | ------: | -------------------------------- | ---------------------------------- |
| 15.2% |   1.10s | `visit`                          | `./black/nodes.py:152`             |
| 10.2% | 739.5ms | `_addtoken`                      | `./blib2to3/pgen2/parse.py:278`    |
| 10.0% | 729.4ms | `visit_default`                  | `./black/linegen.py:134`           |
|  7.2% | 525.1ms | `_stringify_ast`                 | `./black/parsing.py:182`           |
|  5.5% | 397.9ms | `generate_tokens`                | `./blib2to3/pgen2/tokenize.py:554` |
|  4.7% | 342.9ms | `pop`                            | `./blib2to3/pgen2/parse.py:386`    |
|  4.4% | 321.0ms | `convert`                        | `./blib2to3/pytree.py:475`         |
|  3.9% | 281.8ms | `transform_line`                 | `./black/linegen.py:601`           |
|  3.6% | 264.5ms | `get_features_used`              | `./black/__init__.py:1286`         |
|  3.5% | 255.3ms | `_stringify_ast_with_new_parent` | `./black/parsing.py:174`           |
|  3.2% | 231.5ms | `compile`                        | `<built-in>`                       |
|  3.1% | 226.8ms | `_format_str_once`               | `./black/__init__.py:1215`         |
|  3.0% | 218.2ms | `__init__`                       | `./blib2to3/pytree.py:389`         |
|  3.0% | 217.9ms | `visit_stmt`                     | `./black/linegen.py:199`           |
|  2.9% | 211.0ms | `parse_tokens`                   | `./blib2to3/pgen2/driver.py:114`   |
|  1.9% | 136.6ms | `pre_order`                      | `./blib2to3/pytree.py:303`         |
|  1.6% | 113.8ms | `push`                           | `./blib2to3/pgen2/parse.py:374`    |
|  1.5% | 111.7ms | `addtoken`                       | `./blib2to3/pgen2/parse.py:230`    |
|  1.4% | 105.1ms | `run_transformer`                | `./black/linegen.py:1771`          |
|  1.3% |  91.1ms | `prefix`                         | `./blib2to3/pytree.py:469`         |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Ours

|     % |    Time | Function                         | Location                           |
| ----: | ------: | -------------------------------- | ---------------------------------- |
| 15.2% |   1.10s | `visit`                          | `./black/nodes.py:152`             |
| 10.2% | 739.5ms | `_addtoken`                      | `./blib2to3/pgen2/parse.py:278`    |
| 10.0% | 729.4ms | `visit_default`                  | `./black/linegen.py:134`           |
|  7.2% | 525.1ms | `_stringify_ast`                 | `./black/parsing.py:182`           |
|  5.5% | 397.9ms | `generate_tokens`                | `./blib2to3/pgen2/tokenize.py:554` |
|  4.7% | 342.9ms | `pop`                            | `./blib2to3/pgen2/parse.py:386`    |
|  4.4% | 321.0ms | `convert`                        | `./blib2to3/pytree.py:475`         |
|  3.9% | 281.8ms | `transform_line`                 | `./black/linegen.py:601`           |
|  3.6% | 264.5ms | `get_features_used`              | `./black/__init__.py:1286`         |
|  3.5% | 255.3ms | `_stringify_ast_with_new_parent` | `./black/parsing.py:174`           |
|  3.1% | 226.8ms | `_format_str_once`               | `./black/__init__.py:1215`         |
|  3.0% | 218.2ms | `__init__`                       | `./blib2to3/pytree.py:389`         |
|  3.0% | 217.9ms | `visit_stmt`                     | `./black/linegen.py:199`           |
|  2.9% | 211.0ms | `parse_tokens`                   | `./blib2to3/pgen2/driver.py:114`   |
|  1.9% | 136.6ms | `pre_order`                      | `./blib2to3/pytree.py:303`         |
|  1.6% | 113.8ms | `push`                           | `./blib2to3/pgen2/parse.py:374`    |
|  1.5% | 111.7ms | `addtoken`                       | `./blib2to3/pgen2/parse.py:230`    |
|  1.4% | 105.1ms | `run_transformer`                | `./black/linegen.py:1771`          |
|  1.3% |  91.1ms | `prefix`                         | `./blib2to3/pytree.py:469`         |
|  1.2% |  87.0ms | `<module>`                       | `./black/__init__.py:1`            |

##### Native

|    % |    Time | Function  | Location     |
| ---: | ------: | --------- | ------------ |
| 3.2% | 231.5ms | `compile` | `<built-in>` |

### Total time

Functions with the most time spent within the function and its callees, excluding recursive calls.

|      % |  Time | Function                          | Location                                                    |
| -----: | ----: | --------------------------------- | ----------------------------------------------------------- |
| 100.0% | 7.28s | `<module>`                        | `/venv/bin/black:1`                                         |
|  98.8% | 7.19s | `patched_main`                    | `./black/__init__.py:1580`                                  |
|  98.8% | 7.19s | `__call__`                        | `/venv/lib/python3.11/site-packages/click/core.py:1651`     |
|  98.8% | 7.19s | `main`                            | `/venv/lib/python3.11/site-packages/click/core.py:1483`     |
|  98.8% | 7.19s | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py:1400`     |
|  98.8% | 7.19s | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py:861`      |
|  98.8% | 7.19s | `new_func`                        | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |
|  98.8% | 7.19s | `main`                            | `./black/__init__.py:240`                                   |
|  98.7% | 7.18s | `reformat_one`                    | `./black/__init__.py:865`                                   |
|  98.7% | 7.18s | `format_file_in_place`            | `./black/__init__.py:922`                                   |
|  98.7% | 7.18s | `format_file_contents`            | `./black/__init__.py:1059`                                  |
|  84.2% | 6.12s | `_format_str_once`                | `./black/__init__.py:1215`                                  |
|  56.9% | 4.14s | `format_str`                      | `./black/__init__.py:1168`                                  |
|  41.8% | 3.04s | `check_stability_and_equivalence` | `./black/__init__.py:1042`                                  |
|  35.1% | 2.55s | `lib2to3_parse`                   | `./black/parsing.py:55`                                     |
|  35.1% | 2.55s | `parse_string`                    | `./blib2to3/pgen2/driver.py:198`                            |
|  35.0% | 2.55s | `parse_tokens`                    | `./blib2to3/pgen2/driver.py:114`                            |
|  31.2% | 2.27s | `visit`                           | `./black/nodes.py:152`                                      |
|  27.4% | 1.99s | `assert_stable`                   | `./black/__init__.py:1543`                                  |
|  26.1% | 1.90s | `addtoken`                        | `./blib2to3/pgen2/parse.py:230`                             |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Ours

|      % |    Time | Function                          | Location                         |
| -----: | ------: | --------------------------------- | -------------------------------- |
| 100.0% |   7.28s | `<module>`                        | `/venv/bin/black:1`              |
|  98.8% |   7.19s | `patched_main`                    | `./black/__init__.py:1580`       |
|  98.8% |   7.19s | `main`                            | `./black/__init__.py:240`        |
|  98.7% |   7.18s | `reformat_one`                    | `./black/__init__.py:865`        |
|  98.7% |   7.18s | `format_file_in_place`            | `./black/__init__.py:922`        |
|  98.7% |   7.18s | `format_file_contents`            | `./black/__init__.py:1059`       |
|  84.2% |   6.12s | `_format_str_once`                | `./black/__init__.py:1215`       |
|  56.9% |   4.14s | `format_str`                      | `./black/__init__.py:1168`       |
|  41.8% |   3.04s | `check_stability_and_equivalence` | `./black/__init__.py:1042`       |
|  35.1% |   2.55s | `lib2to3_parse`                   | `./black/parsing.py:55`          |
|  35.1% |   2.55s | `parse_string`                    | `./blib2to3/pgen2/driver.py:198` |
|  35.0% |   2.55s | `parse_tokens`                    | `./blib2to3/pgen2/driver.py:114` |
|  31.2% |   2.27s | `visit`                           | `./black/nodes.py:152`           |
|  27.4% |   1.99s | `assert_stable`                   | `./black/__init__.py:1543`       |
|  26.1% |   1.90s | `addtoken`                        | `./blib2to3/pgen2/parse.py:230`  |
|  24.5% |   1.79s | `_addtoken`                       | `./blib2to3/pgen2/parse.py:278`  |
|  14.3% |   1.04s | `assert_equivalent`               | `./black/__init__.py:1510`       |
|  11.3% | 820.5ms | `visit_default`                   | `./black/linegen.py:134`         |
|  10.7% | 780.4ms | `_stringify_ast`                  | `./black/parsing.py:182`         |
|   7.4% | 539.1ms | `convert`                         | `./blib2to3/pytree.py:475`       |

##### Native

|    % |    Time | Function  | Location     |
| ---: | ------: | --------- | ------------ |
| 3.2% | 231.5ms | `compile` | `<built-in>` |

#### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise.

##### `patched_main` (`./black/__init__.py:1580`)

|      % |  Time | Caller     | Location            |
| -----: | ----: | ---------- | ------------------- |
| 100.0% | 7.19s | `<module>` | `/venv/bin/black:1` |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py:1651`)

|      % |  Time | Caller         | Location                   |
| -----: | ----: | -------------- | -------------------------- |
| 100.0% | 7.19s | `patched_main` | `./black/__init__.py:1580` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py:1483`)

|      % |  Time | Caller     | Location                                                |
| -----: | ----: | ---------- | ------------------------------------------------------- |
| 100.0% | 7.19s | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py:1651` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:1400`)

|      % |  Time | Caller | Location                                                |
| -----: | ----: | ------ | ------------------------------------------------------- |
| 100.0% | 7.19s | `main` | `/venv/lib/python3.11/site-packages/click/core.py:1483` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:861`)

|      % |  Time | Caller   | Location                                                |
| -----: | ----: | -------- | ------------------------------------------------------- |
| 100.0% | 7.19s | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py:1400` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`)

|      % |  Time | Caller   | Location                                               |
| -----: | ----: | -------- | ------------------------------------------------------ |
| 100.0% | 7.19s | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py:861` |

##### `main` (`./black/__init__.py:240`)

|      % |  Time | Caller     | Location                                                    |
| -----: | ----: | ---------- | ----------------------------------------------------------- |
| 100.0% | 7.19s | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |

##### `reformat_one` (`./black/__init__.py:865`)

|      % |  Time | Caller | Location                  |
| -----: | ----: | ------ | ------------------------- |
| 100.0% | 7.18s | `main` | `./black/__init__.py:240` |

##### `format_file_in_place` (`./black/__init__.py:922`)

|      % |  Time | Caller         | Location                  |
| -----: | ----: | -------------- | ------------------------- |
| 100.0% | 7.18s | `reformat_one` | `./black/__init__.py:865` |

##### `format_file_contents` (`./black/__init__.py:1059`)

|      % |  Time | Caller                 | Location                  |
| -----: | ----: | ---------------------- | ------------------------- |
| 100.0% | 7.18s | `format_file_in_place` | `./black/__init__.py:922` |

##### `_format_str_once` (`./black/__init__.py:1215`)

|     % |  Time | Caller          | Location                   |
| ----: | ----: | --------------- | -------------------------- |
| 67.6% | 4.14s | `format_str`    | `./black/__init__.py:1168` |
| 32.4% | 1.99s | `assert_stable` | `./black/__init__.py:1543` |

##### `format_str` (`./black/__init__.py:1168`)

|      % |  Time | Caller                 | Location                   |
| -----: | ----: | ---------------------- | -------------------------- |
| 100.0% | 4.14s | `format_file_contents` | `./black/__init__.py:1059` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1042`)

|      % |  Time | Caller                 | Location                   |
| -----: | ----: | ---------------------- | -------------------------- |
| 100.0% | 3.04s | `format_file_contents` | `./black/__init__.py:1059` |

##### `lib2to3_parse` (`./black/parsing.py:55`)

|      % |  Time | Caller             | Location                   |
| -----: | ----: | ------------------ | -------------------------- |
| 100.0% | 2.55s | `_format_str_once` | `./black/__init__.py:1215` |

##### `parse_string` (`./blib2to3/pgen2/driver.py:198`)

|      % |  Time | Caller          | Location                |
| -----: | ----: | --------------- | ----------------------- |
| 100.0% | 2.55s | `lib2to3_parse` | `./black/parsing.py:55` |

##### `parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

|      % |  Time | Caller         | Location                         |
| -----: | ----: | -------------- | -------------------------------- |
| 100.0% | 2.55s | `parse_string` | `./blib2to3/pgen2/driver.py:198` |

##### `visit` (`./black/nodes.py:152`)

|      % |  Time | Caller             | Location                   |
| -----: | ----: | ------------------ | -------------------------- |
| 100.0% | 2.27s | `_format_str_once` | `./black/__init__.py:1215` |
|      — |     — | `visit_default`    | `./black/nodes.py:176`     |
|      — |     — | `visit_stmt`       | `./black/linegen.py:199`   |
|      — |     — | `visit_funcdef`    | `./black/linegen.py:254`   |

##### `assert_stable` (`./black/__init__.py:1543`)

|      % |  Time | Caller                            | Location                   |
| -----: | ----: | --------------------------------- | -------------------------- |
| 100.0% | 1.99s | `check_stability_and_equivalence` | `./black/__init__.py:1042` |

##### `addtoken` (`./blib2to3/pgen2/parse.py:230`)

|      % |  Time | Caller         | Location                         |
| -----: | ----: | -------------- | -------------------------------- |
| 100.0% | 1.90s | `parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `_addtoken` (`./blib2to3/pgen2/parse.py:278`)

|      % |  Time | Caller     | Location                        |
| -----: | ----: | ---------- | ------------------------------- |
| 100.0% | 1.79s | `addtoken` | `./blib2to3/pgen2/parse.py:230` |

##### `assert_equivalent` (`./black/__init__.py:1510`)

|      % |  Time | Caller                            | Location                   |
| -----: | ----: | --------------------------------- | -------------------------- |
| 100.0% | 1.04s | `check_stability_and_equivalence` | `./black/__init__.py:1042` |

##### `visit_default` (`./black/linegen.py:134`)

|  % | Time | Caller              | Location                 |
| -: | ---: | ------------------- | ------------------------ |
|  — |    — | `visit`             | `./black/nodes.py:152`   |
|  — |    — | `visit_suite`       | `./black/linegen.py:288` |
|  — |    — | `visit_simple_stmt` | `./black/linegen.py:295` |
|  — |    — | `visit_power`       | `./black/linegen.py:341` |

##### `_stringify_ast` (`./black/parsing.py:182`)

|      % |    Time | Caller                           | Location                   |
| -----: | ------: | -------------------------------- | -------------------------- |
| 100.0% | 780.4ms | `assert_equivalent`              | `./black/__init__.py:1510` |
|      — |       — | `_stringify_ast_with_new_parent` | `./black/parsing.py:174`   |

##### `convert` (`./blib2to3/pytree.py:475`)

|     % |    Time | Caller  | Location                        |
| ----: | ------: | ------- | ------------------------------- |
| 70.3% | 378.8ms | `shift` | `./blib2to3/pgen2/parse.py:361` |
| 29.7% | 160.4ms | `pop`   | `./blib2to3/pgen2/parse.py:386` |

##### `compile` (`<built-in>`)

|      % |    Time | Caller  | Location                        |
| -----: | ------: | ------- | ------------------------------- |
| 100.0% | 231.5ms | `parse` | `/usr/lib/python3.11/ast.py:33` |

#### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise.

##### `<module>` (`/venv/bin/black:1`)

|     % |   Time | Callee         | Location                   |
| ----: | -----: | -------------- | -------------------------- |
| 98.8% |  7.19s | `patched_main` | `./black/__init__.py:1580` |
|  1.2% | 87.0ms | `<module>`     | `./black/__init__.py:1`    |

##### `patched_main` (`./black/__init__.py:1580`)

|      % |  Time | Callee     | Location                                                |
| -----: | ----: | ---------- | ------------------------------------------------------- |
| 100.0% | 7.19s | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py:1651` |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py:1651`)

|      % |  Time | Callee | Location                                                |
| -----: | ----: | ------ | ------------------------------------------------------- |
| 100.0% | 7.19s | `main` | `/venv/lib/python3.11/site-packages/click/core.py:1483` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py:1483`)

|      % |  Time | Callee   | Location                                                |
| -----: | ----: | -------- | ------------------------------------------------------- |
| 100.0% | 7.19s | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py:1400` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:1400`)

|      % |  Time | Callee   | Location                                               |
| -----: | ----: | -------- | ------------------------------------------------------ |
| 100.0% | 7.19s | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py:861` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:861`)

|      % |  Time | Callee     | Location                                                    |
| -----: | ----: | ---------- | ----------------------------------------------------------- |
| 100.0% | 7.19s | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`)

|      % |  Time | Callee | Location                  |
| -----: | ----: | ------ | ------------------------- |
| 100.0% | 7.19s | `main` | `./black/__init__.py:240` |

##### `main` (`./black/__init__.py:240`)

|      % |  Time | Callee         | Location                  |
| -----: | ----: | -------------- | ------------------------- |
| 100.0% | 7.18s | `reformat_one` | `./black/__init__.py:865` |

##### `reformat_one` (`./black/__init__.py:865`)

|      % |  Time | Callee                 | Location                  |
| -----: | ----: | ---------------------- | ------------------------- |
| 100.0% | 7.18s | `format_file_in_place` | `./black/__init__.py:922` |

##### `format_file_in_place` (`./black/__init__.py:922`)

|      % |  Time | Callee                 | Location                   |
| -----: | ----: | ---------------------- | -------------------------- |
| 100.0% | 7.18s | `format_file_contents` | `./black/__init__.py:1059` |

##### `format_file_contents` (`./black/__init__.py:1059`)

|     % |  Time | Callee                            | Location                   |
| ----: | ----: | --------------------------------- | -------------------------- |
| 57.7% | 4.14s | `format_str`                      | `./black/__init__.py:1168` |
| 42.3% | 3.04s | `check_stability_and_equivalence` | `./black/__init__.py:1042` |

##### `_format_str_once` (`./black/__init__.py:1215`)

|     % |    Time | Callee                   | Location                   |
| ----: | ------: | ------------------------ | -------------------------- |
| 41.7% |   2.55s | `lib2to3_parse`          | `./black/parsing.py:55`    |
| 37.1% |   2.27s | `visit`                  | `./black/nodes.py:152`     |
|  6.5% | 401.0ms | `detect_target_versions` | `./black/__init__.py:1443` |
|  6.3% | 386.9ms | `transform_line`         | `./black/linegen.py:601`   |
|  2.7% | 164.0ms | `maybe_empty_lines`      | `./black/lines.py:549`     |

##### `format_str` (`./black/__init__.py:1168`)

|     % |  Time | Callee             | Location                   |
| ----: | ----: | ------------------ | -------------------------- |
| 99.8% | 4.14s | `_format_str_once` | `./black/__init__.py:1215` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1042`)

|     % |  Time | Callee              | Location                   |
| ----: | ----: | ------------------- | -------------------------- |
| 65.5% | 1.99s | `assert_stable`     | `./black/__init__.py:1543` |
| 34.4% | 1.04s | `assert_equivalent` | `./black/__init__.py:1510` |

##### `lib2to3_parse` (`./black/parsing.py:55`)

|      % |  Time | Callee         | Location                         |
| -----: | ----: | -------------- | -------------------------------- |
| 100.0% | 2.55s | `parse_string` | `./blib2to3/pgen2/driver.py:198` |

##### `parse_string` (`./blib2to3/pgen2/driver.py:198`)

|     % |  Time | Callee         | Location                         |
| ----: | ----: | -------------- | -------------------------------- |
| 99.9% | 2.55s | `parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

|     % |    Time | Callee     | Location                        |
| ----: | ------: | ---------- | ------------------------------- |
| 74.4% |   1.90s | `addtoken` | `./blib2to3/pgen2/parse.py:230` |
| 17.3% | 441.1ms | `__next__` | `./blib2to3/pgen2/driver.py:80` |

##### `visit` (`./black/nodes.py:152`)

|  % | Time | Callee              | Location                 |
| -: | ---: | ------------------- | ------------------------ |
|  — |    — | `visit_default`     | `./black/linegen.py:134` |
|  — |    — | `visit_stmt`        | `./black/linegen.py:199` |
|  — |    — | `visit_suite`       | `./black/linegen.py:288` |
|  — |    — | `visit_funcdef`     | `./black/linegen.py:254` |
|  — |    — | `visit_simple_stmt` | `./black/linegen.py:295` |

##### `assert_stable` (`./black/__init__.py:1543`)

|     % |  Time | Callee             | Location                   |
| ----: | ----: | ------------------ | -------------------------- |
| 99.8% | 1.99s | `_format_str_once` | `./black/__init__.py:1215` |

##### `addtoken` (`./blib2to3/pgen2/parse.py:230`)

|     % |  Time | Callee      | Location                        |
| ----: | ----: | ----------- | ------------------------------- |
| 94.1% | 1.79s | `_addtoken` | `./blib2to3/pgen2/parse.py:278` |

##### `_addtoken` (`./blib2to3/pgen2/parse.py:278`)

|     % |    Time | Callee  | Location                        |
| ----: | ------: | ------- | ------------------------------- |
| 28.2% | 503.3ms | `pop`   | `./blib2to3/pgen2/parse.py:386` |
| 24.0% | 428.7ms | `shift` | `./blib2to3/pgen2/parse.py:361` |
|  6.4% | 113.8ms | `push`  | `./blib2to3/pgen2/parse.py:374` |

##### `assert_equivalent` (`./black/__init__.py:1510`)

|     % |    Time | Callee           | Location                 |
| ----: | ------: | ---------------- | ------------------------ |
| 74.8% | 780.4ms | `_stringify_ast` | `./black/parsing.py:182` |
| 22.2% | 231.5ms | `parse_ast`      | `./black/parsing.py:137` |

##### `visit_default` (`./black/linegen.py:134`)

|     % |   Time | Callee              | Location                 |
| ----: | -----: | ------------------- | ------------------------ |
| 11.1% | 91.1ms | `generate_comments` | `./black/comments.py:52` |
|     — |      — | `visit_default`     | `./black/nodes.py:176`   |

##### `_stringify_ast` (`./black/parsing.py:182`)

|  % | Time | Callee                           | Location                 |
| -: | ---: | -------------------------------- | ------------------------ |
|  — |    — | `_stringify_ast_with_new_parent` | `./black/parsing.py:174` |

##### `convert` (`./blib2to3/pytree.py:475`)

|     % |    Time | Callee     | Location                   |
| ----: | ------: | ---------- | -------------------------- |
| 40.5% | 218.2ms | `__init__` | `./blib2to3/pytree.py:389` |
