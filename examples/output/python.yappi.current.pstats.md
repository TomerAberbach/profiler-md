# Execution time profile

Spent 23.55s.

| Category         |     % |    Time |
| ---------------- | ----: | ------: |
| Ours             | 83.5% |  19.66s |
| Native           | 14.8% |   3.48s |
| Standard library |  1.7% | 403.2ms |
| Third-party      | <0.1% |   7.0ms |

Paths starting with `./` or `../` are relative to `/src/black/src/`.

## Hottest functions

### Self time

Functions with the most time spent within the function body, excluding callees.

|    % |    Time |     Calls |    Mean | Function                              | Location                           |
| ---: | ------: | --------: | ------: | ------------------------------------- | ---------------------------------- |
| 7.1% |   1.67s | 1,302,758 |   1.3µs | `_stringify_ast`                      | `./black/parsing.py:182`           |
| 4.9% |   1.15s | 1,107,184 |   1.0µs | `_stringify_ast_with_new_parent`      | `./black/parsing.py:174`           |
| 4.5% |   1.07s | 1,065,663 |   1.0µs | `Node.pre_order`                      | `./blib2to3/pytree.py:303`         |
| 4.4% |   1.04s |    78,271 |  13.3µs | `Parser._addtoken`                    | `./blib2to3/pgen2/parse.py:278`    |
| 3.5% | 816.4ms |   352,370 |   2.3µs | `Parser.pop`                          | `./blib2to3/pgen2/parse.py:386`    |
| 3.2% | 764.6ms |   728,522 |   1.0µs | `Node.leaves`                         | `./blib2to3/pytree.py:210`         |
| 3.0% | 716.5ms |   172,187 |   4.2µs | `LineGenerator.visit_default`         | `./black/linegen.py:134`           |
| 2.7% | 640.5ms |    96,059 |   6.7µs | `Line.append`                         | `./black/lines.py:52`              |
| 2.6% | 622.7ms |   430,641 |   1.4µs | `convert`                             | `./blib2to3/pytree.py:475`         |
| 2.4% | 560.3ms |    86,695 |   6.5µs | `BracketTracker.mark`                 | `./black/brackets.py:70`           |
| 2.3% | 537.0ms |   217,805 |   2.5µs | `LineGenerator.visit`                 | `./black/nodes.py:152`             |
| 2.2% | 514.5ms |    85,172 |   6.0µs | `generate_tokens`                     | `./blib2to3/pgen2/tokenize.py:554` |
| 2.1% | 484.0ms | 1,013,780 |   0.5µs | `<method 'append' of 'list' objects>` | `builtins`                         |
| 2.0% | 473.3ms |    93,779 |   5.0µs | `generate_comments`                   | `./black/comments.py:52`           |
| 1.9% | 444.3ms |   352,367 |   1.3µs | `Parser.push`                         | `./blib2to3/pgen2/parse.py:374`    |
| 1.6% | 386.2ms |   135,405 |   2.9µs | `<genexpr>`                           | `./blib2to3/pgen2/tokenize.py:460` |
| 1.6% | 384.2ms |   849,061 |   0.5µs | `len`                                 | `builtins`                         |
| 1.6% | 378.1ms |         3 | 126.0ms | `Driver.parse_tokens`                 | `./blib2to3/pgen2/driver.py:114`   |
| 1.6% | 367.3ms |   757,297 |   0.5µs | `isinstance`                          | `builtins`                         |
| 1.5% | 361.3ms |   381,743 |   0.9µs | `Leaf.changed`                        | `./blib2to3/pytree.py:160`         |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Ours

|    % |    Time |     Calls |    Mean | Function                         | Location                           |
| ---: | ------: | --------: | ------: | -------------------------------- | ---------------------------------- |
| 7.1% |   1.67s | 1,302,758 |   1.3µs | `_stringify_ast`                 | `./black/parsing.py:182`           |
| 4.9% |   1.15s | 1,107,184 |   1.0µs | `_stringify_ast_with_new_parent` | `./black/parsing.py:174`           |
| 4.5% |   1.07s | 1,065,663 |   1.0µs | `Node.pre_order`                 | `./blib2to3/pytree.py:303`         |
| 4.4% |   1.04s |    78,271 |  13.3µs | `Parser._addtoken`               | `./blib2to3/pgen2/parse.py:278`    |
| 3.5% | 816.4ms |   352,370 |   2.3µs | `Parser.pop`                     | `./blib2to3/pgen2/parse.py:386`    |
| 3.2% | 764.6ms |   728,522 |   1.0µs | `Node.leaves`                    | `./blib2to3/pytree.py:210`         |
| 3.0% | 716.5ms |   172,187 |   4.2µs | `LineGenerator.visit_default`    | `./black/linegen.py:134`           |
| 2.7% | 640.5ms |    96,059 |   6.7µs | `Line.append`                    | `./black/lines.py:52`              |
| 2.6% | 622.7ms |   430,641 |   1.4µs | `convert`                        | `./blib2to3/pytree.py:475`         |
| 2.4% | 560.3ms |    86,695 |   6.5µs | `BracketTracker.mark`            | `./black/brackets.py:70`           |
| 2.3% | 537.0ms |   217,805 |   2.5µs | `LineGenerator.visit`            | `./black/nodes.py:152`             |
| 2.2% | 514.5ms |    85,172 |   6.0µs | `generate_tokens`                | `./blib2to3/pgen2/tokenize.py:554` |
| 2.0% | 473.3ms |    93,779 |   5.0µs | `generate_comments`              | `./black/comments.py:52`           |
| 1.9% | 444.3ms |   352,367 |   1.3µs | `Parser.push`                    | `./blib2to3/pgen2/parse.py:374`    |
| 1.6% | 386.2ms |   135,405 |   2.9µs | `<genexpr>`                      | `./blib2to3/pgen2/tokenize.py:460` |
| 1.6% | 378.1ms |         3 | 126.0ms | `Driver.parse_tokens`            | `./blib2to3/pgen2/driver.py:114`   |
| 1.5% | 361.3ms |   381,743 |   0.9µs | `Leaf.changed`                   | `./blib2to3/pytree.py:160`         |
| 1.4% | 335.8ms |   170,201 |   2.0µs | `LineGenerator.visit_default`    | `./black/nodes.py:176`             |
| 1.4% | 326.9ms |    91,763 |   3.6µs | `normalize_trailing_prefix`      | `./black/comments.py:127`          |
| 1.3% | 314.1ms |   237,450 |   1.3µs | `Leaf.prefix`                    | `./blib2to3/pytree.py:469`         |

##### Native

|    % |    Time |     Calls |   Mean | Function                                               | Location   |
| ---: | ------: | --------: | -----: | ------------------------------------------------------ | ---------- |
| 2.1% | 484.0ms | 1,013,780 |  0.5µs | `<method 'append' of 'list' objects>`                  | `builtins` |
| 1.6% | 384.2ms |   849,061 |  0.5µs | `len`                                                  | `builtins` |
| 1.6% | 367.3ms |   757,297 |  0.5µs | `isinstance`                                           | `builtins` |
| 1.1% | 253.1ms |        54 |  4.7ms | `compile`                                              | `builtins` |
| 0.9% | 207.4ms |   407,805 |  0.5µs | `id`                                                   | `builtins` |
| 0.8% | 185.7ms |   404,388 |  0.5µs | `<method 'pop' of 'list' objects>`                     | `builtins` |
| 0.8% | 182.2ms |   216,172 |  0.8µs | `getattr`                                              | `builtins` |
| 0.7% | 159.5ms |    83,133 |  1.9µs | `<method 'match' of 're.Pattern' objects>`             | `builtins` |
| 0.5% | 128.1ms |     6,782 | 18.9µs | `<method 'join' of 'str' objects>`                     | `builtins` |
| 0.5% | 119.2ms |   121,647 |  1.0µs | `next`                                                 | `builtins` |
| 0.4% | 104.7ms |   148,080 |  0.7µs | `<built-in method __new__ of type object at 0x942fc8>` | `builtins` |
| 0.4% |  99.1ms |    15,240 |  6.5µs | `any`                                                  | `builtins` |
| 0.4% |  84.1ms |   165,303 |  0.5µs | `<method 'get' of 'dict' objects>`                     | `builtins` |
| 0.3% |  75.4ms |   105,517 |  0.7µs | `<method 'count' of 'str' objects>`                    | `builtins` |
| 0.3% |  68.9ms |   140,056 |  0.5µs | `<method 'startswith' of 'str' objects>`               | `builtins` |
| 0.3% |  61.7ms |   109,407 |  0.6µs | `<method 'strip' of 'str' objects>`                    | `builtins` |
| 0.2% |  49.6ms |    89,386 |  0.6µs | `<method 'endswith' of 'str' objects>`                 | `builtins` |
| 0.2% |  36.8ms |    45,951 |  0.8µs | `<method 'add' of 'set' objects>`                      | `builtins` |
| 0.1% |  32.3ms |    72,627 |  0.4µs | `<method 'span' of 're.Match' objects>`                | `builtins` |
| 0.1% |  30.3ms |    46,478 |  0.7µs | `sorted`                                               | `builtins` |

##### Standard library

|     % |   Time |  Calls |   Mean | Function                          | Location                                       |
| ----: | -----: | -----: | -----: | --------------------------------- | ---------------------------------------------- |
|  0.3% | 81.9ms | 78,274 |  1.0µs | `Logger.debug`                    | `/usr/lib/python3.11/logging/__init__.py:1467` |
|  0.2% | 50.4ms | 38,154 |  1.3µs | `Sentinel.__hash__`               | `/usr/lib/python3.11/enum.py:1229`             |
|  0.2% | 45.3ms | 78,274 |  0.6µs | `Logger.isEnabledFor`             | `/usr/lib/python3.11/logging/__init__.py:1734` |
|  0.1% | 33.5ms | 78,353 |  0.4µs | `cast`                            | `/usr/lib/python3.11/typing.py:2214`           |
|  0.1% | 16.2ms |  2,365 |  6.9µs | `_compile`                        | `/usr/lib/python3.11/re/__init__.py:272`       |
|  0.1% | 15.9ms |    616 | 25.7µs | `_parse`                          | `/usr/lib/python3.11/re/_parser.py:507`        |
|  0.1% | 12.4ms |  8,982 |  1.4µs | `_subx`                           | `/usr/lib/python3.11/re/__init__.py:315`       |
| <0.1% |  8.8ms |    962 |  9.1µs | `_compile`                        | `/usr/lib/python3.11/re/_compiler.py:37`       |
| <0.1% |  7.9ms |  8,375 |  0.9µs | `Tokenizer.get`                   | `/usr/lib/python3.11/re/_parser.py:252`        |
| <0.1% |  6.4ms |  6,306 |  1.0µs | `SubPattern.__getitem__`          | `/usr/lib/python3.11/re/_parser.py:162`        |
| <0.1% |  5.2ms |  9,619 |  0.5µs | `Tokenizer.__next`                | `/usr/lib/python3.11/re/_parser.py:231`        |
| <0.1% |  4.5ms |  3,755 |  1.2µs | `inner`                           | `/usr/lib/python3.11/typing.py:338`            |
| <0.1% |  3.9ms |    342 | 11.5µs | `FileFinder.find_spec`            | `<frozen importlib._bootstrap_external>:1604`  |
| <0.1% |  3.3ms |  1,242 |  2.7µs | `_LiteralSpecialForm.__getitem__` | `/usr/lib/python3.11/typing.py:467`            |
| <0.1% |  3.3ms |    663 |  5.0µs | `search`                          | `/usr/lib/python3.11/re/__init__.py:173`       |
| <0.1% |  3.3ms |  1,840 |  1.8µs | `<listcomp>`                      | `<frozen importlib._bootstrap_external>:128`   |
| <0.1% |  3.1ms |  1,096 |  2.8µs | `SubPattern.getwidth`             | `/usr/lib/python3.11/re/_parser.py:172`        |
| <0.1% |  2.9ms |  1,840 |  1.6µs | `_path_join`                      | `<frozen importlib._bootstrap_external>:126`   |
| <0.1% |  2.8ms |    323 |  8.5µs | `_optimize_charset`               | `/usr/lib/python3.11/re/_compiler.py:241`      |
| <0.1% |  2.7ms |    123 | 22.1µs | `replace`                         | `/usr/lib/python3.11/dataclasses.py:1443`      |

