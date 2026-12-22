# Sampling profile diff

Spent 4.76s → 5.78s (+1.019s, +21.4%).

| Category    | Change |    Delta |             % |              Time |
| ----------- | -----: | -------: | ------------: | ----------------: |
| Ours        | +23.8% |  +1.083s | 95.7% → 97.5% |     4.56s → 5.64s |
| Native      | -30.8% | -62.62ms |   4.3% → 2.4% | 203.6ms → 141.0ms |
| Third-party | -50.7% |  -1.01ms |         <0.1% |     2.0ms → 1.0ms |

Paths starting with `./` or `../` are relative to `/src/black/src/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
└── 4.76s → 5.78s (100.0%) <module> at /venv/bin/black:1
    ├── … 4.64s → 5.63s (97.5%) main at /venv/lib/python3.11/site-packages/click/core.py:1484
    │   └── … 4.64s → 5.63s (97.5% → 97.4%) main at ./black/__init__.py:244 → 240
    │       └── … 4.64s → 5.63s (97.5% → 97.4%) format_file_contents at ./black/__init__.py:1054 → 1059
    │           ├── 2.75s → 3.09s (57.8% → 53.5%) format_str at 1189 → 1168
    │           │   └── 2.75s → 3.08s (57.7% → 53.4%, self 28.8% → 26.8%, self 43.0% → 43.5% globally) _format_str_once at 1236 → 1215
    │           │       ├── … 1.13s → 1.26s (23.8% → 21.8%, self 21.8% → 19.9%, self 33.0% → 31.7% globally) parse_tokens at ./blib2to3/pgen2/driver.py:114
    │           │       │   └── 96.0ms → 112.3ms (2.0% → 1.9%) addtoken at ./blib2to3/pgen2/parse.py:242 → 230
    │           │       │       └── 89.0ms → 112.3ms (1.9%) _addtoken at 290 → 278
    │           │       │           ├── … 0ms → 108.7ms (0.0% → 1.9%) __init__ at ./blib2to3/pytree.py:389
    │           │       │           └── 89.0ms → 0ms (1.9% → 0.0%) pop at 398
    │           │       │               └── … 88.4ms → 0ms (1.9% → 0.0%) object.__new__ at <built-in>
    │           │       ├── 192.0ms → 205.0ms (4.0% → 3.5%) detect_target_versions at 1464 → 1443
    │           │       │   └── 192.0ms → 205.0ms (4.0% → 3.5%, self 6.0% → 5.6% globally) get_features_used at 1307 → 1286
    │           │       └── 49.0ms → 65.0ms (1.0% → 1.1%) transform_line at ./black/linegen.py:601
    │           │           └── … 47.9ms → 64.8ms (1.0% → 1.1%) is_simple_lookup at ./black/trans.py:97 → 93
    │           │               ├── 0ms → 64.8ms (0.0% → 1.1%) __contains__ at ./black/mode.py:249
    │           │               └── 47.9ms → 0ms (1.0% → 0.0%) original_is_simple_lookup_func at 158
    │           └── 1.89s → 2.54s (39.7% → 44.0%) check_stability_and_equivalence at 1037 → 1042
    │               ├── 1.36s → 1.97s (28.6% → 34.1%) assert_stable at 1557 → 1543
    │               │   └── 1.36s → 1.97s (28.6% → 34.0%, self 14.2% → 16.6%) _format_str_once at 1236 → 1215
    │               │       ├── 531.9ms → 682.9ms (11.2% → 11.8%) lib2to3_parse at ./black/parsing.py:55
    │               │       │   └── 531.9ms → 682.9ms (11.2% → 11.8%) parse_string at ./blib2to3/pgen2/driver.py:198
    │               │       │       └── 531.9ms → 682.9ms (11.2% → 11.8%) parse_tokens at 114
    │               │       ├── 58.0ms → 202.0ms (1.2% → 3.5%, self <0.1% → 1.2%) visit at ./black/nodes.py:163 → 152
    │               │       │   ├── … 0ms → 117.9ms (0.0% → 2.0%) visit_STRING at ./black/linegen.py:413
    │               │       │   │   └── 0ms → 117.9ms (0.0% → 2.0%) visit_default at ./black/linegen.py:134
    │               │       │   │       └── 0ms → 117.9ms (0.0% → 2.0%) append at ./black/lines.py:52
    │               │       │   │           └── 0ms → 116.9ms (0.0% → 2.0%) is_complex_subscript at 430
    │               │       │   ├── … 57.4ms → 0ms (1.2% → 0.0%) visit_default at ./black/linegen.py:134
    │               │       │   │   └── 57.4ms → 0ms (1.2% → 0.0%) generate_comments at ./black/comments.py:52
    │               │       │   └── … 0ms → 12.0ms (0.0% → 0.2%) visit_stmt at ./black/linegen.py:199
    │               │       └── 96.0ms → 119.0ms (2.0% → 2.1%) detect_target_versions at 1464 → 1443
    │               │           └── 96.0ms → 119.0ms (2.0% → 2.1%) get_features_used at 1307 → 1286
    │               └── 521.4ms → 565.3ms (10.9% → 9.8%, self 5.9% → 4.7%) assert_equivalent at 1524 → 1510
    │                   ├── 125.0ms → 153.0ms (2.6%) _stringify_ast at ./black/parsing.py:174 → 182
    │                   └── … 115.2ms → 141.0ms (2.4%) compile at <built-in>
    └── 114.5ms → 141.0ms (2.4%, self 1.2% → 1.3%) <module> at ./black/__init__.py:1
        └── 56.0ms → 66.9ms (1.2%) <module> at ./black/comments.py:1
            └── 53.0ms → 64.0ms (1.1%) <module> at ./black/nodes.py:1
```

## Hottest functions

### Self time

#### Regressions

Functions with the largest increase in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

|    Change |     Delta |             % |              Time | Function               | Location                              |
| --------: | --------: | ------------: | ----------------: | ---------------------- | ------------------------------------- |
|    +22.9% | +467.95ms | 43.0% → 43.5% |     2.05s → 2.51s | `_format_str_once`     | `./black/__init__.py:1236 → 1215`     |
|    +16.8% | +264.00ms | 33.0% → 31.7% |     1.57s → 1.83s | `parse_tokens`         | `./blib2to3/pgen2/driver.py:114`      |
|       new | +116.86ms |   0.0% → 2.0% |     0ms → 116.9ms | `is_complex_subscript` | `./black/lines.py:430`                |
|       new | +108.75ms |   0.0% → 1.9% |     0ms → 108.7ms | `__init__`             | `./blib2to3/pytree.py:389`            |
| +10787.3% |  +66.95ms |  <0.1% → 1.2% |    0.6ms → 67.6ms | `visit`                | `./black/nodes.py:163 → 152`          |
|       new |  +64.84ms |   0.0% → 1.1% |      0ms → 64.8ms | `__contains__`         | `./black/mode.py:249`                 |
|    +12.5% |  +36.02ms |   6.0% → 5.6% | 288.0ms → 324.0ms | `get_features_used`    | `./black/__init__.py:1307 → 1286`     |
|    +22.4% |  +28.04ms |          2.6% | 125.0ms → 153.0ms | `_stringify_ast`       | `./black/parsing.py:174 → 182`        |
|    +22.3% |  +25.73ms |          2.4% | 115.2ms → 141.0ms | `compile`              | `<built-in>`                          |
|    +26.6% |  +15.60ms |   1.2% → 1.3% |   58.5ms → 74.1ms | `<module>`             | `./black/__init__.py:1`               |
|       new |  +11.97ms |   0.0% → 0.2% |      0ms → 12.0ms | `visit_stmt`           | `./black/linegen.py:199`              |
|    +20.7% |  +10.99ms |          1.1% |   53.0ms → 64.0ms | `<module>`             | `./black/nodes.py:1`                  |
|       new |   +4.62ms |   0.0% → 0.1% |       0ms → 4.6ms | `visit_default`        | `./black/linegen.py:134`              |
|    +95.7% |   +2.81ms |          0.1% |     2.9ms → 5.7ms | `assert_stable`        | `./black/__init__.py:1557 → 1543`     |
|       new |   +2.53ms |  0.0% → <0.1% |       0ms → 2.5ms | `_addtoken`            | `./blib2to3/pgen2/parse.py:290 → 278` |
|    +34.1% |   +1.53ms |          0.1% |     4.5ms → 6.0ms | `<module>`             | `/venv/bin/black:1`                   |
|       new |   +1.01ms |  0.0% → <0.1% |       0ms → 1.0ms | `append`               | `./black/lines.py:52`                 |
|       new |   +1.00ms |  0.0% → <0.1% |       0ms → 1.0ms | `main`                 | `./black/__init__.py:244 → 240`       |
|       new |   +1.00ms |  0.0% → <0.1% |       0ms → 1.0ms | `convert`              | `./blib2to3/pytree.py:486 → 475`      |
|    +19.6% |   +0.99ms |          0.1% |     5.1ms → 6.1ms | `format_str`           | `./black/__init__.py:1189 → 1168`     |

