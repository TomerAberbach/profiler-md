# Execution time profile diff

Spent 19.62s → 20.58s (+964.21ms, +4.9%).

| Category         | Change |    Delta |             % |              Time |
| ---------------- | -----: | -------: | ------------: | ----------------: |
| Ours             |  +6.4% |  +1.025s | 81.7% → 82.9% |   16.03s → 17.06s |
| Native           |  -1.8% | -59.51ms | 16.5% → 15.4% |     3.23s → 3.17s |
| Standard library |  -0.2% |  -0.66ms |   1.8% → 1.7% | 349.0ms → 348.3ms |
| Third-party      |  -2.9% |  -0.16ms |         <0.1% |     5.5ms → 5.4ms |

Paths starting with `./` or `../` are relative to `/src/black/src/`.

## Hottest functions

### Self time

#### Regressions

Functions with the largest increase in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |           % |              Time | Function                    | Location                                 |
| ------: | --------: | ----------: | ----------------: | --------------------------- | ---------------------------------------- |
| +241.7% | +321.53ms | 0.7% → 2.2% | 133.0ms → 454.5ms | `__init__`                  | `./blib2to3/pytree.py:400 → 389`         |
|  +14.5% | +134.61ms | 4.7% → 5.2% |   930.3ms → 1.06s | `_addtoken`                 | `./blib2to3/pgen2/parse.py:290 → 278`    |
|  +42.1% |  +92.87ms | 1.1% → 1.5% | 220.5ms → 313.4ms | `__str__`                   | `./black/lines.py:490 → 479`             |
|  +10.1% |  +92.41ms | 4.7% → 4.9% |   913.2ms → 1.01s | `pre_order`                 | `./blib2to3/pytree.py:314 → 303`         |
|   +9.3% |  +49.87ms | 2.7% → 2.9% | 538.3ms → 588.2ms | `convert`                   | `./blib2to3/pytree.py:486 → 475`         |
|  +12.7% |  +46.80ms | 1.9% → 2.0% | 368.0ms → 414.8ms | `mark`                      | `./black/brackets.py:70`                 |
|  +16.1% |  +42.83ms | 1.4% → 1.5% | 265.4ms → 308.3ms | `normalize_trailing_prefix` | `./black/comments.py:127`                |
|   +7.5% |  +32.76ms | 2.2% → 2.3% | 437.1ms → 469.9ms | `generate_tokens`           | `./blib2to3/pgen2/tokenize.py:565 → 554` |
|   +8.5% |  +28.09ms |        1.7% | 329.5ms → 357.6ms | `parse_tokens`              | `./blib2to3/pgen2/driver.py:114`         |
|   +9.4% |  +25.01ms |        1.4% | 266.1ms → 291.1ms | `get_features_used`         | `./black/__init__.py:1307 → 1286`        |
|  +17.7% |  +24.04ms | 0.7% → 0.8% | 136.1ms → 160.1ms | `transform_line`            | `./black/linegen.py:601`                 |
|  +12.8% |  +20.12ms | 0.8% → 0.9% | 157.6ms → 177.7ms | `match`                     | `<unknown>`                              |
|   +8.8% |  +17.34ms |        1.0% | 196.1ms → 213.5ms | `compile`                   | `<unknown>`                              |
|   +3.3% |  +14.34ms |        2.2% | 430.4ms → 444.7ms | `changed`                   | `./blib2to3/pytree.py:171 → 160`         |
|   +4.1% |  +14.01ms |        1.7% | 341.3ms → 355.3ms | `len`                       | `<unknown>`                              |
|  +14.3% |  +13.64ms |        0.5% |  95.2ms → 108.8ms | `is_split_before_delimiter` | `./black/brackets.py:232`                |
|   +3.2% |  +13.12ms |        2.1% | 416.2ms → 429.3ms | `append`                    | `<unknown>`                              |
|   +6.5% |  +11.69ms |        0.9% | 179.1ms → 190.8ms | `whitespace`                | `./black/nodes.py:194 → 183`             |
|  +14.6% |  +11.37ms |        0.4% |   78.0ms → 89.4ms | `__init__`                  | `<string>:2`                             |
|   +4.8% |   +9.14ms |        1.0% | 190.6ms → 199.7ms | `addtoken`                  | `./blib2to3/pgen2/parse.py:242 → 230`    |

##### Ours

|  Change |     Delta |           % |              Time | Function                                           | Location                                 |
| ------: | --------: | ----------: | ----------------: | -------------------------------------------------- | ---------------------------------------- |
| +241.7% | +321.53ms | 0.7% → 2.2% | 133.0ms → 454.5ms | `__init__`                                         | `./blib2to3/pytree.py:400 → 389`         |
|  +14.5% | +134.61ms | 4.7% → 5.2% |   930.3ms → 1.06s | `_addtoken`                                        | `./blib2to3/pgen2/parse.py:290 → 278`    |
|  +42.1% |  +92.87ms | 1.1% → 1.5% | 220.5ms → 313.4ms | `__str__`                                          | `./black/lines.py:490 → 479`             |
|  +10.1% |  +92.41ms | 4.7% → 4.9% |   913.2ms → 1.01s | `pre_order`                                        | `./blib2to3/pytree.py:314 → 303`         |
|   +9.3% |  +49.87ms | 2.7% → 2.9% | 538.3ms → 588.2ms | `convert`                                          | `./blib2to3/pytree.py:486 → 475`         |
|  +12.7% |  +46.80ms | 1.9% → 2.0% | 368.0ms → 414.8ms | `mark`                                             | `./black/brackets.py:70`                 |
|  +16.1% |  +42.83ms | 1.4% → 1.5% | 265.4ms → 308.3ms | `normalize_trailing_prefix`                        | `./black/comments.py:127`                |
|   +7.5% |  +32.76ms | 2.2% → 2.3% | 437.1ms → 469.9ms | `generate_tokens`                                  | `./blib2to3/pgen2/tokenize.py:565 → 554` |
|   +8.5% |  +28.09ms |        1.7% | 329.5ms → 357.6ms | `parse_tokens`                                     | `./blib2to3/pgen2/driver.py:114`         |
|   +9.4% |  +25.01ms |        1.4% | 266.1ms → 291.1ms | `get_features_used`                                | `./black/__init__.py:1307 → 1286`        |
|  +17.7% |  +24.04ms | 0.7% → 0.8% | 136.1ms → 160.1ms | `transform_line`                                   | `./black/linegen.py:601`                 |
|   +3.3% |  +14.34ms |        2.2% | 430.4ms → 444.7ms | `changed`                                          | `./blib2to3/pytree.py:171 → 160`         |
|  +14.3% |  +13.64ms |        0.5% |  95.2ms → 108.8ms | `is_split_before_delimiter`                        | `./black/brackets.py:232`                |
|   +6.5% |  +11.69ms |        0.9% | 179.1ms → 190.8ms | `whitespace`                                       | `./black/nodes.py:194 → 183`             |
|  +14.6% |  +11.37ms |        0.4% |   78.0ms → 89.4ms | `__init__`                                         | `<string>:2`                             |
|   +4.8% |   +9.14ms |        1.0% | 190.6ms → 199.7ms | `addtoken`                                         | `./blib2to3/pgen2/parse.py:242 → 230`    |
|   +8.3% |   +8.96ms |        0.6% | 108.2ms → 117.2ms | `classify`                                         | `./blib2to3/pgen2/parse.py:336 → 324`    |
|   +5.3% |   +8.84ms |        0.9% | 167.7ms → 176.6ms | `update_sibling_maps`                              | `./blib2to3/pytree.py:369 → 358`         |
|   +1.2% |   +8.52ms | 3.8% → 3.6% | 738.8ms → 747.3ms | `pop`                                              | `./blib2to3/pgen2/parse.py:398 → 386`    |
|  +11.6% |   +8.27ms |        0.4% |   71.4ms → 79.7ms | `contains_implicit_multiline_string_with_comments` | `./black/lines.py:261 → 250`             |

##### Native

