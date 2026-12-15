# Sampling profile

Spent 1.18s.

| Category          |     % |    Time |
| ----------------- | ----: | ------: |
| Third-party       | 53.9% | 638.0ms |
| Garbage collector | 39.2% | 464.0ms |
| Standard library  |  6.6% |  78.0ms |
| Ours              |  0.2% |   2.0ms |
| Native            |  0.1% |   1.0ms |

The cost of recursive calls may be overcounted.

## Hottest functions

### Self time

Functions with the most time spent within the function body, excluding callees.

|     % |    Time | Function                             | Location                                                        |
| ----: | ------: | ------------------------------------ | --------------------------------------------------------------- |
| 39.2% | 464.0ms | `(garbage collector)`                | `<unknown>`                                                     |
| 13.8% | 163.0ms | `Parser._addtoken`                   | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  8.3% |  98.0ms | `get_features_used`                  | `/venv/lib/python3.15/site-packages/black/__init__.py`          |
|  4.4% |  52.0ms | `parse`                              | `/usr/local/lib/python3.15/ast.py`                              |
|  4.0% |  47.0ms | `Driver.parse_tokens`                | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`   |
|  2.3% |  27.0ms | `generate_tokens`                    | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py` |
|  1.9% |  22.0ms | `Visitor.visit`                      | `/venv/lib/python3.15/site-packages/black/nodes.py`             |
|  1.6% |  19.0ms | `Parser.shift`                       | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  1.4% |  17.0ms | `Parser.pop`                         | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  1.4% |  16.0ms | `Line.append`                        | `/venv/lib/python3.15/site-packages/black/lines.py`             |
|  1.3% |  15.0ms | `_stringify_ast`                     | `/venv/lib/python3.15/site-packages/black/parsing.py`           |
|  1.3% |  15.0ms | `convert_one_fmt_off_pair`           | `/venv/lib/python3.15/site-packages/black/comments.py`          |
|  1.1% |  13.0ms | `assert_equivalent`                  | `/venv/lib/python3.15/site-packages/black/__init__.py`          |
|  0.9% |  11.0ms | `LineGenerator.visit_default`        | `/venv/lib/python3.15/site-packages/black/linegen.py`           |
|  0.9% |  11.0ms | `BracketTracker.mark`                | `/venv/lib/python3.15/site-packages/black/brackets.py`          |
|  0.8% |  10.0ms | `_format_str_once`                   | `/venv/lib/python3.15/site-packages/black/__init__.py`          |
|  0.8% |  10.0ms | `EmptyLineTracker.maybe_empty_lines` | `/venv/lib/python3.15/site-packages/black/lines.py`             |
|  0.8% |  10.0ms | `Visitor.visit_default`              | `/venv/lib/python3.15/site-packages/black/nodes.py`             |
|  0.7% |   8.0ms | `Parser.addtoken`                    | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  0.7% |   8.0ms | `generate_comments`                  | `/venv/lib/python3.15/site-packages/black/comments.py`          |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Third-party

|     % |    Time | Function                             | Location                                                        |
| ----: | ------: | ------------------------------------ | --------------------------------------------------------------- |
| 13.8% | 163.0ms | `Parser._addtoken`                   | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  8.3% |  98.0ms | `get_features_used`                  | `/venv/lib/python3.15/site-packages/black/__init__.py`          |
|  4.0% |  47.0ms | `Driver.parse_tokens`                | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`   |
|  2.3% |  27.0ms | `generate_tokens`                    | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py` |
|  1.9% |  22.0ms | `Visitor.visit`                      | `/venv/lib/python3.15/site-packages/black/nodes.py`             |
|  1.6% |  19.0ms | `Parser.shift`                       | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  1.4% |  17.0ms | `Parser.pop`                         | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  1.4% |  16.0ms | `Line.append`                        | `/venv/lib/python3.15/site-packages/black/lines.py`             |
|  1.3% |  15.0ms | `_stringify_ast`                     | `/venv/lib/python3.15/site-packages/black/parsing.py`           |
|  1.3% |  15.0ms | `convert_one_fmt_off_pair`           | `/venv/lib/python3.15/site-packages/black/comments.py`          |
|  1.1% |  13.0ms | `assert_equivalent`                  | `/venv/lib/python3.15/site-packages/black/__init__.py`          |
|  0.9% |  11.0ms | `LineGenerator.visit_default`        | `/venv/lib/python3.15/site-packages/black/linegen.py`           |
|  0.9% |  11.0ms | `BracketTracker.mark`                | `/venv/lib/python3.15/site-packages/black/brackets.py`          |
|  0.8% |  10.0ms | `_format_str_once`                   | `/venv/lib/python3.15/site-packages/black/__init__.py`          |
|  0.8% |  10.0ms | `EmptyLineTracker.maybe_empty_lines` | `/venv/lib/python3.15/site-packages/black/lines.py`             |
|  0.8% |  10.0ms | `Visitor.visit_default`              | `/venv/lib/python3.15/site-packages/black/nodes.py`             |
|  0.7% |   8.0ms | `Parser.addtoken`                    | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  0.7% |   8.0ms | `generate_comments`                  | `/venv/lib/python3.15/site-packages/black/comments.py`          |
|  0.7% |   8.0ms | `Leaf.__str__`                       | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`         |
|  0.6% |   7.0ms | `LinesBlock.all_lines`               | `/venv/lib/python3.15/site-packages/black/lines.py`             |

##### Garbage collector

|     % |    Time | Function              | Location    |
| ----: | ------: | --------------------- | ----------- |
| 39.2% | 464.0ms | `(garbage collector)` | `<unknown>` |

##### Standard library

|    % |   Time | Function                                | Location                                            |
| ---: | -----: | --------------------------------------- | --------------------------------------------------- |
| 4.4% | 52.0ms | `parse`                                 | `/usr/local/lib/python3.15/ast.py`                  |
| 0.6% |  7.0ms | `_compile_bytecode`                     | `<frozen importlib._bootstrap_external>`            |
| 0.3% |  4.0ms | `_FuncBuilder.add_fns_to_class`         | `/usr/local/lib/python3.15/dataclasses.py`          |
| 0.3% |  3.0ms | `_call_with_frames_removed`             | `<frozen importlib._bootstrap>`                     |
| 0.2% |  2.0ms | `_parse`                                | `/usr/local/lib/python3.15/re/_parser.py`           |
| 0.1% |  1.0ms | `Tokenizer.__next`                      | `/usr/local/lib/python3.15/re/_parser.py`           |
| 0.1% |  1.0ms | `SourceLoader.get_code`                 | `<frozen importlib._bootstrap_external>`            |
| 0.1% |  1.0ms | `_generic_init_subclass`                | `/usr/local/lib/python3.15/typing.py`               |
| 0.1% |  1.0ms | `ABCMeta.__new__`                       | `<frozen abc>`                                      |
| 0.1% |  1.0ms | `_get_field`                            | `/usr/local/lib/python3.15/dataclasses.py`          |
| 0.1% |  1.0ms | `_process_class`                        | `/usr/local/lib/python3.15/dataclasses.py`          |
| 0.1% |  1.0ms | `_make_relax_case.<locals>._relax_case` | `<frozen importlib._bootstrap_external>`            |
| 0.1% |  1.0ms | `namedtuple`                            | `/usr/local/lib/python3.15/collections/__init__.py` |
| 0.1% |  1.0ms | `Logger.debug`                          | `/usr/local/lib/python3.15/logging/__init__.py`     |
| 0.1% |  1.0ms | `replace`                               | `/usr/local/lib/python3.15/dataclasses.py`          |

#### Lines

Lines with the largest contribution to each function's self time.

##### `Parser._addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |   Time | Location                                                         |
| ----: | -----: | ---------------------------------------------------------------- |
| 23.3% | 38.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:328` |
| 14.7% | 24.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:311` |
| 10.4% | 17.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:305` |
|  7.4% | 12.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:298` |
|  6.1% | 10.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:326` |

##### `get_features_used` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |   Time | Location                                                    |
| ----: | -----: | ----------------------------------------------------------- |
| 25.5% | 25.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1335` |
| 10.2% | 10.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1436` |
|  9.2% |  9.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1440` |
|  7.1% |  7.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1367` |
|  7.1% |  7.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1424` |

