# Execution time profile diff

Spent 7.97s → 8.02s (+45.51ms, +0.6%).

| Category         | Change |     Delta |             % |              Time |
| ---------------- | -----: | --------: | ------------: | ----------------: |
| Ours             |  +1.6% | +105.87ms | 83.5% → 84.3% |     6.66s → 6.76s |
| Native           |  -5.6% |  -67.36ms | 15.0% → 14.0% |     1.19s → 1.13s |
| Standard library |  +4.8% |   +5.91ms |   1.5% → 1.6% | 121.8ms → 127.7ms |
| Third-party      | +37.7% |   +1.09ms |         <0.1% |     2.9ms → 4.0ms |

Paths starting with `./` or `../` are relative to `/src/black/src/`.

## Hottest functions

### Self time

#### Regressions

Functions with the largest increase in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

| Change |    Delta |           % |              Time |   Calls |            Mean | Function                                   | Location                                 |
| -----: | -------: | ----------: | ----------------: | ------: | --------------: | ------------------------------------------ | ---------------------------------------- |
| +13.5% | +49.97ms | 4.7% → 5.2% | 371.0ms → 420.9ms | 172,187 |   2.2µs → 2.4µs | `visit_default`                            | `./black/linegen.py:134`                 |
| +23.4% | +41.17ms | 2.2% → 2.7% | 176.3ms → 217.4ms |  93,779 |   1.9µs → 2.3µs | `generate_comments`                        | `./black/comments.py:52`                 |
|  +4.6% | +25.93ms | 7.0% → 7.3% | 560.7ms → 586.6ms |  78,271 |   7.2µs → 7.5µs | `_addtoken`                                | `./blib2to3/pgen2/parse.py:290 → 278`    |
| +16.8% | +25.05ms | 1.9% → 2.2% | 149.2ms → 174.2ms | 352,367 |   0.4µs → 0.5µs | `push`                                     | `./blib2to3/pgen2/parse.py:386 → 374`    |
| +10.7% | +15.70ms | 1.8% → 2.0% | 146.5ms → 162.2ms | 728,522 |           0.2µs | `leaves`                                   | `./blib2to3/pytree.py:221 → 210`         |
|  +6.3% | +13.87ms | 2.7% → 2.9% | 219.2ms → 233.0ms |  87,191 |   2.5µs → 2.7µs | `generate_tokens`                          | `./blib2to3/pgen2/tokenize.py:565 → 554` |
| +68.2% | +11.54ms | 0.2% → 0.4% |   16.9ms → 28.5ms |   8,622 |   2.0µs → 3.3µs | `visit_simple_stmt`                        | `./black/linegen.py:295`                 |
|  +5.5% | +10.84ms | 2.5% → 2.6% | 198.2ms → 209.1ms | 430,641 |           0.5µs | `convert`                                  | `./blib2to3/pytree.py:486 → 475`         |
| +28.1% |  +8.96ms | 0.4% → 0.5% |   31.9ms → 40.9ms |       3 | 10.6ms → 13.6ms | `convert_one_fmt_off_pair`                 | `./black/comments.py:177`                |
| +78.9% |  +8.37ms | 0.1% → 0.2% |   10.6ms → 19.0ms |   6,749 |   1.6µs → 2.8µs | `remove`                                   | `./blib2to3/pytree.py:178 → 167`         |
|  +4.7% |  +8.07ms | 2.1% → 2.2% | 170.2ms → 178.2ms |       3 | 56.7ms → 59.4ms | `parse_tokens`                             | `./blib2to3/pgen2/driver.py:114`         |
|  +4.5% |  +7.35ms | 2.0% → 2.1% | 163.2ms → 170.6ms | 217,805 |   0.7µs → 0.8µs | `visit`                                    | `./black/nodes.py:163 → 152`             |
| +10.5% |  +5.24ms | 0.6% → 0.7% |   49.7ms → 54.9ms |  39,284 |   1.3µs → 1.4µs | `is_split_before_delimiter`                | `./black/brackets.py:232`                |
|  +2.7% |  +4.97ms | 2.3% → 2.4% | 184.6ms → 189.6ms |  86,695 |   2.1µs → 2.2µs | `mark`                                     | `./black/brackets.py:70`                 |
|  +6.8% |  +4.82ms |        0.9% |   70.4ms → 75.2ms |  25,770 |   2.7µs → 2.9µs | `transform_line`                           | `./black/linegen.py:601`                 |
|  +7.3% |  +4.80ms | 0.8% → 0.9% |   65.6ms → 70.4ms | 102,105 |   0.6µs → 0.7µs | `__init__`                                 | `./blib2to3/pytree.py:400 → 389`         |
|  +6.7% |  +4.66ms |        0.9% |   69.7ms → 74.4ms |  78,271 |   0.9µs → 1.0µs | `addtoken`                                 | `./blib2to3/pgen2/parse.py:242 → 230`    |
|  +1.6% |  +4.23ms | 3.2% → 3.3% | 257.4ms → 261.6ms | 352,370 |           0.7µs | `pop`                                      | `./blib2to3/pgen2/parse.py:398 → 386`    |
| +28.6% |  +3.97ms |        0.2% |   13.9ms → 17.9ms | 159,284 |           0.1µs | `pre_order`                                | `./blib2to3/pytree.py:469 → 458`         |
|  +3.8% |  +3.94ms | 1.3% → 1.4% | 104.6ms → 108.5ms |  85,029 |   1.2µs → 1.3µs | `<method 'match' of 're.Pattern' objects>` | `<unknown>`                              |

##### Ours

| Change |    Delta |           % |              Time |   Calls |            Mean | Function                    | Location                                 |
| -----: | -------: | ----------: | ----------------: | ------: | --------------: | --------------------------- | ---------------------------------------- |
| +13.5% | +49.97ms | 4.7% → 5.2% | 371.0ms → 420.9ms | 172,187 |   2.2µs → 2.4µs | `visit_default`             | `./black/linegen.py:134`                 |
| +23.4% | +41.17ms | 2.2% → 2.7% | 176.3ms → 217.4ms |  93,779 |   1.9µs → 2.3µs | `generate_comments`         | `./black/comments.py:52`                 |
|  +4.6% | +25.93ms | 7.0% → 7.3% | 560.7ms → 586.6ms |  78,271 |   7.2µs → 7.5µs | `_addtoken`                 | `./blib2to3/pgen2/parse.py:290 → 278`    |
| +16.8% | +25.05ms | 1.9% → 2.2% | 149.2ms → 174.2ms | 352,367 |   0.4µs → 0.5µs | `push`                      | `./blib2to3/pgen2/parse.py:386 → 374`    |
| +10.7% | +15.70ms | 1.8% → 2.0% | 146.5ms → 162.2ms | 728,522 |           0.2µs | `leaves`                    | `./blib2to3/pytree.py:221 → 210`         |
|  +6.3% | +13.87ms | 2.7% → 2.9% | 219.2ms → 233.0ms |  87,191 |   2.5µs → 2.7µs | `generate_tokens`           | `./blib2to3/pgen2/tokenize.py:565 → 554` |
| +68.2% | +11.54ms | 0.2% → 0.4% |   16.9ms → 28.5ms |   8,622 |   2.0µs → 3.3µs | `visit_simple_stmt`         | `./black/linegen.py:295`                 |
|  +5.5% | +10.84ms | 2.5% → 2.6% | 198.2ms → 209.1ms | 430,641 |           0.5µs | `convert`                   | `./blib2to3/pytree.py:486 → 475`         |
| +28.1% |  +8.96ms | 0.4% → 0.5% |   31.9ms → 40.9ms |       3 | 10.6ms → 13.6ms | `convert_one_fmt_off_pair`  | `./black/comments.py:177`                |
| +78.9% |  +8.37ms | 0.1% → 0.2% |   10.6ms → 19.0ms |   6,749 |   1.6µs → 2.8µs | `remove`                    | `./blib2to3/pytree.py:178 → 167`         |
|  +4.7% |  +8.07ms | 2.1% → 2.2% | 170.2ms → 178.2ms |       3 | 56.7ms → 59.4ms | `parse_tokens`              | `./blib2to3/pgen2/driver.py:114`         |
|  +4.5% |  +7.35ms | 2.0% → 2.1% | 163.2ms → 170.6ms | 217,805 |   0.7µs → 0.8µs | `visit`                     | `./black/nodes.py:163 → 152`             |
| +10.5% |  +5.24ms | 0.6% → 0.7% |   49.7ms → 54.9ms |  39,284 |   1.3µs → 1.4µs | `is_split_before_delimiter` | `./black/brackets.py:232`                |
|  +2.7% |  +4.97ms | 2.3% → 2.4% | 184.6ms → 189.6ms |  86,695 |   2.1µs → 2.2µs | `mark`                      | `./black/brackets.py:70`                 |
|  +6.8% |  +4.82ms |        0.9% |   70.4ms → 75.2ms |  25,770 |   2.7µs → 2.9µs | `transform_line`            | `./black/linegen.py:601`                 |
|  +7.3% |  +4.80ms | 0.8% → 0.9% |   65.6ms → 70.4ms | 102,105 |   0.6µs → 0.7µs | `__init__`                  | `./blib2to3/pytree.py:400 → 389`         |
|  +6.7% |  +4.66ms |        0.9% |   69.7ms → 74.4ms |  78,271 |   0.9µs → 1.0µs | `addtoken`                  | `./blib2to3/pgen2/parse.py:242 → 230`    |
|  +1.6% |  +4.23ms | 3.2% → 3.3% | 257.4ms → 261.6ms | 352,370 |           0.7µs | `pop`                       | `./blib2to3/pgen2/parse.py:398 → 386`    |
| +28.6% |  +3.97ms |        0.2% |   13.9ms → 17.9ms | 159,284 |           0.1µs | `pre_order`                 | `./blib2to3/pytree.py:469 → 458`         |
|  +4.6% |  +3.89ms |        1.1% |   85.4ms → 89.3ms | 237,450 |           0.4µs | `prefix`                    | `./blib2to3/pytree.py:480 → 469`         |

##### Native

| Change |   Delta |            % |              Time |             Calls |          Mean | Function                                        | Location    |
| -----: | ------: | -----------: | ----------------: | ----------------: | ------------: | ----------------------------------------------- | ----------- |
|  +3.8% | +3.94ms |  1.3% → 1.4% | 104.6ms → 108.5ms |            85,029 | 1.2µs → 1.3µs | `<method 'match' of 're.Pattern' objects>`      | `<unknown>` |
| +22.0% | +2.97ms |         0.2% |   13.5ms → 16.4ms |   89,561 → 89,212 |         0.2µs | `<method 'endswith' of 'str' objects>`          | `<unknown>` |
|  +7.5% | +2.05ms |  0.3% → 0.4% |   27.4ms → 29.4ms |           124,424 |         0.2µs | `<built-in method builtins.next>`               | `<unknown>` |
| +14.3% | +1.85ms |         0.2% |   13.0ms → 14.8ms |     8,993 → 8,988 | 1.4µs → 1.6µs | `<method 'sub' of 're.Pattern' objects>`        | `<unknown>` |
| +10.3% | +1.73ms |         0.2% |   16.8ms → 18.5ms |           168,131 |         0.1µs | `<method 'get' of 'dict' objects>`              | `<unknown>` |
| +28.6% | +1.51ms |         0.1% |     5.3ms → 6.8ms |            19,402 |         0.3µs | `<method 'readline' of '_io.StringIO' objects>` | `<unknown>` |
| +15.9% | +1.50ms |         0.1% |    9.4ms → 10.9ms |            45,953 |         0.2µs | `<method 'add' of 'set' objects>`               | `<unknown>` |
| +17.3% | +1.37ms |         0.1% |     7.9ms → 9.3ms |            74,416 |         0.1µs | `<method 'span' of 're.Match' objects>`         | `<unknown>` |
| +34.6% | +1.20ms | <0.1% → 0.1% |     3.5ms → 4.7ms |               940 | 3.7µs → 5.0µs | `<built-in method builtins.eval>`               | `<unknown>` |
| +29.6% | +1.06ms | <0.1% → 0.1% |     3.6ms → 4.7ms |            14,256 |         0.3µs | `<built-in method builtins.max>`                | `<unknown>` |
|  +1.7% | +0.95ms |         0.7% |   57.0ms → 57.9ms | 216,378 → 216,337 |         0.3µs | `<built-in method builtins.getattr>`            | `<unknown>` |
|  +6.6% | +0.91ms |         0.2% |   13.9ms → 14.8ms |           109,698 |         0.1µs | `<method 'strip' of 'str' objects>`             | `<unknown>` |
| +14.4% | +0.88ms |         0.1% |     6.1ms → 7.0ms |                93 |         0.1ms | `<built-in method marshal.loads>`               | `<unknown>` |
| +12.2% | +0.64ms |         0.1% |     5.2ms → 5.9ms |            20,250 |         0.3µs | `<built-in method builtins.min>`                | `<unknown>` |
|  +5.8% | +0.41ms |         0.1% |     7.0ms → 7.4ms |            60,271 |         0.1µs | `<method 'isidentifier' of 'str' objects>`      | `<unknown>` |
| +28.3% | +0.39ms |        <0.1% |     1.4ms → 1.8ms |             8,632 |         0.2µs | `<method 'lower' of 'str' objects>`             | `<unknown>` |
| +25.4% | +0.37ms |        <0.1% |     1.5ms → 1.8ms |             6,787 | 0.2µs → 0.3µs | `<method 'insert' of 'list' objects>`           | `<unknown>` |
| +14.6% | +0.34ms |        <0.1% |     2.3ms → 2.7ms |               716 | 3.2µs → 3.7µs | `<built-in method posix.stat>`                  | `<unknown>` |
|  +9.6% | +0.33ms |        <0.1% |     3.4ms → 3.8ms |            24,569 | 0.1µs → 0.2µs | `<method 'values' of 'dict' objects>`           | `<unknown>` |
| +11.7% | +0.28ms |        <0.1% |     2.4ms → 2.7ms |            19,307 |         0.1µs | `<method 'lstrip' of 'str' objects>`            | `<unknown>` |

##### Standard library

|   Change |   Delta |           % |            Time |         Calls |           Mean | Function           | Location                                       |
| -------: | ------: | ----------: | --------------: | ------------: | -------------: | ------------------ | ---------------------------------------------- |
|   +12.1% | +1.50ms |        0.2% | 12.4ms → 13.9ms |        78,274 |          0.2µs | `isEnabledFor`     | `/usr/lib/python3.11/logging/__init__.py:1734` |
|    +4.4% | +1.05ms |        0.3% | 23.6ms → 24.7ms |        78,274 |          0.3µs | `debug`            | `/usr/lib/python3.11/logging/__init__.py:1467` |
|   +80.5% | +0.86ms |       <0.1% |   1.1ms → 1.9ms |           663 |  1.6µs → 2.9µs | `search`           | `/usr/lib/python3.11/re/__init__.py:173`       |
|    +6.7% | +0.78ms | 0.1% → 0.2% | 11.6ms → 12.3ms |        38,142 |          0.3µs | `__hash__`         | `/usr/lib/python3.11/enum.py:1229`             |
| +3579.0% | +0.69ms |       <0.1% |  19.2µs → 0.7ms |            32 | 0.6µs → 22.1µs | `__init__`         | `/usr/lib/python3.11/contextlib.py:104`        |
| +2170.3% | +0.61ms |       <0.1% |  28.1µs → 0.6ms |            26 | 1.1µs → 24.5µs | `__getitem__`      | `<frozen os>:674`                              |
|   +27.5% | +0.54ms |       <0.1% |   2.0ms → 2.5ms | 2,475 → 2,470 |  0.8µs → 1.0µs | `_compile`         | `/usr/lib/python3.11/re/__init__.py:272`       |
|    +3.6% | +0.26ms |        0.1% |   7.2ms → 7.4ms |        78,353 |          0.1µs | `cast`             | `/usr/lib/python3.11/typing.py:2214`           |
|   +12.7% | +0.25ms |       <0.1% |   1.9ms → 2.2ms |           283 |  6.8µs → 7.7µs | `find_spec`        | `<frozen importlib._bootstrap_external>:1604`  |
|    +4.1% | +0.24ms |        0.1% |   5.8ms → 6.0ms |           613 |  9.5µs → 9.9µs | `_parse`           | `/usr/lib/python3.11/re/_parser.py:507`        |
|   +18.9% | +0.21ms |       <0.1% |   1.1ms → 1.3ms |         1,242 |  0.9µs → 1.0µs | `__getitem__`      | `/usr/lib/python3.11/typing.py:467`            |
|   +18.2% | +0.19ms |       <0.1% |   1.1ms → 1.3ms |           123 | 8.7µs → 10.3µs | `replace`          | `/usr/lib/python3.11/dataclasses.py:1443`      |
|   +25.2% | +0.15ms |       <0.1% |   0.6ms → 0.7ms |         1,390 |  0.4µs → 0.5µs | `match`            | `/usr/lib/python3.11/re/__init__.py:163`       |
|    +4.0% | +0.11ms |       <0.1% |   2.8ms → 2.9ms |           955 |  2.9µs → 3.1µs | `_compile`         | `/usr/lib/python3.11/re/_compiler.py:37`       |
|    +5.7% | +0.11ms |       <0.1% |   2.0ms → 2.1ms | 4,278 → 3,742 |  0.5µs → 0.6µs | `inner`            | `/usr/lib/python3.11/typing.py:338`            |
|    +5.4% | +0.11ms |       <0.1% |   2.0ms → 2.1ms |         9,614 |          0.2µs | `__next`           | `/usr/lib/python3.11/re/_parser.py:231`        |
|   +50.4% | +0.11ms |       <0.1% |   0.2ms → 0.3ms |           356 |  0.6µs → 0.9µs | `split`            | `/usr/lib/python3.11/re/__init__.py:198`       |
|  +337.5% | +0.11ms |       <0.1% |  31.2µs → 0.1ms |            18 |  1.7µs → 7.6µs | `_find_data_type_` | `/usr/lib/python3.11/enum.py:981`              |
|  +107.7% | +0.09ms |       <0.1% |   0.1ms → 0.2ms |           148 |  0.6µs → 1.2µs | `find_spec`        | `<frozen importlib._bootstrap>:922`            |
|  +345.3% | +0.08ms |       <0.1% |  24.5µs → 0.1ms |             1 | 24.5µs → 0.1ms | `<module>`         | `/usr/lib/python3.11/pathlib.py:1`             |

#### Improvements

Functions with the largest decrease in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

| Change |    Delta |           % |              Time |             Calls |            Mean | Function                                               | Location                          |
| -----: | -------: | ----------: | ----------------: | ----------------: | --------------: | ------------------------------------------------------ | --------------------------------- |
| -14.5% | -59.16ms | 5.1% → 4.3% | 406.7ms → 347.5ms |         1,302,758 |           0.3µs | `_stringify_ast`                                       | `./black/parsing.py:174 → 182`    |
| -17.2% | -57.84ms | 4.2% → 3.5% | 336.5ms → 278.7ms |           90 → 85 |   3.7ms → 3.3ms | `<built-in method builtins.compile>`                   | `<unknown>`                       |
| -15.0% | -36.24ms | 3.0% → 2.6% | 242.2ms → 205.9ms |         1,107,184 |           0.2µs | `_stringify_ast_with_new_parent`                       | `./black/parsing.py:166 → 174`    |
| -16.7% | -20.32ms | 1.5% → 1.3% | 121.4ms → 101.1ms |            35,150 |   3.5µs → 2.9µs | `__str__`                                              | `./black/lines.py:490 → 479`      |
| -28.2% | -17.52ms | 0.8% → 0.6% |   62.1ms → 44.6ms |            10,761 |   5.8µs → 4.1µs | `_maybe_empty_lines`                                   | `./black/lines.py:610 → 599`      |
|  -6.7% | -15.89ms | 3.0% → 2.7% | 236.2ms → 220.3ms |            96,059 |   2.5µs → 2.3µs | `append`                                               | `./black/lines.py:63 → 52`        |
|  -7.6% | -13.11ms | 2.2% → 2.0% | 173.7ms → 160.5ms |                 3 | 57.9ms → 53.5ms | `get_features_used`                                    | `./black/__init__.py:1307 → 1286` |
| -13.5% | -12.26ms | 1.1% → 1.0% |   90.7ms → 78.5ms | 779,749 → 778,493 |           0.1µs | `<built-in method builtins.isinstance>`                | `<unknown>`                       |
| -22.8% | -10.64ms | 0.6% → 0.4% |   46.6ms → 36.0ms |           404,386 |           0.1µs | `<method 'pop' of 'list' objects>`                     | `<unknown>`                       |
| -48.0% |  -7.74ms | 0.2% → 0.1% |    16.1ms → 8.4ms |             2,832 |   5.7µs → 3.0µs | `assert_is_leaf_string`                                | `./black/strings.py:108`          |
| -33.8% |  -7.38ms | 0.3% → 0.2% |   21.8ms → 14.5ms |            10,393 |   2.1µs → 1.4µs | `is_line_short_enough`                                 | `./black/lines.py:807 → 796`      |
| -14.0% |  -6.92ms | 0.6% → 0.5% |   49.3ms → 42.4ms |            79,881 |   0.6µs → 0.5µs | `prev_sibling`                                         | `./blib2to3/pytree.py:207 → 196`  |
| -21.5% |  -4.46ms | 0.3% → 0.2% |   20.8ms → 16.3ms |            86,296 |           0.2µs | `maybe_increment_lambda_arguments`                     | `./black/brackets.py:187`         |
|  -9.1% |  -4.36ms | 0.6% → 0.5% |   48.0ms → 43.7ms |           147,879 |           0.3µs | `__new__`                                              | `./blib2to3/pytree.py:81 → 70`    |
|  -3.6% |  -3.81ms |        1.3% | 104.8ms → 100.9ms |            67,692 |           1.5µs | `whitespace`                                           | `./black/nodes.py:194 → 183`      |
| -10.8% |  -3.36ms | 0.4% → 0.3% |   31.0ms → 27.7ms |             6,748 |   4.6µs → 4.1µs | `wrap_in_parentheses`                                  | `./black/nodes.py:935 → 930`      |
|  -8.9% |  -3.05ms |        0.4% |   34.3ms → 31.3ms |     6,490 → 6,485 |   5.3µs → 4.8µs | `<method 'join' of 'str' objects>`                     | `<unknown>`                       |
|  -6.2% |  -2.59ms |        0.5% |   41.5ms → 39.0ms | 148,065 → 148,066 |           0.3µs | `<built-in method __new__ of type object at 0x942fc8>` | `<unknown>`                       |
|  -3.9% |  -2.04ms | 0.7% → 0.6% |   52.8ms → 50.7ms |             6,531 |   8.1µs → 7.8µs | `normalize_invisible_parens`                           | `./black/linegen.py:1328 → 1344`  |
|  -1.9% |  -1.93ms |        1.3% | 102.3ms → 100.4ms |            91,763 |           1.1µs | `normalize_trailing_prefix`                            | `./black/comments.py:127`         |

##### Ours

| Change |    Delta |           % |              Time |     Calls |            Mean | Function                            | Location                              |
| -----: | -------: | ----------: | ----------------: | --------: | --------------: | ----------------------------------- | ------------------------------------- |
| -14.5% | -59.16ms | 5.1% → 4.3% | 406.7ms → 347.5ms | 1,302,758 |           0.3µs | `_stringify_ast`                    | `./black/parsing.py:174 → 182`        |
| -15.0% | -36.24ms | 3.0% → 2.6% | 242.2ms → 205.9ms | 1,107,184 |           0.2µs | `_stringify_ast_with_new_parent`    | `./black/parsing.py:166 → 174`        |
| -16.7% | -20.32ms | 1.5% → 1.3% | 121.4ms → 101.1ms |    35,150 |   3.5µs → 2.9µs | `__str__`                           | `./black/lines.py:490 → 479`          |
| -28.2% | -17.52ms | 0.8% → 0.6% |   62.1ms → 44.6ms |    10,761 |   5.8µs → 4.1µs | `_maybe_empty_lines`                | `./black/lines.py:610 → 599`          |
|  -6.7% | -15.89ms | 3.0% → 2.7% | 236.2ms → 220.3ms |    96,059 |   2.5µs → 2.3µs | `append`                            | `./black/lines.py:63 → 52`            |
|  -7.6% | -13.11ms | 2.2% → 2.0% | 173.7ms → 160.5ms |         3 | 57.9ms → 53.5ms | `get_features_used`                 | `./black/__init__.py:1307 → 1286`     |
| -48.0% |  -7.74ms | 0.2% → 0.1% |    16.1ms → 8.4ms |     2,832 |   5.7µs → 3.0µs | `assert_is_leaf_string`             | `./black/strings.py:108`              |
| -33.8% |  -7.38ms | 0.3% → 0.2% |   21.8ms → 14.5ms |    10,393 |   2.1µs → 1.4µs | `is_line_short_enough`              | `./black/lines.py:807 → 796`          |
| -14.0% |  -6.92ms | 0.6% → 0.5% |   49.3ms → 42.4ms |    79,881 |   0.6µs → 0.5µs | `prev_sibling`                      | `./blib2to3/pytree.py:207 → 196`      |
| -21.5% |  -4.46ms | 0.3% → 0.2% |   20.8ms → 16.3ms |    86,296 |           0.2µs | `maybe_increment_lambda_arguments`  | `./black/brackets.py:187`             |
|  -9.1% |  -4.36ms | 0.6% → 0.5% |   48.0ms → 43.7ms |   147,879 |           0.3µs | `__new__`                           | `./blib2to3/pytree.py:81 → 70`        |
|  -3.6% |  -3.81ms |        1.3% | 104.8ms → 100.9ms |    67,692 |           1.5µs | `whitespace`                        | `./black/nodes.py:194 → 183`          |
| -10.8% |  -3.36ms | 0.4% → 0.3% |   31.0ms → 27.7ms |     6,748 |   4.6µs → 4.1µs | `wrap_in_parentheses`               | `./black/nodes.py:935 → 930`          |
|  -3.9% |  -2.04ms | 0.7% → 0.6% |   52.8ms → 50.7ms |     6,531 |   8.1µs → 7.8µs | `normalize_invisible_parens`        | `./black/linegen.py:1328 → 1344`      |
|  -1.9% |  -1.93ms |        1.3% | 102.3ms → 100.4ms |    91,763 |           1.1µs | `normalize_trailing_prefix`         | `./black/comments.py:127`             |
|  -5.2% |  -1.64ms |        0.4% |   31.6ms → 29.9ms |    20,643 |   1.5µs → 1.4µs | `hug_power_op`                      | `./black/trans.py:85 → 81`            |
|  -4.5% |  -1.59ms |        0.4% |   35.7ms → 34.1ms |         3 | 11.9ms → 11.4ms | `_format_str_once`                  | `./black/__init__.py:1236 → 1215`     |
|  -2.5% |  -1.40ms |        0.7% |   55.1ms → 53.7ms |    78,271 |           0.7µs | `shift`                             | `./blib2to3/pgen2/parse.py:373 → 361` |
|  -4.5% |  -1.32ms | 0.4% → 0.3% |   29.2ms → 27.9ms |    67,692 |           0.4µs | `is_complex_subscript`              | `./black/lines.py:441 → 430`          |
|  -8.6% |  -1.05ms | 0.2% → 0.1% |   12.2ms → 11.2ms |    10,179 |   1.2µs → 1.1µs | `_hugging_power_ops_line_to_string` | `./black/linegen.py:590`              |

##### Native

