# Execution time profile

Spent 7.97s.

| Category         |     % |    Time |
| ---------------- | ----: | ------: |
| Ours             | 83.5% |   6.66s |
| Native           | 15.0% |   1.19s |
| Standard library |  1.5% | 121.8ms |
| Third-party      | <0.1% |   2.9ms |

Paths starting with `./` or `../` are relative to `/src/black/src/`.

## Hottest functions

### Self time

Functions with the most time spent within the function body, excluding callees.

|    % |    Time |     Calls |   Mean | Function                             | Location                           |
| ---: | ------: | --------: | -----: | ------------------------------------ | ---------------------------------- |
| 7.0% | 560.7ms |    78,271 |  7.2µs | `_addtoken`                          | `./blib2to3/pgen2/parse.py:290`    |
| 5.1% | 406.7ms | 1,302,758 |  0.3µs | `_stringify_ast`                     | `./black/parsing.py:174`           |
| 4.7% | 371.0ms |   172,187 |  2.2µs | `visit_default`                      | `./black/linegen.py:134`           |
| 4.2% | 336.5ms |        90 |  3.7ms | `<built-in method builtins.compile>` | `<unknown>`                        |
| 3.2% | 257.4ms |   352,370 |  0.7µs | `pop`                                | `./blib2to3/pgen2/parse.py:398`    |
| 3.0% | 242.2ms | 1,107,184 |  0.2µs | `_stringify_ast_with_new_parent`     | `./black/parsing.py:166`           |
| 3.0% | 236.2ms |    96,059 |  2.5µs | `append`                             | `./black/lines.py:63`              |
| 2.7% | 219.2ms |    87,191 |  2.5µs | `generate_tokens`                    | `./blib2to3/pgen2/tokenize.py:565` |
| 2.7% | 218.4ms |    45,774 |  4.8µs | `__init__`                           | `./blib2to3/pytree.py:248`         |
| 2.5% | 198.2ms |   430,641 |  0.5µs | `convert`                            | `./blib2to3/pytree.py:486`         |
| 2.4% | 195.0ms | 1,065,663 |  0.2µs | `pre_order`                          | `./blib2to3/pytree.py:314`         |
| 2.3% | 184.6ms |    86,695 |  2.1µs | `mark`                               | `./black/brackets.py:70`           |
| 2.2% | 176.3ms |    93,779 |  1.9µs | `generate_comments`                  | `./black/comments.py:52`           |
| 2.2% | 173.7ms |         3 | 57.9ms | `get_features_used`                  | `./black/__init__.py:1307`         |
| 2.1% | 170.2ms |         3 | 56.7ms | `parse_tokens`                       | `./blib2to3/pgen2/driver.py:114`   |
| 2.0% | 163.2ms |   217,805 |  0.7µs | `visit`                              | `./black/nodes.py:163`             |
| 1.9% | 150.1ms |    38,997 |  3.9µs | `update_sibling_maps`                | `./blib2to3/pytree.py:369`         |
| 1.9% | 149.2ms |   352,367 |  0.4µs | `push`                               | `./blib2to3/pgen2/parse.py:386`    |
| 1.8% | 146.5ms |   728,522 |  0.2µs | `leaves`                             | `./blib2to3/pytree.py:221`         |
| 1.5% | 121.4ms |    35,150 |  3.5µs | `__str__`                            | `./black/lines.py:490`             |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Ours

|    % |    Time |     Calls |   Mean | Function                         | Location                           |
| ---: | ------: | --------: | -----: | -------------------------------- | ---------------------------------- |
| 7.0% | 560.7ms |    78,271 |  7.2µs | `_addtoken`                      | `./blib2to3/pgen2/parse.py:290`    |
| 5.1% | 406.7ms | 1,302,758 |  0.3µs | `_stringify_ast`                 | `./black/parsing.py:174`           |
| 4.7% | 371.0ms |   172,187 |  2.2µs | `visit_default`                  | `./black/linegen.py:134`           |
| 3.2% | 257.4ms |   352,370 |  0.7µs | `pop`                            | `./blib2to3/pgen2/parse.py:398`    |
| 3.0% | 242.2ms | 1,107,184 |  0.2µs | `_stringify_ast_with_new_parent` | `./black/parsing.py:166`           |
| 3.0% | 236.2ms |    96,059 |  2.5µs | `append`                         | `./black/lines.py:63`              |
| 2.7% | 219.2ms |    87,191 |  2.5µs | `generate_tokens`                | `./blib2to3/pgen2/tokenize.py:565` |
| 2.7% | 218.4ms |    45,774 |  4.8µs | `__init__`                       | `./blib2to3/pytree.py:248`         |
| 2.5% | 198.2ms |   430,641 |  0.5µs | `convert`                        | `./blib2to3/pytree.py:486`         |
| 2.4% | 195.0ms | 1,065,663 |  0.2µs | `pre_order`                      | `./blib2to3/pytree.py:314`         |
| 2.3% | 184.6ms |    86,695 |  2.1µs | `mark`                           | `./black/brackets.py:70`           |
| 2.2% | 176.3ms |    93,779 |  1.9µs | `generate_comments`              | `./black/comments.py:52`           |
| 2.2% | 173.7ms |         3 | 57.9ms | `get_features_used`              | `./black/__init__.py:1307`         |
| 2.1% | 170.2ms |         3 | 56.7ms | `parse_tokens`                   | `./blib2to3/pgen2/driver.py:114`   |
| 2.0% | 163.2ms |   217,805 |  0.7µs | `visit`                          | `./black/nodes.py:163`             |
| 1.9% | 150.1ms |    38,997 |  3.9µs | `update_sibling_maps`            | `./blib2to3/pytree.py:369`         |
| 1.9% | 149.2ms |   352,367 |  0.4µs | `push`                           | `./blib2to3/pgen2/parse.py:386`    |
| 1.8% | 146.5ms |   728,522 |  0.2µs | `leaves`                         | `./blib2to3/pytree.py:221`         |
| 1.5% | 121.4ms |    35,150 |  3.5µs | `__str__`                        | `./black/lines.py:490`             |
| 1.3% | 107.1ms |   381,743 |  0.3µs | `changed`                        | `./blib2to3/pytree.py:171`         |

##### Native

|    % |    Time |     Calls |  Mean | Function                                               | Location    |
| ---: | ------: | --------: | ----: | ------------------------------------------------------ | ----------- |
| 4.2% | 336.5ms |        90 | 3.7ms | `<built-in method builtins.compile>`                   | `<unknown>` |
| 1.3% | 104.6ms |    85,029 | 1.2µs | `<method 'match' of 're.Pattern' objects>`             | `<unknown>` |
| 1.1% |  90.9ms | 1,017,900 | 0.1µs | `<method 'append' of 'list' objects>`                  | `<unknown>` |
| 1.1% |  90.7ms |   779,749 | 0.1µs | `<built-in method builtins.isinstance>`                | `<unknown>` |
| 0.9% |  71.0ms |   864,480 | 0.1µs | `<built-in method builtins.len>`                       | `<unknown>` |
| 0.7% |  57.0ms |   216,378 | 0.3µs | `<built-in method builtins.getattr>`                   | `<unknown>` |
| 0.6% |  46.6ms |   404,386 | 0.1µs | `<method 'pop' of 'list' objects>`                     | `<unknown>` |
| 0.5% |  41.5ms |   148,065 | 0.3µs | `<built-in method __new__ of type object at 0x942fc8>` | `<unknown>` |
| 0.5% |  40.1ms |   407,837 | 0.1µs | `<built-in method builtins.id>`                        | `<unknown>` |
| 0.4% |  34.3ms |     6,490 | 5.3µs | `<method 'join' of 'str' objects>`                     | `<unknown>` |
| 0.3% |  27.4ms |   124,424 | 0.2µs | `<built-in method builtins.next>`                      | `<unknown>` |
| 0.3% |  22.3ms |    15,540 | 1.4µs | `<built-in method builtins.any>`                       | `<unknown>` |
| 0.2% |  18.5ms |   152,573 | 0.1µs | `<method 'startswith' of 'str' objects>`               | `<unknown>` |
| 0.2% |  18.5ms |   105,517 | 0.2µs | `<method 'count' of 'str' objects>`                    | `<unknown>` |
| 0.2% |  16.8ms |   168,131 | 0.1µs | `<method 'get' of 'dict' objects>`                     | `<unknown>` |
| 0.2% |  13.9ms |   109,698 | 0.1µs | `<method 'strip' of 'str' objects>`                    | `<unknown>` |
| 0.2% |  13.5ms |    89,561 | 0.2µs | `<method 'endswith' of 'str' objects>`                 | `<unknown>` |
| 0.2% |  13.0ms |     8,993 | 1.4µs | `<method 'sub' of 're.Pattern' objects>`               | `<unknown>` |
| 0.1% |  10.7ms |    47,890 | 0.2µs | `<built-in method builtins.sorted>`                    | `<unknown>` |
| 0.1% |   9.4ms |    45,953 | 0.2µs | `<method 'add' of 'set' objects>`                      | `<unknown>` |

##### Standard library

|     % |   Time |  Calls |  Mean | Function            | Location                                       |
| ----: | -----: | -----: | ----: | ------------------- | ---------------------------------------------- |
|  0.3% | 23.6ms | 78,274 | 0.3µs | `debug`             | `/usr/lib/python3.11/logging/__init__.py:1467` |
|  0.2% | 12.4ms | 78,274 | 0.2µs | `isEnabledFor`      | `/usr/lib/python3.11/logging/__init__.py:1734` |
|  0.1% | 11.6ms | 38,142 | 0.3µs | `__hash__`          | `/usr/lib/python3.11/enum.py:1229`             |
|  0.1% |  7.2ms | 78,353 | 0.1µs | `cast`              | `/usr/lib/python3.11/typing.py:2214`           |
|  0.1% |  5.8ms |  8,982 | 0.7µs | `_subx`             | `/usr/lib/python3.11/re/__init__.py:315`       |
|  0.1% |  5.8ms |    613 | 9.5µs | `_parse`            | `/usr/lib/python3.11/re/_parser.py:507`        |
| <0.1% |  2.8ms |    955 | 2.9µs | `_compile`          | `/usr/lib/python3.11/re/_compiler.py:37`       |
| <0.1% |  2.0ms |  8,371 | 0.2µs | `get`               | `/usr/lib/python3.11/re/_parser.py:252`        |
| <0.1% |  2.0ms |  9,614 | 0.2µs | `__next`            | `/usr/lib/python3.11/re/_parser.py:231`        |
| <0.1% |  2.0ms |  4,278 | 0.5µs | `inner`             | `/usr/lib/python3.11/typing.py:338`            |
| <0.1% |  2.0ms |  2,475 | 0.8µs | `_compile`          | `/usr/lib/python3.11/re/__init__.py:272`       |
| <0.1% |  1.9ms |    283 | 6.8µs | `find_spec`         | `<frozen importlib._bootstrap_external>:1604`  |
| <0.1% |  1.6ms |  6,257 | 0.3µs | `__getitem__`       | `/usr/lib/python3.11/re/_parser.py:162`        |
| <0.1% |  1.4ms |    182 | 7.4µs | `release`           | `<frozen importlib._bootstrap>:125`            |
| <0.1% |  1.2ms |    321 | 3.8µs | `_optimize_charset` | `/usr/lib/python3.11/re/_compiler.py:241`      |
| <0.1% |  1.2ms |  1,087 | 1.1µs | `getwidth`          | `/usr/lib/python3.11/re/_parser.py:172`        |
| <0.1% |  1.1ms |  1,242 | 0.9µs | `__getitem__`       | `/usr/lib/python3.11/typing.py:467`            |
| <0.1% |  1.1ms |    123 | 8.7µs | `replace`           | `/usr/lib/python3.11/dataclasses.py:1443`      |
| <0.1% |  1.1ms |    663 | 1.6µs | `search`            | `/usr/lib/python3.11/re/__init__.py:173`       |
| <0.1% |  1.0ms |    358 | 2.7µs | `_parse_sub`        | `/usr/lib/python3.11/re/_parser.py:447`        |

