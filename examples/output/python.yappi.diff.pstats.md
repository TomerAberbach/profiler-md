# Execution time profile diff

Spent 22.89s → 23.55s (+665.38ms, +2.9%).

| Category         | Change |     Delta |             % |              Time |
| ---------------- | -----: | --------: | ------------: | ----------------: |
| Ours             |  +3.5% | +672.57ms | 83.0% → 83.5% |   18.99s → 19.66s |
| Native           |  +0.3% |  +11.03ms | 15.2% → 14.8% |     3.47s → 3.48s |
| Standard library |  -4.2% |  -17.70ms |   1.8% → 1.7% | 421.0ms → 403.2ms |
| Third-party      |  -6.8% |   -0.51ms |         <0.1% |     7.5ms → 7.0ms |

Paths starting with `./` or `../` are relative to `/src/black/src/`.

## Hottest functions

### Self time

#### Regressions

Functions with the largest increase in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |           % |              Time |             Calls |          Mean | Function                          | Location                                 |
| ------: | --------: | ----------: | ----------------: | ----------------: | ------------: | --------------------------------- | ---------------------------------------- |
| +184.6% | +250.47ms | 0.6% → 1.6% | 135.7ms → 386.2ms | 135,321 → 135,405 | 1.0µs → 2.9µs | `<genexpr>`                       | `./blib2to3/pgen2/tokenize.py:471 → 460` |
|  +91.1% | +225.65ms | 1.1% → 2.0% | 247.6ms → 473.3ms |            93,779 | 2.6µs → 5.0µs | `generate_comments`               | `./black/comments.py:52`                 |
|  +23.6% | +136.96ms | 2.5% → 3.0% | 579.5ms → 716.5ms |           172,187 | 3.4µs → 4.2µs | `LineGenerator.visit_default`     | `./black/linegen.py:134`                 |
|  +25.1% | +112.44ms | 2.0% → 2.4% | 447.8ms → 560.3ms |            86,695 | 5.2µs → 6.5µs | `BracketTracker.mark`             | `./black/brackets.py:70`                 |
|  +17.6% |  +80.45ms | 2.0% → 2.3% | 456.5ms → 537.0ms |           217,805 | 2.1µs → 2.5µs | `LineGenerator.visit`             | `./black/nodes.py:163 → 152`             |
|  +12.3% |  +70.08ms | 2.5% → 2.7% | 570.4ms → 640.5ms |            96,059 | 5.9µs → 6.7µs | `Line.append`                     | `./black/lines.py:63 → 52`               |
|  +21.3% |  +59.06ms | 1.2% → 1.4% | 276.8ms → 335.8ms |           170,201 | 1.6µs → 2.0µs | `LineGenerator.visit_default`     | `./black/nodes.py:187 → 176`             |
|   +3.4% |  +55.58ms | 7.0% → 7.1% |     1.61s → 1.67s |         1,302,758 | 1.2µs → 1.3µs | `_stringify_ast`                  | `./black/parsing.py:174 → 182`           |
|  +28.1% |  +39.94ms | 0.6% → 0.8% | 142.3ms → 182.2ms | 216,213 → 216,172 | 0.7µs → 0.8µs | `getattr`                         | `builtins`                               |
|  +11.7% |  +37.73ms | 1.4% → 1.5% | 323.6ms → 361.3ms |           381,743 | 0.8µs → 0.9µs | `Leaf.changed`                    | `./blib2to3/pytree.py:171 → 160`         |
|  +14.5% |  +25.58ms | 0.8% → 0.9% | 176.2ms → 201.8ms |            67,692 | 2.6µs → 3.0µs | `whitespace`                      | `./black/nodes.py:194 → 183`             |
|  +24.9% |  +24.05ms | 0.4% → 0.5% |  96.7ms → 120.7ms |           155,498 | 0.6µs → 0.8µs | `Leaf.__str__`                    | `./blib2to3/pytree.py:440 → 429`         |
| +103.0% |  +23.84ms | 0.1% → 0.2% |   23.1ms → 47.0ms |            23,343 | 1.0µs → 2.0µs | `Line.is_def`                     | `./black/lines.py:160 → 149`             |
|  +14.1% |  +23.42ms | 0.7% → 0.8% | 166.5ms → 189.9ms |            25,770 | 6.5µs → 7.4µs | `transform_line`                  | `./black/linegen.py:601`                 |
|  +15.7% |  +19.27ms | 0.5% → 0.6% | 122.6ms → 141.9ms |           102,105 | 1.2µs → 1.4µs | `Leaf.__init__`                   | `./blib2to3/pytree.py:400 → 389`         |
|   +7.0% |  +18.94ms |        1.2% | 271.1ms → 290.0ms |            35,150 | 7.7µs → 8.3µs | `Line.__str__`                    | `./black/lines.py:490 → 479`             |
|   +9.2% |  +18.69ms |        0.9% | 202.1ms → 220.8ms |            38,997 | 5.2µs → 5.7µs | `Node.update_sibling_maps`        | `./blib2to3/pytree.py:369 → 358`         |
|   +8.2% |  +16.35ms |        0.9% | 199.6ms → 215.9ms |           390,944 | 0.5µs → 0.6µs | `Leaf.prefix`                     | `./blib2to3/pytree.py:473 → 462`         |
|  +62.9% |  +14.97ms | 0.1% → 0.2% |   23.8ms → 38.8ms |            23,869 | 1.0µs → 1.6µs | `BracketTracker.__init__`         | `<string>:2`                             |
|  +45.5% |  +14.51ms | 0.1% → 0.2% |   31.9ms → 46.4ms |             8,622 | 3.7µs → 5.4µs | `LineGenerator.visit_simple_stmt` | `./black/linegen.py:295`                 |

##### Ours

|  Change |     Delta |           % |              Time |             Calls |          Mean | Function                          | Location                                 |
| ------: | --------: | ----------: | ----------------: | ----------------: | ------------: | --------------------------------- | ---------------------------------------- |
| +184.6% | +250.47ms | 0.6% → 1.6% | 135.7ms → 386.2ms | 135,321 → 135,405 | 1.0µs → 2.9µs | `<genexpr>`                       | `./blib2to3/pgen2/tokenize.py:471 → 460` |
|  +91.1% | +225.65ms | 1.1% → 2.0% | 247.6ms → 473.3ms |            93,779 | 2.6µs → 5.0µs | `generate_comments`               | `./black/comments.py:52`                 |
|  +23.6% | +136.96ms | 2.5% → 3.0% | 579.5ms → 716.5ms |           172,187 | 3.4µs → 4.2µs | `LineGenerator.visit_default`     | `./black/linegen.py:134`                 |
|  +25.1% | +112.44ms | 2.0% → 2.4% | 447.8ms → 560.3ms |            86,695 | 5.2µs → 6.5µs | `BracketTracker.mark`             | `./black/brackets.py:70`                 |
|  +17.6% |  +80.45ms | 2.0% → 2.3% | 456.5ms → 537.0ms |           217,805 | 2.1µs → 2.5µs | `LineGenerator.visit`             | `./black/nodes.py:163 → 152`             |
|  +12.3% |  +70.08ms | 2.5% → 2.7% | 570.4ms → 640.5ms |            96,059 | 5.9µs → 6.7µs | `Line.append`                     | `./black/lines.py:63 → 52`               |
|  +21.3% |  +59.06ms | 1.2% → 1.4% | 276.8ms → 335.8ms |           170,201 | 1.6µs → 2.0µs | `LineGenerator.visit_default`     | `./black/nodes.py:187 → 176`             |
|   +3.4% |  +55.58ms | 7.0% → 7.1% |     1.61s → 1.67s |         1,302,758 | 1.2µs → 1.3µs | `_stringify_ast`                  | `./black/parsing.py:174 → 182`           |
|  +11.7% |  +37.73ms | 1.4% → 1.5% | 323.6ms → 361.3ms |           381,743 | 0.8µs → 0.9µs | `Leaf.changed`                    | `./blib2to3/pytree.py:171 → 160`         |
|  +14.5% |  +25.58ms | 0.8% → 0.9% | 176.2ms → 201.8ms |            67,692 | 2.6µs → 3.0µs | `whitespace`                      | `./black/nodes.py:194 → 183`             |
|  +24.9% |  +24.05ms | 0.4% → 0.5% |  96.7ms → 120.7ms |           155,498 | 0.6µs → 0.8µs | `Leaf.__str__`                    | `./blib2to3/pytree.py:440 → 429`         |
| +103.0% |  +23.84ms | 0.1% → 0.2% |   23.1ms → 47.0ms |            23,343 | 1.0µs → 2.0µs | `Line.is_def`                     | `./black/lines.py:160 → 149`             |
|  +14.1% |  +23.42ms | 0.7% → 0.8% | 166.5ms → 189.9ms |            25,770 | 6.5µs → 7.4µs | `transform_line`                  | `./black/linegen.py:601`                 |
|  +15.7% |  +19.27ms | 0.5% → 0.6% | 122.6ms → 141.9ms |           102,105 | 1.2µs → 1.4µs | `Leaf.__init__`                   | `./blib2to3/pytree.py:400 → 389`         |
|   +7.0% |  +18.94ms |        1.2% | 271.1ms → 290.0ms |            35,150 | 7.7µs → 8.3µs | `Line.__str__`                    | `./black/lines.py:490 → 479`             |
|   +9.2% |  +18.69ms |        0.9% | 202.1ms → 220.8ms |            38,997 | 5.2µs → 5.7µs | `Node.update_sibling_maps`        | `./blib2to3/pytree.py:369 → 358`         |
|   +8.2% |  +16.35ms |        0.9% | 199.6ms → 215.9ms |           390,944 | 0.5µs → 0.6µs | `Leaf.prefix`                     | `./blib2to3/pytree.py:473 → 462`         |
|  +62.9% |  +14.97ms | 0.1% → 0.2% |   23.8ms → 38.8ms |            23,869 | 1.0µs → 1.6µs | `BracketTracker.__init__`         | `<string>:2`                             |
|  +45.5% |  +14.51ms | 0.1% → 0.2% |   31.9ms → 46.4ms |             8,622 | 3.7µs → 5.4µs | `LineGenerator.visit_simple_stmt` | `./black/linegen.py:295`                 |
|  +22.2% |  +12.81ms |        0.3% |   57.6ms → 70.4ms |            20,643 | 2.8µs → 3.4µs | `hug_power_op`                    | `./black/trans.py:85 → 81`               |

##### Native

|  Change |    Delta |            % |              Time |             Calls |            Mean | Function                                          | Location   |
| ------: | -------: | -----------: | ----------------: | ----------------: | --------------: | ------------------------------------------------- | ---------- |
|  +28.1% | +39.94ms |  0.6% → 0.8% | 142.3ms → 182.2ms | 216,213 → 216,172 |   0.7µs → 0.8µs | `getattr`                                         | `builtins` |
|   +5.8% | +13.97ms |  1.0% → 1.1% | 239.1ms → 253.1ms |           59 → 54 |   4.1ms → 4.7ms | `compile`                                         | `builtins` |
|  +18.1% | +11.58ms |         0.3% |   63.8ms → 75.4ms |           105,517 |   0.6µs → 0.7µs | `<method 'count' of 'str' objects>`               | `builtins` |
|   +4.4% |  +8.69ms |         0.9% | 198.8ms → 207.4ms |           407,805 |           0.5µs | `id`                                              | `builtins` |
|   +7.7% |  +4.41ms |         0.3% |   57.3ms → 61.7ms |           109,407 |   0.5µs → 0.6µs | `<method 'strip' of 'str' objects>`               | `builtins` |
|   +1.1% |  +4.28ms |  1.7% → 1.6% | 379.9ms → 384.2ms | 849,120 → 849,061 |   0.4µs → 0.5µs | `len`                                             | `builtins` |
|  +76.5% |  +4.14ms |        <0.1% |     5.4ms → 9.6ms |             8,632 |   0.6µs → 1.1µs | `<method 'lower' of 'str' objects>`               | `builtins` |
|  +26.4% |  +2.95ms | <0.1% → 0.1% |   11.2ms → 14.1ms |               125 |           0.1ms | `loads`                                           | `marshal`  |
|  +17.7% |  +2.92ms |         0.1% |   16.5ms → 19.4ms |            19,402 |   0.8µs → 1.0µs | `<method 'readline' of '_io.StringIO' objects>`   | `builtins` |
|  +11.3% |  +2.91ms |         0.1% |   25.8ms → 28.7ms |     8,994 → 8,989 |   2.9µs → 3.2µs | `<method 'sub' of 're.Pattern' objects>`          | `builtins` |
| +165.5% |  +2.43ms |        <0.1% |     1.5ms → 3.9ms |               127 | 11.6µs → 30.8µs | `<method 'read' of '_io.BufferedReader' objects>` | `builtins` |
|  +12.7% |  +2.10ms |         0.1% |   16.5ms → 18.6ms |            20,264 |   0.8µs → 0.9µs | `min`                                             | `builtins` |
|  +88.4% |  +2.05ms |        <0.1% |     2.3ms → 4.4ms |               726 |   3.2µs → 6.0µs | `stat`                                            | `posix`    |
|  +16.0% |  +1.81ms | <0.1% → 0.1% |   11.3ms → 13.1ms |            14,220 |   0.8µs → 0.9µs | `max`                                             | `builtins` |
|  +31.5% |  +1.78ms |        <0.1% |     5.7ms → 7.4ms |               215 | 26.3µs → 34.6µs | `exec`                                            | `builtins` |
| +144.4% |  +1.73ms |        <0.1% |     1.2ms → 2.9ms |               125 |  9.6µs → 23.5µs | `open_code`                                       | `io`       |
|   +8.2% |  +1.63ms |         0.1% |   19.8ms → 21.4ms |   38,989 → 38,549 |   0.5µs → 0.6µs | `hash`                                            | `builtins` |
|  +10.7% |  +1.52ms |         0.1% |   14.1ms → 15.7ms |            24,569 |           0.6µs | `<method 'values' of 'dict' objects>`             | `builtins` |
|  +23.0% |  +1.40ms |        <0.1% |     6.1ms → 7.5ms |            10,510 |   0.6µs → 0.7µs | `<method 'isascii' of 'str' objects>`             | `builtins` |
|  +18.4% |  +1.40ms |        <0.1% |     7.6ms → 9.0ms |            12,971 |   0.6µs → 0.7µs | `<method 'pop' of 'dict' objects>`                | `builtins` |

##### Standard library

|  Change |   Delta |            % |            Time |           Calls |            Mean | Function                    | Location                                       |
| ------: | ------: | -----------: | --------------: | --------------: | --------------: | --------------------------- | ---------------------------------------------- |
|  +13.1% | +5.83ms |         0.2% | 44.6ms → 50.4ms | 38,136 → 38,154 |   1.2µs → 1.3µs | `Sentinel.__hash__`         | `/usr/lib/python3.11/enum.py:1229`             |
|  +43.0% | +3.72ms | <0.1% → 0.1% |  8.7ms → 12.4ms |           8,982 |   1.0µs → 1.4µs | `_subx`                     | `/usr/lib/python3.11/re/__init__.py:315`       |
|   +7.0% | +2.96ms |         0.2% | 42.4ms → 45.3ms |          78,274 |   0.5µs → 0.6µs | `Logger.isEnabledFor`       | `/usr/lib/python3.11/logging/__init__.py:1734` |
|  +11.9% | +1.72ms |         0.1% | 14.5ms → 16.2ms |   2,370 → 2,365 |   6.1µs → 6.9µs | `_compile`                  | `/usr/lib/python3.11/re/__init__.py:272`       |
|  +37.3% | +0.74ms |        <0.1% |   2.0ms → 2.7ms |             123 | 16.1µs → 22.1µs | `replace`                   | `/usr/lib/python3.11/dataclasses.py:1443`      |
| +875.5% | +0.73ms |        <0.1% |   0.1ms → 0.8ms |       100 → 101 |   0.8µs → 8.1µs | `__delattr__`               | `/usr/lib/python3.11/enum.py:750`              |
| +172.7% | +0.69ms |        <0.1% |   0.4ms → 1.1ms |             371 |   1.1µs → 2.9µs | `ModuleSpec.parent`         | `<frozen importlib._bootstrap>:405`            |
|  +42.5% | +0.46ms |        <0.1% |   1.1ms → 1.5ms |             125 |  8.6µs → 12.2µs | `SourceFileLoader.get_code` | `<frozen importlib._bootstrap_external>:1007`  |
|  +12.9% | +0.45ms |        <0.1% |   3.5ms → 3.9ms |             342 | 10.2µs → 11.5µs | `FileFinder.find_spec`      | `<frozen importlib._bootstrap_external>:1604`  |
|  +13.5% | +0.39ms |        <0.1% |   2.9ms → 3.3ms |             663 |   4.4µs → 5.0µs | `search`                    | `/usr/lib/python3.11/re/__init__.py:173`       |
|  +69.3% | +0.35ms |        <0.1% |   0.5ms → 0.9ms |             125 |   4.0µs → 6.8µs | `SourceFileLoader.get_data` | `<frozen importlib._bootstrap_external>:1127`  |
| +287.3% | +0.30ms |        <0.1% |   0.1ms → 0.4ms |              12 |  8.8µs → 34.0µs | `Signature.__init__`        | `/usr/lib/python3.11/inspect.py:2969`          |
|  +22.5% | +0.29ms |        <0.1% |   1.3ms → 1.6ms |             164 |   8.0µs → 9.8µs | `_find_and_load`            | `<frozen importlib._bootstrap>:1167`           |
|  +14.7% | +0.26ms |        <0.1% |   1.8ms → 2.0ms |             160 | 11.2µs → 12.8µs | `_find_spec`                | `<frozen importlib._bootstrap>:1056`           |
|  +54.1% | +0.26ms |        <0.1% |   0.5ms → 0.7ms |             125 |   3.8µs → 5.8µs | `_compile_bytecode`         | `<frozen importlib._bootstrap_external>:727`   |
|   +8.5% | +0.25ms |        <0.1% |   3.0ms → 3.3ms |           1,840 |   1.6µs → 1.8µs | `<listcomp>`                | `<frozen importlib._bootstrap_external>:128`   |
|  +17.0% | +0.22ms |        <0.1% |   1.3ms → 1.5ms |              21 |           0.1ms | `_process_class`            | `/usr/lib/python3.11/dataclasses.py:884`       |
|  +23.4% | +0.20ms |        <0.1% |   0.8ms → 1.0ms |             144 |   5.8µs → 7.2µs | `_load_unlocked`            | `<frozen importlib._bootstrap>:666`            |
|  +21.7% | +0.19ms |        <0.1% |   0.9ms → 1.0ms |             164 |   5.2µs → 6.3µs | `_find_and_load_unlocked`   | `<frozen importlib._bootstrap>:1122`           |
|  +17.5% | +0.19ms |        <0.1% |   1.1ms → 1.2ms |             147 |   7.2µs → 8.5µs | `_get_spec`                 | `<frozen importlib._bootstrap_external>:1464`  |

#### Improvements

Functions with the largest decrease in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

| Change |     Delta |           % |              Time |                 Calls |              Mean | Function                              | Location                                 |
| -----: | --------: | ----------: | ----------------: | --------------------: | ----------------: | ------------------------------------- | ---------------------------------------- |
| -62.9% | -160.24ms | 1.1% → 0.4% |  254.9ms → 94.7ms |                45,774 |     5.6µs → 2.1µs | `Node.__init__`                       | `./blib2to3/pytree.py:248 → 237`         |
| -13.7% | -129.12ms | 4.1% → 3.5% | 945.5ms → 816.4ms |               352,370 |     2.7µs → 2.3µs | `Parser.pop`                          | `./blib2to3/pgen2/parse.py:398 → 386`    |
| -56.1% |  -73.69ms | 0.6% → 0.2% |  131.3ms → 57.6ms |                23,825 |     5.5µs → 2.4µs | `Line.__init__`                       | `<string>:2`                             |
| -12.5% |  -53.97ms | 1.9% → 1.6% | 432.1ms → 378.1ms |                     3 | 144.0ms → 126.0ms | `Driver.parse_tokens`                 | `./blib2to3/pgen2/driver.py:114`         |
|  -4.4% |  -47.47ms | 4.8% → 4.4% |     1.09s → 1.04s |                78,271 |   13.9µs → 13.3µs | `Parser._addtoken`                    | `./blib2to3/pgen2/parse.py:290 → 278`    |
| -58.4% |  -44.22ms | 0.3% → 0.1% |   75.8ms → 31.5ms |                 2,205 |   34.4µs → 14.3µs | `LineGenerator.visit_STRING`          | `./black/linegen.py:413`                 |
|  -3.0% |  -35.81ms | 5.2% → 4.9% |     1.19s → 1.15s |             1,107,184 |     1.1µs → 1.0µs | `_stringify_ast_with_new_parent`      | `./black/parsing.py:166 → 174`           |
| -21.2% |  -34.37ms | 0.7% → 0.5% | 162.4ms → 128.1ms |         6,787 → 6,782 |   23.9µs → 18.9µs | `<method 'join' of 'str' objects>`    | `builtins`                               |
|  -7.0% |  -33.51ms | 2.1% → 1.9% | 477.8ms → 444.3ms |               352,367 |     1.4µs → 1.3µs | `Parser.push`                         | `./blib2to3/pgen2/parse.py:386 → 374`    |
|  -6.0% |  -32.63ms | 2.4% → 2.2% | 547.2ms → 514.5ms |                85,172 |     6.4µs → 6.0µs | `generate_tokens`                     | `./blib2to3/pgen2/tokenize.py:565 → 554` |
|  -7.5% |  -25.59ms | 1.5% → 1.3% | 339.7ms → 314.1ms |               237,450 |     1.4µs → 1.3µs | `Leaf.prefix`                         | `./blib2to3/pytree.py:480 → 469`         |
| -13.7% |  -24.68ms | 0.8% → 0.7% | 180.3ms → 155.6ms |               147,879 |     1.2µs → 1.1µs | `__new__`                             | `./blib2to3/pytree.py:81 → 70`           |
|  -3.1% |  -24.63ms | 3.4% → 3.2% | 789.3ms → 764.6ms |               728,522 |     1.1µs → 1.0µs | `Node.leaves`                         | `./blib2to3/pytree.py:221 → 210`         |
|  -4.5% |  -22.92ms | 2.2% → 2.1% | 506.9ms → 484.0ms | 1,013,778 → 1,013,780 |             0.5µs | `<method 'append' of 'list' objects>` | `builtins`                               |
| -12.5% |  -21.15ms | 0.7% → 0.6% | 169.7ms → 148.5ms |                78,271 |     2.2µs → 1.9µs | `Parser.shift`                        | `./blib2to3/pgen2/parse.py:373 → 361`    |
| -32.3% |  -15.97ms | 0.2% → 0.1% |   49.4ms → 33.5ms |                78,353 |     0.6µs → 0.4µs | `cast`                                | `/usr/lib/python3.11/typing.py:2214`     |
| -18.0% |  -15.70ms | 0.4% → 0.3% |   87.3ms → 71.6ms |               167,284 |     0.5µs → 0.4µs | `Leaf.leaves`                         | `./blib2to3/pytree.py:462 → 451`         |
|  -2.4% |  -15.30ms | 2.8% → 2.6% | 638.0ms → 622.7ms |               430,641 |     1.5µs → 1.4µs | `convert`                             | `./blib2to3/pytree.py:486 → 475`         |
|  -6.2% |  -15.03ms | 1.1% → 1.0% | 243.2ms → 228.1ms |                78,271 |     3.1µs → 2.9µs | `Parser.addtoken`                     | `./blib2to3/pgen2/parse.py:242 → 230`    |
|  -3.8% |  -12.97ms | 1.5% → 1.4% | 339.9ms → 326.9ms |                91,763 |     3.7µs → 3.6µs | `normalize_trailing_prefix`           | `./black/comments.py:127`                |

##### Ours

| Change |     Delta |           % |              Time |     Calls |              Mean | Function                         | Location                                 |
| -----: | --------: | ----------: | ----------------: | --------: | ----------------: | -------------------------------- | ---------------------------------------- |
| -62.9% | -160.24ms | 1.1% → 0.4% |  254.9ms → 94.7ms |    45,774 |     5.6µs → 2.1µs | `Node.__init__`                  | `./blib2to3/pytree.py:248 → 237`         |
| -13.7% | -129.12ms | 4.1% → 3.5% | 945.5ms → 816.4ms |   352,370 |     2.7µs → 2.3µs | `Parser.pop`                     | `./blib2to3/pgen2/parse.py:398 → 386`    |
| -56.1% |  -73.69ms | 0.6% → 0.2% |  131.3ms → 57.6ms |    23,825 |     5.5µs → 2.4µs | `Line.__init__`                  | `<string>:2`                             |
| -12.5% |  -53.97ms | 1.9% → 1.6% | 432.1ms → 378.1ms |         3 | 144.0ms → 126.0ms | `Driver.parse_tokens`            | `./blib2to3/pgen2/driver.py:114`         |
|  -4.4% |  -47.47ms | 4.8% → 4.4% |     1.09s → 1.04s |    78,271 |   13.9µs → 13.3µs | `Parser._addtoken`               | `./blib2to3/pgen2/parse.py:290 → 278`    |
| -58.4% |  -44.22ms | 0.3% → 0.1% |   75.8ms → 31.5ms |     2,205 |   34.4µs → 14.3µs | `LineGenerator.visit_STRING`     | `./black/linegen.py:413`                 |
|  -3.0% |  -35.81ms | 5.2% → 4.9% |     1.19s → 1.15s | 1,107,184 |     1.1µs → 1.0µs | `_stringify_ast_with_new_parent` | `./black/parsing.py:166 → 174`           |
|  -7.0% |  -33.51ms | 2.1% → 1.9% | 477.8ms → 444.3ms |   352,367 |     1.4µs → 1.3µs | `Parser.push`                    | `./blib2to3/pgen2/parse.py:386 → 374`    |
|  -6.0% |  -32.63ms | 2.4% → 2.2% | 547.2ms → 514.5ms |    85,172 |     6.4µs → 6.0µs | `generate_tokens`                | `./blib2to3/pgen2/tokenize.py:565 → 554` |
|  -7.5% |  -25.59ms | 1.5% → 1.3% | 339.7ms → 314.1ms |   237,450 |     1.4µs → 1.3µs | `Leaf.prefix`                    | `./blib2to3/pytree.py:480 → 469`         |
| -13.7% |  -24.68ms | 0.8% → 0.7% | 180.3ms → 155.6ms |   147,879 |     1.2µs → 1.1µs | `__new__`                        | `./blib2to3/pytree.py:81 → 70`           |
|  -3.1% |  -24.63ms | 3.4% → 3.2% | 789.3ms → 764.6ms |   728,522 |     1.1µs → 1.0µs | `Node.leaves`                    | `./blib2to3/pytree.py:221 → 210`         |
| -12.5% |  -21.15ms | 0.7% → 0.6% | 169.7ms → 148.5ms |    78,271 |     2.2µs → 1.9µs | `Parser.shift`                   | `./blib2to3/pgen2/parse.py:373 → 361`    |
| -18.0% |  -15.70ms | 0.4% → 0.3% |   87.3ms → 71.6ms |   167,284 |     0.5µs → 0.4µs | `Leaf.leaves`                    | `./blib2to3/pytree.py:462 → 451`         |
|  -2.4% |  -15.30ms | 2.8% → 2.6% | 638.0ms → 622.7ms |   430,641 |     1.5µs → 1.4µs | `convert`                        | `./blib2to3/pytree.py:486 → 475`         |
|  -6.2% |  -15.03ms | 1.1% → 1.0% | 243.2ms → 228.1ms |    78,271 |     3.1µs → 2.9µs | `Parser.addtoken`                | `./blib2to3/pgen2/parse.py:242 → 230`    |
|  -3.8% |  -12.97ms | 1.5% → 1.4% | 339.9ms → 326.9ms |    91,763 |     3.7µs → 3.6µs | `normalize_trailing_prefix`      | `./black/comments.py:127`                |
| -10.6% |  -12.11ms | 0.5% → 0.4% | 114.1ms → 102.0ms |   218,337 |             0.5µs | `FStringState.current`           | `./blib2to3/pgen2/tokenize.py:533 → 522` |
|  -9.2% |  -10.85ms |        0.5% | 117.8ms → 106.9ms |         3 |   39.3ms → 35.6ms | `convert_one_fmt_off_pair`       | `./black/comments.py:177`                |
| -12.7% |  -10.41ms | 0.4% → 0.3% |   82.1ms → 71.7ms |   159,284 |             0.5µs | `Leaf.pre_order`                 | `./blib2to3/pytree.py:469 → 458`         |

##### Native

