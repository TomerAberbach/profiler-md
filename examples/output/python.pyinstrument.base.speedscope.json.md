# Sampling profile

Spent 4.76s.

| Category    |     % |    Time |
| ----------- | ----: | ------: |
| Ours        | 95.7% |   4.56s |
| Native      |  4.3% | 203.6ms |
| Third-party | <0.1% |   2.0ms |

Paths starting with `./` or `../` are relative to `/src/black/src/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── 4.76s (100.0%) <module> at /venv/bin/black:1
    ├── 4.64s (97.5%) patched_main at ./black/__init__.py:1594
    │   └── 4.64s (97.5%) __call__ at /venv/lib/python3.11/site-packages/click/core.py:1629
    │       └── 4.64s (97.5%) main at 1484
    │           └── … 4.64s (97.5%) format_file_in_place at ./black/__init__.py:917
    │               └── 4.64s (97.5%) format_file_contents at 1054
    │                   ├── 2.75s (57.8%) format_str at 1189
    │                   │   └── 2.75s (57.7%, self 28.8%, self 43.0% globally) _format_str_once at 1236
    │                   │       ├── 1.13s (23.8%) lib2to3_parse at ./black/parsing.py:55
    │                   │       │   └── 1.13s (23.8%) parse_string at ./blib2to3/pgen2/driver.py:198
    │                   │       │       └── 1.13s (23.8%, self 21.8%, self 33.0% globally) parse_tokens at 114
    │                   │       │           └── 96.0ms (2.0%) addtoken at ./blib2to3/pgen2/parse.py:242
    │                   │       │               └── 89.0ms (1.9%) _addtoken at 290
    │                   │       │                   └── 89.0ms (1.9%) pop at 398
    │                   │       │                       └── 88.4ms (1.9%) convert at ./blib2to3/pytree.py:486
    │                   │       │                           └── 88.4ms (1.9%) __new__ at 81
    │                   │       │                               └── 88.4ms (1.9%) object.__new__ at <built-in>
    │                   │       ├── 192.0ms (4.0%) detect_target_versions at 1464
    │                   │       │   └── 192.0ms (4.0%, self 6.0% globally) get_features_used at 1307
    │                   │       └── 49.0ms (1.0%) transform_line at ./black/linegen.py:601
    │                   │           └── … 48.0ms (1.0%) _hugging_power_ops_line_to_string at ./black/linegen.py:590
    │                   │               └── 48.0ms (1.0%) hug_power_op at ./black/trans.py:85
    │                   │                   └── … 47.9ms (1.0%) original_is_simple_lookup_func at ./black/trans.py:158
    │                   └── 1.89s (39.7%) check_stability_and_equivalence at 1037
    │                       ├── 1.36s (28.6%) assert_stable at 1557
    │                       │   └── 1.36s (28.6%, self 14.2%) _format_str_once at 1236
    │                       │       ├── 531.9ms (11.2%) lib2to3_parse at ./black/parsing.py:55
    │                       │       │   └── 531.9ms (11.2%) parse_string at ./blib2to3/pgen2/driver.py:198
    │                       │       │       └── 531.9ms (11.2%) parse_tokens at 114
    │                       │       ├── 96.0ms (2.0%) detect_target_versions at 1464
    │                       │       │   └── 96.0ms (2.0%) get_features_used at 1307
    │                       │       └── 58.0ms (1.2%) visit at ./black/nodes.py:163
    │                       │           └── … 57.4ms (1.2%) visit_default at ./black/linegen.py:134
    │                       │               └── 57.4ms (1.2%) generate_comments at ./black/comments.py:52
    │                       └── 521.4ms (10.9%, self 5.9%) assert_equivalent at 1524
    │                           ├── 125.0ms (2.6%) _stringify_ast at ./black/parsing.py:174
    │                           └── … 115.2ms (2.4%) compile at <built-in>
    └── 114.5ms (2.4%, self 1.2%) <module> at ./black/__init__.py:1
        └── 56.0ms (1.2%) <module> at ./black/comments.py:1
            └── 53.0ms (1.1%) <module> at ./black/nodes.py:1
```

## Hottest functions

### Self time

Functions with the most time spent within the function body, excluding callees.

