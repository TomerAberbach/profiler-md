# Sampling profile

Spent 1.67s.

| Category          |     % |    Time |
| ----------------- | ----: | ------: |
| Third-party       | 54.6% | 910.0ms |
| Garbage collector | 36.4% | 607.0ms |
| Standard library  |  9.0% | 150.0ms |
| Ours              |  0.1% |   1.0ms |

The cost of recursive calls may be overcounted.

## Hottest functions

### Self time

Functions with the most time spent within the function body, excluding callees.

|     % |    Time | Function                    | Location                                                        |
| ----: | ------: | --------------------------- | --------------------------------------------------------------- |
| 36.4% | 607.0ms | `(garbage collector)`       | `<unknown>`                                                     |
| 13.1% | 219.0ms | `Parser._addtoken`          | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  7.3% | 121.0ms | `get_features_used`         | `/venv/lib/python3.15/site-packages/black/__init__.py`          |
|  5.2% |  87.0ms | `parse`                     | `/usr/local/lib/python3.15/ast.py`                              |
|  3.4% |  57.0ms | `generate_tokens`           | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py` |
|  3.1% |  51.0ms | `Driver.parse_tokens`       | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`   |
|  2.5% |  42.0ms | `_stringify_ast`            | `/venv/lib/python3.15/site-packages/black/parsing.py`           |
|  1.7% |  29.0ms | `Base.changed`              | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`         |
|  1.7% |  28.0ms | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`                                 |
|  1.6% |  27.0ms | `Visitor.visit`             | `/venv/lib/python3.15/site-packages/black/nodes.py`             |
|  1.4% |  24.0ms | `Parser.pop`                | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  1.2% |  20.0ms | `Parser.addtoken`           | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  1.1% |  18.0ms | `Line.append`               | `/venv/lib/python3.15/site-packages/black/lines.py`             |
|  1.0% |  17.0ms | `Parser.push`               | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  1.0% |  16.0ms | `BracketTracker.mark`       | `/venv/lib/python3.15/site-packages/black/brackets.py`          |
|  0.8% |  14.0ms | `assert_equivalent`         | `/venv/lib/python3.15/site-packages/black/__init__.py`          |
|  0.8% |  13.0ms | `convert`                   | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`         |
|  0.7% |  11.0ms | `Parser.shift`              | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  0.7% |  11.0ms | `_format_str_once`          | `/venv/lib/python3.15/site-packages/black/__init__.py`          |
|  0.7% |  11.0ms | `convert_one_fmt_off_pair`  | `/venv/lib/python3.15/site-packages/black/comments.py`          |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Third-party

|     % |    Time | Function                          | Location                                                        |
| ----: | ------: | --------------------------------- | --------------------------------------------------------------- |
| 13.1% | 219.0ms | `Parser._addtoken`                | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  7.3% | 121.0ms | `get_features_used`               | `/venv/lib/python3.15/site-packages/black/__init__.py`          |
|  3.4% |  57.0ms | `generate_tokens`                 | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py` |
|  3.1% |  51.0ms | `Driver.parse_tokens`             | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`   |
|  2.5% |  42.0ms | `_stringify_ast`                  | `/venv/lib/python3.15/site-packages/black/parsing.py`           |
|  1.7% |  29.0ms | `Base.changed`                    | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`         |
|  1.6% |  27.0ms | `Visitor.visit`                   | `/venv/lib/python3.15/site-packages/black/nodes.py`             |
|  1.4% |  24.0ms | `Parser.pop`                      | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  1.2% |  20.0ms | `Parser.addtoken`                 | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  1.1% |  18.0ms | `Line.append`                     | `/venv/lib/python3.15/site-packages/black/lines.py`             |
|  1.0% |  17.0ms | `Parser.push`                     | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  1.0% |  16.0ms | `BracketTracker.mark`             | `/venv/lib/python3.15/site-packages/black/brackets.py`          |
|  0.8% |  14.0ms | `assert_equivalent`               | `/venv/lib/python3.15/site-packages/black/__init__.py`          |
|  0.8% |  13.0ms | `convert`                         | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`         |
|  0.7% |  11.0ms | `Parser.shift`                    | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  0.7% |  11.0ms | `_format_str_once`                | `/venv/lib/python3.15/site-packages/black/__init__.py`          |
|  0.7% |  11.0ms | `convert_one_fmt_off_pair`        | `/venv/lib/python3.15/site-packages/black/comments.py`          |
|  0.6% |  10.0ms | `TokenProxy.__next__`             | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`   |
|  0.6% |  10.0ms | `check_stability_and_equivalence` | `/venv/lib/python3.15/site-packages/black/__init__.py`          |
|  0.6% |  10.0ms | `transform_line`                  | `/venv/lib/python3.15/site-packages/black/linegen.py`           |

##### Garbage collector

|     % |    Time | Function              | Location    |
| ----: | ------: | --------------------- | ----------- |
| 36.4% | 607.0ms | `(garbage collector)` | `<unknown>` |

##### Standard library

|    % |   Time | Function                                   | Location                                        |
| ---: | -----: | ------------------------------------------ | ----------------------------------------------- |
| 5.2% | 87.0ms | `parse`                                    | `/usr/local/lib/python3.15/ast.py`              |
| 1.7% | 28.0ms | `_call_with_frames_removed`                | `<frozen importlib._bootstrap>`                 |
| 0.4% |  7.0ms | `_FuncBuilder.add_fns_to_class`            | `/usr/local/lib/python3.15/dataclasses.py`      |
| 0.4% |  7.0ms | `_compile_bytecode`                        | `<frozen importlib._bootstrap_external>`        |
| 0.2% |  3.0ms | `_path_stat`                               | `<frozen importlib._bootstrap_external>`        |
| 0.1% |  2.0ms | `FileFinder.find_spec`                     | `<frozen importlib._bootstrap_external>`        |
| 0.1% |  2.0ms | `_parse`                                   | `/usr/local/lib/python3.15/re/_parser.py`       |
| 0.1% |  1.0ms | `EnumType.__new__`                         | `/usr/local/lib/python3.15/enum.py`             |
| 0.1% |  1.0ms | `FileLoader.get_data`                      | `<frozen importlib._bootstrap_external>`        |
| 0.1% |  1.0ms | `Logger.isEnabledFor`                      | `/usr/local/lib/python3.15/logging/__init__.py` |
| 0.1% |  1.0ms | `SourceFileLoader.path_stats`              | `<frozen importlib._bootstrap_external>`        |
| 0.1% |  1.0ms | `State.closegroup`                         | `/usr/local/lib/python3.15/re/_parser.py`       |
| 0.1% |  1.0ms | `_compile`                                 | `/usr/local/lib/python3.15/re/_compiler.py`     |
| 0.1% |  1.0ms | `_fields_in_init_order.<locals>.<genexpr>` | `/usr/local/lib/python3.15/dataclasses.py`      |
| 0.1% |  1.0ms | `_get_dunder_annotations`                  | `/usr/local/lib/python3.15/annotationlib.py`    |
| 0.1% |  1.0ms | `_init_fn`                                 | `/usr/local/lib/python3.15/dataclasses.py`      |
| 0.1% |  1.0ms | `_path_join`                               | `<frozen importlib._bootstrap_external>`        |
| 0.1% |  1.0ms | `_validate_timestamp_pyc`                  | `<frozen importlib._bootstrap_external>`        |
| 0.1% |  1.0ms | `_write_atomic`                            | `<frozen importlib._bootstrap_external>`        |
| 0.1% |  1.0ms | `dataclass.<locals>.wrap`                  | `/usr/local/lib/python3.15/dataclasses.py`      |

