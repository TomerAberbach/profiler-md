# Sampling profile diff

Collected 243 → 231 samples (-12 samples, -4.9%).

| Category         | Change | Delta |             % |   Samples |
| ---------------- | -----: | ----: | ------------: | --------: |
| Third-party      |  -1.4% |    -3 | 86.4% → 89.6% | 210 → 207 |
| Standard library | +20.0% |    +3 |   6.2% → 7.8% |   15 → 18 |
| Unknown          | -54.5% |    -6 |   4.5% → 2.2% |    11 → 5 |
| Ours             | -85.7% |    -6 |   2.9% → 0.4% |     7 → 1 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
├── 232 → 226 samples (95.5% → 97.8%) _run_module_as_main at <frozen runpy>
│   ├── … 232 → 222 samples (95.5% → 96.1%) format_file_contents at /venv/lib/python3.11/site-packages/black/__init__.py
│   │   ├── 141 → 147 samples (58.0% → 63.6%) format_str
│   │   │   └── 141 → 147 samples (58.0% → 63.6%, self 0.0% → 0.9%) _format_str_once
│   │   │       ├── … 58 → 62 samples (23.9% → 26.8%, self 2.5% → 0.9%) parse_tokens at /venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py
│   │   │       │   ├── 38 → 45 samples (15.6% → 19.5%) addtoken at /venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py
│   │   │       │   │   ├── 36 → 45 samples (14.8% → 19.5%, self 7.0% → 6.1%, self 9.1% globally) _addtoken
│   │   │       │   │   │   ├── 3 → 19 samples (1.2% → 8.2%) push
│   │   │       │   │   │   └── 16 → 12 samples (6.6% → 5.2%) 2 more callees, led by (4.5% → 2.6%) pop
│   │   │       │   │   └── 2 → 0 samples (0.8% → 0.0%) classify
│   │   │       │   └── 13 → 14 samples (5.3% → 6.1%, self 0.0% → 0.9%) __next__
│   │   │       │       └── 13 → 12 samples (5.3% → 5.2%, self 1.6% → 4.8%) generate_tokens at /venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py
│   │   │       │           └── 9 → 1 sample (3.7% → 0.4%) is_fstring_start
│   │   │       │               └── 9 → 1 sample (3.7% → 0.4%) <genexpr>
│   │   │       ├── 53 → 44 samples (21.8% → 19.0%, self 2.9% → 0.4%, self 3.7% → 1.7% globally) visit at /venv/lib/python3.11/site-packages/black/nodes.py
│   │   │       │   └── 46 → 43 samples (18.9% → 18.6%) 6 more callees, led by (12.3% → 13.4%) visit_default at /venv/lib/python3.11/site-packages/black/linegen.py
│   │   │       ├── 6 → 10 samples (2.5% → 4.3%) detect_target_versions
│   │   │       │   └── 6 → 10 samples (2.5% → 4.3%, self 1.6% → 3.9%) get_features_used
│   │   │       │       └── 2 → 1 sample (0.8% → 0.4%, self 2.5% → 0.9% globally) pre_order at /venv/lib/python3.11/site-packages/blib2to3/pytree.py
│   │   │       ├── 7 → 4 samples (2.9% → 1.7%) maybe_empty_lines at /venv/lib/python3.11/site-packages/black/lines.py
│   │   │       │   ├── 4 samples (1.6% → 1.7%) _maybe_empty_lines …
│   │   │       │   └── 3 → 0 samples (1.2% → 0.0%, self 2.9% → 0.4% globally) __init__ at <string>
│   │   │       └── 17 → 25 samples (7.0% → 10.8%) 4 more callees, led by (4.9% → 9.1%) transform_line at /venv/lib/python3.11/site-packages/black/linegen.py
│   │   └── 91 → 75 samples (37.4% → 32.5%) check_stability_and_equivalence
│   │       ├── 67 → 51 samples (27.6% → 22.1%) assert_stable
│   │       │   └── 66 → 51 samples (27.2% → 22.1%) _format_str_once
│   │       │       ├── … 22 → 24 samples (9.1% → 10.4%) parse_tokens at /venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py
│   │       │       │   ├── 8 → 11 samples (3.3% → 4.8%) __next__
│   │       │       │   │   └── 8 → 11 samples (3.3% → 4.8%, self 2.9% → 4.8%, self 4.5% → 9.5% globally) generate_tokens at /venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py
│   │       │       │   └── 13 → 12 samples (5.3% → 5.2%) 2 more callees, led by (4.9% → 5.2%) addtoken at /venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py
│   │       │       ├── 27 → 19 samples (11.1% → 8.2%, self 0.8% → 1.3%) visit at /venv/lib/python3.11/site-packages/black/nodes.py
│   │       │       │   ├── … 21 → 12 samples (8.6% → 5.2%, self 2.1% → 0.4%, self 2.9% → 3.9% globally) visit_default at /venv/lib/python3.11/site-packages/black/linegen.py
│   │       │       │   │   ├── 6 → 2 samples (2.5% → 0.9%, self 1.2% → 0.0%, self 3.3% → 0.4% globally) generate_comments at /venv/lib/python3.11/site-packages/black/comments.py
│   │       │       │   │   │   └── 3 → 2 samples (1.2% → 0.9%, self 1.2% → 0.4%) normalize_trailing_prefix
│   │       │       │   │   └── 10 → 9 samples (4.1% → 3.9%) 3 more callees, led by (3.3% → 3.5%) append at /venv/lib/python3.11/site-packages/black/lines.py
│   │       │       │   └── 4 samples (1.6% → 1.7%) 3 more callees, led by (0.4% → 1.3%) visit_stmt at /venv/lib/python3.11/site-packages/black/linegen.py
│   │       │       └── 17 → 8 samples (7.0% → 3.5%) 5 more callees, led by (2.5% → 0.9%) transform_line at /venv/lib/python3.11/site-packages/black/linegen.py
│   │       └── 24 samples (9.9% → 10.4%) assert_equivalent …
│   └── 0 → 4 samples (0.0% → 1.7%) _get_module_details …
└── 11 → 5 samples (4.5% → 2.2%) (no call stack)
```

## Hottest functions

### Self samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

##### Third-party

|  Change | Delta |           % | Samples | Function                                           | Location                                                        |
| ------: | ----: | ----------: | ------: | -------------------------------------------------- | --------------------------------------------------------------- |
| +375.0% |   +15 | 1.6% → 8.2% |  4 → 19 | `push`                                             | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
| +100.0% |   +11 | 4.5% → 9.5% | 11 → 22 | `generate_tokens`                                  | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |
| +150.0% |    +6 | 1.6% → 4.3% |  4 → 10 | `get_features_used`                                | `/venv/lib/python3.11/site-packages/black/__init__.py`          |
| +120.0% |    +6 | 2.1% → 4.8% |  5 → 11 | `is_split_before_delimiter`                        | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
| +100.0% |    +3 | 1.2% → 2.6% |   3 → 6 | `changed`                                          | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| +300.0% |    +3 | 0.4% → 1.7% |   1 → 4 | `contains_implicit_multiline_string_with_comments` | `/venv/lib/python3.11/site-packages/black/lines.py`             |
|  +28.6% |    +2 | 2.9% → 3.9% |   7 → 9 | `visit_default`                                    | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
|     new |    +2 | 0.0% → 0.9% |   0 → 2 | `_format_str_once`                                 | `/venv/lib/python3.11/site-packages/black/__init__.py`          |
| +200.0% |    +2 | 0.4% → 1.3% |   1 → 3 | `convert_one_fmt_off_pair`                         | `/venv/lib/python3.11/site-packages/black/comments.py`          |
|  +33.3% |    +2 | 2.5% → 3.5% |   6 → 8 | `mark`                                             | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
| +200.0% |    +2 | 0.4% → 1.3% |   1 → 3 | `run_transformer`                                  | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
|     new |    +2 | 0.0% → 0.9% |   0 → 2 | `__next__`                                         | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`   |
| +100.0% |    +2 | 0.8% → 1.7% |   2 → 4 | `_stringify_ast_with_new_parent`                   | `/venv/lib/python3.11/site-packages/black/parsing.py`           |
| +200.0% |    +2 | 0.4% → 1.3% |   1 → 3 | `prefix`                                           | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|     new |    +2 | 0.0% → 0.9% |   0 → 2 | `type_repr`                                        | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|     new |    +2 | 0.0% → 0.9% |   0 → 2 | `normalize_numeric_literal`                        | `/venv/lib/python3.11/site-packages/black/numerics.py`          |
| +100.0% |    +1 | 0.4% → 0.9% |   1 → 2 | `remove`                                           | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| +100.0% |    +1 | 0.4% → 0.9% |   1 → 2 | `wrap_in_parentheses`                              | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
|  +50.0% |    +1 | 0.8% → 1.3% |   2 → 3 | `transform_line`                                   | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
|  +33.3% |    +1 | 1.2% → 1.7% |   3 → 4 | `__init__`                                         | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |

##### Standard library

