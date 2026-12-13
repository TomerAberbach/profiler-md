# Sampling profile diff

Spent 1.18s → 1.58s (+401.00ms, +33.9%).

| Category          |  Change |     Delta |             % |              Time |
| ----------------- | ------: | --------: | ------------: | ----------------: |
| Third-party       |  +35.3% | +225.00ms | 53.9% → 54.5% | 638.0ms → 863.0ms |
| Garbage collector |  +26.1% | +121.00ms | 39.2% → 36.9% | 464.0ms → 585.0ms |
| Standard library  |  +71.8% |  +56.00ms |   6.6% → 8.5% |  78.0ms → 134.0ms |
| Ours              |    0.0% |       0ms |   0.2% → 0.1% |             2.0ms |
| Native            | removed |   -1.00ms |   0.1% → 0.0% |       1.0ms → 0ms |

The cost of recursive calls may be overcounted.

## Hottest functions

### Self time

#### Regressions

Functions with the largest increase in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |             % |              Time | Function                           | Location                                                        |
| ------: | --------: | ------------: | ----------------: | ---------------------------------- | --------------------------------------------------------------- |
|  +26.1% | +121.00ms | 39.2% → 36.9% | 464.0ms → 585.0ms | `(garbage collector)`              | `<unknown>`                                                     |
|  +48.9% |  +23.00ms |   4.0% → 4.4% |   47.0ms → 70.0ms | `Driver.parse_tokens`              | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`   |
| +200.0% |  +22.00ms |   0.9% → 2.1% |   11.0ms → 33.0ms | `BracketTracker.mark`              | `/venv/lib/python3.15/site-packages/black/brackets.py`          |
|  +63.0% |  +17.00ms |   2.3% → 2.8% |   27.0ms → 44.0ms | `generate_tokens`                  | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py` |
|  +30.8% |  +16.00ms |   4.4% → 4.3% |   52.0ms → 68.0ms | `parse`                            | `/usr/local/lib/python3.15/ast.py`                              |
|  +15.3% |  +15.00ms |   8.3% → 7.1% |  98.0ms → 113.0ms | `get_features_used`                | `/venv/lib/python3.15/site-packages/black/__init__.py`          |
|  +63.6% |  +14.00ms |   1.9% → 2.3% |   22.0ms → 36.0ms | `Visitor.visit`                    | `/venv/lib/python3.15/site-packages/black/nodes.py`             |
|  +93.3% |  +14.00ms |   1.3% → 1.8% |   15.0ms → 29.0ms | `_stringify_ast`                   | `/venv/lib/python3.15/site-packages/black/parsing.py`           |
|     new |   +9.00ms |   0.0% → 0.6% |       0ms → 9.0ms | `Driver._partially_consume_prefix` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`   |
| +112.5% |   +9.00ms |   0.7% → 1.1% |    8.0ms → 17.0ms | `Parser.addtoken`                  | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
| +225.0% |   +9.00ms |   0.3% → 0.8% |    4.0ms → 13.0ms | `convert`                          | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`         |
| +200.0% |   +8.00ms |   0.3% → 0.8% |    4.0ms → 12.0ms | `_FuncBuilder.add_fns_to_class`    | `/usr/local/lib/python3.15/dataclasses.py`                      |
| +800.0% |   +8.00ms |   0.1% → 0.6% |     1.0ms → 9.0ms | `_process_class`                   | `/usr/local/lib/python3.15/dataclasses.py`                      |
|     new |   +8.00ms |   0.0% → 0.5% |       0ms → 8.0ms | `is_import`                        | `/venv/lib/python3.15/site-packages/black/nodes.py`             |
|     new |   +7.00ms |   0.0% → 0.4% |       0ms → 7.0ms | `FileLoader.get_data`              | `<frozen importlib._bootstrap_external>`                        |
| +350.0% |   +7.00ms |   0.2% → 0.6% |     2.0ms → 9.0ms | `Base.__new__`                     | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`         |
|     new |   +6.00ms |   0.0% → 0.4% |       0ms → 6.0ms | `Base.remove`                      | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`         |
| +600.0% |   +6.00ms |   0.1% → 0.4% |     1.0ms → 7.0ms | `Leaf.prefix`                      | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`         |
| +200.0% |   +6.00ms |   0.3% → 0.6% |     3.0ms → 9.0ms | `_stringify_ast_with_new_parent`   | `/venv/lib/python3.15/site-packages/black/parsing.py`           |
| +300.0% |   +6.00ms |   0.2% → 0.5% |     2.0ms → 8.0ms | `assert_stable`                    | `/venv/lib/python3.15/site-packages/black/__init__.py`          |

##### Third-party

|  Change |    Delta |           % |             Time | Function                           | Location                                                        |
| ------: | -------: | ----------: | ---------------: | ---------------------------------- | --------------------------------------------------------------- |
|  +48.9% | +23.00ms | 4.0% → 4.4% |  47.0ms → 70.0ms | `Driver.parse_tokens`              | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`   |
| +200.0% | +22.00ms | 0.9% → 2.1% |  11.0ms → 33.0ms | `BracketTracker.mark`              | `/venv/lib/python3.15/site-packages/black/brackets.py`          |
|  +63.0% | +17.00ms | 2.3% → 2.8% |  27.0ms → 44.0ms | `generate_tokens`                  | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py` |
|  +15.3% | +15.00ms | 8.3% → 7.1% | 98.0ms → 113.0ms | `get_features_used`                | `/venv/lib/python3.15/site-packages/black/__init__.py`          |
|  +63.6% | +14.00ms | 1.9% → 2.3% |  22.0ms → 36.0ms | `Visitor.visit`                    | `/venv/lib/python3.15/site-packages/black/nodes.py`             |
|  +93.3% | +14.00ms | 1.3% → 1.8% |  15.0ms → 29.0ms | `_stringify_ast`                   | `/venv/lib/python3.15/site-packages/black/parsing.py`           |
|     new |  +9.00ms | 0.0% → 0.6% |      0ms → 9.0ms | `Driver._partially_consume_prefix` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`   |
| +112.5% |  +9.00ms | 0.7% → 1.1% |   8.0ms → 17.0ms | `Parser.addtoken`                  | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
| +225.0% |  +9.00ms | 0.3% → 0.8% |   4.0ms → 13.0ms | `convert`                          | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`         |
|     new |  +8.00ms | 0.0% → 0.5% |      0ms → 8.0ms | `is_import`                        | `/venv/lib/python3.15/site-packages/black/nodes.py`             |
| +350.0% |  +7.00ms | 0.2% → 0.6% |    2.0ms → 9.0ms | `Base.__new__`                     | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`         |
|     new |  +6.00ms | 0.0% → 0.4% |      0ms → 6.0ms | `Base.remove`                      | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`         |
| +600.0% |  +6.00ms | 0.1% → 0.4% |    1.0ms → 7.0ms | `Leaf.prefix`                      | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`         |
| +200.0% |  +6.00ms | 0.3% → 0.6% |    3.0ms → 9.0ms | `_stringify_ast_with_new_parent`   | `/venv/lib/python3.15/site-packages/black/parsing.py`           |
| +300.0% |  +6.00ms | 0.2% → 0.5% |    2.0ms → 8.0ms | `assert_stable`                    | `/venv/lib/python3.15/site-packages/black/__init__.py`          |
| +150.0% |  +6.00ms | 0.3% → 0.6% |   4.0ms → 10.0ms | `normalize_invisible_parens`       | `/venv/lib/python3.15/site-packages/black/linegen.py`           |
|  +71.4% |  +5.00ms | 0.6% → 0.8% |   7.0ms → 12.0ms | `LinesBlock.all_lines`             | `/venv/lib/python3.15/site-packages/black/lines.py`             |
| +100.0% |  +5.00ms | 0.4% → 0.6% |   5.0ms → 10.0ms | `Parser.push`                      | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
| +100.0% |  +5.00ms | 0.4% → 0.6% |   5.0ms → 10.0ms | `format_str`                       | `/venv/lib/python3.15/site-packages/black/__init__.py`          |
| +500.0% |  +5.00ms | 0.1% → 0.4% |    1.0ms → 6.0ms | `LineGenerator.line`               | `/venv/lib/python3.15/site-packages/black/linegen.py`           |

##### Garbage collector

| Change |     Delta |             % |              Time | Function              | Location    |
| -----: | --------: | ------------: | ----------------: | --------------------- | ----------- |
| +26.1% | +121.00ms | 39.2% → 36.9% | 464.0ms → 585.0ms | `(garbage collector)` | `<unknown>` |

##### Standard library

|  Change |    Delta |           % |            Time | Function                            | Location                                    |
| ------: | -------: | ----------: | --------------: | ----------------------------------- | ------------------------------------------- |
|  +30.8% | +16.00ms | 4.4% → 4.3% | 52.0ms → 68.0ms | `parse`                             | `/usr/local/lib/python3.15/ast.py`          |
| +200.0% |  +8.00ms | 0.3% → 0.8% |  4.0ms → 12.0ms | `_FuncBuilder.add_fns_to_class`     | `/usr/local/lib/python3.15/dataclasses.py`  |
| +800.0% |  +8.00ms | 0.1% → 0.6% |   1.0ms → 9.0ms | `_process_class`                    | `/usr/local/lib/python3.15/dataclasses.py`  |
|     new |  +7.00ms | 0.0% → 0.4% |     0ms → 7.0ms | `FileLoader.get_data`               | `<frozen importlib._bootstrap_external>`    |
|  +71.4% |  +5.00ms | 0.6% → 0.8% |  7.0ms → 12.0ms | `_compile_bytecode`                 | `<frozen importlib._bootstrap_external>`    |
|     new |  +4.00ms | 0.0% → 0.3% |     0ms → 4.0ms | `_path_stat`                        | `<frozen importlib._bootstrap_external>`    |
| +100.0% |  +3.00ms | 0.3% → 0.4% |   3.0ms → 6.0ms | `_call_with_frames_removed`         | `<frozen importlib._bootstrap>`             |
|     new |  +2.00ms | 0.0% → 0.1% |     0ms → 2.0ms | `Enum.__hash__`                     | `/usr/local/lib/python3.15/enum.py`         |
|     new |  +2.00ms | 0.0% → 0.1% |     0ms → 2.0ms | `_LoaderBasics.exec_module`         | `<frozen importlib._bootstrap_external>`    |
|     new |  +2.00ms | 0.0% → 0.1% |     0ms → 2.0ms | `_compile`                          | `/usr/local/lib/python3.15/re/_compiler.py` |
|     new |  +1.00ms | 0.0% → 0.1% |     0ms → 1.0ms | `BufferedIncrementalDecoder.decode` | `<frozen codecs>`                           |
|     new |  +1.00ms | 0.0% → 0.1% |     0ms → 1.0ms | `EnumType.__new__`                  | `/usr/local/lib/python3.15/enum.py`         |
|     new |  +1.00ms | 0.0% → 0.1% |     0ms → 1.0ms | `FileFinder.find_spec`              | `<frozen importlib._bootstrap_external>`    |
|     new |  +1.00ms | 0.0% → 0.1% |     0ms → 1.0ms | `_ModuleLockManager.__enter__`      | `<frozen importlib._bootstrap>`             |
|     new |  +1.00ms | 0.0% → 0.1% |     0ms → 1.0ms | `_get_type_from_annotation`         | `/usr/local/lib/python3.15/dataclasses.py`  |
|     new |  +1.00ms | 0.0% → 0.1% |     0ms → 1.0ms | `_load_unlocked`                    | `<frozen importlib._bootstrap>`             |
|     new |  +1.00ms | 0.0% → 0.1% |     0ms → 1.0ms | `_parse_sub`                        | `/usr/local/lib/python3.15/re/_parser.py`   |
|     new |  +1.00ms | 0.0% → 0.1% |     0ms → 1.0ms | `_unpack_uint32`                    | `<frozen importlib._bootstrap_external>`    |

#### Improvements

Functions with the largest decrease in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |   Delta |             % |              Time | Function                                 | Location                                                     |
| ------: | ------: | ------------: | ----------------: | ---------------------------------------- | ------------------------------------------------------------ |
| removed | -7.00ms |   0.6% → 0.0% |       7.0ms → 0ms | `Line.is_complex_subscript`              | `/venv/lib/python3.15/site-packages/black/lines.py`          |
|  -62.5% | -5.00ms |   0.7% → 0.2% |     8.0ms → 3.0ms | `generate_comments`                      | `/venv/lib/python3.15/site-packages/black/comments.py`       |
|   -2.5% | -4.00ms | 13.8% → 10.0% | 163.0ms → 159.0ms | `Parser._addtoken`                       | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py` |
|  -40.0% | -4.00ms |   0.8% → 0.4% |    10.0ms → 6.0ms | `EmptyLineTracker.maybe_empty_lines`     | `/venv/lib/python3.15/site-packages/black/lines.py`          |
|  -26.7% | -4.00ms |   1.3% → 0.7% |   15.0ms → 11.0ms | `convert_one_fmt_off_pair`               | `/venv/lib/python3.15/site-packages/black/comments.py`       |
|  -15.4% | -2.00ms |   1.1% → 0.7% |   13.0ms → 11.0ms | `assert_equivalent`                      | `/venv/lib/python3.15/site-packages/black/__init__.py`       |
| removed | -2.00ms |   0.2% → 0.0% |       2.0ms → 0ms | `bracket_split_build_line`               | `/venv/lib/python3.15/site-packages/black/linegen.py`        |
| removed | -2.00ms |   0.2% → 0.0% |       2.0ms → 0ms | `line_to_string`                         | `/venv/lib/python3.15/site-packages/black/lines.py`          |
|  -50.0% | -2.00ms |   0.3% → 0.1% |     4.0ms → 2.0ms | `EmptyLineTracker._maybe_empty_lines`    | `/venv/lib/python3.15/site-packages/black/lines.py`          |
|   -5.3% | -1.00ms |   1.6% → 1.1% |   19.0ms → 18.0ms | `Parser.shift`                           | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py` |
| removed | -1.00ms |   0.1% → 0.0% |       1.0ms → 0ms | `ABCMeta.__new__`                        | `<frozen abc>`                                               |
| removed | -1.00ms |   0.1% → 0.0% |       1.0ms → 0ms | `Line.contains_unsplittable_type_ignore` | `/venv/lib/python3.15/site-packages/black/lines.py`          |
| removed | -1.00ms |   0.1% → 0.0% |       1.0ms → 0ms | `Line.is_class`                          | `/venv/lib/python3.15/site-packages/black/lines.py`          |
| removed | -1.00ms |   0.1% → 0.0% |       1.0ms → 0ms | `LineGenerator.visit_STRING`             | `/venv/lib/python3.15/site-packages/black/linegen.py`        |
|  -20.0% | -1.00ms |   0.4% → 0.3% |     5.0ms → 4.0ms | `LineGenerator.visit_stmt`               | `/venv/lib/python3.15/site-packages/black/linegen.py`        |
| removed | -1.00ms |   0.1% → 0.0% |       1.0ms → 0ms | `Logger.debug`                           | `/usr/local/lib/python3.15/logging/__init__.py`              |
| removed | -1.00ms |   0.1% → 0.0% |       1.0ms → 0ms | `Node.prefix`                            | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`      |
| removed | -1.00ms |   0.1% → 0.0% |       1.0ms → 0ms | `SourceLoader.get_code`                  | `<frozen importlib._bootstrap_external>`                     |
| removed | -1.00ms |   0.1% → 0.0% |       1.0ms → 0ms | `Tokenizer.__next`                       | `/usr/local/lib/python3.15/re/_parser.py`                    |
| removed | -1.00ms |   0.1% → 0.0% |       1.0ms → 0ms | `__init__`                               | `<unknown>`                                                  |

##### Third-party

|  Change |   Delta |             % |              Time | Function                                  | Location                                                     |
| ------: | ------: | ------------: | ----------------: | ----------------------------------------- | ------------------------------------------------------------ |
| removed | -7.00ms |   0.6% → 0.0% |       7.0ms → 0ms | `Line.is_complex_subscript`               | `/venv/lib/python3.15/site-packages/black/lines.py`          |
|  -62.5% | -5.00ms |   0.7% → 0.2% |     8.0ms → 3.0ms | `generate_comments`                       | `/venv/lib/python3.15/site-packages/black/comments.py`       |
|   -2.5% | -4.00ms | 13.8% → 10.0% | 163.0ms → 159.0ms | `Parser._addtoken`                        | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py` |
|  -40.0% | -4.00ms |   0.8% → 0.4% |    10.0ms → 6.0ms | `EmptyLineTracker.maybe_empty_lines`      | `/venv/lib/python3.15/site-packages/black/lines.py`          |
|  -26.7% | -4.00ms |   1.3% → 0.7% |   15.0ms → 11.0ms | `convert_one_fmt_off_pair`                | `/venv/lib/python3.15/site-packages/black/comments.py`       |
|  -15.4% | -2.00ms |   1.1% → 0.7% |   13.0ms → 11.0ms | `assert_equivalent`                       | `/venv/lib/python3.15/site-packages/black/__init__.py`       |
| removed | -2.00ms |   0.2% → 0.0% |       2.0ms → 0ms | `bracket_split_build_line`                | `/venv/lib/python3.15/site-packages/black/linegen.py`        |
| removed | -2.00ms |   0.2% → 0.0% |       2.0ms → 0ms | `line_to_string`                          | `/venv/lib/python3.15/site-packages/black/lines.py`          |
|  -50.0% | -2.00ms |   0.3% → 0.1% |     4.0ms → 2.0ms | `EmptyLineTracker._maybe_empty_lines`     | `/venv/lib/python3.15/site-packages/black/lines.py`          |
|   -5.3% | -1.00ms |   1.6% → 1.1% |   19.0ms → 18.0ms | `Parser.shift`                            | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py` |
| removed | -1.00ms |   0.1% → 0.0% |       1.0ms → 0ms | `Line.contains_unsplittable_type_ignore`  | `/venv/lib/python3.15/site-packages/black/lines.py`          |
| removed | -1.00ms |   0.1% → 0.0% |       1.0ms → 0ms | `Line.is_class`                           | `/venv/lib/python3.15/site-packages/black/lines.py`          |
| removed | -1.00ms |   0.1% → 0.0% |       1.0ms → 0ms | `LineGenerator.visit_STRING`              | `/venv/lib/python3.15/site-packages/black/linegen.py`        |
|  -20.0% | -1.00ms |   0.4% → 0.3% |     5.0ms → 4.0ms | `LineGenerator.visit_stmt`                | `/venv/lib/python3.15/site-packages/black/linegen.py`        |
| removed | -1.00ms |   0.1% → 0.0% |       1.0ms → 0ms | `Node.prefix`                             | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`      |
| removed | -1.00ms |   0.1% → 0.0% |       1.0ms → 0ms | `_maybe_split_omitting_optional_parens`   | `/venv/lib/python3.15/site-packages/black/linegen.py`        |
| removed | -1.00ms |   0.1% → 0.0% |       1.0ms → 0ms | `assert_is_leaf_string`                   | `/venv/lib/python3.15/site-packages/black/strings.py`        |
| removed | -1.00ms |   0.1% → 0.0% |       1.0ms → 0ms | `delimiter_split.<locals>.append_to_line` | `/venv/lib/python3.15/site-packages/black/linegen.py`        |
| removed | -1.00ms |   0.1% → 0.0% |       1.0ms → 0ms | `fix_docstring`                           | `/venv/lib/python3.15/site-packages/black/strings.py`        |
| removed | -1.00ms |   0.1% → 0.0% |       1.0ms → 0ms | `format_file_in_place`                    | `/venv/lib/python3.15/site-packages/black/__init__.py`       |

