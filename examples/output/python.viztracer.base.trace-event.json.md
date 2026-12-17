# Execution time profile

Spent 23.2ms.

| Category         |     % |   Time |
| ---------------- | ----: | -----: |
| Ours             | 69.0% | 16.0ms |
| Native           | 18.0% |  4.2ms |
| Standard library |  8.3% |  1.9ms |
| Third-party      |  4.7% |  1.1ms |

Paths starting with `./` or `../` are relative to `/src/black/src/`.

## Hottest functions

### Self time

Functions with the most time spent within the function body, excluding callees.

|     % |  Time | Function                         | Location                           |
| ----: | ----: | -------------------------------- | ---------------------------------- |
| 15.8% | 3.7ms | `Base.leaves`                    | `./blib2to3/pytree.py:221`         |
|  4.0% | 0.9ms | `Parser._addtoken`               | `./blib2to3/pgen2/parse.py:290`    |
|  3.2% | 0.8ms | `match`                          | `re.Pattern`                       |
|  3.1% | 0.7ms | `generate_tokens`                | `./blib2to3/pgen2/tokenize.py:565` |
|  2.3% | 0.5ms | `_stringify_ast`                 | `./black/parsing.py:174`           |
|  2.1% | 0.5ms | `Driver.parse_tokens`            | `./blib2to3/pgen2/driver.py:114`   |
|  1.8% | 0.4ms | `LineGenerator.visit_default`    | `./black/linegen.py:134`           |
|  1.7% | 0.4ms | `convert`                        | `./blib2to3/pytree.py:486`         |
|  1.7% | 0.4ms | `Line.append`                    | `./black/lines.py:63`              |
|  1.6% | 0.4ms | `Parser.pop`                     | `./blib2to3/pgen2/parse.py:398`    |
|  1.5% | 0.4ms | `Node.pre_order`                 | `./blib2to3/pytree.py:314`         |
|  1.5% | 0.3ms | `get_features_used`              | `./black/__init__.py:1307`         |
|  1.4% | 0.3ms | `BracketTracker.mark`            | `./black/brackets.py:70`           |
|  1.4% | 0.3ms | `stat`                           | `posix`                            |
|  1.4% | 0.3ms | `Visitor.visit`                  | `./black/nodes.py:163`             |
|  1.3% | 0.3ms | `append`                         | `list`                             |
|  1.3% | 0.3ms | `transform_line`                 | `./black/linegen.py:601`           |
|  1.2% | 0.3ms | `isinstance`                     | `builtins`                         |
|  1.0% | 0.2ms | `Parser.push`                    | `./blib2to3/pgen2/parse.py:386`    |
|  1.0% | 0.2ms | `_stringify_ast_with_new_parent` | `./black/parsing.py:166`           |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Ours

|     % |  Time | Function                         | Location                           |
| ----: | ----: | -------------------------------- | ---------------------------------- |
| 15.8% | 3.7ms | `Base.leaves`                    | `./blib2to3/pytree.py:221`         |
|  4.0% | 0.9ms | `Parser._addtoken`               | `./blib2to3/pgen2/parse.py:290`    |
|  3.1% | 0.7ms | `generate_tokens`                | `./blib2to3/pgen2/tokenize.py:565` |
|  2.3% | 0.5ms | `_stringify_ast`                 | `./black/parsing.py:174`           |
|  2.1% | 0.5ms | `Driver.parse_tokens`            | `./blib2to3/pgen2/driver.py:114`   |
|  1.8% | 0.4ms | `LineGenerator.visit_default`    | `./black/linegen.py:134`           |
|  1.7% | 0.4ms | `convert`                        | `./blib2to3/pytree.py:486`         |
|  1.7% | 0.4ms | `Line.append`                    | `./black/lines.py:63`              |
|  1.6% | 0.4ms | `Parser.pop`                     | `./blib2to3/pgen2/parse.py:398`    |
|  1.5% | 0.4ms | `Node.pre_order`                 | `./blib2to3/pytree.py:314`         |
|  1.5% | 0.3ms | `get_features_used`              | `./black/__init__.py:1307`         |
|  1.4% | 0.3ms | `BracketTracker.mark`            | `./black/brackets.py:70`           |
|  1.4% | 0.3ms | `Visitor.visit`                  | `./black/nodes.py:163`             |
|  1.3% | 0.3ms | `transform_line`                 | `./black/linegen.py:601`           |
|  1.0% | 0.2ms | `Parser.push`                    | `./blib2to3/pgen2/parse.py:386`    |
|  1.0% | 0.2ms | `_stringify_ast_with_new_parent` | `./black/parsing.py:166`           |
|  1.0% | 0.2ms | `Line.__str__`                   | `./black/lines.py:490`             |
|  0.9% | 0.2ms | `normalize_trailing_prefix`      | `./black/comments.py:127`          |
|  0.9% | 0.2ms | `generate_comments`              | `./black/comments.py:52`           |
|  0.8% | 0.2ms | `Base.changed`                   | `./blib2to3/pytree.py:171`         |

##### Native

|    % |   Time | Function             | Location       |
| ---: | -----: | -------------------- | -------------- |
| 3.2% |  0.8ms | `match`              | `re.Pattern`   |
| 1.4% |  0.3ms | `stat`               | `posix`        |
| 1.3% |  0.3ms | `append`             | `list`         |
| 1.2% |  0.3ms | `isinstance`         | `builtins`     |
| 0.9% |  0.2ms | `len`                | `builtins`     |
| 0.8% |  0.2ms | `getattr`            | `builtins`     |
| 0.7% |  0.2ms | `compile`            | `builtins`     |
| 0.6% |  0.1ms | `mkdir`              | `posix`        |
| 0.5% |  0.1ms | `readline`           | `_io.StringIO` |
| 0.5% |  0.1ms | `next`               | `builtins`     |
| 0.5% |  0.1ms | `open`               | `_io`          |
| 0.4% |  0.1ms | `join`               | `str`          |
| 0.4% |  0.1ms | `pop`                | `list`         |
| 0.3% |  0.1ms | `_abc_subclasscheck` | `_abc`         |
| 0.3% |  0.1ms | `__new__`            | `type`         |
| 0.3% |  0.1ms | `get`                | `dict`         |
| 0.3% |  0.1ms | `id`                 | `builtins`     |
| 0.3% |  0.1ms | `any`                | `builtins`     |
| 0.2% | 48.4µs | `strip`              | `str`          |
| 0.2% | 48.1µs | `sorted`             | `builtins`     |

##### Standard library

|    % |   Time | Function                     | Location                                             |
| ---: | -----: | ---------------------------- | ---------------------------------------------------- |
| 0.9% |  0.2ms | `_parse`                     | `/usr/local/lib/python3.13/re/_parser.py:511`        |
| 0.6% |  0.1ms | `_compile`                   | `/usr/local/lib/python3.13/re/_compiler.py:37`       |
| 0.4% |  0.1ms | `SubPattern.__getitem__`     | `/usr/local/lib/python3.13/re/_parser.py:167`        |
| 0.2% |  0.1ms | `_parse_sub`                 | `/usr/local/lib/python3.13/re/_parser.py:451`        |
| 0.2% |  0.1ms | `Enum.__hash__`              | `/usr/local/lib/python3.13/enum.py:1314`             |
| 0.2% |  0.1ms | `SubPattern.getwidth`        | `/usr/local/lib/python3.13/re/_parser.py:177`        |
| 0.2% | 43.0µs | `Logger.debug`               | `/usr/local/lib/python3.13/logging/__init__.py:1503` |
| 0.2% | 42.5µs | `PurePath.__str__`           | `/usr/local/lib/python3.13/pathlib/_local.py:227`    |
| 0.2% | 39.8µs | `Tokenizer.get`              | `/usr/local/lib/python3.13/re/_parser.py:260`        |
| 0.2% | 37.4µs | `_escape`                    | `/usr/local/lib/python3.13/re/_parser.py:371`        |
| 0.2% | 36.8µs | `PurePath.__init__`          | `/usr/local/lib/python3.13/pathlib/_local.py:117`    |
| 0.1% | 34.2µs | `Logger.isEnabledFor`        | `/usr/local/lib/python3.13/logging/__init__.py:1774` |
| 0.1% | 33.5µs | `SubPattern.append`          | `/usr/local/lib/python3.13/re/_parser.py:175`        |
| 0.1% | 31.3µs | `PurePath._parse_path`       | `/usr/local/lib/python3.13/pathlib/_local.py:257`    |
| 0.1% | 31.0µs | `Tokenizer.__next`           | `/usr/local/lib/python3.13/re/_parser.py:239`        |
| 0.1% | 28.0µs | `realpath`                   | `<frozen posixpath>:388`                             |
| 0.1% | 27.6µs | `PurePathBase.with_segments` | `/usr/local/lib/python3.13/pathlib/_abc.py:130`      |
| 0.1% | 26.2µs | `Path.__init__`              | `/usr/local/lib/python3.13/pathlib/_local.py:498`    |
| 0.1% | 25.3µs | `find`                       | `/usr/local/lib/python3.13/gettext.py:491`           |
| 0.1% | 25.0µs | `PurePath.drive`             | `/usr/local/lib/python3.13/pathlib/_local.py:289`    |

##### Third-party

|    % |   Time | Function                                       | Location                                                 |
| ---: | -----: | ---------------------------------------------- | -------------------------------------------------------- |
| 0.4% |  0.1ms | `Parameter.handle_parse_result`                | `/venv/lib/python3.13/site-packages/click/core.py:2763`  |
| 0.3% |  0.1ms | `_Option.__init__`                             | `/venv/lib/python3.13/site-packages/click/parser.py:128` |
| 0.2% |  0.1ms | `_OptionParser.add_option`                     | `/venv/lib/python3.13/site-packages/click/parser.py:265` |
| 0.2% |  0.1ms | `Command.get_help_option_names`                | `/venv/lib/python3.13/site-packages/click/core.py:1178`  |
| 0.2% |  0.1ms | `Parameter.process_value`                      | `/venv/lib/python3.13/site-packages/click/core.py:2640`  |
| 0.2% | 43.8µs | `Parameter.consume_value`                      | `/venv/lib/python3.13/site-packages/click/core.py:2518`  |
| 0.1% | 32.7µs | `Command.parse_args`                           | `/venv/lib/python3.13/site-packages/click/core.py:1367`  |
| 0.1% | 31.6µs | `Option.add_to_parser`                         | `/venv/lib/python3.13/site-packages/click/core.py:3325`  |
| 0.1% | 26.4µs | `Command.get_params`                           | `/venv/lib/python3.13/site-packages/click/core.py:1103`  |
| 0.1% | 22.0µs | `Option.get_default`                           | `/venv/lib/python3.13/site-packages/click/core.py:3222`  |
| 0.1% | 21.4µs | `Command.make_context`                         | `/venv/lib/python3.13/site-packages/click/core.py:1330`  |
| 0.1% | 20.8µs | `Option.consume_value`                         | `/venv/lib/python3.13/site-packages/click/core.py:3627`  |
| 0.1% | 20.3µs | `iter_params_for_processing.<locals>.sort_key` | `/venv/lib/python3.13/site-packages/click/core.py:163`   |
| 0.1% | 19.5µs | `_split_opt`                                   | `/venv/lib/python3.13/site-packages/click/parser.py:111` |
| 0.1% | 19.5µs | `Command.make_parser`                          | `/venv/lib/python3.13/site-packages/click/core.py:1227`  |
| 0.1% | 18.1µs | `Command.get_params.<locals>.<genexpr>`        | `/venv/lib/python3.13/site-packages/click/core.py:1129`  |
| 0.1% | 16.8µs | `Option.resolve_envvar_value`                  | `/venv/lib/python3.13/site-packages/click/core.py:3555`  |
| 0.1% | 16.0µs | `Option.process_value`                         | `/venv/lib/python3.13/site-packages/click/core.py:3683`  |
| 0.1% | 15.5µs | `echo`                                         | `/venv/lib/python3.13/site-packages/click/utils.py:240`  |
| 0.1% | 15.1µs | `Parameter.type_cast_value`                    | `/venv/lib/python3.13/site-packages/click/core.py:2566`  |

### Total time

Functions with the most time spent within the function and its callees, counting recursive calls once.

