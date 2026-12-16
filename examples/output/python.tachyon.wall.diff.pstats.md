# Sampling profile diff

Spent 1.34s → 1.67s (+328.00ms, +24.5%).

| Category          | Change |     Delta |             % |              Time |
| ----------------- | -----: | --------: | ------------: | ----------------: |
| Third-party       | +21.7% | +162.00ms | 55.8% → 54.6% | 748.0ms → 910.0ms |
| Garbage collector | +21.6% | +108.00ms | 37.2% → 36.4% | 499.0ms → 607.0ms |
| Standard library  | +63.0% |  +58.00ms |   6.9% → 9.0% |  92.0ms → 150.0ms |
| Ours              |   0.0% |       0ms |          0.1% |             1.0ms |

The cost of recursive calls may be overcounted.

## Hottest functions

### Self time

#### Regressions

Functions with the largest increase in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |             % |              Time | Function                               | Location                                                        |
| ------: | --------: | ------------: | ----------------: | -------------------------------------- | --------------------------------------------------------------- |
|  +21.6% | +108.00ms | 37.2% → 36.4% | 499.0ms → 607.0ms | `(garbage collector)`                  | `<unknown>`                                                     |
|  +58.2% |  +32.00ms |   4.1% → 5.2% |   55.0ms → 87.0ms | `parse`                                | `/usr/local/lib/python3.15/ast.py`                              |
| +625.0% |  +25.00ms |   0.3% → 1.7% |    4.0ms → 29.0ms | `Base.changed`                         | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`         |
|  +62.9% |  +22.00ms |   2.6% → 3.4% |   35.0ms → 57.0ms | `generate_tokens`                      | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py` |
| +100.0% |  +21.00ms |   1.6% → 2.5% |   21.0ms → 42.0ms | `_stringify_ast`                       | `/venv/lib/python3.15/site-packages/black/parsing.py`           |
|  +18.6% |  +19.00ms |   7.6% → 7.3% | 102.0ms → 121.0ms | `get_features_used`                    | `/venv/lib/python3.15/site-packages/black/__init__.py`          |
|   +9.0% |  +18.00ms | 15.0% → 13.1% | 201.0ms → 219.0ms | `Parser._addtoken`                     | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
| +115.4% |  +15.00ms |   1.0% → 1.7% |   13.0ms → 28.0ms | `_call_with_frames_removed`            | `<frozen importlib._bootstrap>`                                 |
|     new |   +9.00ms |   0.0% → 0.5% |       0ms → 9.0ms | `Line.__str__`                         | `/venv/lib/python3.15/site-packages/black/lines.py`             |
| +400.0% |   +8.00ms |   0.1% → 0.6% |    2.0ms → 10.0ms | `TokenProxy.__next__`                  | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`   |
| +160.0% |   +8.00ms |   0.4% → 0.8% |    5.0ms → 13.0ms | `convert`                              | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`         |
|  +35.0% |   +7.00ms |   1.5% → 1.6% |   20.0ms → 27.0ms | `Visitor.visit`                        | `/venv/lib/python3.15/site-packages/black/nodes.py`             |
| +700.0% |   +7.00ms |   0.1% → 0.5% |     1.0ms → 8.0ms | `_stringify_ast_with_new_parent`       | `/venv/lib/python3.15/site-packages/black/parsing.py`           |
|  +53.8% |   +7.00ms |   1.0% → 1.2% |   13.0ms → 20.0ms | `Parser.addtoken`                      | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  +54.5% |   +6.00ms |   0.8% → 1.0% |   11.0ms → 17.0ms | `Parser.push`                          | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
| +600.0% |   +6.00ms |   0.1% → 0.4% |     1.0ms → 7.0ms | `Node.update_sibling_maps`             | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`         |
| +600.0% |   +6.00ms |   0.1% → 0.4% |     1.0ms → 7.0ms | `wrap_in_parentheses`                  | `/venv/lib/python3.15/site-packages/black/nodes.py`             |
|     new |   +5.00ms |   0.0% → 0.3% |       0ms → 5.0ms | `Base.__new__`                         | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`         |
|  +66.7% |   +4.00ms |   0.4% → 0.6% |    6.0ms → 10.0ms | `transform_line`                       | `/venv/lib/python3.15/site-packages/black/linegen.py`           |
| +400.0% |   +4.00ms |   0.1% → 0.3% |     1.0ms → 5.0ms | `get_features_used.<locals>.<genexpr>` | `/venv/lib/python3.15/site-packages/black/__init__.py`          |

##### Third-party

|  Change |    Delta |             % |              Time | Function                               | Location                                                        |
| ------: | -------: | ------------: | ----------------: | -------------------------------------- | --------------------------------------------------------------- |
| +625.0% | +25.00ms |   0.3% → 1.7% |    4.0ms → 29.0ms | `Base.changed`                         | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`         |
|  +62.9% | +22.00ms |   2.6% → 3.4% |   35.0ms → 57.0ms | `generate_tokens`                      | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py` |
| +100.0% | +21.00ms |   1.6% → 2.5% |   21.0ms → 42.0ms | `_stringify_ast`                       | `/venv/lib/python3.15/site-packages/black/parsing.py`           |
|  +18.6% | +19.00ms |   7.6% → 7.3% | 102.0ms → 121.0ms | `get_features_used`                    | `/venv/lib/python3.15/site-packages/black/__init__.py`          |
|   +9.0% | +18.00ms | 15.0% → 13.1% | 201.0ms → 219.0ms | `Parser._addtoken`                     | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|     new |  +9.00ms |   0.0% → 0.5% |       0ms → 9.0ms | `Line.__str__`                         | `/venv/lib/python3.15/site-packages/black/lines.py`             |
| +400.0% |  +8.00ms |   0.1% → 0.6% |    2.0ms → 10.0ms | `TokenProxy.__next__`                  | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`   |
| +160.0% |  +8.00ms |   0.4% → 0.8% |    5.0ms → 13.0ms | `convert`                              | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`         |
|  +35.0% |  +7.00ms |   1.5% → 1.6% |   20.0ms → 27.0ms | `Visitor.visit`                        | `/venv/lib/python3.15/site-packages/black/nodes.py`             |
| +700.0% |  +7.00ms |   0.1% → 0.5% |     1.0ms → 8.0ms | `_stringify_ast_with_new_parent`       | `/venv/lib/python3.15/site-packages/black/parsing.py`           |
|  +53.8% |  +7.00ms |   1.0% → 1.2% |   13.0ms → 20.0ms | `Parser.addtoken`                      | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
|  +54.5% |  +6.00ms |   0.8% → 1.0% |   11.0ms → 17.0ms | `Parser.push`                          | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
| +600.0% |  +6.00ms |   0.1% → 0.4% |     1.0ms → 7.0ms | `Node.update_sibling_maps`             | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`         |
| +600.0% |  +6.00ms |   0.1% → 0.4% |     1.0ms → 7.0ms | `wrap_in_parentheses`                  | `/venv/lib/python3.15/site-packages/black/nodes.py`             |
|     new |  +5.00ms |   0.0% → 0.3% |       0ms → 5.0ms | `Base.__new__`                         | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`         |
|  +66.7% |  +4.00ms |   0.4% → 0.6% |    6.0ms → 10.0ms | `transform_line`                       | `/venv/lib/python3.15/site-packages/black/linegen.py`           |
| +400.0% |  +4.00ms |   0.1% → 0.3% |     1.0ms → 5.0ms | `get_features_used.<locals>.<genexpr>` | `/venv/lib/python3.15/site-packages/black/__init__.py`          |
|  +40.0% |  +4.00ms |   0.7% → 0.8% |   10.0ms → 14.0ms | `assert_equivalent`                    | `/venv/lib/python3.15/site-packages/black/__init__.py`          |
|  +66.7% |  +4.00ms |   0.4% → 0.6% |    6.0ms → 10.0ms | `check_stability_and_equivalence`      | `/venv/lib/python3.15/site-packages/black/__init__.py`          |
|     new |  +4.00ms |   0.0% → 0.2% |       0ms → 4.0ms | `Leaf.__init__`                        | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`         |

##### Garbage collector

| Change |     Delta |             % |              Time | Function              | Location    |
| -----: | --------: | ------------: | ----------------: | --------------------- | ----------- |
| +21.6% | +108.00ms | 37.2% → 36.4% | 499.0ms → 607.0ms | `(garbage collector)` | `<unknown>` |

##### Standard library

|  Change |    Delta |           % |            Time | Function                                   | Location                                        |
| ------: | -------: | ----------: | --------------: | ------------------------------------------ | ----------------------------------------------- |
|  +58.2% | +32.00ms | 4.1% → 5.2% | 55.0ms → 87.0ms | `parse`                                    | `/usr/local/lib/python3.15/ast.py`              |
| +115.4% | +15.00ms | 1.0% → 1.7% | 13.0ms → 28.0ms | `_call_with_frames_removed`                | `<frozen importlib._bootstrap>`                 |
|     new |  +3.00ms | 0.0% → 0.2% |     0ms → 3.0ms | `_path_stat`                               | `<frozen importlib._bootstrap_external>`        |
|  +40.0% |  +2.00ms |        0.4% |   5.0ms → 7.0ms | `_FuncBuilder.add_fns_to_class`            | `/usr/local/lib/python3.15/dataclasses.py`      |
|     new |  +2.00ms | 0.0% → 0.1% |     0ms → 2.0ms | `FileFinder.find_spec`                     | `<frozen importlib._bootstrap_external>`        |
| +100.0% |  +1.00ms |        0.1% |   1.0ms → 2.0ms | `_parse`                                   | `/usr/local/lib/python3.15/re/_parser.py`       |
|     new |  +1.00ms | 0.0% → 0.1% |     0ms → 1.0ms | `dataclass.<locals>.wrap`                  | `/usr/local/lib/python3.15/dataclasses.py`      |
|     new |  +1.00ms | 0.0% → 0.1% |     0ms → 1.0ms | `_validate_timestamp_pyc`                  | `<frozen importlib._bootstrap_external>`        |
|     new |  +1.00ms | 0.0% → 0.1% |     0ms → 1.0ms | `_path_join`                               | `<frozen importlib._bootstrap_external>`        |
|     new |  +1.00ms | 0.0% → 0.1% |     0ms → 1.0ms | `EnumType.__new__`                         | `/usr/local/lib/python3.15/enum.py`             |
|     new |  +1.00ms | 0.0% → 0.1% |     0ms → 1.0ms | `_compile`                                 | `/usr/local/lib/python3.15/re/_compiler.py`     |
|     new |  +1.00ms | 0.0% → 0.1% |     0ms → 1.0ms | `SourceFileLoader.path_stats`              | `<frozen importlib._bootstrap_external>`        |
|     new |  +1.00ms | 0.0% → 0.1% |     0ms → 1.0ms | `_init_fn`                                 | `/usr/local/lib/python3.15/dataclasses.py`      |
|     new |  +1.00ms | 0.0% → 0.1% |     0ms → 1.0ms | `_get_dunder_annotations`                  | `/usr/local/lib/python3.15/annotationlib.py`    |
|     new |  +1.00ms | 0.0% → 0.1% |     0ms → 1.0ms | `_fields_in_init_order.<locals>.<genexpr>` | `/usr/local/lib/python3.15/dataclasses.py`      |
|     new |  +1.00ms | 0.0% → 0.1% |     0ms → 1.0ms | `State.closegroup`                         | `/usr/local/lib/python3.15/re/_parser.py`       |
|     new |  +1.00ms | 0.0% → 0.1% |     0ms → 1.0ms | `isfile`                                   | `<frozen genericpath>`                          |
|     new |  +1.00ms | 0.0% → 0.1% |     0ms → 1.0ms | `Logger.isEnabledFor`                      | `/usr/local/lib/python3.15/logging/__init__.py` |

#### Improvements

Functions with the largest decrease in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |    Delta |           % |            Time | Function                             | Location                                                      |
| ------: | -------: | ----------: | --------------: | ------------------------------------ | ------------------------------------------------------------- |
|  -57.7% | -15.00ms | 1.9% → 0.7% | 26.0ms → 11.0ms | `Parser.shift`                       | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`  |
|  -66.7% |  -6.00ms | 0.7% → 0.2% |   9.0ms → 3.0ms | `Visitor.visit_default`              | `/venv/lib/python3.15/site-packages/black/nodes.py`           |
|  -60.0% |  -6.00ms | 0.7% → 0.2% |  10.0ms → 4.0ms | `LineGenerator.visit_default`        | `/venv/lib/python3.15/site-packages/black/linegen.py`         |
|  -85.7% |  -6.00ms | 0.5% → 0.1% |   7.0ms → 1.0ms | `LineGenerator.visit_simple_stmt`    | `/venv/lib/python3.15/site-packages/black/linegen.py`         |
|  -36.4% |  -4.00ms | 0.8% → 0.4% |  11.0ms → 7.0ms | `EmptyLineTracker.maybe_empty_lines` | `/venv/lib/python3.15/site-packages/black/lines.py`           |
| removed |  -4.00ms | 0.3% → 0.0% |     4.0ms → 0ms | `is_docstring`                       | `/venv/lib/python3.15/site-packages/black/nodes.py`           |
|  -18.2% |  -4.00ms | 1.6% → 1.1% | 22.0ms → 18.0ms | `Line.append`                        | `/venv/lib/python3.15/site-packages/black/lines.py`           |
|   -5.6% |  -3.00ms | 4.0% → 3.1% | 54.0ms → 51.0ms | `Driver.parse_tokens`                | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
|  -25.0% |  -3.00ms | 0.9% → 0.5% |  12.0ms → 9.0ms | `normalize_invisible_parens`         | `/venv/lib/python3.15/site-packages/black/linegen.py`         |
| removed |  -3.00ms | 0.2% → 0.0% |     3.0ms → 0ms | `hug_power_op`                       | `/venv/lib/python3.15/site-packages/black/trans.py`           |
| removed |  -3.00ms | 0.2% → 0.0% |     3.0ms → 0ms | `prev_siblings_are`                  | `/venv/lib/python3.15/site-packages/black/nodes.py`           |
|  -21.4% |  -3.00ms | 1.0% → 0.7% | 14.0ms → 11.0ms | `convert_one_fmt_off_pair`           | `/venv/lib/python3.15/site-packages/black/comments.py`        |
| removed |  -2.00ms | 0.1% → 0.0% |     2.0ms → 0ms | `LineGenerator.visit_stmt`           | `/venv/lib/python3.15/site-packages/black/linegen.py`         |
| removed |  -2.00ms | 0.1% → 0.0% |     2.0ms → 0ms | `delimiter_split`                    | `/venv/lib/python3.15/site-packages/black/linegen.py`         |
| removed |  -1.00ms | 0.1% → 0.0% |     1.0ms → 0ms | `parse`                              | `/usr/local/lib/python3.15/re/_parser.py`                     |
| removed |  -1.00ms | 0.1% → 0.0% |     1.0ms → 0ms | `compile`                            | `/usr/local/lib/python3.15/re/_compiler.py`                   |
| removed |  -1.00ms | 0.1% → 0.0% |     1.0ms → 0ms | `ABCMeta.__new__`                    | `<frozen abc>`                                                |
| removed |  -1.00ms | 0.1% → 0.0% |     1.0ms → 0ms | `<module>`                           | `/venv/lib/python3.15/site-packages/mypy_extensions.py`       |
| removed |  -1.00ms | 0.1% → 0.0% |     1.0ms → 0ms | `<module>`                           | `/usr/local/lib/python3.15/pickle.py`                         |
| removed |  -1.00ms | 0.1% → 0.0% |     1.0ms → 0ms | `_find_spec`                         | `<frozen importlib._bootstrap>`                               |

##### Third-party