### Total time

Functions with the most time spent within the function and its callees, counting recursive calls once. Means divide by every call, including recursive ones.

|      % |   Time |   Calls |    Mean | Function                          | Location                                                    |
| -----: | -----: | ------: | ------: | --------------------------------- | ----------------------------------------------------------- |
| 100.0% | 23.55s |     215 | 109.5ms | `exec`                            | `builtins`                                                  |
| 100.0% | 23.55s |       1 |  23.55s | `<module>`                        | `/venv/bin/black:1`                                         |
|  99.0% | 23.32s |       1 |  23.32s | `patched_main`                    | `./black/__init__.py:1580`                                  |
|  99.0% | 23.32s |       1 |  23.32s | `Command.__call__`                | `/venv/lib/python3.11/site-packages/click/core.py:1651`     |
|  99.0% | 23.32s |       1 |  23.32s | `Command.main`                    | `/venv/lib/python3.11/site-packages/click/core.py:1483`     |
|  99.0% | 23.32s |       1 |  23.32s | `Command.invoke`                  | `/venv/lib/python3.11/site-packages/click/core.py:1400`     |
|  99.0% | 23.32s |       1 |  23.32s | `Context.invoke`                  | `/venv/lib/python3.11/site-packages/click/core.py:861`      |
|  99.0% | 23.32s |       1 |  23.32s | `new_func`                        | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |
|  99.0% | 23.32s |       1 |  23.32s | `main`                            | `./black/__init__.py:240`                                   |
|  99.0% | 23.31s |       1 |  23.31s | `reformat_one`                    | `./black/__init__.py:865`                                   |
|  99.0% | 23.31s |       1 |  23.31s | `format_file_in_place`            | `./black/__init__.py:922`                                   |
|  99.0% | 23.31s |       1 |  23.31s | `format_file_contents`            | `./black/__init__.py:1059`                                  |
|  83.7% | 19.71s |       3 |   6.57s | `_format_str_once`                | `./black/__init__.py:1215`                                  |
|  58.5% | 13.77s |       1 |  13.77s | `format_str`                      | `./black/__init__.py:1168`                                  |
|  40.5% |  9.54s |       1 |   9.54s | `check_stability_and_equivalence` | `./black/__init__.py:1042`                                  |
|  33.0% |  7.76s | 217,805 |  35.6µs | `LineGenerator.visit`             | `./black/nodes.py:152`                                      |
|  32.9% |  7.74s | 172,187 |  45.0µs | `LineGenerator.visit_default`     | `./black/linegen.py:134`                                    |
|  32.8% |  7.73s | 170,201 |  45.4µs | `LineGenerator.visit_default`     | `./black/nodes.py:176`                                      |
|  32.0% |  7.54s |  26,757 |   0.3ms | `LineGenerator.visit_stmt`        | `./black/linegen.py:199`                                    |
|  31.5% |  7.42s |  30,966 |   0.2ms | `LineGenerator.visit_suite`       | `./black/linegen.py:288`                                    |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Ours

|      % |   Time |   Calls |   Mean | Function                          | Location                         |
| -----: | -----: | ------: | -----: | --------------------------------- | -------------------------------- |
| 100.0% | 23.55s |       1 | 23.55s | `<module>`                        | `/venv/bin/black:1`              |
|  99.0% | 23.32s |       1 | 23.32s | `patched_main`                    | `./black/__init__.py:1580`       |
|  99.0% | 23.32s |       1 | 23.32s | `main`                            | `./black/__init__.py:240`        |
|  99.0% | 23.31s |       1 | 23.31s | `reformat_one`                    | `./black/__init__.py:865`        |
|  99.0% | 23.31s |       1 | 23.31s | `format_file_in_place`            | `./black/__init__.py:922`        |
|  99.0% | 23.31s |       1 | 23.31s | `format_file_contents`            | `./black/__init__.py:1059`       |
|  83.7% | 19.71s |       3 |  6.57s | `_format_str_once`                | `./black/__init__.py:1215`       |
|  58.5% | 13.77s |       1 | 13.77s | `format_str`                      | `./black/__init__.py:1168`       |
|  40.5% |  9.54s |       1 |  9.54s | `check_stability_and_equivalence` | `./black/__init__.py:1042`       |
|  33.0% |  7.76s | 217,805 | 35.6µs | `LineGenerator.visit`             | `./black/nodes.py:152`           |
|  32.9% |  7.74s | 172,187 | 45.0µs | `LineGenerator.visit_default`     | `./black/linegen.py:134`         |
|  32.8% |  7.73s | 170,201 | 45.4µs | `LineGenerator.visit_default`     | `./black/nodes.py:176`           |
|  32.0% |  7.54s |  26,757 |  0.3ms | `LineGenerator.visit_stmt`        | `./black/linegen.py:199`         |
|  31.5% |  7.42s |  30,966 |  0.2ms | `LineGenerator.visit_suite`       | `./black/linegen.py:288`         |
|  31.2% |  7.35s |  10,968 |  0.7ms | `LineGenerator.visit_funcdef`     | `./black/linegen.py:254`         |
|  29.1% |  6.86s |       3 |  2.29s | `lib2to3_parse`                   | `./black/parsing.py:55`          |
|  29.1% |  6.86s |       3 |  2.29s | `Driver.parse_string`             | `./blib2to3/pgen2/driver.py:198` |
|  29.1% |  6.86s |       3 |  2.29s | `Driver.parse_tokens`             | `./blib2to3/pgen2/driver.py:114` |
|  25.3% |  5.95s |       1 |  5.95s | `assert_stable`                   | `./black/__init__.py:1543`       |
|  20.9% |  4.92s |   8,622 |  0.6ms | `LineGenerator.visit_simple_stmt` | `./black/linegen.py:295`         |

##### Native

|      % |    Time |     Calls |    Mean | Function                                               | Location   |
| -----: | ------: | --------: | ------: | ------------------------------------------------------ | ---------- |
| 100.0% |  23.55s |       215 | 109.5ms | `exec`                                                 | `builtins` |
|  14.2% |   3.33s |     6,782 |   0.5ms | `<method 'join' of 'str' objects>`                     | `builtins` |
|   7.1% |   1.68s |   121,647 |  13.8µs | `next`                                                 | `builtins` |
|   2.5% | 599.9ms |    15,240 |  39.4µs | `any`                                                  | `builtins` |
|   2.1% | 484.0ms | 1,013,780 |   0.5µs | `<method 'append' of 'list' objects>`                  | `builtins` |
|   1.6% | 385.3ms |   849,061 |   0.5µs | `len`                                                  | `builtins` |
|   1.6% | 367.7ms |   757,297 |   0.5µs | `isinstance`                                           | `builtins` |
|   1.3% | 294.7ms |    12,289 |  24.0µs | `<method 'extend' of 'list' objects>`                  | `builtins` |
|   1.1% | 253.1ms |        54 |   4.7ms | `compile`                                              | `builtins` |
|   0.9% | 207.4ms |   407,805 |   0.5µs | `id`                                                   | `builtins` |
|   0.8% | 185.7ms |   404,388 |   0.5µs | `<method 'pop' of 'list' objects>`                     | `builtins` |
|   0.8% | 182.4ms |   216,172 |   0.8µs | `getattr`                                              | `builtins` |
|   0.7% | 159.5ms |    83,133 |   1.9µs | `<method 'match' of 're.Pattern' objects>`             | `builtins` |
|   0.5% | 107.3ms |   148,080 |   0.7µs | `<built-in method __new__ of type object at 0x942fc8>` | `builtins` |
|   0.4% |  84.1ms |   165,303 |   0.5µs | `<method 'get' of 'dict' objects>`                     | `builtins` |
|   0.3% |  75.4ms |   105,517 |   0.7µs | `<method 'count' of 'str' objects>`                    | `builtins` |
|   0.3% |  68.9ms |   140,056 |   0.5µs | `<method 'startswith' of 'str' objects>`               | `builtins` |
|   0.3% |  62.9ms |        23 |   2.7ms | `__import__`                                           | `builtins` |
|   0.3% |  61.7ms |   109,407 |   0.6µs | `<method 'strip' of 'str' objects>`                    | `builtins` |
|   0.2% |  56.3ms |       366 |   0.2ms | `__build_class__`                                      | `builtins` |

##### Standard library

|    % |    Time |  Calls |    Mean | Function                       | Location                                       |
| ---: | ------: | -----: | ------: | ------------------------------ | ---------------------------------------------- |
| 1.1% | 252.3ms |      2 | 126.1ms | `parse`                        | `/usr/lib/python3.11/ast.py:33`                |
| 1.0% | 228.7ms |    164 |   1.4ms | `_find_and_load`               | `<frozen importlib._bootstrap>:1167`           |
| 1.0% | 228.6ms |    164 |   1.4ms | `_find_and_load_unlocked`      | `<frozen importlib._bootstrap>:1122`           |
| 1.0% | 228.1ms |    144 |   1.6ms | `_load_unlocked`               | `<frozen importlib._bootstrap>:666`            |
| 1.0% | 228.0ms |    125 |   1.8ms | `SourceFileLoader.exec_module` | `<frozen importlib._bootstrap_external>:934`   |
| 1.0% | 227.4ms |    332 |   0.7ms | `_call_with_frames_removed`    | `<frozen importlib._bootstrap>:233`            |
| 0.5% | 127.3ms | 78,274 |   1.6µs | `Logger.debug`                 | `/usr/lib/python3.11/logging/__init__.py:1467` |
| 0.4% | 103.7ms |  2,365 |  43.8µs | `_compile`                     | `/usr/lib/python3.11/re/__init__.py:272`       |
| 0.4% |  84.3ms |     60 |   1.4ms | `compile`                      | `/usr/lib/python3.11/re/_compiler.py:738`      |
| 0.4% |  84.1ms |     57 |   1.5ms | `compile`                      | `/usr/lib/python3.11/re/__init__.py:225`       |
| 0.3% |  71.6ms | 38,154 |   1.9µs | `Sentinel.__hash__`            | `/usr/lib/python3.11/enum.py:1229`             |
| 0.2% |  57.4ms |     45 |   1.3ms | `_handle_fromlist`             | `<frozen importlib._bootstrap>:1209`           |
| 0.2% |  55.5ms |     60 |   0.9ms | `parse`                        | `/usr/lib/python3.11/re/_parser.py:970`        |
| 0.2% |  54.6ms |    361 |   0.2ms | `_parse_sub`                   | `/usr/lib/python3.11/re/_parser.py:447`        |
| 0.2% |  54.0ms |    616 |   0.1ms | `_parse`                       | `/usr/lib/python3.11/re/_parser.py:507`        |
| 0.2% |  45.3ms | 78,274 |   0.6µs | `Logger.isEnabledFor`          | `/usr/lib/python3.11/logging/__init__.py:1734` |
| 0.1% |  33.5ms | 78,353 |   0.4µs | `cast`                         | `/usr/lib/python3.11/typing.py:2214`           |
| 0.1% |  30.0ms |    125 |   0.2ms | `SourceFileLoader.get_code`    | `<frozen importlib._bootstrap_external>:1007`  |
| 0.1% |  28.1ms |    160 |   0.2ms | `_find_spec`                   | `<frozen importlib._bootstrap>:1056`           |
| 0.1% |  27.8ms |     60 |   0.5ms | `_code`                        | `/usr/lib/python3.11/re/_compiler.py:571`      |

#### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise.

##### `exec` (`builtins`)

|     % |    Time | Calls | Caller                      | Location                                 |
| ----: | ------: | ----: | --------------------------- | ---------------------------------------- |
|  1.0% | 227.4ms |   125 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233`      |
| <0.1% |   6.0ms |    87 | `_create_fn`                | `/usr/lib/python3.11/dataclasses.py:413` |
| <0.1% |   3.0ms |     2 | `exec_module`               | `<frozen importlib._bootstrap>:977`      |

##### `<module>` (`/venv/bin/black:1`)

|      % |   Time | Calls | Caller | Location   |
| -----: | -----: | ----: | ------ | ---------- |
| 100.0% | 23.55s |     1 | `exec` | `builtins` |

##### `patched_main` (`./black/__init__.py:1580`)

|      % |   Time | Calls | Caller     | Location            |
| -----: | -----: | ----: | ---------- | ------------------- |
| 100.0% | 23.32s |     1 | `<module>` | `/venv/bin/black:1` |

##### `Command.__call__` (`/venv/lib/python3.11/site-packages/click/core.py:1651`)

|      % |   Time | Calls | Caller         | Location                   |
| -----: | -----: | ----: | -------------- | -------------------------- |
| 100.0% | 23.32s |     1 | `patched_main` | `./black/__init__.py:1580` |

##### `Command.main` (`/venv/lib/python3.11/site-packages/click/core.py:1483`)

|      % |   Time | Calls | Caller             | Location                                                |
| -----: | -----: | ----: | ------------------ | ------------------------------------------------------- |
| 100.0% | 23.32s |     1 | `Command.__call__` | `/venv/lib/python3.11/site-packages/click/core.py:1651` |

##### `Command.invoke` (`/venv/lib/python3.11/site-packages/click/core.py:1400`)

|      % |   Time | Calls | Caller         | Location                                                |
| -----: | -----: | ----: | -------------- | ------------------------------------------------------- |
| 100.0% | 23.32s |     1 | `Command.main` | `/venv/lib/python3.11/site-packages/click/core.py:1483` |

##### `Context.invoke` (`/venv/lib/python3.11/site-packages/click/core.py:861`)

|      % |   Time | Calls | Caller           | Location                                                |
| -----: | -----: | ----: | ---------------- | ------------------------------------------------------- |
| 100.0% | 23.32s |     1 | `Command.invoke` | `/venv/lib/python3.11/site-packages/click/core.py:1400` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`)

|      % |   Time | Calls | Caller           | Location                                               |
| -----: | -----: | ----: | ---------------- | ------------------------------------------------------ |
| 100.0% | 23.32s |     1 | `Context.invoke` | `/venv/lib/python3.11/site-packages/click/core.py:861` |

##### `main` (`./black/__init__.py:240`)

|      % |   Time | Calls | Caller     | Location                                                    |
| -----: | -----: | ----: | ---------- | ----------------------------------------------------------- |
| 100.0% | 23.32s |     1 | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |

##### `reformat_one` (`./black/__init__.py:865`)

|      % |   Time | Calls | Caller | Location                  |
| -----: | -----: | ----: | ------ | ------------------------- |
| 100.0% | 23.31s |     1 | `main` | `./black/__init__.py:240` |

##### `format_file_in_place` (`./black/__init__.py:922`)

|      % |   Time | Calls | Caller         | Location                  |
| -----: | -----: | ----: | -------------- | ------------------------- |
| 100.0% | 23.31s |     1 | `reformat_one` | `./black/__init__.py:865` |

##### `format_file_contents` (`./black/__init__.py:1059`)

|      % |   Time | Calls | Caller                 | Location                  |
| -----: | -----: | ----: | ---------------------- | ------------------------- |
| 100.0% | 23.31s |     1 | `format_file_in_place` | `./black/__init__.py:922` |

##### `_format_str_once` (`./black/__init__.py:1215`)

|     % |   Time | Calls | Caller          | Location                   |
| ----: | -----: | ----: | --------------- | -------------------------- |
| 69.8% | 13.76s |     2 | `format_str`    | `./black/__init__.py:1168` |
| 30.2% |  5.95s |     1 | `assert_stable` | `./black/__init__.py:1543` |

##### `format_str` (`./black/__init__.py:1168`)

|      % |   Time | Calls | Caller                 | Location                   |
| -----: | -----: | ----: | ---------------------- | -------------------------- |
| 100.0% | 13.77s |     1 | `format_file_contents` | `./black/__init__.py:1059` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1042`)

|      % |  Time | Calls | Caller                 | Location                   |
| -----: | ----: | ----: | ---------------------- | -------------------------- |
| 100.0% | 9.54s |     1 | `format_file_contents` | `./black/__init__.py:1059` |

##### `LineGenerator.visit` (`./black/nodes.py:152`)

|      % |   Time |   Calls | Caller                           | Location                   |
| -----: | -----: | ------: | -------------------------------- | -------------------------- |
| 100.0% |  7.76s |  10,764 | `_format_str_once`               | `./black/__init__.py:1215` |
|  99.4% |  7.72s | 151,865 | `LineGenerator.visit_default`    | `./black/nodes.py:176`     |
|  96.2% |  7.46s |  41,331 | `LineGenerator.visit_stmt`       | `./black/linegen.py:199`   |
|  94.4% |  7.32s |  13,746 | `LineGenerator.visit_funcdef`    | `./black/linegen.py:254`   |
|   0.6% | 48.6ms |      99 | `LineGenerator.visit_decorators` | `./black/linegen.py:335`   |

##### `LineGenerator.visit_default` (`./black/linegen.py:134`)

|      % |    Time |   Calls | Caller                            | Location                 |
| -----: | ------: | ------: | --------------------------------- | ------------------------ |
| 100.0% |   7.74s | 116,687 | `LineGenerator.visit`             | `./black/nodes.py:152`   |
|  95.6% |   7.40s |  30,966 | `LineGenerator.visit_suite`       | `./black/linegen.py:288` |
|  62.0% |   4.80s |   6,903 | `LineGenerator.visit_simple_stmt` | `./black/linegen.py:295` |
|  35.1% |   2.71s |   6,534 | `LineGenerator.visit_power`       | `./black/linegen.py:341` |
|   2.2% | 171.1ms |     366 | `LineGenerator.visit_factor`      | `./black/linegen.py:379` |

##### `LineGenerator.visit_default` (`./black/nodes.py:176`)

|      % |  Time |   Calls | Caller                        | Location                 |
| -----: | ----: | ------: | ----------------------------- | ------------------------ |
| 100.0% | 7.73s | 170,201 | `LineGenerator.visit_default` | `./black/linegen.py:134` |

##### `LineGenerator.visit_stmt` (`./black/linegen.py:199`)

|      % |  Time |  Calls | Caller                | Location               |
| -----: | ----: | -----: | --------------------- | ---------------------- |
| 100.0% | 7.54s | 26,757 | `LineGenerator.visit` | `./black/nodes.py:152` |

##### `LineGenerator.visit_suite` (`./black/linegen.py:288`)

|      % |  Time |  Calls | Caller                | Location               |
| -----: | ----: | -----: | --------------------- | ---------------------- |
| 100.0% | 7.42s | 30,966 | `LineGenerator.visit` | `./black/nodes.py:152` |

##### `LineGenerator.visit_funcdef` (`./black/linegen.py:254`)

|      % |  Time |  Calls | Caller                | Location               |
| -----: | ----: | -----: | --------------------- | ---------------------- |
| 100.0% | 7.35s | 10,968 | `LineGenerator.visit` | `./black/nodes.py:152` |

##### `lib2to3_parse` (`./black/parsing.py:55`)

|      % |  Time | Calls | Caller             | Location                   |
| -----: | ----: | ----: | ------------------ | -------------------------- |
| 100.0% | 6.86s |     3 | `_format_str_once` | `./black/__init__.py:1215` |

##### `Driver.parse_string` (`./blib2to3/pgen2/driver.py:198`)

|      % |  Time | Calls | Caller          | Location                |
| -----: | ----: | ----: | --------------- | ----------------------- |
| 100.0% | 6.86s |     3 | `lib2to3_parse` | `./black/parsing.py:55` |

##### `Driver.parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

|      % |  Time | Calls | Caller                | Location                         |
| -----: | ----: | ----: | --------------------- | -------------------------------- |
| 100.0% | 6.86s |     3 | `Driver.parse_string` | `./blib2to3/pgen2/driver.py:198` |

##### `assert_stable` (`./black/__init__.py:1543`)

|      % |  Time | Calls | Caller                            | Location                   |
| -----: | ----: | ----: | --------------------------------- | -------------------------- |
| 100.0% | 5.95s |     1 | `check_stability_and_equivalence` | `./black/__init__.py:1042` |

##### `LineGenerator.visit_simple_stmt` (`./black/linegen.py:295`)

|      % |  Time | Calls | Caller                | Location               |
| -----: | ----: | ----: | --------------------- | ---------------------- |
| 100.0% | 4.92s | 8,622 | `LineGenerator.visit` | `./black/nodes.py:152` |

##### `<method 'join' of 'str' objects>` (`builtins`)

|     % |  Time | Calls | Caller                             | Location                                     |
| ----: | ----: | ----: | ---------------------------------- | -------------------------------------------- |
| 99.8% | 3.33s |     2 | `assert_equivalent`                | `./black/__init__.py:1510`                   |
|  0.1% | 2.7ms | 3,252 | `Driver._partially_consume_prefix` | `./blib2to3/pgen2/driver.py:205`             |
| <0.1% | 1.3ms |     3 | `_format_str_once`                 | `./black/__init__.py:1215`                   |
| <0.1% | 1.0ms | 1,840 | `_path_join`                       | `<frozen importlib._bootstrap_external>:126` |
| <0.1% | 0.7ms |   444 | `_normalize`                       | `./black/parsing.py:159`                     |

##### `next` (`builtins`)