|     % |    Time | Function                          | Location                                                |
| ----: | ------: | --------------------------------- | ------------------------------------------------------- |
| 43.0% |   2.05s | `_format_str_once`                | `./black/__init__.py:1236`                              |
| 33.0% |   1.57s | `parse_tokens`                    | `./blib2to3/pgen2/driver.py:114`                        |
|  6.0% | 288.0ms | `get_features_used`               | `./black/__init__.py:1307`                              |
|  5.9% | 281.2ms | `assert_equivalent`               | `./black/__init__.py:1524`                              |
|  2.6% | 125.0ms | `_stringify_ast`                  | `./black/parsing.py:174`                                |
|  2.4% | 115.2ms | `compile`                         | `<built-in>`                                            |
|  1.9% |  88.4ms | `object.__new__`                  | `<built-in>`                                            |
|  1.2% |  58.5ms | `<module>`                        | `./black/__init__.py:1`                                 |
|  1.2% |  57.4ms | `generate_comments`               | `./black/comments.py:52`                                |
|  1.1% |  53.0ms | `<module>`                        | `./black/nodes.py:1`                                    |
|  1.0% |  47.9ms | `original_is_simple_lookup_func`  | `./black/trans.py:158`                                  |
|  0.1% |   7.0ms | `addtoken`                        | `./blib2to3/pgen2/parse.py:242`                         |
|  0.1% |   5.1ms | `format_str`                      | `./black/__init__.py:1189`                              |
|  0.1% |   4.5ms | `<module>`                        | `/venv/bin/black:1`                                     |
|  0.1% |   4.0ms | `check_stability_and_equivalence` | `./black/__init__.py:1037`                              |
|  0.1% |   3.0ms | `<module>`                        | `./black/comments.py:1`                                 |
|  0.1% |   2.9ms | `assert_stable`                   | `./black/__init__.py:1557`                              |
| <0.1% |   2.0ms | `main`                            | `/venv/lib/python3.11/site-packages/click/core.py:1484` |
| <0.1% |   1.1ms | `parse_string`                    | `./blib2to3/pgen2/driver.py:198`                        |
| <0.1% |   1.0ms | `transform_line`                  | `./black/linegen.py:601`                                |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Ours

|     % |    Time | Function                          | Location                         |
| ----: | ------: | --------------------------------- | -------------------------------- |
| 43.0% |   2.05s | `_format_str_once`                | `./black/__init__.py:1236`       |
| 33.0% |   1.57s | `parse_tokens`                    | `./blib2to3/pgen2/driver.py:114` |
|  6.0% | 288.0ms | `get_features_used`               | `./black/__init__.py:1307`       |
|  5.9% | 281.2ms | `assert_equivalent`               | `./black/__init__.py:1524`       |
|  2.6% | 125.0ms | `_stringify_ast`                  | `./black/parsing.py:174`         |
|  1.2% |  58.5ms | `<module>`                        | `./black/__init__.py:1`          |
|  1.2% |  57.4ms | `generate_comments`               | `./black/comments.py:52`         |
|  1.1% |  53.0ms | `<module>`                        | `./black/nodes.py:1`             |
|  1.0% |  47.9ms | `original_is_simple_lookup_func`  | `./black/trans.py:158`           |
|  0.1% |   7.0ms | `addtoken`                        | `./blib2to3/pgen2/parse.py:242`  |
|  0.1% |   5.1ms | `format_str`                      | `./black/__init__.py:1189`       |
|  0.1% |   4.5ms | `<module>`                        | `/venv/bin/black:1`              |
|  0.1% |   4.0ms | `check_stability_and_equivalence` | `./black/__init__.py:1037`       |
|  0.1% |   3.0ms | `<module>`                        | `./black/comments.py:1`          |
|  0.1% |   2.9ms | `assert_stable`                   | `./black/__init__.py:1557`       |
| <0.1% |   1.1ms | `parse_string`                    | `./blib2to3/pgen2/driver.py:198` |
| <0.1% |   1.0ms | `transform_line`                  | `./black/linegen.py:601`         |
| <0.1% |   0.7ms | `pop`                             | `./blib2to3/pgen2/parse.py:398`  |
| <0.1% |   0.6ms | `visit`                           | `./black/nodes.py:163`           |
| <0.1% |   0.2ms | `format_file_in_place`            | `./black/__init__.py:917`        |

##### Native

|    % |    Time | Function         | Location     |
| ---: | ------: | ---------------- | ------------ |
| 2.4% | 115.2ms | `compile`        | `<built-in>` |
| 1.9% |  88.4ms | `object.__new__` | `<built-in>` |

#### Callers