#### Lines

Lines with the largest contribution to each function's self time.

##### `Parser._addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |   Time | Location                                                         |
| ----: | -----: | ---------------------------------------------------------------- |
| 17.4% | 38.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:316` |
| 12.3% | 27.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:299` |
| 11.9% | 26.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:293` |
| 11.0% | 24.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:286` |
|  7.3% | 16.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:289` |

##### `get_features_used` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |   Time | Location                                                    |
| ----: | -----: | ----------------------------------------------------------- |
| 30.6% | 37.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1314` |
| 12.4% | 15.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1419` |
|  9.9% | 12.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1403` |
|  9.1% | 11.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1365` |
|  8.3% | 10.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1346` |

##### `parse` (`/usr/local/lib/python3.15/ast.py`)

|      % |   Time | Location                              |
| -----: | -----: | ------------------------------------- |
| 100.0% | 87.0ms | `/usr/local/lib/python3.15/ast.py:46` |

##### `generate_tokens` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py`)

|     % |   Time | Location                                                            |
| ----: | -----: | ------------------------------------------------------------------- |
| 17.5% | 10.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py:864` |
| 12.3% |  7.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py:707` |
| 10.5% |  6.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py:613` |
|  7.0% |  4.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py:603` |
|  5.3% |  3.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py:701` |

##### `Driver.parse_tokens` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

|     % |   Time | Location                                                          |
| ----: | -----: | ----------------------------------------------------------------- |
| 54.9% | 28.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:162` |
| 27.5% | 14.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:128` |
| 11.8% |  6.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:172` |
|  3.9% |  2.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:167` |
|  2.0% |  1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:152` |

##### `_stringify_ast` (`/venv/lib/python3.15/site-packages/black/parsing.py`)

|     % |   Time | Location                                                  |
| ----: | -----: | --------------------------------------------------------- |
| 38.1% | 16.0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:222` |
| 23.8% | 10.0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:225` |
| 11.9% |  5.0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:195` |
| 11.9% |  5.0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:248` |
|  7.1% |  3.0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:205` |

##### `Base.changed` (`/venv/lib/python3.15/site-packages/blib2to3/pytree.py`)

|      % |   Time | Location                                                    |
| -----: | -----: | ----------------------------------------------------------- |
| 100.0% | 29.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py:165` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|      % |   Time | Location                            |
| -----: | -----: | ----------------------------------- |
| 100.0% | 28.0ms | `<frozen importlib._bootstrap>:549` |

##### `Visitor.visit` (`/venv/lib/python3.15/site-packages/black/nodes.py`)

|     % |   Time | Location                                                |
| ----: | -----: | ------------------------------------------------------- |
| 37.0% | 10.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:172` |
| 33.3% |  9.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:174` |
| 14.8% |  4.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:152` |
|  7.4% |  2.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:162` |
|  3.7% |  1.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:170` |

##### `Parser.pop` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |  Time | Location                                                         |
| ----: | ----: | ---------------------------------------------------------------- |
| 33.3% | 8.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:392` |
| 20.8% | 5.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:391` |
| 16.7% | 4.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:396` |
| 12.5% | 3.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:386` |
|  8.3% | 2.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:394` |

##### `Parser.addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |   Time | Location                                                         |
| ----: | -----: | ---------------------------------------------------------------- |
| 80.0% | 16.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:240` |
| 15.0% |  3.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:234` |
|  5.0% |  1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:238` |

##### `Line.append` (`/venv/lib/python3.15/site-packages/black/lines.py`)

|     % |  Time | Location                                               |
| ----: | ----: | ------------------------------------------------------ |
| 33.3% | 6.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:68` |
| 33.3% | 6.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:84` |
| 22.2% | 4.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:78` |
| 11.1% | 2.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:90` |

##### `Parser.push` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |  Time | Location                                                         |
| ----: | ----: | ---------------------------------------------------------------- |
| 41.2% | 7.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:384` |
| 29.4% | 5.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:383` |
| 11.8% | 2.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:376` |
|  5.9% | 1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:374` |
|  5.9% | 1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:381` |

##### `BracketTracker.mark` (`/venv/lib/python3.15/site-packages/black/brackets.py`)

|     % |  Time | Location                                                   |
| ----: | ----: | ---------------------------------------------------------- |
| 56.3% | 9.0ms | `/venv/lib/python3.15/site-packages/black/brackets.py:112` |
| 25.0% | 4.0ms | `/venv/lib/python3.15/site-packages/black/brackets.py:114` |
|  6.3% | 1.0ms | `/venv/lib/python3.15/site-packages/black/brackets.py:70`  |
|  6.3% | 1.0ms | `/venv/lib/python3.15/site-packages/black/brackets.py:88`  |
|  6.3% | 1.0ms | `/venv/lib/python3.15/site-packages/black/brackets.py:127` |

##### `assert_equivalent` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |  Time | Location                                                    |
| ----: | ----: | ----------------------------------------------------------- |
| 57.1% | 8.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1532` |
| 42.9% | 6.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1533` |

##### `convert` (`/venv/lib/python3.15/site-packages/blib2to3/pytree.py`)

|     % |   Time | Location                                                    |
| ----: | -----: | ----------------------------------------------------------- |
| 84.6% | 11.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py:492` |
|  7.7% |  1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py:488` |
|  7.7% |  1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py:490` |

##### `Parser.shift` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |  Time | Location                                                         |
| ----: | ----: | ---------------------------------------------------------------- |
| 81.8% | 9.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:369` |
|  9.1% | 1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:371` |
|  9.1% | 1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:372` |

##### `_format_str_once` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |  Time | Location                                                    |
| ----: | ----: | ----------------------------------------------------------- |
| 63.6% | 7.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1247` |
| 18.2% | 2.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1250` |
|  9.1% | 1.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1248` |
|  9.1% | 1.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1266` |

##### `convert_one_fmt_off_pair` (`/venv/lib/python3.15/site-packages/black/comments.py`)

|     % |  Time | Location                                                   |
| ----: | ----: | ---------------------------------------------------------- |
| 45.5% | 5.0ms | `/venv/lib/python3.15/site-packages/black/comments.py:184` |
| 36.4% | 4.0ms | `/venv/lib/python3.15/site-packages/black/comments.py:186` |
|  9.1% | 1.0ms | `/venv/lib/python3.15/site-packages/black/comments.py:185` |
|  9.1% | 1.0ms | `/venv/lib/python3.15/site-packages/black/comments.py:188` |

