# Execution time profile

Spent 34.8ms over 34,955 calls (1.0µs per call).

| Category         |     % |   Time |  Calls |
| ---------------- | ----: | -----: | -----: |
| Ours             | 48.5% | 16.9ms | 17,711 |
| Native           | 27.9% |  9.7ms | 13,205 |
| Standard library | 12.1% |  4.2ms |  2,801 |
| Third-party      | 11.4% |  4.0ms |  1,238 |

Paths starting with `./` or `../` are relative to `/src/black/src/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── 34.8ms (100.0%) Command.__call__ at /venv/lib/python3.13/site-packages/click/core.py:1651
    └── 34.7ms (100.0%) Command.main at 1483
        ├── … 26.0ms (74.8%) main at ./black/__init__.py:240
        │   ├── 23.8ms (68.3%) reformat_one at 865
        │   │   ├── 17.8ms (51.2%) format_file_in_place at 922
        │   │   │   ├── 17.4ms (50.0%) format_file_contents at 1059
        │   │   │   │   ├── 11.9ms (34.1%) format_str at 1168
        │   │   │   │   │   └── 11.8ms (34.1%) _format_str_once at 1215
        │   │   │   │   │       ├── … 5.1ms (14.6%, self 1.2%) Driver.parse_tokens at ./blib2to3/pgen2/driver.py:114
        │   │   │   │   │       │   ├── 2.6ms (7.5%) Parser.addtoken at ./blib2to3/pgen2/parse.py:230
        │   │   │   │   │       │   │   └── 2.3ms (6.6%, self 2.3%, self 3.1% globally) Parser._addtoken at 278
        │   │   │   │   │       │   │       └── 1.5ms (4.3%) 3 more callees, led by (2.2%) Parser.pop at 386
        │   │   │   │   │       │   └── … 1.8ms (5.2%, self 2.1%, self 2.8% globally) generate_tokens at ./blib2to3/pgen2/tokenize.py:554
        │   │   │   │   │       │       ├── 0.6ms (1.9%, self 2.6% globally) match at re.Pattern
        │   │   │   │   │       │       └── 0.4ms (1.2%) 13 more callees, led by (0.6%) is_fstring_start at 459
        │   │   │   │   │       ├── 4.1ms (11.7%, self 0.7%) Visitor.visit at ./black/nodes.py:152
        │   │   │   │   │       │   ├── … 2.3ms (6.7%, self 0.9%, self 1.5% globally) LineGenerator.visit_default at ./black/linegen.py:134
        │   │   │   │   │       │   │   └── 2.0ms (5.9%) 6 more callees, led by (3.8%) Line.append at ./black/lines.py:52
        │   │   │   │   │       │   └── 1.5ms (4.2%) 10 more callees, led by (1.7%) LineGenerator.visit_stmt at ./black/linegen.py:199
        │   │   │   │   │       └── 2.4ms (7.0%) 15 more callees, led by (2.4%) transform_line at ./black/linegen.py:601
        │   │   │   │   └── 5.5ms (15.8%) check_stability_and_equivalence at 1042
        │   │   │   │       └── 5.5ms (15.8%) 2 more callees, led by (12.3%) assert_stable at 1543
        │   │   │   ├── 0.2ms (0.6%, self 0.5%) open at _io
        │   │   │   └── 0.1ms (0.2%) decode_bytes at 1269
        │   │   ├── … 2.5ms (7.1%, self 7.1%) Mode.get_cache_key at ./black/mode.py:263
        │   │   ├── … 2.3ms (6.7%, self 7.8% globally) write at _io.TextIOWrapper
        │   │   └── 0.8ms (2.4%) 5 more callees, led by (2.3%) Cache.write at ./black/cache.py:132
        │   └── 2.2ms (6.3%) 12 more callees, led by (4.8%) get_sources at 729
        └── 8.6ms (24.8%) Command.make_context at 1330
            └── 8.5ms (24.5%) Command.parse_args at 1367
                ├── 2.6ms (7.5%) Command.make_parser at 1227
                │   ├── 1.5ms (4.4%) Command.get_params at 1103
                │   │   ├── 1.2ms (3.5%) Command.get_help_option at 1193
                │   │   │   ├── … 0.6ms (1.8%) convert_type at /venv/lib/python3.13/site-packages/click/types.py:1356
                │   │   │   │   └── 0.6ms (1.8%, self 1.2%, self 2.6% globally) isinstance at builtins
                │   │   │   │       └── … 0.1ms (0.4%) _abc_subclasscheck at _abc
                │   │   │   └── 0.4ms (1.2%) 4 more callees, led by (1.1%) help_option at /venv/lib/python3.13/site-packages/click/decorators.py:601
                │   │   └── 0.2ms (0.7%) 4 more callees, led by (0.6%) Counter.__init__ at /usr/local/lib/python3.13/collections/__init__.py:602
                │   └── 1.0ms (2.9%) 3 more callees, led by (2.8%) Option.add_to_parser at 3325
                └── 5.8ms (16.7%) 6 more callees, led by (14.9%) Parameter.handle_parse_result at 2763
```

## Hottest functions

### Self time

Functions with the most time spent within the function body, excluding callees.

|    % |  Time | Calls | Function                        | Location                                                 |
| ---: | ----: | ----: | ------------------------------- | -------------------------------------------------------- |
| 7.8% | 2.7ms |     7 | `write`                         | `_io.TextIOWrapper`                                      |
| 7.1% | 2.5ms |     1 | `Mode.get_cache_key`            | `./black/mode.py:263`                                    |
| 3.1% | 1.1ms |   150 | `Parser._addtoken`              | `./blib2to3/pgen2/parse.py:278`                          |
| 2.8% | 1.0ms |   158 | `generate_tokens`               | `./blib2to3/pgen2/tokenize.py:554`                       |
| 2.6% | 0.9ms |   437 | `match`                         | `re.Pattern`                                             |
| 2.6% | 0.9ms | 2,031 | `isinstance`                    | `builtins`                                               |
| 2.1% | 0.7ms |    16 | `stat`                          | `posix`                                                  |
| 1.6% | 0.6ms |     3 | `Driver.parse_tokens`           | `./blib2to3/pgen2/driver.py:114`                         |
| 1.5% | 0.5ms |   300 | `LineGenerator.visit_default`   | `./black/linegen.py:134`                                 |
| 1.4% | 0.5ms | 1,464 | `_stringify_ast`                | `./black/parsing.py:182`                                 |
| 1.3% | 0.5ms |   645 | `convert`                       | `./blib2to3/pytree.py:475`                               |
| 1.3% | 0.5ms |   138 | `Line.append`                   | `./black/lines.py:52`                                    |
| 1.3% | 0.4ms |   495 | `Parser.pop`                    | `./blib2to3/pgen2/parse.py:386`                          |
| 1.3% | 0.4ms |    30 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763`  |
| 1.2% | 0.4ms | 2,200 | `append`                        | `list`                                                   |
| 1.2% | 0.4ms |    23 | `_parse`                        | `/usr/local/lib/python3.13/re/_parser.py:511`            |
| 1.1% | 0.4ms |   135 | `BracketTracker.mark`           | `./black/brackets.py:70`                                 |
| 1.0% | 0.4ms |   378 | `Visitor.visit`                 | `./black/nodes.py:152`                                   |
| 1.0% | 0.4ms |     3 | `get_features_used`             | `./black/__init__.py:1286`                               |
| 0.9% | 0.3ms |    31 | `_Option.__init__`              | `/venv/lib/python3.13/site-packages/click/parser.py:128` |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Ours

|    % |  Time | Calls | Function                      | Location                           |
| ---: | ----: | ----: | ----------------------------- | ---------------------------------- |
| 7.1% | 2.5ms |     1 | `Mode.get_cache_key`          | `./black/mode.py:263`              |
| 3.1% | 1.1ms |   150 | `Parser._addtoken`            | `./blib2to3/pgen2/parse.py:278`    |
| 2.8% | 1.0ms |   158 | `generate_tokens`             | `./blib2to3/pgen2/tokenize.py:554` |
| 1.6% | 0.6ms |     3 | `Driver.parse_tokens`         | `./blib2to3/pgen2/driver.py:114`   |
| 1.5% | 0.5ms |   300 | `LineGenerator.visit_default` | `./black/linegen.py:134`           |
| 1.4% | 0.5ms | 1,464 | `_stringify_ast`              | `./black/parsing.py:182`           |
| 1.3% | 0.5ms |   645 | `convert`                     | `./blib2to3/pytree.py:475`         |
| 1.3% | 0.5ms |   138 | `Line.append`                 | `./black/lines.py:52`              |
| 1.3% | 0.4ms |   495 | `Parser.pop`                  | `./blib2to3/pgen2/parse.py:386`    |
| 1.1% | 0.4ms |   135 | `BracketTracker.mark`         | `./black/brackets.py:70`           |
| 1.0% | 0.4ms |   378 | `Visitor.visit`               | `./black/nodes.py:152`             |
| 1.0% | 0.4ms |     3 | `get_features_used`           | `./black/__init__.py:1286`         |
| 0.9% | 0.3ms |    60 | `transform_line`              | `./black/linegen.py:601`           |
| 0.8% | 0.3ms |   492 | `Parser.push`                 | `./blib2to3/pgen2/parse.py:374`    |
| 0.8% | 0.3ms |   300 | `Visitor.visit_default`       | `./black/nodes.py:176`             |
| 0.7% | 0.3ms | 1,077 | `Node.pre_order`              | `./blib2to3/pytree.py:303`         |
| 0.7% | 0.3ms |   180 | `generate_comments`           | `./black/comments.py:52`           |
| 0.7% | 0.2ms |    90 | `Line.__str__`                | `./black/lines.py:479`             |
| 0.7% | 0.2ms |   651 | `Base.changed`                | `./blib2to3/pytree.py:160`         |
| 0.6% | 0.2ms |   180 | `normalize_trailing_prefix`   | `./black/comments.py:127`          |

##### Native

|    % |  Time | Calls | Function             | Location            |
| ---: | ----: | ----: | -------------------- | ------------------- |
| 7.8% | 2.7ms |     7 | `write`              | `_io.TextIOWrapper` |
| 2.6% | 0.9ms |   437 | `match`              | `re.Pattern`        |
| 2.6% | 0.9ms | 2,031 | `isinstance`         | `builtins`          |
| 2.1% | 0.7ms |    16 | `stat`               | `posix`             |
| 1.2% | 0.4ms | 2,200 | `append`             | `list`              |
| 0.9% | 0.3ms | 1,955 | `len`                | `builtins`          |
| 0.7% | 0.3ms |    42 | `_abc_subclasscheck` | `_abc`              |
| 0.7% | 0.2ms |     4 | `open`               | `_io`               |
| 0.6% | 0.2ms |   585 | `getattr`            | `builtins`          |
| 0.5% | 0.2ms |     3 | `mkdir`              | `posix`             |
| 0.5% | 0.2ms |     2 | `compile`            | `builtins`          |
| 0.5% | 0.2ms |   315 | `next`               | `builtins`          |
| 0.4% | 0.1ms |   391 | `get`                | `dict`              |
| 0.4% | 0.1ms |   297 | `__new__`            | `type`              |
| 0.3% | 0.1ms |   332 | `readline`           | `_io.StringIO`      |
| 0.3% | 0.1ms |   602 | `pop`                | `list`              |
| 0.3% | 0.1ms |    53 | `join`               | `str`               |
| 0.3% | 0.1ms |     4 | `_count_elements`    | `_collections`      |
| 0.3% | 0.1ms |     9 | `lstat`              | `posix`             |
| 0.3% | 0.1ms |   588 | `id`                 | `builtins`          |

##### Standard library

|    % |  Time | Calls | Function                                | Location                                             |
| ---: | ----: | ----: | --------------------------------------- | ---------------------------------------------------- |
| 1.2% | 0.4ms |    23 | `_parse`                                | `/usr/local/lib/python3.13/re/_parser.py:511`        |
| 0.9% | 0.3ms |    26 | `_compile`                              | `/usr/local/lib/python3.13/re/_compiler.py:37`       |
| 0.5% | 0.2ms |   348 | `SubPattern.__getitem__`                | `/usr/local/lib/python3.13/re/_parser.py:167`        |
| 0.4% | 0.1ms |    45 | `PurePath.__str__`                      | `/usr/local/lib/python3.13/pathlib/_local.py:227`    |
| 0.3% | 0.1ms |     4 | `_parse_sub`                            | `/usr/local/lib/python3.13/re/_parser.py:451`        |
| 0.3% | 0.1ms |    28 | `SubPattern.getwidth`                   | `/usr/local/lib/python3.13/re/_parser.py:177`        |
| 0.3% | 0.1ms |    19 | `PurePath._parse_path`                  | `/usr/local/lib/python3.13/pathlib/_local.py:257`    |
| 0.3% | 0.1ms |    32 | `PurePath.__init__`                     | `/usr/local/lib/python3.13/pathlib/_local.py:117`    |
| 0.3% | 0.1ms |    32 | `_GeneratorContextManagerBase.__init__` | `/usr/local/lib/python3.13/contextlib.py:108`        |
| 0.2% | 0.1ms |    31 | `PurePath.drive`                        | `/usr/local/lib/python3.13/pathlib/_local.py:289`    |
| 0.2% | 0.1ms |    32 | `Path.__init__`                         | `/usr/local/lib/python3.13/pathlib/_local.py:498`    |
| 0.2% | 0.1ms |    13 | `join`                                  | `<frozen posixpath>:72`                              |
| 0.2% | 0.1ms |    28 | `PurePathBase.with_segments`            | `/usr/local/lib/python3.13/pathlib/_abc.py:130`      |
| 0.2% | 0.1ms |     4 | `realpath`                              | `<frozen posixpath>:388`                             |
| 0.2% | 0.1ms |   252 | `Enum.__hash__`                         | `/usr/local/lib/python3.13/enum.py:1314`             |
| 0.2% | 0.1ms |   153 | `Tokenizer.get`                         | `/usr/local/lib/python3.13/re/_parser.py:260`        |
| 0.2% | 0.1ms |    32 | `contextmanager.<locals>.helper`        | `/usr/local/lib/python3.13/contextlib.py:303`        |
| 0.2% | 0.1ms |   153 | `Logger.debug`                          | `/usr/local/lib/python3.13/logging/__init__.py:1503` |
| 0.2% | 0.1ms |    32 | `_GeneratorContextManager.__exit__`     | `/usr/local/lib/python3.13/contextlib.py:145`        |
| 0.2% | 0.1ms |   155 | `SubPattern.append`                     | `/usr/local/lib/python3.13/re/_parser.py:175`        |

##### Third-party

|    % |   Time | Calls | Function                                       | Location                                                 |
| ---: | -----: | ----: | ---------------------------------------------- | -------------------------------------------------------- |
| 1.3% |  0.4ms |    30 | `Parameter.handle_parse_result`                | `/venv/lib/python3.13/site-packages/click/core.py:2763`  |
| 0.9% |  0.3ms |    31 | `_Option.__init__`                             | `/venv/lib/python3.13/site-packages/click/parser.py:128` |
| 0.8% |  0.3ms |    31 | `_OptionParser.add_option`                     | `/venv/lib/python3.13/site-packages/click/parser.py:265` |
| 0.7% |  0.2ms |    29 | `Option.consume_value`                         | `/venv/lib/python3.13/site-packages/click/core.py:3627`  |
| 0.5% |  0.2ms |    30 | `Parameter.consume_value`                      | `/venv/lib/python3.13/site-packages/click/core.py:2518`  |
| 0.5% |  0.2ms |    30 | `Parameter.process_value`                      | `/venv/lib/python3.13/site-packages/click/core.py:2640`  |
| 0.4% |  0.1ms |     2 | `Command.get_help_option_names`                | `/venv/lib/python3.13/site-packages/click/core.py:1178`  |
| 0.4% |  0.1ms |    29 | `Option.add_to_parser`                         | `/venv/lib/python3.13/site-packages/click/core.py:3325`  |
| 0.4% |  0.1ms |     2 | `Command.get_params`                           | `/venv/lib/python3.13/site-packages/click/core.py:1103`  |
| 0.3% |  0.1ms |     1 | `Command.parse_args`                           | `/venv/lib/python3.13/site-packages/click/core.py:1367`  |
| 0.3% |  0.1ms |    29 | `Option.get_default`                           | `/venv/lib/python3.13/site-packages/click/core.py:3222`  |
| 0.3% |  0.1ms |    43 | `_split_opt`                                   | `/venv/lib/python3.13/site-packages/click/parser.py:111` |
| 0.2% |  0.1ms |    29 | `Option.process_value`                         | `/venv/lib/python3.13/site-packages/click/core.py:3683`  |
| 0.2% |  0.1ms |    30 | `iter_params_for_processing.<locals>.sort_key` | `/venv/lib/python3.13/site-packages/click/core.py:163`   |
| 0.2% |  0.1ms |    29 | `Option.resolve_envvar_value`                  | `/venv/lib/python3.13/site-packages/click/core.py:3555`  |
| 0.2% |  0.1ms |    21 | `Parameter.type_cast_value`                    | `/venv/lib/python3.13/site-packages/click/core.py:2566`  |
| 0.2% |  0.1ms |     1 | `Command.make_parser`                          | `/venv/lib/python3.13/site-packages/click/core.py:1227`  |
| 0.2% |  0.1ms |    47 | `Option.is_bool_flag`                          | `/venv/lib/python3.13/site-packages/click/core.py:3060`  |
| 0.1% |  0.1ms |    29 | `Parameter.get_default`                        | `/venv/lib/python3.13/site-packages/click/core.py:2482`  |
| 0.1% | 49.5µs |    17 | `Parameter.type_cast_value.<locals>.convert`   | `/venv/lib/python3.13/site-packages/click/core.py:2591`  |

#### Callers

Callers with the largest contribution to each function's self time. Inlining can make caller attribution imprecise.

##### `write` (`_io.TextIOWrapper`)

|     % |  Time | Calls | Caller                 | Location                                                  |
| ----: | ----: | ----: | ---------------------- | --------------------------------------------------------- |
| 99.9% | 2.7ms |     4 | `echo`                 | `/venv/lib/python3.13/site-packages/click/utils.py:240`   |
|  0.1% | 1.9µs |     2 | `_is_binary_writer`    | `/venv/lib/python3.13/site-packages/click/_compat.py:163` |
| <0.1% | 0.8µs |     1 | `format_file_in_place` | `./black/__init__.py:922`                                 |

##### `Mode.get_cache_key` (`./black/mode.py:263`)

|      % |  Time | Calls | Caller           | Location              |
| -----: | ----: | ----: | ---------------- | --------------------- |
| 100.0% | 2.5ms |     1 | `get_cache_file` | `./black/cache.py:50` |

##### `Parser._addtoken` (`./blib2to3/pgen2/parse.py:278`)

|      % |  Time | Calls | Caller            | Location                        |
| -----: | ----: | ----: | ----------------- | ------------------------------- |
| 100.0% | 1.1ms |   150 | `Parser.addtoken` | `./blib2to3/pgen2/parse.py:230` |

##### `generate_tokens` (`./blib2to3/pgen2/tokenize.py:554`)

|     % |  Time | Calls | Caller          | Location                |
| ----: | ----: | ----: | --------------- | ----------------------- |
| 99.2% | 1.0ms |   155 | `next`          | `builtins`              |
|  0.8% | 7.8µs |     3 | `lib2to3_parse` | `./black/parsing.py:55` |

##### `match` (`re.Pattern`)

|     % |  Time | Calls | Caller                                 | Location                                    |
| ----: | ----: | ----: | -------------------------------------- | ------------------------------------------- |
| 99.2% | 0.9ms |   432 | `generate_tokens`                      | `./blib2to3/pgen2/tokenize.py:554`          |
|  0.4% | 3.6µs |     3 | `normalize_string_prefix`              | `./black/strings.py:143`                    |
|  0.3% | 2.5µs |     1 | `detect_encoding.<locals>.find_cookie` | `/usr/local/lib/python3.13/tokenize.py:388` |
|  0.1% | 0.9µs |     1 | `detect_encoding`                      | `/usr/local/lib/python3.13/tokenize.py:358` |

##### `isinstance` (`builtins`)

|     % |  Time | Calls | Caller                   | Location                                                 |
| ----: | ----: | ----: | ------------------------ | -------------------------------------------------------- |
| 48.9% | 0.4ms |     2 | `convert_type`           | `/venv/lib/python3.13/site-packages/click/types.py:1356` |
|  8.3% | 0.1ms |   508 | `_stringify_ast`         | `./black/parsing.py:182`                                 |
|  7.2% | 0.1ms |     1 | `normalize_encoding`     | `/usr/local/lib/python3.13/encodings/__init__.py:44`     |
|  6.4% | 0.1ms |   348 | `SubPattern.__getitem__` | `/usr/local/lib/python3.13/re/_parser.py:167`            |
|  6.4% | 0.1ms |   243 | `Visitor.visit_default`  | `./black/nodes.py:176`                                   |

##### `stat` (`posix`)

|     % |   Time | Calls | Caller         | Location                                                 |
| ----: | -----: | ----: | -------------- | -------------------------------------------------------- |
| 90.8% |  0.7ms |    14 | `Path.stat`    | `/usr/local/lib/python3.13/pathlib/_local.py:510`        |
|  5.1% | 36.7µs |     1 | `exists`       | `<frozen genericpath>:16`                                |
|  4.1% | 30.0µs |     1 | `Path.convert` | `/venv/lib/python3.13/site-packages/click/types.py:1161` |

##### `Driver.parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