|  Change |    Delta |           % |            Time | Function                             | Location                                                      |
| ------: | -------: | ----------: | --------------: | ------------------------------------ | ------------------------------------------------------------- |
|  -57.7% | -15.00ms | 1.9% → 0.7% | 26.0ms → 11.0ms | `Parser.shift`                       | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`  |
|  -66.7% |  -6.00ms | 0.7% → 0.2% |   9.0ms → 3.0ms | `Visitor.visit_default`              | `/venv/lib/python3.15/site-packages/black/nodes.py`           |
|  -60.0% |  -6.00ms | 0.7% → 0.2% |  10.0ms → 4.0ms | `LineGenerator.visit_default`        | `/venv/lib/python3.15/site-packages/black/linegen.py`         |
|  -85.7% |  -6.00ms | 0.5% → 0.1% |   7.0ms → 1.0ms | `LineGenerator.visit_simple_stmt`    | `/venv/lib/python3.15/site-packages/black/linegen.py`         |
|  -36.4% |  -4.00ms | 0.8% → 0.4% |  11.0ms → 7.0ms | `EmptyLineTracker.maybe_empty_lines` | `/venv/lib/python3.15/site-packages/black/lines.py`           |
| removed |  -4.00ms | 0.3% → 0.0% |     4.0ms → 0ms | `is_docstring`                       | `/venv/lib/python3.15/site-packages/black/nodes.py`           |
|  -18.2% |  -4.00ms | 1.6% → 1.1% | 22.0ms → 18.0ms | `Line.append`                        | `/venv/lib/python3.15/site-packages/black/lines.py`           |
|   -5.6% |  -3.00ms | 4.0% → 3.1% | 54.0ms → 51.0ms | `Driver.parse_tokens`                | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
|  -25.0% |  -3.00ms | 0.9% → 0.5% |  12.0ms → 9.0ms | `normalize_invisible_parens`         | `/venv/lib/python3.15/site-packages/black/linegen.py`         |
| removed |  -3.00ms | 0.2% → 0.0% |     3.0ms → 0ms | `hug_power_op`                       | `/venv/lib/python3.15/site-packages/black/trans.py`           |
| removed |  -3.00ms | 0.2% → 0.0% |     3.0ms → 0ms | `prev_siblings_are`                  | `/venv/lib/python3.15/site-packages/black/nodes.py`           |
|  -21.4% |  -3.00ms | 1.0% → 0.7% | 14.0ms → 11.0ms | `convert_one_fmt_off_pair`           | `/venv/lib/python3.15/site-packages/black/comments.py`        |
| removed |  -2.00ms | 0.1% → 0.0% |     2.0ms → 0ms | `LineGenerator.visit_stmt`           | `/venv/lib/python3.15/site-packages/black/linegen.py`         |
| removed |  -2.00ms | 0.1% → 0.0% |     2.0ms → 0ms | `delimiter_split`                    | `/venv/lib/python3.15/site-packages/black/linegen.py`         |
| removed |  -1.00ms | 0.1% → 0.0% |     1.0ms → 0ms | `<module>`                           | `/venv/lib/python3.15/site-packages/mypy_extensions.py`       |
| removed |  -1.00ms | 0.1% → 0.0% |     1.0ms → 0ms | `DFAState.__eq__`                    | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py`   |
| removed |  -1.00ms | 0.1% → 0.0% |     1.0ms → 0ms | `ParserGenerator.simplify_dfa`       | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py`   |
| removed |  -1.00ms | 0.1% → 0.0% |     1.0ms → 0ms | `ParserGenerator.__init__`           | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py`   |
|  -25.0% |  -1.00ms | 0.3% → 0.2% |   4.0ms → 3.0ms | `ParserGenerator.make_label`         | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py`   |
| removed |  -1.00ms | 0.1% → 0.0% |     1.0ms → 0ms | `ParserGenerator.make_first`         | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py`   |

##### Standard library

|  Change |   Delta |           % |        Time | Function              | Location                                        |
| ------: | ------: | ----------: | ----------: | --------------------- | ----------------------------------------------- |
| removed | -1.00ms | 0.1% → 0.0% | 1.0ms → 0ms | `parse`               | `/usr/local/lib/python3.15/re/_parser.py`       |
| removed | -1.00ms | 0.1% → 0.0% | 1.0ms → 0ms | `compile`             | `/usr/local/lib/python3.15/re/_compiler.py`     |
| removed | -1.00ms | 0.1% → 0.0% | 1.0ms → 0ms | `ABCMeta.__new__`     | `<frozen abc>`                                  |
| removed | -1.00ms | 0.1% → 0.0% | 1.0ms → 0ms | `<module>`            | `/usr/local/lib/python3.15/pickle.py`           |
| removed | -1.00ms | 0.1% → 0.0% | 1.0ms → 0ms | `_find_spec`          | `<frozen importlib._bootstrap>`                 |
| removed | -1.00ms | 0.1% → 0.0% | 1.0ms → 0ms | `Tokenizer.get`       | `/usr/local/lib/python3.15/re/_parser.py`       |
| removed | -1.00ms | 0.1% → 0.0% | 1.0ms → 0ms | `SubPattern.getwidth` | `/usr/local/lib/python3.15/re/_parser.py`       |
| removed | -1.00ms | 0.1% → 0.0% | 1.0ms → 0ms | `_run_module_code`    | `<frozen runpy>`                                |
| removed | -1.00ms | 0.1% → 0.0% | 1.0ms → 0ms | `Logger.debug`        | `/usr/local/lib/python3.15/logging/__init__.py` |

#### Lines

Lines with the largest change in contribution to each function's self time.

##### `parse` (`/usr/local/lib/python3.15/ast.py`)

| Change |    Delta |      % |            Time | Location                              |
| -----: | -------: | -----: | --------------: | ------------------------------------- |
| +58.2% | +32.00ms | 100.0% | 55.0ms → 87.0ms | `/usr/local/lib/python3.15/ast.py:46` |

##### `Base.changed` (`/venv/lib/python3.15/site-packages/blib2to3/pytree.py`)

|  Change |    Delta |              % |           Time | Location                                                          |
| ------: | -------: | -------------: | -------------: | ----------------------------------------------------------------- |
| +866.7% | +26.00ms | 75.0% → 100.0% | 3.0ms → 29.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py:176 → 165` |
| removed |  -1.00ms |   25.0% → 0.0% |    1.0ms → 0ms | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py:174`       |

##### `generate_tokens` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py`)

|  Change |   Delta |             % |           Time | Location                                                                  |
| ------: | ------: | ------------: | -------------: | ------------------------------------------------------------------------- |
|     new | +7.00ms |  0.0% → 12.3% |    0ms → 7.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py:707`       |
| removed | -4.00ms |  11.4% → 0.0% |    4.0ms → 0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py:634`       |
|     new | +4.00ms |   0.0% → 7.0% |    0ms → 4.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py:603`       |
|  +42.9% | +3.00ms | 20.0% → 17.5% | 7.0ms → 10.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py:875 → 864` |
|  -60.0% | -3.00ms |  14.3% → 3.5% |  5.0ms → 2.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py:995 → 984` |

##### `_stringify_ast` (`/venv/lib/python3.15/site-packages/black/parsing.py`)

|  Change |   Delta |             % |           Time | Location                                                        |
| ------: | ------: | ------------: | -------------: | --------------------------------------------------------------- |
| +100.0% | +8.00ms |         38.1% | 8.0ms → 16.0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:214 → 222` |
|     new | +5.00ms |  0.0% → 11.9% |    0ms → 5.0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:195`       |
|     new | +5.00ms |  0.0% → 11.9% |    0ms → 5.0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:248`       |
|  +66.7% | +4.00ms | 28.6% → 23.8% | 6.0ms → 10.0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:217 → 225` |
| removed | -2.00ms |   9.5% → 0.0% |    2.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:185`       |

##### `get_features_used` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|  Change |    Delta |             % |            Time | Location                                                           |
| ------: | -------: | ------------: | --------------: | ------------------------------------------------------------------ |
|  +42.3% | +11.00ms | 25.5% → 30.6% | 26.0ms → 37.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1335 → 1314` |
| +100.0% |  +5.00ms |   4.9% → 8.3% |  5.0ms → 10.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1367 → 1346` |
|  -45.5% |  -5.00ms |  10.8% → 5.0% |  11.0ms → 6.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1436 → 1415` |
|  -57.1% |  -4.00ms |   6.9% → 2.5% |   7.0ms → 3.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1345 → 1324` |
|  +50.0% |  +4.00ms |   7.8% → 9.9% |  8.0ms → 12.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1424 → 1403` |

##### `Parser._addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|  Change |    Delta |            % |            Time | Location                                                               |
| ------: | -------: | -----------: | --------------: | ---------------------------------------------------------------------- |
| +166.7% | +10.00ms |  3.0% → 7.3% |  6.0ms → 16.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:301 → 289` |
|     new |  +9.00ms |  0.0% → 4.1% |     0ms → 9.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:296`       |
|  +44.4% |  +8.00ms | 9.0% → 11.9% | 18.0ms → 26.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:305 → 293` |
|  -50.0% |  -8.00ms |  8.0% → 3.7% |  16.0ms → 8.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:315 → 303` |
|  +33.3% |  +6.00ms | 9.0% → 11.0% | 18.0ms → 24.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:298 → 286` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|  Change |    Delta |      % |            Time | Location                            |
| ------: | -------: | -----: | --------------: | ----------------------------------- |
| +115.4% | +15.00ms | 100.0% | 13.0ms → 28.0ms | `<frozen importlib._bootstrap>:549` |

##### `Line.__str__` (`/venv/lib/python3.15/site-packages/black/lines.py`)

| Change |   Delta |            % |        Time | Location                                                |
| -----: | ------: | -----------: | ----------: | ------------------------------------------------------- |
|    new | +8.00ms | 0.0% → 88.9% | 0ms → 8.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:489` |
|    new | +1.00ms | 0.0% → 11.1% | 0ms → 1.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:488` |

##### `TokenProxy.__next__` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

|  Change |   Delta |      % |           Time | Location                                                         |
| ------: | ------: | -----: | -------------: | ---------------------------------------------------------------- |
| +400.0% | +8.00ms | 100.0% | 2.0ms → 10.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:92` |

##### `convert` (`/venv/lib/python3.15/site-packages/blib2to3/pytree.py`)

|  Change |   Delta |             % |           Time | Location                                                          |
| ------: | ------: | ------------: | -------------: | ----------------------------------------------------------------- |
| +266.7% | +8.00ms | 60.0% → 84.6% | 3.0ms → 11.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py:503 → 492` |
| removed | -1.00ms |  20.0% → 0.0% |    1.0ms → 0ms | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py:500`       |
|     new | +1.00ms |   0.0% → 7.7% |    0ms → 1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py:488`       |

##### `Visitor.visit` (`/venv/lib/python3.15/site-packages/black/nodes.py`)

| Change |   Delta |             % |           Time | Location                                                      |
| -----: | ------: | ------------: | -------------: | ------------------------------------------------------------- |
| +66.7% | +4.00ms | 30.0% → 37.0% | 6.0ms → 10.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:183 → 172` |
|    new | +2.00ms |   0.0% → 7.4% |    0ms → 2.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:162`       |
| +33.3% | +1.00ms | 15.0% → 14.8% |  3.0ms → 4.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:163 → 152` |
| -10.0% | -1.00ms | 50.0% → 33.3% | 10.0ms → 9.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:185 → 174` |

##### `_stringify_ast_with_new_parent` (`/venv/lib/python3.15/site-packages/black/parsing.py`)

|  Change |   Delta |              % |          Time | Location                                                        |
| ------: | ------: | -------------: | ------------: | --------------------------------------------------------------- |
| +600.0% | +6.00ms | 100.0% → 87.5% | 1.0ms → 7.0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:170 → 178` |
|     new | +1.00ms |   0.0% → 12.5% |   0ms → 1.0ms | `/venv/lib/python3.15/site-packages/black/parsing.py:174`       |

##### `Parser.addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|  Change |   Delta |             % |            Time | Location                                                               |
| ------: | ------: | ------------: | --------------: | ---------------------------------------------------------------------- |
|  +33.3% | +4.00ms | 92.3% → 80.0% | 12.0ms → 16.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:252 → 240` |
|     new | +3.00ms |  0.0% → 15.0% |     0ms → 3.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:234`       |
| removed | -1.00ms |   7.7% → 0.0% |     1.0ms → 0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:245`       |
|     new | +1.00ms |   0.0% → 5.0% |     0ms → 1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:238`       |

##### `Parser.push` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|  Change |   Delta |             % |          Time | Location                                                               |
| ------: | ------: | ------------: | ------------: | ---------------------------------------------------------------------- |
| +250.0% | +5.00ms | 18.2% → 41.2% | 2.0ms → 7.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:396 → 384` |
|  -75.0% | -3.00ms |  36.4% → 5.9% | 4.0ms → 1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:394 → 382` |
|  +66.7% | +2.00ms | 27.3% → 29.4% | 3.0ms → 5.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:395 → 383` |
|     new | +2.00ms |  0.0% → 11.8% |   0ms → 2.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:376`       |
|  -50.0% | -1.00ms |  18.2% → 5.9% | 2.0ms → 1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:393 → 381` |

##### `Node.update_sibling_maps` (`/venv/lib/python3.15/site-packages/blib2to3/pytree.py`)

|  Change |   Delta |              % |          Time | Location                                                          |
| ------: | ------: | -------------: | ------------: | ----------------------------------------------------------------- |
|     new | +3.00ms |   0.0% → 42.9% |   0ms → 3.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py:368`       |
| +100.0% | +1.00ms | 100.0% → 28.6% | 1.0ms → 2.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py:377 → 366` |
|     new | +1.00ms |   0.0% → 14.3% |   0ms → 1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py:360`       |
|     new | +1.00ms |   0.0% → 14.3% |   0ms → 1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py:365`       |

##### `wrap_in_parentheses` (`/venv/lib/python3.15/site-packages/black/nodes.py`)

|  Change |   Delta |             % |        Time | Location                                                |
| ------: | ------: | ------------: | ----------: | ------------------------------------------------------- |
|     new | +5.00ms |  0.0% → 71.4% | 0ms → 5.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:938` |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:947` |
|     new | +1.00ms |  0.0% → 14.3% | 0ms → 1.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:941` |
|     new | +1.00ms |  0.0% → 14.3% | 0ms → 1.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:943` |

##### `Base.__new__` (`/venv/lib/python3.15/site-packages/blib2to3/pytree.py`)

| Change |   Delta |             % |        Time | Location                                                   |
| -----: | ------: | ------------: | ----------: | ---------------------------------------------------------- |
|    new | +5.00ms | 0.0% → 100.0% | 0ms → 5.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py:73` |

##### `transform_line` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|  Change |   Delta |             % |          Time | Location                                                  |
| ------: | ------: | ------------: | ------------: | --------------------------------------------------------- |
|  +50.0% | +2.00ms | 66.7% → 60.0% | 4.0ms → 6.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:714` |
| removed | -1.00ms |  16.7% → 0.0% |   1.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:619` |
| removed | -1.00ms |  16.7% → 0.0% |   1.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:679` |
|     new | +1.00ms |  0.0% → 10.0% |   0ms → 1.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:601` |
|     new | +1.00ms |  0.0% → 10.0% |   0ms → 1.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:631` |

##### `get_features_used.<locals>.<genexpr>` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|  Change |   Delta |             % |        Time | Location                                                    |
| ------: | ------: | ------------: | ----------: | ----------------------------------------------------------- |
|     new | +5.00ms | 0.0% → 100.0% | 0ms → 5.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1404` |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1424` |

##### `assert_equivalent` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |   Delta |             % |          Time | Location                                                           |
| -----: | ------: | ------------: | ------------: | ------------------------------------------------------------------ |
| +60.0% | +3.00ms | 50.0% → 57.1% | 5.0ms → 8.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1546 → 1532` |
| +20.0% | +1.00ms | 50.0% → 42.9% | 5.0ms → 6.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1547 → 1533` |

##### `check_stability_and_equivalence` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

|  Change |    Delta |             % |         Time | Location                                                    |
| ------: | -------: | ------------: | -----------: | ----------------------------------------------------------- |
|     new | +10.00ms | 0.0% → 100.0% | 0ms → 10.0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1055` |
| removed |  -6.00ms | 100.0% → 0.0% |  6.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/__init__.py:1050` |

##### `Leaf.__init__` (`/venv/lib/python3.15/site-packages/blib2to3/pytree.py`)

| Change |   Delta |            % |        Time | Location                                                    |
| -----: | ------: | -----------: | ----------: | ----------------------------------------------------------- |
|    new | +3.00ms | 0.0% → 75.0% | 0ms → 3.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py:408` |
|    new | +1.00ms | 0.0% → 25.0% | 0ms → 1.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py:416` |

##### `_path_stat` (`<frozen importlib._bootstrap_external>`)

| Change |   Delta |             % |        Time | Location                                     |
| -----: | ------: | ------------: | ----------: | -------------------------------------------- |
|    new | +3.00ms | 0.0% → 100.0% | 0ms → 3.0ms | `<frozen importlib._bootstrap_external>:152` |

##### `_FuncBuilder.add_fns_to_class` (`/usr/local/lib/python3.15/dataclasses.py`)

| Change |   Delta |      % |          Time | Location                                       |
| -----: | ------: | -----: | ------------: | ---------------------------------------------- |
| +40.0% | +2.00ms | 100.0% | 5.0ms → 7.0ms | `/usr/local/lib/python3.15/dataclasses.py:499` |

##### `FileFinder.find_spec` (`<frozen importlib._bootstrap_external>`)

| Change |   Delta |             % |        Time | Location                                      |
| -----: | ------: | ------------: | ----------: | --------------------------------------------- |
|    new | +2.00ms | 0.0% → 100.0% | 0ms → 2.0ms | `<frozen importlib._bootstrap_external>:1360` |

##### `_parse` (`/usr/local/lib/python3.15/re/_parser.py`)

|  Change |   Delta |             % |        Time | Location                                      |
| ------: | ------: | ------------: | ----------: | --------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `/usr/local/lib/python3.15/re/_parser.py:537` |
|     new | +1.00ms |  0.0% → 50.0% | 0ms → 1.0ms | `/usr/local/lib/python3.15/re/_parser.py:547` |
|     new | +1.00ms |  0.0% → 50.0% | 0ms → 1.0ms | `/usr/local/lib/python3.15/re/_parser.py:877` |

##### `dataclass.<locals>.wrap` (`/usr/local/lib/python3.15/dataclasses.py`)

| Change |   Delta |             % |        Time | Location                                        |
| -----: | ------: | ------------: | ----------: | ----------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms | `/usr/local/lib/python3.15/dataclasses.py:1448` |

##### `_validate_timestamp_pyc` (`<frozen importlib._bootstrap_external>`)

| Change |   Delta |             % |        Time | Location                                     |
| -----: | ------: | ------------: | ----------: | -------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms | `<frozen importlib._bootstrap_external>:465` |

##### `_path_join` (`<frozen importlib._bootstrap_external>`)

| Change |   Delta |             % |        Time | Location                                     |
| -----: | ------: | ------------: | ----------: | -------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms | `<frozen importlib._bootstrap_external>:133` |

##### `EnumType.__new__` (`/usr/local/lib/python3.15/enum.py`)

| Change |   Delta |             % |        Time | Location                                |
| -----: | ------: | ------------: | ----------: | --------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms | `/usr/local/lib/python3.15/enum.py:574` |

##### `_compile` (`/usr/local/lib/python3.15/re/_compiler.py`)

| Change |   Delta |             % |        Time | Location                                        |
| -----: | ------: | ------------: | ----------: | ----------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms | `/usr/local/lib/python3.15/re/_compiler.py:133` |

##### `SourceFileLoader.path_stats` (`<frozen importlib._bootstrap_external>`)

| Change |   Delta |             % |        Time | Location                                     |
| -----: | ------: | ------------: | ----------: | -------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms | `<frozen importlib._bootstrap_external>:941` |

##### `_init_fn` (`/usr/local/lib/python3.15/dataclasses.py`)

| Change |   Delta |             % |        Time | Location                                       |
| -----: | ------: | ------------: | ----------: | ---------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms | `/usr/local/lib/python3.15/dataclasses.py:713` |

##### `_get_dunder_annotations` (`/usr/local/lib/python3.15/annotationlib.py`)

| Change |   Delta |             % |        Time | Location                                          |
| -----: | ------: | ------------: | ----------: | ------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms | `/usr/local/lib/python3.15/annotationlib.py:1175` |

##### `_fields_in_init_order.<locals>.<genexpr>` (`/usr/local/lib/python3.15/dataclasses.py`)

| Change |   Delta |             % |        Time | Location                                       |
| -----: | ------: | ------------: | ----------: | ---------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms | `/usr/local/lib/python3.15/dataclasses.py:413` |

##### `State.closegroup` (`/usr/local/lib/python3.15/re/_parser.py`)

| Change |   Delta |             % |        Time | Location                                     |
| -----: | ------: | ------------: | ----------: | -------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms | `/usr/local/lib/python3.15/re/_parser.py:99` |

##### `isfile` (`<frozen genericpath>`)

| Change |   Delta |             % |        Time | Location                  |
| -----: | ------: | ------------: | ----------: | ------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms | `<frozen genericpath>:40` |

##### `Logger.isEnabledFor` (`/usr/local/lib/python3.15/logging/__init__.py`)

| Change |   Delta |             % |        Time | Location                                             |
| -----: | ------: | ------------: | ----------: | ---------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms | `/usr/local/lib/python3.15/logging/__init__.py:1776` |

##### `Parser.shift` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|  Change |    Delta |             % |           Time | Location                                                               |
| ------: | -------: | ------------: | -------------: | ---------------------------------------------------------------------- |
|  -59.1% | -13.00ms | 84.6% → 81.8% | 22.0ms → 9.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:381 → 369` |
| removed |  -1.00ms |   3.8% → 0.0% |    1.0ms → 0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:373`       |
| removed |  -1.00ms |   3.8% → 0.0% |    1.0ms → 0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py:380`       |

