# Execution time profile

Spent 22.89s.

| Category         |     % |    Time |
| ---------------- | ----: | ------: |
| Ours             | 83.0% |  18.99s |
| Native           | 15.2% |   3.47s |
| Standard library |  1.8% | 421.0ms |
| Third-party      | <0.1% |   7.5ms |

Paths starting with `./` or `../` are relative to `/src/black/src/`.

## Hottest functions

### Self time

Functions with the most time spent within the function body, excluding callees.

|    % |    Time |     Calls |    Mean | Function                              | Location                           |
| ---: | ------: | --------: | ------: | ------------------------------------- | ---------------------------------- |
| 7.0% |   1.61s | 1,302,758 |   1.2µs | `_stringify_ast`                      | `./black/parsing.py:174`           |
| 5.2% |   1.19s | 1,107,184 |   1.1µs | `_stringify_ast_with_new_parent`      | `./black/parsing.py:166`           |
| 4.8% |   1.09s |    78,271 |  13.9µs | `Parser._addtoken`                    | `./blib2to3/pgen2/parse.py:290`    |
| 4.7% |   1.08s | 1,065,663 |   1.0µs | `Node.pre_order`                      | `./blib2to3/pytree.py:314`         |
| 4.1% | 945.5ms |   352,370 |   2.7µs | `Parser.pop`                          | `./blib2to3/pgen2/parse.py:398`    |
| 3.4% | 789.3ms |   728,522 |   1.1µs | `Node.leaves`                         | `./blib2to3/pytree.py:221`         |
| 2.8% | 638.0ms |   430,641 |   1.5µs | `convert`                             | `./blib2to3/pytree.py:486`         |
| 2.5% | 579.5ms |   172,187 |   3.4µs | `LineGenerator.visit_default`         | `./black/linegen.py:134`           |
| 2.5% | 570.4ms |    96,059 |   5.9µs | `Line.append`                         | `./black/lines.py:63`              |
| 2.4% | 547.2ms |    85,172 |   6.4µs | `generate_tokens`                     | `./blib2to3/pgen2/tokenize.py:565` |
| 2.2% | 506.9ms | 1,013,778 |   0.5µs | `<method 'append' of 'list' objects>` | `builtins`                         |
| 2.1% | 477.8ms |   352,367 |   1.4µs | `Parser.push`                         | `./blib2to3/pgen2/parse.py:386`    |
| 2.0% | 456.5ms |   217,805 |   2.1µs | `LineGenerator.visit`                 | `./black/nodes.py:163`             |
| 2.0% | 447.8ms |    86,695 |   5.2µs | `BracketTracker.mark`                 | `./black/brackets.py:70`           |
| 1.9% | 432.1ms |         3 | 144.0ms | `Driver.parse_tokens`                 | `./blib2to3/pgen2/driver.py:114`   |
| 1.7% | 379.9ms |   849,120 |   0.4µs | `len`                                 | `builtins`                         |
| 1.6% | 369.2ms |   758,543 |   0.5µs | `isinstance`                          | `builtins`                         |
| 1.5% | 339.9ms |    91,763 |   3.7µs | `normalize_trailing_prefix`           | `./black/comments.py:127`          |
| 1.5% | 339.7ms |   237,450 |   1.4µs | `Leaf.prefix`                         | `./blib2to3/pytree.py:480`         |
| 1.4% | 323.6ms |   381,743 |   0.8µs | `Leaf.changed`                        | `./blib2to3/pytree.py:171`         |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Ours

|    % |    Time |     Calls |    Mean | Function                         | Location                           |
| ---: | ------: | --------: | ------: | -------------------------------- | ---------------------------------- |
| 7.0% |   1.61s | 1,302,758 |   1.2µs | `_stringify_ast`                 | `./black/parsing.py:174`           |
| 5.2% |   1.19s | 1,107,184 |   1.1µs | `_stringify_ast_with_new_parent` | `./black/parsing.py:166`           |
| 4.8% |   1.09s |    78,271 |  13.9µs | `Parser._addtoken`               | `./blib2to3/pgen2/parse.py:290`    |
| 4.7% |   1.08s | 1,065,663 |   1.0µs | `Node.pre_order`                 | `./blib2to3/pytree.py:314`         |
| 4.1% | 945.5ms |   352,370 |   2.7µs | `Parser.pop`                     | `./blib2to3/pgen2/parse.py:398`    |
| 3.4% | 789.3ms |   728,522 |   1.1µs | `Node.leaves`                    | `./blib2to3/pytree.py:221`         |
| 2.8% | 638.0ms |   430,641 |   1.5µs | `convert`                        | `./blib2to3/pytree.py:486`         |
| 2.5% | 579.5ms |   172,187 |   3.4µs | `LineGenerator.visit_default`    | `./black/linegen.py:134`           |
| 2.5% | 570.4ms |    96,059 |   5.9µs | `Line.append`                    | `./black/lines.py:63`              |
| 2.4% | 547.2ms |    85,172 |   6.4µs | `generate_tokens`                | `./blib2to3/pgen2/tokenize.py:565` |
| 2.1% | 477.8ms |   352,367 |   1.4µs | `Parser.push`                    | `./blib2to3/pgen2/parse.py:386`    |
| 2.0% | 456.5ms |   217,805 |   2.1µs | `LineGenerator.visit`            | `./black/nodes.py:163`             |
| 2.0% | 447.8ms |    86,695 |   5.2µs | `BracketTracker.mark`            | `./black/brackets.py:70`           |
| 1.9% | 432.1ms |         3 | 144.0ms | `Driver.parse_tokens`            | `./blib2to3/pgen2/driver.py:114`   |
| 1.5% | 339.9ms |    91,763 |   3.7µs | `normalize_trailing_prefix`      | `./black/comments.py:127`          |
| 1.5% | 339.7ms |   237,450 |   1.4µs | `Leaf.prefix`                    | `./blib2to3/pytree.py:480`         |
| 1.4% | 323.6ms |   381,743 |   0.8µs | `Leaf.changed`                   | `./blib2to3/pytree.py:171`         |
| 1.3% | 299.8ms |         3 |  99.9ms | `get_features_used`              | `./black/__init__.py:1307`         |
| 1.2% | 276.8ms |   170,201 |   1.6µs | `LineGenerator.visit_default`    | `./black/nodes.py:187`             |
| 1.2% | 271.1ms |    35,150 |   7.7µs | `Line.__str__`                   | `./black/lines.py:490`             |

##### Native

|    % |    Time |     Calls |   Mean | Function                                               | Location   |
| ---: | ------: | --------: | -----: | ------------------------------------------------------ | ---------- |
| 2.2% | 506.9ms | 1,013,778 |  0.5µs | `<method 'append' of 'list' objects>`                  | `builtins` |
| 1.7% | 379.9ms |   849,120 |  0.4µs | `len`                                                  | `builtins` |
| 1.6% | 369.2ms |   758,543 |  0.5µs | `isinstance`                                           | `builtins` |
| 1.0% | 239.1ms |        59 |  4.1ms | `compile`                                              | `builtins` |
| 0.9% | 198.8ms |   407,805 |  0.5µs | `id`                                                   | `builtins` |
| 0.9% | 197.2ms |   404,388 |  0.5µs | `<method 'pop' of 'list' objects>`                     | `builtins` |
| 0.7% | 168.1ms |    83,133 |  2.0µs | `<method 'match' of 're.Pattern' objects>`             | `builtins` |
| 0.7% | 162.4ms |     6,787 | 23.9µs | `<method 'join' of 'str' objects>`                     | `builtins` |
| 0.6% | 142.3ms |   216,213 |  0.7µs | `getattr`                                              | `builtins` |
| 0.5% | 121.1ms |   121,647 |  1.0µs | `next`                                                 | `builtins` |
| 0.5% | 114.7ms |   148,079 |  0.8µs | `<built-in method __new__ of type object at 0x942fc8>` | `builtins` |
| 0.4% | 100.1ms |    15,239 |  6.6µs | `any`                                                  | `builtins` |
| 0.4% |  85.0ms |   165,303 |  0.5µs | `<method 'get' of 'dict' objects>`                     | `builtins` |
| 0.3% |  72.5ms |   140,529 |  0.5µs | `<method 'startswith' of 'str' objects>`               | `builtins` |
| 0.3% |  63.8ms |   105,517 |  0.6µs | `<method 'count' of 'str' objects>`                    | `builtins` |
| 0.3% |  57.3ms |   109,407 |  0.5µs | `<method 'strip' of 'str' objects>`                    | `builtins` |
| 0.2% |  51.8ms |    89,731 |  0.6µs | `<method 'endswith' of 'str' objects>`                 | `builtins` |
| 0.2% |  40.7ms |    45,951 |  0.9µs | `<method 'add' of 'set' objects>`                      | `builtins` |
| 0.2% |  38.5ms |    72,627 |  0.5µs | `<method 'span' of 're.Match' objects>`                | `builtins` |
| 0.1% |  30.0ms |    46,478 |  0.6µs | `sorted`                                               | `builtins` |

##### Standard library

|     % |   Time |  Calls |   Mean | Function                          | Location                                       |
| ----: | -----: | -----: | -----: | --------------------------------- | ---------------------------------------------- |
|  0.4% | 92.2ms | 78,274 |  1.2µs | `Logger.debug`                    | `/usr/lib/python3.11/logging/__init__.py:1467` |
|  0.2% | 49.4ms | 78,353 |  0.6µs | `cast`                            | `/usr/lib/python3.11/typing.py:2214`           |
|  0.2% | 44.6ms | 38,136 |  1.2µs | `Sentinel.__hash__`               | `/usr/lib/python3.11/enum.py:1229`             |
|  0.2% | 42.4ms | 78,274 |  0.5µs | `Logger.isEnabledFor`             | `/usr/lib/python3.11/logging/__init__.py:1734` |
|  0.1% | 17.3ms |    616 | 28.1µs | `_parse`                          | `/usr/lib/python3.11/re/_parser.py:507`        |
|  0.1% | 14.5ms |  2,370 |  6.1µs | `_compile`                        | `/usr/lib/python3.11/re/__init__.py:272`       |
| <0.1% | 10.2ms |    962 | 10.6µs | `_compile`                        | `/usr/lib/python3.11/re/_compiler.py:37`       |
| <0.1% |  9.8ms |  8,375 |  1.2µs | `Tokenizer.get`                   | `/usr/lib/python3.11/re/_parser.py:252`        |
| <0.1% |  8.7ms |  8,982 |  1.0µs | `_subx`                           | `/usr/lib/python3.11/re/__init__.py:315`       |
| <0.1% |  7.1ms |  6,306 |  1.1µs | `SubPattern.__getitem__`          | `/usr/lib/python3.11/re/_parser.py:162`        |
| <0.1% |  6.0ms |  9,619 |  0.6µs | `Tokenizer.__next`                | `/usr/lib/python3.11/re/_parser.py:231`        |
| <0.1% |  4.5ms |  4,053 |  1.1µs | `inner`                           | `/usr/lib/python3.11/typing.py:338`            |
| <0.1% |  4.4ms |  1,840 |  2.4µs | `_path_join`                      | `<frozen importlib._bootstrap_external>:126`   |
| <0.1% |  4.0ms |  1,096 |  3.7µs | `SubPattern.getwidth`             | `/usr/lib/python3.11/re/_parser.py:172`        |
| <0.1% |  3.6ms |  1,242 |  2.9µs | `_LiteralSpecialForm.__getitem__` | `/usr/lib/python3.11/typing.py:467`            |
| <0.1% |  3.5ms |    342 | 10.2µs | `FileFinder.find_spec`            | `<frozen importlib._bootstrap_external>:1604`  |
| <0.1% |  3.0ms |    361 |  8.4µs | `_parse_sub`                      | `/usr/lib/python3.11/re/_parser.py:447`        |
| <0.1% |  3.0ms |  1,840 |  1.6µs | `<listcomp>`                      | `<frozen importlib._bootstrap_external>:128`   |
| <0.1% |  2.9ms |    663 |  4.4µs | `search`                          | `/usr/lib/python3.11/re/__init__.py:173`       |
| <0.1% |  2.8ms |    323 |  8.8µs | `_optimize_charset`               | `/usr/lib/python3.11/re/_compiler.py:241`      |