Callers with the largest contribution to each function's self time. Inlining can make caller attribution imprecise.

##### `_format_str_once` (`./black/__init__.py:1236`)

|     % |    Time | Caller          | Location                   |
| ----: | ------: | --------------- | -------------------------- |
| 67.0% |   1.37s | `format_str`    | `./black/__init__.py:1189` |
| 33.0% | 675.0ms | `assert_stable` | `./black/__init__.py:1557` |

##### `parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

|      % |  Time | Caller         | Location                         |
| -----: | ----: | -------------- | -------------------------------- |
| 100.0% | 1.57s | `parse_string` | `./blib2to3/pgen2/driver.py:198` |

##### `get_features_used` (`./black/__init__.py:1307`)

|      % |    Time | Caller                   | Location                   |
| -----: | ------: | ------------------------ | -------------------------- |
| 100.0% | 288.0ms | `detect_target_versions` | `./black/__init__.py:1464` |

##### `assert_equivalent` (`./black/__init__.py:1524`)

|      % |    Time | Caller                            | Location                   |
| -----: | ------: | --------------------------------- | -------------------------- |
| 100.0% | 281.2ms | `check_stability_and_equivalence` | `./black/__init__.py:1037` |

##### `_stringify_ast` (`./black/parsing.py:174`)

|      % |    Time | Caller              | Location                   |
| -----: | ------: | ------------------- | -------------------------- |
| 100.0% | 125.0ms | `assert_equivalent` | `./black/__init__.py:1524` |

##### `compile` (`<built-in>`)

|      % |    Time | Caller  | Location                        |
| -----: | ------: | ------- | ------------------------------- |
| 100.0% | 115.2ms | `parse` | `/usr/lib/python3.11/ast.py:33` |

##### `object.__new__` (`<built-in>`)

|      % |   Time | Caller    | Location                  |
| -----: | -----: | --------- | ------------------------- |
| 100.0% | 88.4ms | `__new__` | `./blib2to3/pytree.py:81` |

##### `<module>` (`./black/__init__.py:1`)

|      % |   Time | Caller     | Location            |
| -----: | -----: | ---------- | ------------------- |
| 100.0% | 58.5ms | `<module>` | `/venv/bin/black:1` |

##### `generate_comments` (`./black/comments.py:52`)

|      % |   Time | Caller          | Location                 |
| -----: | -----: | --------------- | ------------------------ |
| 100.0% | 57.4ms | `visit_default` | `./black/linegen.py:134` |

##### `<module>` (`./black/nodes.py:1`)

|      % |   Time | Caller     | Location                |
| -----: | -----: | ---------- | ----------------------- |
| 100.0% | 53.0ms | `<module>` | `./black/comments.py:1` |

##### `original_is_simple_lookup_func` (`./black/trans.py:158`)

|      % |   Time | Caller             | Location              |
| -----: | -----: | ------------------ | --------------------- |
| 100.0% | 47.9ms | `is_simple_lookup` | `./black/trans.py:97` |

##### `addtoken` (`./blib2to3/pgen2/parse.py:242`)

|      % |  Time | Caller         | Location                         |
| -----: | ----: | -------------- | -------------------------------- |
| 100.0% | 7.0ms | `parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `format_str` (`./black/__init__.py:1189`)

|      % |  Time | Caller                 | Location                   |
| -----: | ----: | ---------------------- | -------------------------- |
| 100.0% | 5.1ms | `format_file_contents` | `./black/__init__.py:1054` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1037`)

|      % |  Time | Caller                 | Location                   |
| -----: | ----: | ---------------------- | -------------------------- |
| 100.0% | 4.0ms | `format_file_contents` | `./black/__init__.py:1054` |

##### `<module>` (`./black/comments.py:1`)

|      % |  Time | Caller     | Location                |
| -----: | ----: | ---------- | ----------------------- |
| 100.0% | 3.0ms | `<module>` | `./black/__init__.py:1` |

##### `assert_stable` (`./black/__init__.py:1557`)

|      % |  Time | Caller                            | Location                   |
| -----: | ----: | --------------------------------- | -------------------------- |
| 100.0% | 2.9ms | `check_stability_and_equivalence` | `./black/__init__.py:1037` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py:1484`)

|      % |  Time | Caller     | Location                                                |
| -----: | ----: | ---------- | ------------------------------------------------------- |
| 100.0% | 2.0ms | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py:1629` |

##### `parse_string` (`./blib2to3/pgen2/driver.py:198`)