| Change |    Delta |            % |              Time |                 Calls |            Mean | Function                                               | Location    |
| -----: | -------: | -----------: | ----------------: | --------------------: | --------------: | ------------------------------------------------------ | ----------- |
| -17.2% | -57.84ms |  4.2% → 3.5% | 336.5ms → 278.7ms |               90 → 85 |   3.7ms → 3.3ms | `<built-in method builtins.compile>`                   | `<unknown>` |
| -13.5% | -12.26ms |  1.1% → 1.0% |   90.7ms → 78.5ms |     779,749 → 778,493 |           0.1µs | `<built-in method builtins.isinstance>`                | `<unknown>` |
| -22.8% | -10.64ms |  0.6% → 0.4% |   46.6ms → 36.0ms |               404,386 |           0.1µs | `<method 'pop' of 'list' objects>`                     | `<unknown>` |
|  -8.9% |  -3.05ms |         0.4% |   34.3ms → 31.3ms |         6,490 → 6,485 |   5.3µs → 4.8µs | `<method 'join' of 'str' objects>`                     | `<unknown>` |
|  -6.2% |  -2.59ms |         0.5% |   41.5ms → 39.0ms |     148,065 → 148,066 |           0.3µs | `<built-in method __new__ of type object at 0x942fc8>` | `<unknown>` |
|  -1.3% |  -1.21ms |         1.1% |   90.9ms → 89.7ms | 1,017,900 → 1,017,902 |           0.1µs | `<method 'append' of 'list' objects>`                  | `<unknown>` |
| -22.2% |  -1.05ms | 0.1% → <0.1% |     4.7ms → 3.7ms |                25,640 |   0.2µs → 0.1µs | `<method 'rstrip' of 'str' objects>`                   | `<unknown>` |
|  -5.6% |  -1.04ms |         0.2% |   18.5ms → 17.5ms |     152,573 → 152,033 |           0.1µs | `<method 'startswith' of 'str' objects>`               | `<unknown>` |
|  -5.2% |  -0.96ms |         0.2% |   18.5ms → 17.5ms |               105,517 |           0.2µs | `<method 'count' of 'str' objects>`                    | `<unknown>` |
|  -4.1% |  -0.93ms |         0.3% |   22.3ms → 21.4ms |       15,540 → 15,541 |           1.4µs | `<built-in method builtins.any>`                       | `<unknown>` |
|  -8.2% |  -0.88ms |         0.1% |    10.7ms → 9.8ms |                47,890 |           0.2µs | `<built-in method builtins.sorted>`                    | `<unknown>` |
|  -0.7% |  -0.52ms |         0.9% |   71.0ms → 70.5ms |     864,480 → 864,420 |           0.1µs | `<built-in method builtins.len>`                       | `<unknown>` |
| -85.3% |  -0.51ms |        <0.1% |     0.6ms → 0.1ms |                    84 |   7.1µs → 1.0µs | `<built-in method _abc._abc_subclasscheck>`            | `<unknown>` |
|  -1.0% |  -0.38ms |         0.5% |   40.1ms → 39.7ms |               407,837 |           0.1µs | `<built-in method builtins.id>`                        | `<unknown>` |
|  -5.8% |  -0.31ms |         0.1% |     5.3ms → 5.0ms |                24,389 |           0.2µs | `<built-in method from_iterable>`                      | `<unknown>` |
| -25.9% |  -0.26ms |        <0.1% |     1.0ms → 0.8ms |                     5 |           0.2ms | `<built-in method _imp.exec_dynamic>`                  | `<unknown>` |
|  -4.8% |  -0.23ms |         0.1% |     4.8ms → 4.6ms |                   214 | 22.5µs → 21.4µs | `<built-in method builtins.exec>`                      | `<unknown>` |
| -11.1% |  -0.18ms |        <0.1% |     1.6ms → 1.5ms |                10,506 |   0.2µs → 0.1µs | `<method 'isascii' of 'str' objects>`                  | `<unknown>` |
| -12.7% |  -0.16ms |        <0.1% |     1.3ms → 1.1ms |                    35 | 36.4µs → 31.8µs | `<built-in method posix.open>`                         | `<unknown>` |
|  -1.8% |  -0.13ms |         0.1% |     7.3ms → 7.1ms |       46,998 → 46,999 |           0.2µs | `<method 'setdefault' of 'dict' objects>`              | `<unknown>` |

##### Standard library

| Change |    Delta |     % |           Time |         Calls |            Mean | Function                | Location                                     |
| -----: | -------: | ----: | -------------: | ------------: | --------------: | ----------------------- | -------------------------------------------- |
| -20.0% |  -1.17ms |  0.1% |  5.8ms → 4.7ms |         8,982 |   0.7µs → 0.5µs | `_subx`                 | `/usr/lib/python3.11/re/__init__.py:315`     |
| -78.9% |  -1.06ms | <0.1% |  1.4ms → 0.3ms |           182 |   7.4µs → 1.6µs | `release`               | `<frozen importlib._bootstrap>:125`          |
| -35.5% |  -0.21ms | <0.1% |  0.6ms → 0.4ms |     225 → 153 |   2.7µs → 2.5µs | `__init__`              | `/usr/lib/python3.11/typing.py:1333`         |
| -33.5% |  -0.19ms | <0.1% |  0.6ms → 0.4ms | 1,787 → 1,222 |           0.3µs | `_is_dunder`            | `/usr/lib/python3.11/typing.py:1226`         |
| -26.1% |  -0.18ms | <0.1% |  0.7ms → 0.5ms |     382 → 260 |   1.8µs → 2.0µs | `_type_check`           | `/usr/lib/python3.11/typing.py:168`          |
| -24.1% |  -0.18ms | <0.1% |  0.7ms → 0.6ms | 1,644 → 1,140 |   0.4µs → 0.5µs | `__setattr__`           | `/usr/lib/python3.11/typing.py:1277`         |
| -46.3% |  -0.12ms | <0.1% |  0.3ms → 0.1ms |     597 → 233 |   0.4µs → 0.6µs | `__hash__`              | `/usr/lib/python3.11/typing.py:1351`         |
| -62.2% |  -0.10ms | <0.1% |  0.2ms → 0.1ms |     758 → 268 |           0.2µs | `__eq__`                | `/usr/lib/python3.11/typing.py:1345`         |
| -43.0% |  -0.09ms | <0.1% |  0.2ms → 0.1ms |            31 |   7.1µs → 4.0µs | `__class_getitem__`     | `/usr/lib/python3.11/typing.py:1773`         |
| -62.7% |  -0.08ms | <0.1% | 0.1ms → 49.0µs |      113 → 41 |           1.2µs | `copy_with`             | `/usr/lib/python3.11/typing.py:1540`         |
| -34.2% |  -0.07ms | <0.1% |  0.2ms → 0.1ms |     456 → 334 |           0.4µs | `_type_convert`         | `/usr/lib/python3.11/typing.py:159`          |
| -28.6% |  -0.06ms | <0.1% |          0.2ms |     251 → 179 |           0.9µs | `_collect_parameters`   | `/usr/lib/python3.11/typing.py:245`          |
|  -7.3% |  -0.06ms | <0.1% |  0.8ms → 0.7ms |         1,541 |           0.5µs | `_path_join`            | `<frozen importlib._bootstrap_external>:126` |
| -94.5% |  -0.05ms | <0.1% |  0.1ms → 3.1µs |        26 → 1 |   2.1µs → 3.1µs | `__getitem__`           | `/usr/lib/python3.11/typing.py:1615`         |
| -25.5% | -48.80µs | <0.1% |  0.2ms → 0.1ms |     225 → 153 |           0.9µs | `__init__`              | `/usr/lib/python3.11/typing.py:1238`         |
| -90.2% | -40.96µs | <0.1% | 45.4µs → 4.5µs |            18 |   2.5µs → 0.2µs | `<genexpr>`             | `/usr/lib/python3.11/typing.py:2904`         |
| -22.9% | -39.27µs | <0.1% |  0.2ms → 0.1ms |       87 → 40 |   2.0µs → 3.3µs | `__getitem__`           | `/usr/lib/python3.11/typing.py:1531`         |
|  -5.7% | -38.19µs | <0.1% |  0.7ms → 0.6ms |            21 | 32.0µs → 30.2µs | `_process_class`        | `/usr/lib/python3.11/dataclasses.py:884`     |
| -43.1% | -33.08µs | <0.1% | 0.1ms → 43.8µs |            21 |   3.7µs → 2.1µs | `_fields_in_init_order` | `/usr/lib/python3.11/dataclasses.py:392`     |
| -36.8% | -32.07µs | <0.1% |          0.1ms |      143 → 82 |   0.6µs → 0.7µs | `__getattr__`           | `/usr/lib/python3.11/typing.py:1267`         |

### Total time

Means divide by every call, including recursive ones.

#### Regressions

Functions with the largest increase in time spent within the function and its callees, counting recursive calls once. Categories account for at least 1.0% of self time on the base or the current side.

| Change |     Delta |               % |              Time |   Calls |              Mean | Function                          | Location                              |
| -----: | --------: | --------------: | ----------------: | ------: | ----------------: | --------------------------------- | ------------------------------------- |
|  +7.8% | +352.54ms |   56.6% → 60.7% |     4.51s → 4.87s |       1 |     4.51s → 4.87s | `format_str`                      | `./black/__init__.py:1189 → 1168`     |
|  +3.3% | +225.52ms |   84.5% → 86.9% |     6.74s → 6.97s |       3 |     2.25s → 2.32s | `_format_str_once`                | `./black/__init__.py:1236 → 1215`     |
|  +5.0% | +126.37ms |   31.9% → 33.2% |     2.54s → 2.67s |       3 | 846.7ms → 888.9ms | `lib2to3_parse`                   | `./black/parsing.py:55`               |
|  +5.0% | +126.26ms |   31.8% → 33.2% |     2.54s → 2.67s |       3 | 846.6ms → 888.7ms | `parse_string`                    | `./blib2to3/pgen2/driver.py:198`      |
|  +5.0% | +126.08ms |   31.8% → 33.2% |     2.54s → 2.67s |       3 | 846.4ms → 888.4ms | `parse_tokens`                    | `./blib2to3/pgen2/driver.py:114`      |
|  +4.2% | +109.16ms |   32.5% → 33.7% |     2.59s → 2.70s |  10,968 |             0.2ms | `visit_funcdef`                   | `./black/linegen.py:254`              |
|  +4.0% | +108.96ms |   34.0% → 35.1% |     2.71s → 2.82s | 170,201 |   15.9µs → 16.6µs | `visit_default`                   | `./black/nodes.py:187 → 176`          |
|  +4.0% | +108.35ms |   34.1% → 35.2% |     2.72s → 2.82s | 217,805 |   12.5µs → 13.0µs | `visit`                           | `./black/nodes.py:163 → 152`          |
|  +4.0% | +108.28ms |   34.0% → 35.2% |     2.71s → 2.82s | 172,187 |   15.8µs → 16.4µs | `visit_default`                   | `./black/linegen.py:134`              |
|  +4.0% | +105.15ms |   32.8% → 33.9% |     2.62s → 2.72s |  30,966 |             0.1ms | `visit_suite`                     | `./black/linegen.py:288`              |
|  +3.9% | +104.13ms |   33.3% → 34.5% |     2.66s → 2.76s |  26,757 |             0.1ms | `visit_stmt`                      | `./black/linegen.py:199`              |
|  +5.7% |  +96.89ms |   21.1% → 22.2% |     1.69s → 1.78s |   8,622 |             0.2ms | `visit_simple_stmt`               | `./black/linegen.py:295`              |
|  +4.6% |  +84.37ms |   22.8% → 23.7% |     1.82s → 1.90s |  78,271 |   23.2µs → 24.3µs | `addtoken`                        | `./blib2to3/pgen2/parse.py:242 → 230` |
|  +7.5% |  +77.49ms |   13.0% → 13.8% |     1.03s → 1.11s |   6,534 |             0.2ms | `visit_power`                     | `./black/linegen.py:341`              |
|  +4.3% |  +72.42ms |   21.1% → 21.8% |     1.68s → 1.75s |  78,271 |   21.4µs → 22.4µs | `_addtoken`                       | `./blib2to3/pgen2/parse.py:290 → 278` |
|  +9.1% |  +39.97ms |     5.5% → 6.0% | 439.9ms → 479.9ms |  93,779 |     4.7µs → 5.1µs | `generate_comments`               | `./black/comments.py:52`              |
|  +0.5% |  +39.64ms | 100.6% → 100.5% |     8.02s → 8.06s |     214 |   37.5ms → 37.7ms | `<built-in method builtins.exec>` | `<unknown>`                           |
|  +0.5% |  +39.62ms | 100.6% → 100.5% |     8.02s → 8.06s |       1 |     8.02s → 8.06s | `<module>`                        | `<string>:1`                          |
|  +0.5% |  +39.62ms | 100.6% → 100.5% |     8.02s → 8.06s |       1 |     8.02s → 8.06s | `run_module`                      | `<frozen runpy>:201`                  |
|  +0.5% |  +38.34ms |   98.3% → 98.2% |     7.84s → 7.88s |       1 |     7.84s → 7.88s | `_run_code`                       | `<frozen runpy>:65`                   |

##### Ours

| Change |     Delta |               % |              Time |   Calls |              Mean | Function            | Location                              |
| -----: | --------: | --------------: | ----------------: | ------: | ----------------: | ------------------- | ------------------------------------- |
|  +7.8% | +352.54ms |   56.6% → 60.7% |     4.51s → 4.87s |       1 |     4.51s → 4.87s | `format_str`        | `./black/__init__.py:1189 → 1168`     |
|  +3.3% | +225.52ms |   84.5% → 86.9% |     6.74s → 6.97s |       3 |     2.25s → 2.32s | `_format_str_once`  | `./black/__init__.py:1236 → 1215`     |
|  +5.0% | +126.37ms |   31.9% → 33.2% |     2.54s → 2.67s |       3 | 846.7ms → 888.9ms | `lib2to3_parse`     | `./black/parsing.py:55`               |
|  +5.0% | +126.26ms |   31.8% → 33.2% |     2.54s → 2.67s |       3 | 846.6ms → 888.7ms | `parse_string`      | `./blib2to3/pgen2/driver.py:198`      |
|  +5.0% | +126.08ms |   31.8% → 33.2% |     2.54s → 2.67s |       3 | 846.4ms → 888.4ms | `parse_tokens`      | `./blib2to3/pgen2/driver.py:114`      |
|  +4.2% | +109.16ms |   32.5% → 33.7% |     2.59s → 2.70s |  10,968 |             0.2ms | `visit_funcdef`     | `./black/linegen.py:254`              |
|  +4.0% | +108.96ms |   34.0% → 35.1% |     2.71s → 2.82s | 170,201 |   15.9µs → 16.6µs | `visit_default`     | `./black/nodes.py:187 → 176`          |
|  +4.0% | +108.35ms |   34.1% → 35.2% |     2.72s → 2.82s | 217,805 |   12.5µs → 13.0µs | `visit`             | `./black/nodes.py:163 → 152`          |
|  +4.0% | +108.28ms |   34.0% → 35.2% |     2.71s → 2.82s | 172,187 |   15.8µs → 16.4µs | `visit_default`     | `./black/linegen.py:134`              |
|  +4.0% | +105.15ms |   32.8% → 33.9% |     2.62s → 2.72s |  30,966 |             0.1ms | `visit_suite`       | `./black/linegen.py:288`              |
|  +3.9% | +104.13ms |   33.3% → 34.5% |     2.66s → 2.76s |  26,757 |             0.1ms | `visit_stmt`        | `./black/linegen.py:199`              |
|  +5.7% |  +96.89ms |   21.1% → 22.2% |     1.69s → 1.78s |   8,622 |             0.2ms | `visit_simple_stmt` | `./black/linegen.py:295`              |
|  +4.6% |  +84.37ms |   22.8% → 23.7% |     1.82s → 1.90s |  78,271 |   23.2µs → 24.3µs | `addtoken`          | `./blib2to3/pgen2/parse.py:242 → 230` |
|  +7.5% |  +77.49ms |   13.0% → 13.8% |     1.03s → 1.11s |   6,534 |             0.2ms | `visit_power`       | `./black/linegen.py:341`              |
|  +4.3% |  +72.42ms |   21.1% → 21.8% |     1.68s → 1.75s |  78,271 |   21.4µs → 22.4µs | `_addtoken`         | `./blib2to3/pgen2/parse.py:290 → 278` |
|  +9.1% |  +39.97ms |     5.5% → 6.0% | 439.9ms → 479.9ms |  93,779 |     4.7µs → 5.1µs | `generate_comments` | `./black/comments.py:52`              |
|  +0.5% |  +39.62ms | 100.6% → 100.5% |     8.02s → 8.06s |       1 |     8.02s → 8.06s | `<module>`          | `<string>:1`                          |
|  +0.5% |  +38.34ms |   98.3% → 98.2% |     7.84s → 7.88s |       1 |     7.84s → 7.88s | `<module>`          | `./black/__main__.py:1`               |
|  +0.5% |  +38.34ms |   98.3% → 98.2% |     7.84s → 7.88s |       1 |     7.84s → 7.88s | `patched_main`      | `./black/__init__.py:1594 → 1580`     |
|  +0.5% |  +36.67ms |   98.3% → 98.2% |     7.84s → 7.87s |       1 |     7.84s → 7.87s | `main`              | `./black/__init__.py:244 → 240`       |

##### Native

| Change |    Delta |               % |              Time |             Calls |            Mean | Function                                        | Location    |
| -----: | -------: | --------------: | ----------------: | ----------------: | --------------: | ----------------------------------------------- | ----------- |
|  +0.5% | +39.64ms | 100.6% → 100.5% |     8.02s → 8.06s |               214 | 37.5ms → 37.7ms | `<built-in method builtins.exec>`               | `<unknown>` |
|  +4.3% | +22.47ms |     6.5% → 6.7% | 517.1ms → 539.6ms |           124,424 |   4.2µs → 4.3µs | `<built-in method builtins.next>`               | `<unknown>` |
|  +4.7% |  +3.97ms |            1.1% |   84.2ms → 88.2ms |   15,540 → 15,541 |   5.4µs → 5.7µs | `<built-in method builtins.any>`                | `<unknown>` |
|  +3.8% |  +3.94ms |     1.3% → 1.4% | 104.6ms → 108.5ms |            85,029 |   1.2µs → 1.3µs | `<method 'match' of 're.Pattern' objects>`      | `<unknown>` |
| +22.0% |  +2.97ms |            0.2% |   13.5ms → 16.4ms |   89,561 → 89,212 |           0.2µs | `<method 'endswith' of 'str' objects>`          | `<unknown>` |
| +10.3% |  +1.73ms |            0.2% |   16.8ms → 18.5ms |           168,131 |           0.1µs | `<method 'get' of 'dict' objects>`              | `<unknown>` |
|  +1.6% |  +1.60ms |            1.2% |   97.7ms → 99.3ms |            12,288 |   7.9µs → 8.1µs | `<method 'extend' of 'list' objects>`           | `<unknown>` |
| +28.6% |  +1.51ms |            0.1% |     5.3ms → 6.8ms |            19,402 |           0.3µs | `<method 'readline' of '_io.StringIO' objects>` | `<unknown>` |
| +15.9% |  +1.50ms |            0.1% |    9.4ms → 10.9ms |            45,953 |           0.2µs | `<method 'add' of 'set' objects>`               | `<unknown>` |
| +17.3% |  +1.37ms |            0.1% |     7.9ms → 9.3ms |            74,416 |           0.1µs | `<method 'span' of 're.Match' objects>`         | `<unknown>` |
| +33.7% |  +1.21ms |    <0.1% → 0.1% |     3.6ms → 4.8ms |               940 |   3.8µs → 5.1µs | `<built-in method builtins.eval>`               | `<unknown>` |
|  +0.6% |  +1.08ms |            2.3% | 186.3ms → 187.4ms |                24 |           7.8ms | `<built-in method builtins.__import__>`         | `<unknown>` |
|  +1.7% |  +0.95ms |            0.7% |   57.0ms → 58.0ms | 216,378 → 216,337 |           0.3µs | `<built-in method builtins.getattr>`            | `<unknown>` |
|  +6.6% |  +0.91ms |            0.2% |   13.9ms → 14.8ms |           109,698 |           0.1µs | `<method 'strip' of 'str' objects>`             | `<unknown>` |
| +14.4% |  +0.88ms |            0.1% |     6.1ms → 7.0ms |                93 |           0.1ms | `<built-in method marshal.loads>`               | `<unknown>` |
|  +3.8% |  +0.72ms |            0.2% |   19.1ms → 19.9ms |     8,993 → 8,988 |   2.1µs → 2.2µs | `<method 'sub' of 're.Pattern' objects>`        | `<unknown>` |
| +12.2% |  +0.64ms |            0.1% |     5.2ms → 5.9ms |            20,250 |           0.3µs | `<built-in method builtins.min>`                | `<unknown>` |
|  +2.7% |  +0.53ms |            0.2% |   19.5ms → 20.0ms |               320 |           0.1ms | `<built-in method builtins.__build_class__>`    | `<unknown>` |
|  +5.8% |  +0.41ms |            0.1% |     7.0ms → 7.4ms |            60,271 |           0.1µs | `<method 'isidentifier' of 'str' objects>`      | `<unknown>` |
| +28.3% |  +0.39ms |           <0.1% |     1.4ms → 1.8ms |             8,632 |           0.2µs | `<method 'lower' of 'str' objects>`             | `<unknown>` |

##### Standard library

