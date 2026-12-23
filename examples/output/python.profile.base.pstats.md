# Execution time profile

Spent 19.62s.

| Category         |     % |    Time |
| ---------------- | ----: | ------: |
| Ours             | 81.7% |  16.03s |
| Native           | 16.5% |   3.23s |
| Standard library |  1.8% | 349.0ms |
| Third-party      | <0.1% |   5.5ms |

Paths starting with `./` or `../` are relative to `/src/black/src/`.

## Hottest functions

### Self time

Functions with the most time spent within the function body, excluding callees.

|    % |    Time |     Calls |    Mean | Function                         | Location                           |
| ---: | ------: | --------: | ------: | -------------------------------- | ---------------------------------- |
| 7.0% |   1.37s | 1,302,758 |   1.0µs | `_stringify_ast`                 | `./black/parsing.py:174`           |
| 5.0% | 980.8ms | 1,107,184 |   0.9µs | `_stringify_ast_with_new_parent` | `./black/parsing.py:166`           |
| 4.7% | 930.3ms |    78,271 |  11.9µs | `_addtoken`                      | `./blib2to3/pgen2/parse.py:290`    |
| 4.7% | 913.2ms | 1,065,663 |   0.9µs | `pre_order`                      | `./blib2to3/pytree.py:314`         |
| 3.8% | 738.8ms |   352,370 |   2.1µs | `pop`                            | `./blib2to3/pgen2/parse.py:398`    |
| 3.4% | 659.5ms |   728,522 |   0.9µs | `leaves`                         | `./blib2to3/pytree.py:221`         |
| 2.7% | 538.3ms |   430,641 |   1.3µs | `convert`                        | `./blib2to3/pytree.py:486`         |
| 2.5% | 493.2ms |    96,059 |   5.1µs | `append`                         | `./black/lines.py:63`              |
| 2.5% | 489.9ms |   172,187 |   2.8µs | `visit_default`                  | `./black/linegen.py:134`           |
| 2.2% | 437.1ms |    87,191 |   5.0µs | `generate_tokens`                | `./blib2to3/pgen2/tokenize.py:565` |
| 2.2% | 430.4ms |   381,743 |   1.1µs | `changed`                        | `./blib2to3/pytree.py:171`         |
| 2.1% | 416.2ms | 1,018,338 |   0.4µs | `append`                         | `<unknown>`                        |
| 2.0% | 383.9ms |   352,367 |   1.1µs | `push`                           | `./blib2to3/pgen2/parse.py:386`    |
| 1.9% | 380.2ms |   217,805 |   1.7µs | `visit`                          | `./black/nodes.py:163`             |
| 1.9% | 368.0ms |    86,695 |   4.2µs | `mark`                           | `./black/brackets.py:70`           |
| 1.7% | 341.3ms |   865,089 |   0.4µs | `len`                            | `<unknown>`                        |
| 1.7% | 338.2ms |   780,440 |   0.4µs | `isinstance`                     | `<unknown>`                        |
| 1.7% | 329.5ms |         3 | 109.8ms | `parse_tokens`                   | `./blib2to3/pgen2/driver.py:114`   |
| 1.6% | 321.5ms |   237,450 |   1.4µs | `prefix`                         | `./blib2to3/pytree.py:480`         |
| 1.4% | 266.1ms |         3 |  88.7ms | `get_features_used`              | `./black/__init__.py:1307`         |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Ours

|    % |    Time |     Calls |    Mean | Function                         | Location                           |
| ---: | ------: | --------: | ------: | -------------------------------- | ---------------------------------- |
| 7.0% |   1.37s | 1,302,758 |   1.0µs | `_stringify_ast`                 | `./black/parsing.py:174`           |
| 5.0% | 980.8ms | 1,107,184 |   0.9µs | `_stringify_ast_with_new_parent` | `./black/parsing.py:166`           |
| 4.7% | 930.3ms |    78,271 |  11.9µs | `_addtoken`                      | `./blib2to3/pgen2/parse.py:290`    |
| 4.7% | 913.2ms | 1,065,663 |   0.9µs | `pre_order`                      | `./blib2to3/pytree.py:314`         |
| 3.8% | 738.8ms |   352,370 |   2.1µs | `pop`                            | `./blib2to3/pgen2/parse.py:398`    |
| 3.4% | 659.5ms |   728,522 |   0.9µs | `leaves`                         | `./blib2to3/pytree.py:221`         |
| 2.7% | 538.3ms |   430,641 |   1.3µs | `convert`                        | `./blib2to3/pytree.py:486`         |
| 2.5% | 493.2ms |    96,059 |   5.1µs | `append`                         | `./black/lines.py:63`              |
| 2.5% | 489.9ms |   172,187 |   2.8µs | `visit_default`                  | `./black/linegen.py:134`           |
| 2.2% | 437.1ms |    87,191 |   5.0µs | `generate_tokens`                | `./blib2to3/pgen2/tokenize.py:565` |
| 2.2% | 430.4ms |   381,743 |   1.1µs | `changed`                        | `./blib2to3/pytree.py:171`         |
| 2.0% | 383.9ms |   352,367 |   1.1µs | `push`                           | `./blib2to3/pgen2/parse.py:386`    |
| 1.9% | 380.2ms |   217,805 |   1.7µs | `visit`                          | `./black/nodes.py:163`             |
| 1.9% | 368.0ms |    86,695 |   4.2µs | `mark`                           | `./black/brackets.py:70`           |
| 1.7% | 329.5ms |         3 | 109.8ms | `parse_tokens`                   | `./blib2to3/pgen2/driver.py:114`   |
| 1.6% | 321.5ms |   237,450 |   1.4µs | `prefix`                         | `./blib2to3/pytree.py:480`         |
| 1.4% | 266.1ms |         3 |  88.7ms | `get_features_used`              | `./black/__init__.py:1307`         |
| 1.4% | 265.4ms |    91,763 |   2.9µs | `normalize_trailing_prefix`      | `./black/comments.py:127`          |
| 1.3% | 257.9ms |    93,779 |   2.8µs | `generate_comments`              | `./black/comments.py:52`           |
| 1.2% | 232.2ms |   170,201 |   1.4µs | `visit_default`                  | `./black/nodes.py:187`             |

##### Native

|    % |    Time |     Calls |   Mean | Function        | Location    |
| ---: | ------: | --------: | -----: | --------------- | ----------- |
| 2.1% | 416.2ms | 1,018,338 |  0.4µs | `append`        | `<unknown>` |
| 1.7% | 341.3ms |   865,089 |  0.4µs | `len`           | `<unknown>` |
| 1.7% | 338.2ms |   780,440 |  0.4µs | `isinstance`    | `<unknown>` |
| 1.1% | 224.3ms |   148,101 |  1.5µs | `__new__`       | `<unknown>` |
| 1.0% | 196.1ms |       122 |  1.6ms | `compile`       | `<unknown>` |
| 0.9% | 173.9ms |   417,380 |  0.4µs | `pop`           | `<unknown>` |
| 0.9% | 171.5ms |   407,805 |  0.4µs | `id`            | `<unknown>` |
| 0.8% | 157.6ms |    85,029 |  1.9µs | `match`         | `<unknown>` |
| 0.7% | 141.1ms |   216,705 |  0.7µs | `getattr`       | `<unknown>` |
| 0.5% | 100.9ms |     7,141 | 14.1µs | `join`          | `<unknown>` |
| 0.5% |  96.6ms |   124,424 |  0.8µs | `next`          | `<unknown>` |
| 0.4% |  86.8ms |    15,547 |  5.6µs | `any`           | `<unknown>` |
| 0.4% |  80.3ms |    24,389 |  3.3µs | `from_iterable` | `<unknown>` |
| 0.4% |  75.6ms |   168,840 |  0.4µs | `get`           | `<unknown>` |
| 0.3% |  68.1ms |   153,297 |  0.4µs | `startswith`    | `<unknown>` |
| 0.3% |  57.7ms |   105,521 |  0.5µs | `count`         | `<unknown>` |
| 0.3% |  52.0ms |   109,698 |  0.5µs | `strip`         | `<unknown>` |
| 0.2% |  45.4ms |    89,749 |  0.5µs | `endswith`      | `<unknown>` |
| 0.2% |  34.2ms |     8,994 |  3.8µs | `sub`           | `<unknown>` |
| 0.2% |  31.6ms |    74,416 |  0.4µs | `span`          | `<unknown>` |