##### `parse` (`/usr/local/lib/python3.15/ast.py`)

|      % |   Time | Location                              |
| -----: | -----: | ------------------------------------- |
| 100.0% | 52.0ms | `/usr/local/lib/python3.15/ast.py:46` |

##### `Driver.parse_tokens` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

|     % |   Time | Location                                                          |
| ----: | -----: | ----------------------------------------------------------------- |
| 61.7% | 29.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:162` |
| 23.4% | 11.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:128` |
|  8.5% |  4.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:172` |
|  4.3% |  2.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:167` |
|  2.1% |  1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:149` |

##### `generate_tokens` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py`)

|     % |   Time | Location                                                            |
| ----: | -----: | ------------------------------------------------------------------- |
| 48.1% | 13.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py:875` |
| 25.9% |  7.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py:624` |
|  3.7% |  1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py:634` |
|  3.7% |  1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py:630` |
|  3.7% |  1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py:962` |

##### `Visitor.visit` (`/venv/lib/python3.15/site-packages/black/nodes.py`)

|     % |   Time | Location                                                |
| ----: | -----: | ------------------------------------------------------- |
| 54.5% | 12.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:185` |
| 31.8% |  7.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:183` |
|  9.1% |  2.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:163` |
|  4.5% |  1.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:181` |

##### `Parser.shift` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |   Time | Location                                                         |
| ----: | -----: | ---------------------------------------------------------------- |
| 84.2% | 16.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:381` |
| 10.5% |  2.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:383` |
|  5.3% |  1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:384` |

##### `Parser.pop` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |   Time | Location                                                         |
| ----: | -----: | ---------------------------------------------------------------- |
| 58.8% | 10.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:404` |
| 17.6% |  3.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:408` |
| 11.8% |  2.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:403` |
|  5.9% |  1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:398` |
|  5.9% |  1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:407` |

##### `Line.append` (`/venv/lib/python3.15/site-packages/black/lines.py`)

|     % |  Time | Location                                                |
| ----: | ----: | ------------------------------------------------------- |
| 50.0% | 8.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:89`  |
| 25.0% | 4.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:95`  |
|  6.2% | 1.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:102` |
|  6.2% | 1.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:86`  |
|  6.2% | 1.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:96`  |

##### `_stringify_ast` (`/venv/lib/python3.15/site-packages/black/parsing.py`)

|     % |  Time | Location                                                  |
| ----: | ----: | --------------------------------------------------------- |
| 40.0% | 6.0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:217` |
| 40.0% | 6.0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:214` |
|  6.7% | 1.0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:197` |
|  6.7% | 1.0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:174` |
|  6.7% | 1.0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:233` |

##### `convert_one_fmt_off_pair` (`/venv/lib/python3.15/site-packages/black/comments.py`)

|     % |  Time | Location                                                   |
| ----: | ----: | ---------------------------------------------------------- |
| 60.0% | 9.0ms | `/venv/lib/python3.15/site-packages/black/comments.py:184` |
| 40.0% | 6.0ms | `/venv/lib/python3.15/site-packages/black/comments.py:186` |

##### `assert_equivalent` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |  Time | Location                                                    |
| ----: | ----: | ----------------------------------------------------------- |
| 53.8% | 7.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1546` |
| 46.2% | 6.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1547` |

##### `LineGenerator.visit_default` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|     % |  Time | Location                                                  |
| ----: | ----: | --------------------------------------------------------- |
| 54.5% | 6.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:158` |
| 18.2% | 2.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:157` |
|  9.1% | 1.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:138` |
|  9.1% | 1.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:134` |
|  9.1% | 1.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:137` |

##### `BracketTracker.mark` (`/venv/lib/python3.15/site-packages/black/brackets.py`)

|     % |  Time | Location                                                   |
| ----: | ----: | ---------------------------------------------------------- |
| 36.4% | 4.0ms | `/venv/lib/python3.15/site-packages/black/brackets.py:112` |
| 18.2% | 2.0ms | `/venv/lib/python3.15/site-packages/black/brackets.py:114` |
|  9.1% | 1.0ms | `/venv/lib/python3.15/site-packages/black/brackets.py:115` |
|  9.1% | 1.0ms | `/venv/lib/python3.15/site-packages/black/brackets.py:127` |
|  9.1% | 1.0ms | `/venv/lib/python3.15/site-packages/black/brackets.py:101` |

##### `_format_str_once` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |  Time | Location                                                    |
| ----: | ----: | ----------------------------------------------------------- |
| 70.0% | 7.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1268` |
| 20.0% | 2.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1271` |
| 10.0% | 1.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1287` |

##### `EmptyLineTracker.maybe_empty_lines` (`/venv/lib/python3.15/site-packages/black/lines.py`)

|     % |  Time | Location                                                |
| ----: | ----: | ------------------------------------------------------- |
| 30.0% | 3.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:584` |
| 30.0% | 3.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:571` |
| 20.0% | 2.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:603` |
| 10.0% | 1.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:587` |
| 10.0% | 1.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:577` |

##### `Visitor.visit_default` (`/venv/lib/python3.15/site-packages/black/nodes.py`)

|      % |   Time | Location                                                |
| -----: | -----: | ------------------------------------------------------- |
| 100.0% | 10.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:191` |

##### `Parser.addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |  Time | Location                                                         |
| ----: | ----: | ---------------------------------------------------------------- |
| 87.5% | 7.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:252` |
| 12.5% | 1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:245` |