### Total time

Functions with the most time spent within the function and its callees, counting recursive calls once. Means divide by every call, including recursive ones.

|      % |   Time |   Calls |    Mean | Function                          | Location                                                    |
| -----: | -----: | ------: | ------: | --------------------------------- | ----------------------------------------------------------- |
| 100.0% | 22.88s |     215 | 106.4ms | `exec`                            | `builtins`                                                  |
| 100.0% | 22.88s |       1 |  22.88s | `<module>`                        | `/venv/bin/black:1`                                         |
|  99.0% | 22.67s |       1 |  22.67s | `patched_main`                    | `./black/__init__.py:1594`                                  |
|  99.0% | 22.67s |       1 |  22.67s | `Command.__call__`                | `/venv/lib/python3.11/site-packages/click/core.py:1651`     |
|  99.0% | 22.67s |       1 |  22.67s | `Command.main`                    | `/venv/lib/python3.11/site-packages/click/core.py:1483`     |
|  99.0% | 22.66s |       1 |  22.66s | `Command.invoke`                  | `/venv/lib/python3.11/site-packages/click/core.py:1400`     |
|  99.0% | 22.66s |       1 |  22.66s | `Context.invoke`                  | `/venv/lib/python3.11/site-packages/click/core.py:861`      |
|  99.0% | 22.66s |       1 |  22.66s | `new_func`                        | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |
|  99.0% | 22.66s |       1 |  22.66s | `main`                            | `./black/__init__.py:244`                                   |
|  99.0% | 22.65s |       1 |  22.65s | `reformat_one`                    | `./black/__init__.py:860`                                   |
|  99.0% | 22.65s |       1 |  22.65s | `format_file_in_place`            | `./black/__init__.py:917`                                   |
|  99.0% | 22.65s |       1 |  22.65s | `format_file_contents`            | `./black/__init__.py:1054`                                  |
|  83.3% | 19.06s |       3 |   6.35s | `_format_str_once`                | `./black/__init__.py:1236`                                  |
|  58.6% | 13.42s |       1 |  13.42s | `format_str`                      | `./black/__init__.py:1189`                                  |
|  40.3% |  9.23s |       1 |   9.23s | `check_stability_and_equivalence` | `./black/__init__.py:1037`                                  |
|  31.8% |  7.27s |       3 |   2.42s | `lib2to3_parse`                   | `./black/parsing.py:55`                                     |
|  31.8% |  7.27s |       3 |   2.42s | `Driver.parse_string`             | `./blib2to3/pgen2/driver.py:198`                            |
|  31.8% |  7.27s |       3 |   2.42s | `Driver.parse_tokens`             | `./blib2to3/pgen2/driver.py:114`                            |
|  30.2% |  6.91s | 217,805 |  31.7µs | `LineGenerator.visit`             | `./black/nodes.py:163`                                      |
|  30.1% |  6.89s | 172,187 |  40.0µs | `LineGenerator.visit_default`     | `./black/linegen.py:134`                                    |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Ours

|      % |   Time |   Calls |   Mean | Function                          | Location                         |
| -----: | -----: | ------: | -----: | --------------------------------- | -------------------------------- |
| 100.0% | 22.88s |       1 | 22.88s | `<module>`                        | `/venv/bin/black:1`              |
|  99.0% | 22.67s |       1 | 22.67s | `patched_main`                    | `./black/__init__.py:1594`       |
|  99.0% | 22.66s |       1 | 22.66s | `main`                            | `./black/__init__.py:244`        |
|  99.0% | 22.65s |       1 | 22.65s | `reformat_one`                    | `./black/__init__.py:860`        |
|  99.0% | 22.65s |       1 | 22.65s | `format_file_in_place`            | `./black/__init__.py:917`        |
|  99.0% | 22.65s |       1 | 22.65s | `format_file_contents`            | `./black/__init__.py:1054`       |
|  83.3% | 19.06s |       3 |  6.35s | `_format_str_once`                | `./black/__init__.py:1236`       |
|  58.6% | 13.42s |       1 | 13.42s | `format_str`                      | `./black/__init__.py:1189`       |
|  40.3% |  9.23s |       1 |  9.23s | `check_stability_and_equivalence` | `./black/__init__.py:1037`       |
|  31.8% |  7.27s |       3 |  2.42s | `lib2to3_parse`                   | `./black/parsing.py:55`          |
|  31.8% |  7.27s |       3 |  2.42s | `Driver.parse_string`             | `./blib2to3/pgen2/driver.py:198` |
|  31.8% |  7.27s |       3 |  2.42s | `Driver.parse_tokens`             | `./blib2to3/pgen2/driver.py:114` |
|  30.2% |  6.91s | 217,805 | 31.7µs | `LineGenerator.visit`             | `./black/nodes.py:163`           |
|  30.1% |  6.89s | 172,187 | 40.0µs | `LineGenerator.visit_default`     | `./black/linegen.py:134`         |
|  30.0% |  6.87s | 170,201 | 40.4µs | `LineGenerator.visit_default`     | `./black/nodes.py:187`           |
|  29.3% |  6.71s |  26,757 |  0.3ms | `LineGenerator.visit_stmt`        | `./black/linegen.py:199`         |
|  28.8% |  6.58s |  30,966 |  0.2ms | `LineGenerator.visit_suite`       | `./black/linegen.py:288`         |
|  28.5% |  6.52s |  10,968 |  0.6ms | `LineGenerator.visit_funcdef`     | `./black/linegen.py:254`         |
|  24.7% |  5.65s |       1 |  5.65s | `assert_stable`                   | `./black/__init__.py:1557`       |
|  22.5% |  5.14s |  78,271 |  0.1ms | `Parser.addtoken`                 | `./blib2to3/pgen2/parse.py:242`  |

##### Native

|      % |    Time |     Calls |    Mean | Function                                               | Location   |
| -----: | ------: | --------: | ------: | ------------------------------------------------------ | ---------- |
| 100.0% |  22.88s |       215 | 106.4ms | `exec`                                                 | `builtins` |
|  14.6% |   3.33s |     6,787 |   0.5ms | `<method 'join' of 'str' objects>`                     | `builtins` |
|   6.3% |   1.45s |   121,647 |  11.9µs | `next`                                                 | `builtins` |
|   2.2% | 506.9ms | 1,013,778 |   0.5µs | `<method 'append' of 'list' objects>`                  | `builtins` |
|   1.7% | 381.1ms |   849,120 |   0.4µs | `len`                                                  | `builtins` |
|   1.6% | 369.6ms |   758,543 |   0.5µs | `isinstance`                                           | `builtins` |
|   1.5% | 345.9ms |    15,239 |  22.7µs | `any`                                                  | `builtins` |
|   1.2% | 268.8ms |    12,289 |  21.9µs | `<method 'extend' of 'list' objects>`                  | `builtins` |
|   1.0% | 239.1ms |        59 |   4.1ms | `compile`                                              | `builtins` |
|   0.9% | 198.8ms |   407,805 |   0.5µs | `id`                                                   | `builtins` |
|   0.9% | 197.2ms |   404,388 |   0.5µs | `<method 'pop' of 'list' objects>`                     | `builtins` |
|   0.7% | 168.1ms |    83,133 |   2.0µs | `<method 'match' of 're.Pattern' objects>`             | `builtins` |
|   0.6% | 142.4ms |   216,213 |   0.7µs | `getattr`                                              | `builtins` |
|   0.5% | 116.6ms |   148,079 |   0.8µs | `<built-in method __new__ of type object at 0x942fc8>` | `builtins` |
|   0.4% |  85.0ms |   165,303 |   0.5µs | `<method 'get' of 'dict' objects>`                     | `builtins` |
|   0.3% |  72.5ms |   140,529 |   0.5µs | `<method 'startswith' of 'str' objects>`               | `builtins` |
|   0.3% |  69.6ms |        23 |   3.0ms | `__import__`                                           | `builtins` |
|   0.3% |  63.8ms |   105,517 |   0.6µs | `<method 'count' of 'str' objects>`                    | `builtins` |
|   0.3% |  58.6ms |       366 |   0.2ms | `__build_class__`                                      | `builtins` |
|   0.3% |  57.3ms |   109,407 |   0.5µs | `<method 'strip' of 'str' objects>`                    | `builtins` |

##### Standard library

|    % |    Time |  Calls |    Mean | Function                       | Location                                       |
| ---: | ------: | -----: | ------: | ------------------------------ | ---------------------------------------------- |
| 1.0% | 238.6ms |      2 | 119.3ms | `parse`                        | `/usr/lib/python3.11/ast.py:33`                |
| 1.0% | 219.4ms |    164 |   1.3ms | `_find_and_load`               | `<frozen importlib._bootstrap>:1167`           |
| 1.0% | 219.4ms |    164 |   1.3ms | `_find_and_load_unlocked`      | `<frozen importlib._bootstrap>:1122`           |
| 1.0% | 218.9ms |    144 |   1.5ms | `_load_unlocked`               | `<frozen importlib._bootstrap>:666`            |
| 1.0% | 218.8ms |    125 |   1.8ms | `SourceFileLoader.exec_module` | `<frozen importlib._bootstrap_external>:934`   |
| 1.0% | 218.5ms |    332 |   0.7ms | `_call_with_frames_removed`    | `<frozen importlib._bootstrap>:233`            |
| 0.6% | 134.6ms | 78,274 |   1.7µs | `Logger.debug`                 | `/usr/lib/python3.11/logging/__init__.py:1467` |
| 0.5% | 112.5ms |  2,370 |  47.5µs | `_compile`                     | `/usr/lib/python3.11/re/__init__.py:272`       |
| 0.4% |  94.8ms |     60 |   1.6ms | `compile`                      | `/usr/lib/python3.11/re/_compiler.py:738`      |
| 0.4% |  94.0ms |     57 |   1.6ms | `compile`                      | `/usr/lib/python3.11/re/__init__.py:225`       |
| 0.3% |  65.3ms |     45 |   1.5ms | `_handle_fromlist`             | `<frozen importlib._bootstrap>:1209`           |
| 0.3% |  63.4ms | 38,136 |   1.7µs | `Sentinel.__hash__`            | `/usr/lib/python3.11/enum.py:1229`             |
| 0.3% |  62.9ms |     60 |   1.0ms | `parse`                        | `/usr/lib/python3.11/re/_parser.py:970`        |
| 0.3% |  62.1ms |    361 |   0.2ms | `_parse_sub`                   | `/usr/lib/python3.11/re/_parser.py:447`        |
| 0.3% |  61.5ms |    616 |   0.1ms | `_parse`                       | `/usr/lib/python3.11/re/_parser.py:507`        |
| 0.2% |  49.4ms | 78,353 |   0.6µs | `cast`                         | `/usr/lib/python3.11/typing.py:2214`           |
| 0.2% |  42.4ms | 78,274 |   0.5µs | `Logger.isEnabledFor`          | `/usr/lib/python3.11/logging/__init__.py:1734` |
| 0.1% |  30.9ms |     60 |   0.5ms | `_code`                        | `/usr/lib/python3.11/re/_compiler.py:571`      |
| 0.1% |  27.4ms |    962 |  28.5µs | `_compile`                     | `/usr/lib/python3.11/re/_compiler.py:37`       |
| 0.1% |  25.4ms |    160 |   0.2ms | `_find_spec`                   | `<frozen importlib._bootstrap>:1056`           |

#### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise.

##### `exec` (`builtins`)

|     % |    Time | Calls | Caller                      | Location                                 |
| ----: | ------: | ----: | --------------------------- | ---------------------------------------- |
|  1.0% | 218.4ms |   125 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233`      |
| <0.1% |   4.9ms |    87 | `_create_fn`                | `/usr/lib/python3.11/dataclasses.py:413` |
| <0.1% |   2.7ms |     2 | `exec_module`               | `<frozen importlib._bootstrap>:977`      |

##### `<module>` (`/venv/bin/black:1`)

|      % |   Time | Calls | Caller | Location   |
| -----: | -----: | ----: | ------ | ---------- |
| 100.0% | 22.88s |     1 | `exec` | `builtins` |

##### `patched_main` (`./black/__init__.py:1594`)

|      % |   Time | Calls | Caller     | Location            |
| -----: | -----: | ----: | ---------- | ------------------- |
| 100.0% | 22.67s |     1 | `<module>` | `/venv/bin/black:1` |

##### `Command.__call__` (`/venv/lib/python3.11/site-packages/click/core.py:1651`)

|      % |   Time | Calls | Caller         | Location                   |
| -----: | -----: | ----: | -------------- | -------------------------- |
| 100.0% | 22.67s |     1 | `patched_main` | `./black/__init__.py:1594` |

##### `Command.main` (`/venv/lib/python3.11/site-packages/click/core.py:1483`)

|      % |   Time | Calls | Caller             | Location                                                |
| -----: | -----: | ----: | ------------------ | ------------------------------------------------------- |
| 100.0% | 22.67s |     1 | `Command.__call__` | `/venv/lib/python3.11/site-packages/click/core.py:1651` |

##### `Command.invoke` (`/venv/lib/python3.11/site-packages/click/core.py:1400`)

|      % |   Time | Calls | Caller         | Location                                                |
| -----: | -----: | ----: | -------------- | ------------------------------------------------------- |
| 100.0% | 22.66s |     1 | `Command.main` | `/venv/lib/python3.11/site-packages/click/core.py:1483` |

##### `Context.invoke` (`/venv/lib/python3.11/site-packages/click/core.py:861`)

|      % |   Time | Calls | Caller           | Location                                                |
| -----: | -----: | ----: | ---------------- | ------------------------------------------------------- |
| 100.0% | 22.66s |     1 | `Command.invoke` | `/venv/lib/python3.11/site-packages/click/core.py:1400` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`)

|      % |   Time | Calls | Caller           | Location                                               |
| -----: | -----: | ----: | ---------------- | ------------------------------------------------------ |
| 100.0% | 22.66s |     1 | `Context.invoke` | `/venv/lib/python3.11/site-packages/click/core.py:861` |

##### `main` (`./black/__init__.py:244`)

|      % |   Time | Calls | Caller     | Location                                                    |
| -----: | -----: | ----: | ---------- | ----------------------------------------------------------- |
| 100.0% | 22.66s |     1 | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |

##### `reformat_one` (`./black/__init__.py:860`)

|      % |   Time | Calls | Caller | Location                  |
| -----: | -----: | ----: | ------ | ------------------------- |
| 100.0% | 22.65s |     1 | `main` | `./black/__init__.py:244` |

##### `format_file_in_place` (`./black/__init__.py:917`)

|      % |   Time | Calls | Caller         | Location                  |
| -----: | -----: | ----: | -------------- | ------------------------- |
| 100.0% | 22.65s |     1 | `reformat_one` | `./black/__init__.py:860` |

##### `format_file_contents` (`./black/__init__.py:1054`)

|      % |   Time | Calls | Caller                 | Location                  |
| -----: | -----: | ----: | ---------------------- | ------------------------- |
| 100.0% | 22.65s |     1 | `format_file_in_place` | `./black/__init__.py:917` |

##### `_format_str_once` (`./black/__init__.py:1236`)

|     % |   Time | Calls | Caller          | Location                   |
| ----: | -----: | ----: | --------------- | -------------------------- |
| 70.4% | 13.42s |     2 | `format_str`    | `./black/__init__.py:1189` |
| 29.6% |  5.65s |     1 | `assert_stable` | `./black/__init__.py:1557` |

##### `format_str` (`./black/__init__.py:1189`)

|      % |   Time | Calls | Caller                 | Location                   |
| -----: | -----: | ----: | ---------------------- | -------------------------- |
| 100.0% | 13.42s |     1 | `format_file_contents` | `./black/__init__.py:1054` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1037`)

|      % |  Time | Calls | Caller                 | Location                   |
| -----: | ----: | ----: | ---------------------- | -------------------------- |
| 100.0% | 9.23s |     1 | `format_file_contents` | `./black/__init__.py:1054` |

##### `lib2to3_parse` (`./black/parsing.py:55`)

|      % |  Time | Calls | Caller             | Location                   |
| -----: | ----: | ----: | ------------------ | -------------------------- |
| 100.0% | 7.27s |     3 | `_format_str_once` | `./black/__init__.py:1236` |

##### `Driver.parse_string` (`./blib2to3/pgen2/driver.py:198`)

|      % |  Time | Calls | Caller          | Location                |
| -----: | ----: | ----: | --------------- | ----------------------- |
| 100.0% | 7.27s |     3 | `lib2to3_parse` | `./black/parsing.py:55` |

##### `Driver.parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

|      % |  Time | Calls | Caller                | Location                         |
| -----: | ----: | ----: | --------------------- | -------------------------------- |
| 100.0% | 7.27s |     3 | `Driver.parse_string` | `./blib2to3/pgen2/driver.py:198` |

##### `LineGenerator.visit` (`./black/nodes.py:163`)

|      % |   Time |   Calls | Caller                           | Location                   |
| -----: | -----: | ------: | -------------------------------- | -------------------------- |
| 100.0% |  6.91s |  10,764 | `_format_str_once`               | `./black/__init__.py:1236` |
|  99.3% |  6.86s | 151,865 | `LineGenerator.visit_default`    | `./black/nodes.py:187`     |
|  96.1% |  6.64s |  41,331 | `LineGenerator.visit_stmt`       | `./black/linegen.py:199`   |
|  94.1% |  6.50s |  13,746 | `LineGenerator.visit_funcdef`    | `./black/linegen.py:254`   |
|   0.7% | 49.3ms |      99 | `LineGenerator.visit_decorators` | `./black/linegen.py:335`   |

##### `LineGenerator.visit_default` (`./black/linegen.py:134`)

|      % |    Time |   Calls | Caller                            | Location                 |
| -----: | ------: | ------: | --------------------------------- | ------------------------ |
| 100.0% |   6.89s | 116,687 | `LineGenerator.visit`             | `./black/nodes.py:163`   |
|  95.4% |   6.57s |  30,966 | `LineGenerator.visit_suite`       | `./black/linegen.py:288` |
|  60.5% |   4.17s |   6,903 | `LineGenerator.visit_simple_stmt` | `./black/linegen.py:295` |
|  32.2% |   2.22s |   6,534 | `LineGenerator.visit_power`       | `./black/linegen.py:341` |
|   1.6% | 111.5ms |   2,205 | `LineGenerator.visit_STRING`      | `./black/linegen.py:413` |

##### `LineGenerator.visit_default` (`./black/nodes.py:187`)

|      % |  Time |   Calls | Caller                        | Location                 |
| -----: | ----: | ------: | ----------------------------- | ------------------------ |
| 100.0% | 6.87s | 170,201 | `LineGenerator.visit_default` | `./black/linegen.py:134` |

##### `LineGenerator.visit_stmt` (`./black/linegen.py:199`)

|      % |  Time |  Calls | Caller                | Location               |
| -----: | ----: | -----: | --------------------- | ---------------------- |
| 100.0% | 6.71s | 26,757 | `LineGenerator.visit` | `./black/nodes.py:163` |

##### `LineGenerator.visit_suite` (`./black/linegen.py:288`)

|      % |  Time |  Calls | Caller                | Location               |
| -----: | ----: | -----: | --------------------- | ---------------------- |
| 100.0% | 6.58s | 30,966 | `LineGenerator.visit` | `./black/nodes.py:163` |

##### `LineGenerator.visit_funcdef` (`./black/linegen.py:254`)

|      % |  Time |  Calls | Caller                | Location               |
| -----: | ----: | -----: | --------------------- | ---------------------- |
| 100.0% | 6.52s | 10,968 | `LineGenerator.visit` | `./black/nodes.py:163` |

##### `assert_stable` (`./black/__init__.py:1557`)

|      % |  Time | Calls | Caller                            | Location                   |
| -----: | ----: | ----: | --------------------------------- | -------------------------- |
| 100.0% | 5.65s |     1 | `check_stability_and_equivalence` | `./black/__init__.py:1037` |

##### `Parser.addtoken` (`./blib2to3/pgen2/parse.py:242`)