##### `TokenProxy.__next__` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

|      % |   Time | Location                                                         |
| -----: | -----: | ---------------------------------------------------------------- |
| 100.0% | 10.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:92` |

##### `check_stability_and_equivalence` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |   Time | Location                                                    |
| -----: | -----: | ----------------------------------------------------------- |
| 100.0% | 10.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1055` |

##### `transform_line` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|     % |  Time | Location                                                  |
| ----: | ----: | --------------------------------------------------------- |
| 60.0% | 6.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:714` |
| 10.0% | 1.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:601` |
| 10.0% | 1.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:631` |
| 10.0% | 1.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:639` |
| 10.0% | 1.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:716` |

##### `_FuncBuilder.add_fns_to_class` (`/usr/local/lib/python3.15/dataclasses.py`)

|      % |  Time | Location                                       |
| -----: | ----: | ---------------------------------------------- |
| 100.0% | 7.0ms | `/usr/local/lib/python3.15/dataclasses.py:499` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|      % |  Time | Location                                     |
| -----: | ----: | -------------------------------------------- |
| 100.0% | 7.0ms | `<frozen importlib._bootstrap_external>:500` |

##### `_path_stat` (`<frozen importlib._bootstrap_external>`)

|      % |  Time | Location                                     |
| -----: | ----: | -------------------------------------------- |
| 100.0% | 3.0ms | `<frozen importlib._bootstrap_external>:152` |

##### `FileFinder.find_spec` (`<frozen importlib._bootstrap_external>`)

|      % |  Time | Location                                      |
| -----: | ----: | --------------------------------------------- |
| 100.0% | 2.0ms | `<frozen importlib._bootstrap_external>:1360` |

##### `_parse` (`/usr/local/lib/python3.15/re/_parser.py`)

|     % |  Time | Location                                      |
| ----: | ----: | --------------------------------------------- |
| 50.0% | 1.0ms | `/usr/local/lib/python3.15/re/_parser.py:547` |
| 50.0% | 1.0ms | `/usr/local/lib/python3.15/re/_parser.py:877` |

##### `EnumType.__new__` (`/usr/local/lib/python3.15/enum.py`)

|      % |  Time | Location                                |
| -----: | ----: | --------------------------------------- |
| 100.0% | 1.0ms | `/usr/local/lib/python3.15/enum.py:574` |

##### `FileLoader.get_data` (`<frozen importlib._bootstrap_external>`)

|      % |  Time | Location                                     |
| -----: | ----: | -------------------------------------------- |
| 100.0% | 1.0ms | `<frozen importlib._bootstrap_external>:923` |

##### `Logger.isEnabledFor` (`/usr/local/lib/python3.15/logging/__init__.py`)

|      % |  Time | Location                                             |
| -----: | ----: | ---------------------------------------------------- |
| 100.0% | 1.0ms | `/usr/local/lib/python3.15/logging/__init__.py:1776` |

##### `SourceFileLoader.path_stats` (`<frozen importlib._bootstrap_external>`)

|      % |  Time | Location                                     |
| -----: | ----: | -------------------------------------------- |
| 100.0% | 1.0ms | `<frozen importlib._bootstrap_external>:941` |

##### `State.closegroup` (`/usr/local/lib/python3.15/re/_parser.py`)

|      % |  Time | Location                                     |
| -----: | ----: | -------------------------------------------- |
| 100.0% | 1.0ms | `/usr/local/lib/python3.15/re/_parser.py:99` |

##### `_compile` (`/usr/local/lib/python3.15/re/_compiler.py`)

|      % |  Time | Location                                        |
| -----: | ----: | ----------------------------------------------- |
| 100.0% | 1.0ms | `/usr/local/lib/python3.15/re/_compiler.py:133` |

##### `_fields_in_init_order.<locals>.<genexpr>` (`/usr/local/lib/python3.15/dataclasses.py`)

|      % |  Time | Location                                       |
| -----: | ----: | ---------------------------------------------- |
| 100.0% | 1.0ms | `/usr/local/lib/python3.15/dataclasses.py:413` |

##### `_get_dunder_annotations` (`/usr/local/lib/python3.15/annotationlib.py`)

|      % |  Time | Location                                          |
| -----: | ----: | ------------------------------------------------- |
| 100.0% | 1.0ms | `/usr/local/lib/python3.15/annotationlib.py:1175` |

##### `_init_fn` (`/usr/local/lib/python3.15/dataclasses.py`)

|      % |  Time | Location                                       |
| -----: | ----: | ---------------------------------------------- |
| 100.0% | 1.0ms | `/usr/local/lib/python3.15/dataclasses.py:713` |

##### `_path_join` (`<frozen importlib._bootstrap_external>`)

|      % |  Time | Location                                     |
| -----: | ----: | -------------------------------------------- |
| 100.0% | 1.0ms | `<frozen importlib._bootstrap_external>:133` |

##### `_validate_timestamp_pyc` (`<frozen importlib._bootstrap_external>`)

|      % |  Time | Location                                     |
| -----: | ----: | -------------------------------------------- |
| 100.0% | 1.0ms | `<frozen importlib._bootstrap_external>:465` |

##### `_write_atomic` (`<frozen importlib._bootstrap_external>`)

|      % |  Time | Location                                     |
| -----: | ----: | -------------------------------------------- |
| 100.0% | 1.0ms | `<frozen importlib._bootstrap_external>:211` |

##### `dataclass.<locals>.wrap` (`/usr/local/lib/python3.15/dataclasses.py`)

|      % |  Time | Location                                        |
| -----: | ----: | ----------------------------------------------- |
| 100.0% | 1.0ms | `/usr/local/lib/python3.15/dataclasses.py:1448` |

### Total time

Functions with the most time spent within the function and its callees.

|      % |    Time | Function                          | Location                                                      |
| -----: | ------: | --------------------------------- | ------------------------------------------------------------- |
| 100.0% |   1.67s | `_run_code`                       | `<frozen runpy>`                                              |
| 100.0% |   1.67s | `_run_module_as_main`             | `<frozen runpy>`                                              |
| 100.0% |   1.67s | `run_module`                      | `<frozen runpy>`                                              |
|  95.4% |   1.59s | `<module>`                        | `/venv/lib/python3.15/site-packages/black/__main__.py`        |
|  95.4% |   1.59s | `Command.__call__`                | `/venv/lib/python3.15/site-packages/click/core.py`            |
|  95.4% |   1.59s | `Command.main`                    | `/venv/lib/python3.15/site-packages/click/core.py`            |
|  95.4% |   1.59s | `_run_module_code`                | `<frozen runpy>`                                              |
|  95.4% |   1.59s | `patched_main`                    | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
|  95.3% |   1.59s | `Command.invoke`                  | `/venv/lib/python3.15/site-packages/click/core.py`            |
|  95.3% |   1.59s | `Context.invoke`                  | `/venv/lib/python3.15/site-packages/click/core.py`            |
|  95.3% |   1.59s | `main`                            | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
|  95.3% |   1.59s | `pass_context.<locals>.new_func`  | `/venv/lib/python3.15/site-packages/click/decorators.py`      |
|  95.2% |   1.59s | `reformat_one`                    | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
|  95.1% |   1.59s | `format_file_in_place`            | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
|  95.1% |   1.59s | `format_file_contents`            | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
|  83.7% |   1.40s | `_format_str_once`                | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
|  52.3% | 873.0ms | `Driver.parse_string`             | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
|  52.3% | 873.0ms | `lib2to3_parse`                   | `/venv/lib/python3.15/site-packages/black/parsing.py`         |
|  52.2% | 871.0ms | `Driver.parse_tokens`             | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
|  51.8% | 864.0ms | `check_stability_and_equivalence` | `/venv/lib/python3.15/site-packages/black/__init__.py`        |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Third-party

|     % |    Time | Function                          | Location                                                      |
| ----: | ------: | --------------------------------- | ------------------------------------------------------------- |
| 95.4% |   1.59s | `<module>`                        | `/venv/lib/python3.15/site-packages/black/__main__.py`        |
| 95.4% |   1.59s | `Command.__call__`                | `/venv/lib/python3.15/site-packages/click/core.py`            |
| 95.4% |   1.59s | `Command.main`                    | `/venv/lib/python3.15/site-packages/click/core.py`            |
| 95.4% |   1.59s | `patched_main`                    | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 95.3% |   1.59s | `Command.invoke`                  | `/venv/lib/python3.15/site-packages/click/core.py`            |
| 95.3% |   1.59s | `Context.invoke`                  | `/venv/lib/python3.15/site-packages/click/core.py`            |
| 95.3% |   1.59s | `main`                            | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 95.3% |   1.59s | `pass_context.<locals>.new_func`  | `/venv/lib/python3.15/site-packages/click/decorators.py`      |
| 95.2% |   1.59s | `reformat_one`                    | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 95.1% |   1.59s | `format_file_in_place`            | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 95.1% |   1.59s | `format_file_contents`            | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 83.7% |   1.40s | `_format_str_once`                | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 52.3% | 873.0ms | `Driver.parse_string`             | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
| 52.3% | 873.0ms | `lib2to3_parse`                   | `/venv/lib/python3.15/site-packages/black/parsing.py`         |
| 52.2% | 871.0ms | `Driver.parse_tokens`             | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
| 51.8% | 864.0ms | `check_stability_and_equivalence` | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 45.3% | 755.0ms | `Parser.addtoken`                 | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`  |
| 43.3% | 722.0ms | `format_str`                      | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 42.9% | 716.0ms | `Parser._addtoken`                | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`  |
| 41.1% | 685.0ms | `assert_stable`                   | `/venv/lib/python3.15/site-packages/black/__init__.py`        |

##### Garbage collector

|     % |    Time | Function              | Location    |
| ----: | ------: | --------------------- | ----------- |
| 36.4% | 607.0ms | `(garbage collector)` | `<unknown>` |

##### Standard library

|      % |    Time | Function                            | Location                                    |
| -----: | ------: | ----------------------------------- | ------------------------------------------- |
| 100.0% |   1.67s | `_run_code`                         | `<frozen runpy>`                            |
| 100.0% |   1.67s | `_run_module_as_main`               | `<frozen runpy>`                            |
| 100.0% |   1.67s | `run_module`                        | `<frozen runpy>`                            |
|  95.4% |   1.59s | `_run_module_code`                  | `<frozen runpy>`                            |
|   9.2% | 154.0ms | `_get_module_details`               | `<frozen runpy>`                            |
|   6.1% | 102.0ms | `_LoaderBasics.exec_module`         | `<frozen importlib._bootstrap_external>`    |
|   5.2% |  87.0ms | `_load_unlocked`                    | `<frozen importlib._bootstrap>`             |
|   5.2% |  87.0ms | `parse`                             | `/usr/local/lib/python3.15/ast.py`          |
|   5.1% |  85.0ms | `_find_and_load_unlocked`           | `<frozen importlib._bootstrap>`             |
|   4.7% |  78.0ms | `_find_and_load`                    | `<frozen importlib._bootstrap>`             |
|   4.6% |  77.0ms | `_call_with_frames_removed`         | `<frozen importlib._bootstrap>`             |
|   1.5% |  25.0ms | `SourceLoader.get_code`             | `<frozen importlib._bootstrap_external>`    |
|   1.0% |  17.0ms | `catch_warnings.__exit__`           | `/usr/local/lib/python3.15/_py_warnings.py` |
|   0.8% |  13.0ms | `<module>`                          | `/usr/local/lib/python3.15/hashlib.py`      |
|   0.8% |  13.0ms | `SourceLoader.source_to_code`       | `<frozen importlib._bootstrap_external>`    |
|   0.7% |  11.0ms | `dataclass.<locals>.wrap`           | `/usr/local/lib/python3.15/dataclasses.py`  |
|   0.6% |  10.0ms | `ExtensionFileLoader.create_module` | `<frozen importlib._bootstrap_external>`    |
|   0.6% |  10.0ms | `_process_class`                    | `/usr/local/lib/python3.15/dataclasses.py`  |
|   0.6% |  10.0ms | `dataclass`                         | `/usr/local/lib/python3.15/dataclasses.py`  |
|   0.6% |  10.0ms | `module_from_spec`                  | `<frozen importlib._bootstrap>`             |

#### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise.

##### `_run_code` (`<frozen runpy>`)

|      % |  Time | Samples | Caller                | Location         |
| -----: | ----: | ------: | --------------------- | ---------------- |
| 100.0% | 1.67s |   1,668 | `_run_module_as_main` | `<frozen runpy>` |
|  95.4% | 1.59s |   1,591 | `_run_module_code`    | `<frozen runpy>` |

##### `run_module` (`<frozen runpy>`)

|      % |  Time | Samples | Caller      | Location         |
| -----: | ----: | ------: | ----------- | ---------------- |
| 100.0% | 1.67s |   1,668 | `_run_code` | `<frozen runpy>` |

##### `<module>` (`/venv/lib/python3.15/site-packages/black/__main__.py`)

|      % |  Time | Samples | Caller      | Location         |
| -----: | ----: | ------: | ----------- | ---------------- |
| 100.0% | 1.59s |   1,591 | `_run_code` | `<frozen runpy>` |

##### `Command.__call__` (`/venv/lib/python3.15/site-packages/click/core.py`)

|      % |  Time | Samples | Caller         | Location                                               |
| -----: | ----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% | 1.59s |   1,591 | `patched_main` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Command.main` (`/venv/lib/python3.15/site-packages/click/core.py`)