##### `Visitor.visit_default` (`/venv/lib/python3.15/site-packages/black/nodes.py`)

|  Change |   Delta |            % |          Time | Location                                                      |
| ------: | ------: | -----------: | ------------: | ------------------------------------------------------------- |
| removed | -6.00ms | 66.7% → 0.0% |   6.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:191`       |
|  -66.7% | -2.00ms |        33.3% | 3.0ms → 1.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:187 → 176` |
|     new | +1.00ms | 0.0% → 33.3% |   0ms → 1.0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:178`       |

##### `LineGenerator.visit_default` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|  Change |   Delta |              % |          Time | Location                                                  |
| ------: | ------: | -------------: | ------------: | --------------------------------------------------------- |
|  -42.9% | -3.00ms | 70.0% → 100.0% | 7.0ms → 4.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:158` |
| removed | -2.00ms |   20.0% → 0.0% |   2.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:138` |
| removed | -1.00ms |   10.0% → 0.0% |   1.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:157` |

##### `LineGenerator.visit_simple_stmt` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|  Change |   Delta |             % |        Time | Location                                                  |
| ------: | ------: | ------------: | ----------: | --------------------------------------------------------- |
| removed | -7.00ms | 100.0% → 0.0% | 7.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:317` |
|     new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:295` |

##### `EmptyLineTracker.maybe_empty_lines` (`/venv/lib/python3.15/site-packages/black/lines.py`)

| Change |   Delta |             % |          Time | Location                                                      |
| -----: | ------: | ------------: | ------------: | ------------------------------------------------------------- |
| -42.9% | -3.00ms | 63.6% → 57.1% | 7.0ms → 4.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:571 → 560` |
| -50.0% | -1.00ms | 18.2% → 14.3% | 2.0ms → 1.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:584 → 573` |

##### `is_docstring` (`/venv/lib/python3.15/site-packages/black/nodes.py`)

|  Change |   Delta |            % |        Time | Location                                                |
| ------: | ------: | -----------: | ----------: | ------------------------------------------------------- |
| removed | -2.00ms | 50.0% → 0.0% | 2.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:563` |
| removed | -1.00ms | 25.0% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:577` |
| removed | -1.00ms | 25.0% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:583` |

##### `Line.append` (`/venv/lib/python3.15/site-packages/black/lines.py`)

|  Change |   Delta |             % |           Time | Location                                                    |
| ------: | ------: | ------------: | -------------: | ----------------------------------------------------------- |
| +500.0% | +5.00ms |  4.5% → 33.3% |  1.0ms → 6.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:79 → 68` |
|  -45.5% | -5.00ms | 50.0% → 33.3% | 11.0ms → 6.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:95 → 84` |
|  -42.9% | -3.00ms | 31.8% → 22.2% |  7.0ms → 4.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:89 → 78` |
| removed | -2.00ms |   9.1% → 0.0% |    2.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/lines.py:91`      |
|     new | +2.00ms |  0.0% → 11.1% |    0ms → 2.0ms | `/venv/lib/python3.15/site-packages/black/lines.py:90`      |

##### `Driver.parse_tokens` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

|  Change |   Delta |             % |            Time | Location                                                          |
| ------: | ------: | ------------: | --------------: | ----------------------------------------------------------------- |
| removed | -2.00ms |   3.7% → 0.0% |     2.0ms → 0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:151` |
|   +7.7% | +2.00ms | 48.1% → 54.9% | 26.0ms → 28.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:162` |
| removed | -1.00ms |   1.9% → 0.0% |     1.0ms → 0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:129` |
| removed | -1.00ms |   1.9% → 0.0% |     1.0ms → 0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:140` |
| removed | -1.00ms |   1.9% → 0.0% |     1.0ms → 0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py:154` |

##### `normalize_invisible_parens` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|  Change |   Delta |             % |        Time | Location                                                   |
| ------: | ------: | ------------: | ----------: | ---------------------------------------------------------- |
|     new | +9.00ms | 0.0% → 100.0% | 0ms → 9.0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:1448` |
| removed | -6.00ms |  50.0% → 0.0% | 6.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:1432` |
| removed | -2.00ms |  16.7% → 0.0% | 2.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:1339` |
| removed | -1.00ms |   8.3% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:1347` |
| removed | -1.00ms |   8.3% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:1423` |

##### `hug_power_op` (`/venv/lib/python3.15/site-packages/black/trans.py`)

|  Change |   Delta |            % |        Time | Location                                                |
| ------: | ------: | -----------: | ----------: | ------------------------------------------------------- |
| removed | -1.00ms | 33.3% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/trans.py:130` |
| removed | -1.00ms | 33.3% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/trans.py:133` |
| removed | -1.00ms | 33.3% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/trans.py:151` |

##### `prev_siblings_are` (`/venv/lib/python3.15/site-packages/black/nodes.py`)

|  Change |   Delta |             % |        Time | Location                                                |
| ------: | ------: | ------------: | ----------: | ------------------------------------------------------- |
| removed | -3.00ms | 100.0% → 0.0% | 3.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/nodes.py:464` |

##### `convert_one_fmt_off_pair` (`/venv/lib/python3.15/site-packages/black/comments.py`)

| Change |   Delta |             % |          Time | Location                                                   |
| -----: | ------: | ------------: | ------------: | ---------------------------------------------------------- |
| -37.5% | -3.00ms | 57.1% → 45.5% | 8.0ms → 5.0ms | `/venv/lib/python3.15/site-packages/black/comments.py:184` |
| -20.0% | -1.00ms | 35.7% → 36.4% | 5.0ms → 4.0ms | `/venv/lib/python3.15/site-packages/black/comments.py:186` |
|    new | +1.00ms |   0.0% → 9.1% |   0ms → 1.0ms | `/venv/lib/python3.15/site-packages/black/comments.py:185` |

##### `LineGenerator.visit_stmt` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|  Change |   Delta |             % |        Time | Location                                                  |
| ------: | ------: | ------------: | ----------: | --------------------------------------------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:220` |

##### `delimiter_split` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|  Change |   Delta |            % |        Time | Location                                                   |
| ------: | ------: | -----------: | ----------: | ---------------------------------------------------------- |
| removed | -1.00ms | 50.0% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:1265` |
| removed | -1.00ms | 50.0% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/black/linegen.py:1282` |

##### `parse` (`/usr/local/lib/python3.15/re/_parser.py`)

|  Change |   Delta |             % |        Time | Location                                      |
| ------: | ------: | ------------: | ----------: | --------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `/usr/local/lib/python3.15/re/_parser.py:972` |

##### `compile` (`/usr/local/lib/python3.15/re/_compiler.py`)

|  Change |   Delta |             % |        Time | Location                                        |
| ------: | ------: | ------------: | ----------: | ----------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `/usr/local/lib/python3.15/re/_compiler.py:778` |

##### `ABCMeta.__new__` (`<frozen abc>`)

|  Change |   Delta |             % |        Time | Location           |
| ------: | ------: | ------------: | ----------: | ------------------ |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `<frozen abc>:106` |

##### `<module>` (`/venv/lib/python3.15/site-packages/mypy_extensions.py`)

|  Change |   Delta |             % |        Time | Location                                                    |
| ------: | ------: | ------------: | ----------: | ----------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/mypy_extensions.py:230` |

##### `<module>` (`/usr/local/lib/python3.15/pickle.py`)

|  Change |   Delta |             % |        Time | Location                                 |
| ------: | ------: | ------------: | ----------: | ---------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `/usr/local/lib/python3.15/pickle.py:75` |

##### `_find_spec` (`<frozen importlib._bootstrap>`)

|  Change |   Delta |             % |        Time | Location                             |
| ------: | ------: | ------------: | ----------: | ------------------------------------ |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `<frozen importlib._bootstrap>:1222` |

##### `DFAState.__eq__` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py`)

|  Change |   Delta |             % |        Time | Location                                                        |
| ------: | ------: | ------------: | ----------: | --------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py:412` |

##### `ParserGenerator.simplify_dfa` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py`)

|  Change |   Delta |             % |        Time | Location                                                        |
| ------: | ------: | ------------: | ----------: | --------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py:274` |

##### `ParserGenerator.__init__` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py`)

|  Change |   Delta |             % |        Time | Location                                                       |
| ------: | ------: | ------------: | ----------: | -------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py:47` |

##### `ParserGenerator.make_label` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py`)

|  Change |   Delta |             % |        Time | Location                                                        |
| ------: | ------: | ------------: | ----------: | --------------------------------------------------------------- |
| removed | -3.00ms |  75.0% → 0.0% | 3.0ms → 0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py:111` |
|     new | +3.00ms | 0.0% → 100.0% | 0ms → 3.0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py:100` |
| removed | -1.00ms |  25.0% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py:127` |

##### `ParserGenerator.make_first` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py`)

|  Change |   Delta |             % |        Time | Location                                                       |
| ------: | ------: | ------------: | ----------: | -------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py:79` |

##### `Tokenizer.get` (`/usr/local/lib/python3.15/re/_parser.py`)

|  Change |   Delta |             % |        Time | Location                                      |
| ------: | ------: | ------------: | ----------: | --------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `/usr/local/lib/python3.15/re/_parser.py:263` |

##### `SubPattern.getwidth` (`/usr/local/lib/python3.15/re/_parser.py`)

|  Change |   Delta |             % |        Time | Location                                      |
| ------: | ------: | ------------: | ----------: | --------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `/usr/local/lib/python3.15/re/_parser.py:202` |

##### `_run_module_code` (`<frozen runpy>`)

|  Change |   Delta |             % |        Time | Location            |
| ------: | ------: | ------------: | ----------: | ------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `<frozen runpy>:97` |

##### `Logger.debug` (`/usr/local/lib/python3.15/logging/__init__.py`)

|  Change |   Delta |             % |        Time | Location                                             |
| ------: | ------: | ------------: | ----------: | ---------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms | `/usr/local/lib/python3.15/logging/__init__.py:1501` |

### Total time

#### Regressions

Functions with the largest increase in time spent within the function and its callees. Categories account for at least 1.0% of self time on the base or the current side.

| Change |     Delta |             % |              Time | Function                          | Location                                                      |
| -----: | --------: | ------------: | ----------------: | --------------------------------- | ------------------------------------------------------------- |
| +24.5% | +328.00ms |        100.0% |     1.34s → 1.67s | `run_module`                      | `<frozen runpy>`                                              |
| +24.5% | +328.00ms |        100.0% |     1.34s → 1.67s | `_run_code`                       | `<frozen runpy>`                                              |
| +24.5% | +328.00ms |        100.0% |     1.34s → 1.67s | `_run_module_as_main`             | `<frozen runpy>`                                              |
| +23.8% | +306.00ms | 95.9% → 95.4% |     1.29s → 1.59s | `Command.main`                    | `/venv/lib/python3.15/site-packages/click/core.py`            |
| +23.8% | +306.00ms | 95.9% → 95.4% |     1.29s → 1.59s | `Command.__call__`                | `/venv/lib/python3.15/site-packages/click/core.py`            |
| +23.8% | +306.00ms | 95.9% → 95.4% |     1.29s → 1.59s | `patched_main`                    | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| +23.8% | +306.00ms | 95.9% → 95.4% |     1.29s → 1.59s | `<module>`                        | `/venv/lib/python3.15/site-packages/black/__main__.py`        |
| +23.7% | +305.00ms | 95.9% → 95.3% |     1.29s → 1.59s | `main`                            | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| +23.7% | +305.00ms | 95.9% → 95.3% |     1.29s → 1.59s | `pass_context.<locals>.new_func`  | `/venv/lib/python3.15/site-packages/click/decorators.py`      |
| +23.7% | +305.00ms | 95.9% → 95.3% |     1.29s → 1.59s | `Context.invoke`                  | `/venv/lib/python3.15/site-packages/click/core.py`            |
| +23.7% | +305.00ms | 95.9% → 95.3% |     1.29s → 1.59s | `Command.invoke`                  | `/venv/lib/python3.15/site-packages/click/core.py`            |
| +23.7% | +305.00ms | 96.0% → 95.4% |     1.29s → 1.59s | `_run_module_code`                | `<frozen runpy>`                                              |
| +23.6% | +303.00ms | 95.9% → 95.2% |     1.29s → 1.59s | `reformat_one`                    | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| +23.5% | +302.00ms | 95.9% → 95.1% |     1.29s → 1.59s | `format_file_in_place`            | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| +23.5% | +302.00ms | 95.8% → 95.1% |     1.28s → 1.59s | `format_file_contents`            | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| +36.7% | +232.00ms | 47.2% → 51.8% | 632.0ms → 864.0ms | `check_stability_and_equivalence` | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| +18.4% | +217.00ms | 88.0% → 83.7% |     1.18s → 1.40s | `_format_str_once`                | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| +28.0% | +150.00ms | 39.9% → 41.1% | 535.0ms → 685.0ms | `assert_stable`                   | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| +19.4% | +142.00ms | 54.6% → 52.3% | 731.0ms → 873.0ms | `Driver.parse_string`             | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
| +19.4% | +142.00ms | 54.6% → 52.3% | 731.0ms → 873.0ms | `lib2to3_parse`                   | `/venv/lib/python3.15/site-packages/black/parsing.py`         |

##### Third-party

| Change |     Delta |             % |              Time | Function                          | Location                                                      |
| -----: | --------: | ------------: | ----------------: | --------------------------------- | ------------------------------------------------------------- |
| +23.8% | +306.00ms | 95.9% → 95.4% |     1.29s → 1.59s | `Command.main`                    | `/venv/lib/python3.15/site-packages/click/core.py`            |
| +23.8% | +306.00ms | 95.9% → 95.4% |     1.29s → 1.59s | `Command.__call__`                | `/venv/lib/python3.15/site-packages/click/core.py`            |
| +23.8% | +306.00ms | 95.9% → 95.4% |     1.29s → 1.59s | `patched_main`                    | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| +23.8% | +306.00ms | 95.9% → 95.4% |     1.29s → 1.59s | `<module>`                        | `/venv/lib/python3.15/site-packages/black/__main__.py`        |
| +23.7% | +305.00ms | 95.9% → 95.3% |     1.29s → 1.59s | `main`                            | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| +23.7% | +305.00ms | 95.9% → 95.3% |     1.29s → 1.59s | `pass_context.<locals>.new_func`  | `/venv/lib/python3.15/site-packages/click/decorators.py`      |
| +23.7% | +305.00ms | 95.9% → 95.3% |     1.29s → 1.59s | `Context.invoke`                  | `/venv/lib/python3.15/site-packages/click/core.py`            |
| +23.7% | +305.00ms | 95.9% → 95.3% |     1.29s → 1.59s | `Command.invoke`                  | `/venv/lib/python3.15/site-packages/click/core.py`            |
| +23.6% | +303.00ms | 95.9% → 95.2% |     1.29s → 1.59s | `reformat_one`                    | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| +23.5% | +302.00ms | 95.9% → 95.1% |     1.29s → 1.59s | `format_file_in_place`            | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| +23.5% | +302.00ms | 95.8% → 95.1% |     1.28s → 1.59s | `format_file_contents`            | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| +36.7% | +232.00ms | 47.2% → 51.8% | 632.0ms → 864.0ms | `check_stability_and_equivalence` | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| +18.4% | +217.00ms | 88.0% → 83.7% |     1.18s → 1.40s | `_format_str_once`                | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| +28.0% | +150.00ms | 39.9% → 41.1% | 535.0ms → 685.0ms | `assert_stable`                   | `/venv/lib/python3.15/site-packages/black/__init__.py`        |
| +19.4% | +142.00ms | 54.6% → 52.3% | 731.0ms → 873.0ms | `Driver.parse_string`             | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
| +19.4% | +142.00ms | 54.6% → 52.3% | 731.0ms → 873.0ms | `lib2to3_parse`                   | `/venv/lib/python3.15/site-packages/black/parsing.py`         |
| +19.3% | +141.00ms | 54.5% → 52.2% | 730.0ms → 871.0ms | `Driver.parse_tokens`             | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
| +18.2% | +116.00ms | 47.7% → 45.3% | 639.0ms → 755.0ms | `Parser.addtoken`                 | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`  |
| +15.9% |  +98.00ms | 46.1% → 42.9% | 618.0ms → 716.0ms | `Parser._addtoken`                | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`  |
| +23.2% |  +79.00ms | 25.4% → 25.1% | 340.0ms → 419.0ms | `convert`                         | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`       |

