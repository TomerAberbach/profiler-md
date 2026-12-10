# Sampling profile diff

Collected 206 → 216 samples (+10 samples, +4.9%).

| Category         | Change | Delta |             % |   Samples |
| ---------------- | -----: | ----: | ------------: | --------: |
| Third-party      |  +1.7% |    +3 | 87.9% → 85.2% | 181 → 184 |
| Standard library |  -6.3% |    -1 |   7.8% → 6.9% |   16 → 15 |
| Unknown          | +22.2% |    +2 |   4.4% → 5.1% |    9 → 11 |
| Ours             |    new |    +6 |   0.0% → 2.8% |     0 → 6 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
├── 197 → 205 samples (95.6% → 94.9%) _run_module_as_main at <frozen runpy>
│   ├── … 190 → 200 samples (92.2% → 92.6%) format_file_contents at /venv/lib/python3.11/site-packages/black/__init__.py
│   │   ├── 117 → 120 samples (56.8% → 55.6%) format_str
│   │   │   └── 117 → 120 samples (56.8% → 55.6%) _format_str_once
│   │   │       ├── … 46 → 51 samples (22.3% → 23.6%, self 1.0% → 0.9%, self 1.0% → 2.3% globally) parse_tokens at /venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py
│   │   │       │   ├── 37 → 43 samples (18.0% → 19.9%, self 0.0% → 0.9%) addtoken at /venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py
│   │   │       │   │   └── 37 → 40 samples (18.0% → 18.5%, self 9.2% → 5.1%, self 12.1% → 6.5% globally) _addtoken
│   │   │       │   │       ├── 11 → 16 samples (5.3% → 7.4%) shift
│   │   │       │   │       │   └── 11 → 15 samples (5.3% → 6.9%, self 1.5% → 0.5%, self 1.5% → 1.9% globally) convert at /venv/lib/python3.11/site-packages/blib2to3/pytree.py
│   │   │       │   │       │       └── 8 → 14 samples (3.9% → 6.5%) __new__
│   │   │       │   │       ├── 6 samples (2.9% → 2.8%) pop …
│   │   │       │   │       └── 1 → 7 samples (0.5% → 3.2%, self 1.9% → 4.2% globally) push
│   │   │       │   └── 7 → 6 samples (3.4% → 2.8%) __next__ …
│   │   │       ├── 46 → 49 samples (22.3% → 22.7%, self 1.5% → 0.5%, self 2.9% → 1.4% globally) visit at /venv/lib/python3.11/site-packages/black/nodes.py
│   │   │       │   ├── … 37 → 34 samples (18.0% → 15.7%, self 5.8% → 3.2%, self 6.8% → 4.2% globally) visit_default at /venv/lib/python3.11/site-packages/black/linegen.py
│   │   │       │   │   ├── 13 → 17 samples (6.3% → 7.9%, self 1.9% → 0.5%, self 1.9% → 1.4% globally) append at /venv/lib/python3.11/site-packages/black/lines.py
│   │   │       │   │   │   ├── 5 → 11 samples (2.4% → 5.1%, self 1.5% → 3.7%, self 2.9% → 4.2% globally) mark at /venv/lib/python3.11/site-packages/black/brackets.py
│   │   │       │   │   │   │   └── 2 → 3 samples (1.0% → 1.4%) 2 more callees, led by (1.0% → 0.5%) is_split_before_delimiter
│   │   │       │   │   │   └── 4 → 5 samples (1.9% → 2.3%) 2 more callees, led by (1.9% → 1.4%) whitespace at /venv/lib/python3.11/site-packages/black/nodes.py
│   │   │       │   │   ├── 11 → 6 samples (5.3% → 2.8%, self 2.4% → 0.9%) generate_comments at /venv/lib/python3.11/site-packages/black/comments.py
│   │   │       │   │   │   └── 6 → 4 samples (2.9% → 1.9%, self 1.0% → 0.9%, self 1.9% → 1.4% globally) normalize_trailing_prefix
│   │   │       │   │   │       └── 3 → 1 sample (1.5% → 0.5%, self 1.0% → 1.4% globally) prefix at /venv/lib/python3.11/site-packages/blib2to3/pytree.py
│   │   │       │   │   │           └── 3 → 1 sample (1.5% → 0.5%, self 2.9% → 0.5% globally) changed
│   │   │       │   │   ├── 0 → 2 samples (0.0% → 0.9%, self 1.0% → 0.0% globally) line
│   │   │       │   │   │   └── 0 → 2 samples (0.0% → 0.9%, self 0.0% → 2.8% globally) __init__ at <string>
│   │   │       │   │   └── 0 → 1 sample (0.0% → 0.5%, self 0.0% → 1.9% globally) visit_default at /venv/lib/python3.11/site-packages/black/nodes.py
│   │   │       │   └── 6 → 14 samples (2.9% → 6.5%) 8 more callees, led by (1.5% → 1.9%) visit_stmt at /venv/lib/python3.11/site-packages/black/linegen.py
│   │   │       ├── 11 → 7 samples (5.3% → 3.2%, self 1.0% → 0.9%, self 1.0% → 1.9% globally) transform_line at /venv/lib/python3.11/site-packages/black/linegen.py
│   │   │       │   ├── 4 → 2 samples (1.9% → 0.9%, self 1.5% → 0.0%) _hugging_power_ops_line_to_string
│   │   │       │   │   └── 1 → 2 samples (0.5% → 0.9%, self 1.0% → 1.4% globally) hug_power_op at /venv/lib/python3.11/site-packages/black/trans.py
│   │   │       │   └── 5 → 3 samples (2.4% → 1.4%) 4 more callees, led by (1.5% → 0.5%) run_transformer
│   │   │       └── 13 samples (6.3% → 6.0%) 5 more callees, led by (3.9% → 3.2%) detect_target_versions
│   │   └── 73 → 80 samples (35.4% → 37.0%) check_stability_and_equivalence
│   │       ├── 50 → 57 samples (24.3% → 26.4%, self 1.0% → 0.0%) assert_stable
│   │       │   └── 48 → 57 samples (23.3% → 26.4%) _format_str_once
│   │       │       └── 48 → 57 samples (23.3% → 26.4%) 5 more callees, led by (12.1% → 12.5%) visit at /venv/lib/python3.11/site-packages/black/nodes.py
│   │       └── 23 samples (11.2% → 10.6%) assert_equivalent
│   │           └── 23 → 22 samples (11.2% → 10.2%) 2 more callees, led by (6.3% → 4.6%) parse_ast at /venv/lib/python3.11/site-packages/black/parsing.py
│   └── 7 → 5 samples (3.4% → 2.3%) _get_module_details …
└── 9 → 11 samples (4.4% → 5.1%) (no call stack)
```

## Hottest functions

### Self samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % | Samples | Function                                  | Location                                                        |
| ------: | ----: | ----------: | ------: | ----------------------------------------- | --------------------------------------------------------------- |
|     new |    +6 | 0.0% → 2.8% |   0 → 6 | `__init__`                                | `<string>`                                                      |
| +125.0% |    +5 | 1.9% → 4.2% |   4 → 9 | `push`                                    | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
|  +55.6% |    +5 | 4.4% → 6.5% |  9 → 14 | `__new__`                                 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|     new |    +4 | 0.0% → 1.9% |   0 → 4 | `visit_default`                           | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
|     new |    +3 | 0.0% → 1.4% |   0 → 3 | `addtoken`                                | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
| +150.0% |    +3 | 1.0% → 2.3% |   2 → 5 | `parse_tokens`                            | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`   |
|  +50.0% |    +3 | 2.9% → 4.2% |   6 → 9 | `mark`                                    | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
|     new |    +3 | 0.0% → 1.4% |   0 → 3 | `leaves`                                  | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|     new |    +3 | 0.0% → 1.4% |   0 → 3 | `convert_one_fmt_off_pair`                | `/venv/lib/python3.11/site-packages/black/comments.py`          |
|     new |    +2 | 0.0% → 0.9% |   0 → 2 | `visit_suite`                             | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
| +100.0% |    +2 | 1.0% → 1.9% |   2 → 4 | `transform_line`                          | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
|     new |    +2 | 0.0% → 0.9% |   0 → 2 | `is_fstring_start`                        | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |
|  +22.2% |    +2 | 4.4% → 5.1% |  9 → 11 | `(no call stack)`                         | `<unknown>`                                                     |
|     new |    +2 | 0.0% → 0.9% |   0 → 2 | `__contains__`                            | `/venv/lib/python3.11/site-packages/black/mode.py`              |
|     new |    +2 | 0.0% → 0.9% |   0 → 2 | `classify`                                | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
|     new |    +2 | 0.0% → 0.9% |   0 → 2 | `maybe_decrement_after_for_loop_variable` | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
|     new |    +2 | 0.0% → 0.9% |   0 → 2 | `fix_docstring`                           | `/venv/lib/python3.11/site-packages/black/strings.py`           |
|     new |    +2 | 0.0% → 0.9% |   0 → 2 | `__new__`                                 | `<frozen abc>`                                                  |
|     new |    +1 | 0.0% → 0.5% |   0 → 1 | `visit_funcdef`                           | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
|     new |    +1 | 0.0% → 0.5% |   0 → 1 | `assert_equivalent`                       | `/venv/lib/python3.11/site-packages/black/__init__.py`          |

##### Third-party

|  Change | Delta |           % | Samples | Function                                  | Location                                                        |
| ------: | ----: | ----------: | ------: | ----------------------------------------- | --------------------------------------------------------------- |
| +125.0% |    +5 | 1.9% → 4.2% |   4 → 9 | `push`                                    | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
|  +55.6% |    +5 | 4.4% → 6.5% |  9 → 14 | `__new__`                                 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|     new |    +4 | 0.0% → 1.9% |   0 → 4 | `visit_default`                           | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
|     new |    +3 | 0.0% → 1.4% |   0 → 3 | `addtoken`                                | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
| +150.0% |    +3 | 1.0% → 2.3% |   2 → 5 | `parse_tokens`                            | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`   |
|  +50.0% |    +3 | 2.9% → 4.2% |   6 → 9 | `mark`                                    | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
|     new |    +3 | 0.0% → 1.4% |   0 → 3 | `leaves`                                  | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|     new |    +3 | 0.0% → 1.4% |   0 → 3 | `convert_one_fmt_off_pair`                | `/venv/lib/python3.11/site-packages/black/comments.py`          |
|     new |    +2 | 0.0% → 0.9% |   0 → 2 | `visit_suite`                             | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
| +100.0% |    +2 | 1.0% → 1.9% |   2 → 4 | `transform_line`                          | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
|     new |    +2 | 0.0% → 0.9% |   0 → 2 | `is_fstring_start`                        | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |
|     new |    +2 | 0.0% → 0.9% |   0 → 2 | `__contains__`                            | `/venv/lib/python3.11/site-packages/black/mode.py`              |
|     new |    +2 | 0.0% → 0.9% |   0 → 2 | `classify`                                | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
|     new |    +2 | 0.0% → 0.9% |   0 → 2 | `maybe_decrement_after_for_loop_variable` | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
|     new |    +2 | 0.0% → 0.9% |   0 → 2 | `fix_docstring`                           | `/venv/lib/python3.11/site-packages/black/strings.py`           |
|     new |    +1 | 0.0% → 0.5% |   0 → 1 | `visit_funcdef`                           | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
|     new |    +1 | 0.0% → 0.5% |   0 → 1 | `assert_equivalent`                       | `/venv/lib/python3.11/site-packages/black/__init__.py`          |
|     new |    +1 | 0.0% → 0.5% |   0 → 1 | `visit_power`                             | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
|  +50.0% |    +1 | 1.0% → 1.4% |   2 → 3 | `prefix`                                  | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|     new |    +1 | 0.0% → 0.5% |   0 → 1 | `run_transformer`                         | `/venv/lib/python3.11/site-packages/black/linegen.py`           |

##### Standard library

| Change | Delta |           % | Samples | Function   | Location                         |
| -----: | ----: | ----------: | ------: | ---------- | -------------------------------- |
|    new |    +2 | 0.0% → 0.9% |   0 → 2 | `__new__`  | `<frozen abc>`                   |
|    new |    +1 | 0.0% → 0.5% |   0 → 1 | `<module>` | `/usr/lib/python3.11/locale.py`  |
|    new |    +1 | 0.0% → 0.5% |   0 → 1 | `__str__`  | `/usr/lib/python3.11/inspect.py` |
|    new |    +1 | 0.0% → 0.5% |   0 → 1 | `__init__` | `/usr/lib/python3.11/typing.py`  |

##### Unknown

| Change | Delta |           % | Samples | Function          | Location    |
| -----: | ----: | ----------: | ------: | ----------------- | ----------- |
| +22.2% |    +2 | 4.4% → 5.1% |  9 → 11 | `(no call stack)` | `<unknown>` |

##### Ours

| Change | Delta |           % | Samples | Function   | Location   |
| -----: | ----: | ----------: | ------: | ---------- | ---------- |
|    new |    +6 | 0.0% → 2.8% |   0 → 6 | `__init__` | `<string>` |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |            % | Samples | Function                            | Location                                                      |
| ------: | ----: | -----------: | ------: | ----------------------------------- | ------------------------------------------------------------- |
|  -44.0% |   -11 | 12.1% → 6.5% | 25 → 14 | `_addtoken`                         | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`  |
|  -35.7% |    -5 |  6.8% → 4.2% |  14 → 9 | `visit_default`                     | `/venv/lib/python3.11/site-packages/black/linegen.py`         |
|  -83.3% |    -5 |  2.9% → 0.5% |   6 → 1 | `changed`                           | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`       |
|  -50.0% |    -3 |  2.9% → 1.4% |   6 → 3 | `visit`                             | `/venv/lib/python3.11/site-packages/black/nodes.py`           |
|  -50.0% |    -3 |  2.9% → 1.4% |   6 → 3 | `generate_comments`                 | `/venv/lib/python3.11/site-packages/black/comments.py`        |
| removed |    -3 |  1.5% → 0.0% |   3 → 0 | `_hugging_power_ops_line_to_string` | `/venv/lib/python3.11/site-packages/black/linegen.py`         |
| removed |    -3 |  1.5% → 0.0% |   3 → 0 | `__bool__`                          | `/venv/lib/python3.11/site-packages/black/lines.py`           |
|  -40.0% |    -2 |  2.4% → 1.4% |   5 → 3 | `pop`                               | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`  |
| removed |    -2 |  1.0% → 0.0% |   2 → 0 | `assert_stable`                     | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| removed |    -2 |  1.0% → 0.0% |   2 → 0 | `line`                              | `/venv/lib/python3.11/site-packages/black/linegen.py`         |
|  -22.2% |    -2 |  4.4% → 3.2% |   9 → 7 | `get_features_used`                 | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| removed |    -2 |  1.0% → 0.0% |   2 → 0 | `__next__`                          | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
| removed |    -2 |  1.0% → 0.0% |   2 → 0 | `__str__`                           | `/venv/lib/python3.11/site-packages/black/lines.py`           |
| removed |    -2 |  1.0% → 0.0% |   2 → 0 | `is_vararg`                         | `/venv/lib/python3.11/site-packages/black/nodes.py`           |
|  -16.7% |    -2 |  5.8% → 4.6% | 12 → 10 | `parse`                             | `/usr/lib/python3.11/ast.py`                                  |
| removed |    -1 |  0.5% → 0.0% |   1 → 0 | `_format_str_once`                  | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| removed |    -1 |  0.5% → 0.0% |   1 → 0 | `_parse_single_version`             | `/venv/lib/python3.11/site-packages/black/parsing.py`         |
|  -25.0% |    -1 |  1.9% → 1.4% |   4 → 3 | `append`                            | `/venv/lib/python3.11/site-packages/black/lines.py`           |
|  -50.0% |    -1 |  1.0% → 0.5% |   2 → 1 | `whitespace`                        | `/venv/lib/python3.11/site-packages/black/nodes.py`           |
|  -25.0% |    -1 |  1.9% → 1.4% |   4 → 3 | `normalize_trailing_prefix`         | `/venv/lib/python3.11/site-packages/black/comments.py`        |