##### Standard library

|     % |   Time |  Calls |   Mean | Function            | Location                                       |
| ----: | -----: | -----: | -----: | ------------------- | ---------------------------------------------- |
|  0.4% | 73.9ms | 78,274 |  0.9µs | `debug`             | `/usr/lib/python3.11/logging/__init__.py:1467` |
|  0.2% | 39.2ms | 78,274 |  0.5µs | `isEnabledFor`      | `/usr/lib/python3.11/logging/__init__.py:1734` |
|  0.2% | 38.4ms | 38,154 |  1.0µs | `__hash__`          | `/usr/lib/python3.11/enum.py:1229`             |
|  0.2% | 30.8ms | 78,353 |  0.4µs | `cast`              | `/usr/lib/python3.11/typing.py:2214`           |
|  0.1% | 14.2ms |    625 | 22.8µs | `_parse`            | `/usr/lib/python3.11/re/_parser.py:507`        |
| <0.1% |  8.5ms |    979 |  8.7µs | `_compile`          | `/usr/lib/python3.11/re/_compiler.py:37`       |
| <0.1% |  8.1ms |  8,982 |  0.9µs | `_subx`             | `/usr/lib/python3.11/re/__init__.py:315`       |
| <0.1% |  7.7ms |  8,453 |  0.9µs | `get`               | `/usr/lib/python3.11/re/_parser.py:252`        |
| <0.1% |  6.5ms |  6,428 |  1.0µs | `__getitem__`       | `/usr/lib/python3.11/re/_parser.py:162`        |
| <0.1% |  5.4ms |  9,711 |  0.6µs | `__next`            | `/usr/lib/python3.11/re/_parser.py:231`        |
| <0.1% |  4.5ms |  4,291 |  1.0µs | `inner`             | `/usr/lib/python3.11/typing.py:338`            |
| <0.1% |  4.4ms |  2,479 |  1.8µs | `_compile`          | `/usr/lib/python3.11/re/__init__.py:272`       |
| <0.1% |  4.2ms |    384 | 10.9µs | `find_spec`         | `<frozen importlib._bootstrap_external>:1604`  |
| <0.1% |  3.1ms |  1,115 |  2.8µs | `getwidth`          | `/usr/lib/python3.11/re/_parser.py:172`        |
| <0.1% |  3.1ms |  2,056 |  1.5µs | `<listcomp>`        | `<frozen importlib._bootstrap_external>:128`   |
| <0.1% |  3.0ms |  2,056 |  1.4µs | `_path_join`        | `<frozen importlib._bootstrap_external>:126`   |
| <0.1% |  2.6ms |  1,242 |  2.1µs | `__getitem__`       | `/usr/lib/python3.11/typing.py:467`            |
| <0.1% |  2.6ms |  2,112 |  1.2µs | `_is_dunder`        | `/usr/lib/python3.11/typing.py:1226`           |
| <0.1% |  2.5ms |    332 |  7.5µs | `_optimize_charset` | `/usr/lib/python3.11/re/_compiler.py:241`      |
| <0.1% |  2.4ms |    368 |  6.6µs | `_parse_sub`        | `/usr/lib/python3.11/re/_parser.py:447`        |

### Total time

Functions with the most time spent within the function and its callees, counting recursive calls once. Means divide by every call, including recursive ones.

|      % |   Time |   Calls |   Mean | Function                          | Location                                                    |
| -----: | -----: | ------: | -----: | --------------------------------- | ----------------------------------------------------------- |
| 100.0% | 19.62s |       1 | 19.62s | `<code object <module>>`          | `<unknown>`                                                 |
| 100.0% | 19.62s |     226 | 86.8ms | `exec`                            | `<unknown>`                                                 |
| 100.0% | 19.62s |       1 | 19.62s | `<module>`                        | `/venv/bin/black:1`                                         |
|  98.2% | 19.27s |       1 | 19.27s | `patched_main`                    | `./black/__init__.py:1594`                                  |
|  98.2% | 19.27s |       1 | 19.27s | `__call__`                        | `/venv/lib/python3.11/site-packages/click/core.py:1651`     |
|  98.2% | 19.27s |       1 | 19.27s | `main`                            | `/venv/lib/python3.11/site-packages/click/core.py:1483`     |
|  98.2% | 19.26s |       1 | 19.26s | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py:1400`     |
|  98.2% | 19.26s |       1 | 19.26s | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py:861`      |
|  98.2% | 19.26s |       1 | 19.26s | `new_func`                        | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |
|  98.2% | 19.26s |       1 | 19.26s | `main`                            | `./black/__init__.py:244`                                   |
|  98.2% | 19.26s |       1 | 19.26s | `reformat_one`                    | `./black/__init__.py:860`                                   |
|  98.2% | 19.26s |       1 | 19.26s | `format_file_in_place`            | `./black/__init__.py:917`                                   |
|  98.2% | 19.26s |       1 | 19.26s | `format_file_contents`            | `./black/__init__.py:1054`                                  |
|  83.0% | 16.28s |       3 |  5.43s | `_format_str_once`                | `./black/__init__.py:1236`                                  |
|  55.5% | 10.89s |       1 | 10.89s | `format_str`                      | `./black/__init__.py:1189`                                  |
|  42.7% |  8.37s |       1 |  8.37s | `check_stability_and_equivalence` | `./black/__init__.py:1037`                                  |
|  31.0% |  6.08s | 217,805 | 27.9µs | `visit`                           | `./black/nodes.py:163`                                      |
|  30.9% |  6.07s | 172,187 | 35.2µs | `visit_default`                   | `./black/linegen.py:134`                                    |
|  30.9% |  6.06s | 170,201 | 35.6µs | `visit_default`                   | `./black/nodes.py:187`                                      |
|  30.4% |  5.96s |       3 |  1.99s | `lib2to3_parse`                   | `./black/parsing.py:55`                                     |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Ours

|      % |   Time |   Calls |   Mean | Function                          | Location                         |
| -----: | -----: | ------: | -----: | --------------------------------- | -------------------------------- |
| 100.0% | 19.62s |       1 | 19.62s | `<module>`                        | `/venv/bin/black:1`              |
|  98.2% | 19.27s |       1 | 19.27s | `patched_main`                    | `./black/__init__.py:1594`       |
|  98.2% | 19.26s |       1 | 19.26s | `main`                            | `./black/__init__.py:244`        |
|  98.2% | 19.26s |       1 | 19.26s | `reformat_one`                    | `./black/__init__.py:860`        |
|  98.2% | 19.26s |       1 | 19.26s | `format_file_in_place`            | `./black/__init__.py:917`        |
|  98.2% | 19.26s |       1 | 19.26s | `format_file_contents`            | `./black/__init__.py:1054`       |
|  83.0% | 16.28s |       3 |  5.43s | `_format_str_once`                | `./black/__init__.py:1236`       |
|  55.5% | 10.89s |       1 | 10.89s | `format_str`                      | `./black/__init__.py:1189`       |
|  42.7% |  8.37s |       1 |  8.37s | `check_stability_and_equivalence` | `./black/__init__.py:1037`       |
|  31.0% |  6.08s | 217,805 | 27.9µs | `visit`                           | `./black/nodes.py:163`           |
|  30.9% |  6.07s | 172,187 | 35.2µs | `visit_default`                   | `./black/linegen.py:134`         |
|  30.9% |  6.06s | 170,201 | 35.6µs | `visit_default`                   | `./black/nodes.py:187`           |
|  30.4% |  5.96s |       3 |  1.99s | `lib2to3_parse`                   | `./black/parsing.py:55`          |
|  30.4% |  5.95s |       3 |  1.98s | `parse_string`                    | `./blib2to3/pgen2/driver.py:198` |
|  30.4% |  5.95s |       3 |  1.98s | `parse_tokens`                    | `./blib2to3/pgen2/driver.py:114` |
|  30.2% |  5.92s |  26,757 |  0.2ms | `visit_stmt`                      | `./black/linegen.py:199`         |
|  29.7% |  5.83s |  30,966 |  0.2ms | `visit_suite`                     | `./black/linegen.py:288`         |
|  29.4% |  5.78s |  10,968 |  0.5ms | `visit_funcdef`                   | `./black/linegen.py:254`         |
|  27.5% |  5.40s |       1 |  5.40s | `assert_stable`                   | `./black/__init__.py:1557`       |
|  21.6% |  4.24s |  78,271 |  0.1ms | `addtoken`                        | `./blib2to3/pgen2/parse.py:242`  |

