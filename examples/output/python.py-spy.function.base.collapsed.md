# Sampling profile

Collected 243 samples.

| Category         |     % | Samples |
| ---------------- | ----: | ------: |
| Third-party      | 86.4% |     210 |
| Standard library |  6.2% |      15 |
| Unknown          |  4.5% |      11 |
| Ours             |  2.9% |       7 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── … 232 samples (95.5%) format_file_contents at /venv/lib/python3.11/site-packages/black/__init__.py
│   ├── 141 samples (58.0%) format_str
│   │   └── 141 samples (58.0%) _format_str_once
│   │       ├── … 58 samples (23.9%, self 2.5%) parse_tokens at /venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py
│   │       │   ├── 38 samples (15.6%) addtoken at /venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py
│   │       │   │   ├── 36 samples (14.8%, self 7.0%, self 9.1% globally) _addtoken
│   │       │   │   │   ├── 11 samples (4.5%, self 1.6%) pop
│   │       │   │   │   │   └── 7 samples (2.9%, self 1.6%, self 3.7% globally) convert at /venv/lib/python3.11/site-packages/blib2to3/pytree.py
│   │       │   │   │   │       └── 3 samples (1.2%, self 2.1% globally) __new__
│   │       │   │   │   └── 8 samples (3.3%) 2 more callees, led by (2.1%) shift
│   │       │   │   └── 2 samples (0.8%) classify
│   │       │   └── 13 samples (5.3%) __next__
│   │       │       └── 13 samples (5.3%, self 1.6%, self 4.5% globally) generate_tokens at /venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py
│   │       │           └── 9 samples (3.7%) is_fstring_start
│   │       │               └── 9 samples (3.7%) <genexpr>
│   │       ├── 53 samples (21.8%, self 2.9%, self 3.7% globally) visit at /venv/lib/python3.11/site-packages/black/nodes.py
│   │       │   ├── … 30 samples (12.3%, self 0.8%, self 2.9% globally) visit_default at /venv/lib/python3.11/site-packages/black/linegen.py
│   │       │   │   ├── 18 samples (7.4%, self 1.6% globally) append at /venv/lib/python3.11/site-packages/black/lines.py
│   │       │   │   │   ├── 9 samples (3.7%, self 2.5%) mark at /venv/lib/python3.11/site-packages/black/brackets.py
│   │       │   │   │   │   └── 2 samples (0.8%, self 2.1% globally) is_split_before_delimiter
│   │       │   │   │   └── 8 samples (3.3%) 2 more callees, led by (2.5%) whitespace at /venv/lib/python3.11/site-packages/black/nodes.py
│   │       │   │   ├── 7 samples (2.9%, self 2.1%, self 3.3% globally) generate_comments at /venv/lib/python3.11/site-packages/black/comments.py
│   │       │   │   │   └── 2 samples (0.8%) normalize_trailing_prefix …
│   │       │   │   └── 2 samples (0.8%, self 1.6% globally) visit_default at /venv/lib/python3.11/site-packages/black/nodes.py
│   │       │   └── 16 samples (6.6%) 4 more callees, led by (4.9%) visit_stmt at /venv/lib/python3.11/site-packages/black/linegen.py
│   │       ├── 7 samples (2.9%) maybe_empty_lines at /venv/lib/python3.11/site-packages/black/lines.py
│   │       │   ├── 4 samples (1.6%) _maybe_empty_lines …
│   │       │   └── 3 samples (1.2%, self 2.9% globally) __init__ at <string>
│   │       └── 23 samples (9.5%) 4 more callees, led by (4.9%) transform_line at /venv/lib/python3.11/site-packages/black/linegen.py
│   └── 91 samples (37.4%) check_stability_and_equivalence
│       ├── 67 samples (27.6%) assert_stable
│       │   └── 66 samples (27.2%) _format_str_once
│       │       ├── 5 samples (2.1%, self 2.9% globally) __str__ at /venv/lib/python3.11/site-packages/black/lines.py
│       │       ├── … 4 samples (1.6%, self 2.5% globally) pre_order at /venv/lib/python3.11/site-packages/blib2to3/pytree.py
│       │       └── 57 samples (23.5%) 5 more callees, led by (11.1%) visit at /venv/lib/python3.11/site-packages/black/nodes.py
│       └── 24 samples (9.9%) assert_equivalent
│           ├── … 13 samples (5.3%) parse at /usr/lib/python3.11/ast.py
│           └── 11 samples (4.5%, self 3.7%) _stringify_ast at /venv/lib/python3.11/site-packages/black/parsing.py
│               └── … 2 samples (0.8%) _stringify_ast_with_new_parent at /venv/lib/python3.11/site-packages/black/parsing.py
└── 11 samples (4.5%) (no call stack)
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|    % | Samples | Function                     | Location                                                        |
| ---: | ------: | ---------------------------- | --------------------------------------------------------------- |
| 9.1% |      22 | `_addtoken`                  | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
| 5.3% |      13 | `parse`                      | `/usr/lib/python3.11/ast.py`                                    |
| 4.5% |      11 | `generate_tokens`            | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |
| 4.5% |      11 | `(no call stack)`            | `<unknown>`                                                     |
| 3.7% |       9 | `visit`                      | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
| 3.7% |       9 | `_stringify_ast`             | `/venv/lib/python3.11/site-packages/black/parsing.py`           |
| 3.7% |       9 | `convert`                    | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 3.7% |       9 | `<genexpr>`                  | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |
| 3.3% |       8 | `generate_comments`          | `/venv/lib/python3.11/site-packages/black/comments.py`          |
| 2.9% |       7 | `visit_default`              | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
| 2.9% |       7 | `__init__`                   | `<string>`                                                      |
| 2.9% |       7 | `__str__`                    | `/venv/lib/python3.11/site-packages/black/lines.py`             |
| 2.9% |       7 | `parse_tokens`               | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`   |
| 2.5% |       6 | `mark`                       | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
| 2.5% |       6 | `pre_order`                  | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 2.1% |       5 | `is_split_before_delimiter`  | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
| 2.1% |       5 | `__new__`                    | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 1.6% |       4 | `visit_default`              | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
| 1.6% |       4 | `append`                     | `/venv/lib/python3.11/site-packages/black/lines.py`             |
| 1.6% |       4 | `normalize_invisible_parens` | `/venv/lib/python3.11/site-packages/black/linegen.py`           |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Third-party

|    % | Samples | Function                                 | Location                                                        |
| ---: | ------: | ---------------------------------------- | --------------------------------------------------------------- |
| 9.1% |      22 | `_addtoken`                              | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
| 4.5% |      11 | `generate_tokens`                        | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |
| 3.7% |       9 | `visit`                                  | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
| 3.7% |       9 | `_stringify_ast`                         | `/venv/lib/python3.11/site-packages/black/parsing.py`           |
| 3.7% |       9 | `convert`                                | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 3.7% |       9 | `<genexpr>`                              | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |
| 3.3% |       8 | `generate_comments`                      | `/venv/lib/python3.11/site-packages/black/comments.py`          |
| 2.9% |       7 | `visit_default`                          | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
| 2.9% |       7 | `__str__`                                | `/venv/lib/python3.11/site-packages/black/lines.py`             |
| 2.9% |       7 | `parse_tokens`                           | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`   |
| 2.5% |       6 | `mark`                                   | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
| 2.5% |       6 | `pre_order`                              | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 2.1% |       5 | `is_split_before_delimiter`              | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
| 2.1% |       5 | `__new__`                                | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 1.6% |       4 | `visit_default`                          | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
| 1.6% |       4 | `append`                                 | `/venv/lib/python3.11/site-packages/black/lines.py`             |
| 1.6% |       4 | `normalize_invisible_parens`             | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
| 1.6% |       4 | `maybe_decrement_after_lambda_arguments` | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
| 1.6% |       4 | `get_features_used`                      | `/venv/lib/python3.11/site-packages/black/__init__.py`          |
| 1.6% |       4 | `pop`                                    | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |

##### Standard library

|    % | Samples | Function       | Location                                  |
| ---: | ------: | -------------- | ----------------------------------------- |
| 5.3% |      13 | `parse`        | `/usr/lib/python3.11/ast.py`              |
| 0.4% |       1 | `isEnabledFor` | `/usr/lib/python3.11/logging/__init__.py` |
| 0.4% |       1 | `debug`        | `/usr/lib/python3.11/logging/__init__.py` |

##### Unknown

|    % | Samples | Function          | Location    |
| ---: | ------: | ----------------- | ----------- |
| 4.5% |      11 | `(no call stack)` | `<unknown>` |

##### Ours

|    % | Samples | Function   | Location   |
| ---: | ------: | ---------- | ---------- |
| 2.9% |       7 | `__init__` | `<string>` |

#### Lines

Lines with the largest contribution to each function's self samples.

##### `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|      % | Samples | Location                                                         |
| -----: | ------: | ---------------------------------------------------------------- |
| 100.0% |      22 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:290` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

|      % | Samples | Location                        |
| -----: | ------: | ------------------------------- |
| 100.0% |      13 | `/usr/lib/python3.11/ast.py:33` |

##### `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

|      % | Samples | Location                                                            |
| -----: | ------: | ------------------------------------------------------------------- |
| 100.0% |      11 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:565` |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % | Samples | Location                                                |
| -----: | ------: | ------------------------------------------------------- |
| 100.0% |       9 | `/venv/lib/python3.11/site-packages/black/nodes.py:163` |

##### `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|      % | Samples | Location                                                  |
| -----: | ------: | --------------------------------------------------------- |
| 100.0% |       9 | `/venv/lib/python3.11/site-packages/black/parsing.py:174` |