|      % |  Time | Calls | Caller                | Location                         |
| -----: | ----: | ----: | --------------------- | -------------------------------- |
| 100.0% | 0.6ms |     3 | `Driver.parse_string` | `./blib2to3/pgen2/driver.py:198` |

##### `LineGenerator.visit_default` (`./black/linegen.py:134`)

|     % |   Time | Calls | Caller                            | Location                 |
| ----: | -----: | ----: | --------------------------------- | ------------------------ |
| 82.1% |  0.4ms |   219 | `Visitor.visit`                   | `./black/nodes.py:152`   |
|  5.6% | 29.2µs |    24 | `LineGenerator.visit_simple_stmt` | `./black/linegen.py:295` |
|  3.3% | 17.0µs |     3 | `LineGenerator.visit_STRING`      | `./black/linegen.py:413` |
|  2.9% | 15.2µs |     6 | `LineGenerator.visit_DEDENT`      | `./black/linegen.py:185` |
|  2.3% | 11.9µs |    33 | `LineGenerator.visit_suite`       | `./black/linegen.py:288` |

##### `_stringify_ast` (`./black/parsing.py:182`)

|     % |  Time | Calls | Caller                           | Location                 |
| ----: | ----: | ----: | -------------------------------- | ------------------------ |
| 89.2% | 0.4ms | 1,144 | `_stringify_ast_with_new_parent` | `./black/parsing.py:174` |
| 10.8% | 0.1ms |   320 | `join`                           | `str`                    |

##### `convert` (`./blib2to3/pytree.py:475`)

|     % |  Time | Calls | Caller         | Location                        |
| ----: | ----: | ----: | -------------- | ------------------------------- |
| 50.9% | 0.2ms |   150 | `Parser.shift` | `./blib2to3/pgen2/parse.py:361` |
| 49.1% | 0.2ms |   495 | `Parser.pop`   | `./blib2to3/pgen2/parse.py:386` |

##### `Line.append` (`./black/lines.py:52`)

|      % |  Time | Calls | Caller                        | Location                 |
| -----: | ----: | ----: | ----------------------------- | ------------------------ |
| 100.0% | 0.5ms |   138 | `LineGenerator.visit_default` | `./black/linegen.py:134` |

##### `Parser.pop` (`./blib2to3/pgen2/parse.py:386`)

|      % |  Time | Calls | Caller             | Location                        |
| -----: | ----: | ----: | ------------------ | ------------------------------- |
| 100.0% | 0.4ms |   495 | `Parser._addtoken` | `./blib2to3/pgen2/parse.py:278` |

##### `Parameter.handle_parse_result` (`/venv/lib/python3.13/site-packages/click/core.py:2763`)

|      % |  Time | Calls | Caller               | Location                                                |
| -----: | ----: | ----: | -------------------- | ------------------------------------------------------- |
| 100.0% | 0.4ms |    30 | `Command.parse_args` | `/venv/lib/python3.13/site-packages/click/core.py:1367` |

##### `append` (`list`)

|     % |   Time | Calls | Caller             | Location                                                 |
| ----: | -----: | ----: | ------------------ | -------------------------------------------------------- |
| 21.3% |  0.1ms |   399 | `_compile`         | `/usr/local/lib/python3.13/re/_compiler.py:37`           |
| 17.9% |  0.1ms |   492 | `Parser.push`      | `./blib2to3/pgen2/parse.py:374`                          |
| 15.8% |  0.1ms |   492 | `Parser.pop`       | `./blib2to3/pgen2/parse.py:386`                          |
|  6.3% | 26.7µs |    41 | `_Option.__init__` | `/venv/lib/python3.13/site-packages/click/parser.py:128` |
|  6.3% | 26.5µs |   135 | `Line.append`      | `./black/lines.py:52`                                    |

##### `_parse` (`/usr/local/lib/python3.13/re/_parser.py:511`)

|      % |  Time | Calls | Caller       | Location                                      |
| -----: | ----: | ----: | ------------ | --------------------------------------------- |
| 100.0% | 0.4ms |    23 | `_parse_sub` | `/usr/local/lib/python3.13/re/_parser.py:451` |

##### `BracketTracker.mark` (`./black/brackets.py:70`)

|      % |  Time | Calls | Caller        | Location              |
| -----: | ----: | ----: | ------------- | --------------------- |
| 100.0% | 0.4ms |   135 | `Line.append` | `./black/lines.py:52` |

##### `Visitor.visit` (`./black/nodes.py:152`)

|     % |   Time | Calls | Caller                     | Location                   |
| ----: | -----: | ----: | -------------------------- | -------------------------- |
| 62.5% |  0.2ms |   228 | `Visitor.visit_default`    | `./black/nodes.py:176`     |
| 31.0% |  0.1ms |   117 | `LineGenerator.visit_stmt` | `./black/linegen.py:199`   |
|  6.5% | 22.8µs |    33 | `_format_str_once`         | `./black/__init__.py:1215` |

##### `get_features_used` (`./black/__init__.py:1286`)

|      % |  Time | Calls | Caller                   | Location                   |
| -----: | ----: | ----: | ------------------------ | -------------------------- |
| 100.0% | 0.4ms |     3 | `detect_target_versions` | `./black/__init__.py:1443` |

##### `_Option.__init__` (`/venv/lib/python3.13/site-packages/click/parser.py:128`)

|      % |  Time | Calls | Caller                     | Location                                                 |
| -----: | ----: | ----: | -------------------------- | -------------------------------------------------------- |
| 100.0% | 0.3ms |    31 | `_OptionParser.add_option` | `/venv/lib/python3.13/site-packages/click/parser.py:265` |

##### `_compile` (`/usr/local/lib/python3.13/re/_compiler.py:37`)

|     % |   Time | Calls | Caller     | Location                                        |
| ----: | -----: | ----: | ---------- | ----------------------------------------------- |
| 95.2% |  0.3ms |    24 | `_compile` | `/usr/local/lib/python3.13/re/_compiler.py:37`  |
|  4.8% | 14.9µs |     2 | `_code`    | `/usr/local/lib/python3.13/re/_compiler.py:576` |

##### `len` (`builtins`)

|     % |   Time | Calls | Caller             | Location                                                 |
| ----: | -----: | ----: | ------------------ | -------------------------------------------------------- |
| 16.8% |  0.1ms |   495 | `convert`          | `./blib2to3/pytree.py:475`                               |
| 16.0% | 48.3µs |   337 | `generate_tokens`  | `./blib2to3/pgen2/tokenize.py:554`                       |
| 11.9% | 35.9µs |   300 | `Parser.addtoken`  | `./blib2to3/pgen2/parse.py:230`                          |
|  9.3% | 28.3µs |   320 | `_stringify_ast`   | `./black/parsing.py:182`                                 |
|  6.7% | 20.3µs |    51 | `_Option.__init__` | `/venv/lib/python3.13/site-packages/click/parser.py:128` |

##### `transform_line` (`./black/linegen.py:601`)

|      % |  Time | Calls | Caller             | Location                   |
| -----: | ----: | ----: | ------------------ | -------------------------- |
| 100.0% | 0.3ms |    60 | `_format_str_once` | `./black/__init__.py:1215` |

##### `Parser.push` (`./blib2to3/pgen2/parse.py:374`)

|      % |  Time | Calls | Caller             | Location                        |
| -----: | ----: | ----: | ------------------ | ------------------------------- |
| 100.0% | 0.3ms |   492 | `Parser._addtoken` | `./blib2to3/pgen2/parse.py:278` |

##### `Visitor.visit_default` (`./black/nodes.py:176`)

|      % |  Time | Calls | Caller                        | Location                 |
| -----: | ----: | ----: | ----------------------------- | ------------------------ |
| 100.0% | 0.3ms |   300 | `LineGenerator.visit_default` | `./black/linegen.py:134` |

##### `_OptionParser.add_option` (`/venv/lib/python3.13/site-packages/click/parser.py:265`)

|      % |  Time | Calls | Caller                 | Location                                                |
| -----: | ----: | ----: | ---------------------- | ------------------------------------------------------- |
| 100.0% | 0.3ms |    31 | `Option.add_to_parser` | `/venv/lib/python3.13/site-packages/click/core.py:3325` |

##### `Node.pre_order` (`./blib2to3/pytree.py:303`)

|     % |   Time | Calls | Caller              | Location                   |
| ----: | -----: | ----: | ------------------- | -------------------------- |
| 80.9% |  0.2ms |   849 | `Node.pre_order`    | `./blib2to3/pytree.py:303` |
| 19.1% | 49.8µs |   228 | `get_features_used` | `./black/__init__.py:1286` |

##### `_abc_subclasscheck` (`_abc`)

|      % |  Time | Calls | Caller                      | Location           |
| -----: | ----: | ----: | --------------------------- | ------------------ |
| 100.0% | 0.3ms |    42 | `ABCMeta.__subclasscheck__` | `<frozen abc>:121` |

##### `generate_comments` (`./black/comments.py:52`)

|      % |  Time | Calls | Caller                        | Location                 |
| -----: | ----: | ----: | ----------------------------- | ------------------------ |
| 100.0% | 0.3ms |   180 | `LineGenerator.visit_default` | `./black/linegen.py:134` |

##### `Option.consume_value` (`/venv/lib/python3.13/site-packages/click/core.py:3627`)

|      % |  Time | Calls | Caller                          | Location                                                |
| -----: | ----: | ----: | ------------------------------- | ------------------------------------------------------- |
| 100.0% | 0.2ms |    29 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763` |

##### `Line.__str__` (`./black/lines.py:479`)

|     % |  Time | Calls | Caller                 | Location                   |
| ----: | ----: | ----: | ---------------------- | -------------------------- |
| 52.6% | 0.1ms |    30 | `line_to_string`       | `./black/lines.py:1062`    |
| 44.7% | 0.1ms |    30 | `_format_str_once`     | `./black/__init__.py:1215` |
|  2.8% | 6.6µs |    30 | `LinesBlock.all_lines` | `./black/lines.py:527`     |

##### `Base.changed` (`./blib2to3/pytree.py:160`)

|     % |  Time | Calls | Caller              | Location                   |
| ----: | ----: | ----: | ------------------- | -------------------------- |
| 49.5% | 0.1ms |   369 | `Leaf.prefix`       | `./blib2to3/pytree.py:469` |
| 47.2% | 0.1ms |   252 | `Base.changed`      | `./blib2to3/pytree.py:160` |
|  1.8% | 4.3µs |    15 | `Node.insert_child` | `./blib2to3/pytree.py:334` |
|  0.8% | 1.9µs |     6 | `Node.append_child` | `./blib2to3/pytree.py:344` |
|  0.7% | 1.5µs |     9 | `Base.remove`       | `./blib2to3/pytree.py:167` |

##### `open` (`_io`)

|     % |   Time | Calls | Caller                 | Location                                          |
| ----: | -----: | ----: | ---------------------- | ------------------------------------------------- |
| 84.0% |  0.2ms |     2 | `format_file_in_place` | `./black/__init__.py:922`                         |
|  8.5% | 19.4µs |     1 | `Path.open`            | `/usr/local/lib/python3.13/pathlib/_local.py:529` |
|  7.5% | 17.0µs |     1 | `NamedTemporaryFile`   | `/usr/local/lib/python3.13/tempfile.py:592`       |

##### `normalize_trailing_prefix` (`./black/comments.py:127`)

|      % |  Time | Calls | Caller              | Location                 |
| -----: | ----: | ----: | ------------------- | ------------------------ |
| 100.0% | 0.2ms |   180 | `generate_comments` | `./black/comments.py:52` |

##### `getattr` (`builtins`)

|     % |   Time | Calls | Caller                                  | Location                                       |
| ----: | -----: | ----: | --------------------------------------- | ---------------------------------------------- |
| 57.1% |  0.1ms |   264 | `Visitor.visit`                         | `./black/nodes.py:152`                         |
| 17.7% | 34.9µs |   142 | `type_repr`                             | `./blib2to3/pytree.py:29`                      |
|  8.2% | 16.2µs |    32 | `_GeneratorContextManagerBase.__init__` | `/usr/local/lib/python3.13/contextlib.py:108`  |
|  7.6% | 15.1µs |   120 | `_stringify_ast`                        | `./black/parsing.py:182`                       |
|  3.8% |  7.6µs |    10 | `_ignore_error`                         | `/usr/local/lib/python3.13/pathlib/_abc.py:38` |

##### `Parameter.consume_value` (`/venv/lib/python3.13/site-packages/click/core.py:2518`)

|     % |  Time | Calls | Caller                          | Location                                                |
| ----: | ----: | ----: | ------------------------------- | ------------------------------------------------------- |
| 98.0% | 0.2ms |    29 | `Option.consume_value`          | `/venv/lib/python3.13/site-packages/click/core.py:3627` |
|  2.0% | 3.8µs |     1 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763` |

##### `mkdir` (`posix`)

|      % |  Time | Calls | Caller       | Location                                          |
| -----: | ----: | ----: | ------------ | ------------------------------------------------- |
| 100.0% | 0.2ms |     3 | `Path.mkdir` | `/usr/local/lib/python3.13/pathlib/_local.py:717` |

##### `compile` (`builtins`)

|      % |  Time | Calls | Caller  | Location                              |
| -----: | ----: | ----: | ------- | ------------------------------------- |
| 100.0% | 0.2ms |     2 | `parse` | `/usr/local/lib/python3.13/ast.py:30` |

##### `next` (`builtins`)

|     % |   Time | Calls | Caller                               | Location                                      |
| ----: | -----: | ----: | ------------------------------------ | --------------------------------------------- |
| 49.1% |  0.1ms |   155 | `TokenProxy.__next__`                | `./blib2to3/pgen2/driver.py:80`               |
| 23.0% | 40.5µs |    31 | `_GeneratorContextManager.__exit__`  | `/usr/local/lib/python3.13/contextlib.py:145` |
| 14.2% | 24.9µs |    32 | `_GeneratorContextManager.__enter__` | `/usr/local/lib/python3.13/contextlib.py:136` |
|  7.5% | 13.2µs |    30 | `_hugging_power_ops_line_to_string`  | `./black/linegen.py:590`                      |
|  3.1% |  5.5µs |    60 | `Line.__str__`                       | `./black/lines.py:479`                        |

##### `Parameter.process_value` (`/venv/lib/python3.13/site-packages/click/core.py:2640`)

|     % |  Time | Calls | Caller                          | Location                                                |
| ----: | ----: | ----: | ------------------------------- | ------------------------------------------------------- |
| 96.5% | 0.2ms |    29 | `Option.process_value`          | `/venv/lib/python3.13/site-packages/click/core.py:3683` |
|  3.5% | 6.0µs |     1 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763` |

##### `SubPattern.__getitem__` (`/usr/local/lib/python3.13/re/_parser.py:167`)

|     % |   Time | Calls | Caller       | Location                                        |
| ----: | -----: | ----: | ------------ | ----------------------------------------------- |
| 54.5% |  0.1ms |   173 | `_compile`   | `/usr/local/lib/python3.13/re/_compiler.py:37`  |
| 32.4% |  0.1ms |   156 | `_parse`     | `/usr/local/lib/python3.13/re/_parser.py:511`   |
| 12.1% | 19.7µs |    18 | `_parse_sub` | `/usr/local/lib/python3.13/re/_parser.py:451`   |
|  1.0% |  1.6µs |     1 | `_simple`    | `/usr/local/lib/python3.13/re/_compiler.py:401` |

##### `Command.get_help_option_names` (`/venv/lib/python3.13/site-packages/click/core.py:1178`)

|      % |  Time | Calls | Caller                    | Location                                                |
| -----: | ----: | ----: | ------------------------- | ------------------------------------------------------- |
| 100.0% | 0.1ms |     2 | `Command.get_help_option` | `/venv/lib/python3.13/site-packages/click/core.py:1193` |

##### `PurePath.__str__` (`/usr/local/lib/python3.13/pathlib/_local.py:227`)

|     % |   Time | Calls | Caller                   | Location                                          |
| ----: | -----: | ----: | ------------------------ | ------------------------------------------------- |
| 72.8% |  0.1ms |    25 | `PurePath.__fspath__`    | `/usr/local/lib/python3.13/pathlib/_local.py:166` |
| 12.1% | 15.5µs |    13 | `PurePath._str_normcase` | `/usr/local/lib/python3.13/pathlib/_local.py:174` |
|  9.6% | 12.2µs |     1 | `Cache.is_changed`       | `./black/cache.py:101`                            |
|  5.3% |  6.8µs |     2 | `Cache.write`            | `./black/cache.py:132`                            |
|  0.1% |  0.1µs |     2 | `reformat_one`           | `./black/__init__.py:865`                         |

##### `Option.add_to_parser` (`/venv/lib/python3.13/site-packages/click/core.py:3325`)

|      % |  Time | Calls | Caller                | Location                                                |
| -----: | ----: | ----: | --------------------- | ------------------------------------------------------- |
| 100.0% | 0.1ms |    29 | `Command.make_parser` | `/venv/lib/python3.13/site-packages/click/core.py:1227` |

##### `Command.get_params` (`/venv/lib/python3.13/site-packages/click/core.py:1103`)

|     % |   Time | Calls | Caller                | Location                                                |
| ----: | -----: | ----: | --------------------- | ------------------------------------------------------- |
| 67.8% |  0.1ms |     1 | `Command.make_parser` | `/venv/lib/python3.13/site-packages/click/core.py:1227` |
| 32.2% | 39.8µs |     1 | `Command.parse_args`  | `/venv/lib/python3.13/site-packages/click/core.py:1367` |

##### `get` (`dict`)

|     % |   Time | Calls | Caller                          | Location                                                |
| ----: | -----: | ----: | ------------------------------- | ------------------------------------------------------- |
| 27.9% | 34.3µs |   120 | `Parser.classify`               | `./blib2to3/pgen2/parse.py:324`                         |
| 18.4% | 22.7µs |    60 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763` |
| 18.3% | 22.5µs |   105 | `BracketTracker.get_open_lsqb`  | `./black/brackets.py:213`                               |
|  9.3% | 11.4µs |    30 | `Parameter.consume_value`       | `/venv/lib/python3.13/site-packages/click/core.py:2518` |
|  8.8% | 10.8µs |    30 | `Context.get_parameter_source`  | `/venv/lib/python3.13/site-packages/click/core.py:941`  |