| Change | Delta |           % | Samples | Function            | Location                                      |
| -----: | ----: | ----------: | ------: | ------------------- | --------------------------------------------- |
|    new |    +1 | 0.0% → 0.4% |   0 → 1 | `_compile_bytecode` | `<frozen importlib._bootstrap_external>`      |
|    new |    +1 | 0.0% → 0.4% |   0 → 1 | `namedtuple`        | `/usr/lib/python3.11/collections/__init__.py` |
|    new |    +1 | 0.0% → 0.4% |   0 → 1 | `_compile`          | `/usr/lib/python3.11/re/__init__.py`          |
|    new |    +1 | 0.0% → 0.4% |   0 → 1 | `_compile_charset`  | `/usr/lib/python3.11/re/_compiler.py`         |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % | Samples | Function                                 | Location                                                        |
| ------: | ----: | ----------: | ------: | ---------------------------------------- | --------------------------------------------------------------- |
|  -88.9% |    -8 | 3.7% → 0.4% |   9 → 1 | `<genexpr>`                              | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |
|  -87.5% |    -7 | 3.3% → 0.4% |   8 → 1 | `generate_comments`                      | `/venv/lib/python3.11/site-packages/black/comments.py`          |
|  -85.7% |    -6 | 2.9% → 0.4% |   7 → 1 | `__init__`                               | `<string>`                                                      |
|  -54.5% |    -6 | 4.5% → 2.2% |  11 → 5 | `(no call stack)`                        | `<unknown>`                                                     |
|  -55.6% |    -5 | 3.7% → 1.7% |   9 → 4 | `visit`                                  | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
| removed |    -4 | 1.6% → 0.0% |   4 → 0 | `visit_default`                          | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
| removed |    -4 | 1.6% → 0.0% |   4 → 0 | `maybe_decrement_after_lambda_arguments` | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
|  -57.1% |    -4 | 2.9% → 1.3% |   7 → 3 | `parse_tokens`                           | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`   |
|  -66.7% |    -4 | 2.5% → 0.9% |   6 → 2 | `pre_order`                              | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|  -44.4% |    -4 | 3.7% → 2.2% |   9 → 5 | `convert`                                | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|  -75.0% |    -3 | 1.6% → 0.4% |   4 → 1 | `normalize_invisible_parens`             | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
| removed |    -3 | 1.2% → 0.0% |   3 → 0 | `shift`                                  | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
|  -50.0% |    -2 | 1.6% → 0.9% |   4 → 2 | `append`                                 | `/venv/lib/python3.11/site-packages/black/lines.py`             |
|  -66.7% |    -2 | 1.2% → 0.4% |   3 → 1 | `whitespace`                             | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
|  -22.2% |    -2 | 3.7% → 3.0% |   9 → 7 | `_stringify_ast`                         | `/venv/lib/python3.11/site-packages/black/parsing.py`           |
| removed |    -2 | 0.8% → 0.0% |   2 → 0 | `get_open_lsqb`                          | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
| removed |    -1 | 0.4% → 0.0% |   1 → 0 | `assert_stable`                          | `/venv/lib/python3.11/site-packages/black/__init__.py`          |
|  -14.3% |    -1 | 2.9% → 2.6% |   7 → 6 | `__str__`                                | `/venv/lib/python3.11/site-packages/black/lines.py`             |
| removed |    -1 | 0.4% → 0.0% |   1 → 0 | `_rhs`                                   | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
| removed |    -1 | 0.4% → 0.0% |   1 → 0 | `<genexpr>`                              | `/venv/lib/python3.11/site-packages/black/brackets.py`          |

##### Third-party

|  Change | Delta |           % | Samples | Function                                 | Location                                                        |
| ------: | ----: | ----------: | ------: | ---------------------------------------- | --------------------------------------------------------------- |
|  -88.9% |    -8 | 3.7% → 0.4% |   9 → 1 | `<genexpr>`                              | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |
|  -87.5% |    -7 | 3.3% → 0.4% |   8 → 1 | `generate_comments`                      | `/venv/lib/python3.11/site-packages/black/comments.py`          |
|  -55.6% |    -5 | 3.7% → 1.7% |   9 → 4 | `visit`                                  | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
| removed |    -4 | 1.6% → 0.0% |   4 → 0 | `visit_default`                          | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
| removed |    -4 | 1.6% → 0.0% |   4 → 0 | `maybe_decrement_after_lambda_arguments` | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
|  -57.1% |    -4 | 2.9% → 1.3% |   7 → 3 | `parse_tokens`                           | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`   |
|  -66.7% |    -4 | 2.5% → 0.9% |   6 → 2 | `pre_order`                              | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|  -44.4% |    -4 | 3.7% → 2.2% |   9 → 5 | `convert`                                | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|  -75.0% |    -3 | 1.6% → 0.4% |   4 → 1 | `normalize_invisible_parens`             | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
| removed |    -3 | 1.2% → 0.0% |   3 → 0 | `shift`                                  | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
|  -50.0% |    -2 | 1.6% → 0.9% |   4 → 2 | `append`                                 | `/venv/lib/python3.11/site-packages/black/lines.py`             |
|  -66.7% |    -2 | 1.2% → 0.4% |   3 → 1 | `whitespace`                             | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
|  -22.2% |    -2 | 3.7% → 3.0% |   9 → 7 | `_stringify_ast`                         | `/venv/lib/python3.11/site-packages/black/parsing.py`           |
| removed |    -2 | 0.8% → 0.0% |   2 → 0 | `get_open_lsqb`                          | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
| removed |    -1 | 0.4% → 0.0% |   1 → 0 | `assert_stable`                          | `/venv/lib/python3.11/site-packages/black/__init__.py`          |
|  -14.3% |    -1 | 2.9% → 2.6% |   7 → 6 | `__str__`                                | `/venv/lib/python3.11/site-packages/black/lines.py`             |
| removed |    -1 | 0.4% → 0.0% |   1 → 0 | `_rhs`                                   | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
| removed |    -1 | 0.4% → 0.0% |   1 → 0 | `<genexpr>`                              | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
|   -4.5% |    -1 |        9.1% | 22 → 21 | `_addtoken`                              | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
| removed |    -1 | 0.4% → 0.0% |   1 → 0 | `addtoken`                               | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |

##### Standard library

|  Change | Delta |           % | Samples | Function       | Location                                  |
| ------: | ----: | ----------: | ------: | -------------- | ----------------------------------------- |
| removed |    -1 | 0.4% → 0.0% |   1 → 0 | `isEnabledFor` | `/usr/lib/python3.11/logging/__init__.py` |

##### Unknown

| Change | Delta |           % | Samples | Function          | Location    |
| -----: | ----: | ----------: | ------: | ----------------- | ----------- |
| -54.5% |    -6 | 4.5% → 2.2% |  11 → 5 | `(no call stack)` | `<unknown>` |

##### Ours

| Change | Delta |           % | Samples | Function   | Location   |
| -----: | ----: | ----------: | ------: | ---------- | ---------- |
| -85.7% |    -6 | 2.9% → 0.4% |   7 → 1 | `__init__` | `<string>` |

#### Lines

Lines with the largest change in contribution to each function's self samples.

##### `push` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|  Change | Delta |      % | Samples | Location                                                               |
| ------: | ----: | -----: | ------: | ---------------------------------------------------------------------- |
| +375.0% |   +15 | 100.0% |  4 → 19 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:386 → 374` |

##### `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

|  Change | Delta |             % | Samples | Location                                                            |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------- |
|     new |   +22 | 0.0% → 100.0% |  0 → 22 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:554` |
| removed |   -11 | 100.0% → 0.0% |  11 → 0 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:565` |

##### `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|  Change | Delta |             % | Samples | Location                                                    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------- |
|     new |   +10 | 0.0% → 100.0% |  0 → 10 | `/venv/lib/python3.11/site-packages/black/__init__.py:1286` |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `/venv/lib/python3.11/site-packages/black/__init__.py:1307` |

##### `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|  Change | Delta |      % | Samples | Location                                                   |
| ------: | ----: | -----: | ------: | ---------------------------------------------------------- |
| +120.0% |    +6 | 100.0% |  5 → 11 | `/venv/lib/python3.11/site-packages/black/brackets.py:232` |

##### `changed` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|  Change | Delta |      % | Samples | Location                                                          |
| ------: | ----: | -----: | ------: | ----------------------------------------------------------------- |
| +100.0% |    +3 | 100.0% |   3 → 6 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:171 → 160` |

##### `contains_implicit_multiline_string_with_comments` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |      % | Samples | Location                                                      |
| ------: | ----: | -----: | ------: | ------------------------------------------------------------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `/venv/lib/python3.11/site-packages/black/lines.py:261 → 250` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |      % | Samples | Location                                                  |
| -----: | ----: | -----: | ------: | --------------------------------------------------------- |
| +28.6% |    +2 | 100.0% |   7 → 9 | `/venv/lib/python3.11/site-packages/black/linegen.py:134` |

##### `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |             % | Samples | Location                                                    |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `/venv/lib/python3.11/site-packages/black/__init__.py:1215` |

##### `convert_one_fmt_off_pair` (`/venv/lib/python3.11/site-packages/black/comments.py`)

|  Change | Delta |      % | Samples | Location                                                   |
| ------: | ----: | -----: | ------: | ---------------------------------------------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `/venv/lib/python3.11/site-packages/black/comments.py:177` |

##### `mark` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

| Change | Delta |      % | Samples | Location                                                  |
| -----: | ----: | -----: | ------: | --------------------------------------------------------- |
| +33.3% |    +2 | 100.0% |   6 → 8 | `/venv/lib/python3.11/site-packages/black/brackets.py:70` |

##### `run_transformer` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|  Change | Delta |             % | Samples | Location                                                   |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------- |
|     new |    +3 | 0.0% → 100.0% |   0 → 3 | `/venv/lib/python3.11/site-packages/black/linegen.py:1771` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/linegen.py:1755` |

##### `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

| Change | Delta |             % | Samples | Location                                                         |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py:80` |

##### `_stringify_ast_with_new_parent` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|  Change | Delta |             % | Samples | Location                                                  |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------- |
|     new |    +4 | 0.0% → 100.0% |   0 → 4 | `/venv/lib/python3.11/site-packages/black/parsing.py:174` |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `/venv/lib/python3.11/site-packages/black/parsing.py:166` |

##### `prefix` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

| Change | Delta |            % | Samples | Location                                                    |
| -----: | ----: | -----------: | ------: | ----------------------------------------------------------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:469` |

##### `type_repr` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

| Change | Delta |             % | Samples | Location                                                   |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:29` |

##### `normalize_numeric_literal` (`/venv/lib/python3.11/site-packages/black/numerics.py`)

| Change | Delta |             % | Samples | Location                                                  |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `/venv/lib/python3.11/site-packages/black/numerics.py:45` |

##### `remove` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|  Change | Delta |      % | Samples | Location                                                          |
| ------: | ----: | -----: | ------: | ----------------------------------------------------------------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:178 → 167` |

##### `wrap_in_parentheses` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|  Change | Delta |             % | Samples | Location                                                |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------- |
|     new |    +2 | 0.0% → 100.0% |   0 → 2 | `/venv/lib/python3.11/site-packages/black/nodes.py:930` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/nodes.py:935` |

##### `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |      % | Samples | Location                                                  |
| -----: | ----: | -----: | ------: | --------------------------------------------------------- |
| +50.0% |    +1 | 100.0% |   2 → 3 | `/venv/lib/python3.11/site-packages/black/linegen.py:601` |

##### `__init__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

| Change | Delta |      % | Samples | Location                                                          |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------------- |
| +33.3% |    +1 | 100.0% |   3 → 4 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:248 → 237` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |             % | Samples | Location                                     |
| -----: | ----: | ------------: | ------: | -------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<frozen importlib._bootstrap_external>:727` |

##### `namedtuple` (`/usr/lib/python3.11/collections/__init__.py`)

| Change | Delta |             % | Samples | Location                                          |
| -----: | ----: | ------------: | ------: | ------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `/usr/lib/python3.11/collections/__init__.py:348` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py`)

| Change | Delta |             % | Samples | Location                                 |
| -----: | ----: | ------------: | ------: | ---------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `/usr/lib/python3.11/re/__init__.py:272` |

##### `_compile_charset` (`/usr/lib/python3.11/re/_compiler.py`)

| Change | Delta |             % | Samples | Location                                  |
| -----: | ----: | ------------: | ------: | ----------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `/usr/lib/python3.11/re/_compiler.py:214` |

##### `<genexpr>` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

|  Change | Delta |             % | Samples | Location                                                            |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------- |
| removed |    -9 | 100.0% → 0.0% |   9 → 0 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:471` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:460` |

##### `generate_comments` (`/venv/lib/python3.11/site-packages/black/comments.py`)

| Change | Delta |      % | Samples | Location                                                  |
| -----: | ----: | -----: | ------: | --------------------------------------------------------- |
| -87.5% |    -7 | 100.0% |   8 → 1 | `/venv/lib/python3.11/site-packages/black/comments.py:52` |

##### `__init__` (`<string>`)

| Change | Delta |      % | Samples | Location     |
| -----: | ----: | -----: | ------: | ------------ |
| -85.7% |    -6 | 100.0% |   7 → 1 | `<string>:2` |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|  Change | Delta |             % | Samples | Location                                                |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------- |
| removed |    -9 | 100.0% → 0.0% |   9 → 0 | `/venv/lib/python3.11/site-packages/black/nodes.py:163` |
|     new |    +4 | 0.0% → 100.0% |   0 → 4 | `/venv/lib/python3.11/site-packages/black/nodes.py:152` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|  Change | Delta |             % | Samples | Location                                                |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `/venv/lib/python3.11/site-packages/black/nodes.py:187` |

##### `maybe_decrement_after_lambda_arguments` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|  Change | Delta |             % | Samples | Location                                                   |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `/venv/lib/python3.11/site-packages/black/brackets.py:200` |

##### `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

| Change | Delta |      % | Samples | Location                                                          |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------------- |
| -57.1% |    -4 | 100.0% |   7 → 3 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py:114` |

##### `pre_order` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

| Change | Delta |      % | Samples | Location                                                          |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------------- |
| -66.7% |    -4 | 100.0% |   6 → 2 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:314 → 303` |

##### `convert` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

| Change | Delta |      % | Samples | Location                                                          |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------------- |
| -44.4% |    -4 | 100.0% |   9 → 5 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:486 → 475` |

##### `normalize_invisible_parens` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|  Change | Delta |             % | Samples | Location                                                   |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `/venv/lib/python3.11/site-packages/black/linegen.py:1328` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/linegen.py:1344` |

##### `shift` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|  Change | Delta |             % | Samples | Location                                                         |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:373` |

##### `append` (`/venv/lib/python3.11/site-packages/black/lines.py`)

| Change | Delta |      % | Samples | Location                                                    |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------- |
| -50.0% |    -2 | 100.0% |   4 → 2 | `/venv/lib/python3.11/site-packages/black/lines.py:63 → 52` |