|     % |    Time |  Calls | Caller                                   | Location                        |
| ----: | ------: | -----: | ---------------------------------------- | ------------------------------- |
| 89.7% |   1.51s | 85,169 | `TokenProxy.__next__`                    | `./blib2to3/pgen2/driver.py:80` |
|  9.0% | 151.5ms | 10,179 | `_hugging_power_ops_line_to_string`      | `./black/linegen.py:590`        |
|  1.0% |  17.2ms | 24,389 | `Line.__str__`                           | `./black/lines.py:479`          |
|  0.2% |   3.2ms |  1,516 | `Line.contains_unsplittable_type_ignore` | `./black/lines.py:301`          |
| <0.1% |   0.8ms |    330 | `get_leaves_inside_matching_brackets`    | `./black/brackets.py:356`       |

##### `any` (`builtins`)

|     % |    Time | Calls | Caller                            | Location                           |
| ----: | ------: | ----: | --------------------------------- | ---------------------------------- |
| 86.6% | 519.4ms | 3,303 | `is_fstring_start`                | `./blib2to3/pgen2/tokenize.py:459` |
|  6.1% |  36.8ms | 8,226 | `get_features_used`               | `./black/__init__.py:1286`         |
|  2.8% |  16.6ms |   123 | `Line.contains_multiline_strings` | `./black/lines.py:334`             |
|  2.6% |  15.8ms | 2,016 | `_contains_fmt_skip_comment`      | `./black/comments.py:393`          |
|  1.7% |  10.1ms | 1,239 | `Line.is_complex_subscript`       | `./black/lines.py:430`             |

##### `<method 'append' of 'list' objects>` (`builtins`)

|     % |    Time |   Calls | Caller                           | Location                        |
| ----: | ------: | ------: | -------------------------------- | ------------------------------- |
| 33.5% | 162.2ms | 352,367 | `Parser.pop`                     | `./blib2to3/pgen2/parse.py:386` |
| 32.1% | 155.5ms | 352,367 | `Parser.push`                    | `./blib2to3/pgen2/parse.py:374` |
| 10.3% |  49.8ms |  95,945 | `Line.append`                    | `./black/lines.py:52`           |
|  7.2% |  34.7ms |  78,271 | `Parser.shift`                   | `./blib2to3/pgen2/parse.py:361` |
|  6.5% |  31.6ms |  46,466 | `_stringify_ast_with_new_parent` | `./black/parsing.py:174`        |

##### `len` (`builtins`)

|     % |    Time |   Calls | Caller            | Location                           |
| ----: | ------: | ------: | ----------------- | ---------------------------------- |
| 39.6% | 152.4ms | 352,370 | `convert`         | `./blib2to3/pytree.py:475`         |
| 25.0% |  96.3ms | 196,978 | `_stringify_ast`  | `./black/parsing.py:182`           |
| 17.5% |  67.4ms | 156,542 | `Parser.addtoken` | `./blib2to3/pgen2/parse.py:230`    |
|  3.6% |  13.9ms |  27,347 | `Line.is_comment` | `./black/lines.py:113`             |
|  3.0% |  11.5ms |  25,428 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:554` |

##### `isinstance` (`builtins`)

|     % |    Time |   Calls | Caller                        | Location                  |
| ----: | ------: | ------: | ----------------------------- | ------------------------- |
| 41.0% | 150.8ms | 311,486 | `_stringify_ast`              | `./black/parsing.py:182`  |
| 18.2% |  66.8ms | 130,280 | `LineGenerator.visit_default` | `./black/nodes.py:176`    |
| 16.8% |  61.8ms | 130,280 | `LineGenerator.visit_default` | `./black/linegen.py:134`  |
| 13.6% |  50.1ms | 108,028 | `normalize_invisible_parens`  | `./black/linegen.py:1344` |
|  3.7% |  13.5ms |  27,576 | `preceding_leaf`              | `./black/nodes.py:436`    |

##### `<method 'extend' of 'list' objects>` (`builtins`)

|     % |    Time |  Calls | Caller                | Location                                      |
| ----: | ------: | -----: | --------------------- | --------------------------------------------- |
| 98.3% | 289.6ms |  1,359 | `run_transformer`     | `./black/linegen.py:1771`                     |
|  1.6% |   4.8ms | 10,761 | `_format_str_once`    | `./black/__init__.py:1215`                    |
|  0.1% |   0.2ms |     51 | `FileFinder.__init__` | `<frozen importlib._bootstrap_external>:1559` |
| <0.1% |  42.1µs |     48 | `_compile_charset`    | `/usr/lib/python3.11/re/_compiler.py:214`     |
| <0.1% |  14.8µs |     28 | `_compile_info`       | `/usr/lib/python3.11/re/_compiler.py:509`     |

##### `compile` (`builtins`)

|     % |    Time | Calls | Caller                | Location                            |
| ----: | ------: | ----: | --------------------- | ----------------------------------- |
| 99.7% | 252.3ms |     2 | `parse`               | `/usr/lib/python3.11/ast.py:33`     |
|  0.3% |   0.8ms |    51 | `ForwardRef.__init__` | `/usr/lib/python3.11/typing.py:818` |

##### `parse` (`/usr/lib/python3.11/ast.py:33`)

|      % |    Time | Calls | Caller                  | Location                 |
| -----: | ------: | ----: | ----------------------- | ------------------------ |
| 100.0% | 252.3ms |     2 | `_parse_single_version` | `./black/parsing.py:125` |

##### `_find_and_load` (`<frozen importlib._bootstrap>:1167`)

|      % |    Time | Calls | Caller       | Location                |
| -----: | ------: | ----: | ------------ | ----------------------- |
| 100.0% | 228.7ms |     1 | `<module>`   | `/venv/bin/black:1`     |
|  97.9% | 223.8ms |    17 | `<module>`   | `./black/__init__.py:1` |
|  27.5% |  62.8ms |    22 | `__import__` | `builtins`              |
|  23.5% |  53.8ms |     1 | `<module>`   | `./black/comments.py:1` |
|  20.6% |  47.1ms |     3 | `<module>`   | `./black/files.py:1`    |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>:1122`)

|      % |    Time | Calls | Caller           | Location                             |
| -----: | ------: | ----: | ---------------- | ------------------------------------ |
| 100.0% | 228.6ms |   164 | `_find_and_load` | `<frozen importlib._bootstrap>:1167` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>:666`)

|      % |    Time | Calls | Caller                    | Location                             |
| -----: | ------: | ----: | ------------------------- | ------------------------------------ |
| 100.0% | 228.1ms |   144 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>:1122` |

##### `SourceFileLoader.exec_module` (`<frozen importlib._bootstrap_external>:934`)

|      % |    Time | Calls | Caller           | Location                            |
| -----: | ------: | ----: | ---------------- | ----------------------------------- |
| 100.0% | 228.0ms |   125 | `_load_unlocked` | `<frozen importlib._bootstrap>:666` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`)

|      % |    Time | Calls | Caller                              | Location                                      |
| -----: | ------: | ----: | ----------------------------------- | --------------------------------------------- |
| 100.0% | 227.4ms |   125 | `SourceFileLoader.exec_module`      | `<frozen importlib._bootstrap_external>:934`  |
|  25.2% |  57.3ms |    10 | `_handle_fromlist`                  | `<frozen importlib._bootstrap>:1209`          |
|   3.8% |   8.6ms |    12 | `_find_and_load_unlocked`           | `<frozen importlib._bootstrap>:1122`          |
|   0.9% |   2.1ms |     6 | `ExtensionFileLoader.create_module` | `<frozen importlib._bootstrap_external>:1231` |
|   0.5% |   1.1ms |     6 | `ExtensionFileLoader.exec_module`   | `<frozen importlib._bootstrap_external>:1239` |

##### `id` (`builtins`)

|     % |    Time |   Calls | Caller                                      | Location                   |
| ----: | ------: | ------: | ------------------------------------------- | -------------------------- |
| 66.3% | 137.5ms | 276,439 | `Node.update_sibling_maps`                  | `./blib2to3/pytree.py:358` |
| 20.7% |  42.9ms |  79,881 | `Node.prev_sibling`                         | `./blib2to3/pytree.py:196` |
|  4.6% |   9.6ms |  15,647 | `Line.contains_uncollapsable_type_comments` | `./black/lines.py:265`     |
|  4.3% |   8.9ms |  17,766 | `Line.comments_after`                       | `./black/lines.py:418`     |
|  1.5% |   3.1ms |   7,037 | `bracket_split_build_line`                  | `./black/linegen.py:1123`  |

##### `<method 'pop' of 'list' objects>` (`builtins`)

|     % |    Time |   Calls | Caller                                | Location                           |
| ----: | ------: | ------: | ------------------------------------- | ---------------------------------- |
| 85.3% | 158.3ms | 352,370 | `Parser.pop`                          | `./blib2to3/pgen2/parse.py:386`    |
| 12.7% |  23.6ms |  46,466 | `_stringify_ast_with_new_parent`      | `./black/parsing.py:174`           |
|  0.9% |   1.6ms |   3,252 | `Driver.parse_tokens`                 | `./blib2to3/pgen2/driver.py:114`   |
|  0.6% |   1.1ms |     768 | `EmptyLineTracker._maybe_empty_lines` | `./black/lines.py:599`             |
|  0.4% |   0.7ms |   1,350 | `generate_tokens`                     | `./blib2to3/pgen2/tokenize.py:554` |

##### `getattr` (`builtins`)

|     % |    Time |   Calls | Caller                | Location                                  |
| ----: | ------: | ------: | --------------------- | ----------------------------------------- |
| 76.0% | 138.6ms | 137,531 | `LineGenerator.visit` | `./black/nodes.py:152`                    |
| 22.5% |  41.0ms |  74,728 | `_stringify_ast`      | `./black/parsing.py:182`                  |
|  0.4% |   0.8ms |     838 | `_init_module_attrs`  | `<frozen importlib._bootstrap>:493`       |
|  0.4% |   0.7ms |   1,353 | `replace`             | `/usr/lib/python3.11/dataclasses.py:1443` |
|  0.2% |   0.3ms |     553 | `update_wrapper`      | `/usr/lib/python3.11/functools.py:35`     |

##### `<method 'match' of 're.Pattern' objects>` (`builtins`)

|     % |    Time |  Calls | Caller                    | Location                                 |
| ----: | ------: | -----: | ------------------------- | ---------------------------------------- |
| 94.1% | 150.1ms | 78,978 | `generate_tokens`         | `./blib2to3/pgen2/tokenize.py:554`       |
|  5.2% |   8.2ms |  2,832 | `normalize_string_prefix` | `./black/strings.py:143`                 |
|  0.7% |   1.1ms |  1,283 | `match`                   | `/usr/lib/python3.11/re/__init__.py:163` |
| <0.1% |  45.6µs |     36 | `_is_type`                | `/usr/lib/python3.11/dataclasses.py:664` |
| <0.1% |   5.8µs |      1 | `_sys_version`            | `/usr/lib/python3.11/platform.py:1002`   |

##### `Logger.debug` (`/usr/lib/python3.11/logging/__init__.py:1467`)

|      % |    Time |  Calls | Caller                | Location                         |
| -----: | ------: | -----: | --------------------- | -------------------------------- |
| 100.0% | 127.3ms | 78,274 | `Driver.parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `<built-in method __new__ of type object at 0x942fc8>` (`builtins`)

