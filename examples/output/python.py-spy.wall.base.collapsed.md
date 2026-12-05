# Sampling profile

Collected 203 samples.

| Category         |     % | Samples |
| ---------------- | ----: | ------: |
| Third-party      | 85.7% |     174 |
| Standard library | 10.8% |      22 |
| Unknown          |  3.4% |       7 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 196 samples (96.6%) _run_module_as_main at <frozen runpy>
│   ├── … 190 samples (93.6%) format_file_contents at /venv/lib/python3.11/site-packages/black/__init__.py
│   │   ├── 118 samples (58.1%) format_str
│   │   │   └── 118 samples (58.1%) _format_str_once
│   │   │       ├── 52 samples (25.6%, self 1.0%) visit at /venv/lib/python3.11/site-packages/black/nodes.py
│   │   │       │   ├── … 40 samples (19.7%, self 2.5%) visit_default at /venv/lib/python3.11/site-packages/black/linegen.py
│   │   │       │   │   ├── 32 samples (15.8%, self 2.0%, self 4.4% globally) append at /venv/lib/python3.11/site-packages/black/lines.py
│   │   │       │   │   │   ├── 15 samples (7.4%, self 3.0%) mark at /venv/lib/python3.11/site-packages/black/brackets.py
│   │   │       │   │   │   │   └── 9 samples (4.4%, self 5.4% globally) is_split_before_delimiter
│   │   │       │   │   │   └── 13 samples (6.4%, self 2.0%) whitespace at /venv/lib/python3.11/site-packages/black/nodes.py
│   │   │       │   │   │       ├── 6 samples (3.0%) prev_sibling at /venv/lib/python3.11/site-packages/blib2to3/pytree.py
│   │   │       │   │   │       │   └── 6 samples (3.0%, self 3.9% globally) update_sibling_maps
│   │   │       │   │   │       └── 3 samples (1.5%) preceding_leaf …
│   │   │       │   │   └── 3 samples (1.5%, self 1.0%) generate_comments at /venv/lib/python3.11/site-packages/black/comments.py
│   │   │       │   └── 10 samples (4.9%) 5 more callees, led by (1.5%) visit_STRING at /venv/lib/python3.11/site-packages/black/linegen.py
│   │   │       ├── … 39 samples (19.2%, self 1.5%) parse_tokens at /venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py
│   │   │       │   ├── 22 samples (10.8%) addtoken at /venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py
│   │   │       │   │   └── 22 samples (10.8%, self 4.4%, self 6.4% globally) _addtoken
│   │   │       │   │       ├── 3 samples (1.5%) push
│   │   │       │   │       └── 10 samples (4.9%) 2 more callees, led by (3.0%) pop
│   │   │       │   └── 14 samples (6.9%) __next__
│   │   │       │       └── 14 samples (6.9%, self 3.4%, self 5.9% globally) generate_tokens at /venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py
│   │   │       │           └── 7 samples (3.4%) is_fstring_start
│   │   │       │               └── 7 samples (3.4%) <genexpr>
│   │   │       ├── 7 samples (3.4%) maybe_empty_lines at /venv/lib/python3.11/site-packages/black/lines.py
│   │   │       │   └── 6 samples (3.0%, self 2.0%) _maybe_empty_lines
│   │   │       │       └── 1 sample (0.5%) is_docstring
│   │   │       ├── 6 samples (3.0%) detect_target_versions
│   │   │       │   └── 6 samples (3.0%, self 1.5%, self 2.5% globally) get_features_used
│   │   │       │       └── 3 samples (1.5%) pre_order at /venv/lib/python3.11/site-packages/blib2to3/pytree.py
│   │   │       └── 14 samples (6.9%) 3 more callees, led by (5.9%) transform_line at /venv/lib/python3.11/site-packages/black/linegen.py
│   │   └── 72 samples (35.5%) check_stability_and_equivalence
│   │       ├── 51 samples (25.1%) assert_stable
│   │       │   └── 51 samples (25.1%) _format_str_once
│   │       │       └── 51 samples (25.1%) 8 more callees, led by (8.9%) visit at /venv/lib/python3.11/site-packages/black/nodes.py
│   │       └── 20 samples (9.9%) assert_equivalent
│   │           ├── … 12 samples (5.9%) parse at /usr/lib/python3.11/ast.py
│   │           └── 7 samples (3.4%) _stringify_ast at /venv/lib/python3.11/site-packages/black/parsing.py
│   └── 6 samples (3.0%) _get_module_details …
└── 7 samples (3.4%) (no call stack)
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|    % | Samples | Function                    | Location                                                        |
| ---: | ------: | --------------------------- | --------------------------------------------------------------- |
| 6.4% |      13 | `_addtoken`                 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
| 5.9% |      12 | `generate_tokens`           | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |
| 5.9% |      12 | `parse`                     | `/usr/lib/python3.11/ast.py`                                    |
| 5.4% |      11 | `is_split_before_delimiter` | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
| 4.4% |       9 | `append`                    | `/venv/lib/python3.11/site-packages/black/lines.py`             |
| 3.9% |       8 | `update_sibling_maps`       | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 3.4% |       7 | `_stringify_ast`            | `/venv/lib/python3.11/site-packages/black/parsing.py`           |
| 3.4% |       7 | `(no call stack)`           | `<unknown>`                                                     |
| 3.4% |       7 | `<genexpr>`                 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |
| 3.0% |       6 | `mark`                      | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
| 2.5% |       5 | `visit_default`             | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
| 2.5% |       5 | `_maybe_empty_lines`        | `/venv/lib/python3.11/site-packages/black/lines.py`             |
| 2.5% |       5 | `get_features_used`         | `/venv/lib/python3.11/site-packages/black/__init__.py`          |
| 2.0% |       4 | `__new__`                   | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 2.0% |       4 | `whitespace`                | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
| 2.0% |       4 | `transform_line`            | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
| 2.0% |       4 | `type_repr`                 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 2.0% |       4 | `is_line_short_enough`      | `/venv/lib/python3.11/site-packages/black/lines.py`             |
| 1.5% |       3 | `parse_tokens`              | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`   |
| 1.5% |       3 | `visit`                     | `/venv/lib/python3.11/site-packages/black/nodes.py`             |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Third-party

|    % | Samples | Function                    | Location                                                        |
| ---: | ------: | --------------------------- | --------------------------------------------------------------- |
| 6.4% |      13 | `_addtoken`                 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
| 5.9% |      12 | `generate_tokens`           | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |
| 5.4% |      11 | `is_split_before_delimiter` | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
| 4.4% |       9 | `append`                    | `/venv/lib/python3.11/site-packages/black/lines.py`             |
| 3.9% |       8 | `update_sibling_maps`       | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 3.4% |       7 | `_stringify_ast`            | `/venv/lib/python3.11/site-packages/black/parsing.py`           |
| 3.4% |       7 | `<genexpr>`                 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |
| 3.0% |       6 | `mark`                      | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
| 2.5% |       5 | `visit_default`             | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
| 2.5% |       5 | `_maybe_empty_lines`        | `/venv/lib/python3.11/site-packages/black/lines.py`             |
| 2.5% |       5 | `get_features_used`         | `/venv/lib/python3.11/site-packages/black/__init__.py`          |
| 2.0% |       4 | `__new__`                   | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 2.0% |       4 | `whitespace`                | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
| 2.0% |       4 | `transform_line`            | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
| 2.0% |       4 | `type_repr`                 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 2.0% |       4 | `is_line_short_enough`      | `/venv/lib/python3.11/site-packages/black/lines.py`             |
| 1.5% |       3 | `parse_tokens`              | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`   |
| 1.5% |       3 | `visit`                     | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
| 1.5% |       3 | `line`                      | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
| 1.5% |       3 | `convert`                   | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |

##### Standard library

|    % | Samples | Function      | Location                             |
| ---: | ------: | ------------- | ------------------------------------ |
| 5.9% |      12 | `parse`       | `/usr/lib/python3.11/ast.py`         |
| 1.5% |       3 | `_type_check` | `/usr/lib/python3.11/typing.py`      |
| 1.0% |       2 | `_parse`      | `/usr/lib/python3.11/re/_parser.py`  |
| 0.5% |       1 | `__getitem__` | `/usr/lib/python3.11/typing.py`      |
| 0.5% |       1 | `inner`       | `/usr/lib/python3.11/typing.py`      |
| 0.5% |       1 | `search`      | `/usr/lib/python3.11/re/__init__.py` |
| 0.5% |       1 | `replace`     | `/usr/lib/python3.11/dataclasses.py` |
| 0.5% |       1 | `__len__`     | `/usr/lib/python3.11/re/_parser.py`  |

##### Unknown

|    % | Samples | Function          | Location    |
| ---: | ------: | ----------------- | ----------- |
| 3.4% |       7 | `(no call stack)` | `<unknown>` |

#### Lines

Lines with the largest contribution to each function's self samples.

##### `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|     % | Samples | Location                                                         |
| ----: | ------: | ---------------------------------------------------------------- |
| 23.1% |       3 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:314` |
| 15.4% |       2 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:298` |
|  7.7% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:326` |
|  7.7% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:303` |
|  7.7% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:292` |

##### `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

|     % | Samples | Location                                                             |
| ----: | ------: | -------------------------------------------------------------------- |
| 66.7% |       8 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:875`  |
|  8.3% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:1043` |
|  8.3% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:877`  |
|  8.3% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:692`  |
|  8.3% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:614`  |

##### `parse` (`/usr/lib/python3.11/ast.py`)

|      % | Samples | Location                        |
| -----: | ------: | ------------------------------- |
| 100.0% |      12 | `/usr/lib/python3.11/ast.py:50` |

##### `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|     % | Samples | Location                                                   |
| ----: | ------: | ---------------------------------------------------------- |
| 90.9% |      10 | `/venv/lib/python3.11/site-packages/black/brackets.py:240` |
|  9.1% |       1 | `/venv/lib/python3.11/site-packages/black/brackets.py:270` |

##### `append` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|     % | Samples | Location                                               |
| ----: | ------: | ------------------------------------------------------ |
| 33.3% |       3 | `/venv/lib/python3.11/site-packages/black/lines.py:85` |
| 22.2% |       2 | `/venv/lib/python3.11/site-packages/black/lines.py:79` |
| 22.2% |       2 | `/venv/lib/python3.11/site-packages/black/lines.py:97` |
| 11.1% |       1 | `/venv/lib/python3.11/site-packages/black/lines.py:91` |
| 11.1% |       1 | `/venv/lib/python3.11/site-packages/black/lines.py:96` |

##### `update_sibling_maps` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|     % | Samples | Location                                                    |
| ----: | ------: | ----------------------------------------------------------- |
| 75.0% |       6 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:376` |
| 25.0% |       2 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:377` |

##### `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|     % | Samples | Location                                                  |
| ----: | ------: | --------------------------------------------------------- |
| 28.6% |       2 | `/venv/lib/python3.11/site-packages/black/parsing.py:214` |
| 28.6% |       2 | `/venv/lib/python3.11/site-packages/black/parsing.py:193` |
| 14.3% |       1 | `/venv/lib/python3.11/site-packages/black/parsing.py:185` |
| 14.3% |       1 | `/venv/lib/python3.11/site-packages/black/parsing.py:213` |
| 14.3% |       1 | `/venv/lib/python3.11/site-packages/black/parsing.py:176` |

##### `<genexpr>` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