##### `__new__` (`type`)

|     % |   Time | Calls | Caller         | Location                                          |
| ----: | -----: | ----: | -------------- | ------------------------------------------------- |
| 84.0% |  0.1ms |   264 | `Base.__new__` | `./blib2to3/pytree.py:70`                         |
| 15.5% | 18.9µs |    32 | `Path.__new__` | `/usr/local/lib/python3.13/pathlib/_local.py:505` |
|  0.5% |  0.7µs |     1 | `<lambda>`     | `<string>:1`                                      |

##### `_parse_sub` (`/usr/local/lib/python3.13/re/_parser.py:451`)

|     % |   Time | Calls | Caller   | Location                                      |
| ----: | -----: | ----: | -------- | --------------------------------------------- |
| 65.2% |  0.1ms |     2 | `_parse` | `/usr/local/lib/python3.13/re/_parser.py:511` |
| 34.8% | 41.8µs |     2 | `parse`  | `/usr/local/lib/python3.13/re/_parser.py:970` |

##### `SubPattern.getwidth` (`/usr/local/lib/python3.13/re/_parser.py:177`)

|     % |   Time | Calls | Caller                | Location                                        |
| ----: | -----: | ----: | --------------------- | ----------------------------------------------- |
| 66.6% |  0.1ms |    24 | `SubPattern.getwidth` | `/usr/local/lib/python3.13/re/_parser.py:177`   |
| 29.5% | 35.3µs |     2 | `State.closegroup`    | `/usr/local/lib/python3.13/re/_parser.py:97`    |
|  4.0% |  4.8µs |     2 | `_compile_info`       | `/usr/local/lib/python3.13/re/_compiler.py:514` |

##### `Command.parse_args` (`/venv/lib/python3.13/site-packages/click/core.py:1367`)

|      % |  Time | Calls | Caller                 | Location                                                |
| -----: | ----: | ----: | ---------------------- | ------------------------------------------------------- |
| 100.0% | 0.1ms |     1 | `Command.make_context` | `/venv/lib/python3.13/site-packages/click/core.py:1330` |

##### `readline` (`_io.StringIO`)

|      % |  Time | Calls | Caller            | Location                           |
| -----: | ----: | ----: | ----------------- | ---------------------------------- |
| 100.0% | 0.1ms |   332 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:554` |

##### `pop` (`list`)

|     % |   Time | Calls | Caller                           | Location                                                 |
| ----: | -----: | ----: | -------------------------------- | -------------------------------------------------------- |
| 66.9% |  0.1ms |   495 | `Parser.pop`                     | `./blib2to3/pgen2/parse.py:386`                          |
| 12.2% | 13.1µs |    68 | `_stringify_ast_with_new_parent` | `./black/parsing.py:174`                                 |
| 10.1% | 10.9µs |    12 | `pop_context`                    | `/venv/lib/python3.13/site-packages/click/globals.py:49` |
|  4.7% |  5.1µs |    13 | `realpath`                       | `<frozen posixpath>:388`                                 |
|  2.4% |  2.6µs |     6 | `generate_tokens`                | `./blib2to3/pgen2/tokenize.py:554`                       |

##### `Option.get_default` (`/venv/lib/python3.13/site-packages/click/core.py:3222`)

|      % |  Time | Calls | Caller                    | Location                                                |
| -----: | ----: | ----: | ------------------------- | ------------------------------------------------------- |
| 100.0% | 0.1ms |    29 | `Parameter.consume_value` | `/venv/lib/python3.13/site-packages/click/core.py:2518` |

##### `PurePath._parse_path` (`/usr/local/lib/python3.13/pathlib/_local.py:257`)

|     % |  Time | Calls | Caller            | Location                                          |
| ----: | ----: | ----: | ----------------- | ------------------------------------------------- |
| 97.0% | 0.1ms |    17 | `PurePath.drive`  | `/usr/local/lib/python3.13/pathlib/_local.py:289` |
|  1.9% | 1.9µs |     1 | `Path.expanduser` | `/usr/local/lib/python3.13/pathlib/_local.py:800` |
|  1.2% | 1.2µs |     1 | `PurePath.root`   | `/usr/local/lib/python3.13/pathlib/_local.py:298` |

##### `join` (`str`)

|     % |   Time | Calls | Caller                             | Location                                          |
| ----: | -----: | ----: | ---------------------------------- | ------------------------------------------------- |
| 60.2% |  0.1ms |     2 | `assert_equivalent`                | `./black/__init__.py:1510`                        |
| 20.4% | 20.5µs |    29 | `PurePath._format_parsed_parts`    | `/usr/local/lib/python3.13/pathlib/_local.py:237` |
|  5.6% |  5.6µs |     3 | `_format_str_once`                 | `./black/__init__.py:1215`                        |
|  4.6% |  4.6µs |     3 | `Mode.get_cache_key`               | `./black/mode.py:263`                             |
|  2.8% |  2.8µs |     6 | `Driver._partially_consume_prefix` | `./blib2to3/pgen2/driver.py:205`                  |

##### `_count_elements` (`_collections`)

|      % |  Time | Calls | Caller           | Location                                                |
| -----: | ----: | ----: | ---------------- | ------------------------------------------------------- |
| 100.0% | 0.1ms |     4 | `Counter.update` | `/usr/local/lib/python3.13/collections/__init__.py:676` |

##### `lstat` (`posix`)

|      % |  Time | Calls | Caller     | Location                 |
| -----: | ----: | ----: | ---------- | ------------------------ |
| 100.0% | 0.1ms |     9 | `realpath` | `<frozen posixpath>:388` |

##### `PurePath.__init__` (`/usr/local/lib/python3.13/pathlib/_local.py:117`)

|      % |  Time | Calls | Caller          | Location                                          |
| -----: | ----: | ----: | --------------- | ------------------------------------------------- |
| 100.0% | 0.1ms |    32 | `Path.__init__` | `/usr/local/lib/python3.13/pathlib/_local.py:498` |

##### `id` (`builtins`)

|     % |   Time | Calls | Caller                                      | Location                   |
| ----: | -----: | ----: | ------------------------------------------- | -------------------------- |
| 62.2% |  0.1ms |   420 | `Node.update_sibling_maps`                  | `./blib2to3/pytree.py:358` |
| 24.2% | 22.7µs |   105 | `Base.prev_sibling`                         | `./blib2to3/pytree.py:196` |
|  9.5% |  8.9µs |    42 | `Line.contains_uncollapsable_type_comments` | `./black/lines.py:265`     |
|  2.2% |  2.1µs |    15 | `Base.next_sibling`                         | `./blib2to3/pytree.py:182` |
|  1.4% |  1.3µs |     3 | `Line.contains_unsplittable_type_ignore`    | `./black/lines.py:301`     |

##### `_GeneratorContextManagerBase.__init__` (`/usr/local/lib/python3.13/contextlib.py:108`)

|      % |  Time | Calls | Caller                           | Location                                      |
| -----: | ----: | ----: | -------------------------------- | --------------------------------------------- |
| 100.0% | 0.1ms |    32 | `contextmanager.<locals>.helper` | `/usr/local/lib/python3.13/contextlib.py:303` |

##### `_split_opt` (`/venv/lib/python3.13/site-packages/click/parser.py:111`)

|     % |  Time | Calls | Caller                | Location                                                 |
| ----: | ----: | ----: | --------------------- | -------------------------------------------------------- |
| 97.5% | 0.1ms |    41 | `_Option.__init__`    | `/venv/lib/python3.13/site-packages/click/parser.py:128` |
|  2.5% | 2.2µs |     2 | `Option._parse_decls` | `/venv/lib/python3.13/site-packages/click/core.py:3264`  |

##### `Option.process_value` (`/venv/lib/python3.13/site-packages/click/core.py:3683`)

|      % |  Time | Calls | Caller                          | Location                                                |
| -----: | ----: | ----: | ------------------------------- | ------------------------------------------------------- |
| 100.0% | 0.1ms |    29 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763` |

##### `PurePath.drive` (`/usr/local/lib/python3.13/pathlib/_local.py:289`)

|     % |  Time | Calls | Caller                  | Location                                          |
| ----: | ----: | ----: | ----------------------- | ------------------------------------------------- |
| 80.8% | 0.1ms |    16 | `PurePath.__str__`      | `/usr/local/lib/python3.13/pathlib/_local.py:227` |
| 10.0% | 8.4µs |     6 | `_PathParents.__init__` | `/usr/local/lib/python3.13/pathlib/_local.py:35`  |
|  6.0% | 5.0µs |     1 | `Path.expanduser`       | `/usr/local/lib/python3.13/pathlib/_local.py:800` |
|  2.1% | 1.7µs |     1 | `Path.absolute`         | `/usr/local/lib/python3.13/pathlib/_local.py:634` |
|  0.7% | 0.6µs |     4 | `PurePath.parts`        | `/usr/local/lib/python3.13/pathlib/_local.py:320` |

##### `Path.__init__` (`/usr/local/lib/python3.13/pathlib/_local.py:498`)

|     % |  Time | Calls | Caller                       | Location                                        |
| ----: | ----: | ----: | ---------------------------- | ----------------------------------------------- |
| 82.0% | 0.1ms |    28 | `PurePathBase.with_segments` | `/usr/local/lib/python3.13/pathlib/_abc.py:130` |
| 11.6% | 9.2µs |     1 | `PathBase.cwd`               | `/usr/local/lib/python3.13/pathlib/_abc.py:739` |
|  3.1% | 2.5µs |     1 | `find_project_root`          | `./black/files.py:53`                           |
|  2.2% | 1.7µs |     1 | `find_user_pyproject_toml`   | `./black/files.py:227`                          |
|  1.2% | 0.9µs |     1 | `get_sources`                | `./black/__init__.py:729`                       |

##### `iter_params_for_processing.<locals>.sort_key` (`/venv/lib/python3.13/site-packages/click/core.py:163`)

|      % |  Time | Calls | Caller   | Location   |
| -----: | ----: | ----: | -------- | ---------- |
| 100.0% | 0.1ms |    30 | `sorted` | `builtins` |

##### `join` (`<frozen posixpath>:72`)

|     % |   Time | Calls | Caller               | Location                                          |
| ----: | -----: | ----: | -------------------- | ------------------------------------------------- |
| 84.4% |  0.1ms |    11 | `PurePath._raw_path` | `/usr/local/lib/python3.13/pathlib/_local.py:277` |
| 13.4% | 10.4µs |     1 | `find`               | `/usr/local/lib/python3.13/gettext.py:491`        |
|  2.2% |  1.7µs |     1 | `_mkstemp_inner`     | `/usr/local/lib/python3.13/tempfile.py:243`       |

##### `PurePathBase.with_segments` (`/usr/local/lib/python3.13/pathlib/_abc.py:130`)

|     % |   Time | Calls | Caller                         | Location                                          |
| ----: | -----: | ----: | ------------------------------ | ------------------------------------------------- |
| 45.4% | 34.0µs |    10 | `PurePath.__truediv__`         | `/usr/local/lib/python3.13/pathlib/_local.py:148` |
| 39.9% | 29.9µs |    14 | `PurePath._from_parsed_string` | `/usr/local/lib/python3.13/pathlib/_local.py:252` |
| 14.7% | 11.0µs |     4 | `Path.resolve`                 | `/usr/local/lib/python3.13/pathlib/_local.py:664` |

##### `Option.resolve_envvar_value` (`/venv/lib/python3.13/site-packages/click/core.py:3555`)

|      % |  Time | Calls | Caller                     | Location                                                |
| -----: | ----: | ----: | -------------------------- | ------------------------------------------------------- |
| 100.0% | 0.1ms |    29 | `Option.value_from_envvar` | `/venv/lib/python3.13/site-packages/click/core.py:3579` |

##### `realpath` (`<frozen posixpath>:388`)

|      % |  Time | Calls | Caller         | Location                                          |
| -----: | ----: | ----: | -------------- | ------------------------------------------------- |
| 100.0% | 0.1ms |     4 | `Path.resolve` | `/usr/local/lib/python3.13/pathlib/_local.py:664` |

##### `Enum.__hash__` (`/usr/local/lib/python3.13/enum.py:1314`)

|     % |   Time | Calls | Caller                                | Location                   |
| ----: | -----: | ----: | ------------------------------------- | -------------------------- |
| 43.8% | 31.2µs |    99 | `Mode.__contains__`                   | `./black/mode.py:249`      |
| 31.3% | 22.2µs |    66 | `detect_target_versions`              | `./black/__init__.py:1443` |
| 20.2% | 14.4µs |    78 | `supports_feature.<locals>.<genexpr>` | `./black/mode.py:193`      |
|  4.7% |  3.3µs |     9 | `_format_str_once`                    | `./black/__init__.py:1215` |

##### `Tokenizer.get` (`/usr/local/lib/python3.13/re/_parser.py:260`)

|      % |  Time | Calls | Caller   | Location                                      |
| -----: | ----: | ----: | -------- | --------------------------------------------- |
| 100.0% | 0.1ms |   153 | `_parse` | `/usr/local/lib/python3.13/re/_parser.py:511` |

##### `contextmanager.<locals>.helper` (`/usr/local/lib/python3.13/contextlib.py:303`)

|     % |  Time | Calls | Caller                          | Location                                                |
| ----: | ----: | ----: | ------------------------------- | ------------------------------------------------------- |
| 90.8% | 0.1ms |    30 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763` |
|  8.4% | 5.6µs |     1 | `Command.make_context`          | `/venv/lib/python3.13/site-packages/click/core.py:1330` |
|  0.8% | 0.5µs |     1 | `Context.invoke`                | `/venv/lib/python3.13/site-packages/click/core.py:861`  |

##### `Parameter.type_cast_value` (`/venv/lib/python3.13/site-packages/click/core.py:2566`)

|      % |  Time | Calls | Caller                    | Location                                                |
| -----: | ----: | ----: | ------------------------- | ------------------------------------------------------- |
| 100.0% | 0.1ms |    21 | `Parameter.process_value` | `/venv/lib/python3.13/site-packages/click/core.py:2640` |

##### `Command.make_parser` (`/venv/lib/python3.13/site-packages/click/core.py:1227`)

|      % |  Time | Calls | Caller               | Location                                                |
| -----: | ----: | ----: | -------------------- | ------------------------------------------------------- |
| 100.0% | 0.1ms |     1 | `Command.parse_args` | `/venv/lib/python3.13/site-packages/click/core.py:1367` |

##### `Logger.debug` (`/usr/local/lib/python3.13/logging/__init__.py:1503`)

|      % |  Time | Calls | Caller                | Location                         |
| -----: | ----: | ----: | --------------------- | -------------------------------- |
| 100.0% | 0.1ms |   153 | `Driver.parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `_GeneratorContextManager.__exit__` (`/usr/local/lib/python3.13/contextlib.py:145`)