|      % |   Time | Function                          | Location                                                    |
| -----: | -----: | --------------------------------- | ----------------------------------------------------------- |
| 100.0% | 23.2ms | `Command.__call__`                | `/venv/lib/python3.13/site-packages/click/core.py:1651`     |
| 100.0% | 23.2ms | `Command.main`                    | `/venv/lib/python3.13/site-packages/click/core.py:1483`     |
|  90.0% | 20.9ms | `Command.invoke`                  | `/venv/lib/python3.13/site-packages/click/core.py:1400`     |
|  90.0% | 20.9ms | `Context.invoke`                  | `/venv/lib/python3.13/site-packages/click/core.py:861`      |
|  89.9% | 20.8ms | `pass_context.<locals>.new_func`  | `/venv/lib/python3.13/site-packages/click/decorators.py:33` |
|  89.9% | 20.8ms | `main`                            | `./black/__init__.py:244`                                   |
|  84.7% | 19.6ms | `reformat_one`                    | `./black/__init__.py:860`                                   |
|  81.7% | 18.9ms | `format_file_in_place`            | `./black/__init__.py:917`                                   |
|  80.6% | 18.7ms | `format_file_contents`            | `./black/__init__.py:1054`                                  |
|  74.8% | 17.3ms | `_format_str_once`                | `./black/__init__.py:1236`                                  |
|  58.7% | 13.6ms | `format_str`                      | `./black/__init__.py:1189`                                  |
|  24.4% |  5.7ms | `lib2to3_parse`                   | `./black/parsing.py:55`                                     |
|  24.0% |  5.6ms | `Driver.parse_string`             | `./blib2to3/pgen2/driver.py:198`                            |
|  23.9% |  5.5ms | `Driver.parse_tokens`             | `./blib2to3/pgen2/driver.py:114`                            |
|  22.0% |  5.1ms | `check_stability_and_equivalence` | `./black/__init__.py:1037`                                  |
|  20.4% |  4.7ms | `Visitor.visit`                   | `./black/nodes.py:163`                                      |
|  19.7% |  4.6ms | `LineGenerator.visit_default`     | `./black/linegen.py:134`                                    |
|  19.6% |  4.5ms | `Visitor.visit_default`           | `./black/nodes.py:187`                                      |
|  17.7% |  4.1ms | `LineGenerator.visit_stmt`        | `./black/linegen.py:199`                                    |
|  16.6% |  3.8ms | `normalize_fmt_off`               | `./black/comments.py:168`                                   |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Ours

|     % |   Time | Function                          | Location                         |
| ----: | -----: | --------------------------------- | -------------------------------- |
| 89.9% | 20.8ms | `main`                            | `./black/__init__.py:244`        |
| 84.7% | 19.6ms | `reformat_one`                    | `./black/__init__.py:860`        |
| 81.7% | 18.9ms | `format_file_in_place`            | `./black/__init__.py:917`        |
| 80.6% | 18.7ms | `format_file_contents`            | `./black/__init__.py:1054`       |
| 74.8% | 17.3ms | `_format_str_once`                | `./black/__init__.py:1236`       |
| 58.7% | 13.6ms | `format_str`                      | `./black/__init__.py:1189`       |
| 24.4% |  5.7ms | `lib2to3_parse`                   | `./black/parsing.py:55`          |
| 24.0% |  5.6ms | `Driver.parse_string`             | `./blib2to3/pgen2/driver.py:198` |
| 23.9% |  5.5ms | `Driver.parse_tokens`             | `./blib2to3/pgen2/driver.py:114` |
| 22.0% |  5.1ms | `check_stability_and_equivalence` | `./black/__init__.py:1037`       |
| 20.4% |  4.7ms | `Visitor.visit`                   | `./black/nodes.py:163`           |
| 19.7% |  4.6ms | `LineGenerator.visit_default`     | `./black/linegen.py:134`         |
| 19.6% |  4.5ms | `Visitor.visit_default`           | `./black/nodes.py:187`           |
| 17.7% |  4.1ms | `LineGenerator.visit_stmt`        | `./black/linegen.py:199`         |
| 16.6% |  3.8ms | `normalize_fmt_off`               | `./black/comments.py:168`        |
| 16.6% |  3.8ms | `convert_one_fmt_off_pair`        | `./black/comments.py:177`        |
| 16.2% |  3.8ms | `assert_stable`                   | `./black/__init__.py:1557`       |
| 15.9% |  3.7ms | `Base.leaves`                     | `./blib2to3/pytree.py:221`       |
| 14.9% |  3.5ms | `LineGenerator.visit_simple_stmt` | `./black/linegen.py:295`         |
| 14.6% |  3.4ms | `LineGenerator.visit_suite`       | `./black/linegen.py:288`         |

##### Native

|    % |  Time | Function             | Location       |
| ---: | ----: | -------------------- | -------------- |
| 8.8% | 2.1ms | `next`               | `builtins`     |
| 4.7% | 1.1ms | `join`               | `str`          |
| 3.2% | 0.8ms | `match`              | `re.Pattern`   |
| 1.9% | 0.5ms | `stat`               | `posix`        |
| 1.6% | 0.4ms | `isinstance`         | `builtins`     |
| 1.3% | 0.3ms | `append`             | `list`         |
| 1.0% | 0.2ms | `len`                | `builtins`     |
| 0.8% | 0.2ms | `getattr`            | `builtins`     |
| 0.7% | 0.2ms | `any`                | `builtins`     |
| 0.7% | 0.2ms | `compile`            | `builtins`     |
| 0.7% | 0.2ms | `open`               | `_io`          |
| 0.6% | 0.1ms | `mkdir`              | `posix`        |
| 0.5% | 0.1ms | `readline`           | `_io.StringIO` |
| 0.5% | 0.1ms | `_abc_instancecheck` | `_abc`         |
| 0.4% | 0.1ms | `sorted`             | `builtins`     |
| 0.4% | 0.1ms | `_abc_subclasscheck` | `_abc`         |
| 0.4% | 0.1ms | `pop`                | `list`         |
| 0.3% | 0.1ms | `__new__`            | `type`         |
| 0.3% | 0.1ms | `get`                | `dict`         |
| 0.3% | 0.1ms | `id`                 | `builtins`     |

##### Standard library

|    % |  Time | Function                    | Location                                          |
| ---: | ----: | --------------------------- | ------------------------------------------------- |
| 4.3% | 1.0ms | `compile`                   | `/usr/local/lib/python3.13/re/__init__.py:287`    |
| 4.3% | 1.0ms | `_compile`                  | `/usr/local/lib/python3.13/re/__init__.py:330`    |
| 4.1% | 1.0ms | `compile`                   | `/usr/local/lib/python3.13/re/_compiler.py:743`   |
| 2.8% | 0.7ms | `parse`                     | `/usr/local/lib/python3.13/re/_parser.py:970`     |
| 2.8% | 0.6ms | `_parse_sub`                | `/usr/local/lib/python3.13/re/_parser.py:451`     |
| 2.6% | 0.6ms | `_parse`                    | `/usr/local/lib/python3.13/re/_parser.py:511`     |
| 1.9% | 0.4ms | `Path.stat`                 | `/usr/local/lib/python3.13/pathlib/_local.py:510` |
| 1.2% | 0.3ms | `_code`                     | `/usr/local/lib/python3.13/re/_compiler.py:576`   |
| 1.0% | 0.2ms | `_compile`                  | `/usr/local/lib/python3.13/re/_compiler.py:37`    |
| 0.9% | 0.2ms | `PathBase.is_file`          | `/usr/local/lib/python3.13/pathlib/_abc.py:476`   |
| 0.8% | 0.2ms | `PathBase.exists`           | `/usr/local/lib/python3.13/pathlib/_abc.py:442`   |
| 0.8% | 0.2ms | `PurePath.__str__`          | `/usr/local/lib/python3.13/pathlib/_local.py:227` |
| 0.7% | 0.2ms | `parse`                     | `/usr/local/lib/python3.13/ast.py:30`             |
| 0.7% | 0.2ms | `Path.mkdir`                | `/usr/local/lib/python3.13/pathlib/_local.py:717` |
| 0.5% | 0.1ms | `PurePath.drive`            | `/usr/local/lib/python3.13/pathlib/_local.py:289` |
| 0.5% | 0.1ms | `PurePath.__fspath__`       | `/usr/local/lib/python3.13/pathlib/_local.py:166` |
| 0.5% | 0.1ms | `SubPattern.__getitem__`    | `/usr/local/lib/python3.13/re/_parser.py:167`     |
| 0.5% | 0.1ms | `ABCMeta.__instancecheck__` | `<frozen abc>:117`                                |
| 0.5% | 0.1ms | `Path.resolve`              | `/usr/local/lib/python3.13/pathlib/_local.py:664` |
| 0.5% | 0.1ms | `gettext`                   | `/usr/local/lib/python3.13/gettext.py:630`        |

##### Third-party

|      % |   Time | Function                         | Location                                                     |
| -----: | -----: | -------------------------------- | ------------------------------------------------------------ |
| 100.0% | 23.2ms | `Command.__call__`               | `/venv/lib/python3.13/site-packages/click/core.py:1651`      |
| 100.0% | 23.2ms | `Command.main`                   | `/venv/lib/python3.13/site-packages/click/core.py:1483`      |
|  90.0% | 20.9ms | `Command.invoke`                 | `/venv/lib/python3.13/site-packages/click/core.py:1400`      |
|  90.0% | 20.9ms | `Context.invoke`                 | `/venv/lib/python3.13/site-packages/click/core.py:861`       |
|  89.9% | 20.8ms | `pass_context.<locals>.new_func` | `/venv/lib/python3.13/site-packages/click/decorators.py:33`  |
|   9.7% |  2.3ms | `Command.make_context`           | `/venv/lib/python3.13/site-packages/click/core.py:1330`      |
|   9.5% |  2.2ms | `Command.parse_args`             | `/venv/lib/python3.13/site-packages/click/core.py:1367`      |
|   6.2% |  1.4ms | `Parameter.handle_parse_result`  | `/venv/lib/python3.13/site-packages/click/core.py:2763`      |
|   4.5% |  1.0ms | `Parameter.process_value`        | `/venv/lib/python3.13/site-packages/click/core.py:2640`      |
|   4.4% |  1.0ms | `Option.process_value`           | `/venv/lib/python3.13/site-packages/click/core.py:3683`      |
|   2.6% |  0.6ms | `Command.make_parser`            | `/venv/lib/python3.13/site-packages/click/core.py:1227`      |
|   1.8% |  0.4ms | `Command.get_params`             | `/venv/lib/python3.13/site-packages/click/core.py:1103`      |
|   1.2% |  0.3ms | `Command.get_help_option`        | `/venv/lib/python3.13/site-packages/click/core.py:1193`      |
|   0.9% |  0.2ms | `Option.add_to_parser`           | `/venv/lib/python3.13/site-packages/click/core.py:3325`      |
|   0.8% |  0.2ms | `Option.consume_value`           | `/venv/lib/python3.13/site-packages/click/core.py:3627`      |
|   0.7% |  0.2ms | `_OptionParser.add_option`       | `/venv/lib/python3.13/site-packages/click/parser.py:265`     |
|   0.7% |  0.2ms | `Parameter.consume_value`        | `/venv/lib/python3.13/site-packages/click/core.py:2518`      |
|   0.5% |  0.1ms | `help_option`                    | `/venv/lib/python3.13/site-packages/click/decorators.py:601` |
|   0.5% |  0.1ms | `echo`                           | `/venv/lib/python3.13/site-packages/click/utils.py:240`      |
|   0.4% |  0.1ms | `_Option.__init__`               | `/venv/lib/python3.13/site-packages/click/parser.py:128`     |

#### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise.

##### `Command.main` (`/venv/lib/python3.13/site-packages/click/core.py:1483`)

|      % |   Time | Calls | Caller             | Location                                                |
| -----: | -----: | ----: | ------------------ | ------------------------------------------------------- |
| 100.0% | 23.2ms |     1 | `Command.__call__` | `/venv/lib/python3.13/site-packages/click/core.py:1651` |

##### `Command.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:1400`)

|      % |   Time | Calls | Caller         | Location                                                |
| -----: | -----: | ----: | -------------- | ------------------------------------------------------- |
| 100.0% | 20.9ms |     1 | `Command.main` | `/venv/lib/python3.13/site-packages/click/core.py:1483` |

##### `Context.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:861`)

|      % |   Time | Calls | Caller           | Location                                                |
| -----: | -----: | ----: | ---------------- | ------------------------------------------------------- |
| 100.0% | 20.9ms |     1 | `Command.invoke` | `/venv/lib/python3.13/site-packages/click/core.py:1400` |

##### `pass_context.<locals>.new_func` (`/venv/lib/python3.13/site-packages/click/decorators.py:33`)

|      % |   Time | Calls | Caller           | Location                                               |
| -----: | -----: | ----: | ---------------- | ------------------------------------------------------ |
| 100.0% | 20.8ms |     1 | `Context.invoke` | `/venv/lib/python3.13/site-packages/click/core.py:861` |

##### `main` (`./black/__init__.py:244`)

|      % |   Time | Calls | Caller                           | Location                                                    |
| -----: | -----: | ----: | -------------------------------- | ----------------------------------------------------------- |
| 100.0% | 20.8ms |     1 | `pass_context.<locals>.new_func` | `/venv/lib/python3.13/site-packages/click/decorators.py:33` |

##### `reformat_one` (`./black/__init__.py:860`)

|      % |   Time | Calls | Caller | Location                  |
| -----: | -----: | ----: | ------ | ------------------------- |
| 100.0% | 19.6ms |     1 | `main` | `./black/__init__.py:244` |