##### Garbage collector

| Change |     Delta |             % |              Time | Function              | Location    |
| -----: | --------: | ------------: | ----------------: | --------------------- | ----------- |
| +21.6% | +108.00ms | 37.2% → 36.4% | 499.0ms → 607.0ms | `(garbage collector)` | `<unknown>` |

##### Standard library

|  Change |     Delta |             % |              Time | Function                            | Location                                    |
| ------: | --------: | ------------: | ----------------: | ----------------------------------- | ------------------------------------------- |
|  +24.5% | +328.00ms |        100.0% |     1.34s → 1.67s | `run_module`                        | `<frozen runpy>`                            |
|  +24.5% | +328.00ms |        100.0% |     1.34s → 1.67s | `_run_code`                         | `<frozen runpy>`                            |
|  +24.5% | +328.00ms |        100.0% |     1.34s → 1.67s | `_run_module_as_main`               | `<frozen runpy>`                            |
|  +23.7% | +305.00ms | 96.0% → 95.4% |     1.29s → 1.59s | `_run_module_code`                  | `<frozen runpy>`                            |
|  +42.6% |  +46.00ms |   8.1% → 9.2% | 108.0ms → 154.0ms | `_get_module_details`               | `<frozen runpy>`                            |
|  +58.2% |  +32.00ms |   4.1% → 5.2% |   55.0ms → 87.0ms | `parse`                             | `/usr/local/lib/python3.15/ast.py`          |
|  +58.2% |  +32.00ms |   4.1% → 5.2% |   55.0ms → 87.0ms | `_load_unlocked`                    | `<frozen importlib._bootstrap>`             |
|  +57.4% |  +31.00ms |   4.0% → 5.1% |   54.0ms → 85.0ms | `_find_and_load_unlocked`           | `<frozen importlib._bootstrap>`             |
|  +34.2% |  +26.00ms |   5.7% → 6.1% |  76.0ms → 102.0ms | `_LoaderBasics.exec_module`         | `<frozen importlib._bootstrap_external>`    |
|  +42.6% |  +23.00ms |   4.0% → 4.6% |   54.0ms → 77.0ms | `_call_with_frames_removed`         | `<frozen importlib._bootstrap>`             |
|  +41.8% |  +23.00ms |   4.1% → 4.7% |   55.0ms → 78.0ms | `_find_and_load`                    | `<frozen importlib._bootstrap>`             |
| +325.0% |  +13.00ms |   0.3% → 1.0% |    4.0ms → 17.0ms | `catch_warnings.__exit__`           | `/usr/local/lib/python3.15/_py_warnings.py` |
| +333.3% |  +10.00ms |   0.2% → 0.8% |    3.0ms → 13.0ms | `<module>`                          | `/usr/local/lib/python3.15/hashlib.py`      |
| +900.0% |   +9.00ms |   0.1% → 0.6% |    1.0ms → 10.0ms | `ExtensionFileLoader.create_module` | `<frozen importlib._bootstrap_external>`    |
| +900.0% |   +9.00ms |   0.1% → 0.6% |    1.0ms → 10.0ms | `module_from_spec`                  | `<frozen importlib._bootstrap>`             |
| +233.3% |   +7.00ms |   0.2% → 0.6% |    3.0ms → 10.0ms | `dataclass`                         | `/usr/local/lib/python3.15/dataclasses.py`  |
|     new |   +6.00ms |   0.0% → 0.4% |       0ms → 6.0ms | `FileFinder.find_spec`              | `<frozen importlib._bootstrap_external>`    |
|     new |   +6.00ms |   0.0% → 0.4% |       0ms → 6.0ms | `PathFinder._get_spec`              | `<frozen importlib._bootstrap_external>`    |
|     new |   +6.00ms |   0.0% → 0.4% |       0ms → 6.0ms | `PathFinder.find_spec`              | `<frozen importlib._bootstrap_external>`    |
| +500.0% |   +5.00ms |   0.1% → 0.4% |     1.0ms → 6.0ms | `_find_spec`                        | `<frozen importlib._bootstrap>`             |

#### Improvements

Functions with the largest decrease in time spent within the function and its callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |   Delta |           % |            Time | Function                       | Location                                                      |
| ------: | ------: | ----------: | --------------: | ------------------------------ | ------------------------------------------------------------- |
|  -81.8% | -9.00ms | 0.8% → 0.1% |  11.0ms → 2.0ms | `<module>`                     | `/venv/lib/python3.15/site-packages/black/ranges.py`          |
|  -87.5% | -7.00ms | 0.6% → 0.1% |   8.0ms → 1.0ms | `is_docstring`                 | `/venv/lib/python3.15/site-packages/black/nodes.py`           |
|  -50.0% | -6.00ms | 0.9% → 0.4% |  12.0ms → 6.0ms | `LineGenerator.visit_STRING`   | `/venv/lib/python3.15/site-packages/black/linegen.py`         |
|  -36.4% | -4.00ms | 0.8% → 0.4% |  11.0ms → 7.0ms | `generate_grammar`             | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py`   |
|  -30.0% | -3.00ms | 0.7% → 0.4% |  10.0ms → 7.0ms | `_compile_bytecode`            | `<frozen importlib._bootstrap_external>`                      |
|  -75.0% | -3.00ms | 0.3% → 0.1% |   4.0ms → 1.0ms | `ParserGenerator.make_first`   | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py`   |
|  -50.0% | -3.00ms | 0.4% → 0.2% |   6.0ms → 3.0ms | `ParserGenerator.make_grammar` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py`   |
|  -18.7% | -3.00ms | 1.2% → 0.8% | 16.0ms → 13.0ms | `<module>`                     | `/venv/lib/python3.15/site-packages/black/comments.py`        |
|  -27.3% | -3.00ms | 0.8% → 0.5% |  11.0ms → 8.0ms | `load_grammar`                 | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
|  -27.3% | -3.00ms | 0.8% → 0.5% |  11.0ms → 8.0ms | `load_packaged_grammar`        | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
|  -27.3% | -3.00ms | 0.8% → 0.5% |  11.0ms → 8.0ms | `initialize`                   | `/venv/lib/python3.15/site-packages/blib2to3/pygram.py`       |
| removed | -2.00ms | 0.1% → 0.0% |     2.0ms → 0ms | `<module>`                     | `/usr/local/lib/python3.15/traceback.py`                      |
| removed | -2.00ms | 0.1% → 0.0% |     2.0ms → 0ms | `<module>`                     | `/usr/local/lib/python3.15/pickle.py`                         |
| removed | -2.00ms | 0.1% → 0.0% |     2.0ms → 0ms | `<module>`                     | `/venv/lib/python3.15/site-packages/black/strings.py`         |
| removed | -2.00ms | 0.1% → 0.0% |     2.0ms → 0ms | `SubPattern.getwidth`          | `/usr/local/lib/python3.15/re/_parser.py`                     |
| removed | -2.00ms | 0.1% → 0.0% |     2.0ms → 0ms | `Field.__init__`               | `/usr/local/lib/python3.15/dataclasses.py`                    |
| removed | -2.00ms | 0.1% → 0.0% |     2.0ms → 0ms | `field`                        | `/usr/local/lib/python3.15/dataclasses.py`                    |
| removed | -2.00ms | 0.1% → 0.0% |     2.0ms → 0ms | `_get_field`                   | `/usr/local/lib/python3.15/dataclasses.py`                    |
|  -50.0% | -2.00ms | 0.3% → 0.1% |   4.0ms → 2.0ms | `Logger.debug`                 | `/usr/local/lib/python3.15/logging/__init__.py`               |
| removed | -2.00ms | 0.1% → 0.0% |     2.0ms → 0ms | `get_string_prefix`            | `/venv/lib/python3.15/site-packages/black/strings.py`         |

##### Third-party

|  Change |   Delta |           % |            Time | Function                                           | Location                                                      |
| ------: | ------: | ----------: | --------------: | -------------------------------------------------- | ------------------------------------------------------------- |
|  -81.8% | -9.00ms | 0.8% → 0.1% |  11.0ms → 2.0ms | `<module>`                                         | `/venv/lib/python3.15/site-packages/black/ranges.py`          |
|  -87.5% | -7.00ms | 0.6% → 0.1% |   8.0ms → 1.0ms | `is_docstring`                                     | `/venv/lib/python3.15/site-packages/black/nodes.py`           |
|  -50.0% | -6.00ms | 0.9% → 0.4% |  12.0ms → 6.0ms | `LineGenerator.visit_STRING`                       | `/venv/lib/python3.15/site-packages/black/linegen.py`         |
|  -36.4% | -4.00ms | 0.8% → 0.4% |  11.0ms → 7.0ms | `generate_grammar`                                 | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py`   |
|  -75.0% | -3.00ms | 0.3% → 0.1% |   4.0ms → 1.0ms | `ParserGenerator.make_first`                       | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py`   |
|  -50.0% | -3.00ms | 0.4% → 0.2% |   6.0ms → 3.0ms | `ParserGenerator.make_grammar`                     | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py`   |
|  -18.7% | -3.00ms | 1.2% → 0.8% | 16.0ms → 13.0ms | `<module>`                                         | `/venv/lib/python3.15/site-packages/black/comments.py`        |
|  -27.3% | -3.00ms | 0.8% → 0.5% |  11.0ms → 8.0ms | `load_grammar`                                     | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
|  -27.3% | -3.00ms | 0.8% → 0.5% |  11.0ms → 8.0ms | `load_packaged_grammar`                            | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
|  -27.3% | -3.00ms | 0.8% → 0.5% |  11.0ms → 8.0ms | `initialize`                                       | `/venv/lib/python3.15/site-packages/blib2to3/pygram.py`       |
| removed | -2.00ms | 0.1% → 0.0% |     2.0ms → 0ms | `<module>`                                         | `/venv/lib/python3.15/site-packages/black/strings.py`         |
| removed | -2.00ms | 0.1% → 0.0% |     2.0ms → 0ms | `get_string_prefix`                                | `/venv/lib/python3.15/site-packages/black/strings.py`         |
|  -66.7% | -2.00ms | 0.2% → 0.1% |   3.0ms → 1.0ms | `Leaf.clone`                                       | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`       |
| removed | -2.00ms | 0.1% → 0.0% |     2.0ms → 0ms | `Line.contains_uncollapsable_type_comments`        | `/venv/lib/python3.15/site-packages/black/lines.py`           |
|  -66.7% | -2.00ms | 0.2% → 0.1% |   3.0ms → 1.0ms | `prev_siblings_are`                                | `/venv/lib/python3.15/site-packages/black/nodes.py`           |
| removed | -2.00ms | 0.1% → 0.0% |     2.0ms → 0ms | `delimiter_split`                                  | `/venv/lib/python3.15/site-packages/black/linegen.py`         |
| removed | -2.00ms | 0.1% → 0.0% |     2.0ms → 0ms | `dont_increase_indentation.<locals>.split_wrapper` | `/venv/lib/python3.15/site-packages/black/linegen.py`         |
|  -13.3% | -2.00ms | 1.1% → 0.8% | 15.0ms → 13.0ms | `<module>`                                         | `/venv/lib/python3.15/site-packages/black/nodes.py`           |
|  -13.3% | -2.00ms | 1.1% → 0.8% | 15.0ms → 13.0ms | `EmptyLineTracker.maybe_empty_lines`               | `/venv/lib/python3.15/site-packages/black/lines.py`           |
|  -25.0% | -1.00ms | 0.3% → 0.2% |   4.0ms → 3.0ms | `<module>`                                         | `/venv/lib/python3.15/site-packages/click/__init__.py`        |

##### Standard library

|  Change |   Delta |           % |           Time | Function              | Location                                        |
| ------: | ------: | ----------: | -------------: | --------------------- | ----------------------------------------------- |
|  -30.0% | -3.00ms | 0.7% → 0.4% | 10.0ms → 7.0ms | `_compile_bytecode`   | `<frozen importlib._bootstrap_external>`        |
| removed | -2.00ms | 0.1% → 0.0% |    2.0ms → 0ms | `<module>`            | `/usr/local/lib/python3.15/traceback.py`        |
| removed | -2.00ms | 0.1% → 0.0% |    2.0ms → 0ms | `<module>`            | `/usr/local/lib/python3.15/pickle.py`           |
| removed | -2.00ms | 0.1% → 0.0% |    2.0ms → 0ms | `SubPattern.getwidth` | `/usr/local/lib/python3.15/re/_parser.py`       |
| removed | -2.00ms | 0.1% → 0.0% |    2.0ms → 0ms | `Field.__init__`      | `/usr/local/lib/python3.15/dataclasses.py`      |
| removed | -2.00ms | 0.1% → 0.0% |    2.0ms → 0ms | `field`               | `/usr/local/lib/python3.15/dataclasses.py`      |
| removed | -2.00ms | 0.1% → 0.0% |    2.0ms → 0ms | `_get_field`          | `/usr/local/lib/python3.15/dataclasses.py`      |
|  -50.0% | -2.00ms | 0.3% → 0.1% |  4.0ms → 2.0ms | `Logger.debug`        | `/usr/local/lib/python3.15/logging/__init__.py` |
| removed | -1.00ms | 0.1% → 0.0% |    1.0ms → 0ms | `<module>`            | `/usr/local/lib/python3.15/tokenize.py`         |
|  -20.0% | -1.00ms | 0.4% → 0.2% |  5.0ms → 4.0ms | `compile`             | `/usr/local/lib/python3.15/re/_compiler.py`     |
|  -20.0% | -1.00ms | 0.4% → 0.2% |  5.0ms → 4.0ms | `_compile`            | `/usr/local/lib/python3.15/re/__init__.py`      |
|  -20.0% | -1.00ms | 0.4% → 0.2% |  5.0ms → 4.0ms | `compile`             | `/usr/local/lib/python3.15/re/__init__.py`      |
| removed | -1.00ms | 0.1% → 0.0% |    1.0ms → 0ms | `TextWrapper`         | `/usr/local/lib/python3.15/textwrap.py`         |
| removed | -1.00ms | 0.1% → 0.0% |    1.0ms → 0ms | `<module>`            | `/usr/local/lib/python3.15/textwrap.py`         |
| removed | -1.00ms | 0.1% → 0.0% |    1.0ms → 0ms | `ABCMeta.__new__`     | `<frozen abc>`                                  |
| removed | -1.00ms | 0.1% → 0.0% |    1.0ms → 0ms | `Tokenizer.get`       | `/usr/local/lib/python3.15/re/_parser.py`       |
| removed | -1.00ms | 0.1% → 0.0% |    1.0ms → 0ms | `_compile_info`       | `/usr/local/lib/python3.15/re/_compiler.py`     |
| removed | -1.00ms | 0.1% → 0.0% |    1.0ms → 0ms | `<module>`            | `/usr/local/lib/python3.15/tomllib/__init__.py` |

#### Callers

Callers with the largest change in contribution to each function's total time. Inlining can make caller attribution imprecise.

##### `run_module` (`<frozen runpy>`)

| Change |     Delta |      % |          Time |       Samples | Caller      | Location         |
| -----: | --------: | -----: | ------------: | ------------: | ----------- | ---------------- |
| +24.5% | +328.00ms | 100.0% | 1.34s → 1.67s | 1,340 → 1,668 | `_run_code` | `<frozen runpy>` |

##### `_run_code` (`<frozen runpy>`)

| Change |     Delta |             % |          Time |       Samples | Caller                | Location         |
| -----: | --------: | ------------: | ------------: | ------------: | --------------------- | ---------------- |
| +24.5% | +328.00ms |        100.0% | 1.34s → 1.67s | 1,340 → 1,668 | `_run_module_as_main` | `<frozen runpy>` |
| +23.8% | +306.00ms | 95.9% → 95.4% | 1.29s → 1.59s | 1,285 → 1,591 | `_run_module_code`    | `<frozen runpy>` |

##### `Command.main` (`/venv/lib/python3.15/site-packages/click/core.py`)

| Change |     Delta |      % |          Time |       Samples | Caller             | Location                                           |
| -----: | --------: | -----: | ------------: | ------------: | ------------------ | -------------------------------------------------- |
| +23.8% | +306.00ms | 100.0% | 1.29s → 1.59s | 1,285 → 1,591 | `Command.__call__` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `Command.__call__` (`/venv/lib/python3.15/site-packages/click/core.py`)

| Change |     Delta |      % |          Time |       Samples | Caller         | Location                                               |
| -----: | --------: | -----: | ------------: | ------------: | -------------- | ------------------------------------------------------ |
| +23.8% | +306.00ms | 100.0% | 1.29s → 1.59s | 1,285 → 1,591 | `patched_main` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `patched_main` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |     Delta |      % |          Time |       Samples | Caller     | Location                                               |
| -----: | --------: | -----: | ------------: | ------------: | ---------- | ------------------------------------------------------ |
| +23.8% | +306.00ms | 100.0% | 1.29s → 1.59s | 1,285 → 1,591 | `<module>` | `/venv/lib/python3.15/site-packages/black/__main__.py` |

##### `<module>` (`/venv/lib/python3.15/site-packages/black/__main__.py`)

| Change |     Delta |      % |          Time |       Samples | Caller      | Location         |
| -----: | --------: | -----: | ------------: | ------------: | ----------- | ---------------- |
| +23.8% | +306.00ms | 100.0% | 1.29s → 1.59s | 1,285 → 1,591 | `_run_code` | `<frozen runpy>` |

##### `main` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |     Delta |      % |          Time |       Samples | Caller                           | Location                                                 |
| -----: | --------: | -----: | ------------: | ------------: | -------------------------------- | -------------------------------------------------------- |
| +23.7% | +305.00ms | 100.0% | 1.29s → 1.59s | 1,285 → 1,590 | `pass_context.<locals>.new_func` | `/venv/lib/python3.15/site-packages/click/decorators.py` |

##### `pass_context.<locals>.new_func` (`/venv/lib/python3.15/site-packages/click/decorators.py`)

| Change |     Delta |      % |          Time |       Samples | Caller           | Location                                           |
| -----: | --------: | -----: | ------------: | ------------: | ---------------- | -------------------------------------------------- |
| +23.7% | +305.00ms | 100.0% | 1.29s → 1.59s | 1,285 → 1,590 | `Context.invoke` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `Context.invoke` (`/venv/lib/python3.15/site-packages/click/core.py`)

| Change |     Delta |      % |          Time |       Samples | Caller           | Location                                           |
| -----: | --------: | -----: | ------------: | ------------: | ---------------- | -------------------------------------------------- |
| +23.7% | +305.00ms | 100.0% | 1.29s → 1.59s | 1,285 → 1,590 | `Command.invoke` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `Command.invoke` (`/venv/lib/python3.15/site-packages/click/core.py`)

| Change |     Delta |      % |          Time |       Samples | Caller         | Location                                           |
| -----: | --------: | -----: | ------------: | ------------: | -------------- | -------------------------------------------------- |
| +23.7% | +305.00ms | 100.0% | 1.29s → 1.59s | 1,285 → 1,590 | `Command.main` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `_run_module_code` (`<frozen runpy>`)

| Change |     Delta |      % |          Time |       Samples | Caller       | Location         |
| -----: | --------: | -----: | ------------: | ------------: | ------------ | ---------------- |
| +23.7% | +305.00ms | 100.0% | 1.29s → 1.59s | 1,286 → 1,591 | `run_module` | `<frozen runpy>` |

##### `reformat_one` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |     Delta |      % |          Time |       Samples | Caller | Location                                               |
| -----: | --------: | -----: | ------------: | ------------: | ------ | ------------------------------------------------------ |
| +23.6% | +303.00ms | 100.0% | 1.29s → 1.59s | 1,285 → 1,588 | `main` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `format_file_in_place` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |     Delta |      % |          Time |       Samples | Caller         | Location                                               |
| -----: | --------: | -----: | ------------: | ------------: | -------------- | ------------------------------------------------------ |
| +23.5% | +302.00ms | 100.0% | 1.29s → 1.59s | 1,285 → 1,587 | `reformat_one` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `format_file_contents` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |     Delta |      % |          Time |       Samples | Caller                 | Location                                               |
| -----: | --------: | -----: | ------------: | ------------: | ---------------------- | ------------------------------------------------------ |
| +23.5% | +302.00ms | 100.0% | 1.28s → 1.59s | 1,284 → 1,586 | `format_file_in_place` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `check_stability_and_equivalence` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |     Delta |      % |              Time |   Samples | Caller                 | Location                                               |
| -----: | --------: | -----: | ----------------: | --------: | ---------------------- | ------------------------------------------------------ |
| +36.7% | +232.00ms | 100.0% | 632.0ms → 864.0ms | 632 → 864 | `format_file_contents` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `_format_str_once` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |     Delta |             % |              Time |   Samples | Caller          | Location                                               |
| -----: | --------: | ------------: | ----------------: | --------: | --------------- | ------------------------------------------------------ |
| +28.1% | +150.00ms | 45.2% → 48.9% | 533.0ms → 683.0ms | 533 → 683 | `assert_stable` | `/venv/lib/python3.15/site-packages/black/__init__.py` |
| +10.4% |  +67.00ms | 54.8% → 51.1% | 646.0ms → 713.0ms | 646 → 713 | `format_str`    | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `assert_stable` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |     Delta |      % |              Time |   Samples | Caller                            | Location                                               |
| -----: | --------: | -----: | ----------------: | --------: | --------------------------------- | ------------------------------------------------------ |
| +28.0% | +150.00ms | 100.0% | 535.0ms → 685.0ms | 535 → 685 | `check_stability_and_equivalence` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Driver.parse_string` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