| Change |    Delta |           % |              Time |                 Calls |            Mean | Function                                               | Location   |
| -----: | -------: | ----------: | ----------------: | --------------------: | --------------: | ------------------------------------------------------ | ---------- |
| -21.2% | -34.37ms | 0.7% → 0.5% | 162.4ms → 128.1ms |         6,787 → 6,782 | 23.9µs → 18.9µs | `<method 'join' of 'str' objects>`                     | `builtins` |
|  -4.5% | -22.92ms | 2.2% → 2.1% | 506.9ms → 484.0ms | 1,013,778 → 1,013,780 |           0.5µs | `<method 'append' of 'list' objects>`                  | `builtins` |
|  -5.9% | -11.54ms | 0.9% → 0.8% | 197.2ms → 185.7ms |               404,388 |           0.5µs | `<method 'pop' of 'list' objects>`                     | `builtins` |
|  -8.7% |  -9.99ms | 0.5% → 0.4% | 114.7ms → 104.7ms |     148,079 → 148,080 |   0.8µs → 0.7µs | `<built-in method __new__ of type object at 0x942fc8>` | `builtins` |
|  -5.1% |  -8.61ms |        0.7% | 168.1ms → 159.5ms |                83,133 |   2.0µs → 1.9µs | `<method 'match' of 're.Pattern' objects>`             | `builtins` |
| -16.0% |  -6.17ms | 0.2% → 0.1% |   38.5ms → 32.3ms |                72,627 |   0.5µs → 0.4µs | `<method 'span' of 're.Match' objects>`                | `builtins` |
|  -9.7% |  -3.94ms |        0.2% |   40.7ms → 36.8ms |                45,951 |   0.9µs → 0.8µs | `<method 'add' of 'set' objects>`                      | `builtins` |
|  -5.1% |  -3.67ms |        0.3% |   72.5ms → 68.9ms |     140,529 → 140,056 |           0.5µs | `<method 'startswith' of 'str' objects>`               | `builtins` |
| -85.0% |  -2.54ms |       <0.1% |     3.0ms → 0.4ms |                   678 |   4.4µs → 0.7µs | `<method 'end' of 're.Match' objects>`                 | `builtins` |
|  -4.3% |  -2.24ms |        0.2% |   51.8ms → 49.6ms |       89,731 → 89,386 |           0.6µs | `<method 'endswith' of 'str' objects>`                 | `builtins` |
|  -0.5% |  -1.90ms |        1.6% | 369.2ms → 367.3ms |     758,543 → 757,297 |           0.5µs | `isinstance`                                           | `builtins` |
|  -1.6% |  -1.90ms |        0.5% | 121.1ms → 119.2ms |               121,647 |           1.0µs | `next`                                                 | `builtins` |
| -14.2% |  -1.04ms |       <0.1% |     7.4ms → 6.3ms |                10,957 |   0.7µs → 0.6µs | `<method 'items' of 'dict' objects>`                   | `builtins` |
|  -0.9% |  -0.94ms |        0.4% |  100.1ms → 99.1ms |       15,239 → 15,240 |   6.6µs → 6.5µs | `any`                                                  | `builtins` |
|  -1.0% |  -0.86ms |        0.4% |   85.0ms → 84.1ms |               165,303 |           0.5µs | `<method 'get' of 'dict' objects>`                     | `builtins` |
| -47.0% |  -0.63ms |       <0.1% |     1.3ms → 0.7ms |                 1,284 |   1.0µs → 0.6µs | `<method 'groups' of 're.Match' objects>`              | `builtins` |
| -47.5% |  -0.57ms |       <0.1% |     1.2ms → 0.6ms |                 1,407 |   0.9µs → 0.5µs | `ord`                                                  | `builtins` |
|  -9.3% |  -0.21ms |       <0.1% |     2.3ms → 2.0ms |                     6 |   0.4ms → 0.3ms | `create_dynamic`                                       | `_imp`     |
|  -1.2% |  -0.18ms |        0.1% |   15.4ms → 15.3ms |                24,389 |           0.6µs | `from_iterable`                                        | `builtins` |
|  -2.1% |  -0.10ms |       <0.1% |     5.0ms → 4.9ms |                 7,175 |           0.7µs | `<method 'find' of 'str' objects>`                     | `builtins` |

##### Standard library

| Change |    Delta |           % |            Time |         Calls |            Mean | Function                           | Location                                       |
| -----: | -------: | ----------: | --------------: | ------------: | --------------: | ---------------------------------- | ---------------------------------------------- |
| -32.3% | -15.97ms | 0.2% → 0.1% | 49.4ms → 33.5ms |        78,353 |   0.6µs → 0.4µs | `cast`                             | `/usr/lib/python3.11/typing.py:2214`           |
| -11.1% | -10.27ms | 0.4% → 0.3% | 92.2ms → 81.9ms |        78,274 |   1.2µs → 1.0µs | `Logger.debug`                     | `/usr/lib/python3.11/logging/__init__.py:1467` |
| -19.2% |  -1.88ms |       <0.1% |   9.8ms → 7.9ms |         8,375 |   1.2µs → 0.9µs | `Tokenizer.get`                    | `/usr/lib/python3.11/re/_parser.py:252`        |
| -34.0% |  -1.49ms |       <0.1% |   4.4ms → 2.9ms |         1,840 |   2.4µs → 1.6µs | `_path_join`                       | `<frozen importlib._bootstrap_external>:126`   |
|  -8.4% |  -1.45ms |        0.1% | 17.3ms → 15.9ms |           616 | 28.1µs → 25.7µs | `_parse`                           | `/usr/lib/python3.11/re/_parser.py:507`        |
| -13.4% |  -1.36ms |       <0.1% |  10.2ms → 8.8ms |           962 |  10.6µs → 9.1µs | `_compile`                         | `/usr/lib/python3.11/re/_compiler.py:37`       |
| -23.6% |  -0.95ms |       <0.1% |   4.0ms → 3.1ms |         1,096 |   3.7µs → 2.8µs | `SubPattern.getwidth`              | `/usr/lib/python3.11/re/_parser.py:172`        |
| -13.3% |  -0.80ms |       <0.1% |   6.0ms → 5.2ms |         9,619 |   0.6µs → 0.5µs | `Tokenizer.__next`                 | `/usr/lib/python3.11/re/_parser.py:231`        |
| -89.9% |  -0.72ms |       <0.1% |   0.8ms → 0.1ms |      123 → 76 |   6.5µs → 1.1µs | `ForwardRef.__hash__`              | `/usr/lib/python3.11/typing.py:877`            |
| -25.3% |  -0.67ms |       <0.1% |   2.7ms → 2.0ms | 2,105 → 1,547 |           1.3µs | `_is_dunder`                       | `/usr/lib/python3.11/typing.py:1226`           |
|  -9.2% |  -0.65ms |       <0.1% |   7.1ms → 6.4ms |         6,306 |   1.1µs → 1.0µs | `SubPattern.__getitem__`           | `/usr/lib/python3.11/re/_parser.py:162`        |
| -28.4% |  -0.62ms |       <0.1% |   2.2ms → 1.6ms |         1,622 |   1.3µs → 1.0µs | `SubPattern.append`                | `/usr/lib/python3.11/re/_parser.py:170`        |
| -32.2% |  -0.60ms |       <0.1% |   1.9ms → 1.3ms |     393 → 273 |   4.8µs → 4.6µs | `_type_check`                      | `/usr/lib/python3.11/typing.py:168`            |
| -45.1% |  -0.50ms |       <0.1% |   1.1ms → 0.6ms |           144 |   7.7µs → 4.2µs | `module_from_spec`                 | `<frozen importlib._bootstrap>:566`            |
| -65.3% |  -0.50ms |       <0.1% |   0.8ms → 0.3ms |     773 → 283 |   1.0µs → 0.9µs | `_GenericAlias.__eq__`             | `/usr/lib/python3.11/typing.py:1345`           |
| -20.5% |  -0.48ms |       <0.1% |   2.3ms → 1.8ms | 1,956 → 1,459 |   1.2µs → 1.3µs | `_SpecialGenericAlias.__setattr__` | `/usr/lib/python3.11/typing.py:1277`           |
| -55.4% |  -0.46ms |       <0.1% |   0.8ms → 0.4ms |     599 → 235 |   1.4µs → 1.6µs | `_CallableGenericAlias.__hash__`   | `/usr/lib/python3.11/typing.py:1351`           |
| -11.0% |  -0.33ms |       <0.1% |   3.0ms → 2.7ms |           361 |   8.4µs → 7.4µs | `_parse_sub`                       | `/usr/lib/python3.11/re/_parser.py:447`        |
| -20.3% |  -0.30ms |       <0.1% |   1.5ms → 1.2ms |     234 → 163 |   6.4µs → 7.3µs | `_GenericAlias.__init__`           | `/usr/lib/python3.11/typing.py:1333`           |
| -11.9% |  -0.27ms |       <0.1% |   2.3ms → 2.0ms |         1,283 |   1.8µs → 1.6µs | `match`                            | `/usr/lib/python3.11/re/__init__.py:163`       |

### Total time

Means divide by every call, including recursive ones.

#### Regressions

Functions with the largest increase in time spent within the function and its callees, counting recursive calls once. Categories account for at least 1.0% of self time on the base or the current side.

| Change |     Delta |             % |            Time |   Calls |              Mean | Function                          | Location                                                    |
| -----: | --------: | ------------: | --------------: | ------: | ----------------: | --------------------------------- | ----------------------------------------------------------- |
| +12.5% | +856.92ms | 30.0% → 32.8% |   6.87s → 7.73s | 170,201 |   40.4µs → 45.4µs | `LineGenerator.visit_default`     | `./black/nodes.py:187 → 176`                                |
| +12.4% | +855.86ms | 30.1% → 32.9% |   6.89s → 7.74s | 172,187 |   40.0µs → 45.0µs | `LineGenerator.visit_default`     | `./black/linegen.py:134`                                    |
| +12.4% | +853.99ms | 30.2% → 33.0% |   6.91s → 7.76s | 217,805 |   31.7µs → 35.6µs | `LineGenerator.visit`             | `./black/nodes.py:163 → 152`                                |
| +12.4% | +834.57ms | 29.3% → 32.0% |   6.71s → 7.54s |  26,757 |             0.3ms | `LineGenerator.visit_stmt`        | `./black/linegen.py:199`                                    |
| +12.7% | +834.13ms | 28.8% → 31.5% |   6.58s → 7.42s |  30,966 |             0.2ms | `LineGenerator.visit_suite`       | `./black/linegen.py:288`                                    |
| +12.8% | +831.40ms | 28.5% → 31.2% |   6.52s → 7.35s |  10,968 |     0.6ms → 0.7ms | `LineGenerator.visit_funcdef`     | `./black/linegen.py:254`                                    |
|  +2.9% | +665.32ms |        100.0% | 22.88s → 23.55s |     215 | 106.4ms → 109.5ms | `exec`                            | `builtins`                                                  |
|  +2.9% | +665.32ms |        100.0% | 22.88s → 23.55s |       1 |   22.88s → 23.55s | `<module>`                        | `/venv/bin/black:1`                                         |
|  +2.9% | +660.43ms |         99.0% | 22.65s → 23.31s |       1 |   22.65s → 23.31s | `reformat_one`                    | `./black/__init__.py:860 → 865`                             |
|  +2.9% | +659.73ms |         99.0% | 22.65s → 23.31s |       1 |   22.65s → 23.31s | `format_file_in_place`            | `./black/__init__.py:917 → 922`                             |
|  +2.9% | +659.09ms |         99.0% | 22.65s → 23.31s |       1 |   22.65s → 23.31s | `format_file_contents`            | `./black/__init__.py:1054 → 1059`                           |
|  +2.9% | +657.88ms |         99.0% | 22.66s → 23.32s |       1 |   22.66s → 23.32s | `main`                            | `./black/__init__.py:244 → 240`                             |
|  +2.9% | +657.86ms |         99.0% | 22.66s → 23.32s |       1 |   22.66s → 23.32s | `new_func`                        | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |
|  +2.9% | +657.86ms |         99.0% | 22.66s → 23.32s |       1 |   22.66s → 23.32s | `Context.invoke`                  | `/venv/lib/python3.11/site-packages/click/core.py:861`      |
|  +2.9% | +657.85ms |         99.0% | 22.66s → 23.32s |       1 |   22.66s → 23.32s | `Command.invoke`                  | `/venv/lib/python3.11/site-packages/click/core.py:1400`     |
|  +2.9% | +656.06ms |         99.0% | 22.67s → 23.32s |       1 |   22.67s → 23.32s | `patched_main`                    | `./black/__init__.py:1594 → 1580`                           |
|  +2.9% | +656.05ms |         99.0% | 22.67s → 23.32s |       1 |   22.67s → 23.32s | `Command.__call__`                | `/venv/lib/python3.11/site-packages/click/core.py:1651`     |
|  +2.9% | +656.05ms |         99.0% | 22.67s → 23.32s |       1 |   22.67s → 23.32s | `Command.main`                    | `/venv/lib/python3.11/site-packages/click/core.py:1483`     |
| +15.3% | +653.15ms | 18.6% → 20.9% |   4.26s → 4.92s |   8,622 |     0.5ms → 0.6ms | `LineGenerator.visit_simple_stmt` | `./black/linegen.py:295`                                    |
|  +3.4% | +644.36ms | 83.3% → 83.7% | 19.06s → 19.71s |       3 |     6.35s → 6.57s | `_format_str_once`                | `./black/__init__.py:1236 → 1215`                           |

##### Ours

|  Change |     Delta |             % |              Time |             Calls |            Mean | Function                          | Location                                 |
| ------: | --------: | ------------: | ----------------: | ----------------: | --------------: | --------------------------------- | ---------------------------------------- |
|  +12.5% | +856.92ms | 30.0% → 32.8% |     6.87s → 7.73s |           170,201 | 40.4µs → 45.4µs | `LineGenerator.visit_default`     | `./black/nodes.py:187 → 176`             |
|  +12.4% | +855.86ms | 30.1% → 32.9% |     6.89s → 7.74s |           172,187 | 40.0µs → 45.0µs | `LineGenerator.visit_default`     | `./black/linegen.py:134`                 |
|  +12.4% | +853.99ms | 30.2% → 33.0% |     6.91s → 7.76s |           217,805 | 31.7µs → 35.6µs | `LineGenerator.visit`             | `./black/nodes.py:163 → 152`             |
|  +12.4% | +834.57ms | 29.3% → 32.0% |     6.71s → 7.54s |            26,757 |           0.3ms | `LineGenerator.visit_stmt`        | `./black/linegen.py:199`                 |
|  +12.7% | +834.13ms | 28.8% → 31.5% |     6.58s → 7.42s |            30,966 |           0.2ms | `LineGenerator.visit_suite`       | `./black/linegen.py:288`                 |
|  +12.8% | +831.40ms | 28.5% → 31.2% |     6.52s → 7.35s |            10,968 |   0.6ms → 0.7ms | `LineGenerator.visit_funcdef`     | `./black/linegen.py:254`                 |
|   +2.9% | +665.32ms |        100.0% |   22.88s → 23.55s |                 1 | 22.88s → 23.55s | `<module>`                        | `/venv/bin/black:1`                      |
|   +2.9% | +660.43ms |         99.0% |   22.65s → 23.31s |                 1 | 22.65s → 23.31s | `reformat_one`                    | `./black/__init__.py:860 → 865`          |
|   +2.9% | +659.73ms |         99.0% |   22.65s → 23.31s |                 1 | 22.65s → 23.31s | `format_file_in_place`            | `./black/__init__.py:917 → 922`          |
|   +2.9% | +659.09ms |         99.0% |   22.65s → 23.31s |                 1 | 22.65s → 23.31s | `format_file_contents`            | `./black/__init__.py:1054 → 1059`        |
|   +2.9% | +657.88ms |         99.0% |   22.66s → 23.32s |                 1 | 22.66s → 23.32s | `main`                            | `./black/__init__.py:244 → 240`          |
|   +2.9% | +656.06ms |         99.0% |   22.67s → 23.32s |                 1 | 22.67s → 23.32s | `patched_main`                    | `./black/__init__.py:1594 → 1580`        |
|  +15.3% | +653.15ms | 18.6% → 20.9% |     4.26s → 4.92s |             8,622 |   0.5ms → 0.6ms | `LineGenerator.visit_simple_stmt` | `./black/linegen.py:295`                 |
|   +3.4% | +644.36ms | 83.3% → 83.7% |   19.06s → 19.71s |                 3 |   6.35s → 6.57s | `_format_str_once`                | `./black/__init__.py:1236 → 1215`        |
|  +22.4% | +505.55ms |  9.9% → 11.7% |     2.26s → 2.76s |             6,534 |   0.3ms → 0.4ms | `LineGenerator.visit_power`       | `./black/linegen.py:341`                 |
|  +13.1% | +347.47ms | 11.6% → 12.8% |     2.66s → 3.01s |            96,059 | 27.7µs → 31.3µs | `Line.append`                     | `./black/lines.py:63 → 52`               |
|   +2.6% | +346.91ms | 58.6% → 58.5% |   13.42s → 13.77s |                 1 | 13.42s → 13.77s | `format_str`                      | `./black/__init__.py:1189 → 1168`        |
|   +3.4% | +312.17ms | 40.3% → 40.5% |     9.23s → 9.54s |                 1 |   9.23s → 9.54s | `check_stability_and_equivalence` | `./black/__init__.py:1037 → 1042`        |
|   +5.3% | +298.73ms | 24.7% → 25.3% |     5.65s → 5.95s |                 1 |   5.65s → 5.95s | `assert_stable`                   | `./black/__init__.py:1557 → 1543`        |
| +122.2% | +247.22ms |   0.9% → 1.9% | 202.3ms → 449.6ms | 135,321 → 135,405 |   1.5µs → 3.3µs | `<genexpr>`                       | `./blib2to3/pgen2/tokenize.py:471 → 460` |

##### Native

|  Change |     Delta |            % |              Time |             Calls |              Mean | Function                                          | Location   |
| ------: | --------: | -----------: | ----------------: | ----------------: | ----------------: | ------------------------------------------------- | ---------- |
|   +2.9% | +665.32ms |       100.0% |   22.88s → 23.55s |               215 | 106.4ms → 109.5ms | `exec`                                            | `builtins` |
|  +73.5% | +254.05ms |  1.5% → 2.5% | 345.9ms → 599.9ms |   15,239 → 15,240 |   22.7µs → 39.4µs | `any`                                             | `builtins` |
|  +15.8% | +228.99ms |  6.3% → 7.1% |     1.45s → 1.68s |           121,647 |   11.9µs → 13.8µs | `next`                                            | `builtins` |
|  +28.1% |  +40.00ms |  0.6% → 0.8% | 142.4ms → 182.4ms | 216,213 → 216,172 |     0.7µs → 0.8µs | `getattr`                                         | `builtins` |
|   +9.6% |  +25.87ms |  1.2% → 1.3% | 268.8ms → 294.7ms |            12,289 |   21.9µs → 24.0µs | `<method 'extend' of 'list' objects>`             | `builtins` |
|   +5.8% |  +13.97ms |  1.0% → 1.1% | 239.1ms → 253.1ms |           59 → 54 |     4.1ms → 4.7ms | `compile`                                         | `builtins` |
|  +18.1% |  +11.58ms |         0.3% |   63.8ms → 75.4ms |           105,517 |     0.6µs → 0.7µs | `<method 'count' of 'str' objects>`               | `builtins` |
|   +4.4% |   +8.69ms |         0.9% | 198.8ms → 207.4ms |           407,805 |             0.5µs | `id`                                              | `builtins` |
|  +18.6% |   +6.53ms |         0.2% |   35.1ms → 41.6ms |     8,994 → 8,989 |     3.9µs → 4.6µs | `<method 'sub' of 're.Pattern' objects>`          | `builtins` |
|   +7.7% |   +4.41ms |         0.3% |   57.3ms → 61.7ms |           109,407 |     0.5µs → 0.6µs | `<method 'strip' of 'str' objects>`               | `builtins` |
|   +1.1% |   +4.19ms |  1.7% → 1.6% | 381.1ms → 385.3ms | 849,120 → 849,061 |     0.4µs → 0.5µs | `len`                                             | `builtins` |
|  +76.5% |   +4.14ms |        <0.1% |     5.4ms → 9.6ms |             8,632 |     0.6µs → 1.1µs | `<method 'lower' of 'str' objects>`               | `builtins` |
|  +26.4% |   +2.95ms | <0.1% → 0.1% |   11.2ms → 14.1ms |               125 |             0.1ms | `loads`                                           | `marshal`  |
|  +17.7% |   +2.92ms |         0.1% |   16.5ms → 19.4ms |            19,402 |     0.8µs → 1.0µs | `<method 'readline' of '_io.StringIO' objects>`   | `builtins` |
| +165.5% |   +2.43ms |        <0.1% |     1.5ms → 3.9ms |               127 |   11.6µs → 30.8µs | `<method 'read' of '_io.BufferedReader' objects>` | `builtins` |
|  +12.7% |   +2.10ms |         0.1% |   16.5ms → 18.6ms |            20,264 |     0.8µs → 0.9µs | `min`                                             | `builtins` |
|  +86.1% |   +2.06ms |        <0.1% |     2.4ms → 4.5ms |               726 |     3.3µs → 6.1µs | `stat`                                            | `posix`    |
| +144.4% |   +1.73ms |        <0.1% |     1.2ms → 2.9ms |               125 |    9.6µs → 23.5µs | `open_code`                                       | `io`       |
|  +10.7% |   +1.52ms |         0.1% |   14.1ms → 15.7ms |            24,569 |             0.6µs | `<method 'values' of 'dict' objects>`             | `builtins` |
|  +23.0% |   +1.40ms |        <0.1% |     6.1ms → 7.5ms |            10,510 |     0.6µs → 0.7µs | `<method 'isascii' of 'str' objects>`             | `builtins` |

##### Standard library

|  Change |    Delta |            % |              Time |           Calls |              Mean | Function                       | Location                                       |
| ------: | -------: | -----------: | ----------------: | --------------: | ----------------: | ------------------------------ | ---------------------------------------------- |
|   +5.7% | +13.65ms |  1.0% → 1.1% | 238.6ms → 252.3ms |               2 | 119.3ms → 126.1ms | `parse`                        | `/usr/lib/python3.11/ast.py:33`                |
|  +44.6% |  +9.25ms |         0.1% |   20.7ms → 30.0ms |             125 |             0.2ms | `SourceFileLoader.get_code`    | `<frozen importlib._bootstrap_external>:1007`  |
|   +4.2% |  +9.23ms |         1.0% | 219.4ms → 228.7ms |             164 |     1.3ms → 1.4ms | `_find_and_load`               | `<frozen importlib._bootstrap>:1167`           |
|   +4.2% |  +9.22ms |         1.0% | 219.4ms → 228.6ms |             164 |     1.3ms → 1.4ms | `_find_and_load_unlocked`      | `<frozen importlib._bootstrap>:1122`           |
|   +4.2% |  +9.16ms |         1.0% | 218.9ms → 228.1ms |             144 |     1.5ms → 1.6ms | `_load_unlocked`               | `<frozen importlib._bootstrap>:666`            |
|   +4.2% |  +9.14ms |         1.0% | 218.8ms → 228.0ms |             125 |             1.8ms | `SourceFileLoader.exec_module` | `<frozen importlib._bootstrap_external>:934`   |
|   +4.1% |  +8.94ms |         1.0% | 218.5ms → 227.4ms |             332 |             0.7ms | `_call_with_frames_removed`    | `<frozen importlib._bootstrap>:233`            |
|  +13.0% |  +8.24ms |         0.3% |   63.4ms → 71.6ms | 38,136 → 38,154 |     1.7µs → 1.9µs | `Sentinel.__hash__`            | `/usr/lib/python3.11/enum.py:1229`             |
|  +81.2% |  +5.17ms |        <0.1% |    6.4ms → 11.5ms |             356 |   17.9µs → 32.4µs | `split`                        | `/usr/lib/python3.11/re/__init__.py:198`       |
| +141.2% |  +4.88ms |        <0.1% |     3.5ms → 8.3ms |             125 |    27.6µs → 0.1ms | `SourceFileLoader.get_data`    | `<frozen importlib._bootstrap_external>:1127`  |
|  +49.1% |  +3.90ms | <0.1% → 0.1% |    7.9ms → 11.9ms |             663 |   12.0µs → 17.9µs | `search`                       | `/usr/lib/python3.11/re/__init__.py:173`       |
|  +41.5% |  +3.68ms | <0.1% → 0.1% |    8.9ms → 12.5ms |           8,982 |     1.0µs → 1.4µs | `_subx`                        | `/usr/lib/python3.11/re/__init__.py:315`       |
|  +27.4% |  +3.26ms |         0.1% |   11.9ms → 15.1ms |             125 |             0.1ms | `_compile_bytecode`            | `<frozen importlib._bootstrap_external>:727`   |
|   +7.0% |  +2.96ms |         0.2% |   42.4ms → 45.3ms |          78,274 |     0.5µs → 0.6µs | `Logger.isEnabledFor`          | `/usr/lib/python3.11/logging/__init__.py:1734` |
|  +10.5% |  +2.67ms |         0.1% |   25.4ms → 28.1ms |             160 |             0.2ms | `_find_spec`                   | `<frozen importlib._bootstrap>:1056`           |
|  +12.0% |  +2.42ms |         0.1% |   20.1ms → 22.5ms |             147 |     0.1ms → 0.2ms | `find_spec`                    | `<frozen importlib._bootstrap_external>:1496`  |
|  +17.4% |  +2.40ms |         0.1% |   13.8ms → 16.2ms |              21 |     0.7ms → 0.8ms | `wrap`                         | `/usr/lib/python3.11/dataclasses.py:1209`      |
|  +17.4% |  +2.38ms |         0.1% |   13.7ms → 16.1ms |              21 |     0.7ms → 0.8ms | `_process_class`               | `/usr/lib/python3.11/dataclasses.py:884`       |
|  +11.9% |  +2.36ms |         0.1% |   19.9ms → 22.3ms |             147 |     0.1ms → 0.2ms | `_get_spec`                    | `<frozen importlib._bootstrap_external>:1464`  |
|  +69.9% |  +2.02ms |        <0.1% |     2.9ms → 4.9ms |             695 |     4.1µs → 7.0µs | `_path_stat`                   | `<frozen importlib._bootstrap_external>:140`   |

#### Improvements

Functions with the largest decrease in time spent within the function and its callees, counting recursive calls once. Categories account for at least 1.0% of self time on the base or the current side.

| Change |     Delta |             % |              Time |                 Calls |              Mean | Function                              | Location                              |
| -----: | --------: | ------------: | ----------------: | --------------------: | ----------------: | ------------------------------------- | ------------------------------------- |
|  -9.9% | -510.16ms | 22.5% → 19.7% |     5.14s → 4.63s |                78,271 |             0.1ms | `Parser.addtoken`                     | `./blib2to3/pgen2/parse.py:242 → 230` |
| -10.3% | -475.78ms | 20.2% → 17.6% |     4.63s → 4.15s |                78,271 |             0.1ms | `Parser._addtoken`                    | `./blib2to3/pgen2/parse.py:290 → 278` |
|  -5.7% | -416.47ms | 31.8% → 29.1% |     7.27s → 6.86s |                     3 |     2.42s → 2.29s | `Driver.parse_tokens`                 | `./blib2to3/pgen2/driver.py:114`      |
|  -5.7% | -415.02ms | 31.8% → 29.1% |     7.27s → 6.86s |                     3 |     2.42s → 2.29s | `Driver.parse_string`                 | `./blib2to3/pgen2/driver.py:198`      |
|  -5.7% | -414.37ms | 31.8% → 29.1% |     7.27s → 6.86s |                     3 |     2.42s → 2.29s | `lib2to3_parse`                       | `./black/parsing.py:55`               |
| -15.5% | -347.75ms |   9.8% → 8.0% |     2.24s → 1.89s |               352,370 |     6.3µs → 5.4µs | `Parser.pop`                          | `./blib2to3/pgen2/parse.py:398 → 386` |
| -14.1% | -195.65ms |   6.1% → 5.1% |     1.39s → 1.19s |               430,641 |     3.2µs → 2.8µs | `convert`                             | `./blib2to3/pytree.py:486 → 475`      |
| -57.6% | -160.81ms |   1.2% → 0.5% | 279.1ms → 118.3ms |                45,774 |     6.1µs → 2.6µs | `Node.__init__`                       | `./blib2to3/pytree.py:248 → 237`      |
| -36.3% |  -67.78ms |   0.8% → 0.5% | 187.0ms → 119.2ms |                 6,489 |   28.8µs → 18.4µs | `LineGenerator.visit_INDENT`          | `./black/linegen.py:179`              |
| -37.9% |  -58.72ms |   0.7% → 0.4% |  155.1ms → 96.4ms |                23,825 |     6.5µs → 4.0µs | `Line.__init__`                       | `<string>:2`                          |
| -26.0% |  -55.44ms |   0.9% → 0.7% | 213.1ms → 157.7ms |                34,665 |     6.1µs → 4.5µs | `LineGenerator.line`                  | `./black/linegen.py:109`              |
|  -4.9% |  -53.99ms |   4.8% → 4.4% |     1.09s → 1.04s |                     3 | 363.7ms → 345.7ms | `convert_one_fmt_off_pair`            | `./black/comments.py:177`             |
|  -4.9% |  -53.99ms |   4.8% → 4.4% |     1.09s → 1.04s |                     3 | 363.7ms → 345.7ms | `normalize_fmt_off`                   | `./black/comments.py:168`             |
| -69.3% |  -48.53ms |   0.3% → 0.1% |   70.1ms → 21.5ms |                    33 |     2.1ms → 0.7ms | `LineGenerator.visit_test`            | `./black/linegen.py:160`              |
|  -7.0% |  -45.30ms |   2.8% → 2.5% | 645.0ms → 599.7ms |               352,367 |     1.8µs → 1.7µs | `Parser.push`                         | `./blib2to3/pgen2/parse.py:386 → 374` |
|  -4.8% |  -40.89ms |   3.8% → 3.5% | 858.7ms → 817.8ms |                91,763 |     9.4µs → 8.9µs | `normalize_trailing_prefix`           | `./black/comments.py:127`             |
|  -4.6% |  -40.34ms |   3.8% → 3.6% | 876.6ms → 836.2ms |               728,522 |     1.2µs → 1.1µs | `Node.leaves`                         | `./blib2to3/pytree.py:221 → 210`      |
|  -5.4% |  -35.25ms |   2.9% → 2.6% | 658.6ms → 623.3ms |                78,271 |     8.4µs → 8.0µs | `Parser.shift`                        | `./blib2to3/pgen2/parse.py:373 → 361` |
| -11.7% |  -34.53ms |   1.3% → 1.1% | 293.9ms → 259.3ms |               147,879 |     2.0µs → 1.8µs | `__new__`                             | `./blib2to3/pytree.py:81 → 70`        |
|  -4.5% |  -22.92ms |   2.2% → 2.1% | 506.9ms → 484.0ms | 1,013,778 → 1,013,780 |             0.5µs | `<method 'append' of 'list' objects>` | `builtins`                            |

##### Ours