| Change |    Delta |           % |              Time | Function     | Location    |
| -----: | -------: | ----------: | ----------------: | ------------ | ----------- |
| +12.8% | +20.12ms | 0.8% → 0.9% | 157.6ms → 177.7ms | `match`      | `<unknown>` |
|  +8.8% | +17.34ms |        1.0% | 196.1ms → 213.5ms | `compile`    | `<unknown>` |
|  +4.1% | +14.01ms |        1.7% | 341.3ms → 355.3ms | `len`        | `<unknown>` |
|  +3.2% | +13.12ms |        2.1% | 416.2ms → 429.3ms | `append`     | `<unknown>` |
|  +4.6% |  +8.02ms |        0.9% | 173.9ms → 181.9ms | `pop`        | `<unknown>` |
|  +5.1% |  +7.22ms |        0.7% | 141.1ms → 148.3ms | `getattr`    | `<unknown>` |
| +10.5% |  +5.47ms |        0.3% |   52.0ms → 57.4ms | `strip`      | `<unknown>` |
|  +5.4% |  +5.18ms |        0.5% |  96.6ms → 101.8ms | `next`       | `<unknown>` |
|  +3.0% |  +5.08ms |        0.9% | 171.5ms → 176.5ms | `id`         | `<unknown>` |
| +16.8% |  +4.88ms | 0.1% → 0.2% |   29.1ms → 34.0ms | `add`        | `<unknown>` |
|  +8.1% |  +4.64ms |        0.3% |   57.7ms → 62.3ms | `count`      | `<unknown>` |
| +22.9% |  +3.98ms |        0.1% |   17.4ms → 21.3ms | `readline`   | `<unknown>` |
|  +8.4% |  +3.80ms |        0.2% |   45.4ms → 49.2ms | `endswith`   | `<unknown>` |
|  +4.2% |  +3.65ms |        0.4% |   86.8ms → 90.4ms | `any`        | `<unknown>` |
|  +4.2% |  +3.18ms |        0.4% |   75.6ms → 78.8ms | `get`        | `<unknown>` |
| +14.1% |  +1.92ms |        0.1% |   13.7ms → 15.6ms | `values`     | `<unknown>` |
|  +6.8% |  +1.86ms |        0.1% |   27.5ms → 29.4ms | `setdefault` | `<unknown>` |
| +33.1% |  +1.77ms |       <0.1% |     5.4ms → 7.1ms | `isascii`    | `<unknown>` |
| +37.6% |  +1.75ms |       <0.1% |     4.7ms → 6.4ms | `insert`     | `<unknown>` |
|  +5.5% |  +1.74ms |        0.2% |   31.6ms → 33.4ms | `span`       | `<unknown>` |

##### Standard library

|  Change |    Delta |     % |            Time | Function                             | Location                                       |
| ------: | -------: | ----: | --------------: | ------------------------------------ | ---------------------------------------------- |
|  +10.2% |  +4.00ms |  0.2% | 39.2ms → 43.2ms | `isEnabledFor`                       | `/usr/lib/python3.11/logging/__init__.py:1734` |
|   +3.6% |  +2.68ms |  0.4% | 73.9ms → 76.6ms | `debug`                              | `/usr/lib/python3.11/logging/__init__.py:1467` |
|   +4.3% |  +1.67ms |  0.2% | 38.4ms → 40.1ms | `__hash__`                           | `/usr/lib/python3.11/enum.py:1229`             |
|   +4.1% |  +1.26ms |  0.2% | 30.8ms → 32.1ms | `cast`                               | `/usr/lib/python3.11/typing.py:2214`           |
|  +12.0% |  +0.53ms | <0.1% |   4.4ms → 4.9ms | `_compile`                           | `/usr/lib/python3.11/re/__init__.py:272`       |
|   +5.4% |  +0.44ms | <0.1% |   8.1ms → 8.6ms | `_subx`                              | `/usr/lib/python3.11/re/__init__.py:315`       |
|  +12.9% |  +0.34ms | <0.1% |   2.6ms → 3.0ms | `__getitem__`                        | `/usr/lib/python3.11/typing.py:467`            |
|  +18.4% |  +0.34ms | <0.1% |   1.8ms → 2.2ms | `replace`                            | `/usr/lib/python3.11/dataclasses.py:1443`      |
|  +10.8% |  +0.23ms | <0.1% |   2.2ms → 2.4ms | `search`                             | `/usr/lib/python3.11/re/__init__.py:173`       |
|  +23.2% |  +0.16ms | <0.1% |   0.7ms → 0.8ms | `split`                              | `/usr/lib/python3.11/re/__init__.py:198`       |
|   +9.8% |  +0.12ms | <0.1% |   1.2ms → 1.3ms | `_process_class`                     | `/usr/lib/python3.11/dataclasses.py:884`       |
|  +19.4% |  +0.11ms | <0.1% |   0.6ms → 0.7ms | `__set_name__`                       | `/usr/lib/python3.11/enum.py:237`              |
|  +61.2% |  +0.11ms | <0.1% |   0.2ms → 0.3ms | `__init__`                           | `/usr/lib/python3.11/typing.py:992`            |
| +196.3% |  +0.10ms | <0.1% |   0.1ms → 0.2ms | `wrap`                               | `/usr/lib/python3.11/dataclasses.py:1209`      |
|   +7.6% |  +0.10ms | <0.1% |   1.3ms → 1.4ms | `_get_module_lock`                   | `<frozen importlib._bootstrap>:179`            |
| +574.1% |  +0.08ms | <0.1% |  14.7µs → 0.1ms | `_cparts`                            | `/usr/lib/python3.11/pathlib.py:570`           |
|  +14.0% |  +0.08ms | <0.1% |           0.6ms | `__enter__`                          | `<frozen importlib._bootstrap>:1028`           |
| +335.6% |  +0.08ms | <0.1% |  22.7µs → 0.1ms | `_signature_get_user_defined_method` | `/usr/lib/python3.11/inspect.py:1945`          |
|  +17.7% |  +0.06ms | <0.1% |   0.3ms → 0.4ms | `parse`                              | `/usr/lib/python3.11/re/_parser.py:970`        |
| +117.0% | +38.79µs | <0.1% |  33.2µs → 0.1ms | `<genexpr>`                          | `/usr/lib/python3.11/inspect.py:3018`          |

#### Improvements

Functions with the largest decrease in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

| Change |     Delta |           % |              Time | Function                         | Location                         |
| -----: | --------: | ----------: | ----------------: | -------------------------------- | -------------------------------- |
| -56.0% | -125.71ms | 1.1% → 0.5% |  224.3ms → 98.6ms | `__new__`                        | `<unknown>`                      |
| -79.5% |  -63.85ms | 0.4% → 0.1% |   80.3ms → 16.4ms | `from_iterable`                  | `<unknown>`                      |
|  -4.5% |  -44.17ms | 5.0% → 4.6% | 980.8ms → 936.6ms | `_stringify_ast_with_new_parent` | `./black/parsing.py:166 → 174`   |
| -16.1% |  -41.63ms | 1.3% → 1.1% | 257.9ms → 216.3ms | `generate_comments`              | `./black/comments.py:52`         |
|  -2.1% |  -28.35ms | 7.0% → 6.5% |     1.37s → 1.34s | `_stringify_ast`                 | `./black/parsing.py:174 → 182`   |
|  -1.8% |  -12.14ms | 3.4% → 3.1% | 659.5ms → 647.4ms | `leaves`                         | `./blib2to3/pytree.py:221 → 210` |
| -18.9% |   -6.45ms | 0.2% → 0.1% |   34.2ms → 27.7ms | `sub`                            | `<unknown>`                      |
| -34.3% |   -6.43ms |        0.1% |   18.8ms → 12.3ms | `_is_triple_quoted_string`       | `./black/lines.py:202 → 191`     |
| -21.7% |   -6.41ms | 0.2% → 0.1% |   29.6ms → 23.2ms | `is_def`                         | `./black/lines.py:160 → 149`     |
| -13.3% |   -4.94ms |        0.2% |   37.1ms → 32.2ms | `visit_simple_stmt`              | `./black/linegen.py:295`         |
|  -1.5% |   -4.82ms | 1.6% → 1.5% | 321.5ms → 316.7ms | `prefix`                         | `./blib2to3/pytree.py:480 → 469` |
| -25.7% |   -4.40ms |        0.1% |   17.1ms → 12.7ms | `is_name_token`                  | `./black/nodes.py:979 → 974`     |
|  -0.8% |   -4.09ms | 2.5% → 2.4% | 489.9ms → 485.8ms | `visit_default`                  | `./black/linegen.py:134`         |
|  -1.1% |   -3.87ms | 1.7% → 1.6% | 338.2ms → 334.3ms | `isinstance`                     | `<unknown>`                      |
|  -4.9% |   -3.53ms | 0.4% → 0.3% |   72.4ms → 68.9ms | `leaves`                         | `./blib2to3/pytree.py:462 → 451` |
|  -3.3% |   -3.10ms | 0.5% → 0.4% |   93.7ms → 90.6ms | `convert_one_fmt_off_pair`       | `./black/comments.py:177`        |
|  -0.6% |   -2.91ms | 2.5% → 2.4% | 493.2ms → 490.3ms | `append`                         | `./black/lines.py:63 → 52`       |
| -29.9% |   -2.64ms |       <0.1% |     8.8ms → 6.2ms | `sub_twice`                      | `./black/strings.py:28`          |
|  -2.6% |   -2.60ms |        0.5% |  100.9ms → 98.3ms | `join`                           | `<unknown>`                      |
|  -3.2% |   -2.32ms | 0.4% → 0.3% |   73.3ms → 70.9ms | `get_open_lsqb`                  | `./black/brackets.py:213`        |

##### Ours

