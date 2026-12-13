# Sampling profile

Spent 1.34s.

| Category          |     % |    Time |
| ----------------- | ----: | ------: |
| Third-party       | 55.8% | 748.0ms |
| Garbage collector | 37.2% | 499.0ms |
| Standard library  |  6.9% |  92.0ms |
| Ours              |  0.1% |   1.0ms |

The cost of recursive calls may be overcounted.

## Hottest functions

### Self time

Functions with the most time spent within the function body, excluding callees.

|     % |    Time | Function                             | Location                                                        |
| ----: | ------: | ------------------------------------ | --------------------------------------------------------------- |
| 37.2% | 499.0ms | `(garbage collector)`                | `<unknown>`                                                     |
| 15.0% | 201.0ms | `Parser._addtoken`                   | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  7.6% | 102.0ms | `get_features_used`                  | `/venv/lib/python3.15/site-packages/black/__init__.py`          |
|  4.1% |  55.0ms | `parse`                              | `/usr/local/lib/python3.15/ast.py`                              |
|  4.0% |  54.0ms | `Driver.parse_tokens`                | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`   |
|  2.6% |  35.0ms | `generate_tokens`                    | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py` |
|  1.9% |  26.0ms | `Parser.shift`                       | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  1.7% |  23.0ms | `Parser.pop`                         | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  1.6% |  22.0ms | `Line.append`                        | `/venv/lib/python3.15/site-packages/black/lines.py`             |
|  1.6% |  21.0ms | `_stringify_ast`                     | `/venv/lib/python3.15/site-packages/black/parsing.py`           |
|  1.5% |  20.0ms | `Visitor.visit`                      | `/venv/lib/python3.15/site-packages/black/nodes.py`             |
|  1.1% |  15.0ms | `BracketTracker.mark`                | `/venv/lib/python3.15/site-packages/black/brackets.py`          |
|  1.0% |  14.0ms | `convert_one_fmt_off_pair`           | `/venv/lib/python3.15/site-packages/black/comments.py`          |
|  1.0% |  13.0ms | `Parser.addtoken`                    | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  1.0% |  13.0ms | `_call_with_frames_removed`          | `<frozen importlib._bootstrap>`                                 |
|  0.9% |  12.0ms | `normalize_invisible_parens`         | `/venv/lib/python3.15/site-packages/black/linegen.py`           |
|  0.8% |  11.0ms | `EmptyLineTracker.maybe_empty_lines` | `/venv/lib/python3.15/site-packages/black/lines.py`             |
|  0.8% |  11.0ms | `Parser.push`                        | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  0.7% |  10.0ms | `LineGenerator.visit_default`        | `/venv/lib/python3.15/site-packages/black/linegen.py`           |
|  0.7% |  10.0ms | `assert_equivalent`                  | `/venv/lib/python3.15/site-packages/black/__init__.py`          |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Third-party

|     % |    Time | Function                             | Location                                                        |
| ----: | ------: | ------------------------------------ | --------------------------------------------------------------- |
| 15.0% | 201.0ms | `Parser._addtoken`                   | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  7.6% | 102.0ms | `get_features_used`                  | `/venv/lib/python3.15/site-packages/black/__init__.py`          |
|  4.0% |  54.0ms | `Driver.parse_tokens`                | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`   |
|  2.6% |  35.0ms | `generate_tokens`                    | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py` |
|  1.9% |  26.0ms | `Parser.shift`                       | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  1.7% |  23.0ms | `Parser.pop`                         | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  1.6% |  22.0ms | `Line.append`                        | `/venv/lib/python3.15/site-packages/black/lines.py`             |
|  1.6% |  21.0ms | `_stringify_ast`                     | `/venv/lib/python3.15/site-packages/black/parsing.py`           |
|  1.5% |  20.0ms | `Visitor.visit`                      | `/venv/lib/python3.15/site-packages/black/nodes.py`             |
|  1.1% |  15.0ms | `BracketTracker.mark`                | `/venv/lib/python3.15/site-packages/black/brackets.py`          |
|  1.0% |  14.0ms | `convert_one_fmt_off_pair`           | `/venv/lib/python3.15/site-packages/black/comments.py`          |
|  1.0% |  13.0ms | `Parser.addtoken`                    | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  0.9% |  12.0ms | `normalize_invisible_parens`         | `/venv/lib/python3.15/site-packages/black/linegen.py`           |
|  0.8% |  11.0ms | `EmptyLineTracker.maybe_empty_lines` | `/venv/lib/python3.15/site-packages/black/lines.py`             |
|  0.8% |  11.0ms | `Parser.push`                        | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  0.7% |  10.0ms | `LineGenerator.visit_default`        | `/venv/lib/python3.15/site-packages/black/linegen.py`           |
|  0.7% |  10.0ms | `assert_equivalent`                  | `/venv/lib/python3.15/site-packages/black/__init__.py`          |
|  0.7% |   9.0ms | `LinesBlock.all_lines`               | `/venv/lib/python3.15/site-packages/black/lines.py`             |
|  0.7% |   9.0ms | `Visitor.visit_default`              | `/venv/lib/python3.15/site-packages/black/nodes.py`             |
|  0.7% |   9.0ms | `_format_str_once`                   | `/venv/lib/python3.15/site-packages/black/__init__.py`          |

##### Garbage collector

|     % |    Time | Function              | Location    |
| ----: | ------: | --------------------- | ----------- |
| 37.2% | 499.0ms | `(garbage collector)` | `<unknown>` |

##### Standard library

|    % |   Time | Function                        | Location                                        |
| ---: | -----: | ------------------------------- | ----------------------------------------------- |
| 4.1% | 55.0ms | `parse`                         | `/usr/local/lib/python3.15/ast.py`              |
| 1.0% | 13.0ms | `_call_with_frames_removed`     | `<frozen importlib._bootstrap>`                 |
| 0.5% |  7.0ms | `_compile_bytecode`             | `<frozen importlib._bootstrap_external>`        |
| 0.4% |  5.0ms | `_FuncBuilder.add_fns_to_class` | `/usr/local/lib/python3.15/dataclasses.py`      |
| 0.1% |  1.0ms | `<module>`                      | `/usr/local/lib/python3.15/pickle.py`           |
| 0.1% |  1.0ms | `ABCMeta.__new__`               | `<frozen abc>`                                  |
| 0.1% |  1.0ms | `FileLoader.get_data`           | `<frozen importlib._bootstrap_external>`        |
| 0.1% |  1.0ms | `Logger.debug`                  | `/usr/local/lib/python3.15/logging/__init__.py` |
| 0.1% |  1.0ms | `SubPattern.getwidth`           | `/usr/local/lib/python3.15/re/_parser.py`       |
| 0.1% |  1.0ms | `Tokenizer.get`                 | `/usr/local/lib/python3.15/re/_parser.py`       |
| 0.1% |  1.0ms | `_find_spec`                    | `<frozen importlib._bootstrap>`                 |
| 0.1% |  1.0ms | `_parse`                        | `/usr/local/lib/python3.15/re/_parser.py`       |
| 0.1% |  1.0ms | `_run_module_code`              | `<frozen runpy>`                                |
| 0.1% |  1.0ms | `_write_atomic`                 | `<frozen importlib._bootstrap_external>`        |
| 0.1% |  1.0ms | `compile`                       | `/usr/local/lib/python3.15/re/_compiler.py`     |
| 0.1% |  1.0ms | `parse`                         | `/usr/local/lib/python3.15/re/_parser.py`       |