##### Standard library

|  Change |   Delta |           % |          Time | Function                                | Location                                            |
| ------: | ------: | ----------: | ------------: | --------------------------------------- | --------------------------------------------------- |
| removed | -1.00ms | 0.1% → 0.0% |   1.0ms → 0ms | `ABCMeta.__new__`                       | `<frozen abc>`                                      |
| removed | -1.00ms | 0.1% → 0.0% |   1.0ms → 0ms | `Logger.debug`                          | `/usr/local/lib/python3.15/logging/__init__.py`     |
| removed | -1.00ms | 0.1% → 0.0% |   1.0ms → 0ms | `SourceLoader.get_code`                 | `<frozen importlib._bootstrap_external>`            |
| removed | -1.00ms | 0.1% → 0.0% |   1.0ms → 0ms | `Tokenizer.__next`                      | `/usr/local/lib/python3.15/re/_parser.py`           |
| removed | -1.00ms | 0.1% → 0.0% |   1.0ms → 0ms | `_get_field`                            | `/usr/local/lib/python3.15/dataclasses.py`          |
| removed | -1.00ms | 0.1% → 0.0% |   1.0ms → 0ms | `_make_relax_case.<locals>._relax_case` | `<frozen importlib._bootstrap_external>`            |
| removed | -1.00ms | 0.1% → 0.0% |   1.0ms → 0ms | `namedtuple`                            | `/usr/local/lib/python3.15/collections/__init__.py` |
| removed | -1.00ms | 0.1% → 0.0% |   1.0ms → 0ms | `replace`                               | `/usr/local/lib/python3.15/dataclasses.py`          |
|  -50.0% | -1.00ms | 0.2% → 0.1% | 2.0ms → 1.0ms | `_parse`                                | `/usr/local/lib/python3.15/re/_parser.py`           |

#### Lines

Lines with the largest change in contribution to each function's self time.

##### `Driver.parse_tokens` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

| Change |    Delta |             % |            Time | Location                                                          |
| -----: | -------: | ------------: | --------------: | ----------------------------------------------------------------- |
| +34.5% | +10.00ms | 61.7% → 55.7% | 29.0ms → 39.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:162` |
| +63.6% |  +7.00ms | 23.4% → 25.7% | 11.0ms → 18.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:128` |
|    new |  +2.00ms |   0.0% → 2.9% |     0ms → 2.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:151` |
|    new |  +1.00ms |   0.0% → 1.4% |     0ms → 1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:129` |
|    new |  +1.00ms |   0.0% → 1.4% |     0ms → 1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:130` |

##### `BracketTracker.mark` (`/venv/lib/python3.15/site-packages/black/brackets.py`)

|  Change |    Delta |             % |           Time | Location                                                   |
| ------: | -------: | ------------: | -------------: | ---------------------------------------------------------- |
| +450.0% | +18.00ms | 36.4% → 66.7% | 4.0ms → 22.0ms | `/venv/lib/python3.15/site-packages/black/brackets.py:112` |
|     new |  +3.00ms |   0.0% → 9.1% |    0ms → 3.0ms | `/venv/lib/python3.15/site-packages/black/brackets.py:92`  |
| +100.0% |  +2.00ms | 18.2% → 12.1% |  2.0ms → 4.0ms | `/venv/lib/python3.15/site-packages/black/brackets.py:114` |
|     new |  +1.00ms |   0.0% → 3.0% |    0ms → 1.0ms | `/venv/lib/python3.15/site-packages/black/brackets.py:99`  |
|     new |  +1.00ms |   0.0% → 3.0% |    0ms → 1.0ms | `/venv/lib/python3.15/site-packages/black/brackets.py:100` |

##### `generate_tokens` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py`)

| Change |   Delta |             % |           Time | Location                                                                  |
| -----: | ------: | ------------: | -------------: | ------------------------------------------------------------------------- |
| +71.4% | +5.00ms | 25.9% → 27.3% | 7.0ms → 12.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py:624 → 613` |
|    new | +3.00ms |   0.0% → 6.8% |    0ms → 3.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py:694`       |
|    new | +3.00ms |   0.0% → 6.8% |    0ms → 3.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py:847`       |
|    new | +3.00ms |   0.0% → 6.8% |    0ms → 3.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py:891`       |
|    new | +2.00ms |   0.0% → 4.5% |    0ms → 2.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py:870`       |

##### `parse` (`/usr/local/lib/python3.15/ast.py`)

| Change |    Delta |      % |            Time | Location                              |
| -----: | -------: | -----: | --------------: | ------------------------------------- |
| +30.8% | +16.00ms | 100.0% | 52.0ms → 68.0ms | `/usr/local/lib/python3.15/ast.py:46` |

##### `get_features_used` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|  Change |    Delta |             % |            Time | Location                                                           |
| ------: | -------: | ------------: | --------------: | ------------------------------------------------------------------ |
| +142.9% | +10.00ms |  7.1% → 15.0% |  7.0ms → 17.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1367 → 1346` |
| +114.3% |  +8.00ms |  7.1% → 13.3% |  7.0ms → 15.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1424 → 1403` |
| +175.0% |  +7.00ms |   4.1% → 9.7% |  4.0ms → 11.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1386 → 1365` |
|  +20.0% |  +5.00ms | 25.5% → 26.5% | 25.0ms → 30.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1335 → 1314` |
|  -60.0% |  -3.00ms |   5.1% → 1.8% |   5.0ms → 2.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1336 → 1315` |

##### `Visitor.visit` (`/venv/lib/python3.15/site-packages/black/nodes.py`)

|   Change |    Delta |             % |           Time | Location                                                      |
| -------: | -------: | ------------: | -------------: | ------------------------------------------------------------- |
| +1200.0% | +12.00ms |  4.5% → 36.1% | 1.0ms → 13.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:181 → 170` |
|  +200.0% |  +4.00ms |  9.1% → 16.7% |  2.0ms → 6.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:163 → 152` |
|   -25.0% |  -3.00ms | 54.5% → 25.0% | 12.0ms → 9.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:185 → 174` |
|   +14.3% |  +1.00ms | 31.8% → 22.2% |  7.0ms → 8.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:183 → 172` |

##### `_stringify_ast` (`/venv/lib/python3.15/site-packages/black/parsing.py`)

|  Change |    Delta |            % |         Time | Location                                                  |
| ------: | -------: | -----------: | -----------: | --------------------------------------------------------- |
|     new | +13.00ms | 0.0% → 44.8% | 0ms → 13.0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:222` |
|     new |  +6.00ms | 0.0% → 20.7% |  0ms → 6.0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:207` |
| removed |  -6.00ms | 40.0% → 0.0% |  6.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:214` |
| removed |  -6.00ms | 40.0% → 0.0% |  6.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:217` |
|     new |  +6.00ms | 0.0% → 20.7% |  0ms → 6.0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:224` |

##### `Driver._partially_consume_prefix` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

| Change |   Delta |            % |        Time | Location                                                          |
| -----: | ------: | -----------: | ----------: | ----------------------------------------------------------------- |
|    new | +8.00ms | 0.0% → 88.9% | 0ms → 8.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:211` |
|    new | +1.00ms | 0.0% → 11.1% | 0ms → 1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:223` |

##### `Parser.addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|  Change |   Delta |             % |           Time | Location                                                               |
| ------: | ------: | ------------: | -------------: | ---------------------------------------------------------------------- |
| +114.3% | +8.00ms | 87.5% → 88.2% | 7.0ms → 15.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:252 → 240` |
| +100.0% | +1.00ms | 12.5% → 11.8% |  1.0ms → 2.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:245 → 233` |

##### `convert` (`/venv/lib/python3.15/site-packages/blib2to3/pytree.py`)

|  Change |   Delta |             % |          Time | Location                                                          |
| ------: | ------: | ------------: | ------------: | ----------------------------------------------------------------- |
| +600.0% | +6.00ms | 25.0% → 53.8% | 1.0ms → 7.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py:503 → 492` |
|     new | +2.00ms |  0.0% → 15.4% |   0ms → 2.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py:489`       |
| +100.0% | +2.00ms | 50.0% → 30.8% | 2.0ms → 4.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py:501 → 490` |
| removed | -1.00ms |  25.0% → 0.0% |   1.0ms → 0ms | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py:494`       |

##### `_FuncBuilder.add_fns_to_class` (`/usr/local/lib/python3.15/dataclasses.py`)

|  Change |   Delta |              % |           Time | Location                                       |
| ------: | ------: | -------------: | -------------: | ---------------------------------------------- |
| +175.0% | +7.00ms | 100.0% → 91.7% | 4.0ms → 11.0ms | `/usr/local/lib/python3.15/dataclasses.py:499` |
|     new | +1.00ms |    0.0% → 8.3% |    0ms → 1.0ms | `/usr/local/lib/python3.15/dataclasses.py:517` |

##### `_process_class` (`/usr/local/lib/python3.15/dataclasses.py`)

| Change |   Delta |            % |        Time | Location                                        |
| -----: | ------: | -----------: | ----------: | ----------------------------------------------- |
|    new | +5.00ms | 0.0% → 55.6% | 0ms → 5.0ms | `/usr/local/lib/python3.15/dataclasses.py:1175` |
|    new | +1.00ms | 0.0% → 11.1% | 0ms → 1.0ms | `/usr/local/lib/python3.15/dataclasses.py:1082` |
|    new | +1.00ms | 0.0% → 11.1% | 0ms → 1.0ms | `/usr/local/lib/python3.15/dataclasses.py:1126` |
|    new | +1.00ms | 0.0% → 11.1% | 0ms → 1.0ms | `/usr/local/lib/python3.15/dataclasses.py:1226` |

##### `is_import` (`/venv/lib/python3.15/site-packages/black/nodes.py`)

| Change |   Delta |             % |        Time | Location                                                |
| -----: | ------: | ------------: | ----------: | ------------------------------------------------------- |
|    new | +8.00ms | 0.0% → 100.0% | 0ms → 8.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:872` |

##### `FileLoader.get_data` (`<frozen importlib._bootstrap_external>`)

| Change |   Delta |            % |        Time | Location                                     |
| -----: | ------: | -----------: | ----------: | -------------------------------------------- |
|    new | +5.00ms | 0.0% → 71.4% | 0ms → 5.0ms | `<frozen importlib._bootstrap_external>:922` |
|    new | +2.00ms | 0.0% → 28.6% | 0ms → 2.0ms | `<frozen importlib._bootstrap_external>:923` |

##### `Base.__new__` (`/venv/lib/python3.15/site-packages/blib2to3/pytree.py`)

|  Change |   Delta |              % |          Time | Location                                                        |
| ------: | ------: | -------------: | ------------: | --------------------------------------------------------------- |
| +300.0% | +6.00ms | 100.0% → 88.9% | 2.0ms → 8.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py:84 → 73` |
|     new | +1.00ms |   0.0% → 11.1% |   0ms → 1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py:72`      |

##### `Base.remove` (`/venv/lib/python3.15/site-packages/blib2to3/pytree.py`)

| Change |   Delta |            % |        Time | Location                                                    |
| -----: | ------: | -----------: | ----------: | ----------------------------------------------------------- |
|    new | +5.00ms | 0.0% → 83.3% | 0ms → 5.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py:179` |
|    new | +1.00ms | 0.0% → 16.7% | 0ms → 1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py:178` |

##### `Leaf.prefix` (`/venv/lib/python3.15/site-packages/blib2to3/pytree.py`)

|  Change |   Delta |              % |          Time | Location                                                          |
| ------: | ------: | -------------: | ------------: | ----------------------------------------------------------------- |
|     new | +4.00ms |   0.0% → 57.1% |   0ms → 4.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py:469`       |
| +200.0% | +2.00ms | 100.0% → 42.9% | 1.0ms → 3.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py:478 → 467` |

##### `_stringify_ast_with_new_parent` (`/venv/lib/python3.15/site-packages/black/parsing.py`)

|  Change |   Delta |             % |        Time | Location                                                  |
| ------: | ------: | ------------: | ----------: | --------------------------------------------------------- |
|     new | +9.00ms | 0.0% → 100.0% | 0ms → 9.0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:178` |
| removed | -3.00ms | 100.0% → 0.0% | 3.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:170` |

##### `assert_stable` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|  Change |   Delta |      % |          Time | Location                                                           |
| ------: | ------: | -----: | ------------: | ------------------------------------------------------------------ |
| +300.0% | +6.00ms | 100.0% | 2.0ms → 8.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1571 → 1557` |

##### `normalize_invisible_parens` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|  Change |   Delta |             % |        Time | Location                                                   |
| ------: | ------: | ------------: | ----------: | ---------------------------------------------------------- |
|     new | +5.00ms |  0.0% → 50.0% | 0ms → 5.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:1448` |
| removed | -4.00ms | 100.0% → 0.0% | 4.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:1432` |
|     new | +2.00ms |  0.0% → 20.0% | 0ms → 2.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:1367` |
|     new | +1.00ms |  0.0% → 10.0% | 0ms → 1.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:1355` |
|     new | +1.00ms |  0.0% → 10.0% | 0ms → 1.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:1422` |

##### `LinesBlock.all_lines` (`/venv/lib/python3.15/site-packages/black/lines.py`)

|  Change |   Delta |             % |          Time | Location                                                      |
| ------: | ------: | ------------: | ------------: | ------------------------------------------------------------- |
| +200.0% | +2.00ms | 14.3% → 25.0% | 1.0ms → 3.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:540 → 529` |
| +200.0% | +2.00ms | 14.3% → 25.0% | 1.0ms → 3.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:541 → 530` |
|  +20.0% | +1.00ms | 71.4% → 50.0% | 5.0ms → 6.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:539 → 528` |

##### `Parser.push` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|  Change |   Delta |             % |          Time | Location                                                               |
| ------: | ------: | ------------: | ------------: | ---------------------------------------------------------------------- |
|     new | +3.00ms |  0.0% → 30.0% |   0ms → 3.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:382`       |
| +150.0% | +3.00ms | 40.0% → 50.0% | 2.0ms → 5.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:395 → 383` |
|  -66.7% | -2.00ms | 60.0% → 10.0% | 3.0ms → 1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:396 → 384` |
|     new | +1.00ms |  0.0% → 10.0% |   0ms → 1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:381`       |

##### `format_str` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|  Change |   Delta |             % |          Time | Location                                                           |
| ------: | ------: | ------------: | ------------: | ------------------------------------------------------------------ |
| +133.3% | +4.00ms | 60.0% → 70.0% | 3.0ms → 7.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1232 → 1211` |
|  +50.0% | +1.00ms | 40.0% → 30.0% | 2.0ms → 3.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1225 → 1204` |

##### `LineGenerator.line` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|  Change |   Delta |             % |        Time | Location                                                  |
| ------: | ------: | ------------: | ----------: | --------------------------------------------------------- |
|     new | +5.00ms |  0.0% → 83.3% | 0ms → 5.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:131` |
|     new | +1.00ms |  0.0% → 16.7% | 0ms → 1.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:117` |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:118` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

| Change |   Delta |      % |           Time | Location                                     |
| -----: | ------: | -----: | -------------: | -------------------------------------------- |
| +71.4% | +5.00ms | 100.0% | 7.0ms → 12.0ms | `<frozen importlib._bootstrap_external>:500` |

##### `_path_stat` (`<frozen importlib._bootstrap_external>`)

| Change |   Delta |             % |        Time | Location                                     |
| -----: | ------: | ------------: | ----------: | -------------------------------------------- |
|    new | +4.00ms | 0.0% → 100.0% | 0ms → 4.0ms | `<frozen importlib._bootstrap_external>:152` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|  Change |   Delta |      % |          Time | Location                            |
| ------: | ------: | -----: | ------------: | ----------------------------------- |
| +100.0% | +3.00ms | 100.0% | 3.0ms → 6.0ms | `<frozen importlib._bootstrap>:549` |

##### `Enum.__hash__` (`/usr/local/lib/python3.15/enum.py`)

| Change |   Delta |             % |        Time | Location                                 |
| -----: | ------: | ------------: | ----------: | ---------------------------------------- |
|    new | +2.00ms | 0.0% → 100.0% | 0ms → 2.0ms | `/usr/local/lib/python3.15/enum.py:1329` |

##### `_LoaderBasics.exec_module` (`<frozen importlib._bootstrap_external>`)

| Change |   Delta |             % |        Time | Location                                     |
| -----: | ------: | ------------: | ----------: | -------------------------------------------- |
|    new | +2.00ms | 0.0% → 100.0% | 0ms → 2.0ms | `<frozen importlib._bootstrap_external>:747` |

##### `_compile` (`/usr/local/lib/python3.15/re/_compiler.py`)

| Change |   Delta |            % |        Time | Location                                        |
| -----: | ------: | -----------: | ----------: | ----------------------------------------------- |
|    new | +1.00ms | 0.0% → 50.0% | 0ms → 1.0ms | `/usr/local/lib/python3.15/re/_compiler.py:133` |
|    new | +1.00ms | 0.0% → 50.0% | 0ms → 1.0ms | `/usr/local/lib/python3.15/re/_compiler.py:181` |

##### `BufferedIncrementalDecoder.decode` (`<frozen codecs>`)

| Change |   Delta |             % |        Time | Location              |
| -----: | ------: | ------------: | ----------: | --------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms | `<frozen codecs>:325` |

##### `EnumType.__new__` (`/usr/local/lib/python3.15/enum.py`)

| Change |   Delta |             % |        Time | Location                                |
| -----: | ------: | ------------: | ----------: | --------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms | `/usr/local/lib/python3.15/enum.py:541` |

##### `FileFinder.find_spec` (`<frozen importlib._bootstrap_external>`)

| Change |   Delta |             % |        Time | Location                                      |
| -----: | ------: | ------------: | ----------: | --------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms | `<frozen importlib._bootstrap_external>:1386` |

##### `_ModuleLockManager.__enter__` (`<frozen importlib._bootstrap>`)

| Change |   Delta |             % |        Time | Location                            |
| -----: | ------: | ------------: | ----------: | ----------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms | `<frozen importlib._bootstrap>:419` |

##### `_get_type_from_annotation` (`/usr/local/lib/python3.15/dataclasses.py`)

| Change |   Delta |             % |        Time | Location                                       |
| -----: | ------: | ------------: | ----------: | ---------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms | `/usr/local/lib/python3.15/dataclasses.py:799` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

| Change |   Delta |             % |        Time | Location                            |
| -----: | ------: | ------------: | ----------: | ----------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms | `<frozen importlib._bootstrap>:915` |

##### `_parse_sub` (`/usr/local/lib/python3.15/re/_parser.py`)

| Change |   Delta |             % |        Time | Location                                      |
| -----: | ------: | ------------: | ----------: | --------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms | `/usr/local/lib/python3.15/re/_parser.py:459` |

##### `_unpack_uint32` (`<frozen importlib._bootstrap_external>`)

| Change |   Delta |             % |        Time | Location                                    |
| -----: | ------: | ------------: | ----------: | ------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms | `<frozen importlib._bootstrap_external>:92` |

##### `Line.is_complex_subscript` (`/venv/lib/python3.15/site-packages/black/lines.py`)

|  Change |   Delta |             % |        Time | Location                                                |
| ------: | ------: | ------------: | ----------: | ------------------------------------------------------- |
| removed | -7.00ms | 100.0% → 0.0% | 7.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/lines.py:441` |

