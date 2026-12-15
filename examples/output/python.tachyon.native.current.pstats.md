# Sampling profile

Spent 1.58s.

| Category          |     % |    Time |
| ----------------- | ----: | ------: |
| Third-party       | 54.5% | 863.0ms |
| Garbage collector | 36.9% | 585.0ms |
| Standard library  |  8.5% | 134.0ms |
| Ours              |  0.1% |   2.0ms |

The cost of recursive calls may be overcounted.

## Hottest functions

### Self time

Functions with the most time spent within the function body, excluding callees.

|     % |    Time | Function                        | Location                                                        |
| ----: | ------: | ------------------------------- | --------------------------------------------------------------- |
| 36.9% | 585.0ms | `(garbage collector)`           | `<unknown>`                                                     |
| 10.0% | 159.0ms | `Parser._addtoken`              | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  7.1% | 113.0ms | `get_features_used`             | `/venv/lib/python3.15/site-packages/black/__init__.py`          |
|  4.4% |  70.0ms | `Driver.parse_tokens`           | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`   |
|  4.3% |  68.0ms | `parse`                         | `/usr/local/lib/python3.15/ast.py`                              |
|  2.8% |  44.0ms | `generate_tokens`               | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py` |
|  2.3% |  36.0ms | `Visitor.visit`                 | `/venv/lib/python3.15/site-packages/black/nodes.py`             |
|  2.1% |  33.0ms | `BracketTracker.mark`           | `/venv/lib/python3.15/site-packages/black/brackets.py`          |
|  1.8% |  29.0ms | `_stringify_ast`                | `/venv/lib/python3.15/site-packages/black/parsing.py`           |
|  1.3% |  21.0ms | `Parser.pop`                    | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  1.1% |  18.0ms | `Parser.shift`                  | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  1.1% |  17.0ms | `Parser.addtoken`               | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  1.0% |  16.0ms | `Line.append`                   | `/venv/lib/python3.15/site-packages/black/lines.py`             |
|  0.8% |  13.0ms | `convert`                       | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`         |
|  0.8% |  12.0ms | `_FuncBuilder.add_fns_to_class` | `/usr/local/lib/python3.15/dataclasses.py`                      |
|  0.8% |  12.0ms | `_compile_bytecode`             | `<frozen importlib._bootstrap_external>`                        |
|  0.8% |  12.0ms | `LinesBlock.all_lines`          | `/venv/lib/python3.15/site-packages/black/lines.py`             |
|  0.7% |  11.0ms | `convert_one_fmt_off_pair`      | `/venv/lib/python3.15/site-packages/black/comments.py`          |
|  0.7% |  11.0ms | `assert_equivalent`             | `/venv/lib/python3.15/site-packages/black/__init__.py`          |
|  0.6% |  10.0ms | `Visitor.visit_default`         | `/venv/lib/python3.15/site-packages/black/nodes.py`             |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Third-party

|     % |    Time | Function                      | Location                                                        |
| ----: | ------: | ----------------------------- | --------------------------------------------------------------- |
| 10.0% | 159.0ms | `Parser._addtoken`            | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  7.1% | 113.0ms | `get_features_used`           | `/venv/lib/python3.15/site-packages/black/__init__.py`          |
|  4.4% |  70.0ms | `Driver.parse_tokens`         | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`   |
|  2.8% |  44.0ms | `generate_tokens`             | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py` |
|  2.3% |  36.0ms | `Visitor.visit`               | `/venv/lib/python3.15/site-packages/black/nodes.py`             |
|  2.1% |  33.0ms | `BracketTracker.mark`         | `/venv/lib/python3.15/site-packages/black/brackets.py`          |
|  1.8% |  29.0ms | `_stringify_ast`              | `/venv/lib/python3.15/site-packages/black/parsing.py`           |
|  1.3% |  21.0ms | `Parser.pop`                  | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  1.1% |  18.0ms | `Parser.shift`                | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  1.1% |  17.0ms | `Parser.addtoken`             | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  1.0% |  16.0ms | `Line.append`                 | `/venv/lib/python3.15/site-packages/black/lines.py`             |
|  0.8% |  13.0ms | `convert`                     | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`         |
|  0.8% |  12.0ms | `LinesBlock.all_lines`        | `/venv/lib/python3.15/site-packages/black/lines.py`             |
|  0.7% |  11.0ms | `convert_one_fmt_off_pair`    | `/venv/lib/python3.15/site-packages/black/comments.py`          |
|  0.7% |  11.0ms | `assert_equivalent`           | `/venv/lib/python3.15/site-packages/black/__init__.py`          |
|  0.6% |  10.0ms | `Visitor.visit_default`       | `/venv/lib/python3.15/site-packages/black/nodes.py`             |
|  0.6% |  10.0ms | `normalize_invisible_parens`  | `/venv/lib/python3.15/site-packages/black/linegen.py`           |
|  0.6% |  10.0ms | `Parser.push`                 | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  0.6% |  10.0ms | `format_str`                  | `/venv/lib/python3.15/site-packages/black/__init__.py`          |
|  0.6% |  10.0ms | `LineGenerator.visit_default` | `/venv/lib/python3.15/site-packages/black/linegen.py`           |

##### Garbage collector

|     % |    Time | Function              | Location    |
| ----: | ------: | --------------------- | ----------- |
| 36.9% | 585.0ms | `(garbage collector)` | `<unknown>` |

##### Standard library

|    % |   Time | Function                            | Location                                    |
| ---: | -----: | ----------------------------------- | ------------------------------------------- |
| 4.3% | 68.0ms | `parse`                             | `/usr/local/lib/python3.15/ast.py`          |
| 0.8% | 12.0ms | `_FuncBuilder.add_fns_to_class`     | `/usr/local/lib/python3.15/dataclasses.py`  |
| 0.8% | 12.0ms | `_compile_bytecode`                 | `<frozen importlib._bootstrap_external>`    |
| 0.6% |  9.0ms | `_process_class`                    | `/usr/local/lib/python3.15/dataclasses.py`  |
| 0.4% |  7.0ms | `FileLoader.get_data`               | `<frozen importlib._bootstrap_external>`    |
| 0.4% |  6.0ms | `_call_with_frames_removed`         | `<frozen importlib._bootstrap>`             |
| 0.3% |  4.0ms | `_path_stat`                        | `<frozen importlib._bootstrap_external>`    |
| 0.1% |  2.0ms | `_LoaderBasics.exec_module`         | `<frozen importlib._bootstrap_external>`    |
| 0.1% |  2.0ms | `_compile`                          | `/usr/local/lib/python3.15/re/_compiler.py` |
| 0.1% |  2.0ms | `Enum.__hash__`                     | `/usr/local/lib/python3.15/enum.py`         |
| 0.1% |  1.0ms | `_load_unlocked`                    | `<frozen importlib._bootstrap>`             |
| 0.1% |  1.0ms | `EnumType.__new__`                  | `/usr/local/lib/python3.15/enum.py`         |
| 0.1% |  1.0ms | `_get_type_from_annotation`         | `/usr/local/lib/python3.15/dataclasses.py`  |
| 0.1% |  1.0ms | `FileFinder.find_spec`              | `<frozen importlib._bootstrap_external>`    |
| 0.1% |  1.0ms | `_generic_init_subclass`            | `/usr/local/lib/python3.15/typing.py`       |
| 0.1% |  1.0ms | `_ModuleLockManager.__enter__`      | `<frozen importlib._bootstrap>`             |
| 0.1% |  1.0ms | `_unpack_uint32`                    | `<frozen importlib._bootstrap_external>`    |
| 0.1% |  1.0ms | `_parse_sub`                        | `/usr/local/lib/python3.15/re/_parser.py`   |
| 0.1% |  1.0ms | `_parse`                            | `/usr/local/lib/python3.15/re/_parser.py`   |
| 0.1% |  1.0ms | `BufferedIncrementalDecoder.decode` | `<frozen codecs>`                           |