##### Third-party

|  Change | Delta |            % | Samples | Function                            | Location                                                      |
| ------: | ----: | -----------: | ------: | ----------------------------------- | ------------------------------------------------------------- |
|  -44.0% |   -11 | 12.1% → 6.5% | 25 → 14 | `_addtoken`                         | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`  |
|  -35.7% |    -5 |  6.8% → 4.2% |  14 → 9 | `visit_default`                     | `/venv/lib/python3.11/site-packages/black/linegen.py`         |
|  -83.3% |    -5 |  2.9% → 0.5% |   6 → 1 | `changed`                           | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`       |
|  -50.0% |    -3 |  2.9% → 1.4% |   6 → 3 | `visit`                             | `/venv/lib/python3.11/site-packages/black/nodes.py`           |
|  -50.0% |    -3 |  2.9% → 1.4% |   6 → 3 | `generate_comments`                 | `/venv/lib/python3.11/site-packages/black/comments.py`        |
| removed |    -3 |  1.5% → 0.0% |   3 → 0 | `_hugging_power_ops_line_to_string` | `/venv/lib/python3.11/site-packages/black/linegen.py`         |
| removed |    -3 |  1.5% → 0.0% |   3 → 0 | `__bool__`                          | `/venv/lib/python3.11/site-packages/black/lines.py`           |
|  -40.0% |    -2 |  2.4% → 1.4% |   5 → 3 | `pop`                               | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`  |
| removed |    -2 |  1.0% → 0.0% |   2 → 0 | `assert_stable`                     | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| removed |    -2 |  1.0% → 0.0% |   2 → 0 | `line`                              | `/venv/lib/python3.11/site-packages/black/linegen.py`         |
|  -22.2% |    -2 |  4.4% → 3.2% |   9 → 7 | `get_features_used`                 | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| removed |    -2 |  1.0% → 0.0% |   2 → 0 | `__next__`                          | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
| removed |    -2 |  1.0% → 0.0% |   2 → 0 | `__str__`                           | `/venv/lib/python3.11/site-packages/black/lines.py`           |
| removed |    -2 |  1.0% → 0.0% |   2 → 0 | `is_vararg`                         | `/venv/lib/python3.11/site-packages/black/nodes.py`           |
| removed |    -1 |  0.5% → 0.0% |   1 → 0 | `_format_str_once`                  | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| removed |    -1 |  0.5% → 0.0% |   1 → 0 | `_parse_single_version`             | `/venv/lib/python3.11/site-packages/black/parsing.py`         |
|  -25.0% |    -1 |  1.9% → 1.4% |   4 → 3 | `append`                            | `/venv/lib/python3.11/site-packages/black/lines.py`           |
|  -50.0% |    -1 |  1.0% → 0.5% |   2 → 1 | `whitespace`                        | `/venv/lib/python3.11/site-packages/black/nodes.py`           |
|  -25.0% |    -1 |  1.9% → 1.4% |   4 → 3 | `normalize_trailing_prefix`         | `/venv/lib/python3.11/site-packages/black/comments.py`        |
| removed |    -1 |  0.5% → 0.0% |   1 → 0 | `bracket_split_build_line`          | `/venv/lib/python3.11/site-packages/black/linegen.py`         |

##### Standard library

|  Change | Delta |           % | Samples | Function            | Location                                 |
| ------: | ----: | ----------: | ------: | ------------------- | ---------------------------------------- |
|  -16.7% |    -2 | 5.8% → 4.6% | 12 → 10 | `parse`             | `/usr/lib/python3.11/ast.py`             |
| removed |    -1 | 0.5% → 0.0% |   1 → 0 | `_compile_bytecode` | `<frozen importlib._bootstrap_external>` |
| removed |    -1 | 0.5% → 0.0% |   1 → 0 | `convert_class`     | `/usr/lib/python3.11/enum.py`            |
| removed |    -1 | 0.5% → 0.0% |   1 → 0 | `_path_stat`        | `<frozen importlib._bootstrap_external>` |
| removed |    -1 | 0.5% → 0.0% |   1 → 0 | `getwidth`          | `/usr/lib/python3.11/re/_parser.py`      |

#### Lines

Lines with the largest change in contribution to each function's self samples.

##### `__init__` (`<string>`)

| Change | Delta |            % | Samples | Location     |
| -----: | ----: | -----------: | ------: | ------------ |
|    new |    +2 | 0.0% → 33.3% |   0 → 2 | `<string>:5` |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `<string>:2` |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `<string>:4` |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `<string>:6` |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `<string>:9` |

##### `push` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|  Change | Delta |             % | Samples | Location                                                               |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------------- |
| +300.0% |    +3 | 25.0% → 44.4% |   1 → 4 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:394 → 382` |
|  +33.3% |    +1 | 75.0% → 44.4% |   3 → 4 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:395 → 383` |
|     new |    +1 |  0.0% → 11.1% |   0 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:374`       |

##### `__new__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

| Change | Delta |      % | Samples | Location                                                        |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------- |
| +55.6% |    +5 | 100.0% |  9 → 14 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:84 → 73` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

| Change | Delta |            % | Samples | Location                                                |
| -----: | ----: | -----------: | ------: | ------------------------------------------------------- |
|    new |    +2 | 0.0% → 50.0% |   0 → 2 | `/venv/lib/python3.11/site-packages/black/nodes.py:176` |
|    new |    +2 | 0.0% → 50.0% |   0 → 2 | `/venv/lib/python3.11/site-packages/black/nodes.py:180` |

##### `addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

| Change | Delta |            % | Samples | Location                                                         |
| -----: | ----: | -----------: | ------: | ---------------------------------------------------------------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:240` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:239` |

##### `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|  Change | Delta |            % | Samples | Location                                                          |
| ------: | ----: | -----------: | ------: | ----------------------------------------------------------------- |
|     new |    +2 | 0.0% → 40.0% |   0 → 2 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py:138` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py:162` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py:169` |
|     new |    +1 | 0.0% → 20.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py:166` |
|     new |    +1 | 0.0% → 20.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py:167` |

##### `mark` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|  Change | Delta |            % | Samples | Location                                                   |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------------- |
|     new |    +3 | 0.0% → 33.3% |   0 → 3 | `/venv/lib/python3.11/site-packages/black/brackets.py:96`  |
| removed |    -1 | 16.7% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/brackets.py:100` |
| removed |    -1 | 16.7% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/brackets.py:121` |
|     new |    +1 | 0.0% → 11.1% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/brackets.py:111` |
|     new |    +1 | 0.0% → 11.1% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/brackets.py:122` |

##### `leaves` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

| Change | Delta |            % | Samples | Location                                                    |
| -----: | ----: | -----------: | ------: | ----------------------------------------------------------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:212` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:211` |

##### `convert_one_fmt_off_pair` (`/venv/lib/python3.11/site-packages/black/comments.py`)

| Change | Delta |             % | Samples | Location                                                   |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `/venv/lib/python3.11/site-packages/black/comments.py:186` |

##### `visit_suite` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |             % | Samples | Location                                                  |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `/venv/lib/python3.11/site-packages/black/linegen.py:290` |

##### `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |              % | Samples | Location                                                  |
| -----: | ----: | -------------: | ------: | --------------------------------------------------------- |
| -50.0% |    -1 | 100.0% → 25.0% |   2 → 1 | `/venv/lib/python3.11/site-packages/black/linegen.py:714` |
|    new |    +1 |   0.0% → 25.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/linegen.py:624` |
|    new |    +1 |   0.0% → 25.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/linegen.py:626` |
|    new |    +1 |   0.0% → 25.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/linegen.py:679` |

##### `is_fstring_start` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

| Change | Delta |             % | Samples | Location                                                            |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:460` |

##### `__contains__` (`/venv/lib/python3.11/site-packages/black/mode.py`)

| Change | Delta |             % | Samples | Location                                               |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `/venv/lib/python3.11/site-packages/black/mode.py:259` |

##### `classify` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

| Change | Delta |            % | Samples | Location                                                         |
| -----: | ----: | -----------: | ------: | ---------------------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:333` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:335` |

##### `maybe_decrement_after_for_loop_variable` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

| Change | Delta |             % | Samples | Location                                                   |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `/venv/lib/python3.11/site-packages/black/brackets.py:176` |

##### `fix_docstring` (`/venv/lib/python3.11/site-packages/black/strings.py`)

| Change | Delta |            % | Samples | Location                                                 |
| -----: | ----: | -----------: | ------: | -------------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/strings.py:75` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/strings.py:86` |

##### `__new__` (`<frozen abc>`)

| Change | Delta |             % | Samples | Location           |
| -----: | ----: | ------------: | ------: | ------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `<frozen abc>:106` |

##### `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |             % | Samples | Location                                                  |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/linegen.py:261` |

##### `assert_equivalent` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |             % | Samples | Location                                                    |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/__init__.py:1533` |

##### `visit_power` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |             % | Samples | Location                                                  |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/linegen.py:342` |

##### `prefix` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|  Change | Delta |            % | Samples | Location                                                    |
| ------: | ----: | -----------: | ------: | ----------------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:327` |
|     new |    +1 | 0.0% → 33.3% |   0 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:315` |
|     new |    +1 | 0.0% → 33.3% |   0 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:469` |

##### `run_transformer` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |             % | Samples | Location                                                   |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/linegen.py:1786` |

##### `<module>` (`/usr/lib/python3.11/locale.py`)

| Change | Delta |             % | Samples | Location                             |
| -----: | ----: | ------------: | ------: | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `/usr/lib/python3.11/locale.py:1504` |

##### `__str__` (`/usr/lib/python3.11/inspect.py`)

| Change | Delta |             % | Samples | Location                              |
| -----: | ----: | ------------: | ------: | ------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `/usr/lib/python3.11/inspect.py:3231` |

##### `__init__` (`/usr/lib/python3.11/typing.py`)

| Change | Delta |             % | Samples | Location                             |
| -----: | ----: | ------------: | ------: | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `/usr/lib/python3.11/typing.py:1335` |