##### Ours

|    Change |     Delta |             % |              Time | Function                            | Location                              |
| --------: | --------: | ------------: | ----------------: | ----------------------------------- | ------------------------------------- |
|    +22.9% | +467.95ms | 43.0% → 43.5% |     2.05s → 2.51s | `_format_str_once`                  | `./black/__init__.py:1236 → 1215`     |
|    +16.8% | +264.00ms | 33.0% → 31.7% |     1.57s → 1.83s | `parse_tokens`                      | `./blib2to3/pgen2/driver.py:114`      |
|       new | +116.86ms |   0.0% → 2.0% |     0ms → 116.9ms | `is_complex_subscript`              | `./black/lines.py:430`                |
|       new | +108.75ms |   0.0% → 1.9% |     0ms → 108.7ms | `__init__`                          | `./blib2to3/pytree.py:389`            |
| +10787.3% |  +66.95ms |  <0.1% → 1.2% |    0.6ms → 67.6ms | `visit`                             | `./black/nodes.py:163 → 152`          |
|       new |  +64.84ms |   0.0% → 1.1% |      0ms → 64.8ms | `__contains__`                      | `./black/mode.py:249`                 |
|    +12.5% |  +36.02ms |   6.0% → 5.6% | 288.0ms → 324.0ms | `get_features_used`                 | `./black/__init__.py:1307 → 1286`     |
|    +22.4% |  +28.04ms |          2.6% | 125.0ms → 153.0ms | `_stringify_ast`                    | `./black/parsing.py:174 → 182`        |
|    +26.6% |  +15.60ms |   1.2% → 1.3% |   58.5ms → 74.1ms | `<module>`                          | `./black/__init__.py:1`               |
|       new |  +11.97ms |   0.0% → 0.2% |      0ms → 12.0ms | `visit_stmt`                        | `./black/linegen.py:199`              |
|    +20.7% |  +10.99ms |          1.1% |   53.0ms → 64.0ms | `<module>`                          | `./black/nodes.py:1`                  |
|       new |   +4.62ms |   0.0% → 0.1% |       0ms → 4.6ms | `visit_default`                     | `./black/linegen.py:134`              |
|    +95.7% |   +2.81ms |          0.1% |     2.9ms → 5.7ms | `assert_stable`                     | `./black/__init__.py:1557 → 1543`     |
|       new |   +2.53ms |  0.0% → <0.1% |       0ms → 2.5ms | `_addtoken`                         | `./blib2to3/pgen2/parse.py:290 → 278` |
|    +34.1% |   +1.53ms |          0.1% |     4.5ms → 6.0ms | `<module>`                          | `/venv/bin/black:1`                   |
|       new |   +1.01ms |  0.0% → <0.1% |       0ms → 1.0ms | `append`                            | `./black/lines.py:52`                 |
|       new |   +1.00ms |  0.0% → <0.1% |       0ms → 1.0ms | `main`                              | `./black/__init__.py:244 → 240`       |
|       new |   +1.00ms |  0.0% → <0.1% |       0ms → 1.0ms | `convert`                           | `./blib2to3/pytree.py:486 → 475`      |
|    +19.6% |   +0.99ms |          0.1% |     5.1ms → 6.1ms | `format_str`                        | `./black/__init__.py:1189 → 1168`     |
|       new |   +0.19ms |  0.0% → <0.1% |       0ms → 0.2ms | `_hugging_power_ops_line_to_string` | `./black/linegen.py:590`              |

##### Native

| Change |    Delta |    % |              Time | Function  | Location     |
| -----: | -------: | ---: | ----------------: | --------- | ------------ |
| +22.3% | +25.73ms | 2.4% | 115.2ms → 141.0ms | `compile` | `<built-in>` |

#### Improvements

Functions with the largest decrease in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |    Delta |            % |              Time | Function                          | Location                                                |
| ------: | -------: | -----------: | ----------------: | --------------------------------- | ------------------------------------------------------- |
| removed | -88.35ms |  1.9% → 0.0% |      88.4ms → 0ms | `object.__new__`                  | `<built-in>`                                            |
| removed | -57.39ms |  1.2% → 0.0% |      57.4ms → 0ms | `generate_comments`               | `./black/comments.py:52`                                |
| removed | -47.88ms |  1.0% → 0.0% |      47.9ms → 0ms | `original_is_simple_lookup_func`  | `./black/trans.py:158`                                  |
|   -3.5% |  -9.81ms |  5.9% → 4.7% | 281.2ms → 271.4ms | `assert_equivalent`               | `./black/__init__.py:1524 → 1510`                       |
| removed |  -6.99ms |  0.1% → 0.0% |       7.0ms → 0ms | `addtoken`                        | `./blib2to3/pgen2/parse.py:242 → 230`                   |
| removed |  -1.11ms | <0.1% → 0.0% |       1.1ms → 0ms | `parse_string`                    | `./blib2to3/pgen2/driver.py:198`                        |
|  -50.7% |  -1.01ms |        <0.1% |     2.0ms → 1.0ms | `main`                            | `/venv/lib/python3.11/site-packages/click/core.py:1484` |
| removed |  -1.00ms | <0.1% → 0.0% |       1.0ms → 0ms | `transform_line`                  | `./black/linegen.py:601`                                |
| removed |  -0.66ms | <0.1% → 0.0% |       0.7ms → 0ms | `pop`                             | `./blib2to3/pgen2/parse.py:398`                         |
| removed |  -0.13ms | <0.1% → 0.0% |       0.1ms → 0ms | `hug_power_op`                    | `./black/trans.py:85 → 81`                              |
|   -3.8% |  -0.11ms | 0.1% → <0.1% |     3.0ms → 2.9ms | `<module>`                        | `./black/comments.py:1`                                 |
|   -2.4% |  -0.09ms |         0.1% |     4.0ms → 3.9ms | `check_stability_and_equivalence` | `./black/__init__.py:1037 → 1042`                       |

##### Ours

|  Change |    Delta |            % |              Time | Function                          | Location                              |
| ------: | -------: | -----------: | ----------------: | --------------------------------- | ------------------------------------- |
| removed | -57.39ms |  1.2% → 0.0% |      57.4ms → 0ms | `generate_comments`               | `./black/comments.py:52`              |
| removed | -47.88ms |  1.0% → 0.0% |      47.9ms → 0ms | `original_is_simple_lookup_func`  | `./black/trans.py:158`                |
|   -3.5% |  -9.81ms |  5.9% → 4.7% | 281.2ms → 271.4ms | `assert_equivalent`               | `./black/__init__.py:1524 → 1510`     |
| removed |  -6.99ms |  0.1% → 0.0% |       7.0ms → 0ms | `addtoken`                        | `./blib2to3/pgen2/parse.py:242 → 230` |
| removed |  -1.11ms | <0.1% → 0.0% |       1.1ms → 0ms | `parse_string`                    | `./blib2to3/pgen2/driver.py:198`      |
| removed |  -1.00ms | <0.1% → 0.0% |       1.0ms → 0ms | `transform_line`                  | `./black/linegen.py:601`              |
| removed |  -0.66ms | <0.1% → 0.0% |       0.7ms → 0ms | `pop`                             | `./blib2to3/pgen2/parse.py:398`       |
| removed |  -0.13ms | <0.1% → 0.0% |       0.1ms → 0ms | `hug_power_op`                    | `./black/trans.py:85 → 81`            |
|   -3.8% |  -0.11ms | 0.1% → <0.1% |     3.0ms → 2.9ms | `<module>`                        | `./black/comments.py:1`               |
|   -2.4% |  -0.09ms |         0.1% |     4.0ms → 3.9ms | `check_stability_and_equivalence` | `./black/__init__.py:1037 → 1042`     |

##### Native

|  Change |    Delta |           % |         Time | Function         | Location     |
| ------: | -------: | ----------: | -----------: | ---------------- | ------------ |
| removed | -88.35ms | 1.9% → 0.0% | 88.4ms → 0ms | `object.__new__` | `<built-in>` |

#### Callers

Callers with the largest change in contribution to each function's self time. Inlining can make caller attribution imprecise.

##### `_format_str_once` (`./black/__init__.py:1215`)

| Change |     Delta |             % |              Time | Caller          | Location                          |
| -----: | --------: | ------------: | ----------------: | --------------- | --------------------------------- |
| +42.5% | +286.97ms | 33.0% → 38.3% | 675.0ms → 962.0ms | `assert_stable` | `./black/__init__.py:1557 → 1543` |
| +13.2% | +180.98ms | 67.0% → 61.7% |     1.37s → 1.55s | `format_str`    | `./black/__init__.py:1189 → 1168` |

##### `parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