|      % |  Time |  Calls | Caller                | Location                         |
| -----: | ----: | -----: | --------------------- | -------------------------------- |
| 100.0% | 5.14s | 78,271 | `Driver.parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `<method 'join' of 'str' objects>` (`builtins`)

|     % |  Time | Calls | Caller                             | Location                                     |
| ----: | ----: | ----: | ---------------------------------- | -------------------------------------------- |
| 99.8% | 3.33s |     2 | `assert_equivalent`                | `./black/__init__.py:1524`                   |
|  0.1% | 4.3ms | 3,252 | `Driver._partially_consume_prefix` | `./blib2to3/pgen2/driver.py:205`             |
| <0.1% | 0.9ms | 1,840 | `_path_join`                       | `<frozen importlib._bootstrap_external>:126` |
| <0.1% | 0.8ms |     3 | `_format_str_once`                 | `./black/__init__.py:1236`                   |
| <0.1% | 0.6ms |   444 | `_normalize`                       | `./black/parsing.py:151`                     |

##### `next` (`builtins`)

|     % |    Time |  Calls | Caller                                   | Location                        |
| ----: | ------: | -----: | ---------------------------------------- | ------------------------------- |
| 91.3% |   1.32s | 85,169 | `TokenProxy.__next__`                    | `./blib2to3/pgen2/driver.py:80` |
|  7.5% | 108.1ms | 10,179 | `_hugging_power_ops_line_to_string`      | `./black/linegen.py:590`        |
|  0.9% |  12.9ms | 24,389 | `Line.__str__`                           | `./black/lines.py:490`          |
|  0.3% |   4.4ms |  1,516 | `Line.contains_unsplittable_type_ignore` | `./black/lines.py:312`          |
| <0.1% |   0.7ms |    330 | `get_leaves_inside_matching_brackets`    | `./black/brackets.py:356`       |

##### `<method 'append' of 'list' objects>` (`builtins`)

|     % |    Time |   Calls | Caller                           | Location                        |
| ----: | ------: | ------: | -------------------------------- | ------------------------------- |
| 35.8% | 181.2ms | 352,367 | `Parser.pop`                     | `./blib2to3/pgen2/parse.py:398` |
| 33.0% | 167.2ms | 352,367 | `Parser.push`                    | `./blib2to3/pgen2/parse.py:386` |
| 10.1% |  51.2ms |  95,945 | `Line.append`                    | `./black/lines.py:63`           |
|  8.2% |  41.3ms |  78,271 | `Parser.shift`                   | `./blib2to3/pgen2/parse.py:373` |
|  4.3% |  21.7ms |  46,466 | `_stringify_ast_with_new_parent` | `./black/parsing.py:166`        |

##### `len` (`builtins`)

|     % |    Time |   Calls | Caller            | Location                           |
| ----: | ------: | ------: | ----------------- | ---------------------------------- |
| 40.6% | 154.8ms | 352,370 | `convert`         | `./blib2to3/pytree.py:486`         |
| 22.7% |  86.4ms | 196,978 | `_stringify_ast`  | `./black/parsing.py:174`           |
| 19.0% |  72.2ms | 156,542 | `Parser.addtoken` | `./blib2to3/pgen2/parse.py:242`    |
|  3.2% |  12.2ms |  27,347 | `Line.is_comment` | `./black/lines.py:124`             |
|  2.9% |  11.1ms |  25,428 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:565` |

##### `isinstance` (`builtins`)

|     % |    Time |   Calls | Caller                        | Location                  |
| ----: | ------: | ------: | ----------------------------- | ------------------------- |
| 43.0% | 159.1ms | 311,486 | `_stringify_ast`              | `./black/parsing.py:174`  |
| 17.5% |  64.7ms | 130,280 | `LineGenerator.visit_default` | `./black/nodes.py:187`    |
| 15.8% |  58.5ms | 130,280 | `LineGenerator.visit_default` | `./black/linegen.py:134`  |
| 13.4% |  49.5ms | 108,028 | `normalize_invisible_parens`  | `./black/linegen.py:1328` |
|  3.5% |  13.0ms |  27,576 | `preceding_leaf`              | `./black/nodes.py:441`    |

##### `any` (`builtins`)

|     % |    Time | Calls | Caller                            | Location                           |
| ----: | ------: | ----: | --------------------------------- | ---------------------------------- |
| 79.1% | 273.4ms | 3,303 | `is_fstring_start`                | `./blib2to3/pgen2/tokenize.py:470` |
| 10.0% |  34.5ms | 8,226 | `get_features_used`               | `./black/__init__.py:1307`         |
|  4.8% |  16.6ms |   123 | `Line.contains_multiline_strings` | `./black/lines.py:345`             |
|  3.2% |  11.1ms | 1,239 | `Line.is_complex_subscript`       | `./black/lines.py:441`             |
|  2.6% |   9.1ms | 2,016 | `_contains_fmt_skip_comment`      | `./black/comments.py:393`          |

##### `<method 'extend' of 'list' objects>` (`builtins`)

|     % |    Time |  Calls | Caller                | Location                                      |
| ----: | ------: | -----: | --------------------- | --------------------------------------------- |
| 98.0% | 263.5ms |  1,359 | `run_transformer`     | `./black/linegen.py:1755`                     |
|  1.9% |   5.0ms | 10,761 | `_format_str_once`    | `./black/__init__.py:1236`                    |
|  0.1% |   0.2ms |     51 | `FileFinder.__init__` | `<frozen importlib._bootstrap_external>:1559` |
| <0.1% |  28.5µs |     48 | `_compile_charset`    | `/usr/lib/python3.11/re/_compiler.py:214`     |
| <0.1% |  26.5µs |     28 | `_get_literal_prefix` | `/usr/lib/python3.11/re/_compiler.py:434`     |

##### `compile` (`builtins`)

|     % |    Time | Calls | Caller                | Location                            |
| ----: | ------: | ----: | --------------------- | ----------------------------------- |
| 99.7% | 238.4ms |     2 | `parse`               | `/usr/lib/python3.11/ast.py:33`     |
|  0.3% |   0.6ms |    56 | `ForwardRef.__init__` | `/usr/lib/python3.11/typing.py:818` |

##### `parse` (`/usr/lib/python3.11/ast.py:33`)

|      % |    Time | Calls | Caller                  | Location                 |
| -----: | ------: | ----: | ----------------------- | ------------------------ |
| 100.0% | 238.6ms |     2 | `_parse_single_version` | `./black/parsing.py:117` |

##### `_find_and_load` (`<frozen importlib._bootstrap>:1167`)

|      % |    Time | Calls | Caller       | Location                       |
| -----: | ------: | ----: | ------------ | ------------------------------ |
| 100.0% | 219.4ms |     1 | `<module>`   | `/venv/bin/black:1`            |
|  98.2% | 215.4ms |    17 | `<module>`   | `./black/__init__.py:1`        |
|  31.7% |  69.5ms |    22 | `__import__` | `builtins`                     |
|  29.3% |  64.3ms |     1 | `<module>`   | `./black/comments.py:1`        |
|  20.8% |  45.6ms |     3 | `<module>`   | `./blib2to3/pgen2/driver.py:1` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>:1122`)

|      % |    Time | Calls | Caller           | Location                             |
| -----: | ------: | ----: | ---------------- | ------------------------------------ |
| 100.0% | 219.4ms |   164 | `_find_and_load` | `<frozen importlib._bootstrap>:1167` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>:666`)

|      % |    Time | Calls | Caller                    | Location                             |
| -----: | ------: | ----: | ------------------------- | ------------------------------------ |
| 100.0% | 218.9ms |   144 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>:1122` |

##### `SourceFileLoader.exec_module` (`<frozen importlib._bootstrap_external>:934`)

|      % |    Time | Calls | Caller           | Location                            |
| -----: | ------: | ----: | ---------------- | ----------------------------------- |
| 100.0% | 218.8ms |   125 | `_load_unlocked` | `<frozen importlib._bootstrap>:666` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`)

|      % |    Time | Calls | Caller                              | Location                                      |
| -----: | ------: | ----: | ----------------------------------- | --------------------------------------------- |
| 100.0% | 218.5ms |   125 | `SourceFileLoader.exec_module`      | `<frozen importlib._bootstrap_external>:934`  |
|  29.8% |  65.2ms |    10 | `_handle_fromlist`                  | `<frozen importlib._bootstrap>:1209`          |
|   3.1% |   6.7ms |    12 | `_find_and_load_unlocked`           | `<frozen importlib._bootstrap>:1122`          |
|   1.0% |   2.3ms |     6 | `ExtensionFileLoader.create_module` | `<frozen importlib._bootstrap_external>:1231` |
|   0.5% |   1.1ms |     6 | `ExtensionFileLoader.exec_module`   | `<frozen importlib._bootstrap_external>:1239` |

##### `id` (`builtins`)

|     % |    Time |   Calls | Caller                                      | Location                   |
| ----: | ------: | ------: | ------------------------------------------- | -------------------------- |
| 68.1% | 135.4ms | 276,439 | `Node.update_sibling_maps`                  | `./blib2to3/pytree.py:369` |
| 18.7% |  37.1ms |  79,881 | `Node.prev_sibling`                         | `./blib2to3/pytree.py:207` |
|  4.6% |   9.1ms |  17,766 | `Line.comments_after`                       | `./black/lines.py:429`     |
|  4.5% |   8.9ms |  15,647 | `Line.contains_uncollapsable_type_comments` | `./black/lines.py:276`     |
|  1.6% |   3.2ms |   7,037 | `bracket_split_build_line`                  | `./black/linegen.py:1082`  |

##### `<method 'pop' of 'list' objects>` (`builtins`)

|     % |    Time |   Calls | Caller                                | Location                           |
| ----: | ------: | ------: | ------------------------------------- | ---------------------------------- |
| 86.1% | 169.7ms | 352,370 | `Parser.pop`                          | `./blib2to3/pgen2/parse.py:398`    |
| 12.2% |  24.1ms |  46,466 | `_stringify_ast_with_new_parent`      | `./black/parsing.py:166`           |
|  0.8% |   1.6ms |   3,252 | `Driver.parse_tokens`                 | `./blib2to3/pgen2/driver.py:114`   |
|  0.4% |   0.9ms |     768 | `EmptyLineTracker._maybe_empty_lines` | `./black/lines.py:610`             |
|  0.4% |   0.7ms |   1,350 | `generate_tokens`                     | `./blib2to3/pgen2/tokenize.py:565` |

##### `<method 'match' of 're.Pattern' objects>` (`builtins`)

|     % |    Time |  Calls | Caller                    | Location                                 |
| ----: | ------: | -----: | ------------------------- | ---------------------------------------- |
| 91.8% | 154.3ms | 78,978 | `generate_tokens`         | `./blib2to3/pgen2/tokenize.py:565`       |
|  4.1% |   7.0ms |  1,283 | `match`                   | `/usr/lib/python3.11/re/__init__.py:163` |
|  4.0% |   6.8ms |  2,832 | `normalize_string_prefix` | `./black/strings.py:143`                 |
| <0.1% |  37.6µs |     36 | `_is_type`                | `/usr/lib/python3.11/dataclasses.py:664` |
| <0.1% |   4.3µs |      2 | `find_cookie`             | `/usr/lib/python3.11/tokenize.py:329`    |

##### `getattr` (`builtins`)

|     % |    Time |   Calls | Caller                | Location                                  |
| ----: | ------: | ------: | --------------------- | ----------------------------------------- |
| 70.6% | 100.6ms | 137,531 | `LineGenerator.visit` | `./black/nodes.py:163`                    |
| 27.6% |  39.3ms |  74,728 | `_stringify_ast`      | `./black/parsing.py:174`                  |
|  0.5% |   0.7ms |     838 | `_init_module_attrs`  | `<frozen importlib._bootstrap>:493`       |
|  0.5% |   0.6ms |   1,353 | `replace`             | `/usr/lib/python3.11/dataclasses.py:1443` |
|  0.2% |   0.3ms |     553 | `update_wrapper`      | `/usr/lib/python3.11/functools.py:35`     |

##### `Logger.debug` (`/usr/lib/python3.11/logging/__init__.py:1467`)