##### `format_file_in_place` (`./black/__init__.py:917`)

|      % |   Time | Calls | Caller         | Location                  |
| -----: | -----: | ----: | -------------- | ------------------------- |
| 100.0% | 18.9ms |     1 | `reformat_one` | `./black/__init__.py:860` |

##### `format_file_contents` (`./black/__init__.py:1054`)

|      % |   Time | Calls | Caller                 | Location                  |
| -----: | -----: | ----: | ---------------------- | ------------------------- |
| 100.0% | 18.7ms |     1 | `format_file_in_place` | `./black/__init__.py:917` |

##### `_format_str_once` (`./black/__init__.py:1236`)

|     % |   Time | Calls | Caller          | Location                   |
| ----: | -----: | ----: | --------------- | -------------------------- |
| 78.4% | 13.6ms |     2 | `format_str`    | `./black/__init__.py:1189` |
| 21.6% |  3.7ms |     1 | `assert_stable` | `./black/__init__.py:1557` |

##### `format_str` (`./black/__init__.py:1189`)

|      % |   Time | Calls | Caller                 | Location                   |
| -----: | -----: | ----: | ---------------------- | -------------------------- |
| 100.0% | 13.6ms |     1 | `format_file_contents` | `./black/__init__.py:1054` |

##### `lib2to3_parse` (`./black/parsing.py:55`)

|      % |  Time | Calls | Caller             | Location                   |
| -----: | ----: | ----: | ------------------ | -------------------------- |
| 100.0% | 5.7ms |     3 | `_format_str_once` | `./black/__init__.py:1236` |

##### `Driver.parse_string` (`./blib2to3/pgen2/driver.py:198`)

|      % |  Time | Calls | Caller          | Location                |
| -----: | ----: | ----: | --------------- | ----------------------- |
| 100.0% | 5.6ms |     3 | `lib2to3_parse` | `./black/parsing.py:55` |

##### `Driver.parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

|      % |  Time | Calls | Caller                | Location                         |
| -----: | ----: | ----: | --------------------- | -------------------------------- |
| 100.0% | 5.5ms |     3 | `Driver.parse_string` | `./blib2to3/pgen2/driver.py:198` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1037`)

|      % |  Time | Calls | Caller                 | Location                   |
| -----: | ----: | ----: | ---------------------- | -------------------------- |
| 100.0% | 5.1ms |     1 | `format_file_contents` | `./black/__init__.py:1054` |

##### `Visitor.visit` (`./black/nodes.py:163`)

|      % |  Time | Calls | Caller                     | Location                   |
| -----: | ----: | ----: | -------------------------- | -------------------------- |
| 100.0% | 4.7ms |    33 | `_format_str_once`         | `./black/__init__.py:1236` |
|  95.9% | 4.5ms |   228 | `Visitor.visit_default`    | `./black/nodes.py:187`     |
|  84.5% | 4.0ms |   117 | `LineGenerator.visit_stmt` | `./black/linegen.py:199`   |

##### `LineGenerator.visit_default` (`./black/linegen.py:134`)

|      % |  Time | Calls | Caller                            | Location                 |
| -----: | ----: | ----: | --------------------------------- | ------------------------ |
| 100.0% | 4.6ms |   219 | `Visitor.visit`                   | `./black/nodes.py:163`   |
|  74.1% | 3.4ms |    33 | `LineGenerator.visit_suite`       | `./black/linegen.py:288` |
|  71.0% | 3.2ms |    24 | `LineGenerator.visit_simple_stmt` | `./black/linegen.py:295` |
|  12.3% | 0.6ms |     6 | `LineGenerator.visit_power`       | `./black/linegen.py:341` |
|   2.6% | 0.1ms |     3 | `LineGenerator.visit_STRING`      | `./black/linegen.py:413` |

##### `Visitor.visit_default` (`./black/nodes.py:187`)

|      % |  Time | Calls | Caller                        | Location                 |
| -----: | ----: | ----: | ----------------------------- | ------------------------ |
| 100.0% | 4.5ms |   300 | `LineGenerator.visit_default` | `./black/linegen.py:134` |

##### `LineGenerator.visit_stmt` (`./black/linegen.py:199`)

|      % |  Time | Calls | Caller          | Location               |
| -----: | ----: | ----: | --------------- | ---------------------- |
| 100.0% | 4.1ms |    51 | `Visitor.visit` | `./black/nodes.py:163` |

##### `normalize_fmt_off` (`./black/comments.py:168`)

|      % |  Time | Calls | Caller             | Location                   |
| -----: | ----: | ----: | ------------------ | -------------------------- |
| 100.0% | 3.8ms |     3 | `_format_str_once` | `./black/__init__.py:1236` |

##### `convert_one_fmt_off_pair` (`./black/comments.py:177`)

|      % |  Time | Calls | Caller              | Location                  |
| -----: | ----: | ----: | ------------------- | ------------------------- |
| 100.0% | 3.8ms |     3 | `normalize_fmt_off` | `./black/comments.py:168` |

##### `assert_stable` (`./black/__init__.py:1557`)

|      % |  Time | Calls | Caller                            | Location                   |
| -----: | ----: | ----: | --------------------------------- | -------------------------- |
| 100.0% | 3.8ms |     1 | `check_stability_and_equivalence` | `./black/__init__.py:1037` |

##### `Base.leaves` (`./blib2to3/pytree.py:221`)

|     % |  Time | Calls | Caller                     | Location                   |
| ----: | ----: | ----: | -------------------------- | -------------------------- |
| 99.9% | 3.7ms |   153 | `convert_one_fmt_off_pair` | `./black/comments.py:177`  |
| 99.1% | 3.6ms |   594 | `Base.leaves`              | `./blib2to3/pytree.py:221` |
|  0.1% | 4.1µs |     9 | `preceding_leaf`           | `./black/nodes.py:441`     |

##### `LineGenerator.visit_simple_stmt` (`./black/linegen.py:295`)

|      % |  Time | Calls | Caller          | Location               |
| -----: | ----: | ----: | --------------- | ---------------------- |
| 100.0% | 3.5ms |    39 | `Visitor.visit` | `./black/nodes.py:163` |

##### `LineGenerator.visit_suite` (`./black/linegen.py:288`)

|      % |  Time | Calls | Caller          | Location               |
| -----: | ----: | ----: | --------------- | ---------------------- |
| 100.0% | 3.4ms |    33 | `Visitor.visit` | `./black/nodes.py:163` |

##### `Command.make_context` (`/venv/lib/python3.13/site-packages/click/core.py:1330`)

|      % |  Time | Calls | Caller         | Location                                                |
| -----: | ----: | ----: | -------------- | ------------------------------------------------------- |
| 100.0% | 2.3ms |     1 | `Command.main` | `/venv/lib/python3.13/site-packages/click/core.py:1483` |

##### `Command.parse_args` (`/venv/lib/python3.13/site-packages/click/core.py:1367`)

|      % |  Time | Calls | Caller                 | Location                                                |
| -----: | ----: | ----: | ---------------------- | ------------------------------------------------------- |
| 100.0% | 2.2ms |     1 | `Command.make_context` | `/venv/lib/python3.13/site-packages/click/core.py:1330` |

##### `next` (`builtins`)

|     % |   Time | Calls | Caller                               | Location                                      |
| ----: | -----: | ----: | ------------------------------------ | --------------------------------------------- |
| 94.7% |  1.9ms |   155 | `TokenProxy.__next__`                | `./blib2to3/pgen2/driver.py:80`               |
|  2.6% |  0.1ms |    30 | `_hugging_power_ops_line_to_string`  | `./black/linegen.py:590`                      |
|  0.9% | 18.2µs |     1 | `_mkstemp_inner`                     | `/usr/local/lib/python3.13/tempfile.py:243`   |
|  0.7% | 14.7µs |    32 | `_GeneratorContextManager.__enter__` | `/usr/local/lib/python3.13/contextlib.py:136` |
|  0.6% | 13.1µs |    31 | `_GeneratorContextManager.__exit__`  | `/usr/local/lib/python3.13/contextlib.py:145` |

##### `Parameter.handle_parse_result` (`/venv/lib/python3.13/site-packages/click/core.py:2763`)

|      % |  Time | Calls | Caller               | Location                                                |
| -----: | ----: | ----: | -------------------- | ------------------------------------------------------- |
| 100.0% | 1.4ms |    30 | `Command.parse_args` | `/venv/lib/python3.13/site-packages/click/core.py:1367` |

##### `join` (`str`)

|     % |  Time | Calls | Caller                             | Location                                          |
| ----: | ----: | ----: | ---------------------------------- | ------------------------------------------------- |
| 98.6% | 1.1ms |     2 | `assert_equivalent`                | `./black/__init__.py:1524`                        |
|  0.6% | 6.7µs |    29 | `PurePath._format_parsed_parts`    | `/usr/local/lib/python3.13/pathlib/_local.py:237` |
|  0.3% | 3.8µs |     3 | `_format_str_once`                 | `./black/__init__.py:1236`                        |
|  0.2% | 2.7µs |     2 | `_normalize`                       | `./black/parsing.py:151`                          |
|  0.1% | 1.6µs |     6 | `Driver._partially_consume_prefix` | `./blib2to3/pgen2/driver.py:205`                  |

##### `Parameter.process_value` (`/venv/lib/python3.13/site-packages/click/core.py:2640`)

|     % |   Time | Calls | Caller                          | Location                                                |
| ----: | -----: | ----: | ------------------------------- | ------------------------------------------------------- |
| 96.4% |  1.0ms |    29 | `Option.process_value`          | `/venv/lib/python3.13/site-packages/click/core.py:3683` |
|  3.6% | 36.9µs |     1 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763` |

##### `Option.process_value` (`/venv/lib/python3.13/site-packages/click/core.py:3683`)