##### `whitespace` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|  Change | Delta |             % | Samples | Location                                                |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `/venv/lib/python3.11/site-packages/black/nodes.py:194` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/nodes.py:183` |

##### `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|  Change | Delta |             % | Samples | Location                                                  |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------- |
| removed |    -9 | 100.0% → 0.0% |   9 → 0 | `/venv/lib/python3.11/site-packages/black/parsing.py:174` |
|     new |    +7 | 0.0% → 100.0% |   0 → 7 | `/venv/lib/python3.11/site-packages/black/parsing.py:182` |

##### `get_open_lsqb` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|  Change | Delta |             % | Samples | Location                                                   |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `/venv/lib/python3.11/site-packages/black/brackets.py:213` |

##### `assert_stable` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|  Change | Delta |             % | Samples | Location                                                    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/__init__.py:1557` |

##### `__str__` (`/venv/lib/python3.11/site-packages/black/lines.py`)

| Change | Delta |      % | Samples | Location                                                      |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------- |
| -14.3% |    -1 | 100.0% |   7 → 6 | `/venv/lib/python3.11/site-packages/black/lines.py:490 → 479` |

##### `_rhs` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|  Change | Delta |             % | Samples | Location                                                  |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/linegen.py:650` |

##### `<genexpr>` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|  Change | Delta |             % | Samples | Location                                                   |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/brackets.py:364` |

##### `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

| Change | Delta |      % | Samples | Location                                                               |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------------------- |
|  -4.5% |    -1 | 100.0% | 22 → 21 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:290 → 278` |

##### `addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|  Change | Delta |             % | Samples | Location                                                         |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:242` |

##### `isEnabledFor` (`/usr/lib/python3.11/logging/__init__.py`)

|  Change | Delta |             % | Samples | Location                                       |
| ------: | ----: | ------------: | ------: | ---------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `/usr/lib/python3.11/logging/__init__.py:1734` |

#### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `push` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|  Change | Delta |      % | Samples | Caller      | Location                                                     |
| ------: | ----: | -----: | ------: | ----------- | ------------------------------------------------------------ |
| +375.0% |   +15 | 100.0% |  4 → 19 | `_addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

|  Change | Delta |      % | Samples | Caller     | Location                                                      |
| ------: | ----: | -----: | ------: | ---------- | ------------------------------------------------------------- |
| +100.0% |   +11 | 100.0% | 11 → 22 | `__next__` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|  Change | Delta |      % | Samples | Caller                   | Location                                               |
| ------: | ----: | -----: | ------: | ------------------------ | ------------------------------------------------------ |
| +150.0% |    +6 | 100.0% |  4 → 10 | `detect_target_versions` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|  Change | Delta |      % | Samples | Caller | Location                                               |
| ------: | ----: | -----: | ------: | ------ | ------------------------------------------------------ |
| +120.0% |    +6 | 100.0% |  5 → 11 | `mark` | `/venv/lib/python3.11/site-packages/black/brackets.py` |

##### `changed` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

| Change | Delta |              % | Samples | Caller    | Location                                                |
| -----: | ----: | -------------: | ------: | --------- | ------------------------------------------------------- |
|    new |    +5 |   0.0% → 83.3% |   0 → 5 | `prefix`  | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |
| -66.7% |    -2 | 100.0% → 16.7% |   3 → 1 | `changed` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `contains_implicit_multiline_string_with_comments` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |      % | Samples | Caller           | Location                                              |
| ------: | ----: | -----: | ------: | ---------------- | ----------------------------------------------------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `transform_line` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |            % | Samples | Caller         | Location                                              |
| -----: | ----: | -----------: | ------: | -------------- | ----------------------------------------------------- |
|    new |    +2 | 0.0% → 22.2% |   0 → 2 | `visit_NUMBER` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |             % | Samples | Caller       | Location                                               |
| -----: | ----: | ------------: | ------: | ------------ | ------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `format_str` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `convert_one_fmt_off_pair` (`/venv/lib/python3.11/site-packages/black/comments.py`)

|  Change | Delta |      % | Samples | Caller              | Location                                               |
| ------: | ----: | -----: | ------: | ------------------- | ------------------------------------------------------ |
| +200.0% |    +2 | 100.0% |   1 → 3 | `normalize_fmt_off` | `/venv/lib/python3.11/site-packages/black/comments.py` |

##### `mark` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

| Change | Delta |      % | Samples | Caller   | Location                                            |
| -----: | ----: | -----: | ------: | -------- | --------------------------------------------------- |
| +33.3% |    +2 | 100.0% |   6 → 8 | `append` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `run_transformer` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|  Change | Delta |      % | Samples | Caller           | Location                                              |
| ------: | ----: | -----: | ------: | ---------------- | ----------------------------------------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `transform_line` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

| Change | Delta |             % | Samples | Caller         | Location                                                      |
| -----: | ----: | ------------: | ------: | -------------- | ------------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `parse_tokens` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `_stringify_ast_with_new_parent` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|  Change | Delta |      % | Samples | Caller           | Location                                              |
| ------: | ----: | -----: | ------: | ---------------- | ----------------------------------------------------- |
| +100.0% |    +2 | 100.0% |   2 → 4 | `_stringify_ast` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `prefix` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|  Change | Delta |             % | Samples | Caller                      | Location                                                |
| ------: | ----: | ------------: | ------: | --------------------------- | ------------------------------------------------------- |
|     new |    +2 |  0.0% → 66.7% |   0 → 2 | `_maybe_empty_lines`        | `/venv/lib/python3.11/site-packages/black/lines.py`     |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `prefix`                    | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |
|     new |    +1 |  0.0% → 33.3% |   0 → 1 | `normalize_trailing_prefix` | `/venv/lib/python3.11/site-packages/black/comments.py`  |

##### `type_repr` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

| Change | Delta |             % | Samples | Caller  | Location                                            |
| -----: | ----: | ------------: | ------: | ------- | --------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `normalize_numeric_literal` (`/venv/lib/python3.11/site-packages/black/numerics.py`)

| Change | Delta |             % | Samples | Caller         | Location                                              |
| -----: | ----: | ------------: | ------: | -------------- | ----------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `visit_NUMBER` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `remove` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|  Change | Delta |      % | Samples | Caller                | Location                                            |
| ------: | ----: | -----: | ------: | --------------------- | --------------------------------------------------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `wrap_in_parentheses` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `wrap_in_parentheses` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|  Change | Delta |      % | Samples | Caller                       | Location                                              |
| ------: | ----: | -----: | ------: | ---------------------------- | ----------------------------------------------------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `normalize_invisible_parens` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|  Change | Delta |              % | Samples | Caller             | Location                                               |
| ------: | ----: | -------------: | ------: | ------------------ | ------------------------------------------------------ |
| +200.0% |    +2 | 50.0% → 100.0% |   1 → 3 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| removed |    -1 |   50.0% → 0.0% |   1 → 0 | `run_transformer`  | `/venv/lib/python3.11/site-packages/black/linegen.py`  |

##### `__init__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|  Change | Delta |              % | Samples | Caller                | Location                                                |
| ------: | ----: | -------------: | ------: | --------------------- | ------------------------------------------------------- |
| +300.0% |    +3 | 33.3% → 100.0% |   1 → 4 | `convert`             | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |
| removed |    -2 |   66.7% → 0.0% |   2 → 0 | `wrap_in_parentheses` | `/venv/lib/python3.11/site-packages/black/nodes.py`     |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |             % | Samples | Caller     | Location                                 |
| -----: | ----: | ------------: | ------: | ---------- | ---------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `get_code` | `<frozen importlib._bootstrap_external>` |

##### `namedtuple` (`/usr/lib/python3.11/collections/__init__.py`)

| Change | Delta |             % | Samples | Caller     | Location                         |
| -----: | ----: | ------------: | ------: | ---------- | -------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<module>` | `/usr/lib/python3.11/difflib.py` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py`)

| Change | Delta |             % | Samples | Caller   | Location                             |
| -----: | ----: | ------------: | ------: | -------- | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `search` | `/usr/lib/python3.11/re/__init__.py` |

##### `_compile_charset` (`/usr/lib/python3.11/re/_compiler.py`)

| Change | Delta |             % | Samples | Caller     | Location                              |
| -----: | ----: | ------------: | ------: | ---------- | ------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_compile` | `/usr/lib/python3.11/re/_compiler.py` |

##### `<genexpr>` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

| Change | Delta |      % | Samples | Caller             | Location                                                        |
| -----: | ----: | -----: | ------: | ------------------ | --------------------------------------------------------------- |
| -88.9% |    -8 | 100.0% |   9 → 1 | `is_fstring_start` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |

##### `generate_comments` (`/venv/lib/python3.11/site-packages/black/comments.py`)

| Change | Delta |      % | Samples | Caller          | Location                                              |
| -----: | ----: | -----: | ------: | --------------- | ----------------------------------------------------- |
| -87.5% |    -7 | 100.0% |   8 → 1 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `__init__` (`<string>`)

|  Change | Delta |              % | Samples | Caller              | Location                                              |
| ------: | ----: | -------------: | ------: | ------------------- | ----------------------------------------------------- |
| removed |    -3 |   42.9% → 0.0% |   3 → 0 | `maybe_empty_lines` | `/venv/lib/python3.11/site-packages/black/lines.py`   |
|  -66.7% |    -2 | 42.9% → 100.0% |   3 → 1 | `__init__`          | `<string>`                                            |
| removed |    -1 |   14.3% → 0.0% |   1 → 0 | `line`              | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|  Change | Delta |             % | Samples | Caller          | Location                                              |
| ------: | ----: | ------------: | ------: | --------------- | ----------------------------------------------------- |
|  -87.5% |    -7 | 88.9% → 25.0% |   8 → 1 | `visit_default` | `/venv/lib/python3.11/site-packages/black/nodes.py`   |
| +200.0% |    +2 | 11.1% → 75.0% |   1 → 3 | `visit_stmt`    | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|  Change | Delta |             % | Samples | Caller          | Location                                              |
| ------: | ----: | ------------: | ------: | --------------- | ----------------------------------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `maybe_decrement_after_lambda_arguments` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|  Change | Delta |             % | Samples | Caller | Location                                               |
| ------: | ----: | ------------: | ------: | ------ | ------------------------------------------------------ |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `mark` | `/venv/lib/python3.11/site-packages/black/brackets.py` |

##### `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

| Change | Delta |      % | Samples | Caller         | Location                                                      |
| -----: | ----: | -----: | ------: | -------------- | ------------------------------------------------------------- |
| -57.1% |    -4 | 100.0% |   7 → 3 | `parse_string` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `pre_order` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|  Change | Delta |              % | Samples | Caller              | Location                                                |
| ------: | ----: | -------------: | ------: | ------------------- | ------------------------------------------------------- |
|  -60.0% |    -3 | 83.3% → 100.0% |   5 → 2 | `pre_order`         | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |
| removed |    -1 |   16.7% → 0.0% |   1 → 0 | `get_features_used` | `/venv/lib/python3.11/site-packages/black/__init__.py`  |

##### `convert` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

