# Execution time profile

Spent 20.58s.

| Category         |     % |    Time |
| ---------------- | ----: | ------: |
| Ours             | 82.9% |  17.06s |
| Native           | 15.4% |   3.17s |
| Standard library |  1.7% | 348.3ms |
| Third-party      | <0.1% |   5.4ms |

Paths starting with `./` or `../` are relative to `/src/black/src/`.

## Hottest functions

### Self time

Functions with the most time spent within the function body, excluding callees.

|    % |    Time |     Calls |    Mean | Function                         | Location                           |
| ---: | ------: | --------: | ------: | -------------------------------- | ---------------------------------- |
| 6.5% |   1.34s | 1,302,758 |   1.0µs | `_stringify_ast`                 | `./black/parsing.py:182`           |
| 5.2% |   1.06s |    78,271 |  13.6µs | `_addtoken`                      | `./blib2to3/pgen2/parse.py:278`    |
| 4.9% |   1.01s | 1,065,663 |   0.9µs | `pre_order`                      | `./blib2to3/pytree.py:303`         |
| 4.6% | 936.6ms | 1,107,184 |   0.8µs | `_stringify_ast_with_new_parent` | `./black/parsing.py:174`           |
| 3.6% | 747.3ms |   352,370 |   2.1µs | `pop`                            | `./blib2to3/pgen2/parse.py:386`    |
| 3.1% | 647.4ms |   728,522 |   0.9µs | `leaves`                         | `./blib2to3/pytree.py:210`         |
| 2.9% | 588.2ms |   430,641 |   1.4µs | `convert`                        | `./blib2to3/pytree.py:475`         |
| 2.4% | 490.3ms |    96,059 |   5.1µs | `append`                         | `./black/lines.py:52`              |
| 2.4% | 485.8ms |   172,187 |   2.8µs | `visit_default`                  | `./black/linegen.py:134`           |
| 2.3% | 469.9ms |    87,191 |   5.4µs | `generate_tokens`                | `./blib2to3/pgen2/tokenize.py:554` |
| 2.2% | 454.5ms |   102,105 |   4.5µs | `__init__`                       | `./blib2to3/pytree.py:389`         |
| 2.2% | 444.7ms |   381,743 |   1.2µs | `changed`                        | `./blib2to3/pytree.py:160`         |
| 2.1% | 429.3ms | 1,018,340 |   0.4µs | `append`                         | `<unknown>`                        |
| 2.0% | 414.8ms |    86,695 |   4.8µs | `mark`                           | `./black/brackets.py:70`           |
| 1.9% | 386.9ms |   217,805 |   1.8µs | `visit`                          | `./black/nodes.py:152`             |
| 1.9% | 385.6ms |   352,367 |   1.1µs | `push`                           | `./blib2to3/pgen2/parse.py:374`    |
| 1.7% | 357.6ms |         3 | 119.2ms | `parse_tokens`                   | `./blib2to3/pgen2/driver.py:114`   |
| 1.7% | 355.3ms |   865,029 |   0.4µs | `len`                            | `<unknown>`                        |
| 1.6% | 334.3ms |   779,184 |   0.4µs | `isinstance`                     | `<unknown>`                        |
| 1.5% | 316.7ms |   237,450 |   1.3µs | `prefix`                         | `./blib2to3/pytree.py:469`         |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Ours

|    % |    Time |     Calls |    Mean | Function                         | Location                           |
| ---: | ------: | --------: | ------: | -------------------------------- | ---------------------------------- |
| 6.5% |   1.34s | 1,302,758 |   1.0µs | `_stringify_ast`                 | `./black/parsing.py:182`           |
| 5.2% |   1.06s |    78,271 |  13.6µs | `_addtoken`                      | `./blib2to3/pgen2/parse.py:278`    |
| 4.9% |   1.01s | 1,065,663 |   0.9µs | `pre_order`                      | `./blib2to3/pytree.py:303`         |
| 4.6% | 936.6ms | 1,107,184 |   0.8µs | `_stringify_ast_with_new_parent` | `./black/parsing.py:174`           |
| 3.6% | 747.3ms |   352,370 |   2.1µs | `pop`                            | `./blib2to3/pgen2/parse.py:386`    |
| 3.1% | 647.4ms |   728,522 |   0.9µs | `leaves`                         | `./blib2to3/pytree.py:210`         |
| 2.9% | 588.2ms |   430,641 |   1.4µs | `convert`                        | `./blib2to3/pytree.py:475`         |
| 2.4% | 490.3ms |    96,059 |   5.1µs | `append`                         | `./black/lines.py:52`              |
| 2.4% | 485.8ms |   172,187 |   2.8µs | `visit_default`                  | `./black/linegen.py:134`           |
| 2.3% | 469.9ms |    87,191 |   5.4µs | `generate_tokens`                | `./blib2to3/pgen2/tokenize.py:554` |
| 2.2% | 454.5ms |   102,105 |   4.5µs | `__init__`                       | `./blib2to3/pytree.py:389`         |
| 2.2% | 444.7ms |   381,743 |   1.2µs | `changed`                        | `./blib2to3/pytree.py:160`         |
| 2.0% | 414.8ms |    86,695 |   4.8µs | `mark`                           | `./black/brackets.py:70`           |
| 1.9% | 386.9ms |   217,805 |   1.8µs | `visit`                          | `./black/nodes.py:152`             |
| 1.9% | 385.6ms |   352,367 |   1.1µs | `push`                           | `./blib2to3/pgen2/parse.py:374`    |
| 1.7% | 357.6ms |         3 | 119.2ms | `parse_tokens`                   | `./blib2to3/pgen2/driver.py:114`   |
| 1.5% | 316.7ms |   237,450 |   1.3µs | `prefix`                         | `./blib2to3/pytree.py:469`         |
| 1.5% | 313.4ms |    35,150 |   8.9µs | `__str__`                        | `./black/lines.py:479`             |
| 1.5% | 308.3ms |    91,763 |   3.4µs | `normalize_trailing_prefix`      | `./black/comments.py:127`          |
| 1.4% | 291.1ms |         3 |  97.0ms | `get_features_used`              | `./black/__init__.py:1286`         |

##### Native