| Change |     Delta |      % |          Time | Caller         | Location                         |
| -----: | --------: | -----: | ------------: | -------------- | -------------------------------- |
| +16.8% | +264.00ms | 100.0% | 1.57s → 1.83s | `parse_string` | `./blib2to3/pgen2/driver.py:198` |

##### `is_complex_subscript` (`./black/lines.py:430`)

| Change |     Delta |             % |          Time | Caller   | Location              |
| -----: | --------: | ------------: | ------------: | -------- | --------------------- |
|    new | +116.86ms | 0.0% → 100.0% | 0ms → 116.9ms | `append` | `./black/lines.py:52` |

##### `__init__` (`./blib2to3/pytree.py:389`)

| Change |     Delta |             % |          Time | Caller    | Location                   |
| -----: | --------: | ------------: | ------------: | --------- | -------------------------- |
|    new | +108.75ms | 0.0% → 100.0% | 0ms → 108.7ms | `convert` | `./blib2to3/pytree.py:475` |

##### `visit` (`./black/nodes.py:152`)

|    Change |    Delta |              % |           Time | Caller          | Location                     |
| --------: | -------: | -------------: | -------------: | --------------- | ---------------------------- |
| +10627.3% | +65.96ms | 100.0% → 98.5% | 0.6ms → 66.6ms | `visit_default` | `./black/nodes.py:187 → 176` |
|       new |  +0.99ms |    0.0% → 1.5% |    0ms → 1.0ms | `visit_funcdef` | `./black/linegen.py:254`     |

##### `__contains__` (`./black/mode.py:249`)

| Change |    Delta |             % |         Time | Caller             | Location              |
| -----: | -------: | ------------: | -----------: | ------------------ | --------------------- |
|    new | +64.84ms | 0.0% → 100.0% | 0ms → 64.8ms | `is_simple_lookup` | `./black/trans.py:93` |

##### `get_features_used` (`./black/__init__.py:1286`)

| Change |    Delta |      % |              Time | Caller                   | Location                          |
| -----: | -------: | -----: | ----------------: | ------------------------ | --------------------------------- |
| +12.5% | +36.02ms | 100.0% | 288.0ms → 324.0ms | `detect_target_versions` | `./black/__init__.py:1464 → 1443` |

##### `_stringify_ast` (`./black/parsing.py:182`)

| Change |    Delta |      % |              Time | Caller              | Location                          |
| -----: | -------: | -----: | ----------------: | ------------------- | --------------------------------- |
| +22.4% | +28.04ms | 100.0% | 125.0ms → 153.0ms | `assert_equivalent` | `./black/__init__.py:1524 → 1510` |

##### `compile` (`<built-in>`)

| Change |    Delta |      % |              Time | Caller  | Location                        |
| -----: | -------: | -----: | ----------------: | ------- | ------------------------------- |
| +22.3% | +25.73ms | 100.0% | 115.2ms → 141.0ms | `parse` | `/usr/lib/python3.11/ast.py:33` |

##### `<module>` (`./black/__init__.py:1`)

| Change |    Delta |      % |            Time | Caller     | Location            |
| -----: | -------: | -----: | --------------: | ---------- | ------------------- |
| +26.6% | +15.60ms | 100.0% | 58.5ms → 74.1ms | `<module>` | `/venv/bin/black:1` |

##### `visit_stmt` (`./black/linegen.py:199`)

| Change |    Delta |             % |         Time | Caller  | Location                     |
| -----: | -------: | ------------: | -----------: | ------- | ---------------------------- |
|    new | +11.97ms | 0.0% → 100.0% | 0ms → 12.0ms | `visit` | `./black/nodes.py:163 → 152` |

##### `<module>` (`./black/nodes.py:1`)

| Change |    Delta |      % |            Time | Caller     | Location                |
| -----: | -------: | -----: | --------------: | ---------- | ----------------------- |
| +20.7% | +10.99ms | 100.0% | 53.0ms → 64.0ms | `<module>` | `./black/comments.py:1` |

##### `visit_default` (`./black/linegen.py:134`)

| Change |   Delta |             % |        Time | Caller        | Location                 |
| -----: | ------: | ------------: | ----------: | ------------- | ------------------------ |
|    new | +4.62ms | 0.0% → 100.0% | 0ms → 4.6ms | `visit_suite` | `./black/linegen.py:288` |

##### `assert_stable` (`./black/__init__.py:1543`)

| Change |   Delta |      % |          Time | Caller                            | Location                          |
| -----: | ------: | -----: | ------------: | --------------------------------- | --------------------------------- |
| +95.7% | +2.81ms | 100.0% | 2.9ms → 5.7ms | `check_stability_and_equivalence` | `./black/__init__.py:1037 → 1042` |

##### `_addtoken` (`./blib2to3/pgen2/parse.py:278`)

| Change |   Delta |             % |        Time | Caller     | Location                              |
| -----: | ------: | ------------: | ----------: | ---------- | ------------------------------------- |
|    new | +2.53ms | 0.0% → 100.0% | 0ms → 2.5ms | `addtoken` | `./blib2to3/pgen2/parse.py:242 → 230` |

##### `append` (`./black/lines.py:52`)

| Change |   Delta |             % |        Time | Caller          | Location                 |
| -----: | ------: | ------------: | ----------: | --------------- | ------------------------ |
|    new | +1.01ms | 0.0% → 100.0% | 0ms → 1.0ms | `visit_default` | `./black/linegen.py:134` |

##### `main` (`./black/__init__.py:240`)

| Change |   Delta |             % |        Time | Caller     | Location                                                    |
| -----: | ------: | ------------: | ----------: | ---------- | ----------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |

##### `convert` (`./blib2to3/pytree.py:475`)

| Change |   Delta |             % |        Time | Caller  | Location                        |
| -----: | ------: | ------------: | ----------: | ------- | ------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms | `shift` | `./blib2to3/pgen2/parse.py:361` |

##### `format_str` (`./black/__init__.py:1168`)

| Change |   Delta |      % |          Time | Caller                 | Location                          |
| -----: | ------: | -----: | ------------: | ---------------------- | --------------------------------- |
| +19.6% | +0.99ms | 100.0% | 5.1ms → 6.1ms | `format_file_contents` | `./black/__init__.py:1054 → 1059` |

##### `_hugging_power_ops_line_to_string` (`./black/linegen.py:590`)

| Change |   Delta |             % |        Time | Caller           | Location                 |
| -----: | ------: | ------------: | ----------: | ---------------- | ------------------------ |
|    new | +0.19ms | 0.0% → 100.0% | 0ms → 0.2ms | `transform_line` | `./black/linegen.py:601` |

##### `object.__new__` (`<built-in>`)

|  Change |    Delta |             % |         Time | Caller    | Location                  |
| ------: | -------: | ------------: | -----------: | --------- | ------------------------- |
| removed | -88.35ms | 100.0% → 0.0% | 88.4ms → 0ms | `__new__` | `./blib2to3/pytree.py:81` |

##### `generate_comments` (`./black/comments.py:52`)

|  Change |    Delta |             % |         Time | Caller          | Location                 |
| ------: | -------: | ------------: | -----------: | --------------- | ------------------------ |
| removed | -57.39ms | 100.0% → 0.0% | 57.4ms → 0ms | `visit_default` | `./black/linegen.py:134` |

##### `original_is_simple_lookup_func` (`./black/trans.py:158`)

|  Change |    Delta |             % |         Time | Caller             | Location              |
| ------: | -------: | ------------: | -----------: | ------------------ | --------------------- |
| removed | -47.88ms | 100.0% → 0.0% | 47.9ms → 0ms | `is_simple_lookup` | `./black/trans.py:97` |

##### `assert_equivalent` (`./black/__init__.py:1510`)

| Change |   Delta |      % |              Time | Caller                            | Location                          |
| -----: | ------: | -----: | ----------------: | --------------------------------- | --------------------------------- |
|  -3.5% | -9.81ms | 100.0% | 281.2ms → 271.4ms | `check_stability_and_equivalence` | `./black/__init__.py:1037 → 1042` |

##### `addtoken` (`./blib2to3/pgen2/parse.py:230`)

|  Change |   Delta |             % |        Time | Caller         | Location                         |
| ------: | ------: | ------------: | ----------: | -------------- | -------------------------------- |
| removed | -6.99ms | 100.0% → 0.0% | 7.0ms → 0ms | `parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `parse_string` (`./blib2to3/pgen2/driver.py:198`)

|  Change |   Delta |             % |        Time | Caller          | Location                |
| ------: | ------: | ------------: | ----------: | --------------- | ----------------------- |
| removed | -1.11ms | 100.0% → 0.0% | 1.1ms → 0ms | `lib2to3_parse` | `./black/parsing.py:55` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py:1484`)