##### `generate_comments` (`/venv/lib/python3.15/site-packages/black/comments.py`)

|     % |  Time | Location                                                  |
| ----: | ----: | --------------------------------------------------------- |
| 75.0% | 6.0ms | `/venv/lib/python3.15/site-packages/black/comments.py:76` |
| 25.0% | 2.0ms | `/venv/lib/python3.15/site-packages/black/comments.py:72` |

##### `Leaf.__str__` (`/venv/lib/python3.15/site-packages/blib2to3/pytree.py`)

|      % |  Time | Location                                                    |
| -----: | ----: | ----------------------------------------------------------- |
| 100.0% | 8.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py:440` |

##### `LinesBlock.all_lines` (`/venv/lib/python3.15/site-packages/black/lines.py`)

|     % |  Time | Location                                                |
| ----: | ----: | ------------------------------------------------------- |
| 71.4% | 5.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:539` |
| 14.3% | 1.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:540` |
| 14.3% | 1.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:541` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|      % |  Time | Location                                     |
| -----: | ----: | -------------------------------------------- |
| 100.0% | 7.0ms | `<frozen importlib._bootstrap_external>:500` |

##### `_FuncBuilder.add_fns_to_class` (`/usr/local/lib/python3.15/dataclasses.py`)

|      % |  Time | Location                                       |
| -----: | ----: | ---------------------------------------------- |
| 100.0% | 4.0ms | `/usr/local/lib/python3.15/dataclasses.py:499` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|      % |  Time | Location                            |
| -----: | ----: | ----------------------------------- |
| 100.0% | 3.0ms | `<frozen importlib._bootstrap>:549` |

##### `_parse` (`/usr/local/lib/python3.15/re/_parser.py`)

|     % |  Time | Location                                      |
| ----: | ----: | --------------------------------------------- |
| 50.0% | 1.0ms | `/usr/local/lib/python3.15/re/_parser.py:855` |
| 50.0% | 1.0ms | `/usr/local/lib/python3.15/re/_parser.py:700` |

##### `Tokenizer.__next` (`/usr/local/lib/python3.15/re/_parser.py`)

|      % |  Time | Location                                      |
| -----: | ----: | --------------------------------------------- |
| 100.0% | 1.0ms | `/usr/local/lib/python3.15/re/_parser.py:254` |

##### `SourceLoader.get_code` (`<frozen importlib._bootstrap_external>`)

|      % |  Time | Location                                     |
| -----: | ----: | -------------------------------------------- |
| 100.0% | 1.0ms | `<frozen importlib._bootstrap_external>:872` |

##### `_generic_init_subclass` (`/usr/local/lib/python3.15/typing.py`)

|      % |  Time | Location                                   |
| -----: | ----: | ------------------------------------------ |
| 100.0% | 1.0ms | `/usr/local/lib/python3.15/typing.py:1230` |

##### `ABCMeta.__new__` (`<frozen abc>`)

|      % |  Time | Location           |
| -----: | ----: | ------------------ |
| 100.0% | 1.0ms | `<frozen abc>:106` |

##### `_get_field` (`/usr/local/lib/python3.15/dataclasses.py`)

|      % |  Time | Location                                       |
| -----: | ----: | ---------------------------------------------- |
| 100.0% | 1.0ms | `/usr/local/lib/python3.15/dataclasses.py:862` |

##### `_process_class` (`/usr/local/lib/python3.15/dataclasses.py`)

|      % |  Time | Location                                        |
| -----: | ----: | ----------------------------------------------- |
| 100.0% | 1.0ms | `/usr/local/lib/python3.15/dataclasses.py:1223` |

##### `_make_relax_case.<locals>._relax_case` (`<frozen importlib._bootstrap_external>`)

|      % |  Time | Location                                    |
| -----: | ----: | ------------------------------------------- |
| 100.0% | 1.0ms | `<frozen importlib._bootstrap_external>:71` |

##### `namedtuple` (`/usr/local/lib/python3.15/collections/__init__.py`)

|      % |  Time | Location                                                |
| -----: | ----: | ------------------------------------------------------- |
| 100.0% | 1.0ms | `/usr/local/lib/python3.15/collections/__init__.py:493` |

##### `Logger.debug` (`/usr/local/lib/python3.15/logging/__init__.py`)

|      % |  Time | Location                                             |
| -----: | ----: | ---------------------------------------------------- |
| 100.0% | 1.0ms | `/usr/local/lib/python3.15/logging/__init__.py:1510` |

##### `replace` (`/usr/local/lib/python3.15/dataclasses.py`)

|      % |  Time | Location                                        |
| -----: | ----: | ----------------------------------------------- |
| 100.0% | 1.0ms | `/usr/local/lib/python3.15/dataclasses.py:1788` |

### Total time

Functions with the most time spent within the function and its callees.

|      % |    Time | Function                         | Location                                                      |
| -----: | ------: | -------------------------------- | ------------------------------------------------------------- |
| 100.0% |   1.18s | `(native)`                       | `<unknown>`                                                   |
| 100.0% |   1.18s | `run_module`                     | `<frozen runpy>`                                              |
| 100.0% |   1.18s | `_run_code`                      | `<frozen runpy>`                                              |
| 100.0% |   1.18s | `_run_module_as_main`            | `<frozen runpy>`                                              |
|  97.7% |   1.16s | `format_file_in_place`           | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
|  97.7% |   1.16s | `reformat_one`                   | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
|  97.7% |   1.16s | `main`                           | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
|  97.7% |   1.16s | `pass_context.<locals>.new_func` | `/venv/lib/python3.15/site-packages/click/decorators.py`      |
|  97.7% |   1.16s | `Context.invoke`                 | `/venv/lib/python3.15/site-packages/click/core.py`            |
|  97.7% |   1.16s | `Command.invoke`                 | `/venv/lib/python3.15/site-packages/click/core.py`            |
|  97.7% |   1.16s | `Command.main`                   | `/venv/lib/python3.15/site-packages/click/core.py`            |
|  97.7% |   1.16s | `Command.__call__`               | `/venv/lib/python3.15/site-packages/click/core.py`            |
|  97.7% |   1.16s | `patched_main`                   | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
|  97.7% |   1.16s | `<module>`                       | `/venv/lib/python3.15/site-packages/black/__main__.py`        |
|  97.7% |   1.16s | `_run_module_code`               | `<frozen runpy>`                                              |
|  97.6% |   1.16s | `format_file_contents`           | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
|  88.8% |   1.05s | `_format_str_once`               | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
|  52.3% | 619.0ms | `Driver.parse_tokens`            | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
|  52.3% | 619.0ms | `Driver.parse_string`            | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
|  52.3% | 619.0ms | `lib2to3_parse`                  | `/venv/lib/python3.15/site-packages/black/parsing.py`         |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Third-party