##### `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|  Change | Delta |            % | Samples | Location                                                               |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------------------------- |
|  -88.9% |    -8 | 36.0% → 7.1% |   9 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:297 → 285` |
| +300.0% |    +3 | 4.0% → 28.6% |   1 → 4 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:314 → 302` |
| removed |    -2 |  8.0% → 0.0% |   2 → 0 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:308`       |
| removed |    -1 |  4.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:292`       |
| removed |    -1 |  4.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:293`       |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|  Change | Delta |             % | Samples | Location                                                  |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------- |
|  -62.5% |    -5 | 57.1% → 33.3% |   8 → 3 | `/venv/lib/python3.11/site-packages/black/linegen.py:158` |
|  -40.0% |    -2 | 35.7% → 33.3% |   5 → 3 | `/venv/lib/python3.11/site-packages/black/linegen.py:134` |
|     new |    +2 |  0.0% → 22.2% |   0 → 2 | `/venv/lib/python3.11/site-packages/black/linegen.py:155` |
| removed |    -1 |   7.1% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/linegen.py:136` |
|     new |    +1 |  0.0% → 11.1% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/linegen.py:156` |

##### `changed` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|  Change | Delta |             % | Samples | Location                                                    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------- |
| removed |    -2 |  33.3% → 0.0% |   2 → 0 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:172` |
| removed |    -2 |  33.3% → 0.0% |   2 → 0 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:174` |
| removed |    -2 |  33.3% → 0.0% |   2 → 0 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:176` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:160` |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|  Change | Delta |            % | Samples | Location                                                |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------- |
| removed |    -3 | 50.0% → 0.0% |   3 → 0 | `/venv/lib/python3.11/site-packages/black/nodes.py:181` |
| removed |    -1 | 16.7% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/nodes.py:176` |
| removed |    -1 | 16.7% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/nodes.py:183` |
| removed |    -1 | 16.7% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/nodes.py:185` |
|     new |    +1 | 0.0% → 33.3% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/nodes.py:152` |

##### `generate_comments` (`/venv/lib/python3.11/site-packages/black/comments.py`)

|  Change | Delta |            % | Samples | Location                                                  |
| ------: | ----: | -----------: | ------: | --------------------------------------------------------- |
| removed |    -3 | 50.0% → 0.0% |   3 → 0 | `/venv/lib/python3.11/site-packages/black/comments.py:52` |

##### `_hugging_power_ops_line_to_string` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|  Change | Delta |             % | Samples | Location                                                  |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `/venv/lib/python3.11/site-packages/black/linegen.py:596` |

##### `__bool__` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |             % | Samples | Location                                                |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `/venv/lib/python3.11/site-packages/black/lines.py:508` |

##### `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|  Change | Delta |              % | Samples | Location                                                               |
| ------: | ----: | -------------: | ------: | ---------------------------------------------------------------------- |
| +200.0% |    +2 | 20.0% → 100.0% |   1 → 3 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:404 → 392` |
| removed |    -2 |   40.0% → 0.0% |   2 → 0 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:405`       |
| removed |    -1 |   20.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:407`       |
| removed |    -1 |   20.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:408`       |

##### `assert_stable` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|  Change | Delta |             % | Samples | Location                                                    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `/venv/lib/python3.11/site-packages/black/__init__.py:1571` |

##### `line` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|  Change | Delta |             % | Samples | Location                                                  |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `/venv/lib/python3.11/site-packages/black/linegen.py:131` |

##### `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|  Change | Delta |            % | Samples | Location                                                    |
| ------: | ----: | -----------: | ------: | ----------------------------------------------------------- |
| removed |    -2 | 22.2% → 0.0% |   2 → 0 | `/venv/lib/python3.11/site-packages/black/__init__.py:1345` |
| removed |    -1 | 11.1% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/__init__.py:1349` |
| removed |    -1 | 11.1% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/__init__.py:1357` |
| removed |    -1 | 11.1% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/__init__.py:1386` |
| removed |    -1 | 11.1% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/__init__.py:1388` |

##### `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|  Change | Delta |            % | Samples | Location                                                         |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py:80` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py:93` |

##### `__str__` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |            % | Samples | Location                                                |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/lines.py:500` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/lines.py:501` |

##### `is_vararg` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|  Change | Delta |             % | Samples | Location                                                |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `/venv/lib/python3.11/site-packages/black/nodes.py:750` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

| Change | Delta |      % | Samples | Location                        |
| -----: | ----: | -----: | ------: | ------------------------------- |
| -16.7% |    -2 | 100.0% | 12 → 10 | `/usr/lib/python3.11/ast.py:50` |

##### `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|  Change | Delta |             % | Samples | Location                                                    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/__init__.py:1279` |

##### `_parse_single_version` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|  Change | Delta |             % | Samples | Location                                                  |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/parsing.py:124` |

##### `append` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |            % | Samples | Location                                                |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------- |
| removed |    -2 | 50.0% → 0.0% |   2 → 0 | `/venv/lib/python3.11/site-packages/black/lines.py:101` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/lines.py:76`  |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/lines.py:102` |
|     new |    +1 | 0.0% → 33.3% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/lines.py:65`  |
|     new |    +1 | 0.0% → 33.3% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/lines.py:78`  |

##### `whitespace` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|  Change | Delta |             % | Samples | Location                                                |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------- |
| removed |    -1 |  50.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/nodes.py:205` |
| removed |    -1 |  50.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/nodes.py:343` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/nodes.py:194` |

##### `normalize_trailing_prefix` (`/venv/lib/python3.11/site-packages/black/comments.py`)

|  Change | Delta |            % | Samples | Location                                                   |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------------- |
| removed |    -2 | 50.0% → 0.0% |   2 → 0 | `/venv/lib/python3.11/site-packages/black/comments.py:136` |
|     new |    +1 | 0.0% → 33.3% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/comments.py:134` |

##### `bracket_split_build_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|  Change | Delta |             % | Samples | Location                                                   |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/linegen.py:1127` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |             % | Samples | Location                                     |
| ------: | ----: | ------------: | ------: | -------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<frozen importlib._bootstrap_external>:729` |

##### `convert_class` (`/usr/lib/python3.11/enum.py`)

|  Change | Delta |             % | Samples | Location                           |
| ------: | ----: | ------------: | ------: | ---------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `/usr/lib/python3.11/enum.py:1778` |

##### `_path_stat` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |             % | Samples | Location                                     |
| ------: | ----: | ------------: | ------: | -------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<frozen importlib._bootstrap_external>:147` |

##### `getwidth` (`/usr/lib/python3.11/re/_parser.py`)

|  Change | Delta |             % | Samples | Location                                |
| ------: | ----: | ------------: | ------: | --------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `/usr/lib/python3.11/re/_parser.py:218` |

#### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `__init__` (`<string>`)

| Change | Delta |            % | Samples | Caller              | Location                                              |
| -----: | ----: | -----------: | ------: | ------------------- | ----------------------------------------------------- |
|    new |    +4 | 0.0% → 66.7% |   0 → 4 | `line`              | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `maybe_empty_lines` | `/venv/lib/python3.11/site-packages/black/lines.py`   |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `__init__`          | `<string>`                                            |

##### `push` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|  Change | Delta |      % | Samples | Caller      | Location                                                     |
| ------: | ----: | -----: | ------: | ----------- | ------------------------------------------------------------ |
| +125.0% |    +5 | 100.0% |   4 → 9 | `_addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `__new__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

| Change | Delta |      % | Samples | Caller    | Location                                                |
| -----: | ----: | -----: | ------: | --------- | ------------------------------------------------------- |
| +55.6% |    +5 | 100.0% |  9 → 14 | `convert` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

| Change | Delta |             % | Samples | Caller          | Location                                              |
| -----: | ----: | ------------: | ------: | --------------- | ----------------------------------------------------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

| Change | Delta |             % | Samples | Caller         | Location                                                      |
| -----: | ----: | ------------: | ------: | -------------- | ------------------------------------------------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `parse_tokens` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|  Change | Delta |      % | Samples | Caller         | Location                                                      |
| ------: | ----: | -----: | ------: | -------------- | ------------------------------------------------------------- |
| +150.0% |    +3 | 100.0% |   2 → 5 | `parse_string` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `mark` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

| Change | Delta |      % | Samples | Caller   | Location                                            |
| -----: | ----: | -----: | ------: | -------- | --------------------------------------------------- |
| +50.0% |    +3 | 100.0% |   6 → 9 | `append` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `leaves` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

| Change | Delta |             % | Samples | Caller   | Location                                                |
| -----: | ----: | ------------: | ------: | -------- | ------------------------------------------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `leaves` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `convert_one_fmt_off_pair` (`/venv/lib/python3.11/site-packages/black/comments.py`)

| Change | Delta |             % | Samples | Caller              | Location                                               |
| -----: | ----: | ------------: | ------: | ------------------- | ------------------------------------------------------ |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `normalize_fmt_off` | `/venv/lib/python3.11/site-packages/black/comments.py` |

##### `visit_suite` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |             % | Samples | Caller  | Location                                            |
| -----: | ----: | ------------: | ------: | ------- | --------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |            % | Samples | Caller            | Location                                              |
| -----: | ----: | -----------: | ------: | ----------------- | ----------------------------------------------------- |
|    new |    +2 | 0.0% → 50.0% |   0 → 2 | `run_transformer` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `is_fstring_start` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

| Change | Delta |             % | Samples | Caller            | Location                                                        |
| -----: | ----: | ------------: | ------: | ----------------- | --------------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `generate_tokens` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |

##### `__contains__` (`/venv/lib/python3.11/site-packages/black/mode.py`)

| Change | Delta |             % | Samples | Caller           | Location                                              |
| -----: | ----: | ------------: | ------: | ---------------- | ----------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `transform_line` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `classify` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

| Change | Delta |             % | Samples | Caller     | Location                                                     |
| -----: | ----: | ------------: | ------: | ---------- | ------------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `maybe_decrement_after_for_loop_variable` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

| Change | Delta |             % | Samples | Caller | Location                                               |
| -----: | ----: | ------------: | ------: | ------ | ------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `mark` | `/venv/lib/python3.11/site-packages/black/brackets.py` |

##### `fix_docstring` (`/venv/lib/python3.11/site-packages/black/strings.py`)

| Change | Delta |             % | Samples | Caller         | Location                                              |
| -----: | ----: | ------------: | ------: | -------------- | ----------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `visit_STRING` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `__new__` (`<frozen abc>`)

| Change | Delta |             % | Samples | Caller     | Location                         |
| -----: | ----: | ------------: | ------: | ---------- | -------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `<module>` | `/usr/lib/python3.11/pathlib.py` |

##### `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |             % | Samples | Caller  | Location                                            |
| -----: | ----: | ------------: | ------: | ------- | --------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `assert_equivalent` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |             % | Samples | Caller                            | Location                                               |
| -----: | ----: | ------------: | ------: | --------------------------------- | ------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `visit_power` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |             % | Samples | Caller  | Location                                            |
| -----: | ----: | ------------: | ------: | ------- | --------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `prefix` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|  Change | Delta |            % | Samples | Caller                      | Location                                               |
| ------: | ----: | -----------: | ------: | --------------------------- | ------------------------------------------------------ |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `is_stub_suite`             | `/venv/lib/python3.11/site-packages/black/nodes.py`    |
|     new |    +1 | 0.0% → 33.3% |   0 → 1 | `normalize_trailing_prefix` | `/venv/lib/python3.11/site-packages/black/comments.py` |
|     new |    +1 | 0.0% → 33.3% |   0 → 1 | `wrap_in_parentheses`       | `/venv/lib/python3.11/site-packages/black/nodes.py`    |

##### `run_transformer` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |             % | Samples | Caller           | Location                                              |
| -----: | ----: | ------------: | ------: | ---------------- | ----------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `transform_line` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `<module>` (`/usr/lib/python3.11/locale.py`)

| Change | Delta |             % | Samples | Caller                      | Location                        |
| -----: | ----: | ------------: | ------: | --------------------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `__str__` (`/usr/lib/python3.11/inspect.py`)

| Change | Delta |             % | Samples | Caller           | Location                             |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_process_class` | `/usr/lib/python3.11/dataclasses.py` |

##### `__init__` (`/usr/lib/python3.11/typing.py`)

| Change | Delta |             % | Samples | Caller      | Location                        |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `TypeGuard` | `/usr/lib/python3.11/typing.py` |

##### `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

| Change | Delta |      % | Samples | Caller     | Location                                                     |
| -----: | ----: | -----: | ------: | ---------- | ------------------------------------------------------------ |
| -44.0% |   -11 | 100.0% | 25 → 14 | `addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|  Change | Delta |              % | Samples | Caller              | Location                                              |
| ------: | ----: | -------------: | ------: | ------------------- | ----------------------------------------------------- |
|  -25.0% |    -3 | 85.7% → 100.0% |  12 → 9 | `visit`             | `/venv/lib/python3.11/site-packages/black/nodes.py`   |
| removed |    -1 |    7.1% → 0.0% |   1 → 0 | `visit_simple_stmt` | `/venv/lib/python3.11/site-packages/black/linegen.py` |
| removed |    -1 |    7.1% → 0.0% |   1 → 0 | `visit_suite`       | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `changed` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|  Change | Delta |            % | Samples | Caller    | Location                                                |
| ------: | ----: | -----------: | ------: | --------- | ------------------------------------------------------- |
| removed |    -5 | 83.3% → 0.0% |   5 → 0 | `changed` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

| Change | Delta |              % | Samples | Caller          | Location                                              |
| -----: | ----: | -------------: | ------: | --------------- | ----------------------------------------------------- |
| -66.7% |    -4 | 100.0% → 66.7% |   6 → 2 | `visit_default` | `/venv/lib/python3.11/site-packages/black/nodes.py`   |
|    new |    +1 |   0.0% → 33.3% |   0 → 1 | `visit_funcdef` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `generate_comments` (`/venv/lib/python3.11/site-packages/black/comments.py`)

| Change | Delta |      % | Samples | Caller          | Location                                              |
| -----: | ----: | -----: | ------: | --------------- | ----------------------------------------------------- |
| -50.0% |    -3 | 100.0% |   6 → 3 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `_hugging_power_ops_line_to_string` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|  Change | Delta |             % | Samples | Caller           | Location                                              |
| ------: | ----: | ------------: | ------: | ---------------- | ----------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `transform_line` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `__bool__` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |            % | Samples | Caller    | Location                                              |
| ------: | ----: | -----------: | ------: | --------- | ----------------------------------------------------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `line`    | `/venv/lib/python3.11/site-packages/black/linegen.py` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `__str__` | `/venv/lib/python3.11/site-packages/black/lines.py`   |

##### `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