| Change | Delta |             % | Samples | Caller  | Location                                                     |
| -----: | ----: | ------------: | ------: | ------- | ------------------------------------------------------------ |
| -50.0% |    -2 | 44.4% → 40.0% |   4 → 2 | `pop`   | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |
| -40.0% |    -2 | 55.6% → 60.0% |   5 → 3 | `shift` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `normalize_invisible_parens` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |      % | Samples | Caller       | Location                                              |
| -----: | ----: | -----: | ------: | ------------ | ----------------------------------------------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `visit_stmt` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `shift` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|  Change | Delta |             % | Samples | Caller      | Location                                                     |
| ------: | ----: | ------------: | ------: | ----------- | ------------------------------------------------------------ |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `_addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `append` (`/venv/lib/python3.11/site-packages/black/lines.py`)

| Change | Delta |      % | Samples | Caller          | Location                                              |
| -----: | ----: | -----: | ------: | --------------- | ----------------------------------------------------- |
| -50.0% |    -2 | 100.0% |   4 → 2 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `whitespace` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

| Change | Delta |      % | Samples | Caller   | Location                                            |
| -----: | ----: | -----: | ------: | -------- | --------------------------------------------------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `append` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

| Change | Delta |             % | Samples | Caller                           | Location                                              |
| -----: | ----: | ------------: | ------: | -------------------------------- | ----------------------------------------------------- |
| -25.0% |    -2 | 88.9% → 85.7% |   8 → 6 | `_stringify_ast_with_new_parent` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `get_open_lsqb` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|  Change | Delta |             % | Samples | Caller                 | Location                                            |
| ------: | ----: | ------------: | ------: | ---------------------- | --------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `is_complex_subscript` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `assert_stable` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|  Change | Delta |             % | Samples | Caller                            | Location                                               |
| ------: | ----: | ------------: | ------: | --------------------------------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `__str__` (`/venv/lib/python3.11/site-packages/black/lines.py`)

| Change | Delta |              % | Samples | Caller             | Location                                               |
| -----: | ----: | -------------: | ------: | ------------------ | ------------------------------------------------------ |
| -85.7% |    -6 | 100.0% → 16.7% |   7 → 1 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |
|    new |    +5 |   0.0% → 83.3% |   0 → 5 | `line_to_string`   | `/venv/lib/python3.11/site-packages/black/lines.py`    |

##### `_rhs` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|  Change | Delta |             % | Samples | Caller            | Location                                              |
| ------: | ----: | ------------: | ------: | ----------------- | ----------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `run_transformer` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `<genexpr>` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|  Change | Delta |             % | Samples | Caller                                | Location                                               |
| ------: | ----: | ------------: | ------: | ------------------------------------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `get_leaves_inside_matching_brackets` | `/venv/lib/python3.11/site-packages/black/brackets.py` |

##### `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

| Change | Delta |      % | Samples | Caller     | Location                                                     |
| -----: | ----: | -----: | ------: | ---------- | ------------------------------------------------------------ |
|  -4.5% |    -1 | 100.0% | 22 → 21 | `addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|  Change | Delta |             % | Samples | Caller         | Location                                                      |
| ------: | ----: | ------------: | ------: | -------------- | ------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `parse_tokens` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `isEnabledFor` (`/usr/lib/python3.11/logging/__init__.py`)

|  Change | Delta |             % | Samples | Caller  | Location                                  |
| ------: | ----: | ------------: | ------: | ------- | ----------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `debug` | `/usr/lib/python3.11/logging/__init__.py` |

### Total samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |   Samples | Function                    | Location                                                      |
| ------: | ----: | ------------: | --------: | --------------------------- | ------------------------------------------------------------- |
| +375.0% |   +15 |   1.6% → 8.2% |    4 → 19 | `push`                      | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`  |
|  +19.1% |    +9 | 19.3% → 24.2% |   47 → 56 | `_addtoken`                 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`  |
|  +14.0% |    +7 | 20.6% → 24.7% |   50 → 57 | `addtoken`                  | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`  |
| +700.0% |    +7 |   0.4% → 3.5% |     1 → 8 | `line_to_string`            | `/venv/lib/python3.11/site-packages/black/lines.py`           |
|   +4.3% |    +6 | 58.0% → 63.6% | 141 → 147 | `format_str`                | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
|   +7.5% |    +6 | 32.9% → 37.2% |   80 → 86 | `parse_tokens`              | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
|   +7.5% |    +6 | 32.9% → 37.2% |   80 → 86 | `parse_string`              | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
|   +7.5% |    +6 | 32.9% → 37.2% |   80 → 86 | `lib2to3_parse`             | `/venv/lib/python3.11/site-packages/black/parsing.py`         |
| +120.0% |    +6 |   2.1% → 4.8% |    5 → 11 | `is_split_before_delimiter` | `/venv/lib/python3.11/site-packages/black/brackets.py`        |
|  +20.8% |    +5 |  9.9% → 12.6% |   24 → 29 | `visit_power`               | `/venv/lib/python3.11/site-packages/black/linegen.py`         |
|  +27.8% |    +5 |  7.4% → 10.0% |   18 → 23 | `transform_line`            | `/venv/lib/python3.11/site-packages/black/linegen.py`         |
|  +33.3% |    +5 |   6.2% → 8.7% |   15 → 20 | `mark`                      | `/venv/lib/python3.11/site-packages/black/brackets.py`        |
| +125.0% |    +5 |   1.6% → 3.9% |     4 → 9 | `prefix`                    | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`       |
|  +19.0% |    +4 |  8.6% → 10.8% |   21 → 25 | `__next__`                  | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
|     new |    +4 |   0.0% → 1.7% |     0 → 4 | `exec_module`               | `<frozen importlib._bootstrap_external>`                      |
|     new |    +4 |   0.0% → 1.7% |     0 → 4 | `_load_unlocked`            | `<frozen importlib._bootstrap>`                               |
|     new |    +4 |   0.0% → 1.7% |     0 → 4 | `_find_and_load_unlocked`   | `<frozen importlib._bootstrap>`                               |
|     new |    +4 |   0.0% → 1.7% |     0 → 4 | `_find_and_load`            | `<frozen importlib._bootstrap>`                               |
|     new |    +4 |   0.0% → 1.7% |     0 → 4 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`                               |
|     new |    +4 |   0.0% → 1.7% |     0 → 4 | `<module>`                  | `/venv/lib/python3.11/site-packages/black/__init__.py`        |

##### Third-party

|  Change | Delta |             % |   Samples | Function                                           | Location                                                      |
| ------: | ----: | ------------: | --------: | -------------------------------------------------- | ------------------------------------------------------------- |
| +375.0% |   +15 |   1.6% → 8.2% |    4 → 19 | `push`                                             | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`  |
|  +19.1% |    +9 | 19.3% → 24.2% |   47 → 56 | `_addtoken`                                        | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`  |
|  +14.0% |    +7 | 20.6% → 24.7% |   50 → 57 | `addtoken`                                         | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`  |
| +700.0% |    +7 |   0.4% → 3.5% |     1 → 8 | `line_to_string`                                   | `/venv/lib/python3.11/site-packages/black/lines.py`           |
|   +4.3% |    +6 | 58.0% → 63.6% | 141 → 147 | `format_str`                                       | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
|   +7.5% |    +6 | 32.9% → 37.2% |   80 → 86 | `parse_tokens`                                     | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
|   +7.5% |    +6 | 32.9% → 37.2% |   80 → 86 | `parse_string`                                     | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
|   +7.5% |    +6 | 32.9% → 37.2% |   80 → 86 | `lib2to3_parse`                                    | `/venv/lib/python3.11/site-packages/black/parsing.py`         |
| +120.0% |    +6 |   2.1% → 4.8% |    5 → 11 | `is_split_before_delimiter`                        | `/venv/lib/python3.11/site-packages/black/brackets.py`        |
|  +20.8% |    +5 |  9.9% → 12.6% |   24 → 29 | `visit_power`                                      | `/venv/lib/python3.11/site-packages/black/linegen.py`         |
|  +27.8% |    +5 |  7.4% → 10.0% |   18 → 23 | `transform_line`                                   | `/venv/lib/python3.11/site-packages/black/linegen.py`         |
|  +33.3% |    +5 |   6.2% → 8.7% |   15 → 20 | `mark`                                             | `/venv/lib/python3.11/site-packages/black/brackets.py`        |
| +125.0% |    +5 |   1.6% → 3.9% |     4 → 9 | `prefix`                                           | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`       |
|  +19.0% |    +4 |  8.6% → 10.8% |   21 → 25 | `__next__`                                         | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
|     new |    +4 |   0.0% → 1.7% |     0 → 4 | `<module>`                                         | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
|  +30.0% |    +3 |   4.1% → 5.6% |   10 → 13 | `get_features_used`                                | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
|  +30.0% |    +3 |   4.1% → 5.6% |   10 → 13 | `detect_target_versions`                           | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| +100.0% |    +3 |   1.2% → 2.6% |     3 → 6 | `changed`                                          | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`       |
| +300.0% |    +3 |   0.4% → 1.7% |     1 → 4 | `contains_implicit_multiline_string_with_comments` | `/venv/lib/python3.11/site-packages/black/lines.py`           |
| +300.0% |    +3 |   0.4% → 1.7% |     1 → 4 | `_hugging_power_ops_line_to_string`                | `/venv/lib/python3.11/site-packages/black/linegen.py`         |

##### Standard library

| Change | Delta |           % | Samples | Function                    | Location                                      |
| -----: | ----: | ----------: | ------: | --------------------------- | --------------------------------------------- |
|    new |    +4 | 0.0% → 1.7% |   0 → 4 | `exec_module`               | `<frozen importlib._bootstrap_external>`      |
|    new |    +4 | 0.0% → 1.7% |   0 → 4 | `_load_unlocked`            | `<frozen importlib._bootstrap>`               |
|    new |    +4 | 0.0% → 1.7% |   0 → 4 | `_find_and_load_unlocked`   | `<frozen importlib._bootstrap>`               |
|    new |    +4 | 0.0% → 1.7% |   0 → 4 | `_find_and_load`            | `<frozen importlib._bootstrap>`               |
|    new |    +4 | 0.0% → 1.7% |   0 → 4 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`               |
|    new |    +4 | 0.0% → 1.7% |   0 → 4 | `_get_module_details`       | `<frozen runpy>`                              |
|    new |    +2 | 0.0% → 0.9% |   0 → 2 | `_compile`                  | `/usr/lib/python3.11/re/__init__.py`          |
|    new |    +1 | 0.0% → 0.4% |   0 → 1 | `_compile_bytecode`         | `<frozen importlib._bootstrap_external>`      |
|    new |    +1 | 0.0% → 0.4% |   0 → 1 | `get_code`                  | `<frozen importlib._bootstrap_external>`      |
|    new |    +1 | 0.0% → 0.4% |   0 → 1 | `namedtuple`                | `/usr/lib/python3.11/collections/__init__.py` |
|    new |    +1 | 0.0% → 0.4% |   0 → 1 | `<module>`                  | `/usr/lib/python3.11/difflib.py`              |
|    new |    +1 | 0.0% → 0.4% |   0 → 1 | `search`                    | `/usr/lib/python3.11/re/__init__.py`          |
|    new |    +1 | 0.0% → 0.4% |   0 → 1 | `_compile_charset`          | `/usr/lib/python3.11/re/_compiler.py`         |
|    new |    +1 | 0.0% → 0.4% |   0 → 1 | `_compile`                  | `/usr/lib/python3.11/re/_compiler.py`         |
|    new |    +1 | 0.0% → 0.4% |   0 → 1 | `_code`                     | `/usr/lib/python3.11/re/_compiler.py`         |
|    new |    +1 | 0.0% → 0.4% |   0 → 1 | `compile`                   | `/usr/lib/python3.11/re/_compiler.py`         |
|    new |    +1 | 0.0% → 0.4% |   0 → 1 | `compile`                   | `/usr/lib/python3.11/re/__init__.py`          |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