|     % |    Time | Function                          | Location                                                      |
| ----: | ------: | --------------------------------- | ------------------------------------------------------------- |
| 97.7% |   1.16s | `format_file_in_place`            | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 97.7% |   1.16s | `reformat_one`                    | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 97.7% |   1.16s | `main`                            | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 97.7% |   1.16s | `pass_context.<locals>.new_func`  | `/venv/lib/python3.15/site-packages/click/decorators.py`      |
| 97.7% |   1.16s | `Context.invoke`                  | `/venv/lib/python3.15/site-packages/click/core.py`            |
| 97.7% |   1.16s | `Command.invoke`                  | `/venv/lib/python3.15/site-packages/click/core.py`            |
| 97.7% |   1.16s | `Command.main`                    | `/venv/lib/python3.15/site-packages/click/core.py`            |
| 97.7% |   1.16s | `Command.__call__`                | `/venv/lib/python3.15/site-packages/click/core.py`            |
| 97.7% |   1.16s | `patched_main`                    | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 97.7% |   1.16s | `<module>`                        | `/venv/lib/python3.15/site-packages/black/__main__.py`        |
| 97.6% |   1.16s | `format_file_contents`            | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 88.8% |   1.05s | `_format_str_once`                | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 52.3% | 619.0ms | `Driver.parse_tokens`             | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
| 52.3% | 619.0ms | `Driver.parse_string`             | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
| 52.3% | 619.0ms | `lib2to3_parse`                   | `/venv/lib/python3.15/site-packages/black/parsing.py`         |
| 51.7% | 612.0ms | `check_stability_and_equivalence` | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 45.9% | 543.0ms | `format_str`                      | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| 44.6% | 528.0ms | `Parser.addtoken`                 | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`  |
| 43.6% | 516.0ms | `Visitor.visit`                   | `/venv/lib/python3.15/site-packages/black/nodes.py`           |
| 43.5% | 515.0ms | `Parser._addtoken`                | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`  |

##### Garbage collector

|     % |    Time | Function              | Location    |
| ----: | ------: | --------------------- | ----------- |
| 39.3% | 465.0ms | `(garbage collector)` | `<unknown>` |

##### Standard library

|      % |   Time | Function                        | Location                                    |
| -----: | -----: | ------------------------------- | ------------------------------------------- |
| 100.0% |  1.18s | `run_module`                    | `<frozen runpy>`                            |
| 100.0% |  1.18s | `_run_code`                     | `<frozen runpy>`                            |
| 100.0% |  1.18s | `_run_module_as_main`           | `<frozen runpy>`                            |
|  97.7% |  1.16s | `_run_module_code`              | `<frozen runpy>`                            |
|   4.6% | 54.0ms | `_get_module_details`           | `<frozen runpy>`                            |
|   4.4% | 52.0ms | `parse`                         | `/usr/local/lib/python3.15/ast.py`          |
|   3.0% | 35.0ms | `_LoaderBasics.exec_module`     | `<frozen importlib._bootstrap_external>`    |
|   2.5% | 29.0ms | `_find_and_load_unlocked`       | `<frozen importlib._bootstrap>`             |
|   2.5% | 29.0ms | `_load_unlocked`                | `<frozen importlib._bootstrap>`             |
|   2.4% | 28.0ms | `_find_and_load`                | `<frozen importlib._bootstrap>`             |
|   2.3% | 27.0ms | `_call_with_frames_removed`     | `<frozen importlib._bootstrap>`             |
|   0.7% |  8.0ms | `SourceLoader.get_code`         | `<frozen importlib._bootstrap_external>`    |
|   0.7% |  8.0ms | `catch_warnings.__exit__`       | `/usr/local/lib/python3.15/_py_warnings.py` |
|   0.6% |  7.0ms | `_handle_fromlist`              | `<frozen importlib._bootstrap>`             |
|   0.6% |  7.0ms | `_compile_bytecode`             | `<frozen importlib._bootstrap_external>`    |
|   0.5% |  6.0ms | `_process_class`                | `/usr/local/lib/python3.15/dataclasses.py`  |
|   0.5% |  6.0ms | `dataclass.<locals>.wrap`       | `/usr/local/lib/python3.15/dataclasses.py`  |
|   0.4% |  5.0ms | `_parse`                        | `/usr/local/lib/python3.15/re/_parser.py`   |
|   0.3% |  4.0ms | `_FuncBuilder.add_fns_to_class` | `/usr/local/lib/python3.15/dataclasses.py`  |
|   0.3% |  3.0ms | `_parse_sub`                    | `/usr/local/lib/python3.15/re/_parser.py`   |

#### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise.

##### `(native)` (`<unknown>`)