| Change |   Delta |      % |          Time | Caller     | Location                                                |
| -----: | ------: | -----: | ------------: | ---------- | ------------------------------------------------------- |
| -50.7% | -1.01ms | 100.0% | 2.0ms → 1.0ms | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py:1629` |

##### `transform_line` (`./black/linegen.py:601`)

|  Change |   Delta |             % |        Time | Caller             | Location                          |
| ------: | ------: | ------------: | ----------: | ------------------ | --------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `_format_str_once` | `./black/__init__.py:1236 → 1215` |

##### `pop` (`./blib2to3/pgen2/parse.py:398`)

|  Change |   Delta |             % |        Time | Caller      | Location                        |
| ------: | ------: | ------------: | ----------: | ----------- | ------------------------------- |
| removed | -0.66ms | 100.0% → 0.0% | 0.7ms → 0ms | `_addtoken` | `./blib2to3/pgen2/parse.py:290` |

##### `hug_power_op` (`./black/trans.py:81`)

|  Change |   Delta |             % |        Time | Caller                              | Location                 |
| ------: | ------: | ------------: | ----------: | ----------------------------------- | ------------------------ |
| removed | -0.13ms | 100.0% → 0.0% | 0.1ms → 0ms | `_hugging_power_ops_line_to_string` | `./black/linegen.py:590` |

##### `<module>` (`./black/comments.py:1`)

| Change |   Delta |      % |          Time | Caller     | Location                |
| -----: | ------: | -----: | ------------: | ---------- | ----------------------- |
|  -3.8% | -0.11ms | 100.0% | 3.0ms → 2.9ms | `<module>` | `./black/__init__.py:1` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1042`)

| Change |   Delta |      % |          Time | Caller                 | Location                          |
| -----: | ------: | -----: | ------------: | ---------------------- | --------------------------------- |
|  -2.4% | -0.09ms | 100.0% | 4.0ms → 3.9ms | `format_file_contents` | `./black/__init__.py:1054 → 1059` |

### Total time

#### Regressions

Functions with the largest increase in time spent within the function and its callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |             % |             Time | Function                          | Location                                                    |
| ------: | --------: | ------------: | ---------------: | --------------------------------- | ----------------------------------------------------------- |
|  +21.4% |   +1.019s |        100.0% |    4.76s → 5.78s | `<module>`                        | `/venv/bin/black:1`                                         |
|  +21.4% | +992.00ms | 97.5% → 97.4% |    4.64s → 5.63s | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py:857`      |
|  +21.4% | +992.00ms | 97.5% → 97.4% |    4.64s → 5.63s | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py:1401`     |
|  +21.4% | +992.00ms | 97.5% → 97.4% |    4.64s → 5.63s | `main`                            | `./black/__init__.py:244 → 240`                             |
|  +21.4% | +992.00ms | 97.5% → 97.4% |    4.64s → 5.63s | `new_func`                        | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |
|  +21.4% | +991.00ms | 97.5% → 97.4% |    4.64s → 5.63s | `format_file_in_place`            | `./black/__init__.py:917 → 922`                             |
|  +21.4% | +991.00ms | 97.5% → 97.4% |    4.64s → 5.63s | `reformat_one`                    | `./black/__init__.py:860 → 865`                             |
|  +21.3% | +990.99ms |         97.5% |    4.64s → 5.63s | `__call__`                        | `/venv/lib/python3.11/site-packages/click/core.py:1629`     |
|  +21.3% | +990.99ms |         97.5% |    4.64s → 5.63s | `main`                            | `/venv/lib/python3.11/site-packages/click/core.py:1484`     |
|  +21.3% | +990.99ms |         97.5% |    4.64s → 5.63s | `patched_main`                    | `./black/__init__.py:1594 → 1580`                           |
|  +21.3% | +990.83ms | 97.5% → 97.4% |    4.64s → 5.63s | `format_file_contents`            | `./black/__init__.py:1054 → 1059`                           |
|  +23.0% | +943.16ms | 86.3% → 87.4% |    4.11s → 5.05s | `_format_str_once`                | `./black/__init__.py:1236 → 1215`                           |
|  +34.5% | +651.74ms | 39.7% → 44.0% |    1.89s → 2.54s | `check_stability_and_equivalence` | `./black/__init__.py:1037 → 1042`                           |
|  +44.6% | +607.87ms | 28.6% → 34.1% |    1.36s → 1.97s | `assert_stable`                   | `./black/__init__.py:1557 → 1543`                           |
|  +12.3% | +339.09ms | 57.8% → 53.5% |    2.75s → 3.09s | `format_str`                      | `./black/__init__.py:1189 → 1168`                           |
|  +16.8% | +280.27ms | 35.0% → 33.7% |    1.67s → 1.95s | `parse_tokens`                    | `./blib2to3/pgen2/driver.py:114`                            |
|  +16.8% | +279.16ms | 35.0% → 33.7% |    1.67s → 1.95s | `lib2to3_parse`                   | `./black/parsing.py:55`                                     |
|  +16.8% | +279.16ms | 35.0% → 33.7% |    1.67s → 1.95s | `parse_string`                    | `./blib2to3/pgen2/driver.py:198`                            |
| +248.2% | +144.01ms |   1.2% → 3.5% | 58.0ms → 202.0ms | `visit`                           | `./black/nodes.py:163 → 152`                                |
| +248.2% | +144.01ms |   1.2% → 3.5% | 58.0ms → 202.0ms | `visit_default`                   | `./black/linegen.py:134`                                    |

##### Ours

|  Change |     Delta |             % |             Time | Function                          | Location                          |
| ------: | --------: | ------------: | ---------------: | --------------------------------- | --------------------------------- |
|  +21.4% |   +1.019s |        100.0% |    4.76s → 5.78s | `<module>`                        | `/venv/bin/black:1`               |
|  +21.4% | +992.00ms | 97.5% → 97.4% |    4.64s → 5.63s | `main`                            | `./black/__init__.py:244 → 240`   |
|  +21.4% | +991.00ms | 97.5% → 97.4% |    4.64s → 5.63s | `format_file_in_place`            | `./black/__init__.py:917 → 922`   |
|  +21.4% | +991.00ms | 97.5% → 97.4% |    4.64s → 5.63s | `reformat_one`                    | `./black/__init__.py:860 → 865`   |
|  +21.3% | +990.99ms |         97.5% |    4.64s → 5.63s | `patched_main`                    | `./black/__init__.py:1594 → 1580` |
|  +21.3% | +990.83ms | 97.5% → 97.4% |    4.64s → 5.63s | `format_file_contents`            | `./black/__init__.py:1054 → 1059` |
|  +23.0% | +943.16ms | 86.3% → 87.4% |    4.11s → 5.05s | `_format_str_once`                | `./black/__init__.py:1236 → 1215` |
|  +34.5% | +651.74ms | 39.7% → 44.0% |    1.89s → 2.54s | `check_stability_and_equivalence` | `./black/__init__.py:1037 → 1042` |
|  +44.6% | +607.87ms | 28.6% → 34.1% |    1.36s → 1.97s | `assert_stable`                   | `./black/__init__.py:1557 → 1543` |
|  +12.3% | +339.09ms | 57.8% → 53.5% |    2.75s → 3.09s | `format_str`                      | `./black/__init__.py:1189 → 1168` |
|  +16.8% | +280.27ms | 35.0% → 33.7% |    1.67s → 1.95s | `parse_tokens`                    | `./blib2to3/pgen2/driver.py:114`  |
|  +16.8% | +279.16ms | 35.0% → 33.7% |    1.67s → 1.95s | `lib2to3_parse`                   | `./black/parsing.py:55`           |
|  +16.8% | +279.16ms | 35.0% → 33.7% |    1.67s → 1.95s | `parse_string`                    | `./blib2to3/pgen2/driver.py:198`  |
| +248.2% | +144.01ms |   1.2% → 3.5% | 58.0ms → 202.0ms | `visit`                           | `./black/nodes.py:163 → 152`      |
| +248.2% | +144.01ms |   1.2% → 3.5% | 58.0ms → 202.0ms | `visit_default`                   | `./black/linegen.py:134`          |
| +248.2% | +144.01ms |   1.2% → 3.5% | 58.0ms → 202.0ms | `visit_default`                   | `./black/nodes.py:187 → 176`      |
| +227.6% | +132.04ms |   1.2% → 3.3% | 58.0ms → 190.1ms | `visit_funcdef`                   | `./black/linegen.py:254`          |
|     new | +118.03ms |   0.0% → 2.0% |    0ms → 118.0ms | `visit_dictsetmaker`              | `./black/linegen.py:234`          |
|     new | +117.87ms |   0.0% → 2.0% |    0ms → 117.9ms | `append`                          | `./black/lines.py:52`             |
|     new | +117.87ms |   0.0% → 2.0% |    0ms → 117.9ms | `visit_STRING`                    | `./black/linegen.py:413`          |

##### Native