### Total time

Functions with the most time spent within the function and its callees, counting recursive calls once. Means divide by every call, including recursive ones.

|      % |  Time |   Calls |   Mean | Function                          | Location                                                    |
| -----: | ----: | ------: | -----: | --------------------------------- | ----------------------------------------------------------- |
| 100.6% | 8.02s |     214 | 37.5ms | `<built-in method builtins.exec>` | `<unknown>`                                                 |
| 100.6% | 8.02s |       1 |  8.02s | `<module>`                        | `<string>:1`                                                |
| 100.6% | 8.02s |       1 |  8.02s | `run_module`                      | `<frozen runpy>:201`                                        |
|  98.3% | 7.84s |       1 |  7.84s | `_run_code`                       | `<frozen runpy>:65`                                         |
|  98.3% | 7.84s |       1 |  7.84s | `<module>`                        | `./black/__main__.py:1`                                     |
|  98.3% | 7.84s |       1 |  7.84s | `patched_main`                    | `./black/__init__.py:1594`                                  |
|  98.3% | 7.84s |       1 |  7.84s | `__call__`                        | `/venv/lib/python3.11/site-packages/click/core.py:1651`     |
|  98.3% | 7.84s |       1 |  7.84s | `main`                            | `/venv/lib/python3.11/site-packages/click/core.py:1483`     |
|  98.3% | 7.84s |       1 |  7.84s | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py:1400`     |
|  98.3% | 7.84s |       1 |  7.84s | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py:861`      |
|  98.3% | 7.84s |       1 |  7.84s | `new_func`                        | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |
|  98.3% | 7.84s |       1 |  7.84s | `main`                            | `./black/__init__.py:244`                                   |
|  98.2% | 7.83s |       1 |  7.83s | `reformat_one`                    | `./black/__init__.py:860`                                   |
|  98.2% | 7.83s |       1 |  7.83s | `format_file_in_place`            | `./black/__init__.py:917`                                   |
|  98.2% | 7.83s |       1 |  7.83s | `format_file_contents`            | `./black/__init__.py:1054`                                  |
|  84.5% | 6.74s |       3 |  2.25s | `_format_str_once`                | `./black/__init__.py:1236`                                  |
|  56.6% | 4.51s |       1 |  4.51s | `format_str`                      | `./black/__init__.py:1189`                                  |
|  41.6% | 3.32s |       1 |  3.32s | `check_stability_and_equivalence` | `./black/__init__.py:1037`                                  |
|  34.1% | 2.72s | 217,805 | 12.5µs | `visit`                           | `./black/nodes.py:163`                                      |
|  34.0% | 2.71s | 172,187 | 15.8µs | `visit_default`                   | `./black/linegen.py:134`                                    |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Ours

|      % |  Time |   Calls |    Mean | Function                          | Location                         |
| -----: | ----: | ------: | ------: | --------------------------------- | -------------------------------- |
| 100.6% | 8.02s |       1 |   8.02s | `<module>`                        | `<string>:1`                     |
|  98.3% | 7.84s |       1 |   7.84s | `<module>`                        | `./black/__main__.py:1`          |
|  98.3% | 7.84s |       1 |   7.84s | `patched_main`                    | `./black/__init__.py:1594`       |
|  98.3% | 7.84s |       1 |   7.84s | `main`                            | `./black/__init__.py:244`        |
|  98.2% | 7.83s |       1 |   7.83s | `reformat_one`                    | `./black/__init__.py:860`        |
|  98.2% | 7.83s |       1 |   7.83s | `format_file_in_place`            | `./black/__init__.py:917`        |
|  98.2% | 7.83s |       1 |   7.83s | `format_file_contents`            | `./black/__init__.py:1054`       |
|  84.5% | 6.74s |       3 |   2.25s | `_format_str_once`                | `./black/__init__.py:1236`       |
|  56.6% | 4.51s |       1 |   4.51s | `format_str`                      | `./black/__init__.py:1189`       |
|  41.6% | 3.32s |       1 |   3.32s | `check_stability_and_equivalence` | `./black/__init__.py:1037`       |
|  34.1% | 2.72s | 217,805 |  12.5µs | `visit`                           | `./black/nodes.py:163`           |
|  34.0% | 2.71s | 172,187 |  15.8µs | `visit_default`                   | `./black/linegen.py:134`         |
|  34.0% | 2.71s | 170,201 |  15.9µs | `visit_default`                   | `./black/nodes.py:187`           |
|  33.3% | 2.66s |  26,757 |   0.1ms | `visit_stmt`                      | `./black/linegen.py:199`         |
|  32.8% | 2.62s |  30,966 |   0.1ms | `visit_suite`                     | `./black/linegen.py:288`         |
|  32.5% | 2.59s |  10,968 |   0.2ms | `visit_funcdef`                   | `./black/linegen.py:254`         |
|  31.9% | 2.54s |       3 | 846.7ms | `lib2to3_parse`                   | `./black/parsing.py:55`          |
|  31.8% | 2.54s |       3 | 846.6ms | `parse_string`                    | `./blib2to3/pgen2/driver.py:198` |
|  31.8% | 2.54s |       3 | 846.4ms | `parse_tokens`                    | `./blib2to3/pgen2/driver.py:114` |
|  28.1% | 2.24s |       1 |   2.24s | `assert_stable`                   | `./black/__init__.py:1557`       |

##### Native

|      % |    Time |     Calls |   Mean | Function                                               | Location    |
| -----: | ------: | --------: | -----: | ------------------------------------------------------ | ----------- |
| 100.6% |   8.02s |       214 | 37.5ms | `<built-in method builtins.exec>`                      | `<unknown>` |
|   9.9% | 792.9ms |     6,490 |  0.1ms | `<method 'join' of 'str' objects>`                     | `<unknown>` |
|   6.5% | 517.1ms |   124,424 |  4.2µs | `<built-in method builtins.next>`                      | `<unknown>` |
|   4.2% | 336.6ms |        90 |  3.7ms | `<built-in method builtins.compile>`                   | `<unknown>` |
|   2.3% | 186.3ms |        24 |  7.8ms | `<built-in method builtins.__import__>`                | `<unknown>` |
|   1.3% | 104.6ms |    85,029 |  1.2µs | `<method 'match' of 're.Pattern' objects>`             | `<unknown>` |
|   1.2% |  97.7ms |    12,288 |  7.9µs | `<method 'extend' of 'list' objects>`                  | `<unknown>` |
|   1.1% |  91.4ms |   779,749 |  0.1µs | `<built-in method builtins.isinstance>`                | `<unknown>` |
|   1.1% |  90.9ms | 1,017,900 |  0.1µs | `<method 'append' of 'list' objects>`                  | `<unknown>` |
|   1.1% |  84.2ms |    15,540 |  5.4µs | `<built-in method builtins.any>`                       | `<unknown>` |
|   0.9% |  71.3ms |   864,480 |  0.1µs | `<built-in method builtins.len>`                       | `<unknown>` |
|   0.7% |  57.0ms |   216,378 |  0.3µs | `<built-in method builtins.getattr>`                   | `<unknown>` |
|   0.6% |  46.6ms |   404,386 |  0.1µs | `<method 'pop' of 'list' objects>`                     | `<unknown>` |
|   0.5% |  42.3ms |   148,065 |  0.3µs | `<built-in method __new__ of type object at 0x942fc8>` | `<unknown>` |
|   0.5% |  40.1ms |   407,837 |  0.1µs | `<built-in method builtins.id>`                        | `<unknown>` |
|   0.2% |  19.5ms |       320 |  0.1ms | `<built-in method builtins.__build_class__>`           | `<unknown>` |
|   0.2% |  19.1ms |     8,993 |  2.1µs | `<method 'sub' of 're.Pattern' objects>`               | `<unknown>` |
|   0.2% |  18.5ms |   152,573 |  0.1µs | `<method 'startswith' of 'str' objects>`               | `<unknown>` |
|   0.2% |  18.5ms |   105,517 |  0.2µs | `<method 'count' of 'str' objects>`                    | `<unknown>` |
|   0.2% |  16.8ms |   168,131 |  0.1µs | `<method 'get' of 'dict' objects>`                     | `<unknown>` |

##### Standard library