|    % |    Time |     Calls |   Mean | Function     | Location    |
| ---: | ------: | --------: | -----: | ------------ | ----------- |
| 2.1% | 429.3ms | 1,018,340 |  0.4µs | `append`     | `<unknown>` |
| 1.7% | 355.3ms |   865,029 |  0.4µs | `len`        | `<unknown>` |
| 1.6% | 334.3ms |   779,184 |  0.4µs | `isinstance` | `<unknown>` |
| 1.0% | 213.5ms |       117 |  1.8ms | `compile`    | `<unknown>` |
| 0.9% | 181.9ms |   417,380 |  0.4µs | `pop`        | `<unknown>` |
| 0.9% | 177.7ms |    85,029 |  2.1µs | `match`      | `<unknown>` |
| 0.9% | 176.5ms |   407,805 |  0.4µs | `id`         | `<unknown>` |
| 0.7% | 148.3ms |   216,664 |  0.7µs | `getattr`    | `<unknown>` |
| 0.5% | 101.8ms |   124,424 |  0.8µs | `next`       | `<unknown>` |
| 0.5% |  98.6ms |   148,102 |  0.7µs | `__new__`    | `<unknown>` |
| 0.5% |  98.3ms |     7,136 | 13.8µs | `join`       | `<unknown>` |
| 0.4% |  90.4ms |    15,548 |  5.8µs | `any`        | `<unknown>` |
| 0.4% |  78.8ms |   168,843 |  0.5µs | `get`        | `<unknown>` |
| 0.3% |  68.9ms |   152,676 |  0.5µs | `startswith` | `<unknown>` |
| 0.3% |  62.3ms |   105,521 |  0.6µs | `count`      | `<unknown>` |
| 0.3% |  57.4ms |   109,698 |  0.5µs | `strip`      | `<unknown>` |
| 0.2% |  49.2ms |    89,400 |  0.6µs | `endswith`   | `<unknown>` |
| 0.2% |  34.0ms |    46,185 |  0.7µs | `add`        | `<unknown>` |
| 0.2% |  33.4ms |    74,416 |  0.4µs | `span`       | `<unknown>` |
| 0.1% |  29.6ms |    47,891 |  0.6µs | `sorted`     | `<unknown>` |

##### Standard library

|     % |   Time |  Calls |   Mean | Function            | Location                                       |
| ----: | -----: | -----: | -----: | ------------------- | ---------------------------------------------- |
|  0.4% | 76.6ms | 78,274 |  1.0µs | `debug`             | `/usr/lib/python3.11/logging/__init__.py:1467` |
|  0.2% | 43.2ms | 78,274 |  0.6µs | `isEnabledFor`      | `/usr/lib/python3.11/logging/__init__.py:1734` |
|  0.2% | 40.1ms | 38,136 |  1.1µs | `__hash__`          | `/usr/lib/python3.11/enum.py:1229`             |
|  0.2% | 32.1ms | 78,353 |  0.4µs | `cast`              | `/usr/lib/python3.11/typing.py:2214`           |
|  0.1% | 12.9ms |    625 | 20.7µs | `_parse`            | `/usr/lib/python3.11/re/_parser.py:507`        |
| <0.1% |  8.6ms |  8,982 |  1.0µs | `_subx`             | `/usr/lib/python3.11/re/__init__.py:315`       |
| <0.1% |  7.6ms |    979 |  7.7µs | `_compile`          | `/usr/lib/python3.11/re/_compiler.py:37`       |
| <0.1% |  7.4ms |  8,453 |  0.9µs | `get`               | `/usr/lib/python3.11/re/_parser.py:252`        |
| <0.1% |  5.9ms |  6,428 |  0.9µs | `__getitem__`       | `/usr/lib/python3.11/re/_parser.py:162`        |
| <0.1% |  5.2ms |  9,711 |  0.5µs | `__next`            | `/usr/lib/python3.11/re/_parser.py:231`        |
| <0.1% |  4.9ms |  2,474 |  2.0µs | `_compile`          | `/usr/lib/python3.11/re/__init__.py:272`       |
| <0.1% |  4.1ms |  3,755 |  1.1µs | `inner`             | `/usr/lib/python3.11/typing.py:338`            |
| <0.1% |  3.8ms |    384 |  9.8µs | `find_spec`         | `<frozen importlib._bootstrap_external>:1604`  |
| <0.1% |  3.0ms |  1,242 |  2.4µs | `__getitem__`       | `/usr/lib/python3.11/typing.py:467`            |
| <0.1% |  2.9ms |  2,056 |  1.4µs | `_path_join`        | `<frozen importlib._bootstrap_external>:126`   |
| <0.1% |  2.8ms |  2,056 |  1.4µs | `<listcomp>`        | `<frozen importlib._bootstrap_external>:128`   |
| <0.1% |  2.8ms |  1,115 |  2.5µs | `getwidth`          | `/usr/lib/python3.11/re/_parser.py:172`        |
| <0.1% |  2.4ms |    332 |  7.4µs | `_optimize_charset` | `/usr/lib/python3.11/re/_compiler.py:241`      |
| <0.1% |  2.4ms |    663 |  3.6µs | `search`            | `/usr/lib/python3.11/re/__init__.py:173`       |
| <0.1% |  2.2ms |    368 |  6.0µs | `_parse_sub`        | `/usr/lib/python3.11/re/_parser.py:447`        |

### Total time

Functions with the most time spent within the function and its callees, counting recursive calls once. Means divide by every call, including recursive ones.

|      % |   Time |   Calls |   Mean | Function                          | Location                                                    |
| -----: | -----: | ------: | -----: | --------------------------------- | ----------------------------------------------------------- |
| 100.0% | 20.58s |       1 | 20.58s | `<code object <module>>`          | `<unknown>`                                                 |
| 100.0% | 20.58s |     226 | 91.1ms | `exec`                            | `<unknown>`                                                 |
| 100.0% | 20.58s |       1 | 20.58s | `<module>`                        | `/venv/bin/black:1`                                         |
|  98.4% | 20.25s |       1 | 20.25s | `patched_main`                    | `./black/__init__.py:1580`                                  |
|  98.4% | 20.25s |       1 | 20.25s | `__call__`                        | `/venv/lib/python3.11/site-packages/click/core.py:1651`     |
|  98.4% | 20.25s |       1 | 20.25s | `main`                            | `/venv/lib/python3.11/site-packages/click/core.py:1483`     |
|  98.4% | 20.25s |       1 | 20.25s | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py:1400`     |
|  98.4% | 20.25s |       1 | 20.25s | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py:861`      |
|  98.4% | 20.25s |       1 | 20.25s | `new_func`                        | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |
|  98.4% | 20.25s |       1 | 20.25s | `main`                            | `./black/__init__.py:240`                                   |
|  98.4% | 20.24s |       1 | 20.24s | `reformat_one`                    | `./black/__init__.py:865`                                   |
|  98.4% | 20.24s |       1 | 20.24s | `format_file_in_place`            | `./black/__init__.py:922`                                   |
|  98.3% | 20.24s |       1 | 20.24s | `format_file_contents`            | `./black/__init__.py:1059`                                  |
|  84.1% | 17.32s |       3 |  5.77s | `_format_str_once`                | `./black/__init__.py:1215`                                  |
|  57.7% | 11.87s |       1 | 11.87s | `format_str`                      | `./black/__init__.py:1168`                                  |
|  40.7% |  8.37s |       1 |  8.37s | `check_stability_and_equivalence` | `./black/__init__.py:1042`                                  |
|  31.8% |  6.54s |       3 |  2.18s | `lib2to3_parse`                   | `./black/parsing.py:55`                                     |
|  31.8% |  6.53s |       3 |  2.18s | `parse_string`                    | `./blib2to3/pgen2/driver.py:198`                            |
|  31.7% |  6.53s |       3 |  2.18s | `parse_tokens`                    | `./blib2to3/pgen2/driver.py:114`                            |
|  30.4% |  6.26s | 217,805 | 28.7µs | `visit`                           | `./black/nodes.py:152`                                      |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Ours