##### `convert` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|      % | Samples | Location                                                    |
| -----: | ------: | ----------------------------------------------------------- |
| 100.0% |       9 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:486` |

##### `<genexpr>` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

|      % | Samples | Location                                                            |
| -----: | ------: | ------------------------------------------------------------------- |
| 100.0% |       9 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:471` |

##### `generate_comments` (`/venv/lib/python3.11/site-packages/black/comments.py`)

|      % | Samples | Location                                                  |
| -----: | ------: | --------------------------------------------------------- |
| 100.0% |       8 | `/venv/lib/python3.11/site-packages/black/comments.py:52` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Location                                                  |
| -----: | ------: | --------------------------------------------------------- |
| 100.0% |       7 | `/venv/lib/python3.11/site-packages/black/linegen.py:134` |

##### `__init__` (`<string>`)

|      % | Samples | Location     |
| -----: | ------: | ------------ |
| 100.0% |       7 | `<string>:2` |

##### `__str__` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|      % | Samples | Location                                                |
| -----: | ------: | ------------------------------------------------------- |
| 100.0% |       7 | `/venv/lib/python3.11/site-packages/black/lines.py:490` |

##### `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|      % | Samples | Location                                                          |
| -----: | ------: | ----------------------------------------------------------------- |
| 100.0% |       7 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py:114` |

##### `mark` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|      % | Samples | Location                                                  |
| -----: | ------: | --------------------------------------------------------- |
| 100.0% |       6 | `/venv/lib/python3.11/site-packages/black/brackets.py:70` |

##### `pre_order` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|      % | Samples | Location                                                    |
| -----: | ------: | ----------------------------------------------------------- |
| 100.0% |       6 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:314` |

##### `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|      % | Samples | Location                                                   |
| -----: | ------: | ---------------------------------------------------------- |
| 100.0% |       5 | `/venv/lib/python3.11/site-packages/black/brackets.py:232` |

##### `__new__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|      % | Samples | Location                                                   |
| -----: | ------: | ---------------------------------------------------------- |
| 100.0% |       5 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:81` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % | Samples | Location                                                |
| -----: | ------: | ------------------------------------------------------- |
| 100.0% |       4 | `/venv/lib/python3.11/site-packages/black/nodes.py:187` |

##### `append` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|      % | Samples | Location                                               |
| -----: | ------: | ------------------------------------------------------ |
| 100.0% |       4 | `/venv/lib/python3.11/site-packages/black/lines.py:63` |

##### `normalize_invisible_parens` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Location                                                   |
| -----: | ------: | ---------------------------------------------------------- |
| 100.0% |       4 | `/venv/lib/python3.11/site-packages/black/linegen.py:1328` |

##### `maybe_decrement_after_lambda_arguments` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|      % | Samples | Location                                                   |
| -----: | ------: | ---------------------------------------------------------- |
| 100.0% |       4 | `/venv/lib/python3.11/site-packages/black/brackets.py:200` |

##### `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Location                                                    |
| -----: | ------: | ----------------------------------------------------------- |
| 100.0% |       4 | `/venv/lib/python3.11/site-packages/black/__init__.py:1307` |