|     % |    Time |   Calls | Caller                       | Location                             |
| ----: | ------: | ------: | ---------------------------- | ------------------------------------ |
| 96.6% | 103.7ms | 147,879 | `__new__`                    | `./blib2to3/pytree.py:70`            |
|  2.1% |   2.2ms |      10 | `__new__`                    | `/usr/lib/python3.11/enum.py:488`    |
|  1.2% |   1.3ms |      52 | `__new__`                    | `<frozen abc>:105`                   |
|  0.1% |   0.1ms |       9 | `__new__`                    | `/usr/lib/python3.11/typing.py:2891` |
| <0.1% |  33.8µs |      65 | `_proto_member.__set_name__` | `/usr/lib/python3.11/enum.py:237`    |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py:272`)

|     % |   Time | Calls | Caller    | Location                                 |
| ----: | -----: | ----: | --------- | ---------------------------------------- |
| 81.0% | 84.0ms |    57 | `compile` | `/usr/lib/python3.11/re/__init__.py:225` |
|  8.9% |  9.2ms |   356 | `split`   | `/usr/lib/python3.11/re/__init__.py:198` |
|  6.3% |  6.5ms |   663 | `search`  | `/usr/lib/python3.11/re/__init__.py:173` |
|  2.4% |  2.5ms | 1,283 | `match`   | `/usr/lib/python3.11/re/__init__.py:163` |
|  1.2% |  1.2ms |     3 | `findall` | `/usr/lib/python3.11/re/__init__.py:208` |

##### `compile` (`/usr/lib/python3.11/re/_compiler.py:738`)

|      % |   Time | Calls | Caller     | Location                                 |
| -----: | -----: | ----: | ---------- | ---------------------------------------- |
| 100.0% | 84.3ms |    60 | `_compile` | `/usr/lib/python3.11/re/__init__.py:272` |

##### `<method 'get' of 'dict' objects>` (`builtins`)

|     % |   Time |  Calls | Caller                         | Location                           |
| ----: | -----: | -----: | ------------------------------ | ---------------------------------- |
| 42.9% | 36.1ms | 67,692 | `BracketTracker.get_open_lsqb` | `./black/brackets.py:213`          |
| 40.9% | 34.4ms | 71,731 | `Parser.classify`              | `./blib2to3/pgen2/parse.py:324`    |
| 11.4% |  9.6ms | 17,766 | `Line.comments_after`          | `./black/lines.py:418`             |
|  2.3% |  2.0ms |  4,380 | `delimiter_split`              | `./black/linegen.py:1219`          |
|  1.0% |  0.8ms |  1,500 | `generate_tokens`              | `./blib2to3/pgen2/tokenize.py:554` |

##### `compile` (`/usr/lib/python3.11/re/__init__.py:225`)

|     % |   Time | Calls | Caller      | Location                                                         |
| ----: | -----: | ----: | ----------- | ---------------------------------------------------------------- |
| 29.4% | 24.7ms |    14 | `<module>`  | `./blib2to3/pgen2/tokenize.py:1`                                 |
| 20.6% | 17.4ms |     1 | `Specifier` | `/venv/lib/python3.11/site-packages/packaging/specifiers.py:236` |
|  9.3% |  7.8ms |     9 | `<module>`  | `/usr/lib/python3.11/platform.py:1`                              |
|  8.0% |  6.8ms |     3 | `<module>`  | `/usr/lib/python3.11/tomllib/_re.py:1`                           |
|  7.5% |  6.3ms |     1 | `Version`   | `/venv/lib/python3.11/site-packages/packaging/version.py:355`    |

##### `<method 'count' of 'str' objects>` (`builtins`)

|     % |   Time |  Calls | Caller                                | Location                  |
| ----: | -----: | -----: | ------------------------------------- | ------------------------- |
| 89.3% | 67.4ms | 91,762 | `normalize_trailing_prefix`           | `./black/comments.py:127` |
|  8.4% |  6.3ms | 10,761 | `EmptyLineTracker._maybe_empty_lines` | `./black/lines.py:599`    |
|  2.3% |  1.7ms |  2,994 | `normalize_string_quotes`             | `./black/strings.py:169`  |

##### `Sentinel.__hash__` (`/usr/lib/python3.11/enum.py:1229`)

|     % |   Time |  Calls | Caller                                  | Location                  |
| ----: | -----: | -----: | --------------------------------------- | ------------------------- |
| 97.2% | 69.6ms | 37,060 | `Mode.__contains__`                     | `./black/mode.py:249`     |
|  1.3% |  0.9ms |    456 | `run_transformer`                       | `./black/linegen.py:1771` |
|  0.9% |  0.6ms |    318 | `_maybe_split_omitting_optional_parens` | `./black/linegen.py:932`  |
|  0.2% |  0.2ms |    121 | `<module>`                              | `./black/mode.py:1`       |
|  0.2% |  0.2ms |    120 | `<genexpr>`                             | `./black/mode.py:193`     |

##### `<method 'startswith' of 'str' objects>` (`builtins`)

|     % |   Time |   Calls | Caller                          | Location                             |
| ----: | -----: | ------: | ------------------------------- | ------------------------------------ |
| 92.1% | 63.4ms | 132,102 | `<genexpr>`                     | `./blib2to3/pgen2/tokenize.py:460`   |
|  4.0% |  2.7ms |   3,942 | `normalize_numeric_literal`     | `./black/numerics.py:45`             |
|  1.2% |  0.8ms |   1,547 | `_is_dunder`                    | `/usr/lib/python3.11/typing.py:1226` |
|  1.1% |  0.8ms |   1,283 | `list_comments`                 | `./black/comments.py:79`             |
|  1.1% |  0.7ms |     666 | `Line._is_triple_quoted_string` | `./black/lines.py:191`               |

##### `__import__` (`builtins`)

|      % |   Time | Calls | Caller                      | Location                                       |
| -----: | -----: | ----: | --------------------------- | ---------------------------------------------- |
| 100.0% | 62.9ms |    22 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233`            |
|  <0.1% |  3.5µs |     1 | `search_function`           | `/usr/lib/python3.11/encodings/__init__.py:71` |

##### `<method 'strip' of 'str' objects>` (`builtins`)

|     % |   Time |  Calls | Caller            | Location                           |
| ----: | -----: | -----: | ----------------- | ---------------------------------- |
| 59.0% | 36.4ms | 67,427 | `Line.append`     | `./black/lines.py:52`              |
| 13.4% |  8.2ms | 13,735 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:554` |
| 12.9% |  8.0ms | 10,856 | `line_to_string`  | `./black/lines.py:1062`            |
|  3.6% |  2.2ms |  4,160 | `<listcomp>`      | `./black/parsing.py:162`           |
|  3.2% |  2.0ms |  3,501 | `is_stub_suite`   | `./black/nodes.py:796`             |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>:1209`)

|     % |   Time | Calls | Caller     | Location                                                             |
| ----: | -----: | ----: | ---------- | -------------------------------------------------------------------- |
| 74.5% | 42.8ms |     2 | `<module>` | `./black/nodes.py:1`                                                 |
| 73.2% | 42.0ms |     1 | `<module>` | `./blib2to3/pygram.py:1`                                             |
| 15.8% |  9.1ms |     3 | `<module>` | `/venv/lib/python3.11/site-packages/click/core.py:1`                 |
|  5.1% |  2.9ms |     2 | `<module>` | `/venv/lib/python3.11/site-packages/pathspec/patterns/__init__.py:1` |
|  4.1% |  2.3ms |     2 | `<module>` | `./blib2to3/pgen2/driver.py:1`                                       |

##### `__build_class__` (`builtins`)

|     % |   Time | Calls | Caller     | Location                                                       |
| ----: | -----: | ----: | ---------- | -------------------------------------------------------------- |
| 31.4% | 17.7ms |     4 | `<module>` | `/venv/lib/python3.11/site-packages/packaging/specifiers.py:1` |
| 12.4% |  7.0ms |     4 | `<module>` | `/venv/lib/python3.11/site-packages/packaging/version.py:1`    |
|  7.0% |  4.0ms |    18 | `<module>` | `/usr/lib/python3.11/logging/__init__.py:1`                    |
|  5.2% |  2.9ms |    15 | `<module>` | `/usr/lib/python3.11/pathlib.py:1`                             |
|  4.8% |  2.7ms |    27 | `<module>` | `/venv/lib/python3.11/site-packages/click/types.py:1`          |

##### `parse` (`/usr/lib/python3.11/re/_parser.py:970`)

|      % |   Time | Calls | Caller    | Location                                  |
| -----: | -----: | ----: | --------- | ----------------------------------------- |
| 100.0% | 55.5ms |    60 | `compile` | `/usr/lib/python3.11/re/_compiler.py:738` |

##### `_parse_sub` (`/usr/lib/python3.11/re/_parser.py:447`)

|      % |   Time | Calls | Caller   | Location                                |
| -----: | -----: | ----: | -------- | --------------------------------------- |
| 100.0% | 54.6ms |    60 | `parse`  | `/usr/lib/python3.11/re/_parser.py:970` |
|  83.7% | 45.7ms |   301 | `_parse` | `/usr/lib/python3.11/re/_parser.py:507` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py:507`)

|      % |   Time | Calls | Caller       | Location                                |
| -----: | -----: | ----: | ------------ | --------------------------------------- |
| 100.0% | 54.0ms |   616 | `_parse_sub` | `/usr/lib/python3.11/re/_parser.py:447` |

##### `Logger.isEnabledFor` (`/usr/lib/python3.11/logging/__init__.py:1734`)

|      % |   Time |  Calls | Caller         | Location                                       |
| -----: | -----: | -----: | -------------- | ---------------------------------------------- |
| 100.0% | 45.3ms | 78,274 | `Logger.debug` | `/usr/lib/python3.11/logging/__init__.py:1467` |

##### `cast` (`/usr/lib/python3.11/typing.py:2214`)

|     % |   Time |  Calls | Caller                       | Location                                                     |
| ----: | -----: | -----: | ---------------------------- | ------------------------------------------------------------ |
| 99.8% | 33.4ms | 78,271 | `Driver.parse_tokens`        | `./blib2to3/pgen2/driver.py:114`                             |
|  0.1% | 49.5µs |     73 | `Line.enumerate_with_length` | `./black/lines.py:449`                                       |
| <0.1% |  2.2µs |      5 | `get_current_context`        | `/venv/lib/python3.11/site-packages/click/globals.py:20`     |
| <0.1% |  0.7µs |      1 | `command`                    | `/venv/lib/python3.11/site-packages/click/decorators.py:168` |
| <0.1% |  0.6µs |      1 | `_force_correct_text_stream` | `/venv/lib/python3.11/site-packages/click/_compat.py:241`    |

##### `SourceFileLoader.get_code` (`<frozen importlib._bootstrap_external>:1007`)

|      % |   Time | Calls | Caller                         | Location                                     |
| -----: | -----: | ----: | ------------------------------ | -------------------------------------------- |
| 100.0% | 30.0ms |   125 | `SourceFileLoader.exec_module` | `<frozen importlib._bootstrap_external>:934` |

##### `_find_spec` (`<frozen importlib._bootstrap>:1056`)

|      % |   Time | Calls | Caller                    | Location                             |
| -----: | -----: | ----: | ------------------------- | ------------------------------------ |
| 100.0% | 28.1ms |   160 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>:1122` |