|      % |   Time |   Calls |   Mean | Function                          | Location                         |
| -----: | -----: | ------: | -----: | --------------------------------- | -------------------------------- |
| 100.0% | 20.58s |       1 | 20.58s | `<module>`                        | `/venv/bin/black:1`              |
|  98.4% | 20.25s |       1 | 20.25s | `patched_main`                    | `./black/__init__.py:1580`       |
|  98.4% | 20.25s |       1 | 20.25s | `main`                            | `./black/__init__.py:240`        |
|  98.4% | 20.24s |       1 | 20.24s | `reformat_one`                    | `./black/__init__.py:865`        |
|  98.4% | 20.24s |       1 | 20.24s | `format_file_in_place`            | `./black/__init__.py:922`        |
|  98.3% | 20.24s |       1 | 20.24s | `format_file_contents`            | `./black/__init__.py:1059`       |
|  84.1% | 17.32s |       3 |  5.77s | `_format_str_once`                | `./black/__init__.py:1215`       |
|  57.7% | 11.87s |       1 | 11.87s | `format_str`                      | `./black/__init__.py:1168`       |
|  40.7% |  8.37s |       1 |  8.37s | `check_stability_and_equivalence` | `./black/__init__.py:1042`       |
|  31.8% |  6.54s |       3 |  2.18s | `lib2to3_parse`                   | `./black/parsing.py:55`          |
|  31.8% |  6.53s |       3 |  2.18s | `parse_string`                    | `./blib2to3/pgen2/driver.py:198` |
|  31.7% |  6.53s |       3 |  2.18s | `parse_tokens`                    | `./blib2to3/pgen2/driver.py:114` |
|  30.4% |  6.26s | 217,805 | 28.7µs | `visit`                           | `./black/nodes.py:152`           |
|  30.4% |  6.25s | 172,187 | 36.3µs | `visit_default`                   | `./black/linegen.py:134`         |
|  30.3% |  6.24s | 170,201 | 36.7µs | `visit_default`                   | `./black/nodes.py:176`           |
|  29.7% |  6.10s |  26,757 |  0.2ms | `visit_stmt`                      | `./black/linegen.py:199`         |
|  29.1% |  5.99s |  30,966 |  0.2ms | `visit_suite`                     | `./black/linegen.py:288`         |
|  28.9% |  5.94s |  10,968 |  0.5ms | `visit_funcdef`                   | `./black/linegen.py:254`         |
|  26.5% |  5.46s |       1 |  5.46s | `assert_stable`                   | `./black/__init__.py:1543`       |
|  22.8% |  4.70s |  78,271 |  0.1ms | `addtoken`                        | `./blib2to3/pgen2/parse.py:230`  |

##### Native

|      % |    Time |     Calls |   Mean | Function                 | Location    |
| -----: | ------: | --------: | -----: | ------------------------ | ----------- |
| 100.0% |  20.58s |         1 | 20.58s | `<code object <module>>` | `<unknown>` |
| 100.0% |  20.58s |       226 | 91.1ms | `exec`                   | `<unknown>` |
|  13.1% |   2.70s |     7,136 |  0.4ms | `join`                   | `<unknown>` |
|   6.4% |   1.33s |   124,424 | 10.7µs | `next`                   | `<unknown>` |
|   2.1% | 429.3ms | 1,018,340 |  0.4µs | `append`                 | `<unknown>` |
|   1.7% | 356.2ms |   865,029 |  0.4µs | `len`                    | `<unknown>` |
|   1.6% | 334.6ms |   779,184 |  0.4µs | `isinstance`             | `<unknown>` |
|   1.6% | 328.4ms |    15,548 | 21.1µs | `any`                    | `<unknown>` |
|   1.2% | 246.9ms |    12,301 | 20.1µs | `extend`                 | `<unknown>` |
|   1.0% | 213.5ms |       117 |  1.8ms | `compile`                | `<unknown>` |
|   0.9% | 181.9ms |   417,380 |  0.4µs | `pop`                    | `<unknown>` |
|   0.9% | 177.7ms |    85,029 |  2.1µs | `match`                  | `<unknown>` |
|   0.9% | 176.5ms |   407,805 |  0.4µs | `id`                     | `<unknown>` |
|   0.7% | 148.5ms |   216,664 |  0.7µs | `getattr`                | `<unknown>` |
|   0.5% | 100.3ms |   148,102 |  0.7µs | `__new__`                | `<unknown>` |
|   0.4% |  78.8ms |   168,843 |  0.5µs | `get`                    | `<unknown>` |
|   0.3% |  68.9ms |   152,676 |  0.5µs | `startswith`             | `<unknown>` |
|   0.3% |  62.3ms |   105,521 |  0.6µs | `count`                  | `<unknown>` |
|   0.3% |  57.4ms |   109,698 |  0.5µs | `strip`                  | `<unknown>` |
|   0.3% |  51.9ms |        24 |  2.2ms | `__import__`             | `<unknown>` |

##### Standard library