|     % |  Time | Calls | Caller                          | Location                                                |
| ----: | ----: | ----: | ------------------------------- | ------------------------------------------------------- |
| 92.0% | 0.1ms |    30 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763` |
|  7.2% | 4.0µs |     1 | `Context.invoke`                | `/venv/lib/python3.13/site-packages/click/core.py:861`  |
|  0.8% | 0.5µs |     1 | `Command.make_context`          | `/venv/lib/python3.13/site-packages/click/core.py:1330` |

##### `Option.is_bool_flag` (`/venv/lib/python3.13/site-packages/click/core.py:3060`)

|     % |   Time | Calls | Caller                         | Location                                                |
| ----: | -----: | ----: | ------------------------------ | ------------------------------------------------------- |
| 45.3% | 25.2µs |    15 | `Option.process_value`         | `/venv/lib/python3.13/site-packages/click/core.py:3683` |
| 23.2% | 12.9µs |    15 | `Option.add_to_parser`         | `/venv/lib/python3.13/site-packages/click/core.py:3325` |
| 23.0% | 12.8µs |    15 | `Option._resolve_lazy_default` | `/venv/lib/python3.13/site-packages/click/core.py:3154` |
|  8.5% |  4.7µs |     2 | `Option._validate`             | `/venv/lib/python3.13/site-packages/click/core.py:3178` |

##### `SubPattern.append` (`/usr/local/lib/python3.13/re/_parser.py:175`)

|     % |  Time | Calls | Caller       | Location                                      |
| ----: | ----: | ----: | ------------ | --------------------------------------------- |
| 96.7% | 0.1ms |   152 | `_parse`     | `/usr/local/lib/python3.13/re/_parser.py:511` |
|  3.3% | 1.8µs |     3 | `_parse_sub` | `/usr/local/lib/python3.13/re/_parser.py:451` |

##### `Parameter.get_default` (`/venv/lib/python3.13/site-packages/click/core.py:2482`)

|      % |  Time | Calls | Caller               | Location                                                |
| -----: | ----: | ----: | -------------------- | ------------------------------------------------------- |
| 100.0% | 0.1ms |    29 | `Option.get_default` | `/venv/lib/python3.13/site-packages/click/core.py:3222` |

##### `Parameter.type_cast_value.<locals>.convert` (`/venv/lib/python3.13/site-packages/click/core.py:2591`)

|      % |   Time | Calls | Caller                      | Location                                                |
| -----: | -----: | ----: | --------------------------- | ------------------------------------------------------- |
| 100.0% | 49.5µs |    17 | `Parameter.type_cast_value` | `/venv/lib/python3.13/site-packages/click/core.py:2566` |

### Total time

Functions with the most time spent within the function and its callees. Every value includes callees.

|      % |   Time |  Calls | Function                          | Location                                                    |
| -----: | -----: | -----: | --------------------------------- | ----------------------------------------------------------- |
| 100.0% | 34.8ms | 34,955 | `Command.__call__`                | `/venv/lib/python3.13/site-packages/click/core.py:1651`     |
| 100.0% | 34.7ms | 34,954 | `Command.main`                    | `/venv/lib/python3.13/site-packages/click/core.py:1483`     |
|  75.0% | 26.1ms | 31,666 | `Command.invoke`                  | `/venv/lib/python3.13/site-packages/click/core.py:1400`     |
|  75.0% | 26.1ms | 31,665 | `Context.invoke`                  | `/venv/lib/python3.13/site-packages/click/core.py:861`      |
|  74.9% | 26.0ms | 31,647 | `pass_context.<locals>.new_func`  | `/venv/lib/python3.13/site-packages/click/decorators.py:33` |
|  74.8% | 26.0ms | 31,644 | `main`                            | `./black/__init__.py:240`                                   |
|  68.3% | 23.8ms | 29,019 | `reformat_one`                    | `./black/__init__.py:865`                                   |
|  51.2% | 17.8ms | 28,648 | `format_file_in_place`            | `./black/__init__.py:922`                                   |
|  50.0% | 17.4ms | 28,602 | `format_file_contents`            | `./black/__init__.py:1059`                                  |
|  46.4% | 16.1ms | 24,581 | `_format_str_once`                | `./black/__init__.py:1215`                                  |
|  34.1% | 11.9ms | 16,456 | `format_str`                      | `./black/__init__.py:1168`                                  |
|  24.8% |  8.6ms |  3,260 | `Command.make_context`            | `/venv/lib/python3.13/site-packages/click/core.py:1330`     |
|  24.5% |  8.5ms |  3,239 | `Command.parse_args`              | `/venv/lib/python3.13/site-packages/click/core.py:1367`     |
|  20.0% |  6.9ms |  9,422 | `lib2to3_parse`                   | `./black/parsing.py:55`                                     |
|  19.6% |  6.8ms |  9,386 | `Driver.parse_string`             | `./blib2to3/pgen2/driver.py:198`                            |
|  19.5% |  6.8ms |  9,383 | `Driver.parse_tokens`             | `./blib2to3/pgen2/driver.py:114`                            |
|  16.1% |  5.6ms |  8,766 | `Visitor.visit`                   | `./black/nodes.py:152`                                      |
|  15.8% |  5.5ms | 12,145 | `check_stability_and_equivalence` | `./black/__init__.py:1042`                                  |
|  15.6% |  5.4ms |  8,575 | `LineGenerator.visit_default`     | `./black/linegen.py:134`                                    |
|  15.6% |  5.4ms |  8,539 | `Visitor.visit_default`           | `./black/nodes.py:176`                                      |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Ours

|     % |   Time |  Calls | Function                          | Location                         |
| ----: | -----: | -----: | --------------------------------- | -------------------------------- |
| 74.8% | 26.0ms | 31,644 | `main`                            | `./black/__init__.py:240`        |
| 68.3% | 23.8ms | 29,019 | `reformat_one`                    | `./black/__init__.py:865`        |
| 51.2% | 17.8ms | 28,648 | `format_file_in_place`            | `./black/__init__.py:922`        |
| 50.0% | 17.4ms | 28,602 | `format_file_contents`            | `./black/__init__.py:1059`       |
| 46.4% | 16.1ms | 24,581 | `_format_str_once`                | `./black/__init__.py:1215`       |
| 34.1% | 11.9ms | 16,456 | `format_str`                      | `./black/__init__.py:1168`       |
| 20.0% |  6.9ms |  9,422 | `lib2to3_parse`                   | `./black/parsing.py:55`          |
| 19.6% |  6.8ms |  9,386 | `Driver.parse_string`             | `./blib2to3/pgen2/driver.py:198` |
| 19.5% |  6.8ms |  9,383 | `Driver.parse_tokens`             | `./blib2to3/pgen2/driver.py:114` |
| 16.1% |  5.6ms |  8,766 | `Visitor.visit`                   | `./black/nodes.py:152`           |
| 15.8% |  5.5ms | 12,145 | `check_stability_and_equivalence` | `./black/__init__.py:1042`       |
| 15.6% |  5.4ms |  8,575 | `LineGenerator.visit_default`     | `./black/linegen.py:134`         |
| 15.6% |  5.4ms |  8,539 | `Visitor.visit_default`           | `./black/nodes.py:176`           |
| 14.4% |  5.0ms |  8,073 | `LineGenerator.visit_stmt`        | `./black/linegen.py:199`         |
| 12.3% |  4.3ms |  6,843 | `LineGenerator.visit_suite`       | `./black/linegen.py:288`         |
| 12.3% |  4.3ms |  8,127 | `assert_stable`                   | `./black/__init__.py:1543`       |
| 12.1% |  4.2ms |  6,519 | `LineGenerator.visit_simple_stmt` | `./black/linegen.py:295`         |
| 10.0% |  3.5ms |  5,601 | `Parser.addtoken`                 | `./blib2to3/pgen2/parse.py:230`  |
|  8.9% |  3.1ms |  4,806 | `Parser._addtoken`                | `./blib2to3/pgen2/parse.py:278`  |
|  8.1% |  2.8ms |     99 | `out`                             | `./black/output.py:33`           |

##### Native

|    % |  Time | Calls | Function             | Location            |
| ---: | ----: | ----: | -------------------- | ------------------- |
| 7.8% | 2.7ms | 3,260 | `next`               | `builtins`          |
| 7.8% | 2.7ms |     7 | `write`              | `_io.TextIOWrapper` |
| 3.7% | 1.3ms | 2,160 | `isinstance`         | `builtins`          |
| 3.3% | 1.2ms |   257 | `stat`               | `posix`             |
| 2.9% | 1.0ms | 4,017 | `join`               | `str`               |
| 2.6% | 0.9ms |   437 | `match`              | `re.Pattern`        |
| 1.2% | 0.4ms | 2,200 | `append`             | `list`              |
| 1.1% | 0.4ms |   119 | `_abc_instancecheck` | `_abc`              |
| 0.9% | 0.3ms |    52 | `open`               | `_io`               |
| 0.9% | 0.3ms | 1,997 | `len`                | `builtins`          |
| 0.9% | 0.3ms |   102 | `_abc_subclasscheck` | `_abc`              |
| 0.7% | 0.3ms |   807 | `any`                | `builtins`          |
| 0.6% | 0.2ms |   165 | `sorted`             | `builtins`          |
| 0.6% | 0.2ms |   585 | `getattr`            | `builtins`          |
| 0.5% | 0.2ms |     9 | `mkdir`              | `posix`             |
| 0.5% | 0.2ms |     2 | `compile`            | `builtins`          |
| 0.4% | 0.1ms |    66 | `_count_elements`    | `_collections`      |
| 0.4% | 0.1ms |   391 | `get`                | `dict`              |
| 0.4% | 0.1ms |   297 | `__new__`            | `type`              |
| 0.3% | 0.1ms |   332 | `readline`           | `_io.StringIO`      |

##### Standard library

|    % |  Time | Calls | Function                    | Location                                                |
| ---: | ----: | ----: | --------------------------- | ------------------------------------------------------- |
| 5.7% | 2.0ms | 2,561 | `compile`                   | `/usr/local/lib/python3.13/re/__init__.py:287`          |
| 5.6% | 2.0ms | 2,559 | `_compile`                  | `/usr/local/lib/python3.13/re/__init__.py:330`          |
| 5.4% | 1.9ms | 2,521 | `compile`                   | `/usr/local/lib/python3.13/re/_compiler.py:743`         |
| 3.4% | 1.2ms | 1,577 | `parse`                     | `/usr/local/lib/python3.13/re/_parser.py:970`           |
| 3.2% | 1.1ms | 1,563 | `_parse_sub`                | `/usr/local/lib/python3.13/re/_parser.py:451`           |
| 3.2% | 1.1ms |   269 | `Path.stat`                 | `/usr/local/lib/python3.13/pathlib/_local.py:510`       |
| 3.1% | 1.1ms | 1,551 | `_parse`                    | `/usr/local/lib/python3.13/re/_parser.py:511`           |
| 1.9% | 0.7ms |   926 | `_code`                     | `/usr/local/lib/python3.13/re/_compiler.py:576`         |
| 1.5% | 0.5ms |   324 | `PurePath.__str__`          | `/usr/local/lib/python3.13/pathlib/_local.py:227`       |
| 1.5% | 0.5ms |   866 | `_compile`                  | `/usr/local/lib/python3.13/re/_compiler.py:37`          |
| 1.4% | 0.5ms |    86 | `PathBase.exists`           | `/usr/local/lib/python3.13/pathlib/_abc.py:442`         |
| 1.4% | 0.5ms |   145 | `PathBase.is_file`          | `/usr/local/lib/python3.13/pathlib/_abc.py:476`         |
| 1.3% | 0.4ms |   263 | `PurePath.__fspath__`       | `/usr/local/lib/python3.13/pathlib/_local.py:166`       |
| 1.2% | 0.4ms |   247 | `PurePath.drive`            | `/usr/local/lib/python3.13/pathlib/_local.py:289`       |
| 1.1% | 0.4ms |   129 | `ABCMeta.__instancecheck__` | `<frozen abc>:117`                                      |
| 1.0% | 0.4ms |    90 | `gettext`                   | `/usr/local/lib/python3.13/gettext.py:630`              |
| 1.0% | 0.3ms |   134 | `Counter.__init__`          | `/usr/local/lib/python3.13/collections/__init__.py:602` |
| 1.0% | 0.3ms |    89 | `dgettext`                  | `/usr/local/lib/python3.13/gettext.py:590`              |
| 1.0% | 0.3ms |    87 | `translation`               | `/usr/local/lib/python3.13/gettext.py:531`              |
| 1.0% | 0.3ms |    86 | `find`                      | `/usr/local/lib/python3.13/gettext.py:491`              |

##### Third-party

|      % |   Time |  Calls | Function                         | Location                                                     |
| -----: | -----: | -----: | -------------------------------- | ------------------------------------------------------------ |
| 100.0% | 34.8ms | 34,955 | `Command.__call__`               | `/venv/lib/python3.13/site-packages/click/core.py:1651`      |
| 100.0% | 34.7ms | 34,954 | `Command.main`                   | `/venv/lib/python3.13/site-packages/click/core.py:1483`      |
|  75.0% | 26.1ms | 31,666 | `Command.invoke`                 | `/venv/lib/python3.13/site-packages/click/core.py:1400`      |
|  75.0% | 26.1ms | 31,665 | `Context.invoke`                 | `/venv/lib/python3.13/site-packages/click/core.py:861`       |
|  74.9% | 26.0ms | 31,647 | `pass_context.<locals>.new_func` | `/venv/lib/python3.13/site-packages/click/decorators.py:33`  |
|  24.8% |  8.6ms |  3,260 | `Command.make_context`           | `/venv/lib/python3.13/site-packages/click/core.py:1330`      |
|  24.5% |  8.5ms |  3,239 | `Command.parse_args`             | `/venv/lib/python3.13/site-packages/click/core.py:1367`      |
|  14.9% |  5.2ms |  2,267 | `Parameter.handle_parse_result`  | `/venv/lib/python3.13/site-packages/click/core.py:2763`      |
|   9.7% |  3.4ms |  1,263 | `Parameter.process_value`        | `/venv/lib/python3.13/site-packages/click/core.py:2640`      |
|   9.6% |  3.3ms |  1,306 | `Option.process_value`           | `/venv/lib/python3.13/site-packages/click/core.py:3683`      |
|   8.2% |  2.9ms |    102 | `echo`                           | `/venv/lib/python3.13/site-packages/click/utils.py:240`      |
|   7.5% |  2.6ms |    774 | `Command.make_parser`            | `/venv/lib/python3.13/site-packages/click/core.py:1227`      |
|   5.4% |  1.9ms |    407 | `Command.get_params`             | `/venv/lib/python3.13/site-packages/click/core.py:1103`      |
|   4.0% |  1.4ms |    263 | `Command.get_help_option`        | `/venv/lib/python3.13/site-packages/click/core.py:1193`      |
|   2.8% |  1.0ms |    452 | `Option.add_to_parser`           | `/venv/lib/python3.13/site-packages/click/core.py:3325`      |
|   2.5% |  0.9ms |    493 | `Option.consume_value`           | `/venv/lib/python3.13/site-packages/click/core.py:3627`      |
|   2.4% |  0.8ms |    380 | `_OptionParser.add_option`       | `/venv/lib/python3.13/site-packages/click/parser.py:265`     |
|   2.3% |  0.8ms |     77 | `option.<locals>.decorator`      | `/venv/lib/python3.13/site-packages/click/decorators.py:373` |
|   2.2% |  0.8ms |     73 | `Option.__init__`                | `/venv/lib/python3.13/site-packages/click/core.py:2983`      |
|   2.1% |  0.7ms |     65 | `Parameter.__init__`             | `/venv/lib/python3.13/site-packages/click/core.py:2328`      |

#### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `Command.main` (`/venv/lib/python3.13/site-packages/click/core.py:1483`)

|      % |   Time |  Calls | Caller             | Location                                                |
| -----: | -----: | -----: | ------------------ | ------------------------------------------------------- |
| 100.0% | 34.7ms | 34,954 | `Command.__call__` | `/venv/lib/python3.13/site-packages/click/core.py:1651` |

##### `Command.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:1400`)

|      % |   Time |  Calls | Caller         | Location                                                |
| -----: | -----: | -----: | -------------- | ------------------------------------------------------- |
| 100.0% | 26.1ms | 31,666 | `Command.main` | `/venv/lib/python3.13/site-packages/click/core.py:1483` |

##### `Context.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:861`)

|      % |   Time |  Calls | Caller           | Location                                                |
| -----: | -----: | -----: | ---------------- | ------------------------------------------------------- |
| 100.0% | 26.1ms | 31,665 | `Command.invoke` | `/venv/lib/python3.13/site-packages/click/core.py:1400` |

##### `pass_context.<locals>.new_func` (`/venv/lib/python3.13/site-packages/click/decorators.py:33`)

|      % |   Time |  Calls | Caller           | Location                                               |
| -----: | -----: | -----: | ---------------- | ------------------------------------------------------ |
| 100.0% | 26.0ms | 31,647 | `Context.invoke` | `/venv/lib/python3.13/site-packages/click/core.py:861` |

##### `main` (`./black/__init__.py:240`)

|      % |   Time |  Calls | Caller                           | Location                                                    |
| -----: | -----: | -----: | -------------------------------- | ----------------------------------------------------------- |
| 100.0% | 26.0ms | 31,644 | `pass_context.<locals>.new_func` | `/venv/lib/python3.13/site-packages/click/decorators.py:33` |

##### `reformat_one` (`./black/__init__.py:865`)

|      % |   Time |  Calls | Caller | Location                  |
| -----: | -----: | -----: | ------ | ------------------------- |
| 100.0% | 23.8ms | 29,019 | `main` | `./black/__init__.py:240` |

##### `format_file_in_place` (`./black/__init__.py:922`)

|      % |   Time |  Calls | Caller         | Location                  |
| -----: | -----: | -----: | -------------- | ------------------------- |
| 100.0% | 17.8ms | 28,648 | `reformat_one` | `./black/__init__.py:865` |

##### `format_file_contents` (`./black/__init__.py:1059`)

|      % |   Time |  Calls | Caller                 | Location                  |
| -----: | -----: | -----: | ---------------------- | ------------------------- |
| 100.0% | 17.4ms | 28,602 | `format_file_in_place` | `./black/__init__.py:922` |

##### `_format_str_once` (`./black/__init__.py:1215`)

|     % |   Time |  Calls | Caller          | Location                   |
| ----: | -----: | -----: | --------------- | -------------------------- |
| 73.5% | 11.8ms | 16,455 | `format_str`    | `./black/__init__.py:1168` |
| 26.5% |  4.3ms |  8,126 | `assert_stable` | `./black/__init__.py:1543` |

##### `format_str` (`./black/__init__.py:1168`)

|      % |   Time |  Calls | Caller                 | Location                   |
| -----: | -----: | -----: | ---------------------- | -------------------------- |
| 100.0% | 11.9ms | 16,456 | `format_file_contents` | `./black/__init__.py:1059` |

##### `Command.make_context` (`/venv/lib/python3.13/site-packages/click/core.py:1330`)

|      % |  Time | Calls | Caller         | Location                                                |
| -----: | ----: | ----: | -------------- | ------------------------------------------------------- |
| 100.0% | 8.6ms | 3,260 | `Command.main` | `/venv/lib/python3.13/site-packages/click/core.py:1483` |

##### `Command.parse_args` (`/venv/lib/python3.13/site-packages/click/core.py:1367`)

|      % |  Time | Calls | Caller                 | Location                                                |
| -----: | ----: | ----: | ---------------------- | ------------------------------------------------------- |
| 100.0% | 8.5ms | 3,239 | `Command.make_context` | `/venv/lib/python3.13/site-packages/click/core.py:1330` |

##### `lib2to3_parse` (`./black/parsing.py:55`)

|      % |  Time | Calls | Caller             | Location                   |
| -----: | ----: | ----: | ------------------ | -------------------------- |
| 100.0% | 6.9ms | 9,422 | `_format_str_once` | `./black/__init__.py:1215` |

##### `Driver.parse_string` (`./blib2to3/pgen2/driver.py:198`)

|      % |  Time | Calls | Caller          | Location                |
| -----: | ----: | ----: | --------------- | ----------------------- |
| 100.0% | 6.8ms | 9,386 | `lib2to3_parse` | `./black/parsing.py:55` |

##### `Driver.parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

|      % |  Time | Calls | Caller                | Location                         |
| -----: | ----: | ----: | --------------------- | -------------------------------- |
| 100.0% | 6.8ms | 9,383 | `Driver.parse_string` | `./blib2to3/pgen2/driver.py:198` |

##### `Visitor.visit` (`./black/nodes.py:152`)

|      % |  Time | Calls | Caller                     | Location                   |
| -----: | ----: | ----: | -------------------------- | -------------------------- |
| 100.0% | 5.6ms | 8,766 | `_format_str_once`         | `./black/__init__.py:1215` |
|  96.6% | 5.4ms | 8,503 | `Visitor.visit_default`    | `./black/nodes.py:176`     |
|  87.8% | 4.9ms | 7,917 | `LineGenerator.visit_stmt` | `./black/linegen.py:199`   |

##### `check_stability_and_equivalence` (`./black/__init__.py:1042`)

|      % |  Time |  Calls | Caller                 | Location                   |
| -----: | ----: | -----: | ---------------------- | -------------------------- |
| 100.0% | 5.5ms | 12,145 | `format_file_contents` | `./black/__init__.py:1059` |

##### `LineGenerator.visit_default` (`./black/linegen.py:134`)

|      % |  Time | Calls | Caller                            | Location                 |
| -----: | ----: | ----: | --------------------------------- | ------------------------ |
| 100.0% | 5.4ms | 8,575 | `Visitor.visit`                   | `./black/nodes.py:152`   |
|  78.5% | 4.3ms | 6,798 | `LineGenerator.visit_suite`       | `./black/linegen.py:288` |
|  73.6% | 4.0ms | 6,288 | `LineGenerator.visit_simple_stmt` | `./black/linegen.py:295` |
|  12.8% | 0.7ms | 1,284 | `LineGenerator.visit_power`       | `./black/linegen.py:341` |
|   2.1% | 0.1ms |    84 | `LineGenerator.visit_STRING`      | `./black/linegen.py:413` |

##### `Visitor.visit_default` (`./black/nodes.py:176`)

|      % |  Time | Calls | Caller                        | Location                 |
| -----: | ----: | ----: | ----------------------------- | ------------------------ |
| 100.0% | 5.4ms | 8,539 | `LineGenerator.visit_default` | `./black/linegen.py:134` |

##### `Parameter.handle_parse_result` (`/venv/lib/python3.13/site-packages/click/core.py:2763`)

|      % |  Time | Calls | Caller               | Location                                                |
| -----: | ----: | ----: | -------------------- | ------------------------------------------------------- |
| 100.0% | 5.2ms | 2,267 | `Command.parse_args` | `/venv/lib/python3.13/site-packages/click/core.py:1367` |

##### `LineGenerator.visit_stmt` (`./black/linegen.py:199`)

|      % |  Time | Calls | Caller          | Location               |
| -----: | ----: | ----: | --------------- | ---------------------- |
| 100.0% | 5.0ms | 8,073 | `Visitor.visit` | `./black/nodes.py:152` |

##### `LineGenerator.visit_suite` (`./black/linegen.py:288`)

|      % |  Time | Calls | Caller          | Location               |
| -----: | ----: | ----: | --------------- | ---------------------- |
| 100.0% | 4.3ms | 6,843 | `Visitor.visit` | `./black/nodes.py:152` |

##### `assert_stable` (`./black/__init__.py:1543`)

|      % |  Time | Calls | Caller                            | Location                   |
| -----: | ----: | ----: | --------------------------------- | -------------------------- |
| 100.0% | 4.3ms | 8,127 | `check_stability_and_equivalence` | `./black/__init__.py:1042` |

##### `LineGenerator.visit_simple_stmt` (`./black/linegen.py:295`)

|      % |  Time | Calls | Caller          | Location               |
| -----: | ----: | ----: | --------------- | ---------------------- |
| 100.0% | 4.2ms | 6,519 | `Visitor.visit` | `./black/nodes.py:152` |

##### `Parser.addtoken` (`./blib2to3/pgen2/parse.py:230`)