|      % |    Time |  Calls | Caller                | Location                         |
| -----: | ------: | -----: | --------------------- | -------------------------------- |
| 100.0% | 134.6ms | 78,274 | `Driver.parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `<built-in method __new__ of type object at 0x942fc8>` (`builtins`)

|     % |    Time |   Calls | Caller                       | Location                             |
| ----: | ------: | ------: | ---------------------------- | ------------------------------------ |
| 97.4% | 113.6ms | 147,879 | `__new__`                    | `./blib2to3/pytree.py:81`            |
|  1.3% |   1.5ms |      52 | `__new__`                    | `<frozen abc>:105`                   |
|  1.2% |   1.4ms |      10 | `__new__`                    | `/usr/lib/python3.11/enum.py:488`    |
|  0.1% |   0.1ms |       9 | `__new__`                    | `/usr/lib/python3.11/typing.py:2891` |
| <0.1% |  34.0µs |      64 | `_proto_member.__set_name__` | `/usr/lib/python3.11/enum.py:237`    |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py:272`)

|     % |   Time | Calls | Caller    | Location                                 |
| ----: | -----: | ----: | --------- | ---------------------------------------- |
| 83.5% | 93.9ms |    57 | `compile` | `/usr/lib/python3.11/re/__init__.py:225` |
|  7.8% |  8.7ms | 1,283 | `match`   | `/usr/lib/python3.11/re/__init__.py:163` |
|  3.7% |  4.2ms |   356 | `split`   | `/usr/lib/python3.11/re/__init__.py:198` |
|  3.1% |  3.5ms |   663 | `search`  | `/usr/lib/python3.11/re/__init__.py:173` |
|  1.7% |  1.9ms |     3 | `findall` | `/usr/lib/python3.11/re/__init__.py:208` |

##### `compile` (`/usr/lib/python3.11/re/_compiler.py:738`)

|      % |   Time | Calls | Caller     | Location                                 |
| -----: | -----: | ----: | ---------- | ---------------------------------------- |
| 100.0% | 94.8ms |    60 | `_compile` | `/usr/lib/python3.11/re/__init__.py:272` |

##### `compile` (`/usr/lib/python3.11/re/__init__.py:225`)

|     % |   Time | Calls | Caller                     | Location                                                         |
| ----: | -----: | ----: | -------------------------- | ---------------------------------------------------------------- |
| 29.2% | 27.4ms |    14 | `<module>`                 | `./blib2to3/pgen2/tokenize.py:1`                                 |
| 19.8% | 18.6ms |     1 | `Specifier`                | `/venv/lib/python3.11/site-packages/packaging/specifiers.py:236` |
|  8.1% |  7.6ms |     9 | `<module>`                 | `/usr/lib/python3.11/platform.py:1`                              |
|  6.7% |  6.3ms |     2 | `re_compile_maybe_verbose` | `./black/__init__.py:222`                                        |
|  6.6% |  6.3ms |     3 | `<module>`                 | `/usr/lib/python3.11/tomllib/_re.py:1`                           |

##### `<method 'get' of 'dict' objects>` (`builtins`)

|     % |   Time |  Calls | Caller                         | Location                           |
| ----: | -----: | -----: | ------------------------------ | ---------------------------------- |
| 40.7% | 34.6ms | 67,692 | `BracketTracker.get_open_lsqb` | `./black/brackets.py:213`          |
| 40.5% | 34.4ms | 71,731 | `Parser.classify`              | `./blib2to3/pgen2/parse.py:336`    |
|  9.3% |  7.9ms | 17,766 | `Line.comments_after`          | `./black/lines.py:429`             |
|  4.6% |  3.9ms |  1,500 | `generate_tokens`              | `./blib2to3/pgen2/tokenize.py:565` |
|  3.5% |  2.9ms |  4,380 | `delimiter_split`              | `./black/linegen.py:1203`          |

##### `<method 'startswith' of 'str' objects>` (`builtins`)

|     % |   Time |   Calls | Caller                          | Location                             |
| ----: | -----: | ------: | ------------------------------- | ------------------------------------ |
| 91.9% | 66.6ms | 132,018 | `<genexpr>`                     | `./blib2to3/pgen2/tokenize.py:471`   |
|  3.9% |  2.8ms |   3,942 | `normalize_numeric_literal`     | `./black/numerics.py:45`             |
|  1.6% |  1.1ms |   2,105 | `_is_dunder`                    | `/usr/lib/python3.11/typing.py:1226` |
|  1.1% |  0.8ms |   1,283 | `list_comments`                 | `./black/comments.py:79`             |
|  1.0% |  0.7ms |     666 | `Line._is_triple_quoted_string` | `./black/lines.py:202`               |

##### `__import__` (`builtins`)

|      % |   Time | Calls | Caller                      | Location                                       |
| -----: | -----: | ----: | --------------------------- | ---------------------------------------------- |
| 100.0% | 69.6ms |    22 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233`            |
|  <0.1% |  2.2µs |     1 | `search_function`           | `/usr/lib/python3.11/encodings/__init__.py:71` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>:1209`)

|     % |   Time | Calls | Caller     | Location                                                             |
| ----: | -----: | ----: | ---------- | -------------------------------------------------------------------- |
| 77.6% | 50.7ms |     2 | `<module>` | `./black/nodes.py:1`                                                 |
| 76.7% | 50.1ms |     1 | `<module>` | `./blib2to3/pygram.py:1`                                             |
| 15.3% | 10.0ms |     3 | `<module>` | `/venv/lib/python3.11/site-packages/click/core.py:1`                 |
|  4.6% |  3.0ms |     2 | `<module>` | `./blib2to3/pgen2/driver.py:1`                                       |
|  3.5% |  2.3ms |     2 | `<module>` | `/venv/lib/python3.11/site-packages/pathspec/patterns/__init__.py:1` |

##### `<method 'count' of 'str' objects>` (`builtins`)

|     % |   Time |  Calls | Caller                                | Location                  |
| ----: | -----: | -----: | ------------------------------------- | ------------------------- |
| 86.9% | 55.5ms | 91,762 | `normalize_trailing_prefix`           | `./black/comments.py:127` |
| 10.5% |  6.7ms | 10,761 | `EmptyLineTracker._maybe_empty_lines` | `./black/lines.py:610`    |
|  2.6% |  1.7ms |  2,994 | `normalize_string_quotes`             | `./black/strings.py:169`  |

##### `Sentinel.__hash__` (`/usr/lib/python3.11/enum.py:1229`)

|     % |   Time |  Calls | Caller                                  | Location                  |
| ----: | -----: | -----: | --------------------------------------- | ------------------------- |
| 97.2% | 61.6ms | 37,060 | `Mode.__contains__`                     | `./black/mode.py:244`     |
|  1.2% |  0.8ms |    456 | `run_transformer`                       | `./black/linegen.py:1755` |
|  0.9% |  0.6ms |    318 | `_maybe_split_omitting_optional_parens` | `./black/linegen.py:932`  |
|  0.3% |  0.2ms |    121 | `<module>`                              | `./black/mode.py:1`       |
|  0.2% |  0.1ms |    102 | `<genexpr>`                             | `./black/mode.py:189`     |

##### `parse` (`/usr/lib/python3.11/re/_parser.py:970`)

|      % |   Time | Calls | Caller    | Location                                  |
| -----: | -----: | ----: | --------- | ----------------------------------------- |
| 100.0% | 62.9ms |    60 | `compile` | `/usr/lib/python3.11/re/_compiler.py:738` |

##### `_parse_sub` (`/usr/lib/python3.11/re/_parser.py:447`)

|      % |   Time | Calls | Caller   | Location                                |
| -----: | -----: | ----: | -------- | --------------------------------------- |
| 100.0% | 62.1ms |    60 | `parse`  | `/usr/lib/python3.11/re/_parser.py:970` |
|  82.8% | 51.4ms |   301 | `_parse` | `/usr/lib/python3.11/re/_parser.py:507` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py:507`)

|      % |   Time | Calls | Caller       | Location                                |
| -----: | -----: | ----: | ------------ | --------------------------------------- |
| 100.0% | 61.5ms |   616 | `_parse_sub` | `/usr/lib/python3.11/re/_parser.py:447` |

##### `__build_class__` (`builtins`)

|     % |   Time | Calls | Caller     | Location                                                       |
| ----: | -----: | ----: | ---------- | -------------------------------------------------------------- |
| 32.5% | 19.0ms |     4 | `<module>` | `/venv/lib/python3.11/site-packages/packaging/specifiers.py:1` |
| 11.3% |  6.6ms |     4 | `<module>` | `/venv/lib/python3.11/site-packages/packaging/version.py:1`    |
|  9.1% |  5.3ms |    18 | `<module>` | `/usr/lib/python3.11/logging/__init__.py:1`                    |
|  5.5% |  3.2ms |     8 | `<module>` | `./blib2to3/pytree.py:1`                                       |
|  5.0% |  2.9ms |    27 | `<module>` | `/venv/lib/python3.11/site-packages/click/types.py:1`          |

##### `<method 'strip' of 'str' objects>` (`builtins`)

|     % |   Time |  Calls | Caller            | Location                           |
| ----: | -----: | -----: | ----------------- | ---------------------------------- |
| 57.5% | 32.9ms | 67,427 | `Line.append`     | `./black/lines.py:63`              |
| 15.2% |  8.7ms | 13,735 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:565` |
| 12.0% |  6.9ms | 10,856 | `line_to_string`  | `./black/lines.py:1073`            |
|  3.9% |  2.2ms |  4,160 | `<listcomp>`      | `./black/parsing.py:154`           |
|  2.9% |  1.7ms |  3,501 | `is_stub_suite`   | `./black/nodes.py:801`             |

##### `cast` (`/usr/lib/python3.11/typing.py:2214`)

|     % |   Time |  Calls | Caller                       | Location                                                  |
| ----: | -----: | -----: | ---------------------------- | --------------------------------------------------------- |
| 99.9% | 49.4ms | 78,271 | `Driver.parse_tokens`        | `./blib2to3/pgen2/driver.py:114`                          |
|  0.1% | 38.0µs |     73 | `Line.enumerate_with_length` | `./black/lines.py:460`                                    |
| <0.1% |  2.8µs |      5 | `get_current_context`        | `/venv/lib/python3.11/site-packages/click/globals.py:20`  |
| <0.1% |  0.6µs |      1 | `Path.coerce_path_result`    | `/venv/lib/python3.11/site-packages/click/types.py:1147`  |
| <0.1% |  0.6µs |      1 | `_force_correct_text_stream` | `/venv/lib/python3.11/site-packages/click/_compat.py:241` |

##### `Logger.isEnabledFor` (`/usr/lib/python3.11/logging/__init__.py:1734`)

|      % |   Time |  Calls | Caller         | Location                                       |
| -----: | -----: | -----: | -------------- | ---------------------------------------------- |
| 100.0% | 42.4ms | 78,274 | `Logger.debug` | `/usr/lib/python3.11/logging/__init__.py:1467` |

##### `_code` (`/usr/lib/python3.11/re/_compiler.py:571`)

|      % |   Time | Calls | Caller    | Location                                  |
| -----: | -----: | ----: | --------- | ----------------------------------------- |
| 100.0% | 30.9ms |    60 | `compile` | `/usr/lib/python3.11/re/_compiler.py:738` |

##### `_compile` (`/usr/lib/python3.11/re/_compiler.py:37`)