|      % |  Time | Samples | Caller             | Location                                           |
| -----: | ----: | ------: | ------------------ | -------------------------------------------------- |
| 100.0% | 1.59s |   1,591 | `Command.__call__` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `_run_module_code` (`<frozen runpy>`)

|      % |  Time | Samples | Caller       | Location         |
| -----: | ----: | ------: | ------------ | ---------------- |
| 100.0% | 1.59s |   1,591 | `run_module` | `<frozen runpy>` |

##### `patched_main` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |  Time | Samples | Caller     | Location                                               |
| -----: | ----: | ------: | ---------- | ------------------------------------------------------ |
| 100.0% | 1.59s |   1,591 | `<module>` | `/venv/lib/python3.15/site-packages/black/__main__.py` |

##### `Command.invoke` (`/venv/lib/python3.15/site-packages/click/core.py`)

|      % |  Time | Samples | Caller         | Location                                           |
| -----: | ----: | ------: | -------------- | -------------------------------------------------- |
| 100.0% | 1.59s |   1,590 | `Command.main` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `Context.invoke` (`/venv/lib/python3.15/site-packages/click/core.py`)

|      % |  Time | Samples | Caller           | Location                                           |
| -----: | ----: | ------: | ---------------- | -------------------------------------------------- |
| 100.0% | 1.59s |   1,590 | `Command.invoke` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `main` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |  Time | Samples | Caller                           | Location                                                 |
| -----: | ----: | ------: | -------------------------------- | -------------------------------------------------------- |
| 100.0% | 1.59s |   1,590 | `pass_context.<locals>.new_func` | `/venv/lib/python3.15/site-packages/click/decorators.py` |