##### `generate_comments` (`/venv/lib/python3.15/site-packages/black/comments.py`)

| Change |   Delta |             % |          Time | Location                                                  |
| -----: | ------: | ------------: | ------------: | --------------------------------------------------------- |
| -83.3% | -5.00ms | 75.0% → 33.3% | 6.0ms → 1.0ms | `/venv/lib/python3.15/site-packages/black/comments.py:76` |

##### `Parser._addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|  Change |    Delta |             % |            Time | Location                                                               |
| ------: | -------: | ------------: | --------------: | ---------------------------------------------------------------------- |
|  +54.2% | +13.00ms | 14.7% → 23.3% | 24.0ms → 37.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:311 → 299` |
|  -31.6% | -12.00ms | 23.3% → 16.4% | 38.0ms → 26.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:328 → 316` |
|  -50.0% |  -5.00ms |   6.1% → 3.1% |  10.0ms → 5.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:326 → 314` |
| +100.0% |  +4.00ms |   2.5% → 5.0% |   4.0ms → 8.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:299 → 287` |
|  -50.0% |  -4.00ms |   4.9% → 2.5% |   8.0ms → 4.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:303 → 291` |

##### `EmptyLineTracker.maybe_empty_lines` (`/venv/lib/python3.15/site-packages/black/lines.py`)

|  Change |   Delta |             % |          Time | Location                                                      |
| ------: | ------: | ------------: | ------------: | ------------------------------------------------------------- |
|  -66.7% | -2.00ms | 30.0% → 16.7% | 3.0ms → 1.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:584 → 573` |
| removed | -2.00ms |  20.0% → 0.0% |   2.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/lines.py:603`       |
|  +33.3% | +1.00ms | 30.0% → 66.7% | 3.0ms → 4.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:571 → 560` |
| removed | -1.00ms |  10.0% → 0.0% |   1.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/lines.py:577`       |
| removed | -1.00ms |  10.0% → 0.0% |   1.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/lines.py:587`       |

##### `convert_one_fmt_off_pair` (`/venv/lib/python3.15/site-packages/black/comments.py`)

| Change |   Delta |             % |          Time | Location                                                   |
| -----: | ------: | ------------: | ------------: | ---------------------------------------------------------- |
| -22.2% | -2.00ms | 60.0% → 63.6% | 9.0ms → 7.0ms | `/venv/lib/python3.15/site-packages/black/comments.py:184` |
| -33.3% | -2.00ms | 40.0% → 36.4% | 6.0ms → 4.0ms | `/venv/lib/python3.15/site-packages/black/comments.py:186` |

##### `assert_equivalent` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |   Delta |             % |          Time | Location                                                           |
| -----: | ------: | ------------: | ------------: | ------------------------------------------------------------------ |
| -28.6% | -2.00ms | 53.8% → 45.5% | 7.0ms → 5.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1546 → 1532` |

##### `bracket_split_build_line` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|  Change |   Delta |            % |        Time | Location                                                   |
| ------: | ------: | -----------: | ----------: | ---------------------------------------------------------- |
| removed | -1.00ms | 50.0% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:1098` |
| removed | -1.00ms | 50.0% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:1149` |

##### `line_to_string` (`/venv/lib/python3.15/site-packages/black/lines.py`)

|  Change |   Delta |             % |        Time | Location                                                 |
| ------: | ------: | ------------: | ----------: | -------------------------------------------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/lines.py:1078` |

##### `EmptyLineTracker._maybe_empty_lines` (`/venv/lib/python3.15/site-packages/black/lines.py`)

|  Change |   Delta |            % |        Time | Location                                                |
| ------: | ------: | -----------: | ----------: | ------------------------------------------------------- |
| removed | -1.00ms | 25.0% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/lines.py:617` |
|     new | +1.00ms | 0.0% → 50.0% | 0ms → 1.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:620` |
| removed | -1.00ms | 25.0% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/lines.py:629` |
| removed | -1.00ms | 25.0% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/lines.py:644` |
|     new | +1.00ms | 0.0% → 50.0% | 0ms → 1.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:668` |

##### `Parser.shift` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

| Change |   Delta |             % |            Time | Location                                                               |
| -----: | ------: | ------------: | --------------: | ---------------------------------------------------------------------- |
| -12.5% | -2.00ms | 84.2% → 77.8% | 16.0ms → 14.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:381 → 369` |
|    new | +1.00ms |   0.0% → 5.6% |     0ms → 1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:361`       |
|    new | +1.00ms |   0.0% → 5.6% |     0ms → 1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:367`       |
| -50.0% | -1.00ms |  10.5% → 5.6% |   2.0ms → 1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:383 → 371` |

##### `ABCMeta.__new__` (`<frozen abc>`)

|  Change |   Delta |             % |        Time | Location           |
| ------: | ------: | ------------: | ----------: | ------------------ |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `<frozen abc>:106` |

##### `Line.contains_unsplittable_type_ignore` (`/venv/lib/python3.15/site-packages/black/lines.py`)

|  Change |   Delta |             % |        Time | Location                                                |
| ------: | ------: | ------------: | ----------: | ------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/lines.py:329` |

##### `Line.is_class` (`/venv/lib/python3.15/site-packages/black/lines.py`)

|  Change |   Delta |             % |        Time | Location                                                |
| ------: | ------: | ------------: | ----------: | ------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/lines.py:148` |

##### `LineGenerator.visit_STRING` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|  Change |   Delta |             % |        Time | Location                                                  |
| ------: | ------: | ------------: | ----------: | --------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:430` |

##### `LineGenerator.visit_stmt` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|  Change |   Delta |             % |          Time | Location                                                  |
| ------: | ------: | ------------: | ------------: | --------------------------------------------------------- |
| removed | -1.00ms |  20.0% → 0.0% |   1.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:213` |
|     new | +1.00ms |  0.0% → 25.0% |   0ms → 1.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:217` |
|  -25.0% | -1.00ms | 80.0% → 75.0% | 4.0ms → 3.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:220` |

##### `Logger.debug` (`/usr/local/lib/python3.15/logging/__init__.py`)

|  Change |   Delta |             % |        Time | Location                                             |
| ------: | ------: | ------------: | ----------: | ---------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `/usr/local/lib/python3.15/logging/__init__.py:1510` |

##### `Node.prefix` (`/venv/lib/python3.15/site-packages/blib2to3/pytree.py`)

|  Change |   Delta |             % |        Time | Location                                                    |
| ------: | ------: | ------------: | ----------: | ----------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py:332` |

##### `SourceLoader.get_code` (`<frozen importlib._bootstrap_external>`)

|  Change |   Delta |             % |        Time | Location                                     |
| ------: | ------: | ------------: | ----------: | -------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `<frozen importlib._bootstrap_external>:872` |

##### `Tokenizer.__next` (`/usr/local/lib/python3.15/re/_parser.py`)

|  Change |   Delta |             % |        Time | Location                                      |
| ------: | ------: | ------------: | ----------: | --------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `/usr/local/lib/python3.15/re/_parser.py:254` |

##### `_maybe_split_omitting_optional_parens` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|  Change |   Delta |             % |        Time | Location                                                  |
| ------: | ------: | ------------: | ----------: | --------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:965` |

##### `assert_is_leaf_string` (`/venv/lib/python3.15/site-packages/black/strings.py`)

|  Change |   Delta |             % |        Time | Location                                                  |
| ------: | ------: | ------------: | ----------: | --------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/strings.py:138` |

##### `delimiter_split.<locals>.append_to_line` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|  Change |   Delta |             % |        Time | Location                                                   |
| ------: | ------: | ------------: | ----------: | ---------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:1238` |

##### `fix_docstring` (`/venv/lib/python3.15/site-packages/black/strings.py`)

|  Change |   Delta |             % |        Time | Location                                                 |
| ------: | ------: | ------------: | ----------: | -------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/strings.py:86` |