#### Lines

Lines with the largest contribution to each function's self time.

##### `Parser._addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |   Time | Location                                                         |
| ----: | -----: | ---------------------------------------------------------------- |
| 20.4% | 41.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:328` |
| 13.9% | 28.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:311` |
|  9.0% | 18.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:298` |
|  9.0% | 18.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:305` |
|  8.0% | 16.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:315` |

##### `get_features_used` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |   Time | Location                                                    |
| ----: | -----: | ----------------------------------------------------------- |
| 25.5% | 26.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1335` |
| 11.8% | 12.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1386` |
| 10.8% | 11.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1436` |
| 10.8% | 11.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1440` |
|  7.8% |  8.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1424` |

##### `parse` (`/usr/local/lib/python3.15/ast.py`)

|      % |   Time | Location                              |
| -----: | -----: | ------------------------------------- |
| 100.0% | 55.0ms | `/usr/local/lib/python3.15/ast.py:46` |

##### `Driver.parse_tokens` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

|     % |   Time | Location                                                          |
| ----: | -----: | ----------------------------------------------------------------- |
| 48.1% | 26.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:162` |
| 25.9% | 14.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:128` |
| 11.1% |  6.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:172` |
|  3.7% |  2.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:151` |
|  1.9% |  1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:129` |

##### `generate_tokens` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py`)

|     % |  Time | Location                                                            |
| ----: | ----: | ------------------------------------------------------------------- |
| 20.0% | 7.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py:875` |
| 14.3% | 5.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py:995` |
| 11.4% | 4.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py:624` |
| 11.4% | 4.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py:634` |
|  5.7% | 2.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py:879` |

##### `Parser.shift` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |   Time | Location                                                         |
| ----: | -----: | ---------------------------------------------------------------- |
| 84.6% | 22.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:381` |
|  3.8% |  1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:373` |
|  3.8% |  1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:380` |
|  3.8% |  1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:383` |
|  3.8% |  1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:384` |

##### `Parser.pop` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |   Time | Location                                                         |
| ----: | -----: | ---------------------------------------------------------------- |
| 52.2% | 12.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:404` |
| 21.7% |  5.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:403` |
| 21.7% |  5.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:408` |
|  4.3% |  1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:406` |

##### `Line.append` (`/venv/lib/python3.15/site-packages/black/lines.py`)

|     % |   Time | Location                                               |
| ----: | -----: | ------------------------------------------------------ |
| 50.0% | 11.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:95` |
| 31.8% |  7.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:89` |
|  9.1% |  2.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:91` |
|  4.5% |  1.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:75` |
|  4.5% |  1.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:79` |

##### `_stringify_ast` (`/venv/lib/python3.15/site-packages/black/parsing.py`)

|     % |  Time | Location                                                  |
| ----: | ----: | --------------------------------------------------------- |
| 38.1% | 8.0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:214` |
| 28.6% | 6.0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:217` |
| 19.0% | 4.0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:197` |
|  9.5% | 2.0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:185` |
|  4.8% | 1.0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:233` |

##### `Visitor.visit` (`/venv/lib/python3.15/site-packages/black/nodes.py`)

|     % |   Time | Location                                                |
| ----: | -----: | ------------------------------------------------------- |
| 50.0% | 10.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:185` |
| 30.0% |  6.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:183` |
| 15.0% |  3.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:163` |
|  5.0% |  1.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:181` |

##### `BracketTracker.mark` (`/venv/lib/python3.15/site-packages/black/brackets.py`)

|     % |   Time | Location                                                   |
| ----: | -----: | ---------------------------------------------------------- |
| 73.3% | 11.0ms | `/venv/lib/python3.15/site-packages/black/brackets.py:112` |
|  6.7% |  1.0ms | `/venv/lib/python3.15/site-packages/black/brackets.py:98`  |
|  6.7% |  1.0ms | `/venv/lib/python3.15/site-packages/black/brackets.py:122` |
|  6.7% |  1.0ms | `/venv/lib/python3.15/site-packages/black/brackets.py:125` |
|  6.7% |  1.0ms | `/venv/lib/python3.15/site-packages/black/brackets.py:128` |

##### `convert_one_fmt_off_pair` (`/venv/lib/python3.15/site-packages/black/comments.py`)

|     % |  Time | Location                                                   |
| ----: | ----: | ---------------------------------------------------------- |
| 57.1% | 8.0ms | `/venv/lib/python3.15/site-packages/black/comments.py:184` |
| 35.7% | 5.0ms | `/venv/lib/python3.15/site-packages/black/comments.py:186` |
|  7.1% | 1.0ms | `/venv/lib/python3.15/site-packages/black/comments.py:188` |

##### `Parser.addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |   Time | Location                                                         |
| ----: | -----: | ---------------------------------------------------------------- |
| 92.3% | 12.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:252` |
|  7.7% |  1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:245` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|      % |   Time | Location                            |
| -----: | -----: | ----------------------------------- |
| 100.0% | 13.0ms | `<frozen importlib._bootstrap>:549` |

##### `normalize_invisible_parens` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|     % |  Time | Location                                                   |
| ----: | ----: | ---------------------------------------------------------- |
| 50.0% | 6.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:1432` |
| 16.7% | 2.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:1339` |
|  8.3% | 1.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:1347` |
|  8.3% | 1.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:1423` |
|  8.3% | 1.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:1434` |

##### `EmptyLineTracker.maybe_empty_lines` (`/venv/lib/python3.15/site-packages/black/lines.py`)

|     % |  Time | Location                                                |
| ----: | ----: | ------------------------------------------------------- |
| 63.6% | 7.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:571` |
| 18.2% | 2.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:584` |
|  9.1% | 1.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:572` |
|  9.1% | 1.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:603` |

##### `Parser.push` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |  Time | Location                                                         |
| ----: | ----: | ---------------------------------------------------------------- |
| 36.4% | 4.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:394` |
| 27.3% | 3.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:395` |
| 18.2% | 2.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:393` |
| 18.2% | 2.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:396` |

##### `LineGenerator.visit_default` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|     % |  Time | Location                                                  |
| ----: | ----: | --------------------------------------------------------- |
| 70.0% | 7.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:158` |
| 20.0% | 2.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:138` |
| 10.0% | 1.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:157` |