##### `pass_context.<locals>.new_func` (`/venv/lib/python3.15/site-packages/click/decorators.py`)

|      % |  Time | Samples | Caller           | Location                                           |
| -----: | ----: | ------: | ---------------- | -------------------------------------------------- |
| 100.0% | 1.59s |   1,590 | `Context.invoke` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `reformat_one` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |  Time | Samples | Caller | Location                                               |
| -----: | ----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% | 1.59s |   1,588 | `main` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `format_file_in_place` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |  Time | Samples | Caller         | Location                                               |
| -----: | ----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% | 1.59s |   1,587 | `reformat_one` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `format_file_contents` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |  Time | Samples | Caller                 | Location                                               |
| -----: | ----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% | 1.59s |   1,586 | `format_file_in_place` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `_format_str_once` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |    Time | Samples | Caller          | Location                                               |
| ----: | ------: | ------: | --------------- | ------------------------------------------------------ |
| 51.1% | 713.0ms |     713 | `format_str`    | `/venv/lib/python3.15/site-packages/black/__init__.py` |
| 48.9% | 683.0ms |     683 | `assert_stable` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Driver.parse_string` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

|      % |    Time | Samples | Caller          | Location                                              |
| -----: | ------: | ------: | --------------- | ----------------------------------------------------- |
| 100.0% | 873.0ms |     873 | `lib2to3_parse` | `/venv/lib/python3.15/site-packages/black/parsing.py` |

##### `lib2to3_parse` (`/venv/lib/python3.15/site-packages/black/parsing.py`)

|      % |    Time | Samples | Caller             | Location                                               |
| -----: | ------: | ------: | ------------------ | ------------------------------------------------------ |
| 100.0% | 873.0ms |     873 | `_format_str_once` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Driver.parse_tokens` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

|      % |    Time | Samples | Caller                | Location                                                      |
| -----: | ------: | ------: | --------------------- | ------------------------------------------------------------- |
| 100.0% | 871.0ms |     871 | `Driver.parse_string` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `check_stability_and_equivalence` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |    Time | Samples | Caller                 | Location                                               |
| -----: | ------: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% | 864.0ms |     864 | `format_file_contents` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Parser.addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|      % |    Time | Samples | Caller                | Location                                                      |
| -----: | ------: | ------: | --------------------- | ------------------------------------------------------------- |
| 100.0% | 755.0ms |     755 | `Driver.parse_tokens` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `format_str` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |    Time | Samples | Caller                 | Location                                               |
| -----: | ------: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% | 722.0ms |     722 | `format_file_contents` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Parser._addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |    Time | Samples | Caller                | Location                                                      |
| ----: | ------: | ------: | --------------------- | ------------------------------------------------------------- |
| 99.4% | 712.0ms |     712 | `Parser.addtoken`     | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`  |
|  0.4% |   3.0ms |       3 | `TokenProxy.__next__` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
|  0.1% |   1.0ms |       1 | `Driver.parse_tokens` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `assert_stable` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |    Time | Samples | Caller                            | Location                                               |
| -----: | ------: | ------: | --------------------------------- | ------------------------------------------------------ |
| 100.0% | 685.0ms |     685 | `check_stability_and_equivalence` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `(garbage collector)` (`<unknown>`)

|     % |    Time | Samples | Caller                    | Location                                                     |
| ----: | ------: | ------: | ------------------------- | ------------------------------------------------------------ |
| 61.0% | 370.0ms |     370 | `convert`                 | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`      |
| 13.7% |  83.0ms |      83 | `Leaf.prefix`             | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`      |
|  3.8% |  23.0ms |      23 | `Parser._addtoken`        | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py` |
|  2.8% |  17.0ms |      17 | `catch_warnings.__exit__` | `/usr/local/lib/python3.15/_py_warnings.py`                  |
|  2.8% |  17.0ms |      17 | `hug_power_op`            | `/venv/lib/python3.15/site-packages/black/trans.py`          |

##### `_get_module_details` (`<frozen runpy>`)

|     % |   Time | Samples | Caller                | Location         |
| ----: | -----: | ------: | --------------------- | ---------------- |
| 50.0% | 77.0ms |      77 | `_get_module_details` | `<frozen runpy>` |
| 50.0% | 77.0ms |      77 | `run_module`          | `<frozen runpy>` |

##### `_LoaderBasics.exec_module` (`<frozen importlib._bootstrap_external>`)

|      % |    Time | Samples | Caller           | Location                        |
| -----: | ------: | ------: | ---------------- | ------------------------------- |
| 245.1% | 250.0ms |     250 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % |    Time | Samples | Caller                    | Location                        |
| -----: | ------: | ------: | ------------------------- | ------------------------------- |
| 304.6% | 265.0ms |     265 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `parse` (`/usr/local/lib/python3.15/ast.py`)