|      % |  Time | Calls | Caller                | Location                         |
| -----: | ----: | ----: | --------------------- | -------------------------------- |
| 100.0% | 3.5ms | 5,601 | `Driver.parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `Parameter.process_value` (`/venv/lib/python3.13/site-packages/click/core.py:2640`)

|     % |  Time | Calls | Caller                          | Location                                                |
| ----: | ----: | ----: | ------------------------------- | ------------------------------------------------------- |
| 96.1% | 3.2ms | 1,247 | `Option.process_value`          | `/venv/lib/python3.13/site-packages/click/core.py:3683` |
|  3.9% | 0.1ms |    16 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763` |

##### `Option.process_value` (`/venv/lib/python3.13/site-packages/click/core.py:3683`)

|      % |  Time | Calls | Caller                          | Location                                                |
| -----: | ----: | ----: | ------------------------------- | ------------------------------------------------------- |
| 100.0% | 3.3ms | 1,306 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763` |

##### `Parser._addtoken` (`./blib2to3/pgen2/parse.py:278`)

|      % |  Time | Calls | Caller            | Location                        |
| -----: | ----: | ----: | ----------------- | ------------------------------- |
| 100.0% | 3.1ms | 4,806 | `Parser.addtoken` | `./blib2to3/pgen2/parse.py:230` |

##### `echo` (`/venv/lib/python3.13/site-packages/click/utils.py:240`)

|     % |  Time | Calls | Caller | Location                  |
| ----: | ----: | ----: | ------ | ------------------------- |
| 96.9% | 2.8ms |    81 | `_out` | `./black/output.py:15`    |
|  3.1% | 0.1ms |    21 | `main` | `./black/__init__.py:240` |

##### `out` (`./black/output.py:33`)

|     % |  Time | Calls | Caller        | Location                  |
| ----: | ----: | ----: | ------------- | ------------------------- |
| 86.5% | 2.4ms |    47 | `Report.done` | `./black/report.py:36`    |
| 13.5% | 0.4ms |    52 | `main`        | `./black/__init__.py:240` |

##### `next` (`builtins`)

|     % |   Time | Calls | Caller                               | Location                                      |
| ----: | -----: | ----: | ------------------------------------ | --------------------------------------------- |
| 92.7% |  2.5ms | 2,971 | `TokenProxy.__next__`                | `./blib2to3/pgen2/driver.py:80`               |
|  2.4% |  0.1ms |    60 | `_hugging_power_ops_line_to_string`  | `./black/linegen.py:590`                      |
|  1.8% | 49.7µs |    65 | `_GeneratorContextManager.__exit__`  | `/usr/local/lib/python3.13/contextlib.py:145` |
|  1.8% | 47.9µs |    68 | `_GeneratorContextManager.__enter__` | `/usr/local/lib/python3.13/contextlib.py:136` |
|  0.9% | 24.0µs |    24 | `_mkstemp_inner`                     | `/usr/local/lib/python3.13/tempfile.py:243`   |

##### `write` (`_io.TextIOWrapper`)

|     % |  Time | Calls | Caller                 | Location                                                  |
| ----: | ----: | ----: | ---------------------- | --------------------------------------------------------- |
| 99.9% | 2.7ms |     4 | `echo`                 | `/venv/lib/python3.13/site-packages/click/utils.py:240`   |
|  0.1% | 1.9µs |     2 | `_is_binary_writer`    | `/venv/lib/python3.13/site-packages/click/_compat.py:163` |
| <0.1% | 0.8µs |     1 | `format_file_in_place` | `./black/__init__.py:922`                                 |

##### `Command.make_parser` (`/venv/lib/python3.13/site-packages/click/core.py:1227`)

|      % |  Time | Calls | Caller               | Location                                                |
| -----: | ----: | ----: | -------------------- | ------------------------------------------------------- |
| 100.0% | 2.6ms |   774 | `Command.parse_args` | `/venv/lib/python3.13/site-packages/click/core.py:1367` |

##### `compile` (`/usr/local/lib/python3.13/re/__init__.py:287`)

|      % |  Time | Calls | Caller                     | Location                  |
| -----: | ----: | ----: | -------------------------- | ------------------------- |
| 100.0% | 2.0ms | 2,561 | `re_compile_maybe_verbose` | `./black/__init__.py:218` |

##### `_compile` (`/usr/local/lib/python3.13/re/__init__.py:330`)

|      % |  Time | Calls | Caller    | Location                                       |
| -----: | ----: | ----: | --------- | ---------------------------------------------- |
| 100.0% | 2.0ms | 2,559 | `compile` | `/usr/local/lib/python3.13/re/__init__.py:287` |

##### `Command.get_params` (`/venv/lib/python3.13/site-packages/click/core.py:1103`)

|     % |  Time | Calls | Caller                | Location                                                |
| ----: | ----: | ----: | --------------------- | ------------------------------------------------------- |
| 82.6% | 1.5ms |   316 | `Command.make_parser` | `/venv/lib/python3.13/site-packages/click/core.py:1227` |
| 17.4% | 0.3ms |    91 | `Command.parse_args`  | `/venv/lib/python3.13/site-packages/click/core.py:1367` |

##### `compile` (`/usr/local/lib/python3.13/re/_compiler.py:743`)

|      % |  Time | Calls | Caller     | Location                                       |
| -----: | ----: | ----: | ---------- | ---------------------------------------------- |
| 100.0% | 1.9ms | 2,521 | `_compile` | `/usr/local/lib/python3.13/re/__init__.py:330` |

##### `Command.get_help_option` (`/venv/lib/python3.13/site-packages/click/core.py:1193`)

|      % |  Time | Calls | Caller               | Location                                                |
| -----: | ----: | ----: | -------------------- | ------------------------------------------------------- |
| 100.0% | 1.4ms |   263 | `Command.get_params` | `/venv/lib/python3.13/site-packages/click/core.py:1103` |

##### `isinstance` (`builtins`)

|     % |  Time | Calls | Caller                   | Location                                                 |
| ----: | ----: | ----: | ------------------------ | -------------------------------------------------------- |
| 47.9% | 0.6ms |    44 | `convert_type`           | `/venv/lib/python3.13/site-packages/click/types.py:1356` |
| 10.6% | 0.1ms |    60 | `Counter.update`         | `/usr/local/lib/python3.13/collections/__init__.py:676`  |
|  5.8% | 0.1ms |   508 | `_stringify_ast`         | `./black/parsing.py:182`                                 |
|  5.0% | 0.1ms |     1 | `normalize_encoding`     | `/usr/local/lib/python3.13/encodings/__init__.py:44`     |
|  4.4% | 0.1ms |   348 | `SubPattern.__getitem__` | `/usr/local/lib/python3.13/re/_parser.py:167`            |

##### `parse` (`/usr/local/lib/python3.13/re/_parser.py:970`)

|      % |  Time | Calls | Caller    | Location                                        |
| -----: | ----: | ----: | --------- | ----------------------------------------------- |
| 100.0% | 1.2ms | 1,577 | `compile` | `/usr/local/lib/python3.13/re/_compiler.py:743` |

##### `stat` (`posix`)

|     % |   Time | Calls | Caller         | Location                                                 |
| ----: | -----: | ----: | -------------- | -------------------------------------------------------- |
| 94.2% |  1.1ms |   255 | `Path.stat`    | `/usr/local/lib/python3.13/pathlib/_local.py:510`        |
|  3.2% | 36.7µs |     1 | `exists`       | `<frozen genericpath>:16`                                |
|  2.6% | 30.0µs |     1 | `Path.convert` | `/venv/lib/python3.13/site-packages/click/types.py:1161` |

##### `_parse_sub` (`/usr/local/lib/python3.13/re/_parser.py:451`)

|      % |  Time | Calls | Caller   | Location                                      |
| -----: | ----: | ----: | -------- | --------------------------------------------- |
| 100.0% | 1.1ms | 1,563 | `parse`  | `/usr/local/lib/python3.13/re/_parser.py:970` |
|  75.3% | 0.8ms | 1,371 | `_parse` | `/usr/local/lib/python3.13/re/_parser.py:511` |

##### `Path.stat` (`/usr/local/lib/python3.13/pathlib/_local.py:510`)

|     % |   Time | Calls | Caller                 | Location                                        |
| ----: | -----: | ----: | ---------------------- | ----------------------------------------------- |
| 43.5% |  0.5ms |    77 | `PathBase.exists`      | `/usr/local/lib/python3.13/pathlib/_abc.py:442` |
| 40.3% |  0.4ms |   128 | `PathBase.is_file`     | `/usr/local/lib/python3.13/pathlib/_abc.py:476` |
| 14.7% |  0.2ms |    56 | `PathBase.is_dir`      | `/usr/local/lib/python3.13/pathlib/_abc.py:460` |
|  1.0% | 11.2µs |     4 | `Cache.get_file_data`  | `./black/cache.py:93`                           |
|  0.5% |  5.5µs |     4 | `format_file_in_place` | `./black/__init__.py:922`                       |

##### `_parse` (`/usr/local/lib/python3.13/re/_parser.py:511`)

|      % |  Time | Calls | Caller       | Location                                      |
| -----: | ----: | ----: | ------------ | --------------------------------------------- |
| 100.0% | 1.1ms | 1,551 | `_parse_sub` | `/usr/local/lib/python3.13/re/_parser.py:451` |

##### `join` (`str`)

|     % |   Time | Calls | Caller                             | Location                                          |
| ----: | -----: | ----: | ---------------------------------- | ------------------------------------------------- |
| 96.3% |  1.0ms | 3,968 | `assert_equivalent`                | `./black/__init__.py:1510`                        |
|  2.0% | 20.5µs |    29 | `PurePath._format_parsed_parts`    | `/usr/local/lib/python3.13/pathlib/_local.py:237` |
|  0.6% |  5.6µs |     3 | `_format_str_once`                 | `./black/__init__.py:1215`                        |
|  0.5% |  4.6µs |     3 | `Mode.get_cache_key`               | `./black/mode.py:263`                             |
|  0.3% |  2.8µs |     6 | `Driver._partially_consume_prefix` | `./blib2to3/pgen2/driver.py:205`                  |

##### `Option.add_to_parser` (`/venv/lib/python3.13/site-packages/click/core.py:3325`)

|      % |  Time | Calls | Caller                | Location                                                |
| -----: | ----: | ----: | --------------------- | ------------------------------------------------------- |
| 100.0% | 1.0ms |   452 | `Command.make_parser` | `/venv/lib/python3.13/site-packages/click/core.py:1227` |

##### `match` (`re.Pattern`)

|     % |  Time | Calls | Caller                                 | Location                                    |
| ----: | ----: | ----: | -------------------------------------- | ------------------------------------------- |
| 99.2% | 0.9ms |   432 | `generate_tokens`                      | `./blib2to3/pgen2/tokenize.py:554`          |
|  0.4% | 3.6µs |     3 | `normalize_string_prefix`              | `./black/strings.py:143`                    |
|  0.3% | 2.5µs |     1 | `detect_encoding.<locals>.find_cookie` | `/usr/local/lib/python3.13/tokenize.py:388` |
|  0.1% | 0.9µs |     1 | `detect_encoding`                      | `/usr/local/lib/python3.13/tokenize.py:358` |

##### `Option.consume_value` (`/venv/lib/python3.13/site-packages/click/core.py:3627`)

|      % |  Time | Calls | Caller                          | Location                                                |
| -----: | ----: | ----: | ------------------------------- | ------------------------------------------------------- |
| 100.0% | 0.9ms |   493 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763` |

##### `_OptionParser.add_option` (`/venv/lib/python3.13/site-packages/click/parser.py:265`)

|      % |  Time | Calls | Caller                 | Location                                                |
| -----: | ----: | ----: | ---------------------- | ------------------------------------------------------- |
| 100.0% | 0.8ms |   380 | `Option.add_to_parser` | `/venv/lib/python3.13/site-packages/click/core.py:3325` |

##### `option.<locals>.decorator` (`/venv/lib/python3.13/site-packages/click/decorators.py:373`)

|      % |  Time | Calls | Caller                    | Location                                                |
| -----: | ----: | ----: | ------------------------- | ------------------------------------------------------- |
| 100.0% | 0.8ms |    77 | `Command.get_help_option` | `/venv/lib/python3.13/site-packages/click/core.py:1193` |

##### `Option.__init__` (`/venv/lib/python3.13/site-packages/click/core.py:2983`)

|      % |  Time | Calls | Caller                      | Location                                                     |
| -----: | ----: | ----: | --------------------------- | ------------------------------------------------------------ |
| 100.0% | 0.8ms |    73 | `option.<locals>.decorator` | `/venv/lib/python3.13/site-packages/click/decorators.py:373` |

##### `Parameter.__init__` (`/venv/lib/python3.13/site-packages/click/core.py:2328`)

|      % |  Time | Calls | Caller            | Location                                                |
| -----: | ----: | ----: | ----------------- | ------------------------------------------------------- |
| 100.0% | 0.7ms |    65 | `Option.__init__` | `/venv/lib/python3.13/site-packages/click/core.py:2983` |

##### `_code` (`/usr/local/lib/python3.13/re/_compiler.py:576`)

|      % |  Time | Calls | Caller    | Location                                        |
| -----: | ----: | ----: | --------- | ----------------------------------------------- |
| 100.0% | 0.7ms |   926 | `compile` | `/usr/local/lib/python3.13/re/_compiler.py:743` |

##### `PurePath.__str__` (`/usr/local/lib/python3.13/pathlib/_local.py:227`)

|     % |   Time | Calls | Caller                   | Location                                          |
| ----: | -----: | ----: | ------------------------ | ------------------------------------------------- |
| 73.5% |  0.4ms |   238 | `PurePath.__fspath__`    | `/usr/local/lib/python3.13/pathlib/_local.py:166` |
| 17.1% |  0.1ms |    53 | `PurePath._str_normcase` | `/usr/local/lib/python3.13/pathlib/_local.py:174` |
|  5.6% | 30.2µs |    15 | `Cache.write`            | `./black/cache.py:132`                            |
|  3.7% | 20.0µs |    14 | `Cache.is_changed`       | `./black/cache.py:101`                            |
| <0.1% |  0.1µs |     2 | `reformat_one`           | `./black/__init__.py:865`                         |

##### `_compile` (`/usr/local/lib/python3.13/re/_compiler.py:37`)

|      % |  Time | Calls | Caller     | Location                                        |
| -----: | ----: | ----: | ---------- | ----------------------------------------------- |
| 100.0% | 0.5ms |   866 | `_code`    | `/usr/local/lib/python3.13/re/_compiler.py:576` |
|  96.3% | 0.5ms |   847 | `_compile` | `/usr/local/lib/python3.13/re/_compiler.py:37`  |

##### `PathBase.exists` (`/usr/local/lib/python3.13/pathlib/_abc.py:442`)

|     % |  Time | Calls | Caller              | Location              |
| ----: | ----: | ----: | ------------------- | --------------------- |
| 79.9% | 0.4ms |    53 | `find_project_root` | `./black/files.py:53` |
| 20.1% | 0.1ms |    33 | `Cache.read`        | `./black/cache.py:60` |

##### `PathBase.is_file` (`/usr/local/lib/python3.13/pathlib/_abc.py:476`)

|     % |   Time | Calls | Caller                | Location                  |
| ----: | -----: | ----: | --------------------- | ------------------------- |
| 51.9% |  0.2ms |    53 | `find_project_root`   | `./black/files.py:53`     |
| 24.0% |  0.1ms |    26 | `get_gitignore`       | `./black/files.py:247`    |
| 17.6% |  0.1ms |    47 | `find_pyproject_toml` | `./black/files.py:105`    |
|  6.5% | 30.9µs |    19 | `get_sources`         | `./black/__init__.py:729` |

##### `PurePath.__fspath__` (`/usr/local/lib/python3.13/pathlib/_local.py:166`)

|     % |  Time | Calls | Caller    | Location |
| ----: | ----: | ----: | --------- | -------- |
| 97.0% | 0.4ms |   241 | `stat`    | `posix`  |
|  1.3% | 5.6µs |     6 | `open`    | `_io`    |
|  0.9% | 4.0µs |     8 | `fspath`  | `posix`  |
|  0.7% | 3.2µs |     6 | `mkdir`   | `posix`  |
|  0.1% | 0.6µs |     2 | `replace` | `posix`  |

##### `append` (`list`)

|     % |   Time | Calls | Caller             | Location                                                 |
| ----: | -----: | ----: | ------------------ | -------------------------------------------------------- |
| 21.3% |  0.1ms |   399 | `_compile`         | `/usr/local/lib/python3.13/re/_compiler.py:37`           |
| 17.9% |  0.1ms |   492 | `Parser.push`      | `./blib2to3/pgen2/parse.py:374`                          |
| 15.8% |  0.1ms |   492 | `Parser.pop`       | `./blib2to3/pgen2/parse.py:386`                          |
|  6.3% | 26.7µs |    41 | `_Option.__init__` | `/venv/lib/python3.13/site-packages/click/parser.py:128` |
|  6.3% | 26.5µs |   135 | `Line.append`      | `./black/lines.py:52`                                    |

##### `PurePath.drive` (`/usr/local/lib/python3.13/pathlib/_local.py:289`)

|     % |   Time | Calls | Caller                  | Location                                          |
| ----: | -----: | ----: | ----------------------- | ------------------------------------------------- |
| 90.0% |  0.4ms |   215 | `PurePath.__str__`      | `/usr/local/lib/python3.13/pathlib/_local.py:227` |
|  5.8% | 23.6µs |    14 | `_PathParents.__init__` | `/usr/local/lib/python3.13/pathlib/_local.py:35`  |
|  3.6% | 14.5µs |    10 | `Path.expanduser`       | `/usr/local/lib/python3.13/pathlib/_local.py:800` |
|  0.4% |  1.7µs |     1 | `Path.absolute`         | `/usr/local/lib/python3.13/pathlib/_local.py:634` |
|  0.2% |  0.6µs |     4 | `PurePath.parts`        | `/usr/local/lib/python3.13/pathlib/_local.py:320` |

##### `ABCMeta.__instancecheck__` (`<frozen abc>:117`)

|      % |  Time | Calls | Caller       | Location   |
| -----: | ----: | ----: | ------------ | ---------- |
| 100.0% | 0.4ms |   129 | `isinstance` | `builtins` |

##### `_abc_instancecheck` (`_abc`)

|      % |  Time | Calls | Caller                      | Location           |
| -----: | ----: | ----: | --------------------------- | ------------------ |
| 100.0% | 0.4ms |   119 | `ABCMeta.__instancecheck__` | `<frozen abc>:117` |

##### `gettext` (`/usr/local/lib/python3.13/gettext.py:630`)

|      % |  Time | Calls | Caller        | Location                                                     |
| -----: | ----: | ----: | ------------- | ------------------------------------------------------------ |
| 100.0% | 0.4ms |    90 | `help_option` | `/venv/lib/python3.13/site-packages/click/decorators.py:601` |

##### `Counter.__init__` (`/usr/local/lib/python3.13/collections/__init__.py:602`)

|      % |  Time | Calls | Caller               | Location                                                |
| -----: | ----: | ----: | -------------------- | ------------------------------------------------------- |
| 100.0% | 0.3ms |   134 | `Command.get_params` | `/venv/lib/python3.13/site-packages/click/core.py:1103` |

##### `dgettext` (`/usr/local/lib/python3.13/gettext.py:590`)

|      % |  Time | Calls | Caller    | Location                                   |
| -----: | ----: | ----: | --------- | ------------------------------------------ |
| 100.0% | 0.3ms |    89 | `gettext` | `/usr/local/lib/python3.13/gettext.py:630` |

##### `translation` (`/usr/local/lib/python3.13/gettext.py:531`)

|      % |  Time | Calls | Caller     | Location                                   |
| -----: | ----: | ----: | ---------- | ------------------------------------------ |
| 100.0% | 0.3ms |    87 | `dgettext` | `/usr/local/lib/python3.13/gettext.py:590` |