| Change |    Delta |           % |              Time | Function                         | Location                             |
| -----: | -------: | ----------: | ----------------: | -------------------------------- | ------------------------------------ |
|  -4.5% | -44.17ms | 5.0% → 4.6% | 980.8ms → 936.6ms | `_stringify_ast_with_new_parent` | `./black/parsing.py:166 → 174`       |
| -16.1% | -41.63ms | 1.3% → 1.1% | 257.9ms → 216.3ms | `generate_comments`              | `./black/comments.py:52`             |
|  -2.1% | -28.35ms | 7.0% → 6.5% |     1.37s → 1.34s | `_stringify_ast`                 | `./black/parsing.py:174 → 182`       |
|  -1.8% | -12.14ms | 3.4% → 3.1% | 659.5ms → 647.4ms | `leaves`                         | `./blib2to3/pytree.py:221 → 210`     |
| -34.3% |  -6.43ms |        0.1% |   18.8ms → 12.3ms | `_is_triple_quoted_string`       | `./black/lines.py:202 → 191`         |
| -21.7% |  -6.41ms | 0.2% → 0.1% |   29.6ms → 23.2ms | `is_def`                         | `./black/lines.py:160 → 149`         |
| -13.3% |  -4.94ms |        0.2% |   37.1ms → 32.2ms | `visit_simple_stmt`              | `./black/linegen.py:295`             |
|  -1.5% |  -4.82ms | 1.6% → 1.5% | 321.5ms → 316.7ms | `prefix`                         | `./blib2to3/pytree.py:480 → 469`     |
| -25.7% |  -4.40ms |        0.1% |   17.1ms → 12.7ms | `is_name_token`                  | `./black/nodes.py:979 → 974`         |
|  -0.8% |  -4.09ms | 2.5% → 2.4% | 489.9ms → 485.8ms | `visit_default`                  | `./black/linegen.py:134`             |
|  -4.9% |  -3.53ms | 0.4% → 0.3% |   72.4ms → 68.9ms | `leaves`                         | `./blib2to3/pytree.py:462 → 451`     |
|  -3.3% |  -3.10ms | 0.5% → 0.4% |   93.7ms → 90.6ms | `convert_one_fmt_off_pair`       | `./black/comments.py:177`            |
|  -0.6% |  -2.91ms | 2.5% → 2.4% | 493.2ms → 490.3ms | `append`                         | `./black/lines.py:63 → 52`           |
| -29.9% |  -2.64ms |       <0.1% |     8.8ms → 6.2ms | `sub_twice`                      | `./black/strings.py:28`              |
|  -3.2% |  -2.32ms | 0.4% → 0.3% |   73.3ms → 70.9ms | `get_open_lsqb`                  | `./black/brackets.py:213`            |
| -10.6% |  -2.02ms |        0.1% |   19.1ms → 17.1ms | `__eq__`                         | `./blib2to3/pgen2/pgen.py:409 → 398` |
|  -8.4% |  -1.55ms |        0.1% |   18.6ms → 17.0ms | `is_import`                      | `./black/lines.py:134 → 123`         |
|  -2.6% |  -1.29ms | 0.3% → 0.2% |   50.0ms → 48.7ms | `__contains__`                   | `./black/mode.py:244 → 249`          |
|  -3.4% |  -1.16ms |        0.2% |   34.3ms → 33.1ms | `<lambda>`                       | `./black/lines.py:264 → 253`         |
|  -1.9% |  -1.10ms |        0.3% |   57.6ms → 56.5ms | `append_comment`                 | `./black/lines.py:392 → 381`         |

##### Native

| Change |     Delta |           % |              Time | Function           | Location    |
| -----: | --------: | ----------: | ----------------: | ------------------ | ----------- |
| -56.0% | -125.71ms | 1.1% → 0.5% |  224.3ms → 98.6ms | `__new__`          | `<unknown>` |
| -79.5% |  -63.85ms | 0.4% → 0.1% |   80.3ms → 16.4ms | `from_iterable`    | `<unknown>` |
| -18.9% |   -6.45ms | 0.2% → 0.1% |   34.2ms → 27.7ms | `sub`              | `<unknown>` |
|  -1.1% |   -3.87ms | 1.7% → 1.6% | 338.2ms → 334.3ms | `isinstance`       | `<unknown>` |
|  -2.6% |   -2.60ms |        0.5% |  100.9ms → 98.3ms | `join`             | `<unknown>` |
|  -2.7% |   -0.38ms |        0.1% |   14.4ms → 14.0ms | `loads`            | `<unknown>` |
| -22.8% |   -0.28ms |       <0.1% |     1.2ms → 1.0ms | `hasattr`          | `<unknown>` |
| -53.1% |   -0.17ms |       <0.1% |     0.3ms → 0.1ms | `find_frozen`      | `<unknown>` |
| -57.5% |   -0.07ms |       <0.1% |             0.1ms | `dir`              | `<unknown>` |
| -52.9% |  -36.42µs |       <0.1% |    0.1ms → 32.5µs | `lstat`            | `<unknown>` |
|  -7.1% |  -35.99µs |       <0.1% |             0.5ms | `release_lock`     | `<unknown>` |
|  -6.8% |  -35.55µs |       <0.1% |             0.5ms | `acquire_lock`     | `<unknown>` |
| -58.9% |  -33.13µs |       <0.1% |    0.1ms → 23.1µs | `divmod`           | `<unknown>` |
|  -2.6% |  -14.82µs |       <0.1% |             0.6ms | `ord`              | `<unknown>` |
|  -0.8% |  -14.53µs |       <0.1% |             1.9ms | `expandtabs`       | `<unknown>` |
|  -6.5% |  -14.17µs |       <0.1% |             0.2ms | `_abc_init`        | `<unknown>` |
| -82.3% |  -12.04µs |       <0.1% |    14.6µs → 2.6µs | `removeprefix`     | `<unknown>` |
| -14.2% |  -11.08µs |       <0.1% |             0.1ms | `__contains__`     | `<unknown>` |
| -54.5% |   -9.29µs |       <0.1% |    17.0µs → 7.7µs | `register_at_fork` | `<unknown>` |
| -17.6% |   -7.20µs |       <0.1% |   41.0µs → 33.8µs | `repr`             | `<unknown>` |

##### Standard library

| Change |   Delta |     % |            Time | Function             | Location                                      |
| -----: | ------: | ----: | --------------: | -------------------- | --------------------------------------------- |
|  -9.2% | -1.31ms |  0.1% | 14.2ms → 12.9ms | `_parse`             | `/usr/lib/python3.11/re/_parser.py:507`       |
| -11.1% | -0.94ms | <0.1% |   8.5ms → 7.6ms | `_compile`           | `/usr/lib/python3.11/re/_compiler.py:37`      |
| -34.9% | -0.92ms | <0.1% |   2.6ms → 1.7ms | `_is_dunder`         | `/usr/lib/python3.11/typing.py:1226`          |
| -42.2% | -0.79ms | <0.1% |   1.9ms → 1.1ms | `_type_check`        | `/usr/lib/python3.11/typing.py:168`           |
| -32.0% | -0.74ms | <0.1% |   2.3ms → 1.6ms | `__setattr__`        | `/usr/lib/python3.11/typing.py:1277`          |
|  -8.2% | -0.53ms | <0.1% |   6.5ms → 5.9ms | `__getitem__`        | `/usr/lib/python3.11/re/_parser.py:162`       |
| -36.4% | -0.52ms | <0.1% |   1.4ms → 0.9ms | `__init__`           | `/usr/lib/python3.11/typing.py:1333`          |
| -56.2% | -0.43ms | <0.1% |   0.8ms → 0.3ms | `__hash__`           | `/usr/lib/python3.11/typing.py:1351`          |
| -10.1% | -0.42ms | <0.1% |   4.2ms → 3.8ms | `find_spec`          | `<frozen importlib._bootstrap_external>:1604` |
|  -9.3% | -0.42ms | <0.1% |   4.5ms → 4.1ms | `inner`              | `/usr/lib/python3.11/typing.py:338`           |
| -64.6% | -0.41ms | <0.1% |   0.6ms → 0.2ms | `__eq__`             | `/usr/lib/python3.11/typing.py:1345`          |
| -92.3% | -0.36ms | <0.1% |  0.4ms → 29.8µs | `<module>`           | `/usr/lib/python3.11/threading.py:1`          |
| -10.8% | -0.34ms | <0.1% |   3.1ms → 2.8ms | `getwidth`           | `/usr/lib/python3.11/re/_parser.py:172`       |
|  -8.0% | -0.25ms | <0.1% |   3.1ms → 2.8ms | `<listcomp>`         | `<frozen importlib._bootstrap_external>:128`  |
| -56.1% | -0.24ms | <0.1% |   0.4ms → 0.2ms | `__getitem__`        | `/usr/lib/python3.11/typing.py:1531`          |
| -40.0% | -0.24ms | <0.1% |   0.6ms → 0.4ms | `opengroup`          | `/usr/lib/python3.11/re/_parser.py:82`        |
|  -2.9% | -0.22ms | <0.1% |   7.7ms → 7.4ms | `get`                | `/usr/lib/python3.11/re/_parser.py:252`       |
| -31.2% | -0.21ms | <0.1% |   0.7ms → 0.5ms | `__init__`           | `/usr/lib/python3.11/typing.py:1238`          |
| -17.4% | -0.20ms | <0.1% |   1.2ms → 1.0ms | `_init_module_attrs` | `<frozen importlib._bootstrap>:493`           |
|  -8.4% | -0.20ms | <0.1% |   2.4ms → 2.2ms | `_parse_sub`         | `/usr/lib/python3.11/re/_parser.py:447`       |