|      % |    Time | Samples | Caller                      | Location                                               |
| -----: | ------: | ------: | --------------------------- | ------------------------------------------------------ |
| 197.7% |   2.34s |   2,339 | `_run_code`                 | `<frozen runpy>`                                       |
|  97.7% |   1.16s |   1,156 | `Command.invoke`            | `/venv/lib/python3.15/site-packages/click/core.py`     |
|  97.7% |   1.16s |   1,156 | `Command.__call__`          | `/venv/lib/python3.15/site-packages/click/core.py`     |
|  97.7% |   1.16s |   1,156 | `patched_main`              | `/venv/lib/python3.15/site-packages/black/__init__.py` |
|   9.2% | 109.0ms |     109 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`                        |

##### `run_module` (`<frozen runpy>`)

|      % |  Time | Samples | Caller     | Location    |
| -----: | ----: | ------: | ---------- | ----------- |
| 100.0% | 1.18s |   1,183 | `(native)` | `<unknown>` |

##### `_run_code` (`<frozen runpy>`)

|      % |  Time | Samples | Caller                | Location         |
| -----: | ----: | ------: | --------------------- | ---------------- |
| 100.0% | 1.18s |   1,183 | `_run_module_as_main` | `<frozen runpy>` |
|  97.7% | 1.16s |   1,156 | `_run_module_code`    | `<frozen runpy>` |

##### `_run_module_as_main` (`<frozen runpy>`)

|      % |  Time | Samples | Caller     | Location    |
| -----: | ----: | ------: | ---------- | ----------- |
| 100.0% | 1.18s |   1,183 | `(native)` | `<unknown>` |

##### `format_file_in_place` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |  Time | Samples | Caller         | Location                                               |
| -----: | ----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% | 1.16s |   1,156 | `reformat_one` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `reformat_one` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |  Time | Samples | Caller | Location                                               |
| -----: | ----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% | 1.16s |   1,156 | `main` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `main` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |  Time | Samples | Caller                           | Location                                                 |
| -----: | ----: | ------: | -------------------------------- | -------------------------------------------------------- |
| 100.0% | 1.16s |   1,156 | `pass_context.<locals>.new_func` | `/venv/lib/python3.15/site-packages/click/decorators.py` |

##### `pass_context.<locals>.new_func` (`/venv/lib/python3.15/site-packages/click/decorators.py`)

|      % |  Time | Samples | Caller           | Location                                           |
| -----: | ----: | ------: | ---------------- | -------------------------------------------------- |
| 100.0% | 1.16s |   1,156 | `Context.invoke` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `Context.invoke` (`/venv/lib/python3.15/site-packages/click/core.py`)

|      % |  Time | Samples | Caller     | Location    |
| -----: | ----: | ------: | ---------- | ----------- |
| 100.0% | 1.16s |   1,156 | `(native)` | `<unknown>` |

##### `Command.invoke` (`/venv/lib/python3.15/site-packages/click/core.py`)

|      % |  Time | Samples | Caller         | Location                                           |
| -----: | ----: | ------: | -------------- | -------------------------------------------------- |
| 100.0% | 1.16s |   1,156 | `Command.main` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `Command.main` (`/venv/lib/python3.15/site-packages/click/core.py`)

|      % |  Time | Samples | Caller     | Location    |
| -----: | ----: | ------: | ---------- | ----------- |
| 100.0% | 1.16s |   1,156 | `(native)` | `<unknown>` |

##### `Command.__call__` (`/venv/lib/python3.15/site-packages/click/core.py`)

|      % |  Time | Samples | Caller     | Location    |
| -----: | ----: | ------: | ---------- | ----------- |
| 100.0% | 1.16s |   1,156 | `(native)` | `<unknown>` |

##### `patched_main` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |  Time | Samples | Caller     | Location                                               |
| -----: | ----: | ------: | ---------- | ------------------------------------------------------ |
| 100.0% | 1.16s |   1,156 | `<module>` | `/venv/lib/python3.15/site-packages/black/__main__.py` |

##### `<module>` (`/venv/lib/python3.15/site-packages/black/__main__.py`)

|      % |  Time | Samples | Caller     | Location    |
| -----: | ----: | ------: | ---------- | ----------- |
| 100.0% | 1.16s |   1,156 | `(native)` | `<unknown>` |

##### `_run_module_code` (`<frozen runpy>`)

|      % |  Time | Samples | Caller       | Location         |
| -----: | ----: | ------: | ------------ | ---------------- |
| 100.0% | 1.16s |   1,156 | `run_module` | `<frozen runpy>` |

##### `format_file_contents` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |  Time | Samples | Caller                 | Location                                               |
| -----: | ----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% | 1.16s |   1,155 | `format_file_in_place` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `_format_str_once` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |    Time | Samples | Caller          | Location                                               |
| ----: | ------: | ------: | --------------- | ------------------------------------------------------ |
| 51.2% | 538.0ms |     538 | `format_str`    | `/venv/lib/python3.15/site-packages/black/__init__.py` |
| 48.8% | 513.0ms |     513 | `assert_stable` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Driver.parse_tokens` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

|      % |    Time | Samples | Caller                | Location                                                      |
| -----: | ------: | ------: | --------------------- | ------------------------------------------------------------- |
| 100.0% | 619.0ms |     619 | `Driver.parse_string` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `Driver.parse_string` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

|      % |    Time | Samples | Caller          | Location                                              |
| -----: | ------: | ------: | --------------- | ----------------------------------------------------- |
| 100.0% | 619.0ms |     619 | `lib2to3_parse` | `/venv/lib/python3.15/site-packages/black/parsing.py` |

##### `lib2to3_parse` (`/venv/lib/python3.15/site-packages/black/parsing.py`)

|      % |    Time | Samples | Caller             | Location                                               |
| -----: | ------: | ------: | ------------------ | ------------------------------------------------------ |
| 100.0% | 619.0ms |     619 | `_format_str_once` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `check_stability_and_equivalence` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |    Time | Samples | Caller                 | Location                                               |
| -----: | ------: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% | 612.0ms |     612 | `format_file_contents` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `format_str` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |    Time | Samples | Caller                 | Location                                               |
| -----: | ------: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% | 543.0ms |     543 | `format_file_contents` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Parser.addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|      % |    Time | Samples | Caller                | Location                                                      |
| -----: | ------: | ------: | --------------------- | ------------------------------------------------------------- |
| 100.0% | 528.0ms |     528 | `Driver.parse_tokens` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `Visitor.visit` (`/venv/lib/python3.15/site-packages/black/nodes.py`)

|      % |    Time | Samples | Caller                           | Location                                               |
| -----: | ------: | ------: | -------------------------------- | ------------------------------------------------------ |
| 215.1% |   1.11s |   1,110 | `Visitor.visit_default`          | `/venv/lib/python3.15/site-packages/black/nodes.py`    |
|  82.2% | 424.0ms |     424 | `LineGenerator.visit_stmt`       | `/venv/lib/python3.15/site-packages/black/linegen.py`  |
|  43.2% | 223.0ms |     223 | `_format_str_once`               | `/venv/lib/python3.15/site-packages/black/__init__.py` |
|  41.3% | 213.0ms |     213 | `LineGenerator.visit_funcdef`    | `/venv/lib/python3.15/site-packages/black/linegen.py`  |
|   0.8% |   4.0ms |       4 | `LineGenerator.visit_decorators` | `/venv/lib/python3.15/site-packages/black/linegen.py`  |

##### `Parser._addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |    Time | Samples | Caller                | Location                                                      |
| ----: | ------: | ------: | --------------------- | ------------------------------------------------------------- |
| 98.3% | 506.0ms |     506 | `Parser.addtoken`     | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`  |
|  1.2% |   6.0ms |       6 | `TokenProxy.__next__` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
|  0.6% |   3.0ms |       3 | `(native)`            | `<unknown>`                                                   |

##### `(garbage collector)` (`<unknown>`)

|     % |    Time | Samples | Caller                            | Location                                                      |
| ----: | ------: | ------: | --------------------------------- | ------------------------------------------------------------- |
| 62.2% | 289.0ms |     289 | `Parser._addtoken`                | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`  |
| 14.8% |  69.0ms |      69 | `Visitor.visit`                   | `/venv/lib/python3.15/site-packages/black/nodes.py`           |
|  3.2% |  15.0ms |      15 | `Driver.parse_tokens`             | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
|  3.0% |  14.0ms |      14 | `LineGenerator.visit_default`     | `/venv/lib/python3.15/site-packages/black/linegen.py`         |
|  2.4% |  11.0ms |      11 | `__create_fn__.<locals>.__init__` | `<string>`                                                    |

##### `_get_module_details` (`<frozen runpy>`)