##### `find` (`/usr/local/lib/python3.13/gettext.py:491`)

|      % |  Time | Calls | Caller        | Location                                   |
| -----: | ----: | ----: | ------------- | ------------------------------------------ |
| 100.0% | 0.3ms |    86 | `translation` | `/usr/local/lib/python3.13/gettext.py:531` |

##### `open` (`_io`)

|     % |   Time | Calls | Caller                 | Location                                          |
| ----: | -----: | ----: | ---------------------- | ------------------------------------------------- |
| 61.6% |  0.2ms |     7 | `format_file_in_place` | `./black/__init__.py:922`                         |
| 32.1% |  0.1ms |    42 | `NamedTemporaryFile`   | `/usr/local/lib/python3.13/tempfile.py:592`       |
|  6.3% | 20.1µs |     3 | `Path.open`            | `/usr/local/lib/python3.13/pathlib/_local.py:529` |

##### `len` (`builtins`)

|     % |   Time | Calls | Caller                     | Location                                         |
| ----: | -----: | ----: | -------------------------- | ------------------------------------------------ |
| 16.2% |  0.1ms |   495 | `convert`                  | `./blib2to3/pytree.py:475`                       |
| 15.4% | 48.3µs |   337 | `generate_tokens`          | `./blib2to3/pgen2/tokenize.py:554`               |
| 11.4% | 35.9µs |   300 | `Parser.addtoken`          | `./blib2to3/pgen2/parse.py:230`                  |
|  9.0% | 28.3µs |   320 | `_stringify_ast`           | `./black/parsing.py:182`                         |
|  9.0% | 28.2µs |    48 | `_PathParents.__getitem__` | `/usr/local/lib/python3.13/pathlib/_local.py:44` |

##### `_abc_subclasscheck` (`_abc`)

|      % |  Time | Calls | Caller                      | Location           |
| -----: | ----: | ----: | --------------------------- | ------------------ |
| 100.0% | 0.3ms |   102 | `ABCMeta.__subclasscheck__` | `<frozen abc>:121` |

##### `any` (`builtins`)

|     % |   Time | Calls | Caller                      | Location                           |
| ----: | -----: | ----: | --------------------------- | ---------------------------------- |
| 91.8% |  0.2ms |   738 | `is_fstring_start`          | `./blib2to3/pgen2/tokenize.py:459` |
|  5.2% | 13.4µs |    39 | `get_features_used`         | `./black/__init__.py:1286`         |
|  3.0% |  7.6µs |    30 | `Line.is_complex_subscript` | `./black/lines.py:430`             |

##### `sorted` (`builtins`)

|     % |   Time | Calls | Caller                       | Location                                               |
| ----: | -----: | ----: | ---------------------------- | ------------------------------------------------------ |
| 81.2% |  0.2ms |    90 | `iter_params_for_processing` | `/venv/lib/python3.13/site-packages/click/core.py:147` |
| 12.0% | 25.5µs |    70 | `_stringify_ast`             | `./black/parsing.py:182`                               |
|  4.0% |  8.5µs |     3 | `Mode.get_cache_key`         | `./black/mode.py:263`                                  |
|  2.8% |  6.0µs |     2 | `parse_ast`                  | `./black/parsing.py:137`                               |

##### `getattr` (`builtins`)

|     % |   Time | Calls | Caller                                  | Location                                       |
| ----: | -----: | ----: | --------------------------------------- | ---------------------------------------------- |
| 57.1% |  0.1ms |   264 | `Visitor.visit`                         | `./black/nodes.py:152`                         |
| 17.7% | 34.9µs |   142 | `type_repr`                             | `./blib2to3/pytree.py:29`                      |
|  8.2% | 16.2µs |    32 | `_GeneratorContextManagerBase.__init__` | `/usr/local/lib/python3.13/contextlib.py:108`  |
|  7.6% | 15.1µs |   120 | `_stringify_ast`                        | `./black/parsing.py:182`                       |
|  3.8% |  7.6µs |    10 | `_ignore_error`                         | `/usr/local/lib/python3.13/pathlib/_abc.py:38` |

##### `mkdir` (`posix`)

|      % |  Time | Calls | Caller       | Location                                          |
| -----: | ----: | ----: | ------------ | ------------------------------------------------- |
| 100.0% | 0.2ms |     9 | `Path.mkdir` | `/usr/local/lib/python3.13/pathlib/_local.py:717` |

##### `compile` (`builtins`)

|      % |  Time | Calls | Caller  | Location                              |
| -----: | ----: | ----: | ------- | ------------------------------------- |
| 100.0% | 0.2ms |     2 | `parse` | `/usr/local/lib/python3.13/ast.py:30` |

##### `_count_elements` (`_collections`)

|      % |  Time | Calls | Caller           | Location                                                |
| -----: | ----: | ----: | ---------------- | ------------------------------------------------------- |
| 100.0% | 0.1ms |    66 | `Counter.update` | `/usr/local/lib/python3.13/collections/__init__.py:676` |

##### `get` (`dict`)

|     % |   Time | Calls | Caller                          | Location                                                |
| ----: | -----: | ----: | ------------------------------- | ------------------------------------------------------- |
| 27.9% | 34.3µs |   120 | `Parser.classify`               | `./blib2to3/pgen2/parse.py:324`                         |
| 18.4% | 22.7µs |    60 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763` |
| 18.3% | 22.5µs |   105 | `BracketTracker.get_open_lsqb`  | `./black/brackets.py:213`                               |
|  9.3% | 11.4µs |    30 | `Parameter.consume_value`       | `/venv/lib/python3.13/site-packages/click/core.py:2518` |
|  8.8% | 10.8µs |    30 | `Context.get_parameter_source`  | `/venv/lib/python3.13/site-packages/click/core.py:941`  |

##### `__new__` (`type`)

|     % |   Time | Calls | Caller         | Location                                          |
| ----: | -----: | ----: | -------------- | ------------------------------------------------- |
| 84.0% |  0.1ms |   264 | `Base.__new__` | `./blib2to3/pytree.py:70`                         |
| 15.5% | 18.9µs |    32 | `Path.__new__` | `/usr/local/lib/python3.13/pathlib/_local.py:505` |
|  0.5% |  0.7µs |     1 | `<lambda>`     | `<string>:1`                                      |

##### `readline` (`_io.StringIO`)

|      % |  Time | Calls | Caller            | Location                           |
| -----: | ----: | ----: | ----------------- | ---------------------------------- |
| 100.0% | 0.1ms |   332 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:554` |

#### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `Command.__call__` (`/venv/lib/python3.13/site-packages/click/core.py:1651`)

|      % |   Time |  Calls | Callee         | Location                                                |
| -----: | -----: | -----: | -------------- | ------------------------------------------------------- |
| 100.0% | 34.7ms | 34,954 | `Command.main` | `/venv/lib/python3.13/site-packages/click/core.py:1483` |

##### `Command.main` (`/venv/lib/python3.13/site-packages/click/core.py:1483`)

|     % |   Time |  Calls | Callee                           | Location                                                |
| ----: | -----: | -----: | -------------------------------- | ------------------------------------------------------- |
| 75.0% | 26.1ms | 31,666 | `Command.invoke`                 | `/venv/lib/python3.13/site-packages/click/core.py:1400` |
| 24.8% |  8.6ms |  3,260 | `Command.make_context`           | `/venv/lib/python3.13/site-packages/click/core.py:1330` |
|  0.1% | 28.3µs |      9 | `Command._main_shell_completion` | `/venv/lib/python3.13/site-packages/click/core.py:1619` |
| <0.1% | 11.9µs |      7 | `_detect_program_name`           | `/venv/lib/python3.13/site-packages/click/utils.py:550` |
| <0.1% |  3.3µs |      7 | `Context.__exit__`               | `/venv/lib/python3.13/site-packages/click/core.py:558`  |

##### `Command.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:1400`)

|      % |   Time |  Calls | Callee           | Location                                               |
| -----: | -----: | -----: | ---------------- | ------------------------------------------------------ |
| 100.0% | 26.1ms | 31,665 | `Context.invoke` | `/venv/lib/python3.13/site-packages/click/core.py:861` |

##### `Context.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:861`)

|     % |   Time |  Calls | Callee                              | Location                                                    |
| ----: | -----: | -----: | ----------------------------------- | ----------------------------------------------------------- |
| 99.9% | 26.0ms | 31,647 | `pass_context.<locals>.new_func`    | `/venv/lib/python3.13/site-packages/click/decorators.py:33` |
| <0.1% |  7.3µs |      3 | `_GeneratorContextManager.__exit__` | `/usr/local/lib/python3.13/contextlib.py:145`               |
| <0.1% |  2.5µs |      4 | `Context.__enter__`                 | `/venv/lib/python3.13/site-packages/click/core.py:553`      |
| <0.1% |  2.4µs |      3 | `Context.__exit__`                  | `/venv/lib/python3.13/site-packages/click/core.py:558`      |
| <0.1% |  1.5µs |      3 | `contextmanager.<locals>.helper`    | `/usr/local/lib/python3.13/contextlib.py:303`               |

##### `pass_context.<locals>.new_func` (`/venv/lib/python3.13/site-packages/click/decorators.py:33`)

|     % |   Time |  Calls | Callee                | Location                                                 |
| ----: | -----: | -----: | --------------------- | -------------------------------------------------------- |
| 99.9% | 26.0ms | 31,644 | `main`                | `./black/__init__.py:240`                                |
| <0.1% |  2.0µs |      2 | `get_current_context` | `/venv/lib/python3.13/site-packages/click/globals.py:20` |

##### `main` (`./black/__init__.py:240`)

|     % |   Time |  Calls | Callee         | Location                                                |
| ----: | -----: | -----: | -------------- | ------------------------------------------------------- |
| 91.3% | 23.8ms | 29,019 | `reformat_one` | `./black/__init__.py:865`                               |
|  6.4% |  1.7ms |  2,515 | `get_sources`  | `./black/__init__.py:729`                               |
|  1.5% |  0.4ms |     52 | `out`          | `./black/output.py:33`                                  |
|  0.3% |  0.1ms |     21 | `echo`         | `/venv/lib/python3.13/site-packages/click/utils.py:240` |
|  0.1% | 23.0µs |      7 | `Context.exit` | `/venv/lib/python3.13/site-packages/click/core.py:823`  |

##### `reformat_one` (`./black/__init__.py:865`)

|     % |   Time |  Calls | Callee                 | Location                  |
| ----: | -----: | -----: | ---------------------- | ------------------------- |
| 75.0% | 17.8ms | 28,648 | `format_file_in_place` | `./black/__init__.py:922` |
| 11.0% |  2.6ms |     57 | `Cache.read`           | `./black/cache.py:60`     |
| 10.3% |  2.4ms |     49 | `Report.done`          | `./black/report.py:36`    |
|  3.3% |  0.8ms |    218 | `Cache.write`          | `./black/cache.py:132`    |
|  0.2% |  0.1ms |     41 | `Cache.is_changed`     | `./black/cache.py:101`    |

##### `format_file_in_place` (`./black/__init__.py:922`)

|     % |   Time |  Calls | Callee                 | Location                   |
| ----: | -----: | -----: | ---------------------- | -------------------------- |
| 97.6% | 17.4ms | 28,602 | `format_file_contents` | `./black/__init__.py:1059` |
|  1.1% |  0.2ms |      7 | `open`                 | `_io`                      |
|  0.4% |  0.1ms |     17 | `decode_bytes`         | `./black/__init__.py:1269` |
|  0.3% | 46.2µs |      1 | `__exit__`             | `_io.TextIOWrapper`        |
|  0.2% | 40.4µs |      1 | `fromtimestamp`        | `type`                     |

##### `format_file_contents` (`./black/__init__.py:1059`)

|     % |   Time |  Calls | Callee                            | Location                   |
| ----: | -----: | -----: | --------------------------------- | -------------------------- |
| 68.3% | 11.9ms | 16,456 | `format_str`                      | `./black/__init__.py:1168` |
| 31.7% |  5.5ms | 12,145 | `check_stability_and_equivalence` | `./black/__init__.py:1042` |

##### `_format_str_once` (`./black/__init__.py:1215`)

|     % |  Time | Calls | Callee                               | Location                   |
| ----: | ----: | ----: | ------------------------------------ | -------------------------- |
| 43.1% | 6.9ms | 9,422 | `lib2to3_parse`                      | `./black/parsing.py:55`    |
| 34.7% | 5.6ms | 8,766 | `Visitor.visit`                      | `./black/nodes.py:152`     |
|  7.2% | 1.2ms | 1,482 | `transform_line`                     | `./black/linegen.py:601`   |
|  4.7% | 0.8ms | 1,821 | `detect_target_versions`             | `./black/__init__.py:1443` |
|  3.6% | 0.6ms |   957 | `EmptyLineTracker.maybe_empty_lines` | `./black/lines.py:549`     |

##### `format_str` (`./black/__init__.py:1168`)

|     % |   Time |  Calls | Callee             | Location                   |
| ----: | -----: | -----: | ------------------ | -------------------------- |
| 99.8% | 11.8ms | 16,455 | `_format_str_once` | `./black/__init__.py:1215` |

##### `Command.make_context` (`/venv/lib/python3.13/site-packages/click/core.py:1330`)

|     % |   Time | Calls | Callee                               | Location                                                |
| ----: | -----: | ----: | ------------------------------------ | ------------------------------------------------------- |
| 98.9% |  8.5ms | 3,239 | `Command.parse_args`                 | `/venv/lib/python3.13/site-packages/click/core.py:1367` |
|  0.3% | 21.9µs |     7 | `_GeneratorContextManager.__enter__` | `/usr/local/lib/python3.13/contextlib.py:136`           |
|  0.2% | 20.4µs |     3 | `Context.__init__`                   | `/venv/lib/python3.13/site-packages/click/core.py:345`  |
|  0.1% | 12.2µs |     3 | `contextmanager.<locals>.helper`     | `/usr/local/lib/python3.13/contextlib.py:303`           |
| <0.1% |  3.9µs |     6 | `_GeneratorContextManager.__exit__`  | `/usr/local/lib/python3.13/contextlib.py:145`           |

##### `Command.parse_args` (`/venv/lib/python3.13/site-packages/click/core.py:1367`)

|     % |  Time | Calls | Callee                          | Location                                                 |
| ----: | ----: | ----: | ------------------------------- | -------------------------------------------------------- |
| 60.8% | 5.2ms | 2,267 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763`  |
| 30.6% | 2.6ms |   774 | `Command.make_parser`           | `/venv/lib/python3.13/site-packages/click/core.py:1227`  |
|  3.8% | 0.3ms |    91 | `Command.get_params`            | `/venv/lib/python3.13/site-packages/click/core.py:1103`  |
|  2.1% | 0.2ms |    91 | `iter_params_for_processing`    | `/venv/lib/python3.13/site-packages/click/core.py:147`   |
|  1.3% | 0.1ms |    13 | `_OptionParser.parse_args`      | `/venv/lib/python3.13/site-packages/click/parser.py:298` |

##### `lib2to3_parse` (`./black/parsing.py:55`)

|     % |   Time | Calls | Callee                | Location                           |
| ----: | -----: | ----: | --------------------- | ---------------------------------- |
| 98.2% |  6.8ms | 9,386 | `Driver.parse_string` | `./blib2to3/pgen2/driver.py:198`   |
|  0.5% | 36.9µs |    21 | `Driver.__init__`     | `./blib2to3/pgen2/driver.py:108`   |
|  0.1% |  7.8µs |     3 | `generate_tokens`     | `./blib2to3/pgen2/tokenize.py:554` |
|  0.1% |  7.1µs |     3 | `get_grammars`        | `./black/parsing.py:24`            |
|  0.1% |  3.6µs |     3 | `isinstance`          | `builtins`                         |

##### `Driver.parse_string` (`./blib2to3/pgen2/driver.py:198`)

|     % |  Time | Calls | Callee                | Location                         |
| ----: | ----: | ----: | --------------------- | -------------------------------- |
| 99.5% | 6.8ms | 9,383 | `Driver.parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `Driver.parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

|     % |   Time | Calls | Callee                | Location                                             |
| ----: | -----: | ----: | --------------------- | ---------------------------------------------------- |
| 51.3% |  3.5ms | 5,601 | `Parser.addtoken`     | `./blib2to3/pgen2/parse.py:230`                      |
| 37.9% |  2.6ms | 3,126 | `TokenProxy.__next__` | `./blib2to3/pgen2/driver.py:80`                      |
|  1.4% |  0.1ms |   309 | `Logger.debug`        | `/usr/local/lib/python3.13/logging/__init__.py:1503` |
|  0.5% | 36.5µs |   152 | `endswith`            | `str`                                                |
|  0.2% | 11.9µs |     3 | `Parser.setup`        | `./blib2to3/pgen2/parse.py:204`                      |

##### `Visitor.visit` (`./black/nodes.py:152`)

|     % |  Time | Calls | Callee                            | Location                 |
| ----: | ----: | ----: | --------------------------------- | ------------------------ |
| 97.1% | 5.4ms | 8,575 | `LineGenerator.visit_default`     | `./black/linegen.py:134` |
| 89.7% | 5.0ms | 8,073 | `LineGenerator.visit_stmt`        | `./black/linegen.py:199` |
| 76.6% | 4.3ms | 6,843 | `LineGenerator.visit_suite`       | `./black/linegen.py:288` |
| 75.3% | 4.2ms | 6,519 | `LineGenerator.visit_simple_stmt` | `./black/linegen.py:295` |
| 12.9% | 0.7ms | 1,311 | `LineGenerator.visit_power`       | `./black/linegen.py:341` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1042`)

|     % |  Time | Calls | Callee              | Location                   |
| ----: | ----: | ----: | ------------------- | -------------------------- |
| 77.7% | 4.3ms | 8,127 | `assert_stable`     | `./black/__init__.py:1543` |
| 22.1% | 1.2ms | 4,017 | `assert_equivalent` | `./black/__init__.py:1510` |

##### `LineGenerator.visit_default` (`./black/linegen.py:134`)

|     % |   Time | Calls | Callee                             | Location                  |
| ----: | -----: | ----: | ---------------------------------- | ------------------------- |
| 99.7% |  5.4ms | 8,539 | `Visitor.visit_default`            | `./black/nodes.py:176`    |
| 34.8% |  1.9ms | 3,171 | `Line.append`                      | `./black/lines.py:52`     |
| 14.6% |  0.8ms | 1,648 | `generate_comments`                | `./black/comments.py:52`  |
|  0.7% | 40.5µs |   180 | `BracketTracker.any_open_brackets` | `./black/brackets.py:137` |
|  0.7% | 39.3µs |   243 | `isinstance`                       | `builtins`                |

##### `Visitor.visit_default` (`./black/nodes.py:176`)

|     % |  Time | Calls | Callee          | Location               |
| ----: | ----: | ----: | --------------- | ---------------------- |
| 99.8% | 5.4ms | 8,503 | `Visitor.visit` | `./black/nodes.py:152` |
|  1.0% | 0.1ms |   243 | `isinstance`    | `builtins`             |

##### `Parameter.handle_parse_result` (`/venv/lib/python3.13/site-packages/click/core.py:2763`)

|     % |  Time | Calls | Callee                              | Location                                                |
| ----: | ----: | ----: | ----------------------------------- | ------------------------------------------------------- |
| 64.5% | 3.3ms | 1,306 | `Option.process_value`              | `/venv/lib/python3.13/site-packages/click/core.py:3683` |
| 16.9% | 0.9ms |   493 | `Option.consume_value`              | `/venv/lib/python3.13/site-packages/click/core.py:3627` |
|  3.0% | 0.2ms |    90 | `contextmanager.<locals>.helper`    | `/usr/local/lib/python3.13/contextlib.py:303`           |
|  2.5% | 0.1ms |    16 | `Parameter.process_value`           | `/venv/lib/python3.13/site-packages/click/core.py:2640` |
|  1.9% | 0.1ms |    90 | `_GeneratorContextManager.__exit__` | `/usr/local/lib/python3.13/contextlib.py:145`           |