### Total time

#### Regressions

Functions with the largest increase in time spent within the function and its callees, counting recursive calls once. Categories account for at least 1.0% of self time on the base or the current side.

| Change |     Delta |             % |            Time | Function                 | Location                                                    |
| -----: | --------: | ------------: | --------------: | ------------------------ | ----------------------------------------------------------- |
|  +6.4% |   +1.038s | 83.0% → 84.1% | 16.28s → 17.32s | `_format_str_once`       | `./black/__init__.py:1236 → 1215`                           |
|  +5.1% | +981.87ms | 98.2% → 98.4% | 19.26s → 20.24s | `reformat_one`           | `./black/__init__.py:860 → 865`                             |
|  +5.1% | +981.54ms | 98.2% → 98.4% | 19.26s → 20.24s | `format_file_in_place`   | `./black/__init__.py:917 → 922`                             |
|  +9.0% | +981.54ms | 55.5% → 57.7% | 10.89s → 11.87s | `format_str`             | `./black/__init__.py:1189 → 1168`                           |
|  +5.1% | +981.07ms | 98.2% → 98.4% | 19.26s → 20.25s | `invoke`                 | `/venv/lib/python3.11/site-packages/click/core.py:1400`     |
|  +5.1% | +981.07ms | 98.2% → 98.4% | 19.26s → 20.25s | `invoke`                 | `/venv/lib/python3.11/site-packages/click/core.py:861`      |
|  +5.1% | +981.06ms | 98.2% → 98.4% | 19.26s → 20.25s | `new_func`               | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |
|  +5.1% | +981.05ms | 98.2% → 98.4% | 19.26s → 20.25s | `main`                   | `./black/__init__.py:244 → 240`                             |
|  +5.1% | +980.90ms | 98.2% → 98.3% | 19.26s → 20.24s | `format_file_contents`   | `./black/__init__.py:1054 → 1059`                           |
|  +5.1% | +980.45ms | 98.2% → 98.4% | 19.27s → 20.25s | `patched_main`           | `./black/__init__.py:1594 → 1580`                           |
|  +5.1% | +980.44ms | 98.2% → 98.4% | 19.27s → 20.25s | `__call__`               | `/venv/lib/python3.11/site-packages/click/core.py:1651`     |
|  +5.1% | +980.44ms | 98.2% → 98.4% | 19.27s → 20.25s | `main`                   | `/venv/lib/python3.11/site-packages/click/core.py:1483`     |
|  +4.9% | +964.21ms |        100.0% | 19.62s → 20.58s | `<code object <module>>` | `<unknown>`                                                 |
|  +4.9% | +964.12ms |        100.0% | 19.62s → 20.58s | `exec`                   | `<unknown>`                                                 |
|  +4.9% | +964.12ms |        100.0% | 19.62s → 20.58s | `<module>`               | `/venv/bin/black:1`                                         |
|  +9.7% | +580.20ms | 30.4% → 31.8% |   5.95s → 6.53s | `parse_string`           | `./blib2to3/pgen2/driver.py:198`                            |
|  +9.7% | +580.16ms | 30.4% → 31.8% |   5.96s → 6.54s | `lib2to3_parse`          | `./black/parsing.py:55`                                     |
|  +9.7% | +579.75ms | 30.4% → 31.7% |   5.95s → 6.53s | `parse_tokens`           | `./blib2to3/pgen2/driver.py:114`                            |
| +10.8% | +458.12ms | 21.6% → 22.8% |   4.24s → 4.70s | `addtoken`               | `./blib2to3/pgen2/parse.py:242 → 230`                       |
| +11.2% | +429.29ms | 19.5% → 20.7% |   3.83s → 4.25s | `_addtoken`              | `./blib2to3/pgen2/parse.py:290 → 278`                       |

##### Ours

|  Change |     Delta |             % |              Time | Function               | Location                              |
| ------: | --------: | ------------: | ----------------: | ---------------------- | ------------------------------------- |
|   +6.4% |   +1.038s | 83.0% → 84.1% |   16.28s → 17.32s | `_format_str_once`     | `./black/__init__.py:1236 → 1215`     |
|   +5.1% | +981.87ms | 98.2% → 98.4% |   19.26s → 20.24s | `reformat_one`         | `./black/__init__.py:860 → 865`       |
|   +5.1% | +981.54ms | 98.2% → 98.4% |   19.26s → 20.24s | `format_file_in_place` | `./black/__init__.py:917 → 922`       |
|   +9.0% | +981.54ms | 55.5% → 57.7% |   10.89s → 11.87s | `format_str`           | `./black/__init__.py:1189 → 1168`     |
|   +5.1% | +981.05ms | 98.2% → 98.4% |   19.26s → 20.25s | `main`                 | `./black/__init__.py:244 → 240`       |
|   +5.1% | +980.90ms | 98.2% → 98.3% |   19.26s → 20.24s | `format_file_contents` | `./black/__init__.py:1054 → 1059`     |
|   +5.1% | +980.45ms | 98.2% → 98.4% |   19.27s → 20.25s | `patched_main`         | `./black/__init__.py:1594 → 1580`     |
|   +4.9% | +964.12ms |        100.0% |   19.62s → 20.58s | `<module>`             | `/venv/bin/black:1`                   |
|   +9.7% | +580.20ms | 30.4% → 31.8% |     5.95s → 6.53s | `parse_string`         | `./blib2to3/pgen2/driver.py:198`      |
|   +9.7% | +580.16ms | 30.4% → 31.8% |     5.96s → 6.54s | `lib2to3_parse`        | `./black/parsing.py:55`               |
|   +9.7% | +579.75ms | 30.4% → 31.7% |     5.95s → 6.53s | `parse_tokens`         | `./blib2to3/pgen2/driver.py:114`      |
|  +10.8% | +458.12ms | 21.6% → 22.8% |     4.24s → 4.70s | `addtoken`             | `./blib2to3/pgen2/parse.py:242 → 230` |
|  +11.2% | +429.29ms | 19.5% → 20.7% |     3.83s → 4.25s | `_addtoken`            | `./blib2to3/pgen2/parse.py:290 → 278` |
| +241.7% | +321.53ms |   0.7% → 2.2% | 133.0ms → 454.5ms | `__init__`             | `./blib2to3/pytree.py:400 → 389`      |
|  +22.1% | +262.00ms |   6.1% → 7.0% |     1.19s → 1.45s | `convert`              | `./blib2to3/pytree.py:486 → 475`      |
|  +31.7% | +216.60ms |   3.5% → 4.4% | 682.6ms → 899.2ms | `shift`                | `./blib2to3/pgen2/parse.py:373 → 361` |
|  +16.6% | +196.39ms |   6.0% → 6.7% |     1.18s → 1.38s | `transform_line`       | `./black/linegen.py:601`              |
|   +3.0% | +182.23ms | 31.0% → 30.4% |     6.08s → 6.26s | `visit`                | `./black/nodes.py:163 → 152`          |
|   +3.0% | +181.21ms | 30.9% → 30.4% |     6.07s → 6.25s | `visit_default`        | `./black/linegen.py:134`              |
|   +3.0% | +181.17ms | 30.9% → 30.3% |     6.06s → 6.24s | `visit_default`        | `./black/nodes.py:187 → 176`          |

##### Native