#### Lines

Lines with the largest contribution to each function's self time.

##### `Parser._addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |   Time | Location                                                         |
| ----: | -----: | ---------------------------------------------------------------- |
| 23.3% | 37.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:299` |
| 16.4% | 26.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:316` |
| 12.6% | 20.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:293` |
|  7.5% | 12.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:286` |
|  5.7% |  9.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:281` |

##### `get_features_used` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |   Time | Location                                                    |
| ----: | -----: | ----------------------------------------------------------- |
| 26.5% | 30.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1314` |
| 15.0% | 17.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1346` |
| 13.3% | 15.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1403` |
|  9.7% | 11.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1419` |
|  9.7% | 11.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1365` |

##### `Driver.parse_tokens` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

|     % |   Time | Location                                                          |
| ----: | -----: | ----------------------------------------------------------------- |
| 55.7% | 39.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:162` |
| 25.7% | 18.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:128` |
|  7.1% |  5.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:172` |
|  2.9% |  2.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:151` |
|  2.9% |  2.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:167` |

##### `parse` (`/usr/local/lib/python3.15/ast.py`)

|      % |   Time | Location                              |
| -----: | -----: | ------------------------------------- |
| 100.0% | 68.0ms | `/usr/local/lib/python3.15/ast.py:46` |

##### `generate_tokens` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py`)

|     % |   Time | Location                                                            |
| ----: | -----: | ------------------------------------------------------------------- |
| 29.5% | 13.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py:864` |
| 27.3% | 12.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py:613` |
|  6.8% |  3.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py:694` |
|  6.8% |  3.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py:847` |
|  6.8% |  3.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py:891` |

##### `Visitor.visit` (`/venv/lib/python3.15/site-packages/black/nodes.py`)

|     % |   Time | Location                                                |
| ----: | -----: | ------------------------------------------------------- |
| 36.1% | 13.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:170` |
| 25.0% |  9.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:174` |
| 22.2% |  8.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:172` |
| 16.7% |  6.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:152` |

##### `BracketTracker.mark` (`/venv/lib/python3.15/site-packages/black/brackets.py`)

|     % |   Time | Location                                                   |
| ----: | -----: | ---------------------------------------------------------- |
| 66.7% | 22.0ms | `/venv/lib/python3.15/site-packages/black/brackets.py:112` |
| 12.1% |  4.0ms | `/venv/lib/python3.15/site-packages/black/brackets.py:114` |
|  9.1% |  3.0ms | `/venv/lib/python3.15/site-packages/black/brackets.py:92`  |
|  3.0% |  1.0ms | `/venv/lib/python3.15/site-packages/black/brackets.py:100` |
|  3.0% |  1.0ms | `/venv/lib/python3.15/site-packages/black/brackets.py:115` |

##### `_stringify_ast` (`/venv/lib/python3.15/site-packages/black/parsing.py`)

|     % |   Time | Location                                                  |
| ----: | -----: | --------------------------------------------------------- |
| 44.8% | 13.0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:222` |
| 20.7% |  6.0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:207` |
| 20.7% |  6.0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:224` |
| 10.3% |  3.0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:225` |
|  3.4% |  1.0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:197` |

##### `Parser.pop` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |   Time | Location                                                         |
| ----: | -----: | ---------------------------------------------------------------- |
| 47.6% | 10.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:392` |
| 19.0% |  4.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:391` |
| 14.3% |  3.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:386` |
| 14.3% |  3.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:396` |
|  4.8% |  1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:394` |

##### `Parser.shift` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |   Time | Location                                                         |
| ----: | -----: | ---------------------------------------------------------------- |
| 77.8% | 14.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:369` |
|  5.6% |  1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:371` |
|  5.6% |  1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:372` |
|  5.6% |  1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:361` |
|  5.6% |  1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:367` |

##### `Parser.addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |   Time | Location                                                         |
| ----: | -----: | ---------------------------------------------------------------- |
| 88.2% | 15.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:240` |
| 11.8% |  2.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:233` |

##### `Line.append` (`/venv/lib/python3.15/site-packages/black/lines.py`)

|     % |  Time | Location                                               |
| ----: | ----: | ------------------------------------------------------ |
| 37.5% | 6.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:78` |
| 25.0% | 4.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:84` |
| 18.8% | 3.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:67` |
|  6.3% | 1.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:91` |
|  6.3% | 1.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:80` |

##### `convert` (`/venv/lib/python3.15/site-packages/blib2to3/pytree.py`)

|     % |  Time | Location                                                    |
| ----: | ----: | ----------------------------------------------------------- |
| 53.8% | 7.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py:492` |
| 30.8% | 4.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py:490` |
| 15.4% | 2.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py:489` |

##### `_FuncBuilder.add_fns_to_class` (`/usr/local/lib/python3.15/dataclasses.py`)

|     % |   Time | Location                                       |
| ----: | -----: | ---------------------------------------------- |
| 91.7% | 11.0ms | `/usr/local/lib/python3.15/dataclasses.py:499` |
|  8.3% |  1.0ms | `/usr/local/lib/python3.15/dataclasses.py:517` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|      % |   Time | Location                                     |
| -----: | -----: | -------------------------------------------- |
| 100.0% | 12.0ms | `<frozen importlib._bootstrap_external>:500` |

##### `LinesBlock.all_lines` (`/venv/lib/python3.15/site-packages/black/lines.py`)

|     % |  Time | Location                                                |
| ----: | ----: | ------------------------------------------------------- |
| 50.0% | 6.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:528` |
| 25.0% | 3.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:529` |
| 25.0% | 3.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:530` |

##### `convert_one_fmt_off_pair` (`/venv/lib/python3.15/site-packages/black/comments.py`)

|     % |  Time | Location                                                   |
| ----: | ----: | ---------------------------------------------------------- |
| 63.6% | 7.0ms | `/venv/lib/python3.15/site-packages/black/comments.py:184` |
| 36.4% | 4.0ms | `/venv/lib/python3.15/site-packages/black/comments.py:186` |

##### `assert_equivalent` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |  Time | Location                                                    |
| ----: | ----: | ----------------------------------------------------------- |
| 54.5% | 6.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1533` |
| 45.5% | 5.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1532` |

##### `Visitor.visit_default` (`/venv/lib/python3.15/site-packages/black/nodes.py`)

|     % |  Time | Location                                                |
| ----: | ----: | ------------------------------------------------------- |
| 60.0% | 6.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:180` |
| 20.0% | 2.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:176` |
| 10.0% | 1.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:178` |