|      % |  Time | Calls | Caller                          | Location                                                |
| -----: | ----: | ----: | ------------------------------- | ------------------------------------------------------- |
| 100.0% | 1.0ms |    29 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763` |

##### `compile` (`/usr/local/lib/python3.13/re/__init__.py:287`)

|      % |  Time | Calls | Caller                     | Location                  |
| -----: | ----: | ----: | -------------------------- | ------------------------- |
| 100.0% | 1.0ms |     2 | `re_compile_maybe_verbose` | `./black/__init__.py:222` |

##### `_compile` (`/usr/local/lib/python3.13/re/__init__.py:330`)

|      % |  Time | Calls | Caller    | Location                                       |
| -----: | ----: | ----: | --------- | ---------------------------------------------- |
| 100.0% | 1.0ms |     2 | `compile` | `/usr/local/lib/python3.13/re/__init__.py:287` |

##### `compile` (`/usr/local/lib/python3.13/re/_compiler.py:743`)

|      % |  Time | Calls | Caller     | Location                                       |
| -----: | ----: | ----: | ---------- | ---------------------------------------------- |
| 100.0% | 1.0ms |     2 | `_compile` | `/usr/local/lib/python3.13/re/__init__.py:330` |

##### `match` (`re.Pattern`)

|     % |  Time | Calls | Caller                                 | Location                                    |
| ----: | ----: | ----: | -------------------------------------- | ------------------------------------------- |
| 98.6% | 0.7ms |   432 | `generate_tokens`                      | `./blib2to3/pgen2/tokenize.py:565`          |
|  0.9% | 6.9µs |     3 | `normalize_string_prefix`              | `./black/strings.py:143`                    |
|  0.3% | 2.0µs |     1 | `detect_encoding`                      | `/usr/local/lib/python3.13/tokenize.py:358` |
|  0.2% | 1.9µs |     1 | `detect_encoding.<locals>.find_cookie` | `/usr/local/lib/python3.13/tokenize.py:388` |

##### `parse` (`/usr/local/lib/python3.13/re/_parser.py:970`)

|      % |  Time | Calls | Caller    | Location                                        |
| -----: | ----: | ----: | --------- | ----------------------------------------------- |
| 100.0% | 0.7ms |     2 | `compile` | `/usr/local/lib/python3.13/re/_compiler.py:743` |

##### `_parse_sub` (`/usr/local/lib/python3.13/re/_parser.py:451`)

|      % |  Time | Calls | Caller   | Location                                      |
| -----: | ----: | ----: | -------- | --------------------------------------------- |
| 100.0% | 0.6ms |     2 | `parse`  | `/usr/local/lib/python3.13/re/_parser.py:970` |
|  80.6% | 0.5ms |     2 | `_parse` | `/usr/local/lib/python3.13/re/_parser.py:511` |

##### `_parse` (`/usr/local/lib/python3.13/re/_parser.py:511`)

|      % |  Time | Calls | Caller       | Location                                      |
| -----: | ----: | ----: | ------------ | --------------------------------------------- |
| 100.0% | 0.6ms |    23 | `_parse_sub` | `/usr/local/lib/python3.13/re/_parser.py:451` |

##### `Command.make_parser` (`/venv/lib/python3.13/site-packages/click/core.py:1227`)

|      % |  Time | Calls | Caller               | Location                                                |
| -----: | ----: | ----: | -------------------- | ------------------------------------------------------- |
| 100.0% | 0.6ms |     1 | `Command.parse_args` | `/venv/lib/python3.13/site-packages/click/core.py:1367` |

##### `stat` (`posix`)

|     % |   Time | Calls | Caller         | Location                                                 |
| ----: | -----: | ----: | -------------- | -------------------------------------------------------- |
| 94.4% |  0.4ms |    14 | `Path.stat`    | `/usr/local/lib/python3.13/pathlib/_local.py:510`        |
|  3.6% | 16.0µs |     1 | `exists`       | `<frozen genericpath>:16`                                |
|  2.0% |  9.1µs |     1 | `Path.convert` | `/venv/lib/python3.13/site-packages/click/types.py:1161` |

##### `Path.stat` (`/usr/local/lib/python3.13/pathlib/_local.py:510`)

|     % |   Time | Calls | Caller                 | Location                                        |
| ----: | -----: | ----: | ---------------------- | ----------------------------------------------- |
| 45.5% |  0.2ms |     6 | `PathBase.is_file`     | `/usr/local/lib/python3.13/pathlib/_abc.py:476` |
| 42.5% |  0.2ms |     3 | `PathBase.exists`      | `/usr/local/lib/python3.13/pathlib/_abc.py:442` |
|  8.9% | 38.5µs |     3 | `PathBase.is_dir`      | `/usr/local/lib/python3.13/pathlib/_abc.py:460` |
|  1.6% |  6.9µs |     1 | `Cache.get_file_data`  | `./black/cache.py:93`                           |
|  1.5% |  6.4µs |     1 | `format_file_in_place` | `./black/__init__.py:917`                       |

##### `Command.get_params` (`/venv/lib/python3.13/site-packages/click/core.py:1103`)

|     % |  Time | Calls | Caller                | Location                                                |
| ----: | ----: | ----: | --------------------- | ------------------------------------------------------- |
| 87.7% | 0.4ms |     1 | `Command.make_parser` | `/venv/lib/python3.13/site-packages/click/core.py:1227` |
| 12.3% | 0.1ms |     1 | `Command.parse_args`  | `/venv/lib/python3.13/site-packages/click/core.py:1367` |

##### `isinstance` (`builtins`)

|     % |   Time | Calls | Caller                   | Location                                                 |
| ----: | -----: | ----: | ------------------------ | -------------------------------------------------------- |
| 20.4% |  0.1ms |   508 | `_stringify_ast`         | `./black/parsing.py:174`                                 |
| 10.9% | 41.3µs |   243 | `Visitor.visit_default`  | `./black/nodes.py:187`                                   |
| 10.5% | 39.8µs |     4 | `Counter.update`         | `/usr/local/lib/python3.13/collections/__init__.py:676`  |
| 10.0% | 37.9µs |     2 | `convert_type`           | `/venv/lib/python3.13/site-packages/click/types.py:1356` |
|  9.7% | 36.8µs |   348 | `SubPattern.__getitem__` | `/usr/local/lib/python3.13/re/_parser.py:167`            |

##### `append` (`list`)

|     % |   Time | Calls | Caller         | Location                                       |
| ----: | -----: | ----: | -------------- | ---------------------------------------------- |
| 20.2% |  0.1ms |   492 | `Parser.push`  | `./blib2to3/pgen2/parse.py:386`                |
| 19.1% |  0.1ms |   135 | `Line.append`  | `./black/lines.py:63`                          |
| 17.9% |  0.1ms |   492 | `Parser.pop`   | `./blib2to3/pgen2/parse.py:398`                |
| 11.6% | 35.2µs |   399 | `_compile`     | `/usr/local/lib/python3.13/re/_compiler.py:37` |
|  6.9% | 20.9µs |   150 | `Parser.shift` | `./blib2to3/pgen2/parse.py:373`                |

##### `Command.get_help_option` (`/venv/lib/python3.13/site-packages/click/core.py:1193`)

|      % |  Time | Calls | Caller               | Location                                                |
| -----: | ----: | ----: | -------------------- | ------------------------------------------------------- |
| 100.0% | 0.3ms |     2 | `Command.get_params` | `/venv/lib/python3.13/site-packages/click/core.py:1103` |

##### `_code` (`/usr/local/lib/python3.13/re/_compiler.py:576`)

|      % |  Time | Calls | Caller    | Location                                        |
| -----: | ----: | ----: | --------- | ----------------------------------------------- |
| 100.0% | 0.3ms |     2 | `compile` | `/usr/local/lib/python3.13/re/_compiler.py:743` |

##### `_compile` (`/usr/local/lib/python3.13/re/_compiler.py:37`)

|      % |  Time | Calls | Caller     | Location                                        |
| -----: | ----: | ----: | ---------- | ----------------------------------------------- |
| 100.0% | 0.2ms |     2 | `_code`    | `/usr/local/lib/python3.13/re/_compiler.py:576` |
|  97.1% | 0.2ms |    24 | `_compile` | `/usr/local/lib/python3.13/re/_compiler.py:37`  |

##### `len` (`builtins`)

|     % |   Time | Calls | Caller            | Location                                      |
| ----: | -----: | ----: | ----------------- | --------------------------------------------- |
| 18.3% | 40.5µs |   495 | `convert`         | `./blib2to3/pytree.py:486`                    |
| 16.0% | 35.4µs |   300 | `Parser.addtoken` | `./blib2to3/pgen2/parse.py:242`               |
| 15.4% | 34.0µs |   320 | `_stringify_ast`  | `./black/parsing.py:174`                      |
| 14.1% | 31.3µs |   337 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:565`            |
|  9.6% | 21.2µs |    23 | `_parse`          | `/usr/local/lib/python3.13/re/_parser.py:511` |

##### `PathBase.is_file` (`/usr/local/lib/python3.13/pathlib/_abc.py:476`)

|     % |   Time | Calls | Caller                | Location                  |
| ----: | -----: | ----: | --------------------- | ------------------------- |
| 43.5% |  0.1ms |     2 | `find_project_root`   | `./black/files.py:56`     |
| 35.4% |  0.1ms |     1 | `get_gitignore`       | `./black/files.py:250`    |
| 11.3% | 23.7µs |     2 | `find_pyproject_toml` | `./black/files.py:108`    |
|  9.8% | 20.4µs |     1 | `get_sources`         | `./black/__init__.py:724` |

##### `Option.add_to_parser` (`/venv/lib/python3.13/site-packages/click/core.py:3325`)

|      % |  Time | Calls | Caller                | Location                                                |
| -----: | ----: | ----: | --------------------- | ------------------------------------------------------- |
| 100.0% | 0.2ms |    29 | `Command.make_parser` | `/venv/lib/python3.13/site-packages/click/core.py:1227` |

##### `PathBase.exists` (`/usr/local/lib/python3.13/pathlib/_abc.py:442`)

|     % |   Time | Calls | Caller              | Location              |
| ----: | -----: | ----: | ------------------- | --------------------- |
| 88.2% |  0.2ms |     2 | `find_project_root` | `./black/files.py:56` |
| 11.8% | 22.5µs |     1 | `Cache.read`        | `./black/cache.py:60` |

##### `Option.consume_value` (`/venv/lib/python3.13/site-packages/click/core.py:3627`)

|      % |  Time | Calls | Caller                          | Location                                                |
| -----: | ----: | ----: | ------------------------------- | ------------------------------------------------------- |
| 100.0% | 0.2ms |    29 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763` |

##### `PurePath.__str__` (`/usr/local/lib/python3.13/pathlib/_local.py:227`)

|     % |   Time | Calls | Caller                   | Location                                          |
| ----: | -----: | ----: | ------------------------ | ------------------------------------------------- |
| 63.1% |  0.1ms |    25 | `PurePath.__fspath__`    | `/usr/local/lib/python3.13/pathlib/_local.py:166` |
| 19.8% | 35.0µs |    13 | `PurePath._str_normcase` | `/usr/local/lib/python3.13/pathlib/_local.py:174` |
| 12.4% | 21.8µs |     2 | `Cache.write`            | `./black/cache.py:132`                            |
|  4.5% |  8.0µs |     1 | `Cache.is_changed`       | `./black/cache.py:101`                            |
|  0.1% |  0.1µs |     1 | `PurePathBase.as_posix`  | `/usr/local/lib/python3.13/pathlib/_abc.py:142`   |

##### `getattr` (`builtins`)

|     % |   Time | Calls | Caller                                  | Location                                      |
| ----: | -----: | ----: | --------------------------------------- | --------------------------------------------- |
| 57.8% |  0.1ms |   264 | `Visitor.visit`                         | `./black/nodes.py:163`                        |
| 22.6% | 39.7µs |   142 | `type_repr`                             | `./blib2to3/pytree.py:40`                     |
|  9.9% | 17.4µs |   120 | `_stringify_ast`                        | `./black/parsing.py:174`                      |
|  3.0% |  5.3µs |    32 | `_GeneratorContextManagerBase.__init__` | `/usr/local/lib/python3.13/contextlib.py:108` |
|  2.4% |  4.2µs |     8 | `update_wrapper`                        | `/usr/local/lib/python3.13/functools.py:36`   |

##### `any` (`builtins`)

|     % |   Time | Calls | Caller                      | Location                           |
| ----: | -----: | ----: | --------------------------- | ---------------------------------- |
| 85.4% |  0.1ms |     9 | `is_fstring_start`          | `./blib2to3/pgen2/tokenize.py:470` |
|  9.0% | 15.3µs |     9 | `get_features_used`         | `./black/__init__.py:1307`         |
|  5.6% |  9.5µs |     6 | `Line.is_complex_subscript` | `./black/lines.py:441`             |

##### `parse` (`/usr/local/lib/python3.13/ast.py:30`)

|      % |  Time | Calls | Caller                  | Location                 |
| -----: | ----: | ----: | ----------------------- | ------------------------ |
| 100.0% | 0.2ms |     2 | `_parse_single_version` | `./black/parsing.py:117` |

##### `_OptionParser.add_option` (`/venv/lib/python3.13/site-packages/click/parser.py:265`)

|      % |  Time | Calls | Caller                 | Location                                                |
| -----: | ----: | ----: | ---------------------- | ------------------------------------------------------- |
| 100.0% | 0.2ms |    31 | `Option.add_to_parser` | `/venv/lib/python3.13/site-packages/click/core.py:3325` |

##### `compile` (`builtins`)

|      % |  Time | Calls | Caller  | Location                              |
| -----: | ----: | ----: | ------- | ------------------------------------- |
| 100.0% | 0.2ms |     2 | `parse` | `/usr/local/lib/python3.13/ast.py:30` |

##### `open` (`_io`)

|     % |   Time | Calls | Caller                 | Location                                          |
| ----: | -----: | ----: | ---------------------- | ------------------------------------------------- |
| 60.9% |  0.1ms |     2 | `format_file_in_place` | `./black/__init__.py:917`                         |
| 32.6% |  0.1ms |     1 | `NamedTemporaryFile`   | `/usr/local/lib/python3.13/tempfile.py:592`       |
|  6.5% | 10.4µs |     1 | `Path.open`            | `/usr/local/lib/python3.13/pathlib/_local.py:529` |

##### `Path.mkdir` (`/usr/local/lib/python3.13/pathlib/_local.py:717`)

|      % |  Time | Calls | Caller        | Location                                          |
| -----: | ----: | ----: | ------------- | ------------------------------------------------- |
| 100.0% | 0.2ms |     1 | `Cache.write` | `./black/cache.py:132`                            |
|  74.5% | 0.1ms |     2 | `Path.mkdir`  | `/usr/local/lib/python3.13/pathlib/_local.py:717` |

##### `Parameter.consume_value` (`/venv/lib/python3.13/site-packages/click/core.py:2518`)

|     % |  Time | Calls | Caller                          | Location                                                |
| ----: | ----: | ----: | ------------------------------- | ------------------------------------------------------- |
| 98.9% | 0.2ms |    29 | `Option.consume_value`          | `/venv/lib/python3.13/site-packages/click/core.py:3627` |
|  1.1% | 1.7µs |     1 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763` |

##### `mkdir` (`posix`)

|      % |  Time | Calls | Caller       | Location                                          |
| -----: | ----: | ----: | ------------ | ------------------------------------------------- |
| 100.0% | 0.1ms |     3 | `Path.mkdir` | `/usr/local/lib/python3.13/pathlib/_local.py:717` |

##### `PurePath.drive` (`/usr/local/lib/python3.13/pathlib/_local.py:289`)