##### `format_file_in_place` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|  Change |   Delta |             % |        Time | Location                                                   |
| ------: | ------: | ------------: | ----------: | ---------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:957` |

##### `_get_field` (`/usr/local/lib/python3.15/dataclasses.py`)

|  Change |   Delta |             % |        Time | Location                                       |
| ------: | ------: | ------------: | ----------: | ---------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `/usr/local/lib/python3.15/dataclasses.py:862` |

##### `_make_relax_case.<locals>._relax_case` (`<frozen importlib._bootstrap_external>`)

|  Change |   Delta |             % |        Time | Location                                    |
| ------: | ------: | ------------: | ----------: | ------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `<frozen importlib._bootstrap_external>:71` |

##### `namedtuple` (`/usr/local/lib/python3.15/collections/__init__.py`)

|  Change |   Delta |             % |        Time | Location                                                |
| ------: | ------: | ------------: | ----------: | ------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `/usr/local/lib/python3.15/collections/__init__.py:493` |

##### `replace` (`/usr/local/lib/python3.15/dataclasses.py`)

|  Change |   Delta |             % |        Time | Location                                        |
| ------: | ------: | ------------: | ----------: | ----------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `/usr/local/lib/python3.15/dataclasses.py:1788` |

##### `_parse` (`/usr/local/lib/python3.15/re/_parser.py`)

|  Change |   Delta |             % |        Time | Location                                      |
| ------: | ------: | ------------: | ----------: | --------------------------------------------- |
|     new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms | `/usr/local/lib/python3.15/re/_parser.py:619` |
| removed | -1.00ms |  50.0% → 0.0% | 1.0ms → 0ms | `/usr/local/lib/python3.15/re/_parser.py:700` |
| removed | -1.00ms |  50.0% → 0.0% | 1.0ms → 0ms | `/usr/local/lib/python3.15/re/_parser.py:855` |

### Total time

#### Regressions

Functions with the largest increase in time spent within the function and its callees. Categories account for at least 1.0% of self time on the base or the current side.

| Change |     Delta |             % |              Time | Function                         | Location                                                 |
| -----: | --------: | ------------: | ----------------: | -------------------------------- | -------------------------------------------------------- |
| +33.9% | +401.00ms |        100.0% |     1.18s → 1.58s | `(native)`                       | `<unknown>`                                              |
| +33.9% | +401.00ms |        100.0% |     1.18s → 1.58s | `_run_code`                      | `<frozen runpy>`                                         |
| +33.9% | +401.00ms |        100.0% |     1.18s → 1.58s | `_run_module_as_main`            | `<frozen runpy>`                                         |
| +33.9% | +401.00ms |        100.0% |     1.18s → 1.58s | `run_module`                     | `<frozen runpy>`                                         |
| +30.4% | +352.00ms | 97.7% → 95.2% |     1.16s → 1.51s | `<module>`                       | `/venv/lib/python3.15/site-packages/black/__main__.py`   |
| +30.4% | +352.00ms | 97.7% → 95.2% |     1.16s → 1.51s | `Command.__call__`               | `/venv/lib/python3.15/site-packages/click/core.py`       |
| +30.4% | +352.00ms | 97.7% → 95.2% |     1.16s → 1.51s | `Command.invoke`                 | `/venv/lib/python3.15/site-packages/click/core.py`       |
| +30.4% | +352.00ms | 97.7% → 95.2% |     1.16s → 1.51s | `Command.main`                   | `/venv/lib/python3.15/site-packages/click/core.py`       |
| +30.4% | +352.00ms | 97.7% → 95.2% |     1.16s → 1.51s | `Context.invoke`                 | `/venv/lib/python3.15/site-packages/click/core.py`       |
| +30.4% | +352.00ms | 97.7% → 95.2% |     1.16s → 1.51s | `_run_module_code`               | `<frozen runpy>`                                         |
| +30.4% | +352.00ms | 97.7% → 95.2% |     1.16s → 1.51s | `main`                           | `/venv/lib/python3.15/site-packages/black/__init__.py`   |
| +30.4% | +352.00ms | 97.7% → 95.2% |     1.16s → 1.51s | `pass_context.<locals>.new_func` | `/venv/lib/python3.15/site-packages/click/decorators.py` |
| +30.4% | +352.00ms | 97.7% → 95.2% |     1.16s → 1.51s | `patched_main`                   | `/venv/lib/python3.15/site-packages/black/__init__.py`   |
| +30.4% | +352.00ms | 97.7% → 95.2% |     1.16s → 1.51s | `reformat_one`                   | `/venv/lib/python3.15/site-packages/black/__init__.py`   |
| +30.4% | +351.00ms | 97.6% → 95.1% |     1.16s → 1.51s | `format_file_contents`           | `/venv/lib/python3.15/site-packages/black/__init__.py`   |
| +30.4% | +351.00ms | 97.7% → 95.1% |     1.16s → 1.51s | `format_file_in_place`           | `/venv/lib/python3.15/site-packages/black/__init__.py`   |
| +29.3% | +308.00ms | 88.8% → 85.8% |     1.05s → 1.36s | `_format_str_once`               | `/venv/lib/python3.15/site-packages/black/__init__.py`   |
| +87.2% | +252.00ms | 24.4% → 34.2% | 289.0ms → 541.0ms | `LineGenerator.visit_default`    | `/venv/lib/python3.15/site-packages/black/linegen.py`    |
| +42.5% | +231.00ms | 45.9% → 48.9% | 543.0ms → 774.0ms | `format_str`                     | `/venv/lib/python3.15/site-packages/black/__init__.py`   |
| +38.8% | +200.00ms | 43.6% → 45.2% | 516.0ms → 716.0ms | `Visitor.visit`                  | `/venv/lib/python3.15/site-packages/black/nodes.py`      |

##### Third-party

| Change |     Delta |             % |              Time | Function                         | Location                                                      |
| -----: | --------: | ------------: | ----------------: | -------------------------------- | ------------------------------------------------------------- |
| +30.4% | +352.00ms | 97.7% → 95.2% |     1.16s → 1.51s | `<module>`                       | `/venv/lib/python3.15/site-packages/black/__main__.py`        |
| +30.4% | +352.00ms | 97.7% → 95.2% |     1.16s → 1.51s | `Command.__call__`               | `/venv/lib/python3.15/site-packages/click/core.py`            |
| +30.4% | +352.00ms | 97.7% → 95.2% |     1.16s → 1.51s | `Command.invoke`                 | `/venv/lib/python3.15/site-packages/click/core.py`            |
| +30.4% | +352.00ms | 97.7% → 95.2% |     1.16s → 1.51s | `Command.main`                   | `/venv/lib/python3.15/site-packages/click/core.py`            |
| +30.4% | +352.00ms | 97.7% → 95.2% |     1.16s → 1.51s | `Context.invoke`                 | `/venv/lib/python3.15/site-packages/click/core.py`            |
| +30.4% | +352.00ms | 97.7% → 95.2% |     1.16s → 1.51s | `main`                           | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| +30.4% | +352.00ms | 97.7% → 95.2% |     1.16s → 1.51s | `pass_context.<locals>.new_func` | `/venv/lib/python3.15/site-packages/click/decorators.py`      |
| +30.4% | +352.00ms | 97.7% → 95.2% |     1.16s → 1.51s | `patched_main`                   | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| +30.4% | +352.00ms | 97.7% → 95.2% |     1.16s → 1.51s | `reformat_one`                   | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| +30.4% | +351.00ms | 97.6% → 95.1% |     1.16s → 1.51s | `format_file_contents`           | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| +30.4% | +351.00ms | 97.7% → 95.1% |     1.16s → 1.51s | `format_file_in_place`           | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| +29.3% | +308.00ms | 88.8% → 85.8% |     1.05s → 1.36s | `_format_str_once`               | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| +87.2% | +252.00ms | 24.4% → 34.2% | 289.0ms → 541.0ms | `LineGenerator.visit_default`    | `/venv/lib/python3.15/site-packages/black/linegen.py`         |
| +42.5% | +231.00ms | 45.9% → 48.9% | 543.0ms → 774.0ms | `format_str`                     | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| +38.8% | +200.00ms | 43.6% → 45.2% | 516.0ms → 716.0ms | `Visitor.visit`                  | `/venv/lib/python3.15/site-packages/black/nodes.py`           |
| +26.2% | +162.00ms | 52.3% → 49.3% | 619.0ms → 781.0ms | `lib2to3_parse`                  | `/venv/lib/python3.15/site-packages/black/parsing.py`         |
| +26.0% | +161.00ms | 52.3% → 49.2% | 619.0ms → 780.0ms | `Driver.parse_string`            | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
| +26.0% | +161.00ms | 52.3% → 49.2% | 619.0ms → 780.0ms | `Driver.parse_tokens`            | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
| +64.4% | +145.00ms | 19.0% → 23.4% | 225.0ms → 370.0ms | `LineGenerator.visit_stmt`       | `/venv/lib/python3.15/site-packages/black/linegen.py`         |
| +59.8% | +128.00ms | 18.1% → 21.6% | 214.0ms → 342.0ms | `LineGenerator.visit_suite`      | `/venv/lib/python3.15/site-packages/black/linegen.py`         |

##### Garbage collector

| Change |     Delta |             % |              Time | Function              | Location    |
| -----: | --------: | ------------: | ----------------: | --------------------- | ----------- |
| +25.8% | +120.00ms | 39.3% → 36.9% | 465.0ms → 585.0ms | `(garbage collector)` | `<unknown>` |

##### Standard library

|  Change |     Delta |             % |             Time | Function                        | Location                                    |
| ------: | --------: | ------------: | ---------------: | ------------------------------- | ------------------------------------------- |
|  +33.9% | +401.00ms |        100.0% |    1.18s → 1.58s | `_run_code`                     | `<frozen runpy>`                            |
|  +33.9% | +401.00ms |        100.0% |    1.18s → 1.58s | `_run_module_as_main`           | `<frozen runpy>`                            |
|  +33.9% | +401.00ms |        100.0% |    1.18s → 1.58s | `run_module`                    | `<frozen runpy>`                            |
|  +30.4% | +352.00ms | 97.7% → 95.2% |    1.16s → 1.51s | `_run_module_code`              | `<frozen runpy>`                            |
| +181.5% |  +98.00ms |   4.6% → 9.6% | 54.0ms → 152.0ms | `_get_module_details`           | `<frozen runpy>`                            |
| +171.4% |  +60.00ms |   3.0% → 6.0% |  35.0ms → 95.0ms | `_LoaderBasics.exec_module`     | `<frozen importlib._bootstrap_external>`    |
| +182.8% |  +53.00ms |   2.5% → 5.2% |  29.0ms → 82.0ms | `_find_and_load_unlocked`       | `<frozen importlib._bootstrap>`             |
| +172.4% |  +50.00ms |   2.5% → 5.0% |  29.0ms → 79.0ms | `_load_unlocked`                | `<frozen importlib._bootstrap>`             |
| +175.0% |  +49.00ms |   2.4% → 4.9% |  28.0ms → 77.0ms | `_find_and_load`                | `<frozen importlib._bootstrap>`             |
| +177.8% |  +48.00ms |   2.3% → 4.7% |  27.0ms → 75.0ms | `_call_with_frames_removed`     | `<frozen importlib._bootstrap>`             |
| +316.7% |  +19.00ms |   0.5% → 1.6% |   6.0ms → 25.0ms | `_process_class`                | `/usr/local/lib/python3.15/dataclasses.py`  |
| +316.7% |  +19.00ms |   0.5% → 1.6% |   6.0ms → 25.0ms | `dataclass.<locals>.wrap`       | `/usr/local/lib/python3.15/dataclasses.py`  |
|  +30.8% |  +16.00ms |   4.4% → 4.3% |  52.0ms → 68.0ms | `parse`                         | `/usr/local/lib/python3.15/ast.py`          |
| +150.0% |  +12.00ms |   0.7% → 1.3% |   8.0ms → 20.0ms | `SourceLoader.get_code`         | `<frozen importlib._bootstrap_external>`    |
| +275.0% |  +11.00ms |   0.3% → 0.9% |   4.0ms → 15.0ms | `_FuncBuilder.add_fns_to_class` | `/usr/local/lib/python3.15/dataclasses.py`  |
|     new |   +8.00ms |   0.0% → 0.5% |      0ms → 8.0ms | `dataclass`                     | `/usr/local/lib/python3.15/dataclasses.py`  |
|     new |   +7.00ms |   0.0% → 0.4% |      0ms → 7.0ms | `FileLoader.get_data`           | `<frozen importlib._bootstrap_external>`    |
|  +71.4% |   +5.00ms |   0.6% → 0.8% |   7.0ms → 12.0ms | `_compile_bytecode`             | `<frozen importlib._bootstrap_external>`    |
|     new |   +5.00ms |   0.0% → 0.3% |      0ms → 5.0ms | `_compile`                      | `/usr/local/lib/python3.15/re/_compiler.py` |
| +400.0% |   +4.00ms |   0.1% → 0.3% |    1.0ms → 5.0ms | `FileFinder.find_spec`          | `<frozen importlib._bootstrap_external>`    |

#### Improvements

Functions with the largest decrease in time spent within the function and its callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |   Delta |           % |            Time | Function                                | Location                                               |
| ------: | ------: | ----------: | --------------: | --------------------------------------- | ------------------------------------------------------ |
| removed | -7.00ms | 0.6% → 0.0% |     7.0ms → 0ms | `Line.is_complex_subscript`             | `/venv/lib/python3.15/site-packages/black/lines.py`    |
|  -33.3% | -7.00ms | 1.8% → 0.9% | 21.0ms → 14.0ms | `__create_fn__.<locals>.__init__`       | `<string>`                                             |
|  -55.6% | -5.00ms | 0.8% → 0.3% |   9.0ms → 4.0ms | `__init__`                              | `<unknown>`                                            |
|  -55.6% | -5.00ms | 0.8% → 0.3% |   9.0ms → 4.0ms | `right_hand_split`                      | `/venv/lib/python3.15/site-packages/black/linegen.py`  |
|  -55.6% | -5.00ms | 0.8% → 0.3% |   9.0ms → 4.0ms | `transform_line.<locals>._rhs`          | `/venv/lib/python3.15/site-packages/black/linegen.py`  |
|  -17.9% | -5.00ms | 2.4% → 1.5% | 28.0ms → 23.0ms | `run_transformer`                       | `/venv/lib/python3.15/site-packages/black/linegen.py`  |
|  -25.0% | -4.00ms | 1.4% → 0.8% | 16.0ms → 12.0ms | `convert_one_fmt_off_pair`              | `/venv/lib/python3.15/site-packages/black/comments.py` |
|  -25.0% | -4.00ms | 1.4% → 0.8% | 16.0ms → 12.0ms | `normalize_fmt_off`                     | `/venv/lib/python3.15/site-packages/black/comments.py` |
|  -40.0% | -4.00ms | 0.8% → 0.4% |  10.0ms → 6.0ms | `_hugging_power_ops_line_to_string`     | `/venv/lib/python3.15/site-packages/black/linegen.py`  |
|  -33.3% | -4.00ms | 1.0% → 0.5% |  12.0ms → 8.0ms | `hug_power_op`                          | `/venv/lib/python3.15/site-packages/black/trans.py`    |
|  -42.9% | -3.00ms | 0.6% → 0.3% |   7.0ms → 4.0ms | `_first_right_hand_split`               | `/venv/lib/python3.15/site-packages/black/linegen.py`  |
| removed | -3.00ms | 0.3% → 0.0% |     3.0ms → 0ms | `_maybe_split_omitting_optional_parens` | `/venv/lib/python3.15/site-packages/black/linegen.py`  |
|  -50.0% | -3.00ms | 0.5% → 0.2% |   6.0ms → 3.0ms | `bracket_split_build_line`              | `/venv/lib/python3.15/site-packages/black/linegen.py`  |
|  -37.5% | -3.00ms | 0.7% → 0.3% |   8.0ms → 5.0ms | `catch_warnings.__exit__`               | `/usr/local/lib/python3.15/_py_warnings.py`            |
|  -66.7% | -2.00ms | 0.3% → 0.1% |   3.0ms → 1.0ms | `<module>`                              | `/venv/lib/python3.15/site-packages/click/types.py`    |
| removed | -2.00ms | 0.2% → 0.0% |     2.0ms → 0ms | `ABCMeta.__new__`                       | `<frozen abc>`                                         |
|  -33.3% | -2.00ms | 0.5% → 0.3% |   6.0ms → 4.0ms | `LineGenerator.visit_STRING`            | `/venv/lib/python3.15/site-packages/black/linegen.py`  |
|  -40.0% | -2.00ms | 0.4% → 0.2% |   5.0ms → 3.0ms | `_parse`                                | `/usr/local/lib/python3.15/re/_parser.py`              |
|   -2.0% | -1.00ms | 4.2% → 3.1% | 50.0ms → 49.0ms | `transform_line`                        | `/venv/lib/python3.15/site-packages/black/linegen.py`  |
| removed | -1.00ms | 0.1% → 0.0% |     1.0ms → 0ms | `<module>`                              | `/usr/local/lib/python3.15/difflib.py`                 |

##### Third-party

|  Change |   Delta |           % |            Time | Function                                    | Location                                                |
| ------: | ------: | ----------: | --------------: | ------------------------------------------- | ------------------------------------------------------- |
| removed | -7.00ms | 0.6% → 0.0% |     7.0ms → 0ms | `Line.is_complex_subscript`                 | `/venv/lib/python3.15/site-packages/black/lines.py`     |
|  -55.6% | -5.00ms | 0.8% → 0.3% |   9.0ms → 4.0ms | `right_hand_split`                          | `/venv/lib/python3.15/site-packages/black/linegen.py`   |
|  -55.6% | -5.00ms | 0.8% → 0.3% |   9.0ms → 4.0ms | `transform_line.<locals>._rhs`              | `/venv/lib/python3.15/site-packages/black/linegen.py`   |
|  -17.9% | -5.00ms | 2.4% → 1.5% | 28.0ms → 23.0ms | `run_transformer`                           | `/venv/lib/python3.15/site-packages/black/linegen.py`   |
|  -25.0% | -4.00ms | 1.4% → 0.8% | 16.0ms → 12.0ms | `convert_one_fmt_off_pair`                  | `/venv/lib/python3.15/site-packages/black/comments.py`  |
|  -25.0% | -4.00ms | 1.4% → 0.8% | 16.0ms → 12.0ms | `normalize_fmt_off`                         | `/venv/lib/python3.15/site-packages/black/comments.py`  |
|  -40.0% | -4.00ms | 0.8% → 0.4% |  10.0ms → 6.0ms | `_hugging_power_ops_line_to_string`         | `/venv/lib/python3.15/site-packages/black/linegen.py`   |
|  -33.3% | -4.00ms | 1.0% → 0.5% |  12.0ms → 8.0ms | `hug_power_op`                              | `/venv/lib/python3.15/site-packages/black/trans.py`     |
|  -42.9% | -3.00ms | 0.6% → 0.3% |   7.0ms → 4.0ms | `_first_right_hand_split`                   | `/venv/lib/python3.15/site-packages/black/linegen.py`   |
| removed | -3.00ms | 0.3% → 0.0% |     3.0ms → 0ms | `_maybe_split_omitting_optional_parens`     | `/venv/lib/python3.15/site-packages/black/linegen.py`   |
|  -50.0% | -3.00ms | 0.5% → 0.2% |   6.0ms → 3.0ms | `bracket_split_build_line`                  | `/venv/lib/python3.15/site-packages/black/linegen.py`   |
|  -66.7% | -2.00ms | 0.3% → 0.1% |   3.0ms → 1.0ms | `<module>`                                  | `/venv/lib/python3.15/site-packages/click/types.py`     |
|  -33.3% | -2.00ms | 0.5% → 0.3% |   6.0ms → 4.0ms | `LineGenerator.visit_STRING`                | `/venv/lib/python3.15/site-packages/black/linegen.py`   |
|   -2.0% | -1.00ms | 4.2% → 3.1% | 50.0ms → 49.0ms | `transform_line`                            | `/venv/lib/python3.15/site-packages/black/linegen.py`   |
| removed | -1.00ms | 0.1% → 0.0% |     1.0ms → 0ms | `<module>`                                  | `/venv/lib/python3.15/site-packages/black/ranges.py`    |
|  -25.0% | -1.00ms | 0.3% → 0.2% |   4.0ms → 3.0ms | `Leaf.clone`                                | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py` |
| removed | -1.00ms | 0.1% → 0.0% |     1.0ms → 0ms | `Line.contains_uncollapsable_type_comments` | `/venv/lib/python3.15/site-packages/black/lines.py`     |
| removed | -1.00ms | 0.1% → 0.0% |     1.0ms → 0ms | `Line.contains_unsplittable_type_ignore`    | `/venv/lib/python3.15/site-packages/black/lines.py`     |
|  -25.0% | -1.00ms | 0.3% → 0.2% |   4.0ms → 3.0ms | `LineGenerator.visit_decorators`            | `/venv/lib/python3.15/site-packages/black/linegen.py`   |
| removed | -1.00ms | 0.1% → 0.0% |     1.0ms → 0ms | `LineGenerator.visit_factor`                | `/venv/lib/python3.15/site-packages/black/linegen.py`   |

##### Standard library

|  Change |   Delta |           % |          Time | Function                                | Location                                            |
| ------: | ------: | ----------: | ------------: | --------------------------------------- | --------------------------------------------------- |
|  -37.5% | -3.00ms | 0.7% → 0.3% | 8.0ms → 5.0ms | `catch_warnings.__exit__`               | `/usr/local/lib/python3.15/_py_warnings.py`         |
| removed | -2.00ms | 0.2% → 0.0% |   2.0ms → 0ms | `ABCMeta.__new__`                       | `<frozen abc>`                                      |
|  -40.0% | -2.00ms | 0.4% → 0.2% | 5.0ms → 3.0ms | `_parse`                                | `/usr/local/lib/python3.15/re/_parser.py`           |
| removed | -1.00ms | 0.1% → 0.0% |   1.0ms → 0ms | `<module>`                              | `/usr/local/lib/python3.15/difflib.py`              |
| removed | -1.00ms | 0.1% → 0.0% |   1.0ms → 0ms | `<module>`                              | `/usr/local/lib/python3.15/heapq.py`                |
| removed | -1.00ms | 0.1% → 0.0% |   1.0ms → 0ms | `<module>`                              | `/usr/local/lib/python3.15/pkgutil.py`              |
| removed | -1.00ms | 0.1% → 0.0% |   1.0ms → 0ms | `<module>`                              | `/usr/local/lib/python3.15/textwrap.py`             |
| removed | -1.00ms | 0.1% → 0.0% |   1.0ms → 0ms | `<module>`                              | `/usr/local/lib/python3.15/tomllib/__init__.py`     |
| removed | -1.00ms | 0.1% → 0.0% |   1.0ms → 0ms | `<module>`                              | `/usr/local/lib/python3.15/traceback.py`            |
| removed | -1.00ms | 0.1% → 0.0% |   1.0ms → 0ms | `Logger.debug`                          | `/usr/local/lib/python3.15/logging/__init__.py`     |
| removed | -1.00ms | 0.1% → 0.0% |   1.0ms → 0ms | `TextWrapper`                           | `/usr/local/lib/python3.15/textwrap.py`             |
| removed | -1.00ms | 0.1% → 0.0% |   1.0ms → 0ms | `Tokenizer.__next`                      | `/usr/local/lib/python3.15/re/_parser.py`           |
| removed | -1.00ms | 0.1% → 0.0% |   1.0ms → 0ms | `_get_field`                            | `/usr/local/lib/python3.15/dataclasses.py`          |
| removed | -1.00ms | 0.1% → 0.0% |   1.0ms → 0ms | `_make_relax_case.<locals>._relax_case` | `<frozen importlib._bootstrap_external>`            |
| removed | -1.00ms | 0.1% → 0.0% |   1.0ms → 0ms | `_sys_version`                          | `/usr/local/lib/python3.15/platform.py`             |
| removed | -1.00ms | 0.1% → 0.0% |   1.0ms → 0ms | `namedtuple`                            | `/usr/local/lib/python3.15/collections/__init__.py` |
| removed | -1.00ms | 0.1% → 0.0% |   1.0ms → 0ms | `python_implementation`                 | `/usr/local/lib/python3.15/platform.py`             |
| removed | -1.00ms | 0.1% → 0.0% |   1.0ms → 0ms | `replace`                               | `/usr/local/lib/python3.15/dataclasses.py`          |
|  -33.3% | -1.00ms | 0.3% → 0.1% | 3.0ms → 2.0ms | `_parse_sub`                            | `/usr/local/lib/python3.15/re/_parser.py`           |
|  -33.3% | -1.00ms | 0.3% → 0.1% | 3.0ms → 2.0ms | `parse`                                 | `/usr/local/lib/python3.15/re/_parser.py`           |

#### Callers

Callers with the largest change in contribution to each function's total time. Inlining can make caller attribution imprecise.

##### `(native)` (`<unknown>`)