|      % |    Time |  Calls |    Mean | Function                    | Location                                       |
| -----: | ------: | -----: | ------: | --------------------------- | ---------------------------------------------- |
| 100.6% |   8.02s |      1 |   8.02s | `run_module`                | `<frozen runpy>:201`                           |
|  98.3% |   7.84s |      1 |   7.84s | `_run_code`                 | `<frozen runpy>:65`                            |
|   3.6% | 288.0ms |      2 | 144.0ms | `parse`                     | `/usr/lib/python3.11/ast.py:33`                |
|   2.3% | 186.7ms |      2 |  93.3ms | `_get_module_details`       | `<frozen runpy>:105`                           |
|   2.3% | 186.3ms |    164 |   1.1ms | `_find_and_load`            | `<frozen importlib._bootstrap>:1167`           |
|   2.3% | 186.3ms |    164 |   1.1ms | `_find_and_load_unlocked`   | `<frozen importlib._bootstrap>:1122`           |
|   2.3% | 186.2ms |    144 |   1.3ms | `_load_unlocked`            | `<frozen importlib._bootstrap>:666`            |
|   2.3% | 186.2ms |    124 |   1.5ms | `exec_module`               | `<frozen importlib._bootstrap_external>:934`   |
|   2.3% | 185.7ms |    365 |   0.5ms | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233`            |
|   0.8% |  65.3ms |    125 |   0.5ms | `get_code`                  | `<frozen importlib._bootstrap_external>:1007`  |
|   0.6% |  48.2ms |     32 |   1.5ms | `source_to_code`            | `<frozen importlib._bootstrap_external>:999`   |
|   0.5% |  36.0ms | 78,274 |   0.5µs | `debug`                     | `/usr/lib/python3.11/logging/__init__.py:1467` |
|   0.4% |  29.8ms |     44 |   0.7ms | `_handle_fromlist`          | `<frozen importlib._bootstrap>:1209`           |
|   0.4% |  28.7ms |  2,475 |  11.6µs | `_compile`                  | `/usr/lib/python3.11/re/__init__.py:272`       |
|   0.3% |  25.5ms |     60 |   0.4ms | `compile`                   | `/usr/lib/python3.11/re/_compiler.py:738`      |
|   0.3% |  25.3ms |     56 |   0.5ms | `compile`                   | `/usr/lib/python3.11/re/__init__.py:225`       |
|   0.2% |  17.0ms |     60 |   0.3ms | `parse`                     | `/usr/lib/python3.11/re/_parser.py:970`        |
|   0.2% |  16.7ms |    358 |  46.7µs | `_parse_sub`                | `/usr/lib/python3.11/re/_parser.py:447`        |
|   0.2% |  16.5ms |    613 |  26.9µs | `_parse`                    | `/usr/lib/python3.11/re/_parser.py:507`        |
|   0.2% |  16.2ms | 38,142 |   0.4µs | `__hash__`                  | `/usr/lib/python3.11/enum.py:1229`             |

#### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise.

##### `<built-in method builtins.exec>` (`<unknown>`)

|     % |    Time | Calls | Caller                      | Location                                 |
| ----: | ------: | ----: | --------------------------- | ---------------------------------------- |
| 97.7% |   7.84s |     1 | `_run_code`                 | `<frozen runpy>:65`                      |
|  2.2% | 180.0ms |   124 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233`      |
|  0.1% |   4.2ms |    87 | `_create_fn`                | `/usr/lib/python3.11/dataclasses.py:413` |
| <0.1% |   0.6ms |     1 | `exec_module`               | `<frozen importlib._bootstrap>:977`      |

##### `<module>` (`<string>:1`)

|      % |  Time | Calls | Caller                            | Location    |
| -----: | ----: | ----: | --------------------------------- | ----------- |
| 100.0% | 8.02s |     1 | `<built-in method builtins.exec>` | `<unknown>` |

##### `run_module` (`<frozen runpy>:201`)

|      % |  Time | Calls | Caller     | Location     |
| -----: | ----: | ----: | ---------- | ------------ |
| 100.0% | 8.02s |     1 | `<module>` | `<string>:1` |

##### `_run_code` (`<frozen runpy>:65`)

|      % |  Time | Calls | Caller       | Location             |
| -----: | ----: | ----: | ------------ | -------------------- |
| 100.0% | 7.84s |     1 | `run_module` | `<frozen runpy>:201` |

##### `<module>` (`./black/__main__.py:1`)

|      % |  Time | Calls | Caller                            | Location    |
| -----: | ----: | ----: | --------------------------------- | ----------- |
| 100.0% | 7.84s |     1 | `<built-in method builtins.exec>` | `<unknown>` |

##### `patched_main` (`./black/__init__.py:1594`)

|      % |  Time | Calls | Caller     | Location                |
| -----: | ----: | ----: | ---------- | ----------------------- |
| 100.0% | 7.84s |     1 | `<module>` | `./black/__main__.py:1` |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py:1651`)

|      % |  Time | Calls | Caller         | Location                   |
| -----: | ----: | ----: | -------------- | -------------------------- |
| 100.0% | 7.84s |     1 | `patched_main` | `./black/__init__.py:1594` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py:1483`)

|      % |  Time | Calls | Caller     | Location                                                |
| -----: | ----: | ----: | ---------- | ------------------------------------------------------- |
| 100.0% | 7.84s |     1 | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py:1651` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:1400`)

|      % |  Time | Calls | Caller | Location                                                |
| -----: | ----: | ----: | ------ | ------------------------------------------------------- |
| 100.0% | 7.84s |     1 | `main` | `/venv/lib/python3.11/site-packages/click/core.py:1483` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:861`)

|      % |  Time | Calls | Caller   | Location                                                |
| -----: | ----: | ----: | -------- | ------------------------------------------------------- |
| 100.0% | 7.84s |     1 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py:1400` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`)

|      % |  Time | Calls | Caller   | Location                                               |
| -----: | ----: | ----: | -------- | ------------------------------------------------------ |
| 100.0% | 7.84s |     1 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py:861` |

##### `main` (`./black/__init__.py:244`)

|      % |  Time | Calls | Caller     | Location                                                    |
| -----: | ----: | ----: | ---------- | ----------------------------------------------------------- |
| 100.0% | 7.84s |     1 | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |

##### `reformat_one` (`./black/__init__.py:860`)

|      % |  Time | Calls | Caller | Location                  |
| -----: | ----: | ----: | ------ | ------------------------- |
| 100.0% | 7.83s |     1 | `main` | `./black/__init__.py:244` |

##### `format_file_in_place` (`./black/__init__.py:917`)

|      % |  Time | Calls | Caller         | Location                  |
| -----: | ----: | ----: | -------------- | ------------------------- |
| 100.0% | 7.83s |     1 | `reformat_one` | `./black/__init__.py:860` |

##### `format_file_contents` (`./black/__init__.py:1054`)

|      % |  Time | Calls | Caller                 | Location                  |
| -----: | ----: | ----: | ---------------------- | ------------------------- |
| 100.0% | 7.83s |     1 | `format_file_in_place` | `./black/__init__.py:917` |

##### `_format_str_once` (`./black/__init__.py:1236`)

|     % |  Time | Calls | Caller          | Location                   |
| ----: | ----: | ----: | --------------- | -------------------------- |
| 66.9% | 4.51s |     2 | `format_str`    | `./black/__init__.py:1189` |
| 33.1% | 2.23s |     1 | `assert_stable` | `./black/__init__.py:1557` |

##### `format_str` (`./black/__init__.py:1189`)

|      % |  Time | Calls | Caller                 | Location                   |
| -----: | ----: | ----: | ---------------------- | -------------------------- |
| 100.0% | 4.51s |     1 | `format_file_contents` | `./black/__init__.py:1054` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1037`)

|      % |  Time | Calls | Caller                 | Location                   |
| -----: | ----: | ----: | ---------------------- | -------------------------- |
| 100.0% | 3.32s |     1 | `format_file_contents` | `./black/__init__.py:1054` |

##### `visit` (`./black/nodes.py:163`)

|      % |   Time |   Calls | Caller             | Location                   |
| -----: | -----: | ------: | ------------------ | -------------------------- |
| 100.0% |  2.72s |  10,764 | `_format_str_once` | `./black/__init__.py:1236` |
|  99.6% |  2.71s | 151,865 | `visit_default`    | `./black/nodes.py:187`     |
|  97.0% |  2.64s |  41,331 | `visit_stmt`       | `./black/linegen.py:199`   |
|  95.3% |  2.59s |  13,746 | `visit_funcdef`    | `./black/linegen.py:254`   |
|   1.0% | 26.8ms |      99 | `visit_decorators` | `./black/linegen.py:335`   |

##### `visit_default` (`./black/linegen.py:134`)

|      % |   Time |   Calls | Caller              | Location                 |
| -----: | -----: | ------: | ------------------- | ------------------------ |
| 100.0% |  2.71s | 116,687 | `visit`             | `./black/nodes.py:163`   |
|  96.3% |  2.61s |  30,966 | `visit_suite`       | `./black/linegen.py:288` |
|  60.6% |  1.64s |   6,903 | `visit_simple_stmt` | `./black/linegen.py:295` |
|  37.5% |  1.02s |   6,534 | `visit_power`       | `./black/linegen.py:341` |
|   1.5% | 41.8ms |   2,205 | `visit_STRING`      | `./black/linegen.py:413` |

##### `visit_default` (`./black/nodes.py:187`)

|      % |  Time |   Calls | Caller          | Location                 |
| -----: | ----: | ------: | --------------- | ------------------------ |
| 100.0% | 2.71s | 170,201 | `visit_default` | `./black/linegen.py:134` |

##### `visit_stmt` (`./black/linegen.py:199`)

|      % |  Time |  Calls | Caller  | Location               |
| -----: | ----: | -----: | ------- | ---------------------- |
| 100.0% | 2.66s | 26,757 | `visit` | `./black/nodes.py:163` |

##### `visit_suite` (`./black/linegen.py:288`)

|      % |  Time |  Calls | Caller  | Location               |
| -----: | ----: | -----: | ------- | ---------------------- |
| 100.0% | 2.62s | 30,966 | `visit` | `./black/nodes.py:163` |

##### `visit_funcdef` (`./black/linegen.py:254`)

|      % |  Time |  Calls | Caller  | Location               |
| -----: | ----: | -----: | ------- | ---------------------- |
| 100.0% | 2.59s | 10,968 | `visit` | `./black/nodes.py:163` |

##### `lib2to3_parse` (`./black/parsing.py:55`)

|      % |  Time | Calls | Caller             | Location                   |
| -----: | ----: | ----: | ------------------ | -------------------------- |
| 100.0% | 2.54s |     3 | `_format_str_once` | `./black/__init__.py:1236` |

##### `parse_string` (`./blib2to3/pgen2/driver.py:198`)

|      % |  Time | Calls | Caller          | Location                |
| -----: | ----: | ----: | --------------- | ----------------------- |
| 100.0% | 2.54s |     3 | `lib2to3_parse` | `./black/parsing.py:55` |

##### `parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

|      % |  Time | Calls | Caller         | Location                         |
| -----: | ----: | ----: | -------------- | -------------------------------- |
| 100.0% | 2.54s |     3 | `parse_string` | `./blib2to3/pgen2/driver.py:198` |

##### `assert_stable` (`./black/__init__.py:1557`)

|      % |  Time | Calls | Caller                            | Location                   |
| -----: | ----: | ----: | --------------------------------- | -------------------------- |
| 100.0% | 2.24s |     1 | `check_stability_and_equivalence` | `./black/__init__.py:1037` |

##### `<method 'join' of 'str' objects>` (`<unknown>`)

|     % |    Time | Calls | Caller                      | Location                                     |
| ----: | ------: | ----: | --------------------------- | -------------------------------------------- |
| 99.7% | 790.9ms |     2 | `assert_equivalent`         | `./black/__init__.py:1524`                   |
|  0.1% |   0.7ms |     3 | `_format_str_once`          | `./black/__init__.py:1236`                   |
|  0.1% |   0.5ms | 3,252 | `_partially_consume_prefix` | `./blib2to3/pgen2/driver.py:205`             |
| <0.1% |   0.3ms |   444 | `_normalize`                | `./black/parsing.py:151`                     |
| <0.1% |   0.3ms | 1,541 | `_path_join`                | `<frozen importlib._bootstrap_external>:126` |