| Change | Delta |      % | Samples | Caller      | Location                                                     |
| -----: | ----: | -----: | ------: | ----------- | ------------------------------------------------------------ |
| -40.0% |    -2 | 100.0% |   5 → 3 | `_addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `assert_stable` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|  Change | Delta |             % | Samples | Caller                            | Location                                               |
| ------: | ----: | ------------: | ------: | --------------------------------- | ------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `line` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|  Change | Delta |             % | Samples | Caller         | Location                                              |
| ------: | ----: | ------------: | ------: | -------------- | ----------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `visit_DEDENT` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % | Samples | Caller                   | Location                                               |
| -----: | ----: | -----: | ------: | ------------------------ | ------------------------------------------------------ |
| -22.2% |    -2 | 100.0% |   9 → 7 | `detect_target_versions` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|  Change | Delta |             % | Samples | Caller         | Location                                                      |
| ------: | ----: | ------------: | ------: | -------------- | ------------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `parse_tokens` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `__str__` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |             % | Samples | Caller             | Location                                               |
| ------: | ----: | ------------: | ------: | ------------------ | ------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `is_vararg` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|  Change | Delta |             % | Samples | Caller                      | Location                                               |
| ------: | ----: | ------------: | ------: | --------------------------- | ------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `is_split_before_delimiter` | `/venv/lib/python3.11/site-packages/black/brackets.py` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

| Change | Delta |      % | Samples | Caller                  | Location                                              |
| -----: | ----: | -----: | ------: | ----------------------- | ----------------------------------------------------- |
| -16.7% |    -2 | 100.0% | 12 → 10 | `_parse_single_version` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|  Change | Delta |             % | Samples | Caller       | Location                                               |
| ------: | ----: | ------------: | ------: | ------------ | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `format_str` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `_parse_single_version` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|  Change | Delta |             % | Samples | Caller      | Location                                              |
| ------: | ----: | ------------: | ------: | ----------- | ----------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `parse_ast` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `append` (`/venv/lib/python3.11/site-packages/black/lines.py`)

| Change | Delta |      % | Samples | Caller          | Location                                              |
| -----: | ----: | -----: | ------: | --------------- | ----------------------------------------------------- |
| -25.0% |    -1 | 100.0% |   4 → 3 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `whitespace` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

| Change | Delta |      % | Samples | Caller   | Location                                            |
| -----: | ----: | -----: | ------: | -------- | --------------------------------------------------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `append` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `normalize_trailing_prefix` (`/venv/lib/python3.11/site-packages/black/comments.py`)

| Change | Delta |      % | Samples | Caller              | Location                                               |
| -----: | ----: | -----: | ------: | ------------------- | ------------------------------------------------------ |
| -25.0% |    -1 | 100.0% |   4 → 3 | `generate_comments` | `/venv/lib/python3.11/site-packages/black/comments.py` |

##### `bracket_split_build_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|  Change | Delta |             % | Samples | Caller                    | Location                                              |
| ------: | ----: | ------------: | ------: | ------------------------- | ----------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `_first_right_hand_split` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |             % | Samples | Caller     | Location                                 |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `get_code` | `<frozen importlib._bootstrap_external>` |

##### `convert_class` (`/usr/lib/python3.11/enum.py`)

|  Change | Delta |             % | Samples | Caller     | Location                      |
| ------: | ----: | ------------: | ------: | ---------- | ----------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<module>` | `/usr/lib/python3.11/uuid.py` |

##### `_path_stat` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |             % | Samples | Caller               | Location                                 |
| ------: | ----: | ------------: | ------: | -------------------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `_path_is_mode_type` | `<frozen importlib._bootstrap_external>` |

##### `getwidth` (`/usr/lib/python3.11/re/_parser.py`)

|  Change | Delta |             % | Samples | Caller     | Location                            |
| ------: | ----: | ------------: | ------: | ---------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getwidth` | `/usr/lib/python3.11/re/_parser.py` |

### Total samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

| Change | Delta |             % |   Samples | Function                          | Location                                                      |
| -----: | ----: | ------------: | --------: | --------------------------------- | ------------------------------------------------------------- |
|  +7.3% |   +12 | 80.1% → 81.9% | 165 → 177 | `_format_str_once`                | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| +24.4% |   +10 | 19.9% → 23.6% |   41 → 51 | `visit_simple_stmt`               | `/venv/lib/python3.11/site-packages/black/linegen.py`         |
|  +5.3% |   +10 | 92.2% → 92.6% | 190 → 200 | `format_file_contents`            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
|  +5.3% |   +10 | 92.2% → 92.6% | 190 → 200 | `format_file_in_place`            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
|  +5.3% |   +10 | 92.2% → 92.6% | 190 → 200 | `reformat_one`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
|  +5.3% |   +10 | 92.2% → 92.6% | 190 → 200 | `main`                            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
|  +5.3% |   +10 | 92.2% → 92.6% | 190 → 200 | `new_func`                        | `/venv/lib/python3.11/site-packages/click/decorators.py`      |
|  +5.3% |   +10 | 92.2% → 92.6% | 190 → 200 | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py`            |
|  +5.3% |   +10 | 92.2% → 92.6% | 190 → 200 | `main`                            | `/venv/lib/python3.11/site-packages/click/core.py`            |
|  +5.3% |   +10 | 92.2% → 92.6% | 190 → 200 | `__call__`                        | `/venv/lib/python3.11/site-packages/click/core.py`            |
|  +5.3% |   +10 | 92.2% → 92.6% | 190 → 200 | `patched_main`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
|  +5.3% |   +10 | 92.2% → 92.6% | 190 → 200 | `<module>`                        | `/venv/lib/python3.11/site-packages/black/__main__.py`        |
|  +5.3% |   +10 | 92.2% → 92.6% | 190 → 200 | `_run_code`                       | `<frozen runpy>`                                              |
|  +4.1% |    +8 | 95.6% → 94.9% | 197 → 205 | `_run_module_as_main`             | `<frozen runpy>`                                              |
|  +9.6% |    +7 | 35.4% → 37.0% |   73 → 80 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| +10.9% |    +7 | 31.1% → 32.9% |   64 → 71 | `parse_tokens`                    | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
| +10.9% |    +7 | 31.1% → 32.9% |   64 → 71 | `parse_string`                    | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
| +10.9% |    +7 | 31.1% → 32.9% |   64 → 71 | `lib2to3_parse`                   | `/venv/lib/python3.11/site-packages/black/parsing.py`         |
| +14.0% |    +7 | 24.3% → 26.4% |   50 → 57 | `assert_stable`                   | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| +26.9% |    +7 | 12.6% → 15.3% |   26 → 33 | `append`                          | `/venv/lib/python3.11/site-packages/black/lines.py`           |

##### Third-party

|  Change | Delta |             % |   Samples | Function                          | Location                                                      |
| ------: | ----: | ------------: | --------: | --------------------------------- | ------------------------------------------------------------- |
|   +7.3% |   +12 | 80.1% → 81.9% | 165 → 177 | `_format_str_once`                | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
|  +24.4% |   +10 | 19.9% → 23.6% |   41 → 51 | `visit_simple_stmt`               | `/venv/lib/python3.11/site-packages/black/linegen.py`         |
|   +5.3% |   +10 | 92.2% → 92.6% | 190 → 200 | `format_file_contents`            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
|   +5.3% |   +10 | 92.2% → 92.6% | 190 → 200 | `format_file_in_place`            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
|   +5.3% |   +10 | 92.2% → 92.6% | 190 → 200 | `reformat_one`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
|   +5.3% |   +10 | 92.2% → 92.6% | 190 → 200 | `main`                            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
|   +5.3% |   +10 | 92.2% → 92.6% | 190 → 200 | `new_func`                        | `/venv/lib/python3.11/site-packages/click/decorators.py`      |
|   +5.3% |   +10 | 92.2% → 92.6% | 190 → 200 | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py`            |
|   +5.3% |   +10 | 92.2% → 92.6% | 190 → 200 | `main`                            | `/venv/lib/python3.11/site-packages/click/core.py`            |
|   +5.3% |   +10 | 92.2% → 92.6% | 190 → 200 | `__call__`                        | `/venv/lib/python3.11/site-packages/click/core.py`            |
|   +5.3% |   +10 | 92.2% → 92.6% | 190 → 200 | `patched_main`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
|   +5.3% |   +10 | 92.2% → 92.6% | 190 → 200 | `<module>`                        | `/venv/lib/python3.11/site-packages/black/__main__.py`        |
|   +9.6% |    +7 | 35.4% → 37.0% |   73 → 80 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
|  +10.9% |    +7 | 31.1% → 32.9% |   64 → 71 | `parse_tokens`                    | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
|  +10.9% |    +7 | 31.1% → 32.9% |   64 → 71 | `parse_string`                    | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
|  +10.9% |    +7 | 31.1% → 32.9% |   64 → 71 | `lib2to3_parse`                   | `/venv/lib/python3.11/site-packages/black/parsing.py`         |
|  +14.0% |    +7 | 24.3% → 26.4% |   50 → 57 | `assert_stable`                   | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
|  +26.9% |    +7 | 12.6% → 15.3% |   26 → 33 | `append`                          | `/venv/lib/python3.11/site-packages/black/lines.py`           |
| +175.0% |    +7 |   1.9% → 5.1% |    4 → 11 | `run_transformer`                 | `/venv/lib/python3.11/site-packages/black/linegen.py`         |
|  +50.0% |    +7 |   6.8% → 9.7% |   14 → 21 | `convert`                         | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`       |

##### Standard library

| Change | Delta |             % |   Samples | Function              | Location                             |
| -----: | ----: | ------------: | --------: | --------------------- | ------------------------------------ |
|  +5.3% |   +10 | 92.2% → 92.6% | 190 → 200 | `_run_code`           | `<frozen runpy>`                     |
|  +4.1% |    +8 | 95.6% → 94.9% | 197 → 205 | `_run_module_as_main` | `<frozen runpy>`                     |
|    new |    +2 |   0.0% → 0.9% |     0 → 2 | `__new__`             | `<frozen abc>`                       |
|    new |    +2 |   0.0% → 0.9% |     0 → 2 | `<module>`            | `/usr/lib/python3.11/pathlib.py`     |
|    new |    +1 |   0.0% → 0.5% |     0 → 1 | `<module>`            | `/usr/lib/python3.11/locale.py`      |
|    new |    +1 |   0.0% → 0.5% |     0 → 1 | `_expand_lang`        | `/usr/lib/python3.11/gettext.py`     |
|    new |    +1 |   0.0% → 0.5% |     0 → 1 | `find`                | `/usr/lib/python3.11/gettext.py`     |
|    new |    +1 |   0.0% → 0.5% |     0 → 1 | `translation`         | `/usr/lib/python3.11/gettext.py`     |
|    new |    +1 |   0.0% → 0.5% |     0 → 1 | `dgettext`            | `/usr/lib/python3.11/gettext.py`     |
|    new |    +1 |   0.0% → 0.5% |     0 → 1 | `gettext`             | `/usr/lib/python3.11/gettext.py`     |
|    new |    +1 |   0.0% → 0.5% |     0 → 1 | `__str__`             | `/usr/lib/python3.11/inspect.py`     |
|    new |    +1 |   0.0% → 0.5% |     0 → 1 | `_process_class`      | `/usr/lib/python3.11/dataclasses.py` |
|    new |    +1 |   0.0% → 0.5% |     0 → 1 | `wrap`                | `/usr/lib/python3.11/dataclasses.py` |
|    new |    +1 |   0.0% → 0.5% |     0 → 1 | `dataclass`           | `/usr/lib/python3.11/dataclasses.py` |
|    new |    +1 |   0.0% → 0.5% |     0 → 1 | `__init__`            | `/usr/lib/python3.11/typing.py`      |
|    new |    +1 |   0.0% → 0.5% |     0 → 1 | `TypeGuard`           | `/usr/lib/python3.11/typing.py`      |
|    new |    +1 |   0.0% → 0.5% |     0 → 1 | `__getitem__`         | `/usr/lib/python3.11/typing.py`      |
|    new |    +1 |   0.0% → 0.5% |     0 → 1 | `inner`               | `/usr/lib/python3.11/typing.py`      |

##### Unknown

| Change | Delta |           % | Samples | Function          | Location    |
| -----: | ----: | ----------: | ------: | ----------------- | ----------- |
| +22.2% |    +2 | 4.4% → 5.1% |  9 → 11 | `(no call stack)` | `<unknown>` |

##### Ours

| Change | Delta |           % | Samples | Function   | Location   |
| -----: | ----: | ----------: | ------: | ---------- | ---------- |
|    new |    +6 | 0.0% → 2.8% |   0 → 6 | `__init__` | `<string>` |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % | Samples | Function                    | Location                                                      |
| ------: | ----: | ------------: | ------: | --------------------------- | ------------------------------------------------------------- |
|  -20.6% |    -7 | 16.5% → 12.5% | 34 → 27 | `visit_power`               | `/venv/lib/python3.11/site-packages/black/linegen.py`         |
|  -40.0% |    -6 |   7.3% → 4.2% |  15 → 9 | `generate_comments`         | `/venv/lib/python3.11/site-packages/black/comments.py`        |
| removed |    -5 |   2.4% → 0.0% |   5 → 0 | `<module>`                  | `/venv/lib/python3.11/site-packages/black/nodes.py`           |
| removed |    -5 |   2.4% → 0.0% |   5 → 0 | `<module>`                  | `/venv/lib/python3.11/site-packages/black/comments.py`        |
|  -83.3% |    -5 |   2.9% → 0.5% |   6 → 1 | `changed`                   | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`       |
|  -50.0% |    -4 |   3.9% → 1.9% |   8 → 4 | `prefix`                    | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`       |
| removed |    -4 |   1.9% → 0.0% |   4 → 0 | `__str__`                   | `/venv/lib/python3.11/site-packages/black/lines.py`           |
|  -23.1% |    -3 |   6.3% → 4.6% | 13 → 10 | `_parse_single_version`     | `/venv/lib/python3.11/site-packages/black/parsing.py`         |
|  -23.1% |    -3 |   6.3% → 4.6% | 13 → 10 | `parse_ast`                 | `/venv/lib/python3.11/site-packages/black/parsing.py`         |
|  -33.3% |    -3 |   4.4% → 2.8% |   9 → 6 | `normalize_trailing_prefix` | `/venv/lib/python3.11/site-packages/black/comments.py`        |
| removed |    -3 |   1.5% → 0.0% |   3 → 0 | `_handle_fromlist`          | `<frozen importlib._bootstrap>`                               |
| removed |    -3 |   1.5% → 0.0% |   3 → 0 | `visit_DEDENT`              | `/venv/lib/python3.11/site-packages/black/linegen.py`         |
| removed |    -3 |   1.5% → 0.0% |   3 → 0 | `parse`                     | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/pgen.py`   |
| removed |    -3 |   1.5% → 0.0% |   3 → 0 | `__init__`                  | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/pgen.py`   |
| removed |    -3 |   1.5% → 0.0% |   3 → 0 | `generate_grammar`          | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/pgen.py`   |
| removed |    -3 |   1.5% → 0.0% |   3 → 0 | `load_grammar`              | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
| removed |    -3 |   1.5% → 0.0% |   3 → 0 | `load_packaged_grammar`     | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
| removed |    -3 |   1.5% → 0.0% |   3 → 0 | `initialize`                | `/venv/lib/python3.11/site-packages/blib2to3/pygram.py`       |
|  -25.0% |    -3 |   5.8% → 4.2% |  12 → 9 | `get_features_used`         | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
|  -25.0% |    -3 |   5.8% → 4.2% |  12 → 9 | `detect_target_versions`    | `/venv/lib/python3.11/site-packages/black/__init__.py`        |

