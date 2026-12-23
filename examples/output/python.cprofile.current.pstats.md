# Execution time profile

Spent 8.02s.

| Category         |     % |    Time |
| ---------------- | ----: | ------: |
| Ours             | 84.3% |   6.76s |
| Native           | 14.0% |   1.13s |
| Standard library |  1.6% | 127.7ms |
| Third-party      | <0.1% |   4.0ms |

Paths starting with `./` or `../` are relative to `/src/black/src/`.

## Hottest functions

### Self time

Functions with the most time spent within the function body, excluding callees.

|    % |    Time |     Calls |   Mean | Function                                   | Location                           |
| ---: | ------: | --------: | -----: | ------------------------------------------ | ---------------------------------- |
| 7.3% | 586.6ms |    78,271 |  7.5µs | `_addtoken`                                | `./blib2to3/pgen2/parse.py:278`    |
| 5.2% | 420.9ms |   172,187 |  2.4µs | `visit_default`                            | `./black/linegen.py:134`           |
| 4.3% | 347.5ms | 1,302,758 |  0.3µs | `_stringify_ast`                           | `./black/parsing.py:182`           |
| 3.5% | 278.7ms |        85 |  3.3ms | `<built-in method builtins.compile>`       | `<unknown>`                        |
| 3.3% | 261.6ms |   352,370 |  0.7µs | `pop`                                      | `./blib2to3/pgen2/parse.py:386`    |
| 2.9% | 233.0ms |    87,191 |  2.7µs | `generate_tokens`                          | `./blib2to3/pgen2/tokenize.py:554` |
| 2.8% | 221.6ms |    45,774 |  4.8µs | `__init__`                                 | `./blib2to3/pytree.py:237`         |
| 2.7% | 220.3ms |    96,059 |  2.3µs | `append`                                   | `./black/lines.py:52`              |
| 2.7% | 217.4ms |    93,779 |  2.3µs | `generate_comments`                        | `./black/comments.py:52`           |
| 2.6% | 209.1ms |   430,641 |  0.5µs | `convert`                                  | `./blib2to3/pytree.py:475`         |
| 2.6% | 205.9ms | 1,107,184 |  0.2µs | `_stringify_ast_with_new_parent`           | `./black/parsing.py:174`           |
| 2.4% | 194.1ms | 1,065,663 |  0.2µs | `pre_order`                                | `./blib2to3/pytree.py:303`         |
| 2.4% | 189.6ms |    86,695 |  2.2µs | `mark`                                     | `./black/brackets.py:70`           |
| 2.2% | 178.2ms |         3 | 59.4ms | `parse_tokens`                             | `./blib2to3/pgen2/driver.py:114`   |
| 2.2% | 174.2ms |   352,367 |  0.5µs | `push`                                     | `./blib2to3/pgen2/parse.py:374`    |
| 2.1% | 170.6ms |   217,805 |  0.8µs | `visit`                                    | `./black/nodes.py:152`             |
| 2.0% | 162.2ms |   728,522 |  0.2µs | `leaves`                                   | `./blib2to3/pytree.py:210`         |
| 2.0% | 160.5ms |         3 | 53.5ms | `get_features_used`                        | `./black/__init__.py:1286`         |
| 1.9% | 151.6ms |    38,997 |  3.9µs | `update_sibling_maps`                      | `./blib2to3/pytree.py:358`         |
| 1.4% | 108.5ms |    85,029 |  1.3µs | `<method 'match' of 're.Pattern' objects>` | `<unknown>`                        |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Ours

|    % |    Time |     Calls |   Mean | Function                         | Location                           |
| ---: | ------: | --------: | -----: | -------------------------------- | ---------------------------------- |
| 7.3% | 586.6ms |    78,271 |  7.5µs | `_addtoken`                      | `./blib2to3/pgen2/parse.py:278`    |
| 5.2% | 420.9ms |   172,187 |  2.4µs | `visit_default`                  | `./black/linegen.py:134`           |
| 4.3% | 347.5ms | 1,302,758 |  0.3µs | `_stringify_ast`                 | `./black/parsing.py:182`           |
| 3.3% | 261.6ms |   352,370 |  0.7µs | `pop`                            | `./blib2to3/pgen2/parse.py:386`    |
| 2.9% | 233.0ms |    87,191 |  2.7µs | `generate_tokens`                | `./blib2to3/pgen2/tokenize.py:554` |
| 2.8% | 221.6ms |    45,774 |  4.8µs | `__init__`                       | `./blib2to3/pytree.py:237`         |
| 2.7% | 220.3ms |    96,059 |  2.3µs | `append`                         | `./black/lines.py:52`              |
| 2.7% | 217.4ms |    93,779 |  2.3µs | `generate_comments`              | `./black/comments.py:52`           |
| 2.6% | 209.1ms |   430,641 |  0.5µs | `convert`                        | `./blib2to3/pytree.py:475`         |
| 2.6% | 205.9ms | 1,107,184 |  0.2µs | `_stringify_ast_with_new_parent` | `./black/parsing.py:174`           |
| 2.4% | 194.1ms | 1,065,663 |  0.2µs | `pre_order`                      | `./blib2to3/pytree.py:303`         |
| 2.4% | 189.6ms |    86,695 |  2.2µs | `mark`                           | `./black/brackets.py:70`           |
| 2.2% | 178.2ms |         3 | 59.4ms | `parse_tokens`                   | `./blib2to3/pgen2/driver.py:114`   |
| 2.2% | 174.2ms |   352,367 |  0.5µs | `push`                           | `./blib2to3/pgen2/parse.py:374`    |
| 2.1% | 170.6ms |   217,805 |  0.8µs | `visit`                          | `./black/nodes.py:152`             |
| 2.0% | 162.2ms |   728,522 |  0.2µs | `leaves`                         | `./blib2to3/pytree.py:210`         |
| 2.0% | 160.5ms |         3 | 53.5ms | `get_features_used`              | `./black/__init__.py:1286`         |
| 1.9% | 151.6ms |    38,997 |  3.9µs | `update_sibling_maps`            | `./blib2to3/pytree.py:358`         |
| 1.4% | 108.3ms |   381,743 |  0.3µs | `changed`                        | `./blib2to3/pytree.py:160`         |
| 1.3% | 101.1ms |    35,150 |  2.9µs | `__str__`                        | `./black/lines.py:479`             |

##### Native

|    % |    Time |     Calls |  Mean | Function                                               | Location    |
| ---: | ------: | --------: | ----: | ------------------------------------------------------ | ----------- |
| 3.5% | 278.7ms |        85 | 3.3ms | `<built-in method builtins.compile>`                   | `<unknown>` |
| 1.4% | 108.5ms |    85,029 | 1.3µs | `<method 'match' of 're.Pattern' objects>`             | `<unknown>` |
| 1.1% |  89.7ms | 1,017,902 | 0.1µs | `<method 'append' of 'list' objects>`                  | `<unknown>` |
| 1.0% |  78.5ms |   778,493 | 0.1µs | `<built-in method builtins.isinstance>`                | `<unknown>` |
| 0.9% |  70.5ms |   864,420 | 0.1µs | `<built-in method builtins.len>`                       | `<unknown>` |
| 0.7% |  57.9ms |   216,337 | 0.3µs | `<built-in method builtins.getattr>`                   | `<unknown>` |
| 0.5% |  39.7ms |   407,837 | 0.1µs | `<built-in method builtins.id>`                        | `<unknown>` |
| 0.5% |  39.0ms |   148,066 | 0.3µs | `<built-in method __new__ of type object at 0x942fc8>` | `<unknown>` |
| 0.4% |  36.0ms |   404,386 | 0.1µs | `<method 'pop' of 'list' objects>`                     | `<unknown>` |
| 0.4% |  31.3ms |     6,485 | 4.8µs | `<method 'join' of 'str' objects>`                     | `<unknown>` |
| 0.4% |  29.4ms |   124,424 | 0.2µs | `<built-in method builtins.next>`                      | `<unknown>` |
| 0.3% |  21.4ms |    15,541 | 1.4µs | `<built-in method builtins.any>`                       | `<unknown>` |
| 0.2% |  18.5ms |   168,131 | 0.1µs | `<method 'get' of 'dict' objects>`                     | `<unknown>` |
| 0.2% |  17.5ms |   105,517 | 0.2µs | `<method 'count' of 'str' objects>`                    | `<unknown>` |
| 0.2% |  17.5ms |   152,033 | 0.1µs | `<method 'startswith' of 'str' objects>`               | `<unknown>` |
| 0.2% |  16.4ms |    89,212 | 0.2µs | `<method 'endswith' of 'str' objects>`                 | `<unknown>` |
| 0.2% |  14.8ms |   109,698 | 0.1µs | `<method 'strip' of 'str' objects>`                    | `<unknown>` |
| 0.2% |  14.8ms |     8,988 | 1.6µs | `<method 'sub' of 're.Pattern' objects>`               | `<unknown>` |
| 0.1% |  10.9ms |    45,953 | 0.2µs | `<method 'add' of 'set' objects>`                      | `<unknown>` |
| 0.1% |   9.8ms |    47,890 | 0.2µs | `<built-in method builtins.sorted>`                    | `<unknown>` |

##### Standard library

|     % |   Time |  Calls |   Mean | Function            | Location                                       |
| ----: | -----: | -----: | -----: | ------------------- | ---------------------------------------------- |
|  0.3% | 24.7ms | 78,274 |  0.3µs | `debug`             | `/usr/lib/python3.11/logging/__init__.py:1467` |
|  0.2% | 13.9ms | 78,274 |  0.2µs | `isEnabledFor`      | `/usr/lib/python3.11/logging/__init__.py:1734` |
|  0.2% | 12.3ms | 38,142 |  0.3µs | `__hash__`          | `/usr/lib/python3.11/enum.py:1229`             |
|  0.1% |  7.4ms | 78,353 |  0.1µs | `cast`              | `/usr/lib/python3.11/typing.py:2214`           |
|  0.1% |  6.0ms |    613 |  9.9µs | `_parse`            | `/usr/lib/python3.11/re/_parser.py:507`        |
|  0.1% |  4.7ms |  8,982 |  0.5µs | `_subx`             | `/usr/lib/python3.11/re/__init__.py:315`       |
| <0.1% |  2.9ms |    955 |  3.1µs | `_compile`          | `/usr/lib/python3.11/re/_compiler.py:37`       |
| <0.1% |  2.5ms |  2,470 |  1.0µs | `_compile`          | `/usr/lib/python3.11/re/__init__.py:272`       |
| <0.1% |  2.2ms |    283 |  7.7µs | `find_spec`         | `<frozen importlib._bootstrap_external>:1604`  |
| <0.1% |  2.1ms |  9,614 |  0.2µs | `__next`            | `/usr/lib/python3.11/re/_parser.py:231`        |
| <0.1% |  2.1ms |  3,742 |  0.6µs | `inner`             | `/usr/lib/python3.11/typing.py:338`            |
| <0.1% |  2.0ms |  8,371 |  0.2µs | `get`               | `/usr/lib/python3.11/re/_parser.py:252`        |
| <0.1% |  1.9ms |    663 |  2.9µs | `search`            | `/usr/lib/python3.11/re/__init__.py:173`       |
| <0.1% |  1.6ms |  6,257 |  0.3µs | `__getitem__`       | `/usr/lib/python3.11/re/_parser.py:162`        |
| <0.1% |  1.3ms |  1,242 |  1.0µs | `__getitem__`       | `/usr/lib/python3.11/typing.py:467`            |
| <0.1% |  1.3ms |    123 | 10.3µs | `replace`           | `/usr/lib/python3.11/dataclasses.py:1443`      |
| <0.1% |  1.3ms |    321 |  3.9µs | `_optimize_charset` | `/usr/lib/python3.11/re/_compiler.py:241`      |
| <0.1% |  1.3ms |  1,087 |  1.2µs | `getwidth`          | `/usr/lib/python3.11/re/_parser.py:172`        |
| <0.1% |  1.0ms |    358 |  2.7µs | `_parse_sub`        | `/usr/lib/python3.11/re/_parser.py:447`        |
| <0.1% |  0.9ms |    162 |  5.5µs | `_find_spec`        | `<frozen importlib._bootstrap>:1056`           |