| Change | Delta |             % |   Samples | Function                          | Location                                                 |
| -----: | ----: | ------------: | --------: | --------------------------------- | -------------------------------------------------------- |
| -21.3% |   -17 | 32.9% → 27.3% |   80 → 63 | `visit_default`                   | `/venv/lib/python3.11/site-packages/black/linegen.py`    |
| -21.3% |   -17 | 32.9% → 27.3% |   80 → 63 | `visit`                           | `/venv/lib/python3.11/site-packages/black/nodes.py`      |
| -21.3% |   -17 | 32.9% → 27.3% |   80 → 63 | `visit_default`                   | `/venv/lib/python3.11/site-packages/black/nodes.py`      |
| -20.3% |   -16 | 32.5% → 27.3% |   79 → 63 | `visit_stmt`                      | `/venv/lib/python3.11/site-packages/black/linegen.py`    |
| -20.8% |   -16 | 31.7% → 26.4% |   77 → 61 | `visit_suite`                     | `/venv/lib/python3.11/site-packages/black/linegen.py`    |
| -23.9% |   -16 | 27.6% → 22.1% |   67 → 51 | `assert_stable`                   | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| -17.6% |   -16 | 37.4% → 32.5% |   91 → 75 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| -17.6% |   -13 | 30.5% → 26.4% |   74 → 61 | `visit_funcdef`                   | `/venv/lib/python3.11/site-packages/black/linegen.py`    |
|  -4.3% |   -10 | 95.5% → 96.1% | 232 → 222 | `format_file_contents`            | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
|  -4.3% |   -10 | 95.5% → 96.1% | 232 → 222 | `format_file_in_place`            | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
|  -4.3% |   -10 | 95.5% → 96.1% | 232 → 222 | `reformat_one`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
|  -4.3% |   -10 | 95.5% → 96.1% | 232 → 222 | `main`                            | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
|  -4.3% |   -10 | 95.5% → 96.1% | 232 → 222 | `new_func`                        | `/venv/lib/python3.11/site-packages/click/decorators.py` |
|  -4.3% |   -10 | 95.5% → 96.1% | 232 → 222 | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py`       |
|  -4.3% |   -10 | 95.5% → 96.1% | 232 → 222 | `main`                            | `/venv/lib/python3.11/site-packages/click/core.py`       |
|  -4.3% |   -10 | 95.5% → 96.1% | 232 → 222 | `__call__`                        | `/venv/lib/python3.11/site-packages/click/core.py`       |
|  -4.3% |   -10 | 95.5% → 96.1% | 232 → 222 | `patched_main`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
|  -4.3% |   -10 | 95.5% → 96.1% | 232 → 222 | `<module>`                        | `/venv/lib/python3.11/site-packages/black/__main__.py`   |
|  -4.3% |   -10 | 95.5% → 96.1% | 232 → 222 | `_run_code`                       | `<frozen runpy>`                                         |
|  -4.3% |    -9 | 85.2% → 85.7% | 207 → 198 | `_format_str_once`                | `/venv/lib/python3.11/site-packages/black/__init__.py`   |

##### Third-party

| Change | Delta |             % |   Samples | Function                          | Location                                                        |
| -----: | ----: | ------------: | --------: | --------------------------------- | --------------------------------------------------------------- |
| -21.3% |   -17 | 32.9% → 27.3% |   80 → 63 | `visit_default`                   | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
| -21.3% |   -17 | 32.9% → 27.3% |   80 → 63 | `visit`                           | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
| -21.3% |   -17 | 32.9% → 27.3% |   80 → 63 | `visit_default`                   | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
| -20.3% |   -16 | 32.5% → 27.3% |   79 → 63 | `visit_stmt`                      | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
| -20.8% |   -16 | 31.7% → 26.4% |   77 → 61 | `visit_suite`                     | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
| -23.9% |   -16 | 27.6% → 22.1% |   67 → 51 | `assert_stable`                   | `/venv/lib/python3.11/site-packages/black/__init__.py`          |
| -17.6% |   -16 | 37.4% → 32.5% |   91 → 75 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py`          |
| -17.6% |   -13 | 30.5% → 26.4% |   74 → 61 | `visit_funcdef`                   | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
|  -4.3% |   -10 | 95.5% → 96.1% | 232 → 222 | `format_file_contents`            | `/venv/lib/python3.11/site-packages/black/__init__.py`          |
|  -4.3% |   -10 | 95.5% → 96.1% | 232 → 222 | `format_file_in_place`            | `/venv/lib/python3.11/site-packages/black/__init__.py`          |
|  -4.3% |   -10 | 95.5% → 96.1% | 232 → 222 | `reformat_one`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`          |
|  -4.3% |   -10 | 95.5% → 96.1% | 232 → 222 | `main`                            | `/venv/lib/python3.11/site-packages/black/__init__.py`          |
|  -4.3% |   -10 | 95.5% → 96.1% | 232 → 222 | `new_func`                        | `/venv/lib/python3.11/site-packages/click/decorators.py`        |
|  -4.3% |   -10 | 95.5% → 96.1% | 232 → 222 | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py`              |
|  -4.3% |   -10 | 95.5% → 96.1% | 232 → 222 | `main`                            | `/venv/lib/python3.11/site-packages/click/core.py`              |
|  -4.3% |   -10 | 95.5% → 96.1% | 232 → 222 | `__call__`                        | `/venv/lib/python3.11/site-packages/click/core.py`              |
|  -4.3% |   -10 | 95.5% → 96.1% | 232 → 222 | `patched_main`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`          |
|  -4.3% |   -10 | 95.5% → 96.1% | 232 → 222 | `<module>`                        | `/venv/lib/python3.11/site-packages/black/__main__.py`          |
|  -4.3% |    -9 | 85.2% → 85.7% | 207 → 198 | `_format_str_once`                | `/venv/lib/python3.11/site-packages/black/__init__.py`          |
| -88.9% |    -8 |   3.7% → 0.4% |     9 → 1 | `<genexpr>`                       | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |

##### Standard library

|  Change | Delta |             % |   Samples | Function              | Location                                  |
| ------: | ----: | ------------: | --------: | --------------------- | ----------------------------------------- |
|   -4.3% |   -10 | 95.5% → 96.1% | 232 → 222 | `_run_code`           | `<frozen runpy>`                          |
|   -2.6% |    -6 | 95.5% → 97.8% | 232 → 226 | `_run_module_as_main` | `<frozen runpy>`                          |
| removed |    -1 |   0.4% → 0.0% |     1 → 0 | `isEnabledFor`        | `/usr/lib/python3.11/logging/__init__.py` |
|  -50.0% |    -1 |   0.8% → 0.4% |     2 → 1 | `debug`               | `/usr/lib/python3.11/logging/__init__.py` |

##### Unknown

| Change | Delta |           % | Samples | Function          | Location    |
| -----: | ----: | ----------: | ------: | ----------------- | ----------- |
| -54.5% |    -6 | 4.5% → 2.2% |  11 → 5 | `(no call stack)` | `<unknown>` |

##### Ours

| Change | Delta |           % | Samples | Function   | Location   |
| -----: | ----: | ----------: | ------: | ---------- | ---------- |
| -85.7% |    -6 | 2.9% → 0.4% |   7 → 1 | `__init__` | `<string>` |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `push` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|  Change | Delta |      % | Samples | Caller      | Location                                                     |
| ------: | ----: | -----: | ------: | ----------- | ------------------------------------------------------------ |
| +375.0% |   +15 | 100.0% |  4 → 19 | `_addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

| Change | Delta |      % | Samples | Caller     | Location                                                     |
| -----: | ----: | -----: | ------: | ---------- | ------------------------------------------------------------ |
| +19.1% |    +9 | 100.0% | 47 → 56 | `addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

| Change | Delta |      % | Samples | Caller         | Location                                                      |
| -----: | ----: | -----: | ------: | -------------- | ------------------------------------------------------------- |
| +14.0% |    +7 | 100.0% | 50 → 57 | `parse_tokens` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `line_to_string` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |              % | Samples | Caller                              | Location                                              |
| ------: | ----: | -------------: | ------: | ----------------------------------- | ----------------------------------------------------- |
| +600.0% |    +6 | 100.0% → 87.5% |   1 → 7 | `transform_line`                    | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|     new |    +1 |   0.0% → 12.5% |   0 → 1 | `_hugging_power_ops_line_to_string` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `format_str` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % |   Samples | Caller                 | Location                                               |
| -----: | ----: | -----: | --------: | ---------------------- | ------------------------------------------------------ |
|  +4.3% |    +6 | 100.0% | 141 → 147 | `format_file_contents` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

| Change | Delta |      % | Samples | Caller         | Location                                                      |
| -----: | ----: | -----: | ------: | -------------- | ------------------------------------------------------------- |
|  +7.5% |    +6 | 100.0% | 80 → 86 | `parse_string` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `parse_string` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

| Change | Delta |      % | Samples | Caller          | Location                                              |
| -----: | ----: | -----: | ------: | --------------- | ----------------------------------------------------- |
|  +7.5% |    +6 | 100.0% | 80 → 86 | `lib2to3_parse` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

| Change | Delta |      % | Samples | Caller             | Location                                               |
| -----: | ----: | -----: | ------: | ------------------ | ------------------------------------------------------ |
|  +7.5% |    +6 | 100.0% | 80 → 86 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|  Change | Delta |      % | Samples | Caller | Location                                               |
| ------: | ----: | -----: | ------: | ------ | ------------------------------------------------------ |
| +120.0% |    +6 | 100.0% |  5 → 11 | `mark` | `/venv/lib/python3.11/site-packages/black/brackets.py` |

##### `visit_power` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |      % | Samples | Caller  | Location                                            |
| -----: | ----: | -----: | ------: | ------- | --------------------------------------------------- |
| +20.8% |    +5 | 100.0% | 24 → 29 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |             % | Samples | Caller             | Location                                               |
| -----: | ----: | ------------: | ------: | ------------------ | ------------------------------------------------------ |
| +27.8% |    +5 |        100.0% | 18 → 23 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| -33.3% |    -2 | 33.3% → 17.4% |   6 → 4 | `run_transformer`  | `/venv/lib/python3.11/site-packages/black/linegen.py`  |

##### `mark` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

| Change | Delta |      % | Samples | Caller   | Location                                            |
| -----: | ----: | -----: | ------: | -------- | --------------------------------------------------- |
| +33.3% |    +5 | 100.0% | 15 → 20 | `append` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `prefix` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|  Change | Delta |             % | Samples | Caller                       | Location                                                |
| ------: | ----: | ------------: | ------: | ---------------------------- | ------------------------------------------------------- |
| +400.0% |    +4 | 25.0% → 55.6% |   1 → 5 | `normalize_trailing_prefix`  | `/venv/lib/python3.11/site-packages/black/comments.py`  |
|  -66.7% |    -2 | 75.0% → 11.1% |   3 → 1 | `prefix`                     | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |
|     new |    +2 |  0.0% → 22.2% |   0 → 2 | `_maybe_empty_lines`         | `/venv/lib/python3.11/site-packages/black/lines.py`     |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `normalize_invisible_parens` | `/venv/lib/python3.11/site-packages/black/linegen.py`   |
|  -50.0% |    -1 | 50.0% → 11.1% |   2 → 1 | `wrap_in_parentheses`        | `/venv/lib/python3.11/site-packages/black/nodes.py`     |

##### `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

| Change | Delta |      % | Samples | Caller         | Location                                                      |
| -----: | ----: | -----: | ------: | -------------- | ------------------------------------------------------------- |
| +19.0% |    +4 | 100.0% | 21 → 25 | `parse_tokens` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `exec_module` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |             % | Samples | Caller           | Location                        |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

| Change | Delta |             % | Samples | Caller                    | Location                        |
| -----: | ----: | ------------: | ------: | ------------------------- | ------------------------------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

| Change | Delta |             % | Samples | Caller           | Location                        |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

| Change | Delta |             % | Samples | Caller                | Location                                               |
| -----: | ----: | ------------: | ------: | --------------------- | ------------------------------------------------------ |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `<module>`            | `/venv/lib/python3.11/site-packages/black/__init__.py` |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `_get_module_details` | `<frozen runpy>`                                       |
|    new |    +1 |  0.0% → 25.0% |   0 → 1 | `<module>`            | `/venv/lib/python3.11/site-packages/black/cache.py`    |
|    new |    +1 |  0.0% → 25.0% |   0 → 1 | `<module>`            | `/venv/lib/python3.11/site-packages/black/ranges.py`   |
|    new |    +1 |  0.0% → 25.0% |   0 → 1 | `<module>`            | `/venv/lib/python3.11/site-packages/black/comments.py` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

| Change | Delta |             % | Samples | Caller        | Location                                 |
| -----: | ----: | ------------: | ------: | ------------- | ---------------------------------------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `exec_module` | `<frozen importlib._bootstrap_external>` |