| Change |     Delta |           % |              Time | Function                 | Location    |
| -----: | --------: | ----------: | ----------------: | ------------------------ | ----------- |
|  +4.9% | +964.21ms |      100.0% |   19.62s → 20.58s | `<code object <module>>` | `<unknown>` |
|  +4.9% | +964.12ms |      100.0% |   19.62s → 20.58s | `exec`                   | `<unknown>` |
|  +6.9% |  +85.73ms | 6.3% → 6.4% |     1.24s → 1.33s | `next`                   | `<unknown>` |
|  +9.0% |  +20.47ms |        1.2% | 226.5ms → 246.9ms | `extend`                 | `<unknown>` |
| +12.8% |  +20.12ms | 0.8% → 0.9% | 157.6ms → 177.7ms | `match`                  | `<unknown>` |
|  +8.8% |  +17.34ms |        1.0% | 196.1ms → 213.5ms | `compile`                | `<unknown>` |
|  +4.0% |  +13.85ms |        1.7% | 342.3ms → 356.2ms | `len`                    | `<unknown>` |
|  +3.2% |  +13.12ms |        2.1% | 416.2ms → 429.3ms | `append`                 | `<unknown>` |
|  +3.1% |   +9.80ms |        1.6% | 318.6ms → 328.4ms | `any`                    | `<unknown>` |
|  +4.6% |   +8.02ms |        0.9% | 173.9ms → 181.9ms | `pop`                    | `<unknown>` |
|  +5.2% |   +7.34ms |        0.7% | 141.2ms → 148.5ms | `getattr`                | `<unknown>` |
| +10.5% |   +5.47ms |        0.3% |   52.0ms → 57.4ms | `strip`                  | `<unknown>` |
|  +3.0% |   +5.08ms |        0.9% | 171.5ms → 176.5ms | `id`                     | `<unknown>` |
| +16.9% |   +4.92ms | 0.1% → 0.2% |   29.1ms → 34.0ms | `add`                    | `<unknown>` |
|  +8.1% |   +4.64ms |        0.3% |   57.7ms → 62.3ms | `count`                  | `<unknown>` |
| +22.9% |   +3.98ms |        0.1% |   17.4ms → 21.4ms | `readline`               | `<unknown>` |
|  +8.4% |   +3.80ms |        0.2% |   45.4ms → 49.2ms | `endswith`               | `<unknown>` |
|  +4.2% |   +3.18ms |        0.4% |   75.6ms → 78.8ms | `get`                    | `<unknown>` |
| +14.1% |   +1.92ms |        0.1% |   13.7ms → 15.6ms | `values`                 | `<unknown>` |
|  +6.8% |   +1.86ms |        0.1% |   27.5ms → 29.4ms | `setdefault`             | `<unknown>` |

##### Standard library

| Change |    Delta |     % |              Time | Function         | Location                                       |
| -----: | -------: | ----: | ----------------: | ---------------- | ---------------------------------------------- |
|  +9.1% | +17.66ms |  1.0% | 194.5ms → 212.2ms | `parse`          | `/usr/lib/python3.11/ast.py:33`                |
|  +5.9% |  +6.68ms |  0.6% | 113.1ms → 119.8ms | `debug`          | `/usr/lib/python3.11/logging/__init__.py:1467` |
| +10.2% |  +4.01ms |  0.2% |   39.2ms → 43.2ms | `isEnabledFor`   | `/usr/lib/python3.11/logging/__init__.py:1734` |
|  +4.7% |  +2.63ms |  0.3% |   55.9ms → 58.5ms | `__hash__`       | `/usr/lib/python3.11/enum.py:1229`             |
| +29.6% |  +1.58ms | <0.1% |     5.4ms → 6.9ms | `get_data`       | `<frozen importlib._bootstrap_external>:1127`  |
|  +4.1% |  +1.26ms |  0.2% |   30.8ms → 32.1ms | `cast`           | `/usr/lib/python3.11/typing.py:2214`           |
| +19.4% |  +1.25ms | <0.1% |     6.5ms → 7.7ms | `search`         | `/usr/lib/python3.11/re/__init__.py:173`       |
|  +8.6% |  +1.09ms |  0.1% |   12.7ms → 13.8ms | `wrap`           | `/usr/lib/python3.11/dataclasses.py:1209`      |
|  +7.8% |  +0.99ms |  0.1% |   12.6ms → 13.6ms | `_process_class` | `/usr/lib/python3.11/dataclasses.py:884`       |
|  +3.3% |  +0.87ms |  0.1% |   26.5ms → 27.3ms | `get_code`       | `<frozen importlib._bootstrap_external>:1007`  |
| +21.8% |  +0.73ms | <0.1% |     3.3ms → 4.1ms | `split`          | `/usr/lib/python3.11/re/__init__.py:198`       |
| +35.7% |  +0.70ms | <0.1% |     2.0ms → 2.7ms | `<module>`       | `/usr/lib/python3.11/hashlib.py:1`             |
| +22.1% |  +0.66ms | <0.1% |     3.0ms → 3.6ms | `_init_fn`       | `/usr/lib/python3.11/dataclasses.py:528`       |
| +10.9% |  +0.63ms | <0.1% |     5.8ms → 6.4ms | `_create_fn`     | `/usr/lib/python3.11/dataclasses.py:413`       |
| +40.6% |  +0.58ms | <0.1% |     1.4ms → 2.0ms | `create_module`  | `<frozen importlib._bootstrap_external>:1231`  |
| +11.8% |  +0.54ms | <0.1% |     4.6ms → 5.1ms | `__getitem__`    | `/usr/lib/python3.11/typing.py:467`            |
|  +6.4% |  +0.47ms | <0.1% |     7.4ms → 7.9ms | `dataclass`      | `/usr/lib/python3.11/dataclasses.py:1192`      |
|  +5.5% |  +0.46ms | <0.1% |     8.2ms → 8.7ms | `_subx`          | `/usr/lib/python3.11/re/__init__.py:315`       |
| +14.8% |  +0.43ms | <0.1% |     2.9ms → 3.4ms | `replace`        | `/usr/lib/python3.11/dataclasses.py:1443`      |
| +18.9% |  +0.43ms | <0.1% |     2.3ms → 2.7ms | `<module>`       | `/usr/lib/python3.11/pickle.py:1`              |

#### Improvements

Functions with the largest decrease in time spent within the function and its callees, counting recursive calls once. Categories account for at least 1.0% of self time on the base or the current side.

| Change |     Delta |             % |              Time | Function                         | Location                                     |
| -----: | --------: | ------------: | ----------------: | -------------------------------- | -------------------------------------------- |
| -55.6% | -125.68ms |   1.2% → 0.5% | 226.0ms → 100.3ms | `__new__`                        | `<unknown>`                                  |
| -33.0% | -117.49ms |   1.8% → 1.2% | 356.2ms → 238.7ms | `__new__`                        | `./blib2to3/pytree.py:81 → 70`               |
|  -2.7% |  -75.21ms | 14.2% → 13.1% |     2.78s → 2.70s | `join`                           | `<unknown>`                                  |
|  -2.7% |  -72.66ms | 13.7% → 12.7% |     2.68s → 2.61s | `_stringify_ast`                 | `./black/parsing.py:174 → 182`               |
|  -2.7% |  -68.51ms | 12.8% → 11.9% |     2.52s → 2.45s | `_stringify_ast_with_new_parent` | `./black/parsing.py:166 → 174`               |
| -79.5% |  -63.85ms |   0.4% → 0.1% |   80.3ms → 16.4ms | `from_iterable`                  | `<unknown>`                                  |
|  -2.0% |  -58.25ms | 15.1% → 14.1% |     2.97s → 2.91s | `assert_equivalent`              | `./black/__init__.py:1524 → 1510`            |
|  -4.9% |  -16.83ms |   1.8% → 1.6% | 346.0ms → 329.2ms | `_call_with_frames_removed`      | `<frozen importlib._bootstrap>:233`          |
|  -4.9% |  -16.81ms |   1.8% → 1.6% | 346.0ms → 329.2ms | `<module>`                       | `./black/__init__.py:1`                      |
|  -4.8% |  -16.52ms |   1.8% → 1.6% | 346.3ms → 329.8ms | `exec_module`                    | `<frozen importlib._bootstrap_external>:934` |
|  -4.8% |  -16.52ms |   1.8% → 1.6% | 346.4ms → 329.9ms | `_load_unlocked`                 | `<frozen importlib._bootstrap>:666`          |
|  -4.7% |  -16.38ms |   1.8% → 1.6% | 346.9ms → 330.5ms | `_find_and_load_unlocked`        | `<frozen importlib._bootstrap>:1122`         |
|  -4.7% |  -16.36ms |   1.8% → 1.6% | 346.9ms → 330.6ms | `_find_and_load`                 | `<frozen importlib._bootstrap>:1167`         |
|  -2.1% |  -15.66ms |   3.7% → 3.5% | 731.9ms → 716.2ms | `leaves`                         | `./blib2to3/pytree.py:221 → 210`             |
|  -7.1% |  -13.16ms |   0.9% → 0.8% | 185.7ms → 172.6ms | `<module>`                       | `./black/comments.py:1`                      |
|  -6.7% |  -12.30ms |   0.9% → 0.8% | 183.6ms → 171.3ms | `<module>`                       | `./black/nodes.py:1`                         |
|  -1.4% |  -12.28ms |   4.5% → 4.2% | 884.4ms → 872.2ms | `convert_one_fmt_off_pair`       | `./black/comments.py:177`                    |
|  -1.4% |  -12.27ms |   4.5% → 4.2% | 884.5ms → 872.2ms | `normalize_fmt_off`              | `./black/comments.py:168`                    |
| -16.7% |   -8.60ms |   0.3% → 0.2% |   51.5ms → 42.9ms | `sub_twice`                      | `./black/strings.py:28`                      |
| -14.9% |   -8.23ms |   0.3% → 0.2% |   55.4ms → 47.2ms | `_handle_fromlist`               | `<frozen importlib._bootstrap>:1209`         |

##### Ours