|      % | Samples | Location                                                            |
| -----: | ------: | ------------------------------------------------------------------- |
| 100.0% |       7 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:471` |

##### `mark` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|     % | Samples | Location                                                   |
| ----: | ------: | ---------------------------------------------------------- |
| 33.3% |       2 | `/venv/lib/python3.11/site-packages/black/brackets.py:112` |
| 16.7% |       1 | `/venv/lib/python3.11/site-packages/black/brackets.py:127` |
| 16.7% |       1 | `/venv/lib/python3.11/site-packages/black/brackets.py:121` |
| 16.7% |       1 | `/venv/lib/python3.11/site-packages/black/brackets.py:113` |
| 16.7% |       1 | `/venv/lib/python3.11/site-packages/black/brackets.py:98`  |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|     % | Samples | Location                                                  |
| ----: | ------: | --------------------------------------------------------- |
| 40.0% |       2 | `/venv/lib/python3.11/site-packages/black/linegen.py:136` |
| 40.0% |       2 | `/venv/lib/python3.11/site-packages/black/linegen.py:158` |
| 20.0% |       1 | `/venv/lib/python3.11/site-packages/black/linegen.py:134` |

##### `_maybe_empty_lines` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|     % | Samples | Location                                                |
| ----: | ------: | ------------------------------------------------------- |
| 60.0% |       3 | `/venv/lib/python3.11/site-packages/black/lines.py:679` |
| 20.0% |       1 | `/venv/lib/python3.11/site-packages/black/lines.py:685` |
| 20.0% |       1 | `/venv/lib/python3.11/site-packages/black/lines.py:619` |

##### `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|     % | Samples | Location                                                    |
| ----: | ------: | ----------------------------------------------------------- |
| 40.0% |       2 | `/venv/lib/python3.11/site-packages/black/__init__.py:1440` |
| 20.0% |       1 | `/venv/lib/python3.11/site-packages/black/__init__.py:1386` |
| 20.0% |       1 | `/venv/lib/python3.11/site-packages/black/__init__.py:1443` |
| 20.0% |       1 | `/venv/lib/python3.11/site-packages/black/__init__.py:1424` |

##### `__new__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|      % | Samples | Location                                                   |
| -----: | ------: | ---------------------------------------------------------- |
| 100.0% |       4 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:84` |

##### `whitespace` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|     % | Samples | Location                                                |
| ----: | ------: | ------------------------------------------------------- |
| 25.0% |       1 | `/venv/lib/python3.11/site-packages/black/nodes.py:272` |
| 25.0% |       1 | `/venv/lib/python3.11/site-packages/black/nodes.py:203` |
| 25.0% |       1 | `/venv/lib/python3.11/site-packages/black/nodes.py:277` |
| 25.0% |       1 | `/venv/lib/python3.11/site-packages/black/nodes.py:365` |

##### `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|     % | Samples | Location                                                  |
| ----: | ------: | --------------------------------------------------------- |
| 50.0% |       2 | `/venv/lib/python3.11/site-packages/black/linegen.py:714` |
| 25.0% |       1 | `/venv/lib/python3.11/site-packages/black/linegen.py:635` |
| 25.0% |       1 | `/venv/lib/python3.11/site-packages/black/linegen.py:651` |

##### `type_repr` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|     % | Samples | Location                                                   |
| ----: | ------: | ---------------------------------------------------------- |
| 50.0% |       2 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:42` |
| 50.0% |       2 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:40` |

##### `is_line_short_enough` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|     % | Samples | Location                                                |
| ----: | ------: | ------------------------------------------------------- |
| 75.0% |       3 | `/venv/lib/python3.11/site-packages/black/lines.py:818` |
| 25.0% |       1 | `/venv/lib/python3.11/site-packages/black/lines.py:822` |

##### `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|     % | Samples | Location                                                          |
| ----: | ------: | ----------------------------------------------------------------- |
| 66.7% |       2 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py:172` |
| 33.3% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py:167` |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|     % | Samples | Location                                                |
| ----: | ------: | ------------------------------------------------------- |
| 66.7% |       2 | `/venv/lib/python3.11/site-packages/black/nodes.py:181` |
| 33.3% |       1 | `/venv/lib/python3.11/site-packages/black/nodes.py:176` |

##### `line` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|     % | Samples | Location                                                  |
| ----: | ------: | --------------------------------------------------------- |
| 33.3% |       1 | `/venv/lib/python3.11/site-packages/black/linegen.py:132` |
| 33.3% |       1 | `/venv/lib/python3.11/site-packages/black/linegen.py:118` |
| 33.3% |       1 | `/venv/lib/python3.11/site-packages/black/linegen.py:131` |

##### `convert` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|     % | Samples | Location                                                    |
| ----: | ------: | ----------------------------------------------------------- |
| 33.3% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:495` |
| 33.3% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:494` |
| 33.3% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:503` |

##### `_type_check` (`/usr/lib/python3.11/typing.py`)

|      % | Samples | Location                            |
| -----: | ------: | ----------------------------------- |
| 100.0% |       3 | `/usr/lib/python3.11/typing.py:186` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py`)

|      % | Samples | Location                                |
| -----: | ------: | --------------------------------------- |
| 100.0% |       2 | `/usr/lib/python3.11/re/_parser.py:594` |

##### `__getitem__` (`/usr/lib/python3.11/typing.py`)

|      % | Samples | Location                            |
| -----: | ------: | ----------------------------------- |
| 100.0% |       1 | `/usr/lib/python3.11/typing.py:470` |

##### `inner` (`/usr/lib/python3.11/typing.py`)

|      % | Samples | Location                            |
| -----: | ------: | ----------------------------------- |
| 100.0% |       1 | `/usr/lib/python3.11/typing.py:341` |

##### `search` (`/usr/lib/python3.11/re/__init__.py`)

|      % | Samples | Location                                 |
| -----: | ------: | ---------------------------------------- |
| 100.0% |       1 | `/usr/lib/python3.11/re/__init__.py:173` |

##### `replace` (`/usr/lib/python3.11/dataclasses.py`)

|      % | Samples | Location                                  |
| -----: | ------: | ----------------------------------------- |
| 100.0% |       1 | `/usr/lib/python3.11/dataclasses.py:1491` |

##### `__len__` (`/usr/lib/python3.11/re/_parser.py`)