|      % |   Time | Samples | Caller                  | Location                                              |
| -----: | -----: | ------: | ----------------------- | ----------------------------------------------------- |
| 100.0% | 87.0ms |      87 | `_parse_single_version` | `/venv/lib/python3.15/site-packages/black/parsing.py` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % |    Time | Samples | Caller           | Location                        |
| -----: | ------: | ------: | ---------------- | ------------------------------- |
| 322.4% | 274.0ms |     274 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|     % |   Time | Samples | Caller                      | Location                                               |
| ----: | -----: | ------: | --------------------------- | ------------------------------------------------------ |
| 98.7% | 77.0ms |      77 | `_get_module_details`       | `<frozen runpy>`                                       |
| 96.2% | 75.0ms |      75 | `<module>`                  | `/venv/lib/python3.15/site-packages/black/__init__.py` |
| 28.2% | 22.0ms |      22 | `<module>`                  | `/venv/lib/python3.15/site-packages/black/cache.py`    |
| 25.6% | 20.0ms |      20 | `<module>`                  | `/venv/lib/python3.15/site-packages/black/linegen.py`  |
| 20.5% | 16.0ms |      16 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`                        |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|      % |    Time | Samples | Caller                              | Location                                 |
| -----: | ------: | ------: | ----------------------------------- | ---------------------------------------- |
| 292.2% | 225.0ms |     225 | `_LoaderBasics.exec_module`         | `<frozen importlib._bootstrap_external>` |
|  16.9% |  13.0ms |      13 | `SourceLoader.source_to_code`       | `<frozen importlib._bootstrap_external>` |
|  16.9% |  13.0ms |      13 | `_handle_fromlist`                  | `<frozen importlib._bootstrap>`          |
|  13.0% |  10.0ms |      10 | `ExtensionFileLoader.create_module` | `<frozen importlib._bootstrap_external>` |
|   6.5% |   5.0ms |       5 | `ExtensionFileLoader.exec_module`   | `<frozen importlib._bootstrap_external>` |

##### `SourceLoader.get_code` (`<frozen importlib._bootstrap_external>`)

|      % |   Time | Samples | Caller                      | Location                                 |
| -----: | -----: | ------: | --------------------------- | ---------------------------------------- |
| 100.0% | 25.0ms |      25 | `_LoaderBasics.exec_module` | `<frozen importlib._bootstrap_external>` |

##### `catch_warnings.__exit__` (`/usr/local/lib/python3.15/_py_warnings.py`)

|      % |   Time | Samples | Caller                  | Location                                              |
| -----: | -----: | ------: | ----------------------- | ----------------------------------------------------- |
| 100.0% | 17.0ms |      17 | `_parse_single_version` | `/venv/lib/python3.15/site-packages/black/parsing.py` |

##### `<module>` (`/usr/local/lib/python3.15/hashlib.py`)

|      % |   Time | Samples | Caller                      | Location                        |
| -----: | -----: | ------: | --------------------------- | ------------------------------- |
| 100.0% | 13.0ms |      13 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `SourceLoader.source_to_code` (`<frozen importlib._bootstrap_external>`)

|      % |   Time | Samples | Caller                  | Location                                 |
| -----: | -----: | ------: | ----------------------- | ---------------------------------------- |
| 100.0% | 13.0ms |      13 | `SourceLoader.get_code` | `<frozen importlib._bootstrap_external>` |

##### `dataclass.<locals>.wrap` (`/usr/local/lib/python3.15/dataclasses.py`)

|     % |  Time | Samples | Caller      | Location                                                                   |
| ----: | ----: | ------: | ----------- | -------------------------------------------------------------------------- |
| 72.7% | 8.0ms |       8 | `dataclass` | `/usr/local/lib/python3.15/dataclasses.py`                                 |
|  9.1% | 1.0ms |       1 | `<module>`  | `/venv/lib/python3.15/site-packages/black/handle_ipynb_magics.py`          |
|  9.1% | 1.0ms |       1 | `<module>`  | `/venv/lib/python3.15/site-packages/pathspec/_backends/hyperscan/_base.py` |
|  9.1% | 1.0ms |       1 | `<module>`  | `/venv/lib/python3.15/site-packages/pathspec/util.py`                      |

##### `ExtensionFileLoader.create_module` (`<frozen importlib._bootstrap_external>`)

|      % |   Time | Samples | Caller             | Location                        |
| -----: | -----: | ------: | ------------------ | ------------------------------- |
| 100.0% | 10.0ms |      10 | `module_from_spec` | `<frozen importlib._bootstrap>` |

##### `_process_class` (`/usr/local/lib/python3.15/dataclasses.py`)

|      % |   Time | Samples | Caller                    | Location                                   |
| -----: | -----: | ------: | ------------------------- | ------------------------------------------ |
| 100.0% | 10.0ms |      10 | `dataclass.<locals>.wrap` | `/usr/local/lib/python3.15/dataclasses.py` |

##### `dataclass` (`/usr/local/lib/python3.15/dataclasses.py`)

|     % |  Time | Samples | Caller     | Location                                                          |
| ----: | ----: | ------: | ---------- | ----------------------------------------------------------------- |
| 40.0% | 4.0ms |       4 | `<module>` | `/venv/lib/python3.15/site-packages/black/lines.py`               |
| 20.0% | 2.0ms |       2 | `<module>` | `/venv/lib/python3.15/site-packages/black/handle_ipynb_magics.py` |
| 20.0% | 2.0ms |       2 | `<module>` | `/venv/lib/python3.15/site-packages/black/ranges.py`              |
| 10.0% | 1.0ms |       1 | `<module>` | `/venv/lib/python3.15/site-packages/black/brackets.py`            |
| 10.0% | 1.0ms |       1 | `<module>` | `/venv/lib/python3.15/site-packages/black/report.py`              |

##### `module_from_spec` (`<frozen importlib._bootstrap>`)

|      % |   Time | Samples | Caller           | Location                        |
| -----: | -----: | ------: | ---------------- | ------------------------------- |
| 100.0% | 10.0ms |      10 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

#### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise.

##### `_run_code` (`<frozen runpy>`)

|      % |  Time | Samples | Callee       | Location                                               |
| -----: | ----: | ------: | ------------ | ------------------------------------------------------ |
| 100.0% | 1.67s |   1,668 | `run_module` | `<frozen runpy>`                                       |
|  95.4% | 1.59s |   1,591 | `<module>`   | `/venv/lib/python3.15/site-packages/black/__main__.py` |

##### `_run_module_as_main` (`<frozen runpy>`)

|      % |  Time | Samples | Callee      | Location         |
| -----: | ----: | ------: | ----------- | ---------------- |
| 100.0% | 1.67s |   1,668 | `_run_code` | `<frozen runpy>` |

##### `run_module` (`<frozen runpy>`)

|     % |   Time | Samples | Callee                | Location         |
| ----: | -----: | ------: | --------------------- | ---------------- |
| 95.4% |  1.59s |   1,591 | `_run_module_code`    | `<frozen runpy>` |
|  4.6% | 77.0ms |      77 | `_get_module_details` | `<frozen runpy>` |

##### `<module>` (`/venv/lib/python3.15/site-packages/black/__main__.py`)

|      % |  Time | Samples | Callee         | Location                                               |
| -----: | ----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% | 1.59s |   1,591 | `patched_main` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Command.__call__` (`/venv/lib/python3.15/site-packages/click/core.py`)

|      % |  Time | Samples | Callee         | Location                                           |
| -----: | ----: | ------: | -------------- | -------------------------------------------------- |
| 100.0% | 1.59s |   1,591 | `Command.main` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `Command.main` (`/venv/lib/python3.15/site-packages/click/core.py`)