##### `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|      % | Samples | Location                                                         |
| -----: | ------: | ---------------------------------------------------------------- |
| 100.0% |       4 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:398` |

##### `isEnabledFor` (`/usr/lib/python3.11/logging/__init__.py`)

|      % | Samples | Location                                       |
| -----: | ------: | ---------------------------------------------- |
| 100.0% |       1 | `/usr/lib/python3.11/logging/__init__.py:1734` |

##### `debug` (`/usr/lib/python3.11/logging/__init__.py`)

|      % | Samples | Location                                       |
| -----: | ------: | ---------------------------------------------- |
| 100.0% |       1 | `/usr/lib/python3.11/logging/__init__.py:1467` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|      % | Samples | Caller     | Location                                                     |
| -----: | ------: | ---------- | ------------------------------------------------------------ |
| 100.0% |      22 | `addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

|      % | Samples | Caller                  | Location                                              |
| -----: | ------: | ----------------------- | ----------------------------------------------------- |
| 100.0% |      13 | `_parse_single_version` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

|      % | Samples | Caller     | Location                                                      |
| -----: | ------: | ---------- | ------------------------------------------------------------- |
| 100.0% |      11 | `__next__` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|     % | Samples | Caller          | Location                                              |
| ----: | ------: | --------------- | ----------------------------------------------------- |
| 88.9% |       8 | `visit_default` | `/venv/lib/python3.11/site-packages/black/nodes.py`   |
| 11.1% |       1 | `visit_stmt`    | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|     % | Samples | Caller                           | Location                                               |
| ----: | ------: | -------------------------------- | ------------------------------------------------------ |
| 88.9% |       8 | `_stringify_ast_with_new_parent` | `/venv/lib/python3.11/site-packages/black/parsing.py`  |
| 11.1% |       1 | `assert_equivalent`              | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `convert` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|     % | Samples | Caller  | Location                                                     |
| ----: | ------: | ------- | ------------------------------------------------------------ |
| 55.6% |       5 | `shift` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |
| 44.4% |       4 | `pop`   | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `<genexpr>` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

|      % | Samples | Caller             | Location                                                        |
| -----: | ------: | ------------------ | --------------------------------------------------------------- |
| 100.0% |       9 | `is_fstring_start` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |

##### `generate_comments` (`/venv/lib/python3.11/site-packages/black/comments.py`)

|      % | Samples | Caller          | Location                                              |
| -----: | ------: | --------------- | ----------------------------------------------------- |
| 100.0% |       8 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Caller  | Location                                            |
| -----: | ------: | ------- | --------------------------------------------------- |
| 100.0% |       7 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `__init__` (`<string>`)

|     % | Samples | Caller              | Location                                              |
| ----: | ------: | ------------------- | ----------------------------------------------------- |
| 42.9% |       3 | `maybe_empty_lines` | `/venv/lib/python3.11/site-packages/black/lines.py`   |
| 42.9% |       3 | `__init__`          | `<string>`                                            |
| 14.3% |       1 | `line`              | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `__str__` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|      % | Samples | Caller             | Location                                               |
| -----: | ------: | ------------------ | ------------------------------------------------------ |
| 100.0% |       7 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|      % | Samples | Caller         | Location                                                      |
| -----: | ------: | -------------- | ------------------------------------------------------------- |
| 100.0% |       7 | `parse_string` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `mark` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|      % | Samples | Caller   | Location                                            |
| -----: | ------: | -------- | --------------------------------------------------- |
| 100.0% |       6 | `append` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `pre_order` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|     % | Samples | Caller              | Location                                                |
| ----: | ------: | ------------------- | ------------------------------------------------------- |
| 83.3% |       5 | `pre_order`         | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |
| 16.7% |       1 | `get_features_used` | `/venv/lib/python3.11/site-packages/black/__init__.py`  |

##### `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|      % | Samples | Caller | Location                                               |
| -----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% |       5 | `mark` | `/venv/lib/python3.11/site-packages/black/brackets.py` |

##### `__new__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|     % | Samples | Caller                | Location                                                |
| ----: | ------: | --------------------- | ------------------------------------------------------- |
| 80.0% |       4 | `convert`             | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |
| 20.0% |       1 | `wrap_in_parentheses` | `/venv/lib/python3.11/site-packages/black/nodes.py`     |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % | Samples | Caller          | Location                                              |
| -----: | ------: | --------------- | ----------------------------------------------------- |
| 100.0% |       4 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `append` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|      % | Samples | Caller          | Location                                              |
| -----: | ------: | --------------- | ----------------------------------------------------- |
| 100.0% |       4 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `normalize_invisible_parens` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Caller       | Location                                              |
| -----: | ------: | ------------ | ----------------------------------------------------- |
| 100.0% |       4 | `visit_stmt` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `maybe_decrement_after_lambda_arguments` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|      % | Samples | Caller | Location                                               |
| -----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% |       4 | `mark` | `/venv/lib/python3.11/site-packages/black/brackets.py` |