##### Native

|      % |    Time |     Calls |   Mean | Function                 | Location    |
| -----: | ------: | --------: | -----: | ------------------------ | ----------- |
| 100.0% |  19.62s |         1 | 19.62s | `<code object <module>>` | `<unknown>` |
| 100.0% |  19.62s |       226 | 86.8ms | `exec`                   | `<unknown>` |
|  14.2% |   2.78s |     7,141 |  0.4ms | `join`                   | `<unknown>` |
|   6.3% |   1.24s |   124,424 | 10.0µs | `next`                   | `<unknown>` |
|   2.1% | 416.2ms | 1,018,338 |  0.4µs | `append`                 | `<unknown>` |
|   1.7% | 342.3ms |   865,089 |  0.4µs | `len`                    | `<unknown>` |
|   1.7% | 338.5ms |   780,440 |  0.4µs | `isinstance`             | `<unknown>` |
|   1.6% | 318.6ms |    15,547 | 20.5µs | `any`                    | `<unknown>` |
|   1.2% | 226.5ms |    12,301 | 18.4µs | `extend`                 | `<unknown>` |
|   1.2% | 226.0ms |   148,101 |  1.5µs | `__new__`                | `<unknown>` |
|   1.0% | 196.1ms |       122 |  1.6ms | `compile`                | `<unknown>` |
|   0.9% | 173.9ms |   417,380 |  0.4µs | `pop`                    | `<unknown>` |
|   0.9% | 171.5ms |   407,805 |  0.4µs | `id`                     | `<unknown>` |
|   0.8% | 157.6ms |    85,029 |  1.9µs | `match`                  | `<unknown>` |
|   0.7% | 141.2ms |   216,705 |  0.7µs | `getattr`                | `<unknown>` |
|   0.4% |  80.3ms |    24,389 |  3.3µs | `from_iterable`          | `<unknown>` |
|   0.4% |  75.6ms |   168,840 |  0.4µs | `get`                    | `<unknown>` |
|   0.3% |  68.1ms |   153,297 |  0.4µs | `startswith`             | `<unknown>` |
|   0.3% |  59.8ms |        24 |  2.5ms | `__import__`             | `<unknown>` |
|   0.3% |  57.7ms |   105,521 |  0.5µs | `count`                  | `<unknown>` |

##### Standard library

|    % |    Time |  Calls |   Mean | Function                    | Location                                       |
| ---: | ------: | -----: | -----: | --------------------------- | ---------------------------------------------- |
| 1.8% | 346.9ms |    182 |  1.9ms | `_find_and_load`            | `<frozen importlib._bootstrap>:1167`           |
| 1.8% | 346.9ms |    182 |  1.9ms | `_find_and_load_unlocked`   | `<frozen importlib._bootstrap>:1122`           |
| 1.8% | 346.4ms |    159 |  2.2ms | `_load_unlocked`            | `<frozen importlib._bootstrap>:666`            |
| 1.8% | 346.3ms |    137 |  2.5ms | `exec_module`               | `<frozen importlib._bootstrap_external>:934`   |
| 1.8% | 346.0ms |    365 |  0.9ms | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233`            |
| 1.0% | 194.5ms |      2 | 97.3ms | `parse`                     | `/usr/lib/python3.11/ast.py:33`                |
| 0.6% | 113.1ms | 78,274 |  1.4µs | `debug`                     | `/usr/lib/python3.11/logging/__init__.py:1467` |
| 0.5% |  88.6ms |  2,479 | 35.8µs | `_compile`                  | `/usr/lib/python3.11/re/__init__.py:272`       |
| 0.4% |  81.2ms |     64 |  1.3ms | `compile`                   | `/usr/lib/python3.11/re/_compiler.py:738`      |
| 0.4% |  80.6ms |     59 |  1.4ms | `compile`                   | `/usr/lib/python3.11/re/__init__.py:225`       |
| 0.3% |  55.9ms | 38,154 |  1.5µs | `__hash__`                  | `/usr/lib/python3.11/enum.py:1229`             |
| 0.3% |  55.4ms |     45 |  1.2ms | `_handle_fromlist`          | `<frozen importlib._bootstrap>:1209`           |
| 0.3% |  52.3ms |     64 |  0.8ms | `parse`                     | `/usr/lib/python3.11/re/_parser.py:970`        |
| 0.3% |  51.6ms |    368 |  0.1ms | `_parse_sub`                | `/usr/lib/python3.11/re/_parser.py:447`        |
| 0.3% |  51.1ms |    625 |  0.1ms | `_parse`                    | `/usr/lib/python3.11/re/_parser.py:507`        |
| 0.2% |  39.2ms | 78,274 |  0.5µs | `isEnabledFor`              | `/usr/lib/python3.11/logging/__init__.py:1734` |
| 0.2% |  30.8ms | 78,353 |  0.4µs | `cast`                      | `/usr/lib/python3.11/typing.py:2214`           |
| 0.1% |  27.9ms |     64 |  0.4ms | `_code`                     | `/usr/lib/python3.11/re/_compiler.py:571`      |
| 0.1% |  26.5ms |    137 |  0.2ms | `get_code`                  | `<frozen importlib._bootstrap_external>:1007`  |
| 0.1% |  26.2ms |    176 |  0.1ms | `_find_spec`                | `<frozen importlib._bootstrap>:1056`           |

#### Callers

Callers with the most calls to each function. Inlining can make caller attribution imprecise.

##### `<code object <module>>` (`<unknown>`)

| Calls | Caller     | Location    |
| ----: | ---------- | ----------- |
|     1 | `profiler` | `<unknown>` |

##### `exec` (`<unknown>`)

| Calls | Caller                      | Location                                 |
| ----: | --------------------------- | ---------------------------------------- |
|   137 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233`      |
|    87 | `_create_fn`                | `/usr/lib/python3.11/dataclasses.py:413` |
|     1 | `<code object <module>>`    | `<unknown>`                              |
|     1 | `exec_module`               | `<frozen importlib._bootstrap>:977`      |

##### `<module>` (`/venv/bin/black:1`)

| Calls | Caller | Location    |
| ----: | ------ | ----------- |
|     1 | `exec` | `<unknown>` |

##### `patched_main` (`./black/__init__.py:1594`)

| Calls | Caller     | Location            |
| ----: | ---------- | ------------------- |
|     1 | `<module>` | `/venv/bin/black:1` |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py:1651`)

| Calls | Caller         | Location                   |
| ----: | -------------- | -------------------------- |
|     1 | `patched_main` | `./black/__init__.py:1594` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py:1483`)

| Calls | Caller     | Location                                                |
| ----: | ---------- | ------------------------------------------------------- |
|     1 | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py:1651` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:1400`)

| Calls | Caller | Location                                                |
| ----: | ------ | ------------------------------------------------------- |
|     1 | `main` | `/venv/lib/python3.11/site-packages/click/core.py:1483` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:861`)

| Calls | Caller   | Location                                                |
| ----: | -------- | ------------------------------------------------------- |
|     1 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py:1400` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`)

| Calls | Caller   | Location                                               |
| ----: | -------- | ------------------------------------------------------ |
|     1 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py:861` |

##### `main` (`./black/__init__.py:244`)

| Calls | Caller     | Location                                                    |
| ----: | ---------- | ----------------------------------------------------------- |
|     1 | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |

##### `reformat_one` (`./black/__init__.py:860`)

| Calls | Caller | Location                  |
| ----: | ------ | ------------------------- |
|     1 | `main` | `./black/__init__.py:244` |

##### `format_file_in_place` (`./black/__init__.py:917`)

| Calls | Caller         | Location                  |
| ----: | -------------- | ------------------------- |
|     1 | `reformat_one` | `./black/__init__.py:860` |

##### `format_file_contents` (`./black/__init__.py:1054`)

| Calls | Caller                 | Location                  |
| ----: | ---------------------- | ------------------------- |
|     1 | `format_file_in_place` | `./black/__init__.py:917` |

##### `_format_str_once` (`./black/__init__.py:1236`)

| Calls | Caller          | Location                   |
| ----: | --------------- | -------------------------- |
|     2 | `format_str`    | `./black/__init__.py:1189` |
|     1 | `assert_stable` | `./black/__init__.py:1557` |