| Change |    Delta |               % |              Time |         Calls |            Mean | Function                    | Location                                       |
| -----: | -------: | --------------: | ----------------: | ------------: | --------------: | --------------------------- | ---------------------------------------------- |
|  +0.5% | +39.62ms | 100.6% → 100.5% |     8.02s → 8.06s |             1 |   8.02s → 8.06s | `run_module`                | `<frozen runpy>:201`                           |
|  +0.5% | +38.34ms |   98.3% → 98.2% |     7.84s → 7.88s |             1 |   7.84s → 7.88s | `_run_code`                 | `<frozen runpy>:65`                            |
|  +7.1% |  +2.55ms |            0.5% |   36.0ms → 38.5ms |        78,274 |           0.5µs | `debug`                     | `/usr/lib/python3.11/logging/__init__.py:1467` |
|  +6.9% |  +1.99ms |            0.4% |   28.7ms → 30.6ms | 2,475 → 2,470 | 11.6µs → 12.4µs | `_compile`                  | `/usr/lib/python3.11/re/__init__.py:272`       |
| +12.2% |  +1.50ms |            0.2% |   12.4ms → 13.9ms |        78,274 |           0.2µs | `isEnabledFor`              | `/usr/lib/python3.11/logging/__init__.py:1734` |
|  +5.0% |  +1.50ms |            0.4% |   29.8ms → 31.3ms |            44 |           0.7ms | `_handle_fromlist`          | `<frozen importlib._bootstrap>:1209`           |
| +44.0% |  +1.47ms |    <0.1% → 0.1% |     3.3ms → 4.8ms |           663 |   5.0µs → 7.3µs | `search`                    | `/usr/lib/python3.11/re/__init__.py:173`       |
|  +5.3% |  +1.33ms |            0.3% |   25.3ms → 26.7ms |            56 |           0.5ms | `compile`                   | `/usr/lib/python3.11/re/__init__.py:225`       |
|  +2.0% |  +1.30ms |            0.8% |   65.3ms → 66.6ms |           125 |           0.5ms | `get_code`                  | `<frozen importlib._bootstrap_external>:1007`  |
|  +0.7% |  +1.27ms |            2.3% | 186.7ms → 188.0ms |             2 | 93.3ms → 94.0ms | `_get_module_details`       | `<frozen runpy>:105`                           |
|  +4.8% |  +1.22ms |            0.3% |   25.5ms → 26.7ms |            60 |           0.4ms | `compile`                   | `/usr/lib/python3.11/re/_compiler.py:738`      |
|  +0.6% |  +1.08ms |            2.3% | 186.3ms → 187.4ms |           164 |           1.1ms | `_find_and_load`            | `<frozen importlib._bootstrap>:1167`           |
|  +0.6% |  +1.07ms |            2.3% | 186.3ms → 187.4ms |           164 |           1.1ms | `_find_and_load_unlocked`   | `<frozen importlib._bootstrap>:1122`           |
|  +0.6% |  +1.07ms |            2.3% | 186.2ms → 187.3ms |           144 |           1.3ms | `_load_unlocked`            | `<frozen importlib._bootstrap>:666`            |
|  +0.6% |  +1.06ms |            2.3% | 186.2ms → 187.2ms |           124 |           1.5ms | `exec_module`               | `<frozen importlib._bootstrap_external>:934`   |
| +10.4% |  +1.00ms |            0.1% |    9.6ms → 10.7ms |           162 |           0.1ms | `_find_spec`                | `<frozen importlib._bootstrap>:1056`           |
|  +0.5% |  +0.97ms |            2.3% | 185.7ms → 186.7ms |           365 |           0.5ms | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233`            |
| +14.7% |  +0.93ms |            0.1% |     6.3ms → 7.2ms |            93 |           0.1ms | `_compile_bytecode`         | `<frozen importlib._bootstrap_external>:727`   |
|  +5.5% |  +0.89ms |            0.2% |   16.2ms → 17.1ms |        38,142 |           0.4µs | `__hash__`                  | `/usr/lib/python3.11/enum.py:1229`             |
|  +4.2% |  +0.71ms |            0.2% |   17.0ms → 17.8ms |            60 |           0.3ms | `parse`                     | `/usr/lib/python3.11/re/_parser.py:970`        |

#### Improvements

Functions with the largest decrease in time spent within the function and its callees, counting recursive calls once. Categories account for at least 1.0% of self time on the base or the current side.

| Change |     Delta |             % |              Time |             Calls |              Mean | Function                                | Location                          |
| -----: | --------: | ------------: | ----------------: | ----------------: | ----------------: | --------------------------------------- | --------------------------------- |
|  -9.5% | -316.61ms | 41.6% → 37.5% |     3.32s → 3.00s |                 1 |     3.32s → 3.00s | `check_stability_and_equivalence`       | `./black/__init__.py:1037 → 1042` |
| -17.6% | -190.46ms | 13.5% → 11.1% |   1.08s → 888.7ms |                 1 |   1.08s → 888.7ms | `assert_equivalent`                     | `./black/__init__.py:1524 → 1510` |
| -16.7% | -132.15ms |   9.9% → 8.2% | 792.9ms → 660.8ms |     6,490 → 6,485 |             0.1ms | `<method 'join' of 'str' objects>`      | `<unknown>`                       |
| -17.0% | -129.07ms |   9.5% → 7.9% | 758.8ms → 629.7ms |         1,302,758 |     0.6µs → 0.5µs | `_stringify_ast`                        | `./black/parsing.py:174 → 182`    |
| -17.7% | -128.47ms |   9.1% → 7.4% | 723.9ms → 595.4ms |         1,107,184 |     0.7µs → 0.5µs | `_stringify_ast_with_new_parent`        | `./black/parsing.py:166 → 174`    |
|  -5.7% | -126.70ms | 28.1% → 26.3% |     2.24s → 2.11s |                 1 |     2.24s → 2.11s | `assert_stable`                         | `./black/__init__.py:1557 → 1543` |
| -17.2% |  -57.84ms |   4.2% → 3.5% | 336.6ms → 278.7ms |           90 → 85 |     3.7ms → 3.3ms | `<built-in method builtins.compile>`    | `<unknown>`                       |
| -20.1% |  -57.84ms |   3.6% → 2.9% | 288.0ms → 230.2ms |                 2 | 144.0ms → 115.1ms | `parse`                                 | `/usr/lib/python3.11/ast.py:33`   |
| -20.1% |  -57.83ms |   3.6% → 2.9% | 288.1ms → 230.3ms |                 2 | 144.1ms → 115.2ms | `parse_ast`                             | `./black/parsing.py:129 → 137`    |
| -20.1% |  -57.83ms |   3.6% → 2.9% | 288.1ms → 230.3ms |                 2 | 144.0ms → 115.1ms | `_parse_single_version`                 | `./black/parsing.py:117 → 125`    |
| -31.0% |  -18.27ms |   0.7% → 0.5% |   58.9ms → 40.6ms |            10,393 |     5.7µs → 3.9µs | `is_line_short_enough`                  | `./black/lines.py:807 → 796`      |
| -10.3% |  -18.16ms |   2.2% → 2.0% | 176.7ms → 158.5ms |            35,150 |     5.0µs → 4.5µs | `__str__`                               | `./black/lines.py:490 → 479`      |
|  -1.4% |  -15.23ms | 13.4% → 13.2% |     1.07s → 1.06s |            96,059 |   11.1µs → 11.0µs | `append`                                | `./black/lines.py:63 → 52`        |
|  -9.4% |  -14.35ms |   1.9% → 1.7% | 152.6ms → 138.2ms |            10,761 |   14.2µs → 12.8µs | `_maybe_empty_lines`                    | `./black/lines.py:610 → 599`      |
| -14.0% |  -12.76ms |   1.1% → 1.0% |   91.4ms → 78.6ms | 779,749 → 778,493 |             0.1µs | `<built-in method builtins.isinstance>` | `<unknown>`                       |
| -31.1% |  -11.67ms |   0.5% → 0.3% |   37.5ms → 25.8ms |               366 |             0.1ms | `visit_factor`                          | `./black/linegen.py:379`          |
|  -2.6% |  -10.71ms |   5.1% → 4.9% | 404.4ms → 393.7ms |                 3 | 134.8ms → 131.2ms | `get_features_used`                     | `./black/__init__.py:1307 → 1286` |
|  -2.6% |  -10.67ms |   5.1% → 4.9% | 404.5ms → 393.8ms |                 3 | 134.8ms → 131.3ms | `detect_target_versions`                | `./black/__init__.py:1464 → 1443` |
| -22.8% |  -10.64ms |   0.6% → 0.4% |   46.6ms → 36.0ms |           404,386 |             0.1µs | `<method 'pop' of 'list' objects>`      | `<unknown>`                       |
|  -4.6% |   -9.43ms |   2.5% → 2.4% | 203.2ms → 193.8ms |            10,761 |   18.9µs → 18.0µs | `maybe_empty_lines`                     | `./black/lines.py:560 → 549`      |

##### Ours

| Change |     Delta |             % |              Time |     Calls |              Mean | Function                          | Location                          |
| -----: | --------: | ------------: | ----------------: | --------: | ----------------: | --------------------------------- | --------------------------------- |
|  -9.5% | -316.61ms | 41.6% → 37.5% |     3.32s → 3.00s |         1 |     3.32s → 3.00s | `check_stability_and_equivalence` | `./black/__init__.py:1037 → 1042` |
| -17.6% | -190.46ms | 13.5% → 11.1% |   1.08s → 888.7ms |         1 |   1.08s → 888.7ms | `assert_equivalent`               | `./black/__init__.py:1524 → 1510` |
| -17.0% | -129.07ms |   9.5% → 7.9% | 758.8ms → 629.7ms | 1,302,758 |     0.6µs → 0.5µs | `_stringify_ast`                  | `./black/parsing.py:174 → 182`    |
| -17.7% | -128.47ms |   9.1% → 7.4% | 723.9ms → 595.4ms | 1,107,184 |     0.7µs → 0.5µs | `_stringify_ast_with_new_parent`  | `./black/parsing.py:166 → 174`    |
|  -5.7% | -126.70ms | 28.1% → 26.3% |     2.24s → 2.11s |         1 |     2.24s → 2.11s | `assert_stable`                   | `./black/__init__.py:1557 → 1543` |
| -20.1% |  -57.83ms |   3.6% → 2.9% | 288.1ms → 230.3ms |         2 | 144.1ms → 115.2ms | `parse_ast`                       | `./black/parsing.py:129 → 137`    |
| -20.1% |  -57.83ms |   3.6% → 2.9% | 288.1ms → 230.3ms |         2 | 144.0ms → 115.1ms | `_parse_single_version`           | `./black/parsing.py:117 → 125`    |
| -31.0% |  -18.27ms |   0.7% → 0.5% |   58.9ms → 40.6ms |    10,393 |     5.7µs → 3.9µs | `is_line_short_enough`            | `./black/lines.py:807 → 796`      |
| -10.3% |  -18.16ms |   2.2% → 2.0% | 176.7ms → 158.5ms |    35,150 |     5.0µs → 4.5µs | `__str__`                         | `./black/lines.py:490 → 479`      |
|  -1.4% |  -15.23ms | 13.4% → 13.2% |     1.07s → 1.06s |    96,059 |   11.1µs → 11.0µs | `append`                          | `./black/lines.py:63 → 52`        |
|  -9.4% |  -14.35ms |   1.9% → 1.7% | 152.6ms → 138.2ms |    10,761 |   14.2µs → 12.8µs | `_maybe_empty_lines`              | `./black/lines.py:610 → 599`      |
| -31.1% |  -11.67ms |   0.5% → 0.3% |   37.5ms → 25.8ms |       366 |             0.1ms | `visit_factor`                    | `./black/linegen.py:379`          |
|  -2.6% |  -10.71ms |   5.1% → 4.9% | 404.4ms → 393.7ms |         3 | 134.8ms → 131.2ms | `get_features_used`               | `./black/__init__.py:1307 → 1286` |
|  -2.6% |  -10.67ms |   5.1% → 4.9% | 404.5ms → 393.8ms |         3 | 134.8ms → 131.3ms | `detect_target_versions`          | `./black/__init__.py:1464 → 1443` |
|  -4.6% |   -9.43ms |   2.5% → 2.4% | 203.2ms → 193.8ms |    10,761 |   18.9µs → 18.0µs | `maybe_empty_lines`               | `./black/lines.py:560 → 549`      |
| -25.6% |   -9.31ms |   0.5% → 0.3% |   36.4ms → 27.1ms |    10,761 |     3.4µs → 2.5µs | `all_lines`                       | `./black/lines.py:538 → 527`      |
|  -2.6% |   -9.07ms |   4.4% → 4.3% | 354.1ms → 345.0ms |    67,692 |     5.2µs → 5.1µs | `whitespace`                      | `./black/nodes.py:194 → 183`      |
| -31.9% |   -8.60ms |   0.3% → 0.2% |   26.9ms → 18.3ms |       102 |     0.3ms → 0.2ms | `visit_decorators`                | `./black/linegen.py:335`          |
|  -3.4% |   -7.65ms |   2.8% → 2.7% | 223.9ms → 216.3ms |    10,665 |   21.0µs → 20.3µs | `run_transformer`                 | `./black/linegen.py:1755 → 1771`  |
|  -7.8% |   -6.93ms |   1.1% → 1.0% |   88.9ms → 82.0ms |   147,879 |             0.6µs | `__new__`                         | `./blib2to3/pytree.py:81 → 70`    |

##### Native

| Change |     Delta |            % |              Time |                 Calls |            Mean | Function                                               | Location    |
| -----: | --------: | -----------: | ----------------: | --------------------: | --------------: | ------------------------------------------------------ | ----------- |
| -16.7% | -132.15ms |  9.9% → 8.2% | 792.9ms → 660.8ms |         6,490 → 6,485 |           0.1ms | `<method 'join' of 'str' objects>`                     | `<unknown>` |
| -17.2% |  -57.84ms |  4.2% → 3.5% | 336.6ms → 278.7ms |               90 → 85 |   3.7ms → 3.3ms | `<built-in method builtins.compile>`                   | `<unknown>` |
| -14.0% |  -12.76ms |  1.1% → 1.0% |   91.4ms → 78.6ms |     779,749 → 778,493 |           0.1µs | `<built-in method builtins.isinstance>`                | `<unknown>` |
| -22.8% |  -10.64ms |  0.6% → 0.4% |   46.6ms → 36.0ms |               404,386 |           0.1µs | `<method 'pop' of 'list' objects>`                     | `<unknown>` |
|  -6.3% |   -2.67ms |         0.5% |   42.3ms → 39.6ms |     148,065 → 148,066 |           0.3µs | `<built-in method __new__ of type object at 0x942fc8>` | `<unknown>` |
|  -1.3% |   -1.21ms |         1.1% |   90.9ms → 89.7ms | 1,017,900 → 1,017,902 |           0.1µs | `<method 'append' of 'list' objects>`                  | `<unknown>` |
| -22.2% |   -1.05ms | 0.1% → <0.1% |     4.7ms → 3.7ms |                25,640 |   0.2µs → 0.1µs | `<method 'rstrip' of 'str' objects>`                   | `<unknown>` |
|  -5.6% |   -1.04ms |         0.2% |   18.5ms → 17.5ms |     152,573 → 152,033 |           0.1µs | `<method 'startswith' of 'str' objects>`               | `<unknown>` |
|  -5.2% |   -0.96ms |         0.2% |   18.5ms → 17.5ms |               105,517 |           0.2µs | `<method 'count' of 'str' objects>`                    | `<unknown>` |
|  -8.1% |   -0.87ms |         0.1% |    10.7ms → 9.9ms |                47,890 |           0.2µs | `<built-in method builtins.sorted>`                    | `<unknown>` |
|  -0.7% |   -0.51ms |         0.9% |   71.3ms → 70.8ms |     864,480 → 864,420 |           0.1µs | `<built-in method builtins.len>`                       | `<unknown>` |
| -81.1% |   -0.51ms |        <0.1% |     0.6ms → 0.1ms |                    84 |   7.4µs → 1.4µs | `<built-in method _abc._abc_subclasscheck>`            | `<unknown>` |
| -77.8% |   -0.50ms |        <0.1% |     0.6ms → 0.1ms |                    41 |  15.7µs → 3.5µs | `<built-in method _abc._abc_instancecheck>`            | `<unknown>` |
|  -1.0% |   -0.38ms |         0.5% |   40.1ms → 39.7ms |               407,837 |           0.1µs | `<built-in method builtins.id>`                        | `<unknown>` |
|  -5.8% |   -0.31ms |         0.1% |     5.3ms → 5.0ms |                24,389 |           0.2µs | `<built-in method from_iterable>`                      | `<unknown>` |
| -25.9% |   -0.26ms |        <0.1% |     1.0ms → 0.8ms |                     5 |           0.2ms | `<built-in method _imp.exec_dynamic>`                  | `<unknown>` |
| -11.1% |   -0.18ms |        <0.1% |     1.6ms → 1.5ms |                10,506 |   0.2µs → 0.1µs | `<method 'isascii' of 'str' objects>`                  | `<unknown>` |
| -12.7% |   -0.16ms |        <0.1% |     1.3ms → 1.1ms |                    35 | 36.4µs → 31.8µs | `<built-in method posix.open>`                         | `<unknown>` |
|  -1.8% |   -0.13ms |         0.1% |     7.3ms → 7.1ms |       46,998 → 46,999 |           0.2µs | `<method 'setdefault' of 'dict' objects>`              | `<unknown>` |
|  -2.6% |   -0.13ms |         0.1% |     5.0ms → 4.8ms |       38,993 → 38,535 |           0.1µs | `<built-in method builtins.hash>`                      | `<unknown>` |

##### Standard library

| Change |    Delta |           % |              Time |         Calls |              Mean | Function            | Location                                      |
| -----: | -------: | ----------: | ----------------: | ------------: | ----------------: | ------------------- | --------------------------------------------- |
| -20.1% | -57.84ms | 3.6% → 2.9% | 288.0ms → 230.2ms |             2 | 144.0ms → 115.1ms | `parse`             | `/usr/lib/python3.11/ast.py:33`               |
| -22.6% |  -1.89ms |        0.1% |     8.4ms → 6.5ms | 4,278 → 3,742 |     2.0µs → 1.7µs | `inner`             | `/usr/lib/python3.11/typing.py:338`           |
| -19.6% |  -1.16ms |        0.1% |     5.9ms → 4.8ms |         8,982 |     0.7µs → 0.5µs | `_subx`             | `/usr/lib/python3.11/re/__init__.py:315`      |
| -75.0% |  -1.06ms |       <0.1% |     1.4ms → 0.4ms |           182 |     7.7µs → 1.9µs | `release`           | `<frozen importlib._bootstrap>:125`           |
| -70.7% |  -1.05ms |       <0.1% |     1.5ms → 0.4ms |           164 |     9.0µs → 2.7µs | `__exit__`          | `<frozen importlib._bootstrap>:173`           |
| -50.3% |  -0.91ms |       <0.1% |     1.8ms → 0.9ms |       87 → 40 |   20.8µs → 22.5µs | `__getitem__`       | `/usr/lib/python3.11/typing.py:1531`          |
| -62.7% |  -0.91ms |       <0.1% |     1.4ms → 0.5ms |      113 → 41 |   12.8µs → 13.2µs | `copy_with`         | `/usr/lib/python3.11/typing.py:1540`          |
| -30.0% |  -0.88ms |       <0.1% |     2.9ms → 2.1ms |     225 → 153 |   13.1µs → 13.4µs | `__init__`          | `/usr/lib/python3.11/typing.py:1333`          |
| -97.0% |  -0.61ms |       <0.1% |    0.6ms → 19.3µs |        26 → 1 |   24.4µs → 19.3µs | `__getitem__`       | `/usr/lib/python3.11/typing.py:1615`          |
| -80.5% |  -0.51ms |       <0.1% |     0.6ms → 0.1ms |            84 |     7.5µs → 1.5µs | `__subclasscheck__` | `<frozen abc>:121`                            |
|  -6.2% |  -0.51ms |        0.1% |     8.2ms → 7.6ms |            21 |             0.4ms | `_process_class`    | `/usr/lib/python3.11/dataclasses.py:884`      |
|  -6.2% |  -0.50ms |        0.1% |     8.2ms → 7.7ms |            21 |             0.4ms | `wrap`              | `/usr/lib/python3.11/dataclasses.py:1209`     |
| -75.6% |  -0.50ms |       <0.1% |     0.7ms → 0.2ms |            41 |    16.1µs → 3.9µs | `__instancecheck__` | `<frozen abc>:117`                            |
| -24.3% |  -0.48ms |       <0.1% |     2.0ms → 1.5ms |     382 → 260 |     5.1µs → 5.7µs | `_type_check`       | `/usr/lib/python3.11/typing.py:168`           |
| -28.0% |  -0.45ms |       <0.1% |     1.6ms → 1.1ms | 1,644 → 1,140 |             1.0µs | `__setattr__`       | `/usr/lib/python3.11/typing.py:1277`          |
|  -8.7% |  -0.40ms |        0.1% |     4.6ms → 4.2ms |            21 |             0.2ms | `dataclass`         | `/usr/lib/python3.11/dataclasses.py:1192`     |
| -62.2% |  -0.32ms |       <0.1% |     0.5ms → 0.2ms |     597 → 233 |     0.9µs → 0.8µs | `__hash__`          | `/usr/lib/python3.11/typing.py:1351`          |
| -32.0% |  -0.30ms |       <0.1% |     0.9ms → 0.6ms | 1,787 → 1,222 |             0.5µs | `_is_dunder`        | `/usr/lib/python3.11/typing.py:1226`          |
| -25.9% |  -0.28ms |       <0.1% |     1.1ms → 0.8ms |     225 → 153 |     4.8µs → 5.2µs | `__init__`          | `/usr/lib/python3.11/typing.py:1238`          |
| -26.2% |  -0.27ms |       <0.1% |     1.0ms → 0.8ms |             5 |             0.2ms | `exec_module`       | `<frozen importlib._bootstrap_external>:1239` |

#### Callers

Callers with the largest change in contribution to each function's total time. Inlining can make caller attribution imprecise.

##### `format_str` (`./black/__init__.py:1168`)

| Change |     Delta |      % |          Time | Calls | Caller                 | Location                          |
| -----: | --------: | -----: | ------------: | ----: | ---------------------- | --------------------------------- |
|  +7.8% | +352.54ms | 100.0% | 4.51s → 4.87s |     1 | `format_file_contents` | `./black/__init__.py:1054 → 1059` |

##### `_format_str_once` (`./black/__init__.py:1215`)

| Change |     Delta |             % |          Time | Calls | Caller          | Location                          |
| -----: | --------: | ------------: | ------------: | ----: | --------------- | --------------------------------- |
|  +7.8% | +351.81ms | 66.9% → 69.7% | 4.51s → 4.86s |     2 | `format_str`    | `./black/__init__.py:1189 → 1168` |
|  -5.7% | -126.30ms | 33.1% → 30.3% | 2.23s → 2.11s |     1 | `assert_stable` | `./black/__init__.py:1557 → 1543` |

##### `lib2to3_parse` (`./black/parsing.py:55`)

| Change |     Delta |      % |          Time | Calls | Caller             | Location                          |
| -----: | --------: | -----: | ------------: | ----: | ------------------ | --------------------------------- |
|  +5.0% | +126.37ms | 100.0% | 2.54s → 2.67s |     3 | `_format_str_once` | `./black/__init__.py:1236 → 1215` |

##### `parse_string` (`./blib2to3/pgen2/driver.py:198`)

| Change |     Delta |      % |          Time | Calls | Caller          | Location                |
| -----: | --------: | -----: | ------------: | ----: | --------------- | ----------------------- |
|  +5.0% | +126.26ms | 100.0% | 2.54s → 2.67s |     3 | `lib2to3_parse` | `./black/parsing.py:55` |

##### `parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

| Change |     Delta |      % |          Time | Calls | Caller         | Location                         |
| -----: | --------: | -----: | ------------: | ----: | -------------- | -------------------------------- |
|  +5.0% | +126.08ms | 100.0% | 2.54s → 2.67s |     3 | `parse_string` | `./blib2to3/pgen2/driver.py:198` |

##### `visit_funcdef` (`./black/linegen.py:254`)

| Change |     Delta |      % |          Time |  Calls | Caller  | Location                     |
| -----: | --------: | -----: | ------------: | -----: | ------- | ---------------------------- |
|  +4.2% | +109.16ms | 100.0% | 2.59s → 2.70s | 10,968 | `visit` | `./black/nodes.py:163 → 152` |

##### `visit_default` (`./black/nodes.py:176`)

| Change |     Delta |      % |          Time |   Calls | Caller          | Location                 |
| -----: | --------: | -----: | ------------: | ------: | --------------- | ------------------------ |
|  +4.0% | +108.96ms | 100.0% | 2.71s → 2.82s | 170,201 | `visit_default` | `./black/linegen.py:134` |

##### `visit` (`./black/nodes.py:152`)

| Change |     Delta |             % |            Time |   Calls | Caller             | Location                          |
| -----: | --------: | ------------: | --------------: | ------: | ------------------ | --------------------------------- |
|  +4.0% | +108.89ms | 99.6% → 99.7% |   2.71s → 2.82s | 151,865 | `visit_default`    | `./black/nodes.py:187 → 176`      |
|  +4.2% | +108.54ms | 95.3% → 95.5% |   2.59s → 2.70s |  13,746 | `visit_funcdef`    | `./black/linegen.py:254`          |
|  +4.0% | +108.35ms |        100.0% |   2.72s → 2.82s |  10,764 | `_format_str_once` | `./black/__init__.py:1236 → 1215` |
|  +3.9% | +102.82ms | 97.0% → 96.9% |   2.64s → 2.74s |  41,331 | `visit_stmt`       | `./black/linegen.py:199`          |
| -32.0% |   -8.59ms |   1.0% → 0.6% | 26.8ms → 18.2ms |      99 | `visit_decorators` | `./black/linegen.py:335`          |

##### `visit_default` (`./black/linegen.py:134`)

| Change |     Delta |             % |            Time |   Calls | Caller              | Location                     |
| -----: | --------: | ------------: | --------------: | ------: | ------------------- | ---------------------------- |
|  +4.0% | +108.28ms |        100.0% |   2.71s → 2.82s | 116,687 | `visit`             | `./black/nodes.py:163 → 152` |
|  +4.0% | +104.64ms |         96.3% |   2.61s → 2.72s |  30,966 | `visit_suite`       | `./black/linegen.py:288`     |
|  +5.2% |  +84.77ms | 60.6% → 61.3% |   1.64s → 1.73s |   6,903 | `visit_simple_stmt` | `./black/linegen.py:295`     |
|  +7.3% |  +74.10ms | 37.5% → 38.7% |   1.02s → 1.09s |   6,534 | `visit_power`       | `./black/linegen.py:341`     |
| -31.6% |  -11.74ms |   1.4% → 0.9% | 37.1ms → 25.4ms |     366 | `visit_factor`      | `./black/linegen.py:379`     |

##### `visit_suite` (`./black/linegen.py:288`)

| Change |     Delta |      % |          Time |  Calls | Caller  | Location                     |
| -----: | --------: | -----: | ------------: | -----: | ------- | ---------------------------- |
|  +4.0% | +105.15ms | 100.0% | 2.62s → 2.72s | 30,966 | `visit` | `./black/nodes.py:163 → 152` |

##### `visit_stmt` (`./black/linegen.py:199`)

| Change |     Delta |      % |          Time |  Calls | Caller  | Location                     |
| -----: | --------: | -----: | ------------: | -----: | ------- | ---------------------------- |
|  +3.9% | +104.13ms | 100.0% | 2.66s → 2.76s | 26,757 | `visit` | `./black/nodes.py:163 → 152` |

##### `visit_simple_stmt` (`./black/linegen.py:295`)

| Change |    Delta |      % |          Time | Calls | Caller  | Location                     |
| -----: | -------: | -----: | ------------: | ----: | ------- | ---------------------------- |
|  +5.7% | +96.89ms | 100.0% | 1.69s → 1.78s | 8,622 | `visit` | `./black/nodes.py:163 → 152` |

##### `addtoken` (`./blib2to3/pgen2/parse.py:230`)

| Change |    Delta |      % |          Time |  Calls | Caller         | Location                         |
| -----: | -------: | -----: | ------------: | -----: | -------------- | -------------------------------- |
|  +4.6% | +84.37ms | 100.0% | 1.82s → 1.90s | 78,271 | `parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `visit_power` (`./black/linegen.py:341`)

| Change |    Delta |      % |          Time | Calls | Caller  | Location                     |
| -----: | -------: | -----: | ------------: | ----: | ------- | ---------------------------- |
|  +7.5% | +77.49ms | 100.0% | 1.03s → 1.11s | 6,534 | `visit` | `./black/nodes.py:163 → 152` |

##### `_addtoken` (`./blib2to3/pgen2/parse.py:278`)

| Change |    Delta |      % |          Time |  Calls | Caller     | Location                              |
| -----: | -------: | -----: | ------------: | -----: | ---------- | ------------------------------------- |
|  +4.3% | +72.42ms | 100.0% | 1.68s → 1.75s | 78,271 | `addtoken` | `./blib2to3/pgen2/parse.py:242 → 230` |

##### `generate_comments` (`./black/comments.py:52`)

| Change |    Delta |      % |              Time |  Calls | Caller          | Location                 |
| -----: | -------: | -----: | ----------------: | -----: | --------------- | ------------------------ |
|  +9.1% | +39.97ms | 100.0% | 439.9ms → 479.9ms | 93,779 | `visit_default` | `./black/linegen.py:134` |

##### `<built-in method builtins.exec>` (`<unknown>`)

| Change |    Delta |            % |              Time | Calls | Caller                      | Location                                 |
| -----: | -------: | -----------: | ----------------: | ----: | --------------------------- | ---------------------------------------- |
|  +0.5% | +38.34ms |        97.7% |     7.84s → 7.88s |     1 | `_run_code`                 | `<frozen runpy>:65`                      |
|  +0.4% |  +0.64ms |         2.2% | 180.0ms → 180.7ms |   124 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233`      |
|  -6.1% |  -0.26ms | 0.1% → <0.1% |     4.2ms → 4.0ms |    87 | `_create_fn`                | `/usr/lib/python3.11/dataclasses.py:413` |
| +12.1% |  +0.07ms |        <0.1% |     0.6ms → 0.7ms |     1 | `exec_module`               | `<frozen importlib._bootstrap>:977`      |

##### `<module>` (`<string>:1`)

| Change |    Delta |      % |          Time | Calls | Caller                            | Location    |
| -----: | -------: | -----: | ------------: | ----: | --------------------------------- | ----------- |
|  +0.5% | +39.62ms | 100.0% | 8.02s → 8.06s |     1 | `<built-in method builtins.exec>` | `<unknown>` |

##### `run_module` (`<frozen runpy>:201`)

| Change |    Delta |      % |          Time | Calls | Caller     | Location     |
| -----: | -------: | -----: | ------------: | ----: | ---------- | ------------ |
|  +0.5% | +39.62ms | 100.0% | 8.02s → 8.06s |     1 | `<module>` | `<string>:1` |

##### `_run_code` (`<frozen runpy>:65`)

| Change |    Delta |      % |          Time | Calls | Caller       | Location             |
| -----: | -------: | -----: | ------------: | ----: | ------------ | -------------------- |
|  +0.5% | +38.34ms | 100.0% | 7.84s → 7.88s |     1 | `run_module` | `<frozen runpy>:201` |

##### `<module>` (`./black/__main__.py:1`)

| Change |    Delta |      % |          Time | Calls | Caller                            | Location    |
| -----: | -------: | -----: | ------------: | ----: | --------------------------------- | ----------- |
|  +0.5% | +38.34ms | 100.0% | 7.84s → 7.88s |     1 | `<built-in method builtins.exec>` | `<unknown>` |

##### `patched_main` (`./black/__init__.py:1580`)

| Change |    Delta |      % |          Time | Calls | Caller     | Location                |
| -----: | -------: | -----: | ------------: | ----: | ---------- | ----------------------- |
|  +0.5% | +38.34ms | 100.0% | 7.84s → 7.88s |     1 | `<module>` | `./black/__main__.py:1` |

##### `main` (`./black/__init__.py:240`)

| Change |    Delta |      % |          Time | Calls | Caller     | Location                                                    |
| -----: | -------: | -----: | ------------: | ----: | ---------- | ----------------------------------------------------------- |
|  +0.5% | +36.67ms | 100.0% | 7.84s → 7.87s |     1 | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |

##### `<built-in method builtins.next>` (`<unknown>`)

| Change |    Delta |             % |              Time |  Calls | Caller                                | Location                             |
| -----: | -------: | ------------: | ----------------: | -----: | ------------------------------------- | ------------------------------------ |
|  +5.4% | +24.39ms | 87.9% → 88.8% | 454.7ms → 479.1ms | 85,169 | `__next__`                            | `./blib2to3/pgen2/driver.py:80`      |
| -13.7% |  -2.05ms |   2.9% → 2.4% |   15.0ms → 12.9ms |  2,017 | `gettoken`                            | `./blib2to3/pgen2/pgen.py:357 → 346` |
| +10.4% |  +0.11ms |          0.2% |     1.0ms → 1.1ms |  1,516 | `contains_unsplittable_type_ignore`   | `./black/lines.py:312 → 301`         |
| +17.6% |  +0.06ms |          0.1% |     0.3ms → 0.4ms |    330 | `get_leaves_inside_matching_brackets` | `./black/brackets.py:356`            |
|  -0.1% | -32.97µs |   8.3% → 7.9% |            42.8ms | 10,179 | `_hugging_power_ops_line_to_string`   | `./black/linegen.py:590`             |

##### `<built-in method builtins.any>` (`<unknown>`)

| Change |   Delta |             % |            Time | Calls | Caller                       | Location                                 |
| -----: | ------: | ------------: | --------------: | ----: | ---------------------------- | ---------------------------------------- |
| +99.8% | +4.25ms |   5.1% → 9.6% |   4.3ms → 8.5ms |   123 | `contains_multiline_strings` | `./black/lines.py:345 → 334`             |
|  +2.9% | +1.83ms | 75.4% → 74.1% | 63.6ms → 65.4ms | 3,611 | `is_fstring_start`           | `./blib2to3/pgen2/tokenize.py:470 → 459` |
| -24.5% | -1.18ms |   5.7% → 4.1% |   4.8ms → 3.6ms | 1,239 | `is_complex_subscript`       | `./black/lines.py:441 → 430`             |
|  -7.6% | -0.65ms |  10.2% → 9.0% |   8.6ms → 7.9ms | 8,226 | `get_features_used`          | `./black/__init__.py:1307 → 1286`        |
|  -9.5% | -0.25ms |   3.1% → 2.7% |   2.6ms → 2.3ms | 2,016 | `_contains_fmt_skip_comment` | `./black/comments.py:393`                |

##### `<method 'match' of 're.Pattern' objects>` (`<unknown>`)

| Change |   Delta |             % |              Time |  Calls | Caller                    | Location                                 |
| -----: | ------: | ------------: | ----------------: | -----: | ------------------------- | ---------------------------------------- |
|  +2.6% | +2.59ms | 96.5% → 95.4% | 100.9ms → 103.5ms | 80,767 | `generate_tokens`         | `./blib2to3/pgen2/tokenize.py:565 → 554` |
| +38.7% | +1.25ms |   3.1% → 4.1% |     3.2ms → 4.5ms |  2,832 | `normalize_string_prefix` | `./black/strings.py:143`                 |
| +25.0% | +0.10ms |   0.4% → 0.5% |     0.4ms → 0.5ms |  1,390 | `match`                   | `/usr/lib/python3.11/re/__init__.py:163` |
| +22.3% | +5.29µs |         <0.1% |   23.8µs → 29.1µs |     36 | `_is_type`                | `/usr/lib/python3.11/dataclasses.py:664` |
| +60.3% | +1.58µs |         <0.1% |     2.6µs → 4.2µs |      2 | `find_cookie`             | `/usr/lib/python3.11/tokenize.py:329`    |

##### `<method 'endswith' of 'str' objects>` (`<unknown>`)

| Change |    Delta |             % |            Time |       Calls | Caller                             | Location                             |
| -----: | -------: | ------------: | --------------: | ----------: | ---------------------------------- | ------------------------------------ |
| +23.5% |  +2.96ms | 93.7% → 94.8% | 12.6ms → 15.6ms |      85,166 | `parse_tokens`                     | `./blib2to3/pgen2/driver.py:114`     |
| +12.0% | +49.09µs |   3.0% → 2.8% |   0.4ms → 0.5ms |       1,971 | `normalize_numeric_literal`        | `./black/numerics.py:45`             |
| -29.3% | -41.42µs |   1.1% → 0.6% |           0.1ms | 1,112 → 763 | `_is_dunder`                       | `/usr/lib/python3.11/typing.py:1226` |
| -24.7% | -28.57µs |   0.9% → 0.5% |           0.1ms |         586 | `list_comments`                    | `./black/comments.py:79`             |
| +18.4% | +22.06µs |          0.9% |           0.1ms |         456 | `lines_with_leading_tabs_expanded` | `./black/strings.py:46`              |

##### `<method 'get' of 'dict' objects>` (`<unknown>`)