##### `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller                   | Location                                               |
| -----: | ------: | ------------------------ | ------------------------------------------------------ |
| 100.0% |       4 | `detect_target_versions` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|      % | Samples | Caller      | Location                                                     |
| -----: | ------: | ----------- | ------------------------------------------------------------ |
| 100.0% |       4 | `_addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `isEnabledFor` (`/usr/lib/python3.11/logging/__init__.py`)

|      % | Samples | Caller  | Location                                  |
| -----: | ------: | ------- | ----------------------------------------- |
| 100.0% |       1 | `debug` | `/usr/lib/python3.11/logging/__init__.py` |

##### `debug` (`/usr/lib/python3.11/logging/__init__.py`)

|      % | Samples | Caller         | Location                                                      |
| -----: | ------: | -------------- | ------------------------------------------------------------- |
| 100.0% |       1 | `parse_tokens` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function                          | Location                                                      |
| ----: | ------: | --------------------------------- | ------------------------------------------------------------- |
| 95.5% |     232 | `format_file_contents`            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 95.5% |     232 | `format_file_in_place`            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 95.5% |     232 | `reformat_one`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 95.5% |     232 | `main`                            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 95.5% |     232 | `new_func`                        | `/venv/lib/python3.11/site-packages/click/decorators.py`      |
| 95.5% |     232 | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py`            |
| 95.5% |     232 | `main`                            | `/venv/lib/python3.11/site-packages/click/core.py`            |
| 95.5% |     232 | `__call__`                        | `/venv/lib/python3.11/site-packages/click/core.py`            |
| 95.5% |     232 | `patched_main`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 95.5% |     232 | `<module>`                        | `/venv/lib/python3.11/site-packages/black/__main__.py`        |
| 95.5% |     232 | `_run_code`                       | `<frozen runpy>`                                              |
| 95.5% |     232 | `_run_module_as_main`             | `<frozen runpy>`                                              |
| 85.2% |     207 | `_format_str_once`                | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 58.0% |     141 | `format_str`                      | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 37.4% |      91 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 32.9% |      80 | `visit_default`                   | `/venv/lib/python3.11/site-packages/black/linegen.py`         |
| 32.9% |      80 | `visit`                           | `/venv/lib/python3.11/site-packages/black/nodes.py`           |
| 32.9% |      80 | `visit_default`                   | `/venv/lib/python3.11/site-packages/black/nodes.py`           |
| 32.9% |      80 | `parse_tokens`                    | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
| 32.9% |      80 | `parse_string`                    | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Third-party