##### `assert_equivalent` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |  Time | Location                                                    |
| ----: | ----: | ----------------------------------------------------------- |
| 50.0% | 5.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1546` |
| 50.0% | 5.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1547` |

##### `LinesBlock.all_lines` (`/venv/lib/python3.15/site-packages/black/lines.py`)

|     % |  Time | Location                                                |
| ----: | ----: | ------------------------------------------------------- |
| 55.6% | 5.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:541` |
| 33.3% | 3.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:539` |
| 11.1% | 1.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:538` |

##### `Visitor.visit_default` (`/venv/lib/python3.15/site-packages/black/nodes.py`)

|     % |  Time | Location                                                |
| ----: | ----: | ------------------------------------------------------- |
| 66.7% | 6.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:191` |
| 33.3% | 3.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:187` |

##### `_format_str_once` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |  Time | Location                                                    |
| ----: | ----: | ----------------------------------------------------------- |
| 44.4% | 4.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1268` |
| 22.2% | 2.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1271` |
| 11.1% | 1.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1269` |
| 11.1% | 1.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1279` |
| 11.1% | 1.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1287` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|      % |  Time | Location                                     |
| -----: | ----: | -------------------------------------------- |
| 100.0% | 7.0ms | `<frozen importlib._bootstrap_external>:500` |

##### `_FuncBuilder.add_fns_to_class` (`/usr/local/lib/python3.15/dataclasses.py`)

|      % |  Time | Location                                       |
| -----: | ----: | ---------------------------------------------- |
| 100.0% | 5.0ms | `/usr/local/lib/python3.15/dataclasses.py:499` |

##### `<module>` (`/usr/local/lib/python3.15/pickle.py`)

|      % |  Time | Location                                 |
| -----: | ----: | ---------------------------------------- |
| 100.0% | 1.0ms | `/usr/local/lib/python3.15/pickle.py:75` |

##### `ABCMeta.__new__` (`<frozen abc>`)

|      % |  Time | Location           |
| -----: | ----: | ------------------ |
| 100.0% | 1.0ms | `<frozen abc>:106` |

##### `FileLoader.get_data` (`<frozen importlib._bootstrap_external>`)

|      % |  Time | Location                                     |
| -----: | ----: | -------------------------------------------- |
| 100.0% | 1.0ms | `<frozen importlib._bootstrap_external>:923` |

##### `Logger.debug` (`/usr/local/lib/python3.15/logging/__init__.py`)

|      % |  Time | Location                                             |
| -----: | ----: | ---------------------------------------------------- |
| 100.0% | 1.0ms | `/usr/local/lib/python3.15/logging/__init__.py:1501` |

##### `SubPattern.getwidth` (`/usr/local/lib/python3.15/re/_parser.py`)

|      % |  Time | Location                                      |
| -----: | ----: | --------------------------------------------- |
| 100.0% | 1.0ms | `/usr/local/lib/python3.15/re/_parser.py:202` |

##### `Tokenizer.get` (`/usr/local/lib/python3.15/re/_parser.py`)

|      % |  Time | Location                                      |
| -----: | ----: | --------------------------------------------- |
| 100.0% | 1.0ms | `/usr/local/lib/python3.15/re/_parser.py:263` |

##### `_find_spec` (`<frozen importlib._bootstrap>`)

|      % |  Time | Location                             |
| -----: | ----: | ------------------------------------ |
| 100.0% | 1.0ms | `<frozen importlib._bootstrap>:1222` |

##### `_parse` (`/usr/local/lib/python3.15/re/_parser.py`)

|      % |  Time | Location                                      |
| -----: | ----: | --------------------------------------------- |
| 100.0% | 1.0ms | `/usr/local/lib/python3.15/re/_parser.py:537` |

##### `_run_module_code` (`<frozen runpy>`)

|      % |  Time | Location            |
| -----: | ----: | ------------------- |
| 100.0% | 1.0ms | `<frozen runpy>:97` |

##### `_write_atomic` (`<frozen importlib._bootstrap_external>`)

|      % |  Time | Location                                     |
| -----: | ----: | -------------------------------------------- |
| 100.0% | 1.0ms | `<frozen importlib._bootstrap_external>:206` |

##### `compile` (`/usr/local/lib/python3.15/re/_compiler.py`)

|      % |  Time | Location                                        |
| -----: | ----: | ----------------------------------------------- |
| 100.0% | 1.0ms | `/usr/local/lib/python3.15/re/_compiler.py:778` |

##### `parse` (`/usr/local/lib/python3.15/re/_parser.py`)

|      % |  Time | Location                                      |
| -----: | ----: | --------------------------------------------- |
| 100.0% | 1.0ms | `/usr/local/lib/python3.15/re/_parser.py:972` |

### Total time

Functions with the most time spent within the function and its callees.

|      % |    Time | Function                         | Location                                                      |
| -----: | ------: | -------------------------------- | ------------------------------------------------------------- |
| 100.0% |   1.34s | `_run_code`                      | `<frozen runpy>`                                              |
| 100.0% |   1.34s | `_run_module_as_main`            | `<frozen runpy>`                                              |
| 100.0% |   1.34s | `run_module`                     | `<frozen runpy>`                                              |
|  96.0% |   1.29s | `_run_module_code`               | `<frozen runpy>`                                              |
|  95.9% |   1.29s | `<module>`                       | `/venv/lib/python3.15/site-packages/black/__main__.py`        |
|  95.9% |   1.29s | `Command.__call__`               | `/venv/lib/python3.15/site-packages/click/core.py`            |
|  95.9% |   1.29s | `Command.invoke`                 | `/venv/lib/python3.15/site-packages/click/core.py`            |
|  95.9% |   1.29s | `Command.main`                   | `/venv/lib/python3.15/site-packages/click/core.py`            |
|  95.9% |   1.29s | `Context.invoke`                 | `/venv/lib/python3.15/site-packages/click/core.py`            |
|  95.9% |   1.29s | `format_file_in_place`           | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
|  95.9% |   1.29s | `main`                           | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
|  95.9% |   1.29s | `pass_context.<locals>.new_func` | `/venv/lib/python3.15/site-packages/click/decorators.py`      |
|  95.9% |   1.29s | `patched_main`                   | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
|  95.9% |   1.29s | `reformat_one`                   | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
|  95.8% |   1.28s | `format_file_contents`           | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
|  88.0% |   1.18s | `_format_str_once`               | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
|  54.6% | 731.0ms | `Driver.parse_string`            | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
|  54.6% | 731.0ms | `lib2to3_parse`                  | `/venv/lib/python3.15/site-packages/black/parsing.py`         |
|  54.5% | 730.0ms | `Driver.parse_tokens`            | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
|  48.7% | 652.0ms | `format_str`                     | `/venv/lib/python3.15/site-packages/black/__init__.py`        |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Third-party