|      % | Samples | Location                                |
| -----: | ------: | --------------------------------------- |
| 100.0% |       1 | `/usr/lib/python3.11/re/_parser.py:159` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|      % | Samples | Caller     | Location                                                     |
| -----: | ------: | ---------- | ------------------------------------------------------------ |
| 100.0% |      13 | `addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

|      % | Samples | Caller     | Location                                                      |
| -----: | ------: | ---------- | ------------------------------------------------------------- |
| 100.0% |      12 | `__next__` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

|      % | Samples | Caller                  | Location                                              |
| -----: | ------: | ----------------------- | ----------------------------------------------------- |
| 100.0% |      12 | `_parse_single_version` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|      % | Samples | Caller | Location                                               |
| -----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% |      11 | `mark` | `/venv/lib/python3.11/site-packages/black/brackets.py` |

##### `append` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|      % | Samples | Caller          | Location                                              |
| -----: | ------: | --------------- | ----------------------------------------------------- |
| 100.0% |       9 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `update_sibling_maps` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|      % | Samples | Caller         | Location                                                |
| -----: | ------: | -------------- | ------------------------------------------------------- |
| 100.0% |       8 | `prev_sibling` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|     % | Samples | Caller                           | Location                                               |
| ----: | ------: | -------------------------------- | ------------------------------------------------------ |
| 71.4% |       5 | `_stringify_ast_with_new_parent` | `/venv/lib/python3.11/site-packages/black/parsing.py`  |
| 28.6% |       2 | `assert_equivalent`              | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `<genexpr>` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

|      % | Samples | Caller             | Location                                                        |
| -----: | ------: | ------------------ | --------------------------------------------------------------- |
| 100.0% |       7 | `is_fstring_start` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |

##### `mark` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|      % | Samples | Caller   | Location                                            |
| -----: | ------: | -------- | --------------------------------------------------- |
| 100.0% |       6 | `append` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Caller  | Location                                            |
| -----: | ------: | ------- | --------------------------------------------------- |
| 100.0% |       5 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `_maybe_empty_lines` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|      % | Samples | Caller              | Location                                            |
| -----: | ------: | ------------------- | --------------------------------------------------- |
| 100.0% |       5 | `maybe_empty_lines` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller                   | Location                                               |
| -----: | ------: | ------------------------ | ------------------------------------------------------ |
| 100.0% |       5 | `detect_target_versions` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `__new__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|     % | Samples | Caller                | Location                                                |
| ----: | ------: | --------------------- | ------------------------------------------------------- |
| 75.0% |       3 | `convert`             | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |
| 25.0% |       1 | `wrap_in_parentheses` | `/venv/lib/python3.11/site-packages/black/nodes.py`     |

##### `whitespace` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % | Samples | Caller   | Location                                            |
| -----: | ------: | -------- | --------------------------------------------------- |
| 100.0% |       4 | `append` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Caller             | Location                                               |
| -----: | ------: | ------------------ | ------------------------------------------------------ |
| 100.0% |       4 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `type_repr` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|      % | Samples | Caller  | Location                                            |
| -----: | ------: | ------- | --------------------------------------------------- |
| 100.0% |       4 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `is_line_short_enough` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|      % | Samples | Caller           | Location                                              |
| -----: | ------: | ---------------- | ----------------------------------------------------- |
| 100.0% |       4 | `transform_line` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|      % | Samples | Caller         | Location                                                      |
| -----: | ------: | -------------- | ------------------------------------------------------------- |
| 100.0% |       3 | `parse_string` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|     % | Samples | Caller          | Location                                              |
| ----: | ------: | --------------- | ----------------------------------------------------- |
| 66.7% |       2 | `visit_default` | `/venv/lib/python3.11/site-packages/black/nodes.py`   |
| 33.3% |       1 | `visit_stmt`    | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `line` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|     % | Samples | Caller              | Location                                              |
| ----: | ------: | ------------------- | ----------------------------------------------------- |
| 66.7% |       2 | `visit_DEDENT`      | `/venv/lib/python3.11/site-packages/black/linegen.py` |
| 33.3% |       1 | `visit_simple_stmt` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `convert` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|     % | Samples | Caller  | Location                                                     |
| ----: | ------: | ------- | ------------------------------------------------------------ |
| 66.7% |       2 | `shift` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |
| 33.3% |       1 | `pop`   | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `_type_check` (`/usr/lib/python3.11/typing.py`)

|      % | Samples | Caller     | Location                        |
| -----: | ------: | ---------- | ------------------------------- |
| 100.0% |       3 | `__init__` | `/usr/lib/python3.11/typing.py` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py`)

|      % | Samples | Caller       | Location                            |
| -----: | ------: | ------------ | ----------------------------------- |
| 100.0% |       2 | `_parse_sub` | `/usr/lib/python3.11/re/_parser.py` |

##### `__getitem__` (`/usr/lib/python3.11/typing.py`)

|      % | Samples | Caller         | Location                                            |
| -----: | ------: | -------------- | --------------------------------------------------- |
| 100.0% |       1 | `hug_power_op` | `/venv/lib/python3.11/site-packages/black/trans.py` |

##### `inner` (`/usr/lib/python3.11/typing.py`)

|      % | Samples | Caller           | Location                                              |
| -----: | ------: | ---------------- | ----------------------------------------------------- |
| 100.0% |       1 | `transform_line` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `search` (`/usr/lib/python3.11/re/__init__.py`)

|      % | Samples | Caller         | Location                                              |
| -----: | ------: | -------------- | ----------------------------------------------------- |
| 100.0% |       1 | `visit_STRING` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `replace` (`/usr/lib/python3.11/dataclasses.py`)

|      % | Samples | Caller                                  | Location                                              |
| -----: | ------: | --------------------------------------- | ----------------------------------------------------- |
| 100.0% |       1 | `_maybe_split_omitting_optional_parens` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `__len__` (`/usr/lib/python3.11/re/_parser.py`)

|      % | Samples | Caller        | Location                            |
| -----: | ------: | ------------- | ----------------------------------- |
| 100.0% |       1 | `__setitem__` | `/usr/lib/python3.11/re/_parser.py` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function                          | Location                                                 |
| ----: | ------: | --------------------------------- | -------------------------------------------------------- |
| 96.6% |     196 | `_run_module_as_main`             | `<frozen runpy>`                                         |
| 93.6% |     190 | `format_file_contents`            | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 93.6% |     190 | `format_file_in_place`            | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 93.6% |     190 | `reformat_one`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 93.6% |     190 | `main`                            | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 93.6% |     190 | `new_func`                        | `/venv/lib/python3.11/site-packages/click/decorators.py` |
| 93.6% |     190 | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py`       |
| 93.6% |     190 | `main`                            | `/venv/lib/python3.11/site-packages/click/core.py`       |
| 93.6% |     190 | `__call__`                        | `/venv/lib/python3.11/site-packages/click/core.py`       |
| 93.6% |     190 | `patched_main`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 93.6% |     190 | `<module>`                        | `/venv/lib/python3.11/site-packages/black/__main__.py`   |
| 93.6% |     190 | `_run_code`                       | `<frozen runpy>`                                         |
| 83.3% |     169 | `_format_str_once`                | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 58.1% |     118 | `format_str`                      | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 35.5% |      72 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 34.5% |      70 | `visit`                           | `/venv/lib/python3.11/site-packages/black/nodes.py`      |
| 34.5% |      70 | `visit_default`                   | `/venv/lib/python3.11/site-packages/black/nodes.py`      |
| 34.5% |      70 | `visit_default`                   | `/venv/lib/python3.11/site-packages/black/linegen.py`    |
| 34.0% |      69 | `visit_stmt`                      | `/venv/lib/python3.11/site-packages/black/linegen.py`    |
| 33.5% |      68 | `visit_funcdef`                   | `/venv/lib/python3.11/site-packages/black/linegen.py`    |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Third-party