|     % | Samples | Function                          | Location                                                      |
| ----: | ------: | --------------------------------- | ------------------------------------------------------------- |
| 95.5% |     232 | `format_file_contents`            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 95.5% |     232 | `format_file_in_place`            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 95.5% |     232 | `reformat_one`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 95.5% |     232 | `main`                            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 95.5% |     232 | `new_func`                        | `/venv/lib/python3.11/site-packages/click/decorators.py`      |
| 95.5% |     232 | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py`            |
| 95.5% |     232 | `main`                            | `/venv/lib/python3.11/site-packages/click/core.py`            |
| 95.5% |     232 | `__call__`                        | `/venv/lib/python3.11/site-packages/click/core.py`            |
| 95.5% |     232 | `patched_main`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 95.5% |     232 | `<module>`                        | `/venv/lib/python3.11/site-packages/black/__main__.py`        |
| 85.2% |     207 | `_format_str_once`                | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 58.0% |     141 | `format_str`                      | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 37.4% |      91 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 32.9% |      80 | `visit_default`                   | `/venv/lib/python3.11/site-packages/black/linegen.py`         |
| 32.9% |      80 | `visit`                           | `/venv/lib/python3.11/site-packages/black/nodes.py`           |
| 32.9% |      80 | `visit_default`                   | `/venv/lib/python3.11/site-packages/black/nodes.py`           |
| 32.9% |      80 | `parse_tokens`                    | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
| 32.9% |      80 | `parse_string`                    | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
| 32.9% |      80 | `lib2to3_parse`                   | `/venv/lib/python3.11/site-packages/black/parsing.py`         |
| 32.5% |      79 | `visit_stmt`                      | `/venv/lib/python3.11/site-packages/black/linegen.py`         |

##### Standard library

|     % | Samples | Function              | Location                                  |
| ----: | ------: | --------------------- | ----------------------------------------- |
| 95.5% |     232 | `_run_code`           | `<frozen runpy>`                          |
| 95.5% |     232 | `_run_module_as_main` | `<frozen runpy>`                          |
|  5.3% |      13 | `parse`               | `/usr/lib/python3.11/ast.py`              |
|  0.8% |       2 | `debug`               | `/usr/lib/python3.11/logging/__init__.py` |
|  0.4% |       1 | `isEnabledFor`        | `/usr/lib/python3.11/logging/__init__.py` |

##### Unknown

|    % | Samples | Function          | Location    |
| ---: | ------: | ----------------- | ----------- |
| 4.5% |      11 | `(no call stack)` | `<unknown>` |

##### Ours

|    % | Samples | Function   | Location   |
| ---: | ------: | ---------- | ---------- |
| 2.9% |       7 | `__init__` | `<string>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `format_file_contents` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller                 | Location                                               |
| -----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |     232 | `format_file_in_place` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `format_file_in_place` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller         | Location                                               |
| -----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% |     232 | `reformat_one` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `reformat_one` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller | Location                                               |
| -----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% |     232 | `main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller     | Location                                                 |
| -----: | ------: | ---------- | -------------------------------------------------------- |
| 100.0% |     232 | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`)

|      % | Samples | Caller   | Location                                           |
| -----: | ------: | -------- | -------------------------------------------------- |
| 100.0% |     232 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Caller   | Location                                           |
| -----: | ------: | -------- | -------------------------------------------------- |
| 100.0% |     232 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py` |
| 100.0% |     232 | `main`   | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Caller     | Location                                           |
| -----: | ------: | ---------- | -------------------------------------------------- |
| 100.0% |     232 | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Caller         | Location                                               |
| -----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% |     232 | `patched_main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller     | Location                                               |
| -----: | ------: | ---------- | ------------------------------------------------------ |
| 100.0% |     232 | `<module>` | `/venv/lib/python3.11/site-packages/black/__main__.py` |

##### `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`)

|      % | Samples | Caller      | Location         |
| -----: | ------: | ----------- | ---------------- |
| 100.0% |     232 | `_run_code` | `<frozen runpy>` |

##### `_run_code` (`<frozen runpy>`)

|      % | Samples | Caller                | Location         |
| -----: | ------: | --------------------- | ---------------- |
| 100.0% |     232 | `_run_module_as_main` | `<frozen runpy>` |

##### `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|     % | Samples | Caller          | Location                                               |
| ----: | ------: | --------------- | ------------------------------------------------------ |
| 68.1% |     141 | `format_str`    | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| 31.9% |      66 | `assert_stable` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `format_str` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller                 | Location                                               |
| -----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |     141 | `format_file_contents` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `check_stability_and_equivalence` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller                 | Location                                               |
| -----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |      91 | `format_file_contents` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Caller              | Location                                              |
| -----: | ------: | ------------------- | ----------------------------------------------------- |
| 100.0% |      80 | `visit`             | `/venv/lib/python3.11/site-packages/black/nodes.py`   |
|  96.3% |      77 | `visit_suite`       | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  67.5% |      54 | `visit_simple_stmt` | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  30.0% |      24 | `visit_power`       | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|   3.8% |       3 | `visit_factor`      | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % | Samples | Caller             | Location                                               |
| -----: | ------: | ------------------ | ------------------------------------------------------ |
| 100.0% |      80 | `visit_default`    | `/venv/lib/python3.11/site-packages/black/nodes.py`    |
| 100.0% |      80 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |
|  96.3% |      77 | `visit_stmt`       | `/venv/lib/python3.11/site-packages/black/linegen.py`  |
|  92.5% |      74 | `visit_funcdef`    | `/venv/lib/python3.11/site-packages/black/linegen.py`  |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % | Samples | Caller          | Location                                              |
| -----: | ------: | --------------- | ----------------------------------------------------- |
| 100.0% |      80 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|      % | Samples | Caller         | Location                                                      |
| -----: | ------: | -------------- | ------------------------------------------------------------- |
| 100.0% |      80 | `parse_string` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `parse_string` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|      % | Samples | Caller          | Location                                              |
| -----: | ------: | --------------- | ----------------------------------------------------- |
| 100.0% |      80 | `lib2to3_parse` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|      % | Samples | Caller             | Location                                               |
| -----: | ------: | ------------------ | ------------------------------------------------------ |
| 100.0% |      80 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Caller  | Location                                            |
| -----: | ------: | ------- | --------------------------------------------------- |
| 100.0% |      79 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