| Change |     Delta |             % |              Time |     Calls |              Mean | Function                     | Location                              |
| -----: | --------: | ------------: | ----------------: | --------: | ----------------: | ---------------------------- | ------------------------------------- |
|  -9.9% | -510.16ms | 22.5% → 19.7% |     5.14s → 4.63s |    78,271 |             0.1ms | `Parser.addtoken`            | `./blib2to3/pgen2/parse.py:242 → 230` |
| -10.3% | -475.78ms | 20.2% → 17.6% |     4.63s → 4.15s |    78,271 |             0.1ms | `Parser._addtoken`           | `./blib2to3/pgen2/parse.py:290 → 278` |
|  -5.7% | -416.47ms | 31.8% → 29.1% |     7.27s → 6.86s |         3 |     2.42s → 2.29s | `Driver.parse_tokens`        | `./blib2to3/pgen2/driver.py:114`      |
|  -5.7% | -415.02ms | 31.8% → 29.1% |     7.27s → 6.86s |         3 |     2.42s → 2.29s | `Driver.parse_string`        | `./blib2to3/pgen2/driver.py:198`      |
|  -5.7% | -414.37ms | 31.8% → 29.1% |     7.27s → 6.86s |         3 |     2.42s → 2.29s | `lib2to3_parse`              | `./black/parsing.py:55`               |
| -15.5% | -347.75ms |   9.8% → 8.0% |     2.24s → 1.89s |   352,370 |     6.3µs → 5.4µs | `Parser.pop`                 | `./blib2to3/pgen2/parse.py:398 → 386` |
| -14.1% | -195.65ms |   6.1% → 5.1% |     1.39s → 1.19s |   430,641 |     3.2µs → 2.8µs | `convert`                    | `./blib2to3/pytree.py:486 → 475`      |
| -57.6% | -160.81ms |   1.2% → 0.5% | 279.1ms → 118.3ms |    45,774 |     6.1µs → 2.6µs | `Node.__init__`              | `./blib2to3/pytree.py:248 → 237`      |
| -36.3% |  -67.78ms |   0.8% → 0.5% | 187.0ms → 119.2ms |     6,489 |   28.8µs → 18.4µs | `LineGenerator.visit_INDENT` | `./black/linegen.py:179`              |
| -37.9% |  -58.72ms |   0.7% → 0.4% |  155.1ms → 96.4ms |    23,825 |     6.5µs → 4.0µs | `Line.__init__`              | `<string>:2`                          |
| -26.0% |  -55.44ms |   0.9% → 0.7% | 213.1ms → 157.7ms |    34,665 |     6.1µs → 4.5µs | `LineGenerator.line`         | `./black/linegen.py:109`              |
|  -4.9% |  -53.99ms |   4.8% → 4.4% |     1.09s → 1.04s |         3 | 363.7ms → 345.7ms | `convert_one_fmt_off_pair`   | `./black/comments.py:177`             |
|  -4.9% |  -53.99ms |   4.8% → 4.4% |     1.09s → 1.04s |         3 | 363.7ms → 345.7ms | `normalize_fmt_off`          | `./black/comments.py:168`             |
| -69.3% |  -48.53ms |   0.3% → 0.1% |   70.1ms → 21.5ms |        33 |     2.1ms → 0.7ms | `LineGenerator.visit_test`   | `./black/linegen.py:160`              |
|  -7.0% |  -45.30ms |   2.8% → 2.5% | 645.0ms → 599.7ms |   352,367 |     1.8µs → 1.7µs | `Parser.push`                | `./blib2to3/pgen2/parse.py:386 → 374` |
|  -4.8% |  -40.89ms |   3.8% → 3.5% | 858.7ms → 817.8ms |    91,763 |     9.4µs → 8.9µs | `normalize_trailing_prefix`  | `./black/comments.py:127`             |
|  -4.6% |  -40.34ms |   3.8% → 3.6% | 876.6ms → 836.2ms |   728,522 |     1.2µs → 1.1µs | `Node.leaves`                | `./blib2to3/pytree.py:221 → 210`      |
|  -5.4% |  -35.25ms |   2.9% → 2.6% | 658.6ms → 623.3ms |    78,271 |     8.4µs → 8.0µs | `Parser.shift`               | `./blib2to3/pgen2/parse.py:373 → 361` |
| -11.7% |  -34.53ms |   1.3% → 1.1% | 293.9ms → 259.3ms |   147,879 |     2.0µs → 1.8µs | `__new__`                    | `./blib2to3/pytree.py:81 → 70`        |
|  -1.6% |  -18.50ms |   5.0% → 4.8% |     1.16s → 1.14s | 1,065,663 |             1.1µs | `Node.pre_order`             | `./blib2to3/pytree.py:314 → 303`      |

##### Native

| Change |    Delta |             % |              Time |                 Calls |          Mean | Function                                               | Location   |
| -----: | -------: | ------------: | ----------------: | --------------------: | ------------: | ------------------------------------------------------ | ---------- |
|  -4.5% | -22.92ms |   2.2% → 2.1% | 506.9ms → 484.0ms | 1,013,778 → 1,013,780 |         0.5µs | `<method 'append' of 'list' objects>`                  | `builtins` |
|  -5.9% | -11.54ms |   0.9% → 0.8% | 197.2ms → 185.7ms |               404,388 |         0.5µs | `<method 'pop' of 'list' objects>`                     | `builtins` |
|  -7.9% |  -9.26ms |          0.5% | 116.6ms → 107.3ms |     148,079 → 148,080 | 0.8µs → 0.7µs | `<built-in method __new__ of type object at 0x942fc8>` | `builtins` |
|  -5.1% |  -8.61ms |          0.7% | 168.1ms → 159.5ms |                83,133 | 2.0µs → 1.9µs | `<method 'match' of 're.Pattern' objects>`             | `builtins` |
|  -9.6% |  -6.71ms |          0.3% |   69.6ms → 62.9ms |                    23 | 3.0ms → 2.7ms | `__import__`                                           | `builtins` |
| -16.0% |  -6.17ms |   0.2% → 0.1% |   38.5ms → 32.3ms |                72,627 | 0.5µs → 0.4µs | `<method 'span' of 're.Match' objects>`                | `builtins` |
|  -9.6% |  -3.92ms |          0.2% |   40.7ms → 36.8ms |                45,951 | 0.9µs → 0.8µs | `<method 'add' of 'set' objects>`                      | `builtins` |
|  -5.1% |  -3.67ms |          0.3% |   72.5ms → 68.9ms |     140,529 → 140,056 |         0.5µs | `<method 'startswith' of 'str' objects>`               | `builtins` |
| -85.0% |  -2.54ms |         <0.1% |     3.0ms → 0.4ms |                   678 | 4.4µs → 0.7µs | `<method 'end' of 're.Match' objects>`                 | `builtins` |
|  -4.0% |  -2.35ms |   0.3% → 0.2% |   58.6ms → 56.3ms |                   366 |         0.2ms | `__build_class__`                                      | `builtins` |
|  -4.3% |  -2.24ms |          0.2% |   51.8ms → 49.6ms |       89,731 → 89,386 |         0.6µs | `<method 'endswith' of 'str' objects>`                 | `builtins` |
|  -0.5% |  -1.84ms |          1.6% | 369.6ms → 367.7ms |     758,543 → 757,297 |         0.5µs | `isinstance`                                           | `builtins` |
|    ~0% |  -1.20ms | 14.6% → 14.2% |             3.33s |         6,787 → 6,782 |         0.5ms | `<method 'join' of 'str' objects>`                     | `builtins` |
| -14.2% |  -1.04ms |         <0.1% |     7.4ms → 6.3ms |                10,957 | 0.7µs → 0.6µs | `<method 'items' of 'dict' objects>`                   | `builtins` |
|  -1.0% |  -0.86ms |          0.4% |   85.0ms → 84.1ms |               165,303 |         0.5µs | `<method 'get' of 'dict' objects>`                     | `builtins` |
| -47.0% |  -0.63ms |         <0.1% |     1.3ms → 0.7ms |                 1,284 | 1.0µs → 0.6µs | `<method 'groups' of 're.Match' objects>`              | `builtins` |
| -47.5% |  -0.57ms |         <0.1% |     1.2ms → 0.6ms |                 1,407 | 0.9µs → 0.5µs | `ord`                                                  | `builtins` |
| -22.8% |  -0.41ms |         <0.1% |     1.8ms → 1.4ms |         1,412 → 1,374 | 1.3µs → 1.0µs | `hasattr`                                              | `builtins` |
|  -9.3% |  -0.21ms |         <0.1% |     2.3ms → 2.0ms |                     6 | 0.4ms → 0.3ms | `create_dynamic`                                       | `_imp`     |
|  -1.2% |  -0.18ms |          0.1% |   15.4ms → 15.3ms |                24,389 |         0.6µs | `from_iterable`                                        | `builtins` |

##### Standard library

| Change |    Delta |            % |              Time |         Calls |            Mean | Function                           | Location                                       |
| -----: | -------: | -----------: | ----------------: | ------------: | --------------: | ---------------------------------- | ---------------------------------------------- |
| -32.3% | -15.97ms |  0.2% → 0.1% |   49.4ms → 33.5ms |        78,353 |   0.6µs → 0.4µs | `cast`                             | `/usr/lib/python3.11/typing.py:2214`           |
| -68.7% | -12.36ms | 0.1% → <0.1% |    18.0ms → 5.6ms |         1,283 |  14.0µs → 4.4µs | `match`                            | `/usr/lib/python3.11/re/__init__.py:163`       |
| -11.1% | -10.53ms |         0.4% |   94.8ms → 84.3ms |            60 |   1.6ms → 1.4ms | `compile`                          | `/usr/lib/python3.11/re/_compiler.py:738`      |
| -10.6% |  -9.94ms |         0.4% |   94.0ms → 84.1ms |            57 |   1.6ms → 1.5ms | `compile`                          | `/usr/lib/python3.11/re/__init__.py:225`       |
|  -7.9% |  -8.86ms |  0.5% → 0.4% | 112.5ms → 103.7ms | 2,370 → 2,365 | 47.5µs → 43.8µs | `_compile`                         | `/usr/lib/python3.11/re/__init__.py:272`       |
| -12.1% |  -7.90ms |  0.3% → 0.2% |   65.3ms → 57.4ms |            45 |   1.5ms → 1.3ms | `_handle_fromlist`                 | `<frozen importlib._bootstrap>:1209`           |
| -12.0% |  -7.46ms |  0.3% → 0.2% |   62.1ms → 54.6ms |           361 |           0.2ms | `_parse_sub`                       | `/usr/lib/python3.11/re/_parser.py:447`        |
| -12.1% |  -7.45ms |  0.3% → 0.2% |   61.5ms → 54.0ms |           616 |           0.1ms | `_parse`                           | `/usr/lib/python3.11/re/_parser.py:507`        |
| -11.8% |  -7.42ms |  0.3% → 0.2% |   62.9ms → 55.5ms |            60 |   1.0ms → 0.9ms | `parse`                            | `/usr/lib/python3.11/re/_parser.py:970`        |
|  -5.4% |  -7.31ms |  0.6% → 0.5% | 134.6ms → 127.3ms |        78,274 |   1.7µs → 1.6µs | `Logger.debug`                     | `/usr/lib/python3.11/logging/__init__.py:1467` |
| -26.8% |  -6.67ms |         0.1% |   24.9ms → 18.3ms | 4,053 → 3,755 |   6.2µs → 4.9µs | `inner`                            | `/usr/lib/python3.11/typing.py:338`            |
| -40.0% |  -5.02ms | 0.1% → <0.1% |    12.5ms → 7.5ms |             1 |  12.5ms → 7.5ms | `<module>`                         | `/usr/lib/python3.11/logging/__init__.py:1`    |
| -10.2% |  -3.15ms |         0.1% |   30.9ms → 27.8ms |            60 |           0.5ms | `_code`                            | `/usr/lib/python3.11/re/_compiler.py:571`      |
| -10.9% |  -2.99ms |         0.1% |   27.4ms → 24.4ms |           962 | 28.5µs → 25.4µs | `_compile`                         | `/usr/lib/python3.11/re/_compiler.py:37`       |
| -61.1% |  -2.88ms |        <0.1% |     4.7ms → 1.8ms |      113 → 42 | 41.7µs → 43.7µs | `_SpecialGenericAlias.copy_with`   | `/usr/lib/python3.11/typing.py:1540`           |
| -17.7% |  -2.65ms |         0.1% |   15.0ms → 12.4ms |         8,375 |   1.8µs → 1.5µs | `Tokenizer.get`                    | `/usr/lib/python3.11/re/_parser.py:252`        |
| -27.5% |  -2.65ms |        <0.1% |     9.6ms → 7.0ms |     234 → 163 | 41.1µs → 42.8µs | `_GenericAlias.__init__`           | `/usr/lib/python3.11/typing.py:1333`           |
| -48.6% |  -2.60ms |        <0.1% |     5.3ms → 2.8ms |       87 → 41 |           0.1ms | `_SpecialGenericAlias.__getitem__` | `/usr/lib/python3.11/typing.py:1531`           |
| -59.2% |  -2.44ms |        <0.1% |     4.1ms → 1.7ms |             1 |   4.1ms → 1.7ms | `__init_subclass__`                | `/usr/lib/python3.11/string.py:69`             |
| -97.7% |  -2.18ms |        <0.1% |     2.2ms → 0.1ms |        26 → 1 |           0.1ms | `_TupleType.__getitem__`           | `/usr/lib/python3.11/typing.py:1615`           |

#### Callers

Callers with the largest change in contribution to each function's total time. Inlining can make caller attribution imprecise.

##### `LineGenerator.visit_default` (`./black/nodes.py:176`)

| Change |     Delta |      % |          Time |   Calls | Caller                        | Location                 |
| -----: | --------: | -----: | ------------: | ------: | ----------------------------- | ------------------------ |
| +12.5% | +856.92ms | 100.0% | 6.87s → 7.73s | 170,201 | `LineGenerator.visit_default` | `./black/linegen.py:134` |

##### `LineGenerator.visit_default` (`./black/linegen.py:134`)

|  Change |     Delta |             % |             Time |   Calls | Caller                            | Location                     |
| ------: | --------: | ------------: | ---------------: | ------: | --------------------------------- | ---------------------------- |
|  +12.4% | +855.86ms |        100.0% |    6.89s → 7.74s | 116,687 | `LineGenerator.visit`             | `./black/nodes.py:163 → 152` |
|  +12.7% | +833.13ms | 95.4% → 95.6% |    6.57s → 7.40s |  30,966 | `LineGenerator.visit_suite`       | `./black/linegen.py:288`     |
|  +15.2% | +633.30ms | 60.5% → 62.0% |    4.17s → 4.80s |   6,903 | `LineGenerator.visit_simple_stmt` | `./black/linegen.py:295`     |
|  +22.5% | +497.91ms | 32.2% → 35.1% |    2.22s → 2.71s |   6,534 | `LineGenerator.visit_power`       | `./black/linegen.py:341`     |
| +156.2% | +104.31ms |   1.0% → 2.2% | 66.8ms → 171.1ms |     366 | `LineGenerator.visit_factor`      | `./black/linegen.py:379`     |

##### `LineGenerator.visit` (`./black/nodes.py:152`)

| Change |     Delta |             % |            Time |   Calls | Caller                           | Location                          |
| -----: | --------: | ------------: | --------------: | ------: | -------------------------------- | --------------------------------- |
| +12.5% | +855.62ms | 99.3% → 99.4% |   6.86s → 7.72s | 151,865 | `LineGenerator.visit_default`    | `./black/nodes.py:187 → 176`      |
| +12.4% | +853.99ms |        100.0% |   6.91s → 7.76s |  10,764 | `_format_str_once`               | `./black/__init__.py:1236 → 1215` |
| +12.7% | +825.68ms | 94.1% → 94.4% |   6.50s → 7.32s |  13,746 | `LineGenerator.visit_funcdef`    | `./black/linegen.py:254`          |
| +12.4% | +824.20ms | 96.1% → 96.2% |   6.64s → 7.46s |  41,331 | `LineGenerator.visit_stmt`       | `./black/linegen.py:199`          |
|  -1.6% |   -0.77ms |   0.7% → 0.6% | 49.3ms → 48.6ms |      99 | `LineGenerator.visit_decorators` | `./black/linegen.py:335`          |

##### `LineGenerator.visit_stmt` (`./black/linegen.py:199`)

| Change |     Delta |      % |          Time |  Calls | Caller                | Location                     |
| -----: | --------: | -----: | ------------: | -----: | --------------------- | ---------------------------- |
| +12.4% | +834.57ms | 100.0% | 6.71s → 7.54s | 26,757 | `LineGenerator.visit` | `./black/nodes.py:163 → 152` |

##### `LineGenerator.visit_suite` (`./black/linegen.py:288`)

| Change |     Delta |      % |          Time |  Calls | Caller                | Location                     |
| -----: | --------: | -----: | ------------: | -----: | --------------------- | ---------------------------- |
| +12.7% | +834.13ms | 100.0% | 6.58s → 7.42s | 30,966 | `LineGenerator.visit` | `./black/nodes.py:163 → 152` |

##### `LineGenerator.visit_funcdef` (`./black/linegen.py:254`)

| Change |     Delta |      % |          Time |  Calls | Caller                | Location                     |
| -----: | --------: | -----: | ------------: | -----: | --------------------- | ---------------------------- |
| +12.8% | +831.40ms | 100.0% | 6.52s → 7.35s | 10,968 | `LineGenerator.visit` | `./black/nodes.py:163 → 152` |

##### `exec` (`builtins`)

| Change |   Delta |     % |              Time | Calls | Caller                      | Location                                 |
| -----: | ------: | ----: | ----------------: | ----: | --------------------------- | ---------------------------------------- |
|  +4.1% | +8.94ms |  1.0% | 218.4ms → 227.4ms |   125 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233`      |
| +23.2% | +1.13ms | <0.1% |     4.9ms → 6.0ms |    87 | `_create_fn`                | `/usr/lib/python3.11/dataclasses.py:413` |
| +11.8% | +0.31ms | <0.1% |     2.7ms → 3.0ms |     2 | `exec_module`               | `<frozen importlib._bootstrap>:977`      |

##### `<module>` (`/venv/bin/black:1`)

| Change |     Delta |      % |            Time | Calls | Caller | Location   |
| -----: | --------: | -----: | --------------: | ----: | ------ | ---------- |
|  +2.9% | +665.32ms | 100.0% | 22.88s → 23.55s |     1 | `exec` | `builtins` |

##### `reformat_one` (`./black/__init__.py:865`)

| Change |     Delta |      % |            Time | Calls | Caller | Location                        |
| -----: | --------: | -----: | --------------: | ----: | ------ | ------------------------------- |
|  +2.9% | +660.43ms | 100.0% | 22.65s → 23.31s |     1 | `main` | `./black/__init__.py:244 → 240` |

##### `format_file_in_place` (`./black/__init__.py:922`)

| Change |     Delta |      % |            Time | Calls | Caller         | Location                        |
| -----: | --------: | -----: | --------------: | ----: | -------------- | ------------------------------- |
|  +2.9% | +659.73ms | 100.0% | 22.65s → 23.31s |     1 | `reformat_one` | `./black/__init__.py:860 → 865` |

##### `format_file_contents` (`./black/__init__.py:1059`)

| Change |     Delta |      % |            Time | Calls | Caller                 | Location                        |
| -----: | --------: | -----: | --------------: | ----: | ---------------------- | ------------------------------- |
|  +2.9% | +659.09ms | 100.0% | 22.65s → 23.31s |     1 | `format_file_in_place` | `./black/__init__.py:917 → 922` |

##### `main` (`./black/__init__.py:240`)

| Change |     Delta |      % |            Time | Calls | Caller     | Location                                                    |
| -----: | --------: | -----: | --------------: | ----: | ---------- | ----------------------------------------------------------- |
|  +2.9% | +657.88ms | 100.0% | 22.66s → 23.32s |     1 | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`)

| Change |     Delta |      % |            Time | Calls | Caller           | Location                                               |
| -----: | --------: | -----: | --------------: | ----: | ---------------- | ------------------------------------------------------ |
|  +2.9% | +657.86ms | 100.0% | 22.66s → 23.32s |     1 | `Context.invoke` | `/venv/lib/python3.11/site-packages/click/core.py:861` |

##### `Context.invoke` (`/venv/lib/python3.11/site-packages/click/core.py:861`)

| Change |     Delta |      % |            Time | Calls | Caller           | Location                                                |
| -----: | --------: | -----: | --------------: | ----: | ---------------- | ------------------------------------------------------- |
|  +2.9% | +657.86ms | 100.0% | 22.66s → 23.32s |     1 | `Command.invoke` | `/venv/lib/python3.11/site-packages/click/core.py:1400` |

##### `Command.invoke` (`/venv/lib/python3.11/site-packages/click/core.py:1400`)

| Change |     Delta |      % |            Time | Calls | Caller         | Location                                                |
| -----: | --------: | -----: | --------------: | ----: | -------------- | ------------------------------------------------------- |
|  +2.9% | +657.85ms | 100.0% | 22.66s → 23.32s |     1 | `Command.main` | `/venv/lib/python3.11/site-packages/click/core.py:1483` |

##### `patched_main` (`./black/__init__.py:1580`)

| Change |     Delta |      % |            Time | Calls | Caller     | Location            |
| -----: | --------: | -----: | --------------: | ----: | ---------- | ------------------- |
|  +2.9% | +656.06ms | 100.0% | 22.67s → 23.32s |     1 | `<module>` | `/venv/bin/black:1` |

##### `Command.__call__` (`/venv/lib/python3.11/site-packages/click/core.py:1651`)

| Change |     Delta |      % |            Time | Calls | Caller         | Location                          |
| -----: | --------: | -----: | --------------: | ----: | -------------- | --------------------------------- |
|  +2.9% | +656.05ms | 100.0% | 22.67s → 23.32s |     1 | `patched_main` | `./black/__init__.py:1594 → 1580` |

##### `Command.main` (`/venv/lib/python3.11/site-packages/click/core.py:1483`)

| Change |     Delta |      % |            Time | Calls | Caller             | Location                                                |
| -----: | --------: | -----: | --------------: | ----: | ------------------ | ------------------------------------------------------- |
|  +2.9% | +656.05ms | 100.0% | 22.67s → 23.32s |     1 | `Command.__call__` | `/venv/lib/python3.11/site-packages/click/core.py:1651` |

##### `LineGenerator.visit_simple_stmt` (`./black/linegen.py:295`)

| Change |     Delta |      % |          Time | Calls | Caller                | Location                     |
| -----: | --------: | -----: | ------------: | ----: | --------------------- | ---------------------------- |
| +15.3% | +653.15ms | 100.0% | 4.26s → 4.92s | 8,622 | `LineGenerator.visit` | `./black/nodes.py:163 → 152` |

##### `_format_str_once` (`./black/__init__.py:1215`)

| Change |     Delta |             % |            Time | Calls | Caller          | Location                          |
| -----: | --------: | ------------: | --------------: | ----: | --------------- | --------------------------------- |
|  +2.6% | +345.51ms | 70.4% → 69.8% | 13.42s → 13.76s |     2 | `format_str`    | `./black/__init__.py:1189 → 1168` |
|  +5.3% | +298.86ms | 29.6% → 30.2% |   5.65s → 5.95s |     1 | `assert_stable` | `./black/__init__.py:1557 → 1543` |

##### `LineGenerator.visit_power` (`./black/linegen.py:341`)

| Change |     Delta |      % |          Time | Calls | Caller                | Location                     |
| -----: | --------: | -----: | ------------: | ----: | --------------------- | ---------------------------- |
| +22.4% | +505.55ms | 100.0% | 2.26s → 2.76s | 6,534 | `LineGenerator.visit` | `./black/nodes.py:163 → 152` |

##### `Line.append` (`./black/lines.py:52`)

| Change |     Delta |             % |            Time |  Calls | Caller                        | Location                         |
| -----: | --------: | ------------: | --------------: | -----: | ----------------------------- | -------------------------------- |
| +13.5% | +338.62ms | 94.4% → 94.7% |   2.51s → 2.85s | 78,425 | `LineGenerator.visit_default` | `./black/linegen.py:134`         |
| +31.6% |  +10.38ms |   1.2% → 1.4% | 32.8ms → 43.2ms |  8,310 | `hug_power_op`                | `./black/trans.py:85 → 81`       |
|  -7.7% |   -2.87ms |   1.4% → 1.1% | 37.3ms → 34.4ms |  2,226 | `Line.append_safe`            | `./black/lines.py:104 → 93`      |
|  +1.6% |   +1.27ms |   2.9% → 2.6% | 78.0ms → 79.3ms |  7,037 | `bracket_split_build_line`    | `./black/linegen.py:1082 → 1123` |
| +11.5% |   +0.10ms |         <0.1% |   0.9ms → 1.0ms |     31 | `_safe_add_trailing_comma`    | `./black/linegen.py:1188 → 1204` |

##### `format_str` (`./black/__init__.py:1168`)