##### `_code` (`/usr/lib/python3.11/re/_compiler.py:571`)

|      % |   Time | Calls | Caller    | Location                                  |
| -----: | -----: | ----: | --------- | ----------------------------------------- |
| 100.0% | 27.8ms |    60 | `compile` | `/usr/lib/python3.11/re/_compiler.py:738` |

#### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise.

##### `exec` (`builtins`)

|      % |    Time | Calls | Callee     | Location                |
| -----: | ------: | ----: | ---------- | ----------------------- |
| 100.0% |  23.55s |     1 | `<module>` | `/venv/bin/black:1`     |
|   1.0% | 227.4ms |     1 | `<module>` | `./black/__init__.py:1` |
|   0.2% |  54.8ms |     1 | `<module>` | `./black/comments.py:1` |
|   0.2% |  53.3ms |     1 | `<module>` | `./black/nodes.py:1`    |
|   0.2% |  48.0ms |     1 | `<module>` | `./black/files.py:1`    |

##### `<module>` (`/venv/bin/black:1`)

|     % |    Time | Calls | Callee             | Location                                 |
| ----: | ------: | ----: | ------------------ | ---------------------------------------- |
| 99.0% |  23.32s |     1 | `patched_main`     | `./black/__init__.py:1580`               |
|  1.0% | 228.7ms |     1 | `_find_and_load`   | `<frozen importlib._bootstrap>:1167`     |
| <0.1% |  19.3µs |     1 | `sub`              | `/usr/lib/python3.11/re/__init__.py:178` |
| <0.1% |   4.1µs |     1 | `_handle_fromlist` | `<frozen importlib._bootstrap>:1209`     |

##### `patched_main` (`./black/__init__.py:1580`)

|      % |   Time | Calls | Callee             | Location                                                |
| -----: | -----: | ----: | ------------------ | ------------------------------------------------------- |
| 100.0% | 23.32s |     1 | `Command.__call__` | `/venv/lib/python3.11/site-packages/click/core.py:1651` |
|  <0.1% |  4.0µs |     1 | `getattr`          | `builtins`                                              |

##### `Command.__call__` (`/venv/lib/python3.11/site-packages/click/core.py:1651`)

|      % |   Time | Calls | Callee         | Location                                                |
| -----: | -----: | ----: | -------------- | ------------------------------------------------------- |
| 100.0% | 23.32s |     1 | `Command.main` | `/venv/lib/python3.11/site-packages/click/core.py:1483` |

##### `Command.main` (`/venv/lib/python3.11/site-packages/click/core.py:1483`)

|      % |   Time | Calls | Callee                           | Location                                                |
| -----: | -----: | ----: | -------------------------------- | ------------------------------------------------------- |
| 100.0% | 23.32s |     1 | `Command.invoke`                 | `/venv/lib/python3.11/site-packages/click/core.py:1400` |
|  <0.1% |  5.1ms |     1 | `Command.make_context`           | `/venv/lib/python3.11/site-packages/click/core.py:1330` |
|  <0.1% | 23.5µs |     1 | `Command._main_shell_completion` | `/venv/lib/python3.11/site-packages/click/core.py:1619` |
|  <0.1% | 16.3µs |     1 | `_detect_program_name`           | `/venv/lib/python3.11/site-packages/click/utils.py:550` |
|  <0.1% |  9.4µs |     1 | `Context.__exit__`               | `/venv/lib/python3.11/site-packages/click/core.py:558`  |

##### `Command.invoke` (`/venv/lib/python3.11/site-packages/click/core.py:1400`)

|      % |   Time | Calls | Callee           | Location                                               |
| -----: | -----: | ----: | ---------------- | ------------------------------------------------------ |
| 100.0% | 23.32s |     1 | `Context.invoke` | `/venv/lib/python3.11/site-packages/click/core.py:861` |

##### `Context.invoke` (`/venv/lib/python3.11/site-packages/click/core.py:861`)

|      % |   Time | Calls | Callee                              | Location                                                    |
| -----: | -----: | ----: | ----------------------------------- | ----------------------------------------------------------- |
| 100.0% | 23.32s |     1 | `new_func`                          | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |
|  <0.1% | 14.9µs |     1 | `_GeneratorContextManager.__exit__` | `/usr/lib/python3.11/contextlib.py:141`                     |
|  <0.1% |  6.0µs |     1 | `Context.__exit__`                  | `/venv/lib/python3.11/site-packages/click/core.py:558`      |
|  <0.1% |  4.5µs |     1 | `Context.__enter__`                 | `/venv/lib/python3.11/site-packages/click/core.py:553`      |
|  <0.1% |  4.2µs |     1 | `helper`                            | `/usr/lib/python3.11/contextlib.py:287`                     |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`)

|      % |   Time | Calls | Callee                | Location                                                 |
| -----: | -----: | ----: | --------------------- | -------------------------------------------------------- |
| 100.0% | 23.32s |     1 | `main`                | `./black/__init__.py:240`                                |
|  <0.1% |  3.4µs |     1 | `get_current_context` | `/venv/lib/python3.11/site-packages/click/globals.py:20` |

##### `main` (`./black/__init__.py:240`)

|      % |   Time | Calls | Callee         | Location                                                |
| -----: | -----: | ----: | -------------- | ------------------------------------------------------- |
| 100.0% | 23.31s |     1 | `reformat_one` | `./black/__init__.py:865`                               |
|  <0.1% |  2.8ms |     1 | `get_sources`  | `./black/__init__.py:729`                               |
|  <0.1% |  0.1ms |     2 | `out`          | `./black/output.py:33`                                  |
|  <0.1% | 43.3µs |     1 | `Context.exit` | `/venv/lib/python3.11/site-packages/click/core.py:823`  |
|  <0.1% | 23.2µs |     1 | `echo`         | `/venv/lib/python3.11/site-packages/click/utils.py:240` |

##### `reformat_one` (`./black/__init__.py:865`)

|      % |   Time | Calls | Callee                 | Location                  |
| -----: | -----: | ----: | ---------------------- | ------------------------- |
| 100.0% | 23.31s |     1 | `format_file_in_place` | `./black/__init__.py:922` |
|  <0.1% |  1.4ms |     1 | `Cache.write`          | `./black/cache.py:132`    |
|  <0.1% |  0.3ms |     1 | `Report.done`          | `./black/report.py:36`    |
|  <0.1% |  0.2ms |     1 | `read`                 | `./black/cache.py:60`     |
|  <0.1% |  0.1ms |     1 | `Cache.is_changed`     | `./black/cache.py:101`    |

##### `format_file_in_place` (`./black/__init__.py:922`)

|      % |   Time | Calls | Callee                                            | Location                   |
| -----: | -----: | ----: | ------------------------------------------------- | -------------------------- |
| 100.0% | 23.31s |     1 | `format_file_contents`                            | `./black/__init__.py:1059` |
|  <0.1% |  0.4ms |     2 | `open`                                            | `io`                       |
|  <0.1% |  0.3ms |     1 | `decode_bytes`                                    | `./black/__init__.py:1269` |
|  <0.1% |  0.2ms |     1 | `<method 'write' of '_io.TextIOWrapper' objects>` | `builtins`                 |
|  <0.1% |  0.2ms |     1 | `<method 'read' of '_io.BufferedReader' objects>` | `builtins`                 |

##### `format_file_contents` (`./black/__init__.py:1059`)

|     % |   Time | Calls | Callee                            | Location                   |
| ----: | -----: | ----: | --------------------------------- | -------------------------- |
| 59.1% | 13.77s |     1 | `format_str`                      | `./black/__init__.py:1168` |
| 40.9% |  9.54s |     1 | `check_stability_and_equivalence` | `./black/__init__.py:1042` |

##### `_format_str_once` (`./black/__init__.py:1215`)

|     % |  Time |  Calls | Callee                   | Location                   |
| ----: | ----: | -----: | ------------------------ | -------------------------- |
| 39.4% | 7.76s | 10,764 | `LineGenerator.visit`    | `./black/nodes.py:152`     |
| 34.8% | 6.86s |      3 | `lib2to3_parse`          | `./black/parsing.py:55`    |
|  7.8% | 1.53s |      3 | `detect_target_versions` | `./black/__init__.py:1443` |
|  7.8% | 1.53s | 22,425 | `transform_line`         | `./black/linegen.py:601`   |
|  5.3% | 1.04s |      3 | `normalize_fmt_off`      | `./black/comments.py:168`  |

##### `format_str` (`./black/__init__.py:1168`)

|     % |   Time | Calls | Callee             | Location                   |
| ----: | -----: | ----: | ------------------ | -------------------------- |
| 99.9% | 13.76s |     2 | `_format_str_once` | `./black/__init__.py:1215` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1042`)

|     % |  Time | Calls | Callee              | Location                   |
| ----: | ----: | ----: | ------------------- | -------------------------- |
| 62.3% | 5.95s |     1 | `assert_stable`     | `./black/__init__.py:1543` |
| 37.5% | 3.58s |     1 | `assert_equivalent` | `./black/__init__.py:1510` |

##### `LineGenerator.visit` (`./black/nodes.py:152`)

|     % |  Time |   Calls | Callee                            | Location                 |
| ----: | ----: | ------: | --------------------------------- | ------------------------ |
| 99.7% | 7.74s | 116,687 | `LineGenerator.visit_default`     | `./black/linegen.py:134` |
| 97.2% | 7.54s |  26,757 | `LineGenerator.visit_stmt`        | `./black/linegen.py:199` |
| 95.6% | 7.42s |  30,966 | `LineGenerator.visit_suite`       | `./black/linegen.py:288` |
| 94.7% | 7.35s |  10,968 | `LineGenerator.visit_funcdef`     | `./black/linegen.py:254` |
| 63.3% | 4.92s |   8,622 | `LineGenerator.visit_simple_stmt` | `./black/linegen.py:295` |

##### `LineGenerator.visit_default` (`./black/linegen.py:134`)

|     % |   Time |   Calls | Callee                        | Location                   |
| ----: | -----: | ------: | ----------------------------- | -------------------------- |
| 99.8% |  7.73s | 170,201 | `LineGenerator.visit_default` | `./black/nodes.py:176`     |
| 36.8% |  2.85s |  78,425 | `Line.append`                 | `./black/lines.py:52`      |
| 17.4% |  1.35s |  93,779 | `generate_comments`           | `./black/comments.py:52`   |
|  1.1% | 82.9ms |  51,737 | `Leaf.prefix`                 | `./blib2to3/pytree.py:469` |
|  0.8% | 61.8ms | 130,280 | `isinstance`                  | `builtins`                 |

##### `LineGenerator.visit_default` (`./black/nodes.py:176`)

|     % |   Time |   Calls | Callee                | Location               |
| ----: | -----: | ------: | --------------------- | ---------------------- |
| 99.8% |  7.72s | 151,865 | `LineGenerator.visit` | `./black/nodes.py:152` |
|  0.9% | 66.8ms | 130,280 | `isinstance`          | `builtins`             |

##### `LineGenerator.visit_stmt` (`./black/linegen.py:199`)