| Change |     Delta |             % |              Time | Function                         | Location                             |
| -----: | --------: | ------------: | ----------------: | -------------------------------- | ------------------------------------ |
| -33.0% | -117.49ms |   1.8% → 1.2% | 356.2ms → 238.7ms | `__new__`                        | `./blib2to3/pytree.py:81 → 70`       |
|  -2.7% |  -72.66ms | 13.7% → 12.7% |     2.68s → 2.61s | `_stringify_ast`                 | `./black/parsing.py:174 → 182`       |
|  -2.7% |  -68.51ms | 12.8% → 11.9% |     2.52s → 2.45s | `_stringify_ast_with_new_parent` | `./black/parsing.py:166 → 174`       |
|  -2.0% |  -58.25ms | 15.1% → 14.1% |     2.97s → 2.91s | `assert_equivalent`              | `./black/__init__.py:1524 → 1510`    |
|  -4.9% |  -16.81ms |   1.8% → 1.6% | 346.0ms → 329.2ms | `<module>`                       | `./black/__init__.py:1`              |
|  -2.1% |  -15.66ms |   3.7% → 3.5% | 731.9ms → 716.2ms | `leaves`                         | `./blib2to3/pytree.py:221 → 210`     |
|  -7.1% |  -13.16ms |   0.9% → 0.8% | 185.7ms → 172.6ms | `<module>`                       | `./black/comments.py:1`              |
|  -6.7% |  -12.30ms |   0.9% → 0.8% | 183.6ms → 171.3ms | `<module>`                       | `./black/nodes.py:1`                 |
|  -1.4% |  -12.28ms |   4.5% → 4.2% | 884.4ms → 872.2ms | `convert_one_fmt_off_pair`       | `./black/comments.py:177`            |
|  -1.4% |  -12.27ms |   4.5% → 4.2% | 884.5ms → 872.2ms | `normalize_fmt_off`              | `./black/comments.py:168`            |
| -16.7% |   -8.60ms |   0.3% → 0.2% |   51.5ms → 42.9ms | `sub_twice`                      | `./black/strings.py:28`              |
|  -9.3% |   -7.06ms |   0.4% → 0.3% |   76.1ms → 69.1ms | `normalize_string_quotes`        | `./black/strings.py:169`             |
| -26.6% |   -6.84ms |          0.1% |   25.7ms → 18.8ms | `_is_triple_quoted_string`       | `./black/lines.py:202 → 191`         |
| -21.7% |   -6.41ms |   0.2% → 0.1% |   29.6ms → 23.2ms | `is_def`                         | `./black/lines.py:160 → 149`         |
| -14.6% |   -5.88ms |          0.2% |   40.3ms → 34.4ms | `<module>`                       | `./blib2to3/pygram.py:1`             |
| -14.8% |   -5.87ms |          0.2% |   39.7ms → 33.8ms | `<module>`                       | `./blib2to3/pgen2/driver.py:1`       |
| -23.5% |   -5.47ms |          0.1% |   23.3ms → 17.8ms | `visit_test`                     | `./black/linegen.py:160`             |
|  -4.8% |   -5.09ms |          0.5% | 106.4ms → 101.3ms | `parse`                          | `./blib2to3/pgen2/pgen.py:175 → 164` |
|  -4.6% |   -4.97ms |          0.5% | 107.3ms → 102.4ms | `__init__`                       | `./blib2to3/pgen2/pgen.py:34 → 23`   |
|  -3.5% |   -4.53ms |   0.7% → 0.6% | 130.8ms → 126.3ms | `generate_grammar`               | `./blib2to3/pgen2/pgen.py:426 → 415` |

##### Native

| Change |     Delta |             % |              Time | Function             | Location    |
| -----: | --------: | ------------: | ----------------: | -------------------- | ----------- |
| -55.6% | -125.68ms |   1.2% → 0.5% | 226.0ms → 100.3ms | `__new__`            | `<unknown>` |
|  -2.7% |  -75.21ms | 14.2% → 13.1% |     2.78s → 2.70s | `join`               | `<unknown>` |
| -79.5% |  -63.85ms |   0.4% → 0.1% |   80.3ms → 16.4ms | `from_iterable`      | `<unknown>` |
| -13.3% |   -7.94ms |          0.3% |   59.8ms → 51.9ms | `__import__`         | `<unknown>` |
| -14.0% |   -6.00ms |          0.2% |   42.8ms → 36.8ms | `sub`                | `<unknown>` |
|  -8.8% |   -4.58ms |   0.3% → 0.2% |   52.2ms → 47.6ms | `__build_class__`    | `<unknown>` |
|  -1.1% |   -3.88ms |   1.7% → 1.6% | 338.5ms → 334.6ms | `isinstance`         | `<unknown>` |
| -36.0% |   -0.67ms |         <0.1% |     1.9ms → 1.2ms | `hasattr`            | `<unknown>` |
|  -2.7% |   -0.38ms |          0.1% |   14.4ms → 14.0ms | `loads`              | `<unknown>` |
| -53.1% |   -0.17ms |         <0.1% |     0.3ms → 0.1ms | `find_frozen`        | `<unknown>` |
| -25.7% |   -0.08ms |         <0.1% |     0.3ms → 0.2ms | `_abc_subclasscheck` | `<unknown>` |
| -82.0% |   -0.08ms |         <0.1% |    0.1ms → 18.0µs | `_abc_register`      | `<unknown>` |
| -57.5% |   -0.07ms |         <0.1% |             0.1ms | `dir`                | `<unknown>` |
| -56.7% |   -0.06ms |         <0.1% |    0.1ms → 48.8µs | `repr`               | `<unknown>` |
| -52.9% |  -36.42µs |         <0.1% |    0.1ms → 32.5µs | `lstat`              | `<unknown>` |
|  -7.1% |  -35.99µs |         <0.1% |             0.5ms | `release_lock`       | `<unknown>` |
|  -6.8% |  -35.55µs |         <0.1% |             0.5ms | `acquire_lock`       | `<unknown>` |
| -58.9% |  -33.13µs |         <0.1% |    0.1ms → 23.1µs | `divmod`             | `<unknown>` |
|  -7.7% |  -25.07µs |         <0.1% |             0.3ms | `all`                | `<unknown>` |
|  -2.6% |  -14.82µs |         <0.1% |             0.6ms | `ord`                | `<unknown>` |

##### Standard library