##### `format_str` (`./black/__init__.py:1189`)

| Calls | Caller                 | Location                   |
| ----: | ---------------------- | -------------------------- |
|     1 | `format_file_contents` | `./black/__init__.py:1054` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1037`)

| Calls | Caller                 | Location                   |
| ----: | ---------------------- | -------------------------- |
|     1 | `format_file_contents` | `./black/__init__.py:1054` |

##### `visit` (`./black/nodes.py:163`)

|   Calls | Caller             | Location                   |
| ------: | ------------------ | -------------------------- |
| 151,865 | `visit_default`    | `./black/nodes.py:187`     |
|  41,331 | `visit_stmt`       | `./black/linegen.py:199`   |
|  13,746 | `visit_funcdef`    | `./black/linegen.py:254`   |
|  10,764 | `_format_str_once` | `./black/__init__.py:1236` |
|      99 | `visit_decorators` | `./black/linegen.py:335`   |

##### `visit_default` (`./black/linegen.py:134`)

|   Calls | Caller              | Location                 |
| ------: | ------------------- | ------------------------ |
| 116,687 | `visit`             | `./black/nodes.py:163`   |
|  30,966 | `visit_suite`       | `./black/linegen.py:288` |
|   6,903 | `visit_simple_stmt` | `./black/linegen.py:295` |
|   6,534 | `visit_power`       | `./black/linegen.py:341` |
|   3,258 | `visit_DEDENT`      | `./black/linegen.py:185` |

##### `visit_default` (`./black/nodes.py:187`)

|   Calls | Caller          | Location                 |
| ------: | --------------- | ------------------------ |
| 170,201 | `visit_default` | `./black/linegen.py:134` |

##### `lib2to3_parse` (`./black/parsing.py:55`)

| Calls | Caller             | Location                   |
| ----: | ------------------ | -------------------------- |
|     3 | `_format_str_once` | `./black/__init__.py:1236` |

##### `parse_string` (`./blib2to3/pgen2/driver.py:198`)

| Calls | Caller          | Location                |
| ----: | --------------- | ----------------------- |
|     3 | `lib2to3_parse` | `./black/parsing.py:55` |

##### `parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

| Calls | Caller         | Location                         |
| ----: | -------------- | -------------------------------- |
|     3 | `parse_string` | `./blib2to3/pgen2/driver.py:198` |

##### `visit_stmt` (`./black/linegen.py:199`)

|  Calls | Caller  | Location               |
| -----: | ------- | ---------------------- |
| 26,757 | `visit` | `./black/nodes.py:163` |

##### `visit_suite` (`./black/linegen.py:288`)

|  Calls | Caller  | Location               |
| -----: | ------- | ---------------------- |
| 30,966 | `visit` | `./black/nodes.py:163` |

##### `visit_funcdef` (`./black/linegen.py:254`)

|  Calls | Caller  | Location               |
| -----: | ------- | ---------------------- |
| 10,968 | `visit` | `./black/nodes.py:163` |

##### `assert_stable` (`./black/__init__.py:1557`)

| Calls | Caller                            | Location                   |
| ----: | --------------------------------- | -------------------------- |
|     1 | `check_stability_and_equivalence` | `./black/__init__.py:1037` |

##### `addtoken` (`./blib2to3/pgen2/parse.py:242`)

|  Calls | Caller         | Location                         |
| -----: | -------------- | -------------------------------- |
| 78,271 | `parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `join` (`<unknown>`)

| Calls | Caller                      | Location                                     |
| ----: | --------------------------- | -------------------------------------------- |
| 3,252 | `_partially_consume_prefix` | `./blib2to3/pgen2/driver.py:205`             |
| 2,056 | `_path_join`                | `<frozen importlib._bootstrap_external>:126` |
|   456 | `fix_docstring`             | `./black/strings.py:65`                      |
|   444 | `_normalize`                | `./black/parsing.py:151`                     |
|   274 | `cache_from_source`         | `<frozen importlib._bootstrap_external>:437` |

##### `next` (`<unknown>`)

|  Calls | Caller                              | Location                        |
| -----: | ----------------------------------- | ------------------------------- |
| 85,169 | `__next__`                          | `./blib2to3/pgen2/driver.py:80` |
| 24,389 | `__str__`                           | `./black/lines.py:490`          |
| 10,179 | `_hugging_power_ops_line_to_string` | `./black/linegen.py:590`        |
|  2,017 | `gettoken`                          | `./blib2to3/pgen2/pgen.py:357`  |
|  1,516 | `contains_unsplittable_type_ignore` | `./black/lines.py:312`          |

##### `append` (`<unknown>`)

|   Calls | Caller                           | Location                        |
| ------: | -------------------------------- | ------------------------------- |
| 352,367 | `pop`                            | `./blib2to3/pgen2/parse.py:398` |
| 352,367 | `push`                           | `./blib2to3/pgen2/parse.py:386` |
|  95,945 | `append`                         | `./black/lines.py:63`           |
|  78,271 | `shift`                          | `./blib2to3/pgen2/parse.py:373` |
|  46,466 | `_stringify_ast_with_new_parent` | `./black/parsing.py:166`        |

##### `_find_and_load` (`<frozen importlib._bootstrap>:1167`)

| Calls | Caller       | Location                                                         |
| ----: | ------------ | ---------------------------------------------------------------- |
|    24 | `__import__` | `<unknown>`                                                      |
|    18 | `<module>`   | `./black/__init__.py:1`                                          |
|     6 | `<module>`   | `<frozen ntpath>:1`                                              |
|     6 | `<module>`   | `./black/cache.py:1`                                             |
|     5 | `<module>`   | `/venv/lib/python3.11/site-packages/pathspec/_backends/agg.py:1` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>:1122`)

| Calls | Caller           | Location                             |
| ----: | ---------------- | ------------------------------------ |
|   182 | `_find_and_load` | `<frozen importlib._bootstrap>:1167` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>:666`)

| Calls | Caller                    | Location                             |
| ----: | ------------------------- | ------------------------------------ |
|   159 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>:1122` |

##### `exec_module` (`<frozen importlib._bootstrap_external>:934`)

| Calls | Caller           | Location                            |
| ----: | ---------------- | ----------------------------------- |
|   137 | `_load_unlocked` | `<frozen importlib._bootstrap>:666` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`)

| Calls | Caller                    | Location                                     |
| ----: | ------------------------- | -------------------------------------------- |
|   161 | `find_spec`               | `<frozen importlib._bootstrap>:922`          |
|   137 | `exec_module`             | `<frozen importlib._bootstrap_external>:934` |
|    15 | `create_module`           | `<frozen importlib._bootstrap>:772`          |
|    15 | `exec_module`             | `<frozen importlib._bootstrap>:780`          |
|    14 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>:1122`         |

##### `len` (`<unknown>`)