### Total time

Functions with the most time spent within the function and its callees, counting recursive calls once. Means divide by every call, including recursive ones.

|      % |  Time |   Calls |   Mean | Function                          | Location                                                    |
| -----: | ----: | ------: | -----: | --------------------------------- | ----------------------------------------------------------- |
| 100.5% | 8.06s |     214 | 37.7ms | `<built-in method builtins.exec>` | `<unknown>`                                                 |
| 100.5% | 8.06s |       1 |  8.06s | `<module>`                        | `<string>:1`                                                |
| 100.5% | 8.06s |       1 |  8.06s | `run_module`                      | `<frozen runpy>:201`                                        |
|  98.2% | 7.88s |       1 |  7.88s | `_run_code`                       | `<frozen runpy>:65`                                         |
|  98.2% | 7.88s |       1 |  7.88s | `<module>`                        | `./black/__main__.py:1`                                     |
|  98.2% | 7.88s |       1 |  7.88s | `patched_main`                    | `./black/__init__.py:1580`                                  |
|  98.2% | 7.88s |       1 |  7.88s | `__call__`                        | `/venv/lib/python3.11/site-packages/click/core.py:1651`     |
|  98.2% | 7.88s |       1 |  7.88s | `main`                            | `/venv/lib/python3.11/site-packages/click/core.py:1483`     |
|  98.2% | 7.87s |       1 |  7.87s | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py:1400`     |
|  98.2% | 7.87s |       1 |  7.87s | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py:861`      |
|  98.2% | 7.87s |       1 |  7.87s | `new_func`                        | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |
|  98.2% | 7.87s |       1 |  7.87s | `main`                            | `./black/__init__.py:240`                                   |
|  98.1% | 7.87s |       1 |  7.87s | `reformat_one`                    | `./black/__init__.py:865`                                   |
|  98.1% | 7.87s |       1 |  7.87s | `format_file_in_place`            | `./black/__init__.py:922`                                   |
|  98.1% | 7.87s |       1 |  7.87s | `format_file_contents`            | `./black/__init__.py:1059`                                  |
|  86.9% | 6.97s |       3 |  2.32s | `_format_str_once`                | `./black/__init__.py:1215`                                  |
|  60.7% | 4.87s |       1 |  4.87s | `format_str`                      | `./black/__init__.py:1168`                                  |
|  37.5% | 3.00s |       1 |  3.00s | `check_stability_and_equivalence` | `./black/__init__.py:1042`                                  |
|  35.2% | 2.82s | 217,805 | 13.0µs | `visit`                           | `./black/nodes.py:152`                                      |
|  35.2% | 2.82s | 172,187 | 16.4µs | `visit_default`                   | `./black/linegen.py:134`                                    |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Ours

|      % |  Time |   Calls |    Mean | Function                          | Location                         |
| -----: | ----: | ------: | ------: | --------------------------------- | -------------------------------- |
| 100.5% | 8.06s |       1 |   8.06s | `<module>`                        | `<string>:1`                     |
|  98.2% | 7.88s |       1 |   7.88s | `<module>`                        | `./black/__main__.py:1`          |
|  98.2% | 7.88s |       1 |   7.88s | `patched_main`                    | `./black/__init__.py:1580`       |
|  98.2% | 7.87s |       1 |   7.87s | `main`                            | `./black/__init__.py:240`        |
|  98.1% | 7.87s |       1 |   7.87s | `reformat_one`                    | `./black/__init__.py:865`        |
|  98.1% | 7.87s |       1 |   7.87s | `format_file_in_place`            | `./black/__init__.py:922`        |
|  98.1% | 7.87s |       1 |   7.87s | `format_file_contents`            | `./black/__init__.py:1059`       |
|  86.9% | 6.97s |       3 |   2.32s | `_format_str_once`                | `./black/__init__.py:1215`       |
|  60.7% | 4.87s |       1 |   4.87s | `format_str`                      | `./black/__init__.py:1168`       |
|  37.5% | 3.00s |       1 |   3.00s | `check_stability_and_equivalence` | `./black/__init__.py:1042`       |
|  35.2% | 2.82s | 217,805 |  13.0µs | `visit`                           | `./black/nodes.py:152`           |
|  35.2% | 2.82s | 172,187 |  16.4µs | `visit_default`                   | `./black/linegen.py:134`         |
|  35.1% | 2.82s | 170,201 |  16.6µs | `visit_default`                   | `./black/nodes.py:176`           |
|  34.5% | 2.76s |  26,757 |   0.1ms | `visit_stmt`                      | `./black/linegen.py:199`         |
|  33.9% | 2.72s |  30,966 |   0.1ms | `visit_suite`                     | `./black/linegen.py:288`         |
|  33.7% | 2.70s |  10,968 |   0.2ms | `visit_funcdef`                   | `./black/linegen.py:254`         |
|  33.2% | 2.67s |       3 | 888.9ms | `lib2to3_parse`                   | `./black/parsing.py:55`          |
|  33.2% | 2.67s |       3 | 888.7ms | `parse_string`                    | `./blib2to3/pgen2/driver.py:198` |
|  33.2% | 2.67s |       3 | 888.4ms | `parse_tokens`                    | `./blib2to3/pgen2/driver.py:114` |
|  26.3% | 2.11s |       1 |   2.11s | `assert_stable`                   | `./black/__init__.py:1543`       |

##### Native

|      % |    Time |     Calls |   Mean | Function                                               | Location    |
| -----: | ------: | --------: | -----: | ------------------------------------------------------ | ----------- |
| 100.5% |   8.06s |       214 | 37.7ms | `<built-in method builtins.exec>`                      | `<unknown>` |
|   8.2% | 660.8ms |     6,485 |  0.1ms | `<method 'join' of 'str' objects>`                     | `<unknown>` |
|   6.7% | 539.6ms |   124,424 |  4.3µs | `<built-in method builtins.next>`                      | `<unknown>` |
|   3.5% | 278.7ms |        85 |  3.3ms | `<built-in method builtins.compile>`                   | `<unknown>` |
|   2.3% | 187.4ms |        24 |  7.8ms | `<built-in method builtins.__import__>`                | `<unknown>` |
|   1.4% | 108.5ms |    85,029 |  1.3µs | `<method 'match' of 're.Pattern' objects>`             | `<unknown>` |
|   1.2% |  99.3ms |    12,288 |  8.1µs | `<method 'extend' of 'list' objects>`                  | `<unknown>` |
|   1.1% |  89.7ms | 1,017,902 |  0.1µs | `<method 'append' of 'list' objects>`                  | `<unknown>` |
|   1.1% |  88.2ms |    15,541 |  5.7µs | `<built-in method builtins.any>`                       | `<unknown>` |
|   1.0% |  78.6ms |   778,493 |  0.1µs | `<built-in method builtins.isinstance>`                | `<unknown>` |
|   0.9% |  70.8ms |   864,420 |  0.1µs | `<built-in method builtins.len>`                       | `<unknown>` |
|   0.7% |  58.0ms |   216,337 |  0.3µs | `<built-in method builtins.getattr>`                   | `<unknown>` |
|   0.5% |  39.7ms |   407,837 |  0.1µs | `<built-in method builtins.id>`                        | `<unknown>` |
|   0.5% |  39.6ms |   148,066 |  0.3µs | `<built-in method __new__ of type object at 0x942fc8>` | `<unknown>` |
|   0.4% |  36.0ms |   404,386 |  0.1µs | `<method 'pop' of 'list' objects>`                     | `<unknown>` |
|   0.2% |  20.0ms |       320 |  0.1ms | `<built-in method builtins.__build_class__>`           | `<unknown>` |
|   0.2% |  19.9ms |     8,988 |  2.2µs | `<method 'sub' of 're.Pattern' objects>`               | `<unknown>` |
|   0.2% |  18.5ms |   168,131 |  0.1µs | `<method 'get' of 'dict' objects>`                     | `<unknown>` |
|   0.2% |  17.5ms |   105,517 |  0.2µs | `<method 'count' of 'str' objects>`                    | `<unknown>` |
|   0.2% |  17.5ms |   152,033 |  0.1µs | `<method 'startswith' of 'str' objects>`               | `<unknown>` |

##### Standard library