| Change |     Delta |      % |            Time | Calls | Caller                 | Location                          |
| -----: | --------: | -----: | --------------: | ----: | ---------------------- | --------------------------------- |
|  +2.6% | +346.91ms | 100.0% | 13.42s → 13.77s |     1 | `format_file_contents` | `./black/__init__.py:1054 → 1059` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1042`)

| Change |     Delta |      % |          Time | Calls | Caller                 | Location                          |
| -----: | --------: | -----: | ------------: | ----: | ---------------------- | --------------------------------- |
|  +3.4% | +312.17ms | 100.0% | 9.23s → 9.54s |     1 | `format_file_contents` | `./black/__init__.py:1054 → 1059` |

##### `assert_stable` (`./black/__init__.py:1543`)

| Change |     Delta |      % |          Time | Calls | Caller                            | Location                          |
| -----: | --------: | -----: | ------------: | ----: | --------------------------------- | --------------------------------- |
|  +5.3% | +298.73ms | 100.0% | 5.65s → 5.95s |     1 | `check_stability_and_equivalence` | `./black/__init__.py:1037 → 1042` |

##### `<genexpr>` (`./blib2to3/pgen2/tokenize.py:460`)

|  Change |     Delta |      % |              Time |             Calls | Caller             | Location                                 |
| ------: | --------: | -----: | ----------------: | ----------------: | ------------------ | ---------------------------------------- |
| +122.2% | +247.22ms | 100.0% | 202.3ms → 449.5ms | 135,318 → 135,402 | `any`              | `builtins`                               |
|  +18.7% |   +0.62µs |  <0.1% |     3.3µs → 4.0µs |                 3 | `is_fstring_start` | `./blib2to3/pgen2/tokenize.py:470 → 459` |

##### `any` (`builtins`)

| Change |     Delta |             % |              Time | Calls | Caller                       | Location                                 |
| -----: | --------: | ------------: | ----------------: | ----: | ---------------------------- | ---------------------------------------- |
| +90.0% | +245.95ms | 79.1% → 86.6% | 273.4ms → 519.4ms | 3,303 | `is_fstring_start`           | `./blib2to3/pgen2/tokenize.py:470 → 459` |
| +74.4% |   +6.76ms |          2.6% |    9.1ms → 15.8ms | 2,016 | `_contains_fmt_skip_comment` | `./black/comments.py:393`                |
|  +6.5% |   +2.26ms |  10.0% → 6.1% |   34.5ms → 36.8ms | 8,226 | `get_features_used`          | `./black/__init__.py:1307 → 1286`        |
|  -9.1% |   -1.01ms |   3.2% → 1.7% |   11.1ms → 10.1ms | 1,239 | `Line.is_complex_subscript`  | `./black/lines.py:441 → 430`             |
|    new |   +0.10ms |  0.0% → <0.1% |       0ms → 0.1ms | 0 → 6 | `_ensure_trailing_comma`     | `./black/linegen.py:1082`                |

##### `next` (`builtins`)

| Change |     Delta |             % |              Time |  Calls | Caller                                   | Location                        |
| -----: | --------: | ------------: | ----------------: | -----: | ---------------------------------------- | ------------------------------- |
| +13.8% | +182.40ms | 91.3% → 89.7% |     1.32s → 1.51s | 85,169 | `TokenProxy.__next__`                    | `./blib2to3/pgen2/driver.py:80` |
| +40.1% |  +43.39ms |   7.5% → 9.0% | 108.1ms → 151.5ms | 10,179 | `_hugging_power_ops_line_to_string`      | `./black/linegen.py:590`        |
| +33.3% |   +4.30ms |   0.9% → 1.0% |   12.9ms → 17.2ms | 24,389 | `Line.__str__`                           | `./black/lines.py:490 → 479`    |
| -27.8% |   -1.22ms |   0.3% → 0.2% |     4.4ms → 3.2ms |  1,516 | `Line.contains_unsplittable_type_ignore` | `./black/lines.py:312 → 301`    |
| +20.3% |   +0.14ms |         <0.1% |     0.7ms → 0.8ms |    330 | `get_leaves_inside_matching_brackets`    | `./black/brackets.py:356`       |

##### `getattr` (`builtins`)

| Change |    Delta |             % |              Time |     Calls | Caller                | Location                              |
| -----: | -------: | ------------: | ----------------: | --------: | --------------------- | ------------------------------------- |
| +37.8% | +37.98ms | 70.6% → 76.0% | 100.6ms → 138.6ms |   137,531 | `LineGenerator.visit` | `./black/nodes.py:163 → 152`          |
|  +4.4% |  +1.74ms | 27.6% → 22.5% |   39.3ms → 41.0ms |    74,728 | `_stringify_ast`      | `./black/parsing.py:174 → 182`        |
|  +9.1% |  +0.06ms |   0.5% → 0.4% |     0.7ms → 0.8ms |       838 | `_init_module_attrs`  | `<frozen importlib._bootstrap>:493`   |
| +58.3% |  +0.05ms |          0.1% |             0.1ms | 175 → 133 | `_collect_parameters` | `/usr/lib/python3.11/typing.py:245`   |
| +15.2% | +42.89µs |          0.2% |             0.3ms |       553 | `update_wrapper`      | `/usr/lib/python3.11/functools.py:35` |

##### `<method 'extend' of 'list' objects>` (`builtins`)

| Change |    Delta |             % |              Time |  Calls | Caller                | Location                                      |
| -----: | -------: | ------------: | ----------------: | -----: | --------------------- | --------------------------------------------- |
|  +9.9% | +26.04ms | 98.0% → 98.3% | 263.5ms → 289.6ms |  1,359 | `run_transformer`     | `./black/linegen.py:1755 → 1771`              |
|  -3.7% |  -0.18ms |   1.9% → 1.6% |     5.0ms → 4.8ms | 10,761 | `_format_str_once`    | `./black/__init__.py:1236 → 1215`             |
| +47.7% | +13.58µs |         <0.1% |   28.5µs → 42.1µs |     48 | `_compile_charset`    | `/usr/lib/python3.11/re/_compiler.py:214`     |
| -47.0% | -12.42µs |         <0.1% |   26.5µs → 14.0µs |     28 | `_get_literal_prefix` | `/usr/lib/python3.11/re/_compiler.py:434`     |
|  +7.0% | +11.12µs |          0.1% |             0.2ms |     51 | `FileFinder.__init__` | `<frozen importlib._bootstrap_external>:1559` |

##### `compile` (`builtins`)

| Change |    Delta |     % |              Time |   Calls | Caller                | Location                            |
| -----: | -------: | ----: | ----------------: | ------: | --------------------- | ----------------------------------- |
|  +5.8% | +13.82ms | 99.7% | 238.4ms → 252.3ms |       2 | `parse`               | `/usr/lib/python3.11/ast.py:33`     |
| +21.7% |  +0.14ms |  0.3% |     0.6ms → 0.8ms | 56 → 51 | `ForwardRef.__init__` | `/usr/lib/python3.11/typing.py:818` |

##### `<method 'count' of 'str' objects>` (`builtins`)

| Change |    Delta |             % |            Time |  Calls | Caller                                | Location                     |
| -----: | -------: | ------------: | --------------: | -----: | ------------------------------------- | ---------------------------- |
| +21.5% | +11.92ms | 86.9% → 89.3% | 55.5ms → 67.4ms | 91,762 | `normalize_trailing_prefix`           | `./black/comments.py:127`    |
|  -5.3% |  -0.36ms |  10.5% → 8.4% |   6.7ms → 6.3ms | 10,761 | `EmptyLineTracker._maybe_empty_lines` | `./black/lines.py:610 → 599` |
|  +0.7% | +12.34µs |   2.6% → 2.3% |           1.7ms |  2,994 | `normalize_string_quotes`             | `./black/strings.py:169`     |

##### `id` (`builtins`)

| Change |   Delta |             % |              Time |   Calls | Caller                                      | Location                         |
| -----: | ------: | ------------: | ----------------: | ------: | ------------------------------------------- | -------------------------------- |
| +15.5% | +5.77ms | 18.7% → 20.7% |   37.1ms → 42.9ms |  79,881 | `Node.prev_sibling`                         | `./blib2to3/pytree.py:207 → 196` |
|  +1.6% | +2.15ms | 68.1% → 66.3% | 135.4ms → 137.5ms | 276,439 | `Node.update_sibling_maps`                  | `./blib2to3/pytree.py:369 → 358` |
|  +8.5% | +0.75ms |   4.5% → 4.6% |     8.9ms → 9.6ms |  15,647 | `Line.contains_uncollapsable_type_comments` | `./black/lines.py:276 → 265`     |
|  +8.3% | +0.17ms |          1.1% |     2.1ms → 2.3ms |   4,524 | `delimiter_split`                           | `./black/linegen.py:1203 → 1219` |
|  -1.7% | -0.15ms |   4.6% → 4.3% |     9.1ms → 8.9ms |  17,766 | `Line.comments_after`                       | `./black/lines.py:429 → 418`     |

##### `<method 'sub' of 're.Pattern' objects>` (`builtins`)

| Change |    Delta |             % |            Time | Calls | Caller       | Location                                                  |
| -----: | -------: | ------------: | --------------: | ----: | ------------ | --------------------------------------------------------- |
| +18.8% |  +6.58ms | 99.7% → 99.9% | 35.0ms → 41.5ms | 8,982 | `sub_twice`  | `./black/strings.py:28`                                   |
| -51.1% | -43.75µs |   0.2% → 0.1% |  0.1ms → 41.8µs | 8 → 3 | `sub`        | `/usr/lib/python3.11/re/__init__.py:178`                  |
| -38.9% |  -7.21µs |  0.1% → <0.1% | 18.5µs → 11.3µs |     4 | `strip_ansi` | `/venv/lib/python3.11/site-packages/click/_compat.py:491` |

##### `<method 'strip' of 'str' objects>` (`builtins`)

| Change |   Delta |             % |            Time |  Calls | Caller                       | Location                                 |
| -----: | ------: | ------------: | --------------: | -----: | ---------------------------- | ---------------------------------------- |
| +10.4% | +3.44ms | 57.5% → 59.0% | 32.9ms → 36.4ms | 67,427 | `Line.append`                | `./black/lines.py:63 → 52`               |
| +15.6% | +1.07ms | 12.0% → 12.9% |   6.9ms → 8.0ms | 10,856 | `line_to_string`             | `./black/lines.py:1073 → 1062`           |
|  -5.3% | -0.47ms | 15.2% → 13.4% |   8.7ms → 8.2ms | 13,735 | `generate_tokens`            | `./blib2to3/pgen2/tokenize.py:565 → 554` |
| +18.4% | +0.31ms |   2.9% → 3.2% |   1.7ms → 2.0ms |  3,501 | `is_stub_suite`              | `./black/nodes.py:801 → 796`             |
|  +6.4% | +0.06ms |          1.7% |           1.0ms |  2,016 | `_contains_fmt_skip_comment` | `./black/comments.py:393`                |

##### `len` (`builtins`)

| Change |   Delta |             % |              Time |   Calls | Caller                | Location                              |
| -----: | ------: | ------------: | ----------------: | ------: | --------------------- | ------------------------------------- |
| +11.5% | +9.90ms | 22.7% → 25.0% |   86.4ms → 96.3ms | 196,978 | `_stringify_ast`      | `./black/parsing.py:174 → 182`        |
|  -6.7% | -4.85ms | 19.0% → 17.5% |   72.2ms → 67.4ms | 156,542 | `Parser.addtoken`     | `./blib2to3/pgen2/parse.py:242 → 230` |
|  -1.5% | -2.40ms | 40.6% → 39.6% | 154.8ms → 152.4ms | 352,370 | `convert`             | `./blib2to3/pytree.py:486 → 475`      |
| +14.0% | +1.70ms |   3.2% → 3.6% |   12.2ms → 13.9ms |  27,347 | `Line.is_comment`     | `./black/lines.py:124 → 113`          |
| -38.2% | -0.84ms |   0.6% → 0.4% |     2.2ms → 1.4ms |   3,252 | `Driver.parse_tokens` | `./blib2to3/pgen2/driver.py:114`      |

##### `<method 'lower' of 'str' objects>` (`builtins`)

|  Change |   Delta |             % |            Time | Calls | Caller                      | Location                                                |
| ------: | ------: | ------------: | --------------: | ----: | --------------------------- | ------------------------------------------------------- |
| +308.2% | +3.53ms | 21.2% → 48.9% |   1.1ms → 4.7ms | 1,971 | `normalize_numeric_literal` | `./black/numerics.py:45`                                |
|  +14.4% | +0.61ms | 78.4% → 50.8% |   4.2ms → 4.9ms | 6,615 | `LineGenerator.visit_power` | `./black/linegen.py:341`                                |
|  -15.2% | -0.87µs |          0.1% |   5.8µs → 4.9µs |    11 | `<listcomp>`                | `./black/__init__.py:262 → 258`                         |
|   -4.5% | -0.58µs |   0.2% → 0.1% | 13.0µs → 12.5µs |    28 | `Option._parse_decls`       | `/venv/lib/python3.11/site-packages/click/core.py:3264` |
|  +22.2% | +0.42µs |         <0.1% |   1.9µs → 2.3µs |     4 | `normalize`                 | `/usr/lib/python3.11/locale.py:396`                     |

##### `loads` (`marshal`)

| Change |   Delta |      % |            Time | Calls | Caller              | Location                                     |
| -----: | ------: | -----: | --------------: | ----: | ------------------- | -------------------------------------------- |
| +26.4% | +2.95ms | 100.0% | 11.2ms → 14.1ms |   125 | `_compile_bytecode` | `<frozen importlib._bootstrap_external>:727` |

##### `<method 'readline' of '_io.StringIO' objects>` (`builtins`)

| Change |   Delta |      % |            Time |  Calls | Caller            | Location                                 |
| -----: | ------: | -----: | --------------: | -----: | ----------------- | ---------------------------------------- |
| +17.7% | +2.92ms | 100.0% | 16.5ms → 19.4ms | 19,402 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:565 → 554` |

##### `<method 'read' of '_io.BufferedReader' objects>` (`builtins`)

|  Change |   Delta |             % |            Time | Calls | Caller                      | Location                                      |
| ------: | ------: | ------------: | --------------: | ----: | --------------------------- | --------------------------------------------- |
| +172.8% | +2.34ms | 92.2% → 94.7% |   1.4ms → 3.7ms |   125 | `SourceFileLoader.get_data` | `<frozen importlib._bootstrap_external>:1127` |
|  +90.9% | +0.09ms |   6.8% → 4.9% |   0.1ms → 0.2ms |     1 | `format_file_in_place`      | `./black/__init__.py:917 → 922`               |
|   +1.9% | +0.29µs |   1.0% → 0.4% | 15.4µs → 15.7µs |     1 | `PosixPath.read_bytes`      | `/usr/lib/python3.11/pathlib.py:1047`         |

##### `min` (`builtins`)

| Change |    Delta |             % |            Time |  Calls | Caller                                | Location                                |
| -----: | -------: | ------------: | --------------: | -----: | ------------------------------------- | --------------------------------------- |
| +20.6% |  +2.30ms | 67.4% → 72.2% | 11.1ms → 13.4ms | 10,761 | `EmptyLineTracker._maybe_empty_lines` | `./black/lines.py:610 → 599`            |
| -12.3% |  -0.17ms |   8.5% → 6.6% |   1.4ms → 1.2ms |  2,256 | `delimiter_split`                     | `./black/linegen.py:1203 → 1219`        |
|  -8.8% |  -0.11ms |   7.8% → 6.3% |   1.3ms → 1.2ms |  2,249 | `SubPattern.getwidth`                 | `/usr/lib/python3.11/re/_parser.py:172` |
| +17.9% |  +0.06ms |   2.1% → 2.2% |   0.3ms → 0.4ms |    525 | `assert_is_leaf_string`               | `./black/strings.py:108`                |
|  +1.0% | +23.03µs | 14.0% → 12.5% |           2.3ms |  4,419 | `fix_docstring`                       | `./black/strings.py:65`                 |

##### `stat` (`posix`)

|  Change |    Delta |             % |            Time | Calls | Caller           | Location                                                 |
| ------: | -------: | ------------: | --------------: | ----: | ---------------- | -------------------------------------------------------- |
|  +89.5% |  +1.93ms | 90.1% → 91.7% |   2.2ms → 4.1ms |   695 | `_path_stat`     | `<frozen importlib._bootstrap_external>:140`             |
|  +45.8% |  +0.08ms |   7.3% → 5.7% |   0.2ms → 0.3ms |    20 | `PosixPath.stat` | `/usr/lib/python3.11/pathlib.py:1009`                    |
| +105.6% | +24.38µs |   1.0% → 1.1% | 23.1µs → 47.5µs |     2 | `isfile`         | `<frozen genericpath>:27`                                |
| +126.7% | +23.29µs |   0.8% → 0.9% | 18.4µs → 41.7µs |     4 | `exists`         | `<frozen genericpath>:16`                                |
|  +25.4% |  +4.29µs |   0.7% → 0.5% | 16.9µs → 21.2µs |     1 | `Path.convert`   | `/venv/lib/python3.11/site-packages/click/types.py:1161` |

##### `open_code` (`io`)

|  Change |   Delta |      % |          Time | Calls | Caller                      | Location                                      |
| ------: | ------: | -----: | ------------: | ----: | --------------------------- | --------------------------------------------- |
| +144.4% | +1.73ms | 100.0% | 1.2ms → 2.9ms |   125 | `SourceFileLoader.get_data` | `<frozen importlib._bootstrap_external>:1127` |

##### `<method 'values' of 'dict' objects>` (`builtins`)

| Change |   Delta |             % |            Time |  Calls | Caller                                         | Location                                  |
| -----: | ------: | ------------: | --------------: | -----: | ---------------------------------------------- | ----------------------------------------- |
| +10.8% | +1.51ms | 99.4% → 99.5% | 14.1ms → 15.6ms | 24,389 | `Line.__str__`                                 | `./black/lines.py:490 → 479`              |
|  +9.4% | +2.12µs |          0.2% | 22.5µs → 24.6µs |     44 | `_process_class`                               | `/usr/lib/python3.11/dataclasses.py:884`  |
|  +3.5% | +1.84µs |   0.4% → 0.3% |           0.1ms |    123 | `replace`                                      | `/usr/lib/python3.11/dataclasses.py:1443` |
|  +6.0% | +0.30µs |         <0.1% |   4.9µs → 5.2µs |     12 | `BracketTracker.delimiter_count_with_priority` | `./black/brackets.py:149`                 |
| +35.8% | +0.21µs |         <0.1% |   0.6µs → 0.8µs |      1 | `<module>`                                     | `./black/nodes.py:1`                      |

##### `<method 'isascii' of 'str' objects>` (`builtins`)

| Change |   Delta |             % |            Time |  Calls | Caller                       | Location                                       |
| -----: | ------: | ------------: | --------------: | -----: | ---------------------------- | ---------------------------------------------- |
| +23.3% | +1.40ms | 99.2% → 99.4% |   6.0ms → 7.4ms | 10,393 | `str_width`                  | `./black/strings.py:366`                       |
|  -4.7% | -1.74µs |   0.6% → 0.5% | 37.4µs → 35.6µs |     88 | `_parse_octet`               | `/usr/lib/python3.11/ipaddress.py:1213`        |
|  -6.3% | -0.71µs |   0.2% → 0.1% | 11.3µs → 10.5µs |     25 | `_prefix_from_prefix_string` | `/usr/lib/python3.11/ipaddress.py:474`         |
|  -2.4% | -0.04µs |         <0.1% |   1.8µs → 1.7µs |      4 | `normalize_encoding`         | `/usr/lib/python3.11/encodings/__init__.py:43` |

##### `parse` (`/usr/lib/python3.11/ast.py:33`)

| Change |    Delta |      % |              Time | Calls | Caller                  | Location                       |
| -----: | -------: | -----: | ----------------: | ----: | ----------------------- | ------------------------------ |
|  +5.7% | +13.65ms | 100.0% | 238.6ms → 252.3ms |     2 | `_parse_single_version` | `./black/parsing.py:117 → 125` |

##### `SourceFileLoader.get_code` (`<frozen importlib._bootstrap_external>:1007`)

| Change |   Delta |      % |            Time | Calls | Caller                         | Location                                     |
| -----: | ------: | -----: | --------------: | ----: | ------------------------------ | -------------------------------------------- |
| +44.6% | +9.25ms | 100.0% | 20.7ms → 30.0ms |   125 | `SourceFileLoader.exec_module` | `<frozen importlib._bootstrap_external>:934` |

##### `_find_and_load` (`<frozen importlib._bootstrap>:1167`)

| Change |    Delta |             % |              Time | Calls | Caller       | Location                       |
| -----: | -------: | ------------: | ----------------: | ----: | ------------ | ------------------------------ |
| -16.4% | -10.53ms | 29.3% → 23.5% |   64.3ms → 53.8ms |     1 | `<module>`   | `./black/comments.py:1`        |
|  +4.2% |  +9.23ms |        100.0% | 219.4ms → 228.7ms |     1 | `<module>`   | `/venv/bin/black:1`            |
| -18.5% |  -8.44ms | 20.8% → 16.2% |   45.6ms → 37.1ms |     3 | `<module>`   | `./blib2to3/pgen2/driver.py:1` |
|  +3.9% |  +8.43ms | 98.2% → 97.9% | 215.4ms → 223.8ms |    17 | `<module>`   | `./black/__init__.py:1`        |
|  -9.7% |  -6.73ms | 31.7% → 27.5% |   69.5ms → 62.8ms |    22 | `__import__` | `builtins`                     |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>:1122`)

| Change |   Delta |      % |              Time | Calls | Caller           | Location                             |
| -----: | ------: | -----: | ----------------: | ----: | ---------------- | ------------------------------------ |
|  +4.2% | +9.22ms | 100.0% | 219.4ms → 228.6ms |   164 | `_find_and_load` | `<frozen importlib._bootstrap>:1167` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>:666`)

| Change |   Delta |      % |              Time | Calls | Caller                    | Location                             |
| -----: | ------: | -----: | ----------------: | ----: | ------------------------- | ------------------------------------ |
|  +4.2% | +9.16ms | 100.0% | 218.9ms → 228.1ms |   144 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>:1122` |

##### `SourceFileLoader.exec_module` (`<frozen importlib._bootstrap_external>:934`)

| Change |   Delta |      % |              Time | Calls | Caller           | Location                            |
| -----: | ------: | -----: | ----------------: | ----: | ---------------- | ----------------------------------- |
|  +4.2% | +9.14ms | 100.0% | 218.8ms → 228.0ms |   125 | `_load_unlocked` | `<frozen importlib._bootstrap>:666` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`)

| Change |   Delta |             % |              Time | Calls | Caller                              | Location                                      |
| -----: | ------: | ------------: | ----------------: | ----: | ----------------------------------- | --------------------------------------------- |
|  +4.1% | +8.94ms |        100.0% | 218.5ms → 227.4ms |   125 | `SourceFileLoader.exec_module`      | `<frozen importlib._bootstrap_external>:934`  |
| -12.2% | -7.94ms | 29.8% → 25.2% |   65.2ms → 57.3ms |    10 | `_handle_fromlist`                  | `<frozen importlib._bootstrap>:1209`          |
| +27.3% | +1.83ms |   3.1% → 3.8% |     6.7ms → 8.6ms |    12 | `_find_and_load_unlocked`           | `<frozen importlib._bootstrap>:1122`          |
|  -9.2% | -0.21ms |   1.0% → 0.9% |     2.3ms → 2.1ms |     6 | `ExtensionFileLoader.create_module` | `<frozen importlib._bootstrap_external>:1231` |
| +91.1% | +0.16ms |          0.1% |     0.2ms → 0.3ms |    11 | `create_module`                     | `<frozen importlib._bootstrap>:772`           |

##### `Sentinel.__hash__` (`/usr/lib/python3.11/enum.py:1229`)

|  Change |    Delta |           % |            Time |     Calls | Caller                                  | Location                         |
| ------: | -------: | ----------: | --------------: | --------: | --------------------------------------- | -------------------------------- |
|  +12.9% |  +7.97ms |       97.2% | 61.6ms → 69.6ms |    37,060 | `Mode.__contains__`                     | `./black/mode.py:244 → 249`      |
|  +16.3% |  +0.13ms | 1.2% → 1.3% |   0.8ms → 0.9ms |       456 | `run_transformer`                       | `./black/linegen.py:1755 → 1771` |
|  +11.8% |  +0.07ms |        0.9% |           0.6ms |       318 | `_maybe_split_omitting_optional_parens` | `./black/linegen.py:932`         |
|  +16.9% | +22.54µs |        0.2% |   0.1ms → 0.2ms | 102 → 120 | `<genexpr>`                             | `./black/mode.py:189 → 193`      |
| +151.2% | +21.29µs |       <0.1% | 14.1µs → 35.4µs |         3 | `<method 'add' of 'set' objects>`       | `builtins`                       |

##### `split` (`/usr/lib/python3.11/re/__init__.py:198`)

| Change |   Delta |      % |           Time | Calls | Caller          | Location                 |
| -----: | ------: | -----: | -------------: | ----: | --------------- | ------------------------ |
| +81.2% | +5.17ms | 100.0% | 6.4ms → 11.5ms |   356 | `list_comments` | `./black/comments.py:79` |

##### `SourceFileLoader.get_data` (`<frozen importlib._bootstrap_external>:1127`)

|  Change |   Delta |      % |          Time | Calls | Caller                      | Location                                      |
| ------: | ------: | -----: | ------------: | ----: | --------------------------- | --------------------------------------------- |
| +141.2% | +4.88ms | 100.0% | 3.5ms → 8.3ms |   125 | `SourceFileLoader.get_code` | `<frozen importlib._bootstrap_external>:1007` |

##### `search` (`/usr/lib/python3.11/re/__init__.py:173`)

| Change |   Delta |      % |           Time | Calls | Caller                       | Location                 |
| -----: | ------: | -----: | -------------: | ----: | ---------------------------- | ------------------------ |
| +49.1% | +3.90ms | 100.0% | 7.9ms → 11.9ms |   663 | `LineGenerator.visit_STRING` | `./black/linegen.py:413` |

##### `_subx` (`/usr/lib/python3.11/re/__init__.py:315`)

| Change |   Delta |      % |           Time | Calls | Caller                                   | Location   |
| -----: | ------: | -----: | -------------: | ----: | ---------------------------------------- | ---------- |
| +41.5% | +3.68ms | 100.0% | 8.9ms → 12.5ms | 8,982 | `<method 'sub' of 're.Pattern' objects>` | `builtins` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>:727`)

| Change |   Delta |      % |            Time | Calls | Caller                      | Location                                      |
| -----: | ------: | -----: | --------------: | ----: | --------------------------- | --------------------------------------------- |
| +27.4% | +3.26ms | 100.0% | 11.9ms → 15.1ms |   125 | `SourceFileLoader.get_code` | `<frozen importlib._bootstrap_external>:1007` |

##### `Logger.isEnabledFor` (`/usr/lib/python3.11/logging/__init__.py:1734`)

| Change |   Delta |      % |            Time |  Calls | Caller         | Location                                       |
| -----: | ------: | -----: | --------------: | -----: | -------------- | ---------------------------------------------- |
|  +7.0% | +2.96ms | 100.0% | 42.4ms → 45.3ms | 78,274 | `Logger.debug` | `/usr/lib/python3.11/logging/__init__.py:1467` |

##### `_find_spec` (`<frozen importlib._bootstrap>:1056`)

| Change |   Delta |      % |            Time | Calls | Caller                    | Location                             |
| -----: | ------: | -----: | --------------: | ----: | ------------------------- | ------------------------------------ |
| +10.5% | +2.67ms | 100.0% | 25.4ms → 28.1ms |   160 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>:1122` |

##### `find_spec` (`<frozen importlib._bootstrap_external>:1496`)

| Change |   Delta |      % |            Time | Calls | Caller       | Location                             |
| -----: | ------: | -----: | --------------: | ----: | ------------ | ------------------------------------ |
| +12.0% | +2.42ms | 100.0% | 20.1ms → 22.5ms |   147 | `_find_spec` | `<frozen importlib._bootstrap>:1056` |

##### `wrap` (`/usr/lib/python3.11/dataclasses.py:1209`)

| Change |   Delta |             % |          Time | Calls | Caller      | Location                                                                     |
| -----: | ------: | ------------: | ------------: | ----: | ----------- | ---------------------------------------------------------------------------- |
| +15.7% | +1.24ms | 57.1% → 56.3% | 7.9ms → 9.1ms |    12 | `dataclass` | `/usr/lib/python3.11/dataclasses.py:1192`                                    |
| +48.1% | +0.97ms | 14.7% → 18.6% | 2.0ms → 3.0ms |     3 | `<module>`  | `./black/handle_ipynb_magics.py:1`                                           |
| +16.5% | +0.20ms |   8.9% → 8.8% | 1.2ms → 1.4ms |     2 | `<module>`  | `/venv/lib/python3.11/site-packages/pathspec/_backends/hyperscan/_base.py:1` |
| -11.7% | -0.19ms |  11.5% → 8.6% | 1.6ms → 1.4ms |     2 | `<module>`  | `/venv/lib/python3.11/site-packages/pathspec/_backends/re2/_base.py:1`       |
| +15.4% | +0.11ms |   5.0% → 4.9% | 0.7ms → 0.8ms |     1 | `<module>`  | `/venv/lib/python3.11/site-packages/pathspec/util.py:1`                      |

##### `_process_class` (`/usr/lib/python3.11/dataclasses.py:884`)

| Change |   Delta |      % |            Time | Calls | Caller | Location                                  |
| -----: | ------: | -----: | --------------: | ----: | ------ | ----------------------------------------- |
| +17.4% | +2.38ms | 100.0% | 13.7ms → 16.1ms |    21 | `wrap` | `/usr/lib/python3.11/dataclasses.py:1209` |

##### `_get_spec` (`<frozen importlib._bootstrap_external>:1464`)

| Change |   Delta |      % |            Time | Calls | Caller      | Location                                      |
| -----: | ------: | -----: | --------------: | ----: | ----------- | --------------------------------------------- |
| +11.9% | +2.36ms | 100.0% | 19.9ms → 22.3ms |   147 | `find_spec` | `<frozen importlib._bootstrap_external>:1496` |

##### `_path_stat` (`<frozen importlib._bootstrap_external>:140`)

|  Change |   Delta |             % |          Time | Calls | Caller                        | Location                                      |
| ------: | ------: | ------------: | ------------: | ----: | ----------------------------- | --------------------------------------------- |
| +107.7% | +0.93ms | 30.0% → 36.7% | 0.9ms → 1.8ms |   211 | `_path_is_mode_type`          | `<frozen importlib._bootstrap_external>:150`  |
|  +55.8% | +0.88ms | 54.7% → 50.1% | 1.6ms → 2.5ms |   342 | `FileFinder.find_spec`        | `<frozen importlib._bootstrap_external>:1604` |
|  +37.5% | +0.14ms | 13.0% → 10.5% | 0.4ms → 0.5ms |   125 | `SourceFileLoader.path_stats` | `<frozen importlib._bootstrap_external>:1146` |
|  +97.1% | +0.06ms |   2.3% → 2.7% |         0.1ms |    17 | `zipimporter.__init__`        | `<frozen zipimport>:64`                       |

##### `Parser.addtoken` (`./blib2to3/pgen2/parse.py:230`)

| Change |     Delta |      % |          Time |  Calls | Caller                | Location                         |
| -----: | --------: | -----: | ------------: | -----: | --------------------- | -------------------------------- |
|  -9.9% | -510.16ms | 100.0% | 5.14s → 4.63s | 78,271 | `Driver.parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `Parser._addtoken` (`./blib2to3/pgen2/parse.py:278`)

| Change |     Delta |      % |          Time |  Calls | Caller            | Location                              |
| -----: | --------: | -----: | ------------: | -----: | ----------------- | ------------------------------------- |
| -10.3% | -475.78ms | 100.0% | 4.63s → 4.15s | 78,271 | `Parser.addtoken` | `./blib2to3/pgen2/parse.py:242 → 230` |

##### `Driver.parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

| Change |     Delta |      % |          Time | Calls | Caller                | Location                         |
| -----: | --------: | -----: | ------------: | ----: | --------------------- | -------------------------------- |
|  -5.7% | -416.47ms | 100.0% | 7.27s → 6.86s |     3 | `Driver.parse_string` | `./blib2to3/pgen2/driver.py:198` |

##### `Driver.parse_string` (`./blib2to3/pgen2/driver.py:198`)

| Change |     Delta |      % |          Time | Calls | Caller          | Location                |
| -----: | --------: | -----: | ------------: | ----: | --------------- | ----------------------- |
|  -5.7% | -415.02ms | 100.0% | 7.27s → 6.86s |     3 | `lib2to3_parse` | `./black/parsing.py:55` |

##### `lib2to3_parse` (`./black/parsing.py:55`)

| Change |     Delta |      % |          Time | Calls | Caller             | Location                          |
| -----: | --------: | -----: | ------------: | ----: | ------------------ | --------------------------------- |
|  -5.7% | -414.37ms | 100.0% | 7.27s → 6.86s |     3 | `_format_str_once` | `./black/__init__.py:1236 → 1215` |

##### `Parser.pop` (`./blib2to3/pgen2/parse.py:386`)

| Change |     Delta |      % |          Time |   Calls | Caller             | Location                              |
| -----: | --------: | -----: | ------------: | ------: | ------------------ | ------------------------------------- |
| -15.5% | -347.75ms | 100.0% | 2.24s → 1.89s | 352,370 | `Parser._addtoken` | `./blib2to3/pgen2/parse.py:290 → 278` |

##### `convert` (`./blib2to3/pytree.py:475`)

| Change |     Delta |             % |              Time |   Calls | Caller         | Location                              |
| -----: | --------: | ------------: | ----------------: | ------: | -------------- | ------------------------------------- |
| -20.0% | -188.22ms | 67.8% → 63.1% | 940.2ms → 752.0ms | 352,370 | `Parser.pop`   | `./blib2to3/pgen2/parse.py:398 → 386` |
|  -1.7% |   -7.43ms | 32.2% → 36.9% | 447.5ms → 440.1ms |  78,271 | `Parser.shift` | `./blib2to3/pgen2/parse.py:373 → 361` |

##### `Node.__init__` (`./blib2to3/pytree.py:237`)

| Change |     Delta |             % |              Time |  Calls | Caller                       | Location                         |
| -----: | --------: | ------------: | ----------------: | -----: | ---------------------------- | -------------------------------- |
| -61.5% | -160.78ms | 93.7% → 85.2% | 261.6ms → 100.8ms | 39,025 | `convert`                    | `./blib2to3/pytree.py:486 → 475` |
|  -0.2% |  -27.24µs |  6.3% → 14.8% |            17.5ms |  6,748 | `wrap_in_parentheses`        | `./black/nodes.py:935 → 930`     |
| -42.1% |   -1.67µs |         <0.1% |     4.0µs → 2.3µs |      1 | `LineGenerator.visit_factor` | `./black/linegen.py:379`         |

##### `LineGenerator.visit_INDENT` (`./black/linegen.py:179`)