| Change |    Delta |             % |          Time |  Calls | Caller            | Location                                 |
| -----: | -------: | ------------: | ------------: | -----: | ----------------- | ---------------------------------------- |
| +18.4% |  +1.27ms | 40.9% → 43.9% | 6.9ms → 8.1ms | 71,731 | `classify`        | `./blib2to3/pgen2/parse.py:336 → 324`    |
|  +4.2% |  +0.31ms | 43.2% → 40.8% | 7.3ms → 7.6ms | 67,692 | `get_open_lsqb`   | `./black/brackets.py:213`                |
| +29.3% |  +0.08ms |   1.5% → 1.8% |         0.3ms |  1,808 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:565 → 554` |
|  +2.3% | +34.28µs |   8.9% → 8.2% |         1.5ms | 17,766 | `comments_after`  | `./black/lines.py:429 → 418`             |
|  +3.5% | +14.77µs |   2.5% → 2.4% |         0.4ms |  4,380 | `delimiter_split` | `./black/linegen.py:1203 → 1219`         |

##### `<method 'extend' of 'list' objects>` (`<unknown>`)

| Change |   Delta |             % |            Time |  Calls | Caller             | Location                                                     |
| -----: | ------: | ------------: | --------------: | -----: | ------------------ | ------------------------------------------------------------ |
|  +1.6% | +1.53ms | 98.9% → 98.8% | 96.6ms → 98.1ms |  1,359 | `run_transformer`  | `./black/linegen.py:1755 → 1771`                             |
|  +5.9% | +0.06ms |          1.1% |   1.0ms → 1.1ms | 10,761 | `_format_str_once` | `./black/__init__.py:1236 → 1215`                            |
| +19.8% | +1.71µs |         <0.1% |  8.6µs → 10.3µs |     49 | `_compile_charset` | `/usr/lib/python3.11/re/_compiler.py:214`                    |
|  -2.4% | -1.17µs |         <0.1% | 48.0µs → 46.9µs |     48 | `__init__`         | `<frozen importlib._bootstrap_external>:1559`                |
| +75.0% | +0.75µs |         <0.1% |   1.0µs → 1.8µs |      1 | `decorator`        | `/venv/lib/python3.11/site-packages/click/decorators.py:217` |

##### `<method 'readline' of '_io.StringIO' objects>` (`<unknown>`)

| Change |   Delta |      % |          Time |  Calls | Caller            | Location                                 |
| -----: | ------: | -----: | ------------: | -----: | ----------------- | ---------------------------------------- |
| +28.6% | +1.51ms | 100.0% | 5.3ms → 6.8ms | 19,402 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:565 → 554` |

##### `<method 'add' of 'set' objects>` (`<unknown>`)

| Change |    Delta |             % |            Time |  Calls | Caller                                 | Location                                                 |
| -----: | -------: | ------------: | --------------: | -----: | -------------------------------------- | -------------------------------------------------------- |
| +19.5% |  +1.47ms | 80.1% → 82.6% |   7.5ms → 9.0ms | 30,033 | `classify`                             | `./blib2to3/pgen2/parse.py:336 → 324`                    |
|  +1.5% | +27.57µs | 19.4% → 17.0% |   1.8ms → 1.9ms | 15,647 | `contains_uncollapsable_type_comments` | `./black/lines.py:276 → 265`                             |
| +32.2% |  +4.33µs |   0.1% → 0.2% | 13.5µs → 17.8µs |      3 | `get_features_used`                    | `./black/__init__.py:1307 → 1286`                        |
| -11.3% |  -0.83µs |          0.1% |   7.4µs → 6.5µs |     42 | `namedtuple`                           | `/usr/lib/python3.11/collections/__init__.py:348`        |
| +10.0% |  +0.55µs |          0.1% |   5.5µs → 6.0µs |     72 | `__init__`                             | `/venv/lib/python3.11/site-packages/click/parser.py:128` |

##### `<method 'span' of 're.Match' objects>` (`<unknown>`)

| Change |   Delta |      % |          Time |  Calls | Caller            | Location                                 |
| -----: | ------: | -----: | ------------: | -----: | ----------------- | ---------------------------------------- |
| +17.3% | +1.37ms | 100.0% | 7.9ms → 9.3ms | 74,416 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:565 → 554` |

##### `<built-in method builtins.eval>` (`<unknown>`)

| Change |    Delta |             % |          Time | Calls | Caller       | Location                                          |
| -----: | -------: | ------------: | ------------: | ----: | ------------ | ------------------------------------------------- |
| +37.1% |  +1.19ms | 88.7% → 91.0% | 3.2ms → 4.4ms |   929 | `make_label` | `./blib2to3/pgen2/pgen.py:84 → 73`                |
|  +6.8% | +27.83µs |  11.3% → 9.0% |         0.4ms |    11 | `namedtuple` | `/usr/lib/python3.11/collections/__init__.py:348` |

##### `<built-in method builtins.__import__>` (`<unknown>`)

| Change |   Delta |             % |              Time | Calls | Caller                      | Location                            |
| -----: | ------: | ------------: | ----------------: | ----: | --------------------------- | ----------------------------------- |
|  +0.6% | +1.08ms |        100.0% | 186.3ms → 187.4ms |     1 | `_get_module_details`       | `<frozen runpy>:105`                |
|  +0.2% | +0.06ms | 18.4% → 18.3% |            34.3ms |    22 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233` |
| +22.2% | +0.50µs |         <0.1% |     2.3µs → 2.8µs |     1 | `find_spec`                 | `<frozen importlib.util>:73`        |

##### `<built-in method builtins.getattr>` (`<unknown>`)

| Change |    Delta |             % |            Time |     Calls | Caller                | Location                                  |
| -----: | -------: | ------------: | --------------: | --------: | --------------------- | ----------------------------------------- |
| +12.0% |  +5.02ms | 73.5% → 80.9% | 41.9ms → 46.9ms |   137,531 | `visit`               | `./black/nodes.py:163 → 152`              |
| -29.5% |  -4.16ms | 24.7% → 17.1% |  14.1ms → 9.9ms |    74,728 | `_stringify_ast`      | `./black/parsing.py:174 → 182`            |
| +21.0% | +38.02µs |   0.3% → 0.4% |           0.2ms |     1,353 | `replace`             | `/usr/lib/python3.11/dataclasses.py:1443` |
| +87.7% | +25.08µs |          0.1% |  28.6µs → 0.1ms | 168 → 126 | `_collect_parameters` | `/usr/lib/python3.11/typing.py:245`       |
|  -4.9% | -19.90µs |          0.7% |           0.4ms |       834 | `_init_module_attrs`  | `<frozen importlib._bootstrap>:493`       |

##### `<method 'strip' of 'str' objects>` (`<unknown>`)

| Change |    Delta |             % |          Time |  Calls | Caller                       | Location                                 |
| -----: | -------: | ------------: | ------------: | -----: | ---------------------------- | ---------------------------------------- |
| +13.2% |  +0.32ms | 17.4% → 18.5% | 2.4ms → 2.7ms | 14,026 | `generate_tokens`            | `./blib2to3/pgen2/tokenize.py:565 → 554` |
| +12.8% |  +0.25ms | 14.2% → 15.0% | 2.0ms → 2.2ms | 10,856 | `line_to_string`             | `./black/lines.py:1073 → 1062`           |
| +49.3% |  +0.12ms |   1.8% → 2.5% | 0.2ms → 0.4ms |  2,016 | `_contains_fmt_skip_comment` | `./black/comments.py:393`                |
|  +1.1% |  +0.08ms | 54.1% → 51.3% | 7.5ms → 7.6ms | 67,427 | `append`                     | `./black/lines.py:63 → 52`               |
|  +9.0% | +45.02µs |   3.6% → 3.7% |         0.5ms |  4,160 | `<listcomp>`                 | `./black/parsing.py:154 → 162`           |

##### `<built-in method marshal.loads>` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller              | Location                                     |
| -----: | ------: | -----: | ------------: | ----: | ------------------- | -------------------------------------------- |
| +14.4% | +0.88ms | 100.0% | 6.1ms → 7.0ms |    93 | `_compile_bytecode` | `<frozen importlib._bootstrap_external>:727` |

##### `<method 'sub' of 're.Pattern' objects>` (`<unknown>`)

| Change |    Delta |             % |            Time | Calls | Caller       | Location                                                  |
| -----: | -------: | ------------: | --------------: | ----: | ------------ | --------------------------------------------------------- |
|  +3.9% |  +0.75ms | 99.7% → 99.8% | 19.1ms → 19.8ms | 8,982 | `sub_twice`  | `./black/strings.py:28`                                   |
| -55.8% | -25.62µs |   0.2% → 0.1% | 45.9µs → 20.3µs | 7 → 2 | `sub`        | `/usr/lib/python3.11/re/__init__.py:178`                  |
| +12.8% |  +1.25µs |          0.1% |  9.8µs → 11.0µs |     4 | `strip_ansi` | `/venv/lib/python3.11/site-packages/click/_compat.py:491` |

##### `<built-in method builtins.min>` (`<unknown>`)

| Change |    Delta |             % |           Time |  Calls | Caller               | Location                                  |
| -----: | -------: | ------------: | -------------: | -----: | -------------------- | ----------------------------------------- |
| +15.3% |  +0.58ms | 72.4% → 74.4% |  3.8ms → 4.4ms | 10,761 | `_maybe_empty_lines` | `./black/lines.py:610 → 599`              |
|  +7.3% | +28.93µs |   7.6% → 7.3% |          0.4ms |  2,256 | `delimiter_split`    | `./black/linegen.py:1203 → 1219`          |
|  +7.6% | +23.47µs |   5.9% → 5.7% |          0.3ms |  2,235 | `getwidth`           | `/usr/lib/python3.11/re/_parser.py:172`   |
|  +1.0% |  +5.79µs | 11.6% → 10.4% |          0.6ms |  4,419 | `fix_docstring`      | `./black/strings.py:65`                   |
|  +7.6% |  +0.74µs |          0.2% | 9.8µs → 10.5µs |     54 | `_compile_info`      | `/usr/lib/python3.11/re/_compiler.py:509` |

##### `<built-in method builtins.__build_class__>` (`<unknown>`)

| Change |   Delta |             % |          Time | Calls | Caller     | Location                                                       |
| -----: | ------: | ------------: | ------------: | ----: | ---------- | -------------------------------------------------------------- |
| +51.7% | +0.45ms |   4.5% → 6.6% | 0.9ms → 1.3ms |    15 | `<module>` | `/usr/lib/python3.11/pathlib.py:1`                             |
| +12.6% | +0.26ms | 10.7% → 11.7% | 2.1ms → 2.3ms |     4 | `<module>` | `/venv/lib/python3.11/site-packages/packaging/version.py:1`    |
| -53.7% | -0.22ms |   2.1% → 1.0% | 0.4ms → 0.2ms |     4 | `<module>` | `./blib2to3/pgen2/pgen.py:1`                                   |
|  +4.1% | +0.21ms | 26.9% → 27.2% | 5.2ms → 5.4ms |     4 | `<module>` | `/venv/lib/python3.11/site-packages/packaging/specifiers.py:1` |
| -29.2% | -0.13ms |   2.2% → 1.5% | 0.4ms → 0.3ms |     4 | `<module>` | `./black/lines.py:1`                                           |

##### `<method 'isidentifier' of 'str' objects>` (`<unknown>`)

| Change |   Delta |     % |          Time |  Calls | Caller            | Location                                                |
| -----: | ------: | ----: | ------------: | -----: | ----------------- | ------------------------------------------------------- |
|  +5.8% | +0.40ms | 99.7% | 7.0ms → 7.4ms | 60,089 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:565 → 554`                |
| +23.2% | +1.17µs |  0.1% | 5.0µs → 6.2µs |     31 | `checkgroupname`  | `/usr/lib/python3.11/re/_parser.py:295`                 |
| +10.6% | +0.75µs |  0.1% | 7.1µs → 7.9µs |     68 | `_parse_decls`    | `/venv/lib/python3.11/site-packages/click/core.py:3264` |
|  +5.5% | +0.34µs |  0.1% | 6.1µs → 6.5µs |     53 | `namedtuple`      | `/usr/lib/python3.11/collections/__init__.py:348`       |
|  -3.1% | -0.13µs |  0.1% | 4.0µs → 3.9µs |     30 | `__init__`        | `/usr/lib/python3.11/inspect.py:2683`                   |

##### `<method 'lower' of 'str' objects>` (`<unknown>`)

| Change |   Delta |             % |          Time | Calls | Caller                      | Location                                                |
| -----: | ------: | ------------: | ------------: | ----: | --------------------------- | ------------------------------------------------------- |
| +29.5% | +0.32ms | 79.7% → 80.4% | 1.1ms → 1.4ms | 6,615 | `visit_power`               | `./black/linegen.py:341`                                |
| +24.1% | +0.07ms | 19.9% → 19.2% |         0.3ms | 1,971 | `normalize_numeric_literal` | `./black/numerics.py:45`                                |
|  -9.3% | -0.33µs |   0.3% → 0.2% | 3.5µs → 3.2µs |    28 | `_parse_decls`              | `/venv/lib/python3.11/site-packages/click/core.py:3264` |
| +21.0% | +0.25µs |          0.1% | 1.2µs → 1.5µs |    11 | `<listcomp>`                | `./black/__init__.py:262 → 258`                         |
| +50.2% | +0.21µs |         <0.1% | 0.4µs → 0.6µs |     4 | `normalize`                 | `/usr/lib/python3.11/locale.py:396`                     |

##### `debug` (`/usr/lib/python3.11/logging/__init__.py:1467`)

| Change |   Delta |      % |            Time |  Calls | Caller         | Location                         |
| -----: | ------: | -----: | --------------: | -----: | -------------- | -------------------------------- |
|  +7.1% | +2.55ms | 100.0% | 36.0ms → 38.5ms | 78,274 | `parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py:272`)

| Change |    Delta |             % |            Time | Calls | Caller    | Location                                 |
| -----: | -------: | ------------: | --------------: | ----: | --------- | ---------------------------------------- |
|  +5.2% |  +1.32ms | 88.3% → 86.8% | 25.3ms → 26.6ms |    56 | `compile` | `/usr/lib/python3.11/re/__init__.py:225` |
| +29.6% |  +0.42ms |   4.9% → 6.0% |   1.4ms → 1.8ms |   663 | `search`  | `/usr/lib/python3.11/re/__init__.py:173` |
| +40.7% |  +0.17ms |   1.5% → 2.0% |   0.4ms → 0.6ms |   356 | `split`   | `/usr/lib/python3.11/re/__init__.py:198` |
|  +9.4% | +37.42µs |          1.4% |           0.4ms |     3 | `findall` | `/usr/lib/python3.11/re/__init__.py:208` |
|  +2.3% | +23.14µs |   3.6% → 3.4% |   1.0ms → 1.1ms | 1,390 | `match`   | `/usr/lib/python3.11/re/__init__.py:163` |

##### `isEnabledFor` (`/usr/lib/python3.11/logging/__init__.py:1734`)

| Change |   Delta |      % |            Time |  Calls | Caller  | Location                                       |
| -----: | ------: | -----: | --------------: | -----: | ------- | ---------------------------------------------- |
| +12.2% | +1.50ms | 100.0% | 12.4ms → 13.9ms | 78,274 | `debug` | `/usr/lib/python3.11/logging/__init__.py:1467` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>:1209`)

| Change |   Delta |             % |            Time | Calls | Caller     | Location                                                             |
| -----: | ------: | ------------: | --------------: | ----: | ---------- | -------------------------------------------------------------------- |
|  +3.7% | +0.84ms | 76.5% → 75.5% | 22.8ms → 23.7ms |     2 | `<module>` | `./black/nodes.py:1`                                                 |
|  +3.3% | +0.73ms | 73.3% → 72.1% | 21.9ms → 22.6ms |     1 | `<module>` | `./blib2to3/pygram.py:1`                                             |
|  +9.5% | +0.41ms | 14.7% → 15.3% |   4.4ms → 4.8ms |     3 | `<module>` | `/venv/lib/python3.11/site-packages/click/core.py:1`                 |
| +13.5% | +0.18ms |   4.5% → 4.8% |   1.3ms → 1.5ms |     2 | `<module>` | `/venv/lib/python3.11/site-packages/pathspec/patterns/__init__.py:1` |
| +11.9% | +0.09ms |   2.5% → 2.7% |           0.8ms |     1 | `<module>` | `/usr/lib/python3.11/json/decoder.py:1`                              |

##### `search` (`/usr/lib/python3.11/re/__init__.py:173`)

| Change |   Delta |      % |          Time | Calls | Caller         | Location                 |
| -----: | ------: | -----: | ------------: | ----: | -------------- | ------------------------ |
| +44.0% | +1.47ms | 100.0% | 3.3ms → 4.8ms |   663 | `visit_STRING` | `./black/linegen.py:413` |

##### `compile` (`/usr/lib/python3.11/re/__init__.py:225`)

| Change |   Delta |             % |          Time | Calls | Caller                     | Location                                                         |
| -----: | ------: | ------------: | ------------: | ----: | -------------------------- | ---------------------------------------------------------------- |
| +15.4% | +0.27ms |   6.9% → 7.6% | 1.7ms → 2.0ms |     1 | `Version`                  | `/venv/lib/python3.11/site-packages/packaging/version.py:355`    |
| +10.5% | +0.26ms |  9.6% → 10.1% | 2.4ms → 2.7ms |     9 | `<module>`                 | `/usr/lib/python3.11/platform.py:1`                              |
|  +3.6% | +0.18ms | 20.1% → 19.7% | 5.1ms → 5.3ms |     1 | `Specifier`                | `/venv/lib/python3.11/site-packages/packaging/specifiers.py:236` |
|  +2.4% | +0.17ms | 29.1% → 28.3% | 7.4ms → 7.6ms |    14 | `<module>`                 | `./blib2to3/pgen2/tokenize.py:1`                                 |
| +14.5% | +0.11ms |   3.0% → 3.3% | 0.8ms → 0.9ms |     2 | `re_compile_maybe_verbose` | `./black/__init__.py:222 → 218`                                  |

##### `get_code` (`<frozen importlib._bootstrap_external>:1007`)

| Change |   Delta |             % |            Time | Calls | Caller                | Location                                     |
| -----: | ------: | ------------: | --------------: | ----: | --------------------- | -------------------------------------------- |
|  +1.9% | +1.21ms | 99.8% → 99.7% | 65.2ms → 66.4ms |   124 | `exec_module`         | `<frozen importlib._bootstrap_external>:934` |
| +73.9% | +0.09ms |   0.2% → 0.3% |   0.1ms → 0.2ms |     1 | `_get_module_details` | `<frozen runpy>:105`                         |

##### `_get_module_details` (`<frozen runpy>:105`)

| Change |   Delta |      % |              Time | Calls | Caller                | Location             |
| -----: | ------: | -----: | ----------------: | ----: | --------------------- | -------------------- |
|  +0.7% | +1.27ms | 100.0% | 186.7ms → 188.0ms |     1 | `run_module`          | `<frozen runpy>:201` |
|  +0.6% | +1.19ms |  99.9% | 186.5ms → 187.7ms |     1 | `_get_module_details` | `<frozen runpy>:105` |

##### `compile` (`/usr/lib/python3.11/re/_compiler.py:738`)

| Change |   Delta |      % |            Time | Calls | Caller     | Location                                 |
| -----: | ------: | -----: | --------------: | ----: | ---------- | ---------------------------------------- |
|  +4.8% | +1.22ms | 100.0% | 25.5ms → 26.7ms |    60 | `_compile` | `/usr/lib/python3.11/re/__init__.py:272` |

##### `_find_and_load` (`<frozen importlib._bootstrap>:1167`)

| Change |   Delta |             % |            Time | Calls | Caller     | Location                |
| -----: | ------: | ------------: | --------------: | ----: | ---------- | ----------------------- |
| -14.4% | -1.65ms |   6.2% → 5.2% |  11.5ms → 9.8ms |     1 | `<module>` | `./black/nodes.py:1`    |
|  +9.9% | +1.48ms |   8.0% → 8.7% | 14.9ms → 16.4ms |     4 | `<module>` | `./black/linegen.py:1`  |
|  -1.5% | -1.29ms | 46.1% → 45.1% | 85.9ms → 84.6ms |     1 | `<module>` | `./black/comments.py:1` |
| -13.9% | -1.26ms |   4.8% → 4.1% |   9.0ms → 7.8ms |     2 | `<module>` | `./black/strings.py:1`  |
|  -5.8% | -1.11ms |  10.2% → 9.5% | 18.9ms → 17.8ms |     3 | `<module>` | `./black/files.py:1`    |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>:1122`)

| Change |   Delta |      % |              Time | Calls | Caller           | Location                             |
| -----: | ------: | -----: | ----------------: | ----: | ---------------- | ------------------------------------ |
|  +0.6% | +1.07ms | 100.0% | 186.3ms → 187.4ms |   164 | `_find_and_load` | `<frozen importlib._bootstrap>:1167` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>:666`)

| Change |   Delta |      % |              Time | Calls | Caller                    | Location                             |
| -----: | ------: | -----: | ----------------: | ----: | ------------------------- | ------------------------------------ |
|  +0.6% | +1.07ms | 100.0% | 186.2ms → 187.3ms |   144 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>:1122` |

##### `exec_module` (`<frozen importlib._bootstrap_external>:934`)

| Change |   Delta |      % |              Time | Calls | Caller           | Location                            |
| -----: | ------: | -----: | ----------------: | ----: | ---------------- | ----------------------------------- |
|  +0.6% | +1.06ms | 100.0% | 186.2ms → 187.2ms |   124 | `_load_unlocked` | `<frozen importlib._bootstrap>:666` |

##### `_find_spec` (`<frozen importlib._bootstrap>:1056`)

| Change |   Delta |             % |           Time | Calls | Caller                    | Location                             |
| -----: | ------: | ------------: | -------------: | ----: | ------------------------- | ------------------------------------ |
|  +9.6% | +0.90ms | 97.8% → 97.1% | 9.4ms → 10.3ms |   160 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>:1122` |
| +47.9% | +0.10ms |   2.2% → 2.9% |  0.2ms → 0.3ms |     2 | `find_spec`               | `<frozen importlib.util>:73`         |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`)

| Change |   Delta |             % |              Time | Calls | Caller                    | Location                                      |
| -----: | ------: | ------------: | ----------------: | ----: | ------------------------- | --------------------------------------------- |
|  +5.0% | +1.49ms | 16.0% → 16.7% |   29.8ms → 31.3ms |    10 | `_handle_fromlist`        | `<frozen importlib._bootstrap>:1209`          |
| -21.4% | -1.25ms |   3.1% → 2.5% |     5.8ms → 4.6ms |    12 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>:1122`          |
|  +0.4% | +0.64ms | 96.9% → 96.8% | 180.0ms → 180.7ms |   124 | `exec_module`             | `<frozen importlib._bootstrap_external>:934`  |
| -25.9% | -0.27ms |   0.6% → 0.4% |     1.0ms → 0.8ms |     5 | `exec_module`             | `<frozen importlib._bootstrap_external>:1239` |
|  +4.8% | +0.06ms |          0.6% |             1.2ms |     5 | `create_module`           | `<frozen importlib._bootstrap_external>:1231` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>:727`)

| Change |   Delta |      % |          Time | Calls | Caller     | Location                                      |
| -----: | ------: | -----: | ------------: | ----: | ---------- | --------------------------------------------- |
| +14.7% | +0.93ms | 100.0% | 6.3ms → 7.2ms |    93 | `get_code` | `<frozen importlib._bootstrap_external>:1007` |

##### `__hash__` (`/usr/lib/python3.11/enum.py:1229`)

| Change |   Delta |             % |            Time |  Calls | Caller                                  | Location                          |
| -----: | ------: | ------------: | --------------: | -----: | --------------------------------------- | --------------------------------- |
|  +4.7% | +0.75ms | 97.4% → 96.7% | 15.8ms → 16.6ms | 37,060 | `__contains__`                          | `./black/mode.py:244 → 249`       |
| +51.7% | +0.08ms |   0.9% → 1.3% |   0.1ms → 0.2ms |    318 | `_maybe_split_omitting_optional_parens` | `./black/linegen.py:932`          |
| +39.8% | +0.07ms |   1.0% → 1.4% |           0.2ms |    456 | `run_transformer`                       | `./black/linegen.py:1755 → 1771`  |
| +14.0% | +3.67µs |          0.2% | 26.2µs → 29.9µs |     57 | `<setcomp>`                             | `./black/__init__.py:1469 → 1448` |
| +33.3% | +1.96µs |         <0.1% |   5.9µs → 7.8µs |      3 | `<method 'add' of 'set' objects>`       | `<unknown>`                       |

##### `parse` (`/usr/lib/python3.11/re/_parser.py:970`)

| Change |   Delta |      % |            Time | Calls | Caller    | Location                                  |
| -----: | ------: | -----: | --------------: | ----: | --------- | ----------------------------------------- |
|  +4.2% | +0.71ms | 100.0% | 17.0ms → 17.8ms |    60 | `compile` | `/usr/lib/python3.11/re/_compiler.py:738` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1042`)

| Change |     Delta |      % |          Time | Calls | Caller                 | Location                          |
| -----: | --------: | -----: | ------------: | ----: | ---------------------- | --------------------------------- |
|  -9.5% | -316.61ms | 100.0% | 3.32s → 3.00s |     1 | `format_file_contents` | `./black/__init__.py:1054 → 1059` |

##### `assert_equivalent` (`./black/__init__.py:1510`)

| Change |     Delta |      % |            Time | Calls | Caller                            | Location                          |
| -----: | --------: | -----: | --------------: | ----: | --------------------------------- | --------------------------------- |
| -17.6% | -190.46ms | 100.0% | 1.08s → 888.7ms |     1 | `check_stability_and_equivalence` | `./black/__init__.py:1037 → 1042` |

##### `<method 'join' of 'str' objects>` (`<unknown>`)

| Change |     Delta |             % |              Time | Calls | Caller                      | Location                                     |
| -----: | --------: | ------------: | ----------------: | ----: | --------------------------- | -------------------------------------------- |
| -16.8% | -132.77ms | 99.7% → 99.6% | 790.9ms → 658.1ms |     2 | `assert_equivalent`         | `./black/__init__.py:1524 → 1510`            |
| +55.9% |   +0.41ms |   0.1% → 0.2% |     0.7ms → 1.1ms |     3 | `_format_str_once`          | `./black/__init__.py:1236 → 1215`            |
| +38.8% |   +0.20ms |          0.1% |     0.5ms → 0.7ms | 3,252 | `_partially_consume_prefix` | `./blib2to3/pgen2/driver.py:205`             |
| +13.2% |  +33.31µs |         <0.1% |             0.3ms |   444 | `_normalize`                | `./black/parsing.py:151 → 159`               |
| -12.0% |  -30.13µs |         <0.1% |     0.3ms → 0.2ms | 1,541 | `_path_join`                | `<frozen importlib._bootstrap_external>:126` |

##### `_stringify_ast` (`./black/parsing.py:182`)

| Change |     Delta |             % |              Time |     Calls | Caller                             | Location                       |
| -----: | --------: | ------------: | ----------------: | --------: | ---------------------------------- | ------------------------------ |
| -17.0% | -129.07ms |        100.0% | 758.8ms → 629.7ms |   195,574 | `<method 'join' of 'str' objects>` | `<unknown>`                    |
| -18.5% | -127.67ms | 90.9% → 89.3% | 689.7ms → 562.1ms | 1,107,184 | `_stringify_ast_with_new_parent`   | `./black/parsing.py:166 → 174` |

##### `_stringify_ast_with_new_parent` (`./black/parsing.py:174`)

| Change |     Delta |      % |              Time |     Calls | Caller           | Location                       |
| -----: | --------: | -----: | ----------------: | --------: | ---------------- | ------------------------------ |
| -17.7% | -128.47ms | 100.0% | 723.9ms → 595.4ms | 1,107,184 | `_stringify_ast` | `./black/parsing.py:174 → 182` |

##### `assert_stable` (`./black/__init__.py:1543`)

| Change |     Delta |      % |          Time | Calls | Caller                            | Location                          |
| -----: | --------: | -----: | ------------: | ----: | --------------------------------- | --------------------------------- |
|  -5.7% | -126.70ms | 100.0% | 2.24s → 2.11s |     1 | `check_stability_and_equivalence` | `./black/__init__.py:1037 → 1042` |

##### `<built-in method builtins.compile>` (`<unknown>`)