|    % |    Time |  Calls |    Mean | Function                    | Location                                       |
| ---: | ------: | -----: | ------: | --------------------------- | ---------------------------------------------- |
| 1.6% | 330.6ms |    182 |   1.8ms | `_find_and_load`            | `<frozen importlib._bootstrap>:1167`           |
| 1.6% | 330.5ms |    182 |   1.8ms | `_find_and_load_unlocked`   | `<frozen importlib._bootstrap>:1122`           |
| 1.6% | 329.9ms |    159 |   2.1ms | `_load_unlocked`            | `<frozen importlib._bootstrap>:666`            |
| 1.6% | 329.8ms |    137 |   2.4ms | `exec_module`               | `<frozen importlib._bootstrap_external>:934`   |
| 1.6% | 329.2ms |    365 |   0.9ms | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233`            |
| 1.0% | 212.2ms |      2 | 106.1ms | `parse`                     | `/usr/lib/python3.11/ast.py:33`                |
| 0.6% | 119.8ms | 78,274 |   1.5µs | `debug`                     | `/usr/lib/python3.11/logging/__init__.py:1467` |
| 0.4% |  84.0ms |  2,474 |  33.9µs | `_compile`                  | `/usr/lib/python3.11/re/__init__.py:272`       |
| 0.4% |  75.6ms |     64 |   1.2ms | `compile`                   | `/usr/lib/python3.11/re/_compiler.py:738`      |
| 0.4% |  74.9ms |     59 |   1.3ms | `compile`                   | `/usr/lib/python3.11/re/__init__.py:225`       |
| 0.3% |  58.5ms | 38,136 |   1.5µs | `__hash__`                  | `/usr/lib/python3.11/enum.py:1229`             |
| 0.2% |  49.4ms |     64 |   0.8ms | `parse`                     | `/usr/lib/python3.11/re/_parser.py:970`        |
| 0.2% |  48.6ms |    368 |   0.1ms | `_parse_sub`                | `/usr/lib/python3.11/re/_parser.py:447`        |
| 0.2% |  48.0ms |    625 |   0.1ms | `_parse`                    | `/usr/lib/python3.11/re/_parser.py:507`        |
| 0.2% |  47.2ms |     45 |   1.0ms | `_handle_fromlist`          | `<frozen importlib._bootstrap>:1209`           |
| 0.2% |  43.2ms | 78,274 |   0.6µs | `isEnabledFor`              | `/usr/lib/python3.11/logging/__init__.py:1734` |
| 0.2% |  32.1ms | 78,353 |   0.4µs | `cast`                      | `/usr/lib/python3.11/typing.py:2214`           |
| 0.1% |  27.3ms |    137 |   0.2ms | `get_code`                  | `<frozen importlib._bootstrap_external>:1007`  |
| 0.1% |  25.6ms |    176 |   0.1ms | `_find_spec`                | `<frozen importlib._bootstrap>:1056`           |
| 0.1% |  25.3ms |     64 |   0.4ms | `_code`                     | `/usr/lib/python3.11/re/_compiler.py:571`      |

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

##### `patched_main` (`./black/__init__.py:1580`)

| Calls | Caller     | Location            |
| ----: | ---------- | ------------------- |
|     1 | `<module>` | `/venv/bin/black:1` |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py:1651`)

| Calls | Caller         | Location                   |
| ----: | -------------- | -------------------------- |
|     1 | `patched_main` | `./black/__init__.py:1580` |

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

##### `main` (`./black/__init__.py:240`)

| Calls | Caller     | Location                                                    |
| ----: | ---------- | ----------------------------------------------------------- |
|     1 | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |

##### `reformat_one` (`./black/__init__.py:865`)

| Calls | Caller | Location                  |
| ----: | ------ | ------------------------- |
|     1 | `main` | `./black/__init__.py:240` |

##### `format_file_in_place` (`./black/__init__.py:922`)

| Calls | Caller         | Location                  |
| ----: | -------------- | ------------------------- |
|     1 | `reformat_one` | `./black/__init__.py:865` |

##### `format_file_contents` (`./black/__init__.py:1059`)

| Calls | Caller                 | Location                  |
| ----: | ---------------------- | ------------------------- |
|     1 | `format_file_in_place` | `./black/__init__.py:922` |

##### `_format_str_once` (`./black/__init__.py:1215`)

| Calls | Caller          | Location                   |
| ----: | --------------- | -------------------------- |
|     2 | `format_str`    | `./black/__init__.py:1168` |
|     1 | `assert_stable` | `./black/__init__.py:1543` |

##### `format_str` (`./black/__init__.py:1168`)

| Calls | Caller                 | Location                   |
| ----: | ---------------------- | -------------------------- |
|     1 | `format_file_contents` | `./black/__init__.py:1059` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1042`)

| Calls | Caller                 | Location                   |
| ----: | ---------------------- | -------------------------- |
|     1 | `format_file_contents` | `./black/__init__.py:1059` |

##### `lib2to3_parse` (`./black/parsing.py:55`)

| Calls | Caller             | Location                   |
| ----: | ------------------ | -------------------------- |
|     3 | `_format_str_once` | `./black/__init__.py:1215` |

##### `parse_string` (`./blib2to3/pgen2/driver.py:198`)

| Calls | Caller          | Location                |
| ----: | --------------- | ----------------------- |
|     3 | `lib2to3_parse` | `./black/parsing.py:55` |

##### `parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

| Calls | Caller         | Location                         |
| ----: | -------------- | -------------------------------- |
|     3 | `parse_string` | `./blib2to3/pgen2/driver.py:198` |

##### `visit` (`./black/nodes.py:152`)

|   Calls | Caller             | Location                   |
| ------: | ------------------ | -------------------------- |
| 151,865 | `visit_default`    | `./black/nodes.py:176`     |
|  41,331 | `visit_stmt`       | `./black/linegen.py:199`   |
|  13,746 | `visit_funcdef`    | `./black/linegen.py:254`   |
|  10,764 | `_format_str_once` | `./black/__init__.py:1215` |
|      99 | `visit_decorators` | `./black/linegen.py:335`   |

##### `visit_default` (`./black/linegen.py:134`)

|   Calls | Caller              | Location                 |
| ------: | ------------------- | ------------------------ |
| 116,687 | `visit`             | `./black/nodes.py:152`   |
|  30,966 | `visit_suite`       | `./black/linegen.py:288` |
|   6,903 | `visit_simple_stmt` | `./black/linegen.py:295` |
|   6,534 | `visit_power`       | `./black/linegen.py:341` |
|   3,258 | `visit_DEDENT`      | `./black/linegen.py:185` |

##### `visit_default` (`./black/nodes.py:176`)

|   Calls | Caller          | Location                 |
| ------: | --------------- | ------------------------ |
| 170,201 | `visit_default` | `./black/linegen.py:134` |

##### `visit_stmt` (`./black/linegen.py:199`)

|  Calls | Caller  | Location               |
| -----: | ------- | ---------------------- |
| 26,757 | `visit` | `./black/nodes.py:152` |

##### `visit_suite` (`./black/linegen.py:288`)

|  Calls | Caller  | Location               |
| -----: | ------- | ---------------------- |
| 30,966 | `visit` | `./black/nodes.py:152` |