| Change |     Delta |      % |              Time |   Samples | Caller          | Location                                              |
| -----: | --------: | -----: | ----------------: | --------: | --------------- | ----------------------------------------------------- |
| +19.4% | +142.00ms | 100.0% | 731.0ms → 873.0ms | 731 → 873 | `lib2to3_parse` | `/venv/lib/python3.15/site-packages/black/parsing.py` |

##### `lib2to3_parse` (`/venv/lib/python3.15/site-packages/black/parsing.py`)

| Change |     Delta |      % |              Time |   Samples | Caller             | Location                                               |
| -----: | --------: | -----: | ----------------: | --------: | ------------------ | ------------------------------------------------------ |
| +19.4% | +142.00ms | 100.0% | 731.0ms → 873.0ms | 731 → 873 | `_format_str_once` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Driver.parse_tokens` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

| Change |     Delta |      % |              Time |   Samples | Caller                | Location                                                      |
| -----: | --------: | -----: | ----------------: | --------: | --------------------- | ------------------------------------------------------------- |
| +19.3% | +141.00ms | 100.0% | 730.0ms → 871.0ms | 730 → 871 | `Driver.parse_string` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `Parser.addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

| Change |     Delta |      % |              Time |   Samples | Caller                | Location                                                      |
| -----: | --------: | -----: | ----------------: | --------: | --------------------- | ------------------------------------------------------------- |
| +18.2% | +116.00ms | 100.0% | 639.0ms → 755.0ms | 639 → 755 | `Driver.parse_tokens` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `Parser._addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

|  Change |     Delta |             % |              Time |   Samples | Caller                             | Location                                                      |
| ------: | --------: | ------------: | ----------------: | --------: | ---------------------------------- | ------------------------------------------------------------- |
|  +16.7% | +102.00ms | 98.7% → 99.4% | 610.0ms → 712.0ms | 610 → 712 | `Parser.addtoken`                  | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`  |
| removed |   -2.00ms |   0.3% → 0.0% |       2.0ms → 0ms |     2 → 0 | `Logger.debug`                     | `/usr/local/lib/python3.15/logging/__init__.py`               |
|  -50.0% |   -1.00ms |   0.3% → 0.1% |     2.0ms → 1.0ms |     2 → 1 | `Driver.parse_tokens`              | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
| removed |   -1.00ms |   0.2% → 0.0% |       1.0ms → 0ms |     1 → 0 | `Driver._partially_consume_prefix` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `convert` (`/venv/lib/python3.15/site-packages/blib2to3/pytree.py`)

| Change |    Delta |             % |              Time |   Samples | Caller         | Location                                                     |
| -----: | -------: | ------------: | ----------------: | --------: | -------------- | ------------------------------------------------------------ |
| +21.6% | +71.00ms | 96.8% → 95.5% | 329.0ms → 400.0ms | 329 → 400 | `Parser.shift` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py` |
| +72.7% |  +8.00ms |   3.2% → 4.5% |   11.0ms → 19.0ms |   11 → 19 | `Parser.pop`   | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py` |

##### `(garbage collector)` (`<unknown>`)

|  Change |    Delta |             % |              Time |   Samples | Caller                    | Location                                                     |
| ------: | -------: | ------------: | ----------------: | --------: | ------------------------- | ------------------------------------------------------------ |
|  +19.7% | +61.00ms | 61.9% → 61.0% | 309.0ms → 370.0ms | 309 → 370 | `convert`                 | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`      |
| +325.0% | +13.00ms |   0.8% → 2.8% |    4.0ms → 17.0ms |    4 → 17 | `catch_warnings.__exit__` | `/usr/local/lib/python3.15/_py_warnings.py`                  |
|  +13.7% | +10.00ms | 14.6% → 13.7% |   73.0ms → 83.0ms |   73 → 83 | `Leaf.prefix`             | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py`      |
| +112.5% |  +9.00ms |   1.6% → 2.8% |    8.0ms → 17.0ms |    8 → 17 | `hug_power_op`            | `/venv/lib/python3.15/site-packages/black/trans.py`          |
|  +43.8% |  +7.00ms |   3.2% → 3.8% |   16.0ms → 23.0ms |   16 → 23 | `Parser._addtoken`        | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py` |

##### `_get_module_details` (`<frozen runpy>`)

| Change |    Delta |     % |            Time | Samples | Caller                | Location         |
| -----: | -------: | ----: | --------------: | ------: | --------------------- | ---------------- |
| +42.6% | +23.00ms | 50.0% | 54.0ms → 77.0ms | 54 → 77 | `_get_module_details` | `<frozen runpy>` |
| +42.6% | +23.00ms | 50.0% | 54.0ms → 77.0ms | 54 → 77 | `run_module`          | `<frozen runpy>` |

##### `parse` (`/usr/local/lib/python3.15/ast.py`)

| Change |    Delta |      % |            Time | Samples | Caller                  | Location                                              |
| -----: | -------: | -----: | --------------: | ------: | ----------------------- | ----------------------------------------------------- |
| +58.2% | +32.00ms | 100.0% | 55.0ms → 87.0ms | 55 → 87 | `_parse_single_version` | `/venv/lib/python3.15/site-packages/black/parsing.py` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

| Change |    Delta |               % |              Time |   Samples | Caller                    | Location                        |
| -----: | -------: | --------------: | ----------------: | --------: | ------------------------- | ------------------------------- |
| +45.6% | +83.00ms | 330.9% → 304.6% | 182.0ms → 265.0ms | 182 → 265 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

| Change |    Delta |               % |              Time |   Samples | Caller           | Location                        |
| -----: | -------: | --------------: | ----------------: | --------: | ---------------- | ------------------------------- |
| +50.5% | +92.00ms | 337.0% → 322.4% | 182.0ms → 274.0ms | 182 → 274 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `_LoaderBasics.exec_module` (`<frozen importlib._bootstrap_external>`)

| Change |    Delta |               % |              Time |   Samples | Caller           | Location                        |
| -----: | -------: | --------------: | ----------------: | --------: | ---------------- | ------------------------------- |
| +39.7% | +71.00ms | 235.5% → 245.1% | 179.0ms → 250.0ms | 179 → 250 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|  Change |    Delta |               % |              Time |   Samples | Caller                              | Location                                 |
| ------: | -------: | --------------: | ----------------: | --------: | ----------------------------------- | ---------------------------------------- |
|  +44.2% | +69.00ms | 288.9% → 292.2% | 156.0ms → 225.0ms | 156 → 225 | `_LoaderBasics.exec_module`         | `<frozen importlib._bootstrap_external>` |
| +900.0% |  +9.00ms |    1.9% → 13.0% |    1.0ms → 10.0ms |    1 → 10 | `ExtensionFileLoader.create_module` | `<frozen importlib._bootstrap_external>` |
|  +85.7% |  +6.00ms |   13.0% → 16.9% |    7.0ms → 13.0ms |    7 → 13 | `_handle_fromlist`                  | `<frozen importlib._bootstrap>`          |
| +150.0% |  +3.00ms |     3.7% → 6.5% |     2.0ms → 5.0ms |     2 → 5 | `ExtensionFileLoader.exec_module`   | `<frozen importlib._bootstrap_external>` |
|     new |  +3.00ms |     0.0% → 3.9% |       0ms → 3.0ms |     0 → 3 | `_find_and_load_unlocked`           | `<frozen importlib._bootstrap>`          |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|  Change |    Delta |             % |            Time | Samples | Caller                | Location                                               |
| ------: | -------: | ------------: | --------------: | ------: | --------------------- | ------------------------------------------------------ |
|  +42.6% | +23.00ms | 98.2% → 98.7% | 54.0ms → 77.0ms | 54 → 77 | `_get_module_details` | `<frozen runpy>`                                       |
|  +38.9% | +21.00ms | 98.2% → 96.2% | 54.0ms → 75.0ms | 54 → 75 | `<module>`            | `/venv/lib/python3.15/site-packages/black/__init__.py` |
| +566.7% | +17.00ms |  5.5% → 25.6% |  3.0ms → 20.0ms |  3 → 20 | `<module>`            | `/venv/lib/python3.15/site-packages/black/linegen.py`  |
| +266.7% | +16.00ms | 10.9% → 28.2% |  6.0ms → 22.0ms |  6 → 22 | `<module>`            | `/venv/lib/python3.15/site-packages/black/cache.py`    |
| removed | -11.00ms |  20.0% → 0.0% |    11.0ms → 0ms |  11 → 0 | `<module>`            | `/venv/lib/python3.15/site-packages/black/ranges.py`   |

##### `catch_warnings.__exit__` (`/usr/local/lib/python3.15/_py_warnings.py`)

|  Change |    Delta |      % |           Time | Samples | Caller                  | Location                                              |
| ------: | -------: | -----: | -------------: | ------: | ----------------------- | ----------------------------------------------------- |
| +325.0% | +13.00ms | 100.0% | 4.0ms → 17.0ms |  4 → 17 | `_parse_single_version` | `/venv/lib/python3.15/site-packages/black/parsing.py` |

##### `<module>` (`/usr/local/lib/python3.15/hashlib.py`)

|  Change |    Delta |      % |           Time | Samples | Caller                      | Location                        |
| ------: | -------: | -----: | -------------: | ------: | --------------------------- | ------------------------------- |
| +333.3% | +10.00ms | 100.0% | 3.0ms → 13.0ms |  3 → 13 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `ExtensionFileLoader.create_module` (`<frozen importlib._bootstrap_external>`)

|  Change |   Delta |      % |           Time | Samples | Caller             | Location                        |
| ------: | ------: | -----: | -------------: | ------: | ------------------ | ------------------------------- |
| +900.0% | +9.00ms | 100.0% | 1.0ms → 10.0ms |  1 → 10 | `module_from_spec` | `<frozen importlib._bootstrap>` |

##### `module_from_spec` (`<frozen importlib._bootstrap>`)

|  Change |   Delta |      % |           Time | Samples | Caller           | Location                        |
| ------: | ------: | -----: | -------------: | ------: | ---------------- | ------------------------------- |
| +900.0% | +9.00ms | 100.0% | 1.0ms → 10.0ms |  1 → 10 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `dataclass` (`/usr/local/lib/python3.15/dataclasses.py`)

|  Change |   Delta |             % |          Time | Samples | Caller     | Location                                                          |
| ------: | ------: | ------------: | ------------: | ------: | ---------- | ----------------------------------------------------------------- |
| +300.0% | +3.00ms | 33.3% → 40.0% | 1.0ms → 4.0ms |   1 → 4 | `<module>` | `/venv/lib/python3.15/site-packages/black/lines.py`               |
|     new | +2.00ms |  0.0% → 20.0% |   0ms → 2.0ms |   0 → 2 | `<module>` | `/venv/lib/python3.15/site-packages/black/handle_ipynb_magics.py` |
|     new | +2.00ms |  0.0% → 20.0% |   0ms → 2.0ms |   0 → 2 | `<module>` | `/venv/lib/python3.15/site-packages/black/ranges.py`              |

##### `FileFinder.find_spec` (`<frozen importlib._bootstrap_external>`)

| Change |   Delta |             % |        Time | Samples | Caller                 | Location                                 |
| -----: | ------: | ------------: | ----------: | ------: | ---------------------- | ---------------------------------------- |
|    new | +6.00ms | 0.0% → 100.0% | 0ms → 6.0ms |   0 → 6 | `PathFinder._get_spec` | `<frozen importlib._bootstrap_external>` |

##### `PathFinder._get_spec` (`<frozen importlib._bootstrap_external>`)

| Change |   Delta |             % |        Time | Samples | Caller                 | Location                                 |
| -----: | ------: | ------------: | ----------: | ------: | ---------------------- | ---------------------------------------- |
|    new | +6.00ms | 0.0% → 100.0% | 0ms → 6.0ms |   0 → 6 | `PathFinder.find_spec` | `<frozen importlib._bootstrap_external>` |

##### `PathFinder.find_spec` (`<frozen importlib._bootstrap_external>`)

| Change |   Delta |             % |        Time | Samples | Caller       | Location                        |
| -----: | ------: | ------------: | ----------: | ------: | ------------ | ------------------------------- |
|    new | +6.00ms | 0.0% → 100.0% | 0ms → 6.0ms |   0 → 6 | `_find_spec` | `<frozen importlib._bootstrap>` |

##### `_find_spec` (`<frozen importlib._bootstrap>`)

|  Change |   Delta |             % |        Time | Samples | Caller                               | Location                        |
| ------: | ------: | ------------: | ----------: | ------: | ------------------------------------ | ------------------------------- |
|     new | +6.00ms | 0.0% → 100.0% | 0ms → 6.0ms |   0 → 6 | `_find_and_load_unlocked`            | `<frozen importlib._bootstrap>` |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `_HierarchicalLockManager.__enter__` | `<frozen importlib._bootstrap>` |

##### `<module>` (`/venv/lib/python3.15/site-packages/black/ranges.py`)

| Change |   Delta |      % |           Time | Samples | Caller                      | Location                        |
| -----: | ------: | -----: | -------------: | ------: | --------------------------- | ------------------------------- |
| -81.8% | -9.00ms | 100.0% | 11.0ms → 2.0ms |  11 → 2 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `is_docstring` (`/venv/lib/python3.15/site-packages/black/nodes.py`)

| Change |   Delta |      % |          Time | Samples | Caller                       | Location                                              |
| -----: | ------: | -----: | ------------: | ------: | ---------------------------- | ----------------------------------------------------- |
| -87.5% | -7.00ms | 100.0% | 8.0ms → 1.0ms |   8 → 1 | `LineGenerator.visit_STRING` | `/venv/lib/python3.15/site-packages/black/linegen.py` |

##### `LineGenerator.visit_STRING` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

| Change |   Delta |      % |           Time | Samples | Caller          | Location                                            |
| -----: | ------: | -----: | -------------: | ------: | --------------- | --------------------------------------------------- |
| -50.0% | -6.00ms | 100.0% | 12.0ms → 6.0ms |  12 → 6 | `Visitor.visit` | `/venv/lib/python3.15/site-packages/black/nodes.py` |

##### `generate_grammar` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py`)