##### Third-party

|  Change | Delta |             % | Samples | Function                    | Location                                                      |
| ------: | ----: | ------------: | ------: | --------------------------- | ------------------------------------------------------------- |
|  -20.6% |    -7 | 16.5% → 12.5% | 34 → 27 | `visit_power`               | `/venv/lib/python3.11/site-packages/black/linegen.py`         |
|  -40.0% |    -6 |   7.3% → 4.2% |  15 → 9 | `generate_comments`         | `/venv/lib/python3.11/site-packages/black/comments.py`        |
| removed |    -5 |   2.4% → 0.0% |   5 → 0 | `<module>`                  | `/venv/lib/python3.11/site-packages/black/nodes.py`           |
| removed |    -5 |   2.4% → 0.0% |   5 → 0 | `<module>`                  | `/venv/lib/python3.11/site-packages/black/comments.py`        |
|  -83.3% |    -5 |   2.9% → 0.5% |   6 → 1 | `changed`                   | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`       |
|  -50.0% |    -4 |   3.9% → 1.9% |   8 → 4 | `prefix`                    | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`       |
| removed |    -4 |   1.9% → 0.0% |   4 → 0 | `__str__`                   | `/venv/lib/python3.11/site-packages/black/lines.py`           |
|  -23.1% |    -3 |   6.3% → 4.6% | 13 → 10 | `_parse_single_version`     | `/venv/lib/python3.11/site-packages/black/parsing.py`         |
|  -23.1% |    -3 |   6.3% → 4.6% | 13 → 10 | `parse_ast`                 | `/venv/lib/python3.11/site-packages/black/parsing.py`         |
|  -33.3% |    -3 |   4.4% → 2.8% |   9 → 6 | `normalize_trailing_prefix` | `/venv/lib/python3.11/site-packages/black/comments.py`        |
| removed |    -3 |   1.5% → 0.0% |   3 → 0 | `visit_DEDENT`              | `/venv/lib/python3.11/site-packages/black/linegen.py`         |
| removed |    -3 |   1.5% → 0.0% |   3 → 0 | `parse`                     | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/pgen.py`   |
| removed |    -3 |   1.5% → 0.0% |   3 → 0 | `__init__`                  | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/pgen.py`   |
| removed |    -3 |   1.5% → 0.0% |   3 → 0 | `generate_grammar`          | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/pgen.py`   |
| removed |    -3 |   1.5% → 0.0% |   3 → 0 | `load_grammar`              | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
| removed |    -3 |   1.5% → 0.0% |   3 → 0 | `load_packaged_grammar`     | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
| removed |    -3 |   1.5% → 0.0% |   3 → 0 | `initialize`                | `/venv/lib/python3.11/site-packages/blib2to3/pygram.py`       |
|  -25.0% |    -3 |   5.8% → 4.2% |  12 → 9 | `get_features_used`         | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
|  -25.0% |    -3 |   5.8% → 4.2% |  12 → 9 | `detect_target_versions`    | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| removed |    -3 |   1.5% → 0.0% |   3 → 0 | `__bool__`                  | `/venv/lib/python3.11/site-packages/black/lines.py`           |

##### Standard library

|  Change | Delta |           % | Samples | Function                    | Location                                 |
| ------: | ----: | ----------: | ------: | --------------------------- | ---------------------------------------- |
| removed |    -3 | 1.5% → 0.0% |   3 → 0 | `_handle_fromlist`          | `<frozen importlib._bootstrap>`          |
|  -28.6% |    -2 | 3.4% → 2.3% |   7 → 5 | `exec_module`               | `<frozen importlib._bootstrap_external>` |
|  -28.6% |    -2 | 3.4% → 2.3% |   7 → 5 | `_load_unlocked`            | `<frozen importlib._bootstrap>`          |
|  -28.6% |    -2 | 3.4% → 2.3% |   7 → 5 | `_find_and_load_unlocked`   | `<frozen importlib._bootstrap>`          |
|  -28.6% |    -2 | 3.4% → 2.3% |   7 → 5 | `_find_and_load`            | `<frozen importlib._bootstrap>`          |
|  -28.6% |    -2 | 3.4% → 2.3% |   7 → 5 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`          |
|  -28.6% |    -2 | 3.4% → 2.3% |   7 → 5 | `_get_module_details`       | `<frozen runpy>`                         |
|  -16.7% |    -2 | 5.8% → 4.6% | 12 → 10 | `parse`                     | `/usr/lib/python3.11/ast.py`             |
| removed |    -1 | 0.5% → 0.0% |   1 → 0 | `_compile_bytecode`         | `<frozen importlib._bootstrap_external>` |
| removed |    -1 | 0.5% → 0.0% |   1 → 0 | `get_code`                  | `<frozen importlib._bootstrap_external>` |
| removed |    -1 | 0.5% → 0.0% |   1 → 0 | `convert_class`             | `/usr/lib/python3.11/enum.py`            |
| removed |    -1 | 0.5% → 0.0% |   1 → 0 | `<module>`                  | `/usr/lib/python3.11/uuid.py`            |
| removed |    -1 | 0.5% → 0.0% |   1 → 0 | `_path_stat`                | `<frozen importlib._bootstrap_external>` |
| removed |    -1 | 0.5% → 0.0% |   1 → 0 | `_path_is_mode_type`        | `<frozen importlib._bootstrap_external>` |
| removed |    -1 | 0.5% → 0.0% |   1 → 0 | `_path_isfile`              | `<frozen importlib._bootstrap_external>` |
| removed |    -1 | 0.5% → 0.0% |   1 → 0 | `find_spec`                 | `<frozen importlib._bootstrap_external>` |
| removed |    -1 | 0.5% → 0.0% |   1 → 0 | `_get_spec`                 | `<frozen importlib._bootstrap_external>` |
| removed |    -1 | 0.5% → 0.0% |   1 → 0 | `_find_spec`                | `<frozen importlib._bootstrap>`          |
| removed |    -1 | 0.5% → 0.0% |   1 → 0 | `getwidth`                  | `/usr/lib/python3.11/re/_parser.py`      |
| removed |    -1 | 0.5% → 0.0% |   1 → 0 | `closegroup`                | `/usr/lib/python3.11/re/_parser.py`      |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |             % |   Samples | Caller          | Location                                               |
| -----: | ----: | ------------: | --------: | --------------- | ------------------------------------------------------ |
| +18.8% |    +9 | 29.1% → 32.2% |   48 → 57 | `assert_stable` | `/venv/lib/python3.11/site-packages/black/__init__.py` |
|  +2.6% |    +3 | 70.9% → 67.8% | 117 → 120 | `format_str`    | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `visit_simple_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |      % | Samples | Caller  | Location                                            |
| -----: | ----: | -----: | ------: | ------- | --------------------------------------------------- |
| +24.4% |   +10 | 100.0% | 41 → 51 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `format_file_contents` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % |   Samples | Caller                 | Location                                               |
| -----: | ----: | -----: | --------: | ---------------------- | ------------------------------------------------------ |
|  +5.3% |   +10 | 100.0% | 190 → 200 | `format_file_in_place` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `format_file_in_place` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % |   Samples | Caller         | Location                                               |
| -----: | ----: | -----: | --------: | -------------- | ------------------------------------------------------ |
|  +5.3% |   +10 | 100.0% | 190 → 200 | `reformat_one` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `reformat_one` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % |   Samples | Caller | Location                                               |
| -----: | ----: | -----: | --------: | ------ | ------------------------------------------------------ |
|  +5.3% |   +10 | 100.0% | 190 → 200 | `main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % |   Samples | Caller     | Location                                                 |
| -----: | ----: | -----: | --------: | ---------- | -------------------------------------------------------- |
|  +5.3% |   +10 | 100.0% | 190 → 200 | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`)

| Change | Delta |      % |   Samples | Caller   | Location                                           |
| -----: | ----: | -----: | --------: | -------- | -------------------------------------------------- |
|  +5.3% |   +10 | 100.0% | 190 → 200 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`)

| Change | Delta |      % |   Samples | Caller   | Location                                           |
| -----: | ----: | -----: | --------: | -------- | -------------------------------------------------- |
|  +5.3% |   +10 | 100.0% | 190 → 200 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py` |
|  +5.3% |   +10 | 100.0% | 190 → 200 | `main`   | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py`)

| Change | Delta |      % |   Samples | Caller     | Location                                           |
| -----: | ----: | -----: | --------: | ---------- | -------------------------------------------------- |
|  +5.3% |   +10 | 100.0% | 190 → 200 | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py`)

| Change | Delta |      % |   Samples | Caller         | Location                                               |
| -----: | ----: | -----: | --------: | -------------- | ------------------------------------------------------ |
|  +5.3% |   +10 | 100.0% | 190 → 200 | `patched_main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % |   Samples | Caller     | Location                                               |
| -----: | ----: | -----: | --------: | ---------- | ------------------------------------------------------ |
|  +5.3% |   +10 | 100.0% | 190 → 200 | `<module>` | `/venv/lib/python3.11/site-packages/black/__main__.py` |

##### `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`)

| Change | Delta |      % |   Samples | Caller      | Location         |
| -----: | ----: | -----: | --------: | ----------- | ---------------- |
|  +5.3% |   +10 | 100.0% | 190 → 200 | `_run_code` | `<frozen runpy>` |

##### `_run_code` (`<frozen runpy>`)

| Change | Delta |      % |   Samples | Caller                | Location         |
| -----: | ----: | -----: | --------: | --------------------- | ---------------- |
|  +5.3% |   +10 | 100.0% | 190 → 200 | `_run_module_as_main` | `<frozen runpy>` |

##### `check_stability_and_equivalence` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % | Samples | Caller                 | Location                                               |
| -----: | ----: | -----: | ------: | ---------------------- | ------------------------------------------------------ |
|  +9.6% |    +7 | 100.0% | 73 → 80 | `format_file_contents` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

| Change | Delta |      % | Samples | Caller         | Location                                                      |
| -----: | ----: | -----: | ------: | -------------- | ------------------------------------------------------------- |
| +10.9% |    +7 | 100.0% | 64 → 71 | `parse_string` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `parse_string` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

| Change | Delta |      % | Samples | Caller          | Location                                              |
| -----: | ----: | -----: | ------: | --------------- | ----------------------------------------------------- |
| +10.9% |    +7 | 100.0% | 64 → 71 | `lib2to3_parse` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

| Change | Delta |      % | Samples | Caller             | Location                                               |
| -----: | ----: | -----: | ------: | ------------------ | ------------------------------------------------------ |
| +10.9% |    +7 | 100.0% | 64 → 71 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `assert_stable` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % | Samples | Caller                            | Location                                               |
| -----: | ----: | -----: | ------: | --------------------------------- | ------------------------------------------------------ |
| +14.0% |    +7 | 100.0% | 50 → 57 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `append` (`/venv/lib/python3.11/site-packages/black/lines.py`)

| Change | Delta |             % | Samples | Caller           | Location                                              |
| -----: | ----: | ------------: | ------: | ---------------- | ----------------------------------------------------- |
| +24.0% |    +6 | 96.2% → 93.9% | 25 → 31 | `visit_default`  | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|    new |    +1 |   0.0% → 3.0% |   0 → 1 | `append_to_line` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `run_transformer` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|  Change | Delta |      % | Samples | Caller           | Location                                              |
| ------: | ----: | -----: | ------: | ---------------- | ----------------------------------------------------- |
| +175.0% |    +7 | 100.0% |  4 → 11 | `transform_line` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `convert` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

| Change | Delta |             % | Samples | Caller  | Location                                                     |
| -----: | ----: | ------------: | ------: | ------- | ------------------------------------------------------------ |
| +45.5% |    +5 | 78.6% → 76.2% | 11 → 16 | `shift` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |
| +66.7% |    +2 | 21.4% → 23.8% |   3 → 5 | `pop`   | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `__new__` (`<frozen abc>`)

| Change | Delta |             % | Samples | Caller     | Location                         |
| -----: | ----: | ------------: | ------: | ---------- | -------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `<module>` | `/usr/lib/python3.11/pathlib.py` |

##### `<module>` (`/usr/lib/python3.11/pathlib.py`)

| Change | Delta |             % | Samples | Caller                      | Location                        |
| -----: | ----: | ------------: | ------: | --------------------------- | ------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `<module>` (`/usr/lib/python3.11/locale.py`)