|      % |    Time |  Calls |    Mean | Function                    | Location                                       |
| -----: | ------: | -----: | ------: | --------------------------- | ---------------------------------------------- |
| 100.5% |   8.06s |      1 |   8.06s | `run_module`                | `<frozen runpy>:201`                           |
|  98.2% |   7.88s |      1 |   7.88s | `_run_code`                 | `<frozen runpy>:65`                            |
|   2.9% | 230.2ms |      2 | 115.1ms | `parse`                     | `/usr/lib/python3.11/ast.py:33`                |
|   2.3% | 188.0ms |      2 |  94.0ms | `_get_module_details`       | `<frozen runpy>:105`                           |
|   2.3% | 187.4ms |    164 |   1.1ms | `_find_and_load`            | `<frozen importlib._bootstrap>:1167`           |
|   2.3% | 187.4ms |    164 |   1.1ms | `_find_and_load_unlocked`   | `<frozen importlib._bootstrap>:1122`           |
|   2.3% | 187.3ms |    144 |   1.3ms | `_load_unlocked`            | `<frozen importlib._bootstrap>:666`            |
|   2.3% | 187.2ms |    124 |   1.5ms | `exec_module`               | `<frozen importlib._bootstrap_external>:934`   |
|   2.3% | 186.7ms |    365 |   0.5ms | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233`            |
|   0.8% |  66.6ms |    125 |   0.5ms | `get_code`                  | `<frozen importlib._bootstrap_external>:1007`  |
|   0.6% |  48.2ms |     32 |   1.5ms | `source_to_code`            | `<frozen importlib._bootstrap_external>:999`   |
|   0.5% |  38.5ms | 78,274 |   0.5µs | `debug`                     | `/usr/lib/python3.11/logging/__init__.py:1467` |
|   0.4% |  31.3ms |     44 |   0.7ms | `_handle_fromlist`          | `<frozen importlib._bootstrap>:1209`           |
|   0.4% |  30.6ms |  2,470 |  12.4µs | `_compile`                  | `/usr/lib/python3.11/re/__init__.py:272`       |
|   0.3% |  26.7ms |     60 |   0.4ms | `compile`                   | `/usr/lib/python3.11/re/_compiler.py:738`      |
|   0.3% |  26.7ms |     56 |   0.5ms | `compile`                   | `/usr/lib/python3.11/re/__init__.py:225`       |
|   0.2% |  17.8ms |     60 |   0.3ms | `parse`                     | `/usr/lib/python3.11/re/_parser.py:970`        |
|   0.2% |  17.3ms |    358 |  48.5µs | `_parse_sub`                | `/usr/lib/python3.11/re/_parser.py:447`        |
|   0.2% |  17.1ms | 38,142 |   0.4µs | `__hash__`                  | `/usr/lib/python3.11/enum.py:1229`             |
|   0.2% |  17.1ms |    613 |  27.9µs | `_parse`                    | `/usr/lib/python3.11/re/_parser.py:507`        |

#### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise.

##### `<built-in method builtins.exec>` (`<unknown>`)

|     % |    Time | Calls | Caller                      | Location                                 |
| ----: | ------: | ----: | --------------------------- | ---------------------------------------- |
| 97.7% |   7.88s |     1 | `_run_code`                 | `<frozen runpy>:65`                      |
|  2.2% | 180.7ms |   124 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233`      |
| <0.1% |   4.0ms |    87 | `_create_fn`                | `/usr/lib/python3.11/dataclasses.py:413` |
| <0.1% |   0.7ms |     1 | `exec_module`               | `<frozen importlib._bootstrap>:977`      |

##### `<module>` (`<string>:1`)

|      % |  Time | Calls | Caller                            | Location    |
| -----: | ----: | ----: | --------------------------------- | ----------- |
| 100.0% | 8.06s |     1 | `<built-in method builtins.exec>` | `<unknown>` |

##### `run_module` (`<frozen runpy>:201`)

|      % |  Time | Calls | Caller     | Location     |
| -----: | ----: | ----: | ---------- | ------------ |
| 100.0% | 8.06s |     1 | `<module>` | `<string>:1` |

##### `_run_code` (`<frozen runpy>:65`)

|      % |  Time | Calls | Caller       | Location             |
| -----: | ----: | ----: | ------------ | -------------------- |
| 100.0% | 7.88s |     1 | `run_module` | `<frozen runpy>:201` |

##### `<module>` (`./black/__main__.py:1`)

|      % |  Time | Calls | Caller                            | Location    |
| -----: | ----: | ----: | --------------------------------- | ----------- |
| 100.0% | 7.88s |     1 | `<built-in method builtins.exec>` | `<unknown>` |

##### `patched_main` (`./black/__init__.py:1580`)

|      % |  Time | Calls | Caller     | Location                |
| -----: | ----: | ----: | ---------- | ----------------------- |
| 100.0% | 7.88s |     1 | `<module>` | `./black/__main__.py:1` |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py:1651`)

|      % |  Time | Calls | Caller         | Location                   |
| -----: | ----: | ----: | -------------- | -------------------------- |
| 100.0% | 7.88s |     1 | `patched_main` | `./black/__init__.py:1580` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py:1483`)

|      % |  Time | Calls | Caller     | Location                                                |
| -----: | ----: | ----: | ---------- | ------------------------------------------------------- |
| 100.0% | 7.88s |     1 | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py:1651` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:1400`)

|      % |  Time | Calls | Caller | Location                                                |
| -----: | ----: | ----: | ------ | ------------------------------------------------------- |
| 100.0% | 7.87s |     1 | `main` | `/venv/lib/python3.11/site-packages/click/core.py:1483` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:861`)

|      % |  Time | Calls | Caller   | Location                                                |
| -----: | ----: | ----: | -------- | ------------------------------------------------------- |
| 100.0% | 7.87s |     1 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py:1400` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`)

|      % |  Time | Calls | Caller   | Location                                               |
| -----: | ----: | ----: | -------- | ------------------------------------------------------ |
| 100.0% | 7.87s |     1 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py:861` |

##### `main` (`./black/__init__.py:240`)

|      % |  Time | Calls | Caller     | Location                                                    |
| -----: | ----: | ----: | ---------- | ----------------------------------------------------------- |
| 100.0% | 7.87s |     1 | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |

##### `reformat_one` (`./black/__init__.py:865`)

|      % |  Time | Calls | Caller | Location                  |
| -----: | ----: | ----: | ------ | ------------------------- |
| 100.0% | 7.87s |     1 | `main` | `./black/__init__.py:240` |

##### `format_file_in_place` (`./black/__init__.py:922`)

|      % |  Time | Calls | Caller         | Location                  |
| -----: | ----: | ----: | -------------- | ------------------------- |
| 100.0% | 7.87s |     1 | `reformat_one` | `./black/__init__.py:865` |

##### `format_file_contents` (`./black/__init__.py:1059`)

|      % |  Time | Calls | Caller                 | Location                  |
| -----: | ----: | ----: | ---------------------- | ------------------------- |
| 100.0% | 7.87s |     1 | `format_file_in_place` | `./black/__init__.py:922` |

##### `_format_str_once` (`./black/__init__.py:1215`)

|     % |  Time | Calls | Caller          | Location                   |
| ----: | ----: | ----: | --------------- | -------------------------- |
| 69.7% | 4.86s |     2 | `format_str`    | `./black/__init__.py:1168` |
| 30.3% | 2.11s |     1 | `assert_stable` | `./black/__init__.py:1543` |

##### `format_str` (`./black/__init__.py:1168`)

|      % |  Time | Calls | Caller                 | Location                   |
| -----: | ----: | ----: | ---------------------- | -------------------------- |
| 100.0% | 4.87s |     1 | `format_file_contents` | `./black/__init__.py:1059` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1042`)

|      % |  Time | Calls | Caller                 | Location                   |
| -----: | ----: | ----: | ---------------------- | -------------------------- |
| 100.0% | 3.00s |     1 | `format_file_contents` | `./black/__init__.py:1059` |

##### `visit` (`./black/nodes.py:152`)

|      % |   Time |   Calls | Caller             | Location                   |
| -----: | -----: | ------: | ------------------ | -------------------------- |
| 100.0% |  2.82s |  10,764 | `_format_str_once` | `./black/__init__.py:1215` |
|  99.7% |  2.82s | 151,865 | `visit_default`    | `./black/nodes.py:176`     |
|  96.9% |  2.74s |  41,331 | `visit_stmt`       | `./black/linegen.py:199`   |
|  95.5% |  2.70s |  13,746 | `visit_funcdef`    | `./black/linegen.py:254`   |
|   0.6% | 18.2ms |      99 | `visit_decorators` | `./black/linegen.py:335`   |

##### `visit_default` (`./black/linegen.py:134`)

|      % |   Time |   Calls | Caller              | Location                 |
| -----: | -----: | ------: | ------------------- | ------------------------ |
| 100.0% |  2.82s | 116,687 | `visit`             | `./black/nodes.py:152`   |
|  96.3% |  2.72s |  30,966 | `visit_suite`       | `./black/linegen.py:288` |
|  61.3% |  1.73s |   6,903 | `visit_simple_stmt` | `./black/linegen.py:295` |
|  38.7% |  1.09s |   6,534 | `visit_power`       | `./black/linegen.py:341` |
|   1.5% | 41.3ms |   2,205 | `visit_STRING`      | `./black/linegen.py:413` |

##### `visit_default` (`./black/nodes.py:176`)

|      % |  Time |   Calls | Caller          | Location                 |
| -----: | ----: | ------: | --------------- | ------------------------ |
| 100.0% | 2.82s | 170,201 | `visit_default` | `./black/linegen.py:134` |

##### `visit_stmt` (`./black/linegen.py:199`)

|      % |  Time |  Calls | Caller  | Location               |
| -----: | ----: | -----: | ------- | ---------------------- |
| 100.0% | 2.76s | 26,757 | `visit` | `./black/nodes.py:152` |

##### `visit_suite` (`./black/linegen.py:288`)

|      % |  Time |  Calls | Caller  | Location               |
| -----: | ----: | -----: | ------- | ---------------------- |
| 100.0% | 2.72s | 30,966 | `visit` | `./black/nodes.py:152` |

##### `visit_funcdef` (`./black/linegen.py:254`)

|      % |  Time |  Calls | Caller  | Location               |
| -----: | ----: | -----: | ------- | ---------------------- |
| 100.0% | 2.70s | 10,968 | `visit` | `./black/nodes.py:152` |

##### `lib2to3_parse` (`./black/parsing.py:55`)

|      % |  Time | Calls | Caller             | Location                   |
| -----: | ----: | ----: | ------------------ | -------------------------- |
| 100.0% | 2.67s |     3 | `_format_str_once` | `./black/__init__.py:1215` |

##### `parse_string` (`./blib2to3/pgen2/driver.py:198`)

|      % |  Time | Calls | Caller          | Location                |
| -----: | ----: | ----: | --------------- | ----------------------- |
| 100.0% | 2.67s |     3 | `lib2to3_parse` | `./black/parsing.py:55` |

##### `parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

|      % |  Time | Calls | Caller         | Location                         |
| -----: | ----: | ----: | -------------- | -------------------------------- |
| 100.0% | 2.67s |     3 | `parse_string` | `./blib2to3/pgen2/driver.py:198` |

##### `assert_stable` (`./black/__init__.py:1543`)

|      % |  Time | Calls | Caller                            | Location                   |
| -----: | ----: | ----: | --------------------------------- | -------------------------- |
| 100.0% | 2.11s |     1 | `check_stability_and_equivalence` | `./black/__init__.py:1042` |

##### `<method 'join' of 'str' objects>` (`<unknown>`)

|     % |    Time | Calls | Caller                      | Location                         |
| ----: | ------: | ----: | --------------------------- | -------------------------------- |
| 99.6% | 658.1ms |     2 | `assert_equivalent`         | `./black/__init__.py:1510`       |
|  0.2% |   1.1ms |     3 | `_format_str_once`          | `./black/__init__.py:1215`       |
|  0.1% |   0.7ms | 3,252 | `_partially_consume_prefix` | `./blib2to3/pgen2/driver.py:205` |
| <0.1% |   0.3ms |   444 | `_normalize`                | `./black/parsing.py:159`         |
| <0.1% |   0.2ms |   456 | `fix_docstring`             | `./black/strings.py:65`          |