##### `visit_funcdef` (`./black/linegen.py:254`)

|  Calls | Caller  | Location               |
| -----: | ------- | ---------------------- |
| 10,968 | `visit` | `./black/nodes.py:152` |

##### `assert_stable` (`./black/__init__.py:1543`)

| Calls | Caller                            | Location                   |
| ----: | --------------------------------- | -------------------------- |
|     1 | `check_stability_and_equivalence` | `./black/__init__.py:1042` |

##### `addtoken` (`./blib2to3/pgen2/parse.py:230`)

|  Calls | Caller         | Location                         |
| -----: | -------------- | -------------------------------- |
| 78,271 | `parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `join` (`<unknown>`)

| Calls | Caller                      | Location                                     |
| ----: | --------------------------- | -------------------------------------------- |
| 3,252 | `_partially_consume_prefix` | `./blib2to3/pgen2/driver.py:205`             |
| 2,056 | `_path_join`                | `<frozen importlib._bootstrap_external>:126` |
|   456 | `fix_docstring`             | `./black/strings.py:65`                      |
|   444 | `_normalize`                | `./black/parsing.py:159`                     |
|   274 | `cache_from_source`         | `<frozen importlib._bootstrap_external>:437` |

##### `next` (`<unknown>`)

|  Calls | Caller                              | Location                        |
| -----: | ----------------------------------- | ------------------------------- |
| 85,169 | `__next__`                          | `./blib2to3/pgen2/driver.py:80` |
| 24,389 | `__str__`                           | `./black/lines.py:479`          |
| 10,179 | `_hugging_power_ops_line_to_string` | `./black/linegen.py:590`        |
|  2,017 | `gettoken`                          | `./blib2to3/pgen2/pgen.py:346`  |
|  1,516 | `contains_unsplittable_type_ignore` | `./black/lines.py:301`          |

##### `append` (`<unknown>`)

|   Calls | Caller                           | Location                        |
| ------: | -------------------------------- | ------------------------------- |
| 352,367 | `pop`                            | `./blib2to3/pgen2/parse.py:386` |
| 352,367 | `push`                           | `./blib2to3/pgen2/parse.py:374` |
|  95,945 | `append`                         | `./black/lines.py:52`           |
|  78,271 | `shift`                          | `./blib2to3/pgen2/parse.py:361` |
|  46,466 | `_stringify_ast_with_new_parent` | `./black/parsing.py:174`        |

##### `len` (`<unknown>`)

|   Calls | Caller            | Location                           |
| ------: | ----------------- | ---------------------------------- |
| 352,370 | `convert`         | `./blib2to3/pytree.py:475`         |
| 196,978 | `_stringify_ast`  | `./black/parsing.py:182`           |
| 156,542 | `addtoken`        | `./blib2to3/pgen2/parse.py:230`    |
|  27,347 | `is_comment`      | `./black/lines.py:113`             |
|  25,945 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:554` |

##### `isinstance` (`<unknown>`)

|   Calls | Caller                       | Location                  |
| ------: | ---------------------------- | ------------------------- |
| 311,486 | `_stringify_ast`             | `./black/parsing.py:182`  |
| 130,280 | `visit_default`              | `./black/linegen.py:134`  |
| 130,280 | `visit_default`              | `./black/nodes.py:176`    |
| 108,028 | `normalize_invisible_parens` | `./black/linegen.py:1344` |
|  27,576 | `preceding_leaf`             | `./black/nodes.py:436`    |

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

##### `any` (`<unknown>`)

| Calls | Caller                       | Location                           |
| ----: | ---------------------------- | ---------------------------------- |
| 8,226 | `get_features_used`          | `./black/__init__.py:1286`         |
| 3,611 | `is_fstring_start`           | `./blib2to3/pgen2/tokenize.py:459` |
| 2,016 | `_contains_fmt_skip_comment` | `./black/comments.py:393`          |
| 1,239 | `is_complex_subscript`       | `./black/lines.py:430`             |
|   126 | `run_transformer`            | `./black/linegen.py:1771`          |

##### `extend` (`<unknown>`)

|  Calls | Caller             | Location                                      |
| -----: | ------------------ | --------------------------------------------- |
| 10,761 | `_format_str_once` | `./black/__init__.py:1215`                    |
|  1,359 | `run_transformer`  | `./black/linegen.py:1771`                     |
|     54 | `__init__`         | `<frozen importlib._bootstrap_external>:1559` |
|     52 | `_compile_charset` | `/usr/lib/python3.11/re/_compiler.py:214`     |
|     30 | `_compile_info`    | `/usr/lib/python3.11/re/_compiler.py:509`     |

##### `compile` (`<unknown>`)

| Calls | Caller     | Location                                  |
| ----: | ---------- | ----------------------------------------- |
|    64 | `compile`  | `/usr/lib/python3.11/re/_compiler.py:738` |
|    51 | `__init__` | `/usr/lib/python3.11/typing.py:818`       |
|     2 | `parse`    | `/usr/lib/python3.11/ast.py:33`           |

##### `parse` (`/usr/lib/python3.11/ast.py:33`)

| Calls | Caller                  | Location                 |
| ----: | ----------------------- | ------------------------ |
|     2 | `_parse_single_version` | `./black/parsing.py:125` |

##### `pop` (`<unknown>`)

|   Calls | Caller                           | Location                           |
| ------: | -------------------------------- | ---------------------------------- |
| 352,370 | `pop`                            | `./blib2to3/pgen2/parse.py:386`    |
|  46,466 | `_stringify_ast_with_new_parent` | `./black/parsing.py:174`           |
|  12,728 | `mark`                           | `./black/brackets.py:70`           |
|   3,252 | `parse_tokens`                   | `./blib2to3/pgen2/driver.py:114`   |
|   1,350 | `generate_tokens`                | `./blib2to3/pgen2/tokenize.py:554` |

##### `match` (`<unknown>`)

|  Calls | Caller                    | Location                                 |
| -----: | ------------------------- | ---------------------------------------- |
| 80,767 | `generate_tokens`         | `./blib2to3/pgen2/tokenize.py:554`       |
|  2,832 | `normalize_string_prefix` | `./black/strings.py:143`                 |
|  1,390 | `match`                   | `/usr/lib/python3.11/re/__init__.py:163` |
|     36 | `_is_type`                | `/usr/lib/python3.11/dataclasses.py:664` |
|      2 | `find_cookie`             | `/usr/lib/python3.11/tokenize.py:329`    |

##### `id` (`<unknown>`)