| Change |    Delta |             % |              Time |   Calls | Caller                      | Location                            |
| -----: | -------: | ------------: | ----------------: | ------: | --------------------------- | ----------------------------------- |
| -20.1% | -57.84ms | 85.6% → 82.6% | 288.0ms → 230.1ms |       2 | `parse`                     | `/usr/lib/python3.11/ast.py:33`     |
|  +0.1% | +26.71µs | 14.3% → 17.3% |            48.1ms |      32 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233` |
|  -5.6% | -26.08µs |   0.1% → 0.2% |     0.5ms → 0.4ms | 56 → 51 | `__init__`                  | `/usr/lib/python3.11/typing.py:818` |

##### `parse` (`/usr/lib/python3.11/ast.py:33`)

| Change |    Delta |      % |              Time | Calls | Caller                  | Location                       |
| -----: | -------: | -----: | ----------------: | ----: | ----------------------- | ------------------------------ |
| -20.1% | -57.84ms | 100.0% | 288.0ms → 230.2ms |     2 | `_parse_single_version` | `./black/parsing.py:117 → 125` |

##### `parse_ast` (`./black/parsing.py:137`)

| Change |    Delta |      % |              Time | Calls | Caller              | Location                          |
| -----: | -------: | -----: | ----------------: | ----: | ------------------- | --------------------------------- |
| -20.1% | -57.83ms | 100.0% | 288.1ms → 230.3ms |     2 | `assert_equivalent` | `./black/__init__.py:1524 → 1510` |

##### `_parse_single_version` (`./black/parsing.py:125`)

| Change |    Delta |      % |              Time | Calls | Caller      | Location                       |
| -----: | -------: | -----: | ----------------: | ----: | ----------- | ------------------------------ |
| -20.1% | -57.83ms | 100.0% | 288.1ms → 230.3ms |     2 | `parse_ast` | `./black/parsing.py:129 → 137` |

##### `is_line_short_enough` (`./black/lines.py:796`)

| Change |    Delta |             % |            Time |  Calls | Caller                                  | Location                         |
| -----: | -------: | ------------: | --------------: | -----: | --------------------------------------- | -------------------------------- |
| -94.2% | -19.35ms |  34.9% → 2.9% |  20.5ms → 1.2ms |    117 | `run_transformer`                       | `./black/linegen.py:1755 → 1771` |
|  +2.2% |  +0.81ms | 61.5% → 91.2% | 36.2ms → 37.0ms | 10,025 | `transform_line`                        | `./black/linegen.py:601`         |
| +17.7% |  +0.18ms |   1.8% → 3.0% |   1.0ms → 1.2ms |    123 | `_maybe_split_omitting_optional_parens` | `./black/linegen.py:932`         |
|  +8.9% |  +0.10ms |   1.8% → 2.9% |   1.1ms → 1.2ms |    128 | `_rhs`                                  | `./black/linegen.py:650`         |

##### `__str__` (`./black/lines.py:479`)

| Change |    Delta |             % |            Time |  Calls | Caller                             | Location                          |
| -----: | -------: | ------------: | --------------: | -----: | ---------------------------------- | --------------------------------- |
| -16.5% | -12.26ms | 42.1% → 39.2% | 74.4ms → 62.2ms | 11,664 | `_format_str_once`                 | `./black/__init__.py:1236 → 1215` |
|  -7.9% |  -7.06ms | 50.4% → 51.7% | 89.0ms → 81.9ms | 10,856 | `line_to_string`                   | `./black/lines.py:1073 → 1062`    |
| +14.2% |  +1.14ms |   4.6% → 5.8% |   8.1ms → 9.2ms |  1,545 | `run_transformer`                  | `./black/linegen.py:1755 → 1771`  |
| +17.3% |  +0.20ms |   0.7% → 0.9% |   1.2ms → 1.4ms |    324 | `bracket_split_succeeded_or_raise` | `./black/linegen.py:1056`         |
|  -4.4% |  -0.18ms |   2.3% → 2.4% |   4.0ms → 3.8ms | 10,761 | `all_lines`                        | `./black/lines.py:538 → 527`      |

##### `append` (`./black/lines.py:52`)

| Change |    Delta |             % |            Time |  Calls | Caller                     | Location                         |
| -----: | -------: | ------------: | --------------: | -----: | -------------------------- | -------------------------------- |
|  -1.6% | -16.45ms | 95.1% → 95.0% |   1.02s → 1.00s | 78,425 | `visit_default`            | `./black/linegen.py:134`         |
|  +2.9% |  +0.82ms |   2.7% → 2.8% | 28.4ms → 29.3ms |  7,037 | `bracket_split_build_line` | `./black/linegen.py:1082 → 1123` |
|  +4.6% |  +0.59ms |   1.2% → 1.3% | 12.9ms → 13.5ms |  2,226 | `append_safe`              | `./black/lines.py:104 → 93`      |
|  -2.3% |  -0.24ms |          0.9% |  10.2ms → 9.9ms |  8,310 | `hug_power_op`             | `./black/trans.py:85 → 81`       |
| +14.5% | +45.21µs |         <0.1% |   0.3ms → 0.4ms |     31 | `_safe_add_trailing_comma` | `./black/linegen.py:1188 → 1204` |

##### `_maybe_empty_lines` (`./black/lines.py:599`)

| Change |    Delta |      % |              Time |  Calls | Caller              | Location                     |
| -----: | -------: | -----: | ----------------: | -----: | ------------------- | ---------------------------- |
|  -9.4% | -14.35ms | 100.0% | 152.6ms → 138.2ms | 10,761 | `maybe_empty_lines` | `./black/lines.py:560 → 549` |

##### `<built-in method builtins.isinstance>` (`<unknown>`)

| Change |    Delta |             % |            Time |   Calls | Caller                       | Location                                                 |
| -----: | -------: | ------------: | --------------: | ------: | ---------------------------- | -------------------------------------------------------- |
| -32.2% | -14.18ms | 48.2% → 38.0% | 44.1ms → 29.9ms | 311,486 | `_stringify_ast`             | `./black/parsing.py:174 → 182`                           |
| +20.8% |  +2.36ms | 12.4% → 17.4% | 11.3ms → 13.7ms | 108,028 | `normalize_invisible_parens` | `./black/linegen.py:1328 → 1344`                         |
| -84.2% |  -0.51ms |   0.7% → 0.1% |   0.6ms → 0.1ms |      60 | `convert_type`               | `/venv/lib/python3.11/site-packages/click/types.py:1356` |
|  -2.4% |  -0.34ms | 15.4% → 17.4% | 14.1ms → 13.7ms | 130,280 | `visit_default`              | `./black/nodes.py:187 → 176`                             |
|  +2.3% |  +0.27ms | 12.6% → 15.0% | 11.6ms → 11.8ms | 130,280 | `visit_default`              | `./black/linegen.py:134`                                 |

##### `visit_factor` (`./black/linegen.py:379`)

| Change |    Delta |      % |            Time | Calls | Caller  | Location                     |
| -----: | -------: | -----: | --------------: | ----: | ------- | ---------------------------- |
| -31.1% | -11.67ms | 100.0% | 37.5ms → 25.8ms |   366 | `visit` | `./black/nodes.py:163 → 152` |

##### `get_features_used` (`./black/__init__.py:1286`)

| Change |    Delta |      % |              Time | Calls | Caller                   | Location                          |
| -----: | -------: | -----: | ----------------: | ----: | ------------------------ | --------------------------------- |
|  -2.6% | -10.71ms | 100.0% | 404.4ms → 393.7ms |     3 | `detect_target_versions` | `./black/__init__.py:1464 → 1443` |

##### `detect_target_versions` (`./black/__init__.py:1443`)

| Change |    Delta |      % |              Time | Calls | Caller             | Location                          |
| -----: | -------: | -----: | ----------------: | ----: | ------------------ | --------------------------------- |
|  -2.6% | -10.67ms | 100.0% | 404.5ms → 393.8ms |     3 | `_format_str_once` | `./black/__init__.py:1236 → 1215` |

##### `<method 'pop' of 'list' objects>` (`<unknown>`)

|  Change |    Delta |             % |            Time |   Calls | Caller                                    | Location                              |
| ------: | -------: | ------------: | --------------: | ------: | ----------------------------------------- | ------------------------------------- |
|  -74.9% | -13.24ms | 37.9% → 12.3% |  17.7ms → 4.4ms |  46,466 | `_stringify_ast_with_new_parent`          | `./black/parsing.py:166 → 174`        |
|   +7.5% |  +2.09ms | 59.9% → 83.5% | 27.9ms → 30.0ms | 352,370 | `pop`                                     | `./blib2to3/pgen2/parse.py:398 → 386` |
|  +78.3% |  +0.34ms |   0.9% → 2.1% |   0.4ms → 0.8ms |   3,252 | `parse_tokens`                            | `./blib2to3/pgen2/driver.py:114`      |
|  +30.3% |  +0.11ms |   0.8% → 1.3% |   0.4ms → 0.5ms |     768 | `_maybe_empty_lines`                      | `./black/lines.py:610 → 599`          |
| +115.6% | +42.88µs |   0.1% → 0.2% |  37.1µs → 0.1ms |      72 | `maybe_decrement_after_for_loop_variable` | `./black/brackets.py:173`             |

##### `maybe_empty_lines` (`./black/lines.py:549`)

| Change |   Delta |      % |              Time |  Calls | Caller             | Location                          |
| -----: | ------: | -----: | ----------------: | -----: | ------------------ | --------------------------------- |
|  -4.6% | -9.43ms | 100.0% | 203.2ms → 193.8ms | 10,761 | `_format_str_once` | `./black/__init__.py:1236 → 1215` |

##### `all_lines` (`./black/lines.py:527`)

| Change |   Delta |      % |            Time |  Calls | Caller             | Location                          |
| -----: | ------: | -----: | --------------: | -----: | ------------------ | --------------------------------- |
| -25.6% | -9.31ms | 100.0% | 36.4ms → 27.1ms | 10,761 | `_format_str_once` | `./black/__init__.py:1236 → 1215` |

##### `whitespace` (`./black/nodes.py:183`)

| Change |   Delta |      % |              Time |  Calls | Caller   | Location                   |
| -----: | ------: | -----: | ----------------: | -----: | -------- | -------------------------- |
|  -2.6% | -9.07ms | 100.0% | 354.1ms → 345.0ms | 67,692 | `append` | `./black/lines.py:63 → 52` |

##### `visit_decorators` (`./black/linegen.py:335`)

| Change |   Delta |      % |            Time | Calls | Caller  | Location                     |
| -----: | ------: | -----: | --------------: | ----: | ------- | ---------------------------- |
| -31.9% | -8.60ms | 100.0% | 26.9ms → 18.3ms |   102 | `visit` | `./black/nodes.py:163 → 152` |

##### `run_transformer` (`./black/linegen.py:1771`)

| Change |   Delta |      % |              Time |  Calls | Caller           | Location                 |
| -----: | ------: | -----: | ----------------: | -----: | ---------------- | ------------------------ |
|  -3.4% | -7.65ms | 100.0% | 223.9ms → 216.3ms | 10,665 | `transform_line` | `./black/linegen.py:601` |

##### `__new__` (`./blib2to3/pytree.py:70`)

| Change |   Delta |             % |            Time |   Calls | Caller                     | Location                         |
| -----: | ------: | ------------: | --------------: | ------: | -------------------------- | -------------------------------- |
|  -6.3% | -4.43ms | 79.6% → 80.9% | 70.8ms → 66.3ms | 117,296 | `convert`                  | `./blib2to3/pytree.py:486 → 475` |
| -20.3% | -2.78ms | 15.4% → 13.3% | 13.7ms → 10.9ms |  20,244 | `wrap_in_parentheses`      | `./black/nodes.py:935 → 930`     |
|  +5.4% | +0.18ms |   3.7% → 4.2% |   3.3ms → 3.5ms |   8,274 | `clone`                    | `./blib2to3/pytree.py:452 → 441` |
|  +8.6% | +0.10ms |   1.2% → 1.5% |   1.1ms → 1.2ms |   2,016 | `generate_comments`        | `./black/comments.py:52`         |
| +31.0% | +7.87µs |         <0.1% | 25.4µs → 33.3µs |      31 | `_safe_add_trailing_comma` | `./black/linegen.py:1188 → 1204` |

##### `<built-in method __new__ of type object at 0x942fc8>` (`<unknown>`)

| Change |    Delta |             % |            Time |   Calls | Caller    | Location                                                   |
| -----: | -------: | ------------: | --------------: | ------: | --------- | ---------------------------------------------------------- |
|  -6.3% |  -2.56ms | 96.7% → 96.8% | 40.9ms → 38.3ms | 147,879 | `__new__` | `./blib2to3/pytree.py:81 → 70`                             |
| -11.6% |  -0.09ms |   1.7% → 1.6% |   0.7ms → 0.6ms |      10 | `__new__` | `/usr/lib/python3.11/enum.py:488`                          |
| -31.2% | -25.46µs |   0.2% → 0.1% |           0.1ms |       9 | `__new__` | `/usr/lib/python3.11/typing.py:2891`                       |
|  -0.8% |  -4.25µs |   1.3% → 1.4% |           0.6ms |      40 | `__new__` | `<frozen abc>:105`                                         |
| +11.2% |  +1.00µs |         <0.1% |   8.9µs → 9.9µs |       1 | `__new__` | `/venv/lib/python3.11/site-packages/mypy_extensions.py:56` |

##### `<method 'append' of 'list' objects>` (`<unknown>`)

| Change |   Delta |             % |            Time |   Calls | Caller                           | Location                              |
| -----: | ------: | ------------: | --------------: | ------: | -------------------------------- | ------------------------------------- |
| -10.1% | -3.23ms | 35.2% → 32.1% | 32.0ms → 28.8ms | 352,367 | `push`                           | `./blib2to3/pgen2/parse.py:386 → 374` |
|  +6.7% | +1.85ms | 30.6% → 33.1% | 27.8ms → 29.7ms | 352,367 | `pop`                            | `./blib2to3/pgen2/parse.py:398 → 386` |
| -23.2% | -1.25ms |   5.9% → 4.6% |   5.4ms → 4.1ms |  46,466 | `_stringify_ast_with_new_parent` | `./black/parsing.py:166 → 174`        |
|  +9.5% | +0.60ms |   7.0% → 7.8% |   6.4ms → 7.0ms |  78,271 | `shift`                          | `./blib2to3/pgen2/parse.py:373 → 361` |
|  +2.9% | +0.28ms | 10.7% → 11.2% |  9.7ms → 10.0ms |  95,945 | `append`                         | `./black/lines.py:63 → 52`            |

##### `<method 'rstrip' of 'str' objects>` (`<unknown>`)

| Change |    Delta |             % |          Time |  Calls | Caller            | Location                                     |
| -----: | -------: | ------------: | ------------: | -----: | ----------------- | -------------------------------------------- |
| -26.9% |  -1.03ms | 81.1% → 76.2% | 3.8ms → 2.8ms | 16,029 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:565 → 554`     |
|  -4.3% | -22.86µs | 11.4% → 14.0% |         0.5ms |  5,574 | `fix_docstring`   | `./black/strings.py:65`                      |
|  +8.3% |  +5.53µs |   1.4% → 2.0% |         0.1ms |    697 | `make_comment`    | `./black/comments.py:142`                    |
|  -1.1% |  -3.12µs |   6.1% → 7.8% |         0.3ms |  3,332 | `<listcomp>`      | `<frozen importlib._bootstrap_external>:128` |
| -13.7% |  -0.25µs |         <0.1% | 1.8µs → 1.6µs |      4 | `dirname`         | `<frozen posixpath>:150`                     |

##### `<method 'startswith' of 'str' objects>` (`<unknown>`)

| Change |    Delta |             % |            Time |             Calls | Caller                      | Location                                 |
| -----: | -------: | ------------: | --------------: | ----------------: | --------------------------- | ---------------------------------------- |
| -57.0% |  -1.28ms |  12.2% → 5.5% |   2.3ms → 1.0ms |             3,942 | `normalize_numeric_literal` | `./black/numerics.py:45`                 |
|  +1.5% |  +0.24ms | 83.5% → 89.8% | 15.5ms → 15.7ms | 144,374 → 144,398 | `<genexpr>`                 | `./blib2to3/pgen2/tokenize.py:471 → 460` |
| -30.1% |  -0.07ms |   1.3% → 0.9% |           0.2ms |     1,787 → 1,222 | `_is_dunder`                | `/usr/lib/python3.11/typing.py:1226`     |
| +17.5% | +35.61µs |   1.1% → 1.4% |           0.2ms |             1,283 | `list_comments`             | `./black/comments.py:79`                 |
| +13.7% | +33.74µs |   1.3% → 1.6% |   0.2ms → 0.3ms |               666 | `_is_triple_quoted_string`  | `./black/lines.py:202 → 191`             |

##### `<method 'count' of 'str' objects>` (`<unknown>`)

| Change |    Delta |             % |            Time |  Calls | Caller                      | Location                     |
| -----: | -------: | ------------: | --------------: | -----: | --------------------------- | ---------------------------- |
|  -6.5% |  -1.06ms | 88.2% → 87.0% | 16.3ms → 15.2ms | 91,762 | `normalize_trailing_prefix` | `./black/comments.py:127`    |
|  +4.7% |  +0.08ms |  9.3% → 10.2% |   1.7ms → 1.8ms | 10,761 | `_maybe_empty_lines`        | `./black/lines.py:610 → 599` |
|  +4.3% | +20.24µs |   2.5% → 2.8% |           0.5ms |  2,994 | `normalize_string_quotes`   | `./black/strings.py:169`     |

##### `<built-in method builtins.sorted>` (`<unknown>`)

| Change |    Delta |             % |            Time |  Calls | Caller                       | Location                                               |
| -----: | -------: | ------------: | --------------: | -----: | ---------------------------- | ------------------------------------------------------ |
|  -9.5% |  -0.97ms | 95.7% → 94.2% |  10.3ms → 9.3ms | 46,468 | `_stringify_ast`             | `./black/parsing.py:174 → 182`                         |
| +35.0% |  +0.07ms |   1.9% → 2.9% |   0.2ms → 0.3ms |    758 | `make_dfa`                   | `./blib2to3/pgen2/pgen.py:200 → 189`                   |
| +12.6% | +14.72µs |   1.1% → 1.3% |           0.1ms |    535 | `make_grammar`               | `./blib2to3/pgen2/pgen.py:49 → 38`                     |
| +15.5% |  +5.87µs |          0.4% | 38.0µs → 43.8µs |      1 | `iter_params_for_processing` | `/venv/lib/python3.11/site-packages/click/core.py:147` |
|  +9.1% |  +5.17µs |   0.5% → 0.6% |           0.1ms |    119 | `make_first`                 | `./blib2to3/pgen2/pgen.py:74 → 63`                     |

##### `<built-in method builtins.len>` (`<unknown>`)

| Change |   Delta |             % |            Time |   Calls | Caller            | Location                                 |
| -----: | ------: | ------------: | --------------: | ------: | ----------------- | ---------------------------------------- |
|  -3.1% | -0.85ms | 38.7% → 37.8% | 27.6ms → 26.7ms | 352,370 | `convert`         | `./blib2to3/pytree.py:486 → 475`         |
| -24.9% | -0.77ms |   4.4% → 3.3% |   3.1ms → 2.3ms |  25,945 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:565 → 554` |
|  +5.4% | +0.68ms | 17.7% → 18.8% | 12.6ms → 13.3ms | 156,542 | `addtoken`        | `./blib2to3/pgen2/parse.py:242 → 230`    |
|  +0.7% | +0.10ms | 21.5% → 21.8% | 15.3ms → 15.4ms | 196,978 | `_stringify_ast`  | `./black/parsing.py:174 → 182`           |
|  +3.0% | +0.07ms |   3.5% → 3.6% |           2.5ms |  27,347 | `is_comment`      | `./black/lines.py:124 → 113`             |

##### `<built-in method _abc._abc_subclasscheck>` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller              | Location           |
| -----: | ------: | -----: | ------------: | ----: | ------------------- | ------------------ |
| -81.1% | -0.51ms | 100.0% | 0.6ms → 0.1ms |    84 | `__subclasscheck__` | `<frozen abc>:121` |

##### `<built-in method _abc._abc_instancecheck>` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller              | Location           |
| -----: | ------: | -----: | ------------: | ----: | ------------------- | ------------------ |
| -77.8% | -0.50ms | 100.0% | 0.6ms → 0.1ms |    41 | `__instancecheck__` | `<frozen abc>:117` |

##### `<built-in method builtins.id>` (`<unknown>`)

| Change |    Delta |             % |            Time |   Calls | Caller                                 | Location                         |
| -----: | -------: | ------------: | --------------: | ------: | -------------------------------------- | -------------------------------- |
|  -2.7% |  -0.73ms | 67.5% → 66.3% | 27.1ms → 26.4ms | 276,439 | `update_sibling_maps`                  | `./blib2to3/pytree.py:369 → 358` |
|  +9.6% |  +0.20ms |   5.3% → 5.9% |   2.1ms → 2.3ms |  15,647 | `contains_uncollapsable_type_comments` | `./black/lines.py:276 → 265`     |
|  +2.7% |  +0.20ms | 18.2% → 18.9% |   7.3ms → 7.5ms |  79,881 | `prev_sibling`                         | `./blib2to3/pytree.py:207 → 196` |
| -14.2% |  -0.10ms |   1.8% → 1.6% |   0.7ms → 0.6ms |   7,037 | `bracket_split_build_line`             | `./black/linegen.py:1082 → 1123` |
|  +2.2% | +38.57µs |   4.3% → 4.5% |   1.7ms → 1.8ms |  17,766 | `comments_after`                       | `./black/lines.py:429 → 418`     |

##### `<built-in method from_iterable>` (`<unknown>`)

| Change |   Delta |      % |          Time |  Calls | Caller    | Location                     |
| -----: | ------: | -----: | ------------: | -----: | --------- | ---------------------------- |
|  -5.8% | -0.31ms | 100.0% | 5.3ms → 5.0ms | 24,389 | `__str__` | `./black/lines.py:490 → 479` |

##### `<built-in method _imp.exec_dynamic>` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller                      | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------- | ----------------------------------- |
| -25.9% | -0.26ms | 100.0% | 1.0ms → 0.8ms |     5 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233` |

##### `<method 'isascii' of 'str' objects>` (`<unknown>`)

| Change |   Delta |           % |          Time |  Calls | Caller                       | Location                                |
| -----: | ------: | ----------: | ------------: | -----: | ---------------------------- | --------------------------------------- |
| -11.1% | -0.18ms |       99.4% | 1.6ms → 1.5ms | 10,393 | `str_width`                  | `./black/strings.py:366`                |
|  -3.7% | -0.09µs | 0.1% → 0.2% | 2.3µs → 2.2µs |     25 | `_prefix_from_prefix_string` | `/usr/lib/python3.11/ipaddress.py:474`  |
|  -1.1% | -0.08µs | 0.4% → 0.5% |         7.0µs |     88 | `_parse_octet`               | `/usr/lib/python3.11/ipaddress.py:1213` |

##### `<built-in method posix.open>` (`<unknown>`)

| Change |    Delta |             % |          Time | Calls | Caller           | Location                                     |
| -----: | -------: | ------------: | ------------: | ----: | ---------------- | -------------------------------------------- |
| -15.1% |  -0.18ms | 95.7% → 93.0% | 1.2ms → 1.0ms |    32 | `_write_atomic`  | `<frozen importlib._bootstrap_external>:185` |
| +40.0% | +22.13µs |   4.3% → 7.0% |         0.1ms |     3 | `_mkstemp_inner` | `/usr/lib/python3.11/tempfile.py:382`        |

##### `<method 'setdefault' of 'dict' objects>` (`<unknown>`)

| Change |   Delta |             % |            Time |  Calls | Caller           | Location                                                 |
| -----: | ------: | ------------: | --------------: | -----: | ---------------- | -------------------------------------------------------- |
|  -1.8% | -0.13ms | 98.1% → 98.0% |   7.1ms → 7.0ms | 45,771 | `type_repr`      | `./blib2to3/pytree.py:40 → 29`                           |
|  -5.1% | -5.52µs |   1.5% → 1.4% |           0.1ms |    986 | `make_dfa`       | `./blib2to3/pgen2/pgen.py:200 → 189`                     |
|  +6.8% | +1.20µs |   0.2% → 0.3% | 17.6µs → 18.8µs |    111 | `append_comment` | `./black/lines.py:392 → 381`                             |
| +86.5% | +1.04µs |         <0.1% |   1.2µs → 2.3µs |     12 | `push_context`   | `/venv/lib/python3.11/site-packages/click/globals.py:44` |
| +18.0% | +0.62µs |  <0.1% → 0.1% |   3.5µs → 4.1µs |     32 | `<module>`       | `/usr/lib/python3.11/json/encoder.py:1`                  |

##### `<built-in method builtins.hash>` (`<unknown>`)

| Change |   Delta |             % |            Time |     Calls | Caller     | Location                             |
| -----: | ------: | ------------: | --------------: | --------: | ---------- | ------------------------------------ |
| -82.3% | -0.25ms |   6.0% → 1.1% |   0.3ms → 0.1ms | 597 → 233 | `__hash__` | `/usr/lib/python3.11/typing.py:1351` |
|  +2.5% | +0.12ms | 93.7% → 98.5% |   4.7ms → 4.8ms |    38,142 | `__hash__` | `/usr/lib/python3.11/enum.py:1229`   |
| -34.9% | -5.50µs |   0.3% → 0.2% | 15.8µs → 10.3µs |  125 → 78 | `__hash__` | `/usr/lib/python3.11/typing.py:1637` |
| -27.6% | -3.58µs |   0.3% → 0.2% |  13.0µs → 9.4µs |  123 → 76 | `__hash__` | `/usr/lib/python3.11/typing.py:877`  |
| +34.6% | +0.38µs |         <0.1% |   1.1µs → 1.5µs |         6 | `__hash__` | `/usr/lib/python3.11/pathlib.py:584` |

##### `inner` (`/usr/lib/python3.11/typing.py:338`)

| Change |   Delta |            % |           Time |     Calls | Caller                  | Location                            |
| -----: | ------: | -----------: | -------------: | --------: | ----------------------- | ----------------------------------- |
| -78.6% | -0.17ms |  2.6% → 0.7% | 0.2ms → 46.8µs |     8 → 2 | `<module>`              | `./blib2to3/pgen2/grammar.py:1`     |
| +22.5% | +0.17ms | 9.1% → 14.4% |  0.8ms → 0.9ms |     1,578 | `transform_line`        | `./black/linegen.py:601`            |
| -56.0% | -0.17ms |  3.6% → 2.1% |  0.3ms → 0.1ms |    16 → 7 | `<module>`              | `./blib2to3/pytree.py:1`            |
| +25.4% | +0.16ms | 7.4% → 12.0% |  0.6ms → 0.8ms |     1,242 | `__getitem__`           | `/usr/lib/python3.11/typing.py:467` |
| -51.9% | -0.14ms |  3.3% → 2.0% |  0.3ms → 0.1ms | 219 → 146 | `enumerate_with_length` | `./black/lines.py:460 → 449`        |

##### `_subx` (`/usr/lib/python3.11/re/__init__.py:315`)

| Change |   Delta |      % |          Time | Calls | Caller                                   | Location    |
| -----: | ------: | -----: | ------------: | ----: | ---------------------------------------- | ----------- |
| -19.6% | -1.16ms | 100.0% | 5.9ms → 4.8ms | 8,982 | `<method 'sub' of 're.Pattern' objects>` | `<unknown>` |

##### `release` (`<frozen importlib._bootstrap>:125`)

| Change |   Delta |             % |            Time | Calls | Caller                | Location                            |
| -----: | ------: | ------------: | --------------: | ----: | --------------------- | ----------------------------------- |
| -75.9% | -1.06ms | 98.7% → 95.1% |   1.4ms → 0.3ms |   164 | `__exit__`            | `<frozen importlib._bootstrap>:173` |
|  -3.5% | -0.62µs |   1.3% → 4.9% | 18.0µs → 17.3µs |    18 | `_lock_unlock_module` | `<frozen importlib._bootstrap>:216` |

##### `__exit__` (`<frozen importlib._bootstrap>:173`)

| Change |   Delta |      % |          Time | Calls | Caller           | Location                             |
| -----: | ------: | -----: | ------------: | ----: | ---------------- | ------------------------------------ |
| -70.7% | -1.05ms | 100.0% | 1.5ms → 0.4ms |   164 | `_find_and_load` | `<frozen importlib._bootstrap>:1167` |

##### `__getitem__` (`/usr/lib/python3.11/typing.py:1531`)

| Change |   Delta |      % |          Time |   Calls | Caller  | Location                            |
| -----: | ------: | -----: | ------------: | ------: | ------- | ----------------------------------- |
| -50.3% | -0.91ms | 100.0% | 1.8ms → 0.9ms | 87 → 40 | `inner` | `/usr/lib/python3.11/typing.py:338` |

##### `copy_with` (`/usr/lib/python3.11/typing.py:1540`)

| Change |   Delta |             % |           Time |   Calls | Caller        | Location                             |
| -----: | ------: | ------------: | -------------: | ------: | ------------- | ------------------------------------ |
| -52.4% | -0.58ms | 76.5% → 97.6% |  1.1ms → 0.5ms | 87 → 40 | `__getitem__` | `/usr/lib/python3.11/typing.py:1531` |
| -96.2% | -0.33ms |  23.5% → 2.4% | 0.3ms → 12.9µs |  26 → 1 | `__getitem__` | `/usr/lib/python3.11/typing.py:1615` |

##### `__init__` (`/usr/lib/python3.11/typing.py:1333`)

| Change |    Delta |             % |           Time |    Calls | Caller              | Location                             |
| -----: | -------: | ------------: | -------------: | -------: | ------------------- | ------------------------------------ |
| -62.7% |  -0.83ms | 44.8% → 23.9% |  1.3ms → 0.5ms | 113 → 41 | `copy_with`         | `/usr/lib/python3.11/typing.py:1540` |
| -10.0% |  -0.08ms | 26.7% → 34.4% |  0.8ms → 0.7ms |       52 | `Union`             | `/usr/lib/python3.11/typing.py:638`  |
|  -6.6% | -28.87µs | 15.0% → 20.0% |          0.4ms |       31 | `__class_getitem__` | `/usr/lib/python3.11/typing.py:1773` |
| +35.7% | +14.25µs |   1.4% → 2.6% | 39.9µs → 0.1ms |        3 | `Final`             | `/usr/lib/python3.11/typing.py:617`  |
|  +8.0% | +14.21µs |   6.0% → 9.3% |          0.2ms |       12 | `copy_with`         | `/usr/lib/python3.11/typing.py:1581` |