|     % | Samples | Function                          | Location                                                 |
| ----: | ------: | --------------------------------- | -------------------------------------------------------- |
| 93.6% |     190 | `format_file_contents`            | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 93.6% |     190 | `format_file_in_place`            | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 93.6% |     190 | `reformat_one`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 93.6% |     190 | `main`                            | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 93.6% |     190 | `new_func`                        | `/venv/lib/python3.11/site-packages/click/decorators.py` |
| 93.6% |     190 | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py`       |
| 93.6% |     190 | `main`                            | `/venv/lib/python3.11/site-packages/click/core.py`       |
| 93.6% |     190 | `__call__`                        | `/venv/lib/python3.11/site-packages/click/core.py`       |
| 93.6% |     190 | `patched_main`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 93.6% |     190 | `<module>`                        | `/venv/lib/python3.11/site-packages/black/__main__.py`   |
| 83.3% |     169 | `_format_str_once`                | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 58.1% |     118 | `format_str`                      | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 35.5% |      72 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 34.5% |      70 | `visit`                           | `/venv/lib/python3.11/site-packages/black/nodes.py`      |
| 34.5% |      70 | `visit_default`                   | `/venv/lib/python3.11/site-packages/black/nodes.py`      |
| 34.5% |      70 | `visit_default`                   | `/venv/lib/python3.11/site-packages/black/linegen.py`    |
| 34.0% |      69 | `visit_stmt`                      | `/venv/lib/python3.11/site-packages/black/linegen.py`    |
| 33.5% |      68 | `visit_funcdef`                   | `/venv/lib/python3.11/site-packages/black/linegen.py`    |
| 33.0% |      67 | `visit_suite`                     | `/venv/lib/python3.11/site-packages/black/linegen.py`    |
| 26.1% |      53 | `visit_simple_stmt`               | `/venv/lib/python3.11/site-packages/black/linegen.py`    |

##### Standard library

|     % | Samples | Function                    | Location                                 |
| ----: | ------: | --------------------------- | ---------------------------------------- |
| 96.6% |     196 | `_run_module_as_main`       | `<frozen runpy>`                         |
| 93.6% |     190 | `_run_code`                 | `<frozen runpy>`                         |
|  5.9% |      12 | `parse`                     | `/usr/lib/python3.11/ast.py`             |
|  3.0% |       6 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`          |
|  3.0% |       6 | `exec_module`               | `<frozen importlib._bootstrap_external>` |
|  3.0% |       6 | `_load_unlocked`            | `<frozen importlib._bootstrap>`          |
|  3.0% |       6 | `_find_and_load_unlocked`   | `<frozen importlib._bootstrap>`          |
|  3.0% |       6 | `_find_and_load`            | `<frozen importlib._bootstrap>`          |
|  3.0% |       6 | `_get_module_details`       | `<frozen runpy>`                         |
|  1.5% |       3 | `_type_check`               | `/usr/lib/python3.11/typing.py`          |
|  1.5% |       3 | `__init__`                  | `/usr/lib/python3.11/typing.py`          |
|  1.5% |       3 | `_parse`                    | `/usr/lib/python3.11/re/_parser.py`      |
|  1.5% |       3 | `_parse_sub`                | `/usr/lib/python3.11/re/_parser.py`      |
|  1.5% |       3 | `parse`                     | `/usr/lib/python3.11/re/_parser.py`      |
|  1.5% |       3 | `compile`                   | `/usr/lib/python3.11/re/_compiler.py`    |
|  1.5% |       3 | `_compile`                  | `/usr/lib/python3.11/re/__init__.py`     |
|  1.5% |       3 | `compile`                   | `/usr/lib/python3.11/re/__init__.py`     |
|  0.5% |       1 | `__getitem__`               | `/usr/lib/python3.11/typing.py`          |
|  0.5% |       1 | `inner`                     | `/usr/lib/python3.11/typing.py`          |
|  0.5% |       1 | `search`                    | `/usr/lib/python3.11/re/__init__.py`     |

##### Unknown

|    % | Samples | Function          | Location    |
| ---: | ------: | ----------------- | ----------- |
| 3.4% |       7 | `(no call stack)` | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `format_file_contents` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller                 | Location                                               |
| -----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |     190 | `format_file_in_place` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `format_file_in_place` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller         | Location                                               |
| -----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% |     190 | `reformat_one` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `reformat_one` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller | Location                                               |
| -----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% |     190 | `main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller     | Location                                                 |
| -----: | ------: | ---------- | -------------------------------------------------------- |
| 100.0% |     190 | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`)