| Change |    Delta |           % |              Time | Function                    | Location                                     |
| -----: | -------: | ----------: | ----------------: | --------------------------- | -------------------------------------------- |
|  -4.9% | -16.83ms | 1.8% → 1.6% | 346.0ms → 329.2ms | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233`          |
|  -4.8% | -16.52ms | 1.8% → 1.6% | 346.3ms → 329.8ms | `exec_module`               | `<frozen importlib._bootstrap_external>:934` |
|  -4.8% | -16.52ms | 1.8% → 1.6% | 346.4ms → 329.9ms | `_load_unlocked`            | `<frozen importlib._bootstrap>:666`          |
|  -4.7% | -16.38ms | 1.8% → 1.6% | 346.9ms → 330.5ms | `_find_and_load_unlocked`   | `<frozen importlib._bootstrap>:1122`         |
|  -4.7% | -16.36ms | 1.8% → 1.6% | 346.9ms → 330.6ms | `_find_and_load`            | `<frozen importlib._bootstrap>:1167`         |
| -14.9% |  -8.23ms | 0.3% → 0.2% |   55.4ms → 47.2ms | `_handle_fromlist`          | `<frozen importlib._bootstrap>:1209`         |
| -33.1% |  -7.78ms |        0.1% |   23.5ms → 15.7ms | `inner`                     | `/usr/lib/python3.11/typing.py:338`          |
|  -7.1% |  -5.71ms |        0.4% |   80.6ms → 74.9ms | `compile`                   | `/usr/lib/python3.11/re/__init__.py:225`     |
|  -6.9% |  -5.63ms |        0.4% |   81.2ms → 75.6ms | `compile`                   | `/usr/lib/python3.11/re/_compiler.py:738`    |
|  -5.3% |  -4.67ms | 0.5% → 0.4% |   88.6ms → 84.0ms | `_compile`                  | `/usr/lib/python3.11/re/__init__.py:272`     |
| -37.2% |  -3.45ms |       <0.1% |     9.3ms → 5.8ms | `__init__`                  | `/usr/lib/python3.11/typing.py:1333`         |
| -60.1% |  -3.42ms |       <0.1% |     5.7ms → 2.3ms | `__getitem__`               | `/usr/lib/python3.11/typing.py:1531`         |
| -67.7% |  -3.18ms |       <0.1% |     4.7ms → 1.5ms | `copy_with`                 | `/usr/lib/python3.11/typing.py:1540`         |
|  -5.9% |  -3.04ms | 0.3% → 0.2% |   51.6ms → 48.6ms | `_parse_sub`                | `/usr/lib/python3.11/re/_parser.py:447`      |
|  -5.9% |  -3.03ms | 0.3% → 0.2% |   51.1ms → 48.0ms | `_parse`                    | `/usr/lib/python3.11/re/_parser.py:507`      |
|  -5.7% |  -2.97ms | 0.3% → 0.2% |   52.3ms → 49.4ms | `parse`                     | `/usr/lib/python3.11/re/_parser.py:970`      |
|  -9.5% |  -2.65ms |        0.1% |   27.9ms → 25.3ms | `_code`                     | `/usr/lib/python3.11/re/_compiler.py:571`    |
| -10.5% |  -2.63ms |        0.1% |   24.9ms → 22.3ms | `_compile`                  | `/usr/lib/python3.11/re/_compiler.py:37`     |
| -37.2% |  -2.56ms |       <0.1% |     6.9ms → 4.3ms | `<module>`                  | `/usr/lib/python3.11/tempfile.py:1`          |
| -35.9% |  -2.22ms |       <0.1% |     6.2ms → 4.0ms | `_type_check`               | `/usr/lib/python3.11/typing.py:168`          |

#### Callers

Callers with the largest change in calls to each function. Inlining can make caller attribution imprecise.

##### `compile` (`<unknown>`)

| Change | Delta |   Calls | Caller     | Location                            |
| -----: | ----: | ------: | ---------- | ----------------------------------- |
|  -8.9% |    -5 | 56 → 51 | `__init__` | `/usr/lib/python3.11/typing.py:818` |

##### `len` (`<unknown>`)

| Change | Delta |     Calls | Caller           | Location                             |
| -----: | ----: | --------: | ---------------- | ------------------------------------ |
| -42.3% |   -47 |  111 → 64 | `_check_generic` | `/usr/lib/python3.11/typing.py:266`  |
| -96.2% |   -25 |    26 → 1 | `__getitem__`    | `/usr/lib/python3.11/typing.py:1615` |
|  +2.7% |    +4 | 146 → 150 | `_is_dunder`     | `/usr/lib/python3.11/enum.py:47`     |
|  +1.5% |    +4 | 266 → 270 | `_is_private`    | `/usr/lib/python3.11/enum.py:78`     |
|  +1.5% |    +2 | 133 → 135 | `_is_sunder`     | `/usr/lib/python3.11/enum.py:58`     |

##### `append` (`<unknown>`)

| Change | Delta |   Calls | Caller                | Location                            |
| -----: | ----: | ------: | --------------------- | ----------------------------------- |
|  +2.2% |    +2 | 91 → 93 | `__setitem__`         | `/usr/lib/python3.11/enum.py:356`   |
|  +1.4% |    +1 | 69 → 70 | `__set_name__`        | `/usr/lib/python3.11/enum.py:237`   |
|  -1.9% |    -1 | 52 → 51 | `_collect_parameters` | `/usr/lib/python3.11/typing.py:245` |

##### `any` (`<unknown>`)

|  Change | Delta |   Calls | Caller                     | Location                          |
| ------: | ----: | ------: | -------------------------- | --------------------------------- |
| removed |    -6 |   6 → 0 | `bracket_split_build_line` | `./black/linegen.py:1082`         |
|     new |    +6 |   0 → 6 | `_ensure_trailing_comma`   | `./black/linegen.py:1082`         |
|   +4.5% |    +1 | 22 → 23 | `__setitem__`              | `/usr/lib/python3.11/enum.py:356` |

##### `getattr` (`<unknown>`)

| Change | Delta |     Calls | Caller                | Location                             |
| -----: | ----: | --------: | --------------------- | ------------------------------------ |
| -24.0% |   -42 | 175 → 133 | `_collect_parameters` | `/usr/lib/python3.11/typing.py:245`  |
|    new |    +1 |     0 → 1 | `__typing_subst__`    | `/usr/lib/python3.11/typing.py:1006` |

##### `endswith` (`<unknown>`)

| Change | Delta |       Calls | Caller       | Location                             |
| -----: | ----: | ----------: | ------------ | ------------------------------------ |
| -27.1% |  -349 | 1,287 → 938 | `_is_dunder` | `/usr/lib/python3.11/typing.py:1226` |

##### `get` (`<unknown>`)

| Change | Delta |     Calls | Caller         | Location                          |
| -----: | ----: | --------: | -------------- | --------------------------------- |
|  +1.2% |    +2 | 168 → 170 | `__set_name__` | `/usr/lib/python3.11/enum.py:237` |
|  +0.9% |    +1 | 107 → 108 | `__setattr__`  | `/usr/lib/python3.11/enum.py:831` |

##### `setdefault` (`<unknown>`)

| Change | Delta |   Calls | Caller         | Location                          |
| -----: | ----: | ------: | -------------- | --------------------------------- |
|  +1.4% |    +1 | 69 → 70 | `__set_name__` | `/usr/lib/python3.11/enum.py:237` |

##### `__hash__` (`/usr/lib/python3.11/enum.py:1229`)

| Change | Delta |     Calls | Caller      | Location                    |
| -----: | ----: | --------: | ----------- | --------------------------- |
| -15.0% |   -18 | 120 → 102 | `<genexpr>` | `./black/mode.py:189 → 193` |

##### `__new__` (`<unknown>`)

| Change | Delta |   Calls | Caller         | Location                          |
| -----: | ----: | ------: | -------------- | --------------------------------- |
|  +1.6% |    +1 | 64 → 65 | `__set_name__` | `/usr/lib/python3.11/enum.py:237` |

##### `join` (`<unknown>`)

|  Change | Delta | Calls | Caller     | Location                             |
| ------: | ----: | ----: | ---------- | ------------------------------------ |
| removed |    -5 | 5 → 0 | `__repr__` | `/usr/lib/python3.11/typing.py:1475` |

##### `is_def` (`./black/lines.py:149`)

|  Change | Delta |   Calls | Caller                     | Location                  |
| ------: | ----: | ------: | -------------------------- | ------------------------- |
| removed |  -324 | 324 → 0 | `bracket_split_build_line` | `./black/linegen.py:1082` |
|     new |  +324 | 0 → 324 | `_ensure_trailing_comma`   | `./black/linegen.py:1082` |

##### `sub` (`<unknown>`)

| Change | Delta | Calls | Caller | Location                                 |
| -----: | ----: | ----: | ------ | ---------------------------------------- |
| -62.5% |    -5 | 8 → 3 | `sub`  | `/usr/lib/python3.11/re/__init__.py:178` |

##### `isinstance` (`<unknown>`)

| Change | Delta |     Calls | Caller                | Location                             |
| -----: | ----: | --------: | --------------------- | ------------------------------------ |
| -63.4% |  -490 | 773 → 283 | `__eq__`              | `/usr/lib/python3.11/typing.py:1345` |
| -31.0% |  -242 | 781 → 539 | `_type_check`         | `/usr/lib/python3.11/typing.py:168`  |
| -28.4% |  -123 | 433 → 310 | `_collect_parameters` | `/usr/lib/python3.11/typing.py:245`  |
| -26.2% |  -122 | 466 → 344 | `_type_convert`       | `/usr/lib/python3.11/typing.py:159`  |
| -42.3% |   -88 | 208 → 120 | `__eq__`              | `/usr/lib/python3.11/typing.py:1632` |

##### `hasattr` (`<unknown>`)

| Change | Delta |     Calls | Caller                | Location                            |
| -----: | ----: | --------: | --------------------- | ----------------------------------- |
| -20.9% |   -43 | 206 → 163 | `_collect_parameters` | `/usr/lib/python3.11/typing.py:245` |
|  +1.5% |    +4 | 275 → 279 | `_is_descriptor`      | `/usr/lib/python3.11/enum.py:37`    |
|  +1.4% |    +1 |   69 → 70 | `__set_name__`        | `/usr/lib/python3.11/enum.py:237`   |

##### `repr` (`<unknown>`)

| Change | Delta |  Calls | Caller             | Location                              |
| -----: | ----: | -----: | ------------------ | ------------------------------------- |
| -38.5% |    -5 | 13 → 8 | `formatannotation` | `/usr/lib/python3.11/inspect.py:1441` |

##### `inner` (`/usr/lib/python3.11/typing.py:338`)

|  Change | Delta |     Calls | Caller                  | Location                           |
| ------: | ----: | --------: | ----------------------- | ---------------------------------- |
| removed |  -238 |   238 → 0 | `make_dfa`              | `./blib2to3/pgen2/pgen.py:200`     |
|  -33.3% |   -73 | 219 → 146 | `enumerate_with_length` | `./black/lines.py:460 → 449`       |
|  -35.7% |   -25 |   70 → 45 | `<module>`              | `./black/__init__.py:1`            |
|  -63.2% |   -12 |    19 → 7 | `ParserGenerator`       | `./blib2to3/pgen2/pgen.py:28 → 17` |
|  -54.5% |   -12 |   22 → 10 | `<module>`              | `./black/ranges.py:1`              |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py:272`)

| Change | Delta | Calls | Caller | Location                                 |
| -----: | ----: | ----: | ------ | ---------------------------------------- |
| -62.5% |    -5 | 8 → 3 | `sub`  | `/usr/lib/python3.11/re/__init__.py:178` |