##### `__getitem__` (`/usr/lib/python3.11/typing.py:1615`)

| Change |   Delta |      % |           Time |  Calls | Caller  | Location                            |
| -----: | ------: | -----: | -------------: | -----: | ------- | ----------------------------------- |
| -97.0% | -0.61ms | 100.0% | 0.6ms → 19.3µs | 26 → 1 | `inner` | `/usr/lib/python3.11/typing.py:338` |

##### `__subclasscheck__` (`<frozen abc>:121`)

| Change |   Delta |             % |          Time | Calls | Caller                                      | Location    |
| -----: | ------: | ------------: | ------------: | ----: | ------------------------------------------- | ----------- |
| -88.3% | -0.52ms | 93.2% → 55.9% | 0.6ms → 0.1ms |    71 | `<built-in method _abc._abc_subclasscheck>` | `<unknown>` |
| -81.4% | -0.51ms | 99.1% → 94.5% | 0.6ms → 0.1ms |    12 | `<built-in method _abc._abc_instancecheck>` | `<unknown>` |
| +20.0% | +1.13µs |   0.9% → 5.5% | 5.6µs → 6.8µs |     1 | `<built-in method _abc._abc_register>`      | `<unknown>` |

##### `_process_class` (`/usr/lib/python3.11/dataclasses.py:884`)

| Change |   Delta |      % |          Time | Calls | Caller | Location                                  |
| -----: | ------: | -----: | ------------: | ----: | ------ | ----------------------------------------- |
|  -6.2% | -0.51ms | 100.0% | 8.2ms → 7.6ms |    21 | `wrap` | `/usr/lib/python3.11/dataclasses.py:1209` |

##### `wrap` (`/usr/lib/python3.11/dataclasses.py:1209`)

| Change |    Delta |             % |          Time | Calls | Caller      | Location                                                                     |
| -----: | -------: | ------------: | ------------: | ----: | ----------- | ---------------------------------------------------------------------------- |
|  -8.7% |  -0.40ms | 55.9% → 54.4% | 4.6ms → 4.2ms |    12 | `dataclass` | `/usr/lib/python3.11/dataclasses.py:1192`                                    |
| -19.8% |  -0.20ms | 12.1% → 10.4% | 1.0ms → 0.8ms |     2 | `<module>`  | `/venv/lib/python3.11/site-packages/pathspec/_backends/hyperscan/_base.py:1` |
| +15.0% |  +0.07ms |   5.6% → 6.8% |         0.5ms |     1 | `<module>`  | `/venv/lib/python3.11/site-packages/pathspec/util.py:1`                      |
|  +1.3% | +15.00µs | 13.9% → 15.0% | 1.1ms → 1.2ms |     3 | `<module>`  | `./black/handle_ipynb_magics.py:1`                                           |
|  +5.7% | +14.58µs |   3.1% → 3.5% |         0.3ms |     1 | `<module>`  | `/venv/lib/python3.11/site-packages/pathspec/pattern.py:1`                   |

##### `__instancecheck__` (`<frozen abc>:117`)

| Change |   Delta |      % |          Time | Calls | Caller                                  | Location    |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------- | ----------- |
| -75.6% | -0.50ms | 100.0% | 0.7ms → 0.2ms |    41 | `<built-in method builtins.isinstance>` | `<unknown>` |

##### `_type_check` (`/usr/lib/python3.11/typing.py:168`)

|  Change |    Delta |             % |          Time |    Calls | Caller       | Location                             |
| ------: | -------: | ------------: | ------------: | -------: | ------------ | ------------------------------------ |
|  -57.9% |  -0.24ms | 21.3% → 11.8% | 0.4ms → 0.2ms | 108 → 44 | `<genexpr>`  | `/usr/lib/python3.11/typing.py:1536` |
| removed |  -0.20ms |  10.3% → 0.0% |   0.2ms → 0ms |   57 → 0 | `<genexpr>`  | `/usr/lib/python3.11/typing.py:1624` |
|  -13.1% | -47.79µs | 18.6% → 21.4% | 0.4ms → 0.3ms |      105 | `<genexpr>`  | `/usr/lib/python3.11/typing.py:670`  |
|  +26.6% | +46.37µs |  8.9% → 14.8% |         0.2ms |       18 | `__init__`   | `/usr/lib/python3.11/typing.py:918`  |
|   -9.8% | -38.71µs | 20.1% → 23.9% |         0.4ms |       24 | `<dictcomp>` | `/usr/lib/python3.11/typing.py:2914` |

##### `__setattr__` (`/usr/lib/python3.11/typing.py:1277`)

| Change |   Delta |             % |          Time |     Calls | Caller     | Location                             |
| -----: | ------: | ------------: | ------------: | --------: | ---------- | ------------------------------------ |
| -26.0% | -0.23ms | 55.9% → 57.4% | 0.9ms → 0.7ms | 900 → 612 | `__init__` | `/usr/lib/python3.11/typing.py:1238` |
| -30.4% | -0.21ms | 44.1% → 42.6% | 0.7ms → 0.5ms | 744 → 528 | `__init__` | `/usr/lib/python3.11/typing.py:1333` |

##### `dataclass` (`/usr/lib/python3.11/dataclasses.py:1192`)

| Change |    Delta |             % |          Time | Calls | Caller     | Location                       |
| -----: | -------: | ------------: | ------------: | ----: | ---------- | ------------------------------ |
| -30.0% |  -0.28ms | 20.6% → 15.8% | 0.9ms → 0.7ms |     1 | `<module>` | `./black/mode.py:1`            |
| -13.7% |  -0.18ms | 29.2% → 27.6% | 1.3ms → 1.2ms |     4 | `<module>` | `./black/lines.py:1`           |
| +15.4% |  +0.07ms | 10.1% → 12.7% |         0.5ms |     1 | `<module>` | `./blib2to3/pgen2/driver.py:1` |
| -13.5% | -45.92µs |   7.4% → 7.0% |         0.3ms |     1 | `<module>` | `./black/cache.py:1`           |
| +13.9% | +33.67µs |   5.3% → 6.6% | 0.2ms → 0.3ms |     1 | `<module>` | `./black/ranges.py:1`          |

##### `__hash__` (`/usr/lib/python3.11/typing.py:1351`)

|  Change |    Delta |             % |            Time |     Calls | Caller                            | Location                             |
| ------: | -------: | ------------: | --------------: | --------: | --------------------------------- | ------------------------------------ |
|  -63.6% |  -0.30ms | 91.0% → 87.8% |   0.5ms → 0.2ms | 368 → 185 | `inner`                           | `/usr/lib/python3.11/typing.py:338`  |
| removed |  -0.10ms |  18.8% → 0.0% |     0.1ms → 0ms |   144 → 0 | `<built-in method builtins.hash>` | `<unknown>`                          |
|  -73.2% | -32.63µs |   8.7% → 6.1% | 44.6µs → 12.0µs |   57 → 32 | `__hash__`                        | `/usr/lib/python3.11/typing.py:1637` |
|  -53.3% | -13.50µs |   4.9% → 6.1% | 25.3µs → 11.8µs |   28 → 16 | `_deduplicate`                    | `/usr/lib/python3.11/typing.py:287`  |

##### `_is_dunder` (`/usr/lib/python3.11/typing.py:1226`)

| Change |    Delta |             % |           Time |         Calls | Caller        | Location                             |
| -----: | -------: | ------------: | -------------: | ------------: | ------------- | ------------------------------------ |
| -31.2% |  -0.27ms | 91.2% → 92.2% |  0.9ms → 0.6ms | 1,644 → 1,140 | `__setattr__` | `/usr/lib/python3.11/typing.py:1277` |
| -40.4% | -33.80µs |   8.8% → 7.8% | 0.1ms → 49.9µs |      143 → 82 | `__getattr__` | `/usr/lib/python3.11/typing.py:1267` |

##### `__init__` (`/usr/lib/python3.11/typing.py:1238`)

| Change |   Delta |      % |          Time |     Calls | Caller     | Location                             |
| -----: | ------: | -----: | ------------: | --------: | ---------- | ------------------------------------ |
| -25.9% | -0.28ms | 100.0% | 1.1ms → 0.8ms | 225 → 153 | `__init__` | `/usr/lib/python3.11/typing.py:1333` |

##### `exec_module` (`<frozen importlib._bootstrap_external>:1239`)

| Change |   Delta |      % |          Time | Calls | Caller           | Location                            |
| -----: | ------: | -----: | ------------: | ----: | ---------------- | ----------------------------------- |
| -26.2% | -0.27ms | 100.0% | 1.0ms → 0.8ms |     5 | `_load_unlocked` | `<frozen importlib._bootstrap>:666` |

#### Callees

Callees with the largest change in contribution to each function's total time. Inlining can make callee attribution imprecise.

##### `format_str` (`./black/__init__.py:1168`)

| Change |     Delta |     % |          Time | Calls | Callee             | Location                          |
| -----: | --------: | ----: | ------------: | ----: | ------------------ | --------------------------------- |
|  +7.8% | +351.81ms | 99.9% | 4.51s → 4.86s |     2 | `_format_str_once` | `./black/__init__.py:1236 → 1215` |

##### `_format_str_once` (`./black/__init__.py:1215`)

| Change |     Delta |             % |              Time |  Calls | Callee                   | Location                          |
| -----: | --------: | ------------: | ----------------: | -----: | ------------------------ | --------------------------------- |
|  +5.0% | +126.37ms | 37.7% → 38.3% |     2.54s → 2.67s |      3 | `lib2to3_parse`          | `./black/parsing.py:55`           |
|  +4.0% | +108.35ms | 40.3% → 40.5% |     2.72s → 2.82s | 10,764 | `visit`                  | `./black/nodes.py:163 → 152`      |
| +12.9% |  +27.14ms |   3.1% → 3.4% | 209.6ms → 236.7ms |      3 | `normalize_fmt_off`      | `./black/comments.py:168`         |
| -16.5% |  -12.26ms |   1.1% → 0.9% |   74.4ms → 62.2ms | 11,664 | `__str__`                | `./black/lines.py:490 → 479`      |
|  -2.6% |  -10.67ms |   6.0% → 5.7% | 404.5ms → 393.8ms |      3 | `detect_target_versions` | `./black/__init__.py:1464 → 1443` |

##### `lib2to3_parse` (`./black/parsing.py:55`)

| Change |     Delta |      % |          Time | Calls | Callee                                  | Location                                 |
| -----: | --------: | -----: | ------------: | ----: | --------------------------------------- | ---------------------------------------- |
|  +5.0% | +126.26ms | 100.0% | 2.54s → 2.67s |     3 | `parse_string`                          | `./blib2to3/pgen2/driver.py:198`         |
| +47.6% |  +24.04µs |  <0.1% |         0.1ms |     3 | `__init__`                              | `./blib2to3/pgen2/driver.py:108`         |
| +17.4% |   +1.33µs |  <0.1% | 7.7µs → 9.0µs |     3 | `get_grammars`                          | `./black/parsing.py:24`                  |
| +53.7% |   +1.21µs |  <0.1% | 2.3µs → 3.5µs |     3 | `generate_tokens`                       | `./blib2to3/pgen2/tokenize.py:565 → 554` |
| +26.1% |   +1.21µs |  <0.1% | 4.6µs → 5.8µs |     3 | `<built-in method builtins.isinstance>` | `<unknown>`                              |

##### `parse_string` (`./blib2to3/pgen2/driver.py:198`)

| Change |     Delta |      % |          Time | Calls | Callee         | Location                         |
| -----: | --------: | -----: | ------------: | ----: | -------------- | -------------------------------- |
|  +5.0% | +126.08ms | 100.0% | 2.54s → 2.67s |     3 | `parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

| Change |    Delta |             % |              Time |  Calls | Callee                                 | Location                                       |
| -----: | -------: | ------------: | ----------------: | -----: | -------------------------------------- | ---------------------------------------------- |
|  +4.6% | +84.37ms | 71.6% → 71.3% |     1.82s → 1.90s | 78,271 | `addtoken`                             | `./blib2to3/pgen2/parse.py:242 → 230`          |
|  +5.4% | +26.22ms | 19.2% → 19.3% | 487.4ms → 513.7ms | 85,169 | `__next__`                             | `./blib2to3/pgen2/driver.py:80`                |
| +23.5% |  +2.96ms |   0.5% → 0.6% |   12.6ms → 15.6ms | 85,166 | `<method 'endswith' of 'str' objects>` | `<unknown>`                                    |
|  +7.1% |  +2.55ms |          1.4% |   36.0ms → 38.5ms | 78,274 | `debug`                                | `/usr/lib/python3.11/logging/__init__.py:1467` |
| +16.3% |  +1.26ms |          0.3% |     7.7ms → 9.0ms |  3,252 | `_partially_consume_prefix`            | `./blib2to3/pgen2/driver.py:205`               |

##### `visit_funcdef` (`./black/linegen.py:254`)

| Change |     Delta |     % |          Time |  Calls | Callee  | Location                     |
| -----: | --------: | ----: | ------------: | -----: | ------- | ---------------------------- |
|  +4.2% | +108.54ms | 99.8% | 2.59s → 2.70s | 13,746 | `visit` | `./black/nodes.py:163 → 152` |
| +14.9% |   +0.09ms | <0.1% | 0.6ms → 0.7ms |    777 | `line`  | `./black/linegen.py:109`     |

##### `visit_default` (`./black/nodes.py:176`)

| Change |     Delta |     % |            Time |   Calls | Callee                                  | Location                     |
| -----: | --------: | ----: | --------------: | ------: | --------------------------------------- | ---------------------------- |
|  +4.0% | +108.89ms | 99.9% |   2.71s → 2.82s | 151,865 | `visit`                                 | `./black/nodes.py:163 → 152` |
|  -2.4% |   -0.34ms |  0.5% | 14.1ms → 13.7ms | 130,280 | `<built-in method builtins.isinstance>` | `<unknown>`                  |

##### `visit` (`./black/nodes.py:152`)

| Change |     Delta |             % |          Time |   Calls | Callee              | Location                 |
| -----: | --------: | ------------: | ------------: | ------: | ------------------- | ------------------------ |
|  +4.2% | +109.16ms | 95.5% → 95.7% | 2.59s → 2.70s |  10,968 | `visit_funcdef`     | `./black/linegen.py:254` |
|  +4.0% | +108.28ms |         99.9% | 2.71s → 2.82s | 116,687 | `visit_default`     | `./black/linegen.py:134` |
|  +4.0% | +105.15ms |         96.3% | 2.62s → 2.72s |  30,966 | `visit_suite`       | `./black/linegen.py:288` |
|  +3.9% | +104.13ms | 97.9% → 97.8% | 2.66s → 2.76s |  26,757 | `visit_stmt`        | `./black/linegen.py:199` |
|  +5.7% |  +96.89ms | 62.1% → 63.1% | 1.69s → 1.78s |   8,622 | `visit_simple_stmt` | `./black/linegen.py:295` |

##### `visit_default` (`./black/linegen.py:134`)

| Change |     Delta |             % |              Time |   Calls | Callee              | Location                         |
| -----: | --------: | ------------: | ----------------: | ------: | ------------------- | -------------------------------- |
|  +4.0% | +108.96ms |         99.9% |     2.71s → 2.82s | 170,201 | `visit_default`     | `./black/nodes.py:187 → 176`     |
|  +9.1% |  +39.97ms | 16.2% → 17.0% | 439.9ms → 479.9ms |  93,779 | `generate_comments` | `./black/comments.py:52`         |
|  -1.6% |  -16.45ms | 37.6% → 35.5% |     1.02s → 1.00s |  78,425 | `append`            | `./black/lines.py:63 → 52`       |
| -11.2% |   -2.62ms |   0.9% → 0.7% |   23.4ms → 20.8ms |  51,737 | `prefix`            | `./blib2to3/pytree.py:480 → 469` |
|  -4.9% |   -0.86ms |   0.7% → 0.6% |   17.7ms → 16.8ms |  91,763 | `any_open_brackets` | `./black/brackets.py:137`        |

##### `visit_suite` (`./black/linegen.py:288`)

| Change |     Delta |     % |          Time |  Calls | Callee          | Location                     |
| -----: | --------: | ----: | ------------: | -----: | --------------- | ---------------------------- |
|  +4.0% | +104.64ms | 99.9% | 2.61s → 2.72s | 30,966 | `visit_default` | `./black/linegen.py:134`     |
|  +8.0% |   +0.46ms |  0.2% | 5.7ms → 6.1ms |  3,252 | `is_stub_suite` | `./black/nodes.py:801 → 796` |

##### `visit_stmt` (`./black/linegen.py:199`)

| Change |     Delta |           % |              Time |  Calls | Callee                       | Location                         |
| -----: | --------: | ----------: | ----------------: | -----: | ---------------------------- | -------------------------------- |
|  +3.9% | +102.82ms |       99.1% |     2.64s → 2.74s | 41,331 | `visit`                      | `./black/nodes.py:163 → 152`     |
|  +2.8% |   +6.05ms | 8.1% → 8.0% | 215.1ms → 221.2ms |  6,531 | `normalize_invisible_parens` | `./black/linegen.py:1328 → 1344` |
|  +1.0% |   +0.06ms |        0.2% |     6.6ms → 6.7ms |  5,160 | `line`                       | `./black/linegen.py:109`         |
|  +0.2% |  +10.17µs |        0.2% |             4.6ms | 22,011 | `is_name_token`              | `./black/nodes.py:979 → 974`     |

##### `visit_simple_stmt` (`./black/linegen.py:295`)

| Change |    Delta |             % |            Time | Calls | Callee          | Location                     |
| -----: | -------: | ------------: | --------------: | ----: | --------------- | ---------------------------- |
|  +5.2% | +84.77ms | 97.5% → 97.0% |   1.64s → 1.73s | 6,903 | `visit_default` | `./black/linegen.py:134`     |
| +21.9% |  +0.75ms |          0.2% |   3.4ms → 4.2ms | 5,589 | `is_arith_like` | `./black/nodes.py:548 → 543` |
|  -1.1% |  -0.12ms |   0.7% → 0.6% | 11.0ms → 10.8ms | 5,589 | `is_stub_suite` | `./black/nodes.py:801 → 796` |
|  -0.6% |  -0.06ms |          0.6% |          10.2ms | 7,308 | `line`          | `./black/linegen.py:109`     |

##### `addtoken` (`./blib2to3/pgen2/parse.py:230`)

| Change |    Delta |             % |            Time |   Calls | Callee                           | Location                              |
| -----: | -------: | ------------: | --------------: | ------: | -------------------------------- | ------------------------------------- |
|  +4.3% | +72.42ms | 92.4% → 92.1% |   1.68s → 1.75s |  78,271 | `_addtoken`                      | `./blib2to3/pgen2/parse.py:290 → 278` |
| +11.9% |  +6.62ms |   3.1% → 3.3% | 55.8ms → 62.4ms |  78,271 | `classify`                       | `./blib2to3/pgen2/parse.py:336 → 324` |
|  +5.4% |  +0.68ms |          0.7% | 12.6ms → 13.3ms | 156,542 | `<built-in method builtins.len>` | `<unknown>`                           |

##### `visit_power` (`./black/linegen.py:341`)

| Change |    Delta |             % |          Time | Calls | Callee                                  | Location                         |
| -----: | -------: | ------------: | ------------: | ----: | --------------------------------------- | -------------------------------- |
|  +7.3% | +74.10ms | 98.5% → 98.3% | 1.02s → 1.09s | 6,534 | `visit_default`                         | `./black/linegen.py:134`         |
| +32.7% |  +0.60ms |          0.2% | 1.8ms → 2.4ms | 6,474 | `remove_await_parens`                   | `./black/linegen.py:1455 → 1471` |
| +29.5% |  +0.32ms |          0.1% | 1.1ms → 1.4ms | 6,615 | `<method 'lower' of 'str' objects>`     | `<unknown>`                      |
| -12.5% |  -0.10ms |          0.1% | 0.8ms → 0.7ms | 8,538 | `<built-in method builtins.isinstance>` | `<unknown>`                      |

##### `_addtoken` (`./blib2to3/pgen2/parse.py:278`)

| Change |    Delta |             % |              Time |   Calls | Callee  | Location                              |
| -----: | -------: | ------------: | ----------------: | ------: | ------- | ------------------------------------- |
| +12.0% | +21.82ms | 10.8% → 11.6% | 181.2ms → 203.0ms | 352,367 | `push`  | `./blib2to3/pgen2/parse.py:386 → 374` |
|  +2.5% | +17.77ms | 41.9% → 41.1% | 702.7ms → 720.5ms | 352,370 | `pop`   | `./blib2to3/pgen2/parse.py:398 → 386` |
|  +2.9% |  +6.89ms | 14.0% → 13.8% | 234.2ms → 241.1ms |  78,271 | `shift` | `./blib2to3/pgen2/parse.py:373 → 361` |

##### `generate_comments` (`./black/comments.py:52`)

| Change |    Delta |             % |              Time |  Calls | Callee                      | Location                         |
| -----: | -------: | ------------: | ----------------: | -----: | --------------------------- | -------------------------------- |
|  -0.5% |  -1.21ms | 56.2% → 51.3% | 247.3ms → 246.1ms | 91,763 | `normalize_trailing_prefix` | `./black/comments.py:127`        |
|  -1.7% |  -0.23ms |   3.1% → 2.8% |   13.8ms → 13.6ms | 91,763 | `prefix`                    | `./blib2to3/pytree.py:473 → 462` |
|  +9.5% |  +0.10ms |          0.2% |     1.1ms → 1.2ms |  2,016 | `__init__`                  | `./blib2to3/pytree.py:400 → 389` |
|  +8.6% |  +0.10ms |   0.3% → 0.2% |     1.1ms → 1.2ms |  2,016 | `__new__`                   | `./blib2to3/pytree.py:81 → 70`   |
| +12.4% | +41.26µs |          0.1% |     0.3ms → 0.4ms |  2,016 | `make_simple_prefix`        | `./black/nodes.py:434 → 429`     |

##### `<built-in method builtins.exec>` (`<unknown>`)

| Change |    Delta |      % |            Time | Calls | Callee     | Location                |
| -----: | -------: | -----: | --------------: | ----: | ---------- | ----------------------- |
|  +0.5% | +39.62ms | 100.0% |   8.02s → 8.06s |     1 | `<module>` | `<string>:1`            |
|  +0.5% | +38.34ms |  97.7% |   7.84s → 7.88s |     1 | `<module>` | `./black/__main__.py:1` |
| +10.3% |  +1.57ms |   0.2% | 15.2ms → 16.8ms |     1 | `<module>` | `./black/linegen.py:1`  |
|  -1.5% |  -1.32ms |   1.1% | 86.4ms → 85.1ms |     1 | `<module>` | `./black/comments.py:1` |
|  -6.4% |  -1.24ms |   0.2% | 19.4ms → 18.2ms |     1 | `<module>` | `./black/files.py:1`    |

##### `<module>` (`<string>:1`)

| Change |    Delta |      % |          Time | Calls | Callee       | Location             |
| -----: | -------: | -----: | ------------: | ----: | ------------ | -------------------- |
|  +0.5% | +39.62ms | 100.0% | 8.02s → 8.06s |     1 | `run_module` | `<frozen runpy>:201` |

##### `run_module` (`<frozen runpy>:201`)

| Change |    Delta |     % |              Time | Calls | Callee                | Location             |
| -----: | -------: | ----: | ----------------: | ----: | --------------------- | -------------------- |
|  +0.5% | +38.34ms | 97.7% |     7.84s → 7.88s |     1 | `_run_code`           | `<frozen runpy>:65`  |
|  +0.7% |  +1.27ms |  2.3% | 186.7ms → 188.0ms |     1 | `_get_module_details` | `<frozen runpy>:105` |

##### `_run_code` (`<frozen runpy>:65`)

| Change |    Delta |      % |          Time | Calls | Callee                                | Location                            |
| -----: | -------: | -----: | ------------: | ----: | ------------------------------------- | ----------------------------------- |
|  +0.5% | +38.34ms | 100.0% | 7.84s → 7.88s |     1 | `<built-in method builtins.exec>`     | `<unknown>`                         |
| +23.6% |  +1.88µs |  <0.1% | 8.0µs → 9.8µs |     1 | `cached`                              | `<frozen importlib._bootstrap>:392` |
| +78.4% |  +0.46µs |  <0.1% | 0.6µs → 1.0µs |     1 | `<method 'update' of 'dict' objects>` | `<unknown>`                         |
| +33.3% |  +0.21µs |  <0.1% | 0.6µs → 0.8µs |     1 | `parent`                              | `<frozen importlib._bootstrap>:405` |

##### `<module>` (`./black/__main__.py:1`)

| Change |    Delta |      % |          Time | Calls | Callee             | Location                             |
| -----: | -------: | -----: | ------------: | ----: | ------------------ | ------------------------------------ |
|  +0.5% | +38.34ms | 100.0% | 7.84s → 7.88s |     1 | `patched_main`     | `./black/__init__.py:1594 → 1580`    |
| +27.3% |  +0.25µs |  <0.1% | 0.9µs → 1.2µs |     1 | `_handle_fromlist` | `<frozen importlib._bootstrap>:1209` |

##### `patched_main` (`./black/__init__.py:1580`)

| Change |    Delta |      % |          Time | Calls | Callee                               | Location                                                |
| -----: | -------: | -----: | ------------: | ----: | ------------------------------------ | ------------------------------------------------------- |
|  +0.5% | +38.33ms | 100.0% | 7.84s → 7.88s |     1 | `__call__`                           | `/venv/lib/python3.11/site-packages/click/core.py:1651` |
| +43.6% |  +0.71µs |  <0.1% | 1.6µs → 2.3µs |     1 | `<built-in method builtins.getattr>` | `<unknown>`                                             |

##### `main` (`./black/__init__.py:240`)

| Change |    Delta |      % |            Time | Calls | Callee         | Location                                               |
| -----: | -------: | -----: | --------------: | ----: | -------------- | ------------------------------------------------------ |
|  +0.5% | +36.48ms | 100.0% |   7.83s → 7.87s |     1 | `reformat_one` | `./black/__init__.py:860 → 865`                        |
| +18.0% |  +0.14ms |  <0.1% |   0.8ms → 0.9ms |     1 | `get_sources`  | `./black/__init__.py:724 → 729`                        |
| +30.9% |  +9.50µs |  <0.1% | 30.8µs → 40.3µs |     2 | `out`          | `./black/output.py:33`                                 |
| +77.2% |  +8.75µs |  <0.1% | 11.3µs → 20.1µs |     1 | `__str__`      | `./black/report.py:80`                                 |
| +46.1% |  +8.13µs |  <0.1% | 17.6µs → 25.8µs |     1 | `exit`         | `/venv/lib/python3.11/site-packages/click/core.py:823` |

##### `<built-in method builtins.next>` (`<unknown>`)

| Change |    Delta |             % |              Time |  Calls | Callee            | Location                                 |
| -----: | -------: | ------------: | ----------------: | -----: | ----------------- | ---------------------------------------- |
|  +4.6% | +20.82ms | 87.0% → 87.2% | 449.8ms → 470.6ms | 87,186 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:565 → 554` |
|  -1.1% |  -0.45ms |   7.6% → 7.2% |   39.1ms → 38.7ms | 10,179 | `hug_power_op`    | `./black/trans.py:85 → 81`               |
| +10.3% | +19.91µs |         <0.1% |             0.2ms |    330 | `<genexpr>`       | `./black/brackets.py:364`                |
|  +3.7% | +10.05µs |          0.1% |             0.3ms |    758 | `<genexpr>`       | `./black/lines.py:329 → 318`             |
|  +3.3% |  +8.48µs |  0.1% → <0.1% |             0.3ms |    758 | `<genexpr>`       | `./black/lines.py:331 → 320`             |

##### `<built-in method builtins.any>` (`<unknown>`)

|  Change |    Delta |             % |            Time |             Calls | Callee      | Location                                 |
| ------: | -------: | ------------: | --------------: | ----------------: | ----------- | ---------------------------------------- |
| +107.2% |  +4.18ms |   4.6% → 9.2% |   3.9ms → 8.1ms |             2,842 | `<genexpr>` | `./black/lines.py:346 → 335`             |
|   +1.6% |  +0.80ms | 58.4% → 56.7% | 49.2ms → 50.0ms | 147,982 → 148,006 | `<genexpr>` | `./blib2to3/pgen2/tokenize.py:471 → 460` |
|  -17.9% |  -0.26ms |   1.7% → 1.4% |   1.5ms → 1.2ms |             8,103 | `<genexpr>` | `./black/comments.py:415`                |
|   +9.1% |  +0.25ms |   3.2% → 3.3% |   2.7ms → 2.9ms |             3,165 | `<genexpr>` | `./black/lines.py:456 → 445`             |
|   -1.0% | -42.80µs |   5.2% → 4.9% |   4.4ms → 4.3ms |            28,083 | `<genexpr>` | `./black/__init__.py:1424 → 1403`        |