| Change |    Delta |    % |              Time | Function  | Location     |
| -----: | -------: | ---: | ----------------: | --------- | ------------ |
| +22.3% | +25.73ms | 2.4% | 115.2ms → 141.0ms | `compile` | `<built-in>` |

#### Improvements

Functions with the largest decrease in time spent within the function and its callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |    Delta |           % |         Time | Function                         | Location                        |
| ------: | -------: | ----------: | -----------: | -------------------------------- | ------------------------------- |
| removed | -89.01ms | 1.9% → 0.0% | 89.0ms → 0ms | `pop`                            | `./blib2to3/pgen2/parse.py:398` |
| removed | -88.35ms | 1.9% → 0.0% | 88.4ms → 0ms | `__new__`                        | `./blib2to3/pytree.py:81`       |
| removed | -88.35ms | 1.9% → 0.0% | 88.4ms → 0ms | `object.__new__`                 | `<built-in>`                    |
| removed | -58.01ms | 1.2% → 0.0% | 58.0ms → 0ms | `visit_power`                    | `./black/linegen.py:341`        |
| removed | -58.01ms | 1.2% → 0.0% | 58.0ms → 0ms | `visit_simple_stmt`              | `./black/linegen.py:295`        |
| removed | -57.39ms | 1.2% → 0.0% | 57.4ms → 0ms | `generate_comments`              | `./black/comments.py:52`        |
| removed | -47.88ms | 1.0% → 0.0% | 47.9ms → 0ms | `original_is_simple_lookup_func` | `./black/trans.py:158`          |

##### Ours

|  Change |    Delta |           % |         Time | Function                         | Location                        |
| ------: | -------: | ----------: | -----------: | -------------------------------- | ------------------------------- |
| removed | -89.01ms | 1.9% → 0.0% | 89.0ms → 0ms | `pop`                            | `./blib2to3/pgen2/parse.py:398` |
| removed | -88.35ms | 1.9% → 0.0% | 88.4ms → 0ms | `__new__`                        | `./blib2to3/pytree.py:81`       |
| removed | -58.01ms | 1.2% → 0.0% | 58.0ms → 0ms | `visit_power`                    | `./black/linegen.py:341`        |
| removed | -58.01ms | 1.2% → 0.0% | 58.0ms → 0ms | `visit_simple_stmt`              | `./black/linegen.py:295`        |
| removed | -57.39ms | 1.2% → 0.0% | 57.4ms → 0ms | `generate_comments`              | `./black/comments.py:52`        |
| removed | -47.88ms | 1.0% → 0.0% | 47.9ms → 0ms | `original_is_simple_lookup_func` | `./black/trans.py:158`          |

##### Native

|  Change |    Delta |           % |         Time | Function         | Location     |
| ------: | -------: | ----------: | -----------: | ---------------- | ------------ |
| removed | -88.35ms | 1.9% → 0.0% | 88.4ms → 0ms | `object.__new__` | `<built-in>` |

#### Callers

Callers with the largest change in contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`)

| Change |     Delta |      % |          Time | Caller   | Location                                                |
| -----: | --------: | -----: | ------------: | -------- | ------------------------------------------------------- |
| +21.4% | +992.00ms | 100.0% | 4.64s → 5.63s | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py:1401` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:1401`)

| Change |     Delta |      % |          Time | Caller | Location                                                |
| -----: | --------: | -----: | ------------: | ------ | ------------------------------------------------------- |
| +21.4% | +992.00ms | 100.0% | 4.64s → 5.63s | `main` | `/venv/lib/python3.11/site-packages/click/core.py:1484` |

##### `main` (`./black/__init__.py:240`)

| Change |     Delta |      % |          Time | Caller     | Location                                                    |
| -----: | --------: | -----: | ------------: | ---------- | ----------------------------------------------------------- |
| +21.4% | +992.00ms | 100.0% | 4.64s → 5.63s | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`)

| Change |     Delta |      % |          Time | Caller   | Location                                               |
| -----: | --------: | -----: | ------------: | -------- | ------------------------------------------------------ |
| +21.4% | +992.00ms | 100.0% | 4.64s → 5.63s | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py:857` |

##### `format_file_in_place` (`./black/__init__.py:922`)

| Change |     Delta |      % |          Time | Caller         | Location                        |
| -----: | --------: | -----: | ------------: | -------------- | ------------------------------- |
| +21.4% | +991.00ms | 100.0% | 4.64s → 5.63s | `reformat_one` | `./black/__init__.py:860 → 865` |

##### `reformat_one` (`./black/__init__.py:865`)

| Change |     Delta |      % |          Time | Caller | Location                        |
| -----: | --------: | -----: | ------------: | ------ | ------------------------------- |
| +21.4% | +991.00ms | 100.0% | 4.64s → 5.63s | `main` | `./black/__init__.py:244 → 240` |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py:1629`)

| Change |     Delta |      % |          Time | Caller         | Location                          |
| -----: | --------: | -----: | ------------: | -------------- | --------------------------------- |
| +21.3% | +990.99ms | 100.0% | 4.64s → 5.63s | `patched_main` | `./black/__init__.py:1594 → 1580` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py:1484`)

| Change |     Delta |      % |          Time | Caller     | Location                                                |
| -----: | --------: | -----: | ------------: | ---------- | ------------------------------------------------------- |
| +21.3% | +990.99ms | 100.0% | 4.64s → 5.63s | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py:1629` |

##### `patched_main` (`./black/__init__.py:1580`)

| Change |     Delta |      % |          Time | Caller     | Location            |
| -----: | --------: | -----: | ------------: | ---------- | ------------------- |
| +21.3% | +990.99ms | 100.0% | 4.64s → 5.63s | `<module>` | `/venv/bin/black:1` |

##### `format_file_contents` (`./black/__init__.py:1059`)

| Change |     Delta |      % |          Time | Caller                 | Location                        |
| -----: | --------: | -----: | ------------: | ---------------------- | ------------------------------- |
| +21.3% | +990.83ms | 100.0% | 4.64s → 5.63s | `format_file_in_place` | `./black/__init__.py:917 → 922` |

##### `_format_str_once` (`./black/__init__.py:1215`)

| Change |     Delta |             % |          Time | Caller          | Location                          |
| -----: | --------: | ------------: | ------------: | --------------- | --------------------------------- |
| +44.5% | +605.06ms | 33.1% → 38.9% | 1.36s → 1.97s | `assert_stable` | `./black/__init__.py:1557 → 1543` |
| +12.3% | +338.09ms | 66.9% → 61.1% | 2.75s → 3.08s | `format_str`    | `./black/__init__.py:1189 → 1168` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1042`)

| Change |     Delta |      % |          Time | Caller                 | Location                          |
| -----: | --------: | -----: | ------------: | ---------------------- | --------------------------------- |
| +34.5% | +651.74ms | 100.0% | 1.89s → 2.54s | `format_file_contents` | `./black/__init__.py:1054 → 1059` |

##### `assert_stable` (`./black/__init__.py:1543`)

| Change |     Delta |      % |          Time | Caller                            | Location                          |
| -----: | --------: | -----: | ------------: | --------------------------------- | --------------------------------- |
| +44.6% | +607.87ms | 100.0% | 1.36s → 1.97s | `check_stability_and_equivalence` | `./black/__init__.py:1037 → 1042` |

##### `format_str` (`./black/__init__.py:1168`)

| Change |     Delta |      % |          Time | Caller                 | Location                          |
| -----: | --------: | -----: | ------------: | ---------------------- | --------------------------------- |
| +12.3% | +339.09ms | 100.0% | 2.75s → 3.09s | `format_file_contents` | `./black/__init__.py:1054 → 1059` |

##### `parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

| Change |     Delta |      % |          Time | Caller         | Location                         |
| -----: | --------: | -----: | ------------: | -------------- | -------------------------------- |
| +16.8% | +280.27ms | 100.0% | 1.67s → 1.95s | `parse_string` | `./blib2to3/pgen2/driver.py:198` |

##### `lib2to3_parse` (`./black/parsing.py:55`)

| Change |     Delta |      % |          Time | Caller             | Location                          |
| -----: | --------: | -----: | ------------: | ------------------ | --------------------------------- |
| +16.8% | +279.16ms | 100.0% | 1.67s → 1.95s | `_format_str_once` | `./black/__init__.py:1236 → 1215` |

##### `parse_string` (`./blib2to3/pgen2/driver.py:198`)

| Change |     Delta |      % |          Time | Caller          | Location                |
| -----: | --------: | -----: | ------------: | --------------- | ----------------------- |
| +16.8% | +279.16ms | 100.0% | 1.67s → 1.95s | `lib2to3_parse` | `./black/parsing.py:55` |

##### `visit` (`./black/nodes.py:152`)