| Change |    Delta |      % |              Time | Calls | Caller                | Location                     |
| -----: | -------: | -----: | ----------------: | ----: | --------------------- | ---------------------------- |
| -36.3% | -67.78ms | 100.0% | 187.0ms → 119.2ms | 6,489 | `LineGenerator.visit` | `./black/nodes.py:163 → 152` |

##### `Line.__init__` (`<string>:2`)

|  Change |    Delta |             % |             Time |  Calls | Caller                     | Location                         |
| ------: | -------: | ------------: | ---------------: | -----: | -------------------------- | -------------------------------- |
|  -56.7% | -71.26ms | 81.0% → 56.4% | 125.6ms → 54.4ms | 10,761 | `LineGenerator.line`       | `./black/linegen.py:109`         |
| +718.5% | +13.94ms |  1.3% → 16.5% |   1.9ms → 15.9ms |    618 | `Line.clone`               | `./black/lines.py:481 → 470`     |
|   -8.3% |  -1.91ms | 14.7% → 21.7% |  22.8ms → 20.9ms | 10,761 | `LinesBlock.all_lines`     | `./black/lines.py:538 → 527`     |
|  +14.5% |  +0.28ms |   1.3% → 2.3% |    2.0ms → 2.2ms |    674 | `delimiter_split`          | `./black/linegen.py:1203 → 1219` |
|   +8.2% |  +0.21ms |   1.7% → 2.9% |    2.6ms → 2.8ms |    972 | `bracket_split_build_line` | `./black/linegen.py:1082 → 1123` |

##### `LineGenerator.line` (`./black/linegen.py:109`)

|  Change |    Delta |             % |             Time | Calls | Caller                            | Location                 |
| ------: | -------: | ------------: | ---------------: | ----: | --------------------------------- | ------------------------ |
|  -63.6% | -74.21ms | 54.8% → 27.0% | 116.7ms → 42.5ms | 6,489 | `LineGenerator.visit_INDENT`      | `./black/linegen.py:179` |
| +359.6% |  +6.49ms |   0.8% → 5.3% |    1.8ms → 8.3ms |   777 | `LineGenerator.visit_funcdef`     | `./black/linegen.py:254` |
|  +28.4% |  +4.52ms |  7.5% → 13.0% |  15.9ms → 20.4ms | 5,160 | `LineGenerator.visit_stmt`        | `./black/linegen.py:199` |
|  +17.8% |  +4.25ms | 11.2% → 17.8% |  23.9ms → 28.1ms | 7,308 | `LineGenerator.visit_simple_stmt` | `./black/linegen.py:295` |
|   +7.8% |  +2.55ms | 15.4% → 22.5% |  32.9ms → 35.5ms | 9,336 | `LineGenerator.visit_DEDENT`      | `./black/linegen.py:185` |

##### `convert_one_fmt_off_pair` (`./black/comments.py:177`)

| Change |    Delta |      % |          Time | Calls | Caller              | Location                  |
| -----: | -------: | -----: | ------------: | ----: | ------------------- | ------------------------- |
|  -4.9% | -53.99ms | 100.0% | 1.09s → 1.04s |     3 | `normalize_fmt_off` | `./black/comments.py:168` |

##### `normalize_fmt_off` (`./black/comments.py:168`)

| Change |    Delta |      % |          Time | Calls | Caller             | Location                          |
| -----: | -------: | -----: | ------------: | ----: | ------------------ | --------------------------------- |
|  -4.9% | -53.99ms | 100.0% | 1.09s → 1.04s |     3 | `_format_str_once` | `./black/__init__.py:1236 → 1215` |

##### `LineGenerator.visit_test` (`./black/linegen.py:160`)

| Change |    Delta |      % |            Time | Calls | Caller                | Location                     |
| -----: | -------: | -----: | --------------: | ----: | --------------------- | ---------------------------- |
| -69.3% | -48.53ms | 100.0% | 70.1ms → 21.5ms |    33 | `LineGenerator.visit` | `./black/nodes.py:163 → 152` |

##### `Parser.push` (`./blib2to3/pgen2/parse.py:374`)

| Change |    Delta |      % |              Time |   Calls | Caller             | Location                              |
| -----: | -------: | -----: | ----------------: | ------: | ------------------ | ------------------------------------- |
|  -7.0% | -45.30ms | 100.0% | 645.0ms → 599.7ms | 352,367 | `Parser._addtoken` | `./blib2to3/pgen2/parse.py:290 → 278` |

##### `normalize_trailing_prefix` (`./black/comments.py:127`)

| Change |    Delta |      % |              Time |  Calls | Caller              | Location                 |
| -----: | -------: | -----: | ----------------: | -----: | ------------------- | ------------------------ |
|  -4.8% | -40.89ms | 100.0% | 858.7ms → 817.8ms | 91,763 | `generate_comments` | `./black/comments.py:52` |

##### `Node.leaves` (`./blib2to3/pytree.py:210`)

| Change |    Delta |             % |              Time |   Calls | Caller                           | Location                         |
| -----: | -------: | ------------: | ----------------: | ------: | -------------------------------- | -------------------------------- |
|  -5.0% | -43.20ms | 97.6% → 97.2% | 855.6ms → 812.4ms |  78,274 | `convert_one_fmt_off_pair`       | `./black/comments.py:177`        |
|  -4.5% | -35.37ms | 89.2% → 89.3% | 782.0ms → 746.7ms | 642,826 | `Node.leaves`                    | `./blib2to3/pytree.py:221 → 210` |
| +17.6% |  +2.85ms |   1.8% → 2.3% |   16.2ms → 19.0ms |   6,311 | `preceding_leaf`                 | `./black/nodes.py:441 → 436`     |
|  +1.2% | +38.26µs |          0.4% |     3.1ms → 3.2ms |     667 | `max_delimiter_priority_in_atom` | `./black/brackets.py:328`        |
|  -1.1% | -18.50µs |          0.2% |             1.7ms |     444 | `Line.append_comment`            | `./black/lines.py:392 → 381`     |

##### `Parser.shift` (`./blib2to3/pgen2/parse.py:361`)

| Change |    Delta |      % |              Time |  Calls | Caller             | Location                              |
| -----: | -------: | -----: | ----------------: | -----: | ------------------ | ------------------------------------- |
|  -5.4% | -35.25ms | 100.0% | 658.6ms → 623.3ms | 78,271 | `Parser._addtoken` | `./blib2to3/pgen2/parse.py:290 → 278` |

##### `__new__` (`./blib2to3/pytree.py:70`)

| Change |    Delta |             % |              Time |   Calls | Caller                     | Location                         |
| -----: | -------: | ------------: | ----------------: | ------: | -------------------------- | -------------------------------- |
| -13.7% | -32.25ms | 80.2% → 78.4% | 235.6ms → 203.3ms | 117,296 | `convert`                  | `./blib2to3/pytree.py:486 → 475` |
| -11.4% |  -4.75ms | 14.2% → 14.3% |   41.8ms → 37.0ms |  20,244 | `wrap_in_parentheses`      | `./black/nodes.py:935 → 930`     |
| +18.8% |  +2.43ms |   4.4% → 5.9% |   12.9ms → 15.3ms |   8,274 | `Leaf.clone`               | `./blib2to3/pytree.py:452 → 441` |
| +29.5% | +25.21µs |         <0.1% |             0.1ms |      31 | `_safe_add_trailing_comma` | `./black/linegen.py:1188 → 1204` |
|  +0.3% | +10.14µs |   1.2% → 1.4% |             3.5ms |   2,016 | `generate_comments`        | `./black/comments.py:52`         |

##### `<method 'append' of 'list' objects>` (`builtins`)

| Change |    Delta |             % |              Time |   Calls | Caller                           | Location                              |
| -----: | -------: | ------------: | ----------------: | ------: | -------------------------------- | ------------------------------------- |
| -10.5% | -19.03ms | 35.8% → 33.5% | 181.2ms → 162.2ms | 352,367 | `Parser.pop`                     | `./blib2to3/pgen2/parse.py:398 → 386` |
|  -7.0% | -11.79ms | 33.0% → 32.1% | 167.2ms → 155.5ms | 352,367 | `Parser.push`                    | `./blib2to3/pgen2/parse.py:386 → 374` |
| +45.9% |  +9.94ms |   4.3% → 6.5% |   21.7ms → 31.6ms |  46,466 | `_stringify_ast_with_new_parent` | `./black/parsing.py:166 → 174`        |
| -16.2% |  -6.68ms |   8.2% → 7.2% |   41.3ms → 34.7ms |  78,271 | `Parser.shift`                   | `./blib2to3/pgen2/parse.py:373 → 361` |
| +33.4% |  +3.80ms |   2.2% → 3.1% |   11.4ms → 15.2ms |  22,425 | `_format_str_once`               | `./black/__init__.py:1236 → 1215`     |

##### `Node.pre_order` (`./blib2to3/pytree.py:303`)

| Change |    Delta |             % |          Time |   Calls | Caller                      | Location                          |
| -----: | -------: | ------------: | ------------: | ------: | --------------------------- | --------------------------------- |
|  -2.6% | -26.81ms | 89.9% → 89.0% | 1.04s → 1.01s | 945,970 | `Node.pre_order`            | `./blib2to3/pytree.py:314 → 303`  |
|  -1.6% | -18.73ms |         99.7% | 1.15s → 1.13s | 117,299 | `get_features_used`         | `./black/__init__.py:1307 → 1286` |
|  +6.3% |  +0.21ms |          0.3% | 3.3ms → 3.5ms |   1,887 | `<genexpr>`                 | `./black/lines.py:456 → 445`      |
| +10.7% | +30.11µs |         <0.1% |         0.3ms |     507 | `Line.is_complex_subscript` | `./black/lines.py:441 → 430`      |

##### `<method 'pop' of 'list' objects>` (`builtins`)

| Change |    Delta |             % |              Time |   Calls | Caller                                                   | Location                                 |
| -----: | -------: | ------------: | ----------------: | ------: | -------------------------------------------------------- | ---------------------------------------- |
|  -6.7% | -11.38ms | 86.1% → 85.3% | 169.7ms → 158.3ms | 352,370 | `Parser.pop`                                             | `./blib2to3/pgen2/parse.py:398 → 386`    |
|  -2.0% |  -0.47ms | 12.2% → 12.7% |   24.1ms → 23.6ms |  46,466 | `_stringify_ast_with_new_parent`                         | `./black/parsing.py:166 → 174`           |
| +32.7% |  +0.28ms |   0.4% → 0.6% |     0.9ms → 1.1ms |     768 | `EmptyLineTracker._maybe_empty_lines`                    | `./black/lines.py:610 → 599`             |
| +36.8% | +27.63µs |  <0.1% → 0.1% |             0.1ms |      72 | `BracketTracker.maybe_decrement_after_for_loop_variable` | `./black/brackets.py:173`                |
|  -2.5% | -18.12µs |          0.4% |             0.7ms |   1,350 | `generate_tokens`                                        | `./blib2to3/pgen2/tokenize.py:565 → 554` |

##### `<built-in method __new__ of type object at 0x942fc8>` (`builtins`)

| Change |    Delta |             % |              Time |   Calls | Caller               | Location                             |
| -----: | -------: | ------------: | ----------------: | ------: | -------------------- | ------------------------------------ |
|  -8.7% |  -9.85ms | 97.4% → 96.6% | 113.6ms → 103.7ms | 147,879 | `__new__`            | `./blib2to3/pytree.py:81 → 70`       |
| +59.5% |  +0.83ms |   1.2% → 2.1% |     1.4ms → 2.2ms |      10 | `__new__`            | `/usr/lib/python3.11/enum.py:488`    |
| -13.3% |  -0.19ms |   1.3% → 1.2% |     1.5ms → 1.3ms |      52 | `__new__`            | `<frozen abc>:105`                   |
| -39.2% | -46.46µs |          0.1% |             0.1ms |       9 | `__new__`            | `/usr/lib/python3.11/typing.py:2891` |
| +34.1% |  +2.87µs |         <0.1% |    8.4µs → 11.3µs |      17 | `_from_parsed_parts` | `/usr/lib/python3.11/pathlib.py:516` |

##### `<method 'match' of 're.Pattern' objects>` (`builtins`)

| Change |   Delta |             % |              Time |  Calls | Caller                    | Location                                 |
| -----: | ------: | ------------: | ----------------: | -----: | ------------------------- | ---------------------------------------- |
| -84.0% | -5.86ms |   4.1% → 0.7% |     7.0ms → 1.1ms |  1,283 | `match`                   | `/usr/lib/python3.11/re/__init__.py:163` |
|  -2.8% | -4.25ms | 91.8% → 94.1% | 154.3ms → 150.1ms | 78,978 | `generate_tokens`         | `./blib2to3/pgen2/tokenize.py:565 → 554` |
| +22.0% | +1.49ms |   4.0% → 5.2% |     6.8ms → 8.2ms |  2,832 | `normalize_string_prefix` | `./black/strings.py:143`                 |
| +21.4% | +8.04µs |         <0.1% |   37.6µs → 45.6µs |     36 | `_is_type`                | `/usr/lib/python3.11/dataclasses.py:664` |
| +35.3% | +1.50µs |         <0.1% |     4.3µs → 5.8µs |      1 | `_sys_version`            | `/usr/lib/python3.11/platform.py:1002`   |

##### `__import__` (`builtins`)

| Change |   Delta |      % |            Time | Calls | Caller                      | Location                                       |
| -----: | ------: | -----: | --------------: | ----: | --------------------------- | ---------------------------------------------- |
|  -9.6% | -6.71ms | 100.0% | 69.6ms → 62.9ms |    22 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233`            |
| +59.6% | +1.29µs |  <0.1% |   2.2µs → 3.5µs |     1 | `search_function`           | `/usr/lib/python3.11/encodings/__init__.py:71` |

##### `<method 'span' of 're.Match' objects>` (`builtins`)

| Change |   Delta |      % |            Time |  Calls | Caller            | Location                                 |
| -----: | ------: | -----: | --------------: | -----: | ----------------- | ---------------------------------------- |
| -16.0% | -6.17ms | 100.0% | 38.5ms → 32.3ms | 72,627 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:565 → 554` |

##### `<method 'add' of 'set' objects>` (`builtins`)

|  Change |    Delta |             % |            Time |  Calls | Caller                                      | Location                                                 |
| ------: | -------: | ------------: | --------------: | -----: | ------------------------------------------- | -------------------------------------------------------- |
|  -15.5% |  -5.08ms | 80.2% → 75.0% | 32.7ms → 27.6ms | 30,033 | `Parser.classify`                           | `./blib2to3/pgen2/parse.py:336 → 324`                    |
|  +13.9% |  +1.09ms | 19.4% → 24.4% |   7.9ms → 9.0ms | 15,647 | `Line.contains_uncollapsable_type_comments` | `./black/lines.py:276 → 265`                             |
| +120.5% | +35.29µs |   0.1% → 0.2% |  29.3µs → 0.1ms |     72 | `_Option.__init__`                          | `/venv/lib/python3.11/site-packages/click/parser.py:128` |
|  +98.4% | +25.54µs |          0.1% |  26.0µs → 0.1ms |      3 | `get_features_used`                         | `./black/__init__.py:1307 → 1286`                        |
|  +10.7% |  +2.21µs |          0.1% | 20.6µs → 22.8µs |     42 | `namedtuple`                                | `/usr/lib/python3.11/collections/__init__.py:348`        |

##### `<method 'startswith' of 'str' objects>` (`builtins`)

| Change |    Delta |             % |            Time |             Calls | Caller                      | Location                                     |
| -----: | -------: | ------------: | --------------: | ----------------: | --------------------------- | -------------------------------------------- |
|  -4.9% |  -3.25ms | 91.9% → 92.1% | 66.6ms → 63.4ms | 132,018 → 132,102 | `<genexpr>`                 | `./blib2to3/pgen2/tokenize.py:471 → 460`     |
| -27.2% |  -0.31ms |   1.6% → 1.2% |   1.1ms → 0.8ms |     2,105 → 1,547 | `_is_dunder`                | `/usr/lib/python3.11/typing.py:1226`         |
|  -3.3% |  -0.09ms |   3.9% → 4.0% |   2.8ms → 2.7ms |             3,942 | `normalize_numeric_literal` | `./black/numerics.py:45`                     |
|  -6.2% |  -0.05ms |          1.1% |           0.8ms |             1,283 | `list_comments`             | `./black/comments.py:79`                     |
| +24.4% | +21.37µs |   0.1% → 0.2% |           0.1ms |               148 | `_path_isabs`               | `<frozen importlib._bootstrap_external>:180` |

##### `<method 'end' of 're.Match' objects>` (`builtins`)

| Change |   Delta |      % |          Time | Calls | Caller            | Location                                 |
| -----: | ------: | -----: | ------------: | ----: | ----------------- | ---------------------------------------- |
| -85.0% | -2.54ms | 100.0% | 3.0ms → 0.4ms |   678 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:565 → 554` |

##### `__build_class__` (`builtins`)

|  Change |   Delta |             % |            Time | Calls | Caller     | Location                                                       |
| ------: | ------: | ------------: | --------------: | ----: | ---------- | -------------------------------------------------------------- |
|  -47.1% | -1.51ms |   5.5% → 3.0% |   3.2ms → 1.7ms |     8 | `<module>` | `./blib2to3/pytree.py:1`                                       |
|  -25.7% | -1.37ms |   9.1% → 7.0% |   5.3ms → 4.0ms |    18 | `<module>` | `/usr/lib/python3.11/logging/__init__.py:1`                    |
|   -7.1% | -1.35ms | 32.5% → 31.4% | 19.0ms → 17.7ms |     4 | `<module>` | `/venv/lib/python3.11/site-packages/packaging/specifiers.py:1` |
| +196.1% | +0.89ms |   0.8% → 2.4% |   0.5ms → 1.3ms |     3 | `<module>` | `./black/linegen.py:1`                                         |
|  -62.2% | -0.75ms |   2.0% → 0.8% |   1.2ms → 0.5ms |     4 | `<module>` | `./blib2to3/pgen2/pgen.py:1`                                   |

##### `<method 'endswith' of 'str' objects>` (`builtins`)

|  Change |    Delta |             % |            Time |       Calls | Caller                             | Location                             |
| ------: | -------: | ------------: | --------------: | ----------: | ---------------------------------- | ------------------------------------ |
|   -5.8% |  -2.84ms | 94.8% → 93.3% | 49.1ms → 46.3ms |      85,166 | `Driver.parse_tokens`              | `./blib2to3/pgen2/driver.py:114`     |
|  +47.5% |  +0.59ms |   2.4% → 3.7% |   1.2ms → 1.8ms |       1,971 | `normalize_numeric_literal`        | `./black/numerics.py:45`             |
|  -33.4% |  -0.22ms |   1.3% → 0.9% |   0.7ms → 0.4ms | 1,283 → 938 | `_is_dunder`                       | `/usr/lib/python3.11/typing.py:1226` |
|  +55.7% |  +0.20ms |   0.7% → 1.1% |   0.4ms → 0.6ms |         456 | `lines_with_leading_tabs_expanded` | `./black/strings.py:46`              |
| +235.8% | +17.58µs |  <0.1% → 0.1% |  7.5µs → 25.0µs |           3 | `lib2to3_parse`                    | `./black/parsing.py:55`              |

##### `isinstance` (`builtins`)

| Change |   Delta |             % |              Time |   Calls | Caller                        | Location                         |
| -----: | ------: | ------------: | ----------------: | ------: | ----------------------------- | -------------------------------- |
|  -5.2% | -8.33ms | 43.0% → 41.0% | 159.1ms → 150.8ms | 311,486 | `_stringify_ast`              | `./black/parsing.py:174 → 182`   |
|  +5.6% | +3.28ms | 15.8% → 16.8% |   58.5ms → 61.8ms | 130,280 | `LineGenerator.visit_default` | `./black/linegen.py:134`         |
|  +3.3% | +2.15ms | 17.5% → 18.2% |   64.7ms → 66.8ms | 130,280 | `LineGenerator.visit_default` | `./black/nodes.py:187 → 176`     |
|  +1.1% | +0.55ms | 13.4% → 13.6% |   49.5ms → 50.1ms | 108,028 | `normalize_invisible_parens`  | `./black/linegen.py:1328 → 1344` |
| +13.5% | +0.51ms |   1.0% → 1.2% |     3.8ms → 4.3ms |   8,538 | `LineGenerator.visit_power`   | `./black/linegen.py:341`         |

##### `<method 'join' of 'str' objects>` (`builtins`)

| Change |    Delta |     % |          Time | Calls | Caller                             | Location                                     |
| -----: | -------: | ----: | ------------: | ----: | ---------------------------------- | -------------------------------------------- |
| -38.1% |  -1.63ms |  0.1% | 4.3ms → 2.7ms | 3,252 | `Driver._partially_consume_prefix` | `./blib2to3/pgen2/driver.py:205`             |
| +59.3% |  +0.47ms | <0.1% | 0.8ms → 1.3ms |     3 | `_format_str_once`                 | `./black/__init__.py:1236 → 1215`            |
|    ~0% |  -0.20ms | 99.8% |         3.33s |     2 | `assert_equivalent`                | `./black/__init__.py:1524 → 1510`            |
|  +8.9% |  +0.08ms | <0.1% | 0.9ms → 1.0ms | 1,840 | `_path_join`                       | `<frozen importlib._bootstrap_external>:126` |
| +37.9% | +49.38µs | <0.1% | 0.1ms → 0.2ms |   250 | `cache_from_source`                | `<frozen importlib._bootstrap_external>:437` |

##### `<method 'items' of 'dict' objects>` (`builtins`)

| Change |   Delta |             % |          Time |  Calls | Caller                                      | Location                                                |
| -----: | ------: | ------------: | ------------: | -----: | ------------------------------------------- | ------------------------------------------------------- |
| -14.9% | -1.05ms | 95.6% → 94.8% | 7.0ms → 6.0ms | 10,296 | `Line.contains_uncollapsable_type_comments` | `./black/lines.py:276 → 265`                            |
|  +2.5% | +6.14µs |   3.4% → 4.0% | 0.2ms → 0.3ms |    524 | `BracketTracker.max_delimiter_priority`     | `./black/brackets.py:141`                               |
| -19.0% | -1.83µs |          0.1% | 9.6µs → 7.8µs |     18 | `__new__`                                   | `/usr/lib/python3.11/typing.py:2891`                    |
| +25.1% | +1.13µs |          0.1% | 4.5µs → 5.6µs |      9 | `__new__`                                   | `/usr/lib/python3.11/enum.py:488`                       |
| -20.3% | -1.13µs |          0.1% | 5.5µs → 4.4µs |      9 | `Argument.process_value`                    | `/venv/lib/python3.11/site-packages/click/core.py:2640` |

##### `<method 'get' of 'dict' objects>` (`builtins`)

| Change |   Delta |             % |            Time |  Calls | Caller                         | Location                                 |
| -----: | ------: | ------------: | --------------: | -----: | ------------------------------ | ---------------------------------------- |
| -78.3% | -3.06ms |   4.6% → 1.0% |   3.9ms → 0.8ms |  1,500 | `generate_tokens`              | `./blib2to3/pgen2/tokenize.py:565 → 554` |
| +21.2% | +1.68ms |  9.3% → 11.4% |   7.9ms → 9.6ms | 17,766 | `Line.comments_after`          | `./black/lines.py:429 → 418`             |
|  +4.3% | +1.47ms | 40.7% → 42.9% | 34.6ms → 36.1ms | 67,692 | `BracketTracker.get_open_lsqb` | `./black/brackets.py:213`                |
| -33.6% | -0.99ms |   3.5% → 2.3% |   2.9ms → 2.0ms |  4,380 | `delimiter_split`              | `./black/linegen.py:1203 → 1219`         |
| +44.2% | +0.06ms |          0.2% |   0.1ms → 0.2ms |    328 | `_find_and_load`               | `<frozen importlib._bootstrap>:1167`     |

##### `<method 'groups' of 're.Match' objects>` (`builtins`)

| Change |   Delta |             % |          Time | Calls | Caller          | Location                               |
| -----: | ------: | ------------: | ------------: | ----: | --------------- | -------------------------------------- |
| -47.1% | -0.63ms | 99.9% → 99.8% | 1.3ms → 0.7ms | 1,283 | `list_comments` | `./black/comments.py:79`               |
|  -9.8% | -0.17µs |   0.1% → 0.2% | 1.7µs → 1.5µs |     1 | `_sys_version`  | `/usr/lib/python3.11/platform.py:1002` |

##### `ord` (`builtins`)

| Change |   Delta |             % |            Time | Calls | Caller          | Location                                |
| -----: | ------: | ------------: | --------------: | ----: | --------------- | --------------------------------------- |
| -49.3% | -0.57ms | 95.5% → 92.3% |   1.2ms → 0.6ms | 1,293 | `_parse`        | `/usr/lib/python3.11/re/_parser.py:507` |
| -14.4% | -5.29µs |   3.1% → 5.0% | 36.8µs → 31.5µs |    72 | `_escape`       | `/usr/lib/python3.11/re/_parser.py:367` |
|  +1.2% | +0.21µs |   1.4% → 2.7% | 17.1µs → 17.3µs |    42 | `_class_escape` | `/usr/lib/python3.11/re/_parser.py:307` |

##### `hasattr` (`builtins`)

| Change |    Delta |             % |           Time |     Calls | Caller                   | Location                                      |
| -----: | -------: | ------------: | -------------: | --------: | ------------------------ | --------------------------------------------- |
| -41.6% |  -0.44ms | 58.4% → 44.2% |  1.1ms → 0.6ms | 206 → 163 | `_collect_parameters`    | `/usr/lib/python3.11/typing.py:245`           |
| -96.4% | -34.37µs |   2.0% → 0.1% | 35.7µs → 1.3µs |         2 | `<module>`               | `/usr/lib/python3.11/logging/__init__.py:1`   |
| +37.5% | +27.79µs |   4.1% → 7.3% |          0.1ms |       144 | `_load_unlocked`         | `<frozen importlib._bootstrap>:666`           |
|  +5.6% |  +9.41µs |  9.4% → 12.8% |          0.2ms |       342 | `_get_spec`              | `<frozen importlib._bootstrap_external>:1464` |
|  +5.2% |  +7.45µs |  7.9% → 10.8% |  0.1ms → 0.2ms |       123 | `_is_dataclass_instance` | `/usr/lib/python3.11/dataclasses.py:1241`     |

##### `create_dynamic` (`_imp`)

| Change |   Delta |      % |          Time | Calls | Caller                      | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------- | ----------------------------------- |
|  -9.3% | -0.21ms | 100.0% | 2.3ms → 2.0ms |     6 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233` |

##### `from_iterable` (`builtins`)

| Change |   Delta |      % |            Time |  Calls | Caller         | Location                     |
| -----: | ------: | -----: | --------------: | -----: | -------------- | ---------------------------- |
|  -1.2% | -0.18ms | 100.0% | 15.4ms → 15.3ms | 24,389 | `Line.__str__` | `./black/lines.py:490 → 479` |

##### `cast` (`/usr/lib/python3.11/typing.py:2214`)

| Change |    Delta |             % |            Time |  Calls | Caller                       | Location                                                     |
| -----: | -------: | ------------: | --------------: | -----: | ---------------------------- | ------------------------------------------------------------ |
| -32.4% | -15.98ms | 99.9% → 99.8% | 49.4ms → 33.4ms | 78,271 | `Driver.parse_tokens`        | `./blib2to3/pgen2/driver.py:114`                             |
| +30.0% | +11.42µs |          0.1% | 38.0µs → 49.5µs |     73 | `Line.enumerate_with_length` | `./black/lines.py:460 → 449`                                 |
| -21.2% |  -0.58µs |         <0.1% |   2.8µs → 2.2µs |      5 | `get_current_context`        | `/venv/lib/python3.11/site-packages/click/globals.py:20`     |
| +33.4% |  +0.17µs |         <0.1% |   0.5µs → 0.7µs |      1 | `command`                    | `/venv/lib/python3.11/site-packages/click/decorators.py:168` |
| +27.3% |  +0.13µs |         <0.1% |   0.5µs → 0.6µs |      1 | `PathSpec.__init__`          | `/venv/lib/python3.11/site-packages/pathspec/pathspec.py:61` |

##### `match` (`/usr/lib/python3.11/re/__init__.py:163`)

| Change |    Delta |      % |           Time | Calls | Caller          | Location                 |
| -----: | -------: | -----: | -------------: | ----: | --------------- | ------------------------ |
| -68.7% | -12.36ms | 100.0% | 18.0ms → 5.6ms | 1,283 | `list_comments` | `./black/comments.py:79` |

##### `compile` (`/usr/lib/python3.11/re/_compiler.py:738`)

| Change |    Delta |      % |            Time | Calls | Caller     | Location                                 |
| -----: | -------: | -----: | --------------: | ----: | ---------- | ---------------------------------------- |
| -11.1% | -10.53ms | 100.0% | 94.8ms → 84.3ms |    60 | `_compile` | `/usr/lib/python3.11/re/__init__.py:272` |

##### `compile` (`/usr/lib/python3.11/re/__init__.py:225`)