|     % |    Time | Function                          | Location                                                      |
| ----: | ------: | --------------------------------- | ------------------------------------------------------------- |
| 95.9% |   1.29s | `<module>`                        | `/venv/lib/python3.15/site-packages/black/__main__.py`        |
| 95.9% |   1.29s | `Command.__call__`                | `/venv/lib/python3.15/site-packages/click/core.py`            |
| 95.9% |   1.29s | `Command.invoke`                  | `/venv/lib/python3.15/site-packages/click/core.py`            |
| 95.9% |   1.29s | `Command.main`                    | `/venv/lib/python3.15/site-packages/click/core.py`            |
| 95.9% |   1.29s | `Context.invoke`                  | `/venv/lib/python3.15/site-packages/click/core.py`            |
| 95.9% |   1.29s | `format_file_in_place`            | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 95.9% |   1.29s | `main`                            | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 95.9% |   1.29s | `pass_context.<locals>.new_func`  | `/venv/lib/python3.15/site-packages/click/decorators.py`      |
| 95.9% |   1.29s | `patched_main`                    | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 95.9% |   1.29s | `reformat_one`                    | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 95.8% |   1.28s | `format_file_contents`            | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 88.0% |   1.18s | `_format_str_once`                | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 54.6% | 731.0ms | `Driver.parse_string`             | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
| 54.6% | 731.0ms | `lib2to3_parse`                   | `/venv/lib/python3.15/site-packages/black/parsing.py`         |
| 54.5% | 730.0ms | `Driver.parse_tokens`             | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
| 48.7% | 652.0ms | `format_str`                      | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 47.7% | 639.0ms | `Parser.addtoken`                 | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`  |
| 47.2% | 632.0ms | `check_stability_and_equivalence` | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 46.1% | 618.0ms | `Parser._addtoken`                | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`  |
| 39.9% | 535.0ms | `assert_stable`                   | `/venv/lib/python3.15/site-packages/black/__init__.py`        |

##### Garbage collector

|     % |    Time | Function              | Location    |
| ----: | ------: | --------------------- | ----------- |
| 37.2% | 499.0ms | `(garbage collector)` | `<unknown>` |

##### Standard library

|      % |    Time | Function                        | Location                                    |
| -----: | ------: | ------------------------------- | ------------------------------------------- |
| 100.0% |   1.34s | `_run_code`                     | `<frozen runpy>`                            |
| 100.0% |   1.34s | `_run_module_as_main`           | `<frozen runpy>`                            |
| 100.0% |   1.34s | `run_module`                    | `<frozen runpy>`                            |
|  96.0% |   1.29s | `_run_module_code`              | `<frozen runpy>`                            |
|   8.1% | 108.0ms | `_get_module_details`           | `<frozen runpy>`                            |
|   5.7% |  76.0ms | `_LoaderBasics.exec_module`     | `<frozen importlib._bootstrap_external>`    |
|   4.1% |  55.0ms | `_find_and_load`                | `<frozen importlib._bootstrap>`             |
|   4.1% |  55.0ms | `_load_unlocked`                | `<frozen importlib._bootstrap>`             |
|   4.1% |  55.0ms | `parse`                         | `/usr/local/lib/python3.15/ast.py`          |
|   4.0% |  54.0ms | `_call_with_frames_removed`     | `<frozen importlib._bootstrap>`             |
|   4.0% |  54.0ms | `_find_and_load_unlocked`       | `<frozen importlib._bootstrap>`             |
|   1.6% |  22.0ms | `SourceLoader.get_code`         | `<frozen importlib._bootstrap_external>`    |
|   0.7% |  10.0ms | `SourceLoader.source_to_code`   | `<frozen importlib._bootstrap_external>`    |
|   0.7% |  10.0ms | `_compile_bytecode`             | `<frozen importlib._bootstrap_external>`    |
|   0.5% |   7.0ms | `_process_class`                | `/usr/local/lib/python3.15/dataclasses.py`  |
|   0.5% |   7.0ms | `dataclass.<locals>.wrap`       | `/usr/local/lib/python3.15/dataclasses.py`  |
|   0.4% |   5.0ms | `_FuncBuilder.add_fns_to_class` | `/usr/local/lib/python3.15/dataclasses.py`  |
|   0.4% |   5.0ms | `_compile`                      | `/usr/local/lib/python3.15/re/__init__.py`  |
|   0.4% |   5.0ms | `compile`                       | `/usr/local/lib/python3.15/re/__init__.py`  |
|   0.4% |   5.0ms | `compile`                       | `/usr/local/lib/python3.15/re/_compiler.py` |

#### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise.

##### `_run_code` (`<frozen runpy>`)

|      % |  Time | Samples | Caller                | Location         |
| -----: | ----: | ------: | --------------------- | ---------------- |
| 100.0% | 1.34s |   1,340 | `_run_module_as_main` | `<frozen runpy>` |
|  95.9% | 1.29s |   1,285 | `_run_module_code`    | `<frozen runpy>` |

##### `run_module` (`<frozen runpy>`)

|      % |  Time | Samples | Caller      | Location         |
| -----: | ----: | ------: | ----------- | ---------------- |
| 100.0% | 1.34s |   1,340 | `_run_code` | `<frozen runpy>` |

##### `_run_module_code` (`<frozen runpy>`)

|      % |  Time | Samples | Caller       | Location         |
| -----: | ----: | ------: | ------------ | ---------------- |
| 100.0% | 1.29s |   1,286 | `run_module` | `<frozen runpy>` |

##### `<module>` (`/venv/lib/python3.15/site-packages/black/__main__.py`)

|      % |  Time | Samples | Caller      | Location         |
| -----: | ----: | ------: | ----------- | ---------------- |
| 100.0% | 1.29s |   1,285 | `_run_code` | `<frozen runpy>` |

##### `Command.__call__` (`/venv/lib/python3.15/site-packages/click/core.py`)