##### `LineGenerator.visit_stmt` (`./black/linegen.py:199`)

|     % |   Time | Calls | Callee                       | Location                  |
| ----: | -----: | ----: | ---------------------------- | ------------------------- |
| 97.9% |  4.9ms | 7,917 | `Visitor.visit`              | `./black/nodes.py:152`    |
| 12.7% |  0.6ms |   930 | `normalize_invisible_parens` | `./black/linegen.py:1344` |
|  0.4% | 21.6µs |    27 | `LineGenerator.line`         | `./black/linegen.py:109`  |
|  0.3% | 15.7µs |    90 | `is_name_token`              | `./black/nodes.py:974`    |

##### `LineGenerator.visit_suite` (`./black/linegen.py:288`)

|     % |  Time | Calls | Callee                        | Location                 |
| ----: | ----: | ----: | ----------------------------- | ------------------------ |
| 99.6% | 4.3ms | 6,798 | `LineGenerator.visit_default` | `./black/linegen.py:134` |
|  0.2% | 8.3µs |    12 | `is_stub_suite`               | `./black/nodes.py:796`   |

##### `assert_stable` (`./black/__init__.py:1543`)

|     % |  Time | Calls | Callee             | Location                   |
| ----: | ----: | ----: | ------------------ | -------------------------- |
| 99.8% | 4.3ms | 8,126 | `_format_str_once` | `./black/__init__.py:1215` |

##### `LineGenerator.visit_simple_stmt` (`./black/linegen.py:295`)

|     % |   Time | Calls | Callee                        | Location                 |
| ----: | -----: | ----: | ----------------------------- | ------------------------ |
| 95.0% |  4.0ms | 6,288 | `LineGenerator.visit_default` | `./black/linegen.py:134` |
|  2.3% |  0.1ms |   108 | `LineGenerator.line`          | `./black/linegen.py:109` |
|  0.7% | 31.5µs |    60 | `is_stub_suite`               | `./black/nodes.py:796`   |
|  0.3% | 11.8µs |    24 | `is_arith_like`               | `./black/nodes.py:543`   |

##### `Parser.addtoken` (`./blib2to3/pgen2/parse.py:230`)

|     % |   Time | Calls | Callee             | Location                        |
| ----: | -----: | ----: | ------------------ | ------------------------------- |
| 89.0% |  3.1ms | 4,806 | `Parser._addtoken` | `./blib2to3/pgen2/parse.py:278` |
|  4.9% |  0.2ms |   345 | `Parser.classify`  | `./blib2to3/pgen2/parse.py:324` |
|  1.0% | 35.9µs |   300 | `len`              | `builtins`                      |

##### `Parameter.process_value` (`/venv/lib/python3.13/site-packages/click/core.py:2640`)

|     % |   Time | Calls | Callee                      | Location                                                |
| ----: | -----: | ----: | --------------------------- | ------------------------------------------------------- |
| 59.7% |  2.0ms |   655 | `read_pyproject_toml`       | `./black/__init__.py:119`                               |
| 22.2% |  0.7ms |   357 | `validate_regex`            | `./black/__init__.py:229`                               |
|  9.3% |  0.3ms |   127 | `Parameter.type_cast_value` | `/venv/lib/python3.13/site-packages/click/core.py:2566` |
|  1.7% |  0.1ms |    27 | `Context.__exit__`          | `/venv/lib/python3.13/site-packages/click/core.py:558`  |
|  1.2% | 38.9µs |    36 | `Context.__enter__`         | `/venv/lib/python3.13/site-packages/click/core.py:553`  |

##### `Option.process_value` (`/venv/lib/python3.13/site-packages/click/core.py:3683`)

|     % |   Time | Calls | Callee                    | Location                                                |
| ----: | -----: | ----: | ------------------------- | ------------------------------------------------------- |
| 96.6% |  3.2ms | 1,247 | `Parameter.process_value` | `/venv/lib/python3.13/site-packages/click/core.py:2640` |
|  0.8% | 28.3µs |    30 | `Option.is_bool_flag`     | `/venv/lib/python3.13/site-packages/click/core.py:3060` |

##### `Parser._addtoken` (`./blib2to3/pgen2/parse.py:278`)

|     % |  Time | Calls | Callee         | Location                        |
| ----: | ----: | ----: | -------------- | ------------------------------- |
| 32.8% | 1.0ms | 2,772 | `Parser.pop`   | `./blib2to3/pgen2/parse.py:386` |
| 20.5% | 0.6ms |   900 | `Parser.shift` | `./blib2to3/pgen2/parse.py:361` |
| 11.8% | 0.4ms |   984 | `Parser.push`  | `./blib2to3/pgen2/parse.py:374` |

##### `echo` (`/venv/lib/python3.13/site-packages/click/utils.py:240`)

|     % |   Time | Calls | Callee                                   | Location                                                  |
| ----: | -----: | ----: | ---------------------------------------- | --------------------------------------------------------- |
| 94.1% |  2.7ms |     4 | `write`                                  | `_io.TextIOWrapper`                                       |
|  1.8% |  0.1ms |    34 | `_make_cached_stream_func.<locals>.func` | `/venv/lib/python3.13/site-packages/click/_compat.py:553` |
|  1.2% | 33.8µs |    28 | `should_strip_ansi`                      | `/venv/lib/python3.13/site-packages/click/_compat.py:502` |
|  0.8% | 23.8µs |     8 | `strip_ansi`                             | `/venv/lib/python3.13/site-packages/click/_compat.py:491` |
|  0.5% | 13.7µs |    12 | `resolve_color_default`                  | `/venv/lib/python3.13/site-packages/click/globals.py:54`  |

##### `out` (`./black/output.py:33`)

|     % |  Time | Calls | Callee | Location               |
| ----: | ----: | ----: | ------ | ---------------------- |
| 99.6% | 2.8ms |    96 | `_out` | `./black/output.py:15` |

##### `next` (`builtins`)

|     % |   Time | Calls | Callee                         | Location                                               |
| ----: | -----: | ----: | ------------------------------ | ------------------------------------------------------ |
| 89.5% |  2.4ms | 2,816 | `generate_tokens`              | `./blib2to3/pgen2/tokenize.py:554`                     |
|  1.9% |  0.1ms |    30 | `hug_power_op`                 | `./black/trans.py:81`                                  |
|  0.8% | 22.3µs |    23 | `_RandomNameSequence.__next__` | `/usr/local/lib/python3.13/tempfile.py:155`            |
|  0.7% | 19.8µs |     9 | `Context.scope`                | `/venv/lib/python3.13/site-packages/click/core.py:572` |
|  0.5% | 12.4µs |    61 | `augment_usage_errors`         | `/venv/lib/python3.13/site-packages/click/core.py:128` |

##### `Command.make_parser` (`/venv/lib/python3.13/site-packages/click/core.py:1227`)

|     % |  Time | Calls | Callee                   | Location                                                 |
| ----: | ----: | ----: | ------------------------ | -------------------------------------------------------- |
| 59.3% | 1.5ms |   316 | `Command.get_params`     | `/venv/lib/python3.13/site-packages/click/core.py:1103`  |
| 38.0% | 1.0ms |   452 | `Option.add_to_parser`   | `/venv/lib/python3.13/site-packages/click/core.py:3325`  |
|  0.3% | 8.8µs |     4 | `Argument.add_to_parser` | `/venv/lib/python3.13/site-packages/click/core.py:3800`  |
|  0.1% | 3.4µs |     1 | `_OptionParser.__init__` | `/venv/lib/python3.13/site-packages/click/parser.py:241` |

##### `compile` (`/usr/local/lib/python3.13/re/__init__.py:287`)

|     % |  Time | Calls | Callee     | Location                                       |
| ----: | ----: | ----: | ---------- | ---------------------------------------------- |
| 99.7% | 2.0ms | 2,559 | `_compile` | `/usr/local/lib/python3.13/re/__init__.py:330` |

##### `_compile` (`/usr/local/lib/python3.13/re/__init__.py:330`)

|     % |   Time | Calls | Callee         | Location                                        |
| ----: | -----: | ----: | -------------- | ----------------------------------------------- |
| 95.0% |  1.9ms | 2,521 | `compile`      | `/usr/local/lib/python3.13/re/_compiler.py:743` |
|  1.5% | 30.0µs |    22 | `Flag.__and__` | `/usr/local/lib/python3.13/enum.py:1609`        |
|  0.4% |  8.4µs |     4 | `isinstance`   | `builtins`                                      |
|  0.3% |  6.2µs |     4 | `isstring`     | `/usr/local/lib/python3.13/re/_compiler.py:573` |
|  0.1% |  1.5µs |     2 | `pop`          | `dict`                                          |

##### `Command.get_params` (`/venv/lib/python3.13/site-packages/click/core.py:1103`)

|     % |   Time | Calls | Callee                                  | Location                                                |
| ----: | -----: | ----: | --------------------------------------- | ------------------------------------------------------- |
| 73.5% |  1.4ms |   263 | `Command.get_help_option`               | `/venv/lib/python3.13/site-packages/click/core.py:1193` |
| 18.7% |  0.3ms |   134 | `Counter.__init__`                      | `/usr/local/lib/python3.13/collections/__init__.py:602` |
|  0.6% | 11.0µs |     2 | `Command.get_params.<locals>.<genexpr>` | `/venv/lib/python3.13/site-packages/click/core.py:1115` |
|  0.4% |  7.0µs |     2 | `Command.get_params.<locals>.<genexpr>` | `/venv/lib/python3.13/site-packages/click/core.py:1130` |
|  0.3% |  5.2µs |     4 | `items`                                 | `Counter`                                               |

##### `compile` (`/usr/local/lib/python3.13/re/_compiler.py:743`)

|     % |  Time | Calls | Callee         | Location                                        |
| ----: | ----: | ----: | -------------- | ----------------------------------------------- |
| 62.9% | 1.2ms | 1,577 | `parse`        | `/usr/local/lib/python3.13/re/_parser.py:970`   |
| 35.1% | 0.7ms |   926 | `_code`        | `/usr/local/lib/python3.13/re/_compiler.py:576` |
|  0.2% | 4.2µs |     2 | `compile`      | `_sre`                                          |
|  0.1% | 1.5µs |     4 | `isstring`     | `/usr/local/lib/python3.13/re/_compiler.py:573` |
|  0.1% | 1.3µs |     8 | `State.groups` | `/usr/local/lib/python3.13/re/_parser.py:82`    |

##### `Command.get_help_option` (`/venv/lib/python3.13/site-packages/click/core.py:1193`)

|     % |  Time | Calls | Callee                          | Location                                                     |
| ----: | ----: | ----: | ------------------------------- | ------------------------------------------------------------ |
| 57.8% | 0.8ms |    77 | `option.<locals>.decorator`     | `/venv/lib/python3.13/site-packages/click/decorators.py:373` |
| 26.8% | 0.4ms |    97 | `help_option`                   | `/venv/lib/python3.13/site-packages/click/decorators.py:601` |
| 13.7% | 0.2ms |    84 | `Command.get_help_option_names` | `/venv/lib/python3.13/site-packages/click/core.py:1178`      |
|  0.1% | 1.9µs |     2 | `ModuleSpec.parent`             | `<frozen importlib._bootstrap>:645`                          |
| <0.1% | 0.5µs |     1 | `pop`                           | `list`                                                       |

##### `isinstance` (`builtins`)

|     % |  Time | Calls | Callee                      | Location           |
| ----: | ----: | ----: | --------------------------- | ------------------ |
| 30.3% | 0.4ms |   129 | `ABCMeta.__instancecheck__` | `<frozen abc>:117` |

##### `parse` (`/usr/local/lib/python3.13/re/_parser.py:970`)

|     % |   Time | Calls | Callee               | Location                                      |
| ----: | -----: | ----: | -------------------- | --------------------------------------------- |
| 95.8% |  1.1ms | 1,563 | `_parse_sub`         | `/usr/local/lib/python3.13/re/_parser.py:451` |
|  1.2% | 13.8µs |     6 | `Tokenizer.__init__` | `/usr/local/lib/python3.13/re/_parser.py:230` |
|  0.3% |  3.7µs |     4 | `fix_flags`          | `/usr/local/lib/python3.13/re/_parser.py:954` |
|  0.1% |  1.4µs |     2 | `State.__init__`     | `/usr/local/lib/python3.13/re/_parser.py:76`  |

##### `stat` (`posix`)

|     % |  Time | Calls | Callee                | Location                                          |
| ----: | ----: | ----: | --------------------- | ------------------------------------------------- |
| 37.4% | 0.4ms |   241 | `PurePath.__fspath__` | `/usr/local/lib/python3.13/pathlib/_local.py:166` |

##### `_parse_sub` (`/usr/local/lib/python3.13/re/_parser.py:451`)

|     % |   Time | Calls | Callee                   | Location                                      |
| ----: | -----: | ----: | ------------------------ | --------------------------------------------- |
| 95.8% |  1.1ms | 1,551 | `_parse`                 | `/usr/local/lib/python3.13/re/_parser.py:511` |
|  2.3% | 26.1µs |    36 | `SubPattern.__getitem__` | `/usr/local/lib/python3.13/re/_parser.py:167` |
|  1.3% | 14.8µs |    42 | `Tokenizer.match`        | `/usr/local/lib/python3.13/re/_parser.py:255` |
|  1.1% | 12.4µs |    36 | `SubPattern.__len__`     | `/usr/local/lib/python3.13/re/_parser.py:163` |
|  0.4% |  4.6µs |    10 | `len`                    | `builtins`                                    |

##### `Path.stat` (`/usr/local/lib/python3.13/pathlib/_local.py:510`)

|     % |  Time | Calls | Callee | Location |
| ----: | ----: | ----: | ------ | -------- |
| 98.4% | 1.1ms |   255 | `stat` | `posix`  |

##### `_parse` (`/usr/local/lib/python3.13/re/_parser.py:511`)

|     % |  Time | Calls | Callee                   | Location                                      |
| ----: | ----: | ----: | ------------------------ | --------------------------------------------- |
| 78.6% | 0.8ms | 1,371 | `_parse_sub`             | `/usr/local/lib/python3.13/re/_parser.py:451` |
| 14.1% | 0.2ms |   116 | `State.closegroup`       | `/usr/local/lib/python3.13/re/_parser.py:97`  |
|  9.6% | 0.1ms |   306 | `Tokenizer.get`          | `/usr/local/lib/python3.13/re/_parser.py:260` |
|  7.2% | 0.1ms |   304 | `SubPattern.append`      | `/usr/local/lib/python3.13/re/_parser.py:175` |
|  6.9% | 0.1ms |   313 | `SubPattern.__getitem__` | `/usr/local/lib/python3.13/re/_parser.py:167` |

##### `join` (`str`)

|     % |  Time | Calls | Callee           | Location                 |
| ----: | ----: | ----: | ---------------- | ------------------------ |
| 90.2% | 0.9ms | 3,966 | `_stringify_ast` | `./black/parsing.py:182` |

##### `Option.add_to_parser` (`/venv/lib/python3.13/site-packages/click/core.py:3325`)

|     % |   Time | Calls | Callee                         | Location                                                 |
| ----: | -----: | ----: | ------------------------------ | -------------------------------------------------------- |
| 85.0% |  0.8ms |   380 | `_OptionParser.add_option`     | `/venv/lib/python3.13/site-packages/click/parser.py:265` |
|  1.7% | 16.7µs |    30 | `Option.is_bool_flag`          | `/venv/lib/python3.13/site-packages/click/core.py:3060`  |
|  0.5% |  4.9µs |    13 | `Option.flag_activation_value` | `/venv/lib/python3.13/site-packages/click/core.py:3069`  |

##### `Option.consume_value` (`/venv/lib/python3.13/site-packages/click/core.py:3627`)

|     % |   Time | Calls | Callee                    | Location                                                |
| ----: | -----: | ----: | ------------------------- | ------------------------------------------------------- |
| 66.8% |  0.6ms |   450 | `Parameter.consume_value` | `/venv/lib/python3.13/site-packages/click/core.py:2518` |
|  5.5% | 48.4µs |    14 | `isinstance`              | `builtins`                                              |

##### `_OptionParser.add_option` (`/venv/lib/python3.13/site-packages/click/parser.py:265`)

|     % |   Time | Calls | Callee             | Location                                                 |
| ----: | -----: | ----: | ------------------ | -------------------------------------------------------- |
| 63.0% |  0.5ms |   277 | `_Option.__init__` | `/venv/lib/python3.13/site-packages/click/parser.py:128` |
|  4.4% | 37.3µs |    31 | `update`           | `set`                                                    |
|  1.6% | 13.5µs |    41 | `_normalize_opt`   | `/venv/lib/python3.13/site-packages/click/parser.py:120` |

##### `option.<locals>.decorator` (`/venv/lib/python3.13/site-packages/click/decorators.py:373`)

|     % |  Time | Calls | Callee            | Location                                                     |
| ----: | ----: | ----: | ----------------- | ------------------------------------------------------------ |
| 97.6% | 0.8ms |    73 | `Option.__init__` | `/venv/lib/python3.13/site-packages/click/core.py:2983`      |
|  0.6% | 4.5µs |     3 | `_param_memo`     | `/venv/lib/python3.13/site-packages/click/decorators.py:314` |

##### `Option.__init__` (`/venv/lib/python3.13/site-packages/click/core.py:2983`)

|     % |   Time | Calls | Callee                    | Location                                                |
| ----: | -----: | ----: | ------------------------- | ------------------------------------------------------- |
| 92.3% |  0.7ms |    65 | `Parameter.__init__`      | `/venv/lib/python3.13/site-packages/click/core.py:2328` |
|  1.6% | 12.2µs |     5 | `Option._validate`        | `/venv/lib/python3.13/site-packages/click/core.py:3178` |
|  0.6% |  5.0µs |     1 | `Option._pick_type`       | `/venv/lib/python3.13/site-packages/click/core.py:3115` |
|  0.3% |  2.3µs |     1 | `Option._infer_flag_kind` | `/venv/lib/python3.13/site-packages/click/core.py:3082` |

##### `Parameter.__init__` (`/venv/lib/python3.13/site-packages/click/core.py:2328`)

|     % |   Time | Calls | Callee                | Location                                                 |
| ----: | -----: | ----: | --------------------- | -------------------------------------------------------- |
| 87.0% |  0.6ms |    47 | `convert_type`        | `/venv/lib/python3.13/site-packages/click/types.py:1356` |
|  7.4% |  0.1ms |     5 | `cleandoc`            | `/usr/local/lib/python3.13/inspect.py:902`               |
|  1.8% | 12.6µs |    12 | `Option._parse_decls` | `/venv/lib/python3.13/site-packages/click/core.py:3264`  |

##### `_code` (`/usr/local/lib/python3.13/re/_compiler.py:576`)

|     % |  Time | Calls | Callee          | Location                                        |
| ----: | ----: | ----: | --------------- | ----------------------------------------------- |
| 81.3% | 0.5ms |   866 | `_compile`      | `/usr/local/lib/python3.13/re/_compiler.py:37`  |
| 14.4% | 0.1ms |    56 | `_compile_info` | `/usr/local/lib/python3.13/re/_compiler.py:514` |
|  0.1% | 0.4µs |     2 | `append`        | `list`                                          |

##### `PurePath.__str__` (`/usr/local/lib/python3.13/pathlib/_local.py:227`)