|  Change |     Delta |              % |             Time | Caller             | Location                          |
| ------: | --------: | -------------: | ---------------: | ------------------ | --------------------------------- |
| +248.2% | +144.01ms |         100.0% | 58.0ms → 202.0ms | `_format_str_once` | `./black/__init__.py:1236 → 1215` |
| +248.2% | +144.01ms |         100.0% | 58.0ms → 202.0ms | `visit_default`    | `./black/nodes.py:187 → 176`      |
| +227.6% | +132.04ms | 100.0% → 94.1% | 58.0ms → 190.1ms | `visit_funcdef`    | `./black/linegen.py:254`          |
|  +22.4% |  +13.02ms | 100.0% → 35.2% |  58.0ms → 71.0ms | `visit_stmt`       | `./black/linegen.py:199`          |

##### `visit_default` (`./black/linegen.py:134`)

|  Change |     Delta |             % |             Time | Caller               | Location                     |
| ------: | --------: | ------------: | ---------------: | -------------------- | ---------------------------- |
| +248.2% | +144.01ms |        100.0% | 58.0ms → 202.0ms | `visit`              | `./black/nodes.py:163 → 152` |
|     new | +118.03ms |  0.0% → 58.4% |    0ms → 118.0ms | `visit_dictsetmaker` | `./black/linegen.py:234`     |
|     new | +117.87ms |  0.0% → 58.3% |    0ms → 117.9ms | `visit_STRING`       | `./black/linegen.py:413`     |
| removed |  -58.01ms | 100.0% → 0.0% |     58.0ms → 0ms | `visit_power`        | `./black/linegen.py:341`     |
| removed |  -58.01ms | 100.0% → 0.0% |     58.0ms → 0ms | `visit_simple_stmt`  | `./black/linegen.py:295`     |

##### `visit_default` (`./black/nodes.py:176`)

|  Change |     Delta |      % |             Time | Caller          | Location                 |
| ------: | --------: | -----: | ---------------: | --------------- | ------------------------ |
| +248.2% | +144.01ms | 100.0% | 58.0ms → 202.0ms | `visit_default` | `./black/linegen.py:134` |

##### `visit_funcdef` (`./black/linegen.py:254`)

|  Change |     Delta |      % |             Time | Caller  | Location                     |
| ------: | --------: | -----: | ---------------: | ------- | ---------------------------- |
| +227.6% | +132.04ms | 100.0% | 58.0ms → 190.1ms | `visit` | `./black/nodes.py:163 → 152` |

##### `visit_dictsetmaker` (`./black/linegen.py:234`)

| Change |     Delta |             % |          Time | Caller  | Location               |
| -----: | --------: | ------------: | ------------: | ------- | ---------------------- |
|    new | +118.03ms | 0.0% → 100.0% | 0ms → 118.0ms | `visit` | `./black/nodes.py:152` |

##### `append` (`./black/lines.py:52`)

| Change |     Delta |             % |          Time | Caller          | Location                 |
| -----: | --------: | ------------: | ------------: | --------------- | ------------------------ |
|    new | +117.87ms | 0.0% → 100.0% | 0ms → 117.9ms | `visit_default` | `./black/linegen.py:134` |

##### `visit_STRING` (`./black/linegen.py:413`)

| Change |     Delta |             % |          Time | Caller  | Location               |
| -----: | --------: | ------------: | ------------: | ------- | ---------------------- |
|    new | +117.87ms | 0.0% → 100.0% | 0ms → 117.9ms | `visit` | `./black/nodes.py:152` |

##### `compile` (`<built-in>`)

| Change |    Delta |      % |              Time | Caller  | Location                        |
| -----: | -------: | -----: | ----------------: | ------- | ------------------------------- |
| +22.3% | +25.73ms | 100.0% | 115.2ms → 141.0ms | `parse` | `/usr/lib/python3.11/ast.py:33` |

##### `pop` (`./blib2to3/pgen2/parse.py:398`)

|  Change |    Delta |             % |         Time | Caller      | Location                        |
| ------: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
| removed | -89.01ms | 100.0% → 0.0% | 89.0ms → 0ms | `_addtoken` | `./blib2to3/pgen2/parse.py:290` |

##### `__new__` (`./blib2to3/pytree.py:81`)

|  Change |    Delta |             % |         Time | Caller    | Location                   |
| ------: | -------: | ------------: | -----------: | --------- | -------------------------- |
| removed | -88.35ms | 100.0% → 0.0% | 88.4ms → 0ms | `convert` | `./blib2to3/pytree.py:486` |

##### `object.__new__` (`<built-in>`)

|  Change |    Delta |             % |         Time | Caller    | Location                  |
| ------: | -------: | ------------: | -----------: | --------- | ------------------------- |
| removed | -88.35ms | 100.0% → 0.0% | 88.4ms → 0ms | `__new__` | `./blib2to3/pytree.py:81` |

##### `visit_power` (`./black/linegen.py:341`)

|  Change |    Delta |             % |         Time | Caller  | Location               |
| ------: | -------: | ------------: | -----------: | ------- | ---------------------- |
| removed | -58.01ms | 100.0% → 0.0% | 58.0ms → 0ms | `visit` | `./black/nodes.py:163` |

##### `visit_simple_stmt` (`./black/linegen.py:295`)

|  Change |    Delta |             % |         Time | Caller  | Location               |
| ------: | -------: | ------------: | -----------: | ------- | ---------------------- |
| removed | -58.01ms | 100.0% → 0.0% | 58.0ms → 0ms | `visit` | `./black/nodes.py:163` |

##### `generate_comments` (`./black/comments.py:52`)

|  Change |    Delta |             % |         Time | Caller          | Location                 |
| ------: | -------: | ------------: | -----------: | --------------- | ------------------------ |
| removed | -57.39ms | 100.0% → 0.0% | 57.4ms → 0ms | `visit_default` | `./black/linegen.py:134` |

##### `original_is_simple_lookup_func` (`./black/trans.py:158`)

|  Change |    Delta |             % |         Time | Caller             | Location              |
| ------: | -------: | ------------: | -----------: | ------------------ | --------------------- |
| removed | -47.88ms | 100.0% → 0.0% | 47.9ms → 0ms | `is_simple_lookup` | `./black/trans.py:97` |

#### Callees

Callees with the largest change in contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `<module>` (`/venv/bin/black:1`)

| Change |     Delta |     % |              Time | Callee         | Location                          |
| -----: | --------: | ----: | ----------------: | -------------- | --------------------------------- |
| +21.3% | +990.99ms | 97.5% |     4.64s → 5.63s | `patched_main` | `./black/__init__.py:1594 → 1580` |
| +23.1% |  +26.47ms |  2.4% | 114.5ms → 141.0ms | `<module>`     | `./black/__init__.py:1`           |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`)

| Change |     Delta |      % |          Time | Callee     | Location                                                    |
| -----: | --------: | -----: | ------------: | ---------- | ----------------------------------------------------------- |
| +21.4% | +992.00ms | 100.0% | 4.64s → 5.63s | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:1401`)

| Change |     Delta |      % |          Time | Callee   | Location                                               |
| -----: | --------: | -----: | ------------: | -------- | ------------------------------------------------------ |
| +21.4% | +992.00ms | 100.0% | 4.64s → 5.63s | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py:857` |

##### `main` (`./black/__init__.py:240`)

| Change |     Delta |      % |          Time | Callee         | Location                        |
| -----: | --------: | -----: | ------------: | -------------- | ------------------------------- |
| +21.4% | +991.00ms | 100.0% | 4.64s → 5.63s | `reformat_one` | `./black/__init__.py:860 → 865` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`)

| Change |     Delta |      % |          Time | Callee | Location                        |
| -----: | --------: | -----: | ------------: | ------ | ------------------------------- |
| +21.4% | +992.00ms | 100.0% | 4.64s → 5.63s | `main` | `./black/__init__.py:244 → 240` |

##### `format_file_in_place` (`./black/__init__.py:922`)

| Change |     Delta |      % |          Time | Callee                 | Location                          |
| -----: | --------: | -----: | ------------: | ---------------------- | --------------------------------- |
| +21.3% | +990.83ms | 100.0% | 4.64s → 5.63s | `format_file_contents` | `./black/__init__.py:1054 → 1059` |

##### `reformat_one` (`./black/__init__.py:865`)

| Change |     Delta |      % |          Time | Callee                 | Location                        |
| -----: | --------: | -----: | ------------: | ---------------------- | ------------------------------- |
| +21.4% | +991.00ms | 100.0% | 4.64s → 5.63s | `format_file_in_place` | `./black/__init__.py:917 → 922` |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py:1629`)

| Change |     Delta |      % |          Time | Callee | Location                                                |
| -----: | --------: | -----: | ------------: | ------ | ------------------------------------------------------- |
| +21.3% | +990.99ms | 100.0% | 4.64s → 5.63s | `main` | `/venv/lib/python3.11/site-packages/click/core.py:1484` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py:1484`)