|      % | Samples | Caller   | Location                                           |
| -----: | ------: | -------- | -------------------------------------------------- |
| 100.0% |     190 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Caller   | Location                                           |
| -----: | ------: | -------- | -------------------------------------------------- |
| 100.0% |     190 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py` |
| 100.0% |     190 | `main`   | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Caller     | Location                                           |
| -----: | ------: | ---------- | -------------------------------------------------- |
| 100.0% |     190 | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Caller         | Location                                               |
| -----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% |     190 | `patched_main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller     | Location                                               |
| -----: | ------: | ---------- | ------------------------------------------------------ |
| 100.0% |     190 | `<module>` | `/venv/lib/python3.11/site-packages/black/__main__.py` |

##### `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`)

|      % | Samples | Caller      | Location         |
| -----: | ------: | ----------- | ---------------- |
| 100.0% |     190 | `_run_code` | `<frozen runpy>` |

##### `_run_code` (`<frozen runpy>`)

|      % | Samples | Caller                | Location         |
| -----: | ------: | --------------------- | ---------------- |
| 100.0% |     190 | `_run_module_as_main` | `<frozen runpy>` |

##### `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|     % | Samples | Caller          | Location                                               |
| ----: | ------: | --------------- | ------------------------------------------------------ |
| 69.8% |     118 | `format_str`    | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| 30.2% |      51 | `assert_stable` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `format_str` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller                 | Location                                               |
| -----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |     118 | `format_file_contents` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `check_stability_and_equivalence` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller                 | Location                                               |
| -----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |      72 | `format_file_contents` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % | Samples | Caller             | Location                                               |
| -----: | ------: | ------------------ | ------------------------------------------------------ |
| 100.0% |      70 | `visit_default`    | `/venv/lib/python3.11/site-packages/black/nodes.py`    |
| 100.0% |      70 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |
|  98.6% |      69 | `visit_stmt`       | `/venv/lib/python3.11/site-packages/black/linegen.py`  |
|  97.1% |      68 | `visit_funcdef`    | `/venv/lib/python3.11/site-packages/black/linegen.py`  |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % | Samples | Caller          | Location                                              |
| -----: | ------: | --------------- | ----------------------------------------------------- |
| 100.0% |      70 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Caller              | Location                                              |
| -----: | ------: | ------------------- | ----------------------------------------------------- |
| 100.0% |      70 | `visit`             | `/venv/lib/python3.11/site-packages/black/nodes.py`   |
|  95.7% |      67 | `visit_suite`       | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  74.3% |      52 | `visit_simple_stmt` | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  34.3% |      24 | `visit_power`       | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Caller  | Location                                            |
| -----: | ------: | ------- | --------------------------------------------------- |
| 100.0% |      69 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Caller  | Location                                            |
| -----: | ------: | ------- | --------------------------------------------------- |
| 100.0% |      68 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `visit_suite` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Caller  | Location                                            |
| -----: | ------: | ------- | --------------------------------------------------- |
| 100.0% |      67 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `visit_simple_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Caller  | Location                                            |
| -----: | ------: | ------- | --------------------------------------------------- |
| 100.0% |      53 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

|      % | Samples | Caller                  | Location                                              |
| -----: | ------: | ----------------------- | ----------------------------------------------------- |
| 100.0% |      12 | `_parse_single_version` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller        | Location                                 |
| -----: | ------: | ------------- | ---------------------------------------- |
| 100.0% |       6 | `exec_module` | `<frozen importlib._bootstrap_external>` |

##### `exec_module` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller           | Location                        |
| -----: | ------: | ---------------- | ------------------------------- |
| 100.0% |       6 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller                    | Location                        |
| -----: | ------: | ------------------------- | ------------------------------- |
| 100.0% |       6 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller           | Location                        |
| -----: | ------: | ---------------- | ------------------------------- |
| 100.0% |       6 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller                | Location                                                |
| -----: | ------: | --------------------- | ------------------------------------------------------- |
| 100.0% |       6 | `<module>`            | `/venv/lib/python3.11/site-packages/black/__init__.py`  |
| 100.0% |       6 | `_get_module_details` | `<frozen runpy>`                                        |
|  50.0% |       3 | `<module>`            | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |
|  50.0% |       3 | `<module>`            | `/venv/lib/python3.11/site-packages/black/strings.py`   |
|  50.0% |       3 | `<module>`            | `/venv/lib/python3.11/site-packages/black/nodes.py`     |

##### `_get_module_details` (`<frozen runpy>`)

|      % | Samples | Caller                | Location         |
| -----: | ------: | --------------------- | ---------------- |
| 100.0% |       6 | `_get_module_details` | `<frozen runpy>` |
| 100.0% |       6 | `_run_module_as_main` | `<frozen runpy>` |

##### `_type_check` (`/usr/lib/python3.11/typing.py`)

|      % | Samples | Caller     | Location                        |
| -----: | ------: | ---------- | ------------------------------- |
| 100.0% |       3 | `__init__` | `/usr/lib/python3.11/typing.py` |

##### `__init__` (`/usr/lib/python3.11/typing.py`)

|      % | Samples | Caller     | Location                                                       |
| -----: | ------: | ---------- | -------------------------------------------------------------- |
| 100.0% |       3 | `__init__` | `/usr/lib/python3.11/typing.py`                                |
| 100.0% |       3 | `<module>` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/grammar.py` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py`)

|      % | Samples | Caller       | Location                            |
| -----: | ------: | ------------ | ----------------------------------- |
| 100.0% |       3 | `_parse_sub` | `/usr/lib/python3.11/re/_parser.py` |

##### `_parse_sub` (`/usr/lib/python3.11/re/_parser.py`)

|      % | Samples | Caller   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |       3 | `_parse` | `/usr/lib/python3.11/re/_parser.py` |
| 100.0% |       3 | `parse`  | `/usr/lib/python3.11/re/_parser.py` |

##### `parse` (`/usr/lib/python3.11/re/_parser.py`)

|      % | Samples | Caller    | Location                              |
| -----: | ------: | --------- | ------------------------------------- |
| 100.0% |       3 | `compile` | `/usr/lib/python3.11/re/_compiler.py` |

##### `compile` (`/usr/lib/python3.11/re/_compiler.py`)

|      % | Samples | Caller     | Location                             |
| -----: | ------: | ---------- | ------------------------------------ |
| 100.0% |       3 | `_compile` | `/usr/lib/python3.11/re/__init__.py` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py`)