##### `<method 'extend' of 'list' objects>` (`<unknown>`)

| Change |   Delta |             % |            Time | Calls | Callee           | Location                                      |
| -----: | ------: | ------------: | --------------: | ----: | ---------------- | --------------------------------------------- |
|  +1.5% | +1.42ms | 98.2% → 98.1% | 95.9ms → 97.3ms | 3,345 | `transform_line` | `./black/linegen.py:601`                      |
|  -4.5% | -0.84µs |         <0.1% | 18.6µs → 17.8µs |   128 | `<genexpr>`      | `<frozen importlib._bootstrap_external>:1565` |

##### `<method 'add' of 'set' objects>` (`<unknown>`)

| Change |   Delta |    % |          Time | Calls | Callee     | Location                           |
| -----: | ------: | ---: | ------------: | ----: | ---------- | ---------------------------------- |
| +33.3% | +1.96µs | 0.1% | 5.9µs → 7.8µs |     3 | `__hash__` | `/usr/lib/python3.11/enum.py:1229` |

##### `<built-in method builtins.__import__>` (`<unknown>`)

| Change |   Delta |      % |              Time | Calls | Callee                | Location                             |
| -----: | ------: | -----: | ----------------: | ----: | --------------------- | ------------------------------------ |
|  +0.6% | +1.08ms | 100.0% | 186.3ms → 187.4ms |    23 | `_find_and_load`      | `<frozen importlib._bootstrap>:1167` |
| -13.2% | -7.04µs |  <0.1% |    0.1ms → 46.5µs |    11 | `_lock_unlock_module` | `<frozen importlib._bootstrap>:216`  |
|  +8.8% | +0.08µs |  <0.1% |             1.0µs |     1 | `_handle_fromlist`    | `<frozen importlib._bootstrap>:1209` |

##### `<built-in method builtins.getattr>` (`<unknown>`)

| Change |   Delta |            % |            Time |   Calls | Callee        | Location                             |
| -----: | ------: | -----------: | --------------: | ------: | ------------- | ------------------------------------ |
| -23.8% | -8.71µs | 0.1% → <0.1% | 36.6µs → 27.9µs |      18 | `__getattr__` | `/usr/lib/python3.11/enum.py:775`    |
| +49.5% | +8.58µs |        <0.1% | 17.3µs → 25.9µs | 18 → 23 | `__getattr__` | `/usr/lib/python3.11/typing.py:1267` |

##### `<method 'sub' of 're.Pattern' objects>` (`<unknown>`)

| Change |    Delta |             % |           Time |  Calls | Callee   | Location                                 |
| -----: | -------: | ------------: | -------------: | -----: | -------- | ---------------------------------------- |
| -19.6% |  -1.16ms | 30.9% → 23.9% |  5.9ms → 4.8ms |  8,982 | `_subx`  | `/usr/lib/python3.11/re/__init__.py:315` |
| +21.6% | +49.45µs |   1.2% → 1.4% |  0.2ms → 0.3ms |     60 | `filter` | `/usr/lib/python3.11/re/__init__.py:321` |
| -65.0% | -14.75µs |  0.1% → <0.1% | 22.7µs → 8.0µs | 15 → 4 | `repl`   | `/usr/lib/python3.11/inspect.py:1443`    |

##### `<built-in method builtins.__build_class__>` (`<unknown>`)

| Change |   Delta |             % |          Time | Calls | Callee            | Location                                                         |
| -----: | ------: | ------------: | ------------: | ----: | ----------------- | ---------------------------------------------------------------- |
| +54.9% | +0.37ms |   3.4% → 5.2% | 0.7ms → 1.0ms |     1 | `_WindowsFlavour` | `/usr/lib/python3.11/pathlib.py:111`                             |
| +15.8% | +0.28ms |  9.2% → 10.3% | 1.8ms → 2.1ms |     1 | `Version`         | `/venv/lib/python3.11/site-packages/packaging/version.py:355`    |
|  +3.8% | +0.20ms | 26.3% → 26.6% | 5.1ms → 5.3ms |     1 | `Specifier`       | `/venv/lib/python3.11/site-packages/packaging/specifiers.py:236` |
| -19.7% | -0.14ms |   3.6% → 2.8% | 0.7ms → 0.6ms |     9 | `__new__`         | `/usr/lib/python3.11/typing.py:2891`                             |
| -45.5% | -0.13ms |   1.4% → 0.8% | 0.3ms → 0.2ms |     1 | `ParserGenerator` | `./blib2to3/pgen2/pgen.py:28 → 17`                               |

##### `debug` (`/usr/lib/python3.11/logging/__init__.py:1467`)

| Change |   Delta |             % |            Time |  Calls | Callee         | Location                                       |
| -----: | ------: | ------------: | --------------: | -----: | -------------- | ---------------------------------------------- |
| +12.2% | +1.50ms | 34.4% → 36.0% | 12.4ms → 13.9ms | 78,274 | `isEnabledFor` | `/usr/lib/python3.11/logging/__init__.py:1734` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py:272`)

| Change |   Delta |             % |            Time |         Calls | Callee                                  | Location                                  |
| -----: | ------: | ------------: | --------------: | ------------: | --------------------------------------- | ----------------------------------------- |
|  +4.8% | +1.22ms | 89.0% → 87.2% | 25.5ms → 26.7ms |            60 | `compile`                               | `/usr/lib/python3.11/re/_compiler.py:738` |
| +15.7% | +0.13ms |   2.9% → 3.1% |   0.8ms → 1.0ms | 2,535 → 2,530 | `<built-in method builtins.isinstance>` | `<unknown>`                               |
| +30.1% | +0.09ms |   1.0% → 1.2% |   0.3ms → 0.4ms |           120 | `__and__`                               | `/usr/lib/python3.11/enum.py:1504`        |
| +29.3% | +8.71µs |          0.1% | 29.7µs → 38.4µs |            60 | `isstring`                              | `/usr/lib/python3.11/re/_compiler.py:568` |
| +17.0% | +3.67µs |          0.1% | 21.6µs → 25.3µs |            23 | `__get__`                               | `/usr/lib/python3.11/enum.py:192`         |

##### `isEnabledFor` (`/usr/lib/python3.11/logging/__init__.py:1734`)

|  Change |   Delta |     % |          Time | Calls | Callee              | Location                                       |
| ------: | ------: | ----: | ------------: | ----: | ------------------- | ---------------------------------------------- |
| +394.5% | +2.96µs | <0.1% | 0.8µs → 3.7µs |     1 | `_acquireLock`      | `/usr/lib/python3.11/logging/__init__.py:228`  |
|  +75.0% | +0.38µs | <0.1% | 0.5µs → 0.9µs |     1 | `_releaseLock`      | `/usr/lib/python3.11/logging/__init__.py:237`  |
|  +30.8% | +0.33µs | <0.1% | 1.1µs → 1.4µs |     1 | `getEffectiveLevel` | `/usr/lib/python3.11/logging/__init__.py:1720` |
|  +37.4% | +0.13µs | <0.1% | 0.3µs → 0.5µs |     1 | `disable`           | `/usr/lib/python3.11/logging/__init__.py:1319` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>:1209`)

| Change |   Delta |     % |            Time | Calls | Callee                                  | Location                            |
| -----: | ------: | ----: | --------------: | ----: | --------------------------------------- | ----------------------------------- |
|  +5.0% | +1.49ms | 99.8% | 29.8ms → 31.3ms |    10 | `_call_with_frames_removed`             | `<frozen importlib._bootstrap>:233` |
| +17.8% | +3.54µs |  0.1% | 19.9µs → 23.4µs |    53 | `<built-in method builtins.hasattr>`    | `<unknown>`                         |
| +25.9% | +1.33µs | <0.1% |   5.1µs → 6.5µs |    10 | `<method 'format' of 'str' objects>`    | `<unknown>`                         |
|  +8.8% | +0.50µs | <0.1% |   5.7µs → 6.2µs |    53 | `<built-in method builtins.isinstance>` | `<unknown>`                         |

##### `search` (`/usr/lib/python3.11/re/__init__.py:173`)

| Change |   Delta |             % |          Time | Calls | Callee                                      | Location                                 |
| -----: | ------: | ------------: | ------------: | ----: | ------------------------------------------- | ---------------------------------------- |
| +29.6% | +0.42ms | 42.4% → 38.1% | 1.4ms → 1.8ms |   663 | `_compile`                                  | `/usr/lib/python3.11/re/__init__.py:272` |
| +22.3% | +0.19ms | 25.7% → 21.8% | 0.9ms → 1.0ms |   663 | `<method 'search' of 're.Pattern' objects>` | `<unknown>`                              |

##### `compile` (`/usr/lib/python3.11/re/__init__.py:225`)

| Change |   Delta |             % |            Time | Calls | Callee     | Location                                 |
| -----: | ------: | ------------: | --------------: | ----: | ---------- | ---------------------------------------- |
|  +5.2% | +1.32ms | 99.9% → 99.8% | 25.3ms → 26.6ms |    56 | `_compile` | `/usr/lib/python3.11/re/__init__.py:272` |

##### `get_code` (`<frozen importlib._bootstrap_external>:1007`)

| Change |    Delta |            % |          Time | Calls | Callee                   | Location                                      |
| -----: | -------: | -----------: | ------------: | ----: | ------------------------ | --------------------------------------------- |
| +14.7% |  +0.93ms | 9.7% → 10.9% | 6.3ms → 7.2ms |    93 | `_compile_bytecode`      | `<frozen importlib._bootstrap_external>:727`  |
| +14.6% |  +0.48ms |  5.0% → 5.7% | 3.3ms → 3.8ms |   157 | `get_data`               | `<frozen importlib._bootstrap_external>:1127` |
|  -6.1% |  -0.22ms |  5.5% → 5.1% | 3.6ms → 3.4ms |    32 | `_cache_bytecode`        | `<frozen importlib._bootstrap_external>:1151` |
|  -2.3% | -38.50µs |  2.6% → 2.5% |         1.7ms |    32 | `_code_to_timestamp_pyc` | `<frozen importlib._bootstrap_external>:740`  |
| +13.5% | +28.34µs |  0.3% → 0.4% |         0.2ms |    93 | `_classify_pyc`          | `<frozen importlib._bootstrap_external>:642`  |

##### `_get_module_details` (`<frozen runpy>:105`)

|  Change |   Delta |             % |              Time | Calls | Callee                                   | Location                                      |
| ------: | ------: | ------------: | ----------------: | ----: | ---------------------------------------- | --------------------------------------------- |
|   +0.6% | +1.19ms |         99.9% | 186.5ms → 187.7ms |     1 | `_get_module_details`                    | `<frozen runpy>:105`                          |
|   +0.6% | +1.08ms | 99.8% → 99.7% | 186.3ms → 187.4ms |     1 | `<built-in method builtins.__import__>`  | `<unknown>`                                   |
|  +46.7% | +0.10ms |   0.1% → 0.2% |     0.2ms → 0.3ms |     2 | `find_spec`                              | `<frozen importlib.util>:73`                  |
|  +73.9% | +0.09ms |          0.1% |     0.1ms → 0.2ms |     1 | `get_code`                               | `<frozen importlib._bootstrap_external>:1007` |
| +111.2% | +0.42µs |         <0.1% |     0.4µs → 0.8µs |     2 | `<method 'rpartition' of 'str' objects>` | `<unknown>`                                   |

##### `compile` (`/usr/lib/python3.11/re/_compiler.py:738`)

| Change |    Delta |             % |            Time | Calls | Callee                               | Location                                  |
| -----: | -------: | ------------: | --------------: | ----: | ------------------------------------ | ----------------------------------------- |
|  +4.2% |  +0.71ms | 66.8% → 66.4% | 17.0ms → 17.8ms |    60 | `parse`                              | `/usr/lib/python3.11/re/_parser.py:970`   |
|  +5.2% |  +0.42ms | 31.8% → 31.9% |   8.1ms → 8.5ms |    60 | `_code`                              | `/usr/lib/python3.11/re/_compiler.py:571` |
| +17.1% | +13.37µs |          0.3% |           0.1ms |    60 | `<built-in method _sre.compile>`     | `<unknown>`                               |
| +31.7% |  +2.79µs |         <0.1% |  8.8µs → 11.6µs |    60 | `<method 'items' of 'dict' objects>` | `<unknown>`                               |
|  +2.3% |  +0.87µs |          0.1% | 37.5µs → 38.3µs |   120 | `groups`                             | `/usr/lib/python3.11/re/_parser.py:79`    |

##### `_find_and_load` (`<frozen importlib._bootstrap>:1167`)

| Change |    Delta |           % |              Time | Calls | Callee                    | Location                             |
| -----: | -------: | ----------: | ----------------: | ----: | ------------------------- | ------------------------------------ |
|  +0.6% |  +1.07ms |      100.0% | 186.3ms → 187.4ms |   164 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>:1122` |
| -70.7% |  -1.05ms | 0.8% → 0.2% |     1.5ms → 0.4ms |   164 | `__exit__`                | `<frozen importlib._bootstrap>:173`  |
|  +3.7% | +35.79µs |        0.5% |             1.0ms |   164 | `__enter__`               | `<frozen importlib._bootstrap>:169`  |
|  +9.0% | +19.05µs |        0.1% |             0.2ms |   162 | `cb`                      | `<frozen importlib._bootstrap>:198`  |
| +11.2% |  +4.17µs |       <0.1% |   37.1µs → 41.3µs |   164 | `__init__`                | `<frozen importlib._bootstrap>:165`  |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>:1122`)

| Change |    Delta |           % |              Time | Calls | Callee                                   | Location                             |
| -----: | -------: | ----------: | ----------------: | ----: | ---------------------------------------- | ------------------------------------ |
| -21.4% |  -1.25ms | 3.1% → 2.4% |     5.8ms → 4.6ms |    12 | `_call_with_frames_removed`              | `<frozen importlib._bootstrap>:233`  |
|  +0.6% |  +1.07ms |      100.0% | 186.2ms → 187.3ms |   144 | `_load_unlocked`                         | `<frozen importlib._bootstrap>:666`  |
|  +9.6% |  +0.90ms | 5.1% → 5.5% |    9.4ms → 10.3ms |   160 | `_find_spec`                             | `<frozen importlib._bootstrap>:1056` |
| +31.3% | +13.67µs |       <0.1% |    43.6µs → 0.1ms |   249 | `<method 'rpartition' of 'str' objects>` | `<unknown>`                          |
| +30.4% |  +6.63µs |       <0.1% |   21.8µs → 28.4µs |    85 | `<method 'pop' of 'list' objects>`       | `<unknown>`                          |

##### `_load_unlocked` (`<frozen importlib._bootstrap>:666`)

| Change |   Delta |           % |              Time | Calls | Callee             | Location                                      |
| -----: | ------: | ----------: | ----------------: | ----: | ------------------ | --------------------------------------------- |
|  +0.6% | +1.06ms |      100.0% | 186.2ms → 187.2ms |   124 | `exec_module`      | `<frozen importlib._bootstrap_external>:934`  |
| -26.2% | -0.27ms | 0.6% → 0.4% |     1.0ms → 0.8ms |     5 | `exec_module`      | `<frozen importlib._bootstrap_external>:1239` |
| +14.0% | +0.08ms | 0.3% → 0.4% |     0.6ms → 0.7ms |     1 | `exec_module`      | `<frozen importlib._bootstrap>:977`           |
|  +1.4% | +0.06ms |        2.1% |     3.8ms → 3.9ms |   144 | `module_from_spec` | `<frozen importlib._bootstrap>:566`           |
|  -6.3% | -8.33µs |        0.1% |             0.1ms |    14 | `exec_module`      | `<frozen importlib._bootstrap>:780`           |

##### `exec_module` (`<frozen importlib._bootstrap_external>:934`)

| Change |   Delta |             % |              Time | Calls | Callee                      | Location                                      |
| -----: | ------: | ------------: | ----------------: | ----: | --------------------------- | --------------------------------------------- |
|  +1.9% | +1.21ms | 35.0% → 35.4% |   65.2ms → 66.4ms |   124 | `get_code`                  | `<frozen importlib._bootstrap_external>:1007` |
|  +0.4% | +0.64ms | 96.7% → 96.5% | 180.0ms → 180.7ms |   124 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233`           |

##### `_find_spec` (`<frozen importlib._bootstrap>:1056`)

| Change |    Delta |             % |          Time | Calls | Callee      | Location                                                            |
| -----: | -------: | ------------: | ------------: | ----: | ----------- | ------------------------------------------------------------------- |
|  +8.0% |  +0.61ms | 79.5% → 77.7% | 7.7ms → 8.3ms |   147 | `find_spec` | `<frozen importlib._bootstrap_external>:1496`                       |
| +86.4% |  +0.25ms |   2.9% → 5.0% | 0.3ms → 0.5ms |   162 | `find_spec` | `/venv/lib/python3.11/site-packages/_distutils_hack/__init__.py:89` |
| +46.7% |  +0.10ms |   2.3% → 3.0% | 0.2ms → 0.3ms |   148 | `find_spec` | `<frozen importlib._bootstrap>:922`                                 |
| +13.6% | +20.99µs |          1.6% |         0.2ms |   162 | `find_spec` | `<frozen importlib._bootstrap>:748`                                 |
|  +3.8% |  +8.34µs |   2.3% → 2.2% |         0.2ms |   619 | `__exit__`  | `<frozen importlib._bootstrap>:1032`                                |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`)

| Change |    Delta |             % |              Time | Calls | Callee                                  | Location    |
| -----: | -------: | ------------: | ----------------: | ----: | --------------------------------------- | ----------- |
|  +0.4% |  +0.64ms | 96.9% → 96.8% | 180.0ms → 180.7ms |   124 | `<built-in method builtins.exec>`       | `<unknown>` |
| -25.9% |  -0.26ms |   0.6% → 0.4% |     1.0ms → 0.8ms |     5 | `<built-in method _imp.exec_dynamic>`   | `<unknown>` |
|  +0.2% |  +0.06ms | 18.5% → 18.4% |            34.3ms |    22 | `<built-in method builtins.__import__>` | `<unknown>` |
|  +4.7% |  +0.05ms |          0.6% |     1.1ms → 1.2ms |     5 | `<built-in method _imp.create_dynamic>` | `<unknown>` |
| +15.8% | +34.21µs |          0.1% |     0.2ms → 0.3ms |    14 | `<built-in method _imp.create_builtin>` | `<unknown>` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>:727`)

| Change |   Delta |             % |            Time | Calls | Callee                                    | Location                            |
| -----: | ------: | ------------: | --------------: | ----: | ----------------------------------------- | ----------------------------------- |
| +14.4% | +0.88ms | 97.1% → 96.8% |   6.1ms → 7.0ms |    93 | `<built-in method marshal.loads>`         | `<unknown>`                         |
| +40.6% | +6.45µs |          0.3% | 15.9µs → 22.3µs |    93 | `<built-in method _imp._fix_co_filename>` | `<unknown>`                         |
| +20.3% | +3.89µs |          0.3% | 19.1µs → 23.0µs |    93 | `_verbose_message`                        | `<frozen importlib._bootstrap>:244` |
| +14.8% | +1.70µs |          0.2% | 11.5µs → 13.2µs |    93 | `<built-in method builtins.isinstance>`   | `<unknown>`                         |

##### `__hash__` (`/usr/lib/python3.11/enum.py:1229`)

| Change |   Delta |             % |          Time |  Calls | Callee                            | Location    |
| -----: | ------: | ------------: | ------------: | -----: | --------------------------------- | ----------- |
|  +2.5% | +0.12ms | 28.7% → 27.9% | 4.7ms → 4.8ms | 38,142 | `<built-in method builtins.hash>` | `<unknown>` |

##### `parse` (`/usr/lib/python3.11/re/_parser.py:970`)

| Change |    Delta |             % |            Time | Calls | Callee       | Location                                |
| -----: | -------: | ------------: | --------------: | ----: | ------------ | --------------------------------------- |
|  +3.9% |  +0.64ms | 98.0% → 97.7% | 16.7ms → 17.3ms |    60 | `_parse_sub` | `/usr/lib/python3.11/re/_parser.py:447` |
| +19.6% | +20.17µs |   0.6% → 0.7% |           0.1ms |    60 | `__init__`   | `/usr/lib/python3.11/re/_parser.py:222` |
| +17.3% |  +4.70µs |          0.2% | 27.1µs → 31.8µs |    60 | `__init__`   | `/usr/lib/python3.11/re/_parser.py:73`  |
|  +8.5% |  +3.55µs |   0.2% → 0.3% | 41.5µs → 45.1µs |    60 | `fix_flags`  | `/usr/lib/python3.11/re/_parser.py:954` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1042`)

| Change |     Delta |             % |            Time | Calls | Callee              | Location                          |
| -----: | --------: | ------------: | --------------: | ----: | ------------------- | --------------------------------- |
| -17.6% | -190.46ms | 32.5% → 29.6% | 1.08s → 888.7ms |     1 | `assert_equivalent` | `./black/__init__.py:1524 → 1510` |
|  -5.7% | -126.70ms | 67.4% → 70.3% |   2.24s → 2.11s |     1 | `assert_stable`     | `./black/__init__.py:1557 → 1543` |

##### `assert_equivalent` (`./black/__init__.py:1510`)

| Change |     Delta |             % |              Time | Calls | Callee                             | Location                       |
| -----: | --------: | ------------: | ----------------: | ----: | ---------------------------------- | ------------------------------ |
| -16.8% | -132.77ms | 73.3% → 74.1% | 790.9ms → 658.1ms |     2 | `<method 'join' of 'str' objects>` | `<unknown>`                    |
| -20.1% |  -57.83ms | 26.7% → 25.9% | 288.1ms → 230.3ms |     2 | `parse_ast`                        | `./black/parsing.py:129 → 137` |
| +47.8% |   +1.33µs |         <0.1% |     2.8µs → 4.1µs |     2 | `stringify_ast`                    | `./black/parsing.py:161 → 169` |

##### `<method 'join' of 'str' objects>` (`<unknown>`)

| Change |     Delta |             % |              Time |   Calls | Callee           | Location                                 |
| -----: | --------: | ------------: | ----------------: | ------: | ---------------- | ---------------------------------------- |
| -17.0% | -129.07ms | 95.7% → 95.3% | 758.8ms → 629.7ms | 195,574 | `_stringify_ast` | `./black/parsing.py:174 → 182`           |
|  -8.5% |   -4.90µs |         <0.1% |             0.1ms |     321 | `<genexpr>`      | `/usr/lib/python3.11/dataclasses.py:425` |
| +25.5% |   +1.67µs |         <0.1% |     6.5µs → 8.2µs |       3 | `__str__`        | `./blib2to3/pytree.py:287 → 276`         |
|  +5.6% |   +0.79µs |         <0.1% |   14.1µs → 14.9µs |      32 | `<genexpr>`      | `/usr/lib/python3.11/dataclasses.py:603` |
|  +6.2% |   +0.38µs |         <0.1% |     6.1µs → 6.5µs |      21 | `__str__`        | `./blib2to3/pytree.py:440 → 429`         |

##### `_stringify_ast` (`./black/parsing.py:182`)

| Change |     Delta |             % |              Time |     Calls | Callee                                  | Location                       |
| -----: | --------: | ------------: | ----------------: | --------: | --------------------------------------- | ------------------------------ |
| -17.7% | -128.47ms | 95.4% → 94.5% | 723.9ms → 595.4ms | 1,107,184 | `_stringify_ast_with_new_parent`        | `./black/parsing.py:166 → 174` |
| -32.2% |  -14.18ms |   5.8% → 4.7% |   44.1ms → 29.9ms |   311,486 | `<built-in method builtins.isinstance>` | `<unknown>`                    |
| -29.5% |   -4.16ms |   1.9% → 1.6% |    14.1ms → 9.9ms |    74,728 | `<built-in method builtins.getattr>`    | `<unknown>`                    |
|  -9.5% |   -0.97ms |   1.4% → 1.5% |    10.3ms → 9.3ms |    46,468 | `<built-in method builtins.sorted>`     | `<unknown>`                    |
|  +0.7% |   +0.10ms |   2.0% → 2.4% |   15.3ms → 15.4ms |   196,978 | `<built-in method builtins.len>`        | `<unknown>`                    |

##### `_stringify_ast_with_new_parent` (`./black/parsing.py:174`)

| Change |     Delta |             % |              Time |     Calls | Callee                                | Location                       |
| -----: | --------: | ------------: | ----------------: | --------: | ------------------------------------- | ------------------------------ |
| -18.5% | -127.67ms | 95.3% → 94.4% | 689.7ms → 562.1ms | 1,107,184 | `_stringify_ast`                      | `./black/parsing.py:174 → 182` |
| -74.9% |  -13.24ms |   2.4% → 0.7% |    17.7ms → 4.4ms |    46,466 | `<method 'pop' of 'list' objects>`    | `<unknown>`                    |
| -23.2% |   -1.25ms |          0.7% |     5.4ms → 4.1ms |    46,466 | `<method 'append' of 'list' objects>` | `<unknown>`                    |

##### `assert_stable` (`./black/__init__.py:1543`)

| Change |     Delta |     % |          Time | Calls | Callee             | Location                          |
| -----: | --------: | ----: | ------------: | ----: | ------------------ | --------------------------------- |
|  -5.7% | -126.30ms | 99.9% | 2.23s → 2.11s |     1 | `_format_str_once` | `./black/__init__.py:1236 → 1215` |

##### `<built-in method builtins.compile>` (`<unknown>`)

| Change |   Delta |     % |  Time | Calls | Callee           | Location                             |
| -----: | ------: | ----: | ----: | ----: | ---------------- | ------------------------------------ |
|  -6.9% | -5.37µs | <0.1% | 0.1ms |     1 | `_find_and_load` | `<frozen importlib._bootstrap>:1167` |

##### `parse` (`/usr/lib/python3.11/ast.py:33`)

| Change |    Delta |      % |              Time | Calls | Callee                                  | Location    |
| -----: | -------: | -----: | ----------------: | ----: | --------------------------------------- | ----------- |
| -20.1% | -57.84ms | 100.0% | 288.0ms → 230.1ms |     2 | `<built-in method builtins.compile>`    | `<unknown>` |
| +25.3% |  +0.04µs |  <0.1% |             0.2µs |     2 | `<built-in method builtins.isinstance>` | `<unknown>` |

##### `parse_ast` (`./black/parsing.py:137`)

| Change |    Delta |      % |              Time | Calls | Callee                              | Location                       |
| -----: | -------: | -----: | ----------------: | ----: | ----------------------------------- | ------------------------------ |
| -20.1% | -57.83ms | 100.0% | 288.1ms → 230.3ms |     2 | `_parse_single_version`             | `./black/parsing.py:117 → 125` |
| +15.9% |  +0.83µs |  <0.1% |     5.3µs → 6.1µs |     2 | `<listcomp>`                        | `./black/parsing.py:131 → 139` |
|  -1.7% |  -0.17µs |  <0.1% |     9.8µs → 9.7µs |     2 | `<built-in method builtins.sorted>` | `<unknown>`                    |

##### `_parse_single_version` (`./black/parsing.py:125`)

| Change |    Delta |      % |              Time | Calls | Callee         | Location                              |
| -----: | -------: | -----: | ----------------: | ----: | -------------- | ------------------------------------- |
| -20.1% | -57.84ms | 100.0% | 288.0ms → 230.2ms |     2 | `parse`        | `/usr/lib/python3.11/ast.py:33`       |
| +34.4% |  +1.33µs |  <0.1% |     3.9µs → 5.2µs |     2 | `__init__`     | `/usr/lib/python3.11/warnings.py:440` |
|  -2.7% |  -0.66µs |  <0.1% |   24.8µs → 24.1µs |     4 | `simplefilter` | `/usr/lib/python3.11/warnings.py:165` |
|  -2.5% |  -0.33µs |  <0.1% |   13.4µs → 13.0µs |     2 | `__enter__`    | `/usr/lib/python3.11/warnings.py:466` |
|  +2.3% |  +0.33µs |  <0.1% |   14.3µs → 14.7µs |     2 | `__exit__`     | `/usr/lib/python3.11/warnings.py:487` |

##### `is_line_short_enough` (`./black/lines.py:796`)

| Change |    Delta |             % |           Time |  Calls | Callee                         | Location                       |
| -----: | -------: | ------------: | -------------: | -----: | ------------------------------ | ------------------------------ |
| -84.5% | -11.30ms |  22.7% → 5.1% | 13.4ms → 2.1ms |    368 | `line_to_string`               | `./black/lines.py:1073 → 1062` |
|  +5.4% |  +0.45ms | 14.0% → 21.5% |  8.3ms → 8.7ms | 10,393 | `str_width`                    | `./black/strings.py:366`       |
|  -1.4% |  -0.13ms | 15.5% → 22.2% |  9.2ms → 9.0ms | 10,393 | `__contains__`                 | `./black/mode.py:244 → 249`    |
|  +1.5% |  +0.09ms | 10.6% → 15.6% |  6.2ms → 6.3ms |  9,752 | `contains_standalone_comments` | `./black/lines.py:253 → 242`   |