##### `<module>` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |             % | Samples | Caller                      | Location                        |
| -----: | ----: | ------------: | ------: | --------------------------- | ------------------------------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % | Samples | Caller                   | Location                                               |
| -----: | ----: | -----: | ------: | ------------------------ | ------------------------------------------------------ |
| +30.0% |    +3 | 100.0% | 10 → 13 | `detect_target_versions` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `detect_target_versions` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % | Samples | Caller             | Location                                               |
| -----: | ----: | -----: | ------: | ------------------ | ------------------------------------------------------ |
| +30.0% |    +3 | 100.0% | 10 → 13 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `changed` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|  Change | Delta |              % | Samples | Caller    | Location                                                |
| ------: | ----: | -------------: | ------: | --------- | ------------------------------------------------------- |
| +100.0% |    +3 |         100.0% |   3 → 6 | `prefix`  | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |
|  -66.7% |    -2 | 100.0% → 16.7% |   3 → 1 | `changed` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `contains_implicit_multiline_string_with_comments` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |      % | Samples | Caller           | Location                                              |
| ------: | ----: | -----: | ------: | ---------------- | ----------------------------------------------------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `transform_line` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `_hugging_power_ops_line_to_string` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|  Change | Delta |      % | Samples | Caller           | Location                                              |
| ------: | ----: | -----: | ------: | ---------------- | ----------------------------------------------------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `transform_line` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `_get_module_details` (`<frozen runpy>`)

| Change | Delta |             % | Samples | Caller                | Location         |
| -----: | ----: | ------------: | ------: | --------------------- | ---------------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `_get_module_details` | `<frozen runpy>` |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `_run_module_as_main` | `<frozen runpy>` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py`)

| Change | Delta |            % | Samples | Caller    | Location                             |
| -----: | ----: | -----------: | ------: | --------- | ------------------------------------ |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `search`  | `/usr/lib/python3.11/re/__init__.py` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `compile` | `/usr/lib/python3.11/re/__init__.py` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |             % | Samples | Caller     | Location                                 |
| -----: | ----: | ------------: | ------: | ---------- | ---------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `get_code` | `<frozen importlib._bootstrap_external>` |

##### `get_code` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |             % | Samples | Caller        | Location                                 |
| -----: | ----: | ------------: | ------: | ------------- | ---------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `exec_module` | `<frozen importlib._bootstrap_external>` |

##### `namedtuple` (`/usr/lib/python3.11/collections/__init__.py`)

| Change | Delta |             % | Samples | Caller     | Location                         |
| -----: | ----: | ------------: | ------: | ---------- | -------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<module>` | `/usr/lib/python3.11/difflib.py` |

##### `<module>` (`/usr/lib/python3.11/difflib.py`)

| Change | Delta |             % | Samples | Caller                      | Location                        |
| -----: | ----: | ------------: | ------: | --------------------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `search` (`/usr/lib/python3.11/re/__init__.py`)

| Change | Delta |             % | Samples | Caller         | Location                                              |
| -----: | ----: | ------------: | ------: | -------------- | ----------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `visit_STRING` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `_compile_charset` (`/usr/lib/python3.11/re/_compiler.py`)

| Change | Delta |             % | Samples | Caller     | Location                              |
| -----: | ----: | ------------: | ------: | ---------- | ------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_compile` | `/usr/lib/python3.11/re/_compiler.py` |

##### `_compile` (`/usr/lib/python3.11/re/_compiler.py`)

| Change | Delta |             % | Samples | Caller     | Location                              |
| -----: | ----: | ------------: | ------: | ---------- | ------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_compile` | `/usr/lib/python3.11/re/_compiler.py` |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_code`    | `/usr/lib/python3.11/re/_compiler.py` |

##### `_code` (`/usr/lib/python3.11/re/_compiler.py`)

| Change | Delta |             % | Samples | Caller    | Location                              |
| -----: | ----: | ------------: | ------: | --------- | ------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `compile` | `/usr/lib/python3.11/re/_compiler.py` |

##### `compile` (`/usr/lib/python3.11/re/_compiler.py`)

| Change | Delta |             % | Samples | Caller     | Location                             |
| -----: | ----: | ------------: | ------: | ---------- | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_compile` | `/usr/lib/python3.11/re/__init__.py` |

##### `compile` (`/usr/lib/python3.11/re/__init__.py`)

| Change | Delta |             % | Samples | Caller    | Location                                                  |
| -----: | ----: | ------------: | ------: | --------- | --------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Version` | `/venv/lib/python3.11/site-packages/packaging/version.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|  Change | Delta |             % | Samples | Caller              | Location                                              |
| ------: | ----: | ------------: | ------: | ------------------- | ----------------------------------------------------- |
|  -21.3% |   -17 |        100.0% | 80 → 63 | `visit`             | `/venv/lib/python3.11/site-packages/black/nodes.py`   |
|  -20.8% |   -16 | 96.3% → 96.8% | 77 → 61 | `visit_suite`       | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  -11.1% |    -6 | 67.5% → 76.2% | 54 → 48 | `visit_simple_stmt` | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  +20.8% |    +5 | 30.0% → 46.0% | 24 → 29 | `visit_power`       | `/venv/lib/python3.11/site-packages/black/linegen.py` |
| removed |    -3 |   3.8% → 0.0% |   3 → 0 | `visit_factor`      | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

| Change | Delta |             % | Samples | Caller             | Location                                               |
| -----: | ----: | ------------: | ------: | ------------------ | ------------------------------------------------------ |
| -21.3% |   -17 |        100.0% | 80 → 63 | `visit_default`    | `/venv/lib/python3.11/site-packages/black/nodes.py`    |
| -21.3% |   -17 |        100.0% | 80 → 63 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| -19.5% |   -15 | 96.3% → 98.4% | 77 → 62 | `visit_stmt`       | `/venv/lib/python3.11/site-packages/black/linegen.py`  |
| -17.6% |   -13 | 92.5% → 96.8% | 74 → 61 | `visit_funcdef`    | `/venv/lib/python3.11/site-packages/black/linegen.py`  |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

| Change | Delta |      % | Samples | Caller          | Location                                              |
| -----: | ----: | -----: | ------: | --------------- | ----------------------------------------------------- |
| -21.3% |   -17 | 100.0% | 80 → 63 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |      % | Samples | Caller  | Location                                            |
| -----: | ----: | -----: | ------: | ------- | --------------------------------------------------- |
| -20.3% |   -16 | 100.0% | 79 → 63 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `visit_suite` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |      % | Samples | Caller  | Location                                            |
| -----: | ----: | -----: | ------: | ------- | --------------------------------------------------- |
| -20.8% |   -16 | 100.0% | 77 → 61 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `assert_stable` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % | Samples | Caller                            | Location                                               |
| -----: | ----: | -----: | ------: | --------------------------------- | ------------------------------------------------------ |
| -23.9% |   -16 | 100.0% | 67 → 51 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `check_stability_and_equivalence` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % | Samples | Caller                 | Location                                               |
| -----: | ----: | -----: | ------: | ---------------------- | ------------------------------------------------------ |
| -17.6% |   -16 | 100.0% | 91 → 75 | `format_file_contents` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |      % | Samples | Caller  | Location                                            |
| -----: | ----: | -----: | ------: | ------- | --------------------------------------------------- |
| -17.6% |   -13 | 100.0% | 74 → 61 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `format_file_contents` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % |   Samples | Caller                 | Location                                               |
| -----: | ----: | -----: | --------: | ---------------------- | ------------------------------------------------------ |
|  -4.3% |   -10 | 100.0% | 232 → 222 | `format_file_in_place` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `format_file_in_place` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % |   Samples | Caller         | Location                                               |
| -----: | ----: | -----: | --------: | -------------- | ------------------------------------------------------ |
|  -4.3% |   -10 | 100.0% | 232 → 222 | `reformat_one` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `reformat_one` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % |   Samples | Caller | Location                                               |
| -----: | ----: | -----: | --------: | ------ | ------------------------------------------------------ |
|  -4.3% |   -10 | 100.0% | 232 → 222 | `main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % |   Samples | Caller     | Location                                                 |
| -----: | ----: | -----: | --------: | ---------- | -------------------------------------------------------- |
|  -4.3% |   -10 | 100.0% | 232 → 222 | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`)

| Change | Delta |      % |   Samples | Caller   | Location                                           |
| -----: | ----: | -----: | --------: | -------- | -------------------------------------------------- |
|  -4.3% |   -10 | 100.0% | 232 → 222 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`)

| Change | Delta |      % |   Samples | Caller   | Location                                           |
| -----: | ----: | -----: | --------: | -------- | -------------------------------------------------- |
|  -4.3% |   -10 | 100.0% | 232 → 222 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py` |
|  -4.3% |   -10 | 100.0% | 232 → 222 | `main`   | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py`)

| Change | Delta |      % |   Samples | Caller     | Location                                           |
| -----: | ----: | -----: | --------: | ---------- | -------------------------------------------------- |
|  -4.3% |   -10 | 100.0% | 232 → 222 | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py`)

| Change | Delta |      % |   Samples | Caller         | Location                                               |
| -----: | ----: | -----: | --------: | -------------- | ------------------------------------------------------ |
|  -4.3% |   -10 | 100.0% | 232 → 222 | `patched_main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % |   Samples | Caller     | Location                                               |
| -----: | ----: | -----: | --------: | ---------- | ------------------------------------------------------ |
|  -4.3% |   -10 | 100.0% | 232 → 222 | `<module>` | `/venv/lib/python3.11/site-packages/black/__main__.py` |

##### `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`)

| Change | Delta |      % |   Samples | Caller      | Location         |
| -----: | ----: | -----: | --------: | ----------- | ---------------- |
|  -4.3% |   -10 | 100.0% | 232 → 222 | `_run_code` | `<frozen runpy>` |

##### `_run_code` (`<frozen runpy>`)

| Change | Delta |      % |   Samples | Caller                | Location         |
| -----: | ----: | -----: | --------: | --------------------- | ---------------- |
|  -4.3% |   -10 | 100.0% | 232 → 222 | `_run_module_as_main` | `<frozen runpy>` |

##### `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |             % |   Samples | Caller          | Location                                               |
| -----: | ----: | ------------: | --------: | --------------- | ------------------------------------------------------ |
| -22.7% |   -15 | 31.9% → 25.8% |   66 → 51 | `assert_stable` | `/venv/lib/python3.11/site-packages/black/__init__.py` |
|  +4.3% |    +6 | 68.1% → 74.2% | 141 → 147 | `format_str`    | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `<genexpr>` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

| Change | Delta |      % | Samples | Caller             | Location                                                        |
| -----: | ----: | -----: | ------: | ------------------ | --------------------------------------------------------------- |
| -88.9% |    -8 | 100.0% |   9 → 1 | `is_fstring_start` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |

##### `isEnabledFor` (`/usr/lib/python3.11/logging/__init__.py`)

|  Change | Delta |             % | Samples | Caller  | Location                                  |
| ------: | ----: | ------------: | ------: | ------- | ----------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `debug` | `/usr/lib/python3.11/logging/__init__.py` |

##### `debug` (`/usr/lib/python3.11/logging/__init__.py`)

| Change | Delta |      % | Samples | Caller         | Location                                                      |
| -----: | ----: | -----: | ------: | -------------- | ------------------------------------------------------------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `parse_tokens` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `__init__` (`<string>`)

|  Change | Delta |              % | Samples | Caller              | Location                                              |
| ------: | ----: | -------------: | ------: | ------------------- | ----------------------------------------------------- |
| removed |    -4 |   57.1% → 0.0% |   4 → 0 | `line`              | `/venv/lib/python3.11/site-packages/black/linegen.py` |
| removed |    -3 |   42.9% → 0.0% |   3 → 0 | `maybe_empty_lines` | `/venv/lib/python3.11/site-packages/black/lines.py`   |
|  -66.7% |    -2 | 42.9% → 100.0% |   3 → 1 | `__init__`          | `<string>`                                            |
|     new |    +1 |  0.0% → 100.0% |   0 → 1 | `all_lines`         | `/venv/lib/python3.11/site-packages/black/lines.py`   |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|  Change | Delta |             % | Samples | Callee  | Location                                                     |
| ------: | ----: | ------------: | ------: | ------- | ------------------------------------------------------------ |
| +375.0% |   +15 |  8.5% → 33.9% |  4 → 19 | `push`  | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |
|  -25.0% |    -3 | 25.5% → 16.1% |  12 → 9 | `pop`   | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |
|  -22.2% |    -2 | 19.1% → 12.5% |   9 → 7 | `shift` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