|      % | Samples | Caller                  | Location                                              |
| -----: | ------: | ----------------------- | ----------------------------------------------------- |
| 100.0% |      13 | `_parse_single_version` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `__init__` (`<string>`)

|     % | Samples | Caller              | Location                                              |
| ----: | ------: | ------------------- | ----------------------------------------------------- |
| 57.1% |       4 | `line`              | `/venv/lib/python3.11/site-packages/black/linegen.py` |
| 42.9% |       3 | `maybe_empty_lines` | `/venv/lib/python3.11/site-packages/black/lines.py`   |
| 42.9% |       3 | `__init__`          | `<string>`                                            |

##### `debug` (`/usr/lib/python3.11/logging/__init__.py`)

|      % | Samples | Caller         | Location                                                      |
| -----: | ------: | -------------- | ------------------------------------------------------------- |
| 100.0% |       2 | `parse_tokens` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `isEnabledFor` (`/usr/lib/python3.11/logging/__init__.py`)

|      % | Samples | Caller  | Location                                  |
| -----: | ------: | ------- | ----------------------------------------- |
| 100.0% |       1 | `debug` | `/usr/lib/python3.11/logging/__init__.py` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `format_file_contents` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|     % | Samples | Callee                            | Location                                               |
| ----: | ------: | --------------------------------- | ------------------------------------------------------ |
| 60.8% |     141 | `format_str`                      | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| 39.2% |      91 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `format_file_in_place` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Callee                 | Location                                               |
| -----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |     232 | `format_file_contents` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `reformat_one` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Callee                 | Location                                               |
| -----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |     232 | `format_file_in_place` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Callee         | Location                                               |
| -----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% |     232 | `reformat_one` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`)

|      % | Samples | Callee | Location                                               |
| -----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% |     232 | `main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Callee     | Location                                                 |
| -----: | ------: | ---------- | -------------------------------------------------------- |
| 100.0% |     232 | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py` |
| 100.0% |     232 | `invoke`   | `/venv/lib/python3.11/site-packages/click/core.py`       |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Callee   | Location                                           |
| -----: | ------: | -------- | -------------------------------------------------- |
| 100.0% |     232 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Callee | Location                                           |
| -----: | ------: | ------ | -------------------------------------------------- |
| 100.0% |     232 | `main` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Callee     | Location                                           |
| -----: | ------: | ---------- | -------------------------------------------------- |
| 100.0% |     232 | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`)

|      % | Samples | Callee         | Location                                               |
| -----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% |     232 | `patched_main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `_run_code` (`<frozen runpy>`)

|      % | Samples | Callee     | Location                                               |
| -----: | ------: | ---------- | ------------------------------------------------------ |
| 100.0% |     232 | `<module>` | `/venv/lib/python3.11/site-packages/black/__main__.py` |

##### `_run_module_as_main` (`<frozen runpy>`)

|      % | Samples | Callee      | Location         |
| -----: | ------: | ----------- | ---------------- |
| 100.0% |     232 | `_run_code` | `<frozen runpy>` |

##### `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|     % | Samples | Callee                   | Location                                               |
| ----: | ------: | ------------------------ | ------------------------------------------------------ |
| 38.6% |      80 | `visit`                  | `/venv/lib/python3.11/site-packages/black/nodes.py`    |
| 38.6% |      80 | `lib2to3_parse`          | `/venv/lib/python3.11/site-packages/black/parsing.py`  |
|  8.7% |      18 | `transform_line`         | `/venv/lib/python3.11/site-packages/black/linegen.py`  |
|  4.8% |      10 | `detect_target_versions` | `/venv/lib/python3.11/site-packages/black/__init__.py` |
|  3.4% |       7 | `maybe_empty_lines`      | `/venv/lib/python3.11/site-packages/black/lines.py`    |