##### `<built-in method builtins.next>` (`<unknown>`)

|     % |    Time |  Calls | Caller                              | Location                        |
| ----: | ------: | -----: | ----------------------------------- | ------------------------------- |
| 87.9% | 454.7ms | 85,169 | `__next__`                          | `./blib2to3/pgen2/driver.py:80` |
|  8.3% |  42.8ms | 10,179 | `_hugging_power_ops_line_to_string` | `./black/linegen.py:590`        |
|  2.9% |  15.0ms |  2,017 | `gettoken`                          | `./blib2to3/pgen2/pgen.py:357`  |
|  0.6% |   3.1ms | 24,389 | `__str__`                           | `./black/lines.py:490`          |
|  0.2% |   1.0ms |  1,516 | `contains_unsplittable_type_ignore` | `./black/lines.py:312`          |

##### `<built-in method builtins.compile>` (`<unknown>`)

|     % |    Time | Calls | Caller                      | Location                            |
| ----: | ------: | ----: | --------------------------- | ----------------------------------- |
| 85.6% | 288.0ms |     2 | `parse`                     | `/usr/lib/python3.11/ast.py:33`     |
| 14.3% |  48.1ms |    32 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233` |
|  0.1% |   0.5ms |    56 | `__init__`                  | `/usr/lib/python3.11/typing.py:818` |

##### `parse` (`/usr/lib/python3.11/ast.py:33`)

|      % |    Time | Calls | Caller                  | Location                 |
| -----: | ------: | ----: | ----------------------- | ------------------------ |
| 100.0% | 288.0ms |     2 | `_parse_single_version` | `./black/parsing.py:117` |

##### `_get_module_details` (`<frozen runpy>:105`)

|      % |    Time | Calls | Caller                | Location             |
| -----: | ------: | ----: | --------------------- | -------------------- |
| 100.0% | 186.7ms |     1 | `run_module`          | `<frozen runpy>:201` |
|  99.9% | 186.5ms |     1 | `_get_module_details` | `<frozen runpy>:105` |

##### `<built-in method builtins.__import__>` (`<unknown>`)

|      % |    Time | Calls | Caller                      | Location                            |
| -----: | ------: | ----: | --------------------------- | ----------------------------------- |
| 100.0% | 186.3ms |     1 | `_get_module_details`       | `<frozen runpy>:105`                |
|  18.4% |  34.3ms |    22 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233` |
|  <0.1% |   2.3µs |     1 | `find_spec`                 | `<frozen importlib.util>:73`        |

##### `_find_and_load` (`<frozen importlib._bootstrap>:1167`)

|      % |    Time | Calls | Caller                                  | Location                       |
| -----: | ------: | ----: | --------------------------------------- | ------------------------------ |
| 100.0% | 186.3ms |    23 | `<built-in method builtins.__import__>` | `<unknown>`                    |
|  95.7% | 178.3ms |    15 | `<module>`                              | `./black/__init__.py:1`        |
|  46.1% |  85.9ms |     1 | `<module>`                              | `./black/comments.py:1`        |
|  10.2% |  18.9ms |     3 | `<module>`                              | `./black/files.py:1`           |
|   8.4% |  15.7ms |     3 | `<module>`                              | `./blib2to3/pgen2/driver.py:1` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>:1122`)

|      % |    Time | Calls | Caller           | Location                             |
| -----: | ------: | ----: | ---------------- | ------------------------------------ |
| 100.0% | 186.3ms |   164 | `_find_and_load` | `<frozen importlib._bootstrap>:1167` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>:666`)

|      % |    Time | Calls | Caller                    | Location                             |
| -----: | ------: | ----: | ------------------------- | ------------------------------------ |
| 100.0% | 186.2ms |   144 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>:1122` |

##### `exec_module` (`<frozen importlib._bootstrap_external>:934`)

|      % |    Time | Calls | Caller           | Location                            |
| -----: | ------: | ----: | ---------------- | ----------------------------------- |
| 100.0% | 186.2ms |   124 | `_load_unlocked` | `<frozen importlib._bootstrap>:666` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`)

|     % |    Time | Calls | Caller                    | Location                                      |
| ----: | ------: | ----: | ------------------------- | --------------------------------------------- |
| 96.9% | 180.0ms |   124 | `exec_module`             | `<frozen importlib._bootstrap_external>:934`  |
| 25.9% |  48.2ms |    32 | `source_to_code`          | `<frozen importlib._bootstrap_external>:999`  |
| 16.0% |  29.8ms |    10 | `_handle_fromlist`        | `<frozen importlib._bootstrap>:1209`          |
|  3.1% |   5.8ms |    12 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>:1122`          |
|  0.6% |   1.2ms |     5 | `create_module`           | `<frozen importlib._bootstrap_external>:1231` |

##### `<method 'match' of 're.Pattern' objects>` (`<unknown>`)

|     % |    Time |  Calls | Caller                    | Location                                 |
| ----: | ------: | -----: | ------------------------- | ---------------------------------------- |
| 96.5% | 100.9ms | 80,767 | `generate_tokens`         | `./blib2to3/pgen2/tokenize.py:565`       |
|  3.1% |   3.2ms |  2,832 | `normalize_string_prefix` | `./black/strings.py:143`                 |
|  0.4% |   0.4ms |  1,390 | `match`                   | `/usr/lib/python3.11/re/__init__.py:163` |
| <0.1% |  23.8µs |     36 | `_is_type`                | `/usr/lib/python3.11/dataclasses.py:664` |
| <0.1% |   4.3µs |      1 | `_sys_version`            | `/usr/lib/python3.11/platform.py:1002`   |

##### `<method 'extend' of 'list' objects>` (`<unknown>`)

|     % |   Time |  Calls | Caller             | Location                                      |
| ----: | -----: | -----: | ------------------ | --------------------------------------------- |
| 98.9% | 96.6ms |  1,359 | `run_transformer`  | `./black/linegen.py:1755`                     |
|  1.1% |  1.0ms | 10,761 | `_format_str_once` | `./black/__init__.py:1236`                    |
| <0.1% | 48.0µs |     48 | `__init__`         | `<frozen importlib._bootstrap_external>:1559` |
| <0.1% |  8.6µs |     49 | `_compile_charset` | `/usr/lib/python3.11/re/_compiler.py:214`     |
| <0.1% |  3.7µs |     28 | `_compile_info`    | `/usr/lib/python3.11/re/_compiler.py:509`     |

##### `<built-in method builtins.isinstance>` (`<unknown>`)

|     % |   Time |   Calls | Caller                       | Location                  |
| ----: | -----: | ------: | ---------------------------- | ------------------------- |
| 48.2% | 44.1ms | 311,486 | `_stringify_ast`             | `./black/parsing.py:174`  |
| 15.4% | 14.1ms | 130,280 | `visit_default`              | `./black/nodes.py:187`    |
| 12.6% | 11.6ms | 130,280 | `visit_default`              | `./black/linegen.py:134`  |
| 12.4% | 11.3ms | 108,028 | `normalize_invisible_parens` | `./black/linegen.py:1328` |
|  2.8% |  2.5ms |  27,576 | `preceding_leaf`             | `./black/nodes.py:441`    |

##### `<method 'append' of 'list' objects>` (`<unknown>`)

|     % |   Time |   Calls | Caller                           | Location                        |
| ----: | -----: | ------: | -------------------------------- | ------------------------------- |
| 35.2% | 32.0ms | 352,367 | `push`                           | `./blib2to3/pgen2/parse.py:386` |
| 30.6% | 27.8ms | 352,367 | `pop`                            | `./blib2to3/pgen2/parse.py:398` |
| 10.7% |  9.7ms |  95,945 | `append`                         | `./black/lines.py:63`           |
|  7.0% |  6.4ms |  78,271 | `shift`                          | `./blib2to3/pgen2/parse.py:373` |
|  5.9% |  5.4ms |  46,466 | `_stringify_ast_with_new_parent` | `./black/parsing.py:166`        |

##### `<built-in method builtins.any>` (`<unknown>`)

|     % |   Time | Calls | Caller                       | Location                           |
| ----: | -----: | ----: | ---------------------------- | ---------------------------------- |
| 75.4% | 63.6ms | 3,611 | `is_fstring_start`           | `./blib2to3/pgen2/tokenize.py:470` |
| 10.2% |  8.6ms | 8,226 | `get_features_used`          | `./black/__init__.py:1307`         |
|  5.7% |  4.8ms | 1,239 | `is_complex_subscript`       | `./black/lines.py:441`             |
|  5.1% |  4.3ms |   123 | `contains_multiline_strings` | `./black/lines.py:345`             |
|  3.1% |  2.6ms | 2,016 | `_contains_fmt_skip_comment` | `./black/comments.py:393`          |

##### `<built-in method builtins.len>` (`<unknown>`)

|     % |   Time |   Calls | Caller            | Location                           |
| ----: | -----: | ------: | ----------------- | ---------------------------------- |
| 38.7% | 27.6ms | 352,370 | `convert`         | `./blib2to3/pytree.py:486`         |
| 21.5% | 15.3ms | 196,978 | `_stringify_ast`  | `./black/parsing.py:174`           |
| 17.7% | 12.6ms | 156,542 | `addtoken`        | `./blib2to3/pgen2/parse.py:242`    |
|  4.4% |  3.1ms |  25,945 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:565` |
|  3.5% |  2.5ms |  27,347 | `is_comment`      | `./black/lines.py:124`             |

##### `get_code` (`<frozen importlib._bootstrap_external>:1007`)

|     % |   Time | Calls | Caller                | Location                                     |
| ----: | -----: | ----: | --------------------- | -------------------------------------------- |
| 99.8% | 65.2ms |   124 | `exec_module`         | `<frozen importlib._bootstrap_external>:934` |
|  0.2% |  0.1ms |     1 | `_get_module_details` | `<frozen runpy>:105`                         |

##### `<built-in method builtins.getattr>` (`<unknown>`)

|     % |   Time |   Calls | Caller               | Location                                  |
| ----: | -----: | ------: | -------------------- | ----------------------------------------- |
| 73.5% | 41.9ms | 137,531 | `visit`              | `./black/nodes.py:163`                    |
| 24.7% | 14.1ms |  74,728 | `_stringify_ast`     | `./black/parsing.py:174`                  |
|  0.7% |  0.4ms |     834 | `_init_module_attrs` | `<frozen importlib._bootstrap>:493`       |
|  0.3% |  0.2ms |   1,353 | `replace`            | `/usr/lib/python3.11/dataclasses.py:1443` |
|  0.1% |  0.1ms |     427 | `update_wrapper`     | `/usr/lib/python3.11/functools.py:35`     |

##### `source_to_code` (`<frozen importlib._bootstrap_external>:999`)