##### `<built-in method builtins.next>` (`<unknown>`)

|     % |    Time |  Calls | Caller                              | Location                        |
| ----: | ------: | -----: | ----------------------------------- | ------------------------------- |
| 88.8% | 479.1ms | 85,169 | `__next__`                          | `./blib2to3/pgen2/driver.py:80` |
|  7.9% |  42.8ms | 10,179 | `_hugging_power_ops_line_to_string` | `./black/linegen.py:590`        |
|  2.4% |  12.9ms |  2,017 | `gettoken`                          | `./blib2to3/pgen2/pgen.py:346`  |
|  0.6% |   3.1ms | 24,389 | `__str__`                           | `./black/lines.py:479`          |
|  0.2% |   1.1ms |  1,516 | `contains_unsplittable_type_ignore` | `./black/lines.py:301`          |

##### `<built-in method builtins.compile>` (`<unknown>`)

|     % |    Time | Calls | Caller                      | Location                            |
| ----: | ------: | ----: | --------------------------- | ----------------------------------- |
| 82.6% | 230.1ms |     2 | `parse`                     | `/usr/lib/python3.11/ast.py:33`     |
| 17.3% |  48.1ms |    32 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233` |
|  0.2% |   0.4ms |    51 | `__init__`                  | `/usr/lib/python3.11/typing.py:818` |

##### `parse` (`/usr/lib/python3.11/ast.py:33`)

|      % |    Time | Calls | Caller                  | Location                 |
| -----: | ------: | ----: | ----------------------- | ------------------------ |
| 100.0% | 230.2ms |     2 | `_parse_single_version` | `./black/parsing.py:125` |

##### `_get_module_details` (`<frozen runpy>:105`)

|      % |    Time | Calls | Caller                | Location             |
| -----: | ------: | ----: | --------------------- | -------------------- |
| 100.0% | 188.0ms |     1 | `run_module`          | `<frozen runpy>:201` |
|  99.9% | 187.7ms |     1 | `_get_module_details` | `<frozen runpy>:105` |

##### `<built-in method builtins.__import__>` (`<unknown>`)

|      % |    Time | Calls | Caller                      | Location                            |
| -----: | ------: | ----: | --------------------------- | ----------------------------------- |
| 100.0% | 187.4ms |     1 | `_get_module_details`       | `<frozen runpy>:105`                |
|  18.3% |  34.3ms |    22 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233` |
|  <0.1% |   2.8µs |     1 | `find_spec`                 | `<frozen importlib.util>:73`        |

##### `_find_and_load` (`<frozen importlib._bootstrap>:1167`)

|      % |    Time | Calls | Caller                                  | Location                |
| -----: | ------: | ----: | --------------------------------------- | ----------------------- |
| 100.0% | 187.4ms |    23 | `<built-in method builtins.__import__>` | `<unknown>`             |
|  95.4% | 178.7ms |    15 | `<module>`                              | `./black/__init__.py:1` |
|  45.1% |  84.6ms |     1 | `<module>`                              | `./black/comments.py:1` |
|   9.5% |  17.8ms |     3 | `<module>`                              | `./black/files.py:1`    |
|   8.7% |  16.4ms |     4 | `<module>`                              | `./black/linegen.py:1`  |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>:1122`)

|      % |    Time | Calls | Caller           | Location                             |
| -----: | ------: | ----: | ---------------- | ------------------------------------ |
| 100.0% | 187.4ms |   164 | `_find_and_load` | `<frozen importlib._bootstrap>:1167` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>:666`)

|      % |    Time | Calls | Caller                    | Location                             |
| -----: | ------: | ----: | ------------------------- | ------------------------------------ |
| 100.0% | 187.3ms |   144 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>:1122` |

##### `exec_module` (`<frozen importlib._bootstrap_external>:934`)

|      % |    Time | Calls | Caller           | Location                            |
| -----: | ------: | ----: | ---------------- | ----------------------------------- |
| 100.0% | 187.2ms |   124 | `_load_unlocked` | `<frozen importlib._bootstrap>:666` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`)

|     % |    Time | Calls | Caller                    | Location                                      |
| ----: | ------: | ----: | ------------------------- | --------------------------------------------- |
| 96.8% | 180.7ms |   124 | `exec_module`             | `<frozen importlib._bootstrap_external>:934`  |
| 25.8% |  48.2ms |    32 | `source_to_code`          | `<frozen importlib._bootstrap_external>:999`  |
| 16.7% |  31.3ms |    10 | `_handle_fromlist`        | `<frozen importlib._bootstrap>:1209`          |
|  2.5% |   4.6ms |    12 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>:1122`          |
|  0.6% |   1.2ms |     5 | `create_module`           | `<frozen importlib._bootstrap_external>:1231` |

##### `<method 'match' of 're.Pattern' objects>` (`<unknown>`)

|     % |    Time |  Calls | Caller                    | Location                                 |
| ----: | ------: | -----: | ------------------------- | ---------------------------------------- |
| 95.4% | 103.5ms | 80,767 | `generate_tokens`         | `./blib2to3/pgen2/tokenize.py:554`       |
|  4.1% |   4.5ms |  2,832 | `normalize_string_prefix` | `./black/strings.py:143`                 |
|  0.5% |   0.5ms |  1,390 | `match`                   | `/usr/lib/python3.11/re/__init__.py:163` |
| <0.1% |  29.1µs |     36 | `_is_type`                | `/usr/lib/python3.11/dataclasses.py:664` |
| <0.1% |   5.2µs |      1 | `_sys_version`            | `/usr/lib/python3.11/platform.py:1002`   |

##### `<method 'extend' of 'list' objects>` (`<unknown>`)

|     % |   Time |  Calls | Caller             | Location                                      |
| ----: | -----: | -----: | ------------------ | --------------------------------------------- |
| 98.8% | 98.1ms |  1,359 | `run_transformer`  | `./black/linegen.py:1771`                     |
|  1.1% |  1.1ms | 10,761 | `_format_str_once` | `./black/__init__.py:1215`                    |
| <0.1% | 46.9µs |     48 | `__init__`         | `<frozen importlib._bootstrap_external>:1559` |
| <0.1% | 10.3µs |     49 | `_compile_charset` | `/usr/lib/python3.11/re/_compiler.py:214`     |
| <0.1% |  4.2µs |     28 | `_compile_info`    | `/usr/lib/python3.11/re/_compiler.py:509`     |

##### `<method 'append' of 'list' objects>` (`<unknown>`)

|     % |   Time |   Calls | Caller                           | Location                        |
| ----: | -----: | ------: | -------------------------------- | ------------------------------- |
| 33.1% | 29.7ms | 352,367 | `pop`                            | `./blib2to3/pgen2/parse.py:386` |
| 32.1% | 28.8ms | 352,367 | `push`                           | `./blib2to3/pgen2/parse.py:374` |
| 11.2% | 10.0ms |  95,945 | `append`                         | `./black/lines.py:52`           |
|  7.8% |  7.0ms |  78,271 | `shift`                          | `./blib2to3/pgen2/parse.py:361` |
|  4.6% |  4.1ms |  46,466 | `_stringify_ast_with_new_parent` | `./black/parsing.py:174`        |

##### `<built-in method builtins.any>` (`<unknown>`)

|     % |   Time | Calls | Caller                       | Location                           |
| ----: | -----: | ----: | ---------------------------- | ---------------------------------- |
| 74.1% | 65.4ms | 3,611 | `is_fstring_start`           | `./blib2to3/pgen2/tokenize.py:459` |
|  9.6% |  8.5ms |   123 | `contains_multiline_strings` | `./black/lines.py:334`             |
|  9.0% |  7.9ms | 8,226 | `get_features_used`          | `./black/__init__.py:1286`         |
|  4.1% |  3.6ms | 1,239 | `is_complex_subscript`       | `./black/lines.py:430`             |
|  2.7% |  2.3ms | 2,016 | `_contains_fmt_skip_comment` | `./black/comments.py:393`          |

##### `<built-in method builtins.isinstance>` (`<unknown>`)

|     % |   Time |   Calls | Caller                       | Location                  |
| ----: | -----: | ------: | ---------------------------- | ------------------------- |
| 38.0% | 29.9ms | 311,486 | `_stringify_ast`             | `./black/parsing.py:182`  |
| 17.4% | 13.7ms | 130,280 | `visit_default`              | `./black/nodes.py:176`    |
| 17.4% | 13.7ms | 108,028 | `normalize_invisible_parens` | `./black/linegen.py:1344` |
| 15.0% | 11.8ms | 130,280 | `visit_default`              | `./black/linegen.py:134`  |
|  3.2% |  2.5ms |  27,576 | `preceding_leaf`             | `./black/nodes.py:436`    |

##### `<built-in method builtins.len>` (`<unknown>`)

|     % |   Time |   Calls | Caller            | Location                           |
| ----: | -----: | ------: | ----------------- | ---------------------------------- |
| 37.8% | 26.7ms | 352,370 | `convert`         | `./blib2to3/pytree.py:475`         |
| 21.8% | 15.4ms | 196,978 | `_stringify_ast`  | `./black/parsing.py:182`           |
| 18.8% | 13.3ms | 156,542 | `addtoken`        | `./blib2to3/pgen2/parse.py:230`    |
|  3.6% |  2.5ms |  27,347 | `is_comment`      | `./black/lines.py:113`             |
|  3.3% |  2.3ms |  25,945 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:554` |

##### `get_code` (`<frozen importlib._bootstrap_external>:1007`)

|     % |   Time | Calls | Caller                | Location                                     |
| ----: | -----: | ----: | --------------------- | -------------------------------------------- |
| 99.7% | 66.4ms |   124 | `exec_module`         | `<frozen importlib._bootstrap_external>:934` |
|  0.3% |  0.2ms |     1 | `_get_module_details` | `<frozen runpy>:105`                         |

##### `<built-in method builtins.getattr>` (`<unknown>`)

|     % |   Time |   Calls | Caller               | Location                                  |
| ----: | -----: | ------: | -------------------- | ----------------------------------------- |
| 80.9% | 46.9ms | 137,531 | `visit`              | `./black/nodes.py:152`                    |
| 17.1% |  9.9ms |  74,728 | `_stringify_ast`     | `./black/parsing.py:182`                  |
|  0.7% |  0.4ms |     834 | `_init_module_attrs` | `<frozen importlib._bootstrap>:493`       |
|  0.4% |  0.2ms |   1,353 | `replace`            | `/usr/lib/python3.11/dataclasses.py:1443` |
|  0.1% |  0.1ms |     427 | `update_wrapper`     | `/usr/lib/python3.11/functools.py:35`     |

##### `source_to_code` (`<frozen importlib._bootstrap_external>:999`)