|   Calls | Caller                                 | Location                   |
| ------: | -------------------------------------- | -------------------------- |
| 276,439 | `update_sibling_maps`                  | `./blib2to3/pytree.py:358` |
|  79,881 | `prev_sibling`                         | `./blib2to3/pytree.py:196` |
|  17,766 | `comments_after`                       | `./black/lines.py:418`     |
|  15,647 | `contains_uncollapsable_type_comments` | `./black/lines.py:265`     |
|   7,037 | `bracket_split_build_line`             | `./black/linegen.py:1123`  |

##### `getattr` (`<unknown>`)

|   Calls | Caller               | Location                                  |
| ------: | -------------------- | ----------------------------------------- |
| 137,531 | `visit`              | `./black/nodes.py:152`                    |
|  74,728 | `_stringify_ast`     | `./black/parsing.py:182`                  |
|   1,353 | `replace`            | `/usr/lib/python3.11/dataclasses.py:1443` |
|     922 | `_init_module_attrs` | `<frozen importlib._bootstrap>:493`       |
|     588 | `update_wrapper`     | `/usr/lib/python3.11/functools.py:35`     |

##### `debug` (`/usr/lib/python3.11/logging/__init__.py:1467`)

|  Calls | Caller         | Location                         |
| -----: | -------------- | -------------------------------- |
| 78,274 | `parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `__new__` (`<unknown>`)

|   Calls | Caller               | Location                             |
| ------: | -------------------- | ------------------------------------ |
| 147,879 | `__new__`            | `./blib2to3/pytree.py:70`            |
|      65 | `__set_name__`       | `/usr/lib/python3.11/enum.py:237`    |
|      50 | `__new__`            | `<frozen abc>:105`                   |
|      21 | `convert_class`      | `/usr/lib/python3.11/enum.py:1646`   |
|      17 | `_from_parsed_parts` | `/usr/lib/python3.11/pathlib.py:516` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py:272`)

| Calls | Caller    | Location                                 |
| ----: | --------- | ---------------------------------------- |
| 1,390 | `match`   | `/usr/lib/python3.11/re/__init__.py:163` |
|   663 | `search`  | `/usr/lib/python3.11/re/__init__.py:173` |
|   356 | `split`   | `/usr/lib/python3.11/re/__init__.py:198` |
|    59 | `compile` | `/usr/lib/python3.11/re/__init__.py:225` |
|     3 | `findall` | `/usr/lib/python3.11/re/__init__.py:208` |

##### `get` (`<unknown>`)

|  Calls | Caller            | Location                        |
| -----: | ----------------- | ------------------------------- |
| 71,731 | `classify`        | `./blib2to3/pgen2/parse.py:324` |
| 67,692 | `get_open_lsqb`   | `./black/brackets.py:213`       |
| 17,766 | `comments_after`  | `./black/lines.py:418`          |
|  4,380 | `delimiter_split` | `./black/linegen.py:1219`       |
|  2,537 | `__eq__`          | `./blib2to3/pgen2/pgen.py:398`  |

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

##### `startswith` (`<unknown>`)

|   Calls | Caller                      | Location                             |
| ------: | --------------------------- | ------------------------------------ |
| 144,323 | `<genexpr>`                 | `./blib2to3/pgen2/tokenize.py:460`   |
|   3,942 | `normalize_numeric_literal` | `./black/numerics.py:45`             |
|   1,547 | `_is_dunder`                | `/usr/lib/python3.11/typing.py:1226` |
|   1,283 | `list_comments`             | `./black/comments.py:79`             |
|     666 | `_is_triple_quoted_string`  | `./black/lines.py:191`               |

##### `count` (`<unknown>`)

|  Calls | Caller                      | Location                          |
| -----: | --------------------------- | --------------------------------- |
| 91,762 | `normalize_trailing_prefix` | `./black/comments.py:127`         |
| 10,761 | `_maybe_empty_lines`        | `./black/lines.py:599`            |
|  2,994 | `normalize_string_quotes`   | `./black/strings.py:169`          |
|      4 | `__init__`                  | `/usr/lib/python3.11/uuid.py:139` |

##### `__hash__` (`/usr/lib/python3.11/enum.py:1229`)

|  Calls | Caller                                  | Location                  |
| -----: | --------------------------------------- | ------------------------- |
| 37,060 | `__contains__`                          | `./black/mode.py:249`     |
|    456 | `run_transformer`                       | `./black/linegen.py:1771` |
|    318 | `_maybe_split_omitting_optional_parens` | `./black/linegen.py:932`  |
|    121 | `<module>`                              | `./black/mode.py:1`       |
|    102 | `<genexpr>`                             | `./black/mode.py:193`     |

##### `strip` (`<unknown>`)

|  Calls | Caller            | Location                           |
| -----: | ----------------- | ---------------------------------- |
| 67,427 | `append`          | `./black/lines.py:52`              |
| 14,026 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:554` |
| 10,856 | `line_to_string`  | `./black/lines.py:1062`            |
|  4,160 | `<listcomp>`      | `./black/parsing.py:162`           |
|  3,501 | `is_stub_suite`   | `./black/nodes.py:796`             |

##### `__import__` (`<unknown>`)

| Calls | Caller                      | Location                            |
| ----: | --------------------------- | ----------------------------------- |
|    24 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233` |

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

##### `_handle_fromlist` (`<frozen importlib._bootstrap>:1209`)

| Calls | Caller     | Location                                             |
| ----: | ---------- | ---------------------------------------------------- |
|     3 | `<module>` | `/venv/lib/python3.11/site-packages/click/core.py:1` |
|     2 | `<module>` | `./black/__init__.py:1`                              |
|     2 | `<module>` | `./black/nodes.py:1`                                 |
|     2 | `<module>` | `./black/parsing.py:1`                               |
|     2 | `<module>` | `./black/trans.py:1`                                 |

##### `isEnabledFor` (`/usr/lib/python3.11/logging/__init__.py:1734`)

|  Calls | Caller  | Location                                       |
| -----: | ------- | ---------------------------------------------- |
| 78,274 | `debug` | `/usr/lib/python3.11/logging/__init__.py:1467` |

##### `cast` (`/usr/lib/python3.11/typing.py:2214`)

|  Calls | Caller                       | Location                                                     |
| -----: | ---------------------------- | ------------------------------------------------------------ |
| 78,271 | `parse_tokens`               | `./blib2to3/pgen2/driver.py:114`                             |
|     73 | `enumerate_with_length`      | `./black/lines.py:449`                                       |
|      5 | `get_current_context`        | `/venv/lib/python3.11/site-packages/click/globals.py:20`     |
|      1 | `__init__`                   | `/venv/lib/python3.11/site-packages/pathspec/pathspec.py:61` |
|      1 | `_force_correct_text_stream` | `/venv/lib/python3.11/site-packages/click/_compat.py:241`    |