|      % |  Time | Samples | Caller         | Location                                               |
| -----: | ----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% | 1.29s |   1,285 | `patched_main` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Command.invoke` (`/venv/lib/python3.15/site-packages/click/core.py`)

|      % |  Time | Samples | Caller         | Location                                           |
| -----: | ----: | ------: | -------------- | -------------------------------------------------- |
| 100.0% | 1.29s |   1,285 | `Command.main` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `Command.main` (`/venv/lib/python3.15/site-packages/click/core.py`)

|      % |  Time | Samples | Caller             | Location                                           |
| -----: | ----: | ------: | ------------------ | -------------------------------------------------- |
| 100.0% | 1.29s |   1,285 | `Command.__call__` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `Context.invoke` (`/venv/lib/python3.15/site-packages/click/core.py`)

|      % |  Time | Samples | Caller           | Location                                           |
| -----: | ----: | ------: | ---------------- | -------------------------------------------------- |
| 100.0% | 1.29s |   1,285 | `Command.invoke` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `format_file_in_place` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |  Time | Samples | Caller         | Location                                               |
| -----: | ----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% | 1.29s |   1,285 | `reformat_one` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `main` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |  Time | Samples | Caller                           | Location                                                 |
| -----: | ----: | ------: | -------------------------------- | -------------------------------------------------------- |
| 100.0% | 1.29s |   1,285 | `pass_context.<locals>.new_func` | `/venv/lib/python3.15/site-packages/click/decorators.py` |

##### `pass_context.<locals>.new_func` (`/venv/lib/python3.15/site-packages/click/decorators.py`)

|      % |  Time | Samples | Caller           | Location                                           |
| -----: | ----: | ------: | ---------------- | -------------------------------------------------- |
| 100.0% | 1.29s |   1,285 | `Context.invoke` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `patched_main` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |  Time | Samples | Caller     | Location                                               |
| -----: | ----: | ------: | ---------- | ------------------------------------------------------ |
| 100.0% | 1.29s |   1,285 | `<module>` | `/venv/lib/python3.15/site-packages/black/__main__.py` |

##### `reformat_one` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |  Time | Samples | Caller | Location                                               |
| -----: | ----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% | 1.29s |   1,285 | `main` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `format_file_contents` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |  Time | Samples | Caller                 | Location                                               |
| -----: | ----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% | 1.28s |   1,284 | `format_file_in_place` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `_format_str_once` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |    Time | Samples | Caller          | Location                                               |
| ----: | ------: | ------: | --------------- | ------------------------------------------------------ |
| 54.8% | 646.0ms |     646 | `format_str`    | `/venv/lib/python3.15/site-packages/black/__init__.py` |
| 45.2% | 533.0ms |     533 | `assert_stable` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Driver.parse_string` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

|      % |    Time | Samples | Caller          | Location                                              |
| -----: | ------: | ------: | --------------- | ----------------------------------------------------- |
| 100.0% | 731.0ms |     731 | `lib2to3_parse` | `/venv/lib/python3.15/site-packages/black/parsing.py` |

##### `lib2to3_parse` (`/venv/lib/python3.15/site-packages/black/parsing.py`)

|      % |    Time | Samples | Caller             | Location                                               |
| -----: | ------: | ------: | ------------------ | ------------------------------------------------------ |
| 100.0% | 731.0ms |     731 | `_format_str_once` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Driver.parse_tokens` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

|      % |    Time | Samples | Caller                | Location                                                      |
| -----: | ------: | ------: | --------------------- | ------------------------------------------------------------- |
| 100.0% | 730.0ms |     730 | `Driver.parse_string` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `format_str` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |    Time | Samples | Caller                 | Location                                               |
| -----: | ------: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% | 652.0ms |     652 | `format_file_contents` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Parser.addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|      % |    Time | Samples | Caller                | Location                                                      |
| -----: | ------: | ------: | --------------------- | ------------------------------------------------------------- |
| 100.0% | 639.0ms |     639 | `Driver.parse_tokens` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `check_stability_and_equivalence` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |    Time | Samples | Caller                 | Location                                               |
| -----: | ------: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% | 632.0ms |     632 | `format_file_contents` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Parser._addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |    Time | Samples | Caller                             | Location                                                      |
| ----: | ------: | ------: | ---------------------------------- | ------------------------------------------------------------- |
| 98.7% | 610.0ms |     610 | `Parser.addtoken`                  | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`  |
|  0.5% |   3.0ms |       3 | `TokenProxy.__next__`              | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
|  0.3% |   2.0ms |       2 | `Driver.parse_tokens`              | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
|  0.3% |   2.0ms |       2 | `Logger.debug`                     | `/usr/local/lib/python3.15/logging/__init__.py`               |
|  0.2% |   1.0ms |       1 | `Driver._partially_consume_prefix` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `assert_stable` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |    Time | Samples | Caller                            | Location                                               |
| -----: | ------: | ------: | --------------------------------- | ------------------------------------------------------ |
| 100.0% | 535.0ms |     535 | `check_stability_and_equivalence` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `(garbage collector)` (`<unknown>`)

|     % |    Time | Samples | Caller              | Location                                                     |
| ----: | ------: | ------: | ------------------- | ------------------------------------------------------------ |
| 61.9% | 309.0ms |     309 | `convert`           | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`      |
| 14.6% |  73.0ms |      73 | `Leaf.prefix`       | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`      |
|  4.4% |  22.0ms |      22 | `Base.__new__`      | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`      |
|  3.2% |  16.0ms |      16 | `Parser._addtoken`  | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py` |
|  1.8% |   9.0ms |       9 | `generate_comments` | `/venv/lib/python3.15/site-packages/black/comments.py`       |

##### `_get_module_details` (`<frozen runpy>`)

|     % |   Time | Samples | Caller                | Location         |
| ----: | -----: | ------: | --------------------- | ---------------- |
| 50.0% | 54.0ms |      54 | `_get_module_details` | `<frozen runpy>` |
| 50.0% | 54.0ms |      54 | `run_module`          | `<frozen runpy>` |

##### `_LoaderBasics.exec_module` (`<frozen importlib._bootstrap_external>`)