|      % |   Time | Calls | Caller     | Location                                      |
| -----: | -----: | ----: | ---------- | --------------------------------------------- |
| 100.0% | 48.2ms |    32 | `get_code` | `<frozen importlib._bootstrap_external>:1007` |

##### `<method 'pop' of 'list' objects>` (`<unknown>`)

|     % |   Time |   Calls | Caller                           | Location                           |
| ----: | -----: | ------: | -------------------------------- | ---------------------------------- |
| 59.9% | 27.9ms | 352,370 | `pop`                            | `./blib2to3/pgen2/parse.py:398`    |
| 37.9% | 17.7ms |  46,466 | `_stringify_ast_with_new_parent` | `./black/parsing.py:166`           |
|  0.9% |  0.4ms |   3,252 | `parse_tokens`                   | `./blib2to3/pgen2/driver.py:114`   |
|  0.8% |  0.4ms |     768 | `_maybe_empty_lines`             | `./black/lines.py:610`             |
|  0.3% |  0.2ms |   1,350 | `generate_tokens`                | `./blib2to3/pgen2/tokenize.py:565` |

##### `<built-in method __new__ of type object at 0x942fc8>` (`<unknown>`)

|     % |   Time |   Calls | Caller         | Location                             |
| ----: | -----: | ------: | -------------- | ------------------------------------ |
| 96.7% | 40.9ms | 147,879 | `__new__`      | `./blib2to3/pytree.py:81`            |
|  1.7% |  0.7ms |      10 | `__new__`      | `/usr/lib/python3.11/enum.py:488`    |
|  1.3% |  0.6ms |      40 | `__new__`      | `<frozen abc>:105`                   |
|  0.2% |  0.1ms |       9 | `__new__`      | `/usr/lib/python3.11/typing.py:2891` |
| <0.1% | 11.0µs |      64 | `__set_name__` | `/usr/lib/python3.11/enum.py:237`    |

##### `<built-in method builtins.id>` (`<unknown>`)

|     % |   Time |   Calls | Caller                                 | Location                   |
| ----: | -----: | ------: | -------------------------------------- | -------------------------- |
| 67.5% | 27.1ms | 276,439 | `update_sibling_maps`                  | `./blib2to3/pytree.py:369` |
| 18.2% |  7.3ms |  79,881 | `prev_sibling`                         | `./blib2to3/pytree.py:207` |
|  5.3% |  2.1ms |  15,647 | `contains_uncollapsable_type_comments` | `./black/lines.py:276`     |
|  4.3% |  1.7ms |  17,766 | `comments_after`                       | `./black/lines.py:429`     |
|  1.8% |  0.7ms |   7,037 | `bracket_split_build_line`             | `./black/linegen.py:1082`  |

##### `debug` (`/usr/lib/python3.11/logging/__init__.py:1467`)

|      % |   Time |  Calls | Caller         | Location                         |
| -----: | -----: | -----: | -------------- | -------------------------------- |
| 100.0% | 36.0ms | 78,274 | `parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>:1209`)

|     % |   Time | Calls | Caller     | Location                                                             |
| ----: | -----: | ----: | ---------- | -------------------------------------------------------------------- |
| 76.5% | 22.8ms |     2 | `<module>` | `./black/nodes.py:1`                                                 |
| 73.3% | 21.9ms |     1 | `<module>` | `./blib2to3/pygram.py:1`                                             |
| 14.7% |  4.4ms |     3 | `<module>` | `/venv/lib/python3.11/site-packages/click/core.py:1`                 |
| 14.0% |  4.2ms |     2 | `<module>` | `./blib2to3/pgen2/driver.py:1`                                       |
|  4.5% |  1.3ms |     2 | `<module>` | `/venv/lib/python3.11/site-packages/pathspec/patterns/__init__.py:1` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py:272`)

|     % |   Time | Calls | Caller    | Location                                 |
| ----: | -----: | ----: | --------- | ---------------------------------------- |
| 88.3% | 25.3ms |    56 | `compile` | `/usr/lib/python3.11/re/__init__.py:225` |
|  4.9% |  1.4ms |   663 | `search`  | `/usr/lib/python3.11/re/__init__.py:173` |
|  3.6% |  1.0ms | 1,390 | `match`   | `/usr/lib/python3.11/re/__init__.py:163` |
|  1.5% |  0.4ms |   356 | `split`   | `/usr/lib/python3.11/re/__init__.py:198` |
|  1.4% |  0.4ms |     3 | `findall` | `/usr/lib/python3.11/re/__init__.py:208` |

##### `compile` (`/usr/lib/python3.11/re/_compiler.py:738`)

|      % |   Time | Calls | Caller     | Location                                 |
| -----: | -----: | ----: | ---------- | ---------------------------------------- |
| 100.0% | 25.5ms |    60 | `_compile` | `/usr/lib/python3.11/re/__init__.py:272` |

##### `compile` (`/usr/lib/python3.11/re/__init__.py:225`)

|     % |  Time | Calls | Caller      | Location                                                         |
| ----: | ----: | ----: | ----------- | ---------------------------------------------------------------- |
| 29.1% | 7.4ms |    14 | `<module>`  | `./blib2to3/pgen2/tokenize.py:1`                                 |
| 20.1% | 5.1ms |     1 | `Specifier` | `/venv/lib/python3.11/site-packages/packaging/specifiers.py:236` |
|  9.6% | 2.4ms |     9 | `<module>`  | `/usr/lib/python3.11/platform.py:1`                              |
|  7.6% | 1.9ms |     3 | `<module>`  | `/usr/lib/python3.11/tomllib/_re.py:1`                           |
|  6.9% | 1.7ms |     1 | `Version`   | `/venv/lib/python3.11/site-packages/packaging/version.py:355`    |

##### `<built-in method builtins.__build_class__>` (`<unknown>`)

|     % |  Time | Calls | Caller     | Location                                                       |
| ----: | ----: | ----: | ---------- | -------------------------------------------------------------- |
| 26.9% | 5.2ms |     4 | `<module>` | `/venv/lib/python3.11/site-packages/packaging/specifiers.py:1` |
| 10.7% | 2.1ms |     4 | `<module>` | `/venv/lib/python3.11/site-packages/packaging/version.py:1`    |
|  7.3% | 1.4ms |    18 | `<module>` | `/usr/lib/python3.11/logging/__init__.py:1`                    |
|  6.2% | 1.2ms |    27 | `<module>` | `/venv/lib/python3.11/site-packages/click/types.py:1`          |
|  4.8% | 0.9ms |    16 | `<module>` | `/usr/lib/python3.11/ipaddress.py:1`                           |

##### `<method 'sub' of 're.Pattern' objects>` (`<unknown>`)

|     % |   Time | Calls | Caller       | Location                                                  |
| ----: | -----: | ----: | ------------ | --------------------------------------------------------- |
| 99.7% | 19.1ms | 8,982 | `sub_twice`  | `./black/strings.py:28`                                   |
|  0.2% | 45.9µs |     7 | `sub`        | `/usr/lib/python3.11/re/__init__.py:178`                  |
|  0.1% |  9.8µs |     4 | `strip_ansi` | `/venv/lib/python3.11/site-packages/click/_compat.py:491` |

##### `<method 'startswith' of 'str' objects>` (`<unknown>`)

|     % |   Time |   Calls | Caller                      | Location                             |
| ----: | -----: | ------: | --------------------------- | ------------------------------------ |
| 83.5% | 15.5ms | 144,374 | `<genexpr>`                 | `./blib2to3/pgen2/tokenize.py:471`   |
| 12.2% |  2.3ms |   3,942 | `normalize_numeric_literal` | `./black/numerics.py:45`             |
|  1.3% |  0.2ms |     666 | `_is_triple_quoted_string`  | `./black/lines.py:202`               |
|  1.3% |  0.2ms |   1,787 | `_is_dunder`                | `/usr/lib/python3.11/typing.py:1226` |
|  1.1% |  0.2ms |   1,283 | `list_comments`             | `./black/comments.py:79`             |

##### `<method 'count' of 'str' objects>` (`<unknown>`)

|     % |   Time |  Calls | Caller                      | Location                  |
| ----: | -----: | -----: | --------------------------- | ------------------------- |
| 88.2% | 16.3ms | 91,762 | `normalize_trailing_prefix` | `./black/comments.py:127` |
|  9.3% |  1.7ms | 10,761 | `_maybe_empty_lines`        | `./black/lines.py:610`    |
|  2.5% |  0.5ms |  2,994 | `normalize_string_quotes`   | `./black/strings.py:169`  |

##### `parse` (`/usr/lib/python3.11/re/_parser.py:970`)

|      % |   Time | Calls | Caller    | Location                                  |
| -----: | -----: | ----: | --------- | ----------------------------------------- |
| 100.0% | 17.0ms |    60 | `compile` | `/usr/lib/python3.11/re/_compiler.py:738` |

##### `<method 'get' of 'dict' objects>` (`<unknown>`)

|     % |  Time |  Calls | Caller            | Location                           |
| ----: | ----: | -----: | ----------------- | ---------------------------------- |
| 43.2% | 7.3ms | 67,692 | `get_open_lsqb`   | `./black/brackets.py:213`          |
| 40.9% | 6.9ms | 71,731 | `classify`        | `./blib2to3/pgen2/parse.py:336`    |
|  8.9% | 1.5ms | 17,766 | `comments_after`  | `./black/lines.py:429`             |
|  2.5% | 0.4ms |  4,380 | `delimiter_split` | `./black/linegen.py:1203`          |
|  1.5% | 0.3ms |  1,808 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:565` |

##### `_parse_sub` (`/usr/lib/python3.11/re/_parser.py:447`)