|      % |   Time | Calls | Caller     | Location                                      |
| -----: | -----: | ----: | ---------- | --------------------------------------------- |
| 100.0% | 48.2ms |    32 | `get_code` | `<frozen importlib._bootstrap_external>:1007` |

##### `<built-in method builtins.id>` (`<unknown>`)

|     % |   Time |   Calls | Caller                                 | Location                   |
| ----: | -----: | ------: | -------------------------------------- | -------------------------- |
| 66.3% | 26.4ms | 276,439 | `update_sibling_maps`                  | `./blib2to3/pytree.py:358` |
| 18.9% |  7.5ms |  79,881 | `prev_sibling`                         | `./blib2to3/pytree.py:196` |
|  5.9% |  2.3ms |  15,647 | `contains_uncollapsable_type_comments` | `./black/lines.py:265`     |
|  4.5% |  1.8ms |  17,766 | `comments_after`                       | `./black/lines.py:418`     |
|  1.6% |  0.6ms |   7,037 | `bracket_split_build_line`             | `./black/linegen.py:1123`  |

##### `<built-in method __new__ of type object at 0x942fc8>` (`<unknown>`)

|     % |   Time |   Calls | Caller         | Location                             |
| ----: | -----: | ------: | -------------- | ------------------------------------ |
| 96.8% | 38.3ms | 147,879 | `__new__`      | `./blib2to3/pytree.py:70`            |
|  1.6% |  0.6ms |      10 | `__new__`      | `/usr/lib/python3.11/enum.py:488`    |
|  1.4% |  0.6ms |      40 | `__new__`      | `<frozen abc>:105`                   |
|  0.1% |  0.1ms |       9 | `__new__`      | `/usr/lib/python3.11/typing.py:2891` |
| <0.1% | 10.9µs |      65 | `__set_name__` | `/usr/lib/python3.11/enum.py:237`    |

##### `debug` (`/usr/lib/python3.11/logging/__init__.py:1467`)

|      % |   Time |  Calls | Caller         | Location                         |
| -----: | -----: | -----: | -------------- | -------------------------------- |
| 100.0% | 38.5ms | 78,274 | `parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `<method 'pop' of 'list' objects>` (`<unknown>`)

|     % |   Time |   Calls | Caller                           | Location                           |
| ----: | -----: | ------: | -------------------------------- | ---------------------------------- |
| 83.5% | 30.0ms | 352,370 | `pop`                            | `./blib2to3/pgen2/parse.py:386`    |
| 12.3% |  4.4ms |  46,466 | `_stringify_ast_with_new_parent` | `./black/parsing.py:174`           |
|  2.1% |  0.8ms |   3,252 | `parse_tokens`                   | `./blib2to3/pgen2/driver.py:114`   |
|  1.3% |  0.5ms |     768 | `_maybe_empty_lines`             | `./black/lines.py:599`             |
|  0.5% |  0.2ms |   1,350 | `generate_tokens`                | `./blib2to3/pgen2/tokenize.py:554` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>:1209`)

|     % |   Time | Calls | Caller     | Location                                                             |
| ----: | -----: | ----: | ---------- | -------------------------------------------------------------------- |
| 75.5% | 23.7ms |     2 | `<module>` | `./black/nodes.py:1`                                                 |
| 72.1% | 22.6ms |     1 | `<module>` | `./blib2to3/pygram.py:1`                                             |
| 15.3% |  4.8ms |     3 | `<module>` | `/venv/lib/python3.11/site-packages/click/core.py:1`                 |
| 13.4% |  4.2ms |     2 | `<module>` | `./blib2to3/pgen2/driver.py:1`                                       |
|  4.8% |  1.5ms |     2 | `<module>` | `/venv/lib/python3.11/site-packages/pathspec/patterns/__init__.py:1` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py:272`)

|     % |   Time | Calls | Caller    | Location                                 |
| ----: | -----: | ----: | --------- | ---------------------------------------- |
| 86.8% | 26.6ms |    56 | `compile` | `/usr/lib/python3.11/re/__init__.py:225` |
|  6.0% |  1.8ms |   663 | `search`  | `/usr/lib/python3.11/re/__init__.py:173` |
|  3.4% |  1.1ms | 1,390 | `match`   | `/usr/lib/python3.11/re/__init__.py:163` |
|  2.0% |  0.6ms |   356 | `split`   | `/usr/lib/python3.11/re/__init__.py:198` |
|  1.4% |  0.4ms |     3 | `findall` | `/usr/lib/python3.11/re/__init__.py:208` |

##### `compile` (`/usr/lib/python3.11/re/_compiler.py:738`)

|      % |   Time | Calls | Caller     | Location                                 |
| -----: | -----: | ----: | ---------- | ---------------------------------------- |
| 100.0% | 26.7ms |    60 | `_compile` | `/usr/lib/python3.11/re/__init__.py:272` |

##### `compile` (`/usr/lib/python3.11/re/__init__.py:225`)

|     % |  Time | Calls | Caller      | Location                                                         |
| ----: | ----: | ----: | ----------- | ---------------------------------------------------------------- |
| 28.3% | 7.6ms |    14 | `<module>`  | `./blib2to3/pgen2/tokenize.py:1`                                 |
| 19.7% | 5.3ms |     1 | `Specifier` | `/venv/lib/python3.11/site-packages/packaging/specifiers.py:236` |
| 10.1% | 2.7ms |     9 | `<module>`  | `/usr/lib/python3.11/platform.py:1`                              |
|  7.6% | 2.0ms |     1 | `Version`   | `/venv/lib/python3.11/site-packages/packaging/version.py:355`    |
|  7.4% | 2.0ms |     3 | `<module>`  | `/usr/lib/python3.11/tomllib/_re.py:1`                           |

##### `<built-in method builtins.__build_class__>` (`<unknown>`)

|     % |  Time | Calls | Caller     | Location                                                       |
| ----: | ----: | ----: | ---------- | -------------------------------------------------------------- |
| 27.2% | 5.4ms |     4 | `<module>` | `/venv/lib/python3.11/site-packages/packaging/specifiers.py:1` |
| 11.7% | 2.3ms |     4 | `<module>` | `/venv/lib/python3.11/site-packages/packaging/version.py:1`    |
|  7.6% | 1.5ms |    18 | `<module>` | `/usr/lib/python3.11/logging/__init__.py:1`                    |
|  6.6% | 1.3ms |    15 | `<module>` | `/usr/lib/python3.11/pathlib.py:1`                             |
|  5.4% | 1.1ms |    27 | `<module>` | `/venv/lib/python3.11/site-packages/click/types.py:1`          |

##### `<method 'sub' of 're.Pattern' objects>` (`<unknown>`)

|     % |   Time | Calls | Caller       | Location                                                  |
| ----: | -----: | ----: | ------------ | --------------------------------------------------------- |
| 99.8% | 19.8ms | 8,982 | `sub_twice`  | `./black/strings.py:28`                                   |
|  0.1% | 20.3µs |     2 | `sub`        | `/usr/lib/python3.11/re/__init__.py:178`                  |
|  0.1% | 11.0µs |     4 | `strip_ansi` | `/venv/lib/python3.11/site-packages/click/_compat.py:491` |

##### `<method 'get' of 'dict' objects>` (`<unknown>`)

|     % |  Time |  Calls | Caller            | Location                           |
| ----: | ----: | -----: | ----------------- | ---------------------------------- |
| 43.9% | 8.1ms | 71,731 | `classify`        | `./blib2to3/pgen2/parse.py:324`    |
| 40.8% | 7.6ms | 67,692 | `get_open_lsqb`   | `./black/brackets.py:213`          |
|  8.2% | 1.5ms | 17,766 | `comments_after`  | `./black/lines.py:418`             |
|  2.4% | 0.4ms |  4,380 | `delimiter_split` | `./black/linegen.py:1219`          |
|  1.8% | 0.3ms |  1,808 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:554` |

##### `parse` (`/usr/lib/python3.11/re/_parser.py:970`)

|      % |   Time | Calls | Caller    | Location                                  |
| -----: | -----: | ----: | --------- | ----------------------------------------- |
| 100.0% | 17.8ms |    60 | `compile` | `/usr/lib/python3.11/re/_compiler.py:738` |

##### `<method 'count' of 'str' objects>` (`<unknown>`)

|     % |   Time |  Calls | Caller                      | Location                  |
| ----: | -----: | -----: | --------------------------- | ------------------------- |
| 87.0% | 15.2ms | 91,762 | `normalize_trailing_prefix` | `./black/comments.py:127` |
| 10.2% |  1.8ms | 10,761 | `_maybe_empty_lines`        | `./black/lines.py:599`    |
|  2.8% |  0.5ms |  2,994 | `normalize_string_quotes`   | `./black/strings.py:169`  |

##### `<method 'startswith' of 'str' objects>` (`<unknown>`)

|     % |   Time |   Calls | Caller                      | Location                             |
| ----: | -----: | ------: | --------------------------- | ------------------------------------ |
| 89.8% | 15.7ms | 144,398 | `<genexpr>`                 | `./blib2to3/pgen2/tokenize.py:460`   |
|  5.5% |  1.0ms |   3,942 | `normalize_numeric_literal` | `./black/numerics.py:45`             |
|  1.6% |  0.3ms |     666 | `_is_triple_quoted_string`  | `./black/lines.py:191`               |
|  1.4% |  0.2ms |   1,283 | `list_comments`             | `./black/comments.py:79`             |
|  0.9% |  0.2ms |   1,222 | `_is_dunder`                | `/usr/lib/python3.11/typing.py:1226` |

##### `_parse_sub` (`/usr/lib/python3.11/re/_parser.py:447`)

|      % |   Time | Calls | Caller   | Location                                |
| -----: | -----: | ----: | -------- | --------------------------------------- |
| 100.0% | 17.3ms |    60 | `parse`  | `/usr/lib/python3.11/re/_parser.py:970` |
|  82.3% | 14.3ms |   298 | `_parse` | `/usr/lib/python3.11/re/_parser.py:507` |

##### `__hash__` (`/usr/lib/python3.11/enum.py:1229`)