##### `normalize_invisible_parens` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|     % |  Time | Location                                                   |
| ----: | ----: | ---------------------------------------------------------- |
| 50.0% | 5.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:1448` |
| 20.0% | 2.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:1367` |
| 10.0% | 1.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:1355` |
| 10.0% | 1.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:1422` |
| 10.0% | 1.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:1439` |

##### `Parser.push` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |  Time | Location                                                         |
| ----: | ----: | ---------------------------------------------------------------- |
| 50.0% | 5.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:383` |
| 30.0% | 3.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:382` |
| 10.0% | 1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:381` |
| 10.0% | 1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:384` |

##### `format_str` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |  Time | Location                                                    |
| ----: | ----: | ----------------------------------------------------------- |
| 70.0% | 7.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1211` |
| 30.0% | 3.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1204` |

##### `LineGenerator.visit_default` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|     % |  Time | Location                                                  |
| ----: | ----: | --------------------------------------------------------- |
| 60.0% | 6.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:158` |
| 20.0% | 2.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:137` |
| 10.0% | 1.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:138` |
| 10.0% | 1.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:157` |

##### `_process_class` (`/usr/local/lib/python3.15/dataclasses.py`)

|     % |  Time | Location                                        |
| ----: | ----: | ----------------------------------------------- |
| 55.6% | 5.0ms | `/usr/local/lib/python3.15/dataclasses.py:1175` |
| 11.1% | 1.0ms | `/usr/local/lib/python3.15/dataclasses.py:1223` |
| 11.1% | 1.0ms | `/usr/local/lib/python3.15/dataclasses.py:1226` |
| 11.1% | 1.0ms | `/usr/local/lib/python3.15/dataclasses.py:1126` |
| 11.1% | 1.0ms | `/usr/local/lib/python3.15/dataclasses.py:1082` |

##### `FileLoader.get_data` (`<frozen importlib._bootstrap_external>`)

|     % |  Time | Location                                     |
| ----: | ----: | -------------------------------------------- |
| 71.4% | 5.0ms | `<frozen importlib._bootstrap_external>:922` |
| 28.6% | 2.0ms | `<frozen importlib._bootstrap_external>:923` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|      % |  Time | Location                            |
| -----: | ----: | ----------------------------------- |
| 100.0% | 6.0ms | `<frozen importlib._bootstrap>:549` |

##### `_path_stat` (`<frozen importlib._bootstrap_external>`)

|      % |  Time | Location                                     |
| -----: | ----: | -------------------------------------------- |
| 100.0% | 4.0ms | `<frozen importlib._bootstrap_external>:152` |

##### `_LoaderBasics.exec_module` (`<frozen importlib._bootstrap_external>`)

|      % |  Time | Location                                     |
| -----: | ----: | -------------------------------------------- |
| 100.0% | 2.0ms | `<frozen importlib._bootstrap_external>:747` |

##### `_compile` (`/usr/local/lib/python3.15/re/_compiler.py`)

|     % |  Time | Location                                        |
| ----: | ----: | ----------------------------------------------- |
| 50.0% | 1.0ms | `/usr/local/lib/python3.15/re/_compiler.py:181` |
| 50.0% | 1.0ms | `/usr/local/lib/python3.15/re/_compiler.py:133` |

##### `Enum.__hash__` (`/usr/local/lib/python3.15/enum.py`)

|      % |  Time | Location                                 |
| -----: | ----: | ---------------------------------------- |
| 100.0% | 2.0ms | `/usr/local/lib/python3.15/enum.py:1329` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % |  Time | Location                            |
| -----: | ----: | ----------------------------------- |
| 100.0% | 1.0ms | `<frozen importlib._bootstrap>:915` |

##### `EnumType.__new__` (`/usr/local/lib/python3.15/enum.py`)

|      % |  Time | Location                                |
| -----: | ----: | --------------------------------------- |
| 100.0% | 1.0ms | `/usr/local/lib/python3.15/enum.py:541` |

##### `_get_type_from_annotation` (`/usr/local/lib/python3.15/dataclasses.py`)

|      % |  Time | Location                                       |
| -----: | ----: | ---------------------------------------------- |
| 100.0% | 1.0ms | `/usr/local/lib/python3.15/dataclasses.py:799` |

##### `FileFinder.find_spec` (`<frozen importlib._bootstrap_external>`)

|      % |  Time | Location                                      |
| -----: | ----: | --------------------------------------------- |
| 100.0% | 1.0ms | `<frozen importlib._bootstrap_external>:1386` |

##### `_generic_init_subclass` (`/usr/local/lib/python3.15/typing.py`)

|      % |  Time | Location                                   |
| -----: | ----: | ------------------------------------------ |
| 100.0% | 1.0ms | `/usr/local/lib/python3.15/typing.py:1222` |

##### `_ModuleLockManager.__enter__` (`<frozen importlib._bootstrap>`)

|      % |  Time | Location                            |
| -----: | ----: | ----------------------------------- |
| 100.0% | 1.0ms | `<frozen importlib._bootstrap>:419` |

##### `_unpack_uint32` (`<frozen importlib._bootstrap_external>`)

|      % |  Time | Location                                    |
| -----: | ----: | ------------------------------------------- |
| 100.0% | 1.0ms | `<frozen importlib._bootstrap_external>:92` |

##### `_parse_sub` (`/usr/local/lib/python3.15/re/_parser.py`)

|      % |  Time | Location                                      |
| -----: | ----: | --------------------------------------------- |
| 100.0% | 1.0ms | `/usr/local/lib/python3.15/re/_parser.py:459` |

##### `_parse` (`/usr/local/lib/python3.15/re/_parser.py`)

|      % |  Time | Location                                      |
| -----: | ----: | --------------------------------------------- |
| 100.0% | 1.0ms | `/usr/local/lib/python3.15/re/_parser.py:619` |

##### `BufferedIncrementalDecoder.decode` (`<frozen codecs>`)

|      % |  Time | Location              |
| -----: | ----: | --------------------- |
| 100.0% | 1.0ms | `<frozen codecs>:325` |

### Total time

Functions with the most time spent within the function and its callees.

|      % |    Time | Function                         | Location                                                      |
| -----: | ------: | -------------------------------- | ------------------------------------------------------------- |
| 100.0% |   1.58s | `(native)`                       | `<unknown>`                                                   |
| 100.0% |   1.58s | `run_module`                     | `<frozen runpy>`                                              |
| 100.0% |   1.58s | `_run_code`                      | `<frozen runpy>`                                              |
| 100.0% |   1.58s | `_run_module_as_main`            | `<frozen runpy>`                                              |
|  95.2% |   1.51s | `reformat_one`                   | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
|  95.2% |   1.51s | `main`                           | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
|  95.2% |   1.51s | `pass_context.<locals>.new_func` | `/venv/lib/python3.15/site-packages/click/decorators.py`      |
|  95.2% |   1.51s | `Context.invoke`                 | `/venv/lib/python3.15/site-packages/click/core.py`            |
|  95.2% |   1.51s | `Command.invoke`                 | `/venv/lib/python3.15/site-packages/click/core.py`            |
|  95.2% |   1.51s | `Command.main`                   | `/venv/lib/python3.15/site-packages/click/core.py`            |
|  95.2% |   1.51s | `Command.__call__`               | `/venv/lib/python3.15/site-packages/click/core.py`            |
|  95.2% |   1.51s | `patched_main`                   | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
|  95.2% |   1.51s | `<module>`                       | `/venv/lib/python3.15/site-packages/black/__main__.py`        |
|  95.2% |   1.51s | `_run_module_code`               | `<frozen runpy>`                                              |
|  95.1% |   1.51s | `format_file_in_place`           | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
|  95.1% |   1.51s | `format_file_contents`           | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
|  85.8% |   1.36s | `_format_str_once`               | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
|  49.3% | 781.0ms | `lib2to3_parse`                  | `/venv/lib/python3.15/site-packages/black/parsing.py`         |
|  49.2% | 780.0ms | `Driver.parse_tokens`            | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
|  49.2% | 780.0ms | `Driver.parse_string`            | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Third-party

|     % |    Time | Function                          | Location                                                      |
| ----: | ------: | --------------------------------- | ------------------------------------------------------------- |
| 95.2% |   1.51s | `reformat_one`                    | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 95.2% |   1.51s | `main`                            | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 95.2% |   1.51s | `pass_context.<locals>.new_func`  | `/venv/lib/python3.15/site-packages/click/decorators.py`      |
| 95.2% |   1.51s | `Context.invoke`                  | `/venv/lib/python3.15/site-packages/click/core.py`            |
| 95.2% |   1.51s | `Command.invoke`                  | `/venv/lib/python3.15/site-packages/click/core.py`            |
| 95.2% |   1.51s | `Command.main`                    | `/venv/lib/python3.15/site-packages/click/core.py`            |
| 95.2% |   1.51s | `Command.__call__`                | `/venv/lib/python3.15/site-packages/click/core.py`            |
| 95.2% |   1.51s | `patched_main`                    | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 95.2% |   1.51s | `<module>`                        | `/venv/lib/python3.15/site-packages/black/__main__.py`        |
| 95.1% |   1.51s | `format_file_in_place`            | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 95.1% |   1.51s | `format_file_contents`            | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 85.8% |   1.36s | `_format_str_once`                | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 49.3% | 781.0ms | `lib2to3_parse`                   | `/venv/lib/python3.15/site-packages/black/parsing.py`         |
| 49.2% | 780.0ms | `Driver.parse_tokens`             | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
| 49.2% | 780.0ms | `Driver.parse_string`             | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
| 48.9% | 774.0ms | `format_str`                      | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 46.2% | 732.0ms | `check_stability_and_equivalence` | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 45.2% | 716.0ms | `Visitor.visit`                   | `/venv/lib/python3.15/site-packages/black/nodes.py`           |
| 40.1% | 635.0ms | `Parser.addtoken`                 | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`  |
| 38.4% | 608.0ms | `Parser._addtoken`                | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`  |

##### Garbage collector

|     % |    Time | Function              | Location    |
| ----: | ------: | --------------------- | ----------- |
| 36.9% | 585.0ms | `(garbage collector)` | `<unknown>` |

##### Standard library

|      % |    Time | Function                        | Location                                   |
| -----: | ------: | ------------------------------- | ------------------------------------------ |
| 100.0% |   1.58s | `run_module`                    | `<frozen runpy>`                           |
| 100.0% |   1.58s | `_run_code`                     | `<frozen runpy>`                           |
| 100.0% |   1.58s | `_run_module_as_main`           | `<frozen runpy>`                           |
|  95.2% |   1.51s | `_run_module_code`              | `<frozen runpy>`                           |
|   9.6% | 152.0ms | `_get_module_details`           | `<frozen runpy>`                           |
|   6.0% |  95.0ms | `_LoaderBasics.exec_module`     | `<frozen importlib._bootstrap_external>`   |
|   5.2% |  82.0ms | `_find_and_load_unlocked`       | `<frozen importlib._bootstrap>`            |
|   5.0% |  79.0ms | `_load_unlocked`                | `<frozen importlib._bootstrap>`            |
|   4.9% |  77.0ms | `_find_and_load`                | `<frozen importlib._bootstrap>`            |
|   4.7% |  75.0ms | `_call_with_frames_removed`     | `<frozen importlib._bootstrap>`            |
|   4.3% |  68.0ms | `parse`                         | `/usr/local/lib/python3.15/ast.py`         |
|   1.6% |  25.0ms | `_process_class`                | `/usr/local/lib/python3.15/dataclasses.py` |
|   1.6% |  25.0ms | `dataclass.<locals>.wrap`       | `/usr/local/lib/python3.15/dataclasses.py` |
|   1.3% |  20.0ms | `SourceLoader.get_code`         | `<frozen importlib._bootstrap_external>`   |
|   0.9% |  15.0ms | `_FuncBuilder.add_fns_to_class` | `/usr/local/lib/python3.15/dataclasses.py` |
|   0.8% |  12.0ms | `_compile_bytecode`             | `<frozen importlib._bootstrap_external>`   |
|   0.5% |   8.0ms | `_handle_fromlist`              | `<frozen importlib._bootstrap>`            |
|   0.5% |   8.0ms | `dataclass`                     | `/usr/local/lib/python3.15/dataclasses.py` |
|   0.4% |   7.0ms | `FileLoader.get_data`           | `<frozen importlib._bootstrap_external>`   |
|   0.3% |   5.0ms | `FileFinder.find_spec`          | `<frozen importlib._bootstrap_external>`   |

#### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise.

##### `(native)` (`<unknown>`)

|      % |    Time | Samples | Caller                      | Location                                               |
| -----: | ------: | ------: | --------------------------- | ------------------------------------------------------ |
| 195.2% |   3.09s |   3,092 | `_run_code`                 | `<frozen runpy>`                                       |
|  95.2% |   1.51s |   1,508 | `Command.invoke`            | `/venv/lib/python3.15/site-packages/click/core.py`     |
|  95.2% |   1.51s |   1,508 | `Command.__call__`          | `/venv/lib/python3.15/site-packages/click/core.py`     |
|  95.2% |   1.51s |   1,508 | `patched_main`              | `/venv/lib/python3.15/site-packages/black/__init__.py` |
|  19.4% | 307.0ms |     307 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`                        |