| Change |     Delta |      % |          Time | Callee   | Location                                                |
| -----: | --------: | -----: | ------------: | -------- | ------------------------------------------------------- |
| +21.4% | +992.00ms | 100.0% | 4.64s → 5.63s | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py:1401` |

##### `patched_main` (`./black/__init__.py:1580`)

| Change |     Delta |      % |          Time | Callee     | Location                                                |
| -----: | --------: | -----: | ------------: | ---------- | ------------------------------------------------------- |
| +21.3% | +990.99ms | 100.0% | 4.64s → 5.63s | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py:1629` |

##### `format_file_contents` (`./black/__init__.py:1059`)

| Change |     Delta |             % |          Time | Callee                            | Location                          |
| -----: | --------: | ------------: | ------------: | --------------------------------- | --------------------------------- |
| +34.5% | +651.74ms | 40.7% → 45.1% | 1.89s → 2.54s | `check_stability_and_equivalence` | `./black/__init__.py:1037 → 1042` |
| +12.3% | +339.09ms | 59.3% → 54.9% | 2.75s → 3.09s | `format_str`                      | `./black/__init__.py:1189 → 1168` |

##### `_format_str_once` (`./black/__init__.py:1215`)

|  Change |     Delta |             % |              Time | Callee                   | Location                          |
| ------: | --------: | ------------: | ----------------: | ------------------------ | --------------------------------- |
|  +16.8% | +279.16ms | 40.6% → 38.5% |     1.67s → 1.95s | `lib2to3_parse`          | `./black/parsing.py:55`           |
| +248.2% | +144.01ms |   1.4% → 4.0% |  58.0ms → 202.0ms | `visit`                  | `./black/nodes.py:163 → 152`      |
|  +12.5% |  +36.02ms |   7.0% → 6.4% | 288.0ms → 324.0ms | `detect_target_versions` | `./black/__init__.py:1464 → 1443` |
|  +32.7% |  +16.01ms |   1.2% → 1.3% |   49.0ms → 65.0ms | `transform_line`         | `./black/linegen.py:601`          |

##### `check_stability_and_equivalence` (`./black/__init__.py:1042`)

| Change |     Delta |             % |              Time | Callee              | Location                          |
| -----: | --------: | ------------: | ----------------: | ------------------- | --------------------------------- |
| +44.6% | +607.87ms | 72.2% → 77.6% |     1.36s → 1.97s | `assert_stable`     | `./black/__init__.py:1557 → 1543` |
|  +8.4% |  +43.96ms | 27.6% → 22.2% | 521.4ms → 565.3ms | `assert_equivalent` | `./black/__init__.py:1524 → 1510` |

##### `assert_stable` (`./black/__init__.py:1543`)

| Change |     Delta |             % |          Time | Callee             | Location                          |
| -----: | --------: | ------------: | ------------: | ------------------ | --------------------------------- |
| +44.5% | +605.06ms | 99.8% → 99.7% | 1.36s → 1.97s | `_format_str_once` | `./black/__init__.py:1236 → 1215` |

##### `format_str` (`./black/__init__.py:1168`)

| Change |     Delta |     % |          Time | Callee             | Location                          |
| -----: | --------: | ----: | ------------: | ------------------ | --------------------------------- |
| +12.3% | +338.09ms | 99.8% | 2.75s → 3.08s | `_format_str_once` | `./black/__init__.py:1236 → 1215` |

##### `parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

| Change |    Delta |    % |             Time | Callee     | Location                              |
| -----: | -------: | ---: | ---------------: | ---------- | ------------------------------------- |
| +16.9% | +16.27ms | 5.8% | 96.0ms → 112.3ms | `addtoken` | `./blib2to3/pgen2/parse.py:242 → 230` |

##### `lib2to3_parse` (`./black/parsing.py:55`)

| Change |     Delta |      % |          Time | Callee         | Location                         |
| -----: | --------: | -----: | ------------: | -------------- | -------------------------------- |
| +16.8% | +279.16ms | 100.0% | 1.67s → 1.95s | `parse_string` | `./blib2to3/pgen2/driver.py:198` |

##### `parse_string` (`./blib2to3/pgen2/driver.py:198`)