|      % |   Time | Calls | Caller     | Location                                  |
| -----: | -----: | ----: | ---------- | ----------------------------------------- |
| 100.0% | 27.4ms |    60 | `_code`    | `/usr/lib/python3.11/re/_compiler.py:571` |
|  91.0% | 25.0ms |   902 | `_compile` | `/usr/lib/python3.11/re/_compiler.py:37`  |

##### `_find_spec` (`<frozen importlib._bootstrap>:1056`)

|      % |   Time | Calls | Caller                    | Location                             |
| -----: | -----: | ----: | ------------------------- | ------------------------------------ |
| 100.0% | 25.4ms |   160 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>:1122` |

#### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise.

##### `exec` (`builtins`)

|      % |    Time | Calls | Callee     | Location                 |
| -----: | ------: | ----: | ---------- | ------------------------ |
| 100.0% |  22.88s |     1 | `<module>` | `/venv/bin/black:1`      |
|   1.0% | 218.4ms |     1 | `<module>` | `./black/__init__.py:1`  |
|   0.3% |  65.3ms |     1 | `<module>` | `./black/comments.py:1`  |
|   0.3% |  63.9ms |     1 | `<module>` | `./black/nodes.py:1`     |
|   0.2% |  50.3ms |     1 | `<module>` | `./blib2to3/pygram.py:1` |

##### `<module>` (`/venv/bin/black:1`)

|     % |    Time | Calls | Callee             | Location                                 |
| ----: | ------: | ----: | ------------------ | ---------------------------------------- |
| 99.0% |  22.67s |     1 | `patched_main`     | `./black/__init__.py:1594`               |
|  1.0% | 219.4ms |     1 | `_find_and_load`   | `<frozen importlib._bootstrap>:1167`     |
| <0.1% |  11.9µs |     1 | `sub`              | `/usr/lib/python3.11/re/__init__.py:178` |
| <0.1% |   3.2µs |     1 | `_handle_fromlist` | `<frozen importlib._bootstrap>:1209`     |

##### `patched_main` (`./black/__init__.py:1594`)

|      % |   Time | Calls | Callee             | Location                                                |
| -----: | -----: | ----: | ------------------ | ------------------------------------------------------- |
| 100.0% | 22.67s |     1 | `Command.__call__` | `/venv/lib/python3.11/site-packages/click/core.py:1651` |
|  <0.1% |  3.3µs |     1 | `getattr`          | `builtins`                                              |

##### `Command.__call__` (`/venv/lib/python3.11/site-packages/click/core.py:1651`)

|      % |   Time | Calls | Callee         | Location                                                |
| -----: | -----: | ----: | -------------- | ------------------------------------------------------- |
| 100.0% | 22.67s |     1 | `Command.main` | `/venv/lib/python3.11/site-packages/click/core.py:1483` |

##### `Command.main` (`/venv/lib/python3.11/site-packages/click/core.py:1483`)

|      % |   Time | Calls | Callee                           | Location                                                |
| -----: | -----: | ----: | -------------------------------- | ------------------------------------------------------- |
| 100.0% | 22.66s |     1 | `Command.invoke`                 | `/venv/lib/python3.11/site-packages/click/core.py:1400` |
|  <0.1% |  6.9ms |     1 | `Command.make_context`           | `/venv/lib/python3.11/site-packages/click/core.py:1330` |
|  <0.1% | 13.9µs |     1 | `Command._main_shell_completion` | `/venv/lib/python3.11/site-packages/click/core.py:1619` |
|  <0.1% | 11.8µs |     1 | `_detect_program_name`           | `/venv/lib/python3.11/site-packages/click/utils.py:550` |
|  <0.1% | 11.0µs |     1 | `Context.__enter__`              | `/venv/lib/python3.11/site-packages/click/core.py:553`  |

##### `Command.invoke` (`/venv/lib/python3.11/site-packages/click/core.py:1400`)

|      % |   Time | Calls | Callee           | Location                                               |
| -----: | -----: | ----: | ---------------- | ------------------------------------------------------ |
| 100.0% | 22.66s |     1 | `Context.invoke` | `/venv/lib/python3.11/site-packages/click/core.py:861` |

##### `Context.invoke` (`/venv/lib/python3.11/site-packages/click/core.py:861`)

|      % |   Time | Calls | Callee                               | Location                                                    |
| -----: | -----: | ----: | ------------------------------------ | ----------------------------------------------------------- |
| 100.0% | 22.66s |     1 | `new_func`                           | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |
|  <0.1% | 10.5µs |     1 | `_GeneratorContextManager.__exit__`  | `/usr/lib/python3.11/contextlib.py:141`                     |
|  <0.1% |  9.7µs |     1 | `_GeneratorContextManager.__enter__` | `/usr/lib/python3.11/contextlib.py:132`                     |
|  <0.1% |  6.6µs |     1 | `helper`                             | `/usr/lib/python3.11/contextlib.py:287`                     |
|  <0.1% |  6.5µs |     1 | `Context.__enter__`                  | `/venv/lib/python3.11/site-packages/click/core.py:553`      |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`)

|      % |   Time | Calls | Callee                | Location                                                 |
| -----: | -----: | ----: | --------------------- | -------------------------------------------------------- |
| 100.0% | 22.66s |     1 | `main`                | `./black/__init__.py:244`                                |
|  <0.1% |  5.8µs |     1 | `get_current_context` | `/venv/lib/python3.11/site-packages/click/globals.py:20` |

##### `main` (`./black/__init__.py:244`)

|      % |   Time | Calls | Callee         | Location                                                |
| -----: | -----: | ----: | -------------- | ------------------------------------------------------- |
| 100.0% | 22.65s |     1 | `reformat_one` | `./black/__init__.py:860`                               |
|  <0.1% |  5.0ms |     1 | `get_sources`  | `./black/__init__.py:724`                               |
|  <0.1% |  0.2ms |     2 | `out`          | `./black/output.py:33`                                  |
|  <0.1% | 49.5µs |     1 | `Context.exit` | `/venv/lib/python3.11/site-packages/click/core.py:823`  |
|  <0.1% | 28.2µs |     1 | `echo`         | `/venv/lib/python3.11/site-packages/click/utils.py:240` |

##### `reformat_one` (`./black/__init__.py:860`)

|      % |   Time | Calls | Callee                 | Location                  |
| -----: | -----: | ----: | ---------------------- | ------------------------- |
| 100.0% | 22.65s |     1 | `format_file_in_place` | `./black/__init__.py:917` |
|  <0.1% |  0.9ms |     1 | `Cache.write`          | `./black/cache.py:132`    |
|  <0.1% |  0.2ms |     1 | `Report.done`          | `./black/report.py:36`    |
|  <0.1% |  0.1ms |     1 | `read`                 | `./black/cache.py:60`     |
|  <0.1% |  0.1ms |     1 | `Cache.is_changed`     | `./black/cache.py:101`    |

##### `format_file_in_place` (`./black/__init__.py:917`)

|      % |   Time | Calls | Callee                                            | Location                   |
| -----: | -----: | ----: | ------------------------------------------------- | -------------------------- |
| 100.0% | 22.65s |     1 | `format_file_contents`                            | `./black/__init__.py:1054` |
|  <0.1% |  0.2ms |     2 | `open`                                            | `io`                       |
|  <0.1% |  0.2ms |     1 | `<method 'write' of '_io.TextIOWrapper' objects>` | `builtins`                 |
|  <0.1% |  0.2ms |     1 | `decode_bytes`                                    | `./black/__init__.py:1290` |
|  <0.1% |  0.1ms |     1 | `<method 'read' of '_io.BufferedReader' objects>` | `builtins`                 |

##### `format_file_contents` (`./black/__init__.py:1054`)

|     % |   Time | Calls | Callee                            | Location                   |
| ----: | -----: | ----: | --------------------------------- | -------------------------- |
| 59.3% | 13.42s |     1 | `format_str`                      | `./black/__init__.py:1189` |
| 40.7% |  9.23s |     1 | `check_stability_and_equivalence` | `./black/__init__.py:1037` |

##### `_format_str_once` (`./black/__init__.py:1236`)

|     % |  Time |  Calls | Callee                   | Location                   |
| ----: | ----: | -----: | ------------------------ | -------------------------- |
| 38.2% | 7.27s |      3 | `lib2to3_parse`          | `./black/parsing.py:55`    |
| 36.2% | 6.91s | 10,764 | `LineGenerator.visit`    | `./black/nodes.py:163`     |
|  8.1% | 1.55s |      3 | `detect_target_versions` | `./black/__init__.py:1464` |
|  7.2% | 1.37s | 22,425 | `transform_line`         | `./black/linegen.py:601`   |
|  5.7% | 1.09s |      3 | `normalize_fmt_off`      | `./black/comments.py:168`  |

##### `format_str` (`./black/__init__.py:1189`)

