# Execution time profile diff

Spent 23.2ms → 34.8ms (+11.57ms, +49.9%) over 34,814 → 34,955 calls (0.7µs → 1.0µs per call).

| Category         |  Change |   Delta |             % |            Time |           Calls |
| ---------------- | ------: | ------: | ------------: | --------------: | --------------: |
| Ours             |   +5.4% | +0.87ms | 69.0% → 48.5% | 16.0ms → 16.9ms | 17,681 → 17,711 |
| Native           | +132.5% | +5.53ms | 18.0% → 27.9% |   4.2ms → 9.7ms | 13,148 → 13,205 |
| Standard library | +119.8% | +2.29ms |  8.3% → 12.1% |   1.9ms → 4.2ms |   2,747 → 2,801 |
| Third-party      | +262.5% | +2.88ms |  4.7% → 11.4% |   1.1ms → 4.0ms |           1,238 |

Paths starting with `./` or `../` are relative to `/src/black/src/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
└── 23.2ms → 34.8ms (100.0%) Command.__call__ at /venv/lib/python3.13/site-packages/click/core.py:1651
    └── 23.2ms → 34.7ms (100.0%) Command.main at 1483
        ├── … 20.8ms → 26.0ms (89.9% → 74.8%) main at ./black/__init__.py:244 → 240
        │   ├── 19.6ms → 23.8ms (84.7% → 68.3%) reformat_one at 860 → 865
        │   │   ├── 18.9ms → 17.8ms (81.7% → 51.2%) format_file_in_place at 917 → 922
        │   │   │   ├── 18.7ms → 17.4ms (80.6% → 50.0%) format_file_contents at 1054 → 1059
        │   │   │   │   ├── 13.6ms → 11.9ms (58.7% → 34.1%) format_str at 1189 → 1168
        │   │   │   │   │   └── 13.6ms → 11.8ms (58.6% → 34.1%, self 0.6% → 0.4%) _format_str_once at 1236 → 1215
        │   │   │   │   │       ├── … 4.0ms → 5.1ms (17.5% → 14.6%, self 1.5% → 1.2%, self 2.1% → 1.6% globally) Driver.parse_tokens at ./blib2to3/pgen2/driver.py:114
        │   │   │   │   │       │   └── 3.7ms → 4.7ms (15.9% → 13.4%) 13 more callees, led by (9.4% → 7.5%) Parser.addtoken at ./blib2to3/pgen2/parse.py:242 → 230
        │   │   │   │   │       ├── 3.7ms → 0.2ms (16.2% → 0.6%) normalize_fmt_off at ./black/comments.py:168
        │   │   │   │   │       │   └── 3.7ms → 0.2ms (16.1% → 0.6%) convert_one_fmt_off_pair at 177
        │   │   │   │   │       │       └── 3.6ms → 0.1ms (15.6% → 0.3%, self 15.5% → 0.3%) Base.leaves at ./blib2to3/pytree.py:221 → 210
        │   │   │   │   │       └── 5.6ms → 6.3ms (24.0% → 18.0%) 15 more callees, led by (14.8% → 11.7%) Visitor.visit at ./black/nodes.py:163 → 152
        │   │   │   │   └── 5.1ms → 5.5ms (22.0% → 15.8%) check_stability_and_equivalence at 1037 → 1042
        │   │   │   │       └── 5.1ms → 5.5ms (21.9% → 15.8%) 2 more callees, led by (16.2% → 12.3%) assert_stable at 1557 → 1543
        │   │   │   ├── 0.1ms → 0.2ms (0.4% → 0.6%, self 0.4% → 0.5%) open at _io
        │   │   │   └── 0.1ms (0.2%) decode_bytes at 1290 → 1269
        │   │   ├── … 11.2µs → 2.5ms (<0.1% → 7.1%, self <0.1% → 7.1%) Mode.get_cache_key at ./black/mode.py:258 → 263
        │   │   ├── … 14.2µs → 2.3ms (0.1% → 6.7%, self 0.1% → 7.8% globally) write at _io.TextIOWrapper
        │   │   └── 0.5ms → 0.8ms (2.3% → 2.4%) 5 more callees, led by (2.1% → 2.3%) Cache.write at ./black/cache.py:132
        │   └── 1.2ms → 2.2ms (5.0% → 6.3%) 12 more callees, led by (4.6% → 4.8%) get_sources at 724 → 729
        └── 2.3ms → 8.6ms (9.7% → 24.8%) Command.make_context at 1330
            └── 2.2ms → 8.5ms (9.5% → 24.5%) Command.parse_args at 1367
                ├── 1.4ms → 5.2ms (6.2% → 14.9%, self 0.4% → 1.3%) Parameter.handle_parse_result at 2763
                │   └── 1.3ms → 4.7ms (5.8% → 13.6%) 10 more callees, led by (4.4% → 9.6%) Option.process_value at 3683
                ├── 0.6ms → 2.6ms (2.6% → 7.5%) Command.make_parser at 1227
                │   ├── 0.4ms → 1.5ms (1.6% → 4.4%) Command.get_params at 1103
                │   │   ├── 0.3ms → 1.2ms (1.1% → 3.5%) Command.get_help_option at 1193
                │   │   │   ├── … 45.2µs → 0.6ms (0.2% → 1.8%) convert_type at /venv/lib/python3.13/site-packages/click/types.py:1356
                │   │   │   │   └── 37.9µs → 0.6ms (0.2% → 1.8%, self <0.1% → 1.2%, self 1.2% → 2.6% globally) isinstance at builtins
                │   │   │   │       └── … 30.5µs → 0.1ms (0.1% → 0.4%) _abc_subclasscheck at _abc
                │   │   │   └── 0.2ms → 0.4ms (0.7% → 1.2%) 4 more callees, led by (0.5% → 1.1%) help_option at /venv/lib/python3.13/site-packages/click/decorators.py:601
                │   │   └── 0.1ms → 0.2ms (0.4% → 0.7%) 4 more callees, led by (0.3% → 0.6%) Counter.__init__ at /usr/local/lib/python3.13/collections/__init__.py:602
                │   └── 0.2ms → 1.0ms (0.9% → 2.8%) Option.add_to_parser at 3325
                │       └── 0.2ms → 0.8ms (0.7% → 2.4%, self 0.2% → 0.8%) _OptionParser.add_option at /venv/lib/python3.13/site-packages/click/parser.py:265
                │           └── 0.1ms → 0.5ms (0.4% → 1.5%, self 0.3% → 0.9%) _Option.__init__ at 128
                │               ├── 23.3µs → 0.1ms (0.1% → 0.3%) _split_opt at 111
                │               └── 4.3µs → 20.3µs (<0.1% → 0.1%, self 0.9% globally) len at builtins
                └── 0.1ms → 0.6ms (0.6% → 1.8%) 5 more callees, led by (0.2% → 0.9%) Command.get_params at 1103
```

## Hottest functions

### Self time

#### Regressions

Functions with the largest increase in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

|    Change |   Delta |            % |           Time | Calls | Function                        | Location                                                 |
| --------: | ------: | -----------: | -------------: | ----: | ------------------------------- | -------------------------------------------------------- |
| +10346.0% | +2.67ms |  0.1% → 7.8% | 25.8µs → 2.7ms |     7 | `write`                         | `_io.TextIOWrapper`                                      |
| +38141.1% | +2.45ms | <0.1% → 7.1% |  6.4µs → 2.5ms |     1 | `Mode.get_cache_key`            | `./black/mode.py:258 → 263`                              |
|   +232.4% | +0.62ms |  1.2% → 2.6% |  0.3ms → 0.9ms | 2,031 | `isinstance`                    | `builtins`                                               |
|   +117.8% | +0.39ms |  1.4% → 2.1% |  0.3ms → 0.7ms |    16 | `stat`                          | `posix`                                                  |
|   +375.0% | +0.35ms |  0.4% → 1.3% |  0.1ms → 0.4ms |    30 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763`  |
|   +434.3% | +0.27ms |  0.3% → 0.9% |  0.1ms → 0.3ms |    31 | `_Option.__init__`              | `/venv/lib/python3.13/site-packages/click/parser.py:128` |
|    +36.1% | +0.26ms |  3.1% → 2.8% |  0.7ms → 1.0ms |   158 | `generate_tokens`               | `./blib2to3/pgen2/tokenize.py:565 → 554`                 |
|  +1070.8% | +0.22ms |  0.1% → 0.7% | 20.8µs → 0.2ms |    29 | `Option.consume_value`          | `/venv/lib/python3.13/site-packages/click/core.py:3627`  |
|   +374.7% | +0.21ms |  0.2% → 0.8% |  0.1ms → 0.3ms |    31 | `_OptionParser.add_option`      | `/venv/lib/python3.13/site-packages/click/parser.py:265` |
|   +250.4% | +0.18ms |  0.3% → 0.7% |  0.1ms → 0.3ms |    42 | `_abc_subclasscheck`            | `_abc`                                                   |
|    +83.8% | +0.18ms |  0.9% → 1.2% |  0.2ms → 0.4ms |    23 | `_parse`                        | `/usr/local/lib/python3.13/re/_parser.py:511`            |
|   +135.1% | +0.18ms |  0.6% → 0.9% |  0.1ms → 0.3ms |    26 | `_compile`                      | `/usr/local/lib/python3.13/re/_compiler.py:37`           |
|    +21.7% | +0.16ms |  3.2% → 2.6% |  0.8ms → 0.9ms |   437 | `match`                         | `re.Pattern`                                             |
|    +16.7% | +0.16ms |  4.0% → 3.1% |  0.9ms → 1.1ms |   150 | `Parser._addtoken`              | `./blib2to3/pgen2/parse.py:290 → 278`                    |
|   +328.4% | +0.14ms |  0.2% → 0.5% | 43.8µs → 0.2ms |    30 | `Parameter.consume_value`       | `/venv/lib/python3.13/site-packages/click/core.py:2518`  |
|    +85.2% | +0.12ms |  0.6% → 0.8% |  0.1ms → 0.3ms |   300 | `Visitor.visit_default`         | `./black/nodes.py:187 → 176`                             |
|   +237.0% | +0.12ms |  0.2% → 0.5% |  0.1ms → 0.2ms |    30 | `Parameter.process_value`       | `/venv/lib/python3.13/site-packages/click/core.py:2640`  |
|    +39.2% | +0.12ms |  1.3% → 1.2% |  0.3ms → 0.4ms | 2,200 | `append`                        | `list`                                                   |
|   +101.8% | +0.11ms |  0.5% → 0.7% |  0.1ms → 0.2ms |     4 | `open`                          | `_io`                                                    |
|    +23.7% | +0.10ms |  1.8% → 1.5% |  0.4ms → 0.5ms |   300 | `LineGenerator.visit_default`   | `./black/linegen.py:134`                                 |

##### Ours

|    Change |    Delta |            % |           Time | Calls | Function                              | Location                                 |
| --------: | -------: | -----------: | -------------: | ----: | ------------------------------------- | ---------------------------------------- |
| +38141.1% |  +2.45ms | <0.1% → 7.1% |  6.4µs → 2.5ms |     1 | `Mode.get_cache_key`                  | `./black/mode.py:258 → 263`              |
|    +36.1% |  +0.26ms |  3.1% → 2.8% |  0.7ms → 1.0ms |   158 | `generate_tokens`                     | `./blib2to3/pgen2/tokenize.py:565 → 554` |
|    +16.7% |  +0.16ms |  4.0% → 3.1% |  0.9ms → 1.1ms |   150 | `Parser._addtoken`                    | `./blib2to3/pgen2/parse.py:290 → 278`    |
|    +85.2% |  +0.12ms |  0.6% → 0.8% |  0.1ms → 0.3ms |   300 | `Visitor.visit_default`               | `./black/nodes.py:187 → 176`             |
|    +23.7% |  +0.10ms |  1.8% → 1.5% |  0.4ms → 0.5ms |   300 | `LineGenerator.visit_default`         | `./black/linegen.py:134`                 |
|    +19.7% |  +0.07ms |  1.6% → 1.3% |          0.4ms |   495 | `Parser.pop`                          | `./blib2to3/pgen2/parse.py:398 → 386`    |
|   +665.0% |  +0.07ms | <0.1% → 0.2% | 11.0µs → 0.1ms |    12 | `LineGenerator.visit_INDENT`          | `./black/linegen.py:179`                 |
|    +14.4% |  +0.07ms |  2.1% → 1.6% |  0.5ms → 0.6ms |     3 | `Driver.parse_tokens`                 | `./blib2to3/pgen2/driver.py:114`         |
|   +225.5% |  +0.07ms |  0.1% → 0.3% | 30.5µs → 0.1ms |     1 | `find_project_root`                   | `./black/files.py:56 → 53`               |
|    +17.3% |  +0.07ms |  1.7% → 1.3% |  0.4ms → 0.5ms |   138 | `Line.append`                         | `./black/lines.py:63 → 52`               |
|    +15.7% |  +0.06ms |  1.7% → 1.3% |  0.4ms → 0.5ms |   645 | `convert`                             | `./blib2to3/pytree.py:486 → 475`         |
|    +18.6% |  +0.06ms |  1.4% → 1.1% |  0.3ms → 0.4ms |   135 | `BracketTracker.mark`                 | `./black/brackets.py:70`                 |
|    +22.0% |  +0.05ms |  1.0% → 0.8% |  0.2ms → 0.3ms |   492 | `Parser.push`                         | `./blib2to3/pgen2/parse.py:386 → 374`    |
|    +68.3% |  +0.05ms |  0.3% → 0.4% |          0.1ms |   369 | `is_fstring_start.<locals>.<genexpr>` | `./blib2to3/pgen2/tokenize.py:471 → 460` |
|    +28.9% | +45.82µs |  0.7% → 0.6% |          0.2ms |    21 | `normalize_invisible_parens`          | `./black/linegen.py:1328 → 1344`         |
|    +20.4% | +42.56µs |  0.9% → 0.7% |  0.2ms → 0.3ms |   180 | `generate_comments`                   | `./black/comments.py:52`                 |
|    +20.5% | +40.32µs |  0.8% → 0.7% |          0.2ms |   651 | `Base.changed`                        | `./blib2to3/pytree.py:171 → 160`         |
|    +45.0% | +35.08µs |         0.3% |          0.1ms |    84 | `Node.__init__`                       | `./blib2to3/pytree.py:248 → 237`         |
|    +88.5% | +33.54µs |         0.2% | 37.9µs → 0.1ms |     1 | `main`                                | `./black/__init__.py:244 → 240`          |
|    +30.6% | +30.59µs |         0.4% |          0.1ms |   180 | `Leaf.__init__`                       | `./blib2to3/pytree.py:400 → 389`         |

##### Native

|    Change |    Delta |            % |            Time | Calls | Function             | Location            |
| --------: | -------: | -----------: | --------------: | ----: | -------------------- | ------------------- |
| +10346.0% |  +2.67ms |  0.1% → 7.8% |  25.8µs → 2.7ms |     7 | `write`              | `_io.TextIOWrapper` |
|   +232.4% |  +0.62ms |  1.2% → 2.6% |   0.3ms → 0.9ms | 2,031 | `isinstance`         | `builtins`          |
|   +117.8% |  +0.39ms |  1.4% → 2.1% |   0.3ms → 0.7ms |    16 | `stat`               | `posix`             |
|   +250.4% |  +0.18ms |  0.3% → 0.7% |   0.1ms → 0.3ms |    42 | `_abc_subclasscheck` | `_abc`              |
|    +21.7% |  +0.16ms |  3.2% → 2.6% |   0.8ms → 0.9ms |   437 | `match`              | `re.Pattern`        |
|    +39.2% |  +0.12ms |  1.3% → 1.2% |   0.3ms → 0.4ms | 2,200 | `append`             | `list`              |
|   +101.8% |  +0.11ms |  0.5% → 0.7% |   0.1ms → 0.2ms |     4 | `open`               | `_io`               |
|    +41.6% |  +0.09ms |         0.9% |   0.2ms → 0.3ms | 1,955 | `len`                | `builtins`          |
|   +272.0% |  +0.07ms |  0.1% → 0.3% |  26.8µs → 0.1ms |     4 | `_count_elements`    | `_collections`      |
|    +88.1% |  +0.06ms |  0.3% → 0.4% |           0.1ms |   391 | `get`                | `dict`              |
|   +139.5% |  +0.06ms |  0.2% → 0.3% |  41.3µs → 0.1ms |     9 | `lstat`              | `posix`             |
|    +47.9% |  +0.06ms |         0.5% |   0.1ms → 0.2ms |   315 | `next`               | `builtins`          |
|    +38.9% |  +0.05ms |  0.6% → 0.5% |   0.1ms → 0.2ms |     3 | `mkdir`              | `posix`             |
|    +68.0% | +49.51µs |  0.3% → 0.4% |           0.1ms |   297 | `__new__`            | `type`              |
|  +1495.5% | +47.96µs | <0.1% → 0.1% |   3.2µs → 0.1ms |     8 | `encode`             | `str`               |
|   +113.2% | +40.96µs |         0.2% |  36.2µs → 0.1ms |     1 | `openssl_sha256`     | `_hashlib`          |
|   +262.2% | +39.87µs |  0.1% → 0.2% |  15.2µs → 0.1ms |    10 | `_abc_instancecheck` | `_abc`              |
|   +115.6% | +38.62µs |  0.1% → 0.2% |  33.4µs → 0.1ms |   190 | `add`                | `set`               |
|   +495.4% | +31.79µs | <0.1% → 0.1% |  6.4µs → 38.2µs |    32 | `update`             | `set`               |
|   +196.0% | +31.67µs |         0.1% | 16.2µs → 47.8µs |   100 | `pop`                | `dict`              |

##### Standard library

|  Change |    Delta |            % |            Time | Calls | Function                                | Location                                                |
| ------: | -------: | -----------: | --------------: | ----: | --------------------------------------- | ------------------------------------------------------- |
|  +83.8% |  +0.18ms |  0.9% → 1.2% |   0.2ms → 0.4ms |    23 | `_parse`                                | `/usr/local/lib/python3.13/re/_parser.py:511`           |
| +135.1% |  +0.18ms |  0.6% → 0.9% |   0.1ms → 0.3ms |    26 | `_compile`                              | `/usr/local/lib/python3.13/re/_compiler.py:37`          |
| +201.3% |  +0.09ms |  0.2% → 0.4% |  42.5µs → 0.1ms |    45 | `PurePath.__str__`                      | `/usr/local/lib/python3.13/pathlib/_local.py:227`       |
|  +89.0% |  +0.08ms |  0.4% → 0.5% |   0.1ms → 0.2ms |   348 | `SubPattern.__getitem__`                | `/usr/local/lib/python3.13/re/_parser.py:167`           |
| +222.8% |  +0.07ms |  0.1% → 0.3% |  31.3µs → 0.1ms |    19 | `PurePath._parse_path`                  | `/usr/local/lib/python3.13/pathlib/_local.py:257`       |
| +138.7% |  +0.07ms |  0.2% → 0.3% |           0.1ms |    28 | `SubPattern.getwidth`                   | `/usr/local/lib/python3.13/re/_parser.py:177`           |
| +277.9% |  +0.07ms |  0.1% → 0.3% |  23.4µs → 0.1ms |    32 | `_GeneratorContextManagerBase.__init__` | `/usr/local/lib/python3.13/contextlib.py:108`           |
| +111.8% |  +0.06ms |  0.2% → 0.3% |           0.1ms |     4 | `_parse_sub`                            | `/usr/local/lib/python3.13/re/_parser.py:451`           |
| +162.1% |  +0.06ms |  0.2% → 0.3% |  36.8µs → 0.1ms |    32 | `PurePath.__init__`                     | `/usr/local/lib/python3.13/pathlib/_local.py:117`       |
| +235.9% |  +0.06ms |  0.1% → 0.2% |  25.0µs → 0.1ms |    31 | `PurePath.drive`                        | `/usr/local/lib/python3.13/pathlib/_local.py:289`       |
| +290.9% |  +0.06ms |  0.1% → 0.2% |  19.8µs → 0.1ms |    13 | `join`                                  | `<frozen posixpath>:72`                                 |
| +204.1% |  +0.05ms |  0.1% → 0.2% |  26.2µs → 0.1ms |    32 | `Path.__init__`                         | `/usr/local/lib/python3.13/pathlib/_local.py:498`       |
| +263.0% | +48.21µs |  0.1% → 0.2% |  18.3µs → 0.1ms |    32 | `contextmanager.<locals>.helper`        | `/usr/local/lib/python3.13/contextlib.py:303`           |
| +171.8% | +47.38µs |  0.1% → 0.2% |  27.6µs → 0.1ms |    28 | `PurePathBase.with_segments`            | `/usr/local/lib/python3.13/pathlib/_abc.py:130`         |
| +159.0% | +44.58µs |  0.1% → 0.2% |  28.0µs → 0.1ms |     4 | `realpath`                              | `<frozen posixpath>:388`                                |
| +489.0% | +42.58µs | <0.1% → 0.1% |   8.7µs → 0.1ms |     4 | `Counter.__init__`                      | `/usr/local/lib/python3.13/collections/__init__.py:602` |
| +793.7% | +42.00µs | <0.1% → 0.1% |  5.3µs → 47.3µs |     1 | `cleandoc`                              | `/usr/local/lib/python3.13/inspect.py:902`              |
| +201.5% | +37.62µs |  0.1% → 0.2% |  18.7µs → 0.1ms |    32 | `_GeneratorContextManager.__exit__`     | `/usr/local/lib/python3.13/contextlib.py:145`           |
| +265.4% | +36.49µs |         0.1% |  13.8µs → 0.1ms |    25 | `PurePath.__fspath__`                   | `/usr/local/lib/python3.13/pathlib/_local.py:166`       |
| +270.6% | +33.59µs |         0.1% | 12.4µs → 46.0µs |     2 | `_compile_info`                         | `/usr/local/lib/python3.13/re/_compiler.py:514`         |

##### Third-party

|   Change |    Delta |            % |            Time | Calls | Function                                       | Location                                                 |
| -------: | -------: | -----------: | --------------: | ----: | ---------------------------------------------- | -------------------------------------------------------- |
|  +375.0% |  +0.35ms |  0.4% → 1.3% |   0.1ms → 0.4ms |    30 | `Parameter.handle_parse_result`                | `/venv/lib/python3.13/site-packages/click/core.py:2763`  |
|  +434.3% |  +0.27ms |  0.3% → 0.9% |   0.1ms → 0.3ms |    31 | `_Option.__init__`                             | `/venv/lib/python3.13/site-packages/click/parser.py:128` |
| +1070.8% |  +0.22ms |  0.1% → 0.7% |  20.8µs → 0.2ms |    29 | `Option.consume_value`                         | `/venv/lib/python3.13/site-packages/click/core.py:3627`  |
|  +374.7% |  +0.21ms |  0.2% → 0.8% |   0.1ms → 0.3ms |    31 | `_OptionParser.add_option`                     | `/venv/lib/python3.13/site-packages/click/parser.py:265` |
|  +328.4% |  +0.14ms |  0.2% → 0.5% |  43.8µs → 0.2ms |    30 | `Parameter.consume_value`                      | `/venv/lib/python3.13/site-packages/click/core.py:2518`  |
|  +237.0% |  +0.12ms |  0.2% → 0.5% |   0.1ms → 0.2ms |    30 | `Parameter.process_value`                      | `/venv/lib/python3.13/site-packages/click/core.py:2640`  |
|  +368.5% |  +0.10ms |  0.1% → 0.4% |  26.4µs → 0.1ms |     2 | `Command.get_params`                           | `/venv/lib/python3.13/site-packages/click/core.py:1103`  |
|  +188.1% |  +0.10ms |  0.2% → 0.4% |           0.1ms |     2 | `Command.get_help_option_names`                | `/venv/lib/python3.13/site-packages/click/core.py:1178`  |
|  +302.0% |  +0.10ms |  0.1% → 0.4% |  31.6µs → 0.1ms |    29 | `Option.add_to_parser`                         | `/venv/lib/python3.13/site-packages/click/core.py:3325`  |
|  +262.0% |  +0.09ms |  0.1% → 0.3% |  32.7µs → 0.1ms |     1 | `Command.parse_args`                           | `/venv/lib/python3.13/site-packages/click/core.py:1367`  |
|  +365.8% |  +0.08ms |  0.1% → 0.3% |  22.0µs → 0.1ms |    29 | `Option.get_default`                           | `/venv/lib/python3.13/site-packages/click/core.py:3222`  |
|  +351.2% |  +0.07ms |  0.1% → 0.3% |  19.5µs → 0.1ms |    43 | `_split_opt`                                   | `/venv/lib/python3.13/site-packages/click/parser.py:111` |
|  +426.9% |  +0.07ms |  0.1% → 0.2% |  16.0µs → 0.1ms |    29 | `Option.process_value`                         | `/venv/lib/python3.13/site-packages/click/core.py:3683`  |
|  +290.5% |  +0.06ms |  0.1% → 0.2% |  20.3µs → 0.1ms |    30 | `iter_params_for_processing.<locals>.sort_key` | `/venv/lib/python3.13/site-packages/click/core.py:163`   |
|  +338.3% |  +0.06ms |  0.1% → 0.2% |  16.8µs → 0.1ms |    29 | `Option.resolve_envvar_value`                  | `/venv/lib/python3.13/site-packages/click/core.py:3555`  |
|  +335.3% |  +0.05ms |  0.1% → 0.2% |  15.1µs → 0.1ms |    21 | `Parameter.type_cast_value`                    | `/venv/lib/python3.13/site-packages/click/core.py:2566`  |
|  +298.5% | +41.64µs |  0.1% → 0.2% |  13.9µs → 0.1ms |    47 | `Option.is_bool_flag`                          | `/venv/lib/python3.13/site-packages/click/core.py:3060`  |
|  +204.5% | +39.96µs |  0.1% → 0.2% |  19.5µs → 0.1ms |     1 | `Command.make_parser`                          | `/venv/lib/python3.13/site-packages/click/core.py:1227`  |
|  +336.9% | +38.17µs | <0.1% → 0.1% | 11.3µs → 49.5µs |    17 | `Parameter.type_cast_value.<locals>.convert`   | `/venv/lib/python3.13/site-packages/click/core.py:2591`  |
|  +250.5% | +36.21µs |         0.1% |  14.5µs → 0.1ms |    29 | `Parameter.get_default`                        | `/venv/lib/python3.13/site-packages/click/core.py:2482`  |

#### Improvements

Functions with the largest decrease in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |    Delta |            % |            Time |  Calls | Function                                                | Location                                                      |
| ------: | -------: | -----------: | --------------: | -----: | ------------------------------------------------------- | ------------------------------------------------------------- |
|  -95.6% |  -3.50ms | 15.8% → 0.5% |   3.7ms → 0.2ms |    756 | `Base.leaves`                                           | `./blib2to3/pytree.py:221 → 210`                              |
|  -27.1% |  -0.10ms |  1.5% → 0.7% |   0.4ms → 0.3ms |  1,077 | `Node.pre_order`                                        | `./blib2to3/pytree.py:314 → 303`                              |
|  -11.3% |  -0.06ms |  2.3% → 1.4% |           0.5ms |  1,464 | `_stringify_ast`                                        | `./black/parsing.py:174 → 182`                                |
|  -42.9% | -45.96µs |  0.5% → 0.2% |           0.1ms |     99 | `Mode.__contains__`                                     | `./black/mode.py:244 → 249`                                   |
|  -36.9% | -42.31µs |  0.5% → 0.2% |           0.1ms |     39 | `LineGenerator.visit_simple_stmt`                       | `./black/linegen.py:295`                                      |
|  -25.4% | -36.47µs |  0.6% → 0.3% |           0.1ms |      3 | `convert_one_fmt_off_pair`                              | `./black/comments.py:177`                                     |
|  -15.0% | -34.52µs |  1.0% → 0.6% |           0.2ms |  1,144 | `_stringify_ast_with_new_parent`                        | `./black/parsing.py:166 → 174`                                |
|  -18.3% | -18.85µs |  0.4% → 0.2% |           0.1ms |     27 | `Line.contains_implicit_multiline_string_with_comments` | `./black/lines.py:261 → 250`                                  |
|  -29.6% |  -8.21µs |         0.1% | 27.7µs → 19.5µs |      2 | `_parse_single_version`                                 | `./black/parsing.py:117 → 125`                                |
| removed |  -5.37µs | <0.1% → 0.0% |     5.4µs → 0ms |  3 → 0 | `_UnionGenericAlias.__hash__`                           | `/usr/local/lib/python3.13/typing.py:1796`                    |
|  -44.9% |  -5.09µs |        <0.1% |  11.3µs → 6.2µs |     12 | `prev_siblings_are`                                     | `./black/nodes.py:459 → 454`                                  |
|  -20.7% |  -5.04µs |         0.1% | 24.4µs → 19.3µs | 12 → 9 | `_tp_cache.<locals>.decorator.<locals>.inner`           | `/usr/local/lib/python3.13/typing.py:426`                     |
|  -24.1% |  -5.00µs | 0.1% → <0.1% | 20.7µs → 15.7µs |      9 | `supports_feature`                                      | `./black/mode.py:188 → 192`                                   |
|   -4.9% |  -4.86µs |  0.4% → 0.3% |           0.1ms |     84 | `type_repr`                                             | `./blib2to3/pytree.py:40 → 29`                                |
|  -21.9% |  -4.55µs | 0.1% → <0.1% | 20.8µs → 16.2µs |    312 | `Leaf.leaves`                                           | `./blib2to3/pytree.py:462 → 451`                              |
|   -2.3% |  -2.73µs |  0.5% → 0.3% |           0.1ms |    332 | `readline`                                              | `_io.StringIO`                                                |
|   -9.5% |  -2.63µs |         0.1% | 27.7µs → 25.0µs |      2 | `_normalize`                                            | `./black/parsing.py:151 → 159`                                |
|   -5.2% |  -2.57µs |  0.2% → 0.1% | 49.2µs → 46.6µs |      3 | `detect_target_versions`                                | `./black/__init__.py:1464 → 1443`                             |
|  -28.0% |  -2.50µs |        <0.1% |   8.9µs → 6.4µs |      1 | `PathSpec.from_lines`                                   | `/venv/lib/python3.13/site-packages/pathspec/pathspec.py:286` |
|  -14.2% |  -2.36µs | 0.1% → <0.1% | 16.7µs → 14.3µs |    149 | `ord`                                                   | `builtins`                                                    |

##### Ours

| Change |    Delta |            % |            Time | Calls | Function                                                | Location                          |
| -----: | -------: | -----------: | --------------: | ----: | ------------------------------------------------------- | --------------------------------- |
| -95.6% |  -3.50ms | 15.8% → 0.5% |   3.7ms → 0.2ms |   756 | `Base.leaves`                                           | `./blib2to3/pytree.py:221 → 210`  |
| -27.1% |  -0.10ms |  1.5% → 0.7% |   0.4ms → 0.3ms | 1,077 | `Node.pre_order`                                        | `./blib2to3/pytree.py:314 → 303`  |
| -11.3% |  -0.06ms |  2.3% → 1.4% |           0.5ms | 1,464 | `_stringify_ast`                                        | `./black/parsing.py:174 → 182`    |
| -42.9% | -45.96µs |  0.5% → 0.2% |           0.1ms |    99 | `Mode.__contains__`                                     | `./black/mode.py:244 → 249`       |
| -36.9% | -42.31µs |  0.5% → 0.2% |           0.1ms |    39 | `LineGenerator.visit_simple_stmt`                       | `./black/linegen.py:295`          |
| -25.4% | -36.47µs |  0.6% → 0.3% |           0.1ms |     3 | `convert_one_fmt_off_pair`                              | `./black/comments.py:177`         |
| -15.0% | -34.52µs |  1.0% → 0.6% |           0.2ms | 1,144 | `_stringify_ast_with_new_parent`                        | `./black/parsing.py:166 → 174`    |
| -18.3% | -18.85µs |  0.4% → 0.2% |           0.1ms |    27 | `Line.contains_implicit_multiline_string_with_comments` | `./black/lines.py:261 → 250`      |
| -29.6% |  -8.21µs |         0.1% | 27.7µs → 19.5µs |     2 | `_parse_single_version`                                 | `./black/parsing.py:117 → 125`    |
| -44.9% |  -5.09µs |        <0.1% |  11.3µs → 6.2µs |    12 | `prev_siblings_are`                                     | `./black/nodes.py:459 → 454`      |
| -24.1% |  -5.00µs | 0.1% → <0.1% | 20.7µs → 15.7µs |     9 | `supports_feature`                                      | `./black/mode.py:188 → 192`       |
|  -4.9% |  -4.86µs |  0.4% → 0.3% |           0.1ms |    84 | `type_repr`                                             | `./blib2to3/pytree.py:40 → 29`    |
| -21.9% |  -4.55µs | 0.1% → <0.1% | 20.8µs → 16.2µs |   312 | `Leaf.leaves`                                           | `./blib2to3/pytree.py:462 → 451`  |
|  -9.5% |  -2.63µs |         0.1% | 27.7µs → 25.0µs |     2 | `_normalize`                                            | `./black/parsing.py:151 → 159`    |
|  -5.2% |  -2.57µs |  0.2% → 0.1% | 49.2µs → 46.6µs |     3 | `detect_target_versions`                                | `./black/__init__.py:1464 → 1443` |
| -19.3% |  -2.17µs |        <0.1% |  11.3µs → 9.1µs |     3 | `normalize_string_prefix`                               | `./black/strings.py:143`          |
| -38.2% |  -1.75µs |        <0.1% |   4.6µs → 2.8µs |     3 | `normalize_string_quotes`                               | `./black/strings.py:169`          |
| -17.3% |  -1.50µs |        <0.1% |   8.7µs → 7.2µs |     3 | `LineGenerator.__init__`                                | `./black/linegen.py:103`          |
| -34.6% |  -1.46µs |        <0.1% |   4.2µs → 2.8µs |    12 | `Line.is_complex_subscript.<locals>.<genexpr>`          | `./black/lines.py:456 → 445`      |
| -11.5% |  -1.42µs | 0.1% → <0.1% | 12.4µs → 11.0µs |     2 | `parse_ast`                                             | `./black/parsing.py:129 → 137`    |

##### Native

| Change |    Delta |            % |            Time | Calls | Function       | Location             |
| -----: | -------: | -----------: | --------------: | ----: | -------------- | -------------------- |
|  -2.3% |  -2.73µs |  0.5% → 0.3% |           0.1ms |   332 | `readline`     | `_io.StringIO`       |
| -14.2% |  -2.36µs | 0.1% → <0.1% | 16.7µs → 14.3µs |   149 | `ord`          | `builtins`           |
| -18.0% |  -2.25µs | 0.1% → <0.1% | 12.5µs → 10.2µs |     2 | `__exit__`     | `_io.BufferedReader` |
| -52.9% |  -0.75µs |        <0.1% |   1.4µs → 0.7µs |     2 | `exception`    | `sys`                |
| -11.7% |  -0.21µs |        <0.1% |   1.8µs → 1.6µs |     1 | `throw`        | `generator`          |
| -11.1% |  -0.21µs |        <0.1% |   1.9µs → 1.7µs |     2 | `rpartition`   | `str`                |
| -11.6% |  -0.13µs |        <0.1% |   1.1µs → 1.0µs |     3 | `issubset`     | `set`                |
|  -3.3% |  -0.04µs |        <0.1% |   1.3µs → 1.2µs |     1 | `utf_8_decode` | `_codecs`            |
|    ~0% | -<0.01µs |        <0.1% |           0.6µs |     1 | `seek`         | `_io.BytesIO`        |
|    ~0% | -<0.01µs |        <0.1% |           0.5µs |     1 | `__enter__`    | `_io.BufferedRandom` |

##### Standard library

|  Change |   Delta |            % |            Time |  Calls | Function                                      | Location                                             |
| ------: | ------: | -----------: | --------------: | -----: | --------------------------------------------- | ---------------------------------------------------- |
| removed | -5.37µs | <0.1% → 0.0% |     5.4µs → 0ms |  3 → 0 | `_UnionGenericAlias.__hash__`                 | `/usr/local/lib/python3.13/typing.py:1796`           |
|  -20.7% | -5.04µs |         0.1% | 24.4µs → 19.3µs | 12 → 9 | `_tp_cache.<locals>.decorator.<locals>.inner` | `/usr/local/lib/python3.13/typing.py:426`            |
|  -21.0% | -2.17µs |        <0.1% |  10.3µs → 8.1µs |      1 | `_SpecialGenericAlias.__getitem__`            | `/usr/local/lib/python3.13/typing.py:1657`           |
|  -34.3% | -2.04µs |        <0.1% |   6.0µs → 3.9µs |      2 | `ExitStack.__exit__`                          | `/usr/local/lib/python3.13/contextlib.py:571`        |
|  -52.2% | -1.96µs |        <0.1% |   3.8µs → 1.8µs |      1 | `_BaseGenericAlias.__init__`                  | `/usr/local/lib/python3.13/typing.py:1325`           |
|  -18.5% | -1.67µs |        <0.1% |   9.0µs → 7.3µs |      6 | `_BaseGenericAlias.__setattr__`               | `/usr/local/lib/python3.13/typing.py:1386`           |
|  -21.5% | -1.33µs |        <0.1% |   6.2µs → 4.9µs |      3 | `PurePathBase.suffix`                         | `/usr/local/lib/python3.13/pathlib/_abc.py:167`      |
|   -2.6% | -0.88µs |         0.1% | 34.2µs → 33.3µs |    153 | `Logger.isEnabledFor`                         | `/usr/local/lib/python3.13/logging/__init__.py:1774` |
|  -42.9% | -0.75µs |        <0.1% |   1.8µs → 1.0µs |      1 | `PurePathBase.as_posix`                       | `/usr/local/lib/python3.13/pathlib/_abc.py:142`      |
|  -22.4% | -0.71µs |        <0.1% |   3.2µs → 2.5µs |      2 | `catch_warnings.__exit__`                     | `/usr/local/lib/python3.13/warnings.py:509`          |
|   -6.4% | -0.67µs |        <0.1% |  10.4µs → 9.7µs |     36 | `EnumType.__iter__.<locals>.<genexpr>`        | `/usr/local/lib/python3.13/enum.py:801`              |
|  -12.2% | -0.63µs |        <0.1% |   5.1µs → 4.5µs |      4 | `_add_filter`                                 | `/usr/local/lib/python3.13/warnings.py:188`          |
|   -3.8% | -0.62µs | 0.1% → <0.1% | 16.5µs → 15.9µs |      3 | `Manager.getLogger`                           | `/usr/local/lib/python3.13/logging/__init__.py:1367` |
|   -4.5% | -0.38µs |        <0.1% |   8.5µs → 8.1µs |      3 | `getLogger`                                   | `/usr/local/lib/python3.13/logging/__init__.py:2139` |
|  -16.7% | -0.38µs |        <0.1% |   2.3µs → 1.9µs |      2 | `ModuleSpec.parent`                           | `<frozen importlib._bootstrap>:645`                  |
|   -8.2% | -0.37µs |        <0.1% |   4.6µs → 4.2µs |      6 | `_is_dunder`                                  | `/usr/local/lib/python3.13/typing.py:1312`           |
|  -21.9% | -0.29µs |        <0.1% |   1.3µs → 1.0µs |      1 | `_TemporaryFileWrapper.__enter__`             | `/usr/local/lib/python3.13/tempfile.py:565`          |
|  -30.4% | -0.29µs |        <0.1% |   1.0µs → 0.7µs |      1 | `WeakKeyDictionary.__setitem__`               | `/usr/local/lib/python3.13/weakref.py:427`           |
|  -23.7% | -0.21µs |        <0.1% |   0.9µs → 0.7µs |      3 | `_type_convert`                               | `/usr/local/lib/python3.13/typing.py:164`            |
|  -21.1% | -0.12µs |        <0.1% |   0.6µs → 0.5µs |      4 | `_GenericAlias.__init__.<locals>.<genexpr>`   | `/usr/local/lib/python3.13/typing.py:1449`           |

##### Third-party

| Change |   Delta |     % |          Time | Calls | Function                     | Location                                                      |
| -----: | ------: | ----: | ------------: | ----: | ---------------------------- | ------------------------------------------------------------- |
| -28.0% | -2.50µs | <0.1% | 8.9µs → 6.4µs |     1 | `PathSpec.from_lines`        | `/venv/lib/python3.13/site-packages/pathspec/pathspec.py:286` |
| -24.3% | -0.33µs | <0.1% | 1.4µs → 1.0µs |     1 | `_is_compatible_text_stream` | `/venv/lib/python3.13/site-packages/click/_compat.py:230`     |
|  -4.4% | -0.21µs | <0.1% | 4.8µs → 4.6µs |     1 | `Context.exit`               | `/venv/lib/python3.13/site-packages/click/core.py:823`        |
| -20.1% | -0.21µs | <0.1% | 1.0µs → 0.8µs |     1 | `lookup_pattern`             | `/venv/lib/python3.13/site-packages/pathspec/util.py:429`     |
|  -9.4% | -0.08µs | <0.1% | 0.9µs → 0.8µs |     1 | `_is_iterable`               | `/venv/lib/python3.13/site-packages/pathspec/util.py:199`     |

#### Callers

Callers with the largest change in contribution to each function's self time. Inlining can make caller attribution imprecise.

##### `write` (`_io.TextIOWrapper`)

|    Change |   Delta |             % |           Time | Calls | Caller                 | Location                                                  |
| --------: | ------: | ------------: | -------------: | ----: | ---------------------- | --------------------------------------------------------- |
| +11271.0% | +2.67ms | 91.8% → 99.9% | 23.7µs → 2.7ms |     4 | `echo`                 | `/venv/lib/python3.13/site-packages/click/utils.py:240`   |
|    +28.7% | +0.42µs |   5.6% → 0.1% |  1.5µs → 1.9µs |     2 | `_is_binary_writer`    | `/venv/lib/python3.13/site-packages/click/_compat.py:163` |
|    +18.6% | +0.12µs |  2.6% → <0.1% |  0.7µs → 0.8µs |     1 | `format_file_in_place` | `./black/__init__.py:917 → 922`                           |

##### `Mode.get_cache_key` (`./black/mode.py:263`)

|    Change |   Delta |      % |          Time | Calls | Caller           | Location              |
| --------: | ------: | -----: | ------------: | ----: | ---------------- | --------------------- |
| +38141.1% | +2.45ms | 100.0% | 6.4µs → 2.5ms |     1 | `get_cache_file` | `./black/cache.py:50` |

##### `isinstance` (`builtins`)

|    Change |    Delta |            % |            Time | Calls | Caller                       | Location                                                 |
| --------: | -------: | -----------: | --------------: | ----: | ---------------------------- | -------------------------------------------------------- |
| +27285.8% |  +0.43ms | 0.6% → 48.9% |   1.6µs → 0.4ms |     2 | `convert_type`               | `/venv/lib/python3.13/site-packages/click/types.py:1356` |
| +16944.5% |  +0.06ms |  0.1% → 7.2% |   0.4µs → 0.1ms |     1 | `normalize_encoding`         | `/usr/local/lib/python3.13/encodings/__init__.py:44`     |
|    +53.5% | +19.70µs | 13.8% → 6.4% |  36.8µs → 0.1ms |   348 | `SubPattern.__getitem__`     | `/usr/local/lib/python3.13/re/_parser.py:167`            |
|    +45.3% | +15.34µs | 12.7% → 5.5% | 33.9µs → 49.2µs |   351 | `normalize_invisible_parens` | `./black/linegen.py:1328 → 1344`                         |
|    +36.3% | +15.01µs | 15.5% → 6.4% |  41.3µs → 0.1ms |   243 | `Visitor.visit_default`      | `./black/nodes.py:187 → 176`                             |

##### `stat` (`posix`)

|  Change |    Delta |             % |            Time | Calls | Caller         | Location                                                 |
| ------: | -------: | ------------: | --------------: | ----: | -------------- | -------------------------------------------------------- |
| +113.9% |  +0.35ms | 92.4% → 90.8% |   0.3ms → 0.7ms |    14 | `Path.stat`    | `/usr/local/lib/python3.13/pathlib/_local.py:510`        |
| +229.8% | +20.87µs |   2.7% → 4.1% |  9.1µs → 30.0µs |     1 | `Path.convert` | `/venv/lib/python3.13/site-packages/click/types.py:1161` |
| +128.8% | +20.67µs |   4.8% → 5.1% | 16.0µs → 36.7µs |     1 | `exists`       | `<frozen genericpath>:16`                                |

##### `Parameter.handle_parse_result` (`/venv/lib/python3.13/site-packages/click/core.py:2763`)

|  Change |   Delta |      % |          Time | Calls | Caller               | Location                                                |
| ------: | ------: | -----: | ------------: | ----: | -------------------- | ------------------------------------------------------- |
| +375.0% | +0.35ms | 100.0% | 0.1ms → 0.4ms |    30 | `Command.parse_args` | `/venv/lib/python3.13/site-packages/click/core.py:1367` |

##### `_Option.__init__` (`/venv/lib/python3.13/site-packages/click/parser.py:128`)

|  Change |   Delta |      % |          Time | Calls | Caller                     | Location                                                 |
| ------: | ------: | -----: | ------------: | ----: | -------------------------- | -------------------------------------------------------- |
| +434.3% | +0.27ms | 100.0% | 0.1ms → 0.3ms |    31 | `_OptionParser.add_option` | `/venv/lib/python3.13/site-packages/click/parser.py:265` |

##### `generate_tokens` (`./blib2to3/pgen2/tokenize.py:554`)

|  Change |   Delta |             % |          Time | Calls | Caller          | Location                |
| ------: | ------: | ------------: | ------------: | ----: | --------------- | ----------------------- |
|  +35.8% | +0.25ms | 99.5% → 99.2% | 0.7ms → 1.0ms |   155 | `next`          | `builtins`              |
| +105.5% | +4.00µs |   0.5% → 0.8% | 3.8µs → 7.8µs |     3 | `lib2to3_parse` | `./black/parsing.py:55` |

##### `Option.consume_value` (`/venv/lib/python3.13/site-packages/click/core.py:3627`)

|   Change |   Delta |      % |           Time | Calls | Caller                          | Location                                                |
| -------: | ------: | -----: | -------------: | ----: | ------------------------------- | ------------------------------------------------------- |
| +1070.8% | +0.22ms | 100.0% | 20.8µs → 0.2ms |    29 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763` |

##### `_OptionParser.add_option` (`/venv/lib/python3.13/site-packages/click/parser.py:265`)

|  Change |   Delta |      % |          Time | Calls | Caller                 | Location                                                |
| ------: | ------: | -----: | ------------: | ----: | ---------------------- | ------------------------------------------------------- |
| +374.7% | +0.21ms | 100.0% | 0.1ms → 0.3ms |    31 | `Option.add_to_parser` | `/venv/lib/python3.13/site-packages/click/core.py:3325` |

##### `_abc_subclasscheck` (`_abc`)

|  Change |   Delta |      % |          Time | Calls | Caller                      | Location           |
| ------: | ------: | -----: | ------------: | ----: | --------------------------- | ------------------ |
| +250.4% | +0.18ms | 100.0% | 0.1ms → 0.3ms |    42 | `ABCMeta.__subclasscheck__` | `<frozen abc>:121` |

##### `_parse` (`/usr/local/lib/python3.13/re/_parser.py:511`)

| Change |   Delta |      % |          Time | Calls | Caller       | Location                                      |
| -----: | ------: | -----: | ------------: | ----: | ------------ | --------------------------------------------- |
| +83.8% | +0.18ms | 100.0% | 0.2ms → 0.4ms |    23 | `_parse_sub` | `/usr/local/lib/python3.13/re/_parser.py:451` |

##### `_compile` (`/usr/local/lib/python3.13/re/_compiler.py:37`)

|  Change |   Delta |             % |           Time | Calls | Caller     | Location                                        |
| ------: | ------: | ------------: | -------------: | ----: | ---------- | ----------------------------------------------- |
| +133.4% | +0.17ms | 95.9% → 95.2% |  0.1ms → 0.3ms |    24 | `_compile` | `/usr/local/lib/python3.13/re/_compiler.py:37`  |
| +174.6% | +9.46µs |   4.1% → 4.8% | 5.4µs → 14.9µs |     2 | `_code`    | `/usr/local/lib/python3.13/re/_compiler.py:576` |

##### `match` (`re.Pattern`)

| Change |   Delta |             % |          Time | Calls | Caller                                 | Location                                    |
| -----: | ------: | ------------: | ------------: | ----: | -------------------------------------- | ------------------------------------------- |
| +22.6% | +0.17ms | 98.6% → 99.2% | 0.7ms → 0.9ms |   432 | `generate_tokens`                      | `./blib2to3/pgen2/tokenize.py:565 → 554`    |
| -47.3% | -3.25µs |   0.9% → 0.4% | 6.9µs → 3.6µs |     3 | `normalize_string_prefix`              | `./black/strings.py:143`                    |
| -55.3% | -1.08µs |   0.3% → 0.1% | 2.0µs → 0.9µs |     1 | `detect_encoding`                      | `/usr/local/lib/python3.13/tokenize.py:358` |
| +35.6% | +0.67µs |   0.2% → 0.3% | 1.9µs → 2.5µs |     1 | `detect_encoding.<locals>.find_cookie` | `/usr/local/lib/python3.13/tokenize.py:388` |

##### `Parser._addtoken` (`./blib2to3/pgen2/parse.py:278`)

| Change |   Delta |      % |          Time | Calls | Caller            | Location                              |
| -----: | ------: | -----: | ------------: | ----: | ----------------- | ------------------------------------- |
| +16.7% | +0.16ms | 100.0% | 0.9ms → 1.1ms |   150 | `Parser.addtoken` | `./blib2to3/pgen2/parse.py:242 → 230` |

##### `Parameter.consume_value` (`/venv/lib/python3.13/site-packages/click/core.py:2518`)

|  Change |   Delta |             % |           Time | Calls | Caller                          | Location                                                |
| ------: | ------: | ------------: | -------------: | ----: | ------------------------------- | ------------------------------------------------------- |
| +334.1% | +0.14ms | 96.7% → 98.0% | 42.4µs → 0.2ms |    29 | `Option.consume_value`          | `/venv/lib/python3.13/site-packages/click/core.py:3627` |
| +162.9% | +2.37µs |   3.3% → 2.0% |  1.5µs → 3.8µs |     1 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763` |

##### `Visitor.visit_default` (`./black/nodes.py:176`)

| Change |   Delta |      % |          Time | Calls | Caller                        | Location                 |
| -----: | ------: | -----: | ------------: | ----: | ----------------------------- | ------------------------ |
| +85.2% | +0.12ms | 100.0% | 0.1ms → 0.3ms |   300 | `LineGenerator.visit_default` | `./black/linegen.py:134` |

##### `Parameter.process_value` (`/venv/lib/python3.13/site-packages/click/core.py:2640`)

|  Change |   Delta |             % |           Time | Calls | Caller                          | Location                                                |
| ------: | ------: | ------------: | -------------: | ----: | ------------------------------- | ------------------------------------------------------- |
| +242.9% | +0.12ms | 94.8% → 96.5% | 47.9µs → 0.2ms |    29 | `Option.process_value`          | `/venv/lib/python3.13/site-packages/click/core.py:3683` |
| +130.1% | +3.42µs |   5.2% → 3.5% |  2.6µs → 6.0µs |     1 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763` |

##### `append` (`list`)

|  Change |    Delta |             % |           Time | Calls | Caller             | Location                                                 |
| ------: | -------: | ------------: | -------------: | ----: | ------------------ | -------------------------------------------------------- |
| +155.0% |  +0.05ms | 11.6% → 21.3% | 35.2µs → 0.1ms |   399 | `_compile`         | `/usr/local/lib/python3.13/re/_compiler.py:37`           |
|  -54.1% | -31.21µs |  19.1% → 6.3% | 0.1ms → 26.5µs |   135 | `Line.append`      | `./black/lines.py:63 → 52`                               |
| +581.1% | +22.75µs |   1.3% → 6.3% | 3.9µs → 26.7µs |    41 | `_Option.__init__` | `/venv/lib/python3.13/site-packages/click/parser.py:128` |
|  +23.4% | +14.29µs | 20.2% → 17.9% |          0.1ms |   492 | `Parser.push`      | `./blib2to3/pgen2/parse.py:386 → 374`                    |
|  +22.3% | +12.10µs | 17.9% → 15.8% |          0.1ms |   492 | `Parser.pop`       | `./blib2to3/pgen2/parse.py:398 → 386`                    |

##### `open` (`_io`)

|  Change |    Delta |             % |            Time | Calls | Caller                 | Location                                          |
| ------: | -------: | ------------: | --------------: | ----: | ---------------------- | ------------------------------------------------- |
|  +99.7% |  +0.10ms | 84.9% → 84.0% |   0.1ms → 0.2ms |     2 | `format_file_in_place` | `./black/__init__.py:917 → 922`                   |
| +146.7% | +10.08µs |   6.1% → 7.5% |  6.9µs → 17.0µs |     1 | `NamedTemporaryFile`   | `/usr/local/lib/python3.13/tempfile.py:592`       |
|  +91.3% |  +9.25µs |   9.0% → 8.5% | 10.1µs → 19.4µs |     1 | `Path.open`            | `/usr/local/lib/python3.13/pathlib/_local.py:529` |

##### `LineGenerator.visit_default` (`./black/linegen.py:134`)

|  Change |   Delta |             % |            Time | Calls | Caller                            | Location                     |
| ------: | ------: | ------------: | --------------: | ----: | --------------------------------- | ---------------------------- |
|  +25.3% | +0.09ms | 81.0% → 82.1% |   0.3ms → 0.4ms |   219 | `Visitor.visit`                   | `./black/nodes.py:163 → 152` |
| +109.3% | +7.92µs |   1.7% → 2.9% |  7.2µs → 15.2µs |     6 | `LineGenerator.visit_DEDENT`      | `./black/linegen.py:185`     |
|  +13.8% | +3.54µs |   6.1% → 5.6% | 25.6µs → 29.2µs |    24 | `LineGenerator.visit_simple_stmt` | `./black/linegen.py:295`     |
|  +33.8% | +1.25µs |   0.9% → 1.0% |   3.7µs → 5.0µs |     3 | `LineGenerator.visit_ENDMARKER`   | `./black/linegen.py:369`     |
|   +6.4% | +0.71µs |   2.7% → 2.3% | 11.2µs → 11.9µs |    33 | `LineGenerator.visit_suite`       | `./black/linegen.py:288`     |

##### `Parser.pop` (`./blib2to3/pgen2/parse.py:386`)

| Change |   Delta |      % |  Time | Calls | Caller             | Location                              |
| -----: | ------: | -----: | ----: | ----: | ------------------ | ------------------------------------- |
| +19.7% | +0.07ms | 100.0% | 0.4ms |   495 | `Parser._addtoken` | `./blib2to3/pgen2/parse.py:290 → 278` |

##### `LineGenerator.visit_INDENT` (`./black/linegen.py:179`)

|  Change |   Delta |      % |           Time | Calls | Caller          | Location                     |
| ------: | ------: | -----: | -------------: | ----: | --------------- | ---------------------------- |
| +665.0% | +0.07ms | 100.0% | 11.0µs → 0.1ms |    12 | `Visitor.visit` | `./black/nodes.py:163 → 152` |

##### `Driver.parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

| Change |   Delta |      % |          Time | Calls | Caller                | Location                         |
| -----: | ------: | -----: | ------------: | ----: | --------------------- | -------------------------------- |
| +14.4% | +0.07ms | 100.0% | 0.5ms → 0.6ms |     3 | `Driver.parse_string` | `./blib2to3/pgen2/driver.py:198` |

##### `find_project_root` (`./black/files.py:53`)

|  Change |   Delta |      % |           Time | Calls | Caller                | Location                     |
| ------: | ------: | -----: | -------------: | ----: | --------------------- | ---------------------------- |
| +225.5% | +0.07ms | 100.0% | 30.5µs → 0.1ms |     1 | `find_pyproject_toml` | `./black/files.py:108 → 105` |

##### `Line.append` (`./black/lines.py:52`)

| Change |   Delta |      % |          Time | Calls | Caller                        | Location                 |
| -----: | ------: | -----: | ------------: | ----: | ----------------------------- | ------------------------ |
| +17.3% | +0.07ms | 100.0% | 0.4ms → 0.5ms |   138 | `LineGenerator.visit_default` | `./black/linegen.py:134` |

##### `convert` (`./blib2to3/pytree.py:475`)

| Change |    Delta |             % |  Time | Calls | Caller         | Location                              |
| -----: | -------: | ------------: | ----: | ----: | -------------- | ------------------------------------- |
| +17.9% | +36.14µs | 50.0% → 50.9% | 0.2ms |   150 | `Parser.shift` | `./blib2to3/pgen2/parse.py:373 → 361` |
| +13.5% | +27.34µs | 50.0% → 49.1% | 0.2ms |   495 | `Parser.pop`   | `./blib2to3/pgen2/parse.py:398 → 386` |

##### `BracketTracker.mark` (`./black/brackets.py:70`)

| Change |   Delta |      % |          Time | Calls | Caller        | Location                   |
| -----: | ------: | -----: | ------------: | ----: | ------------- | -------------------------- |
| +18.6% | +0.06ms | 100.0% | 0.3ms → 0.4ms |   135 | `Line.append` | `./black/lines.py:63 → 52` |

##### `Parser.push` (`./blib2to3/pgen2/parse.py:374`)

| Change |   Delta |      % |          Time | Calls | Caller             | Location                              |
| -----: | ------: | -----: | ------------: | ----: | ------------------ | ------------------------------------- |
| +22.0% | +0.05ms | 100.0% | 0.2ms → 0.3ms |   492 | `Parser._addtoken` | `./blib2to3/pgen2/parse.py:290 → 278` |

##### `is_fstring_start.<locals>.<genexpr>` (`./blib2to3/pgen2/tokenize.py:460`)

| Change |   Delta |      % |  Time | Calls | Caller | Location   |
| -----: | ------: | -----: | ----: | ----: | ------ | ---------- |
| +68.3% | +0.05ms | 100.0% | 0.1ms |   369 | `any`  | `builtins` |

##### `normalize_invisible_parens` (`./black/linegen.py:1344`)

| Change |    Delta |      % |  Time | Calls | Caller                     | Location                 |
| -----: | -------: | -----: | ----: | ----: | -------------------------- | ------------------------ |
| +28.9% | +45.82µs | 100.0% | 0.2ms |    21 | `LineGenerator.visit_stmt` | `./black/linegen.py:199` |

##### `generate_comments` (`./black/comments.py:52`)

| Change |    Delta |      % |          Time | Calls | Caller                        | Location                 |
| -----: | -------: | -----: | ------------: | ----: | ----------------------------- | ------------------------ |
| +20.4% | +42.56µs | 100.0% | 0.2ms → 0.3ms |   180 | `LineGenerator.visit_default` | `./black/linegen.py:134` |

##### `Base.changed` (`./blib2to3/pytree.py:160`)

|  Change |    Delta |             % |          Time | Calls | Caller              | Location                         |
| ------: | -------: | ------------: | ------------: | ----: | ------------------- | -------------------------------- |
|  +43.7% | +33.99µs | 39.6% → 47.2% |         0.1ms |   252 | `Base.changed`      | `./blib2to3/pytree.py:171 → 160` |
|   +4.2% |  +4.71µs | 57.3% → 49.5% |         0.1ms |   369 | `Leaf.prefix`       | `./blib2to3/pytree.py:480 → 469` |
| +117.5% |  +0.83µs |   0.4% → 0.7% | 0.7µs → 1.5µs |     9 | `Base.remove`       | `./blib2to3/pytree.py:178 → 167` |
|  +60.8% |  +0.71µs |   0.6% → 0.8% | 1.2µs → 1.9µs |     6 | `Node.append_child` | `./blib2to3/pytree.py:355 → 344` |
|   +1.9% |  +0.08µs |   2.1% → 1.8% | 4.2µs → 4.3µs |    15 | `Node.insert_child` | `./blib2to3/pytree.py:345 → 334` |

##### `Node.__init__` (`./blib2to3/pytree.py:237`)

| Change |    Delta |             % |           Time | Calls | Caller                | Location                         |
| -----: | -------: | ------------: | -------------: | ----: | --------------------- | -------------------------------- |
| +47.5% | +33.00µs | 89.1% → 90.6% |          0.1ms |    75 | `convert`             | `./blib2to3/pytree.py:486 → 475` |
| +24.5% |  +2.08µs |  10.9% → 9.4% | 8.5µs → 10.6µs |     9 | `wrap_in_parentheses` | `./black/nodes.py:935 → 930`     |

##### `main` (`./black/__init__.py:240`)

| Change |    Delta |      % |           Time | Calls | Caller                           | Location                                                    |
| -----: | -------: | -----: | -------------: | ----: | -------------------------------- | ----------------------------------------------------------- |
| +88.5% | +33.54µs | 100.0% | 37.9µs → 0.1ms |     1 | `pass_context.<locals>.new_func` | `/venv/lib/python3.13/site-packages/click/decorators.py:33` |

##### `Leaf.__init__` (`./blib2to3/pytree.py:389`)

| Change |    Delta |             % |          Time | Calls | Caller                   | Location                         |
| -----: | -------: | ------------: | ------------: | ----: | ------------------------ | -------------------------------- |
| +32.0% | +27.55µs | 86.2% → 87.1% |         0.1ms |   150 | `convert`                | `./blib2to3/pytree.py:486 → 475` |
| +31.6% |  +2.29µs |          7.3% | 7.3µs → 9.5µs |    18 | `wrap_in_parentheses`    | `./black/nodes.py:935 → 930`     |
| +11.4% |  +0.75µs |   6.6% → 5.6% | 6.6µs → 7.3µs |    12 | `_normalize_import_from` | `./black/linegen.py:1441 → 1457` |

##### `len` (`builtins`)

|  Change |    Delta |             % |            Time | Calls | Caller                     | Location                                                 |
| ------: | -------: | ------------: | --------------: | ----: | -------------------------- | -------------------------------------------------------- |
|  +54.6% | +17.07µs | 14.6% → 16.0% | 31.3µs → 48.3µs |   337 | `generate_tokens`          | `./blib2to3/pgen2/tokenize.py:565 → 554`                 |
| +371.7% | +15.96µs |   2.0% → 6.7% |  4.3µs → 20.3µs |    51 | `_Option.__init__`         | `/venv/lib/python3.13/site-packages/click/parser.py:128` |
| +228.4% | +13.51µs |   2.8% → 6.4% |  5.9µs → 19.4µs |    16 | `_PathParents.__getitem__` | `/usr/local/lib/python3.13/pathlib/_local.py:44`         |
|  +25.2% | +10.23µs | 19.0% → 16.8% |  40.5µs → 0.1ms |   495 | `convert`                  | `./blib2to3/pytree.py:486 → 475`                         |
|  -16.9% |  -5.76µs |  15.9% → 9.3% | 34.0µs → 28.3µs |   320 | `_stringify_ast`           | `./black/parsing.py:174 → 182`                           |

##### `_count_elements` (`_collections`)

|  Change |   Delta |      % |           Time | Calls | Caller           | Location                                                |
| ------: | ------: | -----: | -------------: | ----: | ---------------- | ------------------------------------------------------- |
| +272.0% | +0.07ms | 100.0% | 26.8µs → 0.1ms |     4 | `Counter.update` | `/usr/local/lib/python3.13/collections/__init__.py:676` |

##### `get` (`dict`)

|  Change |    Delta |             % |            Time | Calls | Caller                          | Location                                                |
| ------: | -------: | ------------: | --------------: | ----: | ------------------------------- | ------------------------------------------------------- |
| +234.5% | +15.92µs | 10.4% → 18.4% |  6.8µs → 22.7µs |    60 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763` |
|  +41.8% | +10.13µs | 37.0% → 27.9% | 24.2µs → 34.3µs |   120 | `Parser.classify`               | `./blib2to3/pgen2/parse.py:336 → 324`                   |
| +317.2% |  +8.20µs |   4.0% → 8.8% |  2.6µs → 10.8µs |    30 | `Context.get_parameter_source`  | `/venv/lib/python3.13/site-packages/click/core.py:941`  |
| +208.0% |  +7.71µs |   5.7% → 9.3% |  3.7µs → 11.4µs |    30 | `Parameter.consume_value`       | `/venv/lib/python3.13/site-packages/click/core.py:2518` |
|  +45.2% |  +7.00µs | 23.7% → 18.3% | 15.5µs → 22.5µs |   105 | `BracketTracker.get_open_lsqb`  | `./black/brackets.py:213`                               |

##### `lstat` (`posix`)

|  Change |   Delta |      % |           Time | Calls | Caller     | Location                 |
| ------: | ------: | -----: | -------------: | ----: | ---------- | ------------------------ |
| +139.5% | +0.06ms | 100.0% | 41.3µs → 0.1ms |     9 | `realpath` | `<frozen posixpath>:388` |

##### `next` (`builtins`)

|  Change |    Delta |             % |            Time | Calls | Caller                                   | Location                                      |
| ------: | -------: | ------------: | --------------: | ----: | ---------------------------------------- | --------------------------------------------- |
| +316.7% | +30.75µs |  8.2% → 23.0% |  9.7µs → 40.5µs |    31 | `_GeneratorContextManager.__exit__`      | `/usr/local/lib/python3.13/contextlib.py:145` |
| +269.3% | +18.17µs |  5.7% → 14.2% |  6.7µs → 24.9µs |    32 | `_GeneratorContextManager.__enter__`     | `/usr/local/lib/python3.13/contextlib.py:136` |
|  +10.5% |  +8.25µs | 65.8% → 49.1% |           0.1ms |   155 | `TokenProxy.__next__`                    | `./blib2to3/pgen2/driver.py:80`               |
|  -14.8% |  -2.30µs |  13.0% → 7.5% | 15.5µs → 13.2µs |    30 | `_hugging_power_ops_line_to_string`      | `./black/linegen.py:590`                      |
| +106.8% |  +1.96µs |   1.5% → 2.2% |   1.8µs → 3.8µs |     6 | `Line.contains_unsplittable_type_ignore` | `./black/lines.py:312 → 301`                  |

##### `mkdir` (`posix`)

| Change |   Delta |      % |          Time | Calls | Caller       | Location                                          |
| -----: | ------: | -----: | ------------: | ----: | ------------ | ------------------------------------------------- |
| +38.9% | +0.05ms | 100.0% | 0.1ms → 0.2ms |     3 | `Path.mkdir` | `/usr/local/lib/python3.13/pathlib/_local.py:717` |

##### `__new__` (`type`)

|  Change |    Delta |             % |           Time | Calls | Caller         | Location                                          |
| ------: | -------: | ------------: | -------------: | ----: | -------------- | ------------------------------------------------- |
|  +53.9% | +36.01µs | 91.6% → 84.0% |          0.1ms |   264 | `Base.__new__` | `./blib2to3/pytree.py:81 → 70`                    |
| +239.0% | +13.34µs |  7.7% → 15.5% | 5.6µs → 18.9µs |    32 | `Path.__new__` | `/usr/local/lib/python3.13/pathlib/_local.py:505` |
|  +33.4% |  +0.17µs |   0.7% → 0.5% |  0.5µs → 0.7µs |     1 | `<lambda>`     | `<string>:1`                                      |

##### `encode` (`str`)

|   Change |    Delta |      % |          Time | Calls | Caller                           | Location          |
| -------: | -------: | -----: | ------------: | ----: | -------------------------------- | ----------------- |
| +1495.5% | +47.96µs | 100.0% | 3.2µs → 0.1ms |     8 | `_createenviron.<locals>.encode` | `<frozen os>:794` |

##### `openssl_sha256` (`_hashlib`)

|  Change |    Delta |      % |           Time | Calls | Caller              | Location              |
| ------: | -------: | -----: | -------------: | ----: | ------------------- | --------------------- |
| +113.2% | +40.96µs | 100.0% | 36.2µs → 0.1ms |     1 | `Cache.hash_digest` | `./black/cache.py:86` |

##### `_abc_instancecheck` (`_abc`)

|  Change |    Delta |      % |           Time | Calls | Caller                      | Location           |
| ------: | -------: | -----: | -------------: | ----: | --------------------------- | ------------------ |
| +262.2% | +39.87µs | 100.0% | 15.2µs → 0.1ms |    10 | `ABCMeta.__instancecheck__` | `<frozen abc>:117` |

##### `add` (`set`)

|  Change |    Delta |             % |            Time | Calls | Caller                                      | Location                                                 |
| ------: | -------: | ------------: | --------------: | ----: | ------------------------------------------- | -------------------------------------------------------- |
| +376.1% | +32.75µs | 26.1% → 57.6% |  8.7µs → 41.5µs |    72 | `_Option.__init__`                          | `/venv/lib/python3.13/site-packages/click/parser.py:128` |
|  +38.1% |  +6.33µs | 49.7% → 31.9% | 16.6µs → 23.0µs |    75 | `Parser.classify`                           | `./blib2to3/pgen2/parse.py:336 → 324`                    |
|  -73.7% |  -1.17µs |   4.7% → 0.6% |   1.6µs → 0.4µs |     1 | `get_sources`                               | `./black/__init__.py:724 → 729`                          |
|  +10.9% |  +0.71µs | 19.4% → 10.0% |   6.5µs → 7.2µs |    42 | `Line.contains_uncollapsable_type_comments` | `./black/lines.py:276 → 265`                             |

##### `update` (`set`)

|  Change |    Delta |             % |           Time | Calls | Caller                     | Location                                                 |
| ------: | -------: | ------------: | -------------: | ----: | -------------------------- | -------------------------------------------------------- |
| +522.1% | +31.33µs | 93.5% → 97.7% | 6.0µs → 37.3µs |    31 | `_OptionParser.add_option` | `/venv/lib/python3.13/site-packages/click/parser.py:265` |
| +109.8% |  +0.46µs |   6.5% → 2.3% |  0.4µs → 0.9µs |     1 | `Command.parse_args`       | `/venv/lib/python3.13/site-packages/click/core.py:1367`  |

##### `pop` (`dict`)

|  Change |    Delta |             % |           Time | Calls | Caller                          | Location                                                |
| ------: | -------: | ------------: | -------------: | ----: | ------------------------------- | ------------------------------------------------------- |
| +360.1% | +30.75µs | 52.8% → 82.1% | 8.5µs → 39.3µs |    80 | `Command.get_help_option_names` | `/venv/lib/python3.13/site-packages/click/core.py:1178` |
|  +84.3% |  +0.67µs |   4.9% → 3.0% |  0.8µs → 1.5µs |     2 | `_compile`                      | `/usr/local/lib/python3.13/re/__init__.py:330`          |
|   +3.7% |  +0.25µs | 42.3% → 14.8% |  6.8µs → 7.1µs |    18 | `BracketTracker.mark`           | `./black/brackets.py:70`                                |

##### `PurePath.__str__` (`/usr/local/lib/python3.13/pathlib/_local.py:227`)

|  Change |   Delta |             % |           Time | Calls | Caller                   | Location                                          |
| ------: | ------: | ------------: | -------------: | ----: | ------------------------ | ------------------------------------------------- |
| +272.7% | +0.07ms | 58.9% → 72.8% | 25.0µs → 0.1ms |    25 | `PurePath.__fspath__`    | `/usr/local/lib/python3.13/pathlib/_local.py:166` |
| +150.4% | +9.33µs | 14.6% → 12.1% | 6.2µs → 15.5µs |    13 | `PurePath._str_normcase` | `/usr/local/lib/python3.13/pathlib/_local.py:174` |
| +226.7% | +8.50µs |   8.8% → 9.6% | 3.8µs → 12.2µs |     1 | `Cache.is_changed`       | `./black/cache.py:101`                            |
|   -6.3% | -0.46µs |  17.0% → 5.3% |  7.2µs → 6.8µs |     2 | `Cache.write`            | `./black/cache.py:132`                            |
|  -33.6% | -0.04µs |   0.3% → 0.1% |          0.1µs |     1 | `PurePathBase.as_posix`  | `/usr/local/lib/python3.13/pathlib/_abc.py:142`   |

##### `SubPattern.__getitem__` (`/usr/local/lib/python3.13/re/_parser.py:167`)

|   Change |    Delta |             % |           Time | Calls | Caller       | Location                                        |
| -------: | -------: | ------------: | -------------: | ----: | ------------ | ----------------------------------------------- |
|  +125.7% | +49.67µs | 45.6% → 54.5% | 39.5µs → 0.1ms |   173 | `_compile`   | `/usr/local/lib/python3.13/re/_compiler.py:37`  |
|  +327.1% | +15.12µs |  5.3% → 12.1% | 4.6µs → 19.7µs |    18 | `_parse_sub` | `/usr/local/lib/python3.13/re/_parser.py:451`   |
|   +25.4% | +10.75µs | 48.9% → 32.4% | 42.3µs → 0.1ms |   156 | `_parse`     | `/usr/local/lib/python3.13/re/_parser.py:511`   |
| +1210.5% |  +1.50µs |   0.1% → 1.0% |  0.1µs → 1.6µs |     1 | `_simple`    | `/usr/local/lib/python3.13/re/_compiler.py:401` |

##### `PurePath._parse_path` (`/usr/local/lib/python3.13/pathlib/_local.py:257`)

|  Change |   Delta |             % |           Time | Calls | Caller            | Location                                          |
| ------: | ------: | ------------: | -------------: | ----: | ----------------- | ------------------------------------------------- |
| +227.0% | +0.07ms | 95.7% → 97.0% | 30.0µs → 0.1ms |    17 | `PurePath.drive`  | `/usr/local/lib/python3.13/pathlib/_local.py:289` |
| +299.7% | +0.87µs |   0.9% → 1.2% |  0.3µs → 1.2µs |     1 | `PurePath.root`   | `/usr/local/lib/python3.13/pathlib/_local.py:298` |
|  +79.9% | +0.83µs |   3.3% → 1.9% |  1.0µs → 1.9µs |     1 | `Path.expanduser` | `/usr/local/lib/python3.13/pathlib/_local.py:800` |

##### `SubPattern.getwidth` (`/usr/local/lib/python3.13/re/_parser.py:177`)

|  Change |    Delta |             % |            Time | Calls | Caller                | Location                                        |
| ------: | -------: | ------------: | --------------: | ----: | --------------------- | ----------------------------------------------- |
| +134.3% | +45.71µs | 67.8% → 66.6% |  34.0µs → 0.1ms |    24 | `SubPattern.getwidth` | `/usr/local/lib/python3.13/re/_parser.py:177`   |
| +161.6% | +21.82µs | 26.9% → 29.5% | 13.5µs → 35.3µs |     2 | `State.closegroup`    | `/usr/local/lib/python3.13/re/_parser.py:97`    |
|  +78.2% |  +2.08µs |   5.3% → 4.0% |   2.7µs → 4.8µs |     2 | `_compile_info`       | `/usr/local/lib/python3.13/re/_compiler.py:514` |

##### `_GeneratorContextManagerBase.__init__` (`/usr/local/lib/python3.13/contextlib.py:108`)

|  Change |   Delta |      % |           Time | Calls | Caller                           | Location                                      |
| ------: | ------: | -----: | -------------: | ----: | -------------------------------- | --------------------------------------------- |
| +277.9% | +0.07ms | 100.0% | 23.4µs → 0.1ms |    32 | `contextmanager.<locals>.helper` | `/usr/local/lib/python3.13/contextlib.py:303` |

##### `_parse_sub` (`/usr/local/lib/python3.13/re/_parser.py:451`)

|  Change |    Delta |             % |            Time | Calls | Caller   | Location                                      |
| ------: | -------: | ------------: | --------------: | ----: | -------- | --------------------------------------------- |
| +144.8% | +46.22µs | 56.4% → 65.2% |  31.9µs → 0.1ms |     2 | `_parse` | `/usr/local/lib/python3.13/re/_parser.py:511` |
|  +69.1% | +17.08µs | 43.6% → 34.8% | 24.7µs → 41.8µs |     2 | `parse`  | `/usr/local/lib/python3.13/re/_parser.py:970` |

##### `PurePath.__init__` (`/usr/local/lib/python3.13/pathlib/_local.py:117`)

|  Change |   Delta |      % |           Time | Calls | Caller          | Location                                          |
| ------: | ------: | -----: | -------------: | ----: | --------------- | ------------------------------------------------- |
| +162.1% | +0.06ms | 100.0% | 36.8µs → 0.1ms |    32 | `Path.__init__` | `/usr/local/lib/python3.13/pathlib/_local.py:498` |

##### `PurePath.drive` (`/usr/local/lib/python3.13/pathlib/_local.py:289`)

|  Change |    Delta |             % |           Time | Calls | Caller                  | Location                                          |
| ------: | -------: | ------------: | -------------: | ----: | ----------------------- | ------------------------------------------------- |
| +217.6% | +46.42µs | 85.5% → 80.8% | 21.3µs → 0.1ms |    16 | `PurePath.__str__`      | `/usr/local/lib/python3.13/pathlib/_local.py:227` |
| +391.0% |  +6.67µs |  6.8% → 10.0% |  1.7µs → 8.4µs |     6 | `_PathParents.__init__` | `/usr/local/lib/python3.13/pathlib/_local.py:35`  |
| +290.2% |  +3.75µs |   5.2% → 6.0% |  1.3µs → 5.0µs |     1 | `Path.expanduser`       | `/usr/local/lib/python3.13/pathlib/_local.py:800` |
| +947.9% |  +1.58µs |   0.7% → 2.1% |  0.2µs → 1.7µs |     1 | `Path.absolute`         | `/usr/local/lib/python3.13/pathlib/_local.py:634` |
| +199.0% |  +0.42µs |   0.8% → 0.7% |  0.2µs → 0.6µs |     4 | `PurePath.parts`        | `/usr/local/lib/python3.13/pathlib/_local.py:320` |

##### `join` (`<frozen posixpath>:72`)

|  Change |    Delta |             % |           Time | Calls | Caller               | Location                                          |
| ------: | -------: | ------------: | -------------: | ----: | -------------------- | ------------------------------------------------- |
| +312.6% | +49.37µs | 80.0% → 84.4% | 15.8µs → 0.1ms |    11 | `PurePath._raw_path` | `/usr/local/lib/python3.13/pathlib/_local.py:277` |
| +315.0% |  +7.87µs | 12.7% → 13.4% | 2.5µs → 10.4µs |     1 | `find`               | `/usr/local/lib/python3.13/gettext.py:491`        |
|  +14.2% |  +0.21µs |   7.4% → 2.2% |  1.5µs → 1.7µs |     1 | `_mkstemp_inner`     | `/usr/local/lib/python3.13/tempfile.py:243`       |

##### `Path.__init__` (`/usr/local/lib/python3.13/pathlib/_local.py:498`)

|  Change |    Delta |             % |           Time | Calls | Caller                       | Location                                        |
| ------: | -------: | ------------: | -------------: | ----: | ---------------------------- | ----------------------------------------------- |
| +205.8% | +43.89µs | 81.5% → 82.0% | 21.3µs → 0.1ms |    28 | `PurePathBase.with_segments` | `/usr/local/lib/python3.13/pathlib/_abc.py:130` |
| +229.8% |  +6.42µs | 10.7% → 11.6% |  2.8µs → 9.2µs |     1 | `PathBase.cwd`               | `/usr/local/lib/python3.13/pathlib/_abc.py:739` |
| +391.8% |  +1.96µs |   1.9% → 3.1% |  0.5µs → 2.5µs |     1 | `find_project_root`          | `./black/files.py:56 → 53`                      |
| +162.8% |  +1.08µs |   2.5% → 2.2% |  0.7µs → 1.7µs |     1 | `find_user_pyproject_toml`   | `./black/files.py:230 → 227`                    |
|   +4.8% |  +0.04µs |   3.3% → 1.2% |          0.9µs |     1 | `get_sources`                | `./black/__init__.py:724 → 729`                 |

##### `contextmanager.<locals>.helper` (`/usr/local/lib/python3.13/contextlib.py:303`)

|  Change |    Delta |             % |           Time | Calls | Caller                          | Location                                                |
| ------: | -------: | ------------: | -------------: | ----: | ------------------------------- | ------------------------------------------------------- |
| +325.3% | +46.21µs | 77.5% → 90.8% | 14.2µs → 0.1ms |    30 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763` |
|  +47.3% |  +1.79µs |  20.7% → 8.4% |  3.8µs → 5.6µs |     1 | `Command.make_context`          | `/venv/lib/python3.13/site-packages/click/core.py:1330` |
|  +62.8% |  +0.21µs |   1.8% → 0.8% |  0.3µs → 0.5µs |     1 | `Context.invoke`                | `/venv/lib/python3.13/site-packages/click/core.py:861`  |

##### `PurePathBase.with_segments` (`/usr/local/lib/python3.13/pathlib/_abc.py:130`)

|  Change |    Delta |             % |            Time | Calls | Caller                         | Location                                          |
| ------: | -------: | ------------: | --------------: | ----: | ------------------------------ | ------------------------------------------------- |
| +257.9% | +24.50µs | 34.4% → 45.4% |  9.5µs → 34.0µs |    10 | `PurePath.__truediv__`         | `/usr/local/lib/python3.13/pathlib/_local.py:148` |
| +129.4% | +16.88µs | 47.3% → 39.9% | 13.0µs → 29.9µs |    14 | `PurePath._from_parsed_string` | `/usr/local/lib/python3.13/pathlib/_local.py:252` |
| +119.0% |  +6.00µs | 18.3% → 14.7% |  5.0µs → 11.0µs |     4 | `Path.resolve`                 | `/usr/local/lib/python3.13/pathlib/_local.py:664` |

##### `realpath` (`<frozen posixpath>:388`)

|  Change |    Delta |      % |           Time | Calls | Caller         | Location                                          |
| ------: | -------: | -----: | -------------: | ----: | -------------- | ------------------------------------------------- |
| +159.0% | +44.58µs | 100.0% | 28.0µs → 0.1ms |     4 | `Path.resolve` | `/usr/local/lib/python3.13/pathlib/_local.py:664` |

##### `Counter.__init__` (`/usr/local/lib/python3.13/collections/__init__.py:602`)

|  Change |    Delta |      % |          Time | Calls | Caller               | Location                                                |
| ------: | -------: | -----: | ------------: | ----: | -------------------- | ------------------------------------------------------- |
| +489.0% | +42.58µs | 100.0% | 8.7µs → 0.1ms |     4 | `Command.get_params` | `/venv/lib/python3.13/site-packages/click/core.py:1103` |

##### `cleandoc` (`/usr/local/lib/python3.13/inspect.py:902`)

|  Change |    Delta |      % |           Time | Calls | Caller               | Location                                                |
| ------: | -------: | -----: | -------------: | ----: | -------------------- | ------------------------------------------------------- |
| +793.7% | +42.00µs | 100.0% | 5.3µs → 47.3µs |     1 | `Parameter.__init__` | `/venv/lib/python3.13/site-packages/click/core.py:2328` |

##### `_GeneratorContextManager.__exit__` (`/usr/local/lib/python3.13/contextlib.py:145`)

|  Change |    Delta |             % |           Time | Calls | Caller                          | Location                                                |
| ------: | -------: | ------------: | -------------: | ----: | ------------------------------- | ------------------------------------------------------- |
| +290.7% | +38.54µs | 71.0% → 92.0% | 13.3µs → 0.1ms |    30 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763` |
|  -19.8% |  -1.00µs |  27.0% → 7.2% |  5.0µs → 4.0µs |     1 | `Context.invoke`                | `/venv/lib/python3.13/site-packages/click/core.py:861`  |
|  +22.1% |  +0.08µs |   2.0% → 0.8% |  0.4µs → 0.5µs |     1 | `Command.make_context`          | `/venv/lib/python3.13/site-packages/click/core.py:1330` |

##### `PurePath.__fspath__` (`/usr/local/lib/python3.13/pathlib/_local.py:166`)

|  Change |    Delta |             % |           Time | Calls | Caller    | Location |
| ------: | -------: | ------------: | -------------: | ----: | --------- | -------- |
| +360.5% | +30.20µs | 60.9% → 76.8% | 8.4µs → 38.6µs |    14 | `stat`    | `posix`  |
| +155.0% |  +3.04µs | 14.3% → 10.0% |  2.0µs → 5.0µs |     3 | `open`    | `_io`    |
| +131.6% |  +1.92µs |  10.6% → 6.7% |  1.5µs → 3.4µs |     4 | `fspath`  | `posix`  |
| +103.2% |  +1.37µs |   9.7% → 5.4% |  1.3µs → 2.7µs |     3 | `mkdir`   | `posix`  |
|   -6.6% |  -0.04µs |   4.5% → 1.2% |          0.6µs |     1 | `replace` | `posix`  |

##### `_compile_info` (`/usr/local/lib/python3.13/re/_compiler.py:514`)

|  Change |    Delta |      % |            Time | Calls | Caller  | Location                                        |
| ------: | -------: | -----: | --------------: | ----: | ------- | ----------------------------------------------- |
| +270.6% | +33.59µs | 100.0% | 12.4µs → 46.0µs |     2 | `_code` | `/usr/local/lib/python3.13/re/_compiler.py:576` |

##### `Command.get_params` (`/venv/lib/python3.13/site-packages/click/core.py:1103`)

|  Change |    Delta |             % |           Time | Calls | Caller                | Location                                                |
| ------: | -------: | ------------: | -------------: | ----: | --------------------- | ------------------------------------------------------- |
| +343.2% |  +0.06ms | 71.7% → 67.8% | 18.9µs → 0.1ms |     1 | `Command.make_parser` | `/venv/lib/python3.13/site-packages/click/core.py:1227` |
| +432.9% | +32.29µs | 28.3% → 32.2% | 7.5µs → 39.8µs |     1 | `Command.parse_args`  | `/venv/lib/python3.13/site-packages/click/core.py:1367` |

##### `Command.get_help_option_names` (`/venv/lib/python3.13/site-packages/click/core.py:1178`)

|  Change |   Delta |      % |  Time | Calls | Caller                    | Location                                                |
| ------: | ------: | -----: | ----: | ----: | ------------------------- | ------------------------------------------------------- |
| +188.1% | +0.10ms | 100.0% | 0.1ms |     2 | `Command.get_help_option` | `/venv/lib/python3.13/site-packages/click/core.py:1193` |

##### `Option.add_to_parser` (`/venv/lib/python3.13/site-packages/click/core.py:3325`)

|  Change |   Delta |      % |           Time | Calls | Caller                | Location                                                |
| ------: | ------: | -----: | -------------: | ----: | --------------------- | ------------------------------------------------------- |
| +302.0% | +0.10ms | 100.0% | 31.6µs → 0.1ms |    29 | `Command.make_parser` | `/venv/lib/python3.13/site-packages/click/core.py:1227` |

##### `Command.parse_args` (`/venv/lib/python3.13/site-packages/click/core.py:1367`)

|  Change |   Delta |      % |           Time | Calls | Caller                 | Location                                                |
| ------: | ------: | -----: | -------------: | ----: | ---------------------- | ------------------------------------------------------- |
| +262.0% | +0.09ms | 100.0% | 32.7µs → 0.1ms |     1 | `Command.make_context` | `/venv/lib/python3.13/site-packages/click/core.py:1330` |

##### `Option.get_default` (`/venv/lib/python3.13/site-packages/click/core.py:3222`)

|  Change |   Delta |      % |           Time | Calls | Caller                    | Location                                                |
| ------: | ------: | -----: | -------------: | ----: | ------------------------- | ------------------------------------------------------- |
| +365.8% | +0.08ms | 100.0% | 22.0µs → 0.1ms |    29 | `Parameter.consume_value` | `/venv/lib/python3.13/site-packages/click/core.py:2518` |

##### `_split_opt` (`/venv/lib/python3.13/site-packages/click/parser.py:111`)

|  Change |   Delta |             % |           Time | Calls | Caller                | Location                                                 |
| ------: | ------: | ------------: | -------------: | ----: | --------------------- | -------------------------------------------------------- |
| +371.3% | +0.07ms | 93.4% → 97.5% | 18.3µs → 0.1ms |    41 | `_Option.__init__`    | `/venv/lib/python3.13/site-packages/click/parser.py:128` |
|  +67.9% | +0.88µs |   6.6% → 2.5% |  1.3µs → 2.2µs |     2 | `Option._parse_decls` | `/venv/lib/python3.13/site-packages/click/core.py:3264`  |

##### `Option.process_value` (`/venv/lib/python3.13/site-packages/click/core.py:3683`)

|  Change |   Delta |      % |           Time | Calls | Caller                          | Location                                                |
| ------: | ------: | -----: | -------------: | ----: | ------------------------------- | ------------------------------------------------------- |
| +426.9% | +0.07ms | 100.0% | 16.0µs → 0.1ms |    29 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763` |

##### `iter_params_for_processing.<locals>.sort_key` (`/venv/lib/python3.13/site-packages/click/core.py:163`)

|  Change |   Delta |      % |           Time | Calls | Caller   | Location   |
| ------: | ------: | -----: | -------------: | ----: | -------- | ---------- |
| +290.5% | +0.06ms | 100.0% | 20.3µs → 0.1ms |    30 | `sorted` | `builtins` |

##### `Option.resolve_envvar_value` (`/venv/lib/python3.13/site-packages/click/core.py:3555`)

|  Change |   Delta |      % |           Time | Calls | Caller                     | Location                                                |
| ------: | ------: | -----: | -------------: | ----: | -------------------------- | ------------------------------------------------------- |
| +338.3% | +0.06ms | 100.0% | 16.8µs → 0.1ms |    29 | `Option.value_from_envvar` | `/venv/lib/python3.13/site-packages/click/core.py:3579` |

##### `Parameter.type_cast_value` (`/venv/lib/python3.13/site-packages/click/core.py:2566`)

|  Change |   Delta |      % |           Time | Calls | Caller                    | Location                                                |
| ------: | ------: | -----: | -------------: | ----: | ------------------------- | ------------------------------------------------------- |
| +335.3% | +0.05ms | 100.0% | 15.1µs → 0.1ms |    21 | `Parameter.process_value` | `/venv/lib/python3.13/site-packages/click/core.py:2640` |

##### `Option.is_bool_flag` (`/venv/lib/python3.13/site-packages/click/core.py:3060`)

|  Change |    Delta |             % |           Time | Calls | Caller                         | Location                                                |
| ------: | -------: | ------------: | -------------: | ----: | ------------------------------ | ------------------------------------------------------- |
| +465.0% | +20.71µs | 31.9% → 45.3% | 4.5µs → 25.2µs |    15 | `Option.process_value`         | `/venv/lib/python3.13/site-packages/click/core.py:3683` |
| +198.2% |  +8.50µs | 30.8% → 23.0% | 4.3µs → 12.8µs |    15 | `Option._resolve_lazy_default` | `/venv/lib/python3.13/site-packages/click/core.py:3154` |
| +186.5% |  +8.38µs | 32.2% → 23.2% | 4.5µs → 12.9µs |    15 | `Option.add_to_parser`         | `/venv/lib/python3.13/site-packages/click/core.py:3325` |
| +569.8% |  +4.04µs |   5.1% → 8.5% |  0.7µs → 4.7µs |     2 | `Option._validate`             | `/venv/lib/python3.13/site-packages/click/core.py:3178` |

##### `Command.make_parser` (`/venv/lib/python3.13/site-packages/click/core.py:1227`)

|  Change |    Delta |      % |           Time | Calls | Caller               | Location                                                |
| ------: | -------: | -----: | -------------: | ----: | -------------------- | ------------------------------------------------------- |
| +204.5% | +39.96µs | 100.0% | 19.5µs → 0.1ms |     1 | `Command.parse_args` | `/venv/lib/python3.13/site-packages/click/core.py:1367` |

##### `Parameter.type_cast_value.<locals>.convert` (`/venv/lib/python3.13/site-packages/click/core.py:2591`)

|  Change |    Delta |      % |            Time | Calls | Caller                      | Location                                                |
| ------: | -------: | -----: | --------------: | ----: | --------------------------- | ------------------------------------------------------- |
| +336.9% | +38.17µs | 100.0% | 11.3µs → 49.5µs |    17 | `Parameter.type_cast_value` | `/venv/lib/python3.13/site-packages/click/core.py:2566` |

##### `Parameter.get_default` (`/venv/lib/python3.13/site-packages/click/core.py:2482`)

|  Change |    Delta |      % |           Time | Calls | Caller               | Location                                                |
| ------: | -------: | -----: | -------------: | ----: | -------------------- | ------------------------------------------------------- |
| +250.5% | +36.21µs | 100.0% | 14.5µs → 0.1ms |    29 | `Option.get_default` | `/venv/lib/python3.13/site-packages/click/core.py:3222` |

##### `Base.leaves` (`./blib2to3/pytree.py:210`)

| Change |   Delta |             % |            Time | Calls | Caller                     | Location                         |
| -----: | ------: | ------------: | --------------: | ----: | -------------------------- | -------------------------------- |
| -96.3% | -3.49ms | 99.1% → 84.5% |   3.6ms → 0.1ms |   594 | `Base.leaves`              | `./blib2to3/pytree.py:221 → 210` |
| -31.6% | -9.40µs |  0.8% → 12.7% | 29.7µs → 20.3µs |   153 | `convert_one_fmt_off_pair` | `./black/comments.py:177`        |
| +34.3% | +1.17µs |   0.1% → 2.9% |   3.4µs → 4.6µs |     9 | `preceding_leaf`           | `./black/nodes.py:441 → 436`     |

##### `Node.pre_order` (`./blib2to3/pytree.py:303`)

| Change |    Delta |             % |           Time | Calls | Caller              | Location                          |
| -----: | -------: | ------------: | -------------: | ----: | ------------------- | --------------------------------- |
| -56.2% |  -0.06ms | 31.8% → 19.1% | 0.1ms → 49.8µs |   228 | `get_features_used` | `./black/__init__.py:1307 → 1286` |
| -13.5% | -32.78µs | 68.2% → 80.9% |          0.2ms |   849 | `Node.pre_order`    | `./blib2to3/pytree.py:314 → 303`  |

##### `_stringify_ast` (`./black/parsing.py:182`)

| Change |    Delta |             % |          Time | Calls | Caller                           | Location                       |
| -----: | -------: | ------------: | ------------: | ----: | -------------------------------- | ------------------------------ |
| -10.3% | -48.75µs | 88.1% → 89.2% | 0.5ms → 0.4ms | 1,144 | `_stringify_ast_with_new_parent` | `./black/parsing.py:166 → 174` |
| -19.1% | -12.21µs | 11.9% → 10.8% |         0.1ms |   320 | `join`                           | `str`                          |

##### `Mode.__contains__` (`./black/mode.py:249`)

| Change |   Delta |             % |            Time | Calls | Caller                        | Location                     |
| -----: | ------: | ------------: | --------------: | ----: | ----------------------------- | ---------------------------- |
| -76.7% | -0.05ms | 62.4% → 25.5% |  0.1ms → 15.6µs |    30 | `transform_line`              | `./black/linegen.py:601`     |
| +47.6% | +6.29µs | 12.3% → 31.9% | 13.2µs → 19.5µs |    30 | `is_line_short_enough`        | `./black/lines.py:807 → 796` |
| -46.0% | -2.38µs |   4.8% → 4.6% |   5.2µs → 2.8µs |     3 | `LineGenerator.__post_init__` | `./black/linegen.py:557`     |
|  +7.0% | +1.26µs | 16.7% → 31.3% | 17.9µs → 19.1µs |    30 | `Line.is_docstring`           | `./black/lines.py:214 → 203` |
| +51.7% | +0.75µs |   1.4% → 3.6% |   1.5µs → 2.2µs |     3 | `is_docstring`                | `./black/nodes.py:558 → 553` |

##### `LineGenerator.visit_simple_stmt` (`./black/linegen.py:295`)

| Change |    Delta |      % |  Time | Calls | Caller          | Location                     |
| -----: | -------: | -----: | ----: | ----: | --------------- | ---------------------------- |
| -36.9% | -42.31µs | 100.0% | 0.1ms |    39 | `Visitor.visit` | `./black/nodes.py:163 → 152` |

##### `convert_one_fmt_off_pair` (`./black/comments.py:177`)

| Change |    Delta |      % |  Time | Calls | Caller              | Location                  |
| -----: | -------: | -----: | ----: | ----: | ------------------- | ------------------------- |
| -25.4% | -36.47µs | 100.0% | 0.1ms |     3 | `normalize_fmt_off` | `./black/comments.py:168` |

##### `_stringify_ast_with_new_parent` (`./black/parsing.py:174`)

| Change |    Delta |      % |  Time | Calls | Caller           | Location                       |
| -----: | -------: | -----: | ----: | ----: | ---------------- | ------------------------------ |
| -15.0% | -34.52µs | 100.0% | 0.2ms | 1,144 | `_stringify_ast` | `./black/parsing.py:174 → 182` |

##### `Line.contains_implicit_multiline_string_with_comments` (`./black/lines.py:250`)

| Change |    Delta |      % |  Time | Calls | Caller           | Location                 |
| -----: | -------: | -----: | ----: | ----: | ---------------- | ------------------------ |
| -18.3% | -18.85µs | 100.0% | 0.1ms |    27 | `transform_line` | `./black/linegen.py:601` |

##### `_parse_single_version` (`./black/parsing.py:125`)

| Change |   Delta |      % |            Time | Calls | Caller      | Location                       |
| -----: | ------: | -----: | --------------: | ----: | ----------- | ------------------------------ |
| -29.6% | -8.21µs | 100.0% | 27.7µs → 19.5µs |     2 | `parse_ast` | `./black/parsing.py:129 → 137` |

##### `_UnionGenericAlias.__hash__` (`/usr/local/lib/python3.13/typing.py:1796`)

|  Change |   Delta |             % |        Time | Calls | Caller                                        | Location                                  |
| ------: | ------: | ------------: | ----------: | ----: | --------------------------------------------- | ----------------------------------------- |
| removed | -5.37µs | 100.0% → 0.0% | 5.4µs → 0ms | 3 → 0 | `_tp_cache.<locals>.decorator.<locals>.inner` | `/usr/local/lib/python3.13/typing.py:426` |

##### `prev_siblings_are` (`./black/nodes.py:454`)

| Change |   Delta |             % |           Time | Calls | Caller              | Location                     |
| -----: | ------: | ------------: | -------------: | ----: | ------------------- | ---------------------------- |
| -47.2% | -4.92µs | 91.9% → 88.0% | 10.4µs → 5.5µs |     6 | `is_docstring`      | `./black/nodes.py:558 → 553` |
| -18.3% | -0.17µs |  8.1% → 12.0% |  0.9µs → 0.7µs |     6 | `prev_siblings_are` | `./black/nodes.py:459 → 454` |

##### `_tp_cache.<locals>.decorator.<locals>.inner` (`/usr/local/lib/python3.13/typing.py:426`)

| Change |   Delta |             % |            Time | Calls | Caller               | Location                          |
| -----: | ------: | ------------: | --------------: | ----: | -------------------- | --------------------------------- |
| -43.6% | -7.75µs | 73.0% → 51.9% | 17.8µs → 10.0µs | 6 → 3 | `get_future_imports` | `./black/__init__.py:1474 → 1453` |
| +41.1% | +2.71µs | 27.0% → 48.1% |   6.6µs → 9.3µs |     6 | `transform_line`     | `./black/linegen.py:601`          |

##### `supports_feature` (`./black/mode.py:192`)

| Change |   Delta |      % |            Time | Calls | Caller             | Location                          |
| -----: | ------: | -----: | --------------: | ----: | ------------------ | --------------------------------- |
| -24.1% | -5.00µs | 100.0% | 20.7µs → 15.7µs |     9 | `_format_str_once` | `./black/__init__.py:1236 → 1215` |

##### `type_repr` (`./blib2to3/pytree.py:29`)

| Change |   Delta |      % |  Time | Calls | Caller          | Location                     |
| -----: | ------: | -----: | ----: | ----: | --------------- | ---------------------------- |
|  -4.9% | -4.86µs | 100.0% | 0.1ms |    84 | `Visitor.visit` | `./black/nodes.py:163 → 152` |

##### `Leaf.leaves` (`./blib2to3/pytree.py:451`)

| Change |   Delta |      % |            Time | Calls | Caller        | Location                         |
| -----: | ------: | -----: | --------------: | ----: | ------------- | -------------------------------- |
| -21.9% | -4.55µs | 100.0% | 20.8µs → 16.2µs |   312 | `Base.leaves` | `./blib2to3/pytree.py:221 → 210` |

##### `readline` (`_io.StringIO`)

| Change |   Delta |      % |  Time | Calls | Caller            | Location                                 |
| -----: | ------: | -----: | ----: | ----: | ----------------- | ---------------------------------------- |
|  -2.3% | -2.73µs | 100.0% | 0.1ms |   332 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:565 → 554` |

##### `_normalize` (`./black/parsing.py:159`)

| Change |   Delta |      % |            Time | Calls | Caller           | Location                       |
| -----: | ------: | -----: | --------------: | ----: | ---------------- | ------------------------------ |
|  -9.5% | -2.63µs | 100.0% | 27.7µs → 25.0µs |     2 | `_stringify_ast` | `./black/parsing.py:174 → 182` |

##### `detect_target_versions` (`./black/__init__.py:1443`)

| Change |   Delta |      % |            Time | Calls | Caller             | Location                          |
| -----: | ------: | -----: | --------------: | ----: | ------------------ | --------------------------------- |
|  -5.2% | -2.57µs | 100.0% | 49.2µs → 46.6µs |     3 | `_format_str_once` | `./black/__init__.py:1236 → 1215` |

##### `PathSpec.from_lines` (`/venv/lib/python3.13/site-packages/pathspec/pathspec.py:286`)

| Change |   Delta |      % |          Time | Calls | Caller          | Location                     |
| -----: | ------: | -----: | ------------: | ----: | --------------- | ---------------------------- |
| -28.0% | -2.50µs | 100.0% | 8.9µs → 6.4µs |     1 | `get_gitignore` | `./black/files.py:250 → 247` |

##### `ord` (`builtins`)

| Change |   Delta |             % |            Time | Calls | Caller    | Location                                      |
| -----: | ------: | ------------: | --------------: | ----: | --------- | --------------------------------------------- |
| -10.5% | -1.49µs | 85.0% → 88.6% | 14.2µs → 12.7µs |   134 | `_parse`  | `/usr/local/lib/python3.13/re/_parser.py:511` |
| -34.9% | -0.87µs | 15.0% → 11.4% |   2.5µs → 1.6µs |    15 | `_escape` | `/usr/local/lib/python3.13/re/_parser.py:371` |

##### `normalize_string_prefix` (`./black/strings.py:143`)

| Change |   Delta |      % |           Time | Calls | Caller                       | Location                 |
| -----: | ------: | -----: | -------------: | ----: | ---------------------------- | ------------------------ |
| -19.3% | -2.17µs | 100.0% | 11.3µs → 9.1µs |     3 | `LineGenerator.visit_STRING` | `./black/linegen.py:413` |

##### `normalize_string_quotes` (`./black/strings.py:169`)

| Change |   Delta |      % |          Time | Calls | Caller                       | Location                 |
| -----: | ------: | -----: | ------------: | ----: | ---------------------------- | ------------------------ |
| -38.2% | -1.75µs | 100.0% | 4.6µs → 2.8µs |     3 | `LineGenerator.visit_STRING` | `./black/linegen.py:413` |

##### `LineGenerator.__init__` (`./black/linegen.py:103`)

| Change |   Delta |      % |          Time | Calls | Caller             | Location                          |
| -----: | ------: | -----: | ------------: | ----: | ------------------ | --------------------------------- |
| -17.3% | -1.50µs | 100.0% | 8.7µs → 7.2µs |     3 | `_format_str_once` | `./black/__init__.py:1236 → 1215` |

##### `Line.is_complex_subscript.<locals>.<genexpr>` (`./black/lines.py:445`)

| Change |   Delta |      % |          Time | Calls | Caller | Location   |
| -----: | ------: | -----: | ------------: | ----: | ------ | ---------- |
| -34.6% | -1.46µs | 100.0% | 4.2µs → 2.8µs |    12 | `any`  | `builtins` |

##### `parse_ast` (`./black/parsing.py:137`)

| Change |   Delta |      % |            Time | Calls | Caller              | Location                          |
| -----: | ------: | -----: | --------------: | ----: | ------------------- | --------------------------------- |
| -11.5% | -1.42µs | 100.0% | 12.4µs → 11.0µs |     2 | `assert_equivalent` | `./black/__init__.py:1524 → 1510` |

##### `__exit__` (`_io.BufferedReader`)

| Change |   Delta |             % |          Time | Calls | Caller                 | Location                                        |
| -----: | ------: | ------------: | ------------: | ----: | ---------------------- | ----------------------------------------------- |
| -34.0% | -1.46µs | 34.3% → 27.6% | 4.3µs → 2.8µs |     1 | `PathBase.read_bytes`  | `/usr/local/lib/python3.13/pathlib/_abc.py:621` |
|  -9.6% | -0.79µs | 65.7% → 72.4% | 8.2µs → 7.4µs |     1 | `format_file_in_place` | `./black/__init__.py:917 → 922`                 |

##### `exception` (`sys`)

| Change |   Delta |      % |          Time | Calls | Caller               | Location                                      |
| -----: | ------: | -----: | ------------: | ----: | -------------------- | --------------------------------------------- |
| -52.9% | -0.75µs | 100.0% | 1.4µs → 0.7µs |     2 | `ExitStack.__exit__` | `/usr/local/lib/python3.13/contextlib.py:571` |

##### `throw` (`generator`)

| Change |   Delta |      % |          Time | Calls | Caller                              | Location                                      |
| -----: | ------: | -----: | ------------: | ----: | ----------------------------------- | --------------------------------------------- |
| -11.7% | -0.21µs | 100.0% | 1.8µs → 1.6µs |     1 | `_GeneratorContextManager.__exit__` | `/usr/local/lib/python3.13/contextlib.py:145` |

##### `rpartition` (`str`)

| Change |   Delta |      % |          Time | Calls | Caller              | Location                            |
| -----: | ------: | -----: | ------------: | ----: | ------------------- | ----------------------------------- |
| -11.1% | -0.21µs | 100.0% | 1.9µs → 1.7µs |     2 | `ModuleSpec.parent` | `<frozen importlib._bootstrap>:645` |

##### `issubset` (`set`)

| Change |   Delta |      % |          Time | Calls | Caller                  | Location                 |
| -----: | ------: | -----: | ------------: | ----: | ----------------------- | ------------------------ |
| -11.6% | -0.13µs | 100.0% | 1.1µs → 1.0µs |     3 | `assert_is_leaf_string` | `./black/strings.py:108` |

##### `utf_8_decode` (`_codecs`)

| Change |   Delta |      % |          Time | Calls | Caller                              | Location              |
| -----: | ------: | -----: | ------------: | ----: | ----------------------------------- | --------------------- |
|  -3.3% | -0.04µs | 100.0% | 1.3µs → 1.2µs |     1 | `BufferedIncrementalDecoder.decode` | `<frozen codecs>:322` |

##### `seek` (`_io.BytesIO`)

| Change |    Delta |      % |  Time | Calls | Caller         | Location                          |
| -----: | -------: | -----: | ----: | ----: | -------------- | --------------------------------- |
|    ~0% | -<0.01µs | 100.0% | 0.6µs |     1 | `decode_bytes` | `./black/__init__.py:1290 → 1269` |

##### `__enter__` (`_io.BufferedRandom`)

| Change |    Delta |      % |  Time | Calls | Caller                            | Location                                    |
| -----: | -------: | -----: | ----: | ----: | --------------------------------- | ------------------------------------------- |
|    ~0% | -<0.01µs | 100.0% | 0.5µs |     1 | `_TemporaryFileWrapper.__enter__` | `/usr/local/lib/python3.13/tempfile.py:565` |

##### `_SpecialGenericAlias.__getitem__` (`/usr/local/lib/python3.13/typing.py:1657`)

| Change |   Delta |      % |           Time | Calls | Caller                                        | Location                                  |
| -----: | ------: | -----: | -------------: | ----: | --------------------------------------------- | ----------------------------------------- |
| -21.0% | -2.17µs | 100.0% | 10.3µs → 8.1µs |     1 | `_tp_cache.<locals>.decorator.<locals>.inner` | `/usr/local/lib/python3.13/typing.py:426` |

##### `ExitStack.__exit__` (`/usr/local/lib/python3.13/contextlib.py:571`)

| Change |   Delta |      % |          Time | Calls | Caller                               | Location                                               |
| -----: | ------: | -----: | ------------: | ----: | ------------------------------------ | ------------------------------------------------------ |
| -34.3% | -2.04µs | 100.0% | 6.0µs → 3.9µs |     2 | `Context._close_with_exception_info` | `/venv/lib/python3.13/site-packages/click/core.py:700` |

##### `_BaseGenericAlias.__init__` (`/usr/local/lib/python3.13/typing.py:1325`)

| Change |   Delta |      % |          Time | Calls | Caller                   | Location                                   |
| -----: | ------: | -----: | ------------: | ----: | ------------------------ | ------------------------------------------ |
| -52.2% | -1.96µs | 100.0% | 3.8µs → 1.8µs |     1 | `_GenericAlias.__init__` | `/usr/local/lib/python3.13/typing.py:1445` |

##### `_BaseGenericAlias.__setattr__` (`/usr/local/lib/python3.13/typing.py:1386`)

| Change |   Delta |             % |          Time | Calls | Caller                       | Location                                   |
| -----: | ------: | ------------: | ------------: | ----: | ---------------------------- | ------------------------------------------ |
| -39.4% | -3.00µs | 84.7% → 63.1% | 7.6µs → 4.6µs |     4 | `_BaseGenericAlias.__init__` | `/usr/local/lib/python3.13/typing.py:1325` |
| +96.9% | +1.33µs | 15.3% → 36.9% | 1.4µs → 2.7µs |     2 | `_GenericAlias.__init__`     | `/usr/local/lib/python3.13/typing.py:1445` |

##### `PurePathBase.suffix` (`/usr/local/lib/python3.13/pathlib/_abc.py:167`)

| Change |   Delta |             % |          Time | Calls | Caller                 | Location                        |
| -----: | ------: | ------------: | ------------: | ----: | ---------------------- | ------------------------------- |
| -35.3% | -1.21µs | 55.0% → 45.3% | 3.4µs → 2.2µs |     2 | `format_file_in_place` | `./black/__init__.py:917 → 922` |
|  -4.5% | -0.13µs | 45.0% → 54.7% | 2.8µs → 2.7µs |     1 | `get_sources`          | `./black/__init__.py:724 → 729` |

##### `Logger.isEnabledFor` (`/usr/local/lib/python3.13/logging/__init__.py:1774`)

| Change |   Delta |      % |            Time | Calls | Caller         | Location                                             |
| -----: | ------: | -----: | --------------: | ----: | -------------- | ---------------------------------------------------- |
|  -2.6% | -0.88µs | 100.0% | 34.2µs → 33.3µs |   153 | `Logger.debug` | `/usr/local/lib/python3.13/logging/__init__.py:1503` |

##### `PurePathBase.as_posix` (`/usr/local/lib/python3.13/pathlib/_abc.py:142`)

| Change |   Delta |      % |          Time | Calls | Caller        | Location                        |
| -----: | ------: | -----: | ------------: | ----: | ------------- | ------------------------------- |
| -42.9% | -0.75µs | 100.0% | 1.8µs → 1.0µs |     1 | `get_sources` | `./black/__init__.py:724 → 729` |

##### `catch_warnings.__exit__` (`/usr/local/lib/python3.13/warnings.py:509`)

| Change |   Delta |      % |          Time | Calls | Caller                  | Location                       |
| -----: | ------: | -----: | ------------: | ----: | ----------------------- | ------------------------------ |
| -22.4% | -0.71µs | 100.0% | 3.2µs → 2.5µs |     2 | `_parse_single_version` | `./black/parsing.py:117 → 125` |

##### `EnumType.__iter__.<locals>.<genexpr>` (`/usr/local/lib/python3.13/enum.py:801`)

| Change |   Delta |      % |           Time | Calls | Caller                   | Location                          |
| -----: | ------: | -----: | -------------: | ----: | ------------------------ | --------------------------------- |
|  -6.4% | -0.67µs | 100.0% | 10.4µs → 9.7µs |    36 | `detect_target_versions` | `./black/__init__.py:1464 → 1443` |

##### `_add_filter` (`/usr/local/lib/python3.13/warnings.py:188`)

| Change |   Delta |      % |          Time | Calls | Caller         | Location                                    |
| -----: | ------: | -----: | ------------: | ----: | -------------- | ------------------------------------------- |
| -12.2% | -0.63µs | 100.0% | 5.1µs → 4.5µs |     4 | `simplefilter` | `/usr/local/lib/python3.13/warnings.py:170` |

##### `Manager.getLogger` (`/usr/local/lib/python3.13/logging/__init__.py:1367`)

| Change |   Delta |      % |            Time | Calls | Caller      | Location                                             |
| -----: | ------: | -----: | --------------: | ----: | ----------- | ---------------------------------------------------- |
|  -3.8% | -0.62µs | 100.0% | 16.5µs → 15.9µs |     3 | `getLogger` | `/usr/local/lib/python3.13/logging/__init__.py:2139` |

##### `getLogger` (`/usr/local/lib/python3.13/logging/__init__.py:2139`)

| Change |   Delta |      % |          Time | Calls | Caller            | Location                         |
| -----: | ------: | -----: | ------------: | ----: | ----------------- | -------------------------------- |
|  -4.5% | -0.38µs | 100.0% | 8.5µs → 8.1µs |     3 | `Driver.__init__` | `./blib2to3/pgen2/driver.py:108` |

##### `ModuleSpec.parent` (`<frozen importlib._bootstrap>:645`)

| Change |   Delta |     % |          Time | Calls | Caller                    | Location                                                |
| -----: | ------: | ----: | ------------: | ----: | ------------------------- | ------------------------------------------------------- |
| -16.6% | -0.21µs | 55.5% | 1.3µs → 1.0µs |     1 | `Command.get_help_option` | `/venv/lib/python3.13/site-packages/click/core.py:1193` |
| -16.7% | -0.17µs | 44.5% | 1.0µs → 0.8µs |     1 | `type_repr`               | `./blib2to3/pytree.py:40 → 29`                          |

##### `_is_dunder` (`/usr/local/lib/python3.13/typing.py:1312`)

| Change |   Delta |      % |          Time | Calls | Caller                          | Location                                   |
| -----: | ------: | -----: | ------------: | ----: | ------------------------------- | ------------------------------------------ |
|  -8.2% | -0.37µs | 100.0% | 4.6µs → 4.2µs |     6 | `_BaseGenericAlias.__setattr__` | `/usr/local/lib/python3.13/typing.py:1386` |

##### `_TemporaryFileWrapper.__enter__` (`/usr/local/lib/python3.13/tempfile.py:565`)

| Change |   Delta |      % |          Time | Calls | Caller        | Location               |
| -----: | ------: | -----: | ------------: | ----: | ------------- | ---------------------- |
| -21.9% | -0.29µs | 100.0% | 1.3µs → 1.0µs |     1 | `Cache.write` | `./black/cache.py:132` |

##### `WeakKeyDictionary.__setitem__` (`/usr/local/lib/python3.13/weakref.py:427`)

| Change |   Delta |      % |          Time | Calls | Caller                                   | Location                                                  |
| -----: | ------: | -----: | ------------: | ----: | ---------------------------------------- | --------------------------------------------------------- |
| -30.4% | -0.29µs | 100.0% | 1.0µs → 0.7µs |     1 | `_make_cached_stream_func.<locals>.func` | `/venv/lib/python3.13/site-packages/click/_compat.py:553` |

##### `_type_convert` (`/usr/local/lib/python3.13/typing.py:164`)

| Change |   Delta |      % |          Time | Calls | Caller        | Location                                  |
| -----: | ------: | -----: | ------------: | ----: | ------------- | ----------------------------------------- |
| -23.7% | -0.21µs | 100.0% | 0.9µs → 0.7µs |     3 | `_type_check` | `/usr/local/lib/python3.13/typing.py:173` |

##### `_GenericAlias.__init__.<locals>.<genexpr>` (`/usr/local/lib/python3.13/typing.py:1449`)

| Change |   Delta |      % |          Time | Calls | Caller                   | Location                                   |
| -----: | ------: | -----: | ------------: | ----: | ------------------------ | ------------------------------------------ |
| -21.1% | -0.12µs | 100.0% | 0.6µs → 0.5µs |     4 | `_GenericAlias.__init__` | `/usr/local/lib/python3.13/typing.py:1445` |

##### `_is_compatible_text_stream` (`/venv/lib/python3.13/site-packages/click/_compat.py:230`)

| Change |   Delta |      % |          Time | Calls | Caller                       | Location                                                  |
| -----: | ------: | -----: | ------------: | ----: | ---------------------------- | --------------------------------------------------------- |
| -24.3% | -0.33µs | 100.0% | 1.4µs → 1.0µs |     1 | `_force_correct_text_stream` | `/venv/lib/python3.13/site-packages/click/_compat.py:241` |

##### `Context.exit` (`/venv/lib/python3.13/site-packages/click/core.py:823`)

| Change |   Delta |      % |          Time | Calls | Caller | Location                        |
| -----: | ------: | -----: | ------------: | ----: | ------ | ------------------------------- |
|  -4.4% | -0.21µs | 100.0% | 4.8µs → 4.6µs |     1 | `main` | `./black/__init__.py:244 → 240` |

##### `lookup_pattern` (`/venv/lib/python3.13/site-packages/pathspec/util.py:429`)

| Change |   Delta |      % |          Time | Calls | Caller                | Location                                                      |
| -----: | ------: | -----: | ------------: | ----: | --------------------- | ------------------------------------------------------------- |
| -20.1% | -0.21µs | 100.0% | 1.0µs → 0.8µs |     1 | `PathSpec.from_lines` | `/venv/lib/python3.13/site-packages/pathspec/pathspec.py:286` |

##### `_is_iterable` (`/venv/lib/python3.13/site-packages/pathspec/util.py:199`)

| Change |   Delta |      % |          Time | Calls | Caller                | Location                                                      |
| -----: | ------: | -----: | ------------: | ----: | --------------------- | ------------------------------------------------------------- |
|  -9.4% | -0.08µs | 100.0% | 0.9µs → 0.8µs |     1 | `PathSpec.from_lines` | `/venv/lib/python3.13/site-packages/pathspec/pathspec.py:286` |

### Total time

Every value includes callees.

#### Regressions

Functions with the largest increase in time spent within the function and its callees. Categories account for at least 1.0% of self time on the base or the current side.

|    Change |    Delta |             % |            Time |           Calls | Function                         | Location                                                    |
| --------: | -------: | ------------: | --------------: | --------------: | -------------------------------- | ----------------------------------------------------------- |
|    +49.9% | +11.57ms |        100.0% | 23.2ms → 34.8ms | 34,814 → 34,955 | `Command.__call__`               | `/venv/lib/python3.13/site-packages/click/core.py:1651`     |
|    +49.9% | +11.57ms |        100.0% | 23.2ms → 34.7ms | 34,813 → 34,954 | `Command.main`                   | `/venv/lib/python3.13/site-packages/click/core.py:1483`     |
|   +281.4% |  +6.36ms |  9.7% → 24.8% |   2.3ms → 8.6ms |           3,260 | `Command.make_context`           | `/venv/lib/python3.13/site-packages/click/core.py:1330`     |
|   +286.9% |  +6.32ms |  9.5% → 24.5% |   2.2ms → 8.5ms |           3,239 | `Command.parse_args`             | `/venv/lib/python3.13/site-packages/click/core.py:1367`     |
|    +24.9% |  +5.20ms | 90.0% → 75.0% | 20.9ms → 26.1ms | 31,525 → 31,666 | `Command.invoke`                 | `/venv/lib/python3.13/site-packages/click/core.py:1400`     |
|    +24.9% |  +5.19ms | 90.0% → 75.0% | 20.9ms → 26.1ms | 31,524 → 31,665 | `Context.invoke`                 | `/venv/lib/python3.13/site-packages/click/core.py:861`      |
|    +24.9% |  +5.19ms | 89.9% → 74.9% | 20.8ms → 26.0ms | 31,506 → 31,647 | `pass_context.<locals>.new_func` | `/venv/lib/python3.13/site-packages/click/decorators.py:33` |
|    +24.9% |  +5.18ms | 89.9% → 74.8% | 20.8ms → 26.0ms | 31,503 → 31,644 | `main`                           | `./black/__init__.py:244 → 240`                             |
|    +21.0% |  +4.12ms | 84.7% → 68.3% | 19.6ms → 23.8ms | 28,878 → 29,019 | `reformat_one`                   | `./black/__init__.py:860 → 865`                             |
|   +260.0% |  +3.74ms |  6.2% → 14.9% |   1.4ms → 5.2ms |           2,267 | `Parameter.handle_parse_result`  | `/venv/lib/python3.13/site-packages/click/core.py:2763`     |
|  +2573.1% |  +2.76ms |   0.5% → 8.2% |   0.1ms → 2.9ms |             102 | `echo`                           | `/venv/lib/python3.13/site-packages/click/utils.py:240`     |
|  +2298.7% |  +2.69ms |   0.5% → 8.1% |   0.1ms → 2.8ms |              99 | `out`                            | `./black/output.py:33`                                      |
|  +2360.8% |  +2.69ms |   0.5% → 8.1% |   0.1ms → 2.8ms |              96 | `_out`                           | `./black/output.py:15`                                      |
| +10346.0% |  +2.67ms |   0.1% → 7.8% |  25.8µs → 2.7ms |               7 | `write`                          | `_io.TextIOWrapper`                                         |
|  +5323.3% |  +2.56ms |   0.2% → 7.5% |  48.1µs → 2.6ms |              57 | `Cache.read`                     | `./black/cache.py:60`                                       |
| +11894.6% |  +2.48ms |   0.1% → 7.2% |  20.8µs → 2.5ms |              22 | `get_cache_file`                 | `./black/cache.py:50`                                       |
| +21992.0% |  +2.46ms |  <0.1% → 7.1% |  11.2µs → 2.5ms |               9 | `Mode.get_cache_key`             | `./black/mode.py:258 → 263`                                 |
|  +2884.2% |  +2.36ms |   0.4% → 7.0% |   0.1ms → 2.4ms |              49 | `Report.done`                    | `./black/report.py:36`                                      |
|   +224.1% |  +2.32ms |   4.5% → 9.7% |   1.0ms → 3.4ms |           1,263 | `Parameter.process_value`        | `/venv/lib/python3.13/site-packages/click/core.py:2640`     |
|   +227.1% |  +2.32ms |   4.4% → 9.6% |   1.0ms → 3.3ms |           1,306 | `Option.process_value`           | `/venv/lib/python3.13/site-packages/click/core.py:3683`     |

##### Ours

|    Change |   Delta |             % |            Time |           Calls | Function                      | Location                         |
| --------: | ------: | ------------: | --------------: | --------------: | ----------------------------- | -------------------------------- |
|    +24.9% | +5.18ms | 89.9% → 74.8% | 20.8ms → 26.0ms | 31,503 → 31,644 | `main`                        | `./black/__init__.py:244 → 240`  |
|    +21.0% | +4.12ms | 84.7% → 68.3% | 19.6ms → 23.8ms | 28,878 → 29,019 | `reformat_one`                | `./black/__init__.py:860 → 865`  |
|  +2298.7% | +2.69ms |   0.5% → 8.1% |   0.1ms → 2.8ms |              99 | `out`                         | `./black/output.py:33`           |
|  +2360.8% | +2.69ms |   0.5% → 8.1% |   0.1ms → 2.8ms |              96 | `_out`                        | `./black/output.py:15`           |
|  +5323.3% | +2.56ms |   0.2% → 7.5% |  48.1µs → 2.6ms |              57 | `Cache.read`                  | `./black/cache.py:60`            |
| +11894.6% | +2.48ms |   0.1% → 7.2% |  20.8µs → 2.5ms |              22 | `get_cache_file`              | `./black/cache.py:50`            |
| +21992.0% | +2.46ms |  <0.1% → 7.1% |  11.2µs → 2.5ms |               9 | `Mode.get_cache_key`          | `./black/mode.py:258 → 263`      |
|  +2884.2% | +2.36ms |   0.4% → 7.0% |   0.1ms → 2.4ms |              49 | `Report.done`                 | `./black/report.py:36`           |
|   +209.9% | +1.36ms |   2.8% → 5.8% |   0.6ms → 2.0ms |             655 | `read_pyproject_toml`         | `./black/__init__.py:123 → 119`  |
|   +210.3% | +1.35ms |   2.8% → 5.7% |   0.6ms → 2.0ms |             652 | `find_pyproject_toml`         | `./black/files.py:108 → 105`     |
|    +22.9% | +1.29ms | 24.4% → 20.0% |   5.7ms → 6.9ms |           9,422 | `lib2to3_parse`               | `./black/parsing.py:55`          |
|    +22.6% | +1.26ms | 24.0% → 19.6% |   5.6ms → 6.8ms |           9,386 | `Driver.parse_string`         | `./blib2to3/pgen2/driver.py:198` |
|    +22.7% | +1.25ms | 23.9% → 19.5% |   5.5ms → 6.8ms |           9,383 | `Driver.parse_tokens`         | `./blib2to3/pgen2/driver.py:114` |
|   +227.5% | +1.14ms |   2.2% → 4.7% |   0.5ms → 1.6ms |             458 | `find_project_root`           | `./black/files.py:56 → 53`       |
|    +97.6% | +0.98ms |   4.3% → 5.7% |   1.0ms → 2.0ms |           2,563 | `re_compile_maybe_verbose`    | `./black/__init__.py:222 → 218`  |
|    +22.4% | +0.92ms | 17.7% → 14.4% |   4.1ms → 5.0ms |           8,073 | `LineGenerator.visit_stmt`    | `./black/linegen.py:199`         |
|    +26.3% | +0.89ms | 14.6% → 12.3% |   3.4ms → 4.3ms |           6,843 | `LineGenerator.visit_suite`   | `./black/linegen.py:288`         |
|    +19.4% | +0.88ms | 19.6% → 15.6% |   4.5ms → 5.4ms |           8,539 | `Visitor.visit_default`       | `./black/nodes.py:187 → 176`     |
|    +19.3% | +0.88ms | 19.7% → 15.6% |   4.6ms → 5.4ms |           8,575 | `LineGenerator.visit_default` | `./black/linegen.py:134`         |
|    +18.5% | +0.87ms | 20.4% → 16.1% |   4.7ms → 5.6ms |           8,766 | `Visitor.visit`               | `./black/nodes.py:163 → 152`     |

##### Native

|    Change |    Delta |            % |           Time | Calls | Function             | Location            |
| --------: | -------: | -----------: | -------------: | ----: | -------------------- | ------------------- |
| +10346.0% |  +2.67ms |  0.1% → 7.8% | 25.8µs → 2.7ms |     7 | `write`              | `_io.TextIOWrapper` |
|   +235.9% |  +0.89ms |  1.6% → 3.7% |  0.4ms → 1.3ms | 2,160 | `isinstance`         | `builtins`          |
|   +156.2% |  +0.70ms |  1.9% → 3.3% |  0.5ms → 1.2ms |   257 | `stat`               | `posix`             |
|    +31.7% |  +0.65ms |  8.8% → 7.8% |  2.1ms → 2.7ms | 3,260 | `next`               | `builtins`          |
|   +243.6% |  +0.26ms |  0.5% → 1.1% |  0.1ms → 0.4ms |   119 | `_abc_instancecheck` | `_abc`              |
|   +231.4% |  +0.21ms |  0.4% → 0.9% |  0.1ms → 0.3ms |   102 | `_abc_subclasscheck` | `_abc`              |
|    +21.7% |  +0.16ms |  3.2% → 2.6% |  0.8ms → 0.9ms |   437 | `match`              | `re.Pattern`        |
|    +98.4% |  +0.16ms |  0.7% → 0.9% |  0.2ms → 0.3ms |    52 | `open`               | `_io`               |
|    +39.2% |  +0.12ms |  1.3% → 1.2% |  0.3ms → 0.4ms | 2,200 | `append`             | `list`              |
|   +121.2% |  +0.12ms |  0.4% → 0.6% |  0.1ms → 0.2ms |   165 | `sorted`             | `builtins`          |
|   +207.5% |  +0.09ms |  0.2% → 0.4% | 44.9µs → 0.1ms |    66 | `_count_elements`    | `_collections`      |
|    +41.7% |  +0.09ms |  1.0% → 0.9% |  0.2ms → 0.3ms | 1,997 | `len`                | `builtins`          |
|    +50.2% |  +0.09ms |         0.7% |  0.2ms → 0.3ms |   807 | `any`                | `builtins`          |
|    +88.1% |  +0.06ms |  0.3% → 0.4% |          0.1ms |   391 | `get`                | `dict`              |
|   +139.5% |  +0.06ms |  0.2% → 0.3% | 41.3µs → 0.1ms |     9 | `lstat`              | `posix`             |
|    +39.6% |  +0.05ms |  0.6% → 0.5% |  0.1ms → 0.2ms |     9 | `mkdir`              | `posix`             |
|    +68.0% | +49.51µs |  0.3% → 0.4% |          0.1ms |   297 | `__new__`            | `type`              |
|  +1495.5% | +47.96µs | <0.1% → 0.1% |  3.2µs → 0.1ms |     8 | `encode`             | `str`               |
|   +113.2% | +40.96µs |         0.2% | 36.2µs → 0.1ms |     1 | `openssl_sha256`     | `_hashlib`          |
|   +151.2% | +40.88µs |  0.1% → 0.2% | 27.0µs → 0.1ms |    59 | `index`              | `list`              |

##### Standard library

|  Change |   Delta |           % |          Time | Calls | Function                    | Location                                                |
| ------: | ------: | ----------: | ------------: | ----: | --------------------------- | ------------------------------------------------------- |
|  +97.3% | +0.97ms | 4.3% → 5.7% | 1.0ms → 2.0ms | 2,561 | `compile`                   | `/usr/local/lib/python3.13/re/__init__.py:287`          |
|  +97.3% | +0.97ms | 4.3% → 5.6% | 1.0ms → 2.0ms | 2,559 | `_compile`                  | `/usr/local/lib/python3.13/re/__init__.py:330`          |
|  +95.8% | +0.91ms | 4.1% → 5.4% | 1.0ms → 1.9ms | 2,521 | `compile`                   | `/usr/local/lib/python3.13/re/_compiler.py:743`         |
| +156.2% | +0.67ms | 1.9% → 3.2% | 0.4ms → 1.1ms |   269 | `Path.stat`                 | `/usr/local/lib/python3.13/pathlib/_local.py:510`       |
|  +78.1% | +0.51ms | 2.8% → 3.4% | 0.7ms → 1.2ms | 1,577 | `parse`                     | `/usr/local/lib/python3.13/re/_parser.py:970`           |
|  +75.6% | +0.48ms | 2.8% → 3.2% | 0.6ms → 1.1ms | 1,563 | `_parse_sub`                | `/usr/local/lib/python3.13/re/_parser.py:451`           |
|  +75.6% | +0.46ms | 2.6% → 3.1% | 0.6ms → 1.1ms | 1,551 | `_parse`                    | `/usr/local/lib/python3.13/re/_parser.py:511`           |
| +135.4% | +0.38ms | 1.2% → 1.9% | 0.3ms → 0.7ms |   926 | `_code`                     | `/usr/local/lib/python3.13/re/_compiler.py:576`         |
| +204.3% | +0.36ms | 0.8% → 1.5% | 0.2ms → 0.5ms |   324 | `PurePath.__str__`          | `/usr/local/lib/python3.13/pathlib/_local.py:227`       |
| +255.6% | +0.32ms | 0.5% → 1.3% | 0.1ms → 0.4ms |   263 | `PurePath.__fspath__`       | `/usr/local/lib/python3.13/pathlib/_local.py:166`       |
| +162.7% | +0.31ms | 0.8% → 1.4% | 0.2ms → 0.5ms |    86 | `PathBase.exists`           | `/usr/local/lib/python3.13/pathlib/_abc.py:442`         |
| +129.7% | +0.30ms | 1.0% → 1.5% | 0.2ms → 0.5ms |   866 | `_compile`                  | `/usr/local/lib/python3.13/re/_compiler.py:37`          |
| +220.2% | +0.28ms | 0.5% → 1.2% | 0.1ms → 0.4ms |   247 | `PurePath.drive`            | `/usr/local/lib/python3.13/pathlib/_local.py:289`       |
| +244.3% | +0.27ms | 0.5% → 1.1% | 0.1ms → 0.4ms |   129 | `ABCMeta.__instancecheck__` | `<frozen abc>:117`                                      |
| +126.8% | +0.27ms | 0.9% → 1.4% | 0.2ms → 0.5ms |   145 | `PathBase.is_file`          | `/usr/local/lib/python3.13/pathlib/_abc.py:476`         |
| +259.7% | +0.25ms | 0.4% → 1.0% | 0.1ms → 0.3ms |   134 | `Counter.__init__`          | `/usr/local/lib/python3.13/collections/__init__.py:602` |
| +226.9% | +0.24ms | 0.5% → 1.0% | 0.1ms → 0.4ms |    90 | `gettext`                   | `/usr/local/lib/python3.13/gettext.py:630`              |
| +231.7% | +0.24ms | 0.5% → 1.0% | 0.1ms → 0.3ms |    89 | `dgettext`                  | `/usr/local/lib/python3.13/gettext.py:590`              |
| +236.5% | +0.24ms | 0.4% → 1.0% | 0.1ms → 0.3ms |    87 | `translation`               | `/usr/local/lib/python3.13/gettext.py:531`              |
| +247.1% | +0.24ms | 0.4% → 1.0% | 0.1ms → 0.3ms |    86 | `find`                      | `/usr/local/lib/python3.13/gettext.py:491`              |

##### Third-party

|   Change |    Delta |             % |            Time |           Calls | Function                         | Location                                                     |
| -------: | -------: | ------------: | --------------: | --------------: | -------------------------------- | ------------------------------------------------------------ |
|   +49.9% | +11.57ms |        100.0% | 23.2ms → 34.8ms | 34,814 → 34,955 | `Command.__call__`               | `/venv/lib/python3.13/site-packages/click/core.py:1651`      |
|   +49.9% | +11.57ms |        100.0% | 23.2ms → 34.7ms | 34,813 → 34,954 | `Command.main`                   | `/venv/lib/python3.13/site-packages/click/core.py:1483`      |
|  +281.4% |  +6.36ms |  9.7% → 24.8% |   2.3ms → 8.6ms |           3,260 | `Command.make_context`           | `/venv/lib/python3.13/site-packages/click/core.py:1330`      |
|  +286.9% |  +6.32ms |  9.5% → 24.5% |   2.2ms → 8.5ms |           3,239 | `Command.parse_args`             | `/venv/lib/python3.13/site-packages/click/core.py:1367`      |
|   +24.9% |  +5.20ms | 90.0% → 75.0% | 20.9ms → 26.1ms | 31,525 → 31,666 | `Command.invoke`                 | `/venv/lib/python3.13/site-packages/click/core.py:1400`      |
|   +24.9% |  +5.19ms | 90.0% → 75.0% | 20.9ms → 26.1ms | 31,524 → 31,665 | `Context.invoke`                 | `/venv/lib/python3.13/site-packages/click/core.py:861`       |
|   +24.9% |  +5.19ms | 89.9% → 74.9% | 20.8ms → 26.0ms | 31,506 → 31,647 | `pass_context.<locals>.new_func` | `/venv/lib/python3.13/site-packages/click/decorators.py:33`  |
|  +260.0% |  +3.74ms |  6.2% → 14.9% |   1.4ms → 5.2ms |           2,267 | `Parameter.handle_parse_result`  | `/venv/lib/python3.13/site-packages/click/core.py:2763`      |
| +2573.1% |  +2.76ms |   0.5% → 8.2% |   0.1ms → 2.9ms |             102 | `echo`                           | `/venv/lib/python3.13/site-packages/click/utils.py:240`      |
|  +224.1% |  +2.32ms |   4.5% → 9.7% |   1.0ms → 3.4ms |           1,263 | `Parameter.process_value`        | `/venv/lib/python3.13/site-packages/click/core.py:2640`      |
|  +227.1% |  +2.32ms |   4.4% → 9.6% |   1.0ms → 3.3ms |           1,306 | `Option.process_value`           | `/venv/lib/python3.13/site-packages/click/core.py:3683`      |
|  +338.3% |  +2.01ms |   2.6% → 7.5% |   0.6ms → 2.6ms |             774 | `Command.make_parser`            | `/venv/lib/python3.13/site-packages/click/core.py:1227`      |
|  +349.7% |  +1.46ms |   1.8% → 5.4% |   0.4ms → 1.9ms |             407 | `Command.get_params`             | `/venv/lib/python3.13/site-packages/click/core.py:1103`      |
|  +380.3% |  +1.09ms |   1.2% → 4.0% |   0.3ms → 1.4ms |             263 | `Command.get_help_option`        | `/venv/lib/python3.13/site-packages/click/core.py:1193`      |
|  +381.9% |  +0.78ms |   0.9% → 2.8% |   0.2ms → 1.0ms |             452 | `Option.add_to_parser`           | `/venv/lib/python3.13/site-packages/click/core.py:3325`      |
|  +720.7% |  +0.70ms |   0.4% → 2.3% |   0.1ms → 0.8ms |              77 | `option.<locals>.decorator`      | `/venv/lib/python3.13/site-packages/click/decorators.py:373` |
|  +360.7% |  +0.69ms |   0.8% → 2.5% |   0.2ms → 0.9ms |             493 | `Option.consume_value`           | `/venv/lib/python3.13/site-packages/click/core.py:3627`      |
|  +767.6% |  +0.69ms |   0.4% → 2.2% |   0.1ms → 0.8ms |              73 | `Option.__init__`                | `/venv/lib/python3.13/site-packages/click/core.py:2983`      |
|  +407.6% |  +0.68ms |   0.7% → 2.4% |   0.2ms → 0.8ms |             380 | `_OptionParser.add_option`       | `/venv/lib/python3.13/site-packages/click/parser.py:265`     |
|  +872.1% |  +0.64ms |   0.3% → 2.1% |   0.1ms → 0.7ms |              65 | `Parameter.__init__`             | `/venv/lib/python3.13/site-packages/click/core.py:2328`      |

#### Improvements

Functions with the largest decrease in time spent within the function and its callees. Categories account for at least 1.0% of self time on the base or the current side.

| Change |    Delta |             % |            Time |           Calls | Function                                                | Location                                  |
| -----: | -------: | ------------: | --------------: | --------------: | ------------------------------------------------------- | ----------------------------------------- |
| -92.1% |  -3.53ms |  16.6% → 0.9% |   3.8ms → 0.3ms |           1,205 | `convert_one_fmt_off_pair`                              | `./black/comments.py:177`                 |
| -91.9% |  -3.53ms |  16.6% → 0.9% |   3.8ms → 0.3ms |           1,208 | `normalize_fmt_off`                                     | `./black/comments.py:168`                 |
| -95.2% |  -3.50ms |  15.9% → 0.5% |   3.7ms → 0.2ms |           1,068 | `Base.leaves`                                           | `./blib2to3/pytree.py:221 → 210`          |
| -12.8% |  -1.73ms | 58.7% → 34.1% | 13.6ms → 11.9ms | 16,362 → 16,456 | `format_str`                                            | `./black/__init__.py:1189 → 1168`         |
|  -7.1% |  -1.33ms | 80.6% → 50.0% | 18.7ms → 17.4ms | 28,461 → 28,602 | `format_file_contents`                                  | `./black/__init__.py:1054 → 1059`         |
|  -7.0% |  -1.22ms | 74.8% → 46.4% | 17.3ms → 16.1ms | 24,440 → 24,581 | `_format_str_once`                                      | `./black/__init__.py:1236 → 1215`         |
|  -6.0% |  -1.14ms | 81.7% → 51.2% | 18.9ms → 17.8ms | 28,507 → 28,648 | `format_file_in_place`                                  | `./black/__init__.py:917 → 922`           |
|  -8.1% |  -0.11ms |   5.7% → 3.5% |   1.3ms → 1.2ms |           4,017 | `assert_equivalent`                                     | `./black/__init__.py:1524 → 1510`         |
| -10.3% |  -0.10ms |   4.3% → 2.6% |   1.0ms → 0.9ms |           3,966 | `_stringify_ast`                                        | `./black/parsing.py:174 → 182`            |
| -25.2% |  -0.09ms |   1.6% → 0.8% |   0.4ms → 0.3ms |           1,377 | `Node.pre_order`                                        | `./blib2to3/pytree.py:314 → 303`          |
|  -9.8% |  -0.09ms |   4.0% → 2.4% |   0.9ms → 0.8ms |           3,618 | `_stringify_ast_with_new_parent`                        | `./black/parsing.py:166 → 174`            |
|  -8.2% |  -0.09ms |   4.7% → 2.9% |   1.1ms → 1.0ms |           4,017 | `join`                                                  | `str`                                     |
| -10.9% |  -0.08ms |   3.3% → 1.9% |   0.8ms → 0.7ms |           1,647 | `get_features_used`                                     | `./black/__init__.py:1307 → 1286`         |
|  -9.4% |  -0.08ms |   3.6% → 2.2% |           0.8ms |           1,821 | `detect_target_versions`                                | `./black/__init__.py:1464 → 1443`         |
| -27.2% | -41.17µs |   0.7% → 0.3% |   0.2ms → 0.1ms |             297 | `Mode.__contains__`                                     | `./black/mode.py:244 → 249`               |
| -10.4% | -27.92µs |   1.2% → 0.7% |   0.3ms → 0.2ms |             216 | `LineGenerator.visit_STRING`                            | `./black/linegen.py:413`                  |
| -14.8% | -16.87µs |   0.5% → 0.3% |           0.1ms |             159 | `Line.contains_implicit_multiline_string_with_comments` | `./black/lines.py:261 → 250`              |
| -15.8% | -15.75µs |   0.4% → 0.2% |           0.1ms |         76 → 67 | `get_future_imports`                                    | `./black/__init__.py:1474 → 1453`         |
| -17.1% | -14.54µs |   0.4% → 0.2% |           0.1ms |         73 → 64 | `_tp_cache.<locals>.decorator.<locals>.inner`           | `/usr/local/lib/python3.13/typing.py:426` |
| -39.7% | -12.25µs |          0.1% | 30.9µs → 18.6µs |              48 | `prev_siblings_are`                                     | `./black/nodes.py:459 → 454`              |

##### Ours

| Change |    Delta |             % |            Time |           Calls | Function                                                | Location                          |
| -----: | -------: | ------------: | --------------: | --------------: | ------------------------------------------------------- | --------------------------------- |
| -92.1% |  -3.53ms |  16.6% → 0.9% |   3.8ms → 0.3ms |           1,205 | `convert_one_fmt_off_pair`                              | `./black/comments.py:177`         |
| -91.9% |  -3.53ms |  16.6% → 0.9% |   3.8ms → 0.3ms |           1,208 | `normalize_fmt_off`                                     | `./black/comments.py:168`         |
| -95.2% |  -3.50ms |  15.9% → 0.5% |   3.7ms → 0.2ms |           1,068 | `Base.leaves`                                           | `./blib2to3/pytree.py:221 → 210`  |
| -12.8% |  -1.73ms | 58.7% → 34.1% | 13.6ms → 11.9ms | 16,362 → 16,456 | `format_str`                                            | `./black/__init__.py:1189 → 1168` |
|  -7.1% |  -1.33ms | 80.6% → 50.0% | 18.7ms → 17.4ms | 28,461 → 28,602 | `format_file_contents`                                  | `./black/__init__.py:1054 → 1059` |
|  -7.0% |  -1.22ms | 74.8% → 46.4% | 17.3ms → 16.1ms | 24,440 → 24,581 | `_format_str_once`                                      | `./black/__init__.py:1236 → 1215` |
|  -6.0% |  -1.14ms | 81.7% → 51.2% | 18.9ms → 17.8ms | 28,507 → 28,648 | `format_file_in_place`                                  | `./black/__init__.py:917 → 922`   |
|  -8.1% |  -0.11ms |   5.7% → 3.5% |   1.3ms → 1.2ms |           4,017 | `assert_equivalent`                                     | `./black/__init__.py:1524 → 1510` |
| -10.3% |  -0.10ms |   4.3% → 2.6% |   1.0ms → 0.9ms |           3,966 | `_stringify_ast`                                        | `./black/parsing.py:174 → 182`    |
| -25.2% |  -0.09ms |   1.6% → 0.8% |   0.4ms → 0.3ms |           1,377 | `Node.pre_order`                                        | `./blib2to3/pytree.py:314 → 303`  |
|  -9.8% |  -0.09ms |   4.0% → 2.4% |   0.9ms → 0.8ms |           3,618 | `_stringify_ast_with_new_parent`                        | `./black/parsing.py:166 → 174`    |
| -10.9% |  -0.08ms |   3.3% → 1.9% |   0.8ms → 0.7ms |           1,647 | `get_features_used`                                     | `./black/__init__.py:1307 → 1286` |
|  -9.4% |  -0.08ms |   3.6% → 2.2% |           0.8ms |           1,821 | `detect_target_versions`                                | `./black/__init__.py:1464 → 1443` |
| -27.2% | -41.17µs |   0.7% → 0.3% |   0.2ms → 0.1ms |             297 | `Mode.__contains__`                                     | `./black/mode.py:244 → 249`       |
| -10.4% | -27.92µs |   1.2% → 0.7% |   0.3ms → 0.2ms |             216 | `LineGenerator.visit_STRING`                            | `./black/linegen.py:413`          |
| -14.8% | -16.87µs |   0.5% → 0.3% |           0.1ms |             159 | `Line.contains_implicit_multiline_string_with_comments` | `./black/lines.py:261 → 250`      |
| -15.8% | -15.75µs |   0.4% → 0.2% |           0.1ms |         76 → 67 | `get_future_imports`                                    | `./black/__init__.py:1474 → 1453` |
| -39.7% | -12.25µs |          0.1% | 30.9µs → 18.6µs |              48 | `prev_siblings_are`                                     | `./black/nodes.py:459 → 454`      |
|  -6.2% |  -5.38µs |   0.4% → 0.2% |           0.1ms |              87 | `is_docstring`                                          | `./black/nodes.py:558 → 553`      |
| -22.4% |  -5.21µs |          0.1% | 23.2µs → 18.0µs |              27 | `normalize_string_prefix`                               | `./black/strings.py:143`          |

##### Native

| Change |    Delta |            % |            Time | Calls | Function       | Location             |
| -----: | -------: | -----------: | --------------: | ----: | -------------- | -------------------- |
|  -8.2% |  -0.09ms |  4.7% → 2.9% |   1.1ms → 1.0ms | 4,017 | `join`         | `str`                |
|  -2.3% |  -2.73µs |  0.5% → 0.3% |           0.1ms |   332 | `readline`     | `_io.StringIO`       |
| -14.2% |  -2.36µs | 0.1% → <0.1% | 16.7µs → 14.3µs |   149 | `ord`          | `builtins`           |
| -18.0% |  -2.25µs | 0.1% → <0.1% | 12.5µs → 10.2µs |     2 | `__exit__`     | `_io.BufferedReader` |
| -52.9% |  -0.75µs |        <0.1% |   1.4µs → 0.7µs |     2 | `exception`    | `sys`                |
| -11.1% |  -0.21µs |        <0.1% |   1.9µs → 1.7µs |     2 | `rpartition`   | `str`                |
| -11.6% |  -0.13µs |        <0.1% |   1.1µs → 1.0µs |     3 | `issubset`     | `set`                |
|  -1.3% |  -0.04µs |        <0.1% |   3.3µs → 3.2µs |     2 | `throw`        | `generator`          |
|  -3.3% |  -0.04µs |        <0.1% |   1.3µs → 1.2µs |     1 | `utf_8_decode` | `_codecs`            |
|    ~0% | -<0.01µs |        <0.1% |           0.6µs |     1 | `seek`         | `_io.BytesIO`        |
|    ~0% | -<0.01µs |        <0.1% |           0.5µs |     1 | `__enter__`    | `_io.BufferedRandom` |

##### Standard library

|  Change |    Delta |            % |            Time |   Calls | Function                                      | Location                                             |
| ------: | -------: | -----------: | --------------: | ------: | --------------------------------------------- | ---------------------------------------------------- |
|  -17.1% | -14.54µs |  0.4% → 0.2% |           0.1ms | 73 → 64 | `_tp_cache.<locals>.decorator.<locals>.inner` | `/usr/local/lib/python3.13/typing.py:426`            |
| removed |  -6.83µs | <0.1% → 0.0% |     6.8µs → 0ms |   6 → 0 | `_UnionGenericAlias.__hash__`                 | `/usr/local/lib/python3.13/typing.py:1796`           |
|  -33.6% |  -5.46µs | 0.1% → <0.1% | 16.3µs → 10.8µs |      15 | `_BaseGenericAlias.__init__`                  | `/usr/local/lib/python3.13/typing.py:1325`           |
|  -37.9% |  -2.79µs |        <0.1% |   7.4µs → 4.6µs |       4 | `ExitStack.__exit__`                          | `/usr/local/lib/python3.13/contextlib.py:571`        |
|   -5.0% |  -2.67µs |  0.2% → 0.1% |           0.1ms |      55 | `_SpecialGenericAlias.__getitem__`            | `/usr/local/lib/python3.13/typing.py:1657`           |
|   -9.3% |  -2.63µs |         0.1% | 28.1µs → 25.5µs |      33 | `_GenericAlias.__init__`                      | `/usr/local/lib/python3.13/typing.py:1445`           |
|  -15.1% |  -2.25µs | 0.1% → <0.1% | 14.9µs → 12.7µs |      22 | `_BaseGenericAlias.__setattr__`               | `/usr/local/lib/python3.13/typing.py:1386`           |
|   -5.9% |  -1.71µs |         0.1% | 29.1µs → 27.4µs |      18 | `getLogger`                                   | `/usr/local/lib/python3.13/logging/__init__.py:2139` |
|   -7.2% |  -1.46µs |         0.1% | 20.2µs → 18.8µs |      12 | `Manager.getLogger`                           | `/usr/local/lib/python3.13/logging/__init__.py:1367` |
|   -4.2% |  -1.29µs |         0.1% | 31.0µs → 29.7µs |      34 | `_SpecialGenericAlias.copy_with`              | `/usr/local/lib/python3.13/typing.py:1681`           |
|   -6.4% |  -0.67µs |        <0.1% |  10.4µs → 9.7µs |      36 | `EnumType.__iter__.<locals>.<genexpr>`        | `/usr/local/lib/python3.13/enum.py:801`              |
|  -19.1% |  -0.67µs |        <0.1% |   3.5µs → 2.8µs |       4 | `catch_warnings.__exit__`                     | `/usr/local/lib/python3.13/warnings.py:509`          |
|  -14.1% |  -0.58µs |        <0.1% |   4.1µs → 3.5µs |       4 | `ModuleSpec.parent`                           | `<frozen importlib._bootstrap>:645`                  |
|   -9.8% |  -0.58µs |        <0.1% |   5.9µs → 5.3µs |      16 | `_is_dunder`                                  | `/usr/local/lib/python3.13/typing.py:1312`           |
|  -21.8% |  -0.50µs |        <0.1% |   2.3µs → 1.8µs |       3 | `PurePathBase.as_posix`                       | `/usr/local/lib/python3.13/pathlib/_abc.py:142`      |
|  -16.3% |  -0.29µs |        <0.1% |   1.8µs → 1.5µs |       2 | `_TemporaryFileWrapper.__enter__`             | `/usr/local/lib/python3.13/tempfile.py:565`          |
|  -30.4% |  -0.29µs |        <0.1% |   1.0µs → 0.7µs |       1 | `WeakKeyDictionary.__setitem__`               | `/usr/local/lib/python3.13/weakref.py:427`           |
|   -2.1% |  -0.21µs |        <0.1% |  10.1µs → 9.9µs |      15 | `PurePathBase.suffix`                         | `/usr/local/lib/python3.13/pathlib/_abc.py:167`      |
|  -13.3% |  -0.17µs |        <0.1% |   1.2µs → 1.1µs |       4 | `_type_convert`                               | `/usr/local/lib/python3.13/typing.py:164`            |
|  -21.1% |  -0.12µs |        <0.1% |   0.6µs → 0.5µs |       4 | `_GenericAlias.__init__.<locals>.<genexpr>`   | `/usr/local/lib/python3.13/typing.py:1449`           |

##### Third-party

| Change |   Delta |     % |            Time | Calls | Function                             | Location                                                  |
| -----: | ------: | ----: | --------------: | ----: | ------------------------------------ | --------------------------------------------------------- |
|  -4.3% | -0.79µs |  0.1% | 18.3µs → 17.5µs |     8 | `Context._close_with_exception_info` | `/venv/lib/python3.13/site-packages/click/core.py:700`    |
|  -6.5% | -0.25µs | <0.1% |   3.8µs → 3.6µs |     5 | `_is_iterable`                       | `/venv/lib/python3.13/site-packages/pathspec/util.py:199` |
| -20.1% | -0.21µs | <0.1% |   1.0µs → 0.8µs |     1 | `lookup_pattern`                     | `/venv/lib/python3.13/site-packages/pathspec/util.py:429` |

#### Callers

Callers with the largest change in contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `Command.main` (`/venv/lib/python3.13/site-packages/click/core.py:1483`)

| Change |    Delta |      % |            Time |           Calls | Caller             | Location                                                |
| -----: | -------: | -----: | --------------: | --------------: | ------------------ | ------------------------------------------------------- |
| +49.9% | +11.57ms | 100.0% | 23.2ms → 34.7ms | 34,813 → 34,954 | `Command.__call__` | `/venv/lib/python3.13/site-packages/click/core.py:1651` |

##### `Command.make_context` (`/venv/lib/python3.13/site-packages/click/core.py:1330`)

|  Change |   Delta |      % |          Time | Calls | Caller         | Location                                                |
| ------: | ------: | -----: | ------------: | ----: | -------------- | ------------------------------------------------------- |
| +281.4% | +6.36ms | 100.0% | 2.3ms → 8.6ms | 3,260 | `Command.main` | `/venv/lib/python3.13/site-packages/click/core.py:1483` |

##### `Command.parse_args` (`/venv/lib/python3.13/site-packages/click/core.py:1367`)

|  Change |   Delta |      % |          Time | Calls | Caller                 | Location                                                |
| ------: | ------: | -----: | ------------: | ----: | ---------------------- | ------------------------------------------------------- |
| +286.9% | +6.32ms | 100.0% | 2.2ms → 8.5ms | 3,239 | `Command.make_context` | `/venv/lib/python3.13/site-packages/click/core.py:1330` |

##### `Command.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:1400`)

| Change |   Delta |      % |            Time |           Calls | Caller         | Location                                                |
| -----: | ------: | -----: | --------------: | --------------: | -------------- | ------------------------------------------------------- |
| +24.9% | +5.20ms | 100.0% | 20.9ms → 26.1ms | 31,525 → 31,666 | `Command.main` | `/venv/lib/python3.13/site-packages/click/core.py:1483` |

##### `Context.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:861`)

| Change |   Delta |      % |            Time |           Calls | Caller           | Location                                                |
| -----: | ------: | -----: | --------------: | --------------: | ---------------- | ------------------------------------------------------- |
| +24.9% | +5.19ms | 100.0% | 20.9ms → 26.1ms | 31,524 → 31,665 | `Command.invoke` | `/venv/lib/python3.13/site-packages/click/core.py:1400` |

##### `pass_context.<locals>.new_func` (`/venv/lib/python3.13/site-packages/click/decorators.py:33`)

| Change |   Delta |      % |            Time |           Calls | Caller           | Location                                               |
| -----: | ------: | -----: | --------------: | --------------: | ---------------- | ------------------------------------------------------ |
| +24.9% | +5.19ms | 100.0% | 20.8ms → 26.0ms | 31,506 → 31,647 | `Context.invoke` | `/venv/lib/python3.13/site-packages/click/core.py:861` |

##### `main` (`./black/__init__.py:240`)

| Change |   Delta |      % |            Time |           Calls | Caller                           | Location                                                    |
| -----: | ------: | -----: | --------------: | --------------: | -------------------------------- | ----------------------------------------------------------- |
| +24.9% | +5.18ms | 100.0% | 20.8ms → 26.0ms | 31,503 → 31,644 | `pass_context.<locals>.new_func` | `/venv/lib/python3.13/site-packages/click/decorators.py:33` |

##### `reformat_one` (`./black/__init__.py:865`)

| Change |   Delta |      % |            Time |           Calls | Caller | Location                        |
| -----: | ------: | -----: | --------------: | --------------: | ------ | ------------------------------- |
| +21.0% | +4.12ms | 100.0% | 19.6ms → 23.8ms | 28,878 → 29,019 | `main` | `./black/__init__.py:244 → 240` |

##### `Parameter.handle_parse_result` (`/venv/lib/python3.13/site-packages/click/core.py:2763`)

|  Change |   Delta |      % |          Time | Calls | Caller               | Location                                                |
| ------: | ------: | -----: | ------------: | ----: | -------------------- | ------------------------------------------------------- |
| +260.0% | +3.74ms | 100.0% | 1.4ms → 5.2ms | 2,267 | `Command.parse_args` | `/venv/lib/python3.13/site-packages/click/core.py:1367` |

##### `echo` (`/venv/lib/python3.13/site-packages/click/utils.py:240`)

|   Change |   Delta |             % |          Time | Calls | Caller | Location                        |
| -------: | ------: | ------------: | ------------: | ----: | ------ | ------------------------------- |
| +2726.4% | +2.68ms | 91.6% → 96.9% | 0.1ms → 2.8ms |    81 | `_out` | `./black/output.py:15`          |
|  +891.7% | +0.08ms |   8.4% → 3.1% | 9.0µs → 0.1ms |    21 | `main` | `./black/__init__.py:244 → 240` |

##### `out` (`./black/output.py:33`)

|   Change |   Delta |             % |           Time | Calls | Caller        | Location                        |
| -------: | ------: | ------------: | -------------: | ----: | ------------- | ------------------------------- |
| +3042.3% | +2.36ms | 66.1% → 86.5% |  0.1ms → 2.4ms |    47 | `Report.done` | `./black/report.py:36`          |
|  +851.9% | +0.34ms | 33.9% → 13.5% | 39.8µs → 0.4ms |    52 | `main`        | `./black/__init__.py:244 → 240` |

##### `_out` (`./black/output.py:15`)

|   Change |   Delta |      % |          Time | Calls | Caller | Location               |
| -------: | ------: | -----: | ------------: | ----: | ------ | ---------------------- |
| +2360.8% | +2.69ms | 100.0% | 0.1ms → 2.8ms |    96 | `out`  | `./black/output.py:33` |

##### `write` (`_io.TextIOWrapper`)

|    Change |   Delta |             % |           Time | Calls | Caller                 | Location                                                  |
| --------: | ------: | ------------: | -------------: | ----: | ---------------------- | --------------------------------------------------------- |
| +11271.0% | +2.67ms | 91.8% → 99.9% | 23.7µs → 2.7ms |     4 | `echo`                 | `/venv/lib/python3.13/site-packages/click/utils.py:240`   |
|    +28.7% | +0.42µs |   5.6% → 0.1% |  1.5µs → 1.9µs |     2 | `_is_binary_writer`    | `/venv/lib/python3.13/site-packages/click/_compat.py:163` |
|    +18.6% | +0.12µs |  2.6% → <0.1% |  0.7µs → 0.8µs |     1 | `format_file_in_place` | `./black/__init__.py:917 → 922`                           |

##### `Cache.read` (`./black/cache.py:60`)

|   Change |   Delta |      % |           Time | Calls | Caller         | Location                        |
| -------: | ------: | -----: | -------------: | ----: | -------------- | ------------------------------- |
| +5323.3% | +2.56ms | 100.0% | 48.1µs → 2.6ms |    57 | `reformat_one` | `./black/__init__.py:860 → 865` |

##### `get_cache_file` (`./black/cache.py:50`)

|    Change |   Delta |      % |           Time | Calls | Caller       | Location              |
| --------: | ------: | -----: | -------------: | ----: | ------------ | --------------------- |
| +11894.6% | +2.48ms | 100.0% | 20.8µs → 2.5ms |    22 | `Cache.read` | `./black/cache.py:60` |

##### `Mode.get_cache_key` (`./black/mode.py:263`)

|    Change |   Delta |      % |           Time | Calls | Caller           | Location              |
| --------: | ------: | -----: | -------------: | ----: | ---------------- | --------------------- |
| +21992.0% | +2.46ms | 100.0% | 11.2µs → 2.5ms |     9 | `get_cache_file` | `./black/cache.py:50` |

##### `Report.done` (`./black/report.py:36`)

|   Change |   Delta |      % |          Time | Calls | Caller         | Location                        |
| -------: | ------: | -----: | ------------: | ----: | -------------- | ------------------------------- |
| +2884.2% | +2.36ms | 100.0% | 0.1ms → 2.4ms |    49 | `reformat_one` | `./black/__init__.py:860 → 865` |

##### `Parameter.process_value` (`/venv/lib/python3.13/site-packages/click/core.py:2640`)

|  Change |   Delta |             % |           Time | Calls | Caller                          | Location                                                |
| ------: | ------: | ------------: | -------------: | ----: | ------------------------------- | ------------------------------------------------------- |
| +222.9% | +2.23ms | 96.4% → 96.1% |  1.0ms → 3.2ms | 1,247 | `Option.process_value`          | `/venv/lib/python3.13/site-packages/click/core.py:3683` |
| +257.2% | +0.09ms |   3.6% → 3.9% | 36.9µs → 0.1ms |    16 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763` |

##### `Option.process_value` (`/venv/lib/python3.13/site-packages/click/core.py:3683`)

|  Change |   Delta |      % |          Time | Calls | Caller                          | Location                                                |
| ------: | ------: | -----: | ------------: | ----: | ------------------------------- | ------------------------------------------------------- |
| +227.1% | +2.32ms | 100.0% | 1.0ms → 3.3ms | 1,306 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763` |

##### `read_pyproject_toml` (`./black/__init__.py:119`)

|  Change |   Delta |      % |          Time | Calls | Caller                    | Location                                                |
| ------: | ------: | -----: | ------------: | ----: | ------------------------- | ------------------------------------------------------- |
| +209.9% | +1.36ms | 100.0% | 0.6ms → 2.0ms |   655 | `Parameter.process_value` | `/venv/lib/python3.13/site-packages/click/core.py:2640` |

##### `find_pyproject_toml` (`./black/files.py:105`)

|  Change |   Delta |      % |          Time | Calls | Caller                | Location                        |
| ------: | ------: | -----: | ------------: | ----: | --------------------- | ------------------------------- |
| +210.3% | +1.35ms | 100.0% | 0.6ms → 2.0ms |   652 | `read_pyproject_toml` | `./black/__init__.py:123 → 119` |

##### `lib2to3_parse` (`./black/parsing.py:55`)

| Change |   Delta |      % |          Time | Calls | Caller             | Location                          |
| -----: | ------: | -----: | ------------: | ----: | ------------------ | --------------------------------- |
| +22.9% | +1.29ms | 100.0% | 5.7ms → 6.9ms | 9,422 | `_format_str_once` | `./black/__init__.py:1236 → 1215` |

##### `Driver.parse_string` (`./blib2to3/pgen2/driver.py:198`)

| Change |   Delta |      % |          Time | Calls | Caller          | Location                |
| -----: | ------: | -----: | ------------: | ----: | --------------- | ----------------------- |
| +22.6% | +1.26ms | 100.0% | 5.6ms → 6.8ms | 9,386 | `lib2to3_parse` | `./black/parsing.py:55` |

##### `Driver.parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

| Change |   Delta |      % |          Time | Calls | Caller                | Location                         |
| -----: | ------: | -----: | ------------: | ----: | --------------------- | -------------------------------- |
| +22.7% | +1.25ms | 100.0% | 5.5ms → 6.8ms | 9,383 | `Driver.parse_string` | `./blib2to3/pgen2/driver.py:198` |

##### `find_project_root` (`./black/files.py:53`)

|  Change |   Delta |      % |          Time | Calls | Caller                | Location                     |
| ------: | ------: | -----: | ------------: | ----: | --------------------- | ---------------------------- |
| +227.5% | +1.14ms | 100.0% | 0.5ms → 1.6ms |   458 | `find_pyproject_toml` | `./black/files.py:108 → 105` |

##### `re_compile_maybe_verbose` (`./black/__init__.py:218`)

|  Change |   Delta |             % |          Time | Calls | Caller           | Location                        |
| ------: | ------: | ------------: | ------------: | ----: | ---------------- | ------------------------------- |
| +228.5% | +0.51ms | 22.5% → 37.5% | 0.2ms → 0.7ms |   353 | `validate_regex` | `./black/__init__.py:233 → 229` |
|  +59.6% | +0.46ms | 77.5% → 62.5% | 0.8ms → 1.2ms | 2,210 | `get_sources`    | `./black/__init__.py:724 → 729` |

##### `LineGenerator.visit_stmt` (`./black/linegen.py:199`)

| Change |   Delta |      % |          Time | Calls | Caller          | Location                     |
| -----: | ------: | -----: | ------------: | ----: | --------------- | ---------------------------- |
| +22.4% | +0.92ms | 100.0% | 4.1ms → 5.0ms | 8,073 | `Visitor.visit` | `./black/nodes.py:163 → 152` |

##### `LineGenerator.visit_suite` (`./black/linegen.py:288`)

| Change |   Delta |      % |          Time | Calls | Caller          | Location                     |
| -----: | ------: | -----: | ------------: | ----: | --------------- | ---------------------------- |
| +26.3% | +0.89ms | 100.0% | 3.4ms → 4.3ms | 6,843 | `Visitor.visit` | `./black/nodes.py:163 → 152` |

##### `Visitor.visit_default` (`./black/nodes.py:176`)

| Change |   Delta |      % |          Time | Calls | Caller                        | Location                 |
| -----: | ------: | -----: | ------------: | ----: | ----------------------------- | ------------------------ |
| +19.4% | +0.88ms | 100.0% | 4.5ms → 5.4ms | 8,539 | `LineGenerator.visit_default` | `./black/linegen.py:134` |

##### `LineGenerator.visit_default` (`./black/linegen.py:134`)

| Change |    Delta |             % |            Time | Calls | Caller                            | Location                     |
| -----: | -------: | ------------: | --------------: | ----: | --------------------------------- | ---------------------------- |
| +26.5% |  +0.89ms | 74.1% → 78.5% |   3.4ms → 4.3ms | 6,798 | `LineGenerator.visit_suite`       | `./black/linegen.py:288`     |
| +19.3% |  +0.88ms |        100.0% |   4.6ms → 5.4ms | 8,575 | `Visitor.visit`                   | `./black/nodes.py:163 → 152` |
| +23.7% |  +0.77ms | 71.0% → 73.6% |   3.2ms → 4.0ms | 6,288 | `LineGenerator.visit_simple_stmt` | `./black/linegen.py:295`     |
| +24.8% |  +0.14ms | 12.3% → 12.8% |   0.6ms → 0.7ms | 1,284 | `LineGenerator.visit_power`       | `./black/linegen.py:341`     |
| +66.3% | +19.08µs |   0.6% → 0.9% | 28.8µs → 47.9µs |    84 | `LineGenerator.visit_DEDENT`      | `./black/linegen.py:185`     |

##### `Visitor.visit` (`./black/nodes.py:152`)

| Change |   Delta |             % |          Time | Calls | Caller                     | Location                          |
| -----: | ------: | ------------: | ------------: | ----: | -------------------------- | --------------------------------- |
| +23.2% | +0.93ms | 84.5% → 87.8% | 4.0ms → 4.9ms | 7,917 | `LineGenerator.visit_stmt` | `./black/linegen.py:199`          |
| +19.4% | +0.88ms | 95.9% → 96.6% | 4.5ms → 5.4ms | 8,503 | `Visitor.visit_default`    | `./black/nodes.py:187 → 176`      |
| +18.5% | +0.87ms |        100.0% | 4.7ms → 5.6ms | 8,766 | `_format_str_once`         | `./black/__init__.py:1236 → 1215` |

##### `isinstance` (`builtins`)

|    Change |    Delta |             % |            Time | Calls | Caller                   | Location                                                 |
| --------: | -------: | ------------: | --------------: | ----: | ------------------------ | -------------------------------------------------------- |
|  +1507.9% |  +0.57ms | 10.0% → 47.9% |  37.9µs → 0.6ms |    44 | `convert_type`           | `/venv/lib/python3.13/site-packages/click/types.py:1356` |
|   +239.4% |  +0.10ms | 10.5% → 10.6% |  39.8µs → 0.1ms |    60 | `Counter.update`         | `/usr/local/lib/python3.13/collections/__init__.py:676`  |
| +16944.5% |  +0.06ms |   0.1% → 5.0% |   0.4µs → 0.1ms |     1 | `normalize_encoding`     | `/usr/local/lib/python3.13/encodings/__init__.py:44`     |
|   +184.8% | +31.42µs |   4.5% → 3.8% | 17.0µs → 48.4µs |    14 | `Option.consume_value`   | `/venv/lib/python3.13/site-packages/click/core.py:3627`  |
|    +53.5% | +19.70µs |   9.7% → 4.4% |  36.8µs → 0.1ms |   348 | `SubPattern.__getitem__` | `/usr/local/lib/python3.13/re/_parser.py:167`            |

##### `stat` (`posix`)

|  Change |    Delta |             % |            Time | Calls | Caller         | Location                                                 |
| ------: | -------: | ------------: | --------------: | ----: | -------------- | -------------------------------------------------------- |
| +155.6% |  +0.66ms | 94.4% → 94.2% |   0.4ms → 1.1ms |   255 | `Path.stat`    | `/usr/local/lib/python3.13/pathlib/_local.py:510`        |
| +229.8% | +20.87µs |   2.0% → 2.6% |  9.1µs → 30.0µs |     1 | `Path.convert` | `/venv/lib/python3.13/site-packages/click/types.py:1161` |
| +128.8% | +20.67µs |   3.6% → 3.2% | 16.0µs → 36.7µs |     1 | `exists`       | `<frozen genericpath>:16`                                |

##### `next` (`builtins`)

|  Change |    Delta |             % |            Time | Calls | Caller                               | Location                                      |
| ------: | -------: | ------------: | --------------: | ----: | ------------------------------------ | --------------------------------------------- |
|  +29.0% |  +0.56ms | 94.7% → 92.7% |   1.9ms → 2.5ms | 2,971 | `TokenProxy.__next__`                | `./blib2to3/pgen2/driver.py:80`               |
| +279.9% | +36.62µs |   0.6% → 1.8% | 13.1µs → 49.7µs |    65 | `_GeneratorContextManager.__exit__`  | `/usr/local/lib/python3.13/contextlib.py:145` |
| +225.5% | +33.17µs |   0.7% → 1.8% | 14.7µs → 47.9µs |    68 | `_GeneratorContextManager.__enter__` | `/usr/local/lib/python3.13/contextlib.py:136` |
|  +17.0% |  +9.25µs |   2.6% → 2.4% |           0.1ms |    60 | `_hugging_power_ops_line_to_string`  | `./black/linegen.py:590`                      |
|  +32.1% |  +5.83µs |          0.9% | 18.2µs → 24.0µs |    24 | `_mkstemp_inner`                     | `/usr/local/lib/python3.13/tempfile.py:243`   |

##### `_abc_instancecheck` (`_abc`)

|  Change |   Delta |      % |          Time | Calls | Caller                      | Location           |
| ------: | ------: | -----: | ------------: | ----: | --------------------------- | ------------------ |
| +243.6% | +0.26ms | 100.0% | 0.1ms → 0.4ms |   119 | `ABCMeta.__instancecheck__` | `<frozen abc>:117` |

##### `_abc_subclasscheck` (`_abc`)

|  Change |   Delta |      % |          Time | Calls | Caller                      | Location           |
| ------: | ------: | -----: | ------------: | ----: | --------------------------- | ------------------ |
| +231.4% | +0.21ms | 100.0% | 0.1ms → 0.3ms |   102 | `ABCMeta.__subclasscheck__` | `<frozen abc>:121` |

##### `match` (`re.Pattern`)

| Change |   Delta |             % |          Time | Calls | Caller                                 | Location                                    |
| -----: | ------: | ------------: | ------------: | ----: | -------------------------------------- | ------------------------------------------- |
| +22.6% | +0.17ms | 98.6% → 99.2% | 0.7ms → 0.9ms |   432 | `generate_tokens`                      | `./blib2to3/pgen2/tokenize.py:565 → 554`    |
| -47.3% | -3.25µs |   0.9% → 0.4% | 6.9µs → 3.6µs |     3 | `normalize_string_prefix`              | `./black/strings.py:143`                    |
| -55.3% | -1.08µs |   0.3% → 0.1% | 2.0µs → 0.9µs |     1 | `detect_encoding`                      | `/usr/local/lib/python3.13/tokenize.py:358` |
| +35.6% | +0.67µs |   0.2% → 0.3% | 1.9µs → 2.5µs |     1 | `detect_encoding.<locals>.find_cookie` | `/usr/local/lib/python3.13/tokenize.py:388` |

##### `open` (`_io`)

|  Change |    Delta |             % |            Time | Calls | Caller                 | Location                                          |
| ------: | -------: | ------------: | --------------: | ----: | ---------------------- | ------------------------------------------------- |
| +100.7% |  +0.10ms | 60.9% → 61.6% |   0.1ms → 0.2ms |     7 | `format_file_in_place` | `./black/__init__.py:917 → 922`                   |
|  +95.1% | +49.87µs | 32.6% → 32.1% |           0.1ms |    42 | `NamedTemporaryFile`   | `/usr/local/lib/python3.13/tempfile.py:592`       |
|  +92.8% |  +9.67µs |   6.5% → 6.3% | 10.4µs → 20.1µs |     3 | `Path.open`            | `/usr/local/lib/python3.13/pathlib/_local.py:529` |

##### `append` (`list`)

|  Change |    Delta |             % |           Time | Calls | Caller             | Location                                                 |
| ------: | -------: | ------------: | -------------: | ----: | ------------------ | -------------------------------------------------------- |
| +155.0% |  +0.05ms | 11.6% → 21.3% | 35.2µs → 0.1ms |   399 | `_compile`         | `/usr/local/lib/python3.13/re/_compiler.py:37`           |
|  -54.1% | -31.21µs |  19.1% → 6.3% | 0.1ms → 26.5µs |   135 | `Line.append`      | `./black/lines.py:63 → 52`                               |
| +581.1% | +22.75µs |   1.3% → 6.3% | 3.9µs → 26.7µs |    41 | `_Option.__init__` | `/venv/lib/python3.13/site-packages/click/parser.py:128` |
|  +23.4% | +14.29µs | 20.2% → 17.9% |          0.1ms |   492 | `Parser.push`      | `./blib2to3/pgen2/parse.py:386 → 374`                    |
|  +22.3% | +12.10µs | 17.9% → 15.8% |          0.1ms |   492 | `Parser.pop`       | `./blib2to3/pgen2/parse.py:398 → 386`                    |

##### `sorted` (`builtins`)

|  Change |   Delta |             % |            Time | Calls | Caller                       | Location                                               |
| ------: | ------: | ------------: | --------------: | ----: | ---------------------------- | ------------------------------------------------------ |
| +200.5% | +0.11ms | 59.8% → 81.2% |   0.1ms → 0.2ms |    90 | `iter_params_for_processing` | `/venv/lib/python3.13/site-packages/click/core.py:147` |
| +120.6% | +4.62µs |          4.0% |   3.8µs → 8.5µs |     3 | `Mode.get_cache_key`         | `./black/mode.py:258 → 263`                            |
|  -13.6% | -4.00µs | 30.7% → 12.0% | 29.5µs → 25.5µs |    70 | `_stringify_ast`             | `./black/parsing.py:174 → 182`                         |
|  +12.6% | +0.67µs |   5.5% → 2.8% |   5.3µs → 6.0µs |     2 | `parse_ast`                  | `./black/parsing.py:129 → 137`                         |

##### `_count_elements` (`_collections`)

|  Change |   Delta |      % |           Time | Calls | Caller           | Location                                                |
| ------: | ------: | -----: | -------------: | ----: | ---------------- | ------------------------------------------------------- |
| +207.5% | +0.09ms | 100.0% | 44.9µs → 0.1ms |    66 | `Counter.update` | `/usr/local/lib/python3.13/collections/__init__.py:676` |

##### `len` (`builtins`)

|  Change |    Delta |             % |            Time | Calls | Caller                     | Location                                                 |
| ------: | -------: | ------------: | --------------: | ----: | -------------------------- | -------------------------------------------------------- |
| +207.8% | +19.04µs |   4.1% → 9.0% |  9.2µs → 28.2µs |    48 | `_PathParents.__getitem__` | `/usr/local/lib/python3.13/pathlib/_local.py:44`         |
|  +54.6% | +17.07µs | 14.1% → 15.4% | 31.3µs → 48.3µs |   337 | `generate_tokens`          | `./blib2to3/pgen2/tokenize.py:565 → 554`                 |
| +371.7% | +15.96µs |   1.9% → 6.5% |  4.3µs → 20.3µs |    51 | `_Option.__init__`         | `/venv/lib/python3.13/site-packages/click/parser.py:128` |
|  +25.2% | +10.23µs | 18.3% → 16.2% |  40.5µs → 0.1ms |   495 | `convert`                  | `./blib2to3/pytree.py:486 → 475`                         |
|  -16.9% |  -5.76µs |  15.4% → 9.0% | 34.0µs → 28.3µs |   320 | `_stringify_ast`           | `./black/parsing.py:174 → 182`                           |

##### `any` (`builtins`)

| Change |   Delta |             % |            Time | Calls | Caller                      | Location                                 |
| -----: | ------: | ------------: | --------------: | ----: | --------------------------- | ---------------------------------------- |
| +61.4% | +0.09ms | 85.4% → 91.8% |   0.1ms → 0.2ms |   738 | `is_fstring_start`          | `./blib2to3/pgen2/tokenize.py:470 → 459` |
| -20.2% | -1.92µs |   5.6% → 3.0% |   9.5µs → 7.6µs |    30 | `Line.is_complex_subscript` | `./black/lines.py:441 → 430`             |
| -12.5% | -1.91µs |   9.0% → 5.2% | 15.3µs → 13.4µs |    39 | `get_features_used`         | `./black/__init__.py:1307 → 1286`        |

##### `get` (`dict`)

|  Change |    Delta |             % |            Time | Calls | Caller                          | Location                                                |
| ------: | -------: | ------------: | --------------: | ----: | ------------------------------- | ------------------------------------------------------- |
| +234.5% | +15.92µs | 10.4% → 18.4% |  6.8µs → 22.7µs |    60 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763` |
|  +41.8% | +10.13µs | 37.0% → 27.9% | 24.2µs → 34.3µs |   120 | `Parser.classify`               | `./blib2to3/pgen2/parse.py:336 → 324`                   |
| +317.2% |  +8.20µs |   4.0% → 8.8% |  2.6µs → 10.8µs |    30 | `Context.get_parameter_source`  | `/venv/lib/python3.13/site-packages/click/core.py:941`  |
| +208.0% |  +7.71µs |   5.7% → 9.3% |  3.7µs → 11.4µs |    30 | `Parameter.consume_value`       | `/venv/lib/python3.13/site-packages/click/core.py:2518` |
|  +45.2% |  +7.00µs | 23.7% → 18.3% | 15.5µs → 22.5µs |   105 | `BracketTracker.get_open_lsqb`  | `./black/brackets.py:213`                               |

##### `lstat` (`posix`)

|  Change |   Delta |      % |           Time | Calls | Caller     | Location                 |
| ------: | ------: | -----: | -------------: | ----: | ---------- | ------------------------ |
| +139.5% | +0.06ms | 100.0% | 41.3µs → 0.1ms |     9 | `realpath` | `<frozen posixpath>:388` |

##### `mkdir` (`posix`)

| Change |   Delta |      % |          Time | Calls | Caller       | Location                                          |
| -----: | ------: | -----: | ------------: | ----: | ------------ | ------------------------------------------------- |
| +39.6% | +0.05ms | 100.0% | 0.1ms → 0.2ms |     9 | `Path.mkdir` | `/usr/local/lib/python3.13/pathlib/_local.py:717` |

##### `__new__` (`type`)

|  Change |    Delta |             % |           Time | Calls | Caller         | Location                                          |
| ------: | -------: | ------------: | -------------: | ----: | -------------- | ------------------------------------------------- |
|  +53.9% | +36.01µs | 91.6% → 84.0% |          0.1ms |   264 | `Base.__new__` | `./blib2to3/pytree.py:81 → 70`                    |
| +239.0% | +13.34µs |  7.7% → 15.5% | 5.6µs → 18.9µs |    32 | `Path.__new__` | `/usr/local/lib/python3.13/pathlib/_local.py:505` |
|  +33.4% |  +0.17µs |   0.7% → 0.5% |  0.5µs → 0.7µs |     1 | `<lambda>`     | `<string>:1`                                      |

##### `encode` (`str`)

|   Change |    Delta |      % |          Time | Calls | Caller                           | Location          |
| -------: | -------: | -----: | ------------: | ----: | -------------------------------- | ----------------- |
| +1495.5% | +47.96µs | 100.0% | 3.2µs → 0.1ms |     8 | `_createenviron.<locals>.encode` | `<frozen os>:794` |

##### `openssl_sha256` (`_hashlib`)

|  Change |    Delta |      % |           Time | Calls | Caller              | Location              |
| ------: | -------: | -----: | -------------: | ----: | ------------------- | --------------------- |
| +113.2% | +40.96µs | 100.0% | 36.2µs → 0.1ms |     1 | `Cache.hash_digest` | `./black/cache.py:86` |

##### `index` (`list`)

|  Change |    Delta |      % |           Time | Calls | Caller                                         | Location                                               |
| ------: | -------: | -----: | -------------: | ----: | ---------------------------------------------- | ------------------------------------------------------ |
| +151.2% | +40.88µs | 100.0% | 27.0µs → 0.1ms |    59 | `iter_params_for_processing.<locals>.sort_key` | `/venv/lib/python3.13/site-packages/click/core.py:163` |

##### `compile` (`/usr/local/lib/python3.13/re/__init__.py:287`)

| Change |   Delta |      % |          Time | Calls | Caller                     | Location                        |
| -----: | ------: | -----: | ------------: | ----: | -------------------------- | ------------------------------- |
| +97.3% | +0.97ms | 100.0% | 1.0ms → 2.0ms | 2,561 | `re_compile_maybe_verbose` | `./black/__init__.py:222 → 218` |

##### `_compile` (`/usr/local/lib/python3.13/re/__init__.py:330`)

| Change |   Delta |      % |          Time | Calls | Caller    | Location                                       |
| -----: | ------: | -----: | ------------: | ----: | --------- | ---------------------------------------------- |
| +97.3% | +0.97ms | 100.0% | 1.0ms → 2.0ms | 2,559 | `compile` | `/usr/local/lib/python3.13/re/__init__.py:287` |

##### `compile` (`/usr/local/lib/python3.13/re/_compiler.py:743`)

| Change |   Delta |      % |          Time | Calls | Caller     | Location                                       |
| -----: | ------: | -----: | ------------: | ----: | ---------- | ---------------------------------------------- |
| +95.8% | +0.91ms | 100.0% | 1.0ms → 1.9ms | 2,521 | `_compile` | `/usr/local/lib/python3.13/re/__init__.py:330` |

##### `Path.stat` (`/usr/local/lib/python3.13/pathlib/_local.py:510`)

|  Change |   Delta |             % |           Time | Calls | Caller                 | Location                                        |
| ------: | ------: | ------------: | -------------: | ----: | ---------------------- | ----------------------------------------------- |
| +162.0% | +0.30ms | 42.5% → 43.5% |  0.2ms → 0.5ms |    77 | `PathBase.exists`      | `/usr/local/lib/python3.13/pathlib/_abc.py:442` |
| +126.7% | +0.25ms | 45.5% → 40.3% |  0.2ms → 0.4ms |   128 | `PathBase.is_file`     | `/usr/local/lib/python3.13/pathlib/_abc.py:476` |
| +323.5% | +0.12ms |  8.9% → 14.7% | 38.5µs → 0.2ms |    56 | `PathBase.is_dir`      | `/usr/local/lib/python3.13/pathlib/_abc.py:460` |
|  +62.4% | +4.29µs |   1.6% → 1.0% | 6.9µs → 11.2µs |     4 | `Cache.get_file_data`  | `./black/cache.py:93`                           |
|  -13.7% | -0.88µs |   1.5% → 0.5% |  6.4µs → 5.5µs |     4 | `format_file_in_place` | `./black/__init__.py:917 → 922`                 |

##### `parse` (`/usr/local/lib/python3.13/re/_parser.py:970`)

| Change |   Delta |      % |          Time | Calls | Caller    | Location                                        |
| -----: | ------: | -----: | ------------: | ----: | --------- | ----------------------------------------------- |
| +78.1% | +0.51ms | 100.0% | 0.7ms → 1.2ms | 1,577 | `compile` | `/usr/local/lib/python3.13/re/_compiler.py:743` |

##### `_parse_sub` (`/usr/local/lib/python3.13/re/_parser.py:451`)

| Change |   Delta |             % |          Time | Calls | Caller   | Location                                      |
| -----: | ------: | ------------: | ------------: | ----: | -------- | --------------------------------------------- |
| +75.6% | +0.48ms |        100.0% | 0.6ms → 1.1ms | 1,563 | `parse`  | `/usr/local/lib/python3.13/re/_parser.py:970` |
| +64.1% | +0.33ms | 80.6% → 75.3% | 0.5ms → 0.8ms | 1,371 | `_parse` | `/usr/local/lib/python3.13/re/_parser.py:511` |

##### `_parse` (`/usr/local/lib/python3.13/re/_parser.py:511`)

| Change |   Delta |      % |          Time | Calls | Caller       | Location                                      |
| -----: | ------: | -----: | ------------: | ----: | ------------ | --------------------------------------------- |
| +75.6% | +0.46ms | 100.0% | 0.6ms → 1.1ms | 1,551 | `_parse_sub` | `/usr/local/lib/python3.13/re/_parser.py:451` |

##### `_code` (`/usr/local/lib/python3.13/re/_compiler.py:576`)

|  Change |   Delta |      % |          Time | Calls | Caller    | Location                                        |
| ------: | ------: | -----: | ------------: | ----: | --------- | ----------------------------------------------- |
| +135.4% | +0.38ms | 100.0% | 0.3ms → 0.7ms |   926 | `compile` | `/usr/local/lib/python3.13/re/_compiler.py:743` |

##### `PurePath.__str__` (`/usr/local/lib/python3.13/pathlib/_local.py:227`)

|  Change |    Delta |             % |            Time | Calls | Caller                   | Location                                          |
| ------: | -------: | ------------: | --------------: | ----: | ------------------------ | ------------------------------------------------- |
| +254.3% |  +0.28ms | 63.1% → 73.5% |   0.1ms → 0.4ms |   238 | `PurePath.__fspath__`    | `/usr/local/lib/python3.13/pathlib/_local.py:166` |
| +162.7% |  +0.06ms | 19.8% → 17.1% |  35.0µs → 0.1ms |    53 | `PurePath._str_normcase` | `/usr/local/lib/python3.13/pathlib/_local.py:174` |
| +150.0% | +12.00µs |   4.5% → 3.7% |  8.0µs → 20.0µs |    14 | `Cache.is_changed`       | `./black/cache.py:101`                            |
|  +38.4% |  +8.37µs |  12.4% → 5.6% | 21.8µs → 30.2µs |    15 | `Cache.write`            | `./black/cache.py:132`                            |
|  -33.6% |  -0.04µs |  0.1% → <0.1% |           0.1µs |     1 | `PurePathBase.as_posix`  | `/usr/local/lib/python3.13/pathlib/_abc.py:142`   |

##### `PurePath.__fspath__` (`/usr/local/lib/python3.13/pathlib/_local.py:166`)

|  Change |   Delta |             % |          Time | Calls | Caller    | Location |
| ------: | ------: | ------------: | ------------: | ----: | --------- | -------- |
| +263.0% | +0.31ms | 95.0% → 97.0% | 0.1ms → 0.4ms |   241 | `stat`    | `posix`  |
| +152.7% | +3.37µs |   1.8% → 1.3% | 2.2µs → 5.6µs |     6 | `open`    | `_io`    |
| +131.7% | +2.25µs |   1.4% → 0.9% | 1.7µs → 4.0µs |     8 | `fspath`  | `posix`  |
| +100.1% | +1.62µs |   1.3% → 0.7% | 1.6µs → 3.2µs |     6 | `mkdir`   | `posix`  |
|  -11.7% | -0.08µs |   0.6% → 0.1% | 0.7µs → 0.6µs |     2 | `replace` | `posix`  |

##### `PathBase.exists` (`/usr/local/lib/python3.13/pathlib/_abc.py:442`)

|  Change |   Delta |             % |           Time | Calls | Caller              | Location                   |
| ------: | ------: | ------------: | -------------: | ----: | ------------------- | -------------------------- |
| +137.9% | +0.23ms | 88.2% → 79.9% |  0.2ms → 0.4ms |    53 | `find_project_root` | `./black/files.py:56 → 53` |
| +348.6% | +0.08ms | 11.8% → 20.1% | 22.5µs → 0.1ms |    33 | `Cache.read`        | `./black/cache.py:60`      |

##### `_compile` (`/usr/local/lib/python3.13/re/_compiler.py:37`)

|  Change |   Delta |             % |          Time | Calls | Caller     | Location                                        |
| ------: | ------: | ------------: | ------------: | ----: | ---------- | ----------------------------------------------- |
| +129.7% | +0.30ms |        100.0% | 0.2ms → 0.5ms |   866 | `_code`    | `/usr/local/lib/python3.13/re/_compiler.py:576` |
| +127.8% | +0.29ms | 97.1% → 96.3% | 0.2ms → 0.5ms |   847 | `_compile` | `/usr/local/lib/python3.13/re/_compiler.py:37`  |

##### `PurePath.drive` (`/usr/local/lib/python3.13/pathlib/_local.py:289`)

|  Change |    Delta |             % |           Time | Calls | Caller                  | Location                                          |
| ------: | -------: | ------------: | -------------: | ----: | ----------------------- | ------------------------------------------------- |
| +211.0% |  +0.25ms | 92.6% → 90.0% |  0.1ms → 0.4ms |   215 | `PurePath.__str__`      | `/usr/local/lib/python3.13/pathlib/_local.py:227` |
| +503.5% | +19.71µs |   3.1% → 5.8% | 3.9µs → 23.6µs |    14 | `_PathParents.__init__` | `/usr/local/lib/python3.13/pathlib/_local.py:35`  |
| +202.6% |  +9.71µs |   3.8% → 3.6% | 4.8µs → 14.5µs |    10 | `Path.expanduser`       | `/usr/local/lib/python3.13/pathlib/_local.py:800` |
| +947.9% |  +1.58µs |   0.1% → 0.4% |  0.2µs → 1.7µs |     1 | `Path.absolute`         | `/usr/local/lib/python3.13/pathlib/_local.py:634` |
| +199.0% |  +0.42µs |          0.2% |  0.2µs → 0.6µs |     4 | `PurePath.parts`        | `/usr/local/lib/python3.13/pathlib/_local.py:320` |

##### `ABCMeta.__instancecheck__` (`<frozen abc>:117`)

|  Change |   Delta |      % |          Time | Calls | Caller       | Location   |
| ------: | ------: | -----: | ------------: | ----: | ------------ | ---------- |
| +244.3% | +0.27ms | 100.0% | 0.1ms → 0.4ms |   129 | `isinstance` | `builtins` |

##### `PathBase.is_file` (`/usr/local/lib/python3.13/pathlib/_abc.py:476`)

|  Change |    Delta |             % |            Time | Calls | Caller                | Location                        |
| ------: | -------: | ------------: | --------------: | ----: | --------------------- | ------------------------------- |
| +170.6% |  +0.16ms | 43.5% → 51.9% |   0.1ms → 0.2ms |    53 | `find_project_root`   | `./black/files.py:56 → 53`      |
| +253.2% |  +0.06ms | 11.3% → 17.6% |  23.7µs → 0.1ms |    47 | `find_pyproject_toml` | `./black/files.py:108 → 105`    |
|  +53.5% | +39.67µs | 35.4% → 24.0% |           0.1ms |    26 | `get_gitignore`       | `./black/files.py:250 → 247`    |
|  +51.4% | +10.50µs |   9.8% → 6.5% | 20.4µs → 30.9µs |    19 | `get_sources`         | `./black/__init__.py:724 → 729` |

##### `Counter.__init__` (`/usr/local/lib/python3.13/collections/__init__.py:602`)

|  Change |   Delta |      % |          Time | Calls | Caller               | Location                                                |
| ------: | ------: | -----: | ------------: | ----: | -------------------- | ------------------------------------------------------- |
| +259.7% | +0.25ms | 100.0% | 0.1ms → 0.3ms |   134 | `Command.get_params` | `/venv/lib/python3.13/site-packages/click/core.py:1103` |

##### `gettext` (`/usr/local/lib/python3.13/gettext.py:630`)

|  Change |   Delta |      % |          Time | Calls | Caller        | Location                                                     |
| ------: | ------: | -----: | ------------: | ----: | ------------- | ------------------------------------------------------------ |
| +226.9% | +0.24ms | 100.0% | 0.1ms → 0.4ms |    90 | `help_option` | `/venv/lib/python3.13/site-packages/click/decorators.py:601` |

##### `dgettext` (`/usr/local/lib/python3.13/gettext.py:590`)

|  Change |   Delta |      % |          Time | Calls | Caller    | Location                                   |
| ------: | ------: | -----: | ------------: | ----: | --------- | ------------------------------------------ |
| +231.7% | +0.24ms | 100.0% | 0.1ms → 0.3ms |    89 | `gettext` | `/usr/local/lib/python3.13/gettext.py:630` |

##### `translation` (`/usr/local/lib/python3.13/gettext.py:531`)

|  Change |   Delta |      % |          Time | Calls | Caller     | Location                                   |
| ------: | ------: | -----: | ------------: | ----: | ---------- | ------------------------------------------ |
| +236.5% | +0.24ms | 100.0% | 0.1ms → 0.3ms |    87 | `dgettext` | `/usr/local/lib/python3.13/gettext.py:590` |

##### `find` (`/usr/local/lib/python3.13/gettext.py:491`)

|  Change |   Delta |      % |          Time | Calls | Caller        | Location                                   |
| ------: | ------: | -----: | ------------: | ----: | ------------- | ------------------------------------------ |
| +247.1% | +0.24ms | 100.0% | 0.1ms → 0.3ms |    86 | `translation` | `/usr/local/lib/python3.13/gettext.py:531` |

##### `Command.make_parser` (`/venv/lib/python3.13/site-packages/click/core.py:1227`)

|  Change |   Delta |      % |          Time | Calls | Caller               | Location                                                |
| ------: | ------: | -----: | ------------: | ----: | -------------------- | ------------------------------------------------------- |
| +338.3% | +2.01ms | 100.0% | 0.6ms → 2.6ms |   774 | `Command.parse_args` | `/venv/lib/python3.13/site-packages/click/core.py:1367` |

##### `Command.get_params` (`/venv/lib/python3.13/site-packages/click/core.py:1103`)

|  Change |   Delta |             % |          Time | Calls | Caller                | Location                                                |
| ------: | ------: | ------------: | ------------: | ----: | --------------------- | ------------------------------------------------------- |
| +323.6% | +1.18ms | 87.7% → 82.6% | 0.4ms → 1.5ms |   316 | `Command.make_parser` | `/venv/lib/python3.13/site-packages/click/core.py:1227` |
| +534.8% | +0.27ms | 12.3% → 17.4% | 0.1ms → 0.3ms |    91 | `Command.parse_args`  | `/venv/lib/python3.13/site-packages/click/core.py:1367` |

##### `Command.get_help_option` (`/venv/lib/python3.13/site-packages/click/core.py:1193`)

|  Change |   Delta |      % |          Time | Calls | Caller               | Location                                                |
| ------: | ------: | -----: | ------------: | ----: | -------------------- | ------------------------------------------------------- |
| +380.3% | +1.09ms | 100.0% | 0.3ms → 1.4ms |   263 | `Command.get_params` | `/venv/lib/python3.13/site-packages/click/core.py:1103` |

##### `Option.add_to_parser` (`/venv/lib/python3.13/site-packages/click/core.py:3325`)

|  Change |   Delta |      % |          Time | Calls | Caller                | Location                                                |
| ------: | ------: | -----: | ------------: | ----: | --------------------- | ------------------------------------------------------- |
| +381.9% | +0.78ms | 100.0% | 0.2ms → 1.0ms |   452 | `Command.make_parser` | `/venv/lib/python3.13/site-packages/click/core.py:1227` |

##### `option.<locals>.decorator` (`/venv/lib/python3.13/site-packages/click/decorators.py:373`)

|  Change |   Delta |      % |          Time | Calls | Caller                    | Location                                                |
| ------: | ------: | -----: | ------------: | ----: | ------------------------- | ------------------------------------------------------- |
| +720.7% | +0.70ms | 100.0% | 0.1ms → 0.8ms |    77 | `Command.get_help_option` | `/venv/lib/python3.13/site-packages/click/core.py:1193` |

##### `Option.consume_value` (`/venv/lib/python3.13/site-packages/click/core.py:3627`)

|  Change |   Delta |      % |          Time | Calls | Caller                          | Location                                                |
| ------: | ------: | -----: | ------------: | ----: | ------------------------------- | ------------------------------------------------------- |
| +360.7% | +0.69ms | 100.0% | 0.2ms → 0.9ms |   493 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763` |

##### `Option.__init__` (`/venv/lib/python3.13/site-packages/click/core.py:2983`)

|  Change |   Delta |      % |          Time | Calls | Caller                      | Location                                                     |
| ------: | ------: | -----: | ------------: | ----: | --------------------------- | ------------------------------------------------------------ |
| +767.6% | +0.69ms | 100.0% | 0.1ms → 0.8ms |    73 | `option.<locals>.decorator` | `/venv/lib/python3.13/site-packages/click/decorators.py:373` |

##### `_OptionParser.add_option` (`/venv/lib/python3.13/site-packages/click/parser.py:265`)

|  Change |   Delta |      % |          Time | Calls | Caller                 | Location                                                |
| ------: | ------: | -----: | ------------: | ----: | ---------------------- | ------------------------------------------------------- |
| +407.6% | +0.68ms | 100.0% | 0.2ms → 0.8ms |   380 | `Option.add_to_parser` | `/venv/lib/python3.13/site-packages/click/core.py:3325` |

##### `Parameter.__init__` (`/venv/lib/python3.13/site-packages/click/core.py:2328`)

|  Change |   Delta |      % |          Time | Calls | Caller            | Location                                                |
| ------: | ------: | -----: | ------------: | ----: | ----------------- | ------------------------------------------------------- |
| +872.1% | +0.64ms | 100.0% | 0.1ms → 0.7ms |    65 | `Option.__init__` | `/venv/lib/python3.13/site-packages/click/core.py:2983` |

##### `convert_one_fmt_off_pair` (`./black/comments.py:177`)

| Change |   Delta |      % |          Time | Calls | Caller              | Location                  |
| -----: | ------: | -----: | ------------: | ----: | ------------------- | ------------------------- |
| -92.1% | -3.53ms | 100.0% | 3.8ms → 0.3ms | 1,205 | `normalize_fmt_off` | `./black/comments.py:168` |

##### `normalize_fmt_off` (`./black/comments.py:168`)

| Change |   Delta |      % |          Time | Calls | Caller             | Location                          |
| -----: | ------: | -----: | ------------: | ----: | ------------------ | --------------------------------- |
| -91.9% | -3.53ms | 100.0% | 3.8ms → 0.3ms | 1,208 | `_format_str_once` | `./black/__init__.py:1236 → 1215` |

##### `Base.leaves` (`./blib2to3/pytree.py:210`)

| Change |   Delta |             % |          Time | Calls | Caller                     | Location                         |
| -----: | ------: | ------------: | ------------: | ----: | -------------------------- | -------------------------------- |
| -95.3% | -3.50ms | 99.9% → 97.0% | 3.7ms → 0.2ms | 1,047 | `convert_one_fmt_off_pair` | `./black/comments.py:177`        |
| -95.9% | -3.49ms | 99.1% → 85.3% | 3.6ms → 0.2ms |   888 | `Base.leaves`              | `./blib2to3/pytree.py:221 → 210` |
| +29.6% | +1.21µs |   0.1% → 3.0% | 4.1µs → 5.3µs |    21 | `preceding_leaf`           | `./black/nodes.py:441 → 436`     |

##### `format_str` (`./black/__init__.py:1168`)

| Change |   Delta |      % |            Time |           Calls | Caller                 | Location                          |
| -----: | ------: | -----: | --------------: | --------------: | ---------------------- | --------------------------------- |
| -12.8% | -1.73ms | 100.0% | 13.6ms → 11.9ms | 16,362 → 16,456 | `format_file_contents` | `./black/__init__.py:1054 → 1059` |

##### `format_file_contents` (`./black/__init__.py:1059`)

| Change |   Delta |      % |            Time |           Calls | Caller                 | Location                        |
| -----: | ------: | -----: | --------------: | --------------: | ---------------------- | ------------------------------- |
|  -7.1% | -1.33ms | 100.0% | 18.7ms → 17.4ms | 28,461 → 28,602 | `format_file_in_place` | `./black/__init__.py:917 → 922` |

##### `_format_str_once` (`./black/__init__.py:1215`)

| Change |   Delta |             % |            Time |           Calls | Caller          | Location                          |
| -----: | ------: | ------------: | --------------: | --------------: | --------------- | --------------------------------- |
| -12.8% | -1.74ms | 78.4% → 73.5% | 13.6ms → 11.8ms | 16,361 → 16,455 | `format_str`    | `./black/__init__.py:1189 → 1168` |
| +13.8% | +0.52ms | 21.6% → 26.5% |   3.7ms → 4.3ms |   8,079 → 8,126 | `assert_stable` | `./black/__init__.py:1557 → 1543` |

##### `format_file_in_place` (`./black/__init__.py:922`)

| Change |   Delta |      % |            Time |           Calls | Caller         | Location                        |
| -----: | ------: | -----: | --------------: | --------------: | -------------- | ------------------------------- |
|  -6.0% | -1.14ms | 100.0% | 18.9ms → 17.8ms | 28,507 → 28,648 | `reformat_one` | `./black/__init__.py:860 → 865` |

##### `assert_equivalent` (`./black/__init__.py:1510`)

| Change |   Delta |      % |          Time | Calls | Caller                            | Location                          |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------- | --------------------------------- |
|  -8.1% | -0.11ms | 100.0% | 1.3ms → 1.2ms | 4,017 | `check_stability_and_equivalence` | `./black/__init__.py:1037 → 1042` |

##### `_stringify_ast` (`./black/parsing.py:182`)

| Change |   Delta |             % |          Time | Calls | Caller                           | Location                       |
| -----: | ------: | ------------: | ------------: | ----: | -------------------------------- | ------------------------------ |
| -10.3% | -0.10ms |        100.0% | 1.0ms → 0.9ms | 3,966 | `join`                           | `str`                          |
|  -9.4% | -0.08ms | 87.9% → 88.8% | 0.9ms → 0.8ms | 3,296 | `_stringify_ast_with_new_parent` | `./black/parsing.py:166 → 174` |

##### `Node.pre_order` (`./blib2to3/pytree.py:303`)

| Change |    Delta |             % |          Time | Calls | Caller              | Location                          |
| -----: | -------: | ------------: | ------------: | ----: | ------------------- | --------------------------------- |
| -25.2% |  -0.09ms |        100.0% | 0.4ms → 0.3ms | 1,377 | `get_features_used` | `./black/__init__.py:1307 → 1286` |
| -11.7% | -30.50µs | 69.6% → 82.2% | 0.3ms → 0.2ms | 1,143 | `Node.pre_order`    | `./blib2to3/pytree.py:314 → 303`  |

##### `_stringify_ast_with_new_parent` (`./black/parsing.py:174`)

| Change |   Delta |      % |          Time | Calls | Caller           | Location                       |
| -----: | ------: | -----: | ------------: | ----: | ---------------- | ------------------------------ |
|  -9.8% | -0.09ms | 100.0% | 0.9ms → 0.8ms | 3,618 | `_stringify_ast` | `./black/parsing.py:174 → 182` |

##### `join` (`str`)

|  Change |    Delta |             % |           Time | Calls | Caller                             | Location                                          |
| ------: | -------: | ------------: | -------------: | ----: | ---------------------------------- | ------------------------------------------------- |
|  -10.4% |  -0.11ms | 98.6% → 96.3% |  1.1ms → 1.0ms | 3,968 | `assert_equivalent`                | `./black/__init__.py:1524 → 1510`                 |
| +204.9% | +13.75µs |   0.6% → 2.0% | 6.7µs → 20.5µs |    29 | `PurePath._format_parsed_parts`    | `/usr/local/lib/python3.13/pathlib/_local.py:237` |
| +593.4% |  +3.96µs |   0.1% → 0.5% |  0.7µs → 4.6µs |     3 | `Mode.get_cache_key`               | `./black/mode.py:258 → 263`                       |
|  +47.2% |  +1.79µs |   0.3% → 0.6% |  3.8µs → 5.6µs |     3 | `_format_str_once`                 | `./black/__init__.py:1236 → 1215`                 |
|  +78.8% |  +1.25µs |   0.1% → 0.3% |  1.6µs → 2.8µs |     6 | `Driver._partially_consume_prefix` | `./blib2to3/pgen2/driver.py:205`                  |

##### `get_features_used` (`./black/__init__.py:1286`)

| Change |   Delta |      % |          Time | Calls | Caller                   | Location                          |
| -----: | ------: | -----: | ------------: | ----: | ------------------------ | --------------------------------- |
| -10.9% | -0.08ms | 100.0% | 0.8ms → 0.7ms | 1,647 | `detect_target_versions` | `./black/__init__.py:1464 → 1443` |

##### `detect_target_versions` (`./black/__init__.py:1443`)

| Change |   Delta |      % |  Time | Calls | Caller             | Location                          |
| -----: | ------: | -----: | ----: | ----: | ------------------ | --------------------------------- |
|  -9.4% | -0.08ms | 100.0% | 0.8ms | 1,821 | `_format_str_once` | `./black/__init__.py:1236 → 1215` |

##### `Mode.__contains__` (`./black/mode.py:249`)

| Change |    Delta |             % |            Time | Calls | Caller                        | Location                     |
| -----: | -------: | ------------: | --------------: | ----: | ----------------------------- | ---------------------------- |
| -61.4% | -46.46µs | 50.0% → 26.5% |  0.1ms → 29.2µs |    90 | `transform_line`              | `./black/linegen.py:601`     |
| +47.6% | +11.83µs | 16.4% → 33.3% | 24.8µs → 36.7µs |    90 | `is_line_short_enough`        | `./black/lines.py:807 → 796` |
| -63.9% |  -6.42µs |   6.6% → 3.3% |  10.0µs → 3.6µs |     9 | `LineGenerator.visit_STRING`  | `./black/linegen.py:413`     |
| -45.1% |  -3.67µs |   5.4% → 4.0% |   8.1µs → 4.5µs |     9 | `LineGenerator.__post_init__` | `./black/linegen.py:557`     |
|  +8.6% |  +2.63µs | 20.1% → 30.0% | 30.5µs → 33.1µs |    90 | `Line.is_docstring`           | `./black/lines.py:214 → 203` |

##### `LineGenerator.visit_STRING` (`./black/linegen.py:413`)

| Change |    Delta |      % |          Time | Calls | Caller          | Location                     |
| -----: | -------: | -----: | ------------: | ----: | --------------- | ---------------------------- |
| -10.4% | -27.92µs | 100.0% | 0.3ms → 0.2ms |   216 | `Visitor.visit` | `./black/nodes.py:163 → 152` |

##### `Line.contains_implicit_multiline_string_with_comments` (`./black/lines.py:250`)

| Change |    Delta |      % |  Time | Calls | Caller           | Location                 |
| -----: | -------: | -----: | ----: | ----: | ---------------- | ------------------------ |
| -14.8% | -16.87µs | 100.0% | 0.1ms |   159 | `transform_line` | `./black/linegen.py:601` |

##### `get_future_imports` (`./black/__init__.py:1453`)

| Change |    Delta |      % |  Time |   Calls | Caller             | Location                          |
| -----: | -------: | -----: | ----: | ------: | ------------------ | --------------------------------- |
| -15.8% | -15.75µs | 100.0% | 0.1ms | 76 → 67 | `_format_str_once` | `./black/__init__.py:1236 → 1215` |

##### `_tp_cache.<locals>.decorator.<locals>.inner` (`/usr/local/lib/python3.13/typing.py:426`)

| Change |    Delta |             % |          Time |   Calls | Caller               | Location                          |
| -----: | -------: | ------------: | ------------: | ------: | -------------------- | --------------------------------- |
| -22.0% | -17.25µs | 92.3% → 86.8% |         0.1ms | 67 → 58 | `get_future_imports` | `./black/__init__.py:1474 → 1453` |
| +41.1% |  +2.71µs |  7.7% → 13.2% | 6.6µs → 9.3µs |       6 | `transform_line`     | `./black/linegen.py:601`          |

##### `prev_siblings_are` (`./black/nodes.py:454`)

| Change |    Delta |           % |            Time | Calls | Caller              | Location                     |
| -----: | -------: | ----------: | --------------: | ----: | ------------------- | ---------------------------- |
| -39.7% | -12.25µs |      100.0% | 30.9µs → 18.6µs |    48 | `is_docstring`      | `./black/nodes.py:558 → 553` |
| -18.3% |  -0.17µs | 3.0% → 4.0% |   0.9µs → 0.7µs |     6 | `prev_siblings_are` | `./black/nodes.py:459 → 454` |

##### `is_docstring` (`./black/nodes.py:553`)

| Change |   Delta |      % |  Time | Calls | Caller                       | Location                 |
| -----: | ------: | -----: | ----: | ----: | ---------------------------- | ------------------------ |
|  -6.2% | -5.38µs | 100.0% | 0.1ms |    87 | `LineGenerator.visit_STRING` | `./black/linegen.py:413` |

##### `normalize_string_prefix` (`./black/strings.py:143`)

| Change |   Delta |      % |            Time | Calls | Caller                       | Location                 |
| -----: | ------: | -----: | --------------: | ----: | ---------------------------- | ------------------------ |
| -22.4% | -5.21µs | 100.0% | 23.2µs → 18.0µs |    27 | `LineGenerator.visit_STRING` | `./black/linegen.py:413` |

##### `readline` (`_io.StringIO`)

| Change |   Delta |      % |  Time | Calls | Caller            | Location                                 |
| -----: | ------: | -----: | ----: | ----: | ----------------- | ---------------------------------------- |
|  -2.3% | -2.73µs | 100.0% | 0.1ms |   332 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:565 → 554` |

##### `ord` (`builtins`)

| Change |   Delta |             % |            Time | Calls | Caller    | Location                                      |
| -----: | ------: | ------------: | --------------: | ----: | --------- | --------------------------------------------- |
| -10.5% | -1.49µs | 85.0% → 88.6% | 14.2µs → 12.7µs |   134 | `_parse`  | `/usr/local/lib/python3.13/re/_parser.py:511` |
| -34.9% | -0.87µs | 15.0% → 11.4% |   2.5µs → 1.6µs |    15 | `_escape` | `/usr/local/lib/python3.13/re/_parser.py:371` |

##### `__exit__` (`_io.BufferedReader`)

| Change |   Delta |             % |          Time | Calls | Caller                 | Location                                        |
| -----: | ------: | ------------: | ------------: | ----: | ---------------------- | ----------------------------------------------- |
| -34.0% | -1.46µs | 34.3% → 27.6% | 4.3µs → 2.8µs |     1 | `PathBase.read_bytes`  | `/usr/local/lib/python3.13/pathlib/_abc.py:621` |
|  -9.6% | -0.79µs | 65.7% → 72.4% | 8.2µs → 7.4µs |     1 | `format_file_in_place` | `./black/__init__.py:917 → 922`                 |

##### `exception` (`sys`)

| Change |   Delta |      % |          Time | Calls | Caller               | Location                                      |
| -----: | ------: | -----: | ------------: | ----: | -------------------- | --------------------------------------------- |
| -52.9% | -0.75µs | 100.0% | 1.4µs → 0.7µs |     2 | `ExitStack.__exit__` | `/usr/local/lib/python3.13/contextlib.py:571` |

##### `rpartition` (`str`)

| Change |   Delta |      % |          Time | Calls | Caller              | Location                            |
| -----: | ------: | -----: | ------------: | ----: | ------------------- | ----------------------------------- |
| -11.1% | -0.21µs | 100.0% | 1.9µs → 1.7µs |     2 | `ModuleSpec.parent` | `<frozen importlib._bootstrap>:645` |

##### `issubset` (`set`)

| Change |   Delta |      % |          Time | Calls | Caller                  | Location                 |
| -----: | ------: | -----: | ------------: | ----: | ----------------------- | ------------------------ |
| -11.6% | -0.13µs | 100.0% | 1.1µs → 1.0µs |     3 | `assert_is_leaf_string` | `./black/strings.py:108` |

##### `throw` (`generator`)

| Change |   Delta |      % |          Time | Calls | Caller                              | Location                                      |
| -----: | ------: | -----: | ------------: | ----: | ----------------------------------- | --------------------------------------------- |
|  -1.3% | -0.04µs | 100.0% | 3.3µs → 3.2µs |     2 | `_GeneratorContextManager.__exit__` | `/usr/local/lib/python3.13/contextlib.py:145` |

##### `utf_8_decode` (`_codecs`)

| Change |   Delta |      % |          Time | Calls | Caller                              | Location              |
| -----: | ------: | -----: | ------------: | ----: | ----------------------------------- | --------------------- |
|  -3.3% | -0.04µs | 100.0% | 1.3µs → 1.2µs |     1 | `BufferedIncrementalDecoder.decode` | `<frozen codecs>:322` |

##### `seek` (`_io.BytesIO`)

| Change |    Delta |      % |  Time | Calls | Caller         | Location                          |
| -----: | -------: | -----: | ----: | ----: | -------------- | --------------------------------- |
|    ~0% | -<0.01µs | 100.0% | 0.6µs |     1 | `decode_bytes` | `./black/__init__.py:1290 → 1269` |

##### `__enter__` (`_io.BufferedRandom`)

| Change |    Delta |      % |  Time | Calls | Caller                            | Location                                    |
| -----: | -------: | -----: | ----: | ----: | --------------------------------- | ------------------------------------------- |
|    ~0% | -<0.01µs | 100.0% | 0.5µs |     1 | `_TemporaryFileWrapper.__enter__` | `/usr/local/lib/python3.13/tempfile.py:565` |

##### `_UnionGenericAlias.__hash__` (`/usr/local/lib/python3.13/typing.py:1796`)

|  Change |   Delta |             % |        Time | Calls | Caller                                        | Location                                  |
| ------: | ------: | ------------: | ----------: | ----: | --------------------------------------------- | ----------------------------------------- |
| removed | -6.83µs | 100.0% → 0.0% | 6.8µs → 0ms | 6 → 0 | `_tp_cache.<locals>.decorator.<locals>.inner` | `/usr/local/lib/python3.13/typing.py:426` |

##### `_BaseGenericAlias.__init__` (`/usr/local/lib/python3.13/typing.py:1325`)

| Change |   Delta |      % |            Time | Calls | Caller                   | Location                                   |
| -----: | ------: | -----: | --------------: | ----: | ------------------------ | ------------------------------------------ |
| -33.6% | -5.46µs | 100.0% | 16.3µs → 10.8µs |    15 | `_GenericAlias.__init__` | `/usr/local/lib/python3.13/typing.py:1445` |

##### `ExitStack.__exit__` (`/usr/local/lib/python3.13/contextlib.py:571`)

| Change |   Delta |      % |          Time | Calls | Caller                               | Location                                               |
| -----: | ------: | -----: | ------------: | ----: | ------------------------------------ | ------------------------------------------------------ |
| -37.9% | -2.79µs | 100.0% | 7.4µs → 4.6µs |     4 | `Context._close_with_exception_info` | `/venv/lib/python3.13/site-packages/click/core.py:700` |

##### `_SpecialGenericAlias.__getitem__` (`/usr/local/lib/python3.13/typing.py:1657`)

| Change |   Delta |      % |  Time | Calls | Caller                                        | Location                                  |
| -----: | ------: | -----: | ----: | ----: | --------------------------------------------- | ----------------------------------------- |
|  -5.0% | -2.67µs | 100.0% | 0.1ms |    55 | `_tp_cache.<locals>.decorator.<locals>.inner` | `/usr/local/lib/python3.13/typing.py:426` |

##### `_GenericAlias.__init__` (`/usr/local/lib/python3.13/typing.py:1445`)

| Change |   Delta |      % |            Time | Calls | Caller                           | Location                                   |
| -----: | ------: | -----: | --------------: | ----: | -------------------------------- | ------------------------------------------ |
|  -9.3% | -2.63µs | 100.0% | 28.1µs → 25.5µs |    33 | `_SpecialGenericAlias.copy_with` | `/usr/local/lib/python3.13/typing.py:1681` |

##### `_BaseGenericAlias.__setattr__` (`/usr/local/lib/python3.13/typing.py:1386`)

| Change |   Delta |             % |           Time | Calls | Caller                       | Location                                   |
| -----: | ------: | ------------: | -------------: | ----: | ---------------------------- | ------------------------------------------ |
| -28.0% | -3.50µs | 83.8% → 71.1% | 12.5µs → 9.0µs |    14 | `_BaseGenericAlias.__init__` | `/usr/local/lib/python3.13/typing.py:1325` |
| +51.7% | +1.25µs | 16.2% → 28.9% |  2.4µs → 3.7µs |     8 | `_GenericAlias.__init__`     | `/usr/local/lib/python3.13/typing.py:1445` |

##### `getLogger` (`/usr/local/lib/python3.13/logging/__init__.py:2139`)

| Change |   Delta |      % |            Time | Calls | Caller            | Location                         |
| -----: | ------: | -----: | --------------: | ----: | ----------------- | -------------------------------- |
|  -5.9% | -1.71µs | 100.0% | 29.1µs → 27.4µs |    18 | `Driver.__init__` | `./blib2to3/pgen2/driver.py:108` |

##### `Manager.getLogger` (`/usr/local/lib/python3.13/logging/__init__.py:1367`)

| Change |   Delta |      % |            Time | Calls | Caller      | Location                                             |
| -----: | ------: | -----: | --------------: | ----: | ----------- | ---------------------------------------------------- |
|  -7.2% | -1.46µs | 100.0% | 20.2µs → 18.8µs |    12 | `getLogger` | `/usr/local/lib/python3.13/logging/__init__.py:2139` |

##### `_SpecialGenericAlias.copy_with` (`/usr/local/lib/python3.13/typing.py:1681`)

| Change |   Delta |      % |            Time | Calls | Caller                             | Location                                   |
| -----: | ------: | -----: | --------------: | ----: | ---------------------------------- | ------------------------------------------ |
|  -4.2% | -1.29µs | 100.0% | 31.0µs → 29.7µs |    34 | `_SpecialGenericAlias.__getitem__` | `/usr/local/lib/python3.13/typing.py:1657` |

##### `EnumType.__iter__.<locals>.<genexpr>` (`/usr/local/lib/python3.13/enum.py:801`)

| Change |   Delta |      % |           Time | Calls | Caller                   | Location                          |
| -----: | ------: | -----: | -------------: | ----: | ------------------------ | --------------------------------- |
|  -6.4% | -0.67µs | 100.0% | 10.4µs → 9.7µs |    36 | `detect_target_versions` | `./black/__init__.py:1464 → 1443` |

##### `catch_warnings.__exit__` (`/usr/local/lib/python3.13/warnings.py:509`)

| Change |   Delta |      % |          Time | Calls | Caller                  | Location                       |
| -----: | ------: | -----: | ------------: | ----: | ----------------------- | ------------------------------ |
| -19.1% | -0.67µs | 100.0% | 3.5µs → 2.8µs |     4 | `_parse_single_version` | `./black/parsing.py:117 → 125` |

##### `ModuleSpec.parent` (`<frozen importlib._bootstrap>:645`)

| Change |   Delta |             % |          Time | Calls | Caller                    | Location                                                |
| -----: | ------: | ------------: | ------------: | ----: | ------------------------- | ------------------------------------------------------- |
| -15.1% | -0.33µs | 53.5% → 52.9% | 2.2µs → 1.9µs |     2 | `Command.get_help_option` | `/venv/lib/python3.13/site-packages/click/core.py:1193` |
| -13.0% | -0.25µs | 46.5% → 47.1% | 1.9µs → 1.7µs |     2 | `type_repr`               | `./blib2to3/pytree.py:40 → 29`                          |

##### `_is_dunder` (`/usr/local/lib/python3.13/typing.py:1312`)

| Change |   Delta |      % |          Time | Calls | Caller                          | Location                                   |
| -----: | ------: | -----: | ------------: | ----: | ------------------------------- | ------------------------------------------ |
|  -9.8% | -0.58µs | 100.0% | 5.9µs → 5.3µs |    16 | `_BaseGenericAlias.__setattr__` | `/usr/local/lib/python3.13/typing.py:1386` |

##### `PurePathBase.as_posix` (`/usr/local/lib/python3.13/pathlib/_abc.py:142`)

| Change |   Delta |      % |          Time | Calls | Caller        | Location                        |
| -----: | ------: | -----: | ------------: | ----: | ------------- | ------------------------------- |
| -21.8% | -0.50µs | 100.0% | 2.3µs → 1.8µs |     3 | `get_sources` | `./black/__init__.py:724 → 729` |

##### `_TemporaryFileWrapper.__enter__` (`/usr/local/lib/python3.13/tempfile.py:565`)

| Change |   Delta |      % |          Time | Calls | Caller        | Location               |
| -----: | ------: | -----: | ------------: | ----: | ------------- | ---------------------- |
| -16.3% | -0.29µs | 100.0% | 1.8µs → 1.5µs |     2 | `Cache.write` | `./black/cache.py:132` |

##### `WeakKeyDictionary.__setitem__` (`/usr/local/lib/python3.13/weakref.py:427`)

| Change |   Delta |      % |          Time | Calls | Caller                                   | Location                                                  |
| -----: | ------: | -----: | ------------: | ----: | ---------------------------------------- | --------------------------------------------------------- |
| -30.4% | -0.29µs | 100.0% | 1.0µs → 0.7µs |     1 | `_make_cached_stream_func.<locals>.func` | `/venv/lib/python3.13/site-packages/click/_compat.py:553` |

##### `PurePathBase.suffix` (`/usr/local/lib/python3.13/pathlib/_abc.py:167`)

| Change |   Delta |             % |          Time | Calls | Caller                 | Location                        |
| -----: | ------: | ------------: | ------------: | ----: | ---------------------- | ------------------------------- |
|  -7.3% | -0.33µs | 45.5% → 43.0% | 4.6µs → 4.2µs |     5 | `get_sources`          | `./black/__init__.py:724 → 729` |
|  +2.3% | +0.12µs | 54.5% → 57.0% | 5.5µs → 5.6µs |    10 | `format_file_in_place` | `./black/__init__.py:917 → 922` |

##### `_type_convert` (`/usr/local/lib/python3.13/typing.py:164`)

| Change |   Delta |      % |          Time | Calls | Caller        | Location                                  |
| -----: | ------: | -----: | ------------: | ----: | ------------- | ----------------------------------------- |
| -13.3% | -0.17µs | 100.0% | 1.2µs → 1.1µs |     4 | `_type_check` | `/usr/local/lib/python3.13/typing.py:173` |

##### `_GenericAlias.__init__.<locals>.<genexpr>` (`/usr/local/lib/python3.13/typing.py:1449`)

| Change |   Delta |      % |          Time | Calls | Caller                   | Location                                   |
| -----: | ------: | -----: | ------------: | ----: | ------------------------ | ------------------------------------------ |
| -21.1% | -0.12µs | 100.0% | 0.6µs → 0.5µs |     4 | `_GenericAlias.__init__` | `/usr/local/lib/python3.13/typing.py:1445` |

##### `Context._close_with_exception_info` (`/venv/lib/python3.13/site-packages/click/core.py:700`)

| Change |   Delta |             % |            Time | Calls | Caller             | Location                                               |
| -----: | ------: | ------------: | --------------: | ----: | ------------------ | ------------------------------------------------------ |
| -22.5% | -0.67µs | 16.2% → 13.1% |   3.0µs → 2.3µs |     4 | `Context.__exit__` | `/venv/lib/python3.13/site-packages/click/core.py:558` |
|  -0.8% | -0.13µs | 83.8% → 86.9% | 15.3µs → 15.2µs |     4 | `Context.close`    | `/venv/lib/python3.13/site-packages/click/core.py:693` |

##### `_is_iterable` (`/venv/lib/python3.13/site-packages/pathspec/util.py:199`)

| Change |   Delta |      % |          Time | Calls | Caller                | Location                                                      |
| -----: | ------: | -----: | ------------: | ----: | --------------------- | ------------------------------------------------------------- |
|  -6.5% | -0.25µs | 100.0% | 3.8µs → 3.6µs |     5 | `PathSpec.from_lines` | `/venv/lib/python3.13/site-packages/pathspec/pathspec.py:286` |

##### `lookup_pattern` (`/venv/lib/python3.13/site-packages/pathspec/util.py:429`)

| Change |   Delta |      % |          Time | Calls | Caller                | Location                                                      |
| -----: | ------: | -----: | ------------: | ----: | --------------------- | ------------------------------------------------------------- |
| -20.1% | -0.21µs | 100.0% | 1.0µs → 0.8µs |     1 | `PathSpec.from_lines` | `/venv/lib/python3.13/site-packages/pathspec/pathspec.py:286` |

#### Callees

Callees with the largest change in contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `Command.__call__` (`/venv/lib/python3.13/site-packages/click/core.py:1651`)

| Change |    Delta |      % |            Time |           Calls | Callee         | Location                                                |
| -----: | -------: | -----: | --------------: | --------------: | -------------- | ------------------------------------------------------- |
| +49.9% | +11.57ms | 100.0% | 23.2ms → 34.7ms | 34,813 → 34,954 | `Command.main` | `/venv/lib/python3.13/site-packages/click/core.py:1483` |

##### `Command.main` (`/venv/lib/python3.13/site-packages/click/core.py:1483`)

|  Change |    Delta |             % |            Time |           Calls | Callee                           | Location                                                |
| ------: | -------: | ------------: | --------------: | --------------: | -------------------------------- | ------------------------------------------------------- |
| +281.4% |  +6.36ms |  9.7% → 24.8% |   2.3ms → 8.6ms |           3,260 | `Command.make_context`           | `/venv/lib/python3.13/site-packages/click/core.py:1330` |
|  +24.9% |  +5.20ms | 90.1% → 75.0% | 20.9ms → 26.1ms | 31,525 → 31,666 | `Command.invoke`                 | `/venv/lib/python3.13/site-packages/click/core.py:1400` |
|  +78.7% | +12.46µs |          0.1% | 15.8µs → 28.3µs |               9 | `Command._main_shell_completion` | `/venv/lib/python3.13/site-packages/click/core.py:1619` |
|  +47.4% |  +3.83µs |         <0.1% |  8.1µs → 11.9µs |               7 | `_detect_program_name`           | `/venv/lib/python3.13/site-packages/click/utils.py:550` |
| +147.7% |  +1.29µs |         <0.1% |   0.9µs → 2.2µs |               4 | `Context.__enter__`              | `/venv/lib/python3.13/site-packages/click/core.py:553`  |

##### `Command.make_context` (`/venv/lib/python3.13/site-packages/click/core.py:1330`)

|  Change |    Delta |             % |            Time | Calls | Callee                               | Location                                                |
| ------: | -------: | ------------: | --------------: | ----: | ------------------------------------ | ------------------------------------------------------- |
| +286.9% |  +6.32ms | 97.5% → 98.9% |   2.2ms → 8.5ms | 3,239 | `Command.parse_args`                 | `/venv/lib/python3.13/site-packages/click/core.py:1367` |
| +163.8% | +13.58µs |   0.4% → 0.3% |  8.3µs → 21.9µs |     7 | `_GeneratorContextManager.__enter__` | `/usr/local/lib/python3.13/contextlib.py:136`           |
|  +37.6% |  +5.58µs |   0.7% → 0.2% | 14.8µs → 20.4µs |     3 | `Context.__init__`                   | `/venv/lib/python3.13/site-packages/click/core.py:345`  |
|  +47.2% |  +3.92µs |   0.4% → 0.1% |  8.3µs → 12.2µs |     3 | `contextmanager.<locals>.helper`     | `/usr/local/lib/python3.13/contextlib.py:303`           |
|  +52.4% |  +1.33µs |  0.1% → <0.1% |   2.5µs → 3.9µs |     6 | `_GeneratorContextManager.__exit__`  | `/usr/local/lib/python3.13/contextlib.py:145`           |

##### `Command.parse_args` (`/venv/lib/python3.13/site-packages/click/core.py:1367`)

|  Change |   Delta |             % |           Time | Calls | Callee                          | Location                                                 |
| ------: | ------: | ------------: | -------------: | ----: | ------------------------------- | -------------------------------------------------------- |
| +260.0% | +3.74ms | 65.4% → 60.8% |  1.4ms → 5.2ms | 2,267 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763`  |
| +338.3% | +2.01ms | 27.0% → 30.6% |  0.6ms → 2.6ms |   774 | `Command.make_parser`           | `/venv/lib/python3.13/site-packages/click/core.py:1227`  |
| +534.8% | +0.27ms |   2.3% → 3.8% |  0.1ms → 0.3ms |    91 | `Command.get_params`            | `/venv/lib/python3.13/site-packages/click/core.py:1103`  |
| +202.9% | +0.12ms |   2.6% → 2.1% |  0.1ms → 0.2ms |    91 | `iter_params_for_processing`    | `/venv/lib/python3.13/site-packages/click/core.py:147`   |
| +337.4% | +0.08ms |   1.1% → 1.3% | 25.1µs → 0.1ms |    13 | `_OptionParser.parse_args`      | `/venv/lib/python3.13/site-packages/click/parser.py:298` |

##### `Command.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:1400`)

| Change |   Delta |      % |            Time |           Calls | Callee           | Location                                               |
| -----: | ------: | -----: | --------------: | --------------: | ---------------- | ------------------------------------------------------ |
| +24.9% | +5.19ms | 100.0% | 20.9ms → 26.1ms | 31,524 → 31,665 | `Context.invoke` | `/venv/lib/python3.13/site-packages/click/core.py:861` |

##### `Context.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:861`)

|  Change |   Delta |     % |            Time |           Calls | Callee                              | Location                                                    |
| ------: | ------: | ----: | --------------: | --------------: | ----------------------------------- | ----------------------------------------------------------- |
|  +24.9% | +5.19ms | 99.9% | 20.8ms → 26.0ms | 31,506 → 31,647 | `pass_context.<locals>.new_func`    | `/venv/lib/python3.13/site-packages/click/decorators.py:33` |
| +306.7% | +1.92µs | <0.1% |   0.6µs → 2.5µs |               4 | `Context.__enter__`                 | `/venv/lib/python3.13/site-packages/click/core.py:553`      |
|  -12.5% | -1.04µs | <0.1% |   8.3µs → 7.3µs |               3 | `_GeneratorContextManager.__exit__` | `/usr/local/lib/python3.13/contextlib.py:145`               |
|  +42.4% | +0.46µs | <0.1% |   1.1µs → 1.5µs |               3 | `contextmanager.<locals>.helper`    | `/usr/local/lib/python3.13/contextlib.py:303`               |
|  +91.0% | +0.42µs | <0.1% |   0.5µs → 0.9µs |               1 | `isinstance`                        | `builtins`                                                  |

##### `pass_context.<locals>.new_func` (`/venv/lib/python3.13/site-packages/click/decorators.py:33`)

| Change |   Delta |     % |            Time |           Calls | Callee                | Location                                                 |
| -----: | ------: | ----: | --------------: | --------------: | --------------------- | -------------------------------------------------------- |
| +24.9% | +5.18ms | 99.9% | 20.8ms → 26.0ms | 31,503 → 31,644 | `main`                | `./black/__init__.py:244 → 240`                          |
| +75.0% | +0.87µs | <0.1% |   1.2µs → 2.0µs |               2 | `get_current_context` | `/venv/lib/python3.13/site-packages/click/globals.py:20` |

##### `main` (`./black/__init__.py:240`)

|  Change |   Delta |             % |            Time |           Calls | Callee           | Location                                                |
| ------: | ------: | ------------: | --------------: | --------------: | ---------------- | ------------------------------------------------------- |
|  +21.0% | +4.12ms | 94.3% → 91.3% | 19.6ms → 23.8ms | 28,878 → 29,019 | `reformat_one`   | `./black/__init__.py:860 → 865`                         |
|  +56.6% | +0.60ms |   5.1% → 6.4% |   1.1ms → 1.7ms |           2,515 | `get_sources`    | `./black/__init__.py:724 → 729`                         |
| +851.9% | +0.34ms |   0.2% → 1.5% |  39.8µs → 0.4ms |              52 | `out`            | `./black/output.py:33`                                  |
| +891.7% | +0.08ms |  <0.1% → 0.3% |   9.0µs → 0.1ms |              21 | `echo`           | `/venv/lib/python3.13/site-packages/click/utils.py:240` |
|  +33.7% | +3.50µs |  <0.1% → 0.1% | 10.4µs → 13.9µs |              18 | `Report.__str__` | `./black/report.py:80`                                  |

##### `reformat_one` (`./black/__init__.py:865`)

|   Change |    Delta |             % |            Time |           Calls | Callee                 | Location                        |
| -------: | -------: | ------------: | --------------: | --------------: | ---------------------- | ------------------------------- |
| +5323.3% |  +2.56ms |  0.2% → 11.0% |  48.1µs → 2.6ms |              57 | `Cache.read`           | `./black/cache.py:60`           |
| +2884.2% |  +2.36ms |  0.4% → 10.3% |   0.1ms → 2.4ms |              49 | `Report.done`          | `./black/report.py:36`          |
|    -6.0% |  -1.14ms | 96.5% → 75.0% | 18.9ms → 17.8ms | 28,507 → 28,648 | `format_file_in_place` | `./black/__init__.py:917 → 922` |
|   +57.9% |  +0.29ms |   2.5% → 3.3% |   0.5ms → 0.8ms |             218 | `Cache.write`          | `./black/cache.py:132`          |
|   +99.6% | +28.92µs |   0.1% → 0.2% |  29.0µs → 0.1ms |              41 | `Cache.is_changed`     | `./black/cache.py:101`          |

##### `Parameter.handle_parse_result` (`/venv/lib/python3.13/site-packages/click/core.py:2763`)

|  Change |   Delta |             % |           Time | Calls | Callee                              | Location                                                |
| ------: | ------: | ------------: | -------------: | ----: | ----------------------------------- | ------------------------------------------------------- |
| +227.1% | +2.32ms | 70.9% → 64.5% |  1.0ms → 3.3ms | 1,306 | `Option.process_value`              | `/venv/lib/python3.13/site-packages/click/core.py:3683` |
| +360.7% | +0.69ms | 13.2% → 16.9% |  0.2ms → 0.9ms |   493 | `Option.consume_value`              | `/venv/lib/python3.13/site-packages/click/core.py:3627` |
| +318.0% | +0.12ms |   2.6% → 3.0% | 37.7µs → 0.2ms |    90 | `contextmanager.<locals>.helper`    | `/usr/local/lib/python3.13/contextlib.py:303`           |
| +257.2% | +0.09ms |   2.6% → 2.5% | 36.9µs → 0.1ms |    16 | `Parameter.process_value`           | `/venv/lib/python3.13/site-packages/click/core.py:2640` |
| +305.8% | +0.07ms |   1.7% → 1.9% | 24.2µs → 0.1ms |    90 | `_GeneratorContextManager.__exit__` | `/usr/local/lib/python3.13/contextlib.py:145`           |

##### `echo` (`/venv/lib/python3.13/site-packages/click/utils.py:240`)

|    Change |    Delta |             % |            Time | Calls | Callee                                   | Location                                                  |
| --------: | -------: | ------------: | --------------: | ----: | ---------------------------------------- | --------------------------------------------------------- |
| +11271.0% |  +2.67ms | 22.1% → 94.1% |  23.7µs → 2.7ms |     4 | `write`                                  | `_io.TextIOWrapper`                                       |
|    +66.8% | +20.83µs |  29.1% → 1.8% |  31.2µs → 0.1ms |    34 | `_make_cached_stream_func.<locals>.func` | `/venv/lib/python3.13/site-packages/click/_compat.py:553` |
|   +132.7% | +19.29µs |  13.6% → 1.2% | 14.5µs → 33.8µs |    28 | `should_strip_ansi`                      | `/venv/lib/python3.13/site-packages/click/_compat.py:502` |
|    +86.3% | +11.00µs |  11.9% → 0.8% | 12.8µs → 23.8µs |     8 | `strip_ansi`                             | `/venv/lib/python3.13/site-packages/click/_compat.py:491` |
|    +85.3% |  +6.29µs |   6.9% → 0.5% |  7.4µs → 13.7µs |    12 | `resolve_color_default`                  | `/venv/lib/python3.13/site-packages/click/globals.py:54`  |

##### `out` (`./black/output.py:33`)

|   Change |   Delta |             % |          Time | Calls | Callee | Location               |
| -------: | ------: | ------------: | ------------: | ----: | ------ | ---------------------- |
| +2360.8% | +2.69ms | 97.1% → 99.6% | 0.1ms → 2.8ms |    96 | `_out` | `./black/output.py:15` |

##### `_out` (`./black/output.py:15`)

|   Change |   Delta |             % |          Time | Calls | Callee  | Location                                                 |
| -------: | ------: | ------------: | ------------: | ----: | ------- | -------------------------------------------------------- |
| +2726.4% | +2.68ms | 86.3% → 99.2% | 0.1ms → 2.8ms |    81 | `echo`  | `/venv/lib/python3.13/site-packages/click/utils.py:240`  |
|   +61.7% | +3.63µs |   5.2% → 0.3% | 5.9µs → 9.5µs |    12 | `style` | `/venv/lib/python3.13/site-packages/click/termui.py:641` |

##### `Cache.read` (`./black/cache.py:60`)

|    Change |   Delta |             % |           Time | Calls | Callee                            | Location                                        |
| --------: | ------: | ------------: | -------------: | ----: | --------------------------------- | ----------------------------------------------- |
| +11894.6% | +2.48ms | 43.3% → 95.7% | 20.8µs → 2.5ms |    22 | `get_cache_file`                  | `./black/cache.py:50`                           |
|   +348.6% | +0.08ms |  46.7% → 3.9% | 22.5µs → 0.1ms |    33 | `PathBase.exists`                 | `/usr/local/lib/python3.13/pathlib/_abc.py:442` |
|    +68.0% | +0.62µs |   1.9% → 0.1% |  0.9µs → 1.5µs |     1 | `__create_fn__.<locals>.__init__` | `<string>:2`                                    |

##### `get_cache_file` (`./black/cache.py:50`)

|    Change |    Delta |             % |           Time | Calls | Callee                 | Location                                          |
| --------: | -------: | ------------: | -------------: | ----: | ---------------------- | ------------------------------------------------- |
| +21992.0% |  +2.46ms | 53.6% → 98.7% | 11.2µs → 2.5ms |     9 | `Mode.get_cache_key`   | `./black/mode.py:258 → 263`                       |
|   +334.7% | +16.46µs |  23.6% → 0.9% | 4.9µs → 21.4µs |    12 | `PurePath.__truediv__` | `/usr/local/lib/python3.13/pathlib/_local.py:148` |

##### `Mode.get_cache_key` (`./black/mode.py:263`)

|  Change |   Delta |            % |          Time | Calls | Callee   | Location   |
| ------: | ------: | -----------: | ------------: | ----: | -------- | ---------- |
| +120.6% | +4.62µs | 34.3% → 0.3% | 3.8µs → 8.5µs |     3 | `sorted` | `builtins` |
| +593.4% | +3.96µs |  6.0% → 0.2% | 0.7µs → 4.6µs |     3 | `join`   | `str`      |
| +116.8% | +0.29µs | 2.2% → <0.1% | 0.3µs → 0.5µs |     2 | `len`    | `builtins` |

##### `Report.done` (`./black/report.py:36`)

|   Change |   Delta |             % |           Time | Calls | Callee             | Location                                          |
| -------: | ------: | ------------: | -------------: | ----: | ------------------ | ------------------------------------------------- |
| +3042.3% | +2.36ms | 94.7% → 99.7% |  0.1ms → 2.4ms |    47 | `out`              | `./black/output.py:33`                            |
|   -49.4% | -0.04µs |  0.1% → <0.1% | 0.1µs → <0.1µs |     1 | `PurePath.__str__` | `/usr/local/lib/python3.13/pathlib/_local.py:227` |

##### `Parameter.process_value` (`/venv/lib/python3.13/site-packages/click/core.py:2640`)

|  Change |    Delta |             % |            Time | Calls | Callee                      | Location                                                |
| ------: | -------: | ------------: | --------------: | ----: | --------------------------- | ------------------------------------------------------- |
| +209.9% |  +1.36ms | 62.5% → 59.7% |   0.6ms → 2.0ms |   655 | `read_pyproject_toml`       | `./black/__init__.py:123 → 119`                         |
| +228.9% |  +0.52ms | 21.9% → 22.2% |   0.2ms → 0.7ms |   357 | `validate_regex`            | `./black/__init__.py:233 → 229`                         |
| +284.5% |  +0.23ms |   7.8% → 9.3% |   0.1ms → 0.3ms |   127 | `Parameter.type_cast_value` | `/venv/lib/python3.13/site-packages/click/core.py:2566` |
| +350.1% | +45.50µs |   1.3% → 1.7% |  13.0µs → 0.1ms |    27 | `Context.__exit__`          | `/venv/lib/python3.13/site-packages/click/core.py:558`  |
| +254.8% | +27.92µs |   1.1% → 1.2% | 11.0µs → 38.9µs |    36 | `Context.__enter__`         | `/venv/lib/python3.13/site-packages/click/core.py:553`  |

##### `Option.process_value` (`/venv/lib/python3.13/site-packages/click/core.py:3683`)

|  Change |    Delta |             % |           Time | Calls | Callee                    | Location                                                |
| ------: | -------: | ------------: | -------------: | ----: | ------------------------- | ------------------------------------------------------- |
| +222.9% |  +2.23ms | 97.9% → 96.6% |  1.0ms → 3.2ms | 1,247 | `Parameter.process_value` | `/venv/lib/python3.13/site-packages/click/core.py:2640` |
| +418.7% | +22.84µs |   0.5% → 0.8% | 5.5µs → 28.3µs |    30 | `Option.is_bool_flag`     | `/venv/lib/python3.13/site-packages/click/core.py:3060` |

##### `read_pyproject_toml` (`./black/__init__.py:119`)

|  Change |   Delta |             % |          Time | Calls | Callee                | Location                     |
| ------: | ------: | ------------: | ------------: | ----: | --------------------- | ---------------------------- |
| +210.3% | +1.35ms | 99.3% → 99.4% | 0.6ms → 2.0ms |   652 | `find_pyproject_toml` | `./black/files.py:108 → 105` |
| +378.9% | +2.21µs |          0.1% | 0.6µs → 2.8µs |     2 | `get`                 | `dict`                       |

##### `find_pyproject_toml` (`./black/files.py:105`)

|  Change |   Delta |             % |           Time | Calls | Callee                     | Location                                          |
| ------: | ------: | ------------: | -------------: | ----: | -------------------------- | ------------------------------------------------- |
| +227.5% | +1.14ms | 77.9% → 82.2% |  0.5ms → 1.6ms |   458 | `find_project_root`        | `./black/files.py:56 → 53`                        |
| +122.3% | +0.13ms | 16.5% → 11.8% |  0.1ms → 0.2ms |   134 | `find_user_pyproject_toml` | `./black/files.py:230 → 227`                      |
| +253.2% | +0.06ms |   3.7% → 4.2% | 23.7µs → 0.1ms |    47 | `PathBase.is_file`         | `/usr/local/lib/python3.13/pathlib/_abc.py:476`   |
| +163.8% | +6.42µs |   0.6% → 0.5% | 3.9µs → 10.3µs |    12 | `PurePath.__truediv__`     | `/usr/local/lib/python3.13/pathlib/_local.py:148` |

##### `lib2to3_parse` (`./black/parsing.py:55`)

|  Change |   Delta |             % |            Time | Calls | Callee                | Location                                 |
| ------: | ------: | ------------: | --------------: | ----: | --------------------- | ---------------------------------------- |
|  +22.6% | +1.26ms | 98.5% → 98.2% |   5.6ms → 6.8ms | 9,386 | `Driver.parse_string` | `./blib2to3/pgen2/driver.py:198`         |
| +105.5% | +4.00µs |          0.1% |   3.8µs → 7.8µs |     3 | `generate_tokens`     | `./blib2to3/pgen2/tokenize.py:565 → 554` |
|  +50.8% | +1.21µs |  <0.1% → 0.1% |   2.4µs → 3.6µs |     3 | `isinstance`          | `builtins`                               |
|  +14.1% | +0.87µs |          0.1% |   6.2µs → 7.1µs |     3 | `get_grammars`        | `./black/parsing.py:24`                  |
|   +1.6% | +0.58µs |   0.6% → 0.5% | 36.3µs → 36.9µs |    21 | `Driver.__init__`     | `./blib2to3/pgen2/driver.py:108`         |

##### `Driver.parse_string` (`./blib2to3/pgen2/driver.py:198`)

| Change |   Delta |     % |          Time | Calls | Callee                | Location                         |
| -----: | ------: | ----: | ------------: | ----: | --------------------- | -------------------------------- |
| +22.7% | +1.25ms | 99.5% | 5.5ms → 6.8ms | 9,383 | `Driver.parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `Driver.parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

| Change |    Delta |             % |            Time | Calls | Callee                             | Location                                             |
| -----: | -------: | ------------: | --------------: | ----: | ---------------------------------- | ---------------------------------------------------- |
| +19.9% |  +0.58ms | 52.5% → 51.3% |   2.9ms → 3.5ms | 5,601 | `Parser.addtoken`                  | `./blib2to3/pgen2/parse.py:242 → 230`                |
| +28.5% |  +0.57ms | 36.2% → 37.9% |   2.0ms → 2.6ms | 3,126 | `TokenProxy.__next__`              | `./blib2to3/pgen2/driver.py:80`                      |
| +20.4% | +16.12µs |          1.4% |           0.1ms |   309 | `Logger.debug`                     | `/usr/local/lib/python3.13/logging/__init__.py:1503` |
| +35.3% |  +9.54µs |          0.5% | 27.0µs → 36.5µs |   152 | `endswith`                         | `str`                                                |
| +46.8% |  +3.08µs |          0.1% |   6.6µs → 9.7µs |    12 | `Driver._partially_consume_prefix` | `./blib2to3/pgen2/driver.py:205`                     |

##### `find_project_root` (`./black/files.py:53`)

|  Change |   Delta |             % |           Time | Calls | Callee              | Location                                        |
| ------: | ------: | ------------: | -------------: | ----: | ------------------- | ----------------------------------------------- |
| +137.9% | +0.23ms | 33.7% → 24.5% |  0.2ms → 0.4ms |    53 | `PathBase.exists`   | `/usr/local/lib/python3.13/pathlib/_abc.py:442` |
| +170.6% | +0.16ms | 18.2% → 15.0% |  0.1ms → 0.2ms |    53 | `PathBase.is_file`  | `/usr/local/lib/python3.13/pathlib/_abc.py:476` |
| +328.0% | +0.14ms |  8.5% → 11.0% | 42.3µs → 0.2ms |    64 | `PathBase.is_dir`   | `/usr/local/lib/python3.13/pathlib/_abc.py:460` |
| +282.9% | +0.11ms |   7.7% → 9.0% | 38.5µs → 0.1ms |    30 | `PathBase.cwd`      | `/usr/local/lib/python3.13/pathlib/_abc.py:739` |
| +349.8% | +0.10ms |   5.8% → 8.0% | 29.1µs → 0.1ms |    78 | `Sequence.__iter__` | `<frozen _collections_abc>:1031`                |

##### `re_compile_maybe_verbose` (`./black/__init__.py:218`)

| Change |   Delta |             % |          Time | Calls | Callee    | Location                                       |
| -----: | ------: | ------------: | ------------: | ----: | --------- | ---------------------------------------------- |
| +97.3% | +0.97ms | 99.7% → 99.6% | 1.0ms → 2.0ms | 2,561 | `compile` | `/usr/local/lib/python3.13/re/__init__.py:287` |

##### `LineGenerator.visit_stmt` (`./black/linegen.py:199`)

| Change |   Delta |             % |            Time | Calls | Callee                       | Location                         |
| -----: | ------: | ------------: | --------------: | ----: | ---------------------------- | -------------------------------- |
| +23.2% | +0.93ms | 97.3% → 97.9% |   4.0ms → 4.9ms | 7,917 | `Visitor.visit`              | `./black/nodes.py:163 → 152`     |
| +37.3% | +0.17ms | 11.3% → 12.7% |   0.5ms → 0.6ms |   930 | `normalize_invisible_parens` | `./black/linegen.py:1328 → 1344` |
| -16.6% | -4.29µs |   0.6% → 0.4% | 25.9µs → 21.6µs |    27 | `LineGenerator.line`         | `./black/linegen.py:109`         |
| +29.2% | +3.54µs |          0.3% | 12.1µs → 15.7µs |    90 | `is_name_token`              | `./black/nodes.py:979 → 974`     |

##### `LineGenerator.visit_suite` (`./black/linegen.py:288`)

| Change |   Delta |             % |          Time | Calls | Callee                        | Location                     |
| -----: | ------: | ------------: | ------------: | ----: | ----------------------------- | ---------------------------- |
| +26.5% | +0.89ms | 99.4% → 99.6% | 3.4ms → 4.3ms | 6,798 | `LineGenerator.visit_default` | `./black/linegen.py:134`     |
|  -2.9% | -0.25µs |   0.3% → 0.2% | 8.6µs → 8.3µs |    12 | `is_stub_suite`               | `./black/nodes.py:801 → 796` |

##### `Visitor.visit_default` (`./black/nodes.py:176`)

| Change |    Delta |           % |           Time | Calls | Callee          | Location                     |
| -----: | -------: | ----------: | -------------: | ----: | --------------- | ---------------------------- |
| +19.4% |  +0.88ms |       99.8% |  4.5ms → 5.4ms | 8,503 | `Visitor.visit` | `./black/nodes.py:163 → 152` |
| +36.3% | +15.01µs | 0.9% → 1.0% | 41.3µs → 0.1ms |   243 | `isinstance`    | `builtins`                   |

##### `LineGenerator.visit_default` (`./black/linegen.py:134`)

| Change |    Delta |             % |            Time | Calls | Callee                             | Location                     |
| -----: | -------: | ------------: | --------------: | ----: | ---------------------------------- | ---------------------------- |
| +19.4% |  +0.88ms | 99.6% → 99.7% |   4.5ms → 5.4ms | 8,539 | `Visitor.visit_default`            | `./black/nodes.py:187 → 176` |
| +16.6% |  +0.27ms | 35.6% → 34.8% |   1.6ms → 1.9ms | 3,171 | `Line.append`                      | `./black/lines.py:63 → 52`   |
| +10.3% |  +0.07ms | 15.8% → 14.6% |   0.7ms → 0.8ms | 1,648 | `generate_comments`                | `./black/comments.py:52`     |
| +39.7% | +11.17µs |   0.6% → 0.7% | 28.2µs → 39.3µs |   243 | `isinstance`                       | `builtins`                   |
| +13.7% |  +4.87µs |   0.8% → 0.7% | 35.6µs → 40.5µs |   180 | `BracketTracker.any_open_brackets` | `./black/brackets.py:137`    |

##### `Visitor.visit` (`./black/nodes.py:152`)

| Change |   Delta |             % |          Time | Calls | Callee                            | Location                 |
| -----: | ------: | ------------: | ------------: | ----: | --------------------------------- | ------------------------ |
| +22.4% | +0.92ms | 86.8% → 89.7% | 4.1ms → 5.0ms | 8,073 | `LineGenerator.visit_stmt`        | `./black/linegen.py:199` |
| +26.3% | +0.89ms | 71.9% → 76.6% | 3.4ms → 4.3ms | 6,843 | `LineGenerator.visit_suite`       | `./black/linegen.py:288` |
| +19.3% | +0.88ms | 96.5% → 97.1% | 4.6ms → 5.4ms | 8,575 | `LineGenerator.visit_default`     | `./black/linegen.py:134` |
| +22.0% | +0.76ms | 73.1% → 75.3% | 3.5ms → 4.2ms | 6,519 | `LineGenerator.visit_simple_stmt` | `./black/linegen.py:295` |
| +24.1% | +0.14ms | 12.3% → 12.9% | 0.6ms → 0.7ms | 1,311 | `LineGenerator.visit_power`       | `./black/linegen.py:341` |

##### `isinstance` (`builtins`)

|  Change |   Delta |             % |          Time | Calls | Callee                      | Location           |
| ------: | ------: | ------------: | ------------: | ----: | --------------------------- | ------------------ |
| +244.3% | +0.27ms | 29.5% → 30.3% | 0.1ms → 0.4ms |   129 | `ABCMeta.__instancecheck__` | `<frozen abc>:117` |

##### `stat` (`posix`)

|  Change |   Delta |             % |          Time | Calls | Callee                | Location                                          |
| ------: | ------: | ------------: | ------------: | ----: | --------------------- | ------------------------------------------------- |
| +263.0% | +0.31ms | 26.4% → 37.4% | 0.1ms → 0.4ms |   241 | `PurePath.__fspath__` | `/usr/local/lib/python3.13/pathlib/_local.py:166` |

##### `next` (`builtins`)

|  Change |    Delta |             % |            Time | Calls | Callee                         | Location                                               |
| ------: | -------: | ------------: | --------------: | ----: | ------------------------------ | ------------------------------------------------------ |
|  +29.8% |  +0.55ms | 90.8% → 89.5% |   1.9ms → 2.4ms | 2,816 | `generate_tokens`              | `./blib2to3/pgen2/tokenize.py:565 → 554`               |
| +149.2% | +11.88µs |   0.4% → 0.7% |  8.0µs → 19.8µs |     9 | `Context.scope`                | `/venv/lib/python3.13/site-packages/click/core.py:572` |
|  +29.8% | +11.54µs |          1.9% |  38.8µs → 0.1ms |    30 | `hug_power_op`                 | `./black/trans.py:85 → 81`                             |
| +266.6% |  +9.00µs |   0.2% → 0.5% |  3.4µs → 12.4µs |    61 | `augment_usage_errors`         | `/venv/lib/python3.13/site-packages/click/core.py:128` |
|  +38.5% |  +6.21µs |          0.8% | 16.1µs → 22.3µs |    23 | `_RandomNameSequence.__next__` | `/usr/local/lib/python3.13/tempfile.py:155`            |

##### `_abc_instancecheck` (`_abc`)

|  Change |   Delta |             % |          Time | Calls | Callee                      | Location           |
| ------: | ------: | ------------: | ------------: | ----: | --------------------------- | ------------------ |
| +240.6% | +0.23ms | 86.0% → 85.3% | 0.1ms → 0.3ms |   109 | `ABCMeta.__subclasscheck__` | `<frozen abc>:121` |

##### `_abc_subclasscheck` (`_abc`)

|  Change |   Delta |             % |           Time | Calls | Callee                        | Location                        |
| ------: | ------: | ------------: | -------------: | ----: | ----------------------------- | ------------------------------- |
| +285.1% | +0.16ms | 61.3% → 71.3% |  0.1ms → 0.2ms |    86 | `ABCMeta.__subclasscheck__`   | `<frozen abc>:121`              |
| +109.3% | +6.87µs |   7.0% → 4.4% | 6.3µs → 13.2µs |     4 | `Iterable.__subclasshook__`   | `<frozen _collections_abc>:292` |
| +239.2% | +5.08µs |          2.4% |  2.1µs → 7.2µs |    16 | `Collection.__subclasshook__` | `<frozen _collections_abc>:439` |
|  +56.8% | +1.75µs |   3.4% → 1.6% |  3.1µs → 4.8µs |     2 | `PathLike.__subclasshook__`   | `<frozen os>:1127`              |
| +135.9% | +0.62µs |   0.5% → 0.4% |  0.5µs → 1.1µs |     3 | `Reversible.__subclasshook__` | `<frozen _collections_abc>:345` |

##### `open` (`_io`)

|  Change |    Delta |             % |           Time | Calls | Callee                               | Location                                          |
| ------: | -------: | ------------: | -------------: | ----: | ------------------------------------ | ------------------------------------------------- |
|  +87.4% | +39.79µs | 28.3% → 26.8% | 45.5µs → 0.1ms |    41 | `NamedTemporaryFile.<locals>.opener` | `/usr/local/lib/python3.13/tempfile.py:632`       |
| +152.7% |  +3.37µs |   1.4% → 1.8% |  2.2µs → 5.6µs |     6 | `PurePath.__fspath__`                | `/usr/local/lib/python3.13/pathlib/_local.py:166` |
|  +66.7% |  +0.25µs |          0.2% |  0.4µs → 0.6µs |     1 | `IncrementalEncoder.__init__`        | `<frozen codecs>:189`                             |

##### `sorted` (`builtins`)

|  Change |   Delta |             % |           Time | Calls | Callee                                         | Location                                               |
| ------: | ------: | ------------: | -------------: | ----: | ---------------------------------------------- | ------------------------------------------------------ |
| +211.0% | +0.10ms | 49.4% → 69.4% | 47.4µs → 0.1ms |    89 | `iter_params_for_processing.<locals>.sort_key` | `/venv/lib/python3.13/site-packages/click/core.py:163` |
|  -20.1% | -0.08µs |   0.4% → 0.2% |  0.4µs → 0.3µs |     1 | `Mode.get_cache_key.<locals>.<genexpr>`        | `./black/mode.py:271 → 276`                            |

##### `_count_elements` (`_collections`)

|  Change |    Delta |             % |            Time | Calls | Callee                                  | Location                                                |
| ------: | -------: | ------------: | --------------: | ----: | --------------------------------------- | ------------------------------------------------------- |
| +112.2% | +20.33µs | 40.4% → 27.8% | 18.1µs → 38.5µs |    62 | `Command.get_params.<locals>.<genexpr>` | `/venv/lib/python3.13/site-packages/click/core.py:1129` |

##### `len` (`builtins`)

|  Change |   Delta |           % |          Time | Calls | Callee                 | Location                                         |
| ------: | ------: | ----------: | ------------: | ----: | ---------------------- | ------------------------------------------------ |
| +170.3% | +5.54µs | 1.5% → 2.8% | 3.3µs → 8.8µs |    32 | `_PathParents.__len__` | `/usr/local/lib/python3.13/pathlib/_local.py:41` |
|   +7.4% | +0.59µs | 3.6% → 2.7% | 8.0µs → 8.5µs |    52 | `SubPattern.__len__`   | `/usr/local/lib/python3.13/re/_parser.py:163`    |

##### `any` (`builtins`)

| Change |   Delta |             % |          Time | Calls | Callee                                         | Location                                 |
| -----: | ------: | ------------: | ------------: | ----: | ---------------------------------------------- | ---------------------------------------- |
| +60.6% | +0.06ms | 57.8% → 61.8% | 0.1ms → 0.2ms |   729 | `is_fstring_start.<locals>.<genexpr>`          | `./blib2to3/pgen2/tokenize.py:471 → 460` |
| -28.8% | -1.50µs |   3.1% → 1.5% | 5.2µs → 3.7µs |    24 | `Line.is_complex_subscript.<locals>.<genexpr>` | `./black/lines.py:456 → 445`             |
| -21.5% | -1.34µs |   3.7% → 1.9% | 6.2µs → 4.9µs |    30 | `get_features_used.<locals>.<genexpr>`         | `./black/__init__.py:1424 → 1403`        |

##### `mkdir` (`posix`)

|  Change |   Delta |           % |          Time | Calls | Callee                | Location                                          |
| ------: | ------: | ----------: | ------------: | ----: | --------------------- | ------------------------------------------------- |
| +100.1% | +1.62µs | 1.2% → 1.8% | 1.6µs → 3.2µs |     6 | `PurePath.__fspath__` | `/usr/local/lib/python3.13/pathlib/_local.py:166` |

##### `index` (`list`)

|  Change |    Delta |             % |           Time | Calls | Callee               | Location                                                |
| ------: | -------: | ------------: | -------------: | ----: | -------------------- | ------------------------------------------------------- |
| +163.9% | +13.25µs | 29.9% → 31.4% | 8.1µs → 21.3µs |    29 | `Parameter.__repr__` | `/venv/lib/python3.13/site-packages/click/core.py:2443` |

##### `compile` (`/usr/local/lib/python3.13/re/__init__.py:287`)

| Change |   Delta |     % |          Time | Calls | Callee     | Location                                       |
| -----: | ------: | ----: | ------------: | ----: | ---------- | ---------------------------------------------- |
| +97.3% | +0.97ms | 99.7% | 1.0ms → 2.0ms | 2,559 | `_compile` | `/usr/local/lib/python3.13/re/__init__.py:330` |

##### `_compile` (`/usr/local/lib/python3.13/re/__init__.py:330`)

|  Change |    Delta |             % |            Time | Calls | Callee         | Location                                        |
| ------: | -------: | ------------: | --------------: | ----: | -------------- | ----------------------------------------------- |
|  +95.8% |  +0.91ms | 95.8% → 95.0% |   1.0ms → 1.9ms | 2,521 | `compile`      | `/usr/local/lib/python3.13/re/_compiler.py:743` |
|  +82.5% | +13.54µs |   1.7% → 1.5% | 16.4µs → 30.0µs |    22 | `Flag.__and__` | `/usr/local/lib/python3.13/enum.py:1609`        |
| +491.5% |  +6.96µs |   0.1% → 0.4% |   1.4µs → 8.4µs |     4 | `isinstance`   | `builtins`                                      |
|  +66.3% |  +2.46µs |   0.4% → 0.3% |   3.7µs → 6.2µs |     4 | `isstring`     | `/usr/local/lib/python3.13/re/_compiler.py:573` |
|  +84.3% |  +0.67µs |          0.1% |   0.8µs → 1.5µs |     2 | `pop`          | `dict`                                          |

##### `compile` (`/usr/local/lib/python3.13/re/_compiler.py:743`)

|  Change |   Delta |             % |          Time | Calls | Callee         | Location                                        |
| ------: | ------: | ------------: | ------------: | ----: | -------------- | ----------------------------------------------- |
|  +78.1% | +0.51ms | 69.1% → 62.9% | 0.7ms → 1.2ms | 1,577 | `parse`        | `/usr/local/lib/python3.13/re/_parser.py:970`   |
| +135.4% | +0.38ms | 29.2% → 35.1% | 0.3ms → 0.7ms |   926 | `_code`        | `/usr/local/lib/python3.13/re/_compiler.py:576` |
|  +31.6% | +1.00µs |   0.3% → 0.2% | 3.2µs → 4.2µs |     2 | `compile`      | `_sre`                                          |
| +164.9% | +0.96µs |          0.1% | 0.6µs → 1.5µs |     4 | `isstring`     | `/usr/local/lib/python3.13/re/_compiler.py:573` |
|  +35.0% | +0.33µs |          0.1% | 1.0µs → 1.3µs |     8 | `State.groups` | `/usr/local/lib/python3.13/re/_parser.py:82`    |

##### `Path.stat` (`/usr/local/lib/python3.13/pathlib/_local.py:510`)

|  Change |   Delta |             % |          Time | Calls | Callee | Location |
| ------: | ------: | ------------: | ------------: | ----: | ------ | -------- |
| +155.6% | +0.66ms | 98.6% → 98.4% | 0.4ms → 1.1ms |   255 | `stat` | `posix`  |

##### `parse` (`/usr/local/lib/python3.13/re/_parser.py:970`)

|  Change |   Delta |             % |           Time | Calls | Callee               | Location                                      |
| ------: | ------: | ------------: | -------------: | ----: | -------------------- | --------------------------------------------- |
|  +75.6% | +0.48ms | 97.2% → 95.8% |  0.6ms → 1.1ms | 1,563 | `_parse_sub`         | `/usr/local/lib/python3.13/re/_parser.py:451` |
| +149.7% | +8.29µs |   0.8% → 1.2% | 5.5µs → 13.8µs |     6 | `Tokenizer.__init__` | `/usr/local/lib/python3.13/re/_parser.py:230` |
| +154.3% | +2.25µs |   0.2% → 0.3% |  1.5µs → 3.7µs |     4 | `fix_flags`          | `/usr/local/lib/python3.13/re/_parser.py:954` |
| +240.6% | +1.00µs |          0.1% |  0.4µs → 1.4µs |     2 | `State.__init__`     | `/usr/local/lib/python3.13/re/_parser.py:76`  |

##### `_parse_sub` (`/usr/local/lib/python3.13/re/_parser.py:451`)

|  Change |    Delta |             % |           Time | Calls | Callee                   | Location                                      |
| ------: | -------: | ------------: | -------------: | ----: | ------------------------ | --------------------------------------------- |
|  +75.6% |  +0.46ms | 95.7% → 95.8% |  0.6ms → 1.1ms | 1,551 | `_parse`                 | `/usr/local/lib/python3.13/re/_parser.py:511` |
| +338.6% | +20.17µs |   0.9% → 2.3% | 6.0µs → 26.1µs |    36 | `SubPattern.__getitem__` | `/usr/local/lib/python3.13/re/_parser.py:167` |
| +290.2% |  +9.20µs |   0.5% → 1.1% | 3.2µs → 12.4µs |    36 | `SubPattern.__len__`     | `/usr/local/lib/python3.13/re/_parser.py:163` |
| +144.5% |  +2.71µs |   0.3% → 0.4% |  1.9µs → 4.6µs |    10 | `len`                    | `builtins`                                    |
| +196.5% |  +2.71µs |   0.2% → 0.4% |  1.4µs → 4.1µs |     8 | `Tokenizer.tell`         | `/usr/local/lib/python3.13/re/_parser.py:292` |

##### `_parse` (`/usr/local/lib/python3.13/re/_parser.py:511`)

|  Change |    Delta |             % |           Time | Calls | Callee              | Location                                      |
| ------: | -------: | ------------: | -------------: | ----: | ------------------- | --------------------------------------------- |
|  +64.1% |  +0.33ms | 84.2% → 78.6% |  0.5ms → 0.8ms | 1,371 | `_parse_sub`        | `/usr/local/lib/python3.13/re/_parser.py:451` |
| +140.9% |  +0.09ms | 10.3% → 14.1% |  0.1ms → 0.2ms |   116 | `State.closegroup`  | `/usr/local/lib/python3.13/re/_parser.py:97`  |
|  +65.3% | +40.92µs |  10.2% → 9.6% |          0.1ms |   306 | `Tokenizer.get`     | `/usr/local/lib/python3.13/re/_parser.py:260` |
|  +45.6% | +24.25µs |   8.7% → 7.2% |          0.1ms |   304 | `SubPattern.append` | `/usr/local/lib/python3.13/re/_parser.py:175` |
|  +33.5% | +16.25µs |   7.9% → 6.0% | 48.5µs → 0.1ms |    75 | `_escape`           | `/usr/local/lib/python3.13/re/_parser.py:371` |

##### `_code` (`/usr/local/lib/python3.13/re/_compiler.py:576`)

|  Change |   Delta |             % |           Time | Calls | Callee          | Location                                        |
| ------: | ------: | ------------: | -------------: | ----: | --------------- | ----------------------------------------------- |
| +129.7% | +0.30ms | 83.3% → 81.3% |  0.2ms → 0.5ms |   866 | `_compile`      | `/usr/local/lib/python3.13/re/_compiler.py:37`  |
| +212.0% | +0.06ms | 10.9% → 14.4% | 30.2µs → 0.1ms |    56 | `_compile_info` | `/usr/local/lib/python3.13/re/_compiler.py:514` |
|  +50.0% | +0.12µs |          0.1% |  0.3µs → 0.4µs |     2 | `append`        | `list`                                          |

##### `PurePath.__str__` (`/usr/local/lib/python3.13/pathlib/_local.py:227`)

|  Change |    Delta |             % |            Time | Calls | Callee                          | Location                                          |
| ------: | -------: | ------------: | --------------: | ----: | ------------------------------- | ------------------------------------------------- |
| +211.0% |  +0.25ms | 66.5% → 68.0% |   0.1ms → 0.4ms |   215 | `PurePath.drive`                | `/usr/local/lib/python3.13/pathlib/_local.py:289` |
| +171.8% | +25.13µs |   8.3% → 7.4% | 14.6µs → 39.7µs |    32 | `PurePath._format_parsed_parts` | `/usr/local/lib/python3.13/pathlib/_local.py:237` |
| +134.8% |  +1.12µs |   0.5% → 0.4% |   0.8µs → 2.0µs |    16 | `PurePath._tail`                | `/usr/local/lib/python3.13/pathlib/_local.py:307` |
|  +96.2% |  +1.08µs |   0.6% → 0.4% |   1.1µs → 2.2µs |    16 | `PurePath.root`                 | `/usr/local/lib/python3.13/pathlib/_local.py:298` |

##### `PurePath.__fspath__` (`/usr/local/lib/python3.13/pathlib/_local.py:166`)

|  Change |   Delta |             % |          Time | Calls | Callee             | Location                                          |
| ------: | ------: | ------------: | ------------: | ----: | ------------------ | ------------------------------------------------- |
| +254.3% | +0.28ms | 89.0% → 88.7% | 0.1ms → 0.4ms |   238 | `PurePath.__str__` | `/usr/local/lib/python3.13/pathlib/_local.py:227` |

##### `PathBase.exists` (`/usr/local/lib/python3.13/pathlib/_abc.py:442`)

|  Change |   Delta |             % |          Time | Calls | Callee          | Location                                          |
| ------: | ------: | ------------: | ------------: | ----: | --------------- | ------------------------------------------------- |
| +162.0% | +0.30ms | 95.9% → 95.7% | 0.2ms → 0.5ms |    77 | `Path.stat`     | `/usr/local/lib/python3.13/pathlib/_local.py:510` |
| +140.6% | +4.04µs |   1.5% → 1.4% | 2.9µs → 6.9µs |     6 | `_ignore_error` | `/usr/local/lib/python3.13/pathlib/_abc.py:38`    |

##### `_compile` (`/usr/local/lib/python3.13/re/_compiler.py:37`)

|  Change |   Delta |             % |           Time | Calls | Callee                   | Location                                        |
| ------: | ------: | ------------: | -------------: | ----: | ------------------------ | ----------------------------------------------- |
| +127.8% | +0.29ms | 97.1% → 96.3% |  0.2ms → 0.5ms |   847 | `_compile`               | `/usr/local/lib/python3.13/re/_compiler.py:37`  |
| +112.3% | +0.06ms | 24.0% → 22.2% |          0.1ms |   346 | `SubPattern.__getitem__` | `/usr/local/lib/python3.13/re/_parser.py:167`   |
| +155.0% | +0.05ms | 15.2% → 16.9% | 35.2µs → 0.1ms |   399 | `append`                 | `list`                                          |
| +324.9% | +3.79µs |   0.5% → 0.9% |  1.2µs → 5.0µs |     6 | `_simple`                | `/usr/local/lib/python3.13/re/_compiler.py:401` |
|  +27.8% | +2.28µs |   3.5% → 2.0% | 8.2µs → 10.5µs |    86 | `len`                    | `builtins`                                      |

##### `PurePath.drive` (`/usr/local/lib/python3.13/pathlib/_local.py:289`)

|  Change |   Delta |             % |           Time | Calls | Callee                 | Location                                          |
| ------: | ------: | ------------: | -------------: | ----: | ---------------------- | ------------------------------------------------- |
| +179.9% | +0.12ms | 50.5% → 44.2% |  0.1ms → 0.2ms |    86 | `PurePath._parse_path` | `/usr/local/lib/python3.13/pathlib/_local.py:257` |
| +278.3% | +0.11ms | 29.8% → 35.2% | 37.8µs → 0.1ms |   130 | `PurePath._raw_path`   | `/usr/local/lib/python3.13/pathlib/_local.py:277` |

##### `ABCMeta.__instancecheck__` (`<frozen abc>:117`)

|  Change |   Delta |             % |          Time | Calls | Callee               | Location |
| ------: | ------: | ------------: | ------------: | ----: | -------------------- | -------- |
| +243.6% | +0.26ms | 97.2% → 97.0% | 0.1ms → 0.4ms |   119 | `_abc_instancecheck` | `_abc`   |

##### `PathBase.is_file` (`/usr/local/lib/python3.13/pathlib/_abc.py:476`)

|  Change |   Delta |           % |          Time | Calls | Callee          | Location                                          |
| ------: | ------: | ----------: | ------------: | ----: | --------------- | ------------------------------------------------- |
| +126.7% | +0.25ms |       93.8% | 0.2ms → 0.4ms |   128 | `Path.stat`     | `/usr/local/lib/python3.13/pathlib/_local.py:510` |
|  +99.0% | +4.08µs | 2.0% → 1.7% | 4.1µs → 8.2µs |    10 | `_ignore_error` | `/usr/local/lib/python3.13/pathlib/_abc.py:38`    |
|  +18.3% | +0.08µs | 0.2% → 0.1% |         0.5µs |     1 | `S_ISREG`       | `_stat`                                           |

##### `Counter.__init__` (`/usr/local/lib/python3.13/collections/__init__.py:602`)

|  Change |   Delta |             % |          Time | Calls | Callee           | Location                                                |
| ------: | ------: | ------------: | ------------: | ----: | ---------------- | ------------------------------------------------------- |
| +237.2% | +0.21ms | 91.0% → 85.3% | 0.1ms → 0.3ms |   130 | `Counter.update` | `/usr/local/lib/python3.13/collections/__init__.py:676` |

##### `gettext` (`/usr/local/lib/python3.13/gettext.py:630`)

|  Change |   Delta |             % |          Time | Calls | Callee     | Location                                   |
| ------: | ------: | ------------: | ------------: | ----: | ---------- | ------------------------------------------ |
| +231.7% | +0.24ms | 97.7% → 99.1% | 0.1ms → 0.3ms |    89 | `dgettext` | `/usr/local/lib/python3.13/gettext.py:590` |

##### `dgettext` (`/usr/local/lib/python3.13/gettext.py:590`)

|  Change |   Delta |             % |          Time | Calls | Callee        | Location                                   |
| ------: | ------: | ------------: | ------------: | ----: | ------------- | ------------------------------------------ |
| +236.5% | +0.24ms | 96.7% → 98.1% | 0.1ms → 0.3ms |    87 | `translation` | `/usr/local/lib/python3.13/gettext.py:531` |
|  +49.7% | +0.08µs |   0.2% → 0.1% |         0.2µs |     1 | `get`         | `dict`                                     |

##### `translation` (`/usr/local/lib/python3.13/gettext.py:531`)

|  Change |   Delta |             % |          Time | Calls | Callee | Location                                   |
| ------: | ------: | ------------: | ------------: | ----: | ------ | ------------------------------------------ |
| +247.1% | +0.24ms | 94.1% → 97.1% | 0.1ms → 0.3ms |    86 | `find` | `/usr/local/lib/python3.13/gettext.py:491` |

##### `find` (`/usr/local/lib/python3.13/gettext.py:491`)

|  Change |    Delta |             % |            Time | Calls | Callee         | Location                                   |
| ------: | -------: | ------------: | --------------: | ----: | -------------- | ------------------------------------------ |
| +273.8% |  +0.10ms | 38.6% → 41.6% |  36.9µs → 0.1ms |    44 | `_expand_lang` | `/usr/local/lib/python3.13/gettext.py:234` |
| +705.3% |  +0.08ms | 11.4% → 26.4% |  10.9µs → 0.1ms |    22 | `Mapping.get`  | `<frozen _collections_abc>:808`            |
| +126.1% | +22.17µs | 18.4% → 12.0% | 17.6µs → 39.7µs |     2 | `exists`       | `<frozen genericpath>:16`                  |
| +297.9% | +11.79µs |   4.1% → 4.7% |  4.0µs → 15.7µs |    13 | `join`         | `<frozen posixpath>:72`                    |
| +227.7% |  +0.66µs |          0.3% |   0.3µs → 1.0µs |     3 | `append`       | `list`                                     |

##### `Command.make_parser` (`/venv/lib/python3.13/site-packages/click/core.py:1227`)

|  Change |   Delta |             % |          Time | Calls | Callee                   | Location                                                 |
| ------: | ------: | ------------: | ------------: | ----: | ------------------------ | -------------------------------------------------------- |
| +323.6% | +1.18ms | 61.3% → 59.3% | 0.4ms → 1.5ms |   316 | `Command.get_params`     | `/venv/lib/python3.13/site-packages/click/core.py:1103`  |
| +381.9% | +0.78ms | 34.5% → 38.0% | 0.2ms → 1.0ms |   452 | `Option.add_to_parser`   | `/venv/lib/python3.13/site-packages/click/core.py:3325`  |
| +165.0% | +5.50µs |   0.6% → 0.3% | 3.3µs → 8.8µs |     4 | `Argument.add_to_parser` | `/venv/lib/python3.13/site-packages/click/core.py:3800`  |
|  +97.5% | +1.67µs |   0.3% → 0.1% | 1.7µs → 3.4µs |     1 | `_OptionParser.__init__` | `/venv/lib/python3.13/site-packages/click/parser.py:241` |

##### `Command.get_params` (`/venv/lib/python3.13/site-packages/click/core.py:1103`)

|  Change |   Delta |             % |           Time | Calls | Callee                                  | Location                                                |
| ------: | ------: | ------------: | -------------: | ----: | --------------------------------------- | ------------------------------------------------------- |
| +380.3% | +1.09ms | 68.8% → 73.5% |  0.3ms → 1.4ms |   263 | `Command.get_help_option`               | `/venv/lib/python3.13/site-packages/click/core.py:1193` |
| +259.7% | +0.25ms | 23.4% → 18.7% |  0.1ms → 0.3ms |   134 | `Counter.__init__`                      | `/usr/local/lib/python3.13/collections/__init__.py:602` |
| +189.1% | +7.17µs |   0.9% → 0.6% | 3.8µs → 11.0µs |     2 | `Command.get_params.<locals>.<genexpr>` | `/venv/lib/python3.13/site-packages/click/core.py:1115` |
| +284.1% | +5.21µs |          0.4% |  1.8µs → 7.0µs |     2 | `Command.get_params.<locals>.<genexpr>` | `/venv/lib/python3.13/site-packages/click/core.py:1130` |
| +594.4% | +4.46µs |   0.2% → 0.3% |  0.8µs → 5.2µs |     4 | `items`                                 | `Counter`                                               |

##### `Command.get_help_option` (`/venv/lib/python3.13/site-packages/click/core.py:1193`)

|  Change |   Delta |             % |          Time | Calls | Callee                          | Location                                                     |
| ------: | ------: | ------------: | ------------: | ----: | ------------------------------- | ------------------------------------------------------------ |
| +720.7% | +0.70ms | 33.8% → 57.8% | 0.1ms → 0.8ms |    77 | `option.<locals>.decorator`     | `/venv/lib/python3.13/site-packages/click/decorators.py:373` |
| +218.1% | +0.25ms | 40.5% → 26.8% | 0.1ms → 0.4ms |    97 | `help_option`                   | `/venv/lib/python3.13/site-packages/click/decorators.py:601` |
| +211.1% | +0.13ms | 21.2% → 13.7% | 0.1ms → 0.2ms |    84 | `Command.get_help_option_names` | `/venv/lib/python3.13/site-packages/click/core.py:1178`      |
| +160.6% | +0.33µs |  0.1% → <0.1% | 0.2µs → 0.5µs |     1 | `pop`                           | `list`                                                       |
|  -15.1% | -0.33µs |   0.8% → 0.1% | 2.2µs → 1.9µs |     2 | `ModuleSpec.parent`             | `<frozen importlib._bootstrap>:645`                          |

##### `Option.add_to_parser` (`/venv/lib/python3.13/site-packages/click/core.py:3325`)

|  Change |    Delta |             % |           Time | Calls | Callee                         | Location                                                 |
| ------: | -------: | ------------: | -------------: | ----: | ------------------------------ | -------------------------------------------------------- |
| +407.6% |  +0.68ms | 80.7% → 85.0% |  0.2ms → 0.8ms |   380 | `_OptionParser.add_option`     | `/venv/lib/python3.13/site-packages/click/parser.py:265` |
| +182.6% | +10.79µs |   2.9% → 1.7% | 5.9µs → 16.7µs |    30 | `Option.is_bool_flag`          | `/venv/lib/python3.13/site-packages/click/core.py:3060`  |
| +125.1% |  +2.71µs |   1.1% → 0.5% |  2.2µs → 4.9µs |    13 | `Option.flag_activation_value` | `/venv/lib/python3.13/site-packages/click/core.py:3069`  |

##### `option.<locals>.decorator` (`/venv/lib/python3.13/site-packages/click/decorators.py:373`)

|  Change |   Delta |             % |          Time | Calls | Callee            | Location                                                     |
| ------: | ------: | ------------: | ------------: | ----: | ----------------- | ------------------------------------------------------------ |
| +767.6% | +0.69ms | 92.3% → 97.6% | 0.1ms → 0.8ms |    73 | `Option.__init__` | `/venv/lib/python3.13/site-packages/click/core.py:2983`      |
| +285.6% | +3.33µs |   1.2% → 0.6% | 1.2µs → 4.5µs |     3 | `_param_memo`     | `/venv/lib/python3.13/site-packages/click/decorators.py:314` |

##### `Option.consume_value` (`/venv/lib/python3.13/site-packages/click/core.py:3627`)

|  Change |    Delta |             % |            Time | Calls | Callee                    | Location                                                |
| ------: | -------: | ------------: | --------------: | ----: | ------------------------- | ------------------------------------------------------- |
| +283.8% |  +0.43ms | 80.2% → 66.8% |   0.2ms → 0.6ms |   450 | `Parameter.consume_value` | `/venv/lib/python3.13/site-packages/click/core.py:2518` |
| +184.8% | +31.42µs |   8.9% → 5.5% | 17.0µs → 48.4µs |    14 | `isinstance`              | `builtins`                                              |

##### `Option.__init__` (`/venv/lib/python3.13/site-packages/click/core.py:2983`)

|  Change |    Delta |             % |           Time | Calls | Callee                    | Location                                                |
| ------: | -------: | ------------: | -------------: | ----: | ------------------------- | ------------------------------------------------------- |
| +872.1% |  +0.64ms | 82.4% → 92.3% |  0.1ms → 0.7ms |    65 | `Parameter.__init__`      | `/venv/lib/python3.13/site-packages/click/core.py:2328` |
| +496.1% | +10.12µs |   2.3% → 1.6% | 2.0µs → 12.2µs |     5 | `Option._validate`        | `/venv/lib/python3.13/site-packages/click/core.py:3178` |
| +756.2% |  +4.42µs |   0.7% → 0.6% |  0.6µs → 5.0µs |     1 | `Option._pick_type`       | `/venv/lib/python3.13/site-packages/click/core.py:3115` |
| +366.6% |  +1.83µs |   0.6% → 0.3% |  0.5µs → 2.3µs |     1 | `Option._infer_flag_kind` | `/venv/lib/python3.13/site-packages/click/core.py:3082` |

##### `_OptionParser.add_option` (`/venv/lib/python3.13/site-packages/click/parser.py:265`)

|  Change |    Delta |             % |           Time | Calls | Callee             | Location                                                 |
| ------: | -------: | ------------: | -------------: | ----: | ------------------ | -------------------------------------------------------- |
| +420.9% |  +0.43ms | 61.3% → 63.0% |  0.1ms → 0.5ms |   277 | `_Option.__init__` | `/venv/lib/python3.13/site-packages/click/parser.py:128` |
| +522.1% | +31.33µs |   3.6% → 4.4% | 6.0µs → 37.3µs |    31 | `update`           | `set`                                                    |
| +333.4% | +10.42µs |   1.9% → 1.6% | 3.1µs → 13.5µs |    41 | `_normalize_opt`   | `/venv/lib/python3.13/site-packages/click/parser.py:120` |

##### `Parameter.__init__` (`/venv/lib/python3.13/site-packages/click/core.py:2328`)

|   Change |    Delta |             % |           Time | Calls | Callee                | Location                                                 |
| -------: | -------: | ------------: | -------------: | ----: | --------------------- | -------------------------------------------------------- |
| +1279.9% |  +0.58ms | 61.3% → 87.0% | 45.2µs → 0.6ms |    47 | `convert_type`        | `/venv/lib/python3.13/site-packages/click/types.py:1356` |
|  +585.0% | +45.58µs |  10.6% → 7.4% |  7.8µs → 0.1ms |     5 | `cleandoc`            | `/usr/local/lib/python3.13/inspect.py:902`               |
|   +62.9% |  +4.87µs |  10.5% → 1.8% | 7.8µs → 12.6µs |    12 | `Option._parse_decls` | `/venv/lib/python3.13/site-packages/click/core.py:3264`  |

##### `convert_one_fmt_off_pair` (`./black/comments.py:177`)

| Change |   Delta |             % |            Time | Calls | Callee          | Location                         |
| -----: | ------: | ------------: | --------------: | ----: | --------------- | -------------------------------- |
| -95.3% | -3.50ms | 95.7% → 56.5% |   3.7ms → 0.2ms | 1,047 | `Base.leaves`   | `./blib2to3/pytree.py:221 → 210` |
| +35.8% | +6.12µs |   0.4% → 7.7% | 17.1µs → 23.2µs |   150 | `Leaf.prefix`   | `./blib2to3/pytree.py:473 → 462` |
| -36.3% | -1.04µs |   0.1% → 0.6% |   2.9µs → 1.8µs |     5 | `list_comments` | `./black/comments.py:79`         |

##### `normalize_fmt_off` (`./black/comments.py:168`)

| Change |   Delta |             % |          Time | Calls | Callee                     | Location                  |
| -----: | ------: | ------------: | ------------: | ----: | -------------------------- | ------------------------- |
| -92.1% | -3.53ms | 99.8% → 96.9% | 3.8ms → 0.3ms | 1,205 | `convert_one_fmt_off_pair` | `./black/comments.py:177` |

##### `Base.leaves` (`./blib2to3/pytree.py:210`)

| Change |   Delta |             % |            Time | Calls | Callee        | Location                         |
| -----: | ------: | ------------: | --------------: | ----: | ------------- | -------------------------------- |
| -95.9% | -3.49ms | 99.1% → 85.3% |   3.6ms → 0.2ms |   888 | `Base.leaves` | `./blib2to3/pytree.py:221 → 210` |
| -21.9% | -4.55µs |   0.6% → 9.2% | 20.8µs → 16.2µs |   312 | `Leaf.leaves` | `./blib2to3/pytree.py:462 → 451` |

##### `format_str` (`./black/__init__.py:1168`)

| Change |   Delta |             % |            Time |           Calls | Callee             | Location                          |
| -----: | ------: | ------------: | --------------: | --------------: | ------------------ | --------------------------------- |
| -12.8% | -1.74ms | 99.9% → 99.8% | 13.6ms → 11.8ms | 16,361 → 16,455 | `_format_str_once` | `./black/__init__.py:1236 → 1215` |

##### `format_file_contents` (`./black/__init__.py:1059`)

| Change |   Delta |             % |            Time |           Calls | Callee                            | Location                          |
| -----: | ------: | ------------: | --------------: | --------------: | --------------------------------- | --------------------------------- |
| -12.8% | -1.73ms | 72.7% → 68.3% | 13.6ms → 11.9ms | 16,362 → 16,456 | `format_str`                      | `./black/__init__.py:1189 → 1168` |
|  +8.0% | +0.41ms | 27.2% → 31.7% |   5.1ms → 5.5ms | 12,098 → 12,145 | `check_stability_and_equivalence` | `./black/__init__.py:1037 → 1042` |

##### `_format_str_once` (`./black/__init__.py:1215`)

| Change |   Delta |             % |          Time | Calls | Callee                               | Location                          |
| -----: | ------: | ------------: | ------------: | ----: | ------------------------------------ | --------------------------------- |
| -91.9% | -3.53ms |  22.2% → 1.9% | 3.8ms → 0.3ms | 1,208 | `normalize_fmt_off`                  | `./black/comments.py:168`         |
| +22.9% | +1.29ms | 32.6% → 43.1% | 5.7ms → 6.9ms | 9,422 | `lib2to3_parse`                      | `./black/parsing.py:55`           |
| +18.5% | +0.87ms | 27.3% → 34.7% | 4.7ms → 5.6ms | 8,766 | `Visitor.visit`                      | `./black/nodes.py:163 → 152`      |
| +18.5% | +0.09ms |   2.8% → 3.6% | 0.5ms → 0.6ms |   957 | `EmptyLineTracker.maybe_empty_lines` | `./black/lines.py:560 → 549`      |
|  -9.4% | -0.08ms |   4.9% → 4.7% |         0.8ms | 1,821 | `detect_target_versions`             | `./black/__init__.py:1464 → 1443` |

##### `format_file_in_place` (`./black/__init__.py:922`)

|  Change |    Delta |             % |            Time |           Calls | Callee                 | Location                          |
| ------: | -------: | ------------: | --------------: | --------------: | ---------------------- | --------------------------------- |
|   -7.1% |  -1.33ms | 98.7% → 97.6% | 18.7ms → 17.4ms | 28,461 → 28,602 | `format_file_contents` | `./black/__init__.py:1054 → 1059` |
| +100.7% |  +0.10ms |   0.5% → 1.1% |   0.1ms → 0.2ms |               7 | `open`                 | `_io`                             |
| +305.9% | +30.46µs |   0.1% → 0.2% | 10.0µs → 40.4µs |               1 | `fromtimestamp`        | `type`                            |
| +115.1% | +24.71µs |   0.1% → 0.3% | 21.5µs → 46.2µs |               1 | `__exit__`             | `_io.TextIOWrapper`               |
|  +47.4% | +23.71µs |   0.3% → 0.4% |           0.1ms |              17 | `decode_bytes`         | `./black/__init__.py:1290 → 1269` |

##### `assert_equivalent` (`./black/__init__.py:1510`)

| Change |   Delta |             % |          Time | Calls | Callee          | Location                       |
| -----: | ------: | ------------: | ------------: | ----: | --------------- | ------------------------------ |
| -10.4% | -0.11ms | 81.2% → 79.2% | 1.1ms → 1.0ms | 3,968 | `join`          | `str`                          |
|  +1.7% | +4.04µs | 18.2% → 20.1% |         0.2ms |    46 | `parse_ast`     | `./black/parsing.py:129 → 137` |
| +10.4% | +0.13µs |          0.1% | 1.2µs → 1.3µs |     2 | `stringify_ast` | `./black/parsing.py:161 → 169` |

##### `_stringify_ast` (`./black/parsing.py:182`)

| Change |   Delta |             % |            Time | Calls | Callee                           | Location                       |
| -----: | ------: | ------------: | --------------: | ----: | -------------------------------- | ------------------------------ |
|  -9.8% | -0.09ms | 93.1% → 93.7% |   0.9ms → 0.8ms | 3,618 | `_stringify_ast_with_new_parent` | `./black/parsing.py:166 → 174` |
| -16.9% | -5.76µs |   3.4% → 3.1% | 34.0µs → 28.3µs |   320 | `len`                            | `builtins`                     |
| -13.6% | -4.00µs |   2.9% → 2.8% | 29.5µs → 25.5µs |    70 | `sorted`                         | `builtins`                     |
|  -6.2% | -3.67µs |   5.9% → 6.2% |           0.1ms |   204 | `_normalize`                     | `./black/parsing.py:151 → 159` |
|  -4.1% | -3.20µs |   7.7% → 8.2% |           0.1ms |   508 | `isinstance`                     | `builtins`                     |

##### `Node.pre_order` (`./blib2to3/pytree.py:303`)

| Change |    Delta |             % |            Time | Calls | Callee           | Location                         |
| -----: | -------: | ------------: | --------------: | ----: | ---------------- | -------------------------------- |
| -11.7% | -30.50µs | 69.6% → 82.2% |   0.3ms → 0.2ms | 1,143 | `Node.pre_order` | `./blib2to3/pytree.py:314 → 303` |
|  +9.0% |  +1.70µs |   5.1% → 7.4% | 19.0µs → 20.7µs |   300 | `Leaf.pre_order` | `./blib2to3/pytree.py:469 → 458` |

##### `_stringify_ast_with_new_parent` (`./black/parsing.py:174`)

| Change |   Delta |             % |            Time | Calls | Callee           | Location                       |
| -----: | ------: | ------------: | --------------: | ----: | ---------------- | ------------------------------ |
|  -9.4% | -0.08ms | 94.4% → 94.8% |   0.9ms → 0.8ms | 3,296 | `_stringify_ast` | `./black/parsing.py:174 → 182` |
| +99.1% | +9.25µs |   1.0% → 2.2% |  9.3µs → 18.6µs |    68 | `append`         | `list`                         |
|  +7.2% | +0.88µs |   1.3% → 1.5% | 12.2µs → 13.1µs |    68 | `pop`            | `list`                         |

##### `join` (`str`)

| Change |   Delta |             % |          Time | Calls | Callee           | Location                       |
| -----: | ------: | ------------: | ------------: | ----: | ---------------- | ------------------------------ |
| -10.3% | -0.10ms | 92.3% → 90.2% | 1.0ms → 0.9ms | 3,966 | `_stringify_ast` | `./black/parsing.py:174 → 182` |

##### `get_features_used` (`./black/__init__.py:1286`)

| Change |   Delta |             % |            Time | Calls | Callee            | Location                         |
| -----: | ------: | ------------: | --------------: | ----: | ----------------- | -------------------------------- |
| -25.2% | -0.09ms | 49.8% → 41.8% |   0.4ms → 0.3ms | 1,377 | `Node.pre_order`  | `./blib2to3/pytree.py:314 → 303` |
| -12.5% | -1.91µs |          2.0% | 15.3µs → 13.4µs |    39 | `any`             | `builtins`                       |
|  +8.0% | +1.91µs |   3.1% → 3.8% | 23.7µs → 25.7µs |   225 | `is_number_token` | `./black/nodes.py:991 → 986`     |
|  +8.4% | +0.04µs |          0.1% |           0.5µs |     3 | `len`             | `builtins`                       |

##### `detect_target_versions` (`./black/__init__.py:1443`)

| Change |   Delta |             % |            Time | Calls | Callee                                 | Location                                 |
| -----: | ------: | ------------: | --------------: | ----: | -------------------------------------- | ---------------------------------------- |
| -10.9% | -0.08ms | 89.6% → 88.1% |   0.8ms → 0.7ms | 1,647 | `get_features_used`                    | `./black/__init__.py:1307 → 1286`        |
| +23.2% | +5.53µs |   2.8% → 3.8% | 23.8µs → 29.3µs |   132 | `Enum.__hash__`                        | `/usr/local/lib/python3.13/enum.py:1314` |
|  -6.4% | -0.67µs |   1.2% → 1.3% |  10.4µs → 9.7µs |    36 | `EnumType.__iter__.<locals>.<genexpr>` | `/usr/local/lib/python3.13/enum.py:801`  |
| +16.3% | +0.67µs |   0.5% → 0.6% |   4.1µs → 4.7µs |     3 | `EnumType.__iter__`                    | `/usr/local/lib/python3.13/enum.py:797`  |

##### `Mode.__contains__` (`./black/mode.py:249`)

| Change |   Delta |             % |            Time | Calls | Callee          | Location                                 |
| -----: | ------: | ------------: | --------------: | ----: | --------------- | ---------------------------------------- |
| +10.8% | +4.78µs | 29.3% → 44.5% | 44.3µs → 49.1µs |   198 | `Enum.__hash__` | `/usr/local/lib/python3.13/enum.py:1314` |

##### `LineGenerator.visit_STRING` (`./black/linegen.py:413`)

| Change |   Delta |             % |            Time | Calls | Callee                        | Location                     |
| -----: | ------: | ------------: | --------------: | ----: | ----------------------------- | ---------------------------- |
|  -6.3% | -7.58µs | 44.7% → 46.8% |           0.1ms |    84 | `LineGenerator.visit_default` | `./black/linegen.py:134`     |
| -63.9% | -6.42µs |   3.7% → 1.5% |  10.0µs → 3.6µs |     9 | `Mode.__contains__`           | `./black/mode.py:244 → 249`  |
|  -6.2% | -5.38µs | 32.4% → 33.9% |           0.1ms |    87 | `is_docstring`                | `./black/nodes.py:558 → 553` |
| -22.4% | -5.21µs |   8.6% → 7.5% | 23.2µs → 18.0µs |    27 | `normalize_string_prefix`     | `./black/strings.py:143`     |
| -43.5% | -2.79µs |   2.4% → 1.5% |   6.4µs → 3.6µs |     6 | `normalize_string_quotes`     | `./black/strings.py:169`     |

##### `Line.contains_implicit_multiline_string_with_comments` (`./black/lines.py:250`)

| Change |   Delta |            % |            Time | Calls | Callee                                                                    | Location                     |
| -----: | ------: | -----------: | --------------: | ----: | ------------------------------------------------------------------------- | ---------------------------- |
| +17.7% | +1.97µs | 9.7% → 13.5% | 11.1µs → 13.1µs |   132 | `Line.contains_implicit_multiline_string_with_comments.<locals>.<lambda>` | `./black/lines.py:264 → 253` |

##### `get_future_imports` (`./black/__init__.py:1453`)

| Change |    Delta |             % |          Time |   Calls | Callee                                        | Location                                  |
| -----: | -------: | ------------: | ------------: | ------: | --------------------------------------------- | ----------------------------------------- |
| -22.0% | -17.25µs | 78.6% → 72.8% |         0.1ms | 67 → 58 | `_tp_cache.<locals>.decorator.<locals>.inner` | `/usr/local/lib/python3.13/typing.py:426` |
| +28.5% |  +0.08µs |   0.3% → 0.4% | 0.3µs → 0.4µs |       3 | `isinstance`                                  | `builtins`                                |
|  -8.6% |  -0.04µs |          0.5% |         0.5µs |       3 | `len`                                         | `builtins`                                |

##### `_tp_cache.<locals>.decorator.<locals>.inner` (`/usr/local/lib/python3.13/typing.py:426`)

|  Change |   Delta |             % |        Time | Calls | Callee                             | Location                                   |
| ------: | ------: | ------------: | ----------: | ----: | ---------------------------------- | ------------------------------------------ |
| removed | -6.83µs |   8.0% → 0.0% | 6.8µs → 0ms | 6 → 0 | `_UnionGenericAlias.__hash__`      | `/usr/local/lib/python3.13/typing.py:1796` |
|   -5.0% | -2.67µs | 63.3% → 72.6% |       0.1ms |    55 | `_SpecialGenericAlias.__getitem__` | `/usr/local/lib/python3.13/typing.py:1657` |

##### `prev_siblings_are` (`./black/nodes.py:454`)

| Change |   Delta |             % |            Time | Calls | Callee              | Location                         |
| -----: | ------: | ------------: | --------------: | ----: | ------------------- | -------------------------------- |
| -36.7% | -7.16µs | 63.3% → 66.5% | 19.5µs → 12.4µs |    36 | `Base.prev_sibling` | `./blib2to3/pytree.py:207 → 196` |
| -18.3% | -0.17µs |   3.0% → 4.0% |   0.9µs → 0.7µs |     6 | `prev_siblings_are` | `./black/nodes.py:459 → 454`     |

##### `is_docstring` (`./black/nodes.py:553`)

| Change |    Delta |             % |            Time | Calls | Callee              | Location                     |
| -----: | -------: | ------------: | --------------: | ----: | ------------------- | ---------------------------- |
| -39.7% | -12.25µs | 35.5% → 22.8% | 30.9µs → 18.6µs |    48 | `prev_siblings_are` | `./black/nodes.py:459 → 454` |
| +16.0% |  +5.62µs | 40.3% → 49.8% | 35.0µs → 40.7µs |    21 | `get_string_prefix` | `./black/strings.py:89`      |
| +40.9% |  +0.92µs |   2.6% → 3.9% |   2.2µs → 3.2µs |     9 | `Mode.__contains__` | `./black/mode.py:244 → 249`  |
|  -6.2% |  -0.17µs |          3.1% |   2.7µs → 2.5µs |     3 | `intersection`      | `set`                        |
| +33.1% |  +0.08µs |   0.3% → 0.4% |           0.3µs |     3 | `isinstance`        | `builtins`                   |

##### `normalize_string_prefix` (`./black/strings.py:143`)

| Change |   Delta |             % |          Time | Calls | Callee    | Location     |
| -----: | ------: | ------------: | ------------: | ----: | --------- | ------------ |
| -47.3% | -3.25µs | 29.6% → 20.1% | 6.9µs → 3.6µs |     3 | `match`   | `re.Pattern` |
| +15.6% | +0.38µs | 10.4% → 15.5% | 2.4µs → 2.8µs |     6 | `group`   | `re.Match`   |
|  -3.8% | -0.09µs |  9.7% → 12.0% | 2.3µs → 2.2µs |    12 | `replace` | `str`        |
| -20.1% | -0.08µs |   1.8% → 1.9% | 0.4µs → 0.3µs |     3 | `len`     | `builtins`   |

##### `throw` (`generator`)

| Change |   Delta |             % |          Time | Calls | Callee                 | Location                                               |
| -----: | ------: | ------------: | ------------: | ----: | ---------------------- | ------------------------------------------------------ |
| +11.1% | +0.17µs | 45.6% → 51.3% | 1.5µs → 1.7µs |     1 | `augment_usage_errors` | `/venv/lib/python3.13/site-packages/click/core.py:128` |

##### `_UnionGenericAlias.__hash__` (`/usr/local/lib/python3.13/typing.py:1796`)

|  Change |   Delta |            % |        Time | Calls | Callee | Location   |
| ------: | ------: | -----------: | ----------: | ----: | ------ | ---------- |
| removed | -1.46µs | 21.3% → 0.0% | 1.5µs → 0ms | 3 → 0 | `hash` | `builtins` |

##### `_BaseGenericAlias.__init__` (`/usr/local/lib/python3.13/typing.py:1325`)

| Change |   Delta |             % |           Time | Calls | Callee                          | Location                                   |
| -----: | ------: | ------------: | -------------: | ----: | ------------------------------- | ------------------------------------------ |
| -28.0% | -3.50µs | 76.9% → 83.4% | 12.5µs → 9.0µs |    14 | `_BaseGenericAlias.__setattr__` | `/usr/local/lib/python3.13/typing.py:1386` |

##### `ExitStack.__exit__` (`/usr/local/lib/python3.13/contextlib.py:571`)

| Change |   Delta |             % |          Time | Calls | Callee      | Location |
| -----: | ------: | ------------: | ------------: | ----: | ----------- | -------- |
| -52.9% | -0.75µs | 19.2% → 14.6% | 1.4µs → 0.7µs |     2 | `exception` | `sys`    |

##### `_SpecialGenericAlias.__getitem__` (`/usr/local/lib/python3.13/typing.py:1657`)

| Change |   Delta |             % |            Time | Calls | Callee                                                | Location                                   |
| -----: | ------: | ------------: | --------------: | ----: | ----------------------------------------------------- | ------------------------------------------ |
| +15.3% | +1.75µs | 21.2% → 25.7% | 11.4µs → 13.2µs |    17 | `_SpecialGenericAlias.__getitem__.<locals>.<genexpr>` | `/usr/local/lib/python3.13/typing.py:1662` |
|  -4.2% | -1.29µs | 57.5% → 58.0% | 31.0µs → 29.7µs |    34 | `_SpecialGenericAlias.copy_with`                      | `/usr/local/lib/python3.13/typing.py:1681` |
| -82.7% | -0.79µs |   1.8% → 0.3% |   1.0µs → 0.2µs |     2 | `len`                                                 | `builtins`                                 |
| -80.3% | -0.17µs |   0.4% → 0.1% |  0.2µs → <0.1µs |     1 | `isinstance`                                          | `builtins`                                 |

##### `_GenericAlias.__init__` (`/usr/local/lib/python3.13/typing.py:1445`)

| Change |   Delta |             % |            Time | Calls | Callee                                      | Location                                   |
| -----: | ------: | ------------: | --------------: | ----: | ------------------------------------------- | ------------------------------------------ |
| -33.6% | -5.46µs | 57.9% → 42.4% | 16.3µs → 10.8µs |    15 | `_BaseGenericAlias.__init__`                | `/usr/local/lib/python3.13/typing.py:1325` |
| +51.7% | +1.25µs |  8.6% → 14.4% |   2.4µs → 3.7µs |     8 | `_BaseGenericAlias.__setattr__`             | `/usr/local/lib/python3.13/typing.py:1386` |
| +53.5% | +0.62µs |   4.2% → 7.0% |   1.2µs → 1.8µs |     4 | `_collect_type_parameters`                  | `/usr/local/lib/python3.13/typing.py:260`  |
| -21.1% | -0.12µs |   2.1% → 1.8% |   0.6µs → 0.5µs |     4 | `_GenericAlias.__init__.<locals>.<genexpr>` | `/usr/local/lib/python3.13/typing.py:1449` |
| +32.8% | +0.04µs |   0.4% → 0.7% |   0.1µs → 0.2µs |     1 | `isinstance`                                | `builtins`                                 |

##### `_BaseGenericAlias.__setattr__` (`/usr/local/lib/python3.13/typing.py:1386`)

| Change |   Delta |             % |          Time | Calls | Callee       | Location                                   |
| -----: | ------: | ------------: | ------------: | ----: | ------------ | ------------------------------------------ |
|  -9.8% | -0.58µs | 39.7% → 42.1% | 5.9µs → 5.3µs |    16 | `_is_dunder` | `/usr/local/lib/python3.13/typing.py:1312` |

##### `getLogger` (`/usr/local/lib/python3.13/logging/__init__.py:2139`)

| Change |   Delta |             % |            Time | Calls | Callee              | Location                                             |
| -----: | ------: | ------------: | --------------: | ----: | ------------------- | ---------------------------------------------------- |
|  -7.2% | -1.46µs | 69.5% → 68.5% | 20.2µs → 18.8µs |    12 | `Manager.getLogger` | `/usr/local/lib/python3.13/logging/__init__.py:1367` |
| +30.3% | +0.13µs |   1.4% → 2.0% |   0.4µs → 0.5µs |     3 | `isinstance`        | `builtins`                                           |

##### `Manager.getLogger` (`/usr/local/lib/python3.13/logging/__init__.py:1367`)

| Change |   Delta |            % |          Time | Calls | Callee       | Location        |
| -----: | ------: | -----------: | ------------: | ----: | ------------ | --------------- |
| -29.1% | -0.67µs | 11.3% → 8.7% | 2.3µs → 1.6µs |     6 | `isinstance` | `builtins`      |
| -11.9% | -0.17µs |  7.0% → 6.7% | 1.4µs → 1.2µs |     3 | `__exit__`   | `_thread.RLock` |

##### `_SpecialGenericAlias.copy_with` (`/usr/local/lib/python3.13/typing.py:1681`)

| Change |   Delta |             % |            Time | Calls | Callee                   | Location                                   |
| -----: | ------: | ------------: | --------------: | ----: | ------------------------ | ------------------------------------------ |
|  -9.3% | -2.63µs | 90.7% → 85.8% | 28.1µs → 25.5µs |    33 | `_GenericAlias.__init__` | `/usr/local/lib/python3.13/typing.py:1445` |

##### `catch_warnings.__exit__` (`/usr/local/lib/python3.13/warnings.py:509`)

| Change |   Delta |            % |          Time | Calls | Callee             | Location    |
| -----: | ------: | -----------: | ------------: | ----: | ------------------ | ----------- |
| +12.3% | +0.04µs | 9.5% → 13.2% | 0.3µs → 0.4µs |     2 | `_filters_mutated` | `_warnings` |

##### `ModuleSpec.parent` (`<frozen importlib._bootstrap>:645`)

| Change |   Delta |             % |          Time | Calls | Callee       | Location |
| -----: | ------: | ------------: | ------------: | ----: | ------------ | -------- |
| -11.1% | -0.21µs | 45.4% → 47.0% | 1.9µs → 1.7µs |     2 | `rpartition` | `str`    |

##### `_is_dunder` (`/usr/local/lib/python3.13/typing.py:1312`)

| Change |   Delta |             % |          Time | Calls | Callee       | Location |
| -----: | ------: | ------------: | ------------: | ----: | ------------ | -------- |
| -24.9% | -0.25µs | 16.9% → 14.0% | 1.0µs → 0.7µs |     6 | `startswith` | `str`    |
| +12.3% | +0.04µs |   5.6% → 7.0% | 0.3µs → 0.4µs |     4 | `endswith`   | `str`    |

##### `PurePathBase.as_posix` (`/usr/local/lib/python3.13/pathlib/_abc.py:142`)

| Change |   Delta |             % |          Time | Calls | Callee             | Location                                          |
| -----: | ------: | ------------: | ------------: | ----: | ------------------ | ------------------------------------------------- |
| +70.4% | +0.29µs | 18.2% → 39.6% | 0.4µs → 0.7µs |     1 | `replace`          | `str`                                             |
| -33.6% | -0.04µs |   5.5% → 4.6% |         0.1µs |     1 | `PurePath.__str__` | `/usr/local/lib/python3.13/pathlib/_local.py:227` |

##### `_TemporaryFileWrapper.__enter__` (`/usr/local/lib/python3.13/tempfile.py:565`)

| Change |    Delta |             % |  Time | Calls | Callee      | Location             |
| -----: | -------: | ------------: | ----: | ----: | ----------- | -------------------- |
|    ~0% | -<0.01µs | 25.6% → 30.5% | 0.5µs |     1 | `__enter__` | `_io.BufferedRandom` |

##### `PurePathBase.suffix` (`/usr/local/lib/python3.13/pathlib/_abc.py:167`)

| Change |   Delta |             % |          Time | Calls | Callee          | Location                                          |
| -----: | ------: | ------------: | ------------: | ----: | --------------- | ------------------------------------------------- |
| +78.3% | +1.21µs | 15.3% → 27.8% | 1.5µs → 2.7µs |     3 | `rfind`         | `str`                                             |
| -42.2% | -0.33µs |   7.9% → 4.6% | 0.8µs → 0.5µs |     3 | `len`           | `builtins`                                        |
| +16.2% | +0.25µs | 15.3% → 18.1% | 1.5µs → 1.8µs |     6 | `PurePath.name` | `/usr/local/lib/python3.13/pathlib/_local.py:346` |

##### `_type_convert` (`/usr/local/lib/python3.13/typing.py:164`)

| Change |   Delta |             % |  Time | Calls | Callee       | Location   |
| -----: | ------: | ------------: | ----: | ----: | ------------ | ---------- |
| +10.9% | +0.04µs | 30.0% → 38.4% | 0.4µs |     1 | `isinstance` | `builtins` |

##### `Context._close_with_exception_info` (`/venv/lib/python3.13/site-packages/click/core.py:700`)

| Change |   Delta |             % |          Time | Calls | Callee                    | Location                                      |
| -----: | ------: | ------------: | ------------: | ----: | ------------------------- | --------------------------------------------- |
| -37.9% | -2.79µs | 40.4% → 26.3% | 7.4µs → 4.6µs |     4 | `ExitStack.__exit__`      | `/usr/local/lib/python3.13/contextlib.py:571` |
| +55.0% | +0.66µs |  6.6% → 10.7% | 1.2µs → 1.9µs |     2 | `_BaseExitStack.__init__` | `/usr/local/lib/python3.13/contextlib.py:485` |

##### `_is_iterable` (`/venv/lib/python3.13/site-packages/pathspec/util.py:199`)

| Change |   Delta |             % |          Time | Calls | Callee       | Location   |
| -----: | ------: | ------------: | ------------: | ----: | ------------ | ---------- |
|  -5.7% | -0.17µs | 77.2% → 77.9% | 3.0µs → 2.8µs |     4 | `isinstance` | `builtins` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in time spent in their leaf frame.

Common call stack: `Command.main` (`/venv/lib/python3.13/site-packages/click/core.py:1483`) ← `Command.__call__` (1651)

|    Change |   Delta |            % |           Time | Calls | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --------: | ------: | -----------: | -------------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| +38141.1% | +2.45ms | <0.1% → 7.1% |  6.4µs → 2.5ms |     1 | `Mode.get_cache_key` (`./black/mode.py:263`) ← `get_cache_file` (`./black/cache.py:50`) ← `Cache.read` (60) ← `reformat_one` (`./black/__init__.py:865`) ← `main` (240) ← `pass_context.<locals>.new_func` (`/venv/lib/python3.13/site-packages/click/decorators.py:33`) ← `Context.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:861`) ← `Command.invoke` (1400)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| +16349.4% | +2.32ms |  0.1% → 6.7% | 14.2µs → 2.3ms |     1 | `write` (`_io.TextIOWrapper`) ← `echo` (`/venv/lib/python3.13/site-packages/click/utils.py:240`) ← `_out` (`./black/output.py:15`) ← `out` (33) ← `Report.done` (`./black/report.py:36`) ← `reformat_one` (`./black/__init__.py:865`) ← `main` (240) ← `pass_context.<locals>.new_func` (`/venv/lib/python3.13/site-packages/click/decorators.py:33`) ← `Context.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:861`) ← `Command.invoke` (1400)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| +27285.8% | +0.43ms | <0.1% → 1.2% |  1.6µs → 0.4ms |     2 | `isinstance` (`builtins`) ← `convert_type` (`/venv/lib/python3.13/site-packages/click/types.py:1356`) ← `Parameter.__init__` (`/venv/lib/python3.13/site-packages/click/core.py:2328`) ← `Option.__init__` (2983) ← `option.<locals>.decorator` (`/venv/lib/python3.13/site-packages/click/decorators.py:373`) ← `Command.get_help_option` (`/venv/lib/python3.13/site-packages/click/core.py:1193`) ← `Command.get_params` (1103) ← `Command.make_parser` (1227) ← `Command.parse_args` (1367) ← `Command.make_context` (1330)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|   +375.0% | +0.35ms |  0.4% → 1.3% |  0.1ms → 0.4ms |    30 | `Parameter.handle_parse_result` (`/venv/lib/python3.13/site-packages/click/core.py:2763`) ← `Command.parse_args` (1367) ← `Command.make_context` (1330)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  +3171.0% | +0.27ms | <0.1% → 0.8% |  8.6µs → 0.3ms |     2 | `write` (`_io.TextIOWrapper`) ← `echo` (`/venv/lib/python3.13/site-packages/click/utils.py:240`) ← `_out` (`./black/output.py:15`) ← `out` (33) ← `main` (`./black/__init__.py:240`) ← `pass_context.<locals>.new_func` (`/venv/lib/python3.13/site-packages/click/decorators.py:33`) ← `Context.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:861`) ← `Command.invoke` (1400)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|   +434.3% | +0.27ms |  0.3% → 0.9% |  0.1ms → 0.3ms |    31 | `_Option.__init__` (`/venv/lib/python3.13/site-packages/click/parser.py:128`) ← `_OptionParser.add_option` (265) ← `Option.add_to_parser` (`/venv/lib/python3.13/site-packages/click/core.py:3325`) ← `Command.make_parser` (1227) ← `Command.parse_args` (1367) ← `Command.make_context` (1330)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|    +53.0% | +0.26ms |         2.1% |  0.5ms → 0.7ms |   103 | `generate_tokens` (`./blib2to3/pgen2/tokenize.py:554`) ← `next` (`builtins`) ← `TokenProxy.__next__` (`./blib2to3/pgen2/driver.py:80`) ← `Driver.parse_tokens` (114) ← `Driver.parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `pass_context.<locals>.new_func` (`/venv/lib/python3.13/site-packages/click/decorators.py:33`) ← `Context.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:861`) ← `Command.invoke` (1400)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  +1070.8% | +0.22ms |  0.1% → 0.7% | 20.8µs → 0.2ms |    29 | `Option.consume_value` (`/venv/lib/python3.13/site-packages/click/core.py:3627`) ← `Parameter.handle_parse_result` (2763) ← `Command.parse_args` (1367) ← `Command.make_context` (1330)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|   +374.7% | +0.21ms |  0.2% → 0.8% |  0.1ms → 0.3ms |    31 | `_OptionParser.add_option` (`/venv/lib/python3.13/site-packages/click/parser.py:265`) ← `Option.add_to_parser` (`/venv/lib/python3.13/site-packages/click/core.py:3325`) ← `Command.make_parser` (1227) ← `Command.parse_args` (1367) ← `Command.make_context` (1330)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|   +111.4% | +0.15ms |  0.6% → 0.8% |  0.1ms → 0.3ms |     2 | `stat` (`posix`) ← `Path.stat` (`/usr/local/lib/python3.13/pathlib/_local.py:510`) ← `PathBase.exists` (`/usr/local/lib/python3.13/pathlib/_abc.py:442`) ← `find_project_root` (`./black/files.py:53`) ← `find_pyproject_toml` (105) ← `read_pyproject_toml` (`./black/__init__.py:119`) ← `Parameter.process_value` (`/venv/lib/python3.13/site-packages/click/core.py:2640`) ← `Option.process_value` (3683) ← `Parameter.handle_parse_result` (2763) ← `Command.parse_args` (1367) ← `Command.make_context` (1330)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|   +334.1% | +0.14ms |  0.2% → 0.5% | 42.4µs → 0.2ms |    29 | `Parameter.consume_value` (`/venv/lib/python3.13/site-packages/click/core.py:2518`) ← `Option.consume_value` (3627) ← `Parameter.handle_parse_result` (2763) ← `Command.parse_args` (1367) ← `Command.make_context` (1330)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|    +20.3% | +0.14ms |  2.9% → 2.3% |  0.7ms → 0.8ms |   100 | `Parser._addtoken` (`./blib2to3/pgen2/parse.py:278`) ← `Parser.addtoken` (230) ← `Driver.parse_tokens` (`./blib2to3/pgen2/driver.py:114`) ← `Driver.parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `pass_context.<locals>.new_func` (`/venv/lib/python3.13/site-packages/click/decorators.py:33`) ← `Context.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:861`) ← `Command.invoke` (1400)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|    +25.4% | +0.13ms |  2.2% → 1.9% |  0.5ms → 0.6ms |   288 | `match` (`re.Pattern`) ← `generate_tokens` (`./blib2to3/pgen2/tokenize.py:554`) ← `next` (`builtins`) ← `TokenProxy.__next__` (`./blib2to3/pgen2/driver.py:80`) ← `Driver.parse_tokens` (114) ← `Driver.parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `pass_context.<locals>.new_func` (`/venv/lib/python3.13/site-packages/click/decorators.py:33`) ← `Context.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:861`) ← `Command.invoke` (1400)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|   +242.9% | +0.12ms |  0.2% → 0.5% | 47.9µs → 0.2ms |    29 | `Parameter.process_value` (`/venv/lib/python3.13/site-packages/click/core.py:2640`) ← `Option.process_value` (3683) ← `Parameter.handle_parse_result` (2763) ← `Command.parse_args` (1367) ← `Command.make_context` (1330)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|   +723.0% | +0.11ms |  0.1% → 0.4% | 15.5µs → 0.1ms |    40 | `Visitor.visit_default` (`./black/nodes.py:176`) ← `LineGenerator.visit_default` (`./black/linegen.py:134`) ← `Visitor.visit` (`./black/nodes.py:152`) ← `LineGenerator.visit_stmt` (`./black/linegen.py:199`) ← `Visitor.visit` (`./black/nodes.py:152`) ← `Visitor.visit_default` (176) ← `LineGenerator.visit_default` (`./black/linegen.py:134`) ← `LineGenerator.visit_simple_stmt` (295) ← `Visitor.visit` (`./black/nodes.py:152`) ← `Visitor.visit_default` (176) ← `LineGenerator.visit_default` (`./black/linegen.py:134`) ← `LineGenerator.visit_suite` (288) ← `Visitor.visit` (`./black/nodes.py:152`) ← `LineGenerator.visit_stmt` (`./black/linegen.py:199`) ← `Visitor.visit` (`./black/nodes.py:152`) ← `Visitor.visit_default` (176) ← `LineGenerator.visit_default` (`./black/linegen.py:134`) ← `Visitor.visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `pass_context.<locals>.new_func` (`/venv/lib/python3.13/site-packages/click/decorators.py:33`) ← `Context.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:861`) ← `Command.invoke` (1400) |
|   +302.0% | +0.10ms |  0.1% → 0.4% | 31.6µs → 0.1ms |    29 | `Option.add_to_parser` (`/venv/lib/python3.13/site-packages/click/core.py:3325`) ← `Command.make_parser` (1227) ← `Command.parse_args` (1367) ← `Command.make_context` (1330)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|    +99.7% | +0.10ms |  0.4% → 0.5% |  0.1ms → 0.2ms |     2 | `open` (`_io`) ← `format_file_in_place` (`./black/__init__.py:922`) ← `reformat_one` (865) ← `main` (240) ← `pass_context.<locals>.new_func` (`/venv/lib/python3.13/site-packages/click/decorators.py:33`) ← `Context.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:861`) ← `Command.invoke` (1400)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|   +104.6% | +0.09ms |  0.4% → 0.5% |  0.1ms → 0.2ms |    19 | `_compile` (`/usr/local/lib/python3.13/re/_compiler.py:37`) ← `_compile` (37) ← `_compile` (37) ← `_code` (576) ← `compile` (743) ← `_compile` (`/usr/local/lib/python3.13/re/__init__.py:330`) ← `compile` (287) ← `re_compile_maybe_verbose` (`./black/__init__.py:218`) ← `get_sources` (729) ← `main` (240) ← `pass_context.<locals>.new_func` (`/venv/lib/python3.13/site-packages/click/decorators.py:33`) ← `Context.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:861`) ← `Command.invoke` (1400)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|   +471.1% | +0.09ms |  0.1% → 0.3% | 18.8µs → 0.1ms |     1 | `Command.get_help_option_names` (`/venv/lib/python3.13/site-packages/click/core.py:1178`) ← `Command.get_help_option` (1193) ← `Command.get_params` (1103) ← `Command.parse_args` (1367) ← `Command.make_context` (1330)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|   +262.0% | +0.09ms |  0.1% → 0.3% | 32.7µs → 0.1ms |     1 | `Command.parse_args` (`/venv/lib/python3.13/site-packages/click/core.py:1367`) ← `Command.make_context` (1330)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |

### Improvements

Call stacks with the largest decrease in time spent in their leaf frame.

Common call stack: `format_file_contents` (`./black/__init__.py:1059`) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `pass_context.<locals>.new_func` (`/venv/lib/python3.13/site-packages/click/decorators.py:33`) ← `Context.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:861`) ← `Command.invoke` (1400) ← `Command.main` (1483) ← `Command.__call__` (1651)

| Change |    Delta |            % |            Time | Calls | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| -----: | -------: | -----------: | --------------: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| -99.5% |  -3.45ms | 15.0% → 0.1% |  3.5ms → 18.0µs |    86 | `Base.leaves` (`./blib2to3/pytree.py:210`) ← `Base.leaves` (210) ← `Base.leaves` (210) ← `Base.leaves` (210) ← `convert_one_fmt_off_pair` (`./black/comments.py:177`) ← `normalize_fmt_off` (168) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| -61.7% |  -0.06ms |  0.4% → 0.1% |  0.1ms → 38.8µs |   152 | `Node.pre_order` (`./blib2to3/pytree.py:303`) ← `get_features_used` (`./black/__init__.py:1286`) ← `detect_target_versions` (1443) ← `_format_str_once` (1215) ← `format_str` (1168)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| -92.7% |  -0.05ms | 0.2% → <0.1% |   0.1ms → 4.1µs |    10 | `Mode.__contains__` (`./black/mode.py:249`) ← `transform_line` (`./black/linegen.py:601`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `assert_stable` (1543) ← `check_stability_and_equivalence` (1042)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| -51.5% | -43.68µs |  0.4% → 0.1% |  0.1ms → 41.1µs |    24 | `LineGenerator.visit_simple_stmt` (`./black/linegen.py:295`) ← `Visitor.visit` (`./black/nodes.py:152`) ← `Visitor.visit_default` (176) ← `LineGenerator.visit_default` (`./black/linegen.py:134`) ← `LineGenerator.visit_suite` (288) ← `Visitor.visit` (`./black/nodes.py:152`) ← `LineGenerator.visit_stmt` (`./black/linegen.py:199`) ← `Visitor.visit` (`./black/nodes.py:152`) ← `Visitor.visit_default` (176) ← `LineGenerator.visit_default` (`./black/linegen.py:134`) ← `Visitor.visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168)                                                                                                                                                                                                                                                                                                                                                                     |
| -34.7% | -39.76µs |  0.5% → 0.2% |           0.1ms |     2 | `convert_one_fmt_off_pair` (`./black/comments.py:177`) ← `normalize_fmt_off` (168) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| -78.3% | -32.91µs | 0.2% → <0.1% |  42.0µs → 9.1µs |    36 | `append` (`list`) ← `Line.append` (`./black/lines.py:52`) ← `LineGenerator.visit_default` (`./black/linegen.py:134`) ← `Visitor.visit` (`./black/nodes.py:152`) ← `LineGenerator.visit_stmt` (`./black/linegen.py:199`) ← `Visitor.visit` (`./black/nodes.py:152`) ← `Visitor.visit_default` (176) ← `LineGenerator.visit_default` (`./black/linegen.py:134`) ← `LineGenerator.visit_simple_stmt` (295) ← `Visitor.visit` (`./black/nodes.py:152`) ← `Visitor.visit_default` (176) ← `LineGenerator.visit_default` (`./black/linegen.py:134`) ← `LineGenerator.visit_suite` (288) ← `Visitor.visit` (`./black/nodes.py:152`) ← `LineGenerator.visit_stmt` (`./black/linegen.py:199`) ← `Visitor.visit` (`./black/nodes.py:152`) ← `Visitor.visit_default` (176) ← `LineGenerator.visit_default` (`./black/linegen.py:134`) ← `Visitor.visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168)                          |
| -15.2% | -22.56µs |  0.6% → 0.4% |           0.1ms |   302 | `_stringify_ast` (`./black/parsing.py:182`) ← `_stringify_ast_with_new_parent` (174) ← `_stringify_ast` (182) ← `_stringify_ast_with_new_parent` (174) ← `_stringify_ast` (182) ← `join` (`str`) ← `assert_equivalent` (`./black/__init__.py:1510`) ← `check_stability_and_equivalence` (1042)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| -25.7% | -22.05µs |  0.4% → 0.2% |           0.1ms |    18 | `Line.contains_implicit_multiline_string_with_comments` (`./black/lines.py:250`) ← `transform_line` (`./black/linegen.py:601`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| -51.4% | -20.88µs |  0.2% → 0.1% | 40.6µs → 19.7µs |    94 | `Base.leaves` (`./blib2to3/pytree.py:210`) ← `Base.leaves` (210) ← `Base.leaves` (210) ← `convert_one_fmt_off_pair` (`./black/comments.py:177`) ← `normalize_fmt_off` (168) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| -36.4% | -15.99µs |  0.2% → 0.1% | 43.9µs → 27.9µs |    96 | `Node.pre_order` (`./blib2to3/pytree.py:303`) ← `Node.pre_order` (303) ← `Node.pre_order` (303) ← `Node.pre_order` (303) ← `Node.pre_order` (303) ← `get_features_used` (`./black/__init__.py:1286`) ← `detect_target_versions` (1443) ← `_format_str_once` (1215) ← `format_str` (1168)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| -37.2% | -14.68µs |  0.2% → 0.1% | 39.4µs → 24.7µs |   124 | `Node.pre_order` (`./blib2to3/pytree.py:303`) ← `Node.pre_order` (303) ← `Node.pre_order` (303) ← `Node.pre_order` (303) ← `get_features_used` (`./black/__init__.py:1286`) ← `detect_target_versions` (1443) ← `_format_str_once` (1215) ← `format_str` (1168)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| -12.4% | -13.42µs |  0.5% → 0.3% |           0.1ms |   242 | `_stringify_ast` (`./black/parsing.py:182`) ← `_stringify_ast_with_new_parent` (174) ← `_stringify_ast` (182) ← `_stringify_ast_with_new_parent` (174) ← `_stringify_ast` (182) ← `_stringify_ast_with_new_parent` (174) ← `_stringify_ast` (182) ← `join` (`str`) ← `assert_equivalent` (`./black/__init__.py:1510`) ← `check_stability_and_equivalence` (1042)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| -19.1% | -12.21µs |  0.3% → 0.1% |           0.1ms |   320 | `_stringify_ast` (`./black/parsing.py:182`) ← `join` (`str`) ← `assert_equivalent` (`./black/__init__.py:1510`) ← `check_stability_and_equivalence` (1042)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| -19.8% | -10.19µs |  0.2% → 0.1% |  0.1ms → 41.1µs |   242 | `_stringify_ast_with_new_parent` (`./black/parsing.py:174`) ← `_stringify_ast` (182) ← `_stringify_ast_with_new_parent` (174) ← `_stringify_ast` (182) ← `_stringify_ast_with_new_parent` (174) ← `_stringify_ast` (182) ← `join` (`str`) ← `assert_equivalent` (`./black/__init__.py:1510`) ← `check_stability_and_equivalence` (1042)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| -64.9% | -10.17µs | 0.1% → <0.1% |  15.7µs → 5.5µs |     2 | `generate_comments` (`./black/comments.py:52`) ← `LineGenerator.visit_default` (`./black/linegen.py:134`) ← `LineGenerator.visit_STRING` (413) ← `Visitor.visit` (`./black/nodes.py:152`) ← `Visitor.visit_default` (176) ← `LineGenerator.visit_default` (`./black/linegen.py:134`) ← `LineGenerator.visit_simple_stmt` (295) ← `Visitor.visit` (`./black/nodes.py:152`) ← `Visitor.visit_default` (176) ← `LineGenerator.visit_default` (`./black/linegen.py:134`) ← `Visitor.visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168)                                                                                                                                                                                                                                                                                                                                                                                |
| -31.6% | -10.14µs |         0.1% | 32.1µs → 22.0µs |    72 | `Base.leaves` (`./blib2to3/pytree.py:210`) ← `Base.leaves` (210) ← `Base.leaves` (210) ← `Base.leaves` (210) ← `Base.leaves` (210) ← `convert_one_fmt_off_pair` (`./black/comments.py:177`) ← `normalize_fmt_off` (168) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| -16.8% |  -9.01µs |  0.2% → 0.1% |  0.1ms → 44.7µs |    36 | `normalize_trailing_prefix` (`./black/comments.py:127`) ← `generate_comments` (52) ← `LineGenerator.visit_default` (`./black/linegen.py:134`) ← `Visitor.visit` (`./black/nodes.py:152`) ← `LineGenerator.visit_stmt` (`./black/linegen.py:199`) ← `Visitor.visit` (`./black/nodes.py:152`) ← `Visitor.visit_default` (176) ← `LineGenerator.visit_default` (`./black/linegen.py:134`) ← `LineGenerator.visit_simple_stmt` (295) ← `Visitor.visit` (`./black/nodes.py:152`) ← `Visitor.visit_default` (176) ← `LineGenerator.visit_default` (`./black/linegen.py:134`) ← `LineGenerator.visit_suite` (288) ← `Visitor.visit` (`./black/nodes.py:152`) ← `LineGenerator.visit_stmt` (`./black/linegen.py:199`) ← `Visitor.visit` (`./black/nodes.py:152`) ← `Visitor.visit_default` (176) ← `LineGenerator.visit_default` (`./black/linegen.py:134`) ← `Visitor.visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) |
| -16.8% |  -8.67µs |  0.2% → 0.1% |  0.1ms → 43.0µs |   314 | `_stringify_ast_with_new_parent` (`./black/parsing.py:174`) ← `_stringify_ast` (182) ← `join` (`str`) ← `assert_equivalent` (`./black/__init__.py:1510`) ← `check_stability_and_equivalence` (1042)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  -9.1% |  -8.48µs |  0.4% → 0.2% |           0.1ms |   221 | `readline` (`_io.StringIO`) ← `generate_tokens` (`./blib2to3/pgen2/tokenize.py:554`) ← `next` (`builtins`) ← `TokenProxy.__next__` (`./blib2to3/pgen2/driver.py:80`) ← `Driver.parse_tokens` (114) ← `Driver.parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| -29.6% |  -8.21µs |         0.1% | 27.7µs → 19.5µs |     2 | `_parse_single_version` (`./black/parsing.py:125`) ← `parse_ast` (137) ← `assert_equivalent` (`./black/__init__.py:1510`) ← `check_stability_and_equivalence` (1042)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