| Change |     Delta |              % |          Time | Callee         | Location                         |
| -----: | --------: | -------------: | ------------: | -------------- | -------------------------------- |
| +16.8% | +280.27ms | 99.9% → 100.0% | 1.67s → 1.95s | `parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `visit` (`./black/nodes.py:152`)

|  Change |     Delta |              % |             Time | Callee               | Location                 |
| ------: | --------: | -------------: | ---------------: | -------------------- | ------------------------ |
| +248.2% | +144.01ms |         100.0% | 58.0ms → 202.0ms | `visit_default`      | `./black/linegen.py:134` |
| +227.6% | +132.04ms | 100.0% → 94.1% | 58.0ms → 190.1ms | `visit_funcdef`      | `./black/linegen.py:254` |
|     new | +118.03ms |   0.0% → 58.4% |    0ms → 118.0ms | `visit_dictsetmaker` | `./black/linegen.py:234` |
|     new | +117.87ms |   0.0% → 58.3% |    0ms → 117.9ms | `visit_STRING`       | `./black/linegen.py:413` |
| removed |  -58.01ms |  100.0% → 0.0% |     58.0ms → 0ms | `visit_power`        | `./black/linegen.py:341` |

##### `visit_default` (`./black/linegen.py:134`)

|  Change |     Delta |            % |             Time | Callee              | Location                     |
| ------: | --------: | -----------: | ---------------: | ------------------- | ---------------------------- |
| +248.2% | +144.01ms |       100.0% | 58.0ms → 202.0ms | `visit_default`     | `./black/nodes.py:187 → 176` |
|     new | +117.87ms | 0.0% → 58.3% |    0ms → 117.9ms | `append`            | `./black/lines.py:52`        |
| removed |  -57.39ms | 98.9% → 0.0% |     57.4ms → 0ms | `generate_comments` | `./black/comments.py:52`     |

##### `visit_default` (`./black/nodes.py:176`)

|  Change |     Delta |      % |             Time | Callee  | Location                     |
| ------: | --------: | -----: | ---------------: | ------- | ---------------------------- |
| +248.2% | +144.01ms | 100.0% | 58.0ms → 202.0ms | `visit` | `./black/nodes.py:163 → 152` |

##### `visit_funcdef` (`./black/linegen.py:254`)

|  Change |     Delta |      % |             Time | Callee  | Location                     |
| ------: | --------: | -----: | ---------------: | ------- | ---------------------------- |
| +227.6% | +132.04ms | 100.0% | 58.0ms → 190.1ms | `visit` | `./black/nodes.py:163 → 152` |

##### `visit_dictsetmaker` (`./black/linegen.py:234`)

| Change |     Delta |             % |          Time | Callee          | Location                 |
| -----: | --------: | ------------: | ------------: | --------------- | ------------------------ |
|    new | +118.03ms | 0.0% → 100.0% | 0ms → 118.0ms | `visit_default` | `./black/linegen.py:134` |

##### `append` (`./black/lines.py:52`)

| Change |     Delta |            % |          Time | Callee                 | Location               |
| -----: | --------: | -----------: | ------------: | ---------------------- | ---------------------- |
|    new | +116.86ms | 0.0% → 99.1% | 0ms → 116.9ms | `is_complex_subscript` | `./black/lines.py:430` |

##### `visit_STRING` (`./black/linegen.py:413`)

| Change |     Delta |             % |          Time | Callee          | Location                 |
| -----: | --------: | ------------: | ------------: | --------------- | ------------------------ |
|    new | +117.87ms | 0.0% → 100.0% | 0ms → 117.9ms | `visit_default` | `./black/linegen.py:134` |

##### `pop` (`./blib2to3/pgen2/parse.py:398`)

|  Change |    Delta |            % |         Time | Callee    | Location                   |
| ------: | -------: | -----------: | -----------: | --------- | -------------------------- |
| removed | -88.35ms | 99.3% → 0.0% | 88.4ms → 0ms | `convert` | `./blib2to3/pytree.py:486` |

##### `__new__` (`./blib2to3/pytree.py:81`)

|  Change |    Delta |             % |         Time | Callee           | Location     |
| ------: | -------: | ------------: | -----------: | ---------------- | ------------ |
| removed | -88.35ms | 100.0% → 0.0% | 88.4ms → 0ms | `object.__new__` | `<built-in>` |

##### `visit_power` (`./black/linegen.py:341`)

|  Change |    Delta |             % |         Time | Callee          | Location                 |
| ------: | -------: | ------------: | -----------: | --------------- | ------------------------ |
| removed | -58.01ms | 100.0% → 0.0% | 58.0ms → 0ms | `visit_default` | `./black/linegen.py:134` |

##### `visit_simple_stmt` (`./black/linegen.py:295`)

|  Change |    Delta |             % |         Time | Callee          | Location                 |
| ------: | -------: | ------------: | -----------: | --------------- | ------------------------ |
| removed | -58.01ms | 100.0% → 0.0% | 58.0ms → 0ms | `visit_default` | `./black/linegen.py:134` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in time spent in their leaf frame.

Common call stack: `<module>` (`/venv/bin/black:1`)

| Change |     Delta |             % |              Time | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| -----: | --------: | ------------: | ----------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +42.5% | +286.97ms | 14.2% → 16.6% | 675.0ms → 962.0ms | `_format_str_once` (`./black/__init__.py:1215`) ← `assert_stable` (1543) ← `check_stability_and_equivalence` (1042) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| +13.2% | +180.98ms | 28.8% → 26.8% |     1.37s → 1.55s | `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| +28.4% | +151.03ms | 11.2% → 11.8% | 531.9ms → 682.9ms | `parse_tokens` (`./blib2to3/pgen2/driver.py:114`) ← `parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `assert_stable` (1543) ← `check_stability_and_equivalence` (1042) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|    new | +116.86ms |   0.0% → 2.0% |     0ms → 116.9ms | `is_complex_subscript` (`./black/lines.py:430`) ← `append` (52) ← `visit_default` (`./black/linegen.py:134`) ← `visit_STRING` (413) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_dictsetmaker` (234) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `assert_stable` (1543) ← `check_stability_and_equivalence` (1042) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) |
| +10.9% | +112.97ms | 21.8% → 19.9% |     1.04s → 1.15s | `parse_tokens` (`./blib2to3/pgen2/driver.py:114`) ← `parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|    new | +108.75ms |   0.0% → 1.9% |     0ms → 108.7ms | `__init__` (`./blib2to3/pytree.py:389`) ← `convert` (475) ← `shift` (`./blib2to3/pgen2/parse.py:361`) ← `_addtoken` (278) ← `addtoken` (230) ← `parse_tokens` (`./blib2to3/pgen2/driver.py:114`) ← `parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|    new |  +66.42ms |   0.0% → 1.1% |      0ms → 66.4ms | `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `assert_stable` (1543) ← `check_stability_and_equivalence` (1042) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`)                                                                                                                                                                                                                                                           |
|    new |  +64.84ms |   0.0% → 1.1% |      0ms → 64.8ms | `__contains__` (`./black/mode.py:249`) ← `is_simple_lookup` (`./black/trans.py:93`) ← `is_simple_operand` (110) ← `hug_power_op` (81) ← `_hugging_power_ops_line_to_string` (`./black/linegen.py:590`) ← `transform_line` (601) ← `run_transformer` (1771) ← `transform_line` (601) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| +22.4% |  +28.04ms |          2.6% | 125.0ms → 153.0ms | `_stringify_ast` (`./black/parsing.py:182`) ← `assert_equivalent` (`./black/__init__.py:1510`) ← `check_stability_and_equivalence` (1042) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| +22.3% |  +25.73ms |          2.4% | 115.2ms → 141.0ms | `compile` (`<built-in>`) ← `parse` (`/usr/lib/python3.11/ast.py:33`) ← `_parse_single_version` (`./black/parsing.py:125`) ← `parse_ast` (137) ← `assert_equivalent` (`./black/__init__.py:1510`) ← `check_stability_and_equivalence` (1042) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| +24.0% |  +23.05ms |   2.0% → 2.1% |  96.0ms → 119.0ms | `get_features_used` (`./black/__init__.py:1286`) ← `detect_target_versions` (1443) ← `_format_str_once` (1215) ← `assert_stable` (1543) ← `check_stability_and_equivalence` (1042) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| +26.6% |  +15.60ms |   1.2% → 1.3% |   58.5ms → 74.1ms | `<module>` (`./black/__init__.py:1`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  +6.8% |  +12.97ms |   4.0% → 3.5% | 192.0ms → 205.0ms | `get_features_used` (`./black/__init__.py:1286`) ← `detect_target_versions` (1443) ← `_format_str_once` (1215) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|    new |  +11.97ms |   0.0% → 0.2% |      0ms → 12.0ms | `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `assert_stable` (1543) ← `check_stability_and_equivalence` (1042) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| +20.7% |  +10.99ms |          1.1% |   53.0ms → 64.0ms | `<module>` (`./black/nodes.py:1`) ← `<module>` (`./black/comments.py:1`) ← `<module>` (`./black/__init__.py:1`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|    new |   +4.62ms |   0.0% → 0.1% |       0ms → 4.6ms | `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `assert_stable` (1543) ← `check_stability_and_equivalence` (1042) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`)                                                                                                                                                                                                                                                                                                                      |
| +95.7% |   +2.81ms |          0.1% |     2.9ms → 5.7ms | `assert_stable` (`./black/__init__.py:1543`) ← `check_stability_and_equivalence` (1042) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|    new |   +2.53ms |  0.0% → <0.1% |       0ms → 2.5ms | `_addtoken` (`./blib2to3/pgen2/parse.py:278`) ← `addtoken` (230) ← `parse_tokens` (`./blib2to3/pgen2/driver.py:114`) ← `parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|    new |   +1.01ms |  0.0% → <0.1% |       0ms → 1.0ms | `append` (`./black/lines.py:52`) ← `visit_default` (`./black/linegen.py:134`) ← `visit_STRING` (413) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_dictsetmaker` (234) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `assert_stable` (1543) ← `check_stability_and_equivalence` (1042) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`)                                |
|    new |   +1.00ms |  0.0% → <0.1% |       0ms → 1.0ms | `main` (`./black/__init__.py:240`) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |

### Improvements

Call stacks with the largest decrease in time spent in their leaf frame.

Common call stack: `<module>` (`/venv/bin/black:1`)

|  Change |    Delta |            % |              Time | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ------: | -------: | -----------: | ----------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed | -88.35ms |  1.9% → 0.0% |      88.4ms → 0ms | `object.__new__` (`<built-in>`) ← `__new__` (`./blib2to3/pytree.py:81`) ← `convert` (486) ← `pop` (`./blib2to3/pgen2/parse.py:398`) ← `_addtoken` (290) ← `addtoken` (242) ← `parse_tokens` (`./blib2to3/pgen2/driver.py:114`) ← `parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| removed | -57.39ms |  1.2% → 0.0% |      57.4ms → 0ms | `generate_comments` (`./black/comments.py:52`) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `assert_stable` (1557) ← `check_stability_and_equivalence` (1037) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) |
| removed | -47.88ms |  1.0% → 0.0% |      47.9ms → 0ms | `original_is_simple_lookup_func` (`./black/trans.py:158`) ← `is_simple_lookup` (97) ← `is_simple_operand` (114) ← `hug_power_op` (85) ← `_hugging_power_ops_line_to_string` (`./black/linegen.py:590`) ← `transform_line` (601) ← `run_transformer` (1755) ← `transform_line` (601) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|   -3.5% |  -9.81ms |  5.9% → 4.7% | 281.2ms → 271.4ms | `assert_equivalent` (`./black/__init__.py:1510`) ← `check_stability_and_equivalence` (1042) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| removed |  -6.99ms |  0.1% → 0.0% |       7.0ms → 0ms | `addtoken` (`./blib2to3/pgen2/parse.py:242`) ← `parse_tokens` (`./blib2to3/pgen2/driver.py:114`) ← `parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| removed |  -1.11ms | <0.1% → 0.0% |       1.1ms → 0ms | `parse_string` (`./blib2to3/pgen2/driver.py:198`) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  -50.7% |  -1.01ms |        <0.1% |     2.0ms → 1.0ms | `main` (`/venv/lib/python3.11/site-packages/click/core.py:1484`) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| removed |  -1.00ms | <0.1% → 0.0% |       1.0ms → 0ms | `transform_line` (`./black/linegen.py:601`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| removed |  -0.66ms | <0.1% → 0.0% |       0.7ms → 0ms | `pop` (`./blib2to3/pgen2/parse.py:398`) ← `_addtoken` (290) ← `addtoken` (242) ← `parse_tokens` (`./blib2to3/pgen2/driver.py:114`) ← `parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| removed |  -0.62ms | <0.1% → 0.0% |       0.6ms → 0ms | `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `assert_stable` (1557) ← `check_stability_and_equivalence` (1037) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`)                                                                                               |
| removed |  -0.13ms | <0.1% → 0.0% |       0.1ms → 0ms | `hug_power_op` (`./black/trans.py:85`) ← `_hugging_power_ops_line_to_string` (`./black/linegen.py:590`) ← `transform_line` (601) ← `run_transformer` (1755) ← `transform_line` (601) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|   -3.8% |  -0.11ms | 0.1% → <0.1% |     3.0ms → 2.9ms | `<module>` (`./black/comments.py:1`) ← `<module>` (`./black/__init__.py:1`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|   -2.4% |  -0.09ms |         0.1% |     4.0ms → 3.9ms | `check_stability_and_equivalence` (`./black/__init__.py:1042`) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