##### `format_str` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Callee             | Location                                               |
| -----: | ------: | ------------------ | ------------------------------------------------------ |
| 100.0% |     141 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `check_stability_and_equivalence` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|     % | Samples | Callee              | Location                                               |
| ----: | ------: | ------------------- | ------------------------------------------------------ |
| 73.6% |      67 | `assert_stable`     | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| 26.4% |      24 | `assert_equivalent` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Callee              | Location                                               |
| -----: | ------: | ------------------- | ------------------------------------------------------ |
| 100.0% |      80 | `visit_default`     | `/venv/lib/python3.11/site-packages/black/nodes.py`    |
|  32.5% |      26 | `append`            | `/venv/lib/python3.11/site-packages/black/lines.py`    |
|  16.3% |      13 | `generate_comments` | `/venv/lib/python3.11/site-packages/black/comments.py` |
|   3.8% |       3 | `line`              | `/venv/lib/python3.11/site-packages/black/linegen.py`  |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % | Samples | Callee              | Location                                              |
| -----: | ------: | ------------------- | ----------------------------------------------------- |
| 100.0% |      80 | `visit_default`     | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  98.8% |      79 | `visit_stmt`        | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  96.3% |      77 | `visit_suite`       | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  92.5% |      74 | `visit_funcdef`     | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  68.8% |      55 | `visit_simple_stmt` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % | Samples | Callee  | Location                                            |
| -----: | ------: | ------- | --------------------------------------------------- |
| 100.0% |      80 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|     % | Samples | Callee     | Location                                                      |
| ----: | ------: | ---------- | ------------------------------------------------------------- |
| 62.5% |      50 | `addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`  |
| 26.3% |      21 | `__next__` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
|  2.5% |       2 | `debug`    | `/usr/lib/python3.11/logging/__init__.py`                     |

##### `parse_string` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|      % | Samples | Callee         | Location                                                      |
| -----: | ------: | -------------- | ------------------------------------------------------------- |
| 100.0% |      80 | `parse_tokens` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|      % | Samples | Callee         | Location                                                      |
| -----: | ------: | -------------- | ------------------------------------------------------------- |
| 100.0% |      80 | `parse_string` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|     % | Samples | Callee                       | Location                                              |
| ----: | ------: | ---------------------------- | ----------------------------------------------------- |
| 97.5% |      77 | `visit`                      | `/venv/lib/python3.11/site-packages/black/nodes.py`   |
| 16.5% |      13 | `normalize_invisible_parens` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `__init__` (`<string>`)

|     % | Samples | Callee     | Location   |
| ----: | ------: | ---------- | ---------- |
| 42.9% |       3 | `__init__` | `<string>` |

##### `debug` (`/usr/lib/python3.11/logging/__init__.py`)

|     % | Samples | Callee         | Location                                  |
| ----: | ------: | -------------- | ----------------------------------------- |
| 50.0% |       1 | `isEnabledFor` | `/usr/lib/python3.11/logging/__init__.py` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `format_file_contents` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_as_main`

|    % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ---: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 7.0% |      17 | `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 5.3% |      13 | `parse` (`/usr/lib/python3.11/ast.py`) ← `_parse_single_version` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `parse_ast` ← `assert_equivalent` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 3.7% |       9 | `<genexpr>` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`) ← `is_fstring_start` ← `generate_tokens` ← `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_tokens` ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 2.9% |       7 | `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`) ← `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_tokens` ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 2.5% |       6 | `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 2.1% |       5 | `__str__` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 2.1% |       5 | `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 1.6% |       4 | `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `assert_equivalent` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 1.6% |       4 | `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `detect_target_versions` ← `_format_str_once` ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 1.6% |       4 | `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`) ← `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_tokens` ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 1.6% |       4 | `convert` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 1.6% |       4 | `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 1.2% |       3 | `__init__` (`<string>`) ← `maybe_empty_lines` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 1.2% |       3 | `__new__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `convert` ← `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 1.2% |       3 | `pre_order` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `pre_order` ← `pre_order` ← `pre_order` ← `pre_order` ← `pre_order` ← `pre_order` ← `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `detect_target_versions` ← `_format_str_once` ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 1.2% |       3 | `convert` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `shift` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 1.2% |       3 | `push` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 1.2% |       3 | `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 0.8% |       2 | `generate_comments` (`/venv/lib/python3.11/site-packages/black/comments.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` |
| 0.8% |       2 | `__str__` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