|      % |   Time | Calls | Caller   | Location                                |
| -----: | -----: | ----: | -------- | --------------------------------------- |
| 100.0% | 16.7ms |    60 | `parse`  | `/usr/lib/python3.11/re/_parser.py:970` |
|  82.3% | 13.7ms |   298 | `_parse` | `/usr/lib/python3.11/re/_parser.py:507` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py:507`)

|      % |   Time | Calls | Caller       | Location                                |
| -----: | -----: | ----: | ------------ | --------------------------------------- |
| 100.0% | 16.5ms |   613 | `_parse_sub` | `/usr/lib/python3.11/re/_parser.py:447` |

##### `__hash__` (`/usr/lib/python3.11/enum.py:1229`)

|     % |   Time |  Calls | Caller                                  | Location                  |
| ----: | -----: | -----: | --------------------------------------- | ------------------------- |
| 97.4% | 15.8ms | 37,060 | `__contains__`                          | `./black/mode.py:244`     |
|  1.0% |  0.2ms |    456 | `run_transformer`                       | `./black/linegen.py:1755` |
|  0.9% |  0.1ms |    318 | `_maybe_split_omitting_optional_parens` | `./black/linegen.py:932`  |
|  0.2% | 35.3µs |    108 | `<genexpr>`                             | `./black/mode.py:189`     |
|  0.2% | 31.7µs |    121 | `<module>`                              | `./black/mode.py:1`       |

#### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise.

##### `<built-in method builtins.exec>` (`<unknown>`)

|      % |    Time | Calls | Callee     | Location                |
| -----: | ------: | ----: | ---------- | ----------------------- |
| 100.0% |   8.02s |     1 | `<module>` | `<string>:1`            |
|  97.7% |   7.84s |     1 | `<module>` | `./black/__main__.py:1` |
|   2.2% | 180.0ms |     1 | `<module>` | `./black/__init__.py:1` |
|   1.1% |  86.4ms |     1 | `<module>` | `./black/comments.py:1` |
|   1.0% |  82.3ms |     1 | `<module>` | `./black/nodes.py:1`    |

##### `<module>` (`<string>:1`)

|      % |  Time | Calls | Callee       | Location             |
| -----: | ----: | ----: | ------------ | -------------------- |
| 100.0% | 8.02s |     1 | `run_module` | `<frozen runpy>:201` |

##### `run_module` (`<frozen runpy>:201`)

|     % |    Time | Calls | Callee                | Location             |
| ----: | ------: | ----: | --------------------- | -------------------- |
| 97.7% |   7.84s |     1 | `_run_code`           | `<frozen runpy>:65`  |
|  2.3% | 186.7ms |     1 | `_get_module_details` | `<frozen runpy>:105` |

##### `_run_code` (`<frozen runpy>:65`)

|      % |  Time | Calls | Callee                                | Location                            |
| -----: | ----: | ----: | ------------------------------------- | ----------------------------------- |
| 100.0% | 7.84s |     1 | `<built-in method builtins.exec>`     | `<unknown>`                         |
|  <0.1% | 8.0µs |     1 | `cached`                              | `<frozen importlib._bootstrap>:392` |
|  <0.1% | 0.6µs |     1 | `parent`                              | `<frozen importlib._bootstrap>:405` |
|  <0.1% | 0.6µs |     1 | `<method 'update' of 'dict' objects>` | `<unknown>`                         |

##### `<module>` (`./black/__main__.py:1`)

|      % |  Time | Calls | Callee             | Location                             |
| -----: | ----: | ----: | ------------------ | ------------------------------------ |
| 100.0% | 7.84s |     1 | `patched_main`     | `./black/__init__.py:1594`           |
|  <0.1% | 0.9µs |     1 | `_handle_fromlist` | `<frozen importlib._bootstrap>:1209` |

##### `patched_main` (`./black/__init__.py:1594`)

|      % |  Time | Calls | Callee                               | Location                                                |
| -----: | ----: | ----: | ------------------------------------ | ------------------------------------------------------- |
| 100.0% | 7.84s |     1 | `__call__`                           | `/venv/lib/python3.11/site-packages/click/core.py:1651` |
|  <0.1% | 1.6µs |     1 | `<built-in method builtins.getattr>` | `<unknown>`                                             |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py:1651`)

|      % |  Time | Calls | Callee | Location                                                |
| -----: | ----: | ----: | ------ | ------------------------------------------------------- |
| 100.0% | 7.84s |     1 | `main` | `/venv/lib/python3.11/site-packages/click/core.py:1483` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py:1483`)

|      % |  Time | Calls | Callee                   | Location                                                |
| -----: | ----: | ----: | ------------------------ | ------------------------------------------------------- |
| 100.0% | 7.84s |     1 | `invoke`                 | `/venv/lib/python3.11/site-packages/click/core.py:1400` |
|  <0.1% | 1.6ms |     1 | `make_context`           | `/venv/lib/python3.11/site-packages/click/core.py:1330` |
|  <0.1% | 6.6µs |     1 | `_main_shell_completion` | `/venv/lib/python3.11/site-packages/click/core.py:1619` |
|  <0.1% | 6.0µs |     1 | `_detect_program_name`   | `/venv/lib/python3.11/site-packages/click/utils.py:550` |
|  <0.1% | 3.8µs |     1 | `__exit__`               | `/venv/lib/python3.11/site-packages/click/core.py:558`  |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:1400`)

|      % |  Time | Calls | Callee   | Location                                               |
| -----: | ----: | ----: | -------- | ------------------------------------------------------ |
| 100.0% | 7.84s |     1 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py:861` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:861`)

|      % |  Time | Calls | Callee      | Location                                                    |
| -----: | ----: | ----: | ----------- | ----------------------------------------------------------- |
| 100.0% | 7.84s |     1 | `new_func`  | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |
|  <0.1% | 6.3µs |     1 | `__exit__`  | `/usr/lib/python3.11/contextlib.py:141`                     |
|  <0.1% | 2.3µs |     1 | `__exit__`  | `/venv/lib/python3.11/site-packages/click/core.py:558`      |
|  <0.1% | 1.1µs |     1 | `helper`    | `/usr/lib/python3.11/contextlib.py:287`                     |
|  <0.1% | 1.0µs |     1 | `__enter__` | `/venv/lib/python3.11/site-packages/click/core.py:553`      |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`)

|      % |  Time | Calls | Callee                | Location                                                 |
| -----: | ----: | ----: | --------------------- | -------------------------------------------------------- |
| 100.0% | 7.84s |     1 | `main`                | `./black/__init__.py:244`                                |
|  <0.1% | 0.8µs |     1 | `get_current_context` | `/venv/lib/python3.11/site-packages/click/globals.py:20` |

##### `main` (`./black/__init__.py:244`)

|      % |   Time | Calls | Callee         | Location                                               |
| -----: | -----: | ----: | -------------- | ------------------------------------------------------ |
| 100.0% |  7.83s |     1 | `reformat_one` | `./black/__init__.py:860`                              |
|  <0.1% |  0.8ms |     1 | `get_sources`  | `./black/__init__.py:724`                              |
|  <0.1% | 30.8µs |     2 | `out`          | `./black/output.py:33`                                 |
|  <0.1% | 17.6µs |     1 | `exit`         | `/venv/lib/python3.11/site-packages/click/core.py:823` |
|  <0.1% | 11.3µs |     1 | `__str__`      | `./black/report.py:80`                                 |

##### `reformat_one` (`./black/__init__.py:860`)

|      % |   Time | Calls | Callee                 | Location                  |
| -----: | -----: | ----: | ---------------------- | ------------------------- |
| 100.0% |  7.83s |     1 | `format_file_in_place` | `./black/__init__.py:917` |
|  <0.1% |  0.5ms |     1 | `write`                | `./black/cache.py:132`    |
|  <0.1% |  0.1ms |     1 | `done`                 | `./black/report.py:36`    |
|  <0.1% | 35.6µs |     1 | `is_changed`           | `./black/cache.py:101`    |
|  <0.1% | 32.3µs |     1 | `read`                 | `./black/cache.py:60`     |

##### `format_file_in_place` (`./black/__init__.py:917`)

|      % |  Time | Calls | Callee                                            | Location                   |
| -----: | ----: | ----: | ------------------------------------------------- | -------------------------- |
| 100.0% | 7.83s |     1 | `format_file_contents`                            | `./black/__init__.py:1054` |
|  <0.1% | 0.3ms |     2 | `<built-in method io.open>`                       | `<unknown>`                |
|  <0.1% | 0.1ms |     1 | `<method 'write' of '_io.TextIOWrapper' objects>` | `<unknown>`                |
|  <0.1% | 0.1ms |     1 | `<method 'read' of '_io.BufferedReader' objects>` | `<unknown>`                |
|  <0.1% | 0.1ms |     1 | `decode_bytes`                                    | `./black/__init__.py:1290` |

##### `format_file_contents` (`./black/__init__.py:1054`)

|     % |  Time | Calls | Callee                            | Location                   |
| ----: | ----: | ----: | --------------------------------- | -------------------------- |
| 57.6% | 4.51s |     1 | `format_str`                      | `./black/__init__.py:1189` |
| 42.4% | 3.32s |     1 | `check_stability_and_equivalence` | `./black/__init__.py:1037` |

##### `_format_str_once` (`./black/__init__.py:1236`)

|     % |    Time |  Calls | Callee                   | Location                   |
| ----: | ------: | -----: | ------------------------ | -------------------------- |
| 40.3% |   2.72s | 10,764 | `visit`                  | `./black/nodes.py:163`     |
| 37.7% |   2.54s |      3 | `lib2to3_parse`          | `./black/parsing.py:55`    |
|  7.7% | 517.2ms | 22,425 | `transform_line`         | `./black/linegen.py:601`   |
|  6.0% | 404.5ms |      3 | `detect_target_versions` | `./black/__init__.py:1464` |
|  3.1% | 209.6ms |      3 | `normalize_fmt_off`      | `./black/comments.py:168`  |

##### `format_str` (`./black/__init__.py:1189`)

|     % |  Time | Calls | Callee             | Location                   |
| ----: | ----: | ----: | ------------------ | -------------------------- |
| 99.9% | 4.51s |     2 | `_format_str_once` | `./black/__init__.py:1236` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1037`)

|     % |  Time | Calls | Callee              | Location                   |
| ----: | ----: | ----: | ------------------- | -------------------------- |
| 67.4% | 2.24s |     1 | `assert_stable`     | `./black/__init__.py:1557` |
| 32.5% | 1.08s |     1 | `assert_equivalent` | `./black/__init__.py:1524` |

##### `visit` (`./black/nodes.py:163`)

|     % |  Time |   Calls | Callee              | Location                 |
| ----: | ----: | ------: | ------------------- | ------------------------ |
| 99.9% | 2.71s | 116,687 | `visit_default`     | `./black/linegen.py:134` |
| 97.9% | 2.66s |  26,757 | `visit_stmt`        | `./black/linegen.py:199` |
| 96.3% | 2.62s |  30,966 | `visit_suite`       | `./black/linegen.py:288` |
| 95.5% | 2.59s |  10,968 | `visit_funcdef`     | `./black/linegen.py:254` |
| 62.1% | 1.69s |   8,622 | `visit_simple_stmt` | `./black/linegen.py:295` |

##### `visit_default` (`./black/linegen.py:134`)

|     % |    Time |   Calls | Callee              | Location                   |
| ----: | ------: | ------: | ------------------- | -------------------------- |
| 99.9% |   2.71s | 170,201 | `visit_default`     | `./black/nodes.py:187`     |
| 37.6% |   1.02s |  78,425 | `append`            | `./black/lines.py:63`      |
| 16.2% | 439.9ms |  93,779 | `generate_comments` | `./black/comments.py:52`   |
|  0.9% |  23.4ms |  51,737 | `prefix`            | `./blib2to3/pytree.py:480` |
|  0.7% |  17.7ms |  91,763 | `any_open_brackets` | `./black/brackets.py:137`  |

##### `visit_default` (`./black/nodes.py:187`)