|   Calls | Caller            | Location                           |
| ------: | ----------------- | ---------------------------------- |
| 352,370 | `convert`         | `./blib2to3/pytree.py:486`         |
| 196,978 | `_stringify_ast`  | `./black/parsing.py:174`           |
| 156,542 | `addtoken`        | `./blib2to3/pgen2/parse.py:242`    |
|  27,347 | `is_comment`      | `./black/lines.py:124`             |
|  25,945 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:565` |

##### `isinstance` (`<unknown>`)

|   Calls | Caller                       | Location                  |
| ------: | ---------------------------- | ------------------------- |
| 311,486 | `_stringify_ast`             | `./black/parsing.py:174`  |
| 130,280 | `visit_default`              | `./black/linegen.py:134`  |
| 130,280 | `visit_default`              | `./black/nodes.py:187`    |
| 108,028 | `normalize_invisible_parens` | `./black/linegen.py:1328` |
|  27,576 | `preceding_leaf`             | `./black/nodes.py:441`    |

##### `any` (`<unknown>`)

| Calls | Caller                       | Location                           |
| ----: | ---------------------------- | ---------------------------------- |
| 8,226 | `get_features_used`          | `./black/__init__.py:1307`         |
| 3,611 | `is_fstring_start`           | `./blib2to3/pgen2/tokenize.py:470` |
| 2,016 | `_contains_fmt_skip_comment` | `./black/comments.py:393`          |
| 1,239 | `is_complex_subscript`       | `./black/lines.py:441`             |
|   126 | `run_transformer`            | `./black/linegen.py:1755`          |

##### `extend` (`<unknown>`)

|  Calls | Caller             | Location                                      |
| -----: | ------------------ | --------------------------------------------- |
| 10,761 | `_format_str_once` | `./black/__init__.py:1236`                    |
|  1,359 | `run_transformer`  | `./black/linegen.py:1755`                     |
|     54 | `__init__`         | `<frozen importlib._bootstrap_external>:1559` |
|     52 | `_compile_charset` | `/usr/lib/python3.11/re/_compiler.py:214`     |
|     30 | `_compile_info`    | `/usr/lib/python3.11/re/_compiler.py:509`     |

##### `__new__` (`<unknown>`)

|   Calls | Caller               | Location                             |
| ------: | -------------------- | ------------------------------------ |
| 147,879 | `__new__`            | `./blib2to3/pytree.py:81`            |
|      64 | `__set_name__`       | `/usr/lib/python3.11/enum.py:237`    |
|      50 | `__new__`            | `<frozen abc>:105`                   |
|      21 | `convert_class`      | `/usr/lib/python3.11/enum.py:1646`   |
|      17 | `_from_parsed_parts` | `/usr/lib/python3.11/pathlib.py:516` |

##### `compile` (`<unknown>`)

| Calls | Caller     | Location                                  |
| ----: | ---------- | ----------------------------------------- |
|    64 | `compile`  | `/usr/lib/python3.11/re/_compiler.py:738` |
|    56 | `__init__` | `/usr/lib/python3.11/typing.py:818`       |
|     2 | `parse`    | `/usr/lib/python3.11/ast.py:33`           |

##### `parse` (`/usr/lib/python3.11/ast.py:33`)

| Calls | Caller                  | Location                 |
| ----: | ----------------------- | ------------------------ |
|     2 | `_parse_single_version` | `./black/parsing.py:117` |

##### `pop` (`<unknown>`)

|   Calls | Caller                           | Location                           |
| ------: | -------------------------------- | ---------------------------------- |
| 352,370 | `pop`                            | `./blib2to3/pgen2/parse.py:398`    |
|  46,466 | `_stringify_ast_with_new_parent` | `./black/parsing.py:166`           |
|  12,728 | `mark`                           | `./black/brackets.py:70`           |
|   3,252 | `parse_tokens`                   | `./blib2to3/pgen2/driver.py:114`   |
|   1,350 | `generate_tokens`                | `./blib2to3/pgen2/tokenize.py:565` |

##### `id` (`<unknown>`)

|   Calls | Caller                                 | Location                   |
| ------: | -------------------------------------- | -------------------------- |
| 276,439 | `update_sibling_maps`                  | `./blib2to3/pytree.py:369` |
|  79,881 | `prev_sibling`                         | `./blib2to3/pytree.py:207` |
|  17,766 | `comments_after`                       | `./black/lines.py:429`     |
|  15,647 | `contains_uncollapsable_type_comments` | `./black/lines.py:276`     |
|   7,037 | `bracket_split_build_line`             | `./black/linegen.py:1082`  |

##### `match` (`<unknown>`)

|  Calls | Caller                    | Location                                 |
| -----: | ------------------------- | ---------------------------------------- |
| 80,767 | `generate_tokens`         | `./blib2to3/pgen2/tokenize.py:565`       |
|  2,832 | `normalize_string_prefix` | `./black/strings.py:143`                 |
|  1,390 | `match`                   | `/usr/lib/python3.11/re/__init__.py:163` |
|     36 | `_is_type`                | `/usr/lib/python3.11/dataclasses.py:664` |
|      2 | `find_cookie`             | `/usr/lib/python3.11/tokenize.py:329`    |

##### `getattr` (`<unknown>`)

|   Calls | Caller               | Location                                  |
| ------: | -------------------- | ----------------------------------------- |
| 137,531 | `visit`              | `./black/nodes.py:163`                    |
|  74,728 | `_stringify_ast`     | `./black/parsing.py:174`                  |
|   1,353 | `replace`            | `/usr/lib/python3.11/dataclasses.py:1443` |
|     922 | `_init_module_attrs` | `<frozen importlib._bootstrap>:493`       |
|     588 | `update_wrapper`     | `/usr/lib/python3.11/functools.py:35`     |

##### `debug` (`/usr/lib/python3.11/logging/__init__.py:1467`)

|  Calls | Caller         | Location                         |
| -----: | -------------- | -------------------------------- |
| 78,274 | `parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py:272`)

| Calls | Caller    | Location                                 |
| ----: | --------- | ---------------------------------------- |
| 1,390 | `match`   | `/usr/lib/python3.11/re/__init__.py:163` |
|   663 | `search`  | `/usr/lib/python3.11/re/__init__.py:173` |
|   356 | `split`   | `/usr/lib/python3.11/re/__init__.py:198` |
|    59 | `compile` | `/usr/lib/python3.11/re/__init__.py:225` |
|     8 | `sub`     | `/usr/lib/python3.11/re/__init__.py:178` |

##### `compile` (`/usr/lib/python3.11/re/_compiler.py:738`)

| Calls | Caller     | Location                                 |
| ----: | ---------- | ---------------------------------------- |
|    64 | `_compile` | `/usr/lib/python3.11/re/__init__.py:272` |

##### `compile` (`/usr/lib/python3.11/re/__init__.py:225`)

| Calls | Caller            | Location                                                    |
| ----: | ----------------- | ----------------------------------------------------------- |
|    14 | `<module>`        | `./blib2to3/pgen2/tokenize.py:1`                            |
|     9 | `<module>`        | `/usr/lib/python3.11/platform.py:1`                         |
|     4 | `<module>`        | `/venv/lib/python3.11/site-packages/platformdirs/unix.py:1` |
|     4 | `_cached_compile` | `./black/strings.py:164`                                    |
|     3 | `<module>`        | `/usr/lib/python3.11/json/encoder.py:1`                     |

##### `from_iterable` (`<unknown>`)

|  Calls | Caller    | Location               |
| -----: | --------- | ---------------------- |
| 24,389 | `__str__` | `./black/lines.py:490` |

##### `get` (`<unknown>`)

|  Calls | Caller            | Location                        |
| -----: | ----------------- | ------------------------------- |
| 71,731 | `classify`        | `./blib2to3/pgen2/parse.py:336` |
| 67,692 | `get_open_lsqb`   | `./black/brackets.py:213`       |
| 17,766 | `comments_after`  | `./black/lines.py:429`          |
|  4,380 | `delimiter_split` | `./black/linegen.py:1203`       |
|  2,537 | `__eq__`          | `./blib2to3/pgen2/pgen.py:409`  |

##### `startswith` (`<unknown>`)

|   Calls | Caller                      | Location                             |
| ------: | --------------------------- | ------------------------------------ |
| 144,380 | `<genexpr>`                 | `./blib2to3/pgen2/tokenize.py:471`   |
|   3,942 | `normalize_numeric_literal` | `./black/numerics.py:45`             |
|   2,112 | `_is_dunder`                | `/usr/lib/python3.11/typing.py:1226` |
|   1,283 | `list_comments`             | `./black/comments.py:79`             |
|     666 | `_is_triple_quoted_string`  | `./black/lines.py:202`               |

##### `__import__` (`<unknown>`)

| Calls | Caller                      | Location                            |
| ----: | --------------------------- | ----------------------------------- |
|    24 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233` |

##### `count` (`<unknown>`)

|  Calls | Caller                      | Location                          |
| -----: | --------------------------- | --------------------------------- |
| 91,762 | `normalize_trailing_prefix` | `./black/comments.py:127`         |
| 10,761 | `_maybe_empty_lines`        | `./black/lines.py:610`            |
|  2,994 | `normalize_string_quotes`   | `./black/strings.py:169`          |
|      4 | `__init__`                  | `/usr/lib/python3.11/uuid.py:139` |

##### `__hash__` (`/usr/lib/python3.11/enum.py:1229`)