|      % | Samples | Caller    | Location                             |
| -----: | ------: | --------- | ------------------------------------ |
| 100.0% |       3 | `compile` | `/usr/lib/python3.11/re/__init__.py` |

##### `compile` (`/usr/lib/python3.11/re/__init__.py`)

|      % | Samples | Caller      | Location                                                     |
| -----: | ------: | ----------- | ------------------------------------------------------------ |
| 100.0% |       3 | `Specifier` | `/venv/lib/python3.11/site-packages/packaging/specifiers.py` |

##### `__getitem__` (`/usr/lib/python3.11/typing.py`)

|      % | Samples | Caller         | Location                                            |
| -----: | ------: | -------------- | --------------------------------------------------- |
| 100.0% |       1 | `hug_power_op` | `/venv/lib/python3.11/site-packages/black/trans.py` |

##### `inner` (`/usr/lib/python3.11/typing.py`)

|      % | Samples | Caller           | Location                                              |
| -----: | ------: | ---------------- | ----------------------------------------------------- |
| 100.0% |       1 | `transform_line` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `search` (`/usr/lib/python3.11/re/__init__.py`)

|      % | Samples | Caller         | Location                                              |
| -----: | ------: | -------------- | ----------------------------------------------------- |
| 100.0% |       1 | `visit_STRING` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_run_module_as_main` (`<frozen runpy>`)

|     % | Samples | Callee                | Location         |
| ----: | ------: | --------------------- | ---------------- |
| 96.9% |     190 | `_run_code`           | `<frozen runpy>` |
|  3.1% |       6 | `_get_module_details` | `<frozen runpy>` |

##### `format_file_contents` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|     % | Samples | Callee                            | Location                                               |
| ----: | ------: | --------------------------------- | ------------------------------------------------------ |
| 62.1% |     118 | `format_str`                      | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| 37.9% |      72 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `format_file_in_place` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Callee                 | Location                                               |
| -----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |     190 | `format_file_contents` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `reformat_one` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Callee                 | Location                                               |
| -----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |     190 | `format_file_in_place` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Callee         | Location                                               |
| -----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% |     190 | `reformat_one` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`)

|      % | Samples | Callee | Location                                               |
| -----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% |     190 | `main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Callee     | Location                                                 |
| -----: | ------: | ---------- | -------------------------------------------------------- |
| 100.0% |     190 | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py` |
| 100.0% |     190 | `invoke`   | `/venv/lib/python3.11/site-packages/click/core.py`       |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Callee   | Location                                           |
| -----: | ------: | -------- | -------------------------------------------------- |
| 100.0% |     190 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Callee | Location                                           |
| -----: | ------: | ------ | -------------------------------------------------- |
| 100.0% |     190 | `main` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Callee     | Location                                           |
| -----: | ------: | ---------- | -------------------------------------------------- |
| 100.0% |     190 | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`)

|      % | Samples | Callee         | Location                                               |
| -----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% |     190 | `patched_main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `_run_code` (`<frozen runpy>`)

|      % | Samples | Callee     | Location                                               |
| -----: | ------: | ---------- | ------------------------------------------------------ |
| 100.0% |     190 | `<module>` | `/venv/lib/python3.11/site-packages/black/__main__.py` |

##### `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|     % | Samples | Callee                   | Location                                               |
| ----: | ------: | ------------------------ | ------------------------------------------------------ |
| 41.4% |      70 | `visit`                  | `/venv/lib/python3.11/site-packages/black/nodes.py`    |
| 30.2% |      51 | `lib2to3_parse`          | `/venv/lib/python3.11/site-packages/black/parsing.py`  |
| 13.6% |      23 | `transform_line`         | `/venv/lib/python3.11/site-packages/black/linegen.py`  |
|  6.5% |      11 | `maybe_empty_lines`      | `/venv/lib/python3.11/site-packages/black/lines.py`    |
|  5.3% |       9 | `detect_target_versions` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `format_str` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Callee             | Location                                               |
| -----: | ------: | ------------------ | ------------------------------------------------------ |
| 100.0% |     118 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `check_stability_and_equivalence` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|     % | Samples | Callee              | Location                                               |
| ----: | ------: | ------------------- | ------------------------------------------------------ |
| 70.8% |      51 | `assert_stable`     | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| 27.8% |      20 | `assert_equivalent` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % | Samples | Callee              | Location                                              |
| -----: | ------: | ------------------- | ----------------------------------------------------- |
| 100.0% |      70 | `visit_default`     | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  98.6% |      69 | `visit_stmt`        | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  97.1% |      68 | `visit_funcdef`     | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  95.7% |      67 | `visit_suite`       | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  75.7% |      53 | `visit_simple_stmt` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % | Samples | Callee  | Location                                            |
| -----: | ------: | ------- | --------------------------------------------------- |
| 100.0% |      70 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Callee              | Location                                               |
| -----: | ------: | ------------------- | ------------------------------------------------------ |
| 100.0% |      70 | `visit_default`     | `/venv/lib/python3.11/site-packages/black/nodes.py`    |
|  54.3% |      38 | `append`            | `/venv/lib/python3.11/site-packages/black/lines.py`    |
|   4.3% |       3 | `generate_comments` | `/venv/lib/python3.11/site-packages/black/comments.py` |