|     % |    Time |  Calls | Callee                       | Location                  |
| ----: | ------: | -----: | ---------------------------- | ------------------------- |
| 98.9% |   7.46s | 41,331 | `LineGenerator.visit`        | `./black/nodes.py:152`    |
|  7.8% | 591.0ms |  6,531 | `normalize_invisible_parens` | `./black/linegen.py:1344` |
|  0.3% |  20.4ms |  5,160 | `LineGenerator.line`         | `./black/linegen.py:109`  |
|  0.2% |  14.3ms | 22,011 | `is_name_token`              | `./black/nodes.py:974`    |

##### `LineGenerator.visit_suite` (`./black/linegen.py:288`)

|     % |   Time |  Calls | Callee                        | Location                 |
| ----: | -----: | -----: | ----------------------------- | ------------------------ |
| 99.8% |  7.40s | 30,966 | `LineGenerator.visit_default` | `./black/linegen.py:134` |
|  0.2% | 16.4ms |  3,252 | `is_stub_suite`               | `./black/nodes.py:796`   |

##### `LineGenerator.visit_funcdef` (`./black/linegen.py:254`)

|     % |  Time |  Calls | Callee                | Location                 |
| ----: | ----: | -----: | --------------------- | ------------------------ |
| 99.6% | 7.32s | 13,746 | `LineGenerator.visit` | `./black/nodes.py:152`   |
|  0.1% | 8.3ms |    777 | `LineGenerator.line`  | `./black/linegen.py:109` |

##### `lib2to3_parse` (`./black/parsing.py:55`)

|      % |   Time | Calls | Callee                                 | Location                         |
| -----: | -----: | ----: | -------------------------------------- | -------------------------------- |
| 100.0% |  6.86s |     3 | `Driver.parse_string`                  | `./blib2to3/pgen2/driver.py:198` |
|  <0.1% |  0.2ms |     3 | `Driver.__init__`                      | `./blib2to3/pgen2/driver.py:108` |
|  <0.1% | 25.0µs |     3 | `<method 'endswith' of 'str' objects>` | `builtins`                       |
|  <0.1% | 21.3µs |     3 | `get_grammars`                         | `./black/parsing.py:24`          |
|  <0.1% | 12.1µs |     3 | `isinstance`                           | `builtins`                       |

##### `Driver.parse_string` (`./blib2to3/pgen2/driver.py:198`)

|      % |  Time | Calls | Callee                | Location                         |
| -----: | ----: | ----: | --------------------- | -------------------------------- |
| 100.0% | 6.86s |     3 | `Driver.parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `Driver.parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

|     % |    Time |  Calls | Callee                                 | Location                                       |
| ----: | ------: | -----: | -------------------------------------- | ---------------------------------------------- |
| 67.5% |   4.63s | 78,271 | `Parser.addtoken`                      | `./blib2to3/pgen2/parse.py:230`                |
| 23.6% |   1.62s | 85,169 | `TokenProxy.__next__`                  | `./blib2to3/pgen2/driver.py:80`                |
|  1.9% | 127.3ms | 78,274 | `Logger.debug`                         | `/usr/lib/python3.11/logging/__init__.py:1467` |
|  0.7% |  46.3ms | 85,166 | `<method 'endswith' of 'str' objects>` | `builtins`                                     |
|  0.5% |  33.4ms | 78,271 | `cast`                                 | `/usr/lib/python3.11/typing.py:2214`           |

##### `assert_stable` (`./black/__init__.py:1543`)

|      % |  Time | Calls | Callee             | Location                   |
| -----: | ----: | ----: | ------------------ | -------------------------- |
| 100.0% | 5.95s |     1 | `_format_str_once` | `./black/__init__.py:1215` |

##### `LineGenerator.visit_simple_stmt` (`./black/linegen.py:295`)

|     % |   Time | Calls | Callee                        | Location                 |
| ----: | -----: | ----: | ----------------------------- | ------------------------ |
| 97.6% |  4.80s | 6,903 | `LineGenerator.visit_default` | `./black/linegen.py:134` |
|  0.7% | 32.8ms | 5,589 | `is_stub_suite`               | `./black/nodes.py:796`   |
|  0.6% | 28.1ms | 7,308 | `LineGenerator.line`          | `./black/linegen.py:109` |
|  0.2% |  9.4ms | 5,589 | `is_arith_like`               | `./black/nodes.py:543`   |

##### `<method 'join' of 'str' objects>` (`builtins`)

|     % |   Time |   Calls | Callee           | Location                                          |
| ----: | -----: | ------: | ---------------- | ------------------------------------------------- |
| 96.2% |  3.21s | 195,574 | `_stringify_ast` | `./black/parsing.py:182`                          |
| <0.1% |  0.2ms |     321 | `<genexpr>`      | `/usr/lib/python3.11/dataclasses.py:425`          |
| <0.1% | 45.0µs |      32 | `<genexpr>`      | `/usr/lib/python3.11/dataclasses.py:603`          |
| <0.1% | 29.3µs |      53 | `<genexpr>`      | `/usr/lib/python3.11/collections/__init__.py:422` |
| <0.1% | 16.7µs |       3 | `Node.__str__`   | `./blib2to3/pytree.py:276`                        |

##### `next` (`builtins`)

|     % |    Time |  Calls | Callee            | Location                           |
| ----: | ------: | -----: | ----------------- | ---------------------------------- |
| 84.6% |   1.42s | 85,169 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:554` |
|  8.2% | 137.3ms | 10,179 | `hug_power_op`    | `./black/trans.py:81`              |
| <0.1% |   0.6ms |    758 | `<genexpr>`       | `./black/lines.py:318`             |
| <0.1% |   0.5ms |    758 | `<genexpr>`       | `./black/lines.py:320`             |
| <0.1% |   0.4ms |    330 | `<genexpr>`       | `./black/brackets.py:364`          |

##### `any` (`builtins`)

|     % |    Time |   Calls | Callee      | Location                           |
| ----: | ------: | ------: | ----------- | ---------------------------------- |
| 74.9% | 449.5ms | 135,402 | `<genexpr>` | `./blib2to3/pgen2/tokenize.py:460` |
|  2.8% |  16.9ms |  28,083 | `<genexpr>` | `./black/__init__.py:1403`         |
|  2.5% |  15.2ms |   2,842 | `<genexpr>` | `./black/lines.py:335`             |
|  1.8% |  11.0ms |   8,103 | `<genexpr>` | `./black/comments.py:415`          |
|  1.3% |   7.6ms |   3,165 | `<genexpr>` | `./black/lines.py:445`             |

##### `len` (`builtins`)

|     % |   Time | Calls | Callee                 | Location                                |
| ----: | -----: | ----: | ---------------------- | --------------------------------------- |
|  0.4% |  1.5ms | 1,104 | `SubPattern.__len__`   | `/usr/lib/python3.11/re/_parser.py:158` |
| <0.1% | 11.2µs |     8 | `_PathParents.__len__` | `/usr/lib/python3.11/pathlib.py:435`    |

##### `isinstance` (`builtins`)

|    % |  Time | Calls | Callee              | Location           |
| ---: | ----: | ----: | ------------------- | ------------------ |
| 0.1% | 0.4ms |    39 | `__instancecheck__` | `<frozen abc>:117` |

##### `<method 'extend' of 'list' objects>` (`builtins`)

|     % |    Time | Calls | Callee           | Location                                      |
| ----: | ------: | ----: | ---------------- | --------------------------------------------- |
| 97.6% | 287.5ms | 3,345 | `transform_line` | `./black/linegen.py:601`                      |
| <0.1% |   0.1ms |   136 | `<genexpr>`      | `<frozen importlib._bootstrap_external>:1565` |

##### `parse` (`/usr/lib/python3.11/ast.py:33`)

|      % |    Time | Calls | Callee       | Location   |
| -----: | ------: | ----: | ------------ | ---------- |
| 100.0% | 252.3ms |     2 | `compile`    | `builtins` |
|  <0.1% |   1.0µs |     2 | `isinstance` | `builtins` |

##### `_find_and_load` (`<frozen importlib._bootstrap>:1167`)

|      % |    Time | Calls | Callee                             | Location                             |
| -----: | ------: | ----: | ---------------------------------- | ------------------------------------ |
| 100.0% | 228.6ms |   164 | `_find_and_load_unlocked`          | `<frozen importlib._bootstrap>:1122` |
|   1.2% |   2.6ms |   164 | `_ModuleLockManager.__enter__`     | `<frozen importlib._bootstrap>:169`  |
|   0.5% |   1.1ms |   164 | `_ModuleLockManager.__exit__`      | `<frozen importlib._bootstrap>:173`  |
|   0.3% |   0.7ms |   162 | `cb`                               | `<frozen importlib._bootstrap>:198`  |
|   0.1% |   0.2ms |   328 | `<method 'get' of 'dict' objects>` | `builtins`                           |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>:1122`)

|     % |    Time | Calls | Callee                                   | Location                             |
| ----: | ------: | ----: | ---------------------------------------- | ------------------------------------ |
| 99.8% | 228.1ms |   144 | `_load_unlocked`                         | `<frozen importlib._bootstrap>:666`  |
| 12.3% |  28.1ms |   160 | `_find_spec`                             | `<frozen importlib._bootstrap>:1056` |
|  3.7% |   8.6ms |    12 | `_call_with_frames_removed`              | `<frozen importlib._bootstrap>:233`  |
|  0.1% |   0.1ms |   251 | `<method 'rpartition' of 'str' objects>` | `builtins`                           |
|  0.1% |   0.1ms |    87 | `setattr`                                | `builtins`                           |

##### `_load_unlocked` (`<frozen importlib._bootstrap>:666`)

|      % |    Time | Calls | Callee                            | Location                                      |
| -----: | ------: | ----: | --------------------------------- | --------------------------------------------- |
| 100.0% | 228.0ms |   125 | `SourceFileLoader.exec_module`    | `<frozen importlib._bootstrap_external>:934`  |
|   4.2% |   9.6ms |   144 | `module_from_spec`                | `<frozen importlib._bootstrap>:566`           |
|   1.3% |   3.0ms |     2 | `exec_module`                     | `<frozen importlib._bootstrap>:977`           |
|   0.5% |   1.1ms |     6 | `ExtensionFileLoader.exec_module` | `<frozen importlib._bootstrap_external>:1239` |
|   0.1% |   0.1ms |    11 | `exec_module`                     | `<frozen importlib._bootstrap>:780`           |

##### `SourceFileLoader.exec_module` (`<frozen importlib._bootstrap_external>:934`)

|     % |    Time | Calls | Callee                      | Location                                      |
| ----: | ------: | ----: | --------------------------- | --------------------------------------------- |
| 99.7% | 227.4ms |   125 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233`           |
| 13.2% |  30.0ms |   125 | `SourceFileLoader.get_code` | `<frozen importlib._bootstrap_external>:1007` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`)

|      % |    Time | Calls | Callee           | Location   |
| -----: | ------: | ----: | ---------------- | ---------- |
| 100.0% | 227.4ms |   125 | `exec`           | `builtins` |
|  27.7% |  62.9ms |    22 | `__import__`     | `builtins` |
|   0.9% |   2.0ms |     6 | `create_dynamic` | `_imp`     |
|   0.5% |   1.1ms |     6 | `exec_dynamic`   | `_imp`     |
|   0.1% |   0.3ms |    11 | `create_builtin` | `_imp`     |