|     % |   Time | Samples | Caller                | Location         |
| ----: | -----: | ------: | --------------------- | ---------------- |
| 50.0% | 27.0ms |      27 | `_get_module_details` | `<frozen runpy>` |
| 50.0% | 27.0ms |      27 | `run_module`          | `<frozen runpy>` |

##### `parse` (`/usr/local/lib/python3.15/ast.py`)

|      % |   Time | Samples | Caller                  | Location                                              |
| -----: | -----: | ------: | ----------------------- | ----------------------------------------------------- |
| 100.0% | 52.0ms |      52 | `_parse_single_version` | `/venv/lib/python3.15/site-packages/black/parsing.py` |

##### `_LoaderBasics.exec_module` (`<frozen importlib._bootstrap_external>`)

|      % |    Time | Samples | Caller           | Location                        |
| -----: | ------: | ------: | ---------------- | ------------------------------- |
| 302.9% | 106.0ms |     106 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % |    Time | Samples | Caller           | Location                        |
| -----: | ------: | ------: | ---------------- | ------------------------------- |
| 386.2% | 112.0ms |     112 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % |    Time | Samples | Caller                    | Location                        |
| -----: | ------: | ------: | ------------------------- | ------------------------------- |
| 375.9% | 109.0ms |     109 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|      % |    Time | Samples | Caller     | Location    |
| -----: | ------: | ------: | ---------- | ----------- |
| 403.6% | 113.0ms |     113 | `(native)` | `<unknown>` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|      % |   Time | Samples | Caller                              | Location                                 |
| -----: | -----: | ------: | ----------------------------------- | ---------------------------------------- |
| 363.0% | 98.0ms |      98 | `_LoaderBasics.exec_module`         | `<frozen importlib._bootstrap_external>` |
|  37.0% | 10.0ms |      10 | `_handle_fromlist`                  | `<frozen importlib._bootstrap>`          |
|   7.4% |  2.0ms |       2 | `_find_and_load_unlocked`           | `<frozen importlib._bootstrap>`          |
|   7.4% |  2.0ms |       2 | `ExtensionFileLoader.create_module` | `<frozen importlib._bootstrap_external>` |
|   3.7% |  1.0ms |       1 | `ExtensionFileLoader.exec_module`   | `<frozen importlib._bootstrap_external>` |

##### `SourceLoader.get_code` (`<frozen importlib._bootstrap_external>`)

|      % |  Time | Samples | Caller                      | Location                                 |
| -----: | ----: | ------: | --------------------------- | ---------------------------------------- |
| 100.0% | 8.0ms |       8 | `_LoaderBasics.exec_module` | `<frozen importlib._bootstrap_external>` |

##### `catch_warnings.__exit__` (`/usr/local/lib/python3.15/_py_warnings.py`)

|      % |  Time | Samples | Caller                  | Location                                              |
| -----: | ----: | ------: | ----------------------- | ----------------------------------------------------- |
| 100.0% | 8.0ms |       8 | `_parse_single_version` | `/venv/lib/python3.15/site-packages/black/parsing.py` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>`)

|      % |   Time | Samples | Caller     | Location    |
| -----: | -----: | ------: | ---------- | ----------- |
| 142.9% | 10.0ms |      10 | `(native)` | `<unknown>` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|      % |  Time | Samples | Caller                  | Location                                 |
| -----: | ----: | ------: | ----------------------- | ---------------------------------------- |
| 100.0% | 7.0ms |       7 | `SourceLoader.get_code` | `<frozen importlib._bootstrap_external>` |

##### `_process_class` (`/usr/local/lib/python3.15/dataclasses.py`)

|      % |  Time | Samples | Caller                    | Location                                   |
| -----: | ----: | ------: | ------------------------- | ------------------------------------------ |
| 100.0% | 6.0ms |       6 | `dataclass.<locals>.wrap` | `/usr/local/lib/python3.15/dataclasses.py` |

##### `dataclass.<locals>.wrap` (`/usr/local/lib/python3.15/dataclasses.py`)

|     % |  Time | Samples | Caller     | Location                                                                   |
| ----: | ----: | ------: | ---------- | -------------------------------------------------------------------------- |
| 33.3% | 2.0ms |       2 | `<module>` | `/venv/lib/python3.15/site-packages/pathspec/_backends/hyperscan/_base.py` |
| 33.3% | 2.0ms |       2 | `<module>` | `/venv/lib/python3.15/site-packages/black/handle_ipynb_magics.py`          |
| 16.7% | 1.0ms |       1 | `<module>` | `/venv/lib/python3.15/site-packages/pathspec/util.py`                      |
| 16.7% | 1.0ms |       1 | `<module>` | `/venv/lib/python3.15/site-packages/pathspec/_backends/re2/_base.py`       |

##### `_parse` (`/usr/local/lib/python3.15/re/_parser.py`)

|      % |  Time | Samples | Caller       | Location                                  |
| -----: | ----: | ------: | ------------ | ----------------------------------------- |
| 160.0% | 8.0ms |       8 | `_parse_sub` | `/usr/local/lib/python3.15/re/_parser.py` |

##### `_FuncBuilder.add_fns_to_class` (`/usr/local/lib/python3.15/dataclasses.py`)

|      % |  Time | Samples | Caller           | Location                                   |
| -----: | ----: | ------: | ---------------- | ------------------------------------------ |
| 100.0% | 4.0ms |       4 | `_process_class` | `/usr/local/lib/python3.15/dataclasses.py` |

##### `_parse_sub` (`/usr/local/lib/python3.15/re/_parser.py`)

|      % |  Time | Samples | Caller   | Location                                  |
| -----: | ----: | ------: | -------- | ----------------------------------------- |
| 200.0% | 6.0ms |       6 | `_parse` | `/usr/local/lib/python3.15/re/_parser.py` |
| 100.0% | 3.0ms |       3 | `parse`  | `/usr/local/lib/python3.15/re/_parser.py` |

#### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise.

##### `(native)` (`<unknown>`)

|      % |  Time | Samples | Callee                | Location                                           |
| -----: | ----: | ------: | --------------------- | -------------------------------------------------- |
| 100.0% | 1.18s |   1,183 | `_run_module_as_main` | `<frozen runpy>`                                   |
| 100.0% | 1.18s |   1,183 | `run_module`          | `<frozen runpy>`                                   |
|  97.7% | 1.16s |   1,156 | `Context.invoke`      | `/venv/lib/python3.15/site-packages/click/core.py` |
|  97.7% | 1.16s |   1,156 | `Command.main`        | `/venv/lib/python3.15/site-packages/click/core.py` |
|  97.7% | 1.16s |   1,156 | `Command.__call__`    | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `run_module` (`<frozen runpy>`)

|     % |   Time | Samples | Callee                | Location         |
| ----: | -----: | ------: | --------------------- | ---------------- |
| 97.7% |  1.16s |   1,156 | `_run_module_code`    | `<frozen runpy>` |
|  2.3% | 27.0ms |      27 | `_get_module_details` | `<frozen runpy>` |

##### `_run_code` (`<frozen runpy>`)

|      % |  Time | Samples | Callee     | Location    |
| -----: | ----: | ------: | ---------- | ----------- |
| 197.7% | 2.34s |   2,339 | `(native)` | `<unknown>` |

##### `_run_module_as_main` (`<frozen runpy>`)

|      % |  Time | Samples | Callee      | Location         |
| -----: | ----: | ------: | ----------- | ---------------- |
| 100.0% | 1.18s |   1,183 | `_run_code` | `<frozen runpy>` |

##### `format_file_in_place` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |  Time | Samples | Callee                 | Location                                               |
| ----: | ----: | ------: | ---------------------- | ------------------------------------------------------ |
| 99.9% | 1.16s |   1,155 | `format_file_contents` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `reformat_one` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |  Time | Samples | Callee                 | Location                                               |
| -----: | ----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% | 1.16s |   1,156 | `format_file_in_place` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `main` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |  Time | Samples | Callee         | Location                                               |
| -----: | ----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% | 1.16s |   1,156 | `reformat_one` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `pass_context.<locals>.new_func` (`/venv/lib/python3.15/site-packages/click/decorators.py`)

|      % |  Time | Samples | Callee | Location                                               |
| -----: | ----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% | 1.16s |   1,156 | `main` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Context.invoke` (`/venv/lib/python3.15/site-packages/click/core.py`)