| Change |   Delta |             % |            Time | Calls | Caller                     | Location                                                         |
| -----: | ------: | ------------: | --------------: | ----: | -------------------------- | ---------------------------------------------------------------- |
| -54.1% | -3.40ms |   6.7% → 3.4% |   6.3ms → 2.9ms |     2 | `re_compile_maybe_verbose` | `./black/__init__.py:222 → 218`                                  |
|  -9.9% | -2.72ms | 29.2% → 29.4% | 27.4ms → 24.7ms |    14 | `<module>`                 | `./blib2to3/pgen2/tokenize.py:1`                                 |
| -60.1% | -2.44ms |   4.3% → 1.9% |   4.1ms → 1.6ms |     1 | `__init_subclass__`        | `/usr/lib/python3.11/string.py:69`                               |
| -37.4% | -1.41ms |   4.0% → 2.8% |   3.8ms → 2.4ms |     2 | `StrFormatStyle`           | `/usr/lib/python3.11/logging/__init__.py:454`                    |
|  -6.6% | -1.23ms | 19.8% → 20.6% | 18.6ms → 17.4ms |     1 | `Specifier`                | `/venv/lib/python3.11/site-packages/packaging/specifiers.py:236` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py:272`)

|  Change |   Delta |             % |            Time | Calls | Caller    | Location                                 |
| ------: | ------: | ------------: | --------------: | ----: | --------- | ---------------------------------------- |
|  -10.6% | -9.96ms | 83.5% → 81.0% | 93.9ms → 84.0ms |    57 | `compile` | `/usr/lib/python3.11/re/__init__.py:225` |
|  -71.3% | -6.24ms |   7.8% → 2.4% |   8.7ms → 2.5ms | 1,283 | `match`   | `/usr/lib/python3.11/re/__init__.py:163` |
| +118.2% | +4.99ms |   3.7% → 8.9% |   4.2ms → 9.2ms |   356 | `split`   | `/usr/lib/python3.11/re/__init__.py:198` |
|  +88.4% | +3.06ms |   3.1% → 6.3% |   3.5ms → 6.5ms |   663 | `search`  | `/usr/lib/python3.11/re/__init__.py:173` |
|  -34.9% | -0.65ms |   1.7% → 1.2% |   1.9ms → 1.2ms |     3 | `findall` | `/usr/lib/python3.11/re/__init__.py:208` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>:1209`)

| Change |   Delta |             % |            Time | Calls | Caller     | Location                                                             |
| -----: | ------: | ------------: | --------------: | ----: | ---------- | -------------------------------------------------------------------- |
| -16.2% | -8.10ms | 76.7% → 73.2% | 50.1ms → 42.0ms |     1 | `<module>` | `./blib2to3/pygram.py:1`                                             |
| -15.7% | -7.97ms | 77.6% → 74.5% | 50.7ms → 42.8ms |     2 | `<module>` | `./black/nodes.py:1`                                                 |
|  -9.1% | -0.91ms | 15.3% → 15.8% |  10.0ms → 9.1ms |     3 | `<module>` | `/venv/lib/python3.11/site-packages/click/core.py:1`                 |
| -23.2% | -0.70ms |   4.6% → 4.1% |   3.0ms → 2.3ms |     2 | `<module>` | `./blib2to3/pgen2/driver.py:1`                                       |
| +27.0% | +0.62ms |   3.5% → 5.1% |   2.3ms → 2.9ms |     2 | `<module>` | `/venv/lib/python3.11/site-packages/pathspec/patterns/__init__.py:1` |

##### `_parse_sub` (`/usr/lib/python3.11/re/_parser.py:447`)

| Change |   Delta |             % |            Time | Calls | Caller   | Location                                |
| -----: | ------: | ------------: | --------------: | ----: | -------- | --------------------------------------- |
| -12.0% | -7.46ms |        100.0% | 62.1ms → 54.6ms |    60 | `parse`  | `/usr/lib/python3.11/re/_parser.py:970` |
| -11.2% | -5.74ms | 82.8% → 83.7% | 51.4ms → 45.7ms |   301 | `_parse` | `/usr/lib/python3.11/re/_parser.py:507` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py:507`)

| Change |   Delta |      % |            Time | Calls | Caller       | Location                                |
| -----: | ------: | -----: | --------------: | ----: | ------------ | --------------------------------------- |
| -12.1% | -7.45ms | 100.0% | 61.5ms → 54.0ms |   616 | `_parse_sub` | `/usr/lib/python3.11/re/_parser.py:447` |

##### `parse` (`/usr/lib/python3.11/re/_parser.py:970`)

| Change |   Delta |      % |            Time | Calls | Caller    | Location                                  |
| -----: | ------: | -----: | --------------: | ----: | --------- | ----------------------------------------- |
| -11.8% | -7.42ms | 100.0% | 62.9ms → 55.5ms |    60 | `compile` | `/usr/lib/python3.11/re/_compiler.py:738` |

##### `Logger.debug` (`/usr/lib/python3.11/logging/__init__.py:1467`)

| Change |   Delta |      % |              Time |  Calls | Caller                | Location                         |
| -----: | ------: | -----: | ----------------: | -----: | --------------------- | -------------------------------- |
|  -5.4% | -7.31ms | 100.0% | 134.6ms → 127.3ms | 78,274 | `Driver.parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `inner` (`/usr/lib/python3.11/typing.py:338`)

| Change |   Delta |           % |          Time |  Calls | Caller                  | Location                            |
| -----: | ------: | ----------: | ------------: | -----: | ----------------------- | ----------------------------------- |
| -86.8% | -1.22ms | 5.6% → 1.0% | 1.4ms → 0.2ms |  8 → 5 | `BasePattern`           | `./blib2to3/pytree.py:509 → 498`    |
| -26.5% | -1.00ms |       15.2% | 3.8ms → 2.8ms |     35 | `_SpecialForm.Optional` | `/usr/lib/python3.11/typing.py:678` |
| -62.3% | -0.65ms | 4.2% → 2.1% | 1.0ms → 0.4ms | 16 → 7 | `<module>`              | `./blib2to3/pytree.py:1`            |
| -80.8% | -0.56ms | 2.8% → 0.7% | 0.7ms → 0.1ms |  8 → 2 | `<module>`              | `./blib2to3/pgen2/grammar.py:1`     |
| -58.9% | -0.48ms | 3.3% → 1.8% | 0.8ms → 0.3ms | 19 → 7 | `ParserGenerator`       | `./blib2to3/pgen2/pgen.py:28 → 17`  |

##### `<module>` (`/usr/lib/python3.11/logging/__init__.py:1`)

| Change |   Delta |      % |           Time | Calls | Caller | Location   |
| -----: | ------: | -----: | -------------: | ----: | ------ | ---------- |
| -40.0% | -5.02ms | 100.0% | 12.5ms → 7.5ms |     1 | `exec` | `builtins` |

##### `_code` (`/usr/lib/python3.11/re/_compiler.py:571`)

| Change |   Delta |      % |            Time | Calls | Caller    | Location                                  |
| -----: | ------: | -----: | --------------: | ----: | --------- | ----------------------------------------- |
| -10.2% | -3.15ms | 100.0% | 30.9ms → 27.8ms |    60 | `compile` | `/usr/lib/python3.11/re/_compiler.py:738` |

##### `_compile` (`/usr/lib/python3.11/re/_compiler.py:37`)

| Change |   Delta |             % |            Time | Calls | Caller     | Location                                  |
| -----: | ------: | ------------: | --------------: | ----: | ---------- | ----------------------------------------- |
| -10.9% | -2.99ms |        100.0% | 27.4ms → 24.4ms |    60 | `_code`    | `/usr/lib/python3.11/re/_compiler.py:571` |
| -10.4% | -2.59ms | 91.0% → 91.5% | 25.0ms → 22.4ms |   902 | `_compile` | `/usr/lib/python3.11/re/_compiler.py:37`  |

##### `_SpecialGenericAlias.copy_with` (`/usr/lib/python3.11/typing.py:1540`)

| Change |   Delta |             % |           Time |   Calls | Caller                             | Location                             |
| -----: | ------: | ------------: | -------------: | ------: | ---------------------------------- | ------------------------------------ |
| -47.0% | -1.59ms | 71.9% → 98.0% |  3.4ms → 1.8ms | 87 → 41 | `_SpecialGenericAlias.__getitem__` | `/usr/lib/python3.11/typing.py:1531` |
| -97.3% | -1.29ms |  28.1% → 2.0% | 1.3ms → 36.3µs |  26 → 1 | `_TupleType.__getitem__`           | `/usr/lib/python3.11/typing.py:1615` |

##### `Tokenizer.get` (`/usr/lib/python3.11/re/_parser.py:252`)

| Change |   Delta |           % |            Time | Calls | Caller           | Location                                |
| -----: | ------: | ----------: | --------------: | ----: | ---------------- | --------------------------------------- |
| -17.7% | -2.64ms |       99.6% | 15.0ms → 12.3ms | 8,345 | `_parse`         | `/usr/lib/python3.11/re/_parser.py:507` |
| -18.9% | -5.91µs |        0.2% | 31.3µs → 25.4µs |    16 | `parse_template` | `/usr/lib/python3.11/re/_parser.py:997` |
|  -6.4% | -1.42µs | 0.1% → 0.2% | 22.1µs → 20.7µs |    14 | `_parse_flags`   | `/usr/lib/python3.11/re/_parser.py:894` |

##### `_GenericAlias.__init__` (`/usr/lib/python3.11/typing.py:1333`)

| Change |    Delta |             % |          Time |    Calls | Caller                           | Location                             |
| -----: | -------: | ------------: | ------------: | -------: | -------------------------------- | ------------------------------------ |
| -61.8% |  -2.79ms | 47.0% → 24.8% | 4.5ms → 1.7ms | 113 → 42 | `_SpecialGenericAlias.copy_with` | `/usr/lib/python3.11/typing.py:1540` |
|  +4.5% |  +0.06ms | 14.8% → 21.4% | 1.4ms → 1.5ms |       35 | `__class_getitem__`              | `/usr/lib/python3.11/typing.py:1773` |
|  +8.6% |  +0.05ms |   6.2% → 9.2% |         0.6ms |       14 | `_CallableType.copy_with`        | `/usr/lib/python3.11/typing.py:1581` |
|  -1.9% | -44.46µs | 24.5% → 33.2% | 2.4ms → 2.3ms |       55 | `_SpecialForm.Union`             | `/usr/lib/python3.11/typing.py:638`  |
| +32.8% | +42.25µs |   1.3% → 2.5% | 0.1ms → 0.2ms |        3 | `_SpecialForm.Final`             | `/usr/lib/python3.11/typing.py:617`  |

##### `_SpecialGenericAlias.__getitem__` (`/usr/lib/python3.11/typing.py:1531`)

| Change |   Delta |      % |          Time |   Calls | Caller  | Location                            |
| -----: | ------: | -----: | ------------: | ------: | ------- | ----------------------------------- |
| -48.6% | -2.60ms | 100.0% | 5.3ms → 2.8ms | 87 → 41 | `inner` | `/usr/lib/python3.11/typing.py:338` |

##### `__init_subclass__` (`/usr/lib/python3.11/string.py:69`)

| Change |   Delta |      % |          Time | Calls | Caller     | Location                          |
| -----: | ------: | -----: | ------------: | ----: | ---------- | --------------------------------- |
| -59.2% | -2.44ms | 100.0% | 4.1ms → 1.7ms |     1 | `<module>` | `/usr/lib/python3.11/string.py:1` |

##### `_TupleType.__getitem__` (`/usr/lib/python3.11/typing.py:1615`)

| Change |   Delta |      % |          Time |  Calls | Caller  | Location                            |
| -----: | ------: | -----: | ------------: | -----: | ------- | ----------------------------------- |
| -97.7% | -2.18ms | 100.0% | 2.2ms → 0.1ms | 26 → 1 | `inner` | `/usr/lib/python3.11/typing.py:338` |

#### Callees

Callees with the largest change in contribution to each function's total time. Inlining can make callee attribution imprecise.

##### `LineGenerator.visit_default` (`./black/nodes.py:176`)

| Change |     Delta |     % |            Time |   Calls | Callee                | Location                     |
| -----: | --------: | ----: | --------------: | ------: | --------------------- | ---------------------------- |
| +12.5% | +855.62ms | 99.8% |   6.86s → 7.72s | 151,865 | `LineGenerator.visit` | `./black/nodes.py:163 → 152` |
|  +3.3% |   +2.15ms |  0.9% | 64.7ms → 66.8ms | 130,280 | `isinstance`          | `builtins`                   |

##### `LineGenerator.visit_default` (`./black/linegen.py:134`)

| Change |     Delta |             % |            Time |   Calls | Callee                             | Location                     |
| -----: | --------: | ------------: | --------------: | ------: | ---------------------------------- | ---------------------------- |
| +12.5% | +856.92ms |         99.8% |   6.87s → 7.73s | 170,201 | `LineGenerator.visit_default`      | `./black/nodes.py:187 → 176` |
| +13.5% | +338.62ms | 36.5% → 36.8% |   2.51s → 2.85s |  78,425 | `Line.append`                      | `./black/lines.py:63 → 52`   |
| +16.0% | +185.67ms | 16.9% → 17.4% |   1.16s → 1.35s |  93,779 | `generate_comments`                | `./black/comments.py:52`     |
|  +8.7% |   +4.46ms |          0.7% | 51.4ms → 55.9ms |  91,763 | `BracketTracker.any_open_brackets` | `./black/brackets.py:137`    |
|  +5.6% |   +3.28ms |   0.9% → 0.8% | 58.5ms → 61.8ms | 130,280 | `isinstance`                       | `builtins`                   |

##### `LineGenerator.visit` (`./black/nodes.py:152`)

| Change |     Delta |             % |          Time |   Calls | Callee                            | Location                 |
| -----: | --------: | ------------: | ------------: | ------: | --------------------------------- | ------------------------ |
| +12.4% | +855.86ms |         99.7% | 6.89s → 7.74s | 116,687 | `LineGenerator.visit_default`     | `./black/linegen.py:134` |
| +12.4% | +834.57ms | 97.1% → 97.2% | 6.71s → 7.54s |  26,757 | `LineGenerator.visit_stmt`        | `./black/linegen.py:199` |
| +12.7% | +834.13ms | 95.3% → 95.6% | 6.58s → 7.42s |  30,966 | `LineGenerator.visit_suite`       | `./black/linegen.py:288` |
| +12.8% | +831.40ms | 94.4% → 94.7% | 6.52s → 7.35s |  10,968 | `LineGenerator.visit_funcdef`     | `./black/linegen.py:254` |
| +15.3% | +653.15ms | 61.7% → 63.3% | 4.26s → 4.92s |   8,622 | `LineGenerator.visit_simple_stmt` | `./black/linegen.py:295` |

##### `LineGenerator.visit_stmt` (`./black/linegen.py:199`)

| Change |     Delta |             % |              Time |  Calls | Callee                       | Location                         |
| -----: | --------: | ------------: | ----------------: | -----: | ---------------------------- | -------------------------------- |
| +12.4% | +824.20ms | 99.0% → 98.9% |     6.64s → 7.46s | 41,331 | `LineGenerator.visit`        | `./black/nodes.py:163 → 152`     |
|  +4.7% |  +26.29ms |   8.4% → 7.8% | 564.7ms → 591.0ms |  6,531 | `normalize_invisible_parens` | `./black/linegen.py:1328 → 1344` |
| +28.4% |   +4.52ms |   0.2% → 0.3% |   15.9ms → 20.4ms |  5,160 | `LineGenerator.line`         | `./black/linegen.py:109`         |
|  +7.1% |   +0.94ms |          0.2% |   13.4ms → 14.3ms | 22,011 | `is_name_token`              | `./black/nodes.py:979 → 974`     |

##### `LineGenerator.visit_suite` (`./black/linegen.py:288`)

| Change |     Delta |     % |            Time |  Calls | Callee                        | Location                     |
| -----: | --------: | ----: | --------------: | -----: | ----------------------------- | ---------------------------- |
| +12.7% | +833.13ms | 99.8% |   6.57s → 7.40s | 30,966 | `LineGenerator.visit_default` | `./black/linegen.py:134`     |
|  +0.5% |   +0.09ms |  0.2% | 16.3ms → 16.4ms |  3,252 | `is_stub_suite`               | `./black/nodes.py:801 → 796` |

##### `LineGenerator.visit_funcdef` (`./black/linegen.py:254`)

|  Change |     Delta |             % |          Time |  Calls | Callee                | Location                     |
| ------: | --------: | ------------: | ------------: | -----: | --------------------- | ---------------------------- |
|  +12.7% | +825.68ms | 99.7% → 99.6% | 6.50s → 7.32s | 13,746 | `LineGenerator.visit` | `./black/nodes.py:163 → 152` |
| +359.6% |   +6.49ms |  <0.1% → 0.1% | 1.8ms → 8.3ms |    777 | `LineGenerator.line`  | `./black/linegen.py:109`     |

##### `exec` (`builtins`)

| Change |     Delta |           % |              Time | Calls | Callee     | Location                       |
| -----: | --------: | ----------: | ----------------: | ----: | ---------- | ------------------------------ |
|  +2.9% | +665.32ms |      100.0% |   22.88s → 23.55s |     1 | `<module>` | `/venv/bin/black:1`            |
| -16.6% |  -10.64ms | 0.3% → 0.2% |   63.9ms → 53.3ms |     1 | `<module>` | `./black/nodes.py:1`           |
| -16.0% |  -10.44ms | 0.3% → 0.2% |   65.3ms → 54.8ms |     1 | `<module>` | `./black/comments.py:1`        |
|  +4.1% |   +8.93ms |        1.0% | 218.4ms → 227.4ms |     1 | `<module>` | `./black/__init__.py:1`        |
| -16.7% |   -8.30ms |        0.2% |   49.8ms → 41.5ms |     1 | `<module>` | `./blib2to3/pgen2/driver.py:1` |

##### `<module>` (`/venv/bin/black:1`)

| Change |     Delta |     % |              Time | Calls | Callee             | Location                                 |
| -----: | --------: | ----: | ----------------: | ----: | ------------------ | ---------------------------------------- |
|  +2.9% | +656.06ms | 99.0% |   22.67s → 23.32s |     1 | `patched_main`     | `./black/__init__.py:1594 → 1580`        |
|  +4.2% |   +9.23ms |  1.0% | 219.4ms → 228.7ms |     1 | `_find_and_load`   | `<frozen importlib._bootstrap>:1167`     |
| +61.5% |   +7.33µs | <0.1% |   11.9µs → 19.3µs |     1 | `sub`              | `/usr/lib/python3.11/re/__init__.py:178` |
| +28.6% |   +0.92µs | <0.1% |     3.2µs → 4.1µs |     1 | `_handle_fromlist` | `<frozen importlib._bootstrap>:1209`     |

##### `reformat_one` (`./black/__init__.py:865`)

| Change |     Delta |      % |            Time | Calls | Callee                 | Location                        |
| -----: | --------: | -----: | --------------: | ----: | ---------------------- | ------------------------------- |
|  +2.9% | +659.73ms | 100.0% | 22.65s → 23.31s |     1 | `format_file_in_place` | `./black/__init__.py:917 → 922` |
| +52.0% |   +0.49ms |  <0.1% |   0.9ms → 1.4ms |     1 | `Cache.write`          | `./black/cache.py:132`          |
| +50.5% |   +0.10ms |  <0.1% |   0.2ms → 0.3ms |     1 | `Report.done`          | `./black/report.py:36`          |
| +28.3% |  +29.79µs |  <0.1% |           0.1ms |     1 | `Cache.is_changed`     | `./black/cache.py:101`          |
| +19.2% |  +26.92µs |  <0.1% |   0.1ms → 0.2ms |     1 | `read`                 | `./black/cache.py:60`           |

##### `format_file_in_place` (`./black/__init__.py:922`)

|  Change |     Delta |      % |            Time | Calls | Callee                                            | Location                          |
| ------: | --------: | -----: | --------------: | ----: | ------------------------------------------------- | --------------------------------- |
|   +2.9% | +659.09ms | 100.0% | 22.65s → 23.31s |     1 | `format_file_contents`                            | `./black/__init__.py:1054 → 1059` |
| +129.6% |   +0.25ms |  <0.1% |   0.2ms → 0.4ms |     2 | `open`                                            | `io`                              |
|  +83.5% |   +0.13ms |  <0.1% |   0.2ms → 0.3ms |     1 | `decode_bytes`                                    | `./black/__init__.py:1290 → 1269` |
|  +90.9% |   +0.09ms |  <0.1% |   0.1ms → 0.2ms |     1 | `<method 'read' of '_io.BufferedReader' objects>` | `builtins`                        |
|  +51.8% |   +0.08ms |  <0.1% |           0.2ms |     1 | `<method 'write' of '_io.TextIOWrapper' objects>` | `builtins`                        |

##### `format_file_contents` (`./black/__init__.py:1059`)

| Change |     Delta |             % |            Time | Calls | Callee                            | Location                          |
| -----: | --------: | ------------: | --------------: | ----: | --------------------------------- | --------------------------------- |
|  +2.6% | +346.91ms | 59.3% → 59.1% | 13.42s → 13.77s |     1 | `format_str`                      | `./black/__init__.py:1189 → 1168` |
|  +3.4% | +312.17ms | 40.7% → 40.9% |   9.23s → 9.54s |     1 | `check_stability_and_equivalence` | `./black/__init__.py:1037 → 1042` |

##### `main` (`./black/__init__.py:240`)

| Change |     Delta |      % |            Time | Calls | Callee         | Location                                                |
| -----: | --------: | -----: | --------------: | ----: | -------------- | ------------------------------------------------------- |
|  +2.9% | +660.43ms | 100.0% | 22.65s → 23.31s |     1 | `reformat_one` | `./black/__init__.py:860 → 865`                         |
| -45.1% |   -2.26ms |  <0.1% |   5.0ms → 2.8ms |     1 | `get_sources`  | `./black/__init__.py:724 → 729`                         |
| -61.2% |   -0.11ms |  <0.1% |   0.2ms → 0.1ms |     2 | `out`          | `./black/output.py:33`                                  |
| -12.5% |   -6.21µs |  <0.1% | 49.5µs → 43.3µs |     1 | `Context.exit` | `/venv/lib/python3.11/site-packages/click/core.py:823`  |
| -17.6% |   -4.96µs |  <0.1% | 28.2µs → 23.2µs |     1 | `echo`         | `/venv/lib/python3.11/site-packages/click/utils.py:240` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py:33`)

| Change |     Delta |      % |            Time | Calls | Callee                | Location                                                 |
| -----: | --------: | -----: | --------------: | ----: | --------------------- | -------------------------------------------------------- |
|  +2.9% | +657.88ms | 100.0% | 22.66s → 23.32s |     1 | `main`                | `./black/__init__.py:244 → 240`                          |
| -40.6% |   -2.33µs |  <0.1% |   5.8µs → 3.4µs |     1 | `get_current_context` | `/venv/lib/python3.11/site-packages/click/globals.py:20` |

##### `Context.invoke` (`/venv/lib/python3.11/site-packages/click/core.py:861`)

| Change |     Delta |      % |            Time | Calls | Callee                               | Location                                                    |
| -----: | --------: | -----: | --------------: | ----: | ------------------------------------ | ----------------------------------------------------------- |
|  +2.9% | +657.86ms | 100.0% | 22.66s → 23.32s |     1 | `new_func`                           | `/venv/lib/python3.11/site-packages/click/decorators.py:33` |
| -71.6% |   -6.92µs |  <0.1% |   9.7µs → 2.8µs |     1 | `_GeneratorContextManager.__enter__` | `/usr/lib/python3.11/contextlib.py:132`                     |
| +42.1% |   +4.42µs |  <0.1% | 10.5µs → 14.9µs |     1 | `_GeneratorContextManager.__exit__`  | `/usr/lib/python3.11/contextlib.py:141`                     |
| -36.5% |   -2.42µs |  <0.1% |   6.6µs → 4.2µs |     1 | `helper`                             | `/usr/lib/python3.11/contextlib.py:287`                     |
| -31.9% |   -2.08µs |  <0.1% |   6.5µs → 4.5µs |     1 | `Context.__enter__`                  | `/venv/lib/python3.11/site-packages/click/core.py:553`      |

##### `Command.invoke` (`/venv/lib/python3.11/site-packages/click/core.py:1400`)

| Change |     Delta |      % |            Time | Calls | Callee           | Location                                               |
| -----: | --------: | -----: | --------------: | ----: | ---------------- | ------------------------------------------------------ |
|  +2.9% | +657.86ms | 100.0% | 22.66s → 23.32s |     1 | `Context.invoke` | `/venv/lib/python3.11/site-packages/click/core.py:861` |

##### `patched_main` (`./black/__init__.py:1580`)

| Change |     Delta |      % |            Time | Calls | Callee             | Location                                                |
| -----: | --------: | -----: | --------------: | ----: | ------------------ | ------------------------------------------------------- |
|  +2.9% | +656.05ms | 100.0% | 22.67s → 23.32s |     1 | `Command.__call__` | `/venv/lib/python3.11/site-packages/click/core.py:1651` |
| +20.0% |   +0.67µs |  <0.1% |   3.3µs → 4.0µs |     1 | `getattr`          | `builtins`                                              |

##### `Command.__call__` (`/venv/lib/python3.11/site-packages/click/core.py:1651`)

| Change |     Delta |      % |            Time | Calls | Callee         | Location                                                |
| -----: | --------: | -----: | --------------: | ----: | -------------- | ------------------------------------------------------- |
|  +2.9% | +656.05ms | 100.0% | 22.67s → 23.32s |     1 | `Command.main` | `/venv/lib/python3.11/site-packages/click/core.py:1483` |

##### `Command.main` (`/venv/lib/python3.11/site-packages/click/core.py:1483`)

|  Change |     Delta |      % |            Time | Calls | Callee                           | Location                                                |
| ------: | --------: | -----: | --------------: | ----: | -------------------------------- | ------------------------------------------------------- |
|   +2.9% | +657.85ms | 100.0% | 22.66s → 23.32s |     1 | `Command.invoke`                 | `/venv/lib/python3.11/site-packages/click/core.py:1400` |
|  -26.4% |   -1.81ms |  <0.1% |   6.9ms → 5.1ms |     1 | `Command.make_context`           | `/venv/lib/python3.11/site-packages/click/core.py:1330` |
|  +68.9% |   +9.58µs |  <0.1% | 13.9µs → 23.5µs |     1 | `Command._main_shell_completion` | `/venv/lib/python3.11/site-packages/click/core.py:1619` |
|  -49.4% |   -5.42µs |  <0.1% |  11.0µs → 5.5µs |     1 | `Context.__enter__`              | `/venv/lib/python3.11/site-packages/click/core.py:553`  |
| +673.4% |   +5.33µs |  <0.1% |   0.8µs → 6.1µs |     1 | `exit`                           | `sys`                                                   |

##### `LineGenerator.visit_simple_stmt` (`./black/linegen.py:295`)

| Change |     Delta |             % |            Time | Calls | Callee                        | Location                     |
| -----: | --------: | ------------: | --------------: | ----: | ----------------------------- | ---------------------------- |
| +15.2% | +633.30ms | 97.7% → 97.6% |   4.17s → 4.80s | 6,903 | `LineGenerator.visit_default` | `./black/linegen.py:134`     |
| +17.8% |   +4.25ms |          0.6% | 23.9ms → 28.1ms | 7,308 | `LineGenerator.line`          | `./black/linegen.py:109`     |
| +22.3% |   +1.72ms |          0.2% |   7.7ms → 9.4ms | 5,589 | `is_arith_like`               | `./black/nodes.py:548 → 543` |
|  -1.9% |   -0.63ms |   0.8% → 0.7% | 33.5ms → 32.8ms | 5,589 | `is_stub_suite`               | `./black/nodes.py:801 → 796` |

##### `_format_str_once` (`./black/__init__.py:1215`)

| Change |     Delta |             % |              Time |  Calls | Callee                               | Location                     |
| -----: | --------: | ------------: | ----------------: | -----: | ------------------------------------ | ---------------------------- |
| +12.4% | +853.99ms | 36.2% → 39.4% |     6.91s → 7.76s | 10,764 | `LineGenerator.visit`                | `./black/nodes.py:163 → 152` |
|  -5.7% | -414.37ms | 38.2% → 34.8% |     7.27s → 6.86s |      3 | `lib2to3_parse`                      | `./black/parsing.py:55`      |
| +11.9% | +163.39ms |   7.2% → 7.8% |     1.37s → 1.53s | 22,425 | `transform_line`                     | `./black/linegen.py:601`     |
| +14.4% |  +72.48ms |   2.6% → 2.9% | 504.8ms → 577.3ms | 10,761 | `EmptyLineTracker.maybe_empty_lines` | `./black/lines.py:560 → 549` |
|  -4.9% |  -53.99ms |   5.7% → 5.3% |     1.09s → 1.04s |      3 | `normalize_fmt_off`                  | `./black/comments.py:168`    |

##### `LineGenerator.visit_power` (`./black/linegen.py:341`)

| Change |     Delta |             % |          Time | Calls | Callee                              | Location                         |
| -----: | --------: | ------------: | ------------: | ----: | ----------------------------------- | -------------------------------- |
| +22.5% | +497.91ms | 98.2% → 98.3% | 2.22s → 2.71s | 6,534 | `LineGenerator.visit_default`       | `./black/linegen.py:134`         |
| +36.9% |   +1.72ms |          0.2% | 4.7ms → 6.4ms | 6,474 | `remove_await_parens`               | `./black/linegen.py:1455 → 1471` |
| +14.4% |   +0.61ms |          0.2% | 4.2ms → 4.9ms | 6,615 | `<method 'lower' of 'str' objects>` | `builtins`                       |
| +13.5% |   +0.51ms |          0.2% | 3.8ms → 4.3ms | 8,538 | `isinstance`                        | `builtins`                       |

##### `Line.append` (`./black/lines.py:52`)

| Change |     Delta |             % |              Time |  Calls | Callee                      | Location                         |
| -----: | --------: | ------------: | ----------------: | -----: | --------------------------- | -------------------------------- |
| +18.8% | +146.44ms | 29.3% → 30.8% | 780.5ms → 927.0ms | 86,072 | `BracketTracker.mark`       | `./black/brackets.py:70`         |
|  +9.6% |  +69.80ms | 27.4% → 26.5% | 728.5ms → 798.3ms | 67,692 | `whitespace`                | `./black/nodes.py:194 → 183`     |
| +34.7% |  +38.08ms |   4.1% → 4.9% | 109.8ms → 147.9ms | 67,692 | `Leaf.prefix`               | `./blib2to3/pytree.py:480 → 469` |
| +15.3% |   +9.47ms |   2.3% → 2.4% |   62.0ms → 71.5ms | 96,056 | `Line.append_comment`       | `./black/lines.py:392 → 381`     |
|  +3.6% |   +8.20ms |   8.6% → 7.9% | 229.4ms → 237.6ms | 67,692 | `Line.is_complex_subscript` | `./black/lines.py:441 → 430`     |

##### `format_str` (`./black/__init__.py:1168`)

| Change |     Delta |              % |            Time | Calls | Callee             | Location                          |
| -----: | --------: | -------------: | --------------: | ----: | ------------------ | --------------------------------- |
|  +2.6% | +345.51ms | 100.0% → 99.9% | 13.42s → 13.76s |     2 | `_format_str_once` | `./black/__init__.py:1236 → 1215` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1042`)