|      % |  Time | Caller          | Location                |
| -----: | ----: | --------------- | ----------------------- |
| 100.0% | 1.1ms | `lib2to3_parse` | `./black/parsing.py:55` |

##### `transform_line` (`./black/linegen.py:601`)

|      % |  Time | Caller             | Location                   |
| -----: | ----: | ------------------ | -------------------------- |
| 100.0% | 1.0ms | `_format_str_once` | `./black/__init__.py:1236` |

##### `pop` (`./blib2to3/pgen2/parse.py:398`)

|      % |  Time | Caller      | Location                        |
| -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 0.7ms | `_addtoken` | `./blib2to3/pgen2/parse.py:290` |

##### `visit` (`./black/nodes.py:163`)

|      % |  Time | Caller          | Location               |
| -----: | ----: | --------------- | ---------------------- |
| 100.0% | 0.6ms | `visit_default` | `./black/nodes.py:187` |

##### `format_file_in_place` (`./black/__init__.py:917`)

|      % |  Time | Caller         | Location                  |
| -----: | ----: | -------------- | ------------------------- |
| 100.0% | 0.2ms | `reformat_one` | `./black/__init__.py:860` |

### Total time

Functions with the most time spent within the function and its callees.

|      % |    Time | Function                          | Location                                                    |
| -----: | ------: | --------------------------------- | ----------------------------------------------------------- |
| 100.0% |   4.76s | `<module>`                        | `/venv/bin/black:1`                                         |
|  97.5% |   4.64s | `__call__`                        | `/venv/lib/python3.11/site-packages/click/core.py:1629`     |
|  97.5% |   4.64s | `main`                            | `/venv/lib/python3.11/site-packages/click/core.py:1484`     |
|  97.5% |   4.64s | `patched_main`                    | `./black/__init__.py:1594`                                  |
|  97.5% |   4.64s | `format_file_in_place`            | `./black/__init__.py:917`                                   |
|  97.5% |   4.64s | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py:857`      |
|  97.5% |   4.64s | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py:1401`     |
|  97.5% |   4.64s | `main`                            | `./black/__init__.py:244`                                   |
|  97.5% |   4.64s | `new_func`                        | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |
|  97.5% |   4.64s | `reformat_one`                    | `./black/__init__.py:860`                                   |
|  97.5% |   4.64s | `format_file_contents`            | `./black/__init__.py:1054`                                  |
|  86.3% |   4.11s | `_format_str_once`                | `./black/__init__.py:1236`                                  |
|  57.8% |   2.75s | `format_str`                      | `./black/__init__.py:1189`                                  |
|  39.7% |   1.89s | `check_stability_and_equivalence` | `./black/__init__.py:1037`                                  |
|  35.0% |   1.67s | `lib2to3_parse`                   | `./black/parsing.py:55`                                     |
|  35.0% |   1.67s | `parse_string`                    | `./blib2to3/pgen2/driver.py:198`                            |
|  35.0% |   1.67s | `parse_tokens`                    | `./blib2to3/pgen2/driver.py:114`                            |
|  28.6% |   1.36s | `assert_stable`                   | `./black/__init__.py:1557`                                  |
|  10.9% | 521.4ms | `assert_equivalent`               | `./black/__init__.py:1524`                                  |
|   6.0% | 288.0ms | `detect_target_versions`          | `./black/__init__.py:1464`                                  |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Ours