|  Change |     Delta |               % |              Time |       Samples | Caller                      | Location                                               |
| ------: | --------: | --------------: | ----------------: | ------------: | --------------------------- | ------------------------------------------------------ |
|  +32.2% | +753.00ms | 197.7% → 195.2% |     2.34s → 3.09s | 2,339 → 3,092 | `_run_code`                 | `<frozen runpy>`                                       |
|  +30.4% | +352.00ms |   97.7% → 95.2% |     1.16s → 1.51s | 1,156 → 1,508 | `Command.__call__`          | `/venv/lib/python3.15/site-packages/click/core.py`     |
|  +30.4% | +352.00ms |   97.7% → 95.2% |     1.16s → 1.51s | 1,156 → 1,508 | `Command.invoke`            | `/venv/lib/python3.15/site-packages/click/core.py`     |
|  +30.4% | +352.00ms |   97.7% → 95.2% |     1.16s → 1.51s | 1,156 → 1,508 | `patched_main`              | `/venv/lib/python3.15/site-packages/black/__init__.py` |
| +181.7% | +198.00ms |    9.2% → 19.4% | 109.0ms → 307.0ms |     109 → 307 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`                        |

##### `_run_code` (`<frozen runpy>`)

| Change |     Delta |             % |          Time |       Samples | Caller                | Location         |
| -----: | --------: | ------------: | ------------: | ------------: | --------------------- | ---------------- |
| +33.9% | +401.00ms |        100.0% | 1.18s → 1.58s | 1,183 → 1,584 | `_run_module_as_main` | `<frozen runpy>` |
| +30.4% | +352.00ms | 97.7% → 95.2% | 1.16s → 1.51s | 1,156 → 1,508 | `_run_module_code`    | `<frozen runpy>` |

##### `_run_module_as_main` (`<frozen runpy>`)

| Change |     Delta |      % |          Time |       Samples | Caller     | Location    |
| -----: | --------: | -----: | ------------: | ------------: | ---------- | ----------- |
| +33.9% | +401.00ms | 100.0% | 1.18s → 1.58s | 1,183 → 1,584 | `(native)` | `<unknown>` |

##### `run_module` (`<frozen runpy>`)

| Change |     Delta |      % |          Time |       Samples | Caller     | Location    |
| -----: | --------: | -----: | ------------: | ------------: | ---------- | ----------- |
| +33.9% | +401.00ms | 100.0% | 1.18s → 1.58s | 1,183 → 1,584 | `(native)` | `<unknown>` |

##### `<module>` (`/venv/lib/python3.15/site-packages/black/__main__.py`)

| Change |     Delta |      % |          Time |       Samples | Caller     | Location    |
| -----: | --------: | -----: | ------------: | ------------: | ---------- | ----------- |
| +30.4% | +352.00ms | 100.0% | 1.16s → 1.51s | 1,156 → 1,508 | `(native)` | `<unknown>` |

##### `Command.__call__` (`/venv/lib/python3.15/site-packages/click/core.py`)

| Change |     Delta |      % |          Time |       Samples | Caller     | Location    |
| -----: | --------: | -----: | ------------: | ------------: | ---------- | ----------- |
| +30.4% | +352.00ms | 100.0% | 1.16s → 1.51s | 1,156 → 1,508 | `(native)` | `<unknown>` |

##### `Command.invoke` (`/venv/lib/python3.15/site-packages/click/core.py`)

| Change |     Delta |      % |          Time |       Samples | Caller         | Location                                           |
| -----: | --------: | -----: | ------------: | ------------: | -------------- | -------------------------------------------------- |
| +30.4% | +352.00ms | 100.0% | 1.16s → 1.51s | 1,156 → 1,508 | `Command.main` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `Command.main` (`/venv/lib/python3.15/site-packages/click/core.py`)

| Change |     Delta |      % |          Time |       Samples | Caller     | Location    |
| -----: | --------: | -----: | ------------: | ------------: | ---------- | ----------- |
| +30.4% | +352.00ms | 100.0% | 1.16s → 1.51s | 1,156 → 1,508 | `(native)` | `<unknown>` |

##### `Context.invoke` (`/venv/lib/python3.15/site-packages/click/core.py`)

| Change |     Delta |      % |          Time |       Samples | Caller     | Location    |
| -----: | --------: | -----: | ------------: | ------------: | ---------- | ----------- |
| +30.4% | +352.00ms | 100.0% | 1.16s → 1.51s | 1,156 → 1,508 | `(native)` | `<unknown>` |

##### `_run_module_code` (`<frozen runpy>`)

| Change |     Delta |      % |          Time |       Samples | Caller       | Location         |
| -----: | --------: | -----: | ------------: | ------------: | ------------ | ---------------- |
| +30.4% | +352.00ms | 100.0% | 1.16s → 1.51s | 1,156 → 1,508 | `run_module` | `<frozen runpy>` |

##### `main` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |     Delta |      % |          Time |       Samples | Caller                           | Location                                                 |
| -----: | --------: | -----: | ------------: | ------------: | -------------------------------- | -------------------------------------------------------- |
| +30.4% | +352.00ms | 100.0% | 1.16s → 1.51s | 1,156 → 1,508 | `pass_context.<locals>.new_func` | `/venv/lib/python3.15/site-packages/click/decorators.py` |

##### `pass_context.<locals>.new_func` (`/venv/lib/python3.15/site-packages/click/decorators.py`)

| Change |     Delta |      % |          Time |       Samples | Caller           | Location                                           |
| -----: | --------: | -----: | ------------: | ------------: | ---------------- | -------------------------------------------------- |
| +30.4% | +352.00ms | 100.0% | 1.16s → 1.51s | 1,156 → 1,508 | `Context.invoke` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `patched_main` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |     Delta |      % |          Time |       Samples | Caller     | Location                                               |
| -----: | --------: | -----: | ------------: | ------------: | ---------- | ------------------------------------------------------ |
| +30.4% | +352.00ms | 100.0% | 1.16s → 1.51s | 1,156 → 1,508 | `<module>` | `/venv/lib/python3.15/site-packages/black/__main__.py` |

##### `reformat_one` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |     Delta |      % |          Time |       Samples | Caller | Location                                               |
| -----: | --------: | -----: | ------------: | ------------: | ------ | ------------------------------------------------------ |
| +30.4% | +352.00ms | 100.0% | 1.16s → 1.51s | 1,156 → 1,508 | `main` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `format_file_contents` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |     Delta |      % |          Time |       Samples | Caller                 | Location                                               |
| -----: | --------: | -----: | ------------: | ------------: | ---------------------- | ------------------------------------------------------ |
| +30.4% | +351.00ms | 100.0% | 1.16s → 1.51s | 1,155 → 1,506 | `format_file_in_place` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `format_file_in_place` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |     Delta |      % |          Time |       Samples | Caller         | Location                                               |
| -----: | --------: | -----: | ------------: | ------------: | -------------- | ------------------------------------------------------ |
| +30.4% | +351.00ms | 100.0% | 1.16s → 1.51s | 1,156 → 1,507 | `reformat_one` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `_format_str_once` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |     Delta |             % |              Time |   Samples | Caller          | Location                                               |
| -----: | --------: | ------------: | ----------------: | --------: | --------------- | ------------------------------------------------------ |
| +42.0% | +226.00ms | 51.2% → 56.2% | 538.0ms → 764.0ms | 538 → 764 | `format_str`    | `/venv/lib/python3.15/site-packages/black/__init__.py` |
| +16.0% |  +82.00ms | 48.8% → 43.8% | 513.0ms → 595.0ms | 513 → 595 | `assert_stable` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `LineGenerator.visit_default` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|  Change |     Delta |               % |              Time |     Samples | Caller                            | Location                                              |
| ------: | --------: | --------------: | ----------------: | ----------: | --------------------------------- | ----------------------------------------------------- |
|  +88.5% | +486.00ms | 190.0% → 191.3% |   549.0ms → 1.04s | 549 → 1,035 | `Visitor.visit`                   | `/venv/lib/python3.15/site-packages/black/nodes.py`   |
|  +50.1% | +228.00ms | 157.4% → 126.2% | 455.0ms → 683.0ms |   455 → 683 | `LineGenerator.visit_suite`       | `/venv/lib/python3.15/site-packages/black/linegen.py` |
|  +71.7% | +109.00ms |   52.6% → 48.2% | 152.0ms → 261.0ms |   152 → 261 | `LineGenerator.visit_simple_stmt` | `/venv/lib/python3.15/site-packages/black/linegen.py` |
|  +28.8% |  +15.00ms |   18.0% → 12.4% |   52.0ms → 67.0ms |     52 → 67 | `LineGenerator.visit_power`       | `/venv/lib/python3.15/site-packages/black/linegen.py` |
| removed |   -2.00ms |     0.7% → 0.0% |       2.0ms → 0ms |       2 → 0 | `LineGenerator.visit_STRING`      | `/venv/lib/python3.15/site-packages/black/linegen.py` |

##### `format_str` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |     Delta |      % |              Time |   Samples | Caller                 | Location                                               |
| -----: | --------: | -----: | ----------------: | --------: | ---------------------- | ------------------------------------------------------ |
| +42.5% | +231.00ms | 100.0% | 543.0ms → 774.0ms | 543 → 774 | `format_file_contents` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Visitor.visit` (`/venv/lib/python3.15/site-packages/black/nodes.py`)

| Change |     Delta |               % |              Time |       Samples | Caller                           | Location                                               |
| -----: | --------: | --------------: | ----------------: | ------------: | -------------------------------- | ------------------------------------------------------ |
| +63.5% | +705.00ms | 215.1% → 253.5% |     1.11s → 1.82s | 1,110 → 1,815 | `Visitor.visit_default`          | `/venv/lib/python3.15/site-packages/black/nodes.py`    |
| +43.2% | +183.00ms |   82.2% → 84.8% | 424.0ms → 607.0ms |     424 → 607 | `LineGenerator.visit_stmt`       | `/venv/lib/python3.15/site-packages/black/linegen.py`  |
| +59.2% | +126.00ms |   41.3% → 47.3% | 213.0ms → 339.0ms |     213 → 339 | `LineGenerator.visit_funcdef`    | `/venv/lib/python3.15/site-packages/black/linegen.py`  |
| +54.7% | +122.00ms |   43.2% → 48.2% | 223.0ms → 345.0ms |     223 → 345 | `_format_str_once`               | `/venv/lib/python3.15/site-packages/black/__init__.py` |
| -25.0% |   -1.00ms |     0.8% → 0.4% |     4.0ms → 3.0ms |         4 → 3 | `LineGenerator.visit_decorators` | `/venv/lib/python3.15/site-packages/black/linegen.py`  |

##### `lib2to3_parse` (`/venv/lib/python3.15/site-packages/black/parsing.py`)

| Change |     Delta |      % |              Time |   Samples | Caller             | Location                                               |
| -----: | --------: | -----: | ----------------: | --------: | ------------------ | ------------------------------------------------------ |
| +26.2% | +162.00ms | 100.0% | 619.0ms → 781.0ms | 619 → 781 | `_format_str_once` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Driver.parse_string` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

| Change |     Delta |      % |              Time |   Samples | Caller          | Location                                              |
| -----: | --------: | -----: | ----------------: | --------: | --------------- | ----------------------------------------------------- |
| +26.0% | +161.00ms | 100.0% | 619.0ms → 780.0ms | 619 → 780 | `lib2to3_parse` | `/venv/lib/python3.15/site-packages/black/parsing.py` |

##### `Driver.parse_tokens` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

| Change |     Delta |      % |              Time |   Samples | Caller                | Location                                                      |
| -----: | --------: | -----: | ----------------: | --------: | --------------------- | ------------------------------------------------------------- |
| +26.0% | +161.00ms | 100.0% | 619.0ms → 780.0ms | 619 → 780 | `Driver.parse_string` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `LineGenerator.visit_stmt` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

| Change |     Delta |               % |              Time |   Samples | Caller          | Location                                            |
| -----: | --------: | --------------: | ----------------: | --------: | --------------- | --------------------------------------------------- |
| +48.5% | +214.00ms | 196.0% → 177.0% | 441.0ms → 655.0ms | 441 → 655 | `Visitor.visit` | `/venv/lib/python3.15/site-packages/black/nodes.py` |

##### `LineGenerator.visit_suite` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

| Change |     Delta |               % |              Time |   Samples | Caller          | Location                                            |
| -----: | --------: | --------------: | ----------------: | --------: | --------------- | --------------------------------------------------- |
| +50.1% | +228.00ms | 212.6% → 199.7% | 455.0ms → 683.0ms | 455 → 683 | `Visitor.visit` | `/venv/lib/python3.15/site-packages/black/nodes.py` |

##### `(garbage collector)` (`<unknown>`)

|   Change |     Delta |             % |              Time |   Samples | Caller                                            | Location                                                     |
| -------: | --------: | ------------: | ----------------: | --------: | ------------------------------------------------- | ------------------------------------------------------------ |
| +2400.0% | +120.00ms |  1.1% → 21.4% |   5.0ms → 125.0ms |   5 → 125 | `generate_comments`                               | `/venv/lib/python3.15/site-packages/black/comments.py`       |
|   +23.9% |  +69.00ms | 62.2% → 61.2% | 289.0ms → 358.0ms | 289 → 358 | `Parser._addtoken`                                | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py` |
|   -88.4% |  -61.00ms |  14.8% → 1.4% |    69.0ms → 8.0ms |    69 → 8 | `Visitor.visit`                                   | `/venv/lib/python3.15/site-packages/black/nodes.py`          |
|   -71.4% |  -10.00ms |   3.0% → 0.7% |    14.0ms → 4.0ms |    14 → 4 | `LineGenerator.visit_default`                     | `/venv/lib/python3.15/site-packages/black/linegen.py`        |
|  +400.0% |   +4.00ms |   0.2% → 0.9% |     1.0ms → 5.0ms |     1 → 5 | `BracketTracker.maybe_increment_lambda_arguments` | `/venv/lib/python3.15/site-packages/black/brackets.py`       |

##### `_get_module_details` (`<frozen runpy>`)

|  Change |    Delta |     % |            Time | Samples | Caller                | Location         |
| ------: | -------: | ----: | --------------: | ------: | --------------------- | ---------------- |
| +181.5% | +49.00ms | 50.0% | 27.0ms → 76.0ms | 27 → 76 | `_get_module_details` | `<frozen runpy>` |
| +181.5% | +49.00ms | 50.0% | 27.0ms → 76.0ms | 27 → 76 | `run_module`          | `<frozen runpy>` |

##### `_LoaderBasics.exec_module` (`<frozen importlib._bootstrap_external>`)

|  Change |     Delta |               % |              Time |   Samples | Caller           | Location                        |
| ------: | --------: | --------------: | ----------------: | --------: | ---------------- | ------------------------------- |
| +192.5% | +204.00ms | 302.9% → 326.3% | 106.0ms → 310.0ms | 106 → 310 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|  Change |     Delta |               % |              Time |   Samples | Caller           | Location                        |
| ------: | --------: | --------------: | ----------------: | --------: | ---------------- | ------------------------------- |
| +191.1% | +214.00ms | 386.2% → 397.6% | 112.0ms → 326.0ms | 112 → 326 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

|  Change |     Delta |               % |              Time |   Samples | Caller                    | Location                        |
| ------: | --------: | --------------: | ----------------: | --------: | ------------------------- | ------------------------------- |
| +190.8% | +208.00ms | 375.9% → 401.3% | 109.0ms → 317.0ms | 109 → 317 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|  Change |     Delta |               % |              Time |   Samples | Caller     | Location    |
| ------: | --------: | --------------: | ----------------: | --------: | ---------- | ----------- |
| +190.3% | +215.00ms | 403.6% → 426.0% | 113.0ms → 328.0ms | 113 → 328 | `(native)` | `<unknown>` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|  Change |     Delta |               % |             Time |  Samples | Caller                              | Location                                 |
| ------: | --------: | --------------: | ---------------: | -------: | ----------------------------------- | ---------------------------------------- |
| +193.9% | +190.00ms | 363.0% → 384.0% | 98.0ms → 288.0ms | 98 → 288 | `_LoaderBasics.exec_module`         | `<frozen importlib._bootstrap_external>` |
|  +40.0% |   +4.00ms |   37.0% → 18.7% |  10.0ms → 14.0ms |  10 → 14 | `_handle_fromlist`                  | `<frozen importlib._bootstrap>`          |
| +150.0% |   +3.00ms |     7.4% → 6.7% |    2.0ms → 5.0ms |    2 → 5 | `_find_and_load_unlocked`           | `<frozen importlib._bootstrap>`          |
| +100.0% |   +2.00ms |     7.4% → 5.3% |    2.0ms → 4.0ms |    2 → 4 | `ExtensionFileLoader.create_module` | `<frozen importlib._bootstrap_external>` |
| +100.0% |   +1.00ms |     3.7% → 2.7% |    1.0ms → 2.0ms |    1 → 2 | `ExtensionFileLoader.exec_module`   | `<frozen importlib._bootstrap_external>` |

##### `_process_class` (`/usr/local/lib/python3.15/dataclasses.py`)

|  Change |    Delta |      % |           Time | Samples | Caller                    | Location                                   |
| ------: | -------: | -----: | -------------: | ------: | ------------------------- | ------------------------------------------ |
| +316.7% | +19.00ms | 100.0% | 6.0ms → 25.0ms |  6 → 25 | `dataclass.<locals>.wrap` | `/usr/local/lib/python3.15/dataclasses.py` |

##### `dataclass.<locals>.wrap` (`/usr/local/lib/python3.15/dataclasses.py`)

|  Change |    Delta |             % |           Time | Samples | Caller      | Location                                                                   |
| ------: | -------: | ------------: | -------------: | ------: | ----------- | -------------------------------------------------------------------------- |
| +500.0% | +10.00ms | 33.3% → 48.0% | 2.0ms → 12.0ms |  2 → 12 | `<module>`  | `/venv/lib/python3.15/site-packages/pathspec/_backends/hyperscan/_base.py` |
|     new |  +8.00ms |  0.0% → 32.0% |    0ms → 8.0ms |   0 → 8 | `dataclass` | `/usr/local/lib/python3.15/dataclasses.py`                                 |
| +200.0% |  +2.00ms | 16.7% → 12.0% |  1.0ms → 3.0ms |   1 → 3 | `<module>`  | `/venv/lib/python3.15/site-packages/pathspec/_backends/re2/_base.py`       |
|     new |  +1.00ms |   0.0% → 4.0% |    0ms → 1.0ms |   0 → 1 | `<module>`  | `/venv/lib/python3.15/site-packages/pathspec/pattern.py`                   |
| removed |  -1.00ms |  16.7% → 0.0% |    1.0ms → 0ms |   1 → 0 | `<module>`  | `/venv/lib/python3.15/site-packages/pathspec/util.py`                      |

##### `parse` (`/usr/local/lib/python3.15/ast.py`)

| Change |    Delta |      % |            Time | Samples | Caller                  | Location                                              |
| -----: | -------: | -----: | --------------: | ------: | ----------------------- | ----------------------------------------------------- |
| +30.8% | +16.00ms | 100.0% | 52.0ms → 68.0ms | 52 → 68 | `_parse_single_version` | `/venv/lib/python3.15/site-packages/black/parsing.py` |

##### `SourceLoader.get_code` (`<frozen importlib._bootstrap_external>`)

|  Change |    Delta |      % |           Time | Samples | Caller                      | Location                                 |
| ------: | -------: | -----: | -------------: | ------: | --------------------------- | ---------------------------------------- |
| +150.0% | +12.00ms | 100.0% | 8.0ms → 20.0ms |  8 → 20 | `_LoaderBasics.exec_module` | `<frozen importlib._bootstrap_external>` |

##### `_FuncBuilder.add_fns_to_class` (`/usr/local/lib/python3.15/dataclasses.py`)

|  Change |    Delta |      % |           Time | Samples | Caller           | Location                                   |
| ------: | -------: | -----: | -------------: | ------: | ---------------- | ------------------------------------------ |
| +275.0% | +11.00ms | 100.0% | 4.0ms → 15.0ms |  4 → 15 | `_process_class` | `/usr/local/lib/python3.15/dataclasses.py` |

##### `dataclass` (`/usr/local/lib/python3.15/dataclasses.py`)

| Change |   Delta |            % |        Time | Samples | Caller     | Location                                               |
| -----: | ------: | -----------: | ----------: | ------: | ---------- | ------------------------------------------------------ |
|    new | +4.00ms | 0.0% → 50.0% | 0ms → 4.0ms |   0 → 4 | `<module>` | `/venv/lib/python3.15/site-packages/black/brackets.py` |
|    new | +2.00ms | 0.0% → 25.0% | 0ms → 2.0ms |   0 → 2 | `<module>` | `/venv/lib/python3.15/site-packages/black/mode.py`     |
|    new | +1.00ms | 0.0% → 12.5% | 0ms → 1.0ms |   0 → 1 | `<module>` | `/venv/lib/python3.15/site-packages/black/comments.py` |
|    new | +1.00ms | 0.0% → 12.5% | 0ms → 1.0ms |   0 → 1 | `<module>` | `/venv/lib/python3.15/site-packages/black/report.py`   |

##### `FileLoader.get_data` (`<frozen importlib._bootstrap_external>`)

| Change |   Delta |             % |        Time | Samples | Caller                  | Location                                 |
| -----: | ------: | ------------: | ----------: | ------: | ----------------------- | ---------------------------------------- |
|    new | +7.00ms | 0.0% → 100.0% | 0ms → 7.0ms |   0 → 7 | `SourceLoader.get_code` | `<frozen importlib._bootstrap_external>` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