|      % |    Time | Samples | Caller           | Location                        |
| -----: | ------: | ------: | ---------------- | ------------------------------- |
| 235.5% | 179.0ms |     179 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|     % |   Time | Samples | Caller                      | Location                                               |
| ----: | -----: | ------: | --------------------------- | ------------------------------------------------------ |
| 98.2% | 54.0ms |      54 | `<module>`                  | `/venv/lib/python3.15/site-packages/black/__init__.py` |
| 98.2% | 54.0ms |      54 | `_get_module_details`       | `<frozen runpy>`                                       |
| 29.1% | 16.0ms |      16 | `<module>`                  | `/venv/lib/python3.15/site-packages/black/comments.py` |
| 20.0% | 11.0ms |      11 | `<module>`                  | `/venv/lib/python3.15/site-packages/black/ranges.py`   |
| 12.7% |  7.0ms |       7 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`                        |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % |    Time | Samples | Caller                    | Location                        |
| -----: | ------: | ------: | ------------------------- | ------------------------------- |
| 330.9% | 182.0ms |     182 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `parse` (`/usr/local/lib/python3.15/ast.py`)

|      % |   Time | Samples | Caller                  | Location                                              |
| -----: | -----: | ------: | ----------------------- | ----------------------------------------------------- |
| 100.0% | 55.0ms |      55 | `_parse_single_version` | `/venv/lib/python3.15/site-packages/black/parsing.py` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|      % |    Time | Samples | Caller                              | Location                                 |
| -----: | ------: | ------: | ----------------------------------- | ---------------------------------------- |
| 288.9% | 156.0ms |     156 | `_LoaderBasics.exec_module`         | `<frozen importlib._bootstrap_external>` |
|  18.5% |  10.0ms |      10 | `SourceLoader.source_to_code`       | `<frozen importlib._bootstrap_external>` |
|  13.0% |   7.0ms |       7 | `_handle_fromlist`                  | `<frozen importlib._bootstrap>`          |
|   3.7% |   2.0ms |       2 | `ExtensionFileLoader.exec_module`   | `<frozen importlib._bootstrap_external>` |
|   1.9% |   1.0ms |       1 | `ExtensionFileLoader.create_module` | `<frozen importlib._bootstrap_external>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % |    Time | Samples | Caller           | Location                        |
| -----: | ------: | ------: | ---------------- | ------------------------------- |
| 337.0% | 182.0ms |     182 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `SourceLoader.get_code` (`<frozen importlib._bootstrap_external>`)

|      % |   Time | Samples | Caller                      | Location                                 |
| -----: | -----: | ------: | --------------------------- | ---------------------------------------- |
| 104.5% | 23.0ms |      23 | `_LoaderBasics.exec_module` | `<frozen importlib._bootstrap_external>` |

##### `SourceLoader.source_to_code` (`<frozen importlib._bootstrap_external>`)

|      % |   Time | Samples | Caller                  | Location                                 |
| -----: | -----: | ------: | ----------------------- | ---------------------------------------- |
| 100.0% | 10.0ms |      10 | `SourceLoader.get_code` | `<frozen importlib._bootstrap_external>` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|      % |   Time | Samples | Caller                  | Location                                 |
| -----: | -----: | ------: | ----------------------- | ---------------------------------------- |
| 100.0% | 10.0ms |      10 | `SourceLoader.get_code` | `<frozen importlib._bootstrap_external>` |

##### `_process_class` (`/usr/local/lib/python3.15/dataclasses.py`)

|      % |  Time | Samples | Caller                    | Location                                   |
| -----: | ----: | ------: | ------------------------- | ------------------------------------------ |
| 100.0% | 7.0ms |       7 | `dataclass.<locals>.wrap` | `/usr/local/lib/python3.15/dataclasses.py` |

##### `dataclass.<locals>.wrap` (`/usr/local/lib/python3.15/dataclasses.py`)

|     % |  Time | Samples | Caller      | Location                                                                   |
| ----: | ----: | ------: | ----------- | -------------------------------------------------------------------------- |
| 42.9% | 3.0ms |       3 | `dataclass` | `/usr/local/lib/python3.15/dataclasses.py`                                 |
| 28.6% | 2.0ms |       2 | `<module>`  | `/venv/lib/python3.15/site-packages/black/handle_ipynb_magics.py`          |
| 14.3% | 1.0ms |       1 | `<module>`  | `/venv/lib/python3.15/site-packages/pathspec/_backends/hyperscan/_base.py` |
| 14.3% | 1.0ms |       1 | `<module>`  | `/venv/lib/python3.15/site-packages/pathspec/pattern.py`                   |

##### `_FuncBuilder.add_fns_to_class` (`/usr/local/lib/python3.15/dataclasses.py`)

|      % |  Time | Samples | Caller           | Location                                   |
| -----: | ----: | ------: | ---------------- | ------------------------------------------ |
| 100.0% | 5.0ms |       5 | `_process_class` | `/usr/local/lib/python3.15/dataclasses.py` |

##### `_compile` (`/usr/local/lib/python3.15/re/__init__.py`)

|      % |  Time | Samples | Caller    | Location                                   |
| -----: | ----: | ------: | --------- | ------------------------------------------ |
| 100.0% | 5.0ms |       5 | `compile` | `/usr/local/lib/python3.15/re/__init__.py` |

##### `compile` (`/usr/local/lib/python3.15/re/__init__.py`)

|     % |  Time | Samples | Caller        | Location                                                        |
| ----: | ----: | ------: | ------------- | --------------------------------------------------------------- |
| 20.0% | 1.0ms |       1 | `<module>`    | `/usr/local/lib/python3.15/traceback.py`                        |
| 20.0% | 1.0ms |       1 | `<module>`    | `/venv/lib/python3.15/site-packages/black/strings.py`           |
| 20.0% | 1.0ms |       1 | `<module>`    | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py` |
| 20.0% | 1.0ms |       1 | `Specifier`   | `/venv/lib/python3.15/site-packages/packaging/specifiers.py`    |
| 20.0% | 1.0ms |       1 | `TextWrapper` | `/usr/local/lib/python3.15/textwrap.py`                         |

##### `compile` (`/usr/local/lib/python3.15/re/_compiler.py`)

|      % |  Time | Samples | Caller     | Location                                   |
| -----: | ----: | ------: | ---------- | ------------------------------------------ |
| 100.0% | 5.0ms |       5 | `_compile` | `/usr/local/lib/python3.15/re/__init__.py` |

#### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise.

##### `_run_code` (`<frozen runpy>`)

|      % |  Time | Samples | Callee       | Location                                               |
| -----: | ----: | ------: | ------------ | ------------------------------------------------------ |
| 100.0% | 1.34s |   1,340 | `run_module` | `<frozen runpy>`                                       |
|  95.9% | 1.29s |   1,285 | `<module>`   | `/venv/lib/python3.15/site-packages/black/__main__.py` |

##### `_run_module_as_main` (`<frozen runpy>`)

|      % |  Time | Samples | Callee      | Location         |
| -----: | ----: | ------: | ----------- | ---------------- |
| 100.0% | 1.34s |   1,340 | `_run_code` | `<frozen runpy>` |

##### `run_module` (`<frozen runpy>`)

|     % |   Time | Samples | Callee                | Location         |
| ----: | -----: | ------: | --------------------- | ---------------- |
| 96.0% |  1.29s |   1,286 | `_run_module_code`    | `<frozen runpy>` |
|  4.0% | 54.0ms |      54 | `_get_module_details` | `<frozen runpy>` |

##### `_run_module_code` (`<frozen runpy>`)

|     % |  Time | Samples | Callee      | Location         |
| ----: | ----: | ------: | ----------- | ---------------- |
| 99.9% | 1.29s |   1,285 | `_run_code` | `<frozen runpy>` |

##### `<module>` (`/venv/lib/python3.15/site-packages/black/__main__.py`)

|      % |  Time | Samples | Callee         | Location                                               |
| -----: | ----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% | 1.29s |   1,285 | `patched_main` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Command.__call__` (`/venv/lib/python3.15/site-packages/click/core.py`)