|      % |    Time | Function                          | Location                         |
| -----: | ------: | --------------------------------- | -------------------------------- |
| 100.0% |   4.76s | `<module>`                        | `/venv/bin/black:1`              |
|  97.5% |   4.64s | `patched_main`                    | `./black/__init__.py:1594`       |
|  97.5% |   4.64s | `format_file_in_place`            | `./black/__init__.py:917`        |
|  97.5% |   4.64s | `main`                            | `./black/__init__.py:244`        |
|  97.5% |   4.64s | `reformat_one`                    | `./black/__init__.py:860`        |
|  97.5% |   4.64s | `format_file_contents`            | `./black/__init__.py:1054`       |
|  86.3% |   4.11s | `_format_str_once`                | `./black/__init__.py:1236`       |
|  57.8% |   2.75s | `format_str`                      | `./black/__init__.py:1189`       |
|  39.7% |   1.89s | `check_stability_and_equivalence` | `./black/__init__.py:1037`       |
|  35.0% |   1.67s | `lib2to3_parse`                   | `./black/parsing.py:55`          |
|  35.0% |   1.67s | `parse_string`                    | `./blib2to3/pgen2/driver.py:198` |
|  35.0% |   1.67s | `parse_tokens`                    | `./blib2to3/pgen2/driver.py:114` |
|  28.6% |   1.36s | `assert_stable`                   | `./black/__init__.py:1557`       |
|  10.9% | 521.4ms | `assert_equivalent`               | `./black/__init__.py:1524`       |
|   6.0% | 288.0ms | `detect_target_versions`          | `./black/__init__.py:1464`       |
|   6.0% | 288.0ms | `get_features_used`               | `./black/__init__.py:1307`       |
|   2.6% | 125.0ms | `_stringify_ast`                  | `./black/parsing.py:174`         |
|   2.4% | 115.2ms | `_parse_single_version`           | `./black/parsing.py:117`         |
|   2.4% | 115.2ms | `parse_ast`                       | `./black/parsing.py:129`         |
|   2.4% | 114.5ms | `<module>`                        | `./black/__init__.py:1`          |

##### Native

|    % |    Time | Function         | Location     |
| ---: | ------: | ---------------- | ------------ |
| 2.4% | 115.2ms | `compile`        | `<built-in>` |
| 1.9% |  88.4ms | `object.__new__` | `<built-in>` |

#### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py:1629`)

|      % |  Time | Caller         | Location                   |
| -----: | ----: | -------------- | -------------------------- |
| 100.0% | 4.64s | `patched_main` | `./black/__init__.py:1594` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py:1484`)

|      % |  Time | Caller     | Location                                                |
| -----: | ----: | ---------- | ------------------------------------------------------- |
| 100.0% | 4.64s | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py:1629` |

##### `patched_main` (`./black/__init__.py:1594`)

|      % |  Time | Caller     | Location            |
| -----: | ----: | ---------- | ------------------- |
| 100.0% | 4.64s | `<module>` | `/venv/bin/black:1` |

##### `format_file_in_place` (`./black/__init__.py:917`)

|      % |  Time | Caller         | Location                  |
| -----: | ----: | -------------- | ------------------------- |
| 100.0% | 4.64s | `reformat_one` | `./black/__init__.py:860` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`)

|      % |  Time | Caller   | Location                                                |
| -----: | ----: | -------- | ------------------------------------------------------- |
| 100.0% | 4.64s | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py:1401` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:1401`)

|      % |  Time | Caller | Location                                                |
| -----: | ----: | ------ | ------------------------------------------------------- |
| 100.0% | 4.64s | `main` | `/venv/lib/python3.11/site-packages/click/core.py:1484` |

##### `main` (`./black/__init__.py:244`)

|      % |  Time | Caller     | Location                                                    |
| -----: | ----: | ---------- | ----------------------------------------------------------- |
| 100.0% | 4.64s | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`)

|      % |  Time | Caller   | Location                                               |
| -----: | ----: | -------- | ------------------------------------------------------ |
| 100.0% | 4.64s | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py:857` |

##### `reformat_one` (`./black/__init__.py:860`)

|      % |  Time | Caller | Location                  |
| -----: | ----: | ------ | ------------------------- |
| 100.0% | 4.64s | `main` | `./black/__init__.py:244` |

##### `format_file_contents` (`./black/__init__.py:1054`)

|      % |  Time | Caller                 | Location                  |
| -----: | ----: | ---------------------- | ------------------------- |
| 100.0% | 4.64s | `format_file_in_place` | `./black/__init__.py:917` |

##### `_format_str_once` (`./black/__init__.py:1236`)

|     % |  Time | Caller          | Location                   |
| ----: | ----: | --------------- | -------------------------- |
| 66.9% | 2.75s | `format_str`    | `./black/__init__.py:1189` |
| 33.1% | 1.36s | `assert_stable` | `./black/__init__.py:1557` |

##### `format_str` (`./black/__init__.py:1189`)

|      % |  Time | Caller                 | Location                   |
| -----: | ----: | ---------------------- | -------------------------- |
| 100.0% | 2.75s | `format_file_contents` | `./black/__init__.py:1054` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1037`)

|      % |  Time | Caller                 | Location                   |
| -----: | ----: | ---------------------- | -------------------------- |
| 100.0% | 1.89s | `format_file_contents` | `./black/__init__.py:1054` |

##### `lib2to3_parse` (`./black/parsing.py:55`)