|     % |  Time | Calls | Caller                  | Location                                          |
| ----: | ----: | ----: | ----------------------- | ------------------------------------------------- |
| 92.6% | 0.1ms |    16 | `PurePath.__str__`      | `/usr/local/lib/python3.13/pathlib/_local.py:227` |
|  3.8% | 4.8µs |     1 | `Path.expanduser`       | `/usr/local/lib/python3.13/pathlib/_local.py:800` |
|  3.1% | 3.9µs |     6 | `_PathParents.__init__` | `/usr/local/lib/python3.13/pathlib/_local.py:35`  |
|  0.2% | 0.3µs |     3 | `PurePath.parent`       | `/usr/local/lib/python3.13/pathlib/_local.py:329` |
|  0.2% | 0.2µs |     4 | `PurePath.parts`        | `/usr/local/lib/python3.13/pathlib/_local.py:320` |

##### `PurePath.__fspath__` (`/usr/local/lib/python3.13/pathlib/_local.py:166`)

|     % |  Time | Calls | Caller    | Location |
| ----: | ----: | ----: | --------- | -------- |
| 95.0% | 0.1ms |    14 | `stat`    | `posix`  |
|  1.8% | 2.2µs |     3 | `open`    | `_io`    |
|  1.4% | 1.7µs |     4 | `fspath`  | `posix`  |
|  1.3% | 1.6µs |     3 | `mkdir`   | `posix`  |
|  0.6% | 0.7µs |     1 | `replace` | `posix`  |

##### `SubPattern.__getitem__` (`/usr/local/lib/python3.13/re/_parser.py:167`)

|     % |  Time | Calls | Caller       | Location                                        |
| ----: | ----: | ----: | ------------ | ----------------------------------------------- |
| 49.9% | 0.1ms |   156 | `_parse`     | `/usr/local/lib/python3.13/re/_parser.py:511`   |
| 45.1% | 0.1ms |   173 | `_compile`   | `/usr/local/lib/python3.13/re/_compiler.py:37`  |
|  4.8% | 6.0µs |    18 | `_parse_sub` | `/usr/local/lib/python3.13/re/_parser.py:451`   |
|  0.2% | 0.2µs |     1 | `_simple`    | `/usr/local/lib/python3.13/re/_compiler.py:401` |

##### `readline` (`_io.StringIO`)

|      % |  Time | Calls | Caller            | Location                           |
| -----: | ----: | ----: | ----------------- | ---------------------------------- |
| 100.0% | 0.1ms |   332 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:565` |

##### `help_option` (`/venv/lib/python3.13/site-packages/click/decorators.py:601`)

|      % |  Time | Calls | Caller                    | Location                                                |
| -----: | ----: | ----: | ------------------------- | ------------------------------------------------------- |
| 100.0% | 0.1ms |     1 | `Command.get_help_option` | `/venv/lib/python3.13/site-packages/click/core.py:1193` |

##### `ABCMeta.__instancecheck__` (`<frozen abc>:117`)

|      % |  Time | Calls | Caller       | Location   |
| -----: | ----: | ----: | ------------ | ---------- |
| 100.0% | 0.1ms |    10 | `isinstance` | `builtins` |

##### `Path.resolve` (`/usr/local/lib/python3.13/pathlib/_local.py:664`)

|     % |   Time | Calls | Caller             | Location               |
| ----: | -----: | ----: | ------------------ | ---------------------- |
| 52.0% |  0.1ms |     2 | `_cached_resolve`  | `./black/files.py:51`  |
| 30.8% | 33.8µs |     1 | `Cache.write`      | `./black/cache.py:132` |
| 17.3% | 19.0µs |     1 | `Cache.is_changed` | `./black/cache.py:101` |

##### `_abc_instancecheck` (`_abc`)

|      % |  Time | Calls | Caller                      | Location           |
| -----: | ----: | ----: | --------------------------- | ------------------ |
| 100.0% | 0.1ms |    10 | `ABCMeta.__instancecheck__` | `<frozen abc>:117` |

##### `gettext` (`/usr/local/lib/python3.13/gettext.py:630`)

|      % |  Time | Calls | Caller        | Location                                                     |
| -----: | ----: | ----: | ------------- | ------------------------------------------------------------ |
| 100.0% | 0.1ms |     1 | `help_option` | `/venv/lib/python3.13/site-packages/click/decorators.py:601` |

##### `echo` (`/venv/lib/python3.13/site-packages/click/utils.py:240`)

|     % |  Time | Calls | Caller | Location                  |
| ----: | ----: | ----: | ------ | ------------------------- |
| 91.6% | 0.1ms |     3 | `_out` | `./black/output.py:15`    |
|  8.4% | 9.0µs |     1 | `main` | `./black/__init__.py:244` |

##### `_Option.__init__` (`/venv/lib/python3.13/site-packages/click/parser.py:128`)

|      % |  Time | Calls | Caller                     | Location                                                 |
| -----: | ----: | ----: | -------------------------- | -------------------------------------------------------- |
| 100.0% | 0.1ms |    31 | `_OptionParser.add_option` | `/venv/lib/python3.13/site-packages/click/parser.py:265` |

##### `sorted` (`builtins`)

|     % |   Time | Calls | Caller                       | Location                                               |
| ----: | -----: | ----: | ---------------------------- | ------------------------------------------------------ |
| 59.8% |  0.1ms |     1 | `iter_params_for_processing` | `/venv/lib/python3.13/site-packages/click/core.py:147` |
| 30.7% | 29.5µs |    70 | `_stringify_ast`             | `./black/parsing.py:174`                               |
|  5.5% |  5.3µs |     2 | `parse_ast`                  | `./black/parsing.py:129`                               |
|  4.0% |  3.8µs |     2 | `Mode.get_cache_key`         | `./black/mode.py:258`                                  |

##### `_abc_subclasscheck` (`_abc`)

|      % |  Time | Calls | Caller                      | Location           |
| -----: | ----: | ----: | --------------------------- | ------------------ |
| 100.0% | 0.1ms |    42 | `ABCMeta.__subclasscheck__` | `<frozen abc>:121` |

##### `pop` (`list`)

|     % |   Time | Calls | Caller                           | Location                                                 |
| ----: | -----: | ----: | -------------------------------- | -------------------------------------------------------- |
| 74.8% |  0.1ms |   495 | `Parser.pop`                     | `./blib2to3/pgen2/parse.py:398`                          |
| 14.4% | 12.2µs |    68 | `_stringify_ast_with_new_parent` | `./black/parsing.py:166`                                 |
|  3.9% |  3.3µs |    12 | `pop_context`                    | `/venv/lib/python3.13/site-packages/click/globals.py:49` |
|  2.3% |  1.9µs |     6 | `generate_tokens`                | `./blib2to3/pgen2/tokenize.py:565`                       |
|  2.3% |  1.9µs |    13 | `realpath`                       | `<frozen posixpath>:388`                                 |

##### `__new__` (`type`)

|     % |  Time | Calls | Caller         | Location                                          |
| ----: | ----: | ----: | -------------- | ------------------------------------------------- |
| 91.6% | 0.1ms |   264 | `Base.__new__` | `./blib2to3/pytree.py:81`                         |
|  7.7% | 5.6µs |    32 | `Path.__new__` | `/usr/local/lib/python3.13/pathlib/_local.py:505` |
|  0.7% | 0.5µs |     1 | `<lambda>`     | `<string>:1`                                      |

##### `get` (`dict`)

|     % |   Time | Calls | Caller                          | Location                                                |
| ----: | -----: | ----: | ------------------------------- | ------------------------------------------------------- |
| 37.0% | 24.2µs |   120 | `Parser.classify`               | `./blib2to3/pgen2/parse.py:336`                         |
| 23.7% | 15.5µs |   105 | `BracketTracker.get_open_lsqb`  | `./black/brackets.py:213`                               |
| 10.4% |  6.8µs |    60 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763` |
|  9.1% |  6.0µs |    30 | `_escape`                       | `/usr/local/lib/python3.13/re/_parser.py:371`           |
|  5.7% |  3.7µs |    30 | `Parameter.consume_value`       | `/venv/lib/python3.13/site-packages/click/core.py:2518` |

##### `id` (`builtins`)

|     % |   Time | Calls | Caller                                      | Location                   |
| ----: | -----: | ----: | ------------------------------------------- | -------------------------- |
| 62.7% | 40.5µs |   420 | `Node.update_sibling_maps`                  | `./blib2to3/pytree.py:369` |
| 19.3% | 12.5µs |   105 | `Base.prev_sibling`                         | `./blib2to3/pytree.py:207` |
| 13.0% |  8.4µs |    42 | `Line.contains_uncollapsable_type_comments` | `./black/lines.py:276`     |
|  3.2% |  2.0µs |    15 | `Base.next_sibling`                         | `./blib2to3/pytree.py:193` |
|  1.0% |  0.6µs |     3 | `BracketTracker.mark`                       | `./black/brackets.py:70`   |

#### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise.

##### `Command.__call__` (`/venv/lib/python3.13/site-packages/click/core.py:1651`)

|      % |   Time | Calls | Callee         | Location                                                |
| -----: | -----: | ----: | -------------- | ------------------------------------------------------- |
| 100.0% | 23.2ms |     1 | `Command.main` | `/venv/lib/python3.13/site-packages/click/core.py:1483` |

##### `Command.main` (`/venv/lib/python3.13/site-packages/click/core.py:1483`)

|     % |   Time | Calls | Callee                           | Location                                                |
| ----: | -----: | ----: | -------------------------------- | ------------------------------------------------------- |
| 90.1% | 20.9ms |     1 | `Command.invoke`                 | `/venv/lib/python3.13/site-packages/click/core.py:1400` |
|  9.7% |  2.3ms |     1 | `Command.make_context`           | `/venv/lib/python3.13/site-packages/click/core.py:1330` |
|  0.1% | 15.8µs |     1 | `Command._main_shell_completion` | `/venv/lib/python3.13/site-packages/click/core.py:1619` |
| <0.1% |  8.1µs |     1 | `_detect_program_name`           | `/venv/lib/python3.13/site-packages/click/utils.py:550` |
| <0.1% |  4.3µs |     1 | `Context.__exit__`               | `/venv/lib/python3.13/site-packages/click/core.py:558`  |

##### `Command.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:1400`)

|      % |   Time | Calls | Callee           | Location                                               |
| -----: | -----: | ----: | ---------------- | ------------------------------------------------------ |
| 100.0% | 20.9ms |     1 | `Context.invoke` | `/venv/lib/python3.13/site-packages/click/core.py:861` |

##### `Context.invoke` (`/venv/lib/python3.13/site-packages/click/core.py:861`)

|     % |   Time | Calls | Callee                               | Location                                                    |
| ----: | -----: | ----: | ------------------------------------ | ----------------------------------------------------------- |
| 99.9% | 20.8ms |     1 | `pass_context.<locals>.new_func`     | `/venv/lib/python3.13/site-packages/click/decorators.py:33` |
| <0.1% |  8.3µs |     1 | `_GeneratorContextManager.__exit__`  | `/usr/local/lib/python3.13/contextlib.py:145`               |
| <0.1% |  2.1µs |     1 | `Context.__exit__`                   | `/venv/lib/python3.13/site-packages/click/core.py:558`      |
| <0.1% |  1.1µs |     1 | `contextmanager.<locals>.helper`     | `/usr/local/lib/python3.13/contextlib.py:303`               |
| <0.1% |  0.7µs |     1 | `_GeneratorContextManager.__enter__` | `/usr/local/lib/python3.13/contextlib.py:136`               |

##### `pass_context.<locals>.new_func` (`/venv/lib/python3.13/site-packages/click/decorators.py:33`)

|     % |   Time | Calls | Callee                | Location                                                 |
| ----: | -----: | ----: | --------------------- | -------------------------------------------------------- |
| 99.9% | 20.8ms |     1 | `main`                | `./black/__init__.py:244`                                |
| <0.1% |  1.2µs |     1 | `get_current_context` | `/venv/lib/python3.13/site-packages/click/globals.py:20` |

##### `main` (`./black/__init__.py:244`)

|     % |   Time | Calls | Callee           | Location                                               |
| ----: | -----: | ----: | ---------------- | ------------------------------------------------------ |
| 94.3% | 19.6ms |     1 | `reformat_one`   | `./black/__init__.py:860`                              |
|  5.1% |  1.1ms |     1 | `get_sources`    | `./black/__init__.py:724`                              |
|  0.2% | 39.8µs |     2 | `out`            | `./black/output.py:33`                                 |
|  0.1% | 21.8µs |     1 | `Context.exit`   | `/venv/lib/python3.13/site-packages/click/core.py:823` |
| <0.1% | 10.4µs |     1 | `Report.__str__` | `./black/report.py:80`                                 |

##### `reformat_one` (`./black/__init__.py:860`)

|     % |   Time | Calls | Callee                 | Location                  |
| ----: | -----: | ----: | ---------------------- | ------------------------- |
| 96.5% | 18.9ms |     1 | `format_file_in_place` | `./black/__init__.py:917` |
|  2.5% |  0.5ms |     1 | `Cache.write`          | `./black/cache.py:132`    |
|  0.4% |  0.1ms |     1 | `Report.done`          | `./black/report.py:36`    |
|  0.2% | 48.1µs |     1 | `Cache.read`           | `./black/cache.py:60`     |
|  0.1% | 29.0µs |     1 | `Cache.is_changed`     | `./black/cache.py:101`    |