| Change | Delta |             % | Samples | Caller                      | Location                        |
| -----: | ----: | ------------: | ------: | --------------------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `_expand_lang` (`/usr/lib/python3.11/gettext.py`)

| Change | Delta |             % | Samples | Caller | Location                         |
| -----: | ----: | ------------: | ------: | ------ | -------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `find` | `/usr/lib/python3.11/gettext.py` |

##### `find` (`/usr/lib/python3.11/gettext.py`)

| Change | Delta |             % | Samples | Caller        | Location                         |
| -----: | ----: | ------------: | ------: | ------------- | -------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `translation` | `/usr/lib/python3.11/gettext.py` |

##### `translation` (`/usr/lib/python3.11/gettext.py`)

| Change | Delta |             % | Samples | Caller     | Location                         |
| -----: | ----: | ------------: | ------: | ---------- | -------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `dgettext` | `/usr/lib/python3.11/gettext.py` |

##### `dgettext` (`/usr/lib/python3.11/gettext.py`)

| Change | Delta |             % | Samples | Caller    | Location                         |
| -----: | ----: | ------------: | ------: | --------- | -------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `gettext` | `/usr/lib/python3.11/gettext.py` |

##### `gettext` (`/usr/lib/python3.11/gettext.py`)

| Change | Delta |             % | Samples | Caller           | Location                                                 |
| -----: | ----: | ------------: | ------: | ---------------- | -------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `version_option` | `/venv/lib/python3.11/site-packages/click/decorators.py` |

##### `__str__` (`/usr/lib/python3.11/inspect.py`)

| Change | Delta |             % | Samples | Caller           | Location                             |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_process_class` | `/usr/lib/python3.11/dataclasses.py` |

##### `_process_class` (`/usr/lib/python3.11/dataclasses.py`)

| Change | Delta |             % | Samples | Caller | Location                             |
| -----: | ----: | ------------: | ------: | ------ | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `wrap` | `/usr/lib/python3.11/dataclasses.py` |

##### `wrap` (`/usr/lib/python3.11/dataclasses.py`)

| Change | Delta |             % | Samples | Caller      | Location                             |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `dataclass` | `/usr/lib/python3.11/dataclasses.py` |

##### `dataclass` (`/usr/lib/python3.11/dataclasses.py`)

| Change | Delta |             % | Samples | Caller     | Location                                           |
| -----: | ----: | ------------: | ------: | ---------- | -------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<module>` | `/venv/lib/python3.11/site-packages/black/mode.py` |

##### `__init__` (`/usr/lib/python3.11/typing.py`)

| Change | Delta |             % | Samples | Caller      | Location                        |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `TypeGuard` | `/usr/lib/python3.11/typing.py` |

##### `TypeGuard` (`/usr/lib/python3.11/typing.py`)

| Change | Delta |             % | Samples | Caller        | Location                        |
| -----: | ----: | ------------: | ------: | ------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `__getitem__` | `/usr/lib/python3.11/typing.py` |

##### `__getitem__` (`/usr/lib/python3.11/typing.py`)

| Change | Delta |             % | Samples | Caller  | Location                        |
| -----: | ----: | ------------: | ------: | ------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `inner` | `/usr/lib/python3.11/typing.py` |

##### `inner` (`/usr/lib/python3.11/typing.py`)

| Change | Delta |             % | Samples | Caller     | Location                                                          |
| -----: | ----: | ------------: | ------: | ---------- | ----------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<module>` | `/venv/lib/python3.11/site-packages/black/handle_ipynb_magics.py` |

##### `__init__` (`<string>`)

| Change | Delta |            % | Samples | Caller              | Location                                              |
| -----: | ----: | -----------: | ------: | ------------------- | ----------------------------------------------------- |
|    new |    +5 | 0.0% → 83.3% |   0 → 5 | `line`              | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `maybe_empty_lines` | `/venv/lib/python3.11/site-packages/black/lines.py`   |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `__init__`          | `<string>`                                            |

##### `visit_power` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |      % | Samples | Caller  | Location                                            |
| -----: | ----: | -----: | ------: | ------- | --------------------------------------------------- |
| -20.6% |    -7 | 100.0% | 34 → 27 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `generate_comments` (`/venv/lib/python3.11/site-packages/black/comments.py`)

| Change | Delta |      % | Samples | Caller          | Location                                              |
| -----: | ----: | -----: | ------: | --------------- | ----------------------------------------------------- |
| -40.0% |    -6 | 100.0% |  15 → 9 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `<module>` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|  Change | Delta |             % | Samples | Caller                      | Location                        |
| ------: | ----: | ------------: | ------: | --------------------------- | ------------------------------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `<module>` (`/venv/lib/python3.11/site-packages/black/comments.py`)

|  Change | Delta |             % | Samples | Caller                      | Location                        |
| ------: | ----: | ------------: | ------: | --------------------------- | ------------------------------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `changed` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|  Change | Delta |            % | Samples | Caller    | Location                                                |
| ------: | ----: | -----------: | ------: | --------- | ------------------------------------------------------- |
| removed |    -5 | 83.3% → 0.0% |   5 → 0 | `changed` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |
|  -83.3% |    -5 |       100.0% |   6 → 1 | `prefix`  | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `prefix` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|  Change | Delta |            % | Samples | Caller                      | Location                                               |
| ------: | ----: | -----------: | ------: | --------------------------- | ------------------------------------------------------ |
|  -50.0% |    -2 |        50.0% |   4 → 2 | `normalize_trailing_prefix` | `/venv/lib/python3.11/site-packages/black/comments.py` |
| removed |    -1 | 12.5% → 0.0% |   1 → 0 | `is_stub_suite`             | `/venv/lib/python3.11/site-packages/black/nodes.py`    |
|  -50.0% |    -1 |        25.0% |   2 → 1 | `visit_default`             | `/venv/lib/python3.11/site-packages/black/linegen.py`  |

##### `__str__` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |            % | Samples | Caller             | Location                                               |
| ------: | ----: | -----------: | ------: | ------------------ | ------------------------------------------------------ |
| removed |    -3 | 75.0% → 0.0% |   3 → 0 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `line_to_string`   | `/venv/lib/python3.11/site-packages/black/lines.py`    |

##### `_parse_single_version` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

| Change | Delta |      % | Samples | Caller      | Location                                              |
| -----: | ----: | -----: | ------: | ----------- | ----------------------------------------------------- |
| -23.1% |    -3 | 100.0% | 13 → 10 | `parse_ast` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `parse_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

| Change | Delta |      % | Samples | Caller              | Location                                               |
| -----: | ----: | -----: | ------: | ------------------- | ------------------------------------------------------ |
| -23.1% |    -3 | 100.0% | 13 → 10 | `assert_equivalent` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `normalize_trailing_prefix` (`/venv/lib/python3.11/site-packages/black/comments.py`)

| Change | Delta |      % | Samples | Caller              | Location                                               |
| -----: | ----: | -----: | ------: | ------------------- | ------------------------------------------------------ |
| -33.3% |    -3 | 100.0% |   9 → 6 | `generate_comments` | `/venv/lib/python3.11/site-packages/black/comments.py` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>`)

|  Change | Delta |            % | Samples | Caller     | Location                                                |
| ------: | ----: | -----------: | ------: | ---------- | ------------------------------------------------------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `<module>` | `/venv/lib/python3.11/site-packages/blib2to3/pygram.py` |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `<module>` | `/venv/lib/python3.11/site-packages/black/nodes.py`     |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `<module>` | `/venv/lib/python3.11/site-packages/click/core.py`      |

##### `visit_DEDENT` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|  Change | Delta |             % | Samples | Caller  | Location                                            |
| ------: | ----: | ------------: | ------: | ------- | --------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `parse` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/pgen.py`)

|  Change | Delta |             % | Samples | Caller     | Location                                                    |
| ------: | ----: | ------------: | ------: | ---------- | ----------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `__init__` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/pgen.py` |

##### `__init__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/pgen.py`)

|  Change | Delta |             % | Samples | Caller             | Location                                                    |
| ------: | ----: | ------------: | ------: | ------------------ | ----------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `generate_grammar` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/pgen.py` |

##### `generate_grammar` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/pgen.py`)

|  Change | Delta |             % | Samples | Caller         | Location                                                      |
| ------: | ----: | ------------: | ------: | -------------- | ------------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `load_grammar` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `load_grammar` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|  Change | Delta |             % | Samples | Caller                  | Location                                                      |
| ------: | ----: | ------------: | ------: | ----------------------- | ------------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `load_packaged_grammar` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `load_packaged_grammar` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|  Change | Delta |             % | Samples | Caller       | Location                                                |
| ------: | ----: | ------------: | ------: | ------------ | ------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `initialize` | `/venv/lib/python3.11/site-packages/blib2to3/pygram.py` |

##### `initialize` (`/venv/lib/python3.11/site-packages/blib2to3/pygram.py`)

|  Change | Delta |             % | Samples | Caller     | Location                                            |
| ------: | ----: | ------------: | ------: | ---------- | --------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `<module>` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % | Samples | Caller                   | Location                                               |
| -----: | ----: | -----: | ------: | ------------------------ | ------------------------------------------------------ |
| -25.0% |    -3 | 100.0% |  12 → 9 | `detect_target_versions` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `detect_target_versions` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % | Samples | Caller             | Location                                               |
| -----: | ----: | -----: | ------: | ------------------ | ------------------------------------------------------ |
| -25.0% |    -3 | 100.0% |  12 → 9 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `__bool__` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |            % | Samples | Caller    | Location                                              |
| ------: | ----: | -----------: | ------: | --------- | ----------------------------------------------------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `line`    | `/venv/lib/python3.11/site-packages/black/linegen.py` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `__str__` | `/venv/lib/python3.11/site-packages/black/lines.py`   |

##### `exec_module` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |      % | Samples | Caller           | Location                        |
| -----: | ----: | -----: | ------: | ---------------- | ------------------------------- |
| -28.6% |    -2 | 100.0% |   7 → 5 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

| Change | Delta |      % | Samples | Caller                    | Location                        |
| -----: | ----: | -----: | ------: | ------------------------- | ------------------------------- |
| -28.6% |    -2 | 100.0% |   7 → 5 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

| Change | Delta |      % | Samples | Caller           | Location                        |
| -----: | ----: | -----: | ------: | ---------------- | ------------------------------- |
| -28.6% |    -2 | 100.0% |   7 → 5 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|  Change | Delta |              % | Samples | Caller                      | Location                                                      |
| ------: | ----: | -------------: | ------: | --------------------------- | ------------------------------------------------------------- |
| removed |    -5 |   71.4% → 0.0% |   5 → 0 | `<module>`                  | `/venv/lib/python3.11/site-packages/black/comments.py`        |
| removed |    -3 |   42.9% → 0.0% |   3 → 0 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`                               |
|  -42.9% |    -3 | 100.0% → 80.0% |   7 → 4 | `<module>`                  | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| removed |    -2 |   28.6% → 0.0% |   2 → 0 | `<module>`                  | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
|  -28.6% |    -2 |         100.0% |   7 → 5 | `_get_module_details`       | `<frozen runpy>`                                              |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|  Change | Delta |            % | Samples | Caller             | Location                                 |
| ------: | ----: | -----------: | ------: | ------------------ | ---------------------------------------- |
| removed |    -3 | 42.9% → 0.0% |   3 → 0 | `_handle_fromlist` | `<frozen importlib._bootstrap>`          |
|  -28.6% |    -2 |       100.0% |   7 → 5 | `exec_module`      | `<frozen importlib._bootstrap_external>` |

##### `_get_module_details` (`<frozen runpy>`)

| Change | Delta |      % | Samples | Caller                | Location         |
| -----: | ----: | -----: | ------: | --------------------- | ---------------- |
| -28.6% |    -2 | 100.0% |   7 → 5 | `_get_module_details` | `<frozen runpy>` |
| -28.6% |    -2 | 100.0% |   7 → 5 | `_run_module_as_main` | `<frozen runpy>` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

| Change | Delta |      % | Samples | Caller                  | Location                                              |
| -----: | ----: | -----: | ------: | ----------------------- | ----------------------------------------------------- |
| -16.7% |    -2 | 100.0% | 12 → 10 | `_parse_single_version` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |             % | Samples | Caller     | Location                                 |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `get_code` | `<frozen importlib._bootstrap_external>` |

##### `get_code` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |             % | Samples | Caller        | Location                                 |
| ------: | ----: | ------------: | ------: | ------------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `exec_module` | `<frozen importlib._bootstrap_external>` |

##### `convert_class` (`/usr/lib/python3.11/enum.py`)

|  Change | Delta |             % | Samples | Caller     | Location                      |
| ------: | ----: | ------------: | ------: | ---------- | ----------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<module>` | `/usr/lib/python3.11/uuid.py` |

##### `<module>` (`/usr/lib/python3.11/uuid.py`)

|  Change | Delta |             % | Samples | Caller                      | Location                        |
| ------: | ----: | ------------: | ------: | --------------------------- | ------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `_path_stat` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |             % | Samples | Caller               | Location                                 |
| ------: | ----: | ------------: | ------: | -------------------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `_path_is_mode_type` | `<frozen importlib._bootstrap_external>` |

##### `_path_is_mode_type` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |             % | Samples | Caller         | Location                                 |
| ------: | ----: | ------------: | ------: | -------------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `_path_isfile` | `<frozen importlib._bootstrap_external>` |

##### `_path_isfile` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |             % | Samples | Caller      | Location                                 |
| ------: | ----: | ------------: | ------: | ----------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `find_spec` | `<frozen importlib._bootstrap_external>` |

##### `find_spec` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |             % | Samples | Caller       | Location                                 |
| ------: | ----: | ------------: | ------: | ------------ | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `_get_spec`  | `<frozen importlib._bootstrap_external>` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `_find_spec` | `<frozen importlib._bootstrap>`          |