|      % |  Time | Samples | Callee         | Location                                           |
| -----: | ----: | ------: | -------------- | -------------------------------------------------- |
| 100.0% | 1.29s |   1,285 | `Command.main` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `Command.invoke` (`/venv/lib/python3.15/site-packages/click/core.py`)

|      % |  Time | Samples | Callee           | Location                                           |
| -----: | ----: | ------: | ---------------- | -------------------------------------------------- |
| 100.0% | 1.29s |   1,285 | `Context.invoke` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `Command.main` (`/venv/lib/python3.15/site-packages/click/core.py`)

|      % |  Time | Samples | Callee           | Location                                           |
| -----: | ----: | ------: | ---------------- | -------------------------------------------------- |
| 100.0% | 1.29s |   1,285 | `Command.invoke` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `Context.invoke` (`/venv/lib/python3.15/site-packages/click/core.py`)

|      % |  Time | Samples | Callee                           | Location                                                 |
| -----: | ----: | ------: | -------------------------------- | -------------------------------------------------------- |
| 100.0% | 1.29s |   1,285 | `pass_context.<locals>.new_func` | `/venv/lib/python3.15/site-packages/click/decorators.py` |

##### `format_file_in_place` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |  Time | Samples | Callee                 | Location                                               |
| ----: | ----: | ------: | ---------------------- | ------------------------------------------------------ |
| 99.9% | 1.28s |   1,284 | `format_file_contents` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `main` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |  Time | Samples | Callee         | Location                                               |
| -----: | ----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% | 1.29s |   1,285 | `reformat_one` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `pass_context.<locals>.new_func` (`/venv/lib/python3.15/site-packages/click/decorators.py`)

|      % |  Time | Samples | Callee | Location                                               |
| -----: | ----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% | 1.29s |   1,285 | `main` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `patched_main` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |  Time | Samples | Callee             | Location                                           |
| -----: | ----: | ------: | ------------------ | -------------------------------------------------- |
| 100.0% | 1.29s |   1,285 | `Command.__call__` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `reformat_one` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |  Time | Samples | Callee                 | Location                                               |
| -----: | ----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% | 1.29s |   1,285 | `format_file_in_place` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `format_file_contents` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |    Time | Samples | Callee                            | Location                                               |
| ----: | ------: | ------: | --------------------------------- | ------------------------------------------------------ |
| 50.8% | 652.0ms |     652 | `format_str`                      | `/venv/lib/python3.15/site-packages/black/__init__.py` |
| 49.2% | 632.0ms |     632 | `check_stability_and_equivalence` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `_format_str_once` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |    Time | Samples | Callee                               | Location                                               |
| ----: | ------: | ------: | ------------------------------------ | ------------------------------------------------------ |
| 62.0% | 731.0ms |     731 | `lib2to3_parse`                      | `/venv/lib/python3.15/site-packages/black/parsing.py`  |
| 20.4% | 241.0ms |     241 | `Visitor.visit`                      | `/venv/lib/python3.15/site-packages/black/nodes.py`    |
|  8.8% | 104.0ms |     104 | `detect_target_versions`             | `/venv/lib/python3.15/site-packages/black/__init__.py` |
|  4.3% |  51.0ms |      51 | `transform_line`                     | `/venv/lib/python3.15/site-packages/black/linegen.py`  |
|  1.3% |  15.0ms |      15 | `EmptyLineTracker.maybe_empty_lines` | `/venv/lib/python3.15/site-packages/black/lines.py`    |

##### `Driver.parse_string` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

|     % |    Time | Samples | Callee                | Location                                                      |
| ----: | ------: | ------: | --------------------- | ------------------------------------------------------------- |
| 99.9% | 730.0ms |     730 | `Driver.parse_tokens` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `lib2to3_parse` (`/venv/lib/python3.15/site-packages/black/parsing.py`)

|      % |    Time | Samples | Callee                | Location                                                      |
| -----: | ------: | ------: | --------------------- | ------------------------------------------------------------- |
| 100.0% | 731.0ms |     731 | `Driver.parse_string` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `Driver.parse_tokens` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

|     % |    Time | Samples | Callee                | Location                                                      |
| ----: | ------: | ------: | --------------------- | ------------------------------------------------------------- |
| 87.5% | 639.0ms |     639 | `Parser.addtoken`     | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`  |
|  3.6% |  26.0ms |      26 | `TokenProxy.__next__` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
|  0.5% |   4.0ms |       4 | `Logger.debug`        | `/usr/local/lib/python3.15/logging/__init__.py`               |
|  0.4% |   3.0ms |       3 | `(garbage collector)` | `<unknown>`                                                   |
|  0.3% |   2.0ms |       2 | `Parser._addtoken`    | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`  |

##### `format_str` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |    Time | Samples | Callee             | Location                                               |
| ----: | ------: | ------: | ------------------ | ------------------------------------------------------ |
| 99.1% | 646.0ms |     646 | `_format_str_once` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Parser.addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |    Time | Samples | Callee             | Location                                                        |
| ----: | ------: | ------: | ------------------ | --------------------------------------------------------------- |
| 95.5% | 610.0ms |     610 | `Parser._addtoken` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  1.9% |  12.0ms |      12 | `generate_tokens`  | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py` |
|  0.6% |   4.0ms |       4 | `Parser.classify`  | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |

##### `check_stability_and_equivalence` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |    Time | Samples | Callee              | Location                                               |
| ----: | ------: | ------: | ------------------- | ------------------------------------------------------ |
| 84.7% | 535.0ms |     535 | `assert_stable`     | `/venv/lib/python3.15/site-packages/black/__init__.py` |
| 14.4% |  91.0ms |      91 | `assert_equivalent` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Parser._addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |    Time | Samples | Callee                | Location                                                     |
| ----: | ------: | ------: | --------------------- | ------------------------------------------------------------ |
| 57.4% | 355.0ms |     355 | `Parser.shift`        | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py` |
|  5.7% |  35.0ms |      35 | `Parser.pop`          | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py` |
|  2.6% |  16.0ms |      16 | `(garbage collector)` | `<unknown>`                                                  |
|  1.8% |  11.0ms |      11 | `Parser.push`         | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py` |