##### `get_code` (`<frozen importlib._bootstrap_external>:1007`)

| Calls | Caller        | Location                                     |
| ----: | ------------- | -------------------------------------------- |
|   137 | `exec_module` | `<frozen importlib._bootstrap_external>:934` |

##### `_find_spec` (`<frozen importlib._bootstrap>:1056`)

| Calls | Caller                    | Location                             |
| ----: | ------------------------- | ------------------------------------ |
|   176 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>:1122` |

##### `_code` (`/usr/lib/python3.11/re/_compiler.py:571`)

| Calls | Caller    | Location                                  |
| ----: | --------- | ----------------------------------------- |
|    64 | `compile` | `/usr/lib/python3.11/re/_compiler.py:738` |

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
|     1 | `patched_main`     | `./black/__init__.py:1580`               |
|     1 | `sub`              | `/usr/lib/python3.11/re/__init__.py:178` |

##### `patched_main` (`./black/__init__.py:1580`)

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
|     1 | `main`                | `./black/__init__.py:240`                                |

##### `main` (`./black/__init__.py:240`)

| Calls | Callee        | Location                                                |
| ----: | ------------- | ------------------------------------------------------- |
|     2 | `__init__`    | `<string>:2`                                            |
|     2 | `out`         | `./black/output.py:33`                                  |
|     2 | `return_code` | `./black/report.py:61`                                  |
|     1 | `__str__`     | `./black/report.py:80`                                  |
|     1 | `echo`        | `/venv/lib/python3.11/site-packages/click/utils.py:240` |

##### `reformat_one` (`./black/__init__.py:865`)

| Calls | Callee                 | Location                              |
| ----: | ---------------------- | ------------------------------------- |
|     2 | `__str__`              | `/usr/lib/python3.11/pathlib.py:537`  |
|     1 | `__del__`              | `/usr/lib/python3.11/tempfile.py:604` |
|     1 | `done`                 | `./black/report.py:36`                |
|     1 | `format_file_in_place` | `./black/__init__.py:922`             |
|     1 | `is_changed`           | `./black/cache.py:101`                |

##### `format_file_in_place` (`./black/__init__.py:922`)

| Calls | Callee         | Location                             |
| ----: | -------------- | ------------------------------------ |
|     2 | `__exit__`     | `<unknown>`                          |
|     2 | `decode`       | `<unknown>`                          |
|     2 | `open`         | `<unknown>`                          |
|     2 | `suffix`       | `/usr/lib/python3.11/pathlib.py:631` |
|     1 | `decode_bytes` | `./black/__init__.py:1269`           |

##### `format_file_contents` (`./black/__init__.py:1059`)

| Calls | Callee                            | Location                   |
| ----: | --------------------------------- | -------------------------- |
|     1 | `check_stability_and_equivalence` | `./black/__init__.py:1042` |
|     1 | `format_str`                      | `./black/__init__.py:1168` |

##### `_format_str_once` (`./black/__init__.py:1215`)

|  Calls | Callee           | Location                 |
| -----: | ---------------- | ------------------------ |
| 22,425 | `append`         | `<unknown>`              |
| 22,425 | `transform_line` | `./black/linegen.py:601` |
| 11,664 | `__str__`        | `./black/lines.py:479`   |
| 10,764 | `visit`          | `./black/nodes.py:152`   |
| 10,761 | `all_lines`      | `./black/lines.py:527`   |

##### `format_str` (`./black/__init__.py:1168`)

| Calls | Callee             | Location                   |
| ----: | ------------------ | -------------------------- |
|     2 | `_format_str_once` | `./black/__init__.py:1215` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1042`)

| Calls | Callee              | Location                   |
| ----: | ------------------- | -------------------------- |
|     1 | `assert_equivalent` | `./black/__init__.py:1510` |
|     1 | `assert_stable`     | `./black/__init__.py:1543` |

##### `lib2to3_parse` (`./black/parsing.py:55`)

| Calls | Callee            | Location                           |
| ----: | ----------------- | ---------------------------------- |
|     3 | `__init__`        | `./blib2to3/pgen2/driver.py:108`   |
|     3 | `endswith`        | `<unknown>`                        |
|     3 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:554` |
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
| 78,271 | `addtoken` | `./blib2to3/pgen2/parse.py:230`                |
| 78,271 | `cast`     | `/usr/lib/python3.11/typing.py:2214`           |

##### `visit` (`./black/nodes.py:152`)

|   Calls | Callee          | Location                  |
| ------: | --------------- | ------------------------- |
| 137,531 | `getattr`       | `<unknown>`               |
| 116,687 | `visit_default` | `./black/linegen.py:134`  |
|  45,771 | `type_repr`     | `./blib2to3/pytree.py:29` |
|  30,966 | `visit_suite`   | `./black/linegen.py:288`  |
|  26,757 | `visit_stmt`    | `./black/linegen.py:199`  |

##### `visit_default` (`./black/linegen.py:134`)

|   Calls | Callee              | Location                  |
| ------: | ------------------- | ------------------------- |
| 170,201 | `visit_default`     | `./black/nodes.py:176`    |
| 130,280 | `isinstance`        | `<unknown>`               |
|  93,779 | `generate_comments` | `./black/comments.py:52`  |
|  91,763 | `any_open_brackets` | `./black/brackets.py:137` |
|  78,425 | `append`            | `./black/lines.py:52`     |

##### `visit_default` (`./black/nodes.py:176`)

|   Calls | Callee       | Location               |
| ------: | ------------ | ---------------------- |
| 151,865 | `visit`      | `./black/nodes.py:152` |
| 130,280 | `isinstance` | `<unknown>`            |

##### `visit_stmt` (`./black/linegen.py:199`)

|  Calls | Callee                       | Location                  |
| -----: | ---------------------------- | ------------------------- |
| 41,331 | `visit`                      | `./black/nodes.py:152`    |
| 22,011 | `is_name_token`              | `./black/nodes.py:974`    |
|  6,531 | `normalize_invisible_parens` | `./black/linegen.py:1344` |
|  5,160 | `line`                       | `./black/linegen.py:109`  |

##### `visit_suite` (`./black/linegen.py:288`)

|  Calls | Callee          | Location                 |
| -----: | --------------- | ------------------------ |
| 30,966 | `visit_default` | `./black/linegen.py:134` |
|  3,252 | `is_stub_suite` | `./black/nodes.py:796`   |

##### `visit_funcdef` (`./black/linegen.py:254`)

|  Calls | Callee  | Location                 |
| -----: | ------- | ------------------------ |
| 13,746 | `visit` | `./black/nodes.py:152`   |
|    777 | `line`  | `./black/linegen.py:109` |

##### `assert_stable` (`./black/__init__.py:1543`)

| Calls | Callee             | Location                   |
| ----: | ------------------ | -------------------------- |
|     1 | `_format_str_once` | `./black/__init__.py:1215` |

##### `addtoken` (`./blib2to3/pgen2/parse.py:230`)

|   Calls | Callee      | Location                        |
| ------: | ----------- | ------------------------------- |
| 156,542 | `len`       | `<unknown>`                     |
|  78,271 | `_addtoken` | `./blib2to3/pgen2/parse.py:278` |
|  78,271 | `classify`  | `./blib2to3/pgen2/parse.py:324` |

##### `join` (`<unknown>`)

|   Calls | Callee           | Location                                          |
| ------: | ---------------- | ------------------------------------------------- |
| 195,574 | `_stringify_ast` | `./black/parsing.py:182`                          |
|     321 | `<genexpr>`      | `/usr/lib/python3.11/dataclasses.py:425`          |
|     120 | `<genexpr>`      | `/usr/lib/python3.11/collections/__init__.py:422` |
|      32 | `<genexpr>`      | `/usr/lib/python3.11/dataclasses.py:603`          |
|      21 | `__str__`        | `./blib2to3/pytree.py:429`                        |

##### `next` (`<unknown>`)

|  Calls | Callee            | Location                           |
| -----: | ----------------- | ---------------------------------- |
| 87,186 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:554` |
| 10,179 | `hug_power_op`    | `./black/trans.py:81`              |
|    758 | `<genexpr>`       | `./black/lines.py:318`             |
|    758 | `<genexpr>`       | `./black/lines.py:320`             |
|    330 | `<genexpr>`       | `./black/brackets.py:364`          |