##### `_get_spec` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |             % | Samples | Caller      | Location                                 |
| ------: | ----: | ------------: | ------: | ----------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `find_spec` | `<frozen importlib._bootstrap_external>` |

##### `_find_spec` (`<frozen importlib._bootstrap>`)

|  Change | Delta |             % | Samples | Caller                    | Location                        |
| ------: | ----: | ------------: | ------: | ------------------------- | ------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `getwidth` (`/usr/lib/python3.11/re/_parser.py`)

|  Change | Delta |             % | Samples | Caller       | Location                            |
| ------: | ----: | ------------: | ------: | ------------ | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getwidth`   | `/usr/lib/python3.11/re/_parser.py` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `closegroup` | `/usr/lib/python3.11/re/_parser.py` |

##### `closegroup` (`/usr/lib/python3.11/re/_parser.py`)

|  Change | Delta |             % | Samples | Caller   | Location                            |
| ------: | ----: | ------------: | ------: | -------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `_parse` | `/usr/lib/python3.11/re/_parser.py` |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|  Change | Delta |             % | Samples | Callee                   | Location                                               |
| ------: | ----: | ------------: | ------: | ------------------------ | ------------------------------------------------------ |
|  +10.9% |    +7 | 38.8% → 40.1% | 64 → 71 | `lib2to3_parse`          | `/venv/lib/python3.11/site-packages/black/parsing.py`  |
|     new |    +6 |   0.0% → 3.4% |   0 → 6 | `normalize_fmt_off`      | `/venv/lib/python3.11/site-packages/black/comments.py` |
|   +7.0% |    +5 | 43.0% → 42.9% | 71 → 76 | `visit`                  | `/venv/lib/python3.11/site-packages/black/nodes.py`    |
|  -25.0% |    -3 |   7.3% → 5.1% |  12 → 9 | `detect_target_versions` | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| removed |    -3 |   1.8% → 0.0% |   3 → 0 | `__str__`                | `/venv/lib/python3.11/site-packages/black/lines.py`    |

##### `visit_simple_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|  Change | Delta |              % | Samples | Callee          | Location                                              |
| ------: | ----: | -------------: | ------: | --------------- | ----------------------------------------------------- |
|  +27.5% |   +11 | 97.6% → 100.0% | 40 → 51 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |
| removed |    -1 |    2.4% → 0.0% |   1 → 0 | `is_stub_suite` | `/venv/lib/python3.11/site-packages/black/nodes.py`   |

##### `format_file_contents` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |             % |   Samples | Callee                            | Location                                               |
| -----: | ----: | ------------: | --------: | --------------------------------- | ------------------------------------------------------ |
|  +9.6% |    +7 | 38.4% → 40.0% |   73 → 80 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py` |
|  +2.6% |    +3 | 61.6% → 60.0% | 117 → 120 | `format_str`                      | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `format_file_in_place` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % |   Samples | Callee                 | Location                                               |
| -----: | ----: | -----: | --------: | ---------------------- | ------------------------------------------------------ |
|  +5.3% |   +10 | 100.0% | 190 → 200 | `format_file_contents` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `reformat_one` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % |   Samples | Callee                 | Location                                               |
| -----: | ----: | -----: | --------: | ---------------------- | ------------------------------------------------------ |
|  +5.3% |   +10 | 100.0% | 190 → 200 | `format_file_in_place` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % |   Samples | Callee         | Location                                               |
| -----: | ----: | -----: | --------: | -------------- | ------------------------------------------------------ |
|  +5.3% |   +10 | 100.0% | 190 → 200 | `reformat_one` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`)

| Change | Delta |      % |   Samples | Callee | Location                                               |
| -----: | ----: | -----: | --------: | ------ | ------------------------------------------------------ |
|  +5.3% |   +10 | 100.0% | 190 → 200 | `main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`)

| Change | Delta |      % |   Samples | Callee     | Location                                                 |
| -----: | ----: | -----: | --------: | ---------- | -------------------------------------------------------- |
|  +5.3% |   +10 | 100.0% | 190 → 200 | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py` |
|  +5.3% |   +10 | 100.0% | 190 → 200 | `invoke`   | `/venv/lib/python3.11/site-packages/click/core.py`       |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py`)

| Change | Delta |      % |   Samples | Callee   | Location                                           |
| -----: | ----: | -----: | --------: | -------- | -------------------------------------------------- |
|  +5.3% |   +10 | 100.0% | 190 → 200 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py`)

| Change | Delta |      % |   Samples | Callee | Location                                           |
| -----: | ----: | -----: | --------: | ------ | -------------------------------------------------- |
|  +5.3% |   +10 | 100.0% | 190 → 200 | `main` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % |   Samples | Callee     | Location                                           |
| -----: | ----: | -----: | --------: | ---------- | -------------------------------------------------- |
|  +5.3% |   +10 | 100.0% | 190 → 200 | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`)

| Change | Delta |      % |   Samples | Callee         | Location                                               |
| -----: | ----: | -----: | --------: | -------------- | ------------------------------------------------------ |
|  +5.3% |   +10 | 100.0% | 190 → 200 | `patched_main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `_run_code` (`<frozen runpy>`)

| Change | Delta |      % |   Samples | Callee     | Location                                               |
| -----: | ----: | -----: | --------: | ---------- | ------------------------------------------------------ |
|  +5.3% |   +10 | 100.0% | 190 → 200 | `<module>` | `/venv/lib/python3.11/site-packages/black/__main__.py` |

##### `_run_module_as_main` (`<frozen runpy>`)

| Change | Delta |             % |   Samples | Callee                | Location         |
| -----: | ----: | ------------: | --------: | --------------------- | ---------------- |
|  +5.3% |   +10 | 96.4% → 97.6% | 190 → 200 | `_run_code`           | `<frozen runpy>` |
| -28.6% |    -2 |   3.6% → 2.4% |     7 → 5 | `_get_module_details` | `<frozen runpy>` |

##### `check_stability_and_equivalence` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |             % | Samples | Callee          | Location                                               |
| -----: | ----: | ------------: | ------: | --------------- | ------------------------------------------------------ |
| +14.0% |    +7 | 68.5% → 71.3% | 50 → 57 | `assert_stable` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

| Change | Delta |             % | Samples | Callee     | Location                                                      |
| -----: | ----: | ------------: | ------: | ---------- | ------------------------------------------------------------- |
| +10.4% |    +5 | 75.0% → 74.6% | 48 → 53 | `addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`  |
|  -7.1% |    -1 | 21.9% → 18.3% | 14 → 13 | `__next__` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `parse_string` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

| Change | Delta |      % | Samples | Callee         | Location                                                      |
| -----: | ----: | -----: | ------: | -------------- | ------------------------------------------------------------- |
| +10.9% |    +7 | 100.0% | 64 → 71 | `parse_tokens` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

| Change | Delta |      % | Samples | Callee         | Location                                                      |
| -----: | ----: | -----: | ------: | -------------- | ------------------------------------------------------------- |
| +10.9% |    +7 | 100.0% | 64 → 71 | `parse_string` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `assert_stable` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |              % | Samples | Callee             | Location                                               |
| -----: | ----: | -------------: | ------: | ------------------ | ------------------------------------------------------ |
| +18.8% |    +9 | 96.0% → 100.0% | 48 → 57 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `append` (`/venv/lib/python3.11/site-packages/black/lines.py`)

| Change | Delta |             % | Samples | Callee                     | Location                                               |
| -----: | ----: | ------------: | ------: | -------------------------- | ------------------------------------------------------ |
| +30.8% |    +4 | 50.0% → 51.5% | 13 → 17 | `mark`                     | `/venv/lib/python3.11/site-packages/black/brackets.py` |
|    new |    +2 |   0.0% → 6.1% |   0 → 2 | `is_complex_subscript`     | `/venv/lib/python3.11/site-packages/black/lines.py`    |
|    new |    +1 |   0.0% → 3.0% |   0 → 1 | `has_magic_trailing_comma` | `/venv/lib/python3.11/site-packages/black/lines.py`    |
|    new |    +1 |   0.0% → 3.0% |   0 → 1 | `append_comment`           | `/venv/lib/python3.11/site-packages/black/lines.py`    |

##### `run_transformer` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|  Change | Delta |             % | Samples | Callee           | Location                                              |
| ------: | ----: | ------------: | ------: | ---------------- | ----------------------------------------------------- |
| +900.0% |    +9 | 25.0% → 90.9% |  1 → 10 | `transform_line` | `/venv/lib/python3.11/site-packages/black/linegen.py` |
| +100.0% |    +1 | 25.0% → 18.2% |   1 → 2 | `split_wrapper`  | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  -50.0% |    -1 |  50.0% → 9.1% |   2 → 1 | `hug_power_op`   | `/venv/lib/python3.11/site-packages/black/trans.py`   |

##### `convert` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

| Change | Delta |             % | Samples | Callee     | Location                                                |
| -----: | ----: | ------------: | ------: | ---------- | ------------------------------------------------------- |
| +55.6% |    +5 | 64.3% → 66.7% |  9 → 14 | `__new__`  | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |
| +50.0% |    +1 |         14.3% |   2 → 3 | `__init__` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `<module>` (`/usr/lib/python3.11/pathlib.py`)

| Change | Delta |             % | Samples | Callee    | Location       |
| -----: | ----: | ------------: | ------: | --------- | -------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `__new__` | `<frozen abc>` |

##### `_expand_lang` (`/usr/lib/python3.11/gettext.py`)

| Change | Delta |             % | Samples | Callee           | Location                        |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `find` (`/usr/lib/python3.11/gettext.py`)

| Change | Delta |             % | Samples | Callee         | Location                         |
| -----: | ----: | ------------: | ------: | -------------- | -------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_expand_lang` | `/usr/lib/python3.11/gettext.py` |

##### `translation` (`/usr/lib/python3.11/gettext.py`)

| Change | Delta |             % | Samples | Callee | Location                         |
| -----: | ----: | ------------: | ------: | ------ | -------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `find` | `/usr/lib/python3.11/gettext.py` |

##### `dgettext` (`/usr/lib/python3.11/gettext.py`)

| Change | Delta |             % | Samples | Callee        | Location                         |
| -----: | ----: | ------------: | ------: | ------------- | -------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `translation` | `/usr/lib/python3.11/gettext.py` |

##### `gettext` (`/usr/lib/python3.11/gettext.py`)

| Change | Delta |             % | Samples | Callee     | Location                         |
| -----: | ----: | ------------: | ------: | ---------- | -------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `dgettext` | `/usr/lib/python3.11/gettext.py` |

##### `_process_class` (`/usr/lib/python3.11/dataclasses.py`)

| Change | Delta |             % | Samples | Callee    | Location                         |
| -----: | ----: | ------------: | ------: | --------- | -------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `__str__` | `/usr/lib/python3.11/inspect.py` |

##### `wrap` (`/usr/lib/python3.11/dataclasses.py`)

| Change | Delta |             % | Samples | Callee           | Location                             |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_process_class` | `/usr/lib/python3.11/dataclasses.py` |

##### `dataclass` (`/usr/lib/python3.11/dataclasses.py`)

| Change | Delta |             % | Samples | Callee | Location                             |
| -----: | ----: | ------------: | ------: | ------ | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `wrap` | `/usr/lib/python3.11/dataclasses.py` |

##### `TypeGuard` (`/usr/lib/python3.11/typing.py`)

| Change | Delta |             % | Samples | Callee     | Location                        |
| -----: | ----: | ------------: | ------: | ---------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `__init__` | `/usr/lib/python3.11/typing.py` |

##### `__getitem__` (`/usr/lib/python3.11/typing.py`)

| Change | Delta |             % | Samples | Callee      | Location                        |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `TypeGuard` | `/usr/lib/python3.11/typing.py` |

##### `inner` (`/usr/lib/python3.11/typing.py`)

| Change | Delta |             % | Samples | Callee        | Location                        |
| -----: | ----: | ------------: | ------: | ------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `__getitem__` | `/usr/lib/python3.11/typing.py` |

##### `__init__` (`<string>`)

| Change | Delta |            % | Samples | Callee     | Location   |
| -----: | ----: | -----------: | ------: | ---------- | ---------- |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `__init__` | `<string>` |

##### `visit_power` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |              % | Samples | Callee          | Location                                              |
| -----: | ----: | -------------: | ------: | --------------- | ----------------------------------------------------- |
| -23.5% |    -8 | 100.0% → 96.3% | 34 → 26 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `generate_comments` (`/venv/lib/python3.11/site-packages/black/comments.py`)

| Change | Delta |             % | Samples | Callee                      | Location                                               |
| -----: | ----: | ------------: | ------: | --------------------------- | ------------------------------------------------------ |
| -33.3% |    -3 | 60.0% → 66.7% |   9 → 6 | `normalize_trailing_prefix` | `/venv/lib/python3.11/site-packages/black/comments.py` |

##### `<module>` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|  Change | Delta |            % | Samples | Callee             | Location                                                |
| ------: | ----: | -----------: | ------: | ------------------ | ------------------------------------------------------- |
| removed |    -3 | 60.0% → 0.0% |   3 → 0 | `initialize`       | `/venv/lib/python3.11/site-packages/blib2to3/pygram.py` |
| removed |    -2 | 40.0% → 0.0% |   2 → 0 | `_handle_fromlist` | `<frozen importlib._bootstrap>`                         |

##### `<module>` (`/venv/lib/python3.11/site-packages/black/comments.py`)

|  Change | Delta |             % | Samples | Callee           | Location                        |
| ------: | ----: | ------------: | ------: | ---------------- | ------------------------------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `changed` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|  Change | Delta |            % | Samples | Callee    | Location                                                |
| ------: | ----: | -----------: | ------: | --------- | ------------------------------------------------------- |
| removed |    -5 | 83.3% → 0.0% |   5 → 0 | `changed` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `prefix` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

| Change | Delta |             % | Samples | Callee    | Location                                                |
| -----: | ----: | ------------: | ------: | --------- | ------------------------------------------------------- |
| -83.3% |    -5 | 75.0% → 25.0% |   6 → 1 | `changed` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `__str__` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |            % | Samples | Callee     | Location                                                |
| ------: | ----: | -----------: | ------: | ---------- | ------------------------------------------------------- |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `__str__`  | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `__bool__` | `/venv/lib/python3.11/site-packages/black/lines.py`     |

##### `_parse_single_version` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

| Change | Delta |              % | Samples | Callee  | Location                     |
| -----: | ----: | -------------: | ------: | ------- | ---------------------------- |
| -16.7% |    -2 | 92.3% → 100.0% | 12 → 10 | `parse` | `/usr/lib/python3.11/ast.py` |

##### `parse_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