|  Calls | Caller                                  | Location                  |
| -----: | --------------------------------------- | ------------------------- |
| 37,060 | `__contains__`                          | `./black/mode.py:244`     |
|    456 | `run_transformer`                       | `./black/linegen.py:1755` |
|    318 | `_maybe_split_omitting_optional_parens` | `./black/linegen.py:932`  |
|    121 | `<module>`                              | `./black/mode.py:1`       |
|    120 | `<genexpr>`                             | `./black/mode.py:189`     |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>:1209`)

| Calls | Caller     | Location                                             |
| ----: | ---------- | ---------------------------------------------------- |
|     3 | `<module>` | `/venv/lib/python3.11/site-packages/click/core.py:1` |
|     2 | `<module>` | `./black/__init__.py:1`                              |
|     2 | `<module>` | `./black/nodes.py:1`                                 |
|     2 | `<module>` | `./black/parsing.py:1`                               |
|     2 | `<module>` | `./black/trans.py:1`                                 |

##### `parse` (`/usr/lib/python3.11/re/_parser.py:970`)

| Calls | Caller    | Location                                  |
| ----: | --------- | ----------------------------------------- |
|    64 | `compile` | `/usr/lib/python3.11/re/_compiler.py:738` |

##### `_parse_sub` (`/usr/lib/python3.11/re/_parser.py:447`)

| Calls | Caller   | Location                                |
| ----: | -------- | --------------------------------------- |
|   304 | `_parse` | `/usr/lib/python3.11/re/_parser.py:507` |
|    64 | `parse`  | `/usr/lib/python3.11/re/_parser.py:970` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py:507`)

| Calls | Caller       | Location                                |
| ----: | ------------ | --------------------------------------- |
|   625 | `_parse_sub` | `/usr/lib/python3.11/re/_parser.py:447` |

##### `isEnabledFor` (`/usr/lib/python3.11/logging/__init__.py:1734`)

|  Calls | Caller  | Location                                       |
| -----: | ------- | ---------------------------------------------- |
| 78,274 | `debug` | `/usr/lib/python3.11/logging/__init__.py:1467` |

##### `cast` (`/usr/lib/python3.11/typing.py:2214`)

|  Calls | Caller                       | Location                                                     |
| -----: | ---------------------------- | ------------------------------------------------------------ |
| 78,271 | `parse_tokens`               | `./blib2to3/pgen2/driver.py:114`                             |
|     73 | `enumerate_with_length`      | `./black/lines.py:460`                                       |
|      5 | `get_current_context`        | `/venv/lib/python3.11/site-packages/click/globals.py:20`     |
|      1 | `__init__`                   | `/venv/lib/python3.11/site-packages/pathspec/pathspec.py:61` |
|      1 | `_force_correct_text_stream` | `/venv/lib/python3.11/site-packages/click/_compat.py:241`    |

##### `_code` (`/usr/lib/python3.11/re/_compiler.py:571`)

| Calls | Caller    | Location                                  |
| ----: | --------- | ----------------------------------------- |
|    64 | `compile` | `/usr/lib/python3.11/re/_compiler.py:738` |

##### `get_code` (`<frozen importlib._bootstrap_external>:1007`)

| Calls | Caller        | Location                                     |
| ----: | ------------- | -------------------------------------------- |
|   137 | `exec_module` | `<frozen importlib._bootstrap_external>:934` |

##### `_find_spec` (`<frozen importlib._bootstrap>:1056`)

| Calls | Caller                    | Location                             |
| ----: | ------------------------- | ------------------------------------ |
|   176 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>:1122` |

#### Callees

Callees with the most calls from each function. Inlining can make callee attribution imprecise.

##### `<code object <module>>` (`<unknown>`)

| Calls | Callee       | Location    |
| ----: | ------------ | ----------- |
|     1 | `exec`       | `<unknown>` |
|     1 | `setprofile` | `<unknown>` |

##### `exec` (`<unknown>`)

| Calls | Callee     | Location                    |
| ----: | ---------- | --------------------------- |
|    87 | `<module>` | `<string>:1`                |
|     1 | `<module>` | `<frozen ntpath>:1`         |
|     1 | `<module>` | `./_black_version.py:1`     |
|     1 | `<module>` | `./black/__init__.py:1`     |
|     1 | `<module>` | `./black/_width_table.py:1` |

##### `<module>` (`/venv/bin/black:1`)

| Calls | Callee             | Location                                 |
| ----: | ------------------ | ---------------------------------------- |
|     1 | `_find_and_load`   | `<frozen importlib._bootstrap>:1167`     |
|     1 | `_handle_fromlist` | `<frozen importlib._bootstrap>:1209`     |
|     1 | `patched_main`     | `./black/__init__.py:1594`               |
|     1 | `sub`              | `/usr/lib/python3.11/re/__init__.py:178` |

##### `patched_main` (`./black/__init__.py:1594`)

| Calls | Callee     | Location                                                |
| ----: | ---------- | ------------------------------------------------------- |
|     1 | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py:1651` |
|     1 | `getattr`  | `<unknown>`                                             |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py:1651`)

| Calls | Callee | Location                                                |
| ----: | ------ | ------------------------------------------------------- |
|     1 | `main` | `/venv/lib/python3.11/site-packages/click/core.py:1483` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py:1483`)

| Calls | Callee                   | Location                                                |
| ----: | ------------------------ | ------------------------------------------------------- |
|     1 | `__enter__`              | `/venv/lib/python3.11/site-packages/click/core.py:553`  |
|     1 | `__exit__`               | `/venv/lib/python3.11/site-packages/click/core.py:558`  |
|     1 | `_detect_program_name`   | `/venv/lib/python3.11/site-packages/click/utils.py:550` |
|     1 | `_main_shell_completion` | `/venv/lib/python3.11/site-packages/click/core.py:1619` |
|     1 | `exit`                   | `<unknown>`                                             |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:1400`)

| Calls | Callee   | Location                                               |
| ----: | -------- | ------------------------------------------------------ |
|     1 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py:861` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:861`)

| Calls | Callee      | Location                                               |
| ----: | ----------- | ------------------------------------------------------ |
|     1 | `__enter__` | `/usr/lib/python3.11/contextlib.py:132`                |
|     1 | `__enter__` | `/venv/lib/python3.11/site-packages/click/core.py:553` |
|     1 | `__exit__`  | `/usr/lib/python3.11/contextlib.py:141`                |
|     1 | `__exit__`  | `/venv/lib/python3.11/site-packages/click/core.py:558` |
|     1 | `helper`    | `/usr/lib/python3.11/contextlib.py:287`                |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`)

| Calls | Callee                | Location                                                 |
| ----: | --------------------- | -------------------------------------------------------- |
|     1 | `get_current_context` | `/venv/lib/python3.11/site-packages/click/globals.py:20` |
|     1 | `main`                | `./black/__init__.py:244`                                |

##### `main` (`./black/__init__.py:244`)

| Calls | Callee        | Location                                                |
| ----: | ------------- | ------------------------------------------------------- |
|     2 | `__init__`    | `<string>:2`                                            |
|     2 | `out`         | `./black/output.py:33`                                  |
|     2 | `return_code` | `./black/report.py:61`                                  |
|     1 | `__str__`     | `./black/report.py:80`                                  |
|     1 | `echo`        | `/venv/lib/python3.11/site-packages/click/utils.py:240` |

##### `reformat_one` (`./black/__init__.py:860`)

| Calls | Callee                 | Location                              |
| ----: | ---------------------- | ------------------------------------- |
|     2 | `__str__`              | `/usr/lib/python3.11/pathlib.py:537`  |
|     1 | `__del__`              | `/usr/lib/python3.11/tempfile.py:604` |
|     1 | `done`                 | `./black/report.py:36`                |
|     1 | `format_file_in_place` | `./black/__init__.py:917`             |
|     1 | `is_changed`           | `./black/cache.py:101`                |

##### `format_file_in_place` (`./black/__init__.py:917`)

| Calls | Callee         | Location                             |
| ----: | -------------- | ------------------------------------ |
|     2 | `__exit__`     | `<unknown>`                          |
|     2 | `decode`       | `<unknown>`                          |
|     2 | `open`         | `<unknown>`                          |
|     2 | `suffix`       | `/usr/lib/python3.11/pathlib.py:631` |
|     1 | `decode_bytes` | `./black/__init__.py:1290`           |

##### `format_file_contents` (`./black/__init__.py:1054`)

| Calls | Callee                            | Location                   |
| ----: | --------------------------------- | -------------------------- |
|     1 | `check_stability_and_equivalence` | `./black/__init__.py:1037` |
|     1 | `format_str`                      | `./black/__init__.py:1189` |

##### `_format_str_once` (`./black/__init__.py:1236`)