|      % |  Time | Caller             | Location                   |
| -----: | ----: | ------------------ | -------------------------- |
| 100.0% | 1.67s | `_format_str_once` | `./black/__init__.py:1236` |

##### `parse_string` (`./blib2to3/pgen2/driver.py:198`)

|      % |  Time | Caller          | Location                |
| -----: | ----: | --------------- | ----------------------- |
| 100.0% | 1.67s | `lib2to3_parse` | `./black/parsing.py:55` |

##### `parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

|      % |  Time | Caller         | Location                         |
| -----: | ----: | -------------- | -------------------------------- |
| 100.0% | 1.67s | `parse_string` | `./blib2to3/pgen2/driver.py:198` |

##### `assert_stable` (`./black/__init__.py:1557`)

|      % |  Time | Caller                            | Location                   |
| -----: | ----: | --------------------------------- | -------------------------- |
| 100.0% | 1.36s | `check_stability_and_equivalence` | `./black/__init__.py:1037` |

##### `assert_equivalent` (`./black/__init__.py:1524`)

|      % |    Time | Caller                            | Location                   |
| -----: | ------: | --------------------------------- | -------------------------- |
| 100.0% | 521.4ms | `check_stability_and_equivalence` | `./black/__init__.py:1037` |

##### `detect_target_versions` (`./black/__init__.py:1464`)

|      % |    Time | Caller             | Location                   |
| -----: | ------: | ------------------ | -------------------------- |
| 100.0% | 288.0ms | `_format_str_once` | `./black/__init__.py:1236` |

##### `get_features_used` (`./black/__init__.py:1307`)

|      % |    Time | Caller                   | Location                   |
| -----: | ------: | ------------------------ | -------------------------- |
| 100.0% | 288.0ms | `detect_target_versions` | `./black/__init__.py:1464` |

##### `_stringify_ast` (`./black/parsing.py:174`)

|      % |    Time | Caller              | Location                   |
| -----: | ------: | ------------------- | -------------------------- |
| 100.0% | 125.0ms | `assert_equivalent` | `./black/__init__.py:1524` |

##### `_parse_single_version` (`./black/parsing.py:117`)

|      % |    Time | Caller      | Location                 |
| -----: | ------: | ----------- | ------------------------ |
| 100.0% | 115.2ms | `parse_ast` | `./black/parsing.py:129` |

##### `parse_ast` (`./black/parsing.py:129`)

|      % |    Time | Caller              | Location                   |
| -----: | ------: | ------------------- | -------------------------- |
| 100.0% | 115.2ms | `assert_equivalent` | `./black/__init__.py:1524` |

##### `compile` (`<built-in>`)

|      % |    Time | Caller  | Location                        |
| -----: | ------: | ------- | ------------------------------- |
| 100.0% | 115.2ms | `parse` | `/usr/lib/python3.11/ast.py:33` |

##### `<module>` (`./black/__init__.py:1`)

|      % |    Time | Caller     | Location            |
| -----: | ------: | ---------- | ------------------- |
| 100.0% | 114.5ms | `<module>` | `/venv/bin/black:1` |

##### `object.__new__` (`<built-in>`)

|      % |   Time | Caller    | Location                  |
| -----: | -----: | --------- | ------------------------- |
| 100.0% | 88.4ms | `__new__` | `./blib2to3/pytree.py:81` |

#### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `<module>` (`/venv/bin/black:1`)

|     % |    Time | Callee         | Location                   |
| ----: | ------: | -------------- | -------------------------- |
| 97.5% |   4.64s | `patched_main` | `./black/__init__.py:1594` |
|  2.4% | 114.5ms | `<module>`     | `./black/__init__.py:1`    |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py:1629`)

|      % |  Time | Callee | Location                                                |
| -----: | ----: | ------ | ------------------------------------------------------- |
| 100.0% | 4.64s | `main` | `/venv/lib/python3.11/site-packages/click/core.py:1484` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py:1484`)

|      % |  Time | Callee   | Location                                                |
| -----: | ----: | -------- | ------------------------------------------------------- |
| 100.0% | 4.64s | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py:1401` |

##### `patched_main` (`./black/__init__.py:1594`)

|      % |  Time | Callee     | Location                                                |
| -----: | ----: | ---------- | ------------------------------------------------------- |
| 100.0% | 4.64s | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py:1629` |

##### `format_file_in_place` (`./black/__init__.py:917`)