| Change |   Delta |      % |           Time | Samples | Caller                  | Location                                 |
| -----: | ------: | -----: | -------------: | ------: | ----------------------- | ---------------------------------------- |
| +71.4% | +5.00ms | 100.0% | 7.0ms → 12.0ms |  7 → 12 | `SourceLoader.get_code` | `<frozen importlib._bootstrap_external>` |

##### `_compile` (`/usr/local/lib/python3.15/re/_compiler.py`)

| Change |    Delta |             % |         Time | Samples | Caller     | Location                                    |
| -----: | -------: | ------------: | -----------: | ------: | ---------- | ------------------------------------------- |
|    new | +11.00ms | 0.0% → 220.0% | 0ms → 11.0ms |  0 → 11 | `_compile` | `/usr/local/lib/python3.15/re/_compiler.py` |
|    new |  +2.00ms |  0.0% → 40.0% |  0ms → 2.0ms |   0 → 2 | `_code`    | `/usr/local/lib/python3.15/re/_compiler.py` |

##### `FileFinder.find_spec` (`<frozen importlib._bootstrap_external>`)

|  Change |   Delta |      % |          Time | Samples | Caller                 | Location                                 |
| ------: | ------: | -----: | ------------: | ------: | ---------------------- | ---------------------------------------- |
| +400.0% | +4.00ms | 100.0% | 1.0ms → 5.0ms |   1 → 5 | `PathFinder._get_spec` | `<frozen importlib._bootstrap_external>` |

##### `Line.is_complex_subscript` (`/venv/lib/python3.15/site-packages/black/lines.py`)

|  Change |   Delta |             % |        Time | Samples | Caller        | Location                                            |
| ------: | ------: | ------------: | ----------: | ------: | ------------- | --------------------------------------------------- |
| removed | -7.00ms | 100.0% → 0.0% | 7.0ms → 0ms |   7 → 0 | `Line.append` | `/venv/lib/python3.15/site-packages/black/lines.py` |

##### `__create_fn__.<locals>.__init__` (`<string>`)

| Change |   Delta |             % |            Time | Samples | Caller     | Location    |
| -----: | ------: | ------------: | --------------: | ------: | ---------- | ----------- |
| -50.0% | -4.00ms | 38.1% → 28.6% |   8.0ms → 4.0ms |   8 → 4 | `__init__` | `<unknown>` |
| -23.1% | -3.00ms | 61.9% → 71.4% | 13.0ms → 10.0ms | 13 → 10 | `(native)` | `<unknown>` |

##### `__init__` (`<unknown>`)

|  Change |   Delta |              % |          Time | Samples | Caller                            | Location                        |
| ------: | ------: | -------------: | ------------: | ------: | --------------------------------- | ------------------------------- |
|  -50.0% | -4.00ms | 88.9% → 100.0% | 8.0ms → 4.0ms |   8 → 4 | `__create_fn__.<locals>.__init__` | `<string>`                      |
| removed | -1.00ms |   11.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `_ModuleLock.acquire`             | `<frozen importlib._bootstrap>` |

##### `right_hand_split` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

| Change |   Delta |             % |          Time | Samples | Caller                         | Location                                              |
| -----: | ------: | ------------: | ------------: | ------: | ------------------------------ | ----------------------------------------------------- |
| -80.0% | -4.00ms | 55.6% → 25.0% | 5.0ms → 1.0ms |   5 → 1 | `transform_line.<locals>._rhs` | `/venv/lib/python3.15/site-packages/black/linegen.py` |
| -25.0% | -1.00ms | 44.4% → 75.0% | 4.0ms → 3.0ms |   4 → 3 | `(native)`                     | `<unknown>`                                           |

##### `transform_line.<locals>._rhs` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

| Change |   Delta |      % |          Time | Samples | Caller            | Location                                              |
| -----: | ------: | -----: | ------------: | ------: | ----------------- | ----------------------------------------------------- |
| -55.6% | -5.00ms | 100.0% | 9.0ms → 4.0ms |   9 → 4 | `run_transformer` | `/venv/lib/python3.15/site-packages/black/linegen.py` |

##### `run_transformer` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

| Change |   Delta |               % |            Time | Samples | Caller           | Location                                              |
| -----: | ------: | --------------: | --------------: | ------: | ---------------- | ----------------------------------------------------- |
| -11.8% | -4.00ms | 121.4% → 130.4% | 34.0ms → 30.0ms | 34 → 30 | `transform_line` | `/venv/lib/python3.15/site-packages/black/linegen.py` |

##### `convert_one_fmt_off_pair` (`/venv/lib/python3.15/site-packages/black/comments.py`)

| Change |   Delta |      % |            Time | Samples | Caller              | Location                                               |
| -----: | ------: | -----: | --------------: | ------: | ------------------- | ------------------------------------------------------ |
| -25.0% | -4.00ms | 100.0% | 16.0ms → 12.0ms | 16 → 12 | `normalize_fmt_off` | `/venv/lib/python3.15/site-packages/black/comments.py` |

##### `normalize_fmt_off` (`/venv/lib/python3.15/site-packages/black/comments.py`)

| Change |   Delta |      % |            Time | Samples | Caller             | Location                                               |
| -----: | ------: | -----: | --------------: | ------: | ------------------ | ------------------------------------------------------ |
| -25.0% | -4.00ms | 100.0% | 16.0ms → 12.0ms | 16 → 12 | `_format_str_once` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `_hugging_power_ops_line_to_string` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

| Change |   Delta |      % |           Time | Samples | Caller           | Location                                              |
| -----: | ------: | -----: | -------------: | ------: | ---------------- | ----------------------------------------------------- |
| -40.0% | -4.00ms | 100.0% | 10.0ms → 6.0ms |  10 → 6 | `transform_line` | `/venv/lib/python3.15/site-packages/black/linegen.py` |

##### `hug_power_op` (`/venv/lib/python3.15/site-packages/black/trans.py`)

|  Change |   Delta |             % |          Time | Samples | Caller                              | Location                                              |
| ------: | ------: | ------------: | ------------: | ------: | ----------------------------------- | ----------------------------------------------------- |
|  -33.3% | -2.00ms |         50.0% | 6.0ms → 4.0ms |   6 → 4 | `(native)`                          | `<unknown>`                                           |
| removed | -1.00ms |   8.3% → 0.0% |   1.0ms → 0ms |   1 → 0 | `_hugging_power_ops_line_to_string` | `/venv/lib/python3.15/site-packages/black/linegen.py` |
|  -20.0% | -1.00ms | 41.7% → 50.0% | 5.0ms → 4.0ms |   5 → 4 | `run_transformer`                   | `/venv/lib/python3.15/site-packages/black/linegen.py` |

##### `_first_right_hand_split` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|  Change |   Delta |              % |          Time | Samples | Caller                                  | Location                                              |
| ------: | ------: | -------------: | ------------: | ------: | --------------------------------------- | ----------------------------------------------------- |
|  -33.3% | -2.00ms | 85.7% → 100.0% | 6.0ms → 4.0ms |   6 → 4 | `right_hand_split`                      | `/venv/lib/python3.15/site-packages/black/linegen.py` |
| removed | -1.00ms |   14.3% → 0.0% |   1.0ms → 0ms |   1 → 0 | `_maybe_split_omitting_optional_parens` | `/venv/lib/python3.15/site-packages/black/linegen.py` |

##### `_maybe_split_omitting_optional_parens` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|  Change |   Delta |             % |        Time | Samples | Caller             | Location                                              |
| ------: | ------: | ------------: | ----------: | ------: | ------------------ | ----------------------------------------------------- |
| removed | -3.00ms | 100.0% → 0.0% | 3.0ms → 0ms |   3 → 0 | `right_hand_split` | `/venv/lib/python3.15/site-packages/black/linegen.py` |

##### `bracket_split_build_line` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

| Change |   Delta |      % |          Time | Samples | Caller                    | Location                                              |
| -----: | ------: | -----: | ------------: | ------: | ------------------------- | ----------------------------------------------------- |
| -50.0% | -3.00ms | 100.0% | 6.0ms → 3.0ms |   6 → 3 | `_first_right_hand_split` | `/venv/lib/python3.15/site-packages/black/linegen.py` |

##### `catch_warnings.__exit__` (`/usr/local/lib/python3.15/_py_warnings.py`)

| Change |   Delta |      % |          Time | Samples | Caller                  | Location                                              |
| -----: | ------: | -----: | ------------: | ------: | ----------------------- | ----------------------------------------------------- |
| -37.5% | -3.00ms | 100.0% | 8.0ms → 5.0ms |   8 → 5 | `_parse_single_version` | `/venv/lib/python3.15/site-packages/black/parsing.py` |

##### `<module>` (`/venv/lib/python3.15/site-packages/click/types.py`)

| Change |   Delta |      % |          Time | Samples | Caller     | Location    |
| -----: | ------: | -----: | ------------: | ------: | ---------- | ----------- |
| -66.7% | -2.00ms | 100.0% | 3.0ms → 1.0ms |   3 → 1 | `(native)` | `<unknown>` |

##### `ABCMeta.__new__` (`<frozen abc>`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location    |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ----------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `(native)` | `<unknown>` |

##### `LineGenerator.visit_STRING` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

| Change |   Delta |      % |          Time | Samples | Caller          | Location                                            |
| -----: | ------: | -----: | ------------: | ------: | --------------- | --------------------------------------------------- |
| -33.3% | -2.00ms | 100.0% | 6.0ms → 4.0ms |   6 → 4 | `Visitor.visit` | `/venv/lib/python3.15/site-packages/black/nodes.py` |

##### `_parse` (`/usr/local/lib/python3.15/re/_parser.py`)

| Change |   Delta |               % |          Time | Samples | Caller       | Location                                  |
| -----: | ------: | --------------: | ------------: | ------: | ------------ | ----------------------------------------- |
| -37.5% | -3.00ms | 160.0% → 166.7% | 8.0ms → 5.0ms |   8 → 5 | `_parse_sub` | `/usr/local/lib/python3.15/re/_parser.py` |

##### `transform_line` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