|     % |   Time |   Calls | Callee                                  | Location               |
| ----: | -----: | ------: | --------------------------------------- | ---------------------- |
| 99.9% |  2.71s | 151,865 | `visit`                                 | `./black/nodes.py:163` |
|  0.5% | 14.1ms | 130,280 | `<built-in method builtins.isinstance>` | `<unknown>`            |

##### `visit_stmt` (`./black/linegen.py:199`)

|     % |    Time |  Calls | Callee                       | Location                  |
| ----: | ------: | -----: | ---------------------------- | ------------------------- |
| 99.1% |   2.64s | 41,331 | `visit`                      | `./black/nodes.py:163`    |
|  8.1% | 215.1ms |  6,531 | `normalize_invisible_parens` | `./black/linegen.py:1328` |
|  0.2% |   6.6ms |  5,160 | `line`                       | `./black/linegen.py:109`  |
|  0.2% |   4.6ms | 22,011 | `is_name_token`              | `./black/nodes.py:979`    |

##### `visit_suite` (`./black/linegen.py:288`)

|     % |  Time |  Calls | Callee          | Location                 |
| ----: | ----: | -----: | --------------- | ------------------------ |
| 99.9% | 2.61s | 30,966 | `visit_default` | `./black/linegen.py:134` |
|  0.2% | 5.7ms |  3,252 | `is_stub_suite` | `./black/nodes.py:801`   |

##### `visit_funcdef` (`./black/linegen.py:254`)

|     % |  Time |  Calls | Callee  | Location                 |
| ----: | ----: | -----: | ------- | ------------------------ |
| 99.8% | 2.59s | 13,746 | `visit` | `./black/nodes.py:163`   |
| <0.1% | 0.6ms |    777 | `line`  | `./black/linegen.py:109` |

##### `lib2to3_parse` (`./black/parsing.py:55`)

|      % |  Time | Calls | Callee                                  | Location                         |
| -----: | ----: | ----: | --------------------------------------- | -------------------------------- |
| 100.0% | 2.54s |     3 | `parse_string`                          | `./blib2to3/pgen2/driver.py:198` |
|  <0.1% | 0.1ms |     3 | `__init__`                              | `./blib2to3/pgen2/driver.py:108` |
|  <0.1% | 7.7µs |     3 | `get_grammars`                          | `./black/parsing.py:24`          |
|  <0.1% | 5.3µs |     3 | `<method 'endswith' of 'str' objects>`  | `<unknown>`                      |
|  <0.1% | 4.6µs |     3 | `<built-in method builtins.isinstance>` | `<unknown>`                      |

##### `parse_string` (`./blib2to3/pgen2/driver.py:198`)

|      % |  Time | Calls | Callee         | Location                         |
| -----: | ----: | ----: | -------------- | -------------------------------- |
| 100.0% | 2.54s |     3 | `parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

|     % |    Time |  Calls | Callee                                 | Location                                       |
| ----: | ------: | -----: | -------------------------------------- | ---------------------------------------------- |
| 71.6% |   1.82s | 78,271 | `addtoken`                             | `./blib2to3/pgen2/parse.py:242`                |
| 19.2% | 487.4ms | 85,169 | `__next__`                             | `./blib2to3/pgen2/driver.py:80`                |
|  1.4% |  36.0ms | 78,274 | `debug`                                | `/usr/lib/python3.11/logging/__init__.py:1467` |
|  0.5% |  12.6ms | 85,166 | `<method 'endswith' of 'str' objects>` | `<unknown>`                                    |
|  0.3% |   7.7ms |  3,252 | `_partially_consume_prefix`            | `./blib2to3/pgen2/driver.py:205`               |

##### `assert_stable` (`./black/__init__.py:1557`)

|     % |  Time | Calls | Callee             | Location                   |
| ----: | ----: | ----: | ------------------ | -------------------------- |
| 99.9% | 2.23s |     1 | `_format_str_once` | `./black/__init__.py:1236` |

##### `<method 'join' of 'str' objects>` (`<unknown>`)

|     % |    Time |   Calls | Callee           | Location                                          |
| ----: | ------: | ------: | ---------------- | ------------------------------------------------- |
| 95.7% | 758.8ms | 195,574 | `_stringify_ast` | `./black/parsing.py:174`                          |
| <0.1% |   0.1ms |     321 | `<genexpr>`      | `/usr/lib/python3.11/dataclasses.py:425`          |
| <0.1% |  14.1µs |      32 | `<genexpr>`      | `/usr/lib/python3.11/dataclasses.py:603`          |
| <0.1% |  10.5µs |      53 | `<genexpr>`      | `/usr/lib/python3.11/collections/__init__.py:422` |
| <0.1% |   6.5µs |       3 | `__str__`        | `./blib2to3/pytree.py:287`                        |

##### `<built-in method builtins.next>` (`<unknown>`)

|     % |    Time |  Calls | Callee            | Location                           |
| ----: | ------: | -----: | ----------------- | ---------------------------------- |
| 87.0% | 449.8ms | 87,186 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:565` |
|  7.6% |  39.1ms | 10,179 | `hug_power_op`    | `./black/trans.py:85`              |
|  0.1% |   0.3ms |    758 | `<genexpr>`       | `./black/lines.py:329`             |
|  0.1% |   0.3ms |    758 | `<genexpr>`       | `./black/lines.py:331`             |
| <0.1% |   0.2ms |    330 | `<genexpr>`       | `./black/brackets.py:364`          |

##### `<built-in method builtins.compile>` (`<unknown>`)

|     % |  Time | Calls | Callee           | Location                             |
| ----: | ----: | ----: | ---------------- | ------------------------------------ |
| <0.1% | 0.1ms |     1 | `_find_and_load` | `<frozen importlib._bootstrap>:1167` |

##### `parse` (`/usr/lib/python3.11/ast.py:33`)

|      % |    Time | Calls | Callee                                  | Location    |
| -----: | ------: | ----: | --------------------------------------- | ----------- |
| 100.0% | 288.0ms |     2 | `<built-in method builtins.compile>`    | `<unknown>` |
|  <0.1% |   0.2µs |     2 | `<built-in method builtins.isinstance>` | `<unknown>` |

##### `_get_module_details` (`<frozen runpy>:105`)

|     % |    Time | Calls | Callee                                   | Location                                      |
| ----: | ------: | ----: | ---------------------------------------- | --------------------------------------------- |
| 99.9% | 186.5ms |     1 | `_get_module_details`                    | `<frozen runpy>:105`                          |
| 99.8% | 186.3ms |     1 | `<built-in method builtins.__import__>`  | `<unknown>`                                   |
|  0.1% |   0.2ms |     2 | `find_spec`                              | `<frozen importlib.util>:73`                  |
|  0.1% |   0.1ms |     1 | `get_code`                               | `<frozen importlib._bootstrap_external>:1007` |
| <0.1% |   0.6µs |     2 | `<method 'startswith' of 'str' objects>` | `<unknown>`                                   |

##### `<built-in method builtins.__import__>` (`<unknown>`)

|      % |    Time | Calls | Callee                | Location                             |
| -----: | ------: | ----: | --------------------- | ------------------------------------ |
| 100.0% | 186.3ms |    23 | `_find_and_load`      | `<frozen importlib._bootstrap>:1167` |
|  <0.1% |   0.1ms |    11 | `_lock_unlock_module` | `<frozen importlib._bootstrap>:216`  |
|  <0.1% |   1.0µs |     1 | `_handle_fromlist`    | `<frozen importlib._bootstrap>:1209` |

##### `_find_and_load` (`<frozen importlib._bootstrap>:1167`)

|      % |    Time | Calls | Callee                    | Location                             |
| -----: | ------: | ----: | ------------------------- | ------------------------------------ |
| 100.0% | 186.3ms |   164 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>:1122` |
|   0.8% |   1.5ms |   164 | `__exit__`                | `<frozen importlib._bootstrap>:173`  |
|   0.5% |   1.0ms |   164 | `__enter__`               | `<frozen importlib._bootstrap>:169`  |
|   0.1% |   0.2ms |   162 | `cb`                      | `<frozen importlib._bootstrap>:198`  |
|  <0.1% |  37.1µs |   164 | `__init__`                | `<frozen importlib._bootstrap>:165`  |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>:1122`)

|      % |    Time | Calls | Callee                                   | Location                             |
| -----: | ------: | ----: | ---------------------------------------- | ------------------------------------ |
| 100.0% | 186.2ms |   144 | `_load_unlocked`                         | `<frozen importlib._bootstrap>:666`  |
|   5.1% |   9.4ms |   160 | `_find_spec`                             | `<frozen importlib._bootstrap>:1056` |
|   3.1% |   5.8ms |    12 | `_call_with_frames_removed`              | `<frozen importlib._bootstrap>:233`  |
|  <0.1% |   0.1ms |    85 | `<built-in method builtins.setattr>`     | `<unknown>`                          |
|  <0.1% |  43.6µs |   249 | `<method 'rpartition' of 'str' objects>` | `<unknown>`                          |

##### `_load_unlocked` (`<frozen importlib._bootstrap>:666`)

|      % |    Time | Calls | Callee             | Location                                      |
| -----: | ------: | ----: | ------------------ | --------------------------------------------- |
| 100.0% | 186.2ms |   124 | `exec_module`      | `<frozen importlib._bootstrap_external>:934`  |
|   2.1% |   3.8ms |   144 | `module_from_spec` | `<frozen importlib._bootstrap>:566`           |
|   0.6% |   1.0ms |     5 | `exec_module`      | `<frozen importlib._bootstrap_external>:1239` |
|   0.3% |   0.6ms |     1 | `exec_module`      | `<frozen importlib._bootstrap>:977`           |
|   0.1% |   0.1ms |    14 | `exec_module`      | `<frozen importlib._bootstrap>:780`           |

##### `exec_module` (`<frozen importlib._bootstrap_external>:934`)

|     % |    Time | Calls | Callee                      | Location                                      |
| ----: | ------: | ----: | --------------------------- | --------------------------------------------- |
| 96.7% | 180.0ms |   124 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233`           |
| 35.0% |  65.2ms |   124 | `get_code`                  | `<frozen importlib._bootstrap_external>:1007` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`)

|     % |    Time | Calls | Callee                                  | Location    |
| ----: | ------: | ----: | --------------------------------------- | ----------- |
| 96.9% | 180.0ms |   124 | `<built-in method builtins.exec>`       | `<unknown>` |
| 25.9% |  48.1ms |    32 | `<built-in method builtins.compile>`    | `<unknown>` |
| 18.5% |  34.3ms |    22 | `<built-in method builtins.__import__>` | `<unknown>` |
|  0.6% |   1.1ms |     5 | `<built-in method _imp.create_dynamic>` | `<unknown>` |
|  0.6% |   1.0ms |     5 | `<built-in method _imp.exec_dynamic>`   | `<unknown>` |

##### `<method 'extend' of 'list' objects>` (`<unknown>`)