|     % |   Time |  Calls | Caller                                  | Location                  |
| ----: | -----: | -----: | --------------------------------------- | ------------------------- |
| 96.7% | 16.6ms | 37,060 | `__contains__`                          | `./black/mode.py:249`     |
|  1.4% |  0.2ms |    456 | `run_transformer`                       | `./black/linegen.py:1771` |
|  1.3% |  0.2ms |    318 | `_maybe_split_omitting_optional_parens` | `./black/linegen.py:932`  |
|  0.2% | 34.6µs |    108 | `<genexpr>`                             | `./black/mode.py:193`     |
|  0.2% | 31.7µs |    121 | `<module>`                              | `./black/mode.py:1`       |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py:507`)

|      % |   Time | Calls | Caller       | Location                                |
| -----: | -----: | ----: | ------------ | --------------------------------------- |
| 100.0% | 17.1ms |   613 | `_parse_sub` | `/usr/lib/python3.11/re/_parser.py:447` |

#### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise.

##### `<built-in method builtins.exec>` (`<unknown>`)

|      % |    Time | Calls | Callee     | Location                |
| -----: | ------: | ----: | ---------- | ----------------------- |
| 100.0% |   8.06s |     1 | `<module>` | `<string>:1`            |
|  97.7% |   7.88s |     1 | `<module>` | `./black/__main__.py:1` |
|   2.2% | 180.6ms |     1 | `<module>` | `./black/__init__.py:1` |
|   1.1% |  85.1ms |     1 | `<module>` | `./black/comments.py:1` |
|   1.0% |  81.4ms |     1 | `<module>` | `./black/nodes.py:1`    |

##### `<module>` (`<string>:1`)

|      % |  Time | Calls | Callee       | Location             |
| -----: | ----: | ----: | ------------ | -------------------- |
| 100.0% | 8.06s |     1 | `run_module` | `<frozen runpy>:201` |

##### `run_module` (`<frozen runpy>:201`)

|     % |    Time | Calls | Callee                | Location             |
| ----: | ------: | ----: | --------------------- | -------------------- |
| 97.7% |   7.88s |     1 | `_run_code`           | `<frozen runpy>:65`  |
|  2.3% | 188.0ms |     1 | `_get_module_details` | `<frozen runpy>:105` |

##### `_run_code` (`<frozen runpy>:65`)

|      % |  Time | Calls | Callee                                | Location                            |
| -----: | ----: | ----: | ------------------------------------- | ----------------------------------- |
| 100.0% | 7.88s |     1 | `<built-in method builtins.exec>`     | `<unknown>`                         |
|  <0.1% | 9.8µs |     1 | `cached`                              | `<frozen importlib._bootstrap>:392` |
|  <0.1% | 1.0µs |     1 | `<method 'update' of 'dict' objects>` | `<unknown>`                         |
|  <0.1% | 0.8µs |     1 | `parent`                              | `<frozen importlib._bootstrap>:405` |

##### `<module>` (`./black/__main__.py:1`)

|      % |  Time | Calls | Callee             | Location                             |
| -----: | ----: | ----: | ------------------ | ------------------------------------ |
| 100.0% | 7.88s |     1 | `patched_main`     | `./black/__init__.py:1580`           |
|  <0.1% | 1.2µs |     1 | `_handle_fromlist` | `<frozen importlib._bootstrap>:1209` |

##### `patched_main` (`./black/__init__.py:1580`)

|      % |  Time | Calls | Callee                               | Location                                                |
| -----: | ----: | ----: | ------------------------------------ | ------------------------------------------------------- |
| 100.0% | 7.88s |     1 | `__call__`                           | `/venv/lib/python3.11/site-packages/click/core.py:1651` |
|  <0.1% | 2.3µs |     1 | `<built-in method builtins.getattr>` | `<unknown>`                                             |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py:1651`)

|      % |  Time | Calls | Callee | Location                                                |
| -----: | ----: | ----: | ------ | ------------------------------------------------------- |
| 100.0% | 7.88s |     1 | `main` | `/venv/lib/python3.11/site-packages/click/core.py:1483` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py:1483`)

|      % |  Time | Calls | Callee                   | Location                                                |
| -----: | ----: | ----: | ------------------------ | ------------------------------------------------------- |
| 100.0% | 7.87s |     1 | `invoke`                 | `/venv/lib/python3.11/site-packages/click/core.py:1400` |
|  <0.1% | 3.2ms |     1 | `make_context`           | `/venv/lib/python3.11/site-packages/click/core.py:1330` |
|  <0.1% | 9.2µs |     1 | `_main_shell_completion` | `/venv/lib/python3.11/site-packages/click/core.py:1619` |
|  <0.1% | 7.0µs |     1 | `_detect_program_name`   | `/venv/lib/python3.11/site-packages/click/utils.py:550` |
|  <0.1% | 4.4µs |     1 | `__exit__`               | `/venv/lib/python3.11/site-packages/click/core.py:558`  |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:1400`)

|      % |  Time | Calls | Callee   | Location                                               |
| -----: | ----: | ----: | -------- | ------------------------------------------------------ |
| 100.0% | 7.87s |     1 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py:861` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py:861`)

|      % |  Time | Calls | Callee      | Location                                                    |
| -----: | ----: | ----: | ----------- | ----------------------------------------------------------- |
| 100.0% | 7.87s |     1 | `new_func`  | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |
|  <0.1% | 7.0µs |     1 | `__exit__`  | `/usr/lib/python3.11/contextlib.py:141`                     |
|  <0.1% | 3.6µs |     1 | `__exit__`  | `/venv/lib/python3.11/site-packages/click/core.py:558`      |
|  <0.1% | 1.2µs |     1 | `helper`    | `/usr/lib/python3.11/contextlib.py:287`                     |
|  <0.1% | 1.0µs |     1 | `__enter__` | `/venv/lib/python3.11/site-packages/click/core.py:553`      |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`)

|      % |  Time | Calls | Callee                | Location                                                 |
| -----: | ----: | ----: | --------------------- | -------------------------------------------------------- |
| 100.0% | 7.87s |     1 | `main`                | `./black/__init__.py:240`                                |
|  <0.1% | 3.0µs |     1 | `get_current_context` | `/venv/lib/python3.11/site-packages/click/globals.py:20` |

##### `main` (`./black/__init__.py:240`)

|      % |   Time | Calls | Callee         | Location                                               |
| -----: | -----: | ----: | -------------- | ------------------------------------------------------ |
| 100.0% |  7.87s |     1 | `reformat_one` | `./black/__init__.py:865`                              |
|  <0.1% |  0.9ms |     1 | `get_sources`  | `./black/__init__.py:729`                              |
|  <0.1% | 40.3µs |     2 | `out`          | `./black/output.py:33`                                 |
|  <0.1% | 25.8µs |     1 | `exit`         | `/venv/lib/python3.11/site-packages/click/core.py:823` |
|  <0.1% | 20.1µs |     1 | `__str__`      | `./black/report.py:80`                                 |

##### `reformat_one` (`./black/__init__.py:865`)

|      % |   Time | Calls | Callee                 | Location                  |
| -----: | -----: | ----: | ---------------------- | ------------------------- |
| 100.0% |  7.87s |     1 | `format_file_in_place` | `./black/__init__.py:922` |
|  <0.1% |  0.9ms |     1 | `write`                | `./black/cache.py:132`    |
|  <0.1% |  0.1ms |     1 | `done`                 | `./black/report.py:36`    |
|  <0.1% | 42.7µs |     1 | `is_changed`           | `./black/cache.py:101`    |
|  <0.1% | 39.4µs |     1 | `read`                 | `./black/cache.py:60`     |

##### `format_file_in_place` (`./black/__init__.py:922`)

|      % |  Time | Calls | Callee                                            | Location                   |
| -----: | ----: | ----: | ------------------------------------------------- | -------------------------- |
| 100.0% | 7.87s |     1 | `format_file_contents`                            | `./black/__init__.py:1059` |
|  <0.1% | 0.3ms |     2 | `<built-in method io.open>`                       | `<unknown>`                |
|  <0.1% | 0.2ms |     1 | `<method 'write' of '_io.TextIOWrapper' objects>` | `<unknown>`                |
|  <0.1% | 0.1ms |     1 | `decode_bytes`                                    | `./black/__init__.py:1269` |
|  <0.1% | 0.1ms |     1 | `<method 'read' of '_io.BufferedReader' objects>` | `<unknown>`                |

##### `format_file_contents` (`./black/__init__.py:1059`)

|     % |  Time | Calls | Callee                            | Location                   |
| ----: | ----: | ----: | --------------------------------- | -------------------------- |
| 61.8% | 4.87s |     1 | `format_str`                      | `./black/__init__.py:1168` |
| 38.2% | 3.00s |     1 | `check_stability_and_equivalence` | `./black/__init__.py:1042` |

##### `_format_str_once` (`./black/__init__.py:1215`)

|     % |    Time |  Calls | Callee                   | Location                   |
| ----: | ------: | -----: | ------------------------ | -------------------------- |
| 40.5% |   2.82s | 10,764 | `visit`                  | `./black/nodes.py:152`     |
| 38.3% |   2.67s |      3 | `lib2to3_parse`          | `./black/parsing.py:55`    |
|  7.5% | 523.5ms | 22,425 | `transform_line`         | `./black/linegen.py:601`   |
|  5.7% | 393.8ms |      3 | `detect_target_versions` | `./black/__init__.py:1443` |
|  3.4% | 236.7ms |      3 | `normalize_fmt_off`      | `./black/comments.py:168`  |

##### `format_str` (`./black/__init__.py:1168`)

|     % |  Time | Calls | Callee             | Location                   |
| ----: | ----: | ----: | ------------------ | -------------------------- |
| 99.9% | 4.86s |     2 | `_format_str_once` | `./black/__init__.py:1215` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1042`)

|     % |    Time | Calls | Callee              | Location                   |
| ----: | ------: | ----: | ------------------- | -------------------------- |
| 70.3% |   2.11s |     1 | `assert_stable`     | `./black/__init__.py:1543` |
| 29.6% | 888.7ms |     1 | `assert_equivalent` | `./black/__init__.py:1510` |

##### `visit` (`./black/nodes.py:152`)

|     % |  Time |   Calls | Callee              | Location                 |
| ----: | ----: | ------: | ------------------- | ------------------------ |
| 99.9% | 2.82s | 116,687 | `visit_default`     | `./black/linegen.py:134` |
| 97.8% | 2.76s |  26,757 | `visit_stmt`        | `./black/linegen.py:199` |
| 96.3% | 2.72s |  30,966 | `visit_suite`       | `./black/linegen.py:288` |
| 95.7% | 2.70s |  10,968 | `visit_funcdef`     | `./black/linegen.py:254` |
| 63.1% | 1.78s |   8,622 | `visit_simple_stmt` | `./black/linegen.py:295` |

##### `visit_default` (`./black/linegen.py:134`)

|     % |    Time |   Calls | Callee              | Location                   |
| ----: | ------: | ------: | ------------------- | -------------------------- |
| 99.9% |   2.82s | 170,201 | `visit_default`     | `./black/nodes.py:176`     |
| 35.5% |   1.00s |  78,425 | `append`            | `./black/lines.py:52`      |
| 17.0% | 479.9ms |  93,779 | `generate_comments` | `./black/comments.py:52`   |
|  0.7% |  20.8ms |  51,737 | `prefix`            | `./blib2to3/pytree.py:469` |
|  0.6% |  16.8ms |  91,763 | `any_open_brackets` | `./black/brackets.py:137`  |

##### `visit_default` (`./black/nodes.py:176`)