| Change |   Delta |             % |            Time | Samples | Caller             | Location                                               |
| -----: | ------: | ------------: | --------------: | ------: | ------------------ | ------------------------------------------------------ |
|  -4.4% | -2.00ms | 90.0% → 87.8% | 45.0ms → 43.0ms | 45 → 43 | `_format_str_once` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `<module>` (`/usr/local/lib/python3.15/difflib.py`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location    |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ----------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(native)` | `<unknown>` |

##### `<module>` (`/venv/lib/python3.15/site-packages/black/ranges.py`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location    |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ----------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(native)` | `<unknown>` |

##### `Leaf.clone` (`/venv/lib/python3.15/site-packages/blib2to3/pytree.py`)

| Change |   Delta |      % |          Time | Samples | Caller         | Location                                            |
| -----: | ------: | -----: | ------------: | ------: | -------------- | --------------------------------------------------- |
| -25.0% | -1.00ms | 100.0% | 4.0ms → 3.0ms |   4 → 3 | `hug_power_op` | `/venv/lib/python3.15/site-packages/black/trans.py` |

##### `Line.contains_uncollapsable_type_comments` (`/venv/lib/python3.15/site-packages/black/lines.py`)

|  Change |   Delta |             % |        Time | Samples | Caller           | Location                                              |
| ------: | ------: | ------------: | ----------: | ------: | ---------------- | ----------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `transform_line` | `/venv/lib/python3.15/site-packages/black/linegen.py` |

##### `Line.contains_unsplittable_type_ignore` (`/venv/lib/python3.15/site-packages/black/lines.py`)

|  Change |   Delta |             % |        Time | Samples | Caller           | Location                                              |
| ------: | ------: | ------------: | ----------: | ------: | ---------------- | ----------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `transform_line` | `/venv/lib/python3.15/site-packages/black/linegen.py` |

##### `LineGenerator.visit_decorators` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

| Change |   Delta |      % |          Time | Samples | Caller          | Location                                            |
| -----: | ------: | -----: | ------------: | ------: | --------------- | --------------------------------------------------- |
| -25.0% | -1.00ms | 100.0% | 4.0ms → 3.0ms |   4 → 3 | `Visitor.visit` | `/venv/lib/python3.15/site-packages/black/nodes.py` |

##### `LineGenerator.visit_factor` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|  Change |   Delta |             % |        Time | Samples | Caller          | Location                                            |
| ------: | ------: | ------------: | ----------: | ------: | --------------- | --------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `Visitor.visit` | `/venv/lib/python3.15/site-packages/black/nodes.py` |

##### `<module>` (`/usr/local/lib/python3.15/heapq.py`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location    |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ----------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(native)` | `<unknown>` |

##### `<module>` (`/usr/local/lib/python3.15/pkgutil.py`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location    |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ----------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(native)` | `<unknown>` |

##### `<module>` (`/usr/local/lib/python3.15/textwrap.py`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location    |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ----------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(native)` | `<unknown>` |

##### `<module>` (`/usr/local/lib/python3.15/tomllib/__init__.py`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location    |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ----------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(native)` | `<unknown>` |

##### `<module>` (`/usr/local/lib/python3.15/traceback.py`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location    |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ----------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(native)` | `<unknown>` |

##### `Logger.debug` (`/usr/local/lib/python3.15/logging/__init__.py`)

|  Change |   Delta |             % |        Time | Samples | Caller                | Location                                                      |
| ------: | ------: | ------------: | ----------: | ------: | --------------------- | ------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `Driver.parse_tokens` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `TextWrapper` (`/usr/local/lib/python3.15/textwrap.py`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location    |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ----------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(native)` | `<unknown>` |

##### `Tokenizer.__next` (`/usr/local/lib/python3.15/re/_parser.py`)

|  Change |   Delta |             % |        Time | Samples | Caller       | Location                                  |
| ------: | ------: | ------------: | ----------: | ------: | ------------ | ----------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `_parse_sub` | `/usr/local/lib/python3.15/re/_parser.py` |

##### `_get_field` (`/usr/local/lib/python3.15/dataclasses.py`)

|  Change |   Delta |             % |        Time | Samples | Caller           | Location                                   |
| ------: | ------: | ------------: | ----------: | ------: | ---------------- | ------------------------------------------ |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `_process_class` | `/usr/local/lib/python3.15/dataclasses.py` |

##### `_make_relax_case.<locals>._relax_case` (`<frozen importlib._bootstrap_external>`)

|  Change |   Delta |             % |        Time | Samples | Caller                 | Location                                 |
| ------: | ------: | ------------: | ----------: | ------: | ---------------------- | ---------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `FileFinder.find_spec` | `<frozen importlib._bootstrap_external>` |

##### `_sys_version` (`/usr/local/lib/python3.15/platform.py`)

|  Change |   Delta |             % |        Time | Samples | Caller                  | Location                                |
| ------: | ------: | ------------: | ----------: | ------: | ----------------------- | --------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `python_implementation` | `/usr/local/lib/python3.15/platform.py` |

##### `namedtuple` (`/usr/local/lib/python3.15/collections/__init__.py`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location                               |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | -------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `<module>` | `/usr/local/lib/python3.15/pkgutil.py` |

##### `python_implementation` (`/usr/local/lib/python3.15/platform.py`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location                                               |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------------------------------------------ |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `<module>` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `replace` (`/usr/local/lib/python3.15/dataclasses.py`)

|  Change |   Delta |             % |        Time | Samples | Caller                                  | Location                                              |
| ------: | ------: | ------------: | ----------: | ------: | --------------------------------------- | ----------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `_maybe_split_omitting_optional_parens` | `/venv/lib/python3.15/site-packages/black/linegen.py` |

##### `_parse_sub` (`/usr/local/lib/python3.15/re/_parser.py`)

| Change |   Delta |      % |          Time | Samples | Caller   | Location                                  |
| -----: | ------: | -----: | ------------: | ------: | -------- | ----------------------------------------- |
| -33.3% | -2.00ms | 200.0% | 6.0ms → 4.0ms |   6 → 4 | `_parse` | `/usr/local/lib/python3.15/re/_parser.py` |
| -33.3% | -1.00ms | 100.0% | 3.0ms → 2.0ms |   3 → 2 | `parse`  | `/usr/local/lib/python3.15/re/_parser.py` |

##### `parse` (`/usr/local/lib/python3.15/re/_parser.py`)

| Change |   Delta |      % |          Time | Samples | Caller    | Location                                    |
| -----: | ------: | -----: | ------------: | ------: | --------- | ------------------------------------------- |
| -33.3% | -1.00ms | 100.0% | 3.0ms → 2.0ms |   3 → 2 | `compile` | `/usr/local/lib/python3.15/re/_compiler.py` |

#### Callees

Callees with the largest change in contribution to each function's total time. Inlining can make callee attribution imprecise.

##### `(native)` (`<unknown>`)

| Change |     Delta |             % |          Time |       Samples | Callee                | Location                                               |
| -----: | --------: | ------------: | ------------: | ------------: | --------------------- | ------------------------------------------------------ |
| +33.9% | +401.00ms |        100.0% | 1.18s → 1.58s | 1,183 → 1,584 | `_run_module_as_main` | `<frozen runpy>`                                       |
| +33.9% | +401.00ms |        100.0% | 1.18s → 1.58s | 1,183 → 1,584 | `run_module`          | `<frozen runpy>`                                       |
| +30.4% | +352.00ms | 97.7% → 95.2% | 1.16s → 1.51s | 1,156 → 1,508 | `<module>`            | `/venv/lib/python3.15/site-packages/black/__main__.py` |
| +30.4% | +352.00ms | 97.7% → 95.2% | 1.16s → 1.51s | 1,156 → 1,508 | `Command.__call__`    | `/venv/lib/python3.15/site-packages/click/core.py`     |
| +30.4% | +352.00ms | 97.7% → 95.2% | 1.16s → 1.51s | 1,156 → 1,508 | `Command.main`        | `/venv/lib/python3.15/site-packages/click/core.py`     |

##### `_run_code` (`<frozen runpy>`)

| Change |     Delta |               % |          Time |       Samples | Callee     | Location    |
| -----: | --------: | --------------: | ------------: | ------------: | ---------- | ----------- |
| +32.2% | +753.00ms | 197.7% → 195.2% | 2.34s → 3.09s | 2,339 → 3,092 | `(native)` | `<unknown>` |

##### `_run_module_as_main` (`<frozen runpy>`)

| Change |     Delta |      % |          Time |       Samples | Callee      | Location         |
| -----: | --------: | -----: | ------------: | ------------: | ----------- | ---------------- |
| +33.9% | +401.00ms | 100.0% | 1.18s → 1.58s | 1,183 → 1,584 | `_run_code` | `<frozen runpy>` |

##### `run_module` (`<frozen runpy>`)

|  Change |     Delta |             % |            Time |       Samples | Callee                | Location         |
| ------: | --------: | ------------: | --------------: | ------------: | --------------------- | ---------------- |
|  +30.4% | +352.00ms | 97.7% → 95.2% |   1.16s → 1.51s | 1,156 → 1,508 | `_run_module_code`    | `<frozen runpy>` |
| +181.5% |  +49.00ms |   2.3% → 4.8% | 27.0ms → 76.0ms |       27 → 76 | `_get_module_details` | `<frozen runpy>` |

##### `<module>` (`/venv/lib/python3.15/site-packages/black/__main__.py`)

| Change |     Delta |      % |          Time |       Samples | Callee         | Location                                               |
| -----: | --------: | -----: | ------------: | ------------: | -------------- | ------------------------------------------------------ |
| +30.4% | +352.00ms | 100.0% | 1.16s → 1.51s | 1,156 → 1,508 | `patched_main` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Command.__call__` (`/venv/lib/python3.15/site-packages/click/core.py`)

| Change |     Delta |      % |          Time |       Samples | Callee     | Location    |
| -----: | --------: | -----: | ------------: | ------------: | ---------- | ----------- |
| +30.4% | +352.00ms | 100.0% | 1.16s → 1.51s | 1,156 → 1,508 | `(native)` | `<unknown>` |

##### `Command.invoke` (`/venv/lib/python3.15/site-packages/click/core.py`)

| Change |     Delta |      % |          Time |       Samples | Callee     | Location    |
| -----: | --------: | -----: | ------------: | ------------: | ---------- | ----------- |
| +30.4% | +352.00ms | 100.0% | 1.16s → 1.51s | 1,156 → 1,508 | `(native)` | `<unknown>` |

##### `Command.main` (`/venv/lib/python3.15/site-packages/click/core.py`)

| Change |     Delta |      % |          Time |       Samples | Callee           | Location                                           |
| -----: | --------: | -----: | ------------: | ------------: | ---------------- | -------------------------------------------------- |
| +30.4% | +352.00ms | 100.0% | 1.16s → 1.51s | 1,156 → 1,508 | `Command.invoke` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `Context.invoke` (`/venv/lib/python3.15/site-packages/click/core.py`)

| Change |     Delta |      % |          Time |       Samples | Callee                           | Location                                                 |
| -----: | --------: | -----: | ------------: | ------------: | -------------------------------- | -------------------------------------------------------- |
| +30.4% | +352.00ms | 100.0% | 1.16s → 1.51s | 1,156 → 1,508 | `pass_context.<locals>.new_func` | `/venv/lib/python3.15/site-packages/click/decorators.py` |

##### `_run_module_code` (`<frozen runpy>`)

| Change |     Delta |      % |          Time |       Samples | Callee      | Location         |
| -----: | --------: | -----: | ------------: | ------------: | ----------- | ---------------- |
| +30.4% | +352.00ms | 100.0% | 1.16s → 1.51s | 1,156 → 1,508 | `_run_code` | `<frozen runpy>` |

##### `main` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |     Delta |      % |          Time |       Samples | Callee         | Location                                               |
| -----: | --------: | -----: | ------------: | ------------: | -------------- | ------------------------------------------------------ |
| +30.4% | +352.00ms | 100.0% | 1.16s → 1.51s | 1,156 → 1,508 | `reformat_one` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `pass_context.<locals>.new_func` (`/venv/lib/python3.15/site-packages/click/decorators.py`)

| Change |     Delta |      % |          Time |       Samples | Callee | Location                                               |
| -----: | --------: | -----: | ------------: | ------------: | ------ | ------------------------------------------------------ |
| +30.4% | +352.00ms | 100.0% | 1.16s → 1.51s | 1,156 → 1,508 | `main` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `patched_main` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |     Delta |      % |          Time |       Samples | Callee     | Location    |
| -----: | --------: | -----: | ------------: | ------------: | ---------- | ----------- |
| +30.4% | +352.00ms | 100.0% | 1.16s → 1.51s | 1,156 → 1,508 | `(native)` | `<unknown>` |

##### `reformat_one` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |     Delta |              % |          Time |       Samples | Callee                 | Location                                               |
| -----: | --------: | -------------: | ------------: | ------------: | ---------------------- | ------------------------------------------------------ |
| +30.4% | +351.00ms | 100.0% → 99.9% | 1.16s → 1.51s | 1,156 → 1,507 | `format_file_in_place` | `/venv/lib/python3.15/site-packages/black/__init__.py` |
|    new |   +1.00ms |    0.0% → 0.1% |   0ms → 1.0ms |         0 → 1 | `Cache.write`          | `/venv/lib/python3.15/site-packages/black/cache.py`    |

##### `format_file_contents` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |     Delta |             % |              Time |   Samples | Callee                            | Location                                               |
| -----: | --------: | ------------: | ----------------: | --------: | --------------------------------- | ------------------------------------------------------ |
| +42.5% | +231.00ms | 47.0% → 51.4% | 543.0ms → 774.0ms | 543 → 774 | `format_str`                      | `/venv/lib/python3.15/site-packages/black/__init__.py` |
| +19.6% | +120.00ms | 53.0% → 48.6% | 612.0ms → 732.0ms | 612 → 732 | `check_stability_and_equivalence` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `format_file_in_place` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |     Delta |           % |          Time |       Samples | Callee                 | Location                                               |
| -----: | --------: | ----------: | ------------: | ------------: | ---------------------- | ------------------------------------------------------ |
| +30.4% | +351.00ms |       99.9% | 1.16s → 1.51s | 1,155 → 1,506 | `format_file_contents` | `/venv/lib/python3.15/site-packages/black/__init__.py` |
|    new |   +1.00ms | 0.0% → 0.1% |   0ms → 1.0ms |         0 → 1 | `decode_bytes`         | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `_format_str_once` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |     Delta |             % |              Time |   Samples | Callee                               | Location                                               |
| -----: | --------: | ------------: | ----------------: | --------: | ------------------------------------ | ------------------------------------------------------ |
| +26.2% | +162.00ms | 58.9% → 57.5% | 619.0ms → 781.0ms | 619 → 781 | `lib2to3_parse`                      | `/venv/lib/python3.15/site-packages/black/parsing.py`  |
| +54.7% | +122.00ms | 21.2% → 25.4% | 223.0ms → 345.0ms | 223 → 345 | `Visitor.visit`                      | `/venv/lib/python3.15/site-packages/black/nodes.py`    |
| +16.8% |  +17.00ms |   9.6% → 8.7% | 101.0ms → 118.0ms | 101 → 118 | `detect_target_versions`             | `/venv/lib/python3.15/site-packages/black/__init__.py` |
| +38.1% |   +8.00ms |   2.0% → 2.1% |   21.0ms → 29.0ms |   21 → 29 | `EmptyLineTracker.maybe_empty_lines` | `/venv/lib/python3.15/site-packages/black/lines.py`    |
| -25.0% |   -4.00ms |   1.5% → 0.9% |   16.0ms → 12.0ms |   16 → 12 | `normalize_fmt_off`                  | `/venv/lib/python3.15/site-packages/black/comments.py` |

##### `LineGenerator.visit_default` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|  Change |     Delta |               % |             Time |       Samples | Callee                  | Location                                               |
| ------: | --------: | --------------: | ---------------: | ------------: | ----------------------- | ------------------------------------------------------ |
|  +62.7% | +703.00ms | 388.2% → 337.3% |    1.12s → 1.83s | 1,122 → 1,825 | `Visitor.visit_default` | `/venv/lib/python3.15/site-packages/black/nodes.py`    |
| +930.8% | +121.00ms |    4.5% → 24.8% | 13.0ms → 134.0ms |      13 → 134 | `generate_comments`     | `/venv/lib/python3.15/site-packages/black/comments.py` |
|  +52.1% |  +25.00ms |   16.6% → 13.5% |  48.0ms → 73.0ms |       48 → 73 | `Line.append`           | `/venv/lib/python3.15/site-packages/black/lines.py`    |
|  -71.4% |  -10.00ms |     4.8% → 0.7% |   14.0ms → 4.0ms |        14 → 4 | `(garbage collector)`   | `<unknown>`                                            |
|  -33.3% |   -1.00ms |     1.0% → 0.4% |    3.0ms → 2.0ms |         3 → 2 | `LineGenerator.line`    | `/venv/lib/python3.15/site-packages/black/linegen.py`  |

##### `format_str` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |     Delta |             % |              Time |   Samples | Callee             | Location                                               |
| -----: | --------: | ------------: | ----------------: | --------: | ------------------ | ------------------------------------------------------ |
| +42.0% | +226.00ms | 99.1% → 98.7% | 538.0ms → 764.0ms | 538 → 764 | `_format_str_once` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Visitor.visit` (`/venv/lib/python3.15/site-packages/black/nodes.py`)

| Change |     Delta |               % |              Time |     Samples | Callee                            | Location                                              |
| -----: | --------: | --------------: | ----------------: | ----------: | --------------------------------- | ----------------------------------------------------- |
| +88.5% | +486.00ms | 106.4% → 144.6% |   549.0ms → 1.04s | 549 → 1,035 | `LineGenerator.visit_default`     | `/venv/lib/python3.15/site-packages/black/linegen.py` |
| +50.1% | +228.00ms |   88.2% → 95.4% | 455.0ms → 683.0ms |   455 → 683 | `LineGenerator.visit_suite`       | `/venv/lib/python3.15/site-packages/black/linegen.py` |
| +48.5% | +214.00ms |   85.5% → 91.5% | 441.0ms → 655.0ms |   441 → 655 | `LineGenerator.visit_stmt`        | `/venv/lib/python3.15/site-packages/black/linegen.py` |
| +59.6% | +127.00ms |   41.3% → 47.5% | 213.0ms → 340.0ms |   213 → 340 | `LineGenerator.visit_funcdef`     | `/venv/lib/python3.15/site-packages/black/linegen.py` |
| +70.5% | +110.00ms |   30.2% → 37.2% | 156.0ms → 266.0ms |   156 → 266 | `LineGenerator.visit_simple_stmt` | `/venv/lib/python3.15/site-packages/black/linegen.py` |

##### `lib2to3_parse` (`/venv/lib/python3.15/site-packages/black/parsing.py`)

| Change |     Delta |              % |              Time |   Samples | Callee                | Location                                                      |
| -----: | --------: | -------------: | ----------------: | --------: | --------------------- | ------------------------------------------------------------- |
| +26.0% | +161.00ms | 100.0% → 99.9% | 619.0ms → 780.0ms | 619 → 780 | `Driver.parse_string` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `Driver.parse_string` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

| Change |     Delta |      % |              Time |   Samples | Callee                | Location                                                      |
| -----: | --------: | -----: | ----------------: | --------: | --------------------- | ------------------------------------------------------------- |
| +26.0% | +161.00ms | 100.0% | 619.0ms → 780.0ms | 619 → 780 | `Driver.parse_tokens` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `Driver.parse_tokens` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

|  Change |     Delta |             % |              Time |   Samples | Callee                             | Location                                                      |
| ------: | --------: | ------------: | ----------------: | --------: | ---------------------------------- | ------------------------------------------------------------- |
|  +19.9% | +105.00ms | 85.3% → 81.2% | 528.0ms → 633.0ms | 528 → 633 | `Parser.addtoken`                  | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`  |
|  +64.3% |  +18.00ms |   4.5% → 5.9% |   28.0ms → 46.0ms |   28 → 46 | `(native)`                         | `<unknown>`                                                   |
|     new |  +11.00ms |   0.0% → 1.4% |      0ms → 11.0ms |    0 → 11 | `Driver._partially_consume_prefix` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
|  +26.7% |   +4.00ms |          2.4% |   15.0ms → 19.0ms |   15 → 19 | `(garbage collector)`              | `<unknown>`                                                   |
| removed |   -1.00ms |   0.2% → 0.0% |       1.0ms → 0ms |     1 → 0 | `Logger.debug`                     | `/usr/local/lib/python3.15/logging/__init__.py`               |

##### `LineGenerator.visit_stmt` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|  Change |     Delta |               % |              Time |   Samples | Callee                        | Location                                              |
| ------: | --------: | --------------: | ----------------: | --------: | ----------------------------- | ----------------------------------------------------- |
|  +43.2% | +183.00ms | 188.4% → 164.1% | 424.0ms → 607.0ms | 424 → 607 | `Visitor.visit`               | `/venv/lib/python3.15/site-packages/black/nodes.py`   |
| +375.0% |  +30.00ms |    3.6% → 10.3% |    8.0ms → 38.0ms |    8 → 38 | `normalize_invisible_parens`  | `/venv/lib/python3.15/site-packages/black/linegen.py` |
|  +25.0% |   +1.00ms |     1.8% → 1.4% |     4.0ms → 5.0ms |     4 → 5 | `LineGenerator.line`          | `/venv/lib/python3.15/site-packages/black/linegen.py` |
|     new |   +1.00ms |     0.0% → 0.3% |       0ms → 1.0ms |     0 → 1 | `LineGenerator.visit_default` | `/venv/lib/python3.15/site-packages/black/linegen.py` |

##### `LineGenerator.visit_suite` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

| Change |     Delta |               % |              Time |   Samples | Callee                        | Location                                              |
| -----: | --------: | --------------: | ----------------: | --------: | ----------------------------- | ----------------------------------------------------- |
| +50.1% | +228.00ms | 212.6% → 199.7% | 455.0ms → 683.0ms | 455 → 683 | `LineGenerator.visit_default` | `/venv/lib/python3.15/site-packages/black/linegen.py` |

##### `(garbage collector)` (`<unknown>`)

|  Change |   Delta |           % |        Time | Samples | Callee                | Location                                                      |
| ------: | ------: | ----------: | ----------: | ------: | --------------------- | ------------------------------------------------------------- |
| removed | -1.00ms | 0.2% → 0.0% | 1.0ms → 0ms |   1 → 0 | `TokenProxy.__next__` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `_get_module_details` (`<frozen runpy>`)

|  Change |    Delta |             % |            Time | Samples | Callee                | Location                  |
| ------: | -------: | ------------: | --------------: | ------: | --------------------- | ------------------------- |
| +181.5% | +49.00ms |         50.0% | 27.0ms → 76.0ms | 27 → 76 | `_get_module_details` | `<frozen runpy>`          |
| +177.8% | +48.00ms | 50.0% → 49.3% | 27.0ms → 75.0ms | 27 → 75 | `(native)`            | `<unknown>`               |
|     new |  +1.00ms |   0.0% → 0.7% |     0ms → 1.0ms |   0 → 1 | `find_spec`           | `<frozen importlib.util>` |

##### `_LoaderBasics.exec_module` (`<frozen importlib._bootstrap_external>`)

|  Change |     Delta |               % |             Time |  Samples | Callee                      | Location                                 |
| ------: | --------: | --------------: | ---------------: | -------: | --------------------------- | ---------------------------------------- |
| +193.9% | +190.00ms | 280.0% → 303.2% | 98.0ms → 288.0ms | 98 → 288 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`          |
| +150.0% |  +12.00ms |   22.9% → 21.1% |   8.0ms → 20.0ms |   8 → 20 | `SourceLoader.get_code`     | `<frozen importlib._bootstrap_external>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|  Change |     Delta |               % |              Time |   Samples | Callee                      | Location                        |
| ------: | --------: | --------------: | ----------------: | --------: | --------------------------- | ------------------------------- |
| +190.8% | +208.00ms | 375.9% → 386.6% | 109.0ms → 317.0ms | 109 → 317 | `_load_unlocked`            | `<frozen importlib._bootstrap>` |
| +150.0% |   +3.00ms |     6.9% → 6.1% |     2.0ms → 5.0ms |     2 → 5 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |
| +300.0% |   +3.00ms |     3.4% → 4.9% |     1.0ms → 4.0ms |     1 → 4 | `_find_spec`                | `<frozen importlib._bootstrap>` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

|  Change |     Delta |               % |              Time |   Samples | Callee                            | Location                                 |
| ------: | --------: | --------------: | ----------------: | --------: | --------------------------------- | ---------------------------------------- |
| +192.5% | +204.00ms | 365.5% → 392.4% | 106.0ms → 310.0ms | 106 → 310 | `_LoaderBasics.exec_module`       | `<frozen importlib._bootstrap_external>` |
| +100.0% |   +2.00ms |     6.9% → 5.1% |     2.0ms → 4.0ms |     2 → 4 | `module_from_spec`                | `<frozen importlib._bootstrap>`          |
| +100.0% |   +1.00ms |     3.4% → 2.5% |     1.0ms → 2.0ms |     1 → 2 | `ExtensionFileLoader.exec_module` | `<frozen importlib._bootstrap_external>` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|  Change |     Delta |               % |              Time |   Samples | Callee                         | Location                        |
| ------: | --------: | --------------: | ----------------: | --------: | ------------------------------ | ------------------------------- |
| +191.1% | +214.00ms | 400.0% → 423.4% | 112.0ms → 326.0ms | 112 → 326 | `_find_and_load_unlocked`      | `<frozen importlib._bootstrap>` |
|     new |   +1.00ms |     0.0% → 1.3% |       0ms → 1.0ms |     0 → 1 | `_ModuleLockManager.__enter__` | `<frozen importlib._bootstrap>` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|  Change |     Delta |               % |              Time |   Samples | Callee                | Location    |
| ------: | --------: | --------------: | ----------------: | --------: | --------------------- | ----------- |
| +181.7% | +198.00ms | 403.7% → 409.3% | 109.0ms → 307.0ms | 109 → 307 | `(native)`            | `<unknown>` |
| removed |   -1.00ms |     3.7% → 0.0% |       1.0ms → 0ms |     1 → 0 | `(garbage collector)` | `<unknown>` |

##### `_process_class` (`/usr/local/lib/python3.15/dataclasses.py`)

|  Change |    Delta |             % |           Time | Samples | Callee                          | Location                                   |
| ------: | -------: | ------------: | -------------: | ------: | ------------------------------- | ------------------------------------------ |
| +275.0% | +11.00ms | 66.7% → 60.0% | 4.0ms → 15.0ms |  4 → 15 | `_FuncBuilder.add_fns_to_class` | `/usr/local/lib/python3.15/dataclasses.py` |
| removed |  -1.00ms |  16.7% → 0.0% |    1.0ms → 0ms |   1 → 0 | `_get_field`                    | `/usr/local/lib/python3.15/dataclasses.py` |
|     new |  +1.00ms |   0.0% → 4.0% |    0ms → 1.0ms |   0 → 1 | `_get_type_from_annotation`     | `/usr/local/lib/python3.15/dataclasses.py` |

##### `dataclass.<locals>.wrap` (`/usr/local/lib/python3.15/dataclasses.py`)

|  Change |    Delta |      % |           Time | Samples | Callee           | Location                                   |
| ------: | -------: | -----: | -------------: | ------: | ---------------- | ------------------------------------------ |
| +316.7% | +19.00ms | 100.0% | 6.0ms → 25.0ms |  6 → 25 | `_process_class` | `/usr/local/lib/python3.15/dataclasses.py` |

##### `SourceLoader.get_code` (`<frozen importlib._bootstrap_external>`)

| Change |   Delta |             % |           Time | Samples | Callee                    | Location                                 |
| -----: | ------: | ------------: | -------------: | ------: | ------------------------- | ---------------------------------------- |
|    new | +7.00ms |  0.0% → 35.0% |    0ms → 7.0ms |   0 → 7 | `FileLoader.get_data`     | `<frozen importlib._bootstrap_external>` |
| +71.4% | +5.00ms | 87.5% → 60.0% | 7.0ms → 12.0ms |  7 → 12 | `_compile_bytecode`       | `<frozen importlib._bootstrap_external>` |
|    new | +1.00ms |   0.0% → 5.0% |    0ms → 1.0ms |   0 → 1 | `_validate_timestamp_pyc` | `<frozen importlib._bootstrap_external>` |

##### `_FuncBuilder.add_fns_to_class` (`/usr/local/lib/python3.15/dataclasses.py`)

| Change |   Delta |            % |        Time | Samples | Callee     | Location    |
| -----: | ------: | -----------: | ----------: | ------: | ---------- | ----------- |
|    new | +3.00ms | 0.0% → 20.0% | 0ms → 3.0ms |   0 → 3 | `(native)` | `<unknown>` |

##### `dataclass` (`/usr/local/lib/python3.15/dataclasses.py`)

| Change |   Delta |             % |        Time | Samples | Callee                    | Location                                   |
| -----: | ------: | ------------: | ----------: | ------: | ------------------------- | ------------------------------------------ |
|    new | +8.00ms | 0.0% → 100.0% | 0ms → 8.0ms |   0 → 8 | `dataclass.<locals>.wrap` | `/usr/local/lib/python3.15/dataclasses.py` |

##### `_compile` (`/usr/local/lib/python3.15/re/_compiler.py`)

| Change |    Delta |             % |         Time | Samples | Callee     | Location                                    |
| -----: | -------: | ------------: | -----------: | ------: | ---------- | ------------------------------------------- |
|    new | +11.00ms | 0.0% → 220.0% | 0ms → 11.0ms |  0 → 11 | `_compile` | `/usr/local/lib/python3.15/re/_compiler.py` |

##### `FileFinder.find_spec` (`<frozen importlib._bootstrap_external>`)

|  Change |   Delta |             % |        Time | Samples | Callee                                  | Location                                 |
| ------: | ------: | ------------: | ----------: | ------: | --------------------------------------- | ---------------------------------------- |
|     new | +3.00ms |  0.0% → 60.0% | 0ms → 3.0ms |   0 → 3 | `_path_isfile`                          | `<frozen importlib._bootstrap_external>` |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `_make_relax_case.<locals>._relax_case` | `<frozen importlib._bootstrap_external>` |
|     new | +1.00ms |  0.0% → 20.0% | 0ms → 1.0ms |   0 → 1 | `_path_stat`                            | `<frozen importlib._bootstrap_external>` |

##### `__create_fn__.<locals>.__init__` (`<string>`)

| Change |   Delta |             % |           Time | Samples | Callee                | Location    |
| -----: | ------: | ------------: | -------------: | ------: | --------------------- | ----------- |
| -50.0% | -4.00ms | 38.1% → 28.6% |  8.0ms → 4.0ms |   8 → 4 | `__init__`            | `<unknown>` |
| -27.3% | -3.00ms | 52.4% → 57.1% | 11.0ms → 8.0ms |  11 → 8 | `(garbage collector)` | `<unknown>` |

##### `__init__` (`<unknown>`)

| Change |   Delta |              % |          Time | Samples | Callee                            | Location   |
| -----: | ------: | -------------: | ------------: | ------: | --------------------------------- | ---------- |
| -50.0% | -4.00ms | 88.9% → 100.0% | 8.0ms → 4.0ms |   8 → 4 | `__create_fn__.<locals>.__init__` | `<string>` |

##### `right_hand_split` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|  Change |   Delta |              % |          Time | Samples | Callee                                  | Location                                              |
| ------: | ------: | -------------: | ------------: | ------: | --------------------------------------- | ----------------------------------------------------- |
| removed | -3.00ms |   33.3% → 0.0% |   3.0ms → 0ms |   3 → 0 | `_maybe_split_omitting_optional_parens` | `/venv/lib/python3.15/site-packages/black/linegen.py` |
|  -33.3% | -2.00ms | 66.7% → 100.0% | 6.0ms → 4.0ms |   6 → 4 | `_first_right_hand_split`               | `/venv/lib/python3.15/site-packages/black/linegen.py` |

##### `transform_line.<locals>._rhs` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

| Change |   Delta |             % |          Time | Samples | Callee             | Location                                              |
| -----: | ------: | ------------: | ------------: | ------: | ------------------ | ----------------------------------------------------- |
| -80.0% | -4.00ms | 55.6% → 25.0% | 5.0ms → 1.0ms |   5 → 1 | `right_hand_split` | `/venv/lib/python3.15/site-packages/black/linegen.py` |
| -25.0% | -1.00ms | 44.4% → 75.0% | 4.0ms → 3.0ms |   4 → 3 | `(native)`         | `<unknown>`                                           |

##### `run_transformer` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|  Change |   Delta |             % |          Time | Samples | Callee                                             | Location                                               |
| ------: | ------: | ------------: | ------------: | ------: | -------------------------------------------------- | ------------------------------------------------------ |
|  -55.6% | -5.00ms | 32.1% → 17.4% | 9.0ms → 4.0ms |   9 → 4 | `transform_line.<locals>._rhs`                     | `/venv/lib/python3.15/site-packages/black/linegen.py`  |
| +200.0% | +2.00ms |  3.6% → 13.0% | 1.0ms → 3.0ms |   1 → 3 | `dont_increase_indentation.<locals>.split_wrapper` | `/venv/lib/python3.15/site-packages/black/linegen.py`  |
|     new | +1.00ms |   0.0% → 4.3% |   0ms → 1.0ms |   0 → 1 | `BracketTracker.mark`                              | `/venv/lib/python3.15/site-packages/black/brackets.py` |
|  -20.0% | -1.00ms | 17.9% → 17.4% | 5.0ms → 4.0ms |   5 → 4 | `hug_power_op`                                     | `/venv/lib/python3.15/site-packages/black/trans.py`    |

##### `normalize_fmt_off` (`/venv/lib/python3.15/site-packages/black/comments.py`)

| Change |   Delta |      % |            Time | Samples | Callee                     | Location                                               |
| -----: | ------: | -----: | --------------: | ------: | -------------------------- | ------------------------------------------------------ |
| -25.0% | -4.00ms | 100.0% | 16.0ms → 12.0ms | 16 → 12 | `convert_one_fmt_off_pair` | `/venv/lib/python3.15/site-packages/black/comments.py` |

##### `_hugging_power_ops_line_to_string` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|  Change |   Delta |             % |          Time | Samples | Callee                                | Location                                            |
| ------: | ------: | ------------: | ------------: | ------: | ------------------------------------- | --------------------------------------------------- |
|  -33.3% | -2.00ms | 60.0% → 66.7% | 6.0ms → 4.0ms |   6 → 4 | `(native)`                            | `<unknown>`                                         |
| removed | -1.00ms |  10.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `EmptyLineTracker._maybe_empty_lines` | `/venv/lib/python3.15/site-packages/black/lines.py` |
| removed | -1.00ms |  10.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `hug_power_op`                        | `/venv/lib/python3.15/site-packages/black/trans.py` |

##### `hug_power_op` (`/venv/lib/python3.15/site-packages/black/trans.py`)

| Change |   Delta |             % |          Time | Samples | Callee                                    | Location                                                |
| -----: | ------: | ------------: | ------------: | ------: | ----------------------------------------- | ------------------------------------------------------- |
| -66.7% | -4.00ms | 50.0% → 25.0% | 6.0ms → 2.0ms |   6 → 2 | `(garbage collector)`                     | `<unknown>`                                             |
| -25.0% | -1.00ms | 33.3% → 37.5% | 4.0ms → 3.0ms |   4 → 3 | `Leaf.clone`                              | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py` |
|    new | +1.00ms |  0.0% → 12.5% |   0ms → 1.0ms |   0 → 1 | `hug_power_op.<locals>.is_simple_operand` | `/venv/lib/python3.15/site-packages/black/trans.py`     |

##### `_first_right_hand_split` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

| Change |   Delta |             % |          Time | Samples | Callee                     | Location                                              |
| -----: | ------: | ------------: | ------------: | ------: | -------------------------- | ----------------------------------------------------- |
| -50.0% | -3.00ms | 85.7% → 75.0% | 6.0ms → 3.0ms |   6 → 3 | `bracket_split_build_line` | `/venv/lib/python3.15/site-packages/black/linegen.py` |

##### `_maybe_split_omitting_optional_parens` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|  Change |   Delta |            % |        Time | Samples | Callee                    | Location                                              |
| ------: | ------: | -----------: | ----------: | ------: | ------------------------- | ----------------------------------------------------- |
| removed | -1.00ms | 33.3% → 0.0% | 1.0ms → 0ms |   1 → 0 | `_first_right_hand_split` | `/venv/lib/python3.15/site-packages/black/linegen.py` |
| removed | -1.00ms | 33.3% → 0.0% | 1.0ms → 0ms |   1 → 0 | `replace`                 | `/usr/local/lib/python3.15/dataclasses.py`            |

##### `bracket_split_build_line` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|  Change |   Delta |            % |        Time | Samples | Callee     | Location    |
| ------: | ------: | -----------: | ----------: | ------: | ---------- | ----------- |
| removed | -1.00ms | 16.7% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(native)` | `<unknown>` |

##### `catch_warnings.__exit__` (`/usr/local/lib/python3.15/_py_warnings.py`)

| Change |   Delta |      % |          Time | Samples | Callee                | Location    |
| -----: | ------: | -----: | ------------: | ------: | --------------------- | ----------- |
| -37.5% | -3.00ms | 100.0% | 8.0ms → 5.0ms |   8 → 5 | `(garbage collector)` | `<unknown>` |

##### `<module>` (`/venv/lib/python3.15/site-packages/click/types.py`)

| Change |   Delta |      % |          Time | Samples | Callee     | Location    |
| -----: | ------: | -----: | ------------: | ------: | ---------- | ----------- |
| -66.7% | -2.00ms | 100.0% | 3.0ms → 1.0ms |   3 → 1 | `(native)` | `<unknown>` |

##### `ABCMeta.__new__` (`<frozen abc>`)

|  Change |   Delta |            % |        Time | Samples | Callee     | Location    |
| ------: | ------: | -----------: | ----------: | ------: | ---------- | ----------- |
| removed | -1.00ms | 50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(native)` | `<unknown>` |

##### `LineGenerator.visit_STRING` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|  Change |   Delta |             % |          Time | Samples | Callee                        | Location                                              |
| ------: | ------: | ------------: | ------------: | ------: | ----------------------------- | ----------------------------------------------------- |
| removed | -2.00ms |  33.3% → 0.0% |   2.0ms → 0ms |   2 → 0 | `LineGenerator.visit_default` | `/venv/lib/python3.15/site-packages/black/linegen.py` |
|     new | +2.00ms |  0.0% → 50.0% |   0ms → 2.0ms |   0 → 2 | `normalize_string_quotes`     | `/venv/lib/python3.15/site-packages/black/strings.py` |
|     new | +1.00ms |  0.0% → 25.0% |   0ms → 1.0ms |   0 → 1 | `Line.append`                 | `/venv/lib/python3.15/site-packages/black/lines.py`   |
| removed | -1.00ms |  16.7% → 0.0% |   1.0ms → 0ms |   1 → 0 | `fix_docstring`               | `/venv/lib/python3.15/site-packages/black/strings.py` |
|  -50.0% | -1.00ms | 33.3% → 25.0% | 2.0ms → 1.0ms |   2 → 1 | `is_docstring`                | `/venv/lib/python3.15/site-packages/black/nodes.py`   |

##### `_parse` (`/usr/local/lib/python3.15/re/_parser.py`)

| Change |   Delta |               % |          Time | Samples | Callee       | Location                                  |
| -----: | ------: | --------------: | ------------: | ------: | ------------ | ----------------------------------------- |
| -33.3% | -2.00ms | 120.0% → 133.3% | 6.0ms → 4.0ms |   6 → 4 | `_parse_sub` | `/usr/local/lib/python3.15/re/_parser.py` |

##### `transform_line` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

| Change |   Delta |             % |            Time | Samples | Callee                              | Location                                              |
| -----: | ------: | ------------: | --------------: | ------: | ----------------------------------- | ----------------------------------------------------- |
| -40.0% | -4.00ms | 20.0% → 12.2% |  10.0ms → 6.0ms |  10 → 6 | `_hugging_power_ops_line_to_string` | `/venv/lib/python3.15/site-packages/black/linegen.py` |
| -11.8% | -4.00ms | 68.0% → 61.2% | 34.0ms → 30.0ms | 34 → 30 | `run_transformer`                   | `/venv/lib/python3.15/site-packages/black/linegen.py` |
| -60.0% | -3.00ms |  10.0% → 4.1% |   5.0ms → 2.0ms |   5 → 2 | `(garbage collector)`               | `<unknown>`                                           |
|    new | +3.00ms |   0.0% → 6.1% |     0ms → 3.0ms |   0 → 3 | `(native)`                          | `<unknown>`                                           |
| +60.0% | +3.00ms | 10.0% → 16.3% |   5.0ms → 8.0ms |   5 → 8 | `line_to_string`                    | `/venv/lib/python3.15/site-packages/black/lines.py`   |

##### `<module>` (`/usr/local/lib/python3.15/difflib.py`)

|  Change |   Delta |             % |        Time | Samples | Callee     | Location    |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ----------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(native)` | `<unknown>` |

##### `<module>` (`/venv/lib/python3.15/site-packages/black/ranges.py`)

|  Change |   Delta |             % |        Time | Samples | Callee     | Location    |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ----------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(native)` | `<unknown>` |

##### `Leaf.clone` (`/venv/lib/python3.15/site-packages/blib2to3/pytree.py`)

| Change |   Delta |              % |          Time | Samples | Callee     | Location    |
| -----: | ------: | -------------: | ------------: | ------: | ---------- | ----------- |
| -50.0% | -2.00ms | 100.0% → 66.7% | 4.0ms → 2.0ms |   4 → 2 | `(native)` | `<unknown>` |

##### `Line.contains_uncollapsable_type_comments` (`/venv/lib/python3.15/site-packages/black/lines.py`)

|  Change |   Delta |             % |        Time | Samples | Callee                | Location    |
| ------: | ------: | ------------: | ----------: | ------: | --------------------- | ----------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(garbage collector)` | `<unknown>` |

##### `LineGenerator.visit_decorators` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

| Change |   Delta |      % |          Time | Samples | Callee          | Location                                            |
| -----: | ------: | -----: | ------------: | ------: | --------------- | --------------------------------------------------- |
| -25.0% | -1.00ms | 100.0% | 4.0ms → 3.0ms |   4 → 3 | `Visitor.visit` | `/venv/lib/python3.15/site-packages/black/nodes.py` |

##### `LineGenerator.visit_factor` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|  Change |   Delta |             % |        Time | Samples | Callee                        | Location                                              |
| ------: | ------: | ------------: | ----------: | ------: | ----------------------------- | ----------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `LineGenerator.visit_default` | `/venv/lib/python3.15/site-packages/black/linegen.py` |

##### `<module>` (`/usr/local/lib/python3.15/heapq.py`)

|  Change |   Delta |             % |        Time | Samples | Callee     | Location    |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ----------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(native)` | `<unknown>` |

##### `<module>` (`/usr/local/lib/python3.15/pkgutil.py`)

|  Change |   Delta |             % |        Time | Samples | Callee       | Location                                            |
| ------: | ------: | ------------: | ----------: | ------: | ------------ | --------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `namedtuple` | `/usr/local/lib/python3.15/collections/__init__.py` |

##### `<module>` (`/usr/local/lib/python3.15/textwrap.py`)

|  Change |   Delta |             % |        Time | Samples | Callee     | Location    |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ----------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(native)` | `<unknown>` |

##### `<module>` (`/usr/local/lib/python3.15/tomllib/__init__.py`)

|  Change |   Delta |             % |        Time | Samples | Callee     | Location    |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ----------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(native)` | `<unknown>` |

##### `<module>` (`/usr/local/lib/python3.15/traceback.py`)

|  Change |   Delta |             % |        Time | Samples | Callee     | Location    |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ----------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(native)` | `<unknown>` |

##### `TextWrapper` (`/usr/local/lib/python3.15/textwrap.py`)

|  Change |   Delta |             % |        Time | Samples | Callee    | Location                                   |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ------------------------------------------ |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `compile` | `/usr/local/lib/python3.15/re/__init__.py` |

##### `_sys_version` (`/usr/local/lib/python3.15/platform.py`)

|  Change |   Delta |             % |        Time | Samples | Callee    | Location                                   |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ------------------------------------------ |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `compile` | `/usr/local/lib/python3.15/re/__init__.py` |

##### `python_implementation` (`/usr/local/lib/python3.15/platform.py`)

|  Change |   Delta |             % |        Time | Samples | Callee         | Location                                |
| ------: | ------: | ------------: | ----------: | ------: | -------------- | --------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `_sys_version` | `/usr/local/lib/python3.15/platform.py` |

##### `_parse_sub` (`/usr/local/lib/python3.15/re/_parser.py`)

|  Change |   Delta |               % |          Time | Samples | Callee             | Location                                  |
| ------: | ------: | --------------: | ------------: | ------: | ------------------ | ----------------------------------------- |
|  -37.5% | -3.00ms | 266.7% → 250.0% | 8.0ms → 5.0ms |   8 → 5 | `_parse`           | `/usr/local/lib/python3.15/re/_parser.py` |
| removed | -1.00ms |    33.3% → 0.0% |   1.0ms → 0ms |   1 → 0 | `Tokenizer.__next` | `/usr/local/lib/python3.15/re/_parser.py` |

##### `parse` (`/usr/local/lib/python3.15/re/_parser.py`)

| Change |   Delta |      % |          Time | Samples | Callee       | Location                                  |
| -----: | ------: | -----: | ------------: | ------: | ------------ | ----------------------------------------- |
| -33.3% | -1.00ms | 100.0% | 3.0ms → 2.0ms |   3 → 2 | `_parse_sub` | `/usr/local/lib/python3.15/re/_parser.py` |