##### `run_module` (`<frozen runpy>`)

|      % |  Time | Samples | Caller     | Location    |
| -----: | ----: | ------: | ---------- | ----------- |
| 100.0% | 1.58s |   1,584 | `(native)` | `<unknown>` |

##### `_run_code` (`<frozen runpy>`)

|      % |  Time | Samples | Caller                | Location         |
| -----: | ----: | ------: | --------------------- | ---------------- |
| 100.0% | 1.58s |   1,584 | `_run_module_as_main` | `<frozen runpy>` |
|  95.2% | 1.51s |   1,508 | `_run_module_code`    | `<frozen runpy>` |

##### `_run_module_as_main` (`<frozen runpy>`)

|      % |  Time | Samples | Caller     | Location    |
| -----: | ----: | ------: | ---------- | ----------- |
| 100.0% | 1.58s |   1,584 | `(native)` | `<unknown>` |

##### `reformat_one` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |  Time | Samples | Caller | Location                                               |
| -----: | ----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% | 1.51s |   1,508 | `main` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `main` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |  Time | Samples | Caller                           | Location                                                 |
| -----: | ----: | ------: | -------------------------------- | -------------------------------------------------------- |
| 100.0% | 1.51s |   1,508 | `pass_context.<locals>.new_func` | `/venv/lib/python3.15/site-packages/click/decorators.py` |