|     % |   Time | Calls | Callee                          | Location                                          |
| ----: | -----: | ----: | ------------------------------- | ------------------------------------------------- |
| 68.0% |  0.4ms |   215 | `PurePath.drive`                | `/usr/local/lib/python3.13/pathlib/_local.py:289` |
|  7.4% | 39.7µs |    32 | `PurePath._format_parsed_parts` | `/usr/local/lib/python3.13/pathlib/_local.py:237` |
|  0.4% |  2.2µs |    16 | `PurePath.root`                 | `/usr/local/lib/python3.13/pathlib/_local.py:298` |
|  0.4% |  2.0µs |    16 | `PurePath._tail`                | `/usr/local/lib/python3.13/pathlib/_local.py:307` |

##### `_compile` (`/usr/local/lib/python3.13/re/_compiler.py:37`)

|     % |   Time | Calls | Callee                   | Location                                        |
| ----: | -----: | ----: | ------------------------ | ----------------------------------------------- |
| 96.3% |  0.5ms |   847 | `_compile`               | `/usr/local/lib/python3.13/re/_compiler.py:37`  |
| 22.2% |  0.1ms |   346 | `SubPattern.__getitem__` | `/usr/local/lib/python3.13/re/_parser.py:167`   |
| 16.9% |  0.1ms |   399 | `append`                 | `list`                                          |
|  2.0% | 10.5µs |    86 | `len`                    | `builtins`                                      |
|  0.9% |  5.0µs |     6 | `_simple`                | `/usr/local/lib/python3.13/re/_compiler.py:401` |

##### `PathBase.exists` (`/usr/local/lib/python3.13/pathlib/_abc.py:442`)

|     % |  Time | Calls | Callee          | Location                                          |
| ----: | ----: | ----: | --------------- | ------------------------------------------------- |
| 95.7% | 0.5ms |    77 | `Path.stat`     | `/usr/local/lib/python3.13/pathlib/_local.py:510` |
|  1.4% | 6.9µs |     6 | `_ignore_error` | `/usr/local/lib/python3.13/pathlib/_abc.py:38`    |

##### `PathBase.is_file` (`/usr/local/lib/python3.13/pathlib/_abc.py:476`)

|     % |  Time | Calls | Callee          | Location                                          |
| ----: | ----: | ----: | --------------- | ------------------------------------------------- |
| 93.8% | 0.4ms |   128 | `Path.stat`     | `/usr/local/lib/python3.13/pathlib/_local.py:510` |
|  1.7% | 8.2µs |    10 | `_ignore_error` | `/usr/local/lib/python3.13/pathlib/_abc.py:38`    |
|  0.1% | 0.5µs |     1 | `S_ISREG`       | `_stat`                                           |

##### `PurePath.__fspath__` (`/usr/local/lib/python3.13/pathlib/_local.py:166`)

|     % |  Time | Calls | Callee             | Location                                          |
| ----: | ----: | ----: | ------------------ | ------------------------------------------------- |
| 88.7% | 0.4ms |   238 | `PurePath.__str__` | `/usr/local/lib/python3.13/pathlib/_local.py:227` |

##### `PurePath.drive` (`/usr/local/lib/python3.13/pathlib/_local.py:289`)

|     % |  Time | Calls | Callee                 | Location                                          |
| ----: | ----: | ----: | ---------------------- | ------------------------------------------------- |
| 44.2% | 0.2ms |    86 | `PurePath._parse_path` | `/usr/local/lib/python3.13/pathlib/_local.py:257` |
| 35.2% | 0.1ms |   130 | `PurePath._raw_path`   | `/usr/local/lib/python3.13/pathlib/_local.py:277` |

##### `ABCMeta.__instancecheck__` (`<frozen abc>:117`)

|     % |  Time | Calls | Callee               | Location |
| ----: | ----: | ----: | -------------------- | -------- |
| 97.0% | 0.4ms |   119 | `_abc_instancecheck` | `_abc`   |

##### `_abc_instancecheck` (`_abc`)

|     % |  Time | Calls | Callee                      | Location           |
| ----: | ----: | ----: | --------------------------- | ------------------ |
| 85.3% | 0.3ms |   109 | `ABCMeta.__subclasscheck__` | `<frozen abc>:121` |

##### `gettext` (`/usr/local/lib/python3.13/gettext.py:630`)

|     % |  Time | Calls | Callee     | Location                                   |
| ----: | ----: | ----: | ---------- | ------------------------------------------ |
| 99.1% | 0.3ms |    89 | `dgettext` | `/usr/local/lib/python3.13/gettext.py:590` |

##### `Counter.__init__` (`/usr/local/lib/python3.13/collections/__init__.py:602`)

|     % |  Time | Calls | Callee           | Location                                                |
| ----: | ----: | ----: | ---------------- | ------------------------------------------------------- |
| 85.3% | 0.3ms |   130 | `Counter.update` | `/usr/local/lib/python3.13/collections/__init__.py:676` |

##### `dgettext` (`/usr/local/lib/python3.13/gettext.py:590`)

|     % |  Time | Calls | Callee        | Location                                   |
| ----: | ----: | ----: | ------------- | ------------------------------------------ |
| 98.1% | 0.3ms |    87 | `translation` | `/usr/local/lib/python3.13/gettext.py:531` |
|  0.1% | 0.2µs |     1 | `get`         | `dict`                                     |

##### `translation` (`/usr/local/lib/python3.13/gettext.py:531`)

|     % |  Time | Calls | Callee | Location                                   |
| ----: | ----: | ----: | ------ | ------------------------------------------ |
| 97.1% | 0.3ms |    86 | `find` | `/usr/local/lib/python3.13/gettext.py:491` |

##### `find` (`/usr/local/lib/python3.13/gettext.py:491`)

|     % |   Time | Calls | Callee         | Location                                   |
| ----: | -----: | ----: | -------------- | ------------------------------------------ |
| 41.6% |  0.1ms |    44 | `_expand_lang` | `/usr/local/lib/python3.13/gettext.py:234` |
| 26.4% |  0.1ms |    22 | `Mapping.get`  | `<frozen _collections_abc>:808`            |
| 12.0% | 39.7µs |     2 | `exists`       | `<frozen genericpath>:16`                  |
|  4.7% | 15.7µs |    13 | `join`         | `<frozen posixpath>:72`                    |
|  0.3% |  1.0µs |     3 | `append`       | `list`                                     |

##### `open` (`_io`)

|     % |  Time | Calls | Callee                               | Location                                          |
| ----: | ----: | ----: | ------------------------------------ | ------------------------------------------------- |
| 26.8% | 0.1ms |    41 | `NamedTemporaryFile.<locals>.opener` | `/usr/local/lib/python3.13/tempfile.py:632`       |
|  1.8% | 5.6µs |     6 | `PurePath.__fspath__`                | `/usr/local/lib/python3.13/pathlib/_local.py:166` |
|  0.2% | 0.6µs |     1 | `IncrementalEncoder.__init__`        | `<frozen codecs>:189`                             |

##### `len` (`builtins`)

|    % |  Time | Calls | Callee                 | Location                                         |
| ---: | ----: | ----: | ---------------------- | ------------------------------------------------ |
| 2.8% | 8.8µs |    32 | `_PathParents.__len__` | `/usr/local/lib/python3.13/pathlib/_local.py:41` |
| 2.7% | 8.5µs |    52 | `SubPattern.__len__`   | `/usr/local/lib/python3.13/re/_parser.py:163`    |

##### `_abc_subclasscheck` (`_abc`)

|     % |   Time | Calls | Callee                        | Location                        |
| ----: | -----: | ----: | ----------------------------- | ------------------------------- |
| 71.3% |  0.2ms |    86 | `ABCMeta.__subclasscheck__`   | `<frozen abc>:121`              |
|  4.4% | 13.2µs |     4 | `Iterable.__subclasshook__`   | `<frozen _collections_abc>:292` |
|  2.4% |  7.2µs |    16 | `Collection.__subclasshook__` | `<frozen _collections_abc>:439` |
|  1.6% |  4.8µs |     2 | `PathLike.__subclasshook__`   | `<frozen os>:1127`              |
|  0.4% |  1.1µs |     3 | `Reversible.__subclasshook__` | `<frozen _collections_abc>:345` |

##### `any` (`builtins`)

|     % |  Time | Calls | Callee                                         | Location                           |
| ----: | ----: | ----: | ---------------------------------------------- | ---------------------------------- |
| 61.8% | 0.2ms |   729 | `is_fstring_start.<locals>.<genexpr>`          | `./blib2to3/pgen2/tokenize.py:460` |
|  1.9% | 4.9µs |    30 | `get_features_used.<locals>.<genexpr>`         | `./black/__init__.py:1403`         |
|  1.5% | 3.7µs |    24 | `Line.is_complex_subscript.<locals>.<genexpr>` | `./black/lines.py:445`             |

##### `sorted` (`builtins`)

|     % |  Time | Calls | Callee                                         | Location                                               |
| ----: | ----: | ----: | ---------------------------------------------- | ------------------------------------------------------ |
| 69.4% | 0.1ms |    89 | `iter_params_for_processing.<locals>.sort_key` | `/venv/lib/python3.13/site-packages/click/core.py:163` |
|  0.2% | 0.3µs |     1 | `Mode.get_cache_key.<locals>.<genexpr>`        | `./black/mode.py:276`                                  |

##### `mkdir` (`posix`)

|    % |  Time | Calls | Callee                | Location                                          |
| ---: | ----: | ----: | --------------------- | ------------------------------------------------- |
| 1.8% | 3.2µs |     6 | `PurePath.__fspath__` | `/usr/local/lib/python3.13/pathlib/_local.py:166` |

##### `_count_elements` (`_collections`)

|     % |   Time | Calls | Callee                                  | Location                                                |
| ----: | -----: | ----: | --------------------------------------- | ------------------------------------------------------- |
| 27.8% | 38.5µs |    62 | `Command.get_params.<locals>.<genexpr>` | `/venv/lib/python3.13/site-packages/click/core.py:1129` |

## Hottest call stacks

Call stacks with the most time spent in their leaf frame.

Common call stack: `Command.main` (`/venv/lib/python3.13/site-packages/click/core.py:1483`) ← `Command.__call__` (1651)

|    % |  Time | Calls | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ---: | ----: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 7.1% | 2.5ms |     1 | `Mode.get_cache_key` (`./black/mode.py:263`) ← `get_cache_file` (`./black/cache.py:50`) ← `Cache.read` (60) ← `reformat_one` (`./black/__init__.py:865`) ← `main` (240) ← `pass_context.<locals>.new_func` (`/venv/lib/python3.13/site-packages/click/decorators.py:33`) ← `Context.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:861`) ← `Command.invoke` (1400)                                                                                                                                                                                                                                                                                                                            |
| 6.7% | 2.3ms |     1 | `write` (`_io.TextIOWrapper`) ← `echo` (`/venv/lib/python3.13/site-packages/click/utils.py:240`) ← `_out` (`./black/output.py:15`) ← `out` (33) ← `Report.done` (`./black/report.py:36`) ← `reformat_one` (`./black/__init__.py:865`) ← `main` (240) ← `pass_context.<locals>.new_func` (`/venv/lib/python3.13/site-packages/click/decorators.py:33`) ← `Context.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:861`) ← `Command.invoke` (1400)                                                                                                                                                                                                                                               |
| 2.3% | 0.8ms |   100 | `Parser._addtoken` (`./blib2to3/pgen2/parse.py:278`) ← `Parser.addtoken` (230) ← `Driver.parse_tokens` (`./blib2to3/pgen2/driver.py:114`) ← `Driver.parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `pass_context.<locals>.new_func` (`/venv/lib/python3.13/site-packages/click/decorators.py:33`) ← `Context.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:861`) ← `Command.invoke` (1400)                                                                                                   |
| 2.1% | 0.7ms |   103 | `generate_tokens` (`./blib2to3/pgen2/tokenize.py:554`) ← `next` (`builtins`) ← `TokenProxy.__next__` (`./blib2to3/pgen2/driver.py:80`) ← `Driver.parse_tokens` (114) ← `Driver.parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `pass_context.<locals>.new_func` (`/venv/lib/python3.13/site-packages/click/decorators.py:33`) ← `Context.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:861`) ← `Command.invoke` (1400)                                                                        |
| 1.9% | 0.6ms |   288 | `match` (`re.Pattern`) ← `generate_tokens` (`./blib2to3/pgen2/tokenize.py:554`) ← `next` (`builtins`) ← `TokenProxy.__next__` (`./blib2to3/pgen2/driver.py:80`) ← `Driver.parse_tokens` (114) ← `Driver.parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `pass_context.<locals>.new_func` (`/venv/lib/python3.13/site-packages/click/decorators.py:33`) ← `Context.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:861`) ← `Command.invoke` (1400)                                               |
| 1.3% | 0.4ms |    30 | `Parameter.handle_parse_result` (`/venv/lib/python3.13/site-packages/click/core.py:2763`) ← `Command.parse_args` (1367) ← `Command.make_context` (1330)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 1.2% | 0.4ms |     2 | `isinstance` (`builtins`) ← `convert_type` (`/venv/lib/python3.13/site-packages/click/types.py:1356`) ← `Parameter.__init__` (`/venv/lib/python3.13/site-packages/click/core.py:2328`) ← `Option.__init__` (2983) ← `option.<locals>.decorator` (`/venv/lib/python3.13/site-packages/click/decorators.py:373`) ← `Command.get_help_option` (`/venv/lib/python3.13/site-packages/click/core.py:1193`) ← `Command.get_params` (1103) ← `Command.make_parser` (1227) ← `Command.parse_args` (1367) ← `Command.make_context` (1330)                                                                                                                                                                           |
| 1.2% | 0.4ms |     2 | `Driver.parse_tokens` (`./blib2to3/pgen2/driver.py:114`) ← `Driver.parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `pass_context.<locals>.new_func` (`/venv/lib/python3.13/site-packages/click/decorators.py:33`) ← `Context.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:861`) ← `Command.invoke` (1400)                                                                                                                                                                                    |
| 1.0% | 0.3ms |   330 | `Parser.pop` (`./blib2to3/pgen2/parse.py:386`) ← `Parser._addtoken` (278) ← `Parser.addtoken` (230) ← `Driver.parse_tokens` (`./blib2to3/pgen2/driver.py:114`) ← `Driver.parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `pass_context.<locals>.new_func` (`/venv/lib/python3.13/site-packages/click/decorators.py:33`) ← `Context.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:861`) ← `Command.invoke` (1400)                                                                              |
| 0.9% | 0.3ms |    31 | `_Option.__init__` (`/venv/lib/python3.13/site-packages/click/parser.py:128`) ← `_OptionParser.add_option` (265) ← `Option.add_to_parser` (`/venv/lib/python3.13/site-packages/click/core.py:3325`) ← `Command.make_parser` (1227) ← `Command.parse_args` (1367) ← `Command.make_context` (1330)                                                                                                                                                                                                                                                                                                                                                                                                          |
| 0.8% | 0.3ms |     2 | `stat` (`posix`) ← `Path.stat` (`/usr/local/lib/python3.13/pathlib/_local.py:510`) ← `PathBase.exists` (`/usr/local/lib/python3.13/pathlib/_abc.py:442`) ← `find_project_root` (`./black/files.py:53`) ← `find_pyproject_toml` (105) ← `read_pyproject_toml` (`./black/__init__.py:119`) ← `Parameter.process_value` (`/venv/lib/python3.13/site-packages/click/core.py:2640`) ← `Option.process_value` (3683) ← `Parameter.handle_parse_result` (2763) ← `Command.parse_args` (1367) ← `Command.make_context` (1330)                                                                                                                                                                                     |
| 0.8% | 0.3ms |     2 | `write` (`_io.TextIOWrapper`) ← `echo` (`/venv/lib/python3.13/site-packages/click/utils.py:240`) ← `_out` (`./black/output.py:15`) ← `out` (33) ← `main` (`./black/__init__.py:240`) ← `pass_context.<locals>.new_func` (`/venv/lib/python3.13/site-packages/click/decorators.py:33`) ← `Context.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:861`) ← `Command.invoke` (1400)                                                                                                                                                                                                                                                                                                               |
| 0.8% | 0.3ms |    50 | `Parser._addtoken` (`./blib2to3/pgen2/parse.py:278`) ← `Parser.addtoken` (230) ← `Driver.parse_tokens` (`./blib2to3/pgen2/driver.py:114`) ← `Driver.parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `assert_stable` (1543) ← `check_stability_and_equivalence` (1042) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `pass_context.<locals>.new_func` (`/venv/lib/python3.13/site-packages/click/decorators.py:33`) ← `Context.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:861`) ← `Command.invoke` (1400)                                                     |
| 0.8% | 0.3ms |   144 | `match` (`re.Pattern`) ← `generate_tokens` (`./blib2to3/pgen2/tokenize.py:554`) ← `next` (`builtins`) ← `TokenProxy.__next__` (`./blib2to3/pgen2/driver.py:80`) ← `Driver.parse_tokens` (114) ← `Driver.parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `assert_stable` (1543) ← `check_stability_and_equivalence` (1042) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `pass_context.<locals>.new_func` (`/venv/lib/python3.13/site-packages/click/decorators.py:33`) ← `Context.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:861`) ← `Command.invoke` (1400) |
| 0.8% | 0.3ms |    31 | `_OptionParser.add_option` (`/venv/lib/python3.13/site-packages/click/parser.py:265`) ← `Option.add_to_parser` (`/venv/lib/python3.13/site-packages/click/core.py:3325`) ← `Command.make_parser` (1227) ← `Command.parse_args` (1367) ← `Command.make_context` (1330)                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 0.7% | 0.3ms |    19 | `_parse` (`/usr/local/lib/python3.13/re/_parser.py:511`) ← `_parse_sub` (451) ← `_parse` (511) ← `_parse_sub` (451) ← `parse` (970) ← `compile` (`/usr/local/lib/python3.13/re/_compiler.py:743`) ← `_compile` (`/usr/local/lib/python3.13/re/__init__.py:330`) ← `compile` (287) ← `re_compile_maybe_verbose` (`./black/__init__.py:218`) ← `get_sources` (729) ← `main` (240) ← `pass_context.<locals>.new_func` (`/venv/lib/python3.13/site-packages/click/decorators.py:33`) ← `Context.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:861`) ← `Command.invoke` (1400)                                                                                                                    |
| 0.7% | 0.3ms |     2 | `get_features_used` (`./black/__init__.py:1286`) ← `detect_target_versions` (1443) ← `_format_str_once` (1215) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `pass_context.<locals>.new_func` (`/venv/lib/python3.13/site-packages/click/decorators.py:33`) ← `Context.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:861`) ← `Command.invoke` (1400)                                                                                                                                                                                                                                                          |
| 0.7% | 0.2ms |    29 | `Option.consume_value` (`/venv/lib/python3.13/site-packages/click/core.py:3627`) ← `Parameter.handle_parse_result` (2763) ← `Command.parse_args` (1367) ← `Command.make_context` (1330)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 0.7% | 0.2ms |   328 | `Parser.push` (`./blib2to3/pgen2/parse.py:374`) ← `Parser._addtoken` (278) ← `Parser.addtoken` (230) ← `Driver.parse_tokens` (`./blib2to3/pgen2/driver.py:114`) ← `Driver.parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `pass_context.<locals>.new_func` (`/venv/lib/python3.13/site-packages/click/decorators.py:33`) ← `Context.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:861`) ← `Command.invoke` (1400)                                                                             |
| 0.6% | 0.2ms |    52 | `generate_tokens` (`./blib2to3/pgen2/tokenize.py:554`) ← `next` (`builtins`) ← `TokenProxy.__next__` (`./blib2to3/pgen2/driver.py:80`) ← `Driver.parse_tokens` (114) ← `Driver.parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `assert_stable` (1543) ← `check_stability_and_equivalence` (1042) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `pass_context.<locals>.new_func` (`/venv/lib/python3.13/site-packages/click/decorators.py:33`) ← `Context.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:861`) ← `Command.invoke` (1400)                          |