##### `__init__` (`/usr/lib/python3.11/typing.py:1333`)

| Change | Delta |    Calls | Caller      | Location                             |
| -----: | ----: | -------: | ----------- | ------------------------------------ |
| -63.2% |   -72 | 114 → 42 | `copy_with` | `/usr/lib/python3.11/typing.py:1540` |

##### `__getitem__` (`/usr/lib/python3.11/typing.py:1531`)

| Change | Delta |   Calls | Caller  | Location                            |
| -----: | ----: | ------: | ------- | ----------------------------------- |
| -53.4% |   -47 | 88 → 41 | `inner` | `/usr/lib/python3.11/typing.py:338` |

##### `copy_with` (`/usr/lib/python3.11/typing.py:1540`)

| Change | Delta |   Calls | Caller        | Location                             |
| -----: | ----: | ------: | ------------- | ------------------------------------ |
| -53.4% |   -47 | 88 → 41 | `__getitem__` | `/usr/lib/python3.11/typing.py:1531` |
| -96.2% |   -25 |  26 → 1 | `__getitem__` | `/usr/lib/python3.11/typing.py:1615` |

##### `_type_check` (`/usr/lib/python3.11/typing.py:168`)

|  Change | Delta |    Calls | Caller      | Location                             |
| ------: | ----: | -------: | ----------- | ------------------------------------ |
|  -58.7% |   -64 | 109 → 45 | `<genexpr>` | `/usr/lib/python3.11/typing.py:1536` |
| removed |   -57 |   57 → 0 | `<genexpr>` | `/usr/lib/python3.11/typing.py:1624` |
|  -50.0% |    -1 |    2 → 1 | `<genexpr>` | `/usr/lib/python3.11/typing.py:1621` |

#### Callees

Callees with the largest change in calls from each function. Inlining can make callee attribution imprecise.

##### `any` (`<unknown>`)

|  Change | Delta |             Calls | Callee      | Location                                 |
| ------: | ----: | ----------------: | ----------- | ---------------------------------------- |
|     ~0% |   -57 | 147,988 → 147,931 | `<genexpr>` | `./blib2to3/pgen2/tokenize.py:471 → 460` |
| removed |   -12 |            12 → 0 | `<genexpr>` | `./black/linegen.py:1109`                |
|     new |   +12 |            0 → 12 | `<genexpr>` | `./black/linegen.py:1096`                |
|   +4.5% |    +1 |           22 → 23 | `<genexpr>` | `/usr/lib/python3.11/enum.py:433`        |

##### `getattr` (`<unknown>`)

| Change | Delta |   Calls | Callee        | Location                             |
| -----: | ----: | ------: | ------------- | ------------------------------------ |
| +27.8% |    +5 | 18 → 23 | `__getattr__` | `/usr/lib/python3.11/typing.py:1267` |

##### `__hash__` (`/usr/lib/python3.11/enum.py:1229`)

| Change | Delta |           Calls | Callee | Location    |
| -----: | ----: | --------------: | ------ | ----------- |
|    ~0% |   -18 | 38,154 → 38,136 | `hash` | `<unknown>` |

##### `__new__` (`<unknown>`)

| Change | Delta |   Calls | Callee         | Location                          |
| -----: | ----: | ------: | -------------- | --------------------------------- |
|  +1.4% |    +1 | 69 → 70 | `__set_name__` | `/usr/lib/python3.11/enum.py:237` |

##### `<module>` (`./black/__init__.py:1`)

| Change | Delta |   Calls | Callee  | Location                            |
| -----: | ----: | ------: | ------- | ----------------------------------- |
| -35.7% |   -25 | 70 → 45 | `inner` | `/usr/lib/python3.11/typing.py:338` |

##### `<module>` (`./black/comments.py:1`)

| Change | Delta |  Calls | Callee  | Location                            |
| -----: | ----: | -----: | ------- | ----------------------------------- |
| -40.0% |    -4 | 10 → 6 | `inner` | `/usr/lib/python3.11/typing.py:338` |

##### `<module>` (`./black/nodes.py:1`)

| Change | Delta |   Calls | Callee  | Location                            |
| -----: | ----: | ------: | ------- | ----------------------------------- |
| -19.0% |    -4 | 21 → 17 | `inner` | `/usr/lib/python3.11/typing.py:338` |

##### `sub` (`<unknown>`)

| Change | Delta |  Calls | Callee | Location                              |
| -----: | ----: | -----: | ------ | ------------------------------------- |
| -73.3% |   -11 | 15 → 4 | `repl` | `/usr/lib/python3.11/inspect.py:1443` |

##### `hasattr` (`<unknown>`)

| Change | Delta |    Calls | Callee        | Location                             |
| -----: | ----: | -------: | ------------- | ------------------------------------ |
| -50.4% |   -66 | 131 → 65 | `__getattr__` | `/usr/lib/python3.11/typing.py:1267` |

##### `repr` (`<unknown>`)

|  Change | Delta | Calls | Callee     | Location                             |
| ------: | ----: | ----: | ---------- | ------------------------------------ |
| removed |    -5 | 5 → 0 | `__repr__` | `/usr/lib/python3.11/typing.py:1475` |

##### `all` (`<unknown>`)

| Change | Delta |   Calls | Callee      | Location                    |
| -----: | ----: | ------: | ----------- | --------------------------- |
| -13.6% |    -9 | 66 → 57 | `<genexpr>` | `./black/mode.py:189 → 193` |

##### `inner` (`/usr/lib/python3.11/typing.py:338`)

| Change | Delta |     Calls | Callee        | Location                             |
| -----: | ----: | --------: | ------------- | ------------------------------------ |
| -49.6% |  -183 | 369 → 186 | `__hash__`    | `/usr/lib/python3.11/typing.py:1351` |
| -53.4% |   -47 |   88 → 41 | `__getitem__` | `/usr/lib/python3.11/typing.py:1531` |
| -96.2% |   -25 |    26 → 1 | `__getitem__` | `/usr/lib/python3.11/typing.py:1615` |
|  -9.4% |    -6 |   64 → 58 | `__hash__`    | `/usr/lib/python3.11/typing.py:1637` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py:272`)

| Change | Delta |         Calls | Callee       | Location    |
| -----: | ----: | ------------: | ------------ | ----------- |
|  -0.2% |    -5 | 2,543 → 2,538 | `isinstance` | `<unknown>` |

##### `__init__` (`/usr/lib/python3.11/typing.py:1333`)

| Change | Delta |     Calls | Callee                | Location                             |
| -----: | ----: | --------: | --------------------- | ------------------------------------ |
| -27.7% |  -216 | 780 → 564 | `__setattr__`         | `/usr/lib/python3.11/typing.py:1277` |
| -31.0% |  -195 | 629 → 434 | `<genexpr>`           | `/usr/lib/python3.11/typing.py:1338` |
| -30.6% |   -72 | 235 → 163 | `isinstance`          | `<unknown>`                          |
| -30.6% |   -72 | 235 → 163 | `__init__`            | `/usr/lib/python3.11/typing.py:1238` |
| -30.6% |   -72 | 235 → 163 | `_collect_parameters` | `/usr/lib/python3.11/typing.py:245`  |

##### `__getitem__` (`/usr/lib/python3.11/typing.py:1531`)

| Change | Delta |    Calls | Callee           | Location                             |
| -----: | ----: | -------: | ---------------- | ------------------------------------ |
| -56.3% |  -111 | 197 → 86 | `<genexpr>`      | `/usr/lib/python3.11/typing.py:1536` |
| -53.4% |   -47 |  88 → 41 | `isinstance`     | `<unknown>`                          |
| -53.4% |   -47 |  88 → 41 | `_check_generic` | `/usr/lib/python3.11/typing.py:266`  |
| -53.4% |   -47 |  88 → 41 | `copy_with`      | `/usr/lib/python3.11/typing.py:1540` |

##### `copy_with` (`/usr/lib/python3.11/typing.py:1540`)

| Change | Delta |    Calls | Callee     | Location                             |
| -----: | ----: | -------: | ---------- | ------------------------------------ |
| -63.2% |   -72 | 114 → 42 | `__init__` | `/usr/lib/python3.11/typing.py:1333` |

##### `_type_check` (`/usr/lib/python3.11/typing.py:168`)

| Change | Delta |     Calls | Callee          | Location                             |
| -----: | ----: | --------: | --------------- | ------------------------------------ |
| -69.8% |  -480 | 688 → 208 | `__eq__`        | `/usr/lib/python3.11/typing.py:1345` |
| -31.0% |  -242 | 781 → 539 | `isinstance`    | `<unknown>`                          |
| -30.9% |  -122 | 395 → 273 | `_type_convert` | `/usr/lib/python3.11/typing.py:159`  |
| -42.3% |   -88 | 208 → 120 | `__eq__`        | `/usr/lib/python3.11/typing.py:1632` |
|  -8.5% |   -40 | 472 → 432 | `__eq__`        | `/usr/lib/python3.11/typing.py:868`  |