##### `pass_context.<locals>.new_func` (`/venv/lib/python3.15/site-packages/click/decorators.py`)

|      % |  Time | Samples | Caller           | Location                                           |
| -----: | ----: | ------: | ---------------- | -------------------------------------------------- |
| 100.0% | 1.51s |   1,508 | `Context.invoke` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `Context.invoke` (`/venv/lib/python3.15/site-packages/click/core.py`)

|      % |  Time | Samples | Caller     | Location    |
| -----: | ----: | ------: | ---------- | ----------- |
| 100.0% | 1.51s |   1,508 | `(native)` | `<unknown>` |

##### `Command.invoke` (`/venv/lib/python3.15/site-packages/click/core.py`)

|      % |  Time | Samples | Caller         | Location                                           |
| -----: | ----: | ------: | -------------- | -------------------------------------------------- |
| 100.0% | 1.51s |   1,508 | `Command.main` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `Command.main` (`/venv/lib/python3.15/site-packages/click/core.py`)

|      % |  Time | Samples | Caller     | Location    |
| -----: | ----: | ------: | ---------- | ----------- |
| 100.0% | 1.51s |   1,508 | `(native)` | `<unknown>` |

##### `Command.__call__` (`/venv/lib/python3.15/site-packages/click/core.py`)

|      % |  Time | Samples | Caller     | Location    |
| -----: | ----: | ------: | ---------- | ----------- |
| 100.0% | 1.51s |   1,508 | `(native)` | `<unknown>` |

##### `patched_main` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |  Time | Samples | Caller     | Location                                               |
| -----: | ----: | ------: | ---------- | ------------------------------------------------------ |
| 100.0% | 1.51s |   1,508 | `<module>` | `/venv/lib/python3.15/site-packages/black/__main__.py` |

##### `<module>` (`/venv/lib/python3.15/site-packages/black/__main__.py`)

|      % |  Time | Samples | Caller     | Location    |
| -----: | ----: | ------: | ---------- | ----------- |
| 100.0% | 1.51s |   1,508 | `(native)` | `<unknown>` |

##### `_run_module_code` (`<frozen runpy>`)

|      % |  Time | Samples | Caller       | Location         |
| -----: | ----: | ------: | ------------ | ---------------- |
| 100.0% | 1.51s |   1,508 | `run_module` | `<frozen runpy>` |

##### `format_file_in_place` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |  Time | Samples | Caller         | Location                                               |
| -----: | ----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% | 1.51s |   1,507 | `reformat_one` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `format_file_contents` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |  Time | Samples | Caller                 | Location                                               |
| -----: | ----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% | 1.51s |   1,506 | `format_file_in_place` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `_format_str_once` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |    Time | Samples | Caller          | Location                                               |
| ----: | ------: | ------: | --------------- | ------------------------------------------------------ |
| 56.2% | 764.0ms |     764 | `format_str`    | `/venv/lib/python3.15/site-packages/black/__init__.py` |
| 43.8% | 595.0ms |     595 | `assert_stable` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `lib2to3_parse` (`/venv/lib/python3.15/site-packages/black/parsing.py`)

|      % |    Time | Samples | Caller             | Location                                               |
| -----: | ------: | ------: | ------------------ | ------------------------------------------------------ |
| 100.0% | 781.0ms |     781 | `_format_str_once` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Driver.parse_tokens` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

|      % |    Time | Samples | Caller                | Location                                                      |
| -----: | ------: | ------: | --------------------- | ------------------------------------------------------------- |
| 100.0% | 780.0ms |     780 | `Driver.parse_string` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `Driver.parse_string` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

|      % |    Time | Samples | Caller          | Location                                              |
| -----: | ------: | ------: | --------------- | ----------------------------------------------------- |
| 100.0% | 780.0ms |     780 | `lib2to3_parse` | `/venv/lib/python3.15/site-packages/black/parsing.py` |

##### `format_str` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |    Time | Samples | Caller                 | Location                                               |
| -----: | ------: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% | 774.0ms |     774 | `format_file_contents` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `check_stability_and_equivalence` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |    Time | Samples | Caller                 | Location                                               |
| -----: | ------: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% | 732.0ms |     732 | `format_file_contents` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Visitor.visit` (`/venv/lib/python3.15/site-packages/black/nodes.py`)

|      % |    Time | Samples | Caller                           | Location                                               |
| -----: | ------: | ------: | -------------------------------- | ------------------------------------------------------ |
| 253.5% |   1.82s |   1,815 | `Visitor.visit_default`          | `/venv/lib/python3.15/site-packages/black/nodes.py`    |
|  84.8% | 607.0ms |     607 | `LineGenerator.visit_stmt`       | `/venv/lib/python3.15/site-packages/black/linegen.py`  |
|  48.2% | 345.0ms |     345 | `_format_str_once`               | `/venv/lib/python3.15/site-packages/black/__init__.py` |
|  47.3% | 339.0ms |     339 | `LineGenerator.visit_funcdef`    | `/venv/lib/python3.15/site-packages/black/linegen.py`  |
|   0.4% |   3.0ms |       3 | `LineGenerator.visit_decorators` | `/venv/lib/python3.15/site-packages/black/linegen.py`  |

##### `Parser.addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |    Time | Samples | Caller                | Location                                                      |
| ----: | ------: | ------: | --------------------- | ------------------------------------------------------------- |
| 99.7% | 633.0ms |     633 | `Driver.parse_tokens` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
|  0.3% |   2.0ms |       2 | `(native)`            | `<unknown>`                                                   |

##### `Parser._addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |    Time | Samples | Caller                             | Location                                                      |
| ----: | ------: | ------: | ---------------------------------- | ------------------------------------------------------------- |
| 98.4% | 598.0ms |     598 | `Parser.addtoken`                  | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`  |
|  0.8% |   5.0ms |       5 | `TokenProxy.__next__`              | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
|  0.3% |   2.0ms |       2 | `(native)`                         | `<unknown>`                                                   |
|  0.3% |   2.0ms |       2 | `Driver._partially_consume_prefix` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
|  0.2% |   1.0ms |       1 | `cast`                             | `/usr/local/lib/python3.15/typing.py`                         |

##### `(garbage collector)` (`<unknown>`)

|     % |    Time | Samples | Caller                | Location                                                      |
| ----: | ------: | ------: | --------------------- | ------------------------------------------------------------- |
| 61.2% | 358.0ms |     358 | `Parser._addtoken`    | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`  |
| 21.4% | 125.0ms |     125 | `generate_comments`   | `/venv/lib/python3.15/site-packages/black/comments.py`        |
|  3.2% |  19.0ms |      19 | `Driver.parse_tokens` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
|  1.5% |   9.0ms |       9 | `Node.__init__`       | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`       |
|  1.4% |   8.0ms |       8 | `Base.__new__`        | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`       |