|     % |   Time |   Calls | Callee                                  | Location               |
| ----: | -----: | ------: | --------------------------------------- | ---------------------- |
| 99.9% |  2.82s | 151,865 | `visit`                                 | `./black/nodes.py:152` |
|  0.5% | 13.7ms | 130,280 | `<built-in method builtins.isinstance>` | `<unknown>`            |

##### `visit_stmt` (`./black/linegen.py:199`)

|     % |    Time |  Calls | Callee                       | Location                  |
| ----: | ------: | -----: | ---------------------------- | ------------------------- |
| 99.1% |   2.74s | 41,331 | `visit`                      | `./black/nodes.py:152`    |
|  8.0% | 221.2ms |  6,531 | `normalize_invisible_parens` | `./black/linegen.py:1344` |
|  0.2% |   6.7ms |  5,160 | `line`                       | `./black/linegen.py:109`  |
|  0.2% |   4.6ms | 22,011 | `is_name_token`              | `./black/nodes.py:974`    |

##### `visit_suite` (`./black/linegen.py:288`)

|     % |  Time |  Calls | Callee          | Location                 |
| ----: | ----: | -----: | --------------- | ------------------------ |
| 99.9% | 2.72s | 30,966 | `visit_default` | `./black/linegen.py:134` |
|  0.2% | 6.1ms |  3,252 | `is_stub_suite` | `./black/nodes.py:796`   |

##### `visit_funcdef` (`./black/linegen.py:254`)

|     % |  Time |  Calls | Callee  | Location                 |
| ----: | ----: | -----: | ------- | ------------------------ |
| 99.8% | 2.70s | 13,746 | `visit` | `./black/nodes.py:152`   |
| <0.1% | 0.7ms |    777 | `line`  | `./black/linegen.py:109` |

##### `lib2to3_parse` (`./black/parsing.py:55`)

|      % |  Time | Calls | Callee                                  | Location                         |
| -----: | ----: | ----: | --------------------------------------- | -------------------------------- |
| 100.0% | 2.67s |     3 | `parse_string`                          | `./blib2to3/pgen2/driver.py:198` |
|  <0.1% | 0.1ms |     3 | `__init__`                              | `./blib2to3/pgen2/driver.py:108` |
|  <0.1% | 9.0µs |     3 | `get_grammars`                          | `./black/parsing.py:24`          |
|  <0.1% | 5.9µs |     3 | `<method 'endswith' of 'str' objects>`  | `<unknown>`                      |
|  <0.1% | 5.8µs |     3 | `<built-in method builtins.isinstance>` | `<unknown>`                      |

##### `parse_string` (`./blib2to3/pgen2/driver.py:198`)

|      % |  Time | Calls | Callee         | Location                         |
| -----: | ----: | ----: | -------------- | -------------------------------- |
| 100.0% | 2.67s |     3 | `parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

|     % |    Time |  Calls | Callee                                 | Location                                       |
| ----: | ------: | -----: | -------------------------------------- | ---------------------------------------------- |
| 71.3% |   1.90s | 78,271 | `addtoken`                             | `./blib2to3/pgen2/parse.py:230`                |
| 19.3% | 513.7ms | 85,169 | `__next__`                             | `./blib2to3/pgen2/driver.py:80`                |
|  1.4% |  38.5ms | 78,274 | `debug`                                | `/usr/lib/python3.11/logging/__init__.py:1467` |
|  0.6% |  15.6ms | 85,166 | `<method 'endswith' of 'str' objects>` | `<unknown>`                                    |
|  0.3% |   9.0ms |  3,252 | `_partially_consume_prefix`            | `./blib2to3/pgen2/driver.py:205`               |

##### `assert_stable` (`./black/__init__.py:1543`)

|     % |  Time | Calls | Callee             | Location                   |
| ----: | ----: | ----: | ------------------ | -------------------------- |
| 99.9% | 2.11s |     1 | `_format_str_once` | `./black/__init__.py:1215` |

##### `<method 'join' of 'str' objects>` (`<unknown>`)

|     % |    Time |   Calls | Callee           | Location                                          |
| ----: | ------: | ------: | ---------------- | ------------------------------------------------- |
| 95.3% | 629.7ms | 195,574 | `_stringify_ast` | `./black/parsing.py:182`                          |
| <0.1% |   0.1ms |     321 | `<genexpr>`      | `/usr/lib/python3.11/dataclasses.py:425`          |
| <0.1% |  14.9µs |      32 | `<genexpr>`      | `/usr/lib/python3.11/dataclasses.py:603`          |
| <0.1% |  10.8µs |      53 | `<genexpr>`      | `/usr/lib/python3.11/collections/__init__.py:422` |
| <0.1% |   8.2µs |       3 | `__str__`        | `./blib2to3/pytree.py:276`                        |

##### `<built-in method builtins.next>` (`<unknown>`)

|     % |    Time |  Calls | Callee            | Location                           |
| ----: | ------: | -----: | ----------------- | ---------------------------------- |
| 87.2% | 470.6ms | 87,186 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:554` |
|  7.2% |  38.7ms | 10,179 | `hug_power_op`    | `./black/trans.py:81`              |
|  0.1% |   0.3ms |    758 | `<genexpr>`       | `./black/lines.py:318`             |
| <0.1% |   0.3ms |    758 | `<genexpr>`       | `./black/lines.py:320`             |
| <0.1% |   0.2ms |    330 | `<genexpr>`       | `./black/brackets.py:364`          |

##### `<built-in method builtins.compile>` (`<unknown>`)

|     % |  Time | Calls | Callee           | Location                             |
| ----: | ----: | ----: | ---------------- | ------------------------------------ |
| <0.1% | 0.1ms |     1 | `_find_and_load` | `<frozen importlib._bootstrap>:1167` |

##### `parse` (`/usr/lib/python3.11/ast.py:33`)

|      % |    Time | Calls | Callee                                  | Location    |
| -----: | ------: | ----: | --------------------------------------- | ----------- |
| 100.0% | 230.1ms |     2 | `<built-in method builtins.compile>`    | `<unknown>` |
|  <0.1% |   0.2µs |     2 | `<built-in method builtins.isinstance>` | `<unknown>` |

##### `_get_module_details` (`<frozen runpy>:105`)

|     % |    Time | Calls | Callee                                   | Location                                      |
| ----: | ------: | ----: | ---------------------------------------- | --------------------------------------------- |
| 99.9% | 187.7ms |     1 | `_get_module_details`                    | `<frozen runpy>:105`                          |
| 99.7% | 187.4ms |     1 | `<built-in method builtins.__import__>`  | `<unknown>`                                   |
|  0.2% |   0.3ms |     2 | `find_spec`                              | `<frozen importlib.util>:73`                  |
|  0.1% |   0.2ms |     1 | `get_code`                               | `<frozen importlib._bootstrap_external>:1007` |
| <0.1% |   0.9µs |     2 | `<method 'startswith' of 'str' objects>` | `<unknown>`                                   |

##### `<built-in method builtins.__import__>` (`<unknown>`)

|      % |    Time | Calls | Callee                | Location                             |
| -----: | ------: | ----: | --------------------- | ------------------------------------ |
| 100.0% | 187.4ms |    23 | `_find_and_load`      | `<frozen importlib._bootstrap>:1167` |
|  <0.1% |  46.5µs |    11 | `_lock_unlock_module` | `<frozen importlib._bootstrap>:216`  |
|  <0.1% |   1.0µs |     1 | `_handle_fromlist`    | `<frozen importlib._bootstrap>:1209` |

##### `_find_and_load` (`<frozen importlib._bootstrap>:1167`)

|      % |    Time | Calls | Callee                    | Location                             |
| -----: | ------: | ----: | ------------------------- | ------------------------------------ |
| 100.0% | 187.4ms |   164 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>:1122` |
|   0.5% |   1.0ms |   164 | `__enter__`               | `<frozen importlib._bootstrap>:169`  |
|   0.2% |   0.4ms |   164 | `__exit__`                | `<frozen importlib._bootstrap>:173`  |
|   0.1% |   0.2ms |   162 | `cb`                      | `<frozen importlib._bootstrap>:198`  |
|  <0.1% |  41.3µs |   164 | `__init__`                | `<frozen importlib._bootstrap>:165`  |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>:1122`)

|      % |    Time | Calls | Callee                                   | Location                             |
| -----: | ------: | ----: | ---------------------------------------- | ------------------------------------ |
| 100.0% | 187.3ms |   144 | `_load_unlocked`                         | `<frozen importlib._bootstrap>:666`  |
|   5.5% |  10.3ms |   160 | `_find_spec`                             | `<frozen importlib._bootstrap>:1056` |
|   2.4% |   4.6ms |    12 | `_call_with_frames_removed`              | `<frozen importlib._bootstrap>:233`  |
|  <0.1% |   0.1ms |    85 | `<built-in method builtins.setattr>`     | `<unknown>`                          |
|  <0.1% |   0.1ms |   249 | `<method 'rpartition' of 'str' objects>` | `<unknown>`                          |

##### `_load_unlocked` (`<frozen importlib._bootstrap>:666`)

|      % |    Time | Calls | Callee             | Location                                      |
| -----: | ------: | ----: | ------------------ | --------------------------------------------- |
| 100.0% | 187.2ms |   124 | `exec_module`      | `<frozen importlib._bootstrap_external>:934`  |
|   2.1% |   3.9ms |   144 | `module_from_spec` | `<frozen importlib._bootstrap>:566`           |
|   0.4% |   0.8ms |     5 | `exec_module`      | `<frozen importlib._bootstrap_external>:1239` |
|   0.4% |   0.7ms |     1 | `exec_module`      | `<frozen importlib._bootstrap>:977`           |
|   0.1% |   0.1ms |    14 | `exec_module`      | `<frozen importlib._bootstrap>:780`           |

##### `exec_module` (`<frozen importlib._bootstrap_external>:934`)

|     % |    Time | Calls | Callee                      | Location                                      |
| ----: | ------: | ----: | --------------------------- | --------------------------------------------- |
| 96.5% | 180.7ms |   124 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233`           |
| 35.4% |  66.4ms |   124 | `get_code`                  | `<frozen importlib._bootstrap_external>:1007` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`)

|     % |    Time | Calls | Callee                                  | Location    |
| ----: | ------: | ----: | --------------------------------------- | ----------- |
| 96.8% | 180.7ms |   124 | `<built-in method builtins.exec>`       | `<unknown>` |
| 25.8% |  48.1ms |    32 | `<built-in method builtins.compile>`    | `<unknown>` |
| 18.4% |  34.3ms |    22 | `<built-in method builtins.__import__>` | `<unknown>` |
|  0.6% |   1.2ms |     5 | `<built-in method _imp.create_dynamic>` | `<unknown>` |
|  0.4% |   0.8ms |     5 | `<built-in method _imp.exec_dynamic>`   | `<unknown>` |

##### `<method 'extend' of 'list' objects>` (`<unknown>`)