|      % |  Time | Callee                 | Location                   |
| -----: | ----: | ---------------------- | -------------------------- |
| 100.0% | 4.64s | `format_file_contents` | `./black/__init__.py:1054` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`)

|      % |  Time | Callee     | Location                                                    |
| -----: | ----: | ---------- | ----------------------------------------------------------- |
| 100.0% | 4.64s | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:1401`)

|      % |  Time | Callee   | Location                                               |
| -----: | ----: | -------- | ------------------------------------------------------ |
| 100.0% | 4.64s | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py:857` |

##### `main` (`./black/__init__.py:244`)

|      % |  Time | Callee         | Location                  |
| -----: | ----: | -------------- | ------------------------- |
| 100.0% | 4.64s | `reformat_one` | `./black/__init__.py:860` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`)

|      % |  Time | Callee | Location                  |
| -----: | ----: | ------ | ------------------------- |
| 100.0% | 4.64s | `main` | `./black/__init__.py:244` |

##### `reformat_one` (`./black/__init__.py:860`)

|      % |  Time | Callee                 | Location                  |
| -----: | ----: | ---------------------- | ------------------------- |
| 100.0% | 4.64s | `format_file_in_place` | `./black/__init__.py:917` |

##### `format_file_contents` (`./black/__init__.py:1054`)

|     % |  Time | Callee                            | Location                   |
| ----: | ----: | --------------------------------- | -------------------------- |
| 59.3% | 2.75s | `format_str`                      | `./black/__init__.py:1189` |
| 40.7% | 1.89s | `check_stability_and_equivalence` | `./black/__init__.py:1037` |

##### `_format_str_once` (`./black/__init__.py:1236`)

|     % |    Time | Callee                   | Location                   |
| ----: | ------: | ------------------------ | -------------------------- |
| 40.6% |   1.67s | `lib2to3_parse`          | `./black/parsing.py:55`    |
|  7.0% | 288.0ms | `detect_target_versions` | `./black/__init__.py:1464` |
|  1.4% |  58.0ms | `visit`                  | `./black/nodes.py:163`     |
|  1.2% |  49.0ms | `transform_line`         | `./black/linegen.py:601`   |

##### `format_str` (`./black/__init__.py:1189`)

|     % |  Time | Callee             | Location                   |
| ----: | ----: | ------------------ | -------------------------- |
| 99.8% | 2.75s | `_format_str_once` | `./black/__init__.py:1236` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1037`)

|     % |    Time | Callee              | Location                   |
| ----: | ------: | ------------------- | -------------------------- |
| 72.2% |   1.36s | `assert_stable`     | `./black/__init__.py:1557` |
| 27.6% | 521.4ms | `assert_equivalent` | `./black/__init__.py:1524` |

##### `lib2to3_parse` (`./black/parsing.py:55`)

|      % |  Time | Callee         | Location                         |
| -----: | ----: | -------------- | -------------------------------- |
| 100.0% | 1.67s | `parse_string` | `./blib2to3/pgen2/driver.py:198` |

##### `parse_string` (`./blib2to3/pgen2/driver.py:198`)

|     % |  Time | Callee         | Location                         |
| ----: | ----: | -------------- | -------------------------------- |
| 99.9% | 1.67s | `parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

|    % |   Time | Callee     | Location                        |
| ---: | -----: | ---------- | ------------------------------- |
| 5.8% | 96.0ms | `addtoken` | `./blib2to3/pgen2/parse.py:242` |

##### `assert_stable` (`./black/__init__.py:1557`)

|     % |  Time | Callee             | Location                   |
| ----: | ----: | ------------------ | -------------------------- |
| 99.8% | 1.36s | `_format_str_once` | `./black/__init__.py:1236` |

##### `assert_equivalent` (`./black/__init__.py:1524`)

|     % |    Time | Callee           | Location                 |
| ----: | ------: | ---------------- | ------------------------ |
| 24.0% | 125.0ms | `_stringify_ast` | `./black/parsing.py:174` |
| 22.1% | 115.2ms | `parse_ast`      | `./black/parsing.py:129` |

##### `detect_target_versions` (`./black/__init__.py:1464`)

|      % |    Time | Callee              | Location                   |
| -----: | ------: | ------------------- | -------------------------- |
| 100.0% | 288.0ms | `get_features_used` | `./black/__init__.py:1307` |

##### `_parse_single_version` (`./black/parsing.py:117`)