| Change |   Delta |      % |           Time | Samples | Caller         | Location                                                      |
| -----: | ------: | -----: | -------------: | ------: | -------------- | ------------------------------------------------------------- |
| -36.4% | -4.00ms | 100.0% | 11.0ms → 7.0ms |  11 → 7 | `load_grammar` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

| Change |   Delta |      % |           Time | Samples | Caller                  | Location                                 |
| -----: | ------: | -----: | -------------: | ------: | ----------------------- | ---------------------------------------- |
| -30.0% | -3.00ms | 100.0% | 10.0ms → 7.0ms |  10 → 7 | `SourceLoader.get_code` | `<frozen importlib._bootstrap_external>` |

##### `ParserGenerator.make_first` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py`)

| Change |   Delta |      % |          Time | Samples | Caller                         | Location                                                    |
| -----: | ------: | -----: | ------------: | ------: | ------------------------------ | ----------------------------------------------------------- |
| -75.0% | -3.00ms | 100.0% | 4.0ms → 1.0ms |   4 → 1 | `ParserGenerator.make_grammar` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py` |

##### `ParserGenerator.make_grammar` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py`)

| Change |   Delta |      % |          Time | Samples | Caller             | Location                                                    |
| -----: | ------: | -----: | ------------: | ------: | ------------------ | ----------------------------------------------------------- |
| -50.0% | -3.00ms | 100.0% | 6.0ms → 3.0ms |   6 → 3 | `generate_grammar` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py` |

##### `<module>` (`/venv/lib/python3.15/site-packages/black/comments.py`)

| Change |   Delta |      % |            Time | Samples | Caller                      | Location                        |
| -----: | ------: | -----: | --------------: | ------: | --------------------------- | ------------------------------- |
| -18.7% | -3.00ms | 100.0% | 16.0ms → 13.0ms | 16 → 13 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `load_grammar` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

| Change |   Delta |      % |           Time | Samples | Caller                  | Location                                                      |
| -----: | ------: | -----: | -------------: | ------: | ----------------------- | ------------------------------------------------------------- |
| -27.3% | -3.00ms | 100.0% | 11.0ms → 8.0ms |  11 → 8 | `load_packaged_grammar` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `load_packaged_grammar` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

| Change |   Delta |      % |           Time | Samples | Caller       | Location                                                |
| -----: | ------: | -----: | -------------: | ------: | ------------ | ------------------------------------------------------- |
| -27.3% | -3.00ms | 100.0% | 11.0ms → 8.0ms |  11 → 8 | `initialize` | `/venv/lib/python3.15/site-packages/blib2to3/pygram.py` |

##### `initialize` (`/venv/lib/python3.15/site-packages/blib2to3/pygram.py`)

| Change |   Delta |      % |           Time | Samples | Caller     | Location                                            |
| -----: | ------: | -----: | -------------: | ------: | ---------- | --------------------------------------------------- |
| -27.3% | -3.00ms | 100.0% | 11.0ms → 8.0ms |  11 → 8 | `<module>` | `/venv/lib/python3.15/site-packages/black/nodes.py` |

##### `<module>` (`/usr/local/lib/python3.15/traceback.py`)

|  Change |   Delta |             % |        Time | Samples | Caller                      | Location                        |
| ------: | ------: | ------------: | ----------: | ------: | --------------------------- | ------------------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `<module>` (`/usr/local/lib/python3.15/pickle.py`)

|  Change |   Delta |             % |        Time | Samples | Caller                      | Location                        |
| ------: | ------: | ------------: | ----------: | ------: | --------------------------- | ------------------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `<module>` (`/venv/lib/python3.15/site-packages/black/strings.py`)

|  Change |   Delta |             % |        Time | Samples | Caller                      | Location                        |
| ------: | ------: | ------------: | ----------: | ------: | --------------------------- | ------------------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `SubPattern.getwidth` (`/usr/local/lib/python3.15/re/_parser.py`)

|  Change |   Delta |             % |        Time | Samples | Caller                | Location                                    |
| ------: | ------: | ------------: | ----------: | ------: | --------------------- | ------------------------------------------- |
| removed | -3.00ms | 150.0% → 0.0% | 3.0ms → 0ms |   3 → 0 | `SubPattern.getwidth` | `/usr/local/lib/python3.15/re/_parser.py`   |
| removed | -1.00ms |  50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `_compile_info`       | `/usr/local/lib/python3.15/re/_compiler.py` |

##### `Field.__init__` (`/usr/local/lib/python3.15/dataclasses.py`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location    |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ----------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `__init__` | `<unknown>` |

##### `field` (`/usr/local/lib/python3.15/dataclasses.py`)

|  Change |   Delta |             % |        Time | Samples | Caller       | Location                                   |
| ------: | ------: | ------------: | ----------: | ------: | ------------ | ------------------------------------------ |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `_get_field` | `/usr/local/lib/python3.15/dataclasses.py` |

##### `_get_field` (`/usr/local/lib/python3.15/dataclasses.py`)

|  Change |   Delta |             % |        Time | Samples | Caller           | Location                                   |
| ------: | ------: | ------------: | ----------: | ------: | ---------------- | ------------------------------------------ |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `_process_class` | `/usr/local/lib/python3.15/dataclasses.py` |

##### `Logger.debug` (`/usr/local/lib/python3.15/logging/__init__.py`)

| Change |   Delta |      % |          Time | Samples | Caller                | Location                                                      |
| -----: | ------: | -----: | ------------: | ------: | --------------------- | ------------------------------------------------------------- |
| -50.0% | -2.00ms | 100.0% | 4.0ms → 2.0ms |   4 → 2 | `Driver.parse_tokens` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `get_string_prefix` (`/venv/lib/python3.15/site-packages/black/strings.py`)

|  Change |   Delta |            % |        Time | Samples | Caller                       | Location                                              |
| ------: | ------: | -----------: | ----------: | ------: | ---------------------------- | ----------------------------------------------------- |
| removed | -1.00ms | 50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `is_docstring`               | `/venv/lib/python3.15/site-packages/black/nodes.py`   |
| removed | -1.00ms | 50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `LineGenerator.visit_STRING` | `/venv/lib/python3.15/site-packages/black/linegen.py` |

##### `Leaf.clone` (`/venv/lib/python3.15/site-packages/blib2to3/pytree.py`)

| Change |   Delta |      % |          Time | Samples | Caller         | Location                                            |
| -----: | ------: | -----: | ------------: | ------: | -------------- | --------------------------------------------------- |
| -66.7% | -2.00ms | 100.0% | 3.0ms → 1.0ms |   3 → 1 | `hug_power_op` | `/venv/lib/python3.15/site-packages/black/trans.py` |

##### `Line.contains_uncollapsable_type_comments` (`/venv/lib/python3.15/site-packages/black/lines.py`)

|  Change |   Delta |             % |        Time | Samples | Caller           | Location                                              |
| ------: | ------: | ------------: | ----------: | ------: | ---------------- | ----------------------------------------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `transform_line` | `/venv/lib/python3.15/site-packages/black/linegen.py` |

##### `prev_siblings_are` (`/venv/lib/python3.15/site-packages/black/nodes.py`)

| Change |   Delta |      % |          Time | Samples | Caller         | Location                                            |
| -----: | ------: | -----: | ------------: | ------: | -------------- | --------------------------------------------------- |
| -66.7% | -2.00ms | 100.0% | 3.0ms → 1.0ms |   3 → 1 | `is_docstring` | `/venv/lib/python3.15/site-packages/black/nodes.py` |

##### `delimiter_split` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|  Change |   Delta |             % |        Time | Samples | Caller                                             | Location                                              |
| ------: | ------: | ------------: | ----------: | ------: | -------------------------------------------------- | ----------------------------------------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `dont_increase_indentation.<locals>.split_wrapper` | `/venv/lib/python3.15/site-packages/black/linegen.py` |

##### `dont_increase_indentation.<locals>.split_wrapper` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|  Change |   Delta |             % |        Time | Samples | Caller            | Location                                              |
| ------: | ------: | ------------: | ----------: | ------: | ----------------- | ----------------------------------------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `run_transformer` | `/venv/lib/python3.15/site-packages/black/linegen.py` |

##### `<module>` (`/venv/lib/python3.15/site-packages/black/nodes.py`)

| Change |   Delta |      % |            Time | Samples | Caller                      | Location                        |
| -----: | ------: | -----: | --------------: | ------: | --------------------------- | ------------------------------- |
| -13.3% | -2.00ms | 100.0% | 15.0ms → 13.0ms | 15 → 13 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `EmptyLineTracker.maybe_empty_lines` (`/venv/lib/python3.15/site-packages/black/lines.py`)

| Change |   Delta |      % |            Time | Samples | Caller             | Location                                               |
| -----: | ------: | -----: | --------------: | ------: | ------------------ | ------------------------------------------------------ |
| -13.3% | -2.00ms | 100.0% | 15.0ms → 13.0ms | 15 → 13 | `_format_str_once` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `<module>` (`/venv/lib/python3.15/site-packages/click/__init__.py`)

| Change |   Delta |      % |          Time | Samples | Caller                      | Location                        |
| -----: | ------: | -----: | ------------: | ------: | --------------------------- | ------------------------------- |
| -25.0% | -1.00ms | 100.0% | 4.0ms → 3.0ms |   4 → 3 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `<module>` (`/usr/local/lib/python3.15/tokenize.py`)

|  Change |   Delta |             % |        Time | Samples | Caller                      | Location                        |
| ------: | ------: | ------------: | ----------: | ------: | --------------------------- | ------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `compile` (`/usr/local/lib/python3.15/re/_compiler.py`)

| Change |   Delta |      % |          Time | Samples | Caller     | Location                                   |
| -----: | ------: | -----: | ------------: | ------: | ---------- | ------------------------------------------ |
| -20.0% | -1.00ms | 100.0% | 5.0ms → 4.0ms |   5 → 4 | `_compile` | `/usr/local/lib/python3.15/re/__init__.py` |

##### `_compile` (`/usr/local/lib/python3.15/re/__init__.py`)

| Change |   Delta |      % |          Time | Samples | Caller    | Location                                   |
| -----: | ------: | -----: | ------------: | ------: | --------- | ------------------------------------------ |
| -20.0% | -1.00ms | 100.0% | 5.0ms → 4.0ms |   5 → 4 | `compile` | `/usr/local/lib/python3.15/re/__init__.py` |

##### `compile` (`/usr/local/lib/python3.15/re/__init__.py`)

|  Change |   Delta |            % |        Time | Samples | Caller         | Location                                                        |
| ------: | ------: | -----------: | ----------: | ------: | -------------- | --------------------------------------------------------------- |
|     new | +2.00ms | 0.0% → 50.0% | 0ms → 2.0ms |   0 → 2 | `_sys_version` | `/usr/local/lib/python3.15/platform.py`                         |
| removed | -1.00ms | 20.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `TextWrapper`  | `/usr/local/lib/python3.15/textwrap.py`                         |
| removed | -1.00ms | 20.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `<module>`     | `/usr/local/lib/python3.15/traceback.py`                        |
| removed | -1.00ms | 20.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `<module>`     | `/venv/lib/python3.15/site-packages/black/strings.py`           |
| removed | -1.00ms | 20.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `<module>`     | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py` |

##### `TextWrapper` (`/usr/local/lib/python3.15/textwrap.py`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location                                |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | --------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `<module>` | `/usr/local/lib/python3.15/textwrap.py` |

##### `<module>` (`/usr/local/lib/python3.15/textwrap.py`)