| Change | Delta |             % | Samples | Callee      | Location                                                     |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------------------------------------ |
| +19.1% |    +9 | 94.0% → 98.2% | 47 → 56 | `_addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |
| -50.0% |    -1 |   4.0% → 1.8% |   2 → 1 | `classify`  | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `line_to_string` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |              % | Samples | Callee    | Location                                            |
| ------: | ----: | -------------: | ------: | --------- | --------------------------------------------------- |
| +600.0% |    +6 | 100.0% → 87.5% |   1 → 7 | `__str__` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `format_str` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % |   Samples | Callee             | Location                                               |
| -----: | ----: | -----: | --------: | ------------------ | ------------------------------------------------------ |
|  +4.3% |    +6 | 100.0% | 141 → 147 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

| Change | Delta |             % | Samples | Callee     | Location                                                      |
| -----: | ----: | ------------: | ------: | ---------- | ------------------------------------------------------------- |
| +14.0% |    +7 | 62.5% → 66.3% | 50 → 57 | `addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`  |
| +19.0% |    +4 | 26.3% → 29.1% | 21 → 25 | `__next__` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
| -50.0% |    -1 |   2.5% → 1.2% |   2 → 1 | `debug`    | `/usr/lib/python3.11/logging/__init__.py`                     |

##### `parse_string` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

| Change | Delta |      % | Samples | Callee         | Location                                                      |
| -----: | ----: | -----: | ------: | -------------- | ------------------------------------------------------------- |
|  +7.5% |    +6 | 100.0% | 80 → 86 | `parse_tokens` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

| Change | Delta |      % | Samples | Callee         | Location                                                      |
| -----: | ----: | -----: | ------: | -------------- | ------------------------------------------------------------- |
|  +7.5% |    +6 | 100.0% | 80 → 86 | `parse_string` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `visit_power` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |      % | Samples | Callee          | Location                                              |
| -----: | ----: | -----: | ------: | --------------- | ----------------------------------------------------- |
| +20.8% |    +5 | 100.0% | 24 → 29 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|  Change | Delta |             % | Samples | Callee                                             | Location                                              |
| ------: | ----: | ------------: | ------: | -------------------------------------------------- | ----------------------------------------------------- |
| +600.0% |    +6 |  5.6% → 30.4% |   1 → 7 | `line_to_string`                                   | `/venv/lib/python3.11/site-packages/black/lines.py`   |
| +300.0% |    +3 |  5.6% → 17.4% |   1 → 4 | `contains_implicit_multiline_string_with_comments` | `/venv/lib/python3.11/site-packages/black/lines.py`   |
| +300.0% |    +3 |  5.6% → 17.4% |   1 → 4 | `_hugging_power_ops_line_to_string`                | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  -20.0% |    -2 | 55.6% → 34.8% |  10 → 8 | `run_transformer`                                  | `/venv/lib/python3.11/site-packages/black/linegen.py` |
| removed |    -1 |   5.6% → 0.0% |   1 → 0 | `__contains__`                                     | `/venv/lib/python3.11/site-packages/black/mode.py`    |

##### `mark` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|  Change | Delta |             % | Samples | Callee                                   | Location                                               |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ------------------------------------------------------ |
| +120.0% |    +6 | 33.3% → 55.0% |  5 → 11 | `is_split_before_delimiter`              | `/venv/lib/python3.11/site-packages/black/brackets.py` |
| removed |    -4 |  26.7% → 0.0% |   4 → 0 | `maybe_decrement_after_lambda_arguments` | `/venv/lib/python3.11/site-packages/black/brackets.py` |
|     new |    +1 |   0.0% → 5.0% |   0 → 1 | `maybe_increment_for_loop_variable`      | `/venv/lib/python3.11/site-packages/black/brackets.py` |

##### `prefix` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|  Change | Delta |             % | Samples | Callee    | Location                                                |
| ------: | ----: | ------------: | ------: | --------- | ------------------------------------------------------- |
| +100.0% |    +3 | 75.0% → 66.7% |   3 → 6 | `changed` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |
|  -66.7% |    -2 | 75.0% → 11.1% |   3 → 1 | `prefix`  | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

| Change | Delta |              % | Samples | Callee            | Location                                                        |
| -----: | ----: | -------------: | ------: | ----------------- | --------------------------------------------------------------- |
|  +9.5% |    +2 | 100.0% → 92.0% | 21 → 23 | `generate_tokens` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |

##### `exec_module` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |             % | Samples | Callee                      | Location                                 |
| -----: | ----: | ------------: | ------: | --------------------------- | ---------------------------------------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`          |
|    new |    +1 |  0.0% → 25.0% |   0 → 1 | `get_code`                  | `<frozen importlib._bootstrap_external>` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

| Change | Delta |             % | Samples | Callee        | Location                                 |
| -----: | ----: | ------------: | ------: | ------------- | ---------------------------------------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `exec_module` | `<frozen importlib._bootstrap_external>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

| Change | Delta |             % | Samples | Callee           | Location                        |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

| Change | Delta |             % | Samples | Callee                    | Location                        |
| -----: | ----: | ------------: | ------: | ------------------------- | ------------------------------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

| Change | Delta |             % | Samples | Callee     | Location                                               |
| -----: | ----: | ------------: | ------: | ---------- | ------------------------------------------------------ |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `<module>` | `/venv/lib/python3.11/site-packages/black/__init__.py` |
|    new |    +1 |  0.0% → 25.0% |   0 → 1 | `<module>` | `/venv/lib/python3.11/site-packages/black/cache.py`    |
|    new |    +1 |  0.0% → 25.0% |   0 → 1 | `<module>` | `/usr/lib/python3.11/difflib.py`                       |
|    new |    +1 |  0.0% → 25.0% |   0 → 1 | `<module>` | `/venv/lib/python3.11/site-packages/black/ranges.py`   |
|    new |    +1 |  0.0% → 25.0% |   0 → 1 | `<module>` | `/venv/lib/python3.11/site-packages/black/nodes.py`    |

##### `<module>` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |             % | Samples | Callee           | Location                        |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |             % | Samples | Callee            | Location                                                |
| -----: | ----: | ------------: | ------: | ----------------- | ------------------------------------------------------- |
| -66.7% |    -4 | 60.0% → 15.4% |   6 → 2 | `pre_order`       | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |
|    new |    +1 |   0.0% → 7.7% |   0 → 1 | `is_number_token` | `/venv/lib/python3.11/site-packages/black/nodes.py`     |

##### `detect_target_versions` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % | Samples | Callee              | Location                                               |
| -----: | ----: | -----: | ------: | ------------------- | ------------------------------------------------------ |
| +30.0% |    +3 | 100.0% | 10 → 13 | `get_features_used` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `changed` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

| Change | Delta |              % | Samples | Callee    | Location                                                |
| -----: | ----: | -------------: | ------: | --------- | ------------------------------------------------------- |
| -66.7% |    -2 | 100.0% → 16.7% |   3 → 1 | `changed` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `_hugging_power_ops_line_to_string` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|  Change | Delta |              % | Samples | Callee           | Location                                            |
| ------: | ----: | -------------: | ------: | ---------------- | --------------------------------------------------- |
| +200.0% |    +2 | 100.0% → 75.0% |   1 → 3 | `hug_power_op`   | `/venv/lib/python3.11/site-packages/black/trans.py` |
|     new |    +1 |   0.0% → 25.0% |   0 → 1 | `line_to_string` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `_get_module_details` (`<frozen runpy>`)

| Change | Delta |             % | Samples | Callee                | Location                        |
| -----: | ----: | ------------: | ------: | --------------------- | ------------------------------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `_find_and_load`      | `<frozen importlib._bootstrap>` |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `_get_module_details` | `<frozen runpy>`                |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py`)

| Change | Delta |            % | Samples | Callee    | Location                              |
| -----: | ----: | -----------: | ------: | --------- | ------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `compile` | `/usr/lib/python3.11/re/_compiler.py` |

##### `get_code` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |             % | Samples | Callee              | Location                                 |
| -----: | ----: | ------------: | ------: | ------------------- | ---------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_compile_bytecode` | `<frozen importlib._bootstrap_external>` |

##### `<module>` (`/usr/lib/python3.11/difflib.py`)

| Change | Delta |             % | Samples | Callee       | Location                                      |
| -----: | ----: | ------------: | ------: | ------------ | --------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `namedtuple` | `/usr/lib/python3.11/collections/__init__.py` |

##### `search` (`/usr/lib/python3.11/re/__init__.py`)

| Change | Delta |             % | Samples | Callee     | Location                             |
| -----: | ----: | ------------: | ------: | ---------- | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_compile` | `/usr/lib/python3.11/re/__init__.py` |

##### `_compile` (`/usr/lib/python3.11/re/_compiler.py`)

| Change | Delta |             % | Samples | Callee             | Location                              |
| -----: | ----: | ------------: | ------: | ------------------ | ------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_compile_charset` | `/usr/lib/python3.11/re/_compiler.py` |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_compile`         | `/usr/lib/python3.11/re/_compiler.py` |

##### `_code` (`/usr/lib/python3.11/re/_compiler.py`)

| Change | Delta |             % | Samples | Callee     | Location                              |
| -----: | ----: | ------------: | ------: | ---------- | ------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_compile` | `/usr/lib/python3.11/re/_compiler.py` |

##### `compile` (`/usr/lib/python3.11/re/_compiler.py`)

| Change | Delta |             % | Samples | Callee  | Location                              |
| -----: | ----: | ------------: | ------: | ------- | ------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_code` | `/usr/lib/python3.11/re/_compiler.py` |

##### `compile` (`/usr/lib/python3.11/re/__init__.py`)

| Change | Delta |             % | Samples | Callee     | Location                             |
| -----: | ----: | ------------: | ------: | ---------- | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_compile` | `/usr/lib/python3.11/re/__init__.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|  Change | Delta |             % | Samples | Callee              | Location                                               |
| ------: | ----: | ------------: | ------: | ------------------- | ------------------------------------------------------ |
|  -21.3% |   -17 |        100.0% | 80 → 63 | `visit_default`     | `/venv/lib/python3.11/site-packages/black/nodes.py`    |
|  -38.5% |    -5 | 16.3% → 12.7% |  13 → 8 | `generate_comments` | `/venv/lib/python3.11/site-packages/black/comments.py` |
| removed |    -3 |   3.8% → 0.0% |   3 → 0 | `line`              | `/venv/lib/python3.11/site-packages/black/linegen.py`  |
|   +7.7% |    +2 | 32.5% → 44.4% | 26 → 28 | `append`            | `/venv/lib/python3.11/site-packages/black/lines.py`    |
|     new |    +1 |   0.0% → 1.6% |   0 → 1 | `any_open_brackets` | `/venv/lib/python3.11/site-packages/black/brackets.py` |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

| Change | Delta |              % | Samples | Callee              | Location                                              |
| -----: | ----: | -------------: | ------: | ------------------- | ----------------------------------------------------- |
| -21.3% |   -17 |         100.0% | 80 → 63 | `visit_default`     | `/venv/lib/python3.11/site-packages/black/linegen.py` |
| -20.3% |   -16 | 98.8% → 100.0% | 79 → 63 | `visit_stmt`        | `/venv/lib/python3.11/site-packages/black/linegen.py` |
| -20.8% |   -16 |  96.3% → 96.8% | 77 → 61 | `visit_suite`       | `/venv/lib/python3.11/site-packages/black/linegen.py` |
| -17.6% |   -13 |  92.5% → 96.8% | 74 → 61 | `visit_funcdef`     | `/venv/lib/python3.11/site-packages/black/linegen.py` |
| -12.7% |    -7 |  68.8% → 76.2% | 55 → 48 | `visit_simple_stmt` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