|  Calls | Callee           | Location                 |
| -----: | ---------------- | ------------------------ |
| 22,425 | `append`         | `<unknown>`              |
| 22,425 | `transform_line` | `./black/linegen.py:601` |
| 11,664 | `__str__`        | `./black/lines.py:490`   |
| 10,764 | `visit`          | `./black/nodes.py:163`   |
| 10,761 | `all_lines`      | `./black/lines.py:538`   |

##### `format_str` (`./black/__init__.py:1189`)

| Calls | Callee             | Location                   |
| ----: | ------------------ | -------------------------- |
|     2 | `_format_str_once` | `./black/__init__.py:1236` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1037`)

| Calls | Callee              | Location                   |
| ----: | ------------------- | -------------------------- |
|     1 | `assert_equivalent` | `./black/__init__.py:1524` |
|     1 | `assert_stable`     | `./black/__init__.py:1557` |

##### `visit` (`./black/nodes.py:163`)

|   Calls | Callee          | Location                  |
| ------: | --------------- | ------------------------- |
| 137,531 | `getattr`       | `<unknown>`               |
| 116,687 | `visit_default` | `./black/linegen.py:134`  |
|  45,771 | `type_repr`     | `./blib2to3/pytree.py:40` |
|  30,966 | `visit_suite`   | `./black/linegen.py:288`  |
|  26,757 | `visit_stmt`    | `./black/linegen.py:199`  |

##### `visit_default` (`./black/linegen.py:134`)

|   Calls | Callee              | Location                  |
| ------: | ------------------- | ------------------------- |
| 170,201 | `visit_default`     | `./black/nodes.py:187`    |
| 130,280 | `isinstance`        | `<unknown>`               |
|  93,779 | `generate_comments` | `./black/comments.py:52`  |
|  91,763 | `any_open_brackets` | `./black/brackets.py:137` |
|  78,425 | `append`            | `./black/lines.py:63`     |

##### `visit_default` (`./black/nodes.py:187`)

|   Calls | Callee       | Location               |
| ------: | ------------ | ---------------------- |
| 151,865 | `visit`      | `./black/nodes.py:163` |
| 130,280 | `isinstance` | `<unknown>`            |

##### `lib2to3_parse` (`./black/parsing.py:55`)

| Calls | Callee            | Location                           |
| ----: | ----------------- | ---------------------------------- |
|     3 | `__init__`        | `./blib2to3/pgen2/driver.py:108`   |
|     3 | `endswith`        | `<unknown>`                        |
|     3 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:565` |
|     3 | `get_grammars`    | `./black/parsing.py:24`            |
|     3 | `isinstance`      | `<unknown>`                        |

##### `parse_string` (`./blib2to3/pgen2/driver.py:198`)

| Calls | Callee         | Location                         |
| ----: | -------------- | -------------------------------- |
|     3 | `parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

|  Calls | Callee     | Location                                       |
| -----: | ---------- | ---------------------------------------------- |
| 85,169 | `__next__` | `./blib2to3/pgen2/driver.py:80`                |
| 85,166 | `endswith` | `<unknown>`                                    |
| 78,274 | `debug`    | `/usr/lib/python3.11/logging/__init__.py:1467` |
| 78,271 | `addtoken` | `./blib2to3/pgen2/parse.py:242`                |
| 78,271 | `cast`     | `/usr/lib/python3.11/typing.py:2214`           |

##### `visit_stmt` (`./black/linegen.py:199`)

|  Calls | Callee                       | Location                  |
| -----: | ---------------------------- | ------------------------- |
| 41,331 | `visit`                      | `./black/nodes.py:163`    |
| 22,011 | `is_name_token`              | `./black/nodes.py:979`    |
|  6,531 | `normalize_invisible_parens` | `./black/linegen.py:1328` |
|  5,160 | `line`                       | `./black/linegen.py:109`  |

##### `visit_suite` (`./black/linegen.py:288`)

|  Calls | Callee          | Location                 |
| -----: | --------------- | ------------------------ |
| 30,966 | `visit_default` | `./black/linegen.py:134` |
|  3,252 | `is_stub_suite` | `./black/nodes.py:801`   |

##### `visit_funcdef` (`./black/linegen.py:254`)

|  Calls | Callee  | Location                 |
| -----: | ------- | ------------------------ |
| 13,746 | `visit` | `./black/nodes.py:163`   |
|    777 | `line`  | `./black/linegen.py:109` |

##### `assert_stable` (`./black/__init__.py:1557`)

| Calls | Callee             | Location                   |
| ----: | ------------------ | -------------------------- |
|     1 | `_format_str_once` | `./black/__init__.py:1236` |

##### `addtoken` (`./blib2to3/pgen2/parse.py:242`)

|   Calls | Callee      | Location                        |
| ------: | ----------- | ------------------------------- |
| 156,542 | `len`       | `<unknown>`                     |
|  78,271 | `_addtoken` | `./blib2to3/pgen2/parse.py:290` |
|  78,271 | `classify`  | `./blib2to3/pgen2/parse.py:336` |

##### `join` (`<unknown>`)

|   Calls | Callee           | Location                                          |
| ------: | ---------------- | ------------------------------------------------- |
| 195,574 | `_stringify_ast` | `./black/parsing.py:174`                          |
|     321 | `<genexpr>`      | `/usr/lib/python3.11/dataclasses.py:425`          |
|     120 | `<genexpr>`      | `/usr/lib/python3.11/collections/__init__.py:422` |
|      32 | `<genexpr>`      | `/usr/lib/python3.11/dataclasses.py:603`          |
|      21 | `__str__`        | `./blib2to3/pytree.py:440`                        |

##### `next` (`<unknown>`)

|  Calls | Callee            | Location                           |
| -----: | ----------------- | ---------------------------------- |
| 87,186 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:565` |
| 10,179 | `hug_power_op`    | `./black/trans.py:85`              |
|    758 | `<genexpr>`       | `./black/lines.py:329`             |
|    758 | `<genexpr>`       | `./black/lines.py:331`             |
|    330 | `<genexpr>`       | `./black/brackets.py:364`          |

##### `_find_and_load` (`<frozen importlib._bootstrap>:1167`)

| Calls | Callee                    | Location                             |
| ----: | ------------------------- | ------------------------------------ |
|   364 | `get`                     | `<unknown>`                          |
|   182 | `__enter__`               | `<frozen importlib._bootstrap>:169`  |
|   182 | `__exit__`                | `<frozen importlib._bootstrap>:173`  |
|   182 | `__init__`                | `<frozen importlib._bootstrap>:165`  |
|   182 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>:1122` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>:1122`)

| Calls | Callee           | Location                             |
| ----: | ---------------- | ------------------------------------ |
|   268 | `rpartition`     | `<unknown>`                          |
|   176 | `_find_spec`     | `<frozen importlib._bootstrap>:1056` |
|   159 | `_load_unlocked` | `<frozen importlib._bootstrap>:666`  |
|    86 | `append`         | `<unknown>`                          |
|    86 | `pop`            | `<unknown>`                          |

##### `_load_unlocked` (`<frozen importlib._bootstrap>:666`)

| Calls | Callee             | Location                                     |
| ----: | ------------------ | -------------------------------------------- |
|   159 | `_verbose_message` | `<frozen importlib._bootstrap>:244`          |
|   159 | `hasattr`          | `<unknown>`                                  |
|   159 | `module_from_spec` | `<frozen importlib._bootstrap>:566`          |
|   159 | `pop`              | `<unknown>`                                  |
|   137 | `exec_module`      | `<frozen importlib._bootstrap_external>:934` |

##### `exec_module` (`<frozen importlib._bootstrap_external>:934`)

| Calls | Callee                      | Location                                      |
| ----: | --------------------------- | --------------------------------------------- |
|   137 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233`           |
|   137 | `get_code`                  | `<frozen importlib._bootstrap_external>:1007` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`)

| Calls | Callee           | Location    |
| ----: | ---------------- | ----------- |
|   161 | `find_frozen`    | `<unknown>` |
|   137 | `exec`           | `<unknown>` |
|    24 | `__import__`     | `<unknown>` |
|    15 | `create_builtin` | `<unknown>` |
|    15 | `exec_builtin`   | `<unknown>` |

##### `len` (`<unknown>`)

| Calls | Callee    | Location                                |
| ----: | --------- | --------------------------------------- |
| 1,123 | `__len__` | `/usr/lib/python3.11/re/_parser.py:158` |
|     8 | `__len__` | `/usr/lib/python3.11/pathlib.py:435`    |

##### `isinstance` (`<unknown>`)