|      % |  Time | Samples | Callee                           | Location                                                 |
| -----: | ----: | ------: | -------------------------------- | -------------------------------------------------------- |
| 100.0% | 1.16s |   1,156 | `pass_context.<locals>.new_func` | `/venv/lib/python3.15/site-packages/click/decorators.py` |

##### `Command.invoke` (`/venv/lib/python3.15/site-packages/click/core.py`)

|      % |  Time | Samples | Callee     | Location    |
| -----: | ----: | ------: | ---------- | ----------- |
| 100.0% | 1.16s |   1,156 | `(native)` | `<unknown>` |

##### `Command.main` (`/venv/lib/python3.15/site-packages/click/core.py`)

|      % |  Time | Samples | Callee           | Location                                           |
| -----: | ----: | ------: | ---------------- | -------------------------------------------------- |
| 100.0% | 1.16s |   1,156 | `Command.invoke` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `Command.__call__` (`/venv/lib/python3.15/site-packages/click/core.py`)

|      % |  Time | Samples | Callee     | Location    |
| -----: | ----: | ------: | ---------- | ----------- |
| 100.0% | 1.16s |   1,156 | `(native)` | `<unknown>` |

##### `patched_main` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|      % |  Time | Samples | Callee     | Location    |
| -----: | ----: | ------: | ---------- | ----------- |
| 100.0% | 1.16s |   1,156 | `(native)` | `<unknown>` |

##### `<module>` (`/venv/lib/python3.15/site-packages/black/__main__.py`)

|      % |  Time | Samples | Callee         | Location                                               |
| -----: | ----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% | 1.16s |   1,156 | `patched_main` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `_run_module_code` (`<frozen runpy>`)

|      % |  Time | Samples | Callee      | Location         |
| -----: | ----: | ------: | ----------- | ---------------- |
| 100.0% | 1.16s |   1,156 | `_run_code` | `<frozen runpy>` |

##### `format_file_contents` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |    Time | Samples | Callee                            | Location                                               |
| ----: | ------: | ------: | --------------------------------- | ------------------------------------------------------ |
| 53.0% | 612.0ms |     612 | `check_stability_and_equivalence` | `/venv/lib/python3.15/site-packages/black/__init__.py` |
| 47.0% | 543.0ms |     543 | `format_str`                      | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `_format_str_once` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |    Time | Samples | Callee                               | Location                                               |
| ----: | ------: | ------: | ------------------------------------ | ------------------------------------------------------ |
| 58.9% | 619.0ms |     619 | `lib2to3_parse`                      | `/venv/lib/python3.15/site-packages/black/parsing.py`  |
| 21.2% | 223.0ms |     223 | `Visitor.visit`                      | `/venv/lib/python3.15/site-packages/black/nodes.py`    |
|  9.6% | 101.0ms |     101 | `detect_target_versions`             | `/venv/lib/python3.15/site-packages/black/__init__.py` |
|  4.3% |  45.0ms |      45 | `transform_line`                     | `/venv/lib/python3.15/site-packages/black/linegen.py`  |
|  2.0% |  21.0ms |      21 | `EmptyLineTracker.maybe_empty_lines` | `/venv/lib/python3.15/site-packages/black/lines.py`    |

##### `Driver.parse_tokens` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

|     % |    Time | Samples | Callee                | Location                                                     |
| ----: | ------: | ------: | --------------------- | ------------------------------------------------------------ |
| 85.3% | 528.0ms |     528 | `Parser.addtoken`     | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py` |
|  4.5% |  28.0ms |      28 | `(native)`            | `<unknown>`                                                  |
|  2.4% |  15.0ms |      15 | `(garbage collector)` | `<unknown>`                                                  |
|  0.2% |   1.0ms |       1 | `Logger.debug`        | `/usr/local/lib/python3.15/logging/__init__.py`              |

##### `Driver.parse_string` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

|      % |    Time | Samples | Callee                | Location                                                      |
| -----: | ------: | ------: | --------------------- | ------------------------------------------------------------- |
| 100.0% | 619.0ms |     619 | `Driver.parse_tokens` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `lib2to3_parse` (`/venv/lib/python3.15/site-packages/black/parsing.py`)

|      % |    Time | Samples | Callee                | Location                                                      |
| -----: | ------: | ------: | --------------------- | ------------------------------------------------------------- |
| 100.0% | 619.0ms |     619 | `Driver.parse_string` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `check_stability_and_equivalence` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |    Time | Samples | Callee              | Location                                               |
| ----: | ------: | ------: | ------------------- | ------------------------------------------------------ |
| 84.2% | 515.0ms |     515 | `assert_stable`     | `/venv/lib/python3.15/site-packages/black/__init__.py` |
| 14.9% |  91.0ms |      91 | `assert_equivalent` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `format_str` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|     % |    Time | Samples | Callee             | Location                                               |
| ----: | ------: | ------: | ------------------ | ------------------------------------------------------ |
| 99.1% | 538.0ms |     538 | `_format_str_once` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Parser.addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |    Time | Samples | Callee             | Location                                                     |
| ----: | ------: | ------: | ------------------ | ------------------------------------------------------------ |
| 95.8% | 506.0ms |     506 | `Parser._addtoken` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py` |
|  2.7% |  14.0ms |      14 | `(native)`         | `<unknown>`                                                  |