##### `len` (`<unknown>`)

| Calls | Callee    | Location                                |
| ----: | --------- | --------------------------------------- |
| 1,123 | `__len__` | `/usr/lib/python3.11/re/_parser.py:158` |
|     8 | `__len__` | `/usr/lib/python3.11/pathlib.py:435`    |

##### `isinstance` (`<unknown>`)

| Calls | Callee              | Location           |
| ----: | ------------------- | ------------------ |
|    41 | `__instancecheck__` | `<frozen abc>:117` |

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

##### `any` (`<unknown>`)

|   Calls | Callee      | Location                           |
| ------: | ----------- | ---------------------------------- |
| 147,931 | `<genexpr>` | `./blib2to3/pgen2/tokenize.py:460` |
|  28,083 | `<genexpr>` | `./black/__init__.py:1403`         |
|   8,103 | `<genexpr>` | `./black/comments.py:415`          |
|   3,165 | `<genexpr>` | `./black/lines.py:445`             |
|   2,842 | `<genexpr>` | `./black/lines.py:335`             |

##### `extend` (`<unknown>`)

| Calls | Callee           | Location                                      |
| ----: | ---------------- | --------------------------------------------- |
| 3,345 | `transform_line` | `./black/linegen.py:601`                      |
|   144 | `<genexpr>`      | `<frozen importlib._bootstrap_external>:1565` |

##### `parse` (`/usr/lib/python3.11/ast.py:33`)

| Calls | Callee       | Location    |
| ----: | ------------ | ----------- |
|     2 | `compile`    | `<unknown>` |
|     2 | `isinstance` | `<unknown>` |

##### `getattr` (`<unknown>`)

| Calls | Callee        | Location                             |
| ----: | ------------- | ------------------------------------ |
|    23 | `__getattr__` | `/usr/lib/python3.11/typing.py:1267` |
|    19 | `__getattr__` | `/usr/lib/python3.11/enum.py:775`    |

##### `debug` (`/usr/lib/python3.11/logging/__init__.py:1467`)

|  Calls | Callee         | Location                                       |
| -----: | -------------- | ---------------------------------------------- |
| 78,274 | `isEnabledFor` | `/usr/lib/python3.11/logging/__init__.py:1734` |

##### `__new__` (`<unknown>`)

| Calls | Callee              | Location                             |
| ----: | ------------------- | ------------------------------------ |
|    70 | `__set_name__`      | `/usr/lib/python3.11/enum.py:237`    |
|    19 | `__init_subclass__` | `/usr/lib/python3.11/typing.py:1820` |
|     7 | `__init_subclass__` | `/usr/lib/python3.11/typing.py:2011` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py:272`)

| Calls | Callee       | Location                                  |
| ----: | ------------ | ----------------------------------------- |
| 2,538 | `isinstance` | `<unknown>`                               |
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

##### `__hash__` (`/usr/lib/python3.11/enum.py:1229`)

|  Calls | Callee | Location    |
| -----: | ------ | ----------- |
| 38,136 | `hash` | `<unknown>` |

##### `__import__` (`<unknown>`)

| Calls | Callee                | Location                             |
| ----: | --------------------- | ------------------------------------ |
|    24 | `_find_and_load`      | `<frozen importlib._bootstrap>:1167` |
|    11 | `_lock_unlock_module` | `<frozen importlib._bootstrap>:216`  |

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

##### `_handle_fromlist` (`<frozen importlib._bootstrap>:1209`)

| Calls | Callee                      | Location                            |
| ----: | --------------------------- | ----------------------------------- |
|    55 | `hasattr`                   | `<unknown>`                         |
|    55 | `isinstance`                | `<unknown>`                         |
|    10 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233` |
|    10 | `format`                    | `<unknown>`                         |

##### `isEnabledFor` (`/usr/lib/python3.11/logging/__init__.py:1734`)

| Calls | Callee              | Location                                       |
| ----: | ------------------- | ---------------------------------------------- |
|     1 | `_acquireLock`      | `/usr/lib/python3.11/logging/__init__.py:228`  |
|     1 | `_releaseLock`      | `/usr/lib/python3.11/logging/__init__.py:237`  |
|     1 | `disable`           | `/usr/lib/python3.11/logging/__init__.py:1319` |
|     1 | `getEffectiveLevel` | `/usr/lib/python3.11/logging/__init__.py:1720` |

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

##### `_code` (`/usr/lib/python3.11/re/_compiler.py:571`)

| Calls | Callee          | Location                                  |
| ----: | --------------- | ----------------------------------------- |
|    64 | `_compile`      | `/usr/lib/python3.11/re/_compiler.py:37`  |
|    64 | `_compile_info` | `/usr/lib/python3.11/re/_compiler.py:509` |
|    64 | `append`        | `<unknown>`                               |