|  Change |   Delta |             % |        Time | Samples | Caller                      | Location                        |
| ------: | ------: | ------------: | ----------: | ------: | --------------------------- | ------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `ABCMeta.__new__` (`<frozen abc>`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location                                            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | --------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `<module>` | `/venv/lib/python3.15/site-packages/click/types.py` |

##### `Tokenizer.get` (`/usr/local/lib/python3.15/re/_parser.py`)

|  Change |   Delta |             % |        Time | Samples | Caller   | Location                                  |
| ------: | ------: | ------------: | ----------: | ------: | -------- | ----------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `_parse` | `/usr/local/lib/python3.15/re/_parser.py` |

##### `_compile_info` (`/usr/local/lib/python3.15/re/_compiler.py`)

|  Change |   Delta |             % |        Time | Samples | Caller  | Location                                    |
| ------: | ------: | ------------: | ----------: | ------: | ------- | ------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `_code` | `/usr/local/lib/python3.15/re/_compiler.py` |

##### `<module>` (`/usr/local/lib/python3.15/tomllib/__init__.py`)

|  Change |   Delta |             % |        Time | Samples | Caller                      | Location                        |
| ------: | ------: | ------------: | ----------: | ------: | --------------------------- | ------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

#### Callees

Callees with the largest change in contribution to each function's total time. Inlining can make callee attribution imprecise.

##### `run_module` (`<frozen runpy>`)

| Change |     Delta |             % |            Time |       Samples | Callee                | Location         |
| -----: | --------: | ------------: | --------------: | ------------: | --------------------- | ---------------- |
| +23.7% | +305.00ms | 96.0% → 95.4% |   1.29s → 1.59s | 1,286 → 1,591 | `_run_module_code`    | `<frozen runpy>` |
| +42.6% |  +23.00ms |   4.0% → 4.6% | 54.0ms → 77.0ms |       54 → 77 | `_get_module_details` | `<frozen runpy>` |

##### `_run_code` (`<frozen runpy>`)

| Change |     Delta |             % |          Time |       Samples | Callee       | Location                                               |
| -----: | --------: | ------------: | ------------: | ------------: | ------------ | ------------------------------------------------------ |
| +24.5% | +328.00ms |        100.0% | 1.34s → 1.67s | 1,340 → 1,668 | `run_module` | `<frozen runpy>`                                       |
| +23.8% | +306.00ms | 95.9% → 95.4% | 1.29s → 1.59s | 1,285 → 1,591 | `<module>`   | `/venv/lib/python3.15/site-packages/black/__main__.py` |

##### `_run_module_as_main` (`<frozen runpy>`)

| Change |     Delta |      % |          Time |       Samples | Callee      | Location         |
| -----: | --------: | -----: | ------------: | ------------: | ----------- | ---------------- |
| +24.5% | +328.00ms | 100.0% | 1.34s → 1.67s | 1,340 → 1,668 | `_run_code` | `<frozen runpy>` |

##### `Command.main` (`/venv/lib/python3.15/site-packages/click/core.py`)

| Change |     Delta |              % |          Time |       Samples | Callee                 | Location                                           |
| -----: | --------: | -------------: | ------------: | ------------: | ---------------------- | -------------------------------------------------- |
| +23.7% | +305.00ms | 100.0% → 99.9% | 1.29s → 1.59s | 1,285 → 1,590 | `Command.invoke`       | `/venv/lib/python3.15/site-packages/click/core.py` |
|    new |   +1.00ms |    0.0% → 0.1% |   0ms → 1.0ms |         0 → 1 | `Command.make_context` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `Command.__call__` (`/venv/lib/python3.15/site-packages/click/core.py`)

| Change |     Delta |      % |          Time |       Samples | Callee         | Location                                           |
| -----: | --------: | -----: | ------------: | ------------: | -------------- | -------------------------------------------------- |
| +23.8% | +306.00ms | 100.0% | 1.29s → 1.59s | 1,285 → 1,591 | `Command.main` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `patched_main` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |     Delta |      % |          Time |       Samples | Callee             | Location                                           |
| -----: | --------: | -----: | ------------: | ------------: | ------------------ | -------------------------------------------------- |
| +23.8% | +306.00ms | 100.0% | 1.29s → 1.59s | 1,285 → 1,591 | `Command.__call__` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `<module>` (`/venv/lib/python3.15/site-packages/black/__main__.py`)

| Change |     Delta |      % |          Time |       Samples | Callee         | Location                                               |
| -----: | --------: | -----: | ------------: | ------------: | -------------- | ------------------------------------------------------ |
| +23.8% | +306.00ms | 100.0% | 1.29s → 1.59s | 1,285 → 1,591 | `patched_main` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `main` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |     Delta |              % |          Time |       Samples | Callee         | Location                                               |
| -----: | --------: | -------------: | ------------: | ------------: | -------------- | ------------------------------------------------------ |
| +23.6% | +303.00ms | 100.0% → 99.9% | 1.29s → 1.59s | 1,285 → 1,588 | `reformat_one` | `/venv/lib/python3.15/site-packages/black/__init__.py` |
|    new |   +2.00ms |    0.0% → 0.1% |   0ms → 2.0ms |         0 → 2 | `get_sources`  | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `pass_context.<locals>.new_func` (`/venv/lib/python3.15/site-packages/click/decorators.py`)

| Change |     Delta |      % |          Time |       Samples | Callee | Location                                               |
| -----: | --------: | -----: | ------------: | ------------: | ------ | ------------------------------------------------------ |
| +23.7% | +305.00ms | 100.0% | 1.29s → 1.59s | 1,285 → 1,590 | `main` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Context.invoke` (`/venv/lib/python3.15/site-packages/click/core.py`)

| Change |     Delta |      % |          Time |       Samples | Callee                           | Location                                                 |
| -----: | --------: | -----: | ------------: | ------------: | -------------------------------- | -------------------------------------------------------- |
| +23.7% | +305.00ms | 100.0% | 1.29s → 1.59s | 1,285 → 1,590 | `pass_context.<locals>.new_func` | `/venv/lib/python3.15/site-packages/click/decorators.py` |

##### `Command.invoke` (`/venv/lib/python3.15/site-packages/click/core.py`)

| Change |     Delta |      % |          Time |       Samples | Callee           | Location                                           |
| -----: | --------: | -----: | ------------: | ------------: | ---------------- | -------------------------------------------------- |
| +23.7% | +305.00ms | 100.0% | 1.29s → 1.59s | 1,285 → 1,590 | `Context.invoke` | `/venv/lib/python3.15/site-packages/click/core.py` |

##### `_run_module_code` (`<frozen runpy>`)

| Change |     Delta |              % |          Time |       Samples | Callee      | Location         |
| -----: | --------: | -------------: | ------------: | ------------: | ----------- | ---------------- |
| +23.8% | +306.00ms | 99.9% → 100.0% | 1.29s → 1.59s | 1,285 → 1,591 | `_run_code` | `<frozen runpy>` |

##### `reformat_one` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |     Delta |              % |          Time |       Samples | Callee                 | Location                                               |
| -----: | --------: | -------------: | ------------: | ------------: | ---------------------- | ------------------------------------------------------ |
| +23.5% | +302.00ms | 100.0% → 99.9% | 1.29s → 1.59s | 1,285 → 1,587 | `format_file_in_place` | `/venv/lib/python3.15/site-packages/black/__init__.py` |
|    new |   +1.00ms |    0.0% → 0.1% |   0ms → 1.0ms |         0 → 1 | `Cache.write`          | `/venv/lib/python3.15/site-packages/black/cache.py`    |

##### `format_file_in_place` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |     Delta |     % |          Time |       Samples | Callee                 | Location                                               |
| -----: | --------: | ----: | ------------: | ------------: | ---------------------- | ------------------------------------------------------ |
| +23.5% | +302.00ms | 99.9% | 1.28s → 1.59s | 1,284 → 1,586 | `format_file_contents` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `format_file_contents` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |     Delta |             % |              Time |   Samples | Callee                            | Location                                               |
| -----: | --------: | ------------: | ----------------: | --------: | --------------------------------- | ------------------------------------------------------ |
| +36.7% | +232.00ms | 49.2% → 54.5% | 632.0ms → 864.0ms | 632 → 864 | `check_stability_and_equivalence` | `/venv/lib/python3.15/site-packages/black/__init__.py` |
| +10.7% |  +70.00ms | 50.8% → 45.5% | 652.0ms → 722.0ms | 652 → 722 | `format_str`                      | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `check_stability_and_equivalence` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |     Delta |             % |              Time |   Samples | Callee              | Location                                               |
| -----: | --------: | ------------: | ----------------: | --------: | ------------------- | ------------------------------------------------------ |
| +28.0% | +150.00ms | 84.7% → 79.3% | 535.0ms → 685.0ms | 535 → 685 | `assert_stable`     | `/venv/lib/python3.15/site-packages/black/__init__.py` |
| +85.7% |  +78.00ms | 14.4% → 19.6% |  91.0ms → 169.0ms |  91 → 169 | `assert_equivalent` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `_format_str_once` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |     Delta |             % |              Time |   Samples | Callee                               | Location                                               |
| -----: | --------: | ------------: | ----------------: | --------: | ------------------------------------ | ------------------------------------------------------ |
| +19.4% | +142.00ms | 62.0% → 62.5% | 731.0ms → 873.0ms | 731 → 873 | `lib2to3_parse`                      | `/venv/lib/python3.15/site-packages/black/parsing.py`  |
| +54.9% |  +28.00ms |   4.3% → 5.7% |   51.0ms → 79.0ms |   51 → 79 | `transform_line`                     | `/venv/lib/python3.15/site-packages/black/linegen.py`  |
| +10.0% |  +24.00ms | 20.4% → 19.0% | 241.0ms → 265.0ms | 241 → 265 | `Visitor.visit`                      | `/venv/lib/python3.15/site-packages/black/nodes.py`    |
| +21.2% |  +22.00ms |   8.8% → 9.0% | 104.0ms → 126.0ms | 104 → 126 | `detect_target_versions`             | `/venv/lib/python3.15/site-packages/black/__init__.py` |
| -13.3% |   -2.00ms |   1.3% → 0.9% |   15.0ms → 13.0ms |   15 → 13 | `EmptyLineTracker.maybe_empty_lines` | `/venv/lib/python3.15/site-packages/black/lines.py`    |

##### `assert_stable` (`/venv/lib/python3.15/site-packages/black/__init__.py`)

| Change |     Delta |             % |              Time |   Samples | Callee             | Location                                               |
| -----: | --------: | ------------: | ----------------: | --------: | ------------------ | ------------------------------------------------------ |
| +28.1% | +150.00ms | 99.6% → 99.7% | 533.0ms → 683.0ms | 533 → 683 | `_format_str_once` | `/venv/lib/python3.15/site-packages/black/__init__.py` |

##### `Driver.parse_string` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

| Change |     Delta |             % |              Time |   Samples | Callee                | Location                                                      |
| -----: | --------: | ------------: | ----------------: | --------: | --------------------- | ------------------------------------------------------------- |
| +19.3% | +141.00ms | 99.9% → 99.8% | 730.0ms → 871.0ms | 730 → 871 | `Driver.parse_tokens` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `lib2to3_parse` (`/venv/lib/python3.15/site-packages/black/parsing.py`)

| Change |     Delta |      % |              Time |   Samples | Callee                | Location                                                      |
| -----: | --------: | -----: | ----------------: | --------: | --------------------- | ------------------------------------------------------------- |
| +19.4% | +142.00ms | 100.0% | 731.0ms → 873.0ms | 731 → 873 | `Driver.parse_string` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `Driver.parse_tokens` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

|  Change |     Delta |             % |              Time |   Samples | Callee                | Location                                                      |
| ------: | --------: | ------------: | ----------------: | --------: | --------------------- | ------------------------------------------------------------- |
|  +18.2% | +116.00ms | 87.5% → 86.7% | 639.0ms → 755.0ms | 639 → 755 | `Parser.addtoken`     | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`  |
| +119.2% |  +31.00ms |   3.6% → 6.5% |   26.0ms → 57.0ms |   26 → 57 | `TokenProxy.__next__` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |
|  -50.0% |   -2.00ms |   0.5% → 0.2% |     4.0ms → 2.0ms |     4 → 2 | `Logger.debug`        | `/usr/local/lib/python3.15/logging/__init__.py`               |
|  +33.3% |   +1.00ms |   0.4% → 0.5% |     3.0ms → 4.0ms |     3 → 4 | `(garbage collector)` | `<unknown>`                                                   |
|  -50.0% |   -1.00ms |   0.3% → 0.1% |     2.0ms → 1.0ms |     2 → 1 | `Parser._addtoken`    | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`  |

##### `Parser.addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

| Change |     Delta |             % |              Time |   Samples | Callee             | Location                                                        |
| -----: | --------: | ------------: | ----------------: | --------: | ------------------ | --------------------------------------------------------------- |
| +16.7% | +102.00ms | 95.5% → 94.3% | 610.0ms → 712.0ms | 610 → 712 | `Parser._addtoken` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |
| +41.7% |   +5.00ms |   1.9% → 2.3% |   12.0ms → 17.0ms |   12 → 17 | `generate_tokens`  | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/tokenize.py` |
| +50.0% |   +2.00ms |   0.6% → 0.8% |     4.0ms → 6.0ms |     4 → 6 | `Parser.classify`  | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`    |

##### `Parser._addtoken` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py`)

| Change |    Delta |           % |              Time |   Samples | Callee                | Location                                                     |
| -----: | -------: | ----------: | ----------------: | --------: | --------------------- | ------------------------------------------------------------ |
| +15.8% | +56.00ms |       57.4% | 355.0ms → 411.0ms | 355 → 411 | `Parser.shift`        | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py` |
| +31.4% | +11.00ms | 5.7% → 6.4% |   35.0ms → 46.0ms |   35 → 46 | `Parser.pop`          | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py` |
| +43.8% |  +7.00ms | 2.6% → 3.2% |   16.0ms → 23.0ms |   16 → 23 | `(garbage collector)` | `<unknown>`                                                  |
| +54.5% |  +6.00ms | 1.8% → 2.4% |   11.0ms → 17.0ms |   11 → 17 | `Parser.push`         | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py` |

##### `convert` (`/venv/lib/python3.15/site-packages/blib2to3/pytree.py`)

|  Change |    Delta |             % |              Time |   Samples | Callee                | Location                                                |
| ------: | -------: | ------------: | ----------------: | --------: | --------------------- | ------------------------------------------------------- |
|  +19.7% | +61.00ms | 90.9% → 88.3% | 309.0ms → 370.0ms | 309 → 370 | `(garbage collector)` | `<unknown>`                                             |
| +120.0% |  +6.00ms |   1.5% → 2.6% |    5.0ms → 11.0ms |    5 → 11 | `Node.__init__`       | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py` |
|     new |  +4.00ms |   0.0% → 1.0% |       0ms → 4.0ms |     0 → 4 | `Leaf.__init__`       | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py` |
|     ~0% | -<0.01µs |   6.2% → 5.0% |            21.0ms |        21 | `Base.__new__`        | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py` |

##### `_get_module_details` (`<frozen runpy>`)

| Change |    Delta |     % |            Time | Samples | Callee                | Location                        |
| -----: | -------: | ----: | --------------: | ------: | --------------------- | ------------------------------- |
| +42.6% | +23.00ms | 50.0% | 54.0ms → 77.0ms | 54 → 77 | `_find_and_load`      | `<frozen importlib._bootstrap>` |
| +42.6% | +23.00ms | 50.0% | 54.0ms → 77.0ms | 54 → 77 | `_get_module_details` | `<frozen runpy>`                |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

|  Change |    Delta |               % |              Time |   Samples | Callee                            | Location                                 |
| ------: | -------: | --------------: | ----------------: | --------: | --------------------------------- | ---------------------------------------- |
|  +39.7% | +71.00ms | 325.5% → 287.4% | 179.0ms → 250.0ms | 179 → 250 | `_LoaderBasics.exec_module`       | `<frozen importlib._bootstrap_external>` |
| +900.0% |  +9.00ms |    1.8% → 11.5% |    1.0ms → 10.0ms |    1 → 10 | `module_from_spec`                | `<frozen importlib._bootstrap>`          |
| +150.0% |  +3.00ms |     3.6% → 5.7% |     2.0ms → 5.0ms |     2 → 5 | `ExtensionFileLoader.exec_module` | `<frozen importlib._bootstrap_external>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

| Change |    Delta |               % |              Time |   Samples | Callee                      | Location                        |
| -----: | -------: | --------------: | ----------------: | --------: | --------------------------- | ------------------------------- |
| +45.6% | +83.00ms | 337.0% → 311.8% | 182.0ms → 265.0ms | 182 → 265 | `_load_unlocked`            | `<frozen importlib._bootstrap>` |
|    new |  +6.00ms |     0.0% → 7.1% |       0ms → 6.0ms |     0 → 6 | `_find_spec`                | `<frozen importlib._bootstrap>` |
|    new |  +3.00ms |     0.0% → 3.5% |       0ms → 3.0ms |     0 → 3 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `_LoaderBasics.exec_module` (`<frozen importlib._bootstrap_external>`)

| Change |    Delta |               % |              Time |   Samples | Callee                      | Location                                 |
| -----: | -------: | --------------: | ----------------: | --------: | --------------------------- | ---------------------------------------- |
| +44.2% | +69.00ms | 205.3% → 220.6% | 156.0ms → 225.0ms | 156 → 225 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`          |
|  +8.7% |  +2.00ms |   30.3% → 24.5% |   23.0ms → 25.0ms |   23 → 25 | `SourceLoader.get_code`     | `<frozen importlib._bootstrap_external>` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|  Change |    Delta |             % |            Time | Samples | Callee           | Location                                               |
| ------: | -------: | ------------: | --------------: | ------: | ---------------- | ------------------------------------------------------ |
|  +42.6% | +23.00ms |        100.0% | 54.0ms → 77.0ms | 54 → 77 | `<module>`       | `/venv/lib/python3.15/site-packages/black/__init__.py` |
| +283.3% | +17.00ms | 11.1% → 29.9% |  6.0ms → 23.0ms |  6 → 23 | `<module>`       | `/venv/lib/python3.15/site-packages/black/cache.py`    |
| +566.7% | +17.00ms |  5.6% → 26.0% |  3.0ms → 20.0ms |  3 → 20 | `<module>`       | `/venv/lib/python3.15/site-packages/black/linegen.py`  |
| +333.3% | +10.00ms |  5.6% → 16.9% |  3.0ms → 13.0ms |  3 → 13 | `<module>`       | `/usr/local/lib/python3.15/hashlib.py`                 |
| +128.6% |  +9.00ms | 13.0% → 20.8% |  7.0ms → 16.0ms |  7 → 16 | `_find_and_load` | `<frozen importlib._bootstrap>`                        |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

| Change |    Delta |               % |              Time |   Samples | Callee                    | Location                        |
| -----: | -------: | --------------: | ----------------: | --------: | ------------------------- | ------------------------------- |
| +50.5% | +92.00ms | 330.9% → 351.3% | 182.0ms → 274.0ms | 182 → 274 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `catch_warnings.__exit__` (`/usr/local/lib/python3.15/_py_warnings.py`)

|  Change |    Delta |      % |           Time | Samples | Callee                | Location    |
| ------: | -------: | -----: | -------------: | ------: | --------------------- | ----------- |
| +325.0% | +13.00ms | 100.0% | 4.0ms → 17.0ms |  4 → 17 | `(garbage collector)` | `<unknown>` |

##### `<module>` (`/usr/local/lib/python3.15/hashlib.py`)

|  Change |    Delta |      % |           Time | Samples | Callee           | Location                        |
| ------: | -------: | -----: | -------------: | ------: | ---------------- | ------------------------------- |
| +333.3% | +10.00ms | 100.0% | 3.0ms → 13.0ms |  3 → 13 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `ExtensionFileLoader.create_module` (`<frozen importlib._bootstrap_external>`)

|  Change |   Delta |      % |           Time | Samples | Callee                      | Location                        |
| ------: | ------: | -----: | -------------: | ------: | --------------------------- | ------------------------------- |
| +900.0% | +9.00ms | 100.0% | 1.0ms → 10.0ms |  1 → 10 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `module_from_spec` (`<frozen importlib._bootstrap>`)

|  Change |   Delta |      % |           Time | Samples | Callee                              | Location                                 |
| ------: | ------: | -----: | -------------: | ------: | ----------------------------------- | ---------------------------------------- |
| +900.0% | +9.00ms | 100.0% | 1.0ms → 10.0ms |  1 → 10 | `ExtensionFileLoader.create_module` | `<frozen importlib._bootstrap_external>` |

##### `dataclass` (`/usr/local/lib/python3.15/dataclasses.py`)

|  Change |   Delta |              % |          Time | Samples | Callee                    | Location                                   |
| ------: | ------: | -------------: | ------------: | ------: | ------------------------- | ------------------------------------------ |
| +166.7% | +5.00ms | 100.0% → 80.0% | 3.0ms → 8.0ms |   3 → 8 | `dataclass.<locals>.wrap` | `/usr/local/lib/python3.15/dataclasses.py` |
|     new | +2.00ms |   0.0% → 20.0% |   0ms → 2.0ms |   0 → 2 | `(garbage collector)`     | `<unknown>`                                |

##### `FileFinder.find_spec` (`<frozen importlib._bootstrap_external>`)

| Change |   Delta |            % |        Time | Samples | Callee         | Location                                 |
| -----: | ------: | -----------: | ----------: | ------: | -------------- | ---------------------------------------- |
|    new | +3.00ms | 0.0% → 50.0% | 0ms → 3.0ms |   0 → 3 | `_path_isfile` | `<frozen importlib._bootstrap_external>` |
|    new | +1.00ms | 0.0% → 16.7% | 0ms → 1.0ms |   0 → 1 | `_path_join`   | `<frozen importlib._bootstrap_external>` |

##### `PathFinder._get_spec` (`<frozen importlib._bootstrap_external>`)

| Change |   Delta |             % |        Time | Samples | Callee                 | Location                                 |
| -----: | ------: | ------------: | ----------: | ------: | ---------------------- | ---------------------------------------- |
|    new | +6.00ms | 0.0% → 100.0% | 0ms → 6.0ms |   0 → 6 | `FileFinder.find_spec` | `<frozen importlib._bootstrap_external>` |

##### `PathFinder.find_spec` (`<frozen importlib._bootstrap_external>`)

| Change |   Delta |             % |        Time | Samples | Callee                 | Location                                 |
| -----: | ------: | ------------: | ----------: | ------: | ---------------------- | ---------------------------------------- |
|    new | +6.00ms | 0.0% → 100.0% | 0ms → 6.0ms |   0 → 6 | `PathFinder._get_spec` | `<frozen importlib._bootstrap_external>` |

##### `_find_spec` (`<frozen importlib._bootstrap>`)

| Change |   Delta |             % |        Time | Samples | Callee                 | Location                                 |
| -----: | ------: | ------------: | ----------: | ------: | ---------------------- | ---------------------------------------- |
|    new | +6.00ms | 0.0% → 100.0% | 0ms → 6.0ms |   0 → 6 | `PathFinder.find_spec` | `<frozen importlib._bootstrap_external>` |

##### `<module>` (`/venv/lib/python3.15/site-packages/black/ranges.py`)

|  Change |    Delta |             % |         Time | Samples | Callee           | Location                                   |
| ------: | -------: | ------------: | -----------: | ------: | ---------------- | ------------------------------------------ |
| removed | -11.00ms | 100.0% → 0.0% | 11.0ms → 0ms |  11 → 0 | `_find_and_load` | `<frozen importlib._bootstrap>`            |
|     new |  +2.00ms | 0.0% → 100.0% |  0ms → 2.0ms |   0 → 2 | `dataclass`      | `/usr/local/lib/python3.15/dataclasses.py` |

##### `is_docstring` (`/venv/lib/python3.15/site-packages/black/nodes.py`)

|  Change |   Delta |              % |          Time | Samples | Callee              | Location                                              |
| ------: | ------: | -------------: | ------------: | ------: | ------------------- | ----------------------------------------------------- |
|  -66.7% | -2.00ms | 37.5% → 100.0% | 3.0ms → 1.0ms |   3 → 1 | `prev_siblings_are` | `/venv/lib/python3.15/site-packages/black/nodes.py`   |
| removed | -1.00ms |   12.5% → 0.0% |   1.0ms → 0ms |   1 → 0 | `get_string_prefix` | `/venv/lib/python3.15/site-packages/black/strings.py` |

##### `LineGenerator.visit_STRING` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|  Change |   Delta |             % |          Time | Samples | Callee              | Location                                              |
| ------: | ------: | ------------: | ------------: | ------: | ------------------- | ----------------------------------------------------- |
|  -87.5% | -7.00ms | 66.7% → 16.7% | 8.0ms → 1.0ms |   8 → 1 | `is_docstring`      | `/venv/lib/python3.15/site-packages/black/nodes.py`   |
| +100.0% | +1.00ms |  8.3% → 33.3% | 1.0ms → 2.0ms |   1 → 2 | `fix_docstring`     | `/venv/lib/python3.15/site-packages/black/strings.py` |
| removed | -1.00ms |   8.3% → 0.0% |   1.0ms → 0ms |   1 → 0 | `get_string_prefix` | `/venv/lib/python3.15/site-packages/black/strings.py` |

##### `generate_grammar` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py`)

|  Change |   Delta |             % |          Time | Samples | Callee                         | Location                                                    |
| ------: | ------: | ------------: | ------------: | ------: | ------------------------------ | ----------------------------------------------------------- |
|  -50.0% | -3.00ms | 54.5% → 42.9% | 6.0ms → 3.0ms |   6 → 3 | `ParserGenerator.make_grammar` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py` |
| removed | -1.00ms |   9.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `__init__`                     | `<unknown>`                                                 |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|  Change |   Delta |            % |        Time | Samples | Callee                | Location    |
| ------: | ------: | -----------: | ----------: | ------: | --------------------- | ----------- |
| removed | -3.00ms | 30.0% → 0.0% | 3.0ms → 0ms |   3 → 0 | `(garbage collector)` | `<unknown>` |

##### `ParserGenerator.make_first` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py`)