##### `__str__` (`./black/lines.py:479`)

| Change |   Delta |             % |            Time |   Calls | Callee                                | Location                         |
| -----: | ------: | ------------: | --------------: | ------: | ------------------------------------- | -------------------------------- |
|  +5.6% | +1.74ms | 17.7% → 20.8% | 31.3ms → 33.0ms | 155,477 | `__str__`                             | `./blib2to3/pytree.py:440 → 429` |
|  +9.7% | +0.33ms |   1.9% → 2.4% |   3.4ms → 3.7ms |  24,389 | `<method 'values' of 'dict' objects>` | `<unknown>`                      |
|  -5.8% | -0.31ms |   3.0% → 3.1% |   5.3ms → 5.0ms |  24,389 | `<built-in method from_iterable>`     | `<unknown>`                      |
|  +8.4% | +0.30ms |   2.0% → 2.4% |   3.5ms → 3.8ms |  24,389 | `prefix`                              | `./blib2to3/pytree.py:473 → 462` |
|  +6.4% | +0.20ms |   1.8% → 2.1% |   3.1ms → 3.3ms |  24,389 | `<built-in method builtins.iter>`     | `<unknown>`                      |

##### `append` (`./black/lines.py:52`)

| Change |   Delta |             % |              Time |  Calls | Callee                     | Location                         |
| -----: | ------: | ------------: | ----------------: | -----: | -------------------------- | -------------------------------- |
|  +2.9% | +9.16ms | 29.0% → 30.3% | 311.1ms → 320.2ms | 86,072 | `mark`                     | `./black/brackets.py:70`         |
|  -2.6% | -9.07ms | 33.1% → 32.7% | 354.1ms → 345.0ms | 67,692 | `whitespace`               | `./black/nodes.py:194 → 183`     |
|  +8.4% | +2.49ms |   2.8% → 3.0% |   29.6ms → 32.1ms | 67,692 | `prefix`                   | `./blib2to3/pytree.py:480 → 469` |
|  -3.2% | -2.16ms |   6.4% → 6.3% |   68.6ms → 66.4ms | 67,692 | `is_complex_subscript`     | `./black/lines.py:441 → 430`     |
|  -3.7% | -0.67ms |          1.7% |   18.1ms → 17.5ms | 86,072 | `has_magic_trailing_comma` | `./black/lines.py:348 → 337`     |

##### `_maybe_empty_lines` (`./black/lines.py:599`)

| Change |   Delta |             % |            Time |  Calls | Callee                                | Location                     |
| -----: | ------: | ------------: | --------------: | -----: | ------------------------------------- | ---------------------------- |
|  +6.6% | +2.01ms | 19.9% → 23.4% | 30.3ms → 32.3ms | 10,758 | `is_docstring`                        | `./black/lines.py:214 → 203` |
| +15.3% | +0.58ms |   2.5% → 3.2% |   3.8ms → 4.4ms | 10,761 | `<built-in method builtins.min>`      | `<unknown>`                  |
| -13.6% | -0.47ms |   2.3% → 2.2% |   3.5ms → 3.0ms |    777 | `_maybe_empty_lines_for_class_or_def` | `./black/lines.py:694 → 683` |
|  +6.7% | +0.44ms |   4.3% → 5.0% |   6.5ms → 7.0ms | 10,095 | `is_decorator`                        | `./black/lines.py:129 → 118` |
|  -3.4% | -0.42ms |   8.2% → 8.8% | 12.6ms → 12.2ms |  9,342 | `is_import`                           | `./black/lines.py:134 → 123` |

##### `<built-in method builtins.isinstance>` (`<unknown>`)

| Change |   Delta |           % |          Time | Calls | Callee              | Location           |
| -----: | ------: | ----------: | ------------: | ----: | ------------------- | ------------------ |
| -75.6% | -0.50ms | 0.7% → 0.2% | 0.7ms → 0.2ms |    41 | `__instancecheck__` | `<frozen abc>:117` |

##### `visit_factor` (`./black/linegen.py:379`)

| Change |    Delta |             % |            Time | Calls | Callee                           | Location                         |
| -----: | -------: | ------------: | --------------: | ----: | -------------------------------- | -------------------------------- |
| -31.6% | -11.74ms | 99.0% → 98.3% | 37.1ms → 25.4ms |   366 | `visit_default`                  | `./black/linegen.py:134`         |
| +24.0% |  +1.38µs |         <0.1% |   5.7µs → 7.1µs |    49 | `<built-in method builtins.len>` | `<unknown>`                      |
| +14.8% |  +0.17µs |         <0.1% |   1.1µs → 1.3µs |     3 | `__new__`                        | `./blib2to3/pytree.py:81 → 70`   |
|  -5.0% |  -0.08µs |         <0.1% |   1.7µs → 1.6µs |     1 | `remove`                         | `./blib2to3/pytree.py:178 → 167` |
|  -3.7% |  -0.04µs |         <0.1% |           1.1µs |     1 | `__init__`                       | `./blib2to3/pytree.py:248 → 237` |

##### `get_features_used` (`./black/__init__.py:1286`)

| Change |    Delta |             % |              Time |   Calls | Callee                            | Location                         |
| -----: | -------: | ------------: | ----------------: | ------: | --------------------------------- | -------------------------------- |
|  +1.4% |  +2.89ms | 51.2% → 53.4% | 207.2ms → 210.1ms | 117,299 | `pre_order`                       | `./blib2to3/pytree.py:314 → 303` |
|  -7.6% |  -0.65ms |   2.1% → 2.0% |     8.6ms → 7.9ms |   8,226 | `<built-in method builtins.any>`  | `<unknown>`                      |
|  +0.9% |  +0.14ms |   3.6% → 3.8% |   14.7ms → 14.8ms | 117,293 | `is_number_token`                 | `./black/nodes.py:991 → 986`     |
| +15.4% | +29.72µs |  <0.1% → 0.1% |             0.2ms |   1,725 | `<built-in method builtins.len>`  | `<unknown>`                      |
| +32.2% |  +4.33µs |         <0.1% |   13.5µs → 17.8µs |       3 | `<method 'add' of 'set' objects>` | `<unknown>`                      |

##### `detect_target_versions` (`./black/__init__.py:1443`)

| Change |    Delta |      % |              Time | Calls | Callee              | Location                          |
| -----: | -------: | -----: | ----------------: | ----: | ------------------- | --------------------------------- |
|  -2.6% | -10.71ms | 100.0% | 404.4ms → 393.7ms |     3 | `get_features_used` | `./black/__init__.py:1307 → 1286` |
| +21.8% | +14.62µs |  <0.1% |             0.1ms |     3 | `<setcomp>`         | `./black/__init__.py:1469 → 1448` |
| +34.3% |  +4.12µs |  <0.1% |   12.0µs → 16.2µs |     3 | `__iter__`          | `/usr/lib/python3.11/enum.py:797` |

##### `maybe_empty_lines` (`./black/lines.py:549`)

| Change |    Delta |             % |              Time |  Calls | Callee                           | Location                         |
| -----: | -------: | ------------: | ----------------: | -----: | -------------------------------- | -------------------------------- |
|  -9.4% | -14.35ms | 75.1% → 71.3% | 152.6ms → 138.2ms | 10,761 | `_maybe_empty_lines`             | `./black/lines.py:610 → 599`     |
| +54.3% |  +3.00ms |   2.7% → 4.4% |     5.5ms → 8.5ms | 12,669 | `is_comment`                     | `./black/lines.py:124 → 113`     |
|  -9.7% |  -0.66ms |   3.3% → 3.2% |     6.8ms → 6.1ms | 10,758 | `is_decorator`                   | `./black/lines.py:129 → 118`     |
|  +3.3% |  +0.07ms |          1.1% |     2.1ms → 2.2ms | 10,761 | `<built-in method builtins.max>` | `<unknown>`                      |
| +13.2% |  +9.43µs |         <0.1% |             0.1ms |    510 | `prefix`                         | `./blib2to3/pytree.py:473 → 462` |

##### `all_lines` (`./black/lines.py:527`)

| Change |    Delta |             % |          Time |  Calls | Callee               | Location                     |
| -----: | -------: | ------------: | ------------: | -----: | -------------------- | ---------------------------- |
|  -4.4% |  -0.18ms | 11.0% → 14.2% | 4.0ms → 3.8ms | 10,761 | `__str__`            | `./black/lines.py:490 → 479` |
|  +1.6% | +18.11µs |   3.2% → 4.3% | 1.1ms → 1.2ms | 10,761 | `make_simple_prefix` | `./black/nodes.py:434 → 429` |

##### `whitespace` (`./black/nodes.py:183`)

| Change |    Delta |             % |              Time |  Calls | Callee           | Location                         |
| -----: | -------: | ------------: | ----------------: | -----: | ---------------- | -------------------------------- |
| -13.6% | -15.40ms | 31.9% → 28.3% |  113.0ms → 97.6ms | 48,366 | `prev_sibling`   | `./blib2to3/pytree.py:207 → 196` |
|  +7.4% | +10.13ms | 38.5% → 42.4% | 136.2ms → 146.3ms | 27,576 | `preceding_leaf` | `./black/nodes.py:441 → 436`     |
| +31.8% | +16.96µs |         <0.1% |             0.1ms |    162 | `parent_type`    | `./black/nodes.py:475 → 470`     |
|  -8.2% | -10.96µs |         <0.1% |             0.1ms |    273 | `is_vararg`      | `./black/nodes.py:742 → 737`     |
|  +9.6% |  +3.64µs |         <0.1% |   37.8µs → 41.5µs |    288 | `prefix`         | `./blib2to3/pytree.py:473 → 462` |

##### `visit_decorators` (`./black/linegen.py:335`)

| Change |   Delta |             % |            Time | Calls | Callee  | Location                     |
| -----: | ------: | ------------: | --------------: | ----: | ------- | ---------------------------- |
| -32.0% | -8.59ms | 99.7% → 99.5% | 26.8ms → 18.2ms |    99 | `visit` | `./black/nodes.py:163 → 152` |
|  -2.4% | -1.00µs |          0.2% | 42.3µs → 41.3µs |    30 | `line`  | `./black/linegen.py:109`     |

##### `run_transformer` (`./black/linegen.py:1771`)

| Change |    Delta |             % |            Time | Calls | Callee                                | Location                     |
| -----: | -------: | ------------: | --------------: | ----: | ------------------------------------- | ---------------------------- |
| -94.2% | -19.35ms |   9.2% → 0.5% |  20.5ms → 1.2ms |   117 | `is_line_short_enough`                | `./black/lines.py:807 → 796` |
| +99.0% |  +4.29ms |   1.9% → 4.0% |   4.3ms → 8.6ms |   123 | `contains_multiline_strings`          | `./black/lines.py:345 → 334` |
|  +5.7% |  +3.61ms | 28.4% → 31.1% | 63.6ms → 67.2ms | 1,242 | `_rhs`                                | `./black/linegen.py:650`     |
|  +1.6% |  +1.53ms | 43.1% → 45.4% | 96.6ms → 98.1ms | 1,359 | `<method 'extend' of 'list' objects>` | `<unknown>`                  |
| +14.2% |  +1.14ms |   3.6% → 4.3% |   8.1ms → 9.2ms | 1,545 | `__str__`                             | `./black/lines.py:490 → 479` |

##### `__new__` (`./blib2to3/pytree.py:70`)

| Change |   Delta |             % |            Time |   Calls | Callee                                                 | Location    |
| -----: | ------: | ------------: | --------------: | ------: | ------------------------------------------------------ | ----------- |
|  -6.3% | -2.56ms | 46.0% → 46.7% | 40.9ms → 38.3ms | 147,879 | `<built-in method __new__ of type object at 0x942fc8>` | `<unknown>` |

##### `<built-in method __new__ of type object at 0x942fc8>` (`<unknown>`)

| Change |   Delta |           % |          Time |   Calls | Callee              | Location                             |
| -----: | ------: | ----------: | ------------: | ------: | ------------------- | ------------------------------------ |
| -14.3% | -0.09ms | 1.4% → 1.3% | 0.6ms → 0.5ms | 64 → 65 | `__set_name__`      | `/usr/lib/python3.11/enum.py:237`    |
|  +1.8% | +2.25µs |        0.3% |         0.1ms |      18 | `__init_subclass__` | `/usr/lib/python3.11/typing.py:1820` |

##### `<built-in method builtins.sorted>` (`<unknown>`)

| Change |   Delta |           % |            Time | Calls | Callee                   | Location                                               |
| -----: | ------: | ----------: | --------------: | ----: | ------------------------ | ------------------------------------------------------ |
| +15.7% | +4.75µs | 0.3% → 0.4% | 30.3µs → 35.0µs |    30 | `sort_key`               | `/venv/lib/python3.11/site-packages/click/core.py:163` |
|  +9.7% | +1.63µs |        0.2% | 16.8µs → 18.5µs |    13 | `_iter_member_by_value_` | `/usr/lib/python3.11/enum.py:1359`                     |
| +26.9% | +0.41µs |       <0.1% |   1.5µs → 2.0µs |     9 | `<lambda>`               | `/usr/lib/python3.11/enum.py:1376`                     |
| -16.8% | -0.04µs |       <0.1% |   0.3µs → 0.2µs |     1 | `<genexpr>`              | `./black/mode.py:271 → 276`                            |

##### `<built-in method builtins.len>` (`<unknown>`)

| Change |    Delta |     % |          Time | Calls | Callee    | Location                                |
| -----: | -------: | ----: | ------------: | ----: | --------- | --------------------------------------- |
|  +4.7% | +15.02µs |  0.5% |         0.3ms | 1,096 | `__len__` | `/usr/lib/python3.11/re/_parser.py:158` |
|  -2.7% |  -0.08µs | <0.1% | 3.1µs → 3.0µs |     8 | `__len__` | `/usr/lib/python3.11/pathlib.py:435`    |

##### `<built-in method _abc._abc_subclasscheck>` (`<unknown>`)

| Change |   Delta |             % |          Time | Calls | Callee              | Location                        |
| -----: | ------: | ------------: | ------------: | ----: | ------------------- | ------------------------------- |
| -88.3% | -0.52ms | 93.9% → 58.3% | 0.6ms → 0.1ms |    71 | `__subclasscheck__` | `<frozen abc>:121`              |
| +61.1% | +1.96µs |   0.5% → 4.4% | 3.2µs → 5.2µs |     2 | `__subclasshook__`  | `<frozen _collections_abc>:262` |
| +15.8% | +1.13µs |   1.1% → 7.0% | 7.1µs → 8.3µs |     2 | `__subclasshook__`  | `<frozen os>:1081`              |
| +10.2% | +0.17µs |   0.3% → 1.5% | 1.6µs → 1.8µs |    14 | `__subclasshook__`  | `<frozen _collections_abc>:409` |

##### `<built-in method _abc._abc_instancecheck>` (`<unknown>`)

| Change |   Delta |             % |          Time | Calls | Callee              | Location           |
| -----: | ------: | ------------: | ------------: | ----: | ------------------- | ------------------ |
| -81.4% | -0.51ms | 96.7% → 81.1% | 0.6ms → 0.1ms |    12 | `__subclasscheck__` | `<frozen abc>:121` |

##### `<built-in method builtins.hash>` (`<unknown>`)

|  Change |   Delta |            % |           Time |   Calls | Callee     | Location                             |
| ------: | ------: | -----------: | -------------: | ------: | ---------- | ------------------------------------ |
| removed | -0.10ms |  2.0% → 0.0% |    0.1ms → 0ms | 144 → 0 | `__hash__` | `/usr/lib/python3.11/typing.py:1351` |
|  -84.7% | -0.06ms |  1.4% → 0.2% | 0.1ms → 11.0µs | 61 → 12 | `__hash__` | `/usr/lib/python3.11/typing.py:1637` |
|  -40.6% | -1.08µs | 0.1% → <0.1% |  2.7µs → 1.6µs |   6 → 3 | `__hash__` | `/usr/lib/python3.11/typing.py:877`  |

##### `inner` (`/usr/lib/python3.11/typing.py:338`)

| Change |   Delta |             % |           Time |     Calls | Callee              | Location                             |
| -----: | ------: | ------------: | -------------: | --------: | ------------------- | ------------------------------------ |
| -50.3% | -0.91ms | 21.7% → 13.9% |  1.8ms → 0.9ms |   87 → 40 | `__getitem__`       | `/usr/lib/python3.11/typing.py:1531` |
| -97.0% | -0.61ms |   7.6% → 0.3% | 0.6ms → 19.3µs |    26 → 1 | `__getitem__`       | `/usr/lib/python3.11/typing.py:1615` |
| -63.6% | -0.30ms |   5.6% → 2.6% |  0.5ms → 0.2ms | 368 → 185 | `__hash__`          | `/usr/lib/python3.11/typing.py:1351` |
| -17.0% | -0.13ms |   9.1% → 9.8% |  0.8ms → 0.6ms |        31 | `__class_getitem__` | `/usr/lib/python3.11/typing.py:1773` |
|  -4.8% | -0.10ms | 24.1% → 29.7% |  2.0ms → 1.9ms |        92 | `__getitem__`       | `/usr/lib/python3.11/typing.py:461`  |

##### `_subx` (`/usr/lib/python3.11/re/__init__.py:315`)

| Change |   Delta |           % |  Time | Calls | Callee          | Location                                 |
| -----: | ------: | ----------: | ----: | ----: | --------------- | ---------------------------------------- |
| +14.5% | +9.42µs | 1.1% → 1.6% | 0.1ms |     4 | `_compile_repl` | `/usr/lib/python3.11/re/__init__.py:305` |

##### `release` (`<frozen importlib._bootstrap>:125`)

| Change |   Delta |           % |            Time | Calls | Callee                                          | Location    |
| -----: | ------: | ----------: | --------------: | ----: | ----------------------------------------------- | ----------- |
| +17.3% | +5.00µs | 2.1% → 9.6% | 28.9µs → 33.9µs |   182 | `<built-in method _thread.get_ident>`           | `<unknown>` |
|  +7.7% | +2.38µs | 2.2% → 9.5% | 31.0µs → 33.3µs |   182 | `<method '__exit__' of '_thread.lock' objects>` | `<unknown>` |

##### `__exit__` (`<frozen importlib._bootstrap>:173`)

| Change |   Delta |             % |          Time | Calls | Callee    | Location                            |
| -----: | ------: | ------------: | ------------: | ----: | --------- | ----------------------------------- |
| -75.9% | -1.06ms | 93.9% → 77.1% | 1.4ms → 0.3ms |   164 | `release` | `<frozen importlib._bootstrap>:125` |

##### `__getitem__` (`/usr/lib/python3.11/typing.py:1531`)

| Change |    Delta |             % |            Time |    Calls | Callee                                  | Location                             |
| -----: | -------: | ------------: | --------------: | -------: | --------------------------------------- | ------------------------------------ |
| -52.4% |  -0.58ms | 61.2% → 58.6% |   1.1ms → 0.5ms |  87 → 40 | `copy_with`                             | `/usr/lib/python3.11/typing.py:1540` |
| -56.6% |  -0.27ms | 26.4% → 23.0% |   0.5ms → 0.2ms | 195 → 84 | `<genexpr>`                             | `/usr/lib/python3.11/typing.py:1536` |
| -45.4% | -18.86µs |   2.3% → 2.5% | 41.5µs → 22.7µs |  87 → 40 | `_check_generic`                        | `/usr/lib/python3.11/typing.py:266`  |
| -12.4% |  -1.46µs |   0.6% → 1.1% | 11.8µs → 10.3µs |  87 → 40 | `<built-in method builtins.isinstance>` | `<unknown>`                          |

##### `copy_with` (`/usr/lib/python3.11/typing.py:1540`)

| Change |   Delta |     % |          Time |    Calls | Callee     | Location                             |
| -----: | ------: | ----: | ------------: | -------: | ---------- | ------------------------------------ |
| -62.7% | -0.83ms | 90.9% | 1.3ms → 0.5ms | 113 → 41 | `__init__` | `/usr/lib/python3.11/typing.py:1333` |

##### `__init__` (`/usr/lib/python3.11/typing.py:1333`)

| Change |    Delta |             % |            Time |     Calls | Callee                                  | Location                             |
| -----: | -------: | ------------: | --------------: | --------: | --------------------------------------- | ------------------------------------ |
| -25.9% |  -0.28ms | 36.9% → 39.0% |   1.1ms → 0.8ms | 225 → 153 | `__init__`                              | `/usr/lib/python3.11/typing.py:1238` |
| -30.4% |  -0.21ms | 23.9% → 23.8% |   0.7ms → 0.5ms | 744 → 528 | `__setattr__`                           | `/usr/lib/python3.11/typing.py:1277` |
| -31.8% |  -0.14ms | 15.5% → 15.1% |   0.5ms → 0.3ms | 225 → 153 | `_collect_parameters`                   | `/usr/lib/python3.11/typing.py:245`  |
| -31.9% | -26.42µs |   2.8% → 2.7% |           0.1ms | 604 → 409 | `<genexpr>`                             | `/usr/lib/python3.11/typing.py:1338` |
| -29.4% |  -5.45µs |          0.6% | 18.6µs → 13.1µs | 225 → 153 | `<built-in method builtins.isinstance>` | `<unknown>`                          |

##### `__getitem__` (`/usr/lib/python3.11/typing.py:1615`)

|  Change |   Delta |             % |           Time |  Calls | Callee                                  | Location                             |
| ------: | ------: | ------------: | -------------: | -----: | --------------------------------------- | ------------------------------------ |
|  -96.2% | -0.33ms | 53.7% → 66.7% | 0.3ms → 12.9µs | 26 → 1 | `copy_with`                             | `/usr/lib/python3.11/typing.py:1540` |
| removed | -0.23ms |  35.8% → 0.0% |    0.2ms → 0ms | 81 → 0 | `<genexpr>`                             | `/usr/lib/python3.11/typing.py:1624` |
|  -46.1% | -2.71µs |  0.9% → 16.4% |  5.9µs → 3.2µs |  4 → 2 | `<genexpr>`                             | `/usr/lib/python3.11/typing.py:1621` |
|  -95.2% | -2.50µs |   0.4% → 0.6% |  2.6µs → 0.1µs | 26 → 1 | `<built-in method builtins.len>`        | `<unknown>`                          |
|  -98.2% | -2.25µs |   0.4% → 0.2% | 2.3µs → <0.1µs | 26 → 1 | `<built-in method builtins.isinstance>` | `<unknown>`                          |

##### `__subclasscheck__` (`<frozen abc>:121`)

| Change |   Delta |             % |          Time | Calls | Callee                                      | Location    |
| -----: | ------: | ------------: | ------------: | ----: | ------------------------------------------- | ----------- |
| -81.1% | -0.51ms | 99.3% → 96.0% | 0.6ms → 0.1ms |    84 | `<built-in method _abc._abc_subclasscheck>` | `<unknown>` |

##### `_process_class` (`/usr/lib/python3.11/dataclasses.py:884`)

| Change |    Delta |             % |          Time | Calls | Callee                  | Location                                 |
| -----: | -------: | ------------: | ------------: | ----: | ----------------------- | ---------------------------------------- |
| -14.0% |  -0.17ms | 14.8% → 13.5% | 1.2ms → 1.0ms |    21 | `_repr_fn`              | `/usr/lib/python3.11/dataclasses.py:588` |
| -20.0% |  -0.08ms |   4.7% → 4.0% | 0.4ms → 0.3ms |     6 | `__str__`               | `/usr/lib/python3.11/inspect.py:3231`    |
|  -7.9% |  -0.08ms | 12.0% → 11.7% | 1.0ms → 0.9ms |    21 | `_cmp_fn`               | `/usr/lib/python3.11/dataclasses.py:624` |
|  -8.7% | -45.62µs |   6.4% → 6.3% |         0.5ms |    88 | `_get_field`            | `/usr/lib/python3.11/dataclasses.py:723` |
| -34.0% | -36.54µs |   1.3% → 0.9% |         0.1ms |    21 | `_fields_in_init_order` | `/usr/lib/python3.11/dataclasses.py:392` |

##### `wrap` (`/usr/lib/python3.11/dataclasses.py:1209`)

| Change |   Delta |             % |          Time | Calls | Callee           | Location                                 |
| -----: | ------: | ------------: | ------------: | ----: | ---------------- | ---------------------------------------- |
|  -6.2% | -0.51ms | 99.6% → 99.5% | 8.2ms → 7.6ms |    21 | `_process_class` | `/usr/lib/python3.11/dataclasses.py:884` |

##### `__instancecheck__` (`<frozen abc>:117`)

| Change |   Delta |             % |          Time | Calls | Callee                                      | Location    |
| -----: | ------: | ------------: | ------------: | ----: | ------------------------------------------- | ----------- |
| -77.8% | -0.50ms | 97.7% → 88.9% | 0.6ms → 0.1ms |    41 | `<built-in method _abc._abc_instancecheck>` | `<unknown>` |

##### `_type_check` (`/usr/lib/python3.11/typing.py:168`)

| Change |    Delta |             % |           Time |     Calls | Callee                                  | Location                             |
| -----: | -------: | ------------: | -------------: | --------: | --------------------------------------- | ------------------------------------ |
| -69.3% |  -0.14ms |  10.6% → 4.3% |  0.2ms → 0.1ms | 680 → 200 | `__eq__`                                | `/usr/lib/python3.11/typing.py:1345` |
| -13.0% |  -0.10ms | 38.4% → 44.2% |  0.8ms → 0.7ms | 382 → 260 | `_type_convert`                         | `/usr/lib/python3.11/typing.py:159`  |
| -36.0% | -28.03µs |   4.0% → 3.4% | 0.1ms → 49.9µs | 208 → 120 | `__eq__`                                | `/usr/lib/python3.11/typing.py:1632` |
| -27.3% | -19.22µs |   3.6% → 3.4% |          0.1ms | 756 → 514 | `<built-in method builtins.isinstance>` | `<unknown>`                          |
|  -2.7% |  -3.96µs |   7.5% → 9.7% |          0.1ms | 472 → 432 | `__eq__`                                | `/usr/lib/python3.11/typing.py:868`  |

##### `__setattr__` (`/usr/lib/python3.11/typing.py:1277`)

| Change |   Delta |             % |          Time |         Calls | Callee       | Location                             |
| -----: | ------: | ------------: | ------------: | ------------: | ------------ | ------------------------------------ |
| -31.2% | -0.27ms | 54.1% → 51.6% | 0.9ms → 0.6ms | 1,644 → 1,140 | `_is_dunder` | `/usr/lib/python3.11/typing.py:1226` |

##### `dataclass` (`/usr/lib/python3.11/dataclasses.py:1192`)

| Change |   Delta |             % |          Time | Calls | Callee | Location                                  |
| -----: | ------: | ------------: | ------------: | ----: | ------ | ----------------------------------------- |
|  -8.7% | -0.40ms | 99.7% → 99.6% | 4.6ms → 4.2ms |    12 | `wrap` | `/usr/lib/python3.11/dataclasses.py:1209` |

##### `__hash__` (`/usr/lib/python3.11/typing.py:1351`)

| Change |   Delta |             % |          Time |     Calls | Callee                            | Location    |
| -----: | ------: | ------------: | ------------: | --------: | --------------------------------- | ----------- |
| -82.3% | -0.25ms | 57.9% → 27.1% | 0.3ms → 0.1ms | 597 → 233 | `<built-in method builtins.hash>` | `<unknown>` |

##### `_is_dunder` (`/usr/lib/python3.11/typing.py:1226`)

| Change |    Delta |             % |  Time |         Calls | Callee                                   | Location    |
| -----: | -------: | ------------: | ----: | ------------: | ---------------------------------------- | ----------- |
| -30.1% |  -0.07ms | 24.9% → 25.6% | 0.2ms | 1,787 → 1,222 | `<method 'startswith' of 'str' objects>` | `<unknown>` |
| -29.3% | -41.42µs | 15.0% → 15.6% | 0.1ms |   1,112 → 763 | `<method 'endswith' of 'str' objects>`   | `<unknown>` |

##### `__init__` (`/usr/lib/python3.11/typing.py:1238`)

| Change |   Delta |             % |          Time |     Calls | Callee        | Location                             |
| -----: | ------: | ------------: | ------------: | --------: | ------------- | ------------------------------------ |
| -26.0% | -0.23ms | 82.3% → 82.2% | 0.9ms → 0.7ms | 900 → 612 | `__setattr__` | `/usr/lib/python3.11/typing.py:1277` |

##### `exec_module` (`<frozen importlib._bootstrap_external>:1239`)

| Change |   Delta |             % |          Time | Calls | Callee                      | Location                            |
| -----: | ------: | ------------: | ------------: | ----: | --------------------------- | ----------------------------------- |
| -25.9% | -0.27ms | 98.5% → 99.0% | 1.0ms → 0.8ms |     5 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233` |
| -70.2% | -2.17µs |   0.3% → 0.1% | 3.1µs → 0.9µs |     5 | `_verbose_message`          | `<frozen importlib._bootstrap>:244` |