##### `format_file_in_place` (`./black/__init__.py:917`)

|     % |   Time | Calls | Callee                 | Location                   |
| ----: | -----: | ----: | ---------------------- | -------------------------- |
| 98.7% | 18.7ms |     1 | `format_file_contents` | `./black/__init__.py:1054` |
|  0.5% |  0.1ms |     2 | `open`                 | `_io`                      |
|  0.3% |  0.1ms |     1 | `decode_bytes`         | `./black/__init__.py:1290` |
|  0.1% | 21.5µs |     1 | `__exit__`             | `_io.TextIOWrapper`        |
|  0.1% | 15.9µs |     1 | `read`                 | `_io.BufferedReader`       |

##### `format_file_contents` (`./black/__init__.py:1054`)

|     % |   Time | Calls | Callee                            | Location                   |
| ----: | -----: | ----: | --------------------------------- | -------------------------- |
| 72.7% | 13.6ms |     1 | `format_str`                      | `./black/__init__.py:1189` |
| 27.2% |  5.1ms |     1 | `check_stability_and_equivalence` | `./black/__init__.py:1037` |

##### `_format_str_once` (`./black/__init__.py:1236`)

|     % |  Time | Calls | Callee                   | Location                   |
| ----: | ----: | ----: | ------------------------ | -------------------------- |
| 32.6% | 5.7ms |     3 | `lib2to3_parse`          | `./black/parsing.py:55`    |
| 27.3% | 4.7ms |    33 | `Visitor.visit`          | `./black/nodes.py:163`     |
| 22.2% | 3.8ms |     3 | `normalize_fmt_off`      | `./black/comments.py:168`  |
|  6.3% | 1.1ms |    60 | `transform_line`         | `./black/linegen.py:601`   |
|  4.9% | 0.8ms |     3 | `detect_target_versions` | `./black/__init__.py:1464` |

##### `format_str` (`./black/__init__.py:1189`)

|     % |   Time | Calls | Callee             | Location                   |
| ----: | -----: | ----: | ------------------ | -------------------------- |
| 99.9% | 13.6ms |     2 | `_format_str_once` | `./black/__init__.py:1236` |

##### `lib2to3_parse` (`./black/parsing.py:55`)

|     % |   Time | Calls | Callee                | Location                           |
| ----: | -----: | ----: | --------------------- | ---------------------------------- |
| 98.5% |  5.6ms |     3 | `Driver.parse_string` | `./blib2to3/pgen2/driver.py:198`   |
|  0.6% | 36.3µs |     3 | `Driver.__init__`     | `./blib2to3/pgen2/driver.py:108`   |
|  0.1% |  6.2µs |     3 | `get_grammars`        | `./black/parsing.py:24`            |
|  0.1% |  3.8µs |     3 | `generate_tokens`     | `./blib2to3/pgen2/tokenize.py:565` |
| <0.1% |  2.4µs |     3 | `isinstance`          | `builtins`                         |

##### `Driver.parse_string` (`./blib2to3/pgen2/driver.py:198`)