|     % |   Time | Calls | Callee           | Location                                      |
| ----: | -----: | ----: | ---------------- | --------------------------------------------- |
| 98.2% | 95.9ms | 3,345 | `transform_line` | `./black/linegen.py:601`                      |
| <0.1% | 18.6µs |   128 | `<genexpr>`      | `<frozen importlib._bootstrap_external>:1565` |

##### `<built-in method builtins.isinstance>` (`<unknown>`)

|    % |  Time | Calls | Callee              | Location           |
| ---: | ----: | ----: | ------------------- | ------------------ |
| 0.7% | 0.7ms |    41 | `__instancecheck__` | `<frozen abc>:117` |

##### `<built-in method builtins.any>` (`<unknown>`)

|     % |   Time |   Calls | Callee      | Location                           |
| ----: | -----: | ------: | ----------- | ---------------------------------- |
| 58.4% | 49.2ms | 147,982 | `<genexpr>` | `./blib2to3/pgen2/tokenize.py:471` |
|  5.2% |  4.4ms |  28,083 | `<genexpr>` | `./black/__init__.py:1424`         |
|  4.6% |  3.9ms |   2,842 | `<genexpr>` | `./black/lines.py:346`             |
|  3.2% |  2.7ms |   3,165 | `<genexpr>` | `./black/lines.py:456`             |
|  1.7% |  1.5ms |   8,103 | `<genexpr>` | `./black/comments.py:415`          |

##### `<built-in method builtins.len>` (`<unknown>`)

|     % |  Time | Calls | Callee    | Location                                |
| ----: | ----: | ----: | --------- | --------------------------------------- |
|  0.5% | 0.3ms | 1,096 | `__len__` | `/usr/lib/python3.11/re/_parser.py:158` |
| <0.1% | 3.1µs |     8 | `__len__` | `/usr/lib/python3.11/pathlib.py:435`    |

##### `get_code` (`<frozen importlib._bootstrap_external>:1007`)

|     % |   Time | Calls | Callee                   | Location                                      |
| ----: | -----: | ----: | ------------------------ | --------------------------------------------- |
| 73.8% | 48.2ms |    32 | `source_to_code`         | `<frozen importlib._bootstrap_external>:999`  |
|  9.7% |  6.3ms |    93 | `_compile_bytecode`      | `<frozen importlib._bootstrap_external>:727`  |
|  5.5% |  3.6ms |    32 | `_cache_bytecode`        | `<frozen importlib._bootstrap_external>:1151` |
|  5.0% |  3.3ms |   157 | `get_data`               | `<frozen importlib._bootstrap_external>:1127` |
|  2.6% |  1.7ms |    32 | `_code_to_timestamp_pyc` | `<frozen importlib._bootstrap_external>:740`  |

##### `<built-in method builtins.getattr>` (`<unknown>`)

|     % |   Time | Calls | Callee        | Location                             |
| ----: | -----: | ----: | ------------- | ------------------------------------ |
|  0.1% | 36.6µs |    18 | `__getattr__` | `/usr/lib/python3.11/enum.py:775`    |
| <0.1% | 17.3µs |    18 | `__getattr__` | `/usr/lib/python3.11/typing.py:1267` |

##### `source_to_code` (`<frozen importlib._bootstrap_external>:999`)

|     % |   Time | Calls | Callee                      | Location                            |
| ----: | -----: | ----: | --------------------------- | ----------------------------------- |
| 99.9% | 48.2ms |    32 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233` |

##### `<built-in method __new__ of type object at 0x942fc8>` (`<unknown>`)

|    % |  Time | Calls | Callee              | Location                             |
| ---: | ----: | ----: | ------------------- | ------------------------------------ |
| 1.4% | 0.6ms |    64 | `__set_name__`      | `/usr/lib/python3.11/enum.py:237`    |
| 0.3% | 0.1ms |    18 | `__init_subclass__` | `/usr/lib/python3.11/typing.py:1820` |

##### `debug` (`/usr/lib/python3.11/logging/__init__.py:1467`)

|     % |   Time |  Calls | Callee         | Location                                       |
| ----: | -----: | -----: | -------------- | ---------------------------------------------- |
| 34.4% | 12.4ms | 78,274 | `isEnabledFor` | `/usr/lib/python3.11/logging/__init__.py:1734` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>:1209`)

|     % |   Time | Calls | Callee                                  | Location                            |
| ----: | -----: | ----: | --------------------------------------- | ----------------------------------- |
| 99.8% | 29.8ms |    10 | `_call_with_frames_removed`             | `<frozen importlib._bootstrap>:233` |
|  0.1% | 19.9µs |    53 | `<built-in method builtins.hasattr>`    | `<unknown>`                         |
| <0.1% |  5.7µs |    53 | `<built-in method builtins.isinstance>` | `<unknown>`                         |
| <0.1% |  5.1µs |    10 | `<method 'format' of 'str' objects>`    | `<unknown>`                         |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py:272`)

|     % |   Time | Calls | Callee                                  | Location                                  |
| ----: | -----: | ----: | --------------------------------------- | ----------------------------------------- |
| 89.0% | 25.5ms |    60 | `compile`                               | `/usr/lib/python3.11/re/_compiler.py:738` |
|  2.9% |  0.8ms | 2,535 | `<built-in method builtins.isinstance>` | `<unknown>`                               |
|  1.0% |  0.3ms |   120 | `__and__`                               | `/usr/lib/python3.11/enum.py:1504`        |
|  0.1% | 29.7µs |    60 | `isstring`                              | `/usr/lib/python3.11/re/_compiler.py:568` |
|  0.1% | 21.6µs |    23 | `__get__`                               | `/usr/lib/python3.11/enum.py:192`         |

##### `compile` (`/usr/lib/python3.11/re/_compiler.py:738`)

|     % |   Time | Calls | Callee                           | Location                                  |
| ----: | -----: | ----: | -------------------------------- | ----------------------------------------- |
| 66.8% | 17.0ms |    60 | `parse`                          | `/usr/lib/python3.11/re/_parser.py:970`   |
| 31.8% |  8.1ms |    60 | `_code`                          | `/usr/lib/python3.11/re/_compiler.py:571` |
|  0.3% |  0.1ms |    60 | `<built-in method _sre.compile>` | `<unknown>`                               |
|  0.1% | 37.5µs |   120 | `groups`                         | `/usr/lib/python3.11/re/_parser.py:79`    |
|  0.1% | 21.4µs |    60 | `isstring`                       | `/usr/lib/python3.11/re/_compiler.py:568` |

##### `compile` (`/usr/lib/python3.11/re/__init__.py:225`)

|     % |   Time | Calls | Callee     | Location                                 |
| ----: | -----: | ----: | ---------- | ---------------------------------------- |
| 99.9% | 25.3ms |    56 | `_compile` | `/usr/lib/python3.11/re/__init__.py:272` |

##### `<built-in method builtins.__build_class__>` (`<unknown>`)

|     % |  Time | Calls | Callee           | Location                                                         |
| ----: | ----: | ----: | ---------------- | ---------------------------------------------------------------- |
| 26.3% | 5.1ms |     1 | `Specifier`      | `/venv/lib/python3.11/site-packages/packaging/specifiers.py:236` |
|  9.2% | 1.8ms |     1 | `Version`        | `/venv/lib/python3.11/site-packages/packaging/version.py:355`    |
|  5.8% | 1.1ms |     9 | `__new__`        | `/usr/lib/python3.11/enum.py:488`                                |
|  4.1% | 0.8ms |    40 | `__new__`        | `<frozen abc>:105`                                               |
|  4.1% | 0.8ms |     1 | `StrFormatStyle` | `/usr/lib/python3.11/logging/__init__.py:454`                    |

##### `<method 'sub' of 're.Pattern' objects>` (`<unknown>`)

|     % |   Time | Calls | Callee   | Location                                 |
| ----: | -----: | ----: | -------- | ---------------------------------------- |
| 30.9% |  5.9ms | 8,982 | `_subx`  | `/usr/lib/python3.11/re/__init__.py:315` |
|  1.2% |  0.2ms |    60 | `filter` | `/usr/lib/python3.11/re/__init__.py:321` |
|  0.1% | 22.7µs |    15 | `repl`   | `/usr/lib/python3.11/inspect.py:1443`    |

##### `parse` (`/usr/lib/python3.11/re/_parser.py:970`)

|     % |   Time | Calls | Callee       | Location                                |
| ----: | -----: | ----: | ------------ | --------------------------------------- |
| 98.0% | 16.7ms |    60 | `_parse_sub` | `/usr/lib/python3.11/re/_parser.py:447` |
|  0.6% |  0.1ms |    60 | `__init__`   | `/usr/lib/python3.11/re/_parser.py:222` |
|  0.2% | 41.5µs |    60 | `fix_flags`  | `/usr/lib/python3.11/re/_parser.py:954` |
|  0.2% | 27.1µs |    60 | `__init__`   | `/usr/lib/python3.11/re/_parser.py:73`  |

##### `_parse_sub` (`/usr/lib/python3.11/re/_parser.py:447`)

|     % |   Time | Calls | Callee                           | Location                                |
| ----: | -----: | ----: | -------------------------------- | --------------------------------------- |
| 98.7% | 16.5ms |   613 | `_parse`                         | `/usr/lib/python3.11/re/_parser.py:507` |
|  1.1% |  0.2ms |   613 | `match`                          | `/usr/lib/python3.11/re/_parser.py:247` |
|  0.8% |  0.1ms |   358 | `tell`                           | `/usr/lib/python3.11/re/_parser.py:284` |
|  0.5% |  0.1ms |   476 | `<built-in method builtins.len>` | `<unknown>`                             |
|  0.5% |  0.1ms |   267 | `__getitem__`                    | `/usr/lib/python3.11/re/_parser.py:162` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py:507`)

|     % |   Time | Calls | Callee        | Location                                |
| ----: | -----: | ----: | ------------- | --------------------------------------- |
| 83.4% | 13.7ms |   298 | `_parse_sub`  | `/usr/lib/python3.11/re/_parser.py:447` |
| 22.3% |  3.7ms | 8,341 | `get`         | `/usr/lib/python3.11/re/_parser.py:252` |
|  7.1% |  1.2ms | 3,031 | `__getitem__` | `/usr/lib/python3.11/re/_parser.py:162` |
|  6.5% |  1.1ms |   148 | `closegroup`  | `/usr/lib/python3.11/re/_parser.py:94`  |
|  3.5% |  0.6ms | 2,274 | `match`       | `/usr/lib/python3.11/re/_parser.py:247` |

##### `__hash__` (`/usr/lib/python3.11/enum.py:1229`)

|     % |  Time |  Calls | Callee                            | Location    |
| ----: | ----: | -----: | --------------------------------- | ----------- |
| 28.7% | 4.7ms | 38,142 | `<built-in method builtins.hash>` | `<unknown>` |