|     % |  Time | Samples | Callee                 | Location                                           |
| ----: | ----: | ------: | ---------------------- | -------------------------------------------------- |
| 99.9% | 1.59s |   1,590 | `Command.invoke`       | `/venv/lib/python3.15/site-packages/click/core.py` |
|  0.1% | 1.0ms |       1 | `Command.make_context` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `_run_module_code` (`<frozen runpy>`)

|      % |  Time | Samples | Callee      | Location         |
| -----: | ----: | ------: | ----------- | ---------------- |
| 100.0% | 1.59s |   1,591 | `_run_code` | `<frozen runpy>` |

##### `patched_main` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |  Time | Samples | Callee             | Location                                           |
| -----: | ----: | ------: | ------------------ | -------------------------------------------------- |
| 100.0% | 1.59s |   1,591 | `Command.__call__` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `Command.invoke` (`/venv/lib/python3.15/site-packages/click/core.py`)

|      % |  Time | Samples | Callee           | Location                                           |
| -----: | ----: | ------: | ---------------- | -------------------------------------------------- |
| 100.0% | 1.59s |   1,590 | `Context.invoke` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `Context.invoke` (`/venv/lib/python3.15/site-packages/click/core.py`)

|      % |  Time | Samples | Callee                           | Location                                                 |
| -----: | ----: | ------: | -------------------------------- | -------------------------------------------------------- |
| 100.0% | 1.59s |   1,590 | `pass_context.<locals>.new_func` | `/venv/lib/python3.15/site-packages/click/decorators.py` |

##### `main` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |  Time | Samples | Callee         | Location                                               |
| ----: | ----: | ------: | -------------- | ------------------------------------------------------ |
| 99.9% | 1.59s |   1,588 | `reformat_one` | `/venv/lib/python3.15/site-packages/black/__init__.py` |
|  0.1% | 2.0ms |       2 | `get_sources`  | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `pass_context.<locals>.new_func` (`/venv/lib/python3.15/site-packages/click/decorators.py`)

|      % |  Time | Samples | Callee | Location                                               |
| -----: | ----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% | 1.59s |   1,590 | `main` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `reformat_one` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |  Time | Samples | Callee                 | Location                                               |
| ----: | ----: | ------: | ---------------------- | ------------------------------------------------------ |
| 99.9% | 1.59s |   1,587 | `format_file_in_place` | `/venv/lib/python3.15/site-packages/black/__init__.py` |
|  0.1% | 1.0ms |       1 | `Cache.write`          | `/venv/lib/python3.15/site-packages/black/cache.py`    |

##### `format_file_in_place` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |  Time | Samples | Callee                 | Location                                               |
| ----: | ----: | ------: | ---------------------- | ------------------------------------------------------ |
| 99.9% | 1.59s |   1,586 | `format_file_contents` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `format_file_contents` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |    Time | Samples | Callee                            | Location                                               |
| ----: | ------: | ------: | --------------------------------- | ------------------------------------------------------ |
| 54.5% | 864.0ms |     864 | `check_stability_and_equivalence` | `/venv/lib/python3.15/site-packages/black/__init__.py` |
| 45.5% | 722.0ms |     722 | `format_str`                      | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `_format_str_once` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |    Time | Samples | Callee                   | Location                                               |
| ----: | ------: | ------: | ------------------------ | ------------------------------------------------------ |
| 62.5% | 873.0ms |     873 | `lib2to3_parse`          | `/venv/lib/python3.15/site-packages/black/parsing.py`  |
| 19.0% | 265.0ms |     265 | `Visitor.visit`          | `/venv/lib/python3.15/site-packages/black/nodes.py`    |
|  9.0% | 126.0ms |     126 | `detect_target_versions` | `/venv/lib/python3.15/site-packages/black/__init__.py` |
|  5.7% |  79.0ms |      79 | `transform_line`         | `/venv/lib/python3.15/site-packages/black/linegen.py`  |
|  1.1% |  16.0ms |      16 | `normalize_fmt_off`      | `/venv/lib/python3.15/site-packages/black/comments.py` |

##### `Driver.parse_string` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

|     % |    Time | Samples | Callee                | Location                                                      |
| ----: | ------: | ------: | --------------------- | ------------------------------------------------------------- |
| 99.8% | 871.0ms |     871 | `Driver.parse_tokens` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `lib2to3_parse` (`/venv/lib/python3.15/site-packages/black/parsing.py`)

|      % |    Time | Samples | Callee                | Location                                                      |
| -----: | ------: | ------: | --------------------- | ------------------------------------------------------------- |
| 100.0% | 873.0ms |     873 | `Driver.parse_string` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `Driver.parse_tokens` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

|     % |    Time | Samples | Callee                | Location                                                      |
| ----: | ------: | ------: | --------------------- | ------------------------------------------------------------- |
| 86.7% | 755.0ms |     755 | `Parser.addtoken`     | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`  |
|  6.5% |  57.0ms |      57 | `TokenProxy.__next__` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
|  0.5% |   4.0ms |       4 | `(garbage collector)` | `<unknown>`                                                   |
|  0.2% |   2.0ms |       2 | `Logger.debug`        | `/usr/local/lib/python3.15/logging/__init__.py`               |
|  0.1% |   1.0ms |       1 | `Parser._addtoken`    | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`  |

##### `check_stability_and_equivalence` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |    Time | Samples | Callee              | Location                                               |
| ----: | ------: | ------: | ------------------- | ------------------------------------------------------ |
| 79.3% | 685.0ms |     685 | `assert_stable`     | `/venv/lib/python3.15/site-packages/black/__init__.py` |
| 19.6% | 169.0ms |     169 | `assert_equivalent` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Parser.addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |    Time | Samples | Callee             | Location                                                        |
| ----: | ------: | ------: | ------------------ | --------------------------------------------------------------- |
| 94.3% | 712.0ms |     712 | `Parser._addtoken` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  2.3% |  17.0ms |      17 | `generate_tokens`  | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py` |
|  0.8% |   6.0ms |       6 | `Parser.classify`  | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |

##### `format_str` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |    Time | Samples | Callee             | Location                                               |
| ----: | ------: | ------: | ------------------ | ------------------------------------------------------ |
| 98.8% | 713.0ms |     713 | `_format_str_once` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Parser._addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |    Time | Samples | Callee                | Location                                                     |
| ----: | ------: | ------: | --------------------- | ------------------------------------------------------------ |
| 57.4% | 411.0ms |     411 | `Parser.shift`        | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py` |
|  6.4% |  46.0ms |      46 | `Parser.pop`          | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py` |
|  3.2% |  23.0ms |      23 | `(garbage collector)` | `<unknown>`                                                  |
|  2.4% |  17.0ms |      17 | `Parser.push`         | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py` |

##### `assert_stable` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |    Time | Samples | Callee             | Location                                               |
| ----: | ------: | ------: | ------------------ | ------------------------------------------------------ |
| 99.7% | 683.0ms |     683 | `_format_str_once` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `_get_module_details` (`<frozen runpy>`)