| Change |     Delta |             % |          Time | Calls | Callee              | Location                          |
| -----: | --------: | ------------: | ------------: | ----: | ------------------- | --------------------------------- |
|  +5.3% | +298.73ms | 61.2% → 62.3% | 5.65s → 5.95s |     1 | `assert_stable`     | `./black/__init__.py:1557 → 1543` |
|  +0.5% |  +16.15ms | 38.6% → 37.5% | 3.57s → 3.58s |     1 | `assert_equivalent` | `./black/__init__.py:1524 → 1510` |

##### `assert_stable` (`./black/__init__.py:1543`)

| Change |     Delta |      % |          Time | Calls | Callee             | Location                          |
| -----: | --------: | -----: | ------------: | ----: | ------------------ | --------------------------------- |
|  +5.3% | +298.86ms | 100.0% | 5.65s → 5.95s |     1 | `_format_str_once` | `./black/__init__.py:1236 → 1215` |

##### `<genexpr>` (`./blib2to3/pgen2/tokenize.py:460`)

| Change |   Delta |             % |            Time |             Calls | Callee                                   | Location   |
| -----: | ------: | ------------: | --------------: | ----------------: | ---------------------------------------- | ---------- |
|  -4.9% | -3.25ms | 32.9% → 14.1% | 66.6ms → 63.4ms | 132,018 → 132,102 | `<method 'startswith' of 'str' objects>` | `builtins` |

##### `any` (`builtins`)

|  Change |     Delta |             % |              Time |             Calls | Callee      | Location                                 |
| ------: | --------: | ------------: | ----------------: | ----------------: | ----------- | ---------------------------------------- |
| +122.2% | +247.22ms | 58.5% → 74.9% | 202.3ms → 449.5ms | 135,318 → 135,402 | `<genexpr>` | `./blib2to3/pgen2/tokenize.py:471 → 460` |
| +186.2% |   +7.14ms |   1.1% → 1.8% |    3.8ms → 11.0ms |             8,103 | `<genexpr>` | `./black/comments.py:415`                |
|  +10.5% |   +1.61ms |   4.4% → 2.8% |   15.3ms → 16.9ms |            28,083 | `<genexpr>` | `./black/__init__.py:1424 → 1403`        |
|  -11.9% |   -1.02ms |   2.5% → 1.3% |     8.6ms → 7.6ms |             3,165 | `<genexpr>` | `./black/lines.py:456 → 445`             |
|     new |   +0.07ms |  0.0% → <0.1% |       0ms → 0.1ms |            0 → 12 | `<genexpr>` | `./black/linegen.py:1096`                |

##### `next` (`builtins`)

| Change |     Delta |             % |             Time |  Calls | Callee                         | Location                                 |
| -----: | --------: | ------------: | ---------------: | -----: | ------------------------------ | ---------------------------------------- |
| +15.2% | +187.95ms | 85.0% → 84.6% |    1.23s → 1.42s | 85,169 | `generate_tokens`              | `./blib2to3/pgen2/tokenize.py:565 → 554` |
| +45.3% |  +42.79ms |   6.5% → 8.2% | 94.5ms → 137.3ms | 10,179 | `hug_power_op`                 | `./black/trans.py:85 → 81`               |
| +20.3% |   +0.07ms |         <0.1% |    0.3ms → 0.4ms |    330 | `<genexpr>`                    | `./black/brackets.py:364`                |
|  +7.9% |  +45.03µs |         <0.1% |            0.6ms |    758 | `<genexpr>`                    | `./black/lines.py:329 → 318`             |
| +46.3% |  +35.29µs |         <0.1% |            0.1ms |      1 | `_RandomNameSequence.__next__` | `/usr/lib/python3.11/tempfile.py:292`    |

##### `getattr` (`builtins`)

| Change |    Delta |            % |  Time |   Calls | Callee                      | Location                             |
| -----: | -------: | -----------: | ----: | ------: | --------------------------- | ------------------------------------ |
| +48.7% | +30.88µs | <0.1% → 0.1% | 0.1ms |      18 | `__getattr__`               | `/usr/lib/python3.11/enum.py:775`    |
| +33.1% | +20.87µs |        <0.1% | 0.1ms | 18 → 23 | `_GenericAlias.__getattr__` | `/usr/lib/python3.11/typing.py:1267` |

##### `<method 'extend' of 'list' objects>` (`builtins`)

| Change |    Delta |             % |              Time | Calls | Callee           | Location                                      |
| -----: | -------: | ------------: | ----------------: | ----: | ---------------- | --------------------------------------------- |
|  +9.9% | +26.00ms | 97.3% → 97.6% | 261.5ms → 287.5ms | 3,345 | `transform_line` | `./black/linegen.py:601`                      |
|  +5.5% |  +3.51µs |         <0.1% |             0.1ms |   136 | `<genexpr>`      | `<frozen importlib._bootstrap_external>:1565` |

##### `<method 'sub' of 're.Pattern' objects>` (`builtins`)

| Change |    Delta |             % |            Time |  Calls | Callee   | Location                                 |
| -----: | -------: | ------------: | --------------: | -----: | -------- | ---------------------------------------- |
| +41.5% |  +3.68ms | 25.3% → 30.1% |  8.9ms → 12.5ms |  8,982 | `_subx`  | `/usr/lib/python3.11/re/__init__.py:315` |
|  -8.9% | -36.09µs |   1.2% → 0.9% |           0.4ms |     60 | `filter` | `/usr/lib/python3.11/re/__init__.py:321` |
| -62.6% | -28.21µs |  0.1% → <0.1% | 45.0µs → 16.8µs | 15 → 4 | `repl`   | `/usr/lib/python3.11/inspect.py:1443`    |

##### `len` (`builtins`)

| Change |    Delta |     % |          Time | Calls | Callee                 | Location                                |
| -----: | -------: | ----: | ------------: | ----: | ---------------------- | --------------------------------------- |
|  -8.9% |  -0.14ms |  0.4% | 1.6ms → 1.5ms | 1,104 | `SubPattern.__len__`   | `/usr/lib/python3.11/re/_parser.py:158` |
|    ~0% | -<0.01µs | <0.1% |        11.2µs |     8 | `_PathParents.__len__` | `/usr/lib/python3.11/pathlib.py:435`    |

##### `stat` (`posix`)

| Change |    Delta |           % |  Time | Calls | Callee                 | Location                             |
| -----: | -------: | ----------: | ----: | ----: | ---------------------- | ------------------------------------ |
| +20.1% | +16.09µs | 3.3% → 2.2% | 0.1ms |    20 | `PosixPath.__fspath__` | `/usr/lib/python3.11/pathlib.py:547` |

##### `parse` (`/usr/lib/python3.11/ast.py:33`)

| Change |    Delta |              % |              Time | Calls | Callee       | Location   |
| -----: | -------: | -------------: | ----------------: | ----: | ------------ | ---------- |
|  +5.8% | +13.82ms | 99.9% → 100.0% | 238.4ms → 252.3ms |     2 | `compile`    | `builtins` |
| -69.3% |  -2.17µs |          <0.1% |     3.1µs → 1.0µs |     2 | `isinstance` | `builtins` |

##### `SourceFileLoader.get_code` (`<frozen importlib._bootstrap_external>:1007`)

|  Change |   Delta |             % |            Time | Calls | Callee                        | Location                                      |
| ------: | ------: | ------------: | --------------: | ----: | ----------------------------- | --------------------------------------------- |
| +141.2% | +4.88ms | 16.7% → 27.8% |   3.5ms → 8.3ms |   125 | `SourceFileLoader.get_data`   | `<frozen importlib._bootstrap_external>:1127` |
|  +27.4% | +3.26ms | 57.2% → 50.4% | 11.9ms → 15.1ms |   125 | `_compile_bytecode`           | `<frozen importlib._bootstrap_external>:727`  |
|  +37.1% | +0.26ms |   3.4% → 3.3% |   0.7ms → 1.0ms |   125 | `_classify_pyc`               | `<frozen importlib._bootstrap_external>:642`  |
|  +32.9% | +0.18ms |   2.6% → 2.4% |   0.5ms → 0.7ms |   125 | `SourceFileLoader.path_stats` | `<frozen importlib._bootstrap_external>:1146` |
|   +7.3% | +0.14ms |   9.4% → 7.0% |   2.0ms → 2.1ms |   125 | `cache_from_source`           | `<frozen importlib._bootstrap_external>:437`  |

##### `_find_and_load` (`<frozen importlib._bootstrap>:1167`)

| Change |   Delta |           % |              Time | Calls | Callee                             | Location                             |
| -----: | ------: | ----------: | ----------------: | ----: | ---------------------------------- | ------------------------------------ |
|  +4.2% | +9.22ms |      100.0% | 219.4ms → 228.6ms |   164 | `_find_and_load_unlocked`          | `<frozen importlib._bootstrap>:1122` |
| +18.3% | +0.41ms | 1.0% → 1.2% |     2.2ms → 2.6ms |   164 | `_ModuleLockManager.__enter__`     | `<frozen importlib._bootstrap>:169`  |
| +21.1% | +0.19ms | 0.4% → 0.5% |     0.9ms → 1.1ms |   164 | `_ModuleLockManager.__exit__`      | `<frozen importlib._bootstrap>:173`  |
| -17.5% | -0.15ms | 0.4% → 0.3% |     0.9ms → 0.7ms |   162 | `cb`                               | `<frozen importlib._bootstrap>:198`  |
| +44.2% | +0.06ms |        0.1% |     0.1ms → 0.2ms |   328 | `<method 'get' of 'dict' objects>` | `builtins`                           |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>:1122`)

| Change |    Delta |             % |              Time | Calls | Callee                             | Location                             |
| -----: | -------: | ------------: | ----------------: | ----: | ---------------------------------- | ------------------------------------ |
|  +4.2% |  +9.16ms |         99.8% | 218.9ms → 228.1ms |   144 | `_load_unlocked`                   | `<frozen importlib._bootstrap>:666`  |
| +10.5% |  +2.67ms | 11.6% → 12.3% |   25.4ms → 28.1ms |   160 | `_find_spec`                       | `<frozen importlib._bootstrap>:1056` |
| +27.3% |  +1.83ms |   3.1% → 3.7% |     6.7ms → 8.6ms |    12 | `_call_with_frames_removed`        | `<frozen importlib._bootstrap>:233`  |
| +32.1% | +30.00µs |  <0.1% → 0.1% |             0.1ms |    87 | `setattr`                          | `builtins`                           |
| +29.2% | +15.84µs |         <0.1% |             0.1ms |    87 | `<method 'pop' of 'list' objects>` | `builtins`                           |

##### `_load_unlocked` (`<frozen importlib._bootstrap>:666`)

| Change |    Delta |           % |              Time | Calls | Callee                            | Location                                      |
| -----: | -------: | ----------: | ----------------: | ----: | --------------------------------- | --------------------------------------------- |
|  +4.2% |  +9.14ms |      100.0% | 218.8ms → 228.0ms |   125 | `SourceFileLoader.exec_module`    | `<frozen importlib._bootstrap_external>:934`  |
|  +8.1% |  +0.72ms | 4.1% → 4.2% |     8.9ms → 9.6ms |   144 | `module_from_spec`                | `<frozen importlib._bootstrap>:566`           |
| +11.8% |  +0.31ms | 1.2% → 1.3% |     2.7ms → 3.0ms |     2 | `exec_module`                     | `<frozen importlib._bootstrap>:977`           |
|  -4.2% | -46.96µs |        0.5% |             1.1ms |     6 | `ExtensionFileLoader.exec_module` | `<frozen importlib._bootstrap_external>:1239` |
| +37.5% | +27.79µs |       <0.1% |             0.1ms |   144 | `hasattr`                         | `builtins`                                    |

##### `SourceFileLoader.exec_module` (`<frozen importlib._bootstrap_external>:934`)

| Change |   Delta |             % |              Time | Calls | Callee                      | Location                                      |
| -----: | ------: | ------------: | ----------------: | ----: | --------------------------- | --------------------------------------------- |
| +44.6% | +9.25ms |  9.5% → 13.2% |   20.7ms → 30.0ms |   125 | `SourceFileLoader.get_code` | `<frozen importlib._bootstrap_external>:1007` |
|  +4.1% | +8.94ms | 99.8% → 99.7% | 218.5ms → 227.4ms |   125 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233`           |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`)

|  Change |    Delta |             % |              Time | Calls | Callee           | Location   |
| ------: | -------: | ------------: | ----------------: | ----: | ---------------- | ---------- |
|   +4.1% |  +8.94ms |        100.0% | 218.4ms → 227.4ms |   125 | `exec`           | `builtins` |
|   -9.6% |  -6.71ms | 31.9% → 27.7% |   69.6ms → 62.9ms |    22 | `__import__`     | `builtins` |
|   -9.3% |  -0.21ms |   1.0% → 0.9% |     2.3ms → 2.0ms |     6 | `create_dynamic` | `_imp`     |
| +101.0% |  +0.16ms |          0.1% |     0.2ms → 0.3ms |    11 | `create_builtin` | `_imp`     |
|  +33.9% | +39.63µs |          0.1% |     0.1ms → 0.2ms |   149 | `find_frozen`    | `_imp`     |

##### `Sentinel.__hash__` (`/usr/lib/python3.11/enum.py:1229`)

| Change |   Delta |             % |            Time |           Calls | Callee | Location   |
| -----: | ------: | ------------: | --------------: | --------------: | ------ | ---------- |
| +12.8% | +2.40ms | 29.7% → 29.6% | 18.8ms → 21.2ms | 38,136 → 38,154 | `hash` | `builtins` |

##### `split` (`/usr/lib/python3.11/re/__init__.py:198`)

|  Change |   Delta |             % |          Time | Calls | Callee                                     | Location                                 |
| ------: | ------: | ------------: | ------------: | ----: | ------------------------------------------ | ---------------------------------------- |
| +118.2% | +4.99ms | 66.2% → 79.8% | 4.2ms → 9.2ms |   356 | `_compile`                                 | `/usr/lib/python3.11/re/__init__.py:272` |
|   +5.0% | +0.07ms | 20.5% → 11.9% | 1.3ms → 1.4ms |   356 | `<method 'split' of 're.Pattern' objects>` | `builtins`                               |

##### `SourceFileLoader.get_data` (`<frozen importlib._bootstrap_external>:1127`)

|  Change |    Delta |             % |          Time | Calls | Callee                                            | Location   |
| ------: | -------: | ------------: | ------------: | ----: | ------------------------------------------------- | ---------- |
| +172.8% |  +2.34ms | 39.2% → 44.4% | 1.4ms → 3.7ms |   125 | `<method 'read' of '_io.BufferedReader' objects>` | `builtins` |
| +144.4% |  +1.73ms | 34.7% → 35.2% | 1.2ms → 2.9ms |   125 | `open_code`                                       | `io`       |
| +133.6% |  +0.44ms |   9.5% → 9.2% | 0.3ms → 0.8ms |   125 | `<method '__exit__' of '_io._IOBase' objects>`    | `builtins` |
|  +22.6% | +14.92µs |   1.9% → 1.0% |         0.1ms |   125 | `isinstance`                                      | `builtins` |

##### `search` (`/usr/lib/python3.11/re/__init__.py:173`)

| Change |   Delta |             % |          Time | Calls | Callee                                      | Location                                 |
| -----: | ------: | ------------: | ------------: | ----: | ------------------------------------------- | ---------------------------------------- |
| +88.4% | +3.06ms | 43.5% → 55.0% | 3.5ms → 6.5ms |   663 | `_compile`                                  | `/usr/lib/python3.11/re/__init__.py:272` |
| +28.7% | +0.45ms | 19.9% → 17.2% | 1.6ms → 2.0ms |   663 | `<method 'search' of 're.Pattern' objects>` | `builtins`                               |

##### `_subx` (`/usr/lib/python3.11/re/__init__.py:315`)

| Change |    Delta |           % |          Time | Calls | Callee          | Location                                 |
| -----: | -------: | ----------: | ------------: | ----: | --------------- | ---------------------------------------- |
| -24.7% | -46.37µs | 2.1% → 1.1% | 0.2ms → 0.1ms |     4 | `_compile_repl` | `/usr/lib/python3.11/re/__init__.py:305` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>:727`)

| Change |    Delta |             % |            Time | Calls | Callee             | Location                            |
| -----: | -------: | ------------: | --------------: | ----: | ------------------ | ----------------------------------- |
| +26.4% |  +2.95ms | 94.3% → 93.5% | 11.2ms → 14.1ms |   125 | `loads`            | `marshal`                           |
| +45.3% | +30.53µs |          0.6% |           0.1ms |   125 | `_fix_co_filename` | `_imp`                              |
| +13.6% | +10.62µs |   0.7% → 0.6% |           0.1ms |   125 | `_verbose_message` | `<frozen importlib._bootstrap>:244` |
| +16.1% |  +9.09µs |   0.5% → 0.4% |           0.1ms |   125 | `isinstance`       | `builtins`                          |

##### `Logger.isEnabledFor` (`/usr/lib/python3.11/logging/__init__.py:1734`)

| Change |   Delta |     % |          Time | Calls | Callee            | Location                                       |
| -----: | ------: | ----: | ------------: | ----: | ----------------- | ---------------------------------------------- |
| +35.0% | +1.17µs | <0.1% | 3.3µs → 4.5µs |     1 | `_acquireLock`    | `/usr/lib/python3.11/logging/__init__.py:228`  |
| +28.6% | +0.58µs | <0.1% | 2.0µs → 2.6µs |     1 | `_releaseLock`    | `/usr/lib/python3.11/logging/__init__.py:237`  |
|  -6.3% | -0.04µs | <0.1% | 0.7µs → 0.6µs |     1 | `Manager.disable` | `/usr/lib/python3.11/logging/__init__.py:1319` |

##### `_find_spec` (`<frozen importlib._bootstrap>:1056`)

| Change |    Delta |             % |            Time | Calls | Callee                          | Location                                                            |
| -----: | -------: | ------------: | --------------: | ----: | ------------------------------- | ------------------------------------------------------------------- |
| +12.0% |  +2.42ms | 79.1% → 80.2% | 20.1ms → 22.5ms |   147 | `find_spec`                     | `<frozen importlib._bootstrap_external>:1496`                       |
| -16.4% |  -0.17ms |   4.2% → 3.1% |   1.1ms → 0.9ms |   616 | `_ImportLockContext.__enter__`  | `<frozen importlib._bootstrap>:1028`                                |
| +18.0% |  +0.12ms |   2.7% → 2.9% |   0.7ms → 0.8ms |   160 | `DistutilsMetaFinder.find_spec` | `/venv/lib/python3.11/site-packages/_distutils_hack/__init__.py:89` |
| +12.5% |  +0.07ms |          2.1% |   0.5ms → 0.6ms |   149 | `find_spec`                     | `<frozen importlib._bootstrap>:922`                                 |
|  -4.3% | -39.89µs |   3.7% → 3.2% |           0.9ms |   616 | `_ImportLockContext.__exit__`   | `<frozen importlib._bootstrap>:1032`                                |

##### `find_spec` (`<frozen importlib._bootstrap_external>:1496`)

| Change |   Delta |             % |            Time | Calls | Callee      | Location                                      |
| -----: | ------: | ------------: | --------------: | ----: | ----------- | --------------------------------------------- |
| +11.9% | +2.36ms | 98.9% → 98.8% | 19.9ms → 22.3ms |   147 | `_get_spec` | `<frozen importlib._bootstrap_external>:1464` |

##### `wrap` (`/usr/lib/python3.11/dataclasses.py:1209`)

| Change |   Delta |     % |            Time | Calls | Callee           | Location                                 |
| -----: | ------: | ----: | --------------: | ----: | ---------------- | ---------------------------------------- |
| +17.4% | +2.38ms | 99.6% | 13.7ms → 16.1ms |    21 | `_process_class` | `/usr/lib/python3.11/dataclasses.py:884` |

##### `_process_class` (`/usr/lib/python3.11/dataclasses.py:884`)

| Change |   Delta |             % |          Time | Calls | Callee                 | Location                                 |
| -----: | ------: | ------------: | ------------: | ----: | ---------------------- | ---------------------------------------- |
| +32.7% | +1.03ms | 23.0% → 25.9% | 3.1ms → 4.2ms |    21 | `_init_fn`             | `/usr/lib/python3.11/dataclasses.py:528` |
| +25.3% | +0.32ms |   9.2% → 9.9% | 1.3ms → 1.6ms |     6 | `signature`            | `/usr/lib/python3.11/inspect.py:3277`    |
| +51.7% | +0.23ms |   3.3% → 4.3% | 0.5ms → 0.7ms |   100 | `_set_new_attribute`   | `/usr/lib/python3.11/dataclasses.py:827` |
| +18.5% | +0.19ms |   7.5% → 7.6% | 1.0ms → 1.2ms |     8 | `_frozen_get_del_attr` | `/usr/lib/python3.11/dataclasses.py:599` |
| +15.9% | +0.18ms |   8.5% → 8.3% | 1.2ms → 1.3ms |    21 | `_cmp_fn`              | `/usr/lib/python3.11/dataclasses.py:624` |

##### `_get_spec` (`<frozen importlib._bootstrap_external>:1464`)

| Change |   Delta |             % |            Time | Calls | Callee                 | Location                                      |
| -----: | ------: | ------------: | --------------: | ----: | ---------------------- | --------------------------------------------- |
| +11.0% | +1.94ms | 88.1% → 87.4% | 17.5ms → 19.5ms |   342 | `FileFinder.find_spec` | `<frozen importlib._bootstrap_external>:1604` |
| +23.6% | +0.23ms |   4.8% → 5.3% |   1.0ms → 1.2ms |   403 | `_path_importer_cache` | `<frozen importlib._bootstrap_external>:1421` |
|  +5.6% | +9.41µs |          0.8% |           0.2ms |   342 | `hasattr`              | `builtins`                                    |
|  +2.9% | +5.02µs |   0.9% → 0.8% |           0.2ms |   403 | `isinstance`           | `builtins`                                    |
| +38.2% | +4.41µs |          0.1% | 11.5µs → 16.0µs |    16 | `ModuleSpec.__init__`  | `<frozen importlib._bootstrap>:357`           |

##### `_path_stat` (`<frozen importlib._bootstrap_external>:140`)

| Change |   Delta |             % |          Time | Calls | Callee | Location |
| -----: | ------: | ------------: | ------------: | ----: | ------ | -------- |
| +89.5% | +1.93ms | 74.9% → 83.5% | 2.2ms → 4.1ms |   695 | `stat` | `posix`  |

##### `Parser.addtoken` (`./blib2to3/pgen2/parse.py:230`)

| Change |     Delta |             % |              Time |   Calls | Callee             | Location                              |
| -----: | --------: | ------------: | ----------------: | ------: | ------------------ | ------------------------------------- |
| -10.3% | -475.78ms | 90.1% → 89.7% |     4.63s → 4.15s |  78,271 | `Parser._addtoken` | `./blib2to3/pgen2/parse.py:290 → 278` |
|  -7.4% |  -14.50ms |   3.8% → 3.9% | 195.4ms → 180.9ms |  78,271 | `Parser.classify`  | `./blib2to3/pgen2/parse.py:336 → 324` |
|  -6.7% |   -4.85ms |   1.4% → 1.5% |   72.2ms → 67.4ms | 156,542 | `len`              | `builtins`                            |

##### `Parser._addtoken` (`./blib2to3/pgen2/parse.py:278`)

| Change |     Delta |             % |              Time |   Calls | Callee         | Location                              |
| -----: | --------: | ------------: | ----------------: | ------: | -------------- | ------------------------------------- |
| -15.5% | -347.75ms | 48.3% → 45.5% |     2.24s → 1.89s | 352,370 | `Parser.pop`   | `./blib2to3/pgen2/parse.py:398 → 386` |
|  -7.0% |  -45.30ms | 13.9% → 14.4% | 645.0ms → 599.7ms | 352,367 | `Parser.push`  | `./blib2to3/pgen2/parse.py:386 → 374` |
|  -5.4% |  -35.25ms | 14.2% → 15.0% | 658.6ms → 623.3ms |  78,271 | `Parser.shift` | `./blib2to3/pgen2/parse.py:373 → 361` |

##### `Driver.parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

| Change |     Delta |             % |              Time |  Calls | Callee                             | Location                                       |
| -----: | --------: | ------------: | ----------------: | -----: | ---------------------------------- | ---------------------------------------------- |
|  -9.9% | -510.16ms | 70.7% → 67.5% |     5.14s → 4.63s | 78,271 | `Parser.addtoken`                  | `./blib2to3/pgen2/parse.py:242 → 230`          |
| +12.3% | +177.93ms | 19.8% → 23.6% |     1.44s → 1.62s | 85,169 | `TokenProxy.__next__`              | `./blib2to3/pgen2/driver.py:80`                |
| -32.4% |  -15.98ms |   0.7% → 0.5% |   49.4ms → 33.4ms | 78,271 | `cast`                             | `/usr/lib/python3.11/typing.py:2214`           |
|  -5.4% |   -7.31ms |          1.9% | 134.6ms → 127.3ms | 78,274 | `Logger.debug`                     | `/usr/lib/python3.11/logging/__init__.py:1467` |
| -17.3% |   -3.35ms |   0.3% → 0.2% |   19.4ms → 16.0ms |  3,252 | `Driver._partially_consume_prefix` | `./blib2to3/pgen2/driver.py:205`               |

##### `Driver.parse_string` (`./blib2to3/pgen2/driver.py:198`)