##### `_get_module_details` (`<frozen runpy>`)

|     % |   Time | Samples | Caller                | Location         |
| ----: | -----: | ------: | --------------------- | ---------------- |
| 50.0% | 76.0ms |      76 | `_get_module_details` | `<frozen runpy>` |
| 50.0% | 76.0ms |      76 | `run_module`          | `<frozen runpy>` |

##### `_LoaderBasics.exec_module` (`<frozen importlib._bootstrap_external>`)

|      % |    Time | Samples | Caller           | Location                        |
| -----: | ------: | ------: | ---------------- | ------------------------------- |
| 326.3% | 310.0ms |     310 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % |    Time | Samples | Caller           | Location                        |
| -----: | ------: | ------: | ---------------- | ------------------------------- |
| 397.6% | 326.0ms |     326 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % |    Time | Samples | Caller                    | Location                        |
| -----: | ------: | ------: | ------------------------- | ------------------------------- |
| 401.3% | 317.0ms |     317 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|      % |    Time | Samples | Caller     | Location    |
| -----: | ------: | ------: | ---------- | ----------- |
| 426.0% | 328.0ms |     328 | `(native)` | `<unknown>` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|      % |    Time | Samples | Caller                              | Location                                 |
| -----: | ------: | ------: | ----------------------------------- | ---------------------------------------- |
| 384.0% | 288.0ms |     288 | `_LoaderBasics.exec_module`         | `<frozen importlib._bootstrap_external>` |
|  18.7% |  14.0ms |      14 | `_handle_fromlist`                  | `<frozen importlib._bootstrap>`          |
|   6.7% |   5.0ms |       5 | `_find_and_load_unlocked`           | `<frozen importlib._bootstrap>`          |
|   5.3% |   4.0ms |       4 | `ExtensionFileLoader.create_module` | `<frozen importlib._bootstrap_external>` |
|   2.7% |   2.0ms |       2 | `ExtensionFileLoader.exec_module`   | `<frozen importlib._bootstrap_external>` |

##### `parse` (`/usr/local/lib/python3.15/ast.py`)

|      % |   Time | Samples | Caller                  | Location                                              |
| -----: | -----: | ------: | ----------------------- | ----------------------------------------------------- |
| 100.0% | 68.0ms |      68 | `_parse_single_version` | `/venv/lib/python3.15/site-packages/black/parsing.py` |

##### `_process_class` (`/usr/local/lib/python3.15/dataclasses.py`)

|      % |   Time | Samples | Caller                    | Location                                   |
| -----: | -----: | ------: | ------------------------- | ------------------------------------------ |
| 100.0% | 25.0ms |      25 | `dataclass.<locals>.wrap` | `/usr/local/lib/python3.15/dataclasses.py` |

##### `dataclass.<locals>.wrap` (`/usr/local/lib/python3.15/dataclasses.py`)

|     % |   Time | Samples | Caller      | Location                                                                   |
| ----: | -----: | ------: | ----------- | -------------------------------------------------------------------------- |
| 48.0% | 12.0ms |      12 | `<module>`  | `/venv/lib/python3.15/site-packages/pathspec/_backends/hyperscan/_base.py` |
| 32.0% |  8.0ms |       8 | `dataclass` | `/usr/local/lib/python3.15/dataclasses.py`                                 |
| 12.0% |  3.0ms |       3 | `<module>`  | `/venv/lib/python3.15/site-packages/pathspec/_backends/re2/_base.py`       |
|  4.0% |  1.0ms |       1 | `<module>`  | `/venv/lib/python3.15/site-packages/pathspec/pattern.py`                   |
|  4.0% |  1.0ms |       1 | `<module>`  | `/venv/lib/python3.15/site-packages/black/handle_ipynb_magics.py`          |

##### `SourceLoader.get_code` (`<frozen importlib._bootstrap_external>`)

|      % |   Time | Samples | Caller                      | Location                                 |
| -----: | -----: | ------: | --------------------------- | ---------------------------------------- |
| 100.0% | 20.0ms |      20 | `_LoaderBasics.exec_module` | `<frozen importlib._bootstrap_external>` |

##### `_FuncBuilder.add_fns_to_class` (`/usr/local/lib/python3.15/dataclasses.py`)

|      % |   Time | Samples | Caller           | Location                                   |
| -----: | -----: | ------: | ---------------- | ------------------------------------------ |
| 100.0% | 15.0ms |      15 | `_process_class` | `/usr/local/lib/python3.15/dataclasses.py` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|      % |   Time | Samples | Caller                  | Location                                 |
| -----: | -----: | ------: | ----------------------- | ---------------------------------------- |
| 100.0% | 12.0ms |      12 | `SourceLoader.get_code` | `<frozen importlib._bootstrap_external>` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>`)

|      % |   Time | Samples | Caller     | Location    |
| -----: | -----: | ------: | ---------- | ----------- |
| 175.0% | 14.0ms |      14 | `(native)` | `<unknown>` |

##### `dataclass` (`/usr/local/lib/python3.15/dataclasses.py`)

|     % |  Time | Samples | Caller     | Location                                               |
| ----: | ----: | ------: | ---------- | ------------------------------------------------------ |
| 50.0% | 4.0ms |       4 | `<module>` | `/venv/lib/python3.15/site-packages/black/brackets.py` |
| 25.0% | 2.0ms |       2 | `<module>` | `/venv/lib/python3.15/site-packages/black/mode.py`     |
| 12.5% | 1.0ms |       1 | `<module>` | `/venv/lib/python3.15/site-packages/black/comments.py` |
| 12.5% | 1.0ms |       1 | `<module>` | `/venv/lib/python3.15/site-packages/black/report.py`   |

##### `FileLoader.get_data` (`<frozen importlib._bootstrap_external>`)

|      % |  Time | Samples | Caller                  | Location                                 |
| -----: | ----: | ------: | ----------------------- | ---------------------------------------- |
| 100.0% | 7.0ms |       7 | `SourceLoader.get_code` | `<frozen importlib._bootstrap_external>` |

##### `FileFinder.find_spec` (`<frozen importlib._bootstrap_external>`)

|      % |  Time | Samples | Caller                 | Location                                 |
| -----: | ----: | ------: | ---------------------- | ---------------------------------------- |
| 100.0% | 5.0ms |       5 | `PathFinder._get_spec` | `<frozen importlib._bootstrap_external>` |

#### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise.

##### `(native)` (`<unknown>`)

|      % |  Time | Samples | Callee                | Location                                           |
| -----: | ----: | ------: | --------------------- | -------------------------------------------------- |
| 100.0% | 1.58s |   1,584 | `run_module`          | `<frozen runpy>`                                   |
| 100.0% | 1.58s |   1,584 | `_run_module_as_main` | `<frozen runpy>`                                   |
|  95.2% | 1.51s |   1,508 | `Context.invoke`      | `/venv/lib/python3.15/site-packages/click/core.py` |
|  95.2% | 1.51s |   1,508 | `Command.main`        | `/venv/lib/python3.15/site-packages/click/core.py` |
|  95.2% | 1.51s |   1,508 | `Command.__call__`    | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `run_module` (`<frozen runpy>`)

|     % |   Time | Samples | Callee                | Location         |
| ----: | -----: | ------: | --------------------- | ---------------- |
| 95.2% |  1.51s |   1,508 | `_run_module_code`    | `<frozen runpy>` |
|  4.8% | 76.0ms |      76 | `_get_module_details` | `<frozen runpy>` |

##### `_run_code` (`<frozen runpy>`)

|      % |  Time | Samples | Callee     | Location    |
| -----: | ----: | ------: | ---------- | ----------- |
| 195.2% | 3.09s |   3,092 | `(native)` | `<unknown>` |

##### `_run_module_as_main` (`<frozen runpy>`)

|      % |  Time | Samples | Callee      | Location         |
| -----: | ----: | ------: | ----------- | ---------------- |
| 100.0% | 1.58s |   1,584 | `_run_code` | `<frozen runpy>` |

##### `reformat_one` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |  Time | Samples | Callee                 | Location                                               |
| ----: | ----: | ------: | ---------------------- | ------------------------------------------------------ |
| 99.9% | 1.51s |   1,507 | `format_file_in_place` | `/venv/lib/python3.15/site-packages/black/__init__.py` |
|  0.1% | 1.0ms |       1 | `Cache.write`          | `/venv/lib/python3.15/site-packages/black/cache.py`    |

##### `main` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |  Time | Samples | Callee         | Location                                               |
| -----: | ----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% | 1.51s |   1,508 | `reformat_one` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `pass_context.<locals>.new_func` (`/venv/lib/python3.15/site-packages/click/decorators.py`)

|      % |  Time | Samples | Callee | Location                                               |
| -----: | ----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% | 1.51s |   1,508 | `main` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Context.invoke` (`/venv/lib/python3.15/site-packages/click/core.py`)