|     % |  Time | Calls | Callee                | Location                         |
| ----: | ----: | ----: | --------------------- | -------------------------------- |
| 99.5% | 5.5ms |     3 | `Driver.parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `Driver.parse_tokens` (`./blib2to3/pgen2/driver.py:114`)

|     % |   Time | Calls | Callee                | Location                                             |
| ----: | -----: | ----: | --------------------- | ---------------------------------------------------- |
| 52.5% |  2.9ms |   150 | `Parser.addtoken`     | `./blib2to3/pgen2/parse.py:242`                      |
| 36.2% |  2.0ms |   155 | `TokenProxy.__next__` | `./blib2to3/pgen2/driver.py:80`                      |
|  1.4% |  0.1ms |   153 | `Logger.debug`        | `/usr/local/lib/python3.13/logging/__init__.py:1503` |
|  0.5% | 27.0µs |   152 | `endswith`            | `str`                                                |
|  0.2% |  9.0µs |     3 | `Parser.setup`        | `./blib2to3/pgen2/parse.py:216`                      |

##### `check_stability_and_equivalence` (`./black/__init__.py:1037`)

|     % |  Time | Calls | Callee              | Location                   |
| ----: | ----: | ----: | ------------------- | -------------------------- |
| 73.7% | 3.8ms |     1 | `assert_stable`     | `./black/__init__.py:1557` |
| 26.0% | 1.3ms |     1 | `assert_equivalent` | `./black/__init__.py:1524` |

##### `Visitor.visit` (`./black/nodes.py:163`)

|     % |  Time | Calls | Callee                            | Location                 |
| ----: | ----: | ----: | --------------------------------- | ------------------------ |
| 96.5% | 4.6ms |   219 | `LineGenerator.visit_default`     | `./black/linegen.py:134` |
| 86.8% | 4.1ms |    51 | `LineGenerator.visit_stmt`        | `./black/linegen.py:199` |
| 73.1% | 3.5ms |    39 | `LineGenerator.visit_simple_stmt` | `./black/linegen.py:295` |
| 71.9% | 3.4ms |    33 | `LineGenerator.visit_suite`       | `./black/linegen.py:288` |
| 12.3% | 0.6ms |     6 | `LineGenerator.visit_power`       | `./black/linegen.py:341` |

##### `LineGenerator.visit_default` (`./black/linegen.py:134`)

|     % |   Time | Calls | Callee                             | Location                  |
| ----: | -----: | ----: | ---------------------------------- | ------------------------- |
| 99.6% |  4.5ms |   300 | `Visitor.visit_default`            | `./black/nodes.py:187`    |
| 35.6% |  1.6ms |   138 | `Line.append`                      | `./black/lines.py:63`     |
| 15.8% |  0.7ms |   180 | `generate_comments`                | `./black/comments.py:52`  |
|  0.8% | 35.6µs |   180 | `BracketTracker.any_open_brackets` | `./black/brackets.py:137` |
|  0.6% | 28.2µs |   243 | `isinstance`                       | `builtins`                |

##### `Visitor.visit_default` (`./black/nodes.py:187`)

|     % |   Time | Calls | Callee          | Location               |
| ----: | -----: | ----: | --------------- | ---------------------- |
| 99.8% |  4.5ms |   228 | `Visitor.visit` | `./black/nodes.py:163` |
|  0.9% | 41.3µs |   243 | `isinstance`    | `builtins`             |

##### `LineGenerator.visit_stmt` (`./black/linegen.py:199`)

|     % |   Time | Calls | Callee                       | Location                  |
| ----: | -----: | ----: | ---------------------------- | ------------------------- |
| 97.3% |  4.0ms |   117 | `Visitor.visit`              | `./black/nodes.py:163`    |
| 11.3% |  0.5ms |    21 | `normalize_invisible_parens` | `./black/linegen.py:1328` |
|  0.6% | 25.9µs |     9 | `LineGenerator.line`         | `./black/linegen.py:109`  |
|  0.3% | 12.1µs |    90 | `is_name_token`              | `./black/nodes.py:979`    |

##### `normalize_fmt_off` (`./black/comments.py:168`)

|     % |  Time | Calls | Callee                     | Location                  |
| ----: | ----: | ----: | -------------------------- | ------------------------- |
| 99.8% | 3.8ms |     3 | `convert_one_fmt_off_pair` | `./black/comments.py:177` |

##### `convert_one_fmt_off_pair` (`./black/comments.py:177`)

|     % |   Time | Calls | Callee          | Location                   |
| ----: | -----: | ----: | --------------- | -------------------------- |
| 95.7% |  3.7ms |   153 | `Base.leaves`   | `./blib2to3/pytree.py:221` |
|  0.4% | 17.1µs |   150 | `Leaf.prefix`   | `./blib2to3/pytree.py:473` |
|  0.1% |  2.9µs |     5 | `list_comments` | `./black/comments.py:79`   |

##### `assert_stable` (`./black/__init__.py:1557`)

|     % |  Time | Calls | Callee             | Location                   |
| ----: | ----: | ----: | ------------------ | -------------------------- |
| 99.8% | 3.7ms |     1 | `_format_str_once` | `./black/__init__.py:1236` |

##### `Base.leaves` (`./blib2to3/pytree.py:221`)

|     % |   Time | Calls | Callee        | Location                   |
| ----: | -----: | ----: | ------------- | -------------------------- |
| 99.1% |  3.6ms |   594 | `Base.leaves` | `./blib2to3/pytree.py:221` |
|  0.6% | 20.8µs |   312 | `Leaf.leaves` | `./blib2to3/pytree.py:462` |

##### `LineGenerator.visit_simple_stmt` (`./black/linegen.py:295`)

|     % |   Time | Calls | Callee                        | Location                 |
| ----: | -----: | ----: | ----------------------------- | ------------------------ |
| 93.7% |  3.2ms |    24 | `LineGenerator.visit_default` | `./black/linegen.py:134` |
|  1.8% |  0.1ms |    39 | `LineGenerator.line`          | `./black/linegen.py:109` |
|  0.9% | 31.3µs |    24 | `is_stub_suite`               | `./black/nodes.py:801`   |
|  0.3% | 11.6µs |    24 | `is_arith_like`               | `./black/nodes.py:548`   |

##### `LineGenerator.visit_suite` (`./black/linegen.py:288`)

|     % |  Time | Calls | Callee                        | Location                 |
| ----: | ----: | ----: | ----------------------------- | ------------------------ |
| 99.4% | 3.4ms |    33 | `LineGenerator.visit_default` | `./black/linegen.py:134` |
|  0.3% | 8.6µs |     6 | `is_stub_suite`               | `./black/nodes.py:801`   |

##### `Command.make_context` (`/venv/lib/python3.13/site-packages/click/core.py:1330`)

|     % |   Time | Calls | Callee                               | Location                                                |
| ----: | -----: | ----: | ------------------------------------ | ------------------------------------------------------- |
| 97.5% |  2.2ms |     1 | `Command.parse_args`                 | `/venv/lib/python3.13/site-packages/click/core.py:1367` |
|  0.7% | 14.8µs |     1 | `Context.__init__`                   | `/venv/lib/python3.13/site-packages/click/core.py:345`  |
|  0.4% |  8.3µs |     1 | `contextmanager.<locals>.helper`     | `/usr/local/lib/python3.13/contextlib.py:303`           |
|  0.4% |  8.3µs |     1 | `_GeneratorContextManager.__enter__` | `/usr/local/lib/python3.13/contextlib.py:136`           |
|  0.1% |  2.5µs |     1 | `_GeneratorContextManager.__exit__`  | `/usr/local/lib/python3.13/contextlib.py:145`           |

##### `Command.parse_args` (`/venv/lib/python3.13/site-packages/click/core.py:1367`)

|     % |   Time | Calls | Callee                          | Location                                                 |
| ----: | -----: | ----: | ------------------------------- | -------------------------------------------------------- |
| 65.4% |  1.4ms |    30 | `Parameter.handle_parse_result` | `/venv/lib/python3.13/site-packages/click/core.py:2763`  |
| 27.0% |  0.6ms |     1 | `Command.make_parser`           | `/venv/lib/python3.13/site-packages/click/core.py:1227`  |
|  2.6% |  0.1ms |     1 | `iter_params_for_processing`    | `/venv/lib/python3.13/site-packages/click/core.py:147`   |
|  2.3% |  0.1ms |     1 | `Command.get_params`            | `/venv/lib/python3.13/site-packages/click/core.py:1103`  |
|  1.1% | 25.1µs |     1 | `_OptionParser.parse_args`      | `/venv/lib/python3.13/site-packages/click/parser.py:298` |

##### `next` (`builtins`)

|     % |   Time | Calls | Callee                         | Location                                               |
| ----: | -----: | ----: | ------------------------------ | ------------------------------------------------------ |
| 90.8% |  1.9ms |   155 | `generate_tokens`              | `./blib2to3/pgen2/tokenize.py:565`                     |
|  1.9% | 38.8µs |    30 | `hug_power_op`                 | `./black/trans.py:85`                                  |
|  0.8% | 16.1µs |     1 | `_RandomNameSequence.__next__` | `/usr/local/lib/python3.13/tempfile.py:155`            |
|  0.4% |  8.0µs |     2 | `Context.scope`                | `/venv/lib/python3.13/site-packages/click/core.py:572` |
|  0.2% |  3.4µs |    61 | `augment_usage_errors`         | `/venv/lib/python3.13/site-packages/click/core.py:128` |

##### `Parameter.handle_parse_result` (`/venv/lib/python3.13/site-packages/click/core.py:2763`)

|     % |   Time | Calls | Callee                              | Location                                                |
| ----: | -----: | ----: | ----------------------------------- | ------------------------------------------------------- |
| 70.9% |  1.0ms |    29 | `Option.process_value`              | `/venv/lib/python3.13/site-packages/click/core.py:3683` |
| 13.2% |  0.2ms |    29 | `Option.consume_value`              | `/venv/lib/python3.13/site-packages/click/core.py:3627` |
|  2.6% | 37.7µs |    30 | `contextmanager.<locals>.helper`    | `/usr/local/lib/python3.13/contextlib.py:303`           |
|  2.6% | 36.9µs |     1 | `Parameter.process_value`           | `/venv/lib/python3.13/site-packages/click/core.py:2640` |
|  1.7% | 24.2µs |    30 | `_GeneratorContextManager.__exit__` | `/usr/local/lib/python3.13/contextlib.py:145`           |

##### `join` (`str`)

|     % |  Time | Calls | Callee           | Location                 |
| ----: | ----: | ----: | ---------------- | ------------------------ |
| 92.3% | 1.0ms |   320 | `_stringify_ast` | `./black/parsing.py:174` |

##### `Parameter.process_value` (`/venv/lib/python3.13/site-packages/click/core.py:2640`)

|     % |   Time | Calls | Callee                      | Location                                                |
| ----: | -----: | ----: | --------------------------- | ------------------------------------------------------- |
| 62.5% |  0.6ms |     1 | `read_pyproject_toml`       | `./black/__init__.py:123`                               |
| 21.9% |  0.2ms |     4 | `validate_regex`            | `./black/__init__.py:233`                               |
|  7.8% |  0.1ms |    21 | `Parameter.type_cast_value` | `/venv/lib/python3.13/site-packages/click/core.py:2566` |
|  1.3% | 13.0µs |     9 | `Context.__exit__`          | `/venv/lib/python3.13/site-packages/click/core.py:558`  |
|  1.1% | 11.0µs |     9 | `Context.__enter__`         | `/venv/lib/python3.13/site-packages/click/core.py:553`  |

##### `Option.process_value` (`/venv/lib/python3.13/site-packages/click/core.py:3683`)

|     % |  Time | Calls | Callee                    | Location                                                |
| ----: | ----: | ----: | ------------------------- | ------------------------------------------------------- |
| 97.9% | 1.0ms |    29 | `Parameter.process_value` | `/venv/lib/python3.13/site-packages/click/core.py:2640` |
|  0.5% | 5.5µs |    15 | `Option.is_bool_flag`     | `/venv/lib/python3.13/site-packages/click/core.py:3060` |

##### `compile` (`/usr/local/lib/python3.13/re/__init__.py:287`)

|     % |  Time | Calls | Callee     | Location                                       |
| ----: | ----: | ----: | ---------- | ---------------------------------------------- |
| 99.7% | 1.0ms |     2 | `_compile` | `/usr/local/lib/python3.13/re/__init__.py:330` |

##### `_compile` (`/usr/local/lib/python3.13/re/__init__.py:330`)

|     % |   Time | Calls | Callee         | Location                                        |
| ----: | -----: | ----: | -------------- | ----------------------------------------------- |
| 95.8% |  1.0ms |     2 | `compile`      | `/usr/local/lib/python3.13/re/_compiler.py:743` |
|  1.7% | 16.4µs |     2 | `Flag.__and__` | `/usr/local/lib/python3.13/enum.py:1609`        |
|  0.4% |  3.7µs |     2 | `isstring`     | `/usr/local/lib/python3.13/re/_compiler.py:573` |
|  0.1% |  1.4µs |     4 | `isinstance`   | `builtins`                                      |
|  0.1% |  0.8µs |     2 | `pop`          | `dict`                                          |

##### `compile` (`/usr/local/lib/python3.13/re/_compiler.py:743`)

|     % |  Time | Calls | Callee         | Location                                        |
| ----: | ----: | ----: | -------------- | ----------------------------------------------- |
| 69.1% | 0.7ms |     2 | `parse`        | `/usr/local/lib/python3.13/re/_parser.py:970`   |
| 29.2% | 0.3ms |     2 | `_code`        | `/usr/local/lib/python3.13/re/_compiler.py:576` |
|  0.3% | 3.2µs |     2 | `compile`      | `_sre`                                          |
|  0.1% | 1.0µs |     4 | `State.groups` | `/usr/local/lib/python3.13/re/_parser.py:82`    |
|  0.1% | 0.6µs |     2 | `isstring`     | `/usr/local/lib/python3.13/re/_compiler.py:573` |

##### `parse` (`/usr/local/lib/python3.13/re/_parser.py:970`)

|     % |  Time | Calls | Callee               | Location                                      |
| ----: | ----: | ----: | -------------------- | --------------------------------------------- |
| 97.2% | 0.6ms |     2 | `_parse_sub`         | `/usr/local/lib/python3.13/re/_parser.py:451` |
|  0.8% | 5.5µs |     2 | `Tokenizer.__init__` | `/usr/local/lib/python3.13/re/_parser.py:230` |
|  0.2% | 1.5µs |     2 | `fix_flags`          | `/usr/local/lib/python3.13/re/_parser.py:954` |
|  0.1% | 0.4µs |     2 | `State.__init__`     | `/usr/local/lib/python3.13/re/_parser.py:76`  |

##### `_parse_sub` (`/usr/local/lib/python3.13/re/_parser.py:451`)

|     % |   Time | Calls | Callee                   | Location                                      |
| ----: | -----: | ----: | ------------------------ | --------------------------------------------- |
| 95.7% |  0.6ms |    23 | `_parse`                 | `/usr/local/lib/python3.13/re/_parser.py:511` |
|  2.2% | 14.2µs |    23 | `Tokenizer.match`        | `/usr/local/lib/python3.13/re/_parser.py:255` |
|  0.9% |  6.0µs |    18 | `SubPattern.__getitem__` | `/usr/local/lib/python3.13/re/_parser.py:167` |
|  0.5% |  3.2µs |    23 | `append`                 | `list`                                        |
|  0.5% |  3.2µs |    18 | `SubPattern.__len__`     | `/usr/local/lib/python3.13/re/_parser.py:163` |

##### `_parse` (`/usr/local/lib/python3.13/re/_parser.py:511`)

|     % |  Time | Calls | Callee                   | Location                                      |
| ----: | ----: | ----: | ------------------------ | --------------------------------------------- |
| 84.2% | 0.5ms |     2 | `_parse_sub`             | `/usr/local/lib/python3.13/re/_parser.py:451` |
| 10.3% | 0.1ms |     2 | `State.closegroup`       | `/usr/local/lib/python3.13/re/_parser.py:97`  |
| 10.2% | 0.1ms |   153 | `Tokenizer.get`          | `/usr/local/lib/python3.13/re/_parser.py:260` |
| 10.1% | 0.1ms |   156 | `SubPattern.__getitem__` | `/usr/local/lib/python3.13/re/_parser.py:167` |
|  8.7% | 0.1ms |   152 | `SubPattern.append`      | `/usr/local/lib/python3.13/re/_parser.py:175` |

##### `Command.make_parser` (`/venv/lib/python3.13/site-packages/click/core.py:1227`)

|     % |  Time | Calls | Callee                   | Location                                                 |
| ----: | ----: | ----: | ------------------------ | -------------------------------------------------------- |
| 61.3% | 0.4ms |     1 | `Command.get_params`     | `/venv/lib/python3.13/site-packages/click/core.py:1103`  |
| 34.5% | 0.2ms |    29 | `Option.add_to_parser`   | `/venv/lib/python3.13/site-packages/click/core.py:3325`  |
|  0.6% | 3.3µs |     1 | `Argument.add_to_parser` | `/venv/lib/python3.13/site-packages/click/core.py:3800`  |
|  0.3% | 1.7µs |     1 | `_OptionParser.__init__` | `/venv/lib/python3.13/site-packages/click/parser.py:241` |

##### `stat` (`posix`)

|     % |  Time | Calls | Callee                | Location                                          |
| ----: | ----: | ----: | --------------------- | ------------------------------------------------- |
| 26.4% | 0.1ms |    14 | `PurePath.__fspath__` | `/usr/local/lib/python3.13/pathlib/_local.py:166` |

##### `Path.stat` (`/usr/local/lib/python3.13/pathlib/_local.py:510`)

|     % |  Time | Calls | Callee | Location |
| ----: | ----: | ----: | ------ | -------- |
| 98.6% | 0.4ms |    14 | `stat` | `posix`  |

##### `Command.get_params` (`/venv/lib/python3.13/site-packages/click/core.py:1103`)

|     % |  Time | Calls | Callee                                  | Location                                                |
| ----: | ----: | ----: | --------------------------------------- | ------------------------------------------------------- |
| 68.8% | 0.3ms |     2 | `Command.get_help_option`               | `/venv/lib/python3.13/site-packages/click/core.py:1193` |
| 23.4% | 0.1ms |     4 | `Counter.__init__`                      | `/usr/local/lib/python3.13/collections/__init__.py:602` |
|  0.9% | 3.8µs |     2 | `Command.get_params.<locals>.<genexpr>` | `/venv/lib/python3.13/site-packages/click/core.py:1115` |
|  0.4% | 1.8µs |     2 | `Command.get_params.<locals>.<genexpr>` | `/venv/lib/python3.13/site-packages/click/core.py:1130` |
|  0.2% | 0.8µs |     4 | `items`                                 | `Counter`                                               |

##### `isinstance` (`builtins`)

|     % |  Time | Calls | Callee                      | Location           |
| ----: | ----: | ----: | --------------------------- | ------------------ |
| 29.5% | 0.1ms |    10 | `ABCMeta.__instancecheck__` | `<frozen abc>:117` |

##### `Command.get_help_option` (`/venv/lib/python3.13/site-packages/click/core.py:1193`)

|     % |  Time | Calls | Callee                          | Location                                                     |
| ----: | ----: | ----: | ------------------------------- | ------------------------------------------------------------ |
| 40.5% | 0.1ms |     1 | `help_option`                   | `/venv/lib/python3.13/site-packages/click/decorators.py:601` |
| 33.8% | 0.1ms |     1 | `option.<locals>.decorator`     | `/venv/lib/python3.13/site-packages/click/decorators.py:373` |
| 21.2% | 0.1ms |     2 | `Command.get_help_option_names` | `/venv/lib/python3.13/site-packages/click/core.py:1178`      |
|  0.8% | 2.2µs |     1 | `ModuleSpec.parent`             | `<frozen importlib._bootstrap>:645`                          |
|  0.1% | 0.2µs |     1 | `pop`                           | `list`                                                       |

##### `_code` (`/usr/local/lib/python3.13/re/_compiler.py:576`)

|     % |   Time | Calls | Callee          | Location                                        |
| ----: | -----: | ----: | --------------- | ----------------------------------------------- |
| 83.3% |  0.2ms |     2 | `_compile`      | `/usr/local/lib/python3.13/re/_compiler.py:37`  |
| 10.9% | 30.2µs |     2 | `_compile_info` | `/usr/local/lib/python3.13/re/_compiler.py:514` |
|  0.1% |  0.3µs |     2 | `append`        | `list`                                          |

##### `_compile` (`/usr/local/lib/python3.13/re/_compiler.py:37`)

|     % |   Time | Calls | Callee                   | Location                                        |
| ----: | -----: | ----: | ------------------------ | ----------------------------------------------- |
| 97.1% |  0.2ms |    24 | `_compile`               | `/usr/local/lib/python3.13/re/_compiler.py:37`  |
| 24.0% |  0.1ms |   173 | `SubPattern.__getitem__` | `/usr/local/lib/python3.13/re/_parser.py:167`   |
| 15.2% | 35.2µs |   399 | `append`                 | `list`                                          |
|  3.5% |  8.2µs |    86 | `len`                    | `builtins`                                      |
|  0.5% |  1.2µs |     1 | `_simple`                | `/usr/local/lib/python3.13/re/_compiler.py:401` |

##### `len` (`builtins`)

|    % |  Time | Calls | Callee                 | Location                                         |
| ---: | ----: | ----: | ---------------------- | ------------------------------------------------ |
| 3.6% | 8.0µs |    26 | `SubPattern.__len__`   | `/usr/local/lib/python3.13/re/_parser.py:163`    |
| 1.5% | 3.3µs |    16 | `_PathParents.__len__` | `/usr/local/lib/python3.13/pathlib/_local.py:41` |

##### `PathBase.is_file` (`/usr/local/lib/python3.13/pathlib/_abc.py:476`)

|     % |  Time | Calls | Callee          | Location                                          |
| ----: | ----: | ----: | --------------- | ------------------------------------------------- |
| 93.8% | 0.2ms |     6 | `Path.stat`     | `/usr/local/lib/python3.13/pathlib/_local.py:510` |
|  2.0% | 4.1µs |     5 | `_ignore_error` | `/usr/local/lib/python3.13/pathlib/_abc.py:38`    |
|  0.2% | 0.5µs |     1 | `S_ISREG`       | `_stat`                                           |

##### `Option.add_to_parser` (`/venv/lib/python3.13/site-packages/click/core.py:3325`)

|     % |  Time | Calls | Callee                         | Location                                                 |
| ----: | ----: | ----: | ------------------------------ | -------------------------------------------------------- |
| 80.7% | 0.2ms |    31 | `_OptionParser.add_option`     | `/venv/lib/python3.13/site-packages/click/parser.py:265` |
|  2.9% | 5.9µs |    15 | `Option.is_bool_flag`          | `/venv/lib/python3.13/site-packages/click/core.py:3060`  |
|  1.1% | 2.2µs |    13 | `Option.flag_activation_value` | `/venv/lib/python3.13/site-packages/click/core.py:3069`  |

##### `PathBase.exists` (`/usr/local/lib/python3.13/pathlib/_abc.py:442`)

|     % |  Time | Calls | Callee          | Location                                          |
| ----: | ----: | ----: | --------------- | ------------------------------------------------- |
| 95.9% | 0.2ms |     3 | `Path.stat`     | `/usr/local/lib/python3.13/pathlib/_local.py:510` |
|  1.5% | 2.9µs |     3 | `_ignore_error` | `/usr/local/lib/python3.13/pathlib/_abc.py:38`    |

##### `Option.consume_value` (`/venv/lib/python3.13/site-packages/click/core.py:3627`)

|     % |   Time | Calls | Callee                    | Location                                                |
| ----: | -----: | ----: | ------------------------- | ------------------------------------------------------- |
| 80.2% |  0.2ms |    29 | `Parameter.consume_value` | `/venv/lib/python3.13/site-packages/click/core.py:2518` |
|  8.9% | 17.0µs |     2 | `isinstance`              | `builtins`                                              |

##### `PurePath.__str__` (`/usr/local/lib/python3.13/pathlib/_local.py:227`)

|     % |   Time | Calls | Callee                          | Location                                          |
| ----: | -----: | ----: | ------------------------------- | ------------------------------------------------- |
| 66.5% |  0.1ms |    16 | `PurePath.drive`                | `/usr/local/lib/python3.13/pathlib/_local.py:289` |
|  8.3% | 14.6µs |    16 | `PurePath._format_parsed_parts` | `/usr/local/lib/python3.13/pathlib/_local.py:237` |
|  0.6% |  1.1µs |    16 | `PurePath.root`                 | `/usr/local/lib/python3.13/pathlib/_local.py:298` |
|  0.5% |  0.8µs |    16 | `PurePath._tail`                | `/usr/local/lib/python3.13/pathlib/_local.py:307` |

##### `any` (`builtins`)

|     % |  Time | Calls | Callee                                         | Location                           |
| ----: | ----: | ----: | ---------------------------------------------- | ---------------------------------- |
| 57.8% | 0.1ms |   369 | `is_fstring_start.<locals>.<genexpr>`          | `./blib2to3/pgen2/tokenize.py:471` |
|  3.7% | 6.2µs |    30 | `get_features_used.<locals>.<genexpr>`         | `./black/__init__.py:1424`         |
|  3.1% | 5.2µs |    12 | `Line.is_complex_subscript.<locals>.<genexpr>` | `./black/lines.py:456`             |

##### `parse` (`/usr/local/lib/python3.13/ast.py:30`)

|     % |  Time | Calls | Callee       | Location   |
| ----: | ----: | ----: | ------------ | ---------- |
| 97.6% | 0.2ms |     2 | `compile`    | `builtins` |
|  0.1% | 0.1µs |     2 | `isinstance` | `builtins` |

##### `_OptionParser.add_option` (`/venv/lib/python3.13/site-packages/click/parser.py:265`)

|     % |  Time | Calls | Callee             | Location                                                 |
| ----: | ----: | ----: | ------------------ | -------------------------------------------------------- |
| 61.3% | 0.1ms |    31 | `_Option.__init__` | `/venv/lib/python3.13/site-packages/click/parser.py:128` |
|  3.6% | 6.0µs |    31 | `update`           | `set`                                                    |
|  1.9% | 3.1µs |    41 | `_normalize_opt`   | `/venv/lib/python3.13/site-packages/click/parser.py:120` |

##### `open` (`_io`)

|     % |   Time | Calls | Callee                               | Location                                          |
| ----: | -----: | ----: | ------------------------------------ | ------------------------------------------------- |
| 28.3% | 45.5µs |     1 | `NamedTemporaryFile.<locals>.opener` | `/usr/local/lib/python3.13/tempfile.py:632`       |
|  1.4% |  2.2µs |     3 | `PurePath.__fspath__`                | `/usr/local/lib/python3.13/pathlib/_local.py:166` |
|  0.2% |  0.4µs |     1 | `IncrementalEncoder.__init__`        | `<frozen codecs>:189`                             |

##### `Path.mkdir` (`/usr/local/lib/python3.13/pathlib/_local.py:717`)

|     % |   Time | Calls | Callee            | Location                                          |
| ----: | -----: | ----: | ----------------- | ------------------------------------------------- |
| 82.7% |  0.1ms |     3 | `mkdir`           | `posix`                                           |
| 74.5% |  0.1ms |     2 | `Path.mkdir`      | `/usr/local/lib/python3.13/pathlib/_local.py:717` |
|  9.5% | 15.2µs |     2 | `PurePath.parent` | `/usr/local/lib/python3.13/pathlib/_local.py:329` |
|  2.1% |  3.4µs |     1 | `PurePath.__eq__` | `/usr/local/lib/python3.13/pathlib/_local.py:193` |

##### `Parameter.consume_value` (`/venv/lib/python3.13/site-packages/click/core.py:2518`)

|     % |   Time | Calls | Callee                     | Location                                                |
| ----: | -----: | ----: | -------------------------- | ------------------------------------------------------- |
| 41.7% |  0.1ms |    29 | `Option.get_default`       | `/venv/lib/python3.13/site-packages/click/core.py:3222` |
| 19.7% | 30.4µs |    29 | `Option.value_from_envvar` | `/venv/lib/python3.13/site-packages/click/core.py:3579` |
|  5.8% |  9.0µs |    29 | `Context.lookup_default`   | `/venv/lib/python3.13/site-packages/click/core.py:789`  |
|  2.4% |  3.7µs |    30 | `get`                      | `dict`                                                  |
|  2.1% |  3.2µs |    29 | `Context._default_map_has` | `/venv/lib/python3.13/site-packages/click/core.py:765`  |

##### `mkdir` (`posix`)

|    % |  Time | Calls | Callee                | Location                                          |
| ---: | ----: | ----: | --------------------- | ------------------------------------------------- |
| 1.2% | 1.6µs |     3 | `PurePath.__fspath__` | `/usr/local/lib/python3.13/pathlib/_local.py:166` |

##### `PurePath.drive` (`/usr/local/lib/python3.13/pathlib/_local.py:289`)

|     % |   Time | Calls | Callee                 | Location                                          |
| ----: | -----: | ----: | ---------------------- | ------------------------------------------------- |
| 50.5% |  0.1ms |    17 | `PurePath._parse_path` | `/usr/local/lib/python3.13/pathlib/_local.py:257` |
| 29.8% | 37.8µs |    17 | `PurePath._raw_path`   | `/usr/local/lib/python3.13/pathlib/_local.py:277` |

##### `PurePath.__fspath__` (`/usr/local/lib/python3.13/pathlib/_local.py:166`)

|     % |  Time | Calls | Callee             | Location                                          |
| ----: | ----: | ----: | ------------------ | ------------------------------------------------- |
| 89.0% | 0.1ms |    25 | `PurePath.__str__` | `/usr/local/lib/python3.13/pathlib/_local.py:227` |

##### `SubPattern.__getitem__` (`/usr/local/lib/python3.13/re/_parser.py:167`)

|     % |   Time | Calls | Callee                | Location                                      |
| ----: | -----: | ----: | --------------------- | --------------------------------------------- |
| 29.8% | 36.8µs |   348 | `isinstance`          | `builtins`                                    |
|  0.1% |  0.1µs |     1 | `SubPattern.__init__` | `/usr/local/lib/python3.13/re/_parser.py:112` |

##### `help_option` (`/venv/lib/python3.13/site-packages/click/decorators.py:601`)

|     % |  Time | Calls | Callee       | Location                                                     |
| ----: | ----: | ----: | ------------ | ------------------------------------------------------------ |
| 92.7% | 0.1ms |     1 | `gettext`    | `/usr/local/lib/python3.13/gettext.py:630`                   |
|  0.7% | 0.8µs |     5 | `setdefault` | `dict`                                                       |
|  0.7% | 0.8µs |     1 | `option`     | `/venv/lib/python3.13/site-packages/click/decorators.py:352` |

##### `ABCMeta.__instancecheck__` (`<frozen abc>:117`)

|     % |  Time | Calls | Callee               | Location |
| ----: | ----: | ----: | -------------------- | -------- |
| 97.2% | 0.1ms |    10 | `_abc_instancecheck` | `_abc`   |

##### `Path.resolve` (`/usr/local/lib/python3.13/pathlib/_local.py:664`)

|     % |   Time | Calls | Callee                       | Location                                        |
| ----: | -----: | ----: | ---------------------------- | ----------------------------------------------- |
| 73.7% |  0.1ms |     4 | `realpath`                   | `<frozen posixpath>:388`                        |
| 16.1% | 17.6µs |     4 | `PurePathBase.with_segments` | `/usr/local/lib/python3.13/pathlib/_abc.py:130` |

##### `_abc_instancecheck` (`_abc`)

|     % |  Time | Calls | Callee                      | Location           |
| ----: | ----: | ----: | --------------------------- | ------------------ |
| 86.0% | 0.1ms |     7 | `ABCMeta.__subclasscheck__` | `<frozen abc>:121` |

##### `gettext` (`/usr/local/lib/python3.13/gettext.py:630`)

|     % |  Time | Calls | Callee     | Location                                   |
| ----: | ----: | ----: | ---------- | ------------------------------------------ |
| 97.7% | 0.1ms |     1 | `dgettext` | `/usr/local/lib/python3.13/gettext.py:590` |

##### `echo` (`/venv/lib/python3.13/site-packages/click/utils.py:240`)

|     % |   Time | Calls | Callee                                   | Location                                                  |
| ----: | -----: | ----: | ---------------------------------------- | --------------------------------------------------------- |
| 29.1% | 31.2µs |     4 | `_make_cached_stream_func.<locals>.func` | `/venv/lib/python3.13/site-packages/click/_compat.py:553` |
| 22.1% | 23.7µs |     4 | `write`                                  | `_io.TextIOWrapper`                                       |
| 13.6% | 14.5µs |     4 | `should_strip_ansi`                      | `/venv/lib/python3.13/site-packages/click/_compat.py:502` |
| 11.9% | 12.8µs |     4 | `strip_ansi`                             | `/venv/lib/python3.13/site-packages/click/_compat.py:491` |
|  6.9% |  7.4µs |     4 | `resolve_color_default`                  | `/venv/lib/python3.13/site-packages/click/globals.py:54`  |

##### `_Option.__init__` (`/venv/lib/python3.13/site-packages/click/parser.py:128`)

|     % |   Time | Calls | Callee       | Location                                                 |
| ----: | -----: | ----: | ------------ | -------------------------------------------------------- |
| 22.9% | 23.3µs |    41 | `_split_opt` | `/venv/lib/python3.13/site-packages/click/parser.py:111` |
|  8.6% |  8.7µs |    72 | `add`        | `set`                                                    |
|  4.2% |  4.3µs |    51 | `len`        | `builtins`                                               |
|  3.9% |  3.9µs |    41 | `append`     | `list`                                                   |

##### `sorted` (`builtins`)

|     % |   Time | Calls | Callee                                         | Location                                               |
| ----: | -----: | ----: | ---------------------------------------------- | ------------------------------------------------------ |
| 49.4% | 47.4µs |    30 | `iter_params_for_processing.<locals>.sort_key` | `/venv/lib/python3.13/site-packages/click/core.py:163` |
|  0.4% |  0.4µs |     1 | `Mode.get_cache_key.<locals>.<genexpr>`        | `./black/mode.py:271`                                  |

##### `_abc_subclasscheck` (`_abc`)

|     % |  Time | Calls | Callee                        | Location                        |
| ----: | ----: | ----: | ----------------------------- | ------------------------------- |
| 61.3% | 0.1ms |    35 | `ABCMeta.__subclasscheck__`   | `<frozen abc>:121`              |
|  7.0% | 6.3µs |     2 | `Iterable.__subclasshook__`   | `<frozen _collections_abc>:292` |
|  3.4% | 3.1µs |     1 | `PathLike.__subclasshook__`   | `<frozen os>:1127`              |
|  2.4% | 2.1µs |    16 | `Collection.__subclasshook__` | `<frozen _collections_abc>:439` |
|  0.5% | 0.5µs |     3 | `Reversible.__subclasshook__` | `<frozen _collections_abc>:345` |