|      % |   Time | Calls | Callee             | Location                   |
| -----: | -----: | ----: | ------------------ | -------------------------- |
| 100.0% | 13.42s |     2 | `_format_str_once` | `./black/__init__.py:1236` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1037`)

|     % |  Time | Calls | Callee              | Location                   |
| ----: | ----: | ----: | ------------------- | -------------------------- |
| 61.2% | 5.65s |     1 | `assert_stable`     | `./black/__init__.py:1557` |
| 38.6% | 3.57s |     1 | `assert_equivalent` | `./black/__init__.py:1524` |

##### `lib2to3_parse` (`./black/parsing.py:55`)

|      % |   Time | Calls | Callee                                 | Location                         |
| -----: | -----: | ----: | -------------------------------------- | -------------------------------- |
| 100.0% |  7.27s |     3 | `Driver.parse_string`                  | `./blib2to3/pgen2/driver.py:198` |
|  <0.1% |  0.1ms |     3 | `Driver.__init__`                      | `./blib2to3/pgen2/driver.py:108` |
|  <0.1% | 12.3µs |     3 | `get_grammars`                         | `./black/parsing.py:24`          |
|  <0.1% |  7.5µs |     3 | `<method 'endswith' of 'str' objects>` | `builtins`                       |
|  <0.1% |  6.9µs |     3 | `isinstance`                           | `builtins`                       |

##### `Driver.parse_string` (`./blib2to3/pgen2/driver.py:198`)

|      % |  Time | Calls | Callee                | Location                         |
| -----: | ----: | ----: | --------------------- | -------------------------------- |
| 100.0% | 7.27s |     3 | `Driver.parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `Driver.parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

|     % |    Time |  Calls | Callee                                 | Location                                       |
| ----: | ------: | -----: | -------------------------------------- | ---------------------------------------------- |
| 70.7% |   5.14s | 78,271 | `Parser.addtoken`                      | `./blib2to3/pgen2/parse.py:242`                |
| 19.8% |   1.44s | 85,169 | `TokenProxy.__next__`                  | `./blib2to3/pgen2/driver.py:80`                |
|  1.9% | 134.6ms | 78,274 | `Logger.debug`                         | `/usr/lib/python3.11/logging/__init__.py:1467` |
|  0.7% |  49.4ms | 78,271 | `cast`                                 | `/usr/lib/python3.11/typing.py:2214`           |
|  0.7% |  49.1ms | 85,166 | `<method 'endswith' of 'str' objects>` | `builtins`                                     |

##### `LineGenerator.visit` (`./black/nodes.py:163`)

|     % |  Time |   Calls | Callee                            | Location                 |
| ----: | ----: | ------: | --------------------------------- | ------------------------ |
| 99.7% | 6.89s | 116,687 | `LineGenerator.visit_default`     | `./black/linegen.py:134` |
| 97.1% | 6.71s |  26,757 | `LineGenerator.visit_stmt`        | `./black/linegen.py:199` |
| 95.3% | 6.58s |  30,966 | `LineGenerator.visit_suite`       | `./black/linegen.py:288` |
| 94.4% | 6.52s |  10,968 | `LineGenerator.visit_funcdef`     | `./black/linegen.py:254` |
| 61.7% | 4.26s |   8,622 | `LineGenerator.visit_simple_stmt` | `./black/linegen.py:295` |

##### `LineGenerator.visit_default` (`./black/linegen.py:134`)

|     % |   Time |   Calls | Callee                        | Location                   |
| ----: | -----: | ------: | ----------------------------- | -------------------------- |
| 99.8% |  6.87s | 170,201 | `LineGenerator.visit_default` | `./black/nodes.py:187`     |
| 36.5% |  2.51s |  78,425 | `Line.append`                 | `./black/lines.py:63`      |
| 16.9% |  1.16s |  93,779 | `generate_comments`           | `./black/comments.py:52`   |
|  1.2% | 82.6ms |  51,737 | `Leaf.prefix`                 | `./blib2to3/pytree.py:480` |
|  0.9% | 58.5ms | 130,280 | `isinstance`                  | `builtins`                 |

##### `LineGenerator.visit_default` (`./black/nodes.py:187`)

|     % |   Time |   Calls | Callee                | Location               |
| ----: | -----: | ------: | --------------------- | ---------------------- |
| 99.8% |  6.86s | 151,865 | `LineGenerator.visit` | `./black/nodes.py:163` |
|  0.9% | 64.7ms | 130,280 | `isinstance`          | `builtins`             |

##### `LineGenerator.visit_stmt` (`./black/linegen.py:199`)

|     % |    Time |  Calls | Callee                       | Location                  |
| ----: | ------: | -----: | ---------------------------- | ------------------------- |
| 99.0% |   6.64s | 41,331 | `LineGenerator.visit`        | `./black/nodes.py:163`    |
|  8.4% | 564.7ms |  6,531 | `normalize_invisible_parens` | `./black/linegen.py:1328` |
|  0.2% |  15.9ms |  5,160 | `LineGenerator.line`         | `./black/linegen.py:109`  |
|  0.2% |  13.4ms | 22,011 | `is_name_token`              | `./black/nodes.py:979`    |

##### `LineGenerator.visit_suite` (`./black/linegen.py:288`)

|     % |   Time |  Calls | Callee                        | Location                 |
| ----: | -----: | -----: | ----------------------------- | ------------------------ |
| 99.8% |  6.57s | 30,966 | `LineGenerator.visit_default` | `./black/linegen.py:134` |
|  0.2% | 16.3ms |  3,252 | `is_stub_suite`               | `./black/nodes.py:801`   |

##### `LineGenerator.visit_funcdef` (`./black/linegen.py:254`)

|     % |  Time |  Calls | Callee                | Location                 |
| ----: | ----: | -----: | --------------------- | ------------------------ |
| 99.7% | 6.50s | 13,746 | `LineGenerator.visit` | `./black/nodes.py:163`   |
| <0.1% | 1.8ms |    777 | `LineGenerator.line`  | `./black/linegen.py:109` |

##### `assert_stable` (`./black/__init__.py:1557`)

|      % |  Time | Calls | Callee             | Location                   |
| -----: | ----: | ----: | ------------------ | -------------------------- |
| 100.0% | 5.65s |     1 | `_format_str_once` | `./black/__init__.py:1236` |

##### `Parser.addtoken` (`./blib2to3/pgen2/parse.py:242`)

|     % |    Time |   Calls | Callee             | Location                        |
| ----: | ------: | ------: | ------------------ | ------------------------------- |
| 90.1% |   4.63s |  78,271 | `Parser._addtoken` | `./blib2to3/pgen2/parse.py:290` |
|  3.8% | 195.4ms |  78,271 | `Parser.classify`  | `./blib2to3/pgen2/parse.py:336` |
|  1.4% |  72.2ms | 156,542 | `len`              | `builtins`                      |

##### `<method 'join' of 'str' objects>` (`builtins`)

|     % |   Time |   Calls | Callee           | Location                                          |
| ----: | -----: | ------: | ---------------- | ------------------------------------------------- |
| 95.1% |  3.17s | 195,574 | `_stringify_ast` | `./black/parsing.py:174`                          |
| <0.1% |  0.2ms |     321 | `<genexpr>`      | `/usr/lib/python3.11/dataclasses.py:425`          |
| <0.1% | 43.2µs |      32 | `<genexpr>`      | `/usr/lib/python3.11/dataclasses.py:603`          |
| <0.1% | 27.7µs |      53 | `<genexpr>`      | `/usr/lib/python3.11/collections/__init__.py:422` |
| <0.1% | 17.8µs |       3 | `Node.__str__`   | `./blib2to3/pytree.py:287`                        |

##### `next` (`builtins`)

|     % |   Time |  Calls | Callee            | Location                           |
| ----: | -----: | -----: | ----------------- | ---------------------------------- |
| 85.0% |  1.23s | 85,169 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:565` |
|  6.5% | 94.5ms | 10,179 | `hug_power_op`    | `./black/trans.py:85`              |
| <0.1% |  0.6ms |    758 | `<genexpr>`       | `./black/lines.py:329`             |
| <0.1% |  0.5ms |    758 | `<genexpr>`       | `./black/lines.py:331`             |
| <0.1% |  0.3ms |    330 | `<genexpr>`       | `./black/brackets.py:364`          |

##### `len` (`builtins`)

|     % |   Time | Calls | Callee                 | Location                                |
| ----: | -----: | ----: | ---------------------- | --------------------------------------- |
|  0.4% |  1.6ms | 1,104 | `SubPattern.__len__`   | `/usr/lib/python3.11/re/_parser.py:158` |
| <0.1% | 11.2µs |     8 | `_PathParents.__len__` | `/usr/lib/python3.11/pathlib.py:435`    |

##### `isinstance` (`builtins`)

|    % |  Time | Calls | Callee              | Location           |
| ---: | ----: | ----: | ------------------- | ------------------ |
| 0.1% | 0.3ms |    39 | `__instancecheck__` | `<frozen abc>:117` |

##### `any` (`builtins`)

|     % |    Time |   Calls | Callee      | Location                           |
| ----: | ------: | ------: | ----------- | ---------------------------------- |
| 58.5% | 202.3ms | 135,318 | `<genexpr>` | `./blib2to3/pgen2/tokenize.py:471` |
|  4.4% |  15.3ms |  28,083 | `<genexpr>` | `./black/__init__.py:1424`         |
|  4.4% |  15.2ms |   2,842 | `<genexpr>` | `./black/lines.py:346`             |
|  2.5% |   8.6ms |   3,165 | `<genexpr>` | `./black/lines.py:456`             |
|  1.1% |   3.8ms |   8,103 | `<genexpr>` | `./black/comments.py:415`          |

##### `<method 'extend' of 'list' objects>` (`builtins`)

|     % |    Time | Calls | Callee           | Location                                      |
| ----: | ------: | ----: | ---------------- | --------------------------------------------- |
| 97.3% | 261.5ms | 3,345 | `transform_line` | `./black/linegen.py:601`                      |
| <0.1% |   0.1ms |   136 | `<genexpr>`      | `<frozen importlib._bootstrap_external>:1565` |

##### `parse` (`/usr/lib/python3.11/ast.py:33`)

|     % |    Time | Calls | Callee       | Location   |
| ----: | ------: | ----: | ------------ | ---------- |
| 99.9% | 238.4ms |     2 | `compile`    | `builtins` |
| <0.1% |   3.1µs |     2 | `isinstance` | `builtins` |

##### `_find_and_load` (`<frozen importlib._bootstrap>:1167`)

|      % |    Time | Calls | Callee                             | Location                             |
| -----: | ------: | ----: | ---------------------------------- | ------------------------------------ |
| 100.0% | 219.4ms |   164 | `_find_and_load_unlocked`          | `<frozen importlib._bootstrap>:1122` |
|   1.0% |   2.2ms |   164 | `_ModuleLockManager.__enter__`     | `<frozen importlib._bootstrap>:169`  |
|   0.4% |   0.9ms |   164 | `_ModuleLockManager.__exit__`      | `<frozen importlib._bootstrap>:173`  |
|   0.4% |   0.9ms |   162 | `cb`                               | `<frozen importlib._bootstrap>:198`  |
|   0.1% |   0.1ms |   328 | `<method 'get' of 'dict' objects>` | `builtins`                           |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>:1122`)

|     % |    Time | Calls | Callee                                   | Location                             |
| ----: | ------: | ----: | ---------------------------------------- | ------------------------------------ |
| 99.8% | 218.9ms |   144 | `_load_unlocked`                         | `<frozen importlib._bootstrap>:666`  |
| 11.6% |  25.4ms |   160 | `_find_spec`                             | `<frozen importlib._bootstrap>:1056` |
|  3.1% |   6.7ms |    12 | `_call_with_frames_removed`              | `<frozen importlib._bootstrap>:233`  |
|  0.1% |   0.1ms |   251 | `<method 'rpartition' of 'str' objects>` | `builtins`                           |
| <0.1% |   0.1ms |    87 | `setattr`                                | `builtins`                           |

##### `_load_unlocked` (`<frozen importlib._bootstrap>:666`)

|      % |    Time | Calls | Callee                            | Location                                      |
| -----: | ------: | ----: | --------------------------------- | --------------------------------------------- |
| 100.0% | 218.8ms |   125 | `SourceFileLoader.exec_module`    | `<frozen importlib._bootstrap_external>:934`  |
|   4.1% |   8.9ms |   144 | `module_from_spec`                | `<frozen importlib._bootstrap>:566`           |
|   1.2% |   2.7ms |     2 | `exec_module`                     | `<frozen importlib._bootstrap>:977`           |
|   0.5% |   1.1ms |     6 | `ExtensionFileLoader.exec_module` | `<frozen importlib._bootstrap_external>:1239` |
|   0.1% |   0.1ms |    11 | `exec_module`                     | `<frozen importlib._bootstrap>:780`           |

##### `SourceFileLoader.exec_module` (`<frozen importlib._bootstrap_external>:934`)

|     % |    Time | Calls | Callee                      | Location                                      |
| ----: | ------: | ----: | --------------------------- | --------------------------------------------- |
| 99.8% | 218.5ms |   125 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233`           |
|  9.5% |  20.7ms |   125 | `SourceFileLoader.get_code` | `<frozen importlib._bootstrap_external>:1007` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`)

|      % |    Time | Calls | Callee           | Location   |
| -----: | ------: | ----: | ---------------- | ---------- |
| 100.0% | 218.4ms |   125 | `exec`           | `builtins` |
|  31.9% |  69.6ms |    22 | `__import__`     | `builtins` |
|   1.0% |   2.3ms |     6 | `create_dynamic` | `_imp`     |
|   0.5% |   1.1ms |     6 | `exec_dynamic`   | `_imp`     |
|   0.1% |   0.2ms |    11 | `create_builtin` | `_imp`     |

##### `getattr` (`builtins`)

|     % |  Time | Calls | Callee                      | Location                             |
| ----: | ----: | ----: | --------------------------- | ------------------------------------ |
| <0.1% | 0.1ms |    18 | `__getattr__`               | `/usr/lib/python3.11/enum.py:775`    |
| <0.1% | 0.1ms |    18 | `_GenericAlias.__getattr__` | `/usr/lib/python3.11/typing.py:1267` |

##### `Logger.debug` (`/usr/lib/python3.11/logging/__init__.py:1467`)

|     % |   Time |  Calls | Callee                | Location                                       |
| ----: | -----: | -----: | --------------------- | ---------------------------------------------- |
| 31.5% | 42.4ms | 78,274 | `Logger.isEnabledFor` | `/usr/lib/python3.11/logging/__init__.py:1734` |

##### `<built-in method __new__ of type object at 0x942fc8>` (`builtins`)

|    % |  Time | Calls | Callee                       | Location                             |
| ---: | ----: | ----: | ---------------------------- | ------------------------------------ |
| 1.1% | 1.2ms |    64 | `_proto_member.__set_name__` | `/usr/lib/python3.11/enum.py:237`    |
| 0.5% | 0.6ms |    19 | `__init_subclass__`          | `/usr/lib/python3.11/typing.py:1820` |
| 0.1% | 0.1ms |     7 | `__init_subclass__`          | `/usr/lib/python3.11/typing.py:2011` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py:272`)