|      % |    Time | Callee  | Location                        |
| -----: | ------: | ------- | ------------------------------- |
| 100.0% | 115.2ms | `parse` | `/usr/lib/python3.11/ast.py:33` |

##### `parse_ast` (`./black/parsing.py:129`)

|      % |    Time | Callee                  | Location                 |
| -----: | ------: | ----------------------- | ------------------------ |
| 100.0% | 115.2ms | `_parse_single_version` | `./black/parsing.py:117` |

##### `<module>` (`./black/__init__.py:1`)

|     % |   Time | Callee     | Location                |
| ----: | -----: | ---------- | ----------------------- |
| 48.9% | 56.0ms | `<module>` | `./black/comments.py:1` |

## Hottest call stacks

Call stacks with the most time spent in their leaf frame.

Common call stack: `<module>` (`/venv/bin/black:1`)

|     % |    Time | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 28.8% |   1.37s | `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 21.8% |   1.04s | `parse_tokens` (`./blib2to3/pgen2/driver.py:114`) ← `parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 14.2% | 675.0ms | `_format_str_once` (`./black/__init__.py:1236`) ← `assert_stable` (1557) ← `check_stability_and_equivalence` (1037) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 11.2% | 531.9ms | `parse_tokens` (`./blib2to3/pgen2/driver.py:114`) ← `parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `assert_stable` (1557) ← `check_stability_and_equivalence` (1037) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  5.9% | 281.2ms | `assert_equivalent` (`./black/__init__.py:1524`) ← `check_stability_and_equivalence` (1037) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  4.0% | 192.0ms | `get_features_used` (`./black/__init__.py:1307`) ← `detect_target_versions` (1464) ← `_format_str_once` (1236) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  2.6% | 125.0ms | `_stringify_ast` (`./black/parsing.py:174`) ← `assert_equivalent` (`./black/__init__.py:1524`) ← `check_stability_and_equivalence` (1037) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  2.4% | 115.2ms | `compile` (`<built-in>`) ← `parse` (`/usr/lib/python3.11/ast.py:33`) ← `_parse_single_version` (`./black/parsing.py:117`) ← `parse_ast` (129) ← `assert_equivalent` (`./black/__init__.py:1524`) ← `check_stability_and_equivalence` (1037) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  2.0% |  96.0ms | `get_features_used` (`./black/__init__.py:1307`) ← `detect_target_versions` (1464) ← `_format_str_once` (1236) ← `assert_stable` (1557) ← `check_stability_and_equivalence` (1037) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  1.9% |  88.4ms | `object.__new__` (`<built-in>`) ← `__new__` (`./blib2to3/pytree.py:81`) ← `convert` (486) ← `pop` (`./blib2to3/pgen2/parse.py:398`) ← `_addtoken` (290) ← `addtoken` (242) ← `parse_tokens` (`./blib2to3/pgen2/driver.py:114`) ← `parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  1.2% |  58.5ms | `<module>` (`./black/__init__.py:1`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  1.2% |  57.4ms | `generate_comments` (`./black/comments.py:52`) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `assert_stable` (1557) ← `check_stability_and_equivalence` (1037) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) |
|  1.1% |  53.0ms | `<module>` (`./black/nodes.py:1`) ← `<module>` (`./black/comments.py:1`) ← `<module>` (`./black/__init__.py:1`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  1.0% |  47.9ms | `original_is_simple_lookup_func` (`./black/trans.py:158`) ← `is_simple_lookup` (97) ← `is_simple_operand` (114) ← `hug_power_op` (85) ← `_hugging_power_ops_line_to_string` (`./black/linegen.py:590`) ← `transform_line` (601) ← `run_transformer` (1755) ← `transform_line` (601) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  0.1% |   7.0ms | `addtoken` (`./blib2to3/pgen2/parse.py:242`) ← `parse_tokens` (`./blib2to3/pgen2/driver.py:114`) ← `parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  0.1% |   5.1ms | `format_str` (`./black/__init__.py:1189`) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  0.1% |   4.0ms | `check_stability_and_equivalence` (`./black/__init__.py:1037`) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  0.1% |   3.0ms | `<module>` (`./black/comments.py:1`) ← `<module>` (`./black/__init__.py:1`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  0.1% |   2.9ms | `assert_stable` (`./black/__init__.py:1557`) ← `check_stability_and_equivalence` (1037) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| <0.1% |   2.0ms | `main` (`/venv/lib/python3.11/site-packages/click/core.py:1484`) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