##### `Visitor.visit` (`/venv/lib/python3.15/site-packages/black/nodes.py`)

|      % |    Time | Samples | Callee                            | Location                                              |
| -----: | ------: | ------: | --------------------------------- | ----------------------------------------------------- |
| 106.4% | 549.0ms |     549 | `LineGenerator.visit_default`     | `/venv/lib/python3.15/site-packages/black/linegen.py` |
|  88.2% | 455.0ms |     455 | `LineGenerator.visit_suite`       | `/venv/lib/python3.15/site-packages/black/linegen.py` |
|  85.5% | 441.0ms |     441 | `LineGenerator.visit_stmt`        | `/venv/lib/python3.15/site-packages/black/linegen.py` |
|  41.3% | 213.0ms |     213 | `LineGenerator.visit_funcdef`     | `/venv/lib/python3.15/site-packages/black/linegen.py` |
|  30.2% | 156.0ms |     156 | `LineGenerator.visit_simple_stmt` | `/venv/lib/python3.15/site-packages/black/linegen.py` |

##### `Parser._addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|     % |    Time | Samples | Callee                | Location                                                     |
| ----: | ------: | ------: | --------------------- | ------------------------------------------------------------ |
| 56.1% | 289.0ms |     289 | `(garbage collector)` | `<unknown>`                                                  |
|  6.0% |  31.0ms |      31 | `Parser.shift`        | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py` |
|  5.2% |  27.0ms |      27 | `Parser.pop`          | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py` |
|  1.0% |   5.0ms |       5 | `Parser.push`         | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py` |

##### `(garbage collector)` (`<unknown>`)

|    % |  Time | Samples | Callee                | Location                                                      |
| ---: | ----: | ------: | --------------------- | ------------------------------------------------------------- |
| 0.2% | 1.0ms |       1 | `TokenProxy.__next__` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `_get_module_details` (`<frozen runpy>`)

|     % |   Time | Samples | Callee                | Location         |
| ----: | -----: | ------: | --------------------- | ---------------- |
| 50.0% | 27.0ms |      27 | `(native)`            | `<unknown>`      |
| 50.0% | 27.0ms |      27 | `_get_module_details` | `<frozen runpy>` |

##### `_LoaderBasics.exec_module` (`<frozen importlib._bootstrap_external>`)

|      % |   Time | Samples | Callee                      | Location                                 |
| -----: | -----: | ------: | --------------------------- | ---------------------------------------- |
| 280.0% | 98.0ms |      98 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`          |
|  22.9% |  8.0ms |       8 | `SourceLoader.get_code`     | `<frozen importlib._bootstrap_external>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % |    Time | Samples | Callee                      | Location                        |
| -----: | ------: | ------: | --------------------------- | ------------------------------- |
| 375.9% | 109.0ms |     109 | `_load_unlocked`            | `<frozen importlib._bootstrap>` |
|   6.9% |   2.0ms |       2 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |
|   3.4% |   1.0ms |       1 | `_find_spec`                | `<frozen importlib._bootstrap>` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % |    Time | Samples | Callee                            | Location                                 |
| -----: | ------: | ------: | --------------------------------- | ---------------------------------------- |
| 365.5% | 106.0ms |     106 | `_LoaderBasics.exec_module`       | `<frozen importlib._bootstrap_external>` |
|   6.9% |   2.0ms |       2 | `module_from_spec`                | `<frozen importlib._bootstrap>`          |
|   3.4% |   1.0ms |       1 | `ExtensionFileLoader.exec_module` | `<frozen importlib._bootstrap_external>` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|      % |    Time | Samples | Callee                               | Location                        |
| -----: | ------: | ------: | ------------------------------------ | ------------------------------- |
| 400.0% | 112.0ms |     112 | `_find_and_load_unlocked`            | `<frozen importlib._bootstrap>` |
|   3.6% |   1.0ms |       1 | `_HierarchicalLockManager.__enter__` | `<frozen importlib._bootstrap>` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|      % |    Time | Samples | Callee                | Location    |
| -----: | ------: | ------: | --------------------- | ----------- |
| 403.7% | 109.0ms |     109 | `(native)`            | `<unknown>` |
|   3.7% |   1.0ms |       1 | `(garbage collector)` | `<unknown>` |

##### `SourceLoader.get_code` (`<frozen importlib._bootstrap_external>`)

|     % |  Time | Samples | Callee              | Location                                 |
| ----: | ----: | ------: | ------------------- | ---------------------------------------- |
| 87.5% | 7.0ms |       7 | `_compile_bytecode` | `<frozen importlib._bootstrap_external>` |

##### `catch_warnings.__exit__` (`/usr/local/lib/python3.15/_py_warnings.py`)

|      % |  Time | Samples | Callee                | Location    |
| -----: | ----: | ------: | --------------------- | ----------- |
| 100.0% | 8.0ms |       8 | `(garbage collector)` | `<unknown>` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>`)

|      % |   Time | Samples | Callee                      | Location                        |
| -----: | -----: | ------: | --------------------------- | ------------------------------- |
| 142.9% | 10.0ms |      10 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `_process_class` (`/usr/local/lib/python3.15/dataclasses.py`)

|     % |  Time | Samples | Callee                          | Location                                   |
| ----: | ----: | ------: | ------------------------------- | ------------------------------------------ |
| 66.7% | 4.0ms |       4 | `_FuncBuilder.add_fns_to_class` | `/usr/local/lib/python3.15/dataclasses.py` |
| 16.7% | 1.0ms |       1 | `_get_field`                    | `/usr/local/lib/python3.15/dataclasses.py` |

##### `dataclass.<locals>.wrap` (`/usr/local/lib/python3.15/dataclasses.py`)

|      % |  Time | Samples | Callee           | Location                                   |
| -----: | ----: | ------: | ---------------- | ------------------------------------------ |
| 100.0% | 6.0ms |       6 | `_process_class` | `/usr/local/lib/python3.15/dataclasses.py` |

##### `_parse` (`/usr/local/lib/python3.15/re/_parser.py`)

|      % |  Time | Samples | Callee       | Location                                  |
| -----: | ----: | ------: | ------------ | ----------------------------------------- |
| 120.0% | 6.0ms |       6 | `_parse_sub` | `/usr/local/lib/python3.15/re/_parser.py` |

##### `_parse_sub` (`/usr/local/lib/python3.15/re/_parser.py`)

|      % |  Time | Samples | Callee             | Location                                  |
| -----: | ----: | ------: | ------------------ | ----------------------------------------- |
| 266.7% | 8.0ms |       8 | `_parse`           | `/usr/local/lib/python3.15/re/_parser.py` |
|  33.3% | 1.0ms |       1 | `Tokenizer.__next` | `/usr/local/lib/python3.15/re/_parser.py` |