|     % |   Time | Calls | Callee              | Location                                  |
| ----: | -----: | ----: | ------------------- | ----------------------------------------- |
| 84.3% | 94.8ms |    60 | `compile`           | `/usr/lib/python3.11/re/_compiler.py:738` |
|  1.9% |  2.1ms | 2,430 | `isinstance`        | `builtins`                                |
|  0.8% |  0.9ms |   120 | `RegexFlag.__and__` | `/usr/lib/python3.11/enum.py:1504`        |
|  0.1% |  0.1ms |    60 | `isstring`          | `/usr/lib/python3.11/re/_compiler.py:568` |
|  0.1% |  0.1ms |    23 | `property.__get__`  | `/usr/lib/python3.11/enum.py:192`         |

##### `compile` (`/usr/lib/python3.11/re/_compiler.py:738`)

|     % |   Time | Calls | Callee         | Location                                  |
| ----: | -----: | ----: | -------------- | ----------------------------------------- |
| 66.3% | 62.9ms |    60 | `parse`        | `/usr/lib/python3.11/re/_parser.py:970`   |
| 32.6% | 30.9ms |    60 | `_code`        | `/usr/lib/python3.11/re/_compiler.py:571` |
|  0.2% |  0.2ms |   120 | `State.groups` | `/usr/lib/python3.11/re/_parser.py:79`    |
|  0.1% |  0.1ms |    60 | `compile`      | `_sre`                                    |
|  0.1% |  0.1ms |    60 | `isstring`     | `/usr/lib/python3.11/re/_compiler.py:568` |

##### `compile` (`/usr/lib/python3.11/re/__init__.py:225`)

|     % |   Time | Calls | Callee     | Location                                 |
| ----: | -----: | ----: | ---------- | ---------------------------------------- |
| 99.9% | 93.9ms |    57 | `_compile` | `/usr/lib/python3.11/re/__init__.py:272` |

##### `__import__` (`builtins`)

|     % |   Time | Calls | Callee                | Location                             |
| ----: | -----: | ----: | --------------------- | ------------------------------------ |
| 99.8% | 69.5ms |    22 | `_find_and_load`      | `<frozen importlib._bootstrap>:1167` |
|  0.2% |  0.1ms |    11 | `_lock_unlock_module` | `<frozen importlib._bootstrap>:216`  |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>:1209`)

|     % |   Time | Calls | Callee                               | Location                            |
| ----: | -----: | ----: | ------------------------------------ | ----------------------------------- |
| 99.8% | 65.2ms |    10 | `_call_with_frames_removed`          | `<frozen importlib._bootstrap>:233` |
|  0.1% | 39.4µs |    54 | `hasattr`                            | `builtins`                          |
| <0.1% | 23.2µs |    54 | `isinstance`                         | `builtins`                          |
| <0.1% | 10.9µs |    10 | `<method 'format' of 'str' objects>` | `builtins`                          |

##### `Sentinel.__hash__` (`/usr/lib/python3.11/enum.py:1229`)

|     % |   Time |  Calls | Callee | Location   |
| ----: | -----: | -----: | ------ | ---------- |
| 29.7% | 18.8ms | 38,136 | `hash` | `builtins` |

##### `parse` (`/usr/lib/python3.11/re/_parser.py:970`)

|     % |   Time | Calls | Callee               | Location                                |
| ----: | -----: | ----: | -------------------- | --------------------------------------- |
| 98.7% | 62.1ms |    60 | `_parse_sub`         | `/usr/lib/python3.11/re/_parser.py:447` |
|  0.4% |  0.3ms |    60 | `Tokenizer.__init__` | `/usr/lib/python3.11/re/_parser.py:222` |
|  0.2% |  0.1ms |    60 | `fix_flags`          | `/usr/lib/python3.11/re/_parser.py:954` |
|  0.1% |  0.1ms |    60 | `State.__init__`     | `/usr/lib/python3.11/re/_parser.py:73`  |

##### `_parse_sub` (`/usr/lib/python3.11/re/_parser.py:447`)

|     % |   Time | Calls | Callee                   | Location                                |
| ----: | -----: | ----: | ------------------------ | --------------------------------------- |
| 99.0% | 61.5ms |   616 | `_parse`                 | `/usr/lib/python3.11/re/_parser.py:507` |
|  1.0% |  0.7ms |   616 | `Tokenizer.match`        | `/usr/lib/python3.11/re/_parser.py:247` |
|  0.9% |  0.5ms |   361 | `Tokenizer.tell`         | `/usr/lib/python3.11/re/_parser.py:284` |
|  0.7% |  0.4ms |   479 | `len`                    | `builtins`                              |
|  0.6% |  0.4ms |   267 | `SubPattern.__getitem__` | `/usr/lib/python3.11/re/_parser.py:162` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py:507`)

|     % |   Time | Calls | Callee                   | Location                                |
| ----: | -----: | ----: | ------------------------ | --------------------------------------- |
| 83.7% | 51.4ms |   301 | `_parse_sub`             | `/usr/lib/python3.11/re/_parser.py:447` |
| 24.4% | 15.0ms | 8,345 | `Tokenizer.get`          | `/usr/lib/python3.11/re/_parser.py:252` |
|  9.0% |  5.5ms | 3,059 | `SubPattern.__getitem__` | `/usr/lib/python3.11/re/_parser.py:162` |
|  6.6% |  4.1ms |   150 | `State.closegroup`       | `/usr/lib/python3.11/re/_parser.py:94`  |
|  4.4% |  2.7ms | 1,517 | `SubPattern.append`      | `/usr/lib/python3.11/re/_parser.py:170` |

##### `__build_class__` (`builtins`)

|     % |   Time | Calls | Callee           | Location                                                         |
| ----: | -----: | ----: | ---------------- | ---------------------------------------------------------------- |
| 31.9% | 18.7ms |     1 | `Specifier`      | `/venv/lib/python3.11/site-packages/packaging/specifiers.py:236` |
| 10.5% |  6.1ms |     1 | `Version`        | `/venv/lib/python3.11/site-packages/packaging/version.py:355`    |
|  6.4% |  3.8ms |     1 | `StrFormatStyle` | `/usr/lib/python3.11/logging/__init__.py:454`                    |
|  4.1% |  2.4ms |     9 | `__new__`        | `/usr/lib/python3.11/enum.py:488`                                |
|  3.7% |  2.1ms |    52 | `__new__`        | `<frozen abc>:105`                                               |

##### `Logger.isEnabledFor` (`/usr/lib/python3.11/logging/__init__.py:1734`)

|     % |  Time | Calls | Callee                     | Location                                       |
| ----: | ----: | ----: | -------------------------- | ---------------------------------------------- |
| <0.1% | 3.3µs |     1 | `_acquireLock`             | `/usr/lib/python3.11/logging/__init__.py:228`  |
| <0.1% | 2.0µs |     1 | `_releaseLock`             | `/usr/lib/python3.11/logging/__init__.py:237`  |
| <0.1% | 1.9µs |     1 | `Logger.getEffectiveLevel` | `/usr/lib/python3.11/logging/__init__.py:1720` |
| <0.1% | 0.7µs |     1 | `Manager.disable`          | `/usr/lib/python3.11/logging/__init__.py:1319` |

##### `_code` (`/usr/lib/python3.11/re/_compiler.py:571`)

|     % |   Time | Calls | Callee                                | Location                                  |
| ----: | -----: | ----: | ------------------------------------- | ----------------------------------------- |
| 88.7% | 27.4ms |    60 | `_compile`                            | `/usr/lib/python3.11/re/_compiler.py:37`  |
| 10.4% |  3.2ms |    60 | `_compile_info`                       | `/usr/lib/python3.11/re/_compiler.py:509` |
|  0.1% | 27.5µs |    60 | `<method 'append' of 'list' objects>` | `builtins`                                |

##### `_compile` (`/usr/lib/python3.11/re/_compiler.py:37`)

|     % |   Time | Calls | Callee                                | Location                                  |
| ----: | -----: | ----: | ------------------------------------- | ----------------------------------------- |
| 91.0% | 25.0ms |   902 | `_compile`                            | `/usr/lib/python3.11/re/_compiler.py:37`  |
| 17.5% |  4.8ms |   320 | `_optimize_charset`                   | `/usr/lib/python3.11/re/_compiler.py:241` |
| 13.4% |  3.7ms | 2,522 | `SubPattern.__getitem__`              | `/usr/lib/python3.11/re/_parser.py:162`   |
| 11.2% |  3.1ms | 6,517 | `<method 'append' of 'list' objects>` | `builtins`                                |
|  7.7% |  2.1ms |   359 | `_simple`                             | `/usr/lib/python3.11/re/_compiler.py:396` |

##### `_find_spec` (`<frozen importlib._bootstrap>:1056`)

|     % |   Time | Calls | Callee                          | Location                                                            |
| ----: | -----: | ----: | ------------------------------- | ------------------------------------------------------------------- |
| 79.1% | 20.1ms |   147 | `find_spec`                     | `<frozen importlib._bootstrap_external>:1496`                       |
|  4.2% |  1.1ms |   616 | `_ImportLockContext.__enter__`  | `<frozen importlib._bootstrap>:1028`                                |
|  3.7% |  0.9ms |   616 | `_ImportLockContext.__exit__`   | `<frozen importlib._bootstrap>:1032`                                |
|  2.7% |  0.7ms |   160 | `DistutilsMetaFinder.find_spec` | `/venv/lib/python3.11/site-packages/_distutils_hack/__init__.py:89` |
|  2.1% |  0.5ms |   149 | `find_spec`                     | `<frozen importlib._bootstrap>:922`                                 |