|     % |   Time | Samples | Callee                | Location                        |
| ----: | -----: | ------: | --------------------- | ------------------------------- |
| 50.0% | 77.0ms |      77 | `_find_and_load`      | `<frozen importlib._bootstrap>` |
| 50.0% | 77.0ms |      77 | `_get_module_details` | `<frozen runpy>`                |

##### `_LoaderBasics.exec_module` (`<frozen importlib._bootstrap_external>`)

|      % |    Time | Samples | Callee                      | Location                                 |
| -----: | ------: | ------: | --------------------------- | ---------------------------------------- |
| 220.6% | 225.0ms |     225 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`          |
|  24.5% |  25.0ms |      25 | `SourceLoader.get_code`     | `<frozen importlib._bootstrap_external>` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % |    Time | Samples | Callee                            | Location                                 |
| -----: | ------: | ------: | --------------------------------- | ---------------------------------------- |
| 287.4% | 250.0ms |     250 | `_LoaderBasics.exec_module`       | `<frozen importlib._bootstrap_external>` |
|  11.5% |  10.0ms |      10 | `module_from_spec`                | `<frozen importlib._bootstrap>`          |
|   5.7% |   5.0ms |       5 | `ExtensionFileLoader.exec_module` | `<frozen importlib._bootstrap_external>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % |    Time | Samples | Callee                      | Location                        |
| -----: | ------: | ------: | --------------------------- | ------------------------------- |
| 311.8% | 265.0ms |     265 | `_load_unlocked`            | `<frozen importlib._bootstrap>` |
|   7.1% |   6.0ms |       6 | `_find_spec`                | `<frozen importlib._bootstrap>` |
|   3.5% |   3.0ms |       3 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|      % |    Time | Samples | Callee                               | Location                        |
| -----: | ------: | ------: | ------------------------------------ | ------------------------------- |
| 351.3% | 274.0ms |     274 | `_find_and_load_unlocked`            | `<frozen importlib._bootstrap>` |
|   1.3% |   1.0ms |       1 | `_HierarchicalLockManager.__enter__` | `<frozen importlib._bootstrap>` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|      % |   Time | Samples | Callee           | Location                                               |
| -----: | -----: | ------: | ---------------- | ------------------------------------------------------ |
| 100.0% | 77.0ms |      77 | `<module>`       | `/venv/lib/python3.15/site-packages/black/__init__.py` |
|  29.9% | 23.0ms |      23 | `<module>`       | `/venv/lib/python3.15/site-packages/black/cache.py`    |
|  26.0% | 20.0ms |      20 | `<module>`       | `/venv/lib/python3.15/site-packages/black/linegen.py`  |
|  20.8% | 16.0ms |      16 | `_find_and_load` | `<frozen importlib._bootstrap>`                        |
|  16.9% | 13.0ms |      13 | `<module>`       | `/usr/local/lib/python3.15/hashlib.py`                 |

##### `SourceLoader.get_code` (`<frozen importlib._bootstrap_external>`)

|     % |   Time | Samples | Callee                             | Location                                 |
| ----: | -----: | ------: | ---------------------------------- | ---------------------------------------- |
| 52.0% | 13.0ms |      13 | `SourceLoader.source_to_code`      | `<frozen importlib._bootstrap_external>` |
| 28.0% |  7.0ms |       7 | `_compile_bytecode`                | `<frozen importlib._bootstrap_external>` |
|  4.0% |  1.0ms |       1 | `FileLoader.get_data`              | `<frozen importlib._bootstrap_external>` |
|  4.0% |  1.0ms |       1 | `SourceFileLoader._cache_bytecode` | `<frozen importlib._bootstrap_external>` |
|  4.0% |  1.0ms |       1 | `SourceFileLoader.path_stats`      | `<frozen importlib._bootstrap_external>` |

##### `catch_warnings.__exit__` (`/usr/local/lib/python3.15/_py_warnings.py`)

|      % |   Time | Samples | Callee                | Location    |
| -----: | -----: | ------: | --------------------- | ----------- |
| 100.0% | 17.0ms |      17 | `(garbage collector)` | `<unknown>` |

##### `<module>` (`/usr/local/lib/python3.15/hashlib.py`)

|      % |   Time | Samples | Callee           | Location                        |
| -----: | -----: | ------: | ---------------- | ------------------------------- |
| 100.0% | 13.0ms |      13 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `SourceLoader.source_to_code` (`<frozen importlib._bootstrap_external>`)

|      % |   Time | Samples | Callee                      | Location                        |
| -----: | -----: | ------: | --------------------------- | ------------------------------- |
| 100.0% | 13.0ms |      13 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `dataclass.<locals>.wrap` (`/usr/local/lib/python3.15/dataclasses.py`)

|     % |   Time | Samples | Callee           | Location                                   |
| ----: | -----: | ------: | ---------------- | ------------------------------------------ |
| 90.9% | 10.0ms |      10 | `_process_class` | `/usr/local/lib/python3.15/dataclasses.py` |

##### `ExtensionFileLoader.create_module` (`<frozen importlib._bootstrap_external>`)

|      % |   Time | Samples | Callee                      | Location                        |
| -----: | -----: | ------: | --------------------------- | ------------------------------- |
| 100.0% | 10.0ms |      10 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `_process_class` (`/usr/local/lib/python3.15/dataclasses.py`)

|     % |  Time | Samples | Callee                          | Location                                     |
| ----: | ----: | ------: | ------------------------------- | -------------------------------------------- |
| 70.0% | 7.0ms |       7 | `_FuncBuilder.add_fns_to_class` | `/usr/local/lib/python3.15/dataclasses.py`   |
| 10.0% | 1.0ms |       1 | `_fields_in_init_order`         | `/usr/local/lib/python3.15/dataclasses.py`   |
| 10.0% | 1.0ms |       1 | `_init_fn`                      | `/usr/local/lib/python3.15/dataclasses.py`   |
| 10.0% | 1.0ms |       1 | `get_annotations`               | `/usr/local/lib/python3.15/annotationlib.py` |

##### `dataclass` (`/usr/local/lib/python3.15/dataclasses.py`)

|     % |  Time | Samples | Callee                    | Location                                   |
| ----: | ----: | ------: | ------------------------- | ------------------------------------------ |
| 80.0% | 8.0ms |       8 | `dataclass.<locals>.wrap` | `/usr/local/lib/python3.15/dataclasses.py` |
| 20.0% | 2.0ms |       2 | `(garbage collector)`     | `<unknown>`                                |

##### `module_from_spec` (`<frozen importlib._bootstrap>`)

|      % |   Time | Samples | Callee                              | Location                                 |
| -----: | -----: | ------: | ----------------------------------- | ---------------------------------------- |
| 100.0% | 10.0ms |      10 | `ExtensionFileLoader.create_module` | `<frozen importlib._bootstrap_external>` |