##### `assert_stable` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |    Time | Samples | Callee             | Location                                               |
| ----: | ------: | ------: | ------------------ | ------------------------------------------------------ |
| 99.6% | 533.0ms |     533 | `_format_str_once` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `_get_module_details` (`<frozen runpy>`)

|     % |   Time | Samples | Callee                | Location                        |
| ----: | -----: | ------: | --------------------- | ------------------------------- |
| 50.0% | 54.0ms |      54 | `_find_and_load`      | `<frozen importlib._bootstrap>` |
| 50.0% | 54.0ms |      54 | `_get_module_details` | `<frozen runpy>`                |

##### `_LoaderBasics.exec_module` (`<frozen importlib._bootstrap_external>`)

|      % |    Time | Samples | Callee                      | Location                                 |
| -----: | ------: | ------: | --------------------------- | ---------------------------------------- |
| 205.3% | 156.0ms |     156 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`          |
|  30.3% |  23.0ms |      23 | `SourceLoader.get_code`     | `<frozen importlib._bootstrap_external>` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|      % |    Time | Samples | Callee                               | Location                        |
| -----: | ------: | ------: | ------------------------------------ | ------------------------------- |
| 330.9% | 182.0ms |     182 | `_find_and_load_unlocked`            | `<frozen importlib._bootstrap>` |
|   1.8% |   1.0ms |       1 | `_HierarchicalLockManager.__enter__` | `<frozen importlib._bootstrap>` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % |    Time | Samples | Callee                            | Location                                 |
| -----: | ------: | ------: | --------------------------------- | ---------------------------------------- |
| 325.5% | 179.0ms |     179 | `_LoaderBasics.exec_module`       | `<frozen importlib._bootstrap_external>` |
|   3.6% |   2.0ms |       2 | `ExtensionFileLoader.exec_module` | `<frozen importlib._bootstrap_external>` |
|   1.8% |   1.0ms |       1 | `module_from_spec`                | `<frozen importlib._bootstrap>`          |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|      % |   Time | Samples | Callee           | Location                                               |
| -----: | -----: | ------: | ---------------- | ------------------------------------------------------ |
| 100.0% | 54.0ms |      54 | `<module>`       | `/venv/lib/python3.15/site-packages/black/__init__.py` |
|  29.6% | 16.0ms |      16 | `<module>`       | `/venv/lib/python3.15/site-packages/black/comments.py` |
|  27.8% | 15.0ms |      15 | `<module>`       | `/venv/lib/python3.15/site-packages/black/nodes.py`    |
|  20.4% | 11.0ms |      11 | `<module>`       | `/venv/lib/python3.15/site-packages/black/ranges.py`   |
|  13.0% |  7.0ms |       7 | `_find_and_load` | `<frozen importlib._bootstrap>`                        |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % |    Time | Samples | Callee           | Location                        |
| -----: | ------: | ------: | ---------------- | ------------------------------- |
| 337.0% | 182.0ms |     182 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `SourceLoader.get_code` (`<frozen importlib._bootstrap_external>`)

|     % |   Time | Samples | Callee                             | Location                                 |
| ----: | -----: | ------: | ---------------------------------- | ---------------------------------------- |
| 45.5% | 10.0ms |      10 | `SourceLoader.source_to_code`      | `<frozen importlib._bootstrap_external>` |
| 45.5% | 10.0ms |      10 | `_compile_bytecode`                | `<frozen importlib._bootstrap_external>` |
|  4.5% |  1.0ms |       1 | `FileLoader.get_data`              | `<frozen importlib._bootstrap_external>` |
|  4.5% |  1.0ms |       1 | `SourceFileLoader._cache_bytecode` | `<frozen importlib._bootstrap_external>` |
|  4.5% |  1.0ms |       1 | `_find_and_load`                   | `<frozen importlib._bootstrap>`          |

##### `SourceLoader.source_to_code` (`<frozen importlib._bootstrap_external>`)

|      % |   Time | Samples | Callee                      | Location                        |
| -----: | -----: | ------: | --------------------------- | ------------------------------- |
| 100.0% | 10.0ms |      10 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|     % |  Time | Samples | Callee                | Location    |
| ----: | ----: | ------: | --------------------- | ----------- |
| 30.0% | 3.0ms |       3 | `(garbage collector)` | `<unknown>` |

##### `_process_class` (`/usr/local/lib/python3.15/dataclasses.py`)

|     % |  Time | Samples | Callee                          | Location                                   |
| ----: | ----: | ------: | ------------------------------- | ------------------------------------------ |
| 71.4% | 5.0ms |       5 | `_FuncBuilder.add_fns_to_class` | `/usr/local/lib/python3.15/dataclasses.py` |
| 28.6% | 2.0ms |       2 | `_get_field`                    | `/usr/local/lib/python3.15/dataclasses.py` |

##### `dataclass.<locals>.wrap` (`/usr/local/lib/python3.15/dataclasses.py`)

|      % |  Time | Samples | Callee           | Location                                   |
| -----: | ----: | ------: | ---------------- | ------------------------------------------ |
| 100.0% | 7.0ms |       7 | `_process_class` | `/usr/local/lib/python3.15/dataclasses.py` |

##### `_compile` (`/usr/local/lib/python3.15/re/__init__.py`)

|      % |  Time | Samples | Callee    | Location                                    |
| -----: | ----: | ------: | --------- | ------------------------------------------- |
| 100.0% | 5.0ms |       5 | `compile` | `/usr/local/lib/python3.15/re/_compiler.py` |

##### `compile` (`/usr/local/lib/python3.15/re/__init__.py`)

|      % |  Time | Samples | Callee     | Location                                   |
| -----: | ----: | ------: | ---------- | ------------------------------------------ |
| 100.0% | 5.0ms |       5 | `_compile` | `/usr/local/lib/python3.15/re/__init__.py` |

##### `compile` (`/usr/local/lib/python3.15/re/_compiler.py`)

|     % |  Time | Samples | Callee  | Location                                    |
| ----: | ----: | ------: | ------- | ------------------------------------------- |
| 60.0% | 3.0ms |       3 | `parse` | `/usr/local/lib/python3.15/re/_parser.py`   |
| 20.0% | 1.0ms |       1 | `_code` | `/usr/local/lib/python3.15/re/_compiler.py` |