|     % |   Time | Calls | Callee           | Location                                      |
| ----: | -----: | ----: | ---------------- | --------------------------------------------- |
| 98.1% | 97.3ms | 3,345 | `transform_line` | `./black/linegen.py:601`                      |
| <0.1% | 17.8µs |   128 | `<genexpr>`      | `<frozen importlib._bootstrap_external>:1565` |

##### `<built-in method builtins.any>` (`<unknown>`)

|     % |   Time |   Calls | Callee      | Location                           |
| ----: | -----: | ------: | ----------- | ---------------------------------- |
| 56.7% | 50.0ms | 148,006 | `<genexpr>` | `./blib2to3/pgen2/tokenize.py:460` |
|  9.2% |  8.1ms |   2,842 | `<genexpr>` | `./black/lines.py:335`             |
|  4.9% |  4.3ms |  28,083 | `<genexpr>` | `./black/__init__.py:1403`         |
|  3.3% |  2.9ms |   3,165 | `<genexpr>` | `./black/lines.py:445`             |
|  1.4% |  1.2ms |   8,103 | `<genexpr>` | `./black/comments.py:415`          |

##### `<built-in method builtins.isinstance>` (`<unknown>`)

|    % |  Time | Calls | Callee              | Location           |
| ---: | ----: | ----: | ------------------- | ------------------ |
| 0.2% | 0.2ms |    41 | `__instancecheck__` | `<frozen abc>:117` |

##### `<built-in method builtins.len>` (`<unknown>`)

|     % |  Time | Calls | Callee    | Location                                |
| ----: | ----: | ----: | --------- | --------------------------------------- |
|  0.5% | 0.3ms | 1,096 | `__len__` | `/usr/lib/python3.11/re/_parser.py:158` |
| <0.1% | 3.0µs |     8 | `__len__` | `/usr/lib/python3.11/pathlib.py:435`    |

##### `get_code` (`<frozen importlib._bootstrap_external>:1007`)

|     % |   Time | Calls | Callee                   | Location                                      |
| ----: | -----: | ----: | ------------------------ | --------------------------------------------- |
| 72.4% | 48.2ms |    32 | `source_to_code`         | `<frozen importlib._bootstrap_external>:999`  |
| 10.9% |  7.2ms |    93 | `_compile_bytecode`      | `<frozen importlib._bootstrap_external>:727`  |
|  5.7% |  3.8ms |   157 | `get_data`               | `<frozen importlib._bootstrap_external>:1127` |
|  5.1% |  3.4ms |    32 | `_cache_bytecode`        | `<frozen importlib._bootstrap_external>:1151` |
|  2.5% |  1.7ms |    32 | `_code_to_timestamp_pyc` | `<frozen importlib._bootstrap_external>:740`  |

##### `<built-in method builtins.getattr>` (`<unknown>`)

|     % |   Time | Calls | Callee        | Location                             |
| ----: | -----: | ----: | ------------- | ------------------------------------ |
| <0.1% | 27.9µs |    18 | `__getattr__` | `/usr/lib/python3.11/enum.py:775`    |
| <0.1% | 25.9µs |    23 | `__getattr__` | `/usr/lib/python3.11/typing.py:1267` |

##### `source_to_code` (`<frozen importlib._bootstrap_external>:999`)

|     % |   Time | Calls | Callee                      | Location                            |
| ----: | -----: | ----: | --------------------------- | ----------------------------------- |
| 99.9% | 48.2ms |    32 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233` |

##### `<built-in method __new__ of type object at 0x942fc8>` (`<unknown>`)

|    % |  Time | Calls | Callee              | Location                             |
| ---: | ----: | ----: | ------------------- | ------------------------------------ |
| 1.3% | 0.5ms |    65 | `__set_name__`      | `/usr/lib/python3.11/enum.py:237`    |
| 0.3% | 0.1ms |    18 | `__init_subclass__` | `/usr/lib/python3.11/typing.py:1820` |

##### `debug` (`/usr/lib/python3.11/logging/__init__.py:1467`)

|     % |   Time |  Calls | Callee         | Location                                       |
| ----: | -----: | -----: | -------------- | ---------------------------------------------- |
| 36.0% | 13.9ms | 78,274 | `isEnabledFor` | `/usr/lib/python3.11/logging/__init__.py:1734` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>:1209`)

|     % |   Time | Calls | Callee                                  | Location                            |
| ----: | -----: | ----: | --------------------------------------- | ----------------------------------- |
| 99.8% | 31.3ms |    10 | `_call_with_frames_removed`             | `<frozen importlib._bootstrap>:233` |
|  0.1% | 23.4µs |    53 | `<built-in method builtins.hasattr>`    | `<unknown>`                         |
| <0.1% |  6.5µs |    10 | `<method 'format' of 'str' objects>`    | `<unknown>`                         |
| <0.1% |  6.2µs |    53 | `<built-in method builtins.isinstance>` | `<unknown>`                         |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py:272`)

|     % |   Time | Calls | Callee                                  | Location                                  |
| ----: | -----: | ----: | --------------------------------------- | ----------------------------------------- |
| 87.2% | 26.7ms |    60 | `compile`                               | `/usr/lib/python3.11/re/_compiler.py:738` |
|  3.1% |  1.0ms | 2,530 | `<built-in method builtins.isinstance>` | `<unknown>`                               |
|  1.2% |  0.4ms |   120 | `__and__`                               | `/usr/lib/python3.11/enum.py:1504`        |
|  0.1% | 38.4µs |    60 | `isstring`                              | `/usr/lib/python3.11/re/_compiler.py:568` |
|  0.1% | 25.3µs |    23 | `__get__`                               | `/usr/lib/python3.11/enum.py:192`         |

##### `compile` (`/usr/lib/python3.11/re/_compiler.py:738`)

|     % |   Time | Calls | Callee                           | Location                                  |
| ----: | -----: | ----: | -------------------------------- | ----------------------------------------- |
| 66.4% | 17.8ms |    60 | `parse`                          | `/usr/lib/python3.11/re/_parser.py:970`   |
| 31.9% |  8.5ms |    60 | `_code`                          | `/usr/lib/python3.11/re/_compiler.py:571` |
|  0.3% |  0.1ms |    60 | `<built-in method _sre.compile>` | `<unknown>`                               |
|  0.1% | 38.3µs |   120 | `groups`                         | `/usr/lib/python3.11/re/_parser.py:79`    |
|  0.1% | 22.0µs |    60 | `isstring`                       | `/usr/lib/python3.11/re/_compiler.py:568` |

##### `compile` (`/usr/lib/python3.11/re/__init__.py:225`)

|     % |   Time | Calls | Callee     | Location                                 |
| ----: | -----: | ----: | ---------- | ---------------------------------------- |
| 99.8% | 26.6ms |    56 | `_compile` | `/usr/lib/python3.11/re/__init__.py:272` |

##### `<built-in method builtins.__build_class__>` (`<unknown>`)

|     % |  Time | Calls | Callee            | Location                                                         |
| ----: | ----: | ----: | ----------------- | ---------------------------------------------------------------- |
| 26.6% | 5.3ms |     1 | `Specifier`       | `/venv/lib/python3.11/site-packages/packaging/specifiers.py:236` |
| 10.3% | 2.1ms |     1 | `Version`         | `/venv/lib/python3.11/site-packages/packaging/version.py:355`    |
|  5.8% | 1.2ms |     9 | `__new__`         | `/usr/lib/python3.11/enum.py:488`                                |
|  5.2% | 1.0ms |     1 | `_WindowsFlavour` | `/usr/lib/python3.11/pathlib.py:111`                             |
|  4.3% | 0.9ms |     1 | `StrFormatStyle`  | `/usr/lib/python3.11/logging/__init__.py:454`                    |

##### `<method 'sub' of 're.Pattern' objects>` (`<unknown>`)

|     % |  Time | Calls | Callee   | Location                                 |
| ----: | ----: | ----: | -------- | ---------------------------------------- |
| 23.9% | 4.8ms | 8,982 | `_subx`  | `/usr/lib/python3.11/re/__init__.py:315` |
|  1.4% | 0.3ms |    60 | `filter` | `/usr/lib/python3.11/re/__init__.py:321` |
| <0.1% | 8.0µs |     4 | `repl`   | `/usr/lib/python3.11/inspect.py:1443`    |

##### `parse` (`/usr/lib/python3.11/re/_parser.py:970`)

|     % |   Time | Calls | Callee       | Location                                |
| ----: | -----: | ----: | ------------ | --------------------------------------- |
| 97.7% | 17.3ms |    60 | `_parse_sub` | `/usr/lib/python3.11/re/_parser.py:447` |
|  0.7% |  0.1ms |    60 | `__init__`   | `/usr/lib/python3.11/re/_parser.py:222` |
|  0.3% | 45.1µs |    60 | `fix_flags`  | `/usr/lib/python3.11/re/_parser.py:954` |
|  0.2% | 31.8µs |    60 | `__init__`   | `/usr/lib/python3.11/re/_parser.py:73`  |

##### `_parse_sub` (`/usr/lib/python3.11/re/_parser.py:447`)

|     % |   Time | Calls | Callee                           | Location                                |
| ----: | -----: | ----: | -------------------------------- | --------------------------------------- |
| 98.7% | 17.1ms |   613 | `_parse`                         | `/usr/lib/python3.11/re/_parser.py:507` |
|  1.1% |  0.2ms |   613 | `match`                          | `/usr/lib/python3.11/re/_parser.py:247` |
|  0.7% |  0.1ms |   358 | `tell`                           | `/usr/lib/python3.11/re/_parser.py:284` |
|  0.5% |  0.1ms |   476 | `<built-in method builtins.len>` | `<unknown>`                             |
|  0.5% |  0.1ms |   267 | `__getitem__`                    | `/usr/lib/python3.11/re/_parser.py:162` |

##### `__hash__` (`/usr/lib/python3.11/enum.py:1229`)

|     % |  Time |  Calls | Callee                            | Location    |
| ----: | ----: | -----: | --------------------------------- | ----------- |
| 27.9% | 4.8ms | 38,142 | `<built-in method builtins.hash>` | `<unknown>` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py:507`)

|     % |   Time | Calls | Callee        | Location                                |
| ----: | -----: | ----: | ------------- | --------------------------------------- |
| 83.4% | 14.3ms |   298 | `_parse_sub`  | `/usr/lib/python3.11/re/_parser.py:447` |
| 22.1% |  3.8ms | 8,341 | `get`         | `/usr/lib/python3.11/re/_parser.py:252` |
|  7.0% |  1.2ms | 3,031 | `__getitem__` | `/usr/lib/python3.11/re/_parser.py:162` |
|  6.7% |  1.2ms |   148 | `closegroup`  | `/usr/lib/python3.11/re/_parser.py:94`  |
|  3.5% |  0.6ms | 2,274 | `match`       | `/usr/lib/python3.11/re/_parser.py:247` |