| Change |   Delta |              % |          Time | Samples | Callee                       | Location                                                    |
| -----: | ------: | -------------: | ------------: | ------: | ---------------------------- | ----------------------------------------------------------- |
| -66.7% | -2.00ms | 75.0% → 100.0% | 3.0ms → 1.0ms |   3 → 1 | `ParserGenerator.make_label` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py` |

##### `ParserGenerator.make_grammar` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py`)

|  Change |   Delta |             % |          Time | Samples | Callee                       | Location                                                    |
| ------: | ------: | ------------: | ------------: | ------: | ---------------------------- | ----------------------------------------------------------- |
|  -75.0% | -3.00ms | 66.7% → 33.3% | 4.0ms → 1.0ms |   4 → 1 | `ParserGenerator.make_first` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py` |
| +100.0% | +1.00ms | 16.7% → 66.7% | 1.0ms → 2.0ms |   1 → 2 | `ParserGenerator.make_label` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py` |

##### `<module>` (`/venv/lib/python3.15/site-packages/black/comments.py`)

| Change |   Delta |      % |            Time | Samples | Callee           | Location                        |
| -----: | ------: | -----: | --------------: | ------: | ---------------- | ------------------------------- |
| -18.8% | -3.00ms | 100.0% | 16.0ms → 13.0ms | 16 → 13 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `load_grammar` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

| Change |   Delta |              % |           Time | Samples | Callee             | Location                                                    |
| -----: | ------: | -------------: | -------------: | ------: | ------------------ | ----------------------------------------------------------- |
| -36.4% | -4.00ms | 100.0% → 87.5% | 11.0ms → 7.0ms |  11 → 7 | `generate_grammar` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/pgen.py` |

##### `load_packaged_grammar` (`/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py`)

| Change |   Delta |      % |           Time | Samples | Callee         | Location                                                      |
| -----: | ------: | -----: | -------------: | ------: | -------------- | ------------------------------------------------------------- |
| -27.3% | -3.00ms | 100.0% | 11.0ms → 8.0ms |  11 → 8 | `load_grammar` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `initialize` (`/venv/lib/python3.15/site-packages/blib2to3/pygram.py`)

| Change |   Delta |      % |           Time | Samples | Callee                  | Location                                                      |
| -----: | ------: | -----: | -------------: | ------: | ----------------------- | ------------------------------------------------------------- |
| -27.3% | -3.00ms | 100.0% | 11.0ms → 8.0ms |  11 → 8 | `load_packaged_grammar` | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/driver.py` |

##### `<module>` (`/usr/local/lib/python3.15/traceback.py`)

|  Change |   Delta |            % |        Time | Samples | Callee           | Location                                   |
| ------: | ------: | -----------: | ----------: | ------: | ---------------- | ------------------------------------------ |
| removed | -1.00ms | 50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `_find_and_load` | `<frozen importlib._bootstrap>`            |
| removed | -1.00ms | 50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `compile`        | `/usr/local/lib/python3.15/re/__init__.py` |

##### `<module>` (`/usr/local/lib/python3.15/pickle.py`)

|  Change |   Delta |            % |        Time | Samples | Callee           | Location                        |
| ------: | ------: | -----------: | ----------: | ------: | ---------------- | ------------------------------- |
| removed | -1.00ms | 50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `<module>` (`/venv/lib/python3.15/site-packages/black/strings.py`)

|  Change |   Delta |            % |        Time | Samples | Callee           | Location                                   |
| ------: | ------: | -----------: | ----------: | ------: | ---------------- | ------------------------------------------ |
| removed | -1.00ms | 50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `_find_and_load` | `<frozen importlib._bootstrap>`            |
| removed | -1.00ms | 50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `compile`        | `/usr/local/lib/python3.15/re/__init__.py` |

##### `SubPattern.getwidth` (`/usr/local/lib/python3.15/re/_parser.py`)

|  Change |   Delta |             % |        Time | Samples | Callee                | Location                                  |
| ------: | ------: | ------------: | ----------: | ------: | --------------------- | ----------------------------------------- |
| removed | -3.00ms | 150.0% → 0.0% | 3.0ms → 0ms |   3 → 0 | `SubPattern.getwidth` | `/usr/local/lib/python3.15/re/_parser.py` |

##### `Field.__init__` (`/usr/local/lib/python3.15/dataclasses.py`)

|  Change |   Delta |             % |        Time | Samples | Callee                | Location    |
| ------: | ------: | ------------: | ----------: | ------: | --------------------- | ----------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `(garbage collector)` | `<unknown>` |

##### `field` (`/usr/local/lib/python3.15/dataclasses.py`)

|  Change |   Delta |             % |        Time | Samples | Callee     | Location    |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ----------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `__init__` | `<unknown>` |

##### `_get_field` (`/usr/local/lib/python3.15/dataclasses.py`)

|  Change |   Delta |             % |        Time | Samples | Callee  | Location                                   |
| ------: | ------: | ------------: | ----------: | ------: | ------- | ------------------------------------------ |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `field` | `/usr/local/lib/python3.15/dataclasses.py` |

##### `Logger.debug` (`/usr/local/lib/python3.15/logging/__init__.py`)

|  Change |   Delta |            % |        Time | Samples | Callee                | Location                                                     |
| ------: | ------: | -----------: | ----------: | ------: | --------------------- | ------------------------------------------------------------ |
| removed | -2.00ms | 50.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `Parser._addtoken`    | `/venv/lib/python3.15/site-packages/blib2to3/pgen2/parse.py` |
|     new | +1.00ms | 0.0% → 50.0% | 0ms → 1.0ms |   0 → 1 | `Logger.isEnabledFor` | `/usr/local/lib/python3.15/logging/__init__.py`              |

##### `get_string_prefix` (`/venv/lib/python3.15/site-packages/black/strings.py`)

|  Change |   Delta |            % |        Time | Samples | Callee                  | Location                                              |
| ------: | ------: | -----------: | ----------: | ------: | ----------------------- | ----------------------------------------------------- |
| removed | -1.00ms | 50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `assert_is_leaf_string` | `/venv/lib/python3.15/site-packages/black/strings.py` |

##### `Leaf.clone` (`/venv/lib/python3.15/site-packages/blib2to3/pytree.py`)

|  Change |   Delta |            % |        Time | Samples | Callee                | Location                                                |
| ------: | ------: | -----------: | ----------: | ------: | --------------------- | ------------------------------------------------------- |
| removed | -1.00ms | 33.3% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(garbage collector)` | `<unknown>`                                             |
| removed | -1.00ms | 33.3% → 0.0% | 1.0ms → 0ms |   1 → 0 | `Base.__new__`        | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py` |

##### `Line.contains_uncollapsable_type_comments` (`/venv/lib/python3.15/site-packages/black/lines.py`)

|  Change |   Delta |            % |        Time | Samples | Callee                | Location    |
| ------: | ------: | -----------: | ----------: | ------: | --------------------- | ----------- |
| removed | -1.00ms | 50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(garbage collector)` | `<unknown>` |

##### `prev_siblings_are` (`/venv/lib/python3.15/site-packages/black/nodes.py`)

| Change |   Delta |             % |        Time | Samples | Callee              | Location                                                |
| -----: | ------: | ------------: | ----------: | ------: | ------------------- | ------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `Base.prev_sibling` | `/venv/lib/python3.15/site-packages/blib2to3/pytree.py` |

##### `dont_increase_indentation.<locals>.split_wrapper` (`/venv/lib/python3.15/site-packages/black/linegen.py`)

|  Change |   Delta |             % |        Time | Samples | Callee            | Location                                              |
| ------: | ------: | ------------: | ----------: | ------: | ----------------- | ----------------------------------------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `delimiter_split` | `/venv/lib/python3.15/site-packages/black/linegen.py` |

##### `<module>` (`/venv/lib/python3.15/site-packages/black/nodes.py`)

|  Change |   Delta |             % |           Time | Samples | Callee             | Location                                                |
| ------: | ------: | ------------: | -------------: | ------: | ------------------ | ------------------------------------------------------- |
| +150.0% | +3.00ms | 13.3% → 38.5% |  2.0ms → 5.0ms |   2 → 5 | `_handle_fromlist` | `<frozen importlib._bootstrap>`                         |
|  -27.3% | -3.00ms | 73.3% → 61.5% | 11.0ms → 8.0ms |  11 → 8 | `initialize`       | `/venv/lib/python3.15/site-packages/blib2to3/pygram.py` |
| removed | -2.00ms |  13.3% → 0.0% |    2.0ms → 0ms |   2 → 0 | `_find_and_load`   | `<frozen importlib._bootstrap>`                         |

##### `EmptyLineTracker.maybe_empty_lines` (`/venv/lib/python3.15/site-packages/black/lines.py`)

|  Change |   Delta |            % |        Time | Samples | Callee                            | Location                                               |
| ------: | ------: | -----------: | ----------: | ------: | --------------------------------- | ------------------------------------------------------ |
|     new | +2.00ms | 0.0% → 15.4% | 0ms → 2.0ms |   0 → 2 | `BracketTracker.mark`             | `/venv/lib/python3.15/site-packages/black/brackets.py` |
| removed | -1.00ms |  6.7% → 0.0% | 1.0ms → 0ms |   1 → 0 | `__create_fn__.<locals>.__init__` | `<string>`                                             |
|     new | +1.00ms |  0.0% → 7.7% | 0ms → 1.0ms |   0 → 1 | `Line.is_complex_subscript`       | `/venv/lib/python3.15/site-packages/black/lines.py`    |

##### `<module>` (`/venv/lib/python3.15/site-packages/click/__init__.py`)

| Change |   Delta |      % |          Time | Samples | Callee           | Location                        |
| -----: | ------: | -----: | ------------: | ------: | ---------------- | ------------------------------- |
| -25.0% | -1.00ms | 100.0% | 4.0ms → 3.0ms |   4 → 3 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `<module>` (`/usr/local/lib/python3.15/tokenize.py`)

|  Change |   Delta |             % |        Time | Samples | Callee                | Location    |
| ------: | ------: | ------------: | ----------: | ------: | --------------------- | ----------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(garbage collector)` | `<unknown>` |

##### `_compile` (`/usr/local/lib/python3.15/re/__init__.py`)

| Change |   Delta |      % |          Time | Samples | Callee    | Location                                    |
| -----: | ------: | -----: | ------------: | ------: | --------- | ------------------------------------------- |
| -20.0% | -1.00ms | 100.0% | 5.0ms → 4.0ms |   5 → 4 | `compile` | `/usr/local/lib/python3.15/re/_compiler.py` |

##### `compile` (`/usr/local/lib/python3.15/re/__init__.py`)

| Change |   Delta |      % |          Time | Samples | Callee     | Location                                   |
| -----: | ------: | -----: | ------------: | ------: | ---------- | ------------------------------------------ |
| -20.0% | -1.00ms | 100.0% | 5.0ms → 4.0ms |   5 → 4 | `_compile` | `/usr/local/lib/python3.15/re/__init__.py` |

##### `TextWrapper` (`/usr/local/lib/python3.15/textwrap.py`)

|  Change |   Delta |             % |        Time | Samples | Callee    | Location                                   |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ------------------------------------------ |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `compile` | `/usr/local/lib/python3.15/re/__init__.py` |

##### `<module>` (`/usr/local/lib/python3.15/textwrap.py`)

|  Change |   Delta |             % |        Time | Samples | Callee        | Location                                |
| ------: | ------: | ------------: | ----------: | ------: | ------------- | --------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `TextWrapper` | `/usr/local/lib/python3.15/textwrap.py` |

##### `_compile_info` (`/usr/local/lib/python3.15/re/_compiler.py`)

|  Change |   Delta |             % |        Time | Samples | Callee                | Location                                  |
| ------: | ------: | ------------: | ----------: | ------: | --------------------- | ----------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `SubPattern.getwidth` | `/usr/local/lib/python3.15/re/_parser.py` |

##### `<module>` (`/usr/local/lib/python3.15/tomllib/__init__.py`)

|  Change |   Delta |             % |        Time | Samples | Callee           | Location                        |
| ------: | ------: | ------------: | ----------: | ------: | ---------------- | ------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `_find_and_load` | `<frozen importlib._bootstrap>` |