##### `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Callee                       | Location                                              |
| -----: | ------: | ---------------------------- | ----------------------------------------------------- |
| 100.0% |      69 | `visit`                      | `/venv/lib/python3.11/site-packages/black/nodes.py`   |
|   8.7% |       6 | `normalize_invisible_parens` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Callee  | Location                                            |
| -----: | ------: | ------- | --------------------------------------------------- |
| 100.0% |      68 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `visit_suite` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Callee          | Location                                              |
| -----: | ------: | --------------- | ----------------------------------------------------- |
| 100.0% |      67 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|   1.5% |       1 | `is_stub_suite` | `/venv/lib/python3.11/site-packages/black/nodes.py`   |

##### `visit_simple_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|     % | Samples | Callee          | Location                                              |
| ----: | ------: | --------------- | ----------------------------------------------------- |
| 98.1% |      52 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  1.9% |       1 | `line`          | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee     | Location                                                       |
| -----: | ------: | ---------- | -------------------------------------------------------------- |
| 100.0% |       6 | `<module>` | `/venv/lib/python3.11/site-packages/black/__init__.py`         |
|  50.0% |       3 | `<module>` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/grammar.py` |
|  50.0% |       3 | `<module>` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`        |
|  50.0% |       3 | `<module>` | `/venv/lib/python3.11/site-packages/black/strings.py`          |
|  50.0% |       3 | `<module>` | `/venv/lib/python3.11/site-packages/black/nodes.py`            |

##### `exec_module` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Callee                      | Location                        |
| -----: | ------: | --------------------------- | ------------------------------- |
| 100.0% |       6 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee        | Location                                 |
| -----: | ------: | ------------- | ---------------------------------------- |
| 100.0% |       6 | `exec_module` | `<frozen importlib._bootstrap_external>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee           | Location                        |
| -----: | ------: | ---------------- | ------------------------------- |
| 100.0% |       6 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee                    | Location                        |
| -----: | ------: | ------------------------- | ------------------------------- |
| 100.0% |       6 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_get_module_details` (`<frozen runpy>`)

|      % | Samples | Callee                | Location                        |
| -----: | ------: | --------------------- | ------------------------------- |
| 100.0% |       6 | `_find_and_load`      | `<frozen importlib._bootstrap>` |
| 100.0% |       6 | `_get_module_details` | `<frozen runpy>`                |

##### `__init__` (`/usr/lib/python3.11/typing.py`)

|      % | Samples | Callee        | Location                        |
| -----: | ------: | ------------- | ------------------------------- |
| 100.0% |       3 | `_type_check` | `/usr/lib/python3.11/typing.py` |
| 100.0% |       3 | `__init__`    | `/usr/lib/python3.11/typing.py` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py`)

|      % | Samples | Callee        | Location                            |
| -----: | ------: | ------------- | ----------------------------------- |
| 100.0% |       3 | `_parse_sub`  | `/usr/lib/python3.11/re/_parser.py` |
|  33.3% |       1 | `__setitem__` | `/usr/lib/python3.11/re/_parser.py` |

##### `_parse_sub` (`/usr/lib/python3.11/re/_parser.py`)

|      % | Samples | Callee   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |       3 | `_parse` | `/usr/lib/python3.11/re/_parser.py` |

##### `parse` (`/usr/lib/python3.11/re/_parser.py`)

|      % | Samples | Callee       | Location                            |
| -----: | ------: | ------------ | ----------------------------------- |
| 100.0% |       3 | `_parse_sub` | `/usr/lib/python3.11/re/_parser.py` |

##### `compile` (`/usr/lib/python3.11/re/_compiler.py`)

|      % | Samples | Callee  | Location                            |
| -----: | ------: | ------- | ----------------------------------- |
| 100.0% |       3 | `parse` | `/usr/lib/python3.11/re/_parser.py` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py`)

|      % | Samples | Callee    | Location                              |
| -----: | ------: | --------- | ------------------------------------- |
| 100.0% |       3 | `compile` | `/usr/lib/python3.11/re/_compiler.py` |

##### `compile` (`/usr/lib/python3.11/re/__init__.py`)

|      % | Samples | Callee     | Location                             |
| -----: | ------: | ---------- | ------------------------------------ |
| 100.0% |       3 | `_compile` | `/usr/lib/python3.11/re/__init__.py` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `_run_module_as_main` (`<frozen runpy>`)

|    % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ---: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 5.9% |      12 | `parse` (`/usr/lib/python3.11/ast.py`) ← `_parse_single_version` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `parse_ast` ← `assert_equivalent` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 4.4% |       9 | `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 3.9% |       8 | `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`) ← `mark` ← `append` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 3.4% |       7 | `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`) ← `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_tokens` ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 3.4% |       7 | `<genexpr>` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`) ← `is_fstring_start` ← `generate_tokens` ← `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_tokens` ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 3.0% |       6 | `update_sibling_maps` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `prev_sibling` ← `whitespace` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `append` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`) |
| 2.5% |       5 | `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`) ← `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_tokens` ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 2.0% |       4 | `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 2.0% |       4 | `_maybe_empty_lines` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `maybe_empty_lines` ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 2.0% |       4 | `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 1.5% |       3 | `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 1.5% |       3 | `is_line_short_enough` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 1.5% |       3 | `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `detect_target_versions` ← `_format_str_once` ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 1.5% |       3 | `push` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 1.5% |       3 | `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `assert_equivalent` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 1.5% |       3 | `_type_check` (`/usr/lib/python3.11/typing.py`) ← `__init__` ← `__init__` ← `<module>` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/grammar.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `<module>` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `<module>` (`/venv/lib/python3.11/site-packages/black/strings.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `<module>` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `<module>` (`/venv/lib/python3.11/site-packages/black/comments.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `<module>` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `_get_module_details` (`<frozen runpy>`) ← `_get_module_details`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 1.5% |       3 | `append` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 1.0% |       2 | `update_sibling_maps` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `prev_sibling` ← `preceding_leaf` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `whitespace` ← `append` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 1.0% |       2 | `classify` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 1.0% |       2 | `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `detect_target_versions` ← `_format_str_once` ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