| Change |     Delta |      % |          Time | Calls | Callee                | Location                         |
| -----: | --------: | -----: | ------------: | ----: | --------------------- | -------------------------------- |
|  -5.7% | -416.47ms | 100.0% | 7.27s → 6.86s |     3 | `Driver.parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `lib2to3_parse` (`./black/parsing.py:55`)

|  Change |     Delta |      % |            Time | Calls | Callee                                 | Location                         |
| ------: | --------: | -----: | --------------: | ----: | -------------------------------------- | -------------------------------- |
|   -5.7% | -415.02ms | 100.0% |   7.27s → 6.86s |     3 | `Driver.parse_string`                  | `./blib2to3/pgen2/driver.py:198` |
|  +90.3% |   +0.09ms |  <0.1% |   0.1ms → 0.2ms |     3 | `Driver.__init__`                      | `./blib2to3/pgen2/driver.py:108` |
| +235.8% |  +17.58µs |  <0.1% |  7.5µs → 25.0µs |     3 | `<method 'endswith' of 'str' objects>` | `builtins`                       |
|  +72.6% |   +8.96µs |  <0.1% | 12.3µs → 21.3µs |     3 | `get_grammars`                         | `./black/parsing.py:24`          |
|  +75.3% |   +5.21µs |  <0.1% |  6.9µs → 12.1µs |     3 | `isinstance`                           | `builtins`                       |

##### `Parser.pop` (`./blib2to3/pgen2/parse.py:386`)

| Change |     Delta |             % |              Time |   Calls | Callee                                | Location                         |
| -----: | --------: | ------------: | ----------------: | ------: | ------------------------------------- | -------------------------------- |
| -20.0% | -188.22ms | 42.0% → 39.8% | 940.2ms → 752.0ms | 352,370 | `convert`                             | `./blib2to3/pytree.py:486 → 475` |
| -10.5% |  -19.03ms |   8.1% → 8.6% | 181.2ms → 162.2ms | 352,367 | `<method 'append' of 'list' objects>` | `builtins`                       |
|  -6.7% |  -11.38ms |   7.6% → 8.4% | 169.7ms → 158.3ms | 352,370 | `<method 'pop' of 'list' objects>`    | `builtins`                       |

##### `convert` (`./blib2to3/pytree.py:475`)

| Change |     Delta |             % |              Time |   Calls | Callee          | Location                         |
| -----: | --------: | ------------: | ----------------: | ------: | --------------- | -------------------------------- |
| -61.5% | -160.78ms |  18.8% → 8.5% | 261.6ms → 100.8ms |  39,025 | `Node.__init__` | `./blib2to3/pytree.py:248 → 237` |
| -13.7% |  -32.25ms | 17.0% → 17.1% | 235.6ms → 203.3ms | 117,296 | `__new__`       | `./blib2to3/pytree.py:81 → 70`   |
| +15.4% |  +15.08ms |   7.0% → 9.5% |  97.8ms → 112.9ms |  78,271 | `Leaf.__init__` | `./blib2to3/pytree.py:400 → 389` |
|  -1.5% |   -2.40ms | 11.2% → 12.8% | 154.8ms → 152.4ms | 352,370 | `len`           | `builtins`                       |

##### `Node.__init__` (`./blib2to3/pytree.py:237`)

| Change |   Delta |            % |            Time |  Calls | Callee                         | Location                         |
| -----: | ------: | -----------: | --------------: | -----: | ------------------------------ | -------------------------------- |
|  -2.4% | -0.58ms | 8.7% → 20.0% | 24.2ms → 23.6ms | 45,774 | `Node.invalidate_sibling_maps` | `./blib2to3/pytree.py:365 → 354` |

##### `LineGenerator.visit_INDENT` (`./black/linegen.py:179`)

| Change |    Delta |             % |             Time | Calls | Callee                        | Location                 |
| -----: | -------: | ------------: | ---------------: | ----: | ----------------------------- | ------------------------ |
| -63.6% | -74.21ms | 62.4% → 35.7% | 116.7ms → 42.5ms | 6,489 | `LineGenerator.line`          | `./black/linegen.py:109` |
|  +8.2% |  +4.88ms | 31.7% → 53.8% |  59.3ms → 64.2ms | 3,252 | `LineGenerator.visit_default` | `./black/linegen.py:134` |

##### `Line.__init__` (`<string>:2`)

| Change |    Delta |             % |            Time |  Calls | Callee                    | Location     |
| -----: | -------: | ------------: | --------------: | -----: | ------------------------- | ------------ |
| +63.0% | +14.97ms | 15.3% → 40.2% | 23.8ms → 38.7ms | 23,825 | `BracketTracker.__init__` | `<string>:2` |

##### `LineGenerator.line` (`./black/linegen.py:109`)

| Change |    Delta |             % |             Time |  Calls | Callee                     | Location                     |
| -----: | -------: | ------------: | ---------------: | -----: | -------------------------- | ---------------------------- |
| -56.7% | -71.26ms | 58.9% → 34.5% | 125.6ms → 54.4ms | 10,761 | `Line.__init__`            | `<string>:2`                 |
| +19.7% |  +2.84ms |  6.8% → 10.9% |  14.4ms → 17.2ms | 23,904 | `Line.__bool__`            | `./black/lines.py:506 → 495` |
| +11.3% |  +0.57ms |   2.4% → 3.6% |    5.1ms → 5.6ms | 10,761 | `len`                      | `builtins`                   |
|  -5.0% |  -0.09ms |   0.9% → 1.1% |    1.8ms → 1.7ms |  2,610 | `is_async_stmt_or_funcdef` | `./black/nodes.py:899 → 894` |

##### `convert_one_fmt_off_pair` (`./black/comments.py:177`)

| Change |    Delta |             % |              Time |  Calls | Callee                       | Location                         |
| -----: | -------: | ------------: | ----------------: | -----: | ---------------------------- | -------------------------------- |
|  -5.0% | -43.20ms | 78.4% → 78.3% | 855.6ms → 812.4ms | 78,274 | `Node.leaves`                | `./blib2to3/pytree.py:221 → 210` |
| +25.4% | +10.65ms |   3.8% → 5.1% |   41.9ms → 52.6ms | 78,271 | `Leaf.prefix`                | `./blib2to3/pytree.py:473 → 462` |
| -24.7% |  -9.65ms |   3.6% → 2.8% |   39.0ms → 29.4ms |    396 | `list_comments`              | `./black/comments.py:79`         |
|  -2.6% |  -0.94ms |   3.4% → 3.5% |   36.8ms → 35.8ms |  2,016 | `_contains_fmt_skip_comment` | `./black/comments.py:393`        |

##### `normalize_fmt_off` (`./black/comments.py:168`)

| Change |    Delta |      % |          Time | Calls | Callee                     | Location                  |
| -----: | -------: | -----: | ------------: | ----: | -------------------------- | ------------------------- |
|  -4.9% | -53.99ms | 100.0% | 1.09s → 1.04s |     3 | `convert_one_fmt_off_pair` | `./black/comments.py:177` |

##### `LineGenerator.visit_test` (`./black/linegen.py:160`)

| Change |    Delta |             % |            Time | Calls | Callee                        | Location                         |
| -----: | -------: | ------------: | --------------: | ----: | ----------------------------- | -------------------------------- |
| -69.5% | -48.50ms | 99.6% → 99.0% | 69.8ms → 21.3ms |    33 | `LineGenerator.visit_default` | `./black/linegen.py:134`         |
|  -2.2% |  -2.29µs |   0.1% → 0.5% |           0.1ms |    66 | `Node.prev_sibling`           | `./blib2to3/pytree.py:207 → 196` |

##### `Parser.push` (`./blib2to3/pgen2/parse.py:374`)

| Change |    Delta |     % |              Time |   Calls | Callee                                | Location   |
| -----: | -------: | ----: | ----------------: | ------: | ------------------------------------- | ---------- |
|  -7.0% | -11.79ms | 25.9% | 167.2ms → 155.5ms | 352,367 | `<method 'append' of 'list' objects>` | `builtins` |

##### `normalize_trailing_prefix` (`./black/comments.py:127`)

| Change |    Delta |             % |              Time |  Calls | Callee                              | Location                         |
| -----: | -------: | ------------: | ----------------: | -----: | ----------------------------------- | -------------------------------- |
|  -9.8% | -36.05ms | 42.6% → 40.4% | 366.1ms → 330.0ms | 91,763 | `Leaf.prefix`                       | `./blib2to3/pytree.py:480 → 469` |
| +21.5% | +11.92ms |   6.5% → 8.2% |   55.5ms → 67.4ms | 91,762 | `<method 'count' of 'str' objects>` | `builtins`                       |
|  -9.8% |  -5.32ms |   6.3% → 6.0% |   54.0ms → 48.7ms | 91,762 | `make_simple_prefix`                | `./black/nodes.py:434 → 429`     |
|  +3.5% |  +1.52ms |   5.0% → 5.5% |   43.3ms → 44.8ms | 91,763 | `Leaf.prefix`                       | `./blib2to3/pytree.py:473 → 462` |

##### `Node.leaves` (`./blib2to3/pytree.py:210`)

| Change |    Delta |             % |              Time |   Calls | Callee        | Location                         |
| -----: | -------: | ------------: | ----------------: | ------: | ------------- | -------------------------------- |
|  -4.5% | -35.37ms | 89.2% → 89.3% | 782.0ms → 746.7ms | 642,826 | `Node.leaves` | `./blib2to3/pytree.py:221 → 210` |
| -18.0% | -15.70ms |  10.0% → 8.6% |   87.3ms → 71.6ms | 167,284 | `Leaf.leaves` | `./blib2to3/pytree.py:462 → 451` |

##### `Parser.shift` (`./blib2to3/pgen2/parse.py:361`)

| Change |   Delta |             % |              Time |  Calls | Callee                                | Location                         |
| -----: | ------: | ------------: | ----------------: | -----: | ------------------------------------- | -------------------------------- |
|  -1.7% | -7.43ms | 68.0% → 70.6% | 447.5ms → 440.1ms | 78,271 | `convert`                             | `./blib2to3/pytree.py:486 → 475` |
| -16.2% | -6.68ms |   6.3% → 5.6% |   41.3ms → 34.7ms | 78,271 | `<method 'append' of 'list' objects>` | `builtins`                       |

##### `__new__` (`./blib2to3/pytree.py:70`)

| Change |   Delta |             % |              Time |   Calls | Callee                                                 | Location   |
| -----: | ------: | ------------: | ----------------: | ------: | ------------------------------------------------------ | ---------- |
|  -8.7% | -9.85ms | 38.6% → 40.0% | 113.6ms → 103.7ms | 147,879 | `<built-in method __new__ of type object at 0x942fc8>` | `builtins` |

##### `Node.pre_order` (`./blib2to3/pytree.py:303`)

| Change |    Delta |             % |            Time |   Calls | Callee           | Location                         |
| -----: | -------: | ------------: | --------------: | ------: | ---------------- | -------------------------------- |
|  -2.6% | -26.81ms | 89.9% → 89.0% |   1.04s → 1.01s | 945,970 | `Node.pre_order` | `./blib2to3/pytree.py:314 → 303` |
| -11.6% |  -9.36ms |   7.0% → 6.3% | 80.5ms → 71.1ms | 158,006 | `Leaf.pre_order` | `./blib2to3/pytree.py:469 → 458` |

##### `<built-in method __new__ of type object at 0x942fc8>` (`builtins`)

| Change |    Delta |           % |          Time |   Calls | Callee                       | Location                             |
| -----: | -------: | ----------: | ------------: | ------: | ---------------------------- | ------------------------------------ |
| +64.1% |  +0.79ms | 1.1% → 1.9% | 1.2ms → 2.0ms | 64 → 65 | `_proto_member.__set_name__` | `/usr/lib/python3.11/enum.py:237`    |
| -13.4% |  -0.07ms | 0.5% → 0.4% | 0.6ms → 0.5ms |      19 | `__init_subclass__`          | `/usr/lib/python3.11/typing.py:1820` |
| +10.4% | +12.50µs |        0.1% |         0.1ms |       7 | `__init_subclass__`          | `/usr/lib/python3.11/typing.py:2011` |

##### `__import__` (`builtins`)

| Change |   Delta |     % |            Time | Calls | Callee                | Location                             |
| -----: | ------: | ----: | --------------: | ----: | --------------------- | ------------------------------------ |
|  -9.7% | -6.73ms | 99.8% | 69.5ms → 62.8ms |    22 | `_find_and_load`      | `<frozen importlib._bootstrap>:1167` |
|  +6.6% | +8.00µs |  0.2% |           0.1ms |    11 | `_lock_unlock_module` | `<frozen importlib._bootstrap>:216`  |

##### `<method 'add' of 'set' objects>` (`builtins`)

|  Change |    Delta |            % |            Time | Calls | Callee               | Location                             |
| ------: | -------: | -----------: | --------------: | ----: | -------------------- | ------------------------------------ |
| +151.2% | +21.29µs | <0.1% → 0.1% | 14.1µs → 35.4µs |     3 | `Sentinel.__hash__`  | `/usr/lib/python3.11/enum.py:1229`   |
|   -0.2% | -<0.01µs |        <0.1% |           0.5µs |     1 | `PosixPath.__hash__` | `/usr/lib/python3.11/pathlib.py:584` |

##### `__build_class__` (`builtins`)

| Change |   Delta |             % |            Time | Calls | Callee            | Location                                                         |
| -----: | ------: | ------------: | --------------: | ----: | ----------------- | ---------------------------------------------------------------- |
| -37.4% | -1.41ms |   6.4% → 4.2% |   3.8ms → 2.4ms |     1 | `StrFormatStyle`  | `/usr/lib/python3.11/logging/__init__.py:454`                    |
|  -6.6% | -1.24ms | 31.9% → 31.0% | 18.7ms → 17.4ms |     1 | `Specifier`       | `/venv/lib/python3.11/site-packages/packaging/specifiers.py:236` |
| -86.2% | -1.22ms |   2.4% → 0.3% |   1.4ms → 0.2ms |     1 | `BasePattern`     | `./blib2to3/pytree.py:509 → 498`                                 |
| +41.8% | +1.00ms |   4.1% → 6.0% |   2.4ms → 3.4ms |     9 | `__new__`         | `/usr/lib/python3.11/enum.py:488`                                |
| +23.9% | +0.50ms |   3.5% → 4.6% |   2.1ms → 2.6ms |     1 | `_WindowsFlavour` | `/usr/lib/python3.11/pathlib.py:111`                             |

##### `isinstance` (`builtins`)

| Change |   Delta |    % |          Time | Calls | Callee              | Location           |
| -----: | ------: | ---: | ------------: | ----: | ------------------- | ------------------ |
| +16.9% | +0.06ms | 0.1% | 0.3ms → 0.4ms |    39 | `__instancecheck__` | `<frozen abc>:117` |

##### `<method 'join' of 'str' objects>` (`builtins`)

| Change |    Delta |             % |            Time |   Calls | Callee           | Location                                          |
| -----: | -------: | ------------: | --------------: | ------: | ---------------- | ------------------------------------------------- |
|  +1.0% | +33.21ms | 95.1% → 96.2% |   3.17s → 3.21s | 195,574 | `_stringify_ast` | `./black/parsing.py:174 → 182`                    |
|  +4.1% |  +1.79µs |         <0.1% | 43.2µs → 45.0µs |      32 | `<genexpr>`      | `/usr/lib/python3.11/dataclasses.py:603`          |
|  +5.6% |  +1.54µs |         <0.1% | 27.7µs → 29.3µs |      53 | `<genexpr>`      | `/usr/lib/python3.11/collections/__init__.py:422` |
| -10.2% |  -1.38µs |         <0.1% | 13.5µs → 12.1µs |      21 | `Leaf.__str__`   | `./blib2to3/pytree.py:440 → 429`                  |
|  -6.5% |  -1.17µs |         <0.1% | 17.8µs → 16.7µs |       3 | `Node.__str__`   | `./blib2to3/pytree.py:287 → 276`                  |

##### `hasattr` (`builtins`)

| Change |   Delta |             % |          Time |    Calls | Callee                      | Location                             |
| -----: | ------: | ------------: | ------------: | -------: | --------------------------- | ------------------------------------ |
| -51.5% | -0.38ms | 41.1% → 25.8% | 0.7ms → 0.4ms | 131 → 65 | `_GenericAlias.__getattr__` | `/usr/lib/python3.11/typing.py:1267` |

##### `match` (`/usr/lib/python3.11/re/__init__.py:163`)

| Change |   Delta |             % |          Time | Calls | Callee                                     | Location                                 |
| -----: | ------: | ------------: | ------------: | ----: | ------------------------------------------ | ---------------------------------------- |
| -71.3% | -6.24ms | 48.6% → 44.6% | 8.7ms → 2.5ms | 1,283 | `_compile`                                 | `/usr/lib/python3.11/re/__init__.py:272` |
| -84.0% | -5.86ms | 38.8% → 19.8% | 7.0ms → 1.1ms | 1,283 | `<method 'match' of 're.Pattern' objects>` | `builtins`                               |

##### `compile` (`/usr/lib/python3.11/re/_compiler.py:738`)

| Change |    Delta |             % |            Time | Calls | Callee         | Location                                  |
| -----: | -------: | ------------: | --------------: | ----: | -------------- | ----------------------------------------- |
| -11.8% |  -7.42ms | 66.3% → 65.8% | 62.9ms → 55.5ms |    60 | `parse`        | `/usr/lib/python3.11/re/_parser.py:970`   |
| -10.2% |  -3.15ms | 32.6% → 32.9% | 30.9ms → 27.8ms |    60 | `_code`        | `/usr/lib/python3.11/re/_compiler.py:571` |
| -16.7% | -33.01µs |          0.2% |           0.2ms |   120 | `State.groups` | `/usr/lib/python3.11/re/_parser.py:79`    |
|  -7.9% |  -7.04µs |          0.1% |           0.1ms |    60 | `isstring`     | `/usr/lib/python3.11/re/_compiler.py:568` |
|  +2.5% |  +3.29µs |   0.1% → 0.2% |           0.1ms |    60 | `compile`      | `_sre`                                    |

##### `compile` (`/usr/lib/python3.11/re/__init__.py:225`)

| Change |   Delta |     % |            Time | Calls | Callee     | Location                                 |
| -----: | ------: | ----: | --------------: | ----: | ---------- | ---------------------------------------- |
| -10.6% | -9.96ms | 99.9% | 93.9ms → 84.0ms |    57 | `_compile` | `/usr/lib/python3.11/re/__init__.py:272` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py:272`)

| Change |    Delta |             % |            Time |         Calls | Callee              | Location                                  |
| -----: | -------: | ------------: | --------------: | ------------: | ------------------- | ----------------------------------------- |
| -11.1% | -10.53ms | 84.3% → 81.3% | 94.8ms → 84.3ms |            60 | `compile`           | `/usr/lib/python3.11/re/_compiler.py:738` |
|  -2.3% | -48.63µs |   1.9% → 2.0% |           2.1ms | 2,430 → 2,425 | `isinstance`        | `builtins`                                |
| +60.9% | +39.42µs |          0.1% |           0.1ms |            23 | `property.__get__`  | `/usr/lib/python3.11/enum.py:192`         |
|  -2.7% | -23.46µs |          0.8% |           0.9ms |           120 | `RegexFlag.__and__` | `/usr/lib/python3.11/enum.py:1504`        |
|  -8.5% |  -9.67µs |          0.1% |           0.1ms |            60 | `isstring`          | `/usr/lib/python3.11/re/_compiler.py:568` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>:1209`)

| Change |   Delta |             % |            Time | Calls | Callee                               | Location                            |
| -----: | ------: | ------------: | --------------: | ----: | ------------------------------------ | ----------------------------------- |
| -12.2% | -7.94ms | 99.8% → 99.7% | 65.2ms → 57.3ms |    10 | `_call_with_frames_removed`          | `<frozen importlib._bootstrap>:233` |
| +13.9% | +5.46µs |          0.1% | 39.4µs → 44.9µs |    54 | `hasattr`                            | `builtins`                          |
| +18.3% | +2.00µs |         <0.1% | 10.9µs → 12.9µs |    10 | `<method 'format' of 'str' objects>` | `builtins`                          |
|  +0.2% | +0.05µs |         <0.1% |          23.2µs |    54 | `isinstance`                         | `builtins`                          |

##### `_parse_sub` (`/usr/lib/python3.11/re/_parser.py:447`)

| Change |    Delta |             % |            Time | Calls | Callee                   | Location                                |
| -----: | -------: | ------------: | --------------: | ----: | ------------------------ | --------------------------------------- |
| -12.1% |  -7.45ms | 99.0% → 98.9% | 61.5ms → 54.0ms |   616 | `_parse`                 | `/usr/lib/python3.11/re/_parser.py:507` |
|  -8.0% |  -0.05ms |   1.0% → 1.1% |   0.7ms → 0.6ms |   616 | `Tokenizer.match`        | `/usr/lib/python3.11/re/_parser.py:247` |
|  -7.0% | -37.53µs |          0.9% |           0.5ms |   361 | `Tokenizer.tell`         | `/usr/lib/python3.11/re/_parser.py:284` |
|  -7.2% | -27.92µs |   0.6% → 0.7% |           0.4ms |   267 | `SubPattern.__getitem__` | `/usr/lib/python3.11/re/_parser.py:162` |
|  -7.2% | -22.35µs |          0.5% |           0.3ms |   225 | `SubPattern.__len__`     | `/usr/lib/python3.11/re/_parser.py:158` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py:507`)

| Change |   Delta |             % |            Time | Calls | Callee                   | Location                                |
| -----: | ------: | ------------: | --------------: | ----: | ------------------------ | --------------------------------------- |
| -11.2% | -5.74ms | 83.7% → 84.6% | 51.4ms → 45.7ms |   301 | `_parse_sub`             | `/usr/lib/python3.11/re/_parser.py:447` |
| -17.7% | -2.64ms | 24.4% → 22.8% | 15.0ms → 12.3ms | 8,345 | `Tokenizer.get`          | `/usr/lib/python3.11/re/_parser.py:252` |
| -23.7% | -0.96ms |   6.6% → 5.7% |   4.1ms → 3.1ms |   150 | `State.closegroup`       | `/usr/lib/python3.11/re/_parser.py:94`  |
| -13.8% | -0.76ms |   9.0% → 8.8% |   5.5ms → 4.8ms | 3,059 | `SubPattern.__getitem__` | `/usr/lib/python3.11/re/_parser.py:162` |
| -23.1% | -0.63ms |   4.4% → 3.9% |   2.7ms → 2.1ms | 1,517 | `SubPattern.append`      | `/usr/lib/python3.11/re/_parser.py:170` |

##### `parse` (`/usr/lib/python3.11/re/_parser.py:970`)

| Change |    Delta |             % |            Time | Calls | Callee               | Location                                |
| -----: | -------: | ------------: | --------------: | ----: | -------------------- | --------------------------------------- |
| -12.0% |  -7.46ms | 98.7% → 98.4% | 62.1ms → 54.6ms |    60 | `_parse_sub`         | `/usr/lib/python3.11/re/_parser.py:447` |
|  +8.5% | +10.79µs |          0.2% |           0.1ms |    60 | `fix_flags`          | `/usr/lib/python3.11/re/_parser.py:954` |
| -10.5% |  -6.08µs |          0.1% |           0.1ms |    60 | `State.__init__`     | `/usr/lib/python3.11/re/_parser.py:73`  |
|  -1.1% |  -2.92µs |   0.4% → 0.5% |           0.3ms |    60 | `Tokenizer.__init__` | `/usr/lib/python3.11/re/_parser.py:222` |

##### `Logger.debug` (`/usr/lib/python3.11/logging/__init__.py:1467`)

| Change |   Delta |             % |            Time |  Calls | Callee                | Location                                       |
| -----: | ------: | ------------: | --------------: | -----: | --------------------- | ---------------------------------------------- |
|  +7.0% | +2.96ms | 31.5% → 35.6% | 42.4ms → 45.3ms | 78,274 | `Logger.isEnabledFor` | `/usr/lib/python3.11/logging/__init__.py:1734` |

##### `inner` (`/usr/lib/python3.11/typing.py:338`)

| Change |   Delta |             % |          Time |     Calls | Callee                             | Location                             |
| -----: | ------: | ------------: | ------------: | --------: | ---------------------------------- | ------------------------------------ |
| -48.6% | -2.60ms | 21.5% → 15.1% | 5.3ms → 2.8ms |   87 → 41 | `_SpecialGenericAlias.__getitem__` | `/usr/lib/python3.11/typing.py:1531` |
| -97.7% | -2.18ms |   8.9% → 0.3% | 2.2ms → 0.1ms |    26 → 1 | `_TupleType.__getitem__`           | `/usr/lib/python3.11/typing.py:1615` |
| -80.3% | -1.87ms |   9.3% → 2.5% | 2.3ms → 0.5ms | 369 → 186 | `_CallableGenericAlias.__hash__`   | `/usr/lib/python3.11/typing.py:1351` |
| -13.4% | -0.93ms | 27.9% → 33.0% | 7.0ms → 6.0ms |        96 | `_SpecialForm.__getitem__`         | `/usr/lib/python3.11/typing.py:461`  |
| -36.4% | -0.15ms |   1.7% → 1.5% | 0.4ms → 0.3ms |   64 → 58 | `_UnionGenericAlias.__hash__`      | `/usr/lib/python3.11/typing.py:1637` |

##### `<module>` (`/usr/lib/python3.11/logging/__init__.py:1`)

|  Change |    Delta |             % |           Time | Calls | Callee                    | Location                                       |
| ------: | -------: | ------------: | -------------: | ----: | ------------------------- | ---------------------------------------------- |
|  -54.2% |  -3.71ms | 54.6% → 41.7% |  6.8ms → 3.1ms |     2 | `_find_and_load`          | `<frozen importlib._bootstrap>:1167`           |
|  -25.7% |  -1.37ms | 42.6% → 52.7% |  5.3ms → 4.0ms |    18 | `__build_class__`         | `builtins`                                     |
| +106.1% | +48.00µs |   0.4% → 1.2% | 45.3µs → 0.1ms |     1 | `_StderrHandler.__init__` | `/usr/lib/python3.11/logging/__init__.py:1243` |
|  -96.4% | -34.37µs |  0.3% → <0.1% | 35.7µs → 1.3µs |     2 | `hasattr`                 | `builtins`                                     |
|  -74.6% | -24.83µs |   0.3% → 0.1% | 33.3µs → 8.5µs |     1 | `Manager.__init__`        | `/usr/lib/python3.11/logging/__init__.py:1308` |

##### `_code` (`/usr/lib/python3.11/re/_compiler.py:571`)

| Change |   Delta |             % |            Time | Calls | Callee                                | Location                                  |
| -----: | ------: | ------------: | --------------: | ----: | ------------------------------------- | ----------------------------------------- |
| -10.9% | -2.99ms | 88.7% → 88.1% | 27.4ms → 24.4ms |    60 | `_compile`                            | `/usr/lib/python3.11/re/_compiler.py:37`  |
|  -5.9% | -0.19ms | 10.4% → 10.9% |   3.2ms → 3.0ms |    60 | `_compile_info`                       | `/usr/lib/python3.11/re/_compiler.py:509` |
|  +0.7% | +0.21µs |          0.1% | 27.5µs → 27.7µs |    60 | `<method 'append' of 'list' objects>` | `builtins`                                |

##### `_compile` (`/usr/lib/python3.11/re/_compiler.py:37`)

| Change |   Delta |             % |            Time | Calls | Callee                                | Location                                  |
| -----: | ------: | ------------: | --------------: | ----: | ------------------------------------- | ----------------------------------------- |
| -10.4% | -2.59ms | 91.0% → 91.5% | 25.0ms → 22.4ms |   902 | `_compile`                            | `/usr/lib/python3.11/re/_compiler.py:37`  |
| -28.0% | -0.45ms |   5.8% → 4.7% |   1.6ms → 1.2ms | 2,830 | `len`                                 | `builtins`                                |
| -11.9% | -0.37ms | 11.2% → 11.0% |   3.1ms → 2.7ms | 6,517 | `<method 'append' of 'list' objects>` | `builtins`                                |
| -11.2% | -0.23ms |   7.7% → 7.6% |   2.1ms → 1.9ms |   359 | `_simple`                             | `/usr/lib/python3.11/re/_compiler.py:396` |
| -11.8% | -0.20ms |          6.3% |   1.7ms → 1.5ms |   320 | `_compile_charset`                    | `/usr/lib/python3.11/re/_compiler.py:214` |

##### `_SpecialGenericAlias.copy_with` (`/usr/lib/python3.11/typing.py:1540`)

| Change |   Delta |             % |          Time |    Calls | Callee                   | Location                             |
| -----: | ------: | ------------: | ------------: | -------: | ------------------------ | ------------------------------------ |
| -61.8% | -2.79ms | 96.0% → 94.2% | 4.5ms → 1.7ms | 113 → 42 | `_GenericAlias.__init__` | `/usr/lib/python3.11/typing.py:1333` |

##### `Tokenizer.get` (`/usr/lib/python3.11/re/_parser.py:252`)

| Change |   Delta |             % |          Time | Calls | Callee             | Location                                |
| -----: | ------: | ------------: | ------------: | ----: | ------------------ | --------------------------------------- |
| -14.7% | -0.77ms | 34.8% → 36.0% | 5.2ms → 4.5ms | 8,375 | `Tokenizer.__next` | `/usr/lib/python3.11/re/_parser.py:231` |

##### `_GenericAlias.__init__` (`/usr/lib/python3.11/typing.py:1333`)

| Change |    Delta |             % |          Time |     Calls | Callee                             | Location                             |
| -----: | -------: | ------------: | ------------: | --------: | ---------------------------------- | ------------------------------------ |
| -28.1% |  -1.02ms | 37.8% → 37.5% | 3.6ms → 2.6ms | 234 → 163 | `_SpecialGenericAlias.__init__`    | `/usr/lib/python3.11/typing.py:1238` |
| -24.1% |  -0.61ms | 26.4% → 27.6% | 2.5ms → 1.9ms | 777 → 564 | `_SpecialGenericAlias.__setattr__` | `/usr/lib/python3.11/typing.py:1277` |
| -36.6% |  -0.56ms | 15.9% → 13.9% | 1.5ms → 1.0ms | 234 → 163 | `_collect_parameters`              | `/usr/lib/python3.11/typing.py:245`  |
| -34.4% |  -0.11ms |   3.2% → 2.9% | 0.3ms → 0.2ms | 626 → 434 | `<genexpr>`                        | `/usr/lib/python3.11/typing.py:1338` |
| -37.4% | -41.79µs |   1.2% → 1.0% |         0.1ms | 234 → 163 | `isinstance`                       | `builtins`                           |

##### `_SpecialGenericAlias.__getitem__` (`/usr/lib/python3.11/typing.py:1531`)

| Change |    Delta |             % |            Time |    Calls | Callee                           | Location                             |
| -----: | -------: | ------------: | --------------: | -------: | -------------------------------- | ------------------------------------ |
| -47.0% |  -1.59ms | 63.3% → 65.3% |   3.4ms → 1.8ms |  87 → 41 | `_SpecialGenericAlias.copy_with` | `/usr/lib/python3.11/typing.py:1540` |
| -57.8% |  -0.79ms | 25.4% → 20.9% |   1.4ms → 0.6ms | 194 → 86 | `<genexpr>`                      | `/usr/lib/python3.11/typing.py:1536` |
| -38.4% |  -0.05ms |   2.5% → 3.0% |           0.1ms |  87 → 41 | `_check_generic`                 | `/usr/lib/python3.11/typing.py:266`  |
| -40.3% | -17.83µs |   0.8% → 1.0% | 44.3µs → 26.5µs |  87 → 41 | `isinstance`                     | `builtins`                           |

##### `__init_subclass__` (`/usr/lib/python3.11/string.py:69`)

| Change |   Delta |             % |            Time | Calls | Callee                                             | Location                                 |
| -----: | ------: | ------------: | --------------: | ----: | -------------------------------------------------- | ---------------------------------------- |
| -60.1% | -2.44ms | 98.4% → 96.2% |   4.1ms → 1.6ms |     1 | `compile`                                          | `/usr/lib/python3.11/re/__init__.py:225` |
|  +0.9% | +0.42µs |   1.1% → 2.8% | 47.3µs → 47.8µs |     1 | `RegexFlag.__or__`                                 | `/usr/lib/python3.11/enum.py:1494`       |
|  +4.9% | +0.29µs |   0.1% → 0.4% |   5.9µs → 6.2µs |     1 | `escape`                                           | `/usr/lib/python3.11/re/__init__.py:253` |
| +16.6% | +0.08µs |         <0.1% |   0.5µs → 0.6µs |     1 | `<method '__init_subclass__' of 'object' objects>` | `builtins`                               |

##### `_TupleType.__getitem__` (`/usr/lib/python3.11/typing.py:1615`)

|  Change |    Delta |             % |           Time |  Calls | Callee                           | Location                             |
| ------: | -------: | ------------: | -------------: | -----: | -------------------------------- | ------------------------------------ |
|  -97.3% |  -1.29ms | 59.4% → 71.4% | 1.3ms → 36.3µs | 26 → 1 | `_SpecialGenericAlias.copy_with` | `/usr/lib/python3.11/typing.py:1540` |
| removed |  -0.73ms |  32.7% → 0.0% |    0.7ms → 0ms | 81 → 0 | `<genexpr>`                      | `/usr/lib/python3.11/typing.py:1624` |
|  -97.0% | -13.71µs |   0.6% → 0.8% | 14.1µs → 0.4µs | 26 → 1 | `len`                            | `builtins`                           |
|  -96.1% | -10.29µs |   0.5% → 0.8% | 10.7µs → 0.4µs | 26 → 1 | `isinstance`                     | `builtins`                           |
|  -44.5% |  -6.38µs |  0.6% → 15.7% | 14.3µs → 8.0µs |  4 → 2 | `<genexpr>`                      | `/usr/lib/python3.11/typing.py:1621` |