| Change | Delta |      % | Samples | Callee  | Location                                            |
| -----: | ----: | -----: | ------: | ------- | --------------------------------------------------- |
| -21.3% |   -17 | 100.0% | 80 → 63 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |             % | Samples | Callee                       | Location                                              |
| -----: | ----: | ------------: | ------: | ---------------------------- | ----------------------------------------------------- |
| -19.5% |   -15 | 97.5% → 98.4% | 77 → 62 | `visit`                      | `/venv/lib/python3.11/site-packages/black/nodes.py`   |
| -53.8% |    -7 |  16.5% → 9.5% |  13 → 6 | `normalize_invisible_parens` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit_suite` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |      % | Samples | Callee          | Location                                              |
| -----: | ----: | -----: | ------: | --------------- | ----------------------------------------------------- |
| -20.8% |   -16 | 100.0% | 77 → 61 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `assert_stable` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |              % | Samples | Callee             | Location                                               |
| -----: | ----: | -------------: | ------: | ------------------ | ------------------------------------------------------ |
| -22.7% |   -15 | 98.5% → 100.0% | 66 → 51 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `check_stability_and_equivalence` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |             % | Samples | Callee          | Location                                               |
| -----: | ----: | ------------: | ------: | --------------- | ------------------------------------------------------ |
| -23.9% |   -16 | 73.6% → 68.0% | 67 → 51 | `assert_stable` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |      % | Samples | Callee  | Location                                            |
| -----: | ----: | -----: | ------: | ------- | --------------------------------------------------- |
| -17.6% |   -13 | 100.0% | 74 → 61 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `format_file_contents` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |             % |   Samples | Callee                            | Location                                               |
| -----: | ----: | ------------: | --------: | --------------------------------- | ------------------------------------------------------ |
| -17.6% |   -16 | 39.2% → 33.8% |   91 → 75 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py` |
|  +4.3% |    +6 | 60.8% → 66.2% | 141 → 147 | `format_str`                      | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `format_file_in_place` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % |   Samples | Callee                 | Location                                               |
| -----: | ----: | -----: | --------: | ---------------------- | ------------------------------------------------------ |
|  -4.3% |   -10 | 100.0% | 232 → 222 | `format_file_contents` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `reformat_one` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % |   Samples | Callee                 | Location                                               |
| -----: | ----: | -----: | --------: | ---------------------- | ------------------------------------------------------ |
|  -4.3% |   -10 | 100.0% | 232 → 222 | `format_file_in_place` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % |   Samples | Callee         | Location                                               |
| -----: | ----: | -----: | --------: | -------------- | ------------------------------------------------------ |
|  -4.3% |   -10 | 100.0% | 232 → 222 | `reformat_one` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`)

| Change | Delta |      % |   Samples | Callee | Location                                               |
| -----: | ----: | -----: | --------: | ------ | ------------------------------------------------------ |
|  -4.3% |   -10 | 100.0% | 232 → 222 | `main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`)

| Change | Delta |      % |   Samples | Callee     | Location                                                 |
| -----: | ----: | -----: | --------: | ---------- | -------------------------------------------------------- |
|  -4.3% |   -10 | 100.0% | 232 → 222 | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py` |
|  -4.3% |   -10 | 100.0% | 232 → 222 | `invoke`   | `/venv/lib/python3.11/site-packages/click/core.py`       |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py`)

| Change | Delta |      % |   Samples | Callee   | Location                                           |
| -----: | ----: | -----: | --------: | -------- | -------------------------------------------------- |
|  -4.3% |   -10 | 100.0% | 232 → 222 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py`)

| Change | Delta |      % |   Samples | Callee | Location                                           |
| -----: | ----: | -----: | --------: | ------ | -------------------------------------------------- |
|  -4.3% |   -10 | 100.0% | 232 → 222 | `main` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % |   Samples | Callee     | Location                                           |
| -----: | ----: | -----: | --------: | ---------- | -------------------------------------------------- |
|  -4.3% |   -10 | 100.0% | 232 → 222 | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`)

| Change | Delta |      % |   Samples | Callee         | Location                                               |
| -----: | ----: | -----: | --------: | -------------- | ------------------------------------------------------ |
|  -4.3% |   -10 | 100.0% | 232 → 222 | `patched_main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `_run_code` (`<frozen runpy>`)

| Change | Delta |      % |   Samples | Callee     | Location                                               |
| -----: | ----: | -----: | --------: | ---------- | ------------------------------------------------------ |
|  -4.3% |   -10 | 100.0% | 232 → 222 | `<module>` | `/venv/lib/python3.11/site-packages/black/__main__.py` |

##### `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |             % | Samples | Callee              | Location                                              |
| -----: | ----: | ------------: | ------: | ------------------- | ----------------------------------------------------- |
| -21.3% |   -17 | 38.6% → 31.8% | 80 → 63 | `visit`             | `/venv/lib/python3.11/site-packages/black/nodes.py`   |
| -85.7% |    -6 |   3.4% → 0.5% |   7 → 1 | `__str__`           | `/venv/lib/python3.11/site-packages/black/lines.py`   |
|  +7.5% |    +6 | 38.6% → 43.4% | 80 → 86 | `lib2to3_parse`     | `/venv/lib/python3.11/site-packages/black/parsing.py` |
| +27.8% |    +5 |  8.7% → 11.6% | 18 → 23 | `transform_line`    | `/venv/lib/python3.11/site-packages/black/linegen.py` |
| -42.9% |    -3 |   3.4% → 2.0% |   7 → 4 | `maybe_empty_lines` | `/venv/lib/python3.11/site-packages/black/lines.py`   |

##### `_run_module_as_main` (`<frozen runpy>`)

| Change | Delta |              % |   Samples | Callee                | Location         |
| -----: | ----: | -------------: | --------: | --------------------- | ---------------- |
|  -4.3% |   -10 | 100.0% → 98.2% | 232 → 222 | `_run_code`           | `<frozen runpy>` |
|    new |    +4 |    0.0% → 1.8% |     0 → 4 | `_get_module_details` | `<frozen runpy>` |

##### `debug` (`/usr/lib/python3.11/logging/__init__.py`)

|  Change | Delta |            % | Samples | Callee         | Location                                  |
| ------: | ----: | -----------: | ------: | -------------- | ----------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `isEnabledFor` | `/usr/lib/python3.11/logging/__init__.py` |

##### `__init__` (`<string>`)

| Change | Delta |              % | Samples | Callee     | Location   |
| -----: | ----: | -------------: | ------: | ---------- | ---------- |
| -66.7% |    -2 | 42.9% → 100.0% |   3 → 1 | `__init__` | `<string>` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

Common call stack: `format_file_contents` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_as_main`

|  Change | Delta |           % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| +533.3% |   +16 | 1.2% → 8.2% |  3 → 19 | `push` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| +175.0% |    +7 | 1.6% → 4.8% |  4 → 11 | `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`) ← `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_tokens` ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| +125.0% |    +5 | 1.6% → 3.9% |   4 → 9 | `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `detect_target_versions` ← `_format_str_once` ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| +500.0% |    +5 | 0.4% → 2.6% |   1 → 6 | `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`) ← `mark` ← `append` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  +57.1% |    +4 | 2.9% → 4.8% |  7 → 11 | `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`) ← `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_tokens` ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|     new |    +4 | 0.0% → 1.7% |   0 → 4 | `__str__` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `line_to_string` ← `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|     new |    +3 | 0.0% → 1.3% |   0 → 3 | `__new__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `convert` ← `shift` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|     new |    +3 | 0.0% → 1.3% |   0 → 3 | `__init__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `convert` ← `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|     new |    +3 | 0.0% → 1.3% |   0 → 3 | `_stringify_ast_with_new_parent` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_stringify_ast` ← `assert_equivalent` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|     new |    +3 | 0.0% → 1.3% |   0 → 3 | `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`) ← `mark` ← `append` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| +200.0% |    +2 | 0.4% → 1.3% |   1 → 3 | `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| +200.0% |    +2 | 0.4% → 1.3% |   1 → 3 | `contains_implicit_multiline_string_with_comments` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| +200.0% |    +2 | 0.4% → 1.3% |   1 → 3 | `run_transformer` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `transform_line` ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  +40.0% |    +2 | 2.1% → 3.0% |   5 → 7 | `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| +100.0% |    +2 | 0.8% → 1.7% |   2 → 4 | `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `assert_equivalent` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|     new |    +2 | 0.0% → 0.9% |   0 → 2 | `type_repr` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|     new |    +2 | 0.0% → 0.9% |   0 → 2 | `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_tokens` ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|     new |    +2 | 0.0% → 0.9% |   0 → 2 | `normalize_numeric_literal` (`/venv/lib/python3.11/site-packages/black/numerics.py`) ← `visit_NUMBER` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` |
|     new |    +2 | 0.0% → 0.9% |   0 → 2 | `prefix` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `_maybe_empty_lines` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `maybe_empty_lines` ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|     new |    +2 | 0.0% → 0.9% |   0 → 2 | `__str__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `__str__` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `line_to_string` ← `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `run_transformer` ← `transform_line` ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |

### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

Common call stack: `format_file_contents` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_as_main`

|  Change | Delta |           % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ------: | ----: | ----------: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -88.9% |    -8 | 3.7% → 0.4% |   9 → 1 | `<genexpr>` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`) ← `is_fstring_start` ← `generate_tokens` ← `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_tokens` ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  -66.7% |    -4 | 2.5% → 0.9% |   6 → 2 | `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  -80.0% |    -4 | 2.1% → 0.4% |   5 → 1 | `__str__` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| removed |    -3 | 1.2% → 0.0% |   3 → 0 | `__init__` (`<string>`) ← `maybe_empty_lines` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  -17.6% |    -3 | 7.0% → 6.1% | 17 → 14 | `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  -75.0% |    -3 | 1.6% → 0.4% |   4 → 1 | `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `assert_equivalent` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| removed |    -3 | 1.2% → 0.0% |   3 → 0 | `__new__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `convert` ← `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| removed |    -3 | 1.2% → 0.0% |   3 → 0 | `pre_order` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `pre_order` ← `pre_order` ← `pre_order` ← `pre_order` ← `pre_order` ← `pre_order` ← `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `detect_target_versions` ← `_format_str_once` ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  -75.0% |    -3 | 1.6% → 0.4% |   4 → 1 | `convert` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| removed |    -3 | 1.2% → 0.0% |   3 → 0 | `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| removed |    -2 | 0.8% → 0.0% |   2 → 0 | `generate_comments` (`/venv/lib/python3.11/site-packages/black/comments.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| removed |    -2 | 0.8% → 0.0% |   2 → 0 | `__str__` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| removed |    -2 | 0.8% → 0.0% |   2 → 0 | `maybe_decrement_after_lambda_arguments` (`/venv/lib/python3.11/site-packages/black/brackets.py`) ← `mark` ← `append` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                 |
| removed |    -2 | 0.8% → 0.0% |   2 → 0 | `append` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                    |
| removed |    -2 | 0.8% → 0.0% |   2 → 0 | `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`) ← `mark` ← `append` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| removed |    -2 | 0.8% → 0.0% |   2 → 0 | `generate_comments` (`/venv/lib/python3.11/site-packages/black/comments.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                  |
| removed |    -2 | 0.8% → 0.0% |   2 → 0 | `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| removed |    -2 | 0.8% → 0.0% |   2 → 0 | `generate_comments` (`/venv/lib/python3.11/site-packages/black/comments.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| removed |    -2 | 0.8% → 0.0% |   2 → 0 | `hug_power_op` (`/venv/lib/python3.11/site-packages/black/trans.py`) ← `run_transformer` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `transform_line` ← `run_transformer` ← `transform_line` ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| removed |    -2 | 0.8% → 0.0% |   2 → 0 | `visit_default` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` |