| Change | Delta |      % | Samples | Callee                  | Location                                              |
| -----: | ----: | -----: | ------: | ----------------------- | ----------------------------------------------------- |
| -23.1% |    -3 | 100.0% | 13 → 10 | `_parse_single_version` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `normalize_trailing_prefix` (`/venv/lib/python3.11/site-packages/black/comments.py`)

| Change | Delta |             % | Samples | Callee   | Location                                                |
| -----: | ----: | ------------: | ------: | -------- | ------------------------------------------------------- |
| -50.0% |    -2 | 44.4% → 33.3% |   4 → 2 | `prefix` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>`)

|  Change | Delta |             % | Samples | Callee                      | Location                        |
| ------: | ----: | ------------: | ------: | --------------------------- | ------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `visit_DEDENT` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|  Change | Delta |            % | Samples | Callee          | Location                                              |
| ------: | ----: | -----------: | ------: | --------------- | ----------------------------------------------------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `line`          | `/venv/lib/python3.11/site-packages/black/linegen.py` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `parse` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/pgen.py`)

|  Change | Delta |            % | Samples | Callee     | Location                                                    |
| ------: | ----: | -----------: | ------: | ---------- | ----------------------------------------------------------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `make_dfa` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/pgen.py` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `expect`   | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/pgen.py` |

##### `__init__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/pgen.py`)

|  Change | Delta |             % | Samples | Callee  | Location                                                    |
| ------: | ----: | ------------: | ------: | ------- | ----------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `parse` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/pgen.py` |

##### `generate_grammar` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/pgen.py`)

|  Change | Delta |             % | Samples | Callee     | Location                                                    |
| ------: | ----: | ------------: | ------: | ---------- | ----------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `__init__` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/pgen.py` |

##### `load_grammar` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|  Change | Delta |             % | Samples | Callee             | Location                                                    |
| ------: | ----: | ------------: | ------: | ------------------ | ----------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `generate_grammar` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/pgen.py` |

##### `load_packaged_grammar` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|  Change | Delta |             % | Samples | Callee         | Location                                                      |
| ------: | ----: | ------------: | ------: | -------------- | ------------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `load_grammar` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `initialize` (`/venv/lib/python3.11/site-packages/blib2to3/pygram.py`)

|  Change | Delta |             % | Samples | Callee                  | Location                                                      |
| ------: | ----: | ------------: | ------: | ----------------------- | ------------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `load_packaged_grammar` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|  Change | Delta |           % | Samples | Callee      | Location                                               |
| ------: | ----: | ----------: | ------: | ----------- | ------------------------------------------------------ |
| removed |    -1 | 8.3% → 0.0% |   1 → 0 | `<genexpr>` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `detect_target_versions` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % | Samples | Callee              | Location                                               |
| -----: | ----: | -----: | ------: | ------------------- | ------------------------------------------------------ |
| -25.0% |    -3 | 100.0% |  12 → 9 | `get_features_used` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `exec_module` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |            % | Samples | Callee                      | Location                                 |
| ------: | ----: | -----------: | ------: | --------------------------- | ---------------------------------------- |
|  -28.6% |    -2 |       100.0% |   7 → 5 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`          |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `get_code`                  | `<frozen importlib._bootstrap_external>` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

| Change | Delta |      % | Samples | Callee        | Location                                 |
| -----: | ----: | -----: | ------: | ------------- | ---------------------------------------- |
| -28.6% |    -2 | 100.0% |   7 → 5 | `exec_module` | `<frozen importlib._bootstrap_external>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|  Change | Delta |            % | Samples | Callee           | Location                        |
| ------: | ----: | -----------: | ------: | ---------------- | ------------------------------- |
|  -28.6% |    -2 |       100.0% |   7 → 5 | `_load_unlocked` | `<frozen importlib._bootstrap>` |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `_find_spec`     | `<frozen importlib._bootstrap>` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

| Change | Delta |      % | Samples | Callee                    | Location                        |
| -----: | ----: | -----: | ------: | ------------------------- | ------------------------------- |
| -28.6% |    -2 | 100.0% |   7 → 5 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|  Change | Delta |            % | Samples | Callee           | Location                                                      |
| ------: | ----: | -----------: | ------: | ---------------- | ------------------------------------------------------------- |
| removed |    -5 | 71.4% → 0.0% |   5 → 0 | `<module>`       | `/venv/lib/python3.11/site-packages/black/nodes.py`           |
| removed |    -5 | 71.4% → 0.0% |   5 → 0 | `<module>`       | `/venv/lib/python3.11/site-packages/black/comments.py`        |
| removed |    -3 | 42.9% → 0.0% |   3 → 0 | `_find_and_load` | `<frozen importlib._bootstrap>`                               |
| removed |    -2 | 28.6% → 0.0% |   2 → 0 | `<module>`       | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
| removed |    -2 | 28.6% → 0.0% |   2 → 0 | `<module>`       | `/venv/lib/python3.11/site-packages/blib2to3/pygram.py`       |

##### `_get_module_details` (`<frozen runpy>`)

| Change | Delta |      % | Samples | Callee                | Location                        |
| -----: | ----: | -----: | ------: | --------------------- | ------------------------------- |
| -28.6% |    -2 | 100.0% |   7 → 5 | `_find_and_load`      | `<frozen importlib._bootstrap>` |
| -28.6% |    -2 | 100.0% |   7 → 5 | `_get_module_details` | `<frozen runpy>`                |

##### `get_code` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |             % | Samples | Callee              | Location                                 |
| ------: | ----: | ------------: | ------: | ------------------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `_compile_bytecode` | `<frozen importlib._bootstrap_external>` |

##### `<module>` (`/usr/lib/python3.11/uuid.py`)

|  Change | Delta |             % | Samples | Callee          | Location                      |
| ------: | ----: | ------------: | ------: | --------------- | ----------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `convert_class` | `/usr/lib/python3.11/enum.py` |

##### `_path_is_mode_type` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |             % | Samples | Callee       | Location                                 |
| ------: | ----: | ------------: | ------: | ------------ | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `_path_stat` | `<frozen importlib._bootstrap_external>` |

##### `_path_isfile` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |             % | Samples | Callee               | Location                                 |
| ------: | ----: | ------------: | ------: | -------------------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `_path_is_mode_type` | `<frozen importlib._bootstrap_external>` |

##### `find_spec` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |             % | Samples | Callee         | Location                                 |
| ------: | ----: | ------------: | ------: | -------------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `_path_isfile` | `<frozen importlib._bootstrap_external>` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `_get_spec`    | `<frozen importlib._bootstrap_external>` |

##### `_get_spec` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |             % | Samples | Callee      | Location                                 |
| ------: | ----: | ------------: | ------: | ----------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `find_spec` | `<frozen importlib._bootstrap_external>` |

##### `_find_spec` (`<frozen importlib._bootstrap>`)

|  Change | Delta |             % | Samples | Callee      | Location                                 |
| ------: | ----: | ------------: | ------: | ----------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `find_spec` | `<frozen importlib._bootstrap_external>` |

##### `getwidth` (`/usr/lib/python3.11/re/_parser.py`)

|  Change | Delta |             % | Samples | Callee     | Location                            |
| ------: | ----: | ------------: | ------: | ---------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getwidth` | `/usr/lib/python3.11/re/_parser.py` |

##### `closegroup` (`/usr/lib/python3.11/re/_parser.py`)

|  Change | Delta |             % | Samples | Callee     | Location                            |
| ------: | ----: | ------------: | ------: | ---------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getwidth` | `/usr/lib/python3.11/re/_parser.py` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

Common call stack: `_run_module_as_main` (`<frozen runpy>`)

|  Change | Delta |           % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------: | ----: | ----------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +600.0% |    +6 | 0.5% → 3.2% |   1 → 7 | `push` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  +75.0% |    +6 | 3.9% → 6.5% |  8 → 14 | `__new__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `convert` ← `shift` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| +400.0% |    +4 | 0.5% → 2.3% |   1 → 5 | `update_sibling_maps` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `prev_sibling` ← `whitespace` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `append` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`) |
|     new |    +3 | 0.0% → 1.4% |   0 → 3 | `mark` (`/venv/lib/python3.11/site-packages/black/brackets.py`) ← `append` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|     new |    +3 | 0.0% → 1.4% |   0 → 3 | `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|     new |    +3 | 0.0% → 1.4% |   0 → 3 | `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`) ← `mark` ← `append` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  +66.7% |    +2 | 1.5% → 2.3% |   3 → 5 | `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`) ← `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_tokens` ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| +200.0% |    +2 | 0.5% → 1.4% |   1 → 3 | `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `assert_equivalent` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|     new |    +2 | 0.0% → 0.9% |   0 → 2 | `__contains__` (`/venv/lib/python3.11/site-packages/black/mode.py`) ← `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `run_transformer` ← `transform_line` ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|     new |    +2 | 0.0% → 0.9% |   0 → 2 | `visit_suite` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|     new |    +2 | 0.0% → 0.9% |   0 → 2 | `is_fstring_start` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`) ← `generate_tokens` ← `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_tokens` ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|     new |    +2 | 0.0% → 0.9% |   0 → 2 | `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|     new |    +2 | 0.0% → 0.9% |   0 → 2 | `addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|     new |    +2 | 0.0% → 0.9% |   0 → 2 | `__new__` (`<frozen abc>`) ← `<module>` (`/usr/lib/python3.11/pathlib.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `<module>` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `_get_module_details` (`<frozen runpy>`) ← `_get_module_details`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|     new |    +2 | 0.0% → 0.9% |   0 → 2 | `convert` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|     new |    +2 | 0.0% → 0.9% |   0 → 2 | `convert_one_fmt_off_pair` (`/venv/lib/python3.11/site-packages/black/comments.py`) ← `normalize_fmt_off` ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  +50.0% |    +1 | 1.0% → 1.4% |   2 → 3 | `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `assert_equivalent` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|     new |    +1 | 0.0% → 0.5% |   0 → 1 | `leaves` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `leaves` ← `leaves` ← `leaves` ← `leaves` ← `leaves` ← `leaves` ← `leaves` ← `leaves` ← `leaves` ← `leaves` ← `convert_one_fmt_off_pair` (`/venv/lib/python3.11/site-packages/black/comments.py`) ← `normalize_fmt_off` ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|     new |    +1 | 0.0% → 0.5% |   0 → 1 | `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|     new |    +1 | 0.0% → 0.5% |   0 → 1 | `has_magic_trailing_comma` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `append` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_STRING` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |

### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

Common call stack: `format_file_contents` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_as_main`

|  Change | Delta |           % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------: | ----: | ----------: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -42.1% |    -8 | 9.2% → 5.1% | 19 → 11 | `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| removed |    -6 | 2.9% → 0.0% |   6 → 0 | `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  -60.0% |    -3 | 2.4% → 0.9% |   5 → 2 | `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  -50.0% |    -3 | 2.9% → 1.4% |   6 → 3 | `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| removed |    -3 | 1.5% → 0.0% |   3 → 0 | `_hugging_power_ops_line_to_string` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `transform_line` ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| removed |    -3 | 1.5% → 0.0% |   3 → 0 | `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`) ← `mark` ← `append` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` |
| removed |    -3 | 1.5% → 0.0% |   3 → 0 | `generate_comments` (`/venv/lib/python3.11/site-packages/black/comments.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| removed |    -3 | 1.5% → 0.0% |   3 → 0 | `update_sibling_maps` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `prev_sibling` ← `whitespace` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `append` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| removed |    -2 | 1.0% → 0.0% |   2 → 0 | `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| removed |    -2 | 1.0% → 0.0% |   2 → 0 | `line` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_DEDENT` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                            |
|  -66.7% |    -2 | 1.5% → 0.5% |   3 → 1 | `convert` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `shift` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  -28.6% |    -2 | 3.4% → 2.3% |   7 → 5 | `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`) ← `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_tokens` ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| removed |    -2 | 1.0% → 0.0% |   2 → 0 | `changed` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `changed` ← `prefix` ← `normalize_trailing_prefix` (`/venv/lib/python3.11/site-packages/black/comments.py`) ← `generate_comments` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| removed |    -2 | 1.0% → 0.0% |   2 → 0 | `is_vararg` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`) ← `mark` ← `append` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  -16.7% |    -2 | 5.8% → 4.6% | 12 → 10 | `parse` (`/usr/lib/python3.11/ast.py`) ← `_parse_single_version` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `parse_ast` ← `assert_equivalent` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| removed |    -2 | 1.0% → 0.0% |   2 → 0 | `__bool__` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `line` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| removed |    -2 | 1.0% → 0.0% |   2 → 0 | `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_tokens` ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| removed |    -2 | 1.0% → 0.0% |   2 → 0 | `__str__` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| removed |    -2 | 1.0% → 0.0% |   2 → 0 | `append` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                   |
| removed |    -2 | 1.0% → 0.0% |   2 → 0 | `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `assert_equivalent` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