|      % |  Time | Samples | Callee                           | Location                                                 |
| -----: | ----: | ------: | -------------------------------- | -------------------------------------------------------- |
| 100.0% | 1.51s |   1,508 | `pass_context.<locals>.new_func` | `/venv/lib/python3.15/site-packages/click/decorators.py` |

##### `Command.invoke` (`/venv/lib/python3.15/site-packages/click/core.py`)

|      % |  Time | Samples | Callee     | Location    |
| -----: | ----: | ------: | ---------- | ----------- |
| 100.0% | 1.51s |   1,508 | `(native)` | `<unknown>` |

##### `Command.main` (`/venv/lib/python3.15/site-packages/click/core.py`)

|      % |  Time | Samples | Callee           | Location                                           |
| -----: | ----: | ------: | ---------------- | -------------------------------------------------- |
| 100.0% | 1.51s |   1,508 | `Command.invoke` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `Command.__call__` (`/venv/lib/python3.15/site-packages/click/core.py`)

|      % |  Time | Samples | Callee     | Location    |
| -----: | ----: | ------: | ---------- | ----------- |
| 100.0% | 1.51s |   1,508 | `(native)` | `<unknown>` |

##### `patched_main` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |  Time | Samples | Callee     | Location    |
| -----: | ----: | ------: | ---------- | ----------- |
| 100.0% | 1.51s |   1,508 | `(native)` | `<unknown>` |

##### `<module>` (`/venv/lib/python3.15/site-packages/black/__main__.py`)

|      % |  Time | Samples | Callee         | Location                                               |
| -----: | ----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% | 1.51s |   1,508 | `patched_main` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `_run_module_code` (`<frozen runpy>`)

|      % |  Time | Samples | Callee      | Location         |
| -----: | ----: | ------: | ----------- | ---------------- |
| 100.0% | 1.51s |   1,508 | `_run_code` | `<frozen runpy>` |

##### `format_file_in_place` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |  Time | Samples | Callee                 | Location                                               |
| ----: | ----: | ------: | ---------------------- | ------------------------------------------------------ |
| 99.9% | 1.51s |   1,506 | `format_file_contents` | `/venv/lib/python3.15/site-packages/black/__init__.py` |
|  0.1% | 1.0ms |       1 | `decode_bytes`         | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `format_file_contents` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |    Time | Samples | Callee                            | Location                                               |
| ----: | ------: | ------: | --------------------------------- | ------------------------------------------------------ |
| 51.4% | 774.0ms |     774 | `format_str`                      | `/venv/lib/python3.15/site-packages/black/__init__.py` |
| 48.6% | 732.0ms |     732 | `check_stability_and_equivalence` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `_format_str_once` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |    Time | Samples | Callee                               | Location                                               |
| ----: | ------: | ------: | ------------------------------------ | ------------------------------------------------------ |
| 57.5% | 781.0ms |     781 | `lib2to3_parse`                      | `/venv/lib/python3.15/site-packages/black/parsing.py`  |
| 25.4% | 345.0ms |     345 | `Visitor.visit`                      | `/venv/lib/python3.15/site-packages/black/nodes.py`    |
|  8.7% | 118.0ms |     118 | `detect_target_versions`             | `/venv/lib/python3.15/site-packages/black/__init__.py` |
|  3.2% |  43.0ms |      43 | `transform_line`                     | `/venv/lib/python3.15/site-packages/black/linegen.py`  |
|  2.1% |  29.0ms |      29 | `EmptyLineTracker.maybe_empty_lines` | `/venv/lib/python3.15/site-packages/black/lines.py`    |

##### `lib2to3_parse` (`/venv/lib/python3.15/site-packages/black/parsing.py`)

|     % |    Time | Samples | Callee                | Location                                                      |
| ----: | ------: | ------: | --------------------- | ------------------------------------------------------------- |
| 99.9% | 780.0ms |     780 | `Driver.parse_string` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `Driver.parse_tokens` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

|     % |    Time | Samples | Callee                             | Location                                                      |
| ----: | ------: | ------: | ---------------------------------- | ------------------------------------------------------------- |
| 81.2% | 633.0ms |     633 | `Parser.addtoken`                  | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`  |
|  5.9% |  46.0ms |      46 | `(native)`                         | `<unknown>`                                                   |
|  2.4% |  19.0ms |      19 | `(garbage collector)`              | `<unknown>`                                                   |
|  1.4% |  11.0ms |      11 | `Driver._partially_consume_prefix` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
|  0.1% |   1.0ms |       1 | `cast`                             | `/usr/local/lib/python3.15/typing.py`                         |

##### `Driver.parse_string` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

|      % |    Time | Samples | Callee                | Location                                                      |
| -----: | ------: | ------: | --------------------- | ------------------------------------------------------------- |
| 100.0% | 780.0ms |     780 | `Driver.parse_tokens` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `format_str` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |    Time | Samples | Callee             | Location                                               |
| ----: | ------: | ------: | ------------------ | ------------------------------------------------------ |
| 98.7% | 764.0ms |     764 | `_format_str_once` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `check_stability_and_equivalence` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |    Time | Samples | Callee              | Location                                               |
| ----: | ------: | ------: | ------------------- | ------------------------------------------------------ |
| 82.4% | 603.0ms |     603 | `assert_stable`     | `/venv/lib/python3.15/site-packages/black/__init__.py` |
| 16.7% | 122.0ms |     122 | `assert_equivalent` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Visitor.visit` (`/venv/lib/python3.15/site-packages/black/nodes.py`)