| Calls | Callee              | Location           |
| ----: | ------------------- | ------------------ |
|    41 | `__instancecheck__` | `<frozen abc>:117` |

##### `any` (`<unknown>`)

|   Calls | Callee      | Location                           |
| ------: | ----------- | ---------------------------------- |
| 147,988 | `<genexpr>` | `./blib2to3/pgen2/tokenize.py:471` |
|  28,083 | `<genexpr>` | `./black/__init__.py:1424`         |
|   8,103 | `<genexpr>` | `./black/comments.py:415`          |
|   3,165 | `<genexpr>` | `./black/lines.py:456`             |
|   2,842 | `<genexpr>` | `./black/lines.py:346`             |

##### `extend` (`<unknown>`)

| Calls | Callee           | Location                                      |
| ----: | ---------------- | --------------------------------------------- |
| 3,345 | `transform_line` | `./black/linegen.py:601`                      |
|   144 | `<genexpr>`      | `<frozen importlib._bootstrap_external>:1565` |

##### `__new__` (`<unknown>`)

| Calls | Callee              | Location                             |
| ----: | ------------------- | ------------------------------------ |
|    69 | `__set_name__`      | `/usr/lib/python3.11/enum.py:237`    |
|    19 | `__init_subclass__` | `/usr/lib/python3.11/typing.py:1820` |
|     7 | `__init_subclass__` | `/usr/lib/python3.11/typing.py:2011` |

##### `parse` (`/usr/lib/python3.11/ast.py:33`)

| Calls | Callee       | Location    |
| ----: | ------------ | ----------- |
|     2 | `compile`    | `<unknown>` |
|     2 | `isinstance` | `<unknown>` |

##### `getattr` (`<unknown>`)

| Calls | Callee        | Location                             |
| ----: | ------------- | ------------------------------------ |
|    19 | `__getattr__` | `/usr/lib/python3.11/enum.py:775`    |
|    18 | `__getattr__` | `/usr/lib/python3.11/typing.py:1267` |

##### `debug` (`/usr/lib/python3.11/logging/__init__.py:1467`)

|  Calls | Callee         | Location                                       |
| -----: | -------------- | ---------------------------------------------- |
| 78,274 | `isEnabledFor` | `/usr/lib/python3.11/logging/__init__.py:1734` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py:272`)

| Calls | Callee       | Location                                  |
| ----: | ------------ | ----------------------------------------- |
| 2,543 | `isinstance` | `<unknown>`                               |
|   128 | `__and__`    | `/usr/lib/python3.11/enum.py:1504`        |
|    64 | `compile`    | `/usr/lib/python3.11/re/_compiler.py:738` |
|    64 | `isstring`   | `/usr/lib/python3.11/re/_compiler.py:568` |
|    64 | `len`        | `<unknown>`                               |

##### `compile` (`/usr/lib/python3.11/re/_compiler.py:738`)

| Calls | Callee     | Location                                  |
| ----: | ---------- | ----------------------------------------- |
|   128 | `groups`   | `/usr/lib/python3.11/re/_parser.py:79`    |
|    64 | `_code`    | `/usr/lib/python3.11/re/_compiler.py:571` |
|    64 | `compile`  | `<unknown>`                               |
|    64 | `isstring` | `/usr/lib/python3.11/re/_compiler.py:568` |
|    64 | `items`    | `<unknown>`                               |

##### `compile` (`/usr/lib/python3.11/re/__init__.py:225`)

| Calls | Callee     | Location                                 |
| ----: | ---------- | ---------------------------------------- |
|    59 | `_compile` | `/usr/lib/python3.11/re/__init__.py:272` |

##### `__import__` (`<unknown>`)

| Calls | Callee                | Location                             |
| ----: | --------------------- | ------------------------------------ |
|    24 | `_find_and_load`      | `<frozen importlib._bootstrap>:1167` |
|    11 | `_lock_unlock_module` | `<frozen importlib._bootstrap>:216`  |

##### `__hash__` (`/usr/lib/python3.11/enum.py:1229`)

|  Calls | Callee | Location    |
| -----: | ------ | ----------- |
| 38,154 | `hash` | `<unknown>` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>:1209`)

| Calls | Callee                      | Location                            |
| ----: | --------------------------- | ----------------------------------- |
|    55 | `hasattr`                   | `<unknown>`                         |
|    55 | `isinstance`                | `<unknown>`                         |
|    10 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233` |
|    10 | `format`                    | `<unknown>`                         |

##### `parse` (`/usr/lib/python3.11/re/_parser.py:970`)

| Calls | Callee       | Location                                |
| ----: | ------------ | --------------------------------------- |
|    64 | `__init__`   | `/usr/lib/python3.11/re/_parser.py:73`  |
|    64 | `__init__`   | `/usr/lib/python3.11/re/_parser.py:222` |
|    64 | `_parse_sub` | `/usr/lib/python3.11/re/_parser.py:447` |
|    64 | `fix_flags`  | `/usr/lib/python3.11/re/_parser.py:954` |

##### `_parse_sub` (`/usr/lib/python3.11/re/_parser.py:447`)

| Calls | Callee   | Location                                |
| ----: | -------- | --------------------------------------- |
|   635 | `append` | `<unknown>`                             |
|   625 | `_parse` | `/usr/lib/python3.11/re/_parser.py:507` |
|   625 | `match`  | `/usr/lib/python3.11/re/_parser.py:247` |
|   489 | `len`    | `<unknown>`                             |
|   368 | `tell`   | `/usr/lib/python3.11/re/_parser.py:284` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py:507`)

| Calls | Callee        | Location                                |
| ----: | ------------- | --------------------------------------- |
| 8,423 | `get`         | `/usr/lib/python3.11/re/_parser.py:252` |
| 3,127 | `__getitem__` | `/usr/lib/python3.11/re/_parser.py:162` |
| 2,331 | `match`       | `/usr/lib/python3.11/re/_parser.py:247` |
| 1,556 | `append`      | `/usr/lib/python3.11/re/_parser.py:170` |
| 1,328 | `ord`         | `<unknown>`                             |

##### `isEnabledFor` (`/usr/lib/python3.11/logging/__init__.py:1734`)

| Calls | Callee              | Location                                       |
| ----: | ------------------- | ---------------------------------------------- |
|     1 | `_acquireLock`      | `/usr/lib/python3.11/logging/__init__.py:228`  |
|     1 | `_releaseLock`      | `/usr/lib/python3.11/logging/__init__.py:237`  |
|     1 | `disable`           | `/usr/lib/python3.11/logging/__init__.py:1319` |
|     1 | `getEffectiveLevel` | `/usr/lib/python3.11/logging/__init__.py:1720` |

##### `_code` (`/usr/lib/python3.11/re/_compiler.py:571`)

| Calls | Callee          | Location                                  |
| ----: | --------------- | ----------------------------------------- |
|    64 | `_compile`      | `/usr/lib/python3.11/re/_compiler.py:37`  |
|    64 | `_compile_info` | `/usr/lib/python3.11/re/_compiler.py:509` |
|    64 | `append`        | `<unknown>`                               |

##### `get_code` (`<frozen importlib._bootstrap_external>:1007`)

| Calls | Callee                    | Location                                     |
| ----: | ------------------------- | -------------------------------------------- |
|   137 | `_check_name_wrapper`     | `<frozen importlib._bootstrap_external>:599` |
|   137 | `_classify_pyc`           | `<frozen importlib._bootstrap_external>:642` |
|   137 | `_compile_bytecode`       | `<frozen importlib._bootstrap_external>:727` |
|   137 | `_validate_timestamp_pyc` | `<frozen importlib._bootstrap_external>:675` |
|   137 | `_verbose_message`        | `<frozen importlib._bootstrap>:244`          |

##### `_find_spec` (`<frozen importlib._bootstrap>:1056`)

| Calls | Callee      | Location                                                            |
| ----: | ----------- | ------------------------------------------------------------------- |
|   673 | `__enter__` | `<frozen importlib._bootstrap>:1028`                                |
|   673 | `__exit__`  | `<frozen importlib._bootstrap>:1032`                                |
|   176 | `find_spec` | `<frozen importlib._bootstrap>:748`                                 |
|   176 | `find_spec` | `/venv/lib/python3.11/site-packages/_distutils_hack/__init__.py:89` |
|   161 | `find_spec` | `<frozen importlib._bootstrap>:922`                                 |