##### `getattr` (`builtins`)

|     % |  Time | Calls | Callee                      | Location                             |
| ----: | ----: | ----: | --------------------------- | ------------------------------------ |
|  0.1% | 0.1ms |    18 | `__getattr__`               | `/usr/lib/python3.11/enum.py:775`    |
| <0.1% | 0.1ms |    23 | `_GenericAlias.__getattr__` | `/usr/lib/python3.11/typing.py:1267` |

##### `Logger.debug` (`/usr/lib/python3.11/logging/__init__.py:1467`)

|     % |   Time |  Calls | Callee                | Location                                       |
| ----: | -----: | -----: | --------------------- | ---------------------------------------------- |
| 35.6% | 45.3ms | 78,274 | `Logger.isEnabledFor` | `/usr/lib/python3.11/logging/__init__.py:1734` |

##### `<built-in method __new__ of type object at 0x942fc8>` (`builtins`)

|    % |  Time | Calls | Callee                       | Location                             |
| ---: | ----: | ----: | ---------------------------- | ------------------------------------ |
| 1.9% | 2.0ms |    65 | `_proto_member.__set_name__` | `/usr/lib/python3.11/enum.py:237`    |
| 0.4% | 0.5ms |    19 | `__init_subclass__`          | `/usr/lib/python3.11/typing.py:1820` |
| 0.1% | 0.1ms |     7 | `__init_subclass__`          | `/usr/lib/python3.11/typing.py:2011` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py:272`)

|     % |   Time | Calls | Callee              | Location                                  |
| ----: | -----: | ----: | ------------------- | ----------------------------------------- |
| 81.3% | 84.3ms |    60 | `compile`           | `/usr/lib/python3.11/re/_compiler.py:738` |
|  2.0% |  2.1ms | 2,425 | `isinstance`        | `builtins`                                |
|  0.8% |  0.9ms |   120 | `RegexFlag.__and__` | `/usr/lib/python3.11/enum.py:1504`        |
|  0.1% |  0.1ms |    60 | `isstring`          | `/usr/lib/python3.11/re/_compiler.py:568` |
|  0.1% |  0.1ms |    23 | `property.__get__`  | `/usr/lib/python3.11/enum.py:192`         |

##### `compile` (`/usr/lib/python3.11/re/_compiler.py:738`)

|     % |   Time | Calls | Callee         | Location                                  |
| ----: | -----: | ----: | -------------- | ----------------------------------------- |
| 65.8% | 55.5ms |    60 | `parse`        | `/usr/lib/python3.11/re/_parser.py:970`   |
| 32.9% | 27.8ms |    60 | `_code`        | `/usr/lib/python3.11/re/_compiler.py:571` |
|  0.2% |  0.2ms |   120 | `State.groups` | `/usr/lib/python3.11/re/_parser.py:79`    |
|  0.2% |  0.1ms |    60 | `compile`      | `_sre`                                    |
|  0.1% |  0.1ms |    60 | `isstring`     | `/usr/lib/python3.11/re/_compiler.py:568` |

##### `compile` (`/usr/lib/python3.11/re/__init__.py:225`)

|     % |   Time | Calls | Callee     | Location                                 |
| ----: | -----: | ----: | ---------- | ---------------------------------------- |
| 99.9% | 84.0ms |    57 | `_compile` | `/usr/lib/python3.11/re/__init__.py:272` |

##### `Sentinel.__hash__` (`/usr/lib/python3.11/enum.py:1229`)

|     % |   Time |  Calls | Callee | Location   |
| ----: | -----: | -----: | ------ | ---------- |
| 29.6% | 21.2ms | 38,154 | `hash` | `builtins` |

##### `__import__` (`builtins`)

|     % |   Time | Calls | Callee                | Location                             |
| ----: | -----: | ----: | --------------------- | ------------------------------------ |
| 99.8% | 62.8ms |    22 | `_find_and_load`      | `<frozen importlib._bootstrap>:1167` |
|  0.2% |  0.1ms |    11 | `_lock_unlock_module` | `<frozen importlib._bootstrap>:216`  |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>:1209`)

|     % |   Time | Calls | Callee                               | Location                            |
| ----: | -----: | ----: | ------------------------------------ | ----------------------------------- |
| 99.7% | 57.3ms |    10 | `_call_with_frames_removed`          | `<frozen importlib._bootstrap>:233` |
|  0.1% | 44.9µs |    54 | `hasattr`                            | `builtins`                          |
| <0.1% | 23.2µs |    54 | `isinstance`                         | `builtins`                          |
| <0.1% | 12.9µs |    10 | `<method 'format' of 'str' objects>` | `builtins`                          |

##### `__build_class__` (`builtins`)

|     % |   Time | Calls | Callee            | Location                                                         |
| ----: | -----: | ----: | ----------------- | ---------------------------------------------------------------- |
| 31.0% | 17.4ms |     1 | `Specifier`       | `/venv/lib/python3.11/site-packages/packaging/specifiers.py:236` |
| 11.4% |  6.4ms |     1 | `Version`         | `/venv/lib/python3.11/site-packages/packaging/version.py:355`    |
|  6.0% |  3.4ms |     9 | `__new__`         | `/usr/lib/python3.11/enum.py:488`                                |
|  4.6% |  2.6ms |     1 | `_WindowsFlavour` | `/usr/lib/python3.11/pathlib.py:111`                             |
|  4.2% |  2.4ms |     1 | `StrFormatStyle`  | `/usr/lib/python3.11/logging/__init__.py:454`                    |

##### `parse` (`/usr/lib/python3.11/re/_parser.py:970`)

|     % |   Time | Calls | Callee               | Location                                |
| ----: | -----: | ----: | -------------------- | --------------------------------------- |
| 98.4% | 54.6ms |    60 | `_parse_sub`         | `/usr/lib/python3.11/re/_parser.py:447` |
|  0.5% |  0.3ms |    60 | `Tokenizer.__init__` | `/usr/lib/python3.11/re/_parser.py:222` |
|  0.2% |  0.1ms |    60 | `fix_flags`          | `/usr/lib/python3.11/re/_parser.py:954` |
|  0.1% |  0.1ms |    60 | `State.__init__`     | `/usr/lib/python3.11/re/_parser.py:73`  |

##### `_parse_sub` (`/usr/lib/python3.11/re/_parser.py:447`)

|     % |   Time | Calls | Callee                   | Location                                |
| ----: | -----: | ----: | ------------------------ | --------------------------------------- |
| 98.9% | 54.0ms |   616 | `_parse`                 | `/usr/lib/python3.11/re/_parser.py:507` |
|  1.1% |  0.6ms |   616 | `Tokenizer.match`        | `/usr/lib/python3.11/re/_parser.py:247` |
|  0.9% |  0.5ms |   361 | `Tokenizer.tell`         | `/usr/lib/python3.11/re/_parser.py:284` |
|  0.8% |  0.4ms |   479 | `len`                    | `builtins`                              |
|  0.7% |  0.4ms |   267 | `SubPattern.__getitem__` | `/usr/lib/python3.11/re/_parser.py:162` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py:507`)

|     % |   Time | Calls | Callee                   | Location                                |
| ----: | -----: | ----: | ------------------------ | --------------------------------------- |
| 84.6% | 45.7ms |   301 | `_parse_sub`             | `/usr/lib/python3.11/re/_parser.py:447` |
| 22.8% | 12.3ms | 8,345 | `Tokenizer.get`          | `/usr/lib/python3.11/re/_parser.py:252` |
|  8.8% |  4.8ms | 3,059 | `SubPattern.__getitem__` | `/usr/lib/python3.11/re/_parser.py:162` |
|  5.7% |  3.1ms |   150 | `State.closegroup`       | `/usr/lib/python3.11/re/_parser.py:94`  |
|  3.9% |  2.1ms | 1,517 | `SubPattern.append`      | `/usr/lib/python3.11/re/_parser.py:170` |

##### `Logger.isEnabledFor` (`/usr/lib/python3.11/logging/__init__.py:1734`)

|     % |  Time | Calls | Callee                     | Location                                       |
| ----: | ----: | ----: | -------------------------- | ---------------------------------------------- |
| <0.1% | 4.5µs |     1 | `_acquireLock`             | `/usr/lib/python3.11/logging/__init__.py:228`  |
| <0.1% | 2.6µs |     1 | `_releaseLock`             | `/usr/lib/python3.11/logging/__init__.py:237`  |
| <0.1% | 1.9µs |     1 | `Logger.getEffectiveLevel` | `/usr/lib/python3.11/logging/__init__.py:1720` |
| <0.1% | 0.6µs |     1 | `Manager.disable`          | `/usr/lib/python3.11/logging/__init__.py:1319` |

##### `SourceFileLoader.get_code` (`<frozen importlib._bootstrap_external>:1007`)

|     % |   Time | Calls | Callee                      | Location                                      |
| ----: | -----: | ----: | --------------------------- | --------------------------------------------- |
| 50.4% | 15.1ms |   125 | `_compile_bytecode`         | `<frozen importlib._bootstrap_external>:727`  |
| 27.8% |  8.3ms |   125 | `SourceFileLoader.get_data` | `<frozen importlib._bootstrap_external>:1127` |
|  7.0% |  2.1ms |   125 | `cache_from_source`         | `<frozen importlib._bootstrap_external>:437`  |
|  3.3% |  1.0ms |   125 | `_classify_pyc`             | `<frozen importlib._bootstrap_external>:642`  |
|  2.7% |  0.8ms |   125 | `_validate_timestamp_pyc`   | `<frozen importlib._bootstrap_external>:675`  |

##### `_find_spec` (`<frozen importlib._bootstrap>:1056`)

|     % |   Time | Calls | Callee                          | Location                                                            |
| ----: | -----: | ----: | ------------------------------- | ------------------------------------------------------------------- |
| 80.2% | 22.5ms |   147 | `find_spec`                     | `<frozen importlib._bootstrap_external>:1496`                       |
|  3.2% |  0.9ms |   616 | `_ImportLockContext.__exit__`   | `<frozen importlib._bootstrap>:1032`                                |
|  3.1% |  0.9ms |   616 | `_ImportLockContext.__enter__`  | `<frozen importlib._bootstrap>:1028`                                |
|  2.9% |  0.8ms |   160 | `DistutilsMetaFinder.find_spec` | `/venv/lib/python3.11/site-packages/_distutils_hack/__init__.py:89` |
|  2.1% |  0.6ms |   149 | `find_spec`                     | `<frozen importlib._bootstrap>:922`                                 |

##### `_code` (`/usr/lib/python3.11/re/_compiler.py:571`)

|     % |   Time | Calls | Callee                                | Location                                  |
| ----: | -----: | ----: | ------------------------------------- | ----------------------------------------- |
| 88.1% | 24.4ms |    60 | `_compile`                            | `/usr/lib/python3.11/re/_compiler.py:37`  |
| 10.9% |  3.0ms |    60 | `_compile_info`                       | `/usr/lib/python3.11/re/_compiler.py:509` |
|  0.1% | 27.7µs |    60 | `<method 'append' of 'list' objects>` | `builtins`                                |