|      % |    Time | Samples | Callee                            | Location                                              |
| -----: | ------: | ------: | --------------------------------- | ----------------------------------------------------- |
| 144.6% |   1.04s |   1,035 | `LineGenerator.visit_default`     | `/venv/lib/python3.15/site-packages/black/linegen.py` |
|  95.4% | 683.0ms |     683 | `LineGenerator.visit_suite`       | `/venv/lib/python3.15/site-packages/black/linegen.py` |
|  91.5% | 655.0ms |     655 | `LineGenerator.visit_stmt`        | `/venv/lib/python3.15/site-packages/black/linegen.py` |
|  47.5% | 340.0ms |     340 | `LineGenerator.visit_funcdef`     | `/venv/lib/python3.15/site-packages/black/linegen.py` |
|  37.2% | 266.0ms |     266 | `LineGenerator.visit_simple_stmt` | `/venv/lib/python3.15/site-packages/black/linegen.py` |

##### `Parser.addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |    Time | Samples | Callee             | Location                                                     |
| ----: | ------: | ------: | ------------------ | ------------------------------------------------------------ |
| 94.2% | 598.0ms |     598 | `Parser._addtoken` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py` |
|  2.7% |  17.0ms |      17 | `(native)`         | `<unknown>`                                                  |
|  0.5% |   3.0ms |       3 | `Parser.classify`  | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py` |

##### `Parser._addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |    Time | Samples | Callee                | Location                                                     |
| ----: | ------: | ------: | --------------------- | ------------------------------------------------------------ |
| 58.9% | 358.0ms |     358 | `(garbage collector)` | `<unknown>`                                                  |
|  6.7% |  41.0ms |      41 | `Parser.shift`        | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py` |
|  6.6% |  40.0ms |      40 | `Parser.pop`          | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py` |
|  1.6% |  10.0ms |      10 | `Parser.push`         | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py` |

##### `_get_module_details` (`<frozen runpy>`)

|     % |   Time | Samples | Callee                | Location                  |
| ----: | -----: | ------: | --------------------- | ------------------------- |
| 50.0% | 76.0ms |      76 | `_get_module_details` | `<frozen runpy>`          |
| 49.3% | 75.0ms |      75 | `(native)`            | `<unknown>`               |
|  0.7% |  1.0ms |       1 | `find_spec`           | `<frozen importlib.util>` |

##### `_LoaderBasics.exec_module` (`<frozen importlib._bootstrap_external>`)

|      % |    Time | Samples | Callee                      | Location                                 |
| -----: | ------: | ------: | --------------------------- | ---------------------------------------- |
| 303.2% | 288.0ms |     288 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`          |
|  21.1% |  20.0ms |      20 | `SourceLoader.get_code`     | `<frozen importlib._bootstrap_external>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % |    Time | Samples | Callee                      | Location                        |
| -----: | ------: | ------: | --------------------------- | ------------------------------- |
| 386.6% | 317.0ms |     317 | `_load_unlocked`            | `<frozen importlib._bootstrap>` |
|   6.1% |   5.0ms |       5 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |
|   4.9% |   4.0ms |       4 | `_find_spec`                | `<frozen importlib._bootstrap>` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % |    Time | Samples | Callee                            | Location                                 |
| -----: | ------: | ------: | --------------------------------- | ---------------------------------------- |
| 392.4% | 310.0ms |     310 | `_LoaderBasics.exec_module`       | `<frozen importlib._bootstrap_external>` |
|   5.1% |   4.0ms |       4 | `module_from_spec`                | `<frozen importlib._bootstrap>`          |
|   2.5% |   2.0ms |       2 | `ExtensionFileLoader.exec_module` | `<frozen importlib._bootstrap_external>` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|      % |    Time | Samples | Callee                               | Location                        |
| -----: | ------: | ------: | ------------------------------------ | ------------------------------- |
| 423.4% | 326.0ms |     326 | `_find_and_load_unlocked`            | `<frozen importlib._bootstrap>` |
|   1.3% |   1.0ms |       1 | `_ModuleLockManager.__enter__`       | `<frozen importlib._bootstrap>` |
|   1.3% |   1.0ms |       1 | `_HierarchicalLockManager.__enter__` | `<frozen importlib._bootstrap>` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|      % |    Time | Samples | Callee     | Location    |
| -----: | ------: | ------: | ---------- | ----------- |
| 409.3% | 307.0ms |     307 | `(native)` | `<unknown>` |

##### `_process_class` (`/usr/local/lib/python3.15/dataclasses.py`)

|     % |   Time | Samples | Callee                          | Location                                   |
| ----: | -----: | ------: | ------------------------------- | ------------------------------------------ |
| 60.0% | 15.0ms |      15 | `_FuncBuilder.add_fns_to_class` | `/usr/local/lib/python3.15/dataclasses.py` |
|  4.0% |  1.0ms |       1 | `_get_type_from_annotation`     | `/usr/local/lib/python3.15/dataclasses.py` |

##### `dataclass.<locals>.wrap` (`/usr/local/lib/python3.15/dataclasses.py`)

|      % |   Time | Samples | Callee           | Location                                   |
| -----: | -----: | ------: | ---------------- | ------------------------------------------ |
| 100.0% | 25.0ms |      25 | `_process_class` | `/usr/local/lib/python3.15/dataclasses.py` |

##### `SourceLoader.get_code` (`<frozen importlib._bootstrap_external>`)

|     % |   Time | Samples | Callee                    | Location                                 |
| ----: | -----: | ------: | ------------------------- | ---------------------------------------- |
| 60.0% | 12.0ms |      12 | `_compile_bytecode`       | `<frozen importlib._bootstrap_external>` |
| 35.0% |  7.0ms |       7 | `FileLoader.get_data`     | `<frozen importlib._bootstrap_external>` |
|  5.0% |  1.0ms |       1 | `_validate_timestamp_pyc` | `<frozen importlib._bootstrap_external>` |

##### `_FuncBuilder.add_fns_to_class` (`/usr/local/lib/python3.15/dataclasses.py`)

|     % |  Time | Samples | Callee     | Location    |
| ----: | ----: | ------: | ---------- | ----------- |
| 20.0% | 3.0ms |       3 | `(native)` | `<unknown>` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>`)

|      % |   Time | Samples | Callee                      | Location                        |
| -----: | -----: | ------: | --------------------------- | ------------------------------- |
| 175.0% | 14.0ms |      14 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `dataclass` (`/usr/local/lib/python3.15/dataclasses.py`)

|      % |  Time | Samples | Callee                    | Location                                   |
| -----: | ----: | ------: | ------------------------- | ------------------------------------------ |
| 100.0% | 8.0ms |       8 | `dataclass.<locals>.wrap` | `/usr/local/lib/python3.15/dataclasses.py` |

##### `FileFinder.find_spec` (`<frozen importlib._bootstrap_external>`)

|     % |  Time | Samples | Callee         | Location                                 |
| ----: | ----: | ------: | -------------- | ---------------------------------------- |
| 60.0% | 3.0ms |       3 | `_path_isfile` | `<frozen importlib._bootstrap_external>` |
| 20.0% | 1.0ms |       1 | `_path_stat`   | `<frozen importlib._bootstrap_external>` |
