# Sampling profile

Collected 206 samples.

| Category         |     % | Samples |
| ---------------- | ----: | ------: |
| Third-party      | 87.9% |     181 |
| Standard library |  7.8% |      16 |
| Unknown          |  4.4% |       9 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 197 samples (95.6%) _run_module_as_main at <frozen runpy>
│   ├── … 190 samples (92.2%) format_file_contents at /venv/lib/python3.11/site-packages/black/__init__.py
│   │   ├── 117 samples (56.8%) format_str
│   │   │   └── 117 samples (56.8%) _format_str_once
│   │   │       ├── 46 samples (22.3%, self 1.5%, self 2.9% globally) visit at /venv/lib/python3.11/site-packages/black/nodes.py
│   │   │       │   ├── … 37 samples (18.0%, self 5.8%, self 6.8% globally) visit_default at /venv/lib/python3.11/site-packages/black/linegen.py
│   │   │       │   │   ├── 13 samples (6.3%, self 1.9%) append at /venv/lib/python3.11/site-packages/black/lines.py
│   │   │       │   │   │   └── 9 samples (4.4%) 2 more callees, led by (2.4%) mark at /venv/lib/python3.11/site-packages/black/brackets.py
│   │   │       │   │   └── 11 samples (5.3%, self 2.4%) generate_comments at /venv/lib/python3.11/site-packages/black/comments.py
│   │   │       │   │       └── 6 samples (2.9%, self 1.0%, self 1.9% globally) normalize_trailing_prefix
│   │   │       │   │           └── 3 samples (1.5%, self 1.0% globally) prefix at /venv/lib/python3.11/site-packages/blib2to3/pytree.py
│   │   │       │   │               └── 3 samples (1.5%, self 2.9% globally) changed
│   │   │       │   └── 6 samples (2.9%) 3 more callees, led by (1.5%) visit_stmt at /venv/lib/python3.11/site-packages/black/linegen.py
│   │   │       ├── … 46 samples (22.3%, self 1.0%) parse_tokens at /venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py
│   │   │       │   ├── 37 samples (18.0%) addtoken at /venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py
│   │   │       │   │   └── 37 samples (18.0%, self 9.2%, self 12.1% globally) _addtoken
│   │   │       │   │       ├── 11 samples (5.3%) shift
│   │   │       │   │       │   └── 11 samples (5.3%, self 1.5%) convert at /venv/lib/python3.11/site-packages/blib2to3/pytree.py
│   │   │       │   │       │       └── 8 samples (3.9%) __new__
│   │   │       │   │       └── 6 samples (2.9%, self 1.5%, self 2.4% globally) pop
│   │   │       │   │           └── 3 samples (1.5%) convert at /venv/lib/python3.11/site-packages/blib2to3/pytree.py
│   │   │       │   │               └── 2 samples (1.0%) __init__
│   │   │       │   └── 7 samples (3.4%) __next__ …
│   │   │       ├── 8 samples (3.9%) detect_target_versions
│   │   │       │   └── 8 samples (3.9%, self 2.9%, self 4.4% globally) get_features_used
│   │   │       │       └── 1 sample (0.5%) pre_order at /venv/lib/python3.11/site-packages/blib2to3/pytree.py
│   │   │       └── 16 samples (7.8%) 4 more callees, led by (5.3%) transform_line at /venv/lib/python3.11/site-packages/black/linegen.py
│   │   └── 73 samples (35.4%) check_stability_and_equivalence
│   │       ├── 50 samples (24.3%, self 1.0%) assert_stable
│   │       │   └── 48 samples (23.3%) _format_str_once
│   │       │       ├── … 18 samples (8.7%) parse_tokens at /venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py
│   │       │       │   ├── 11 samples (5.3%) addtoken at /venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py …
│   │       │       │   └── 7 samples (3.4%, self 1.0% globally) __next__
│   │       │       │       └── 7 samples (3.4%, self 4.9% globally) generate_tokens at /venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py
│   │       │       └── 30 samples (14.6%) 3 more callees, led by (12.1%) visit at /venv/lib/python3.11/site-packages/black/nodes.py
│   │       └── 23 samples (11.2%) assert_equivalent
│   │           ├── … 12 samples (5.8%) parse at /usr/lib/python3.11/ast.py
│   │           └── 10 samples (4.9%, self 4.4%) _stringify_ast at /venv/lib/python3.11/site-packages/black/parsing.py
│   └── 7 samples (3.4%) _get_module_details …
└── 9 samples (4.4%) (no call stack)
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Samples | Function                            | Location                                                        |
| ----: | ------: | ----------------------------------- | --------------------------------------------------------------- |
| 12.1% |      25 | `_addtoken`                         | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
|  6.8% |      14 | `visit_default`                     | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
|  5.8% |      12 | `parse`                             | `/usr/lib/python3.11/ast.py`                                    |
|  4.9% |      10 | `generate_tokens`                   | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |
|  4.4% |       9 | `_stringify_ast`                    | `/venv/lib/python3.11/site-packages/black/parsing.py`           |
|  4.4% |       9 | `get_features_used`                 | `/venv/lib/python3.11/site-packages/black/__init__.py`          |
|  4.4% |       9 | `__new__`                           | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|  4.4% |       9 | `(no call stack)`                   | `<unknown>`                                                     |
|  2.9% |       6 | `visit`                             | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
|  2.9% |       6 | `mark`                              | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
|  2.9% |       6 | `generate_comments`                 | `/venv/lib/python3.11/site-packages/black/comments.py`          |
|  2.9% |       6 | `changed`                           | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|  2.9% |       6 | `update_sibling_maps`               | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|  2.4% |       5 | `pop`                               | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
|  2.4% |       5 | `is_split_before_delimiter`         | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
|  1.9% |       4 | `append`                            | `/venv/lib/python3.11/site-packages/black/lines.py`             |
|  1.9% |       4 | `normalize_trailing_prefix`         | `/venv/lib/python3.11/site-packages/black/comments.py`          |
|  1.9% |       4 | `push`                              | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
|  1.5% |       3 | `convert`                           | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|  1.5% |       3 | `_hugging_power_ops_line_to_string` | `/venv/lib/python3.11/site-packages/black/linegen.py`           |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Third-party

|     % | Samples | Function                            | Location                                                        |
| ----: | ------: | ----------------------------------- | --------------------------------------------------------------- |
| 12.1% |      25 | `_addtoken`                         | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
|  6.8% |      14 | `visit_default`                     | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
|  4.9% |      10 | `generate_tokens`                   | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |
|  4.4% |       9 | `_stringify_ast`                    | `/venv/lib/python3.11/site-packages/black/parsing.py`           |
|  4.4% |       9 | `get_features_used`                 | `/venv/lib/python3.11/site-packages/black/__init__.py`          |
|  4.4% |       9 | `__new__`                           | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|  2.9% |       6 | `visit`                             | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
|  2.9% |       6 | `mark`                              | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
|  2.9% |       6 | `generate_comments`                 | `/venv/lib/python3.11/site-packages/black/comments.py`          |
|  2.9% |       6 | `changed`                           | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|  2.9% |       6 | `update_sibling_maps`               | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|  2.4% |       5 | `pop`                               | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
|  2.4% |       5 | `is_split_before_delimiter`         | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
|  1.9% |       4 | `append`                            | `/venv/lib/python3.11/site-packages/black/lines.py`             |
|  1.9% |       4 | `normalize_trailing_prefix`         | `/venv/lib/python3.11/site-packages/black/comments.py`          |
|  1.9% |       4 | `push`                              | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
|  1.5% |       3 | `convert`                           | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|  1.5% |       3 | `_hugging_power_ops_line_to_string` | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
|  1.5% |       3 | `__init__`                          | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|  1.5% |       3 | `__bool__`                          | `/venv/lib/python3.11/site-packages/black/lines.py`             |

##### Standard library

|    % | Samples | Function            | Location                                 |
| ---: | ------: | ------------------- | ---------------------------------------- |
| 5.8% |      12 | `parse`             | `/usr/lib/python3.11/ast.py`             |
| 0.5% |       1 | `_compile_bytecode` | `<frozen importlib._bootstrap_external>` |
| 0.5% |       1 | `convert_class`     | `/usr/lib/python3.11/enum.py`            |
| 0.5% |       1 | `_path_stat`        | `<frozen importlib._bootstrap_external>` |
| 0.5% |       1 | `getwidth`          | `/usr/lib/python3.11/re/_parser.py`      |

##### Unknown

|    % | Samples | Function          | Location    |
| ---: | ------: | ----------------- | ----------- |
| 4.4% |       9 | `(no call stack)` | `<unknown>` |

#### Lines

Lines with the largest contribution to each function's self samples.

##### `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|     % | Samples | Location                                                         |
| ----: | ------: | ---------------------------------------------------------------- |
| 36.0% |       9 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:297` |
| 12.0% |       3 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:299` |
| 12.0% |       3 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:298` |
|  8.0% |       2 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:308` |
|  4.0% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:314` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|     % | Samples | Location                                                  |
| ----: | ------: | --------------------------------------------------------- |
| 57.1% |       8 | `/venv/lib/python3.11/site-packages/black/linegen.py:158` |
| 35.7% |       5 | `/venv/lib/python3.11/site-packages/black/linegen.py:134` |
|  7.1% |       1 | `/venv/lib/python3.11/site-packages/black/linegen.py:136` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

|      % | Samples | Location                        |
| -----: | ------: | ------------------------------- |
| 100.0% |      12 | `/usr/lib/python3.11/ast.py:50` |

##### `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

|     % | Samples | Location                                                            |
| ----: | ------: | ------------------------------------------------------------------- |
| 70.0% |       7 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:875` |
| 10.0% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:715` |
| 10.0% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:971` |
| 10.0% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:781` |

##### `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|     % | Samples | Location                                                  |
| ----: | ------: | --------------------------------------------------------- |
| 55.6% |       5 | `/venv/lib/python3.11/site-packages/black/parsing.py:240` |
| 22.2% |       2 | `/venv/lib/python3.11/site-packages/black/parsing.py:214` |
| 11.1% |       1 | `/venv/lib/python3.11/site-packages/black/parsing.py:185` |
| 11.1% |       1 | `/venv/lib/python3.11/site-packages/black/parsing.py:244` |

##### `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|     % | Samples | Location                                                    |
| ----: | ------: | ----------------------------------------------------------- |
| 22.2% |       2 | `/venv/lib/python3.11/site-packages/black/__init__.py:1345` |
| 11.1% |       1 | `/venv/lib/python3.11/site-packages/black/__init__.py:1440` |
| 11.1% |       1 | `/venv/lib/python3.11/site-packages/black/__init__.py:1386` |
| 11.1% |       1 | `/venv/lib/python3.11/site-packages/black/__init__.py:1357` |
| 11.1% |       1 | `/venv/lib/python3.11/site-packages/black/__init__.py:1388` |

##### `__new__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|      % | Samples | Location                                                   |
| -----: | ------: | ---------------------------------------------------------- |
| 100.0% |       9 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:84` |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|     % | Samples | Location                                                |
| ----: | ------: | ------------------------------------------------------- |
| 50.0% |       3 | `/venv/lib/python3.11/site-packages/black/nodes.py:181` |
| 16.7% |       1 | `/venv/lib/python3.11/site-packages/black/nodes.py:183` |
| 16.7% |       1 | `/venv/lib/python3.11/site-packages/black/nodes.py:185` |
| 16.7% |       1 | `/venv/lib/python3.11/site-packages/black/nodes.py:176` |

##### `mark` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|     % | Samples | Location                                                   |
| ----: | ------: | ---------------------------------------------------------- |
| 66.7% |       4 | `/venv/lib/python3.11/site-packages/black/brackets.py:112` |
| 16.7% |       1 | `/venv/lib/python3.11/site-packages/black/brackets.py:100` |
| 16.7% |       1 | `/venv/lib/python3.11/site-packages/black/brackets.py:121` |

##### `generate_comments` (`/venv/lib/python3.11/site-packages/black/comments.py`)

|     % | Samples | Location                                                  |
| ----: | ------: | --------------------------------------------------------- |
| 50.0% |       3 | `/venv/lib/python3.11/site-packages/black/comments.py:72` |
| 50.0% |       3 | `/venv/lib/python3.11/site-packages/black/comments.py:52` |

##### `changed` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|     % | Samples | Location                                                    |
| ----: | ------: | ----------------------------------------------------------- |
| 33.3% |       2 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:172` |
| 33.3% |       2 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:174` |
| 33.3% |       2 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:176` |

##### `update_sibling_maps` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|     % | Samples | Location                                                    |
| ----: | ------: | ----------------------------------------------------------- |
| 50.0% |       3 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:379` |
| 16.7% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:377` |
| 16.7% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:376` |
| 16.7% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:375` |

##### `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|     % | Samples | Location                                                         |
| ----: | ------: | ---------------------------------------------------------------- |
| 40.0% |       2 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:405` |
| 20.0% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:404` |
| 20.0% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:408` |
| 20.0% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:407` |

##### `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|     % | Samples | Location                                                   |
| ----: | ------: | ---------------------------------------------------------- |
| 60.0% |       3 | `/venv/lib/python3.11/site-packages/black/brackets.py:264` |
| 20.0% |       1 | `/venv/lib/python3.11/site-packages/black/brackets.py:240` |
| 20.0% |       1 | `/venv/lib/python3.11/site-packages/black/brackets.py:295` |

##### `append` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|     % | Samples | Location                                                |
| ----: | ------: | ------------------------------------------------------- |
| 50.0% |       2 | `/venv/lib/python3.11/site-packages/black/lines.py:101` |
| 25.0% |       1 | `/venv/lib/python3.11/site-packages/black/lines.py:76`  |
| 25.0% |       1 | `/venv/lib/python3.11/site-packages/black/lines.py:102` |

##### `normalize_trailing_prefix` (`/venv/lib/python3.11/site-packages/black/comments.py`)

|     % | Samples | Location                                                   |
| ----: | ------: | ---------------------------------------------------------- |
| 50.0% |       2 | `/venv/lib/python3.11/site-packages/black/comments.py:132` |
| 50.0% |       2 | `/venv/lib/python3.11/site-packages/black/comments.py:136` |

##### `push` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|     % | Samples | Location                                                         |
| ----: | ------: | ---------------------------------------------------------------- |
| 75.0% |       3 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:395` |
| 25.0% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:394` |

##### `convert` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|      % | Samples | Location                                                    |
| -----: | ------: | ----------------------------------------------------------- |
| 100.0% |       3 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:503` |

##### `_hugging_power_ops_line_to_string` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Location                                                  |
| -----: | ------: | --------------------------------------------------------- |
| 100.0% |       3 | `/venv/lib/python3.11/site-packages/black/linegen.py:596` |

##### `__init__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|      % | Samples | Location                                                    |
| -----: | ------: | ----------------------------------------------------------- |
| 100.0% |       3 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:266` |

##### `__bool__` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|      % | Samples | Location                                                |
| -----: | ------: | ------------------------------------------------------- |
| 100.0% |       3 | `/venv/lib/python3.11/site-packages/black/lines.py:508` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Location                                     |
| -----: | ------: | -------------------------------------------- |
| 100.0% |       1 | `<frozen importlib._bootstrap_external>:729` |

##### `convert_class` (`/usr/lib/python3.11/enum.py`)

|      % | Samples | Location                           |
| -----: | ------: | ---------------------------------- |
| 100.0% |       1 | `/usr/lib/python3.11/enum.py:1778` |

##### `_path_stat` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Location                                     |
| -----: | ------: | -------------------------------------------- |
| 100.0% |       1 | `<frozen importlib._bootstrap_external>:147` |

##### `getwidth` (`/usr/lib/python3.11/re/_parser.py`)

|      % | Samples | Location                                |
| -----: | ------: | --------------------------------------- |
| 100.0% |       1 | `/usr/lib/python3.11/re/_parser.py:218` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|      % | Samples | Caller     | Location                                                     |
| -----: | ------: | ---------- | ------------------------------------------------------------ |
| 100.0% |      25 | `addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|     % | Samples | Caller              | Location                                              |
| ----: | ------: | ------------------- | ----------------------------------------------------- |
| 85.7% |      12 | `visit`             | `/venv/lib/python3.11/site-packages/black/nodes.py`   |
|  7.1% |       1 | `visit_simple_stmt` | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  7.1% |       1 | `visit_suite`       | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

|      % | Samples | Caller                  | Location                                              |
| -----: | ------: | ----------------------- | ----------------------------------------------------- |
| 100.0% |      12 | `_parse_single_version` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

|      % | Samples | Caller     | Location                                                      |
| -----: | ------: | ---------- | ------------------------------------------------------------- |
| 100.0% |      10 | `__next__` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|     % | Samples | Caller                           | Location                                               |
| ----: | ------: | -------------------------------- | ------------------------------------------------------ |
| 77.8% |       7 | `_stringify_ast_with_new_parent` | `/venv/lib/python3.11/site-packages/black/parsing.py`  |
| 22.2% |       2 | `assert_equivalent`              | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller                   | Location                                               |
| -----: | ------: | ------------------------ | ------------------------------------------------------ |
| 100.0% |       9 | `detect_target_versions` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `__new__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|      % | Samples | Caller    | Location                                                |
| -----: | ------: | --------- | ------------------------------------------------------- |
| 100.0% |       9 | `convert` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % | Samples | Caller          | Location                                            |
| -----: | ------: | --------------- | --------------------------------------------------- |
| 100.0% |       6 | `visit_default` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `mark` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|      % | Samples | Caller   | Location                                            |
| -----: | ------: | -------- | --------------------------------------------------- |
| 100.0% |       6 | `append` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `generate_comments` (`/venv/lib/python3.11/site-packages/black/comments.py`)

|      % | Samples | Caller          | Location                                              |
| -----: | ------: | --------------- | ----------------------------------------------------- |
| 100.0% |       6 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `changed` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|     % | Samples | Caller    | Location                                                |
| ----: | ------: | --------- | ------------------------------------------------------- |
| 83.3% |       5 | `changed` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |
| 16.7% |       1 | `prefix`  | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `update_sibling_maps` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|      % | Samples | Caller         | Location                                                |
| -----: | ------: | -------------- | ------------------------------------------------------- |
| 100.0% |       6 | `prev_sibling` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|      % | Samples | Caller      | Location                                                     |
| -----: | ------: | ----------- | ------------------------------------------------------------ |
| 100.0% |       5 | `_addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|      % | Samples | Caller | Location                                               |
| -----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% |       5 | `mark` | `/venv/lib/python3.11/site-packages/black/brackets.py` |

##### `append` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|      % | Samples | Caller          | Location                                              |
| -----: | ------: | --------------- | ----------------------------------------------------- |
| 100.0% |       4 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `normalize_trailing_prefix` (`/venv/lib/python3.11/site-packages/black/comments.py`)

|      % | Samples | Caller              | Location                                               |
| -----: | ------: | ------------------- | ------------------------------------------------------ |
| 100.0% |       4 | `generate_comments` | `/venv/lib/python3.11/site-packages/black/comments.py` |

##### `push` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|      % | Samples | Caller      | Location                                                     |
| -----: | ------: | ----------- | ------------------------------------------------------------ |
| 100.0% |       4 | `_addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `convert` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|      % | Samples | Caller  | Location                                                     |
| -----: | ------: | ------- | ------------------------------------------------------------ |
| 100.0% |       3 | `shift` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `_hugging_power_ops_line_to_string` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Caller           | Location                                              |
| -----: | ------: | ---------------- | ----------------------------------------------------- |
| 100.0% |       3 | `transform_line` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `__init__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|     % | Samples | Caller                | Location                                                |
| ----: | ------: | --------------------- | ------------------------------------------------------- |
| 66.7% |       2 | `convert`             | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |
| 33.3% |       1 | `wrap_in_parentheses` | `/venv/lib/python3.11/site-packages/black/nodes.py`     |

##### `__bool__` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|     % | Samples | Caller    | Location                                              |
| ----: | ------: | --------- | ----------------------------------------------------- |
| 66.7% |       2 | `line`    | `/venv/lib/python3.11/site-packages/black/linegen.py` |
| 33.3% |       1 | `__str__` | `/venv/lib/python3.11/site-packages/black/lines.py`   |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller     | Location                                 |
| -----: | ------: | ---------- | ---------------------------------------- |
| 100.0% |       1 | `get_code` | `<frozen importlib._bootstrap_external>` |

##### `convert_class` (`/usr/lib/python3.11/enum.py`)

|      % | Samples | Caller     | Location                      |
| -----: | ------: | ---------- | ----------------------------- |
| 100.0% |       1 | `<module>` | `/usr/lib/python3.11/uuid.py` |

##### `_path_stat` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller               | Location                                 |
| -----: | ------: | -------------------- | ---------------------------------------- |
| 100.0% |       1 | `_path_is_mode_type` | `<frozen importlib._bootstrap_external>` |

##### `getwidth` (`/usr/lib/python3.11/re/_parser.py`)

|      % | Samples | Caller     | Location                            |
| -----: | ------: | ---------- | ----------------------------------- |
| 100.0% |       1 | `getwidth` | `/usr/lib/python3.11/re/_parser.py` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function                          | Location                                                 |
| ----: | ------: | --------------------------------- | -------------------------------------------------------- |
| 95.6% |     197 | `_run_module_as_main`             | `<frozen runpy>`                                         |
| 92.2% |     190 | `format_file_contents`            | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 92.2% |     190 | `format_file_in_place`            | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 92.2% |     190 | `reformat_one`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 92.2% |     190 | `main`                            | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 92.2% |     190 | `new_func`                        | `/venv/lib/python3.11/site-packages/click/decorators.py` |
| 92.2% |     190 | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py`       |
| 92.2% |     190 | `main`                            | `/venv/lib/python3.11/site-packages/click/core.py`       |
| 92.2% |     190 | `__call__`                        | `/venv/lib/python3.11/site-packages/click/core.py`       |
| 92.2% |     190 | `patched_main`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 92.2% |     190 | `<module>`                        | `/venv/lib/python3.11/site-packages/black/__main__.py`   |
| 92.2% |     190 | `_run_code`                       | `<frozen runpy>`                                         |
| 80.1% |     165 | `_format_str_once`                | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 56.8% |     117 | `format_str`                      | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 35.4% |      73 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 34.5% |      71 | `visit_default`                   | `/venv/lib/python3.11/site-packages/black/linegen.py`    |
| 34.5% |      71 | `visit`                           | `/venv/lib/python3.11/site-packages/black/nodes.py`      |
| 34.5% |      71 | `visit_default`                   | `/venv/lib/python3.11/site-packages/black/nodes.py`      |
| 33.5% |      69 | `visit_suite`                     | `/venv/lib/python3.11/site-packages/black/linegen.py`    |
| 33.5% |      69 | `visit_funcdef`                   | `/venv/lib/python3.11/site-packages/black/linegen.py`    |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Third-party

|     % | Samples | Function                          | Location                                                      |
| ----: | ------: | --------------------------------- | ------------------------------------------------------------- |
| 92.2% |     190 | `format_file_contents`            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 92.2% |     190 | `format_file_in_place`            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 92.2% |     190 | `reformat_one`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 92.2% |     190 | `main`                            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 92.2% |     190 | `new_func`                        | `/venv/lib/python3.11/site-packages/click/decorators.py`      |
| 92.2% |     190 | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py`            |
| 92.2% |     190 | `main`                            | `/venv/lib/python3.11/site-packages/click/core.py`            |
| 92.2% |     190 | `__call__`                        | `/venv/lib/python3.11/site-packages/click/core.py`            |
| 92.2% |     190 | `patched_main`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 92.2% |     190 | `<module>`                        | `/venv/lib/python3.11/site-packages/black/__main__.py`        |
| 80.1% |     165 | `_format_str_once`                | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 56.8% |     117 | `format_str`                      | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 35.4% |      73 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 34.5% |      71 | `visit_default`                   | `/venv/lib/python3.11/site-packages/black/linegen.py`         |
| 34.5% |      71 | `visit`                           | `/venv/lib/python3.11/site-packages/black/nodes.py`           |
| 34.5% |      71 | `visit_default`                   | `/venv/lib/python3.11/site-packages/black/nodes.py`           |
| 33.5% |      69 | `visit_suite`                     | `/venv/lib/python3.11/site-packages/black/linegen.py`         |
| 33.5% |      69 | `visit_funcdef`                   | `/venv/lib/python3.11/site-packages/black/linegen.py`         |
| 33.5% |      69 | `visit_stmt`                      | `/venv/lib/python3.11/site-packages/black/linegen.py`         |
| 31.1% |      64 | `parse_tokens`                    | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### Standard library

|     % | Samples | Function                    | Location                                 |
| ----: | ------: | --------------------------- | ---------------------------------------- |
| 95.6% |     197 | `_run_module_as_main`       | `<frozen runpy>`                         |
| 92.2% |     190 | `_run_code`                 | `<frozen runpy>`                         |
|  5.8% |      12 | `parse`                     | `/usr/lib/python3.11/ast.py`             |
|  3.4% |       7 | `exec_module`               | `<frozen importlib._bootstrap_external>` |
|  3.4% |       7 | `_load_unlocked`            | `<frozen importlib._bootstrap>`          |
|  3.4% |       7 | `_find_and_load_unlocked`   | `<frozen importlib._bootstrap>`          |
|  3.4% |       7 | `_find_and_load`            | `<frozen importlib._bootstrap>`          |
|  3.4% |       7 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`          |
|  3.4% |       7 | `_get_module_details`       | `<frozen runpy>`                         |
|  1.5% |       3 | `_handle_fromlist`          | `<frozen importlib._bootstrap>`          |
|  0.5% |       1 | `_compile_bytecode`         | `<frozen importlib._bootstrap_external>` |
|  0.5% |       1 | `get_code`                  | `<frozen importlib._bootstrap_external>` |
|  0.5% |       1 | `convert_class`             | `/usr/lib/python3.11/enum.py`            |
|  0.5% |       1 | `<module>`                  | `/usr/lib/python3.11/uuid.py`            |
|  0.5% |       1 | `_path_stat`                | `<frozen importlib._bootstrap_external>` |
|  0.5% |       1 | `_path_is_mode_type`        | `<frozen importlib._bootstrap_external>` |
|  0.5% |       1 | `_path_isfile`              | `<frozen importlib._bootstrap_external>` |
|  0.5% |       1 | `find_spec`                 | `<frozen importlib._bootstrap_external>` |
|  0.5% |       1 | `_get_spec`                 | `<frozen importlib._bootstrap_external>` |
|  0.5% |       1 | `_find_spec`                | `<frozen importlib._bootstrap>`          |

##### Unknown

|    % | Samples | Function          | Location    |
| ---: | ------: | ----------------- | ----------- |
| 4.4% |       9 | `(no call stack)` | `<unknown>` |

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
| 70.9% |     117 | `format_str`    | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| 29.1% |      48 | `assert_stable` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `format_str` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller                 | Location                                               |
| -----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |     117 | `format_file_contents` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `check_stability_and_equivalence` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller                 | Location                                               |
| -----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |      73 | `format_file_contents` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Caller              | Location                                              |
| -----: | ------: | ------------------- | ----------------------------------------------------- |
| 100.0% |      71 | `visit`             | `/venv/lib/python3.11/site-packages/black/nodes.py`   |
|  97.2% |      69 | `visit_suite`       | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  56.3% |      40 | `visit_simple_stmt` | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  47.9% |      34 | `visit_power`       | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|   1.4% |       1 | `visit_DEDENT`      | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % | Samples | Caller             | Location                                               |
| -----: | ------: | ------------------ | ------------------------------------------------------ |
| 100.0% |      71 | `visit_default`    | `/venv/lib/python3.11/site-packages/black/nodes.py`    |
| 100.0% |      71 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |
|  97.2% |      69 | `visit_funcdef`    | `/venv/lib/python3.11/site-packages/black/linegen.py`  |
|  97.2% |      69 | `visit_stmt`       | `/venv/lib/python3.11/site-packages/black/linegen.py`  |
|   1.4% |       1 | `visit_decorators` | `/venv/lib/python3.11/site-packages/black/linegen.py`  |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % | Samples | Caller          | Location                                              |
| -----: | ------: | --------------- | ----------------------------------------------------- |
| 100.0% |      71 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit_suite` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Caller  | Location                                            |
| -----: | ------: | ------- | --------------------------------------------------- |
| 100.0% |      69 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Caller  | Location                                            |
| -----: | ------: | ------- | --------------------------------------------------- |
| 100.0% |      69 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Caller  | Location                                            |
| -----: | ------: | ------- | --------------------------------------------------- |
| 100.0% |      69 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|      % | Samples | Caller         | Location                                                      |
| -----: | ------: | -------------- | ------------------------------------------------------------- |
| 100.0% |      64 | `parse_string` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

|      % | Samples | Caller                  | Location                                              |
| -----: | ------: | ----------------------- | ----------------------------------------------------- |
| 100.0% |      12 | `_parse_single_version` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `exec_module` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller           | Location                        |
| -----: | ------: | ---------------- | ------------------------------- |
| 100.0% |       7 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller                    | Location                        |
| -----: | ------: | ------------------------- | ------------------------------- |
| 100.0% |       7 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller           | Location                        |
| -----: | ------: | ---------------- | ------------------------------- |
| 100.0% |       7 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller                      | Location                                                      |
| -----: | ------: | --------------------------- | ------------------------------------------------------------- |
| 100.0% |       7 | `<module>`                  | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 100.0% |       7 | `_get_module_details`       | `<frozen runpy>`                                              |
|  71.4% |       5 | `<module>`                  | `/venv/lib/python3.11/site-packages/black/comments.py`        |
|  42.9% |       3 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`                               |
|  28.6% |       2 | `<module>`                  | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller             | Location                                 |
| -----: | ------: | ------------------ | ---------------------------------------- |
| 100.0% |       7 | `exec_module`      | `<frozen importlib._bootstrap_external>` |
|  42.9% |       3 | `_handle_fromlist` | `<frozen importlib._bootstrap>`          |

##### `_get_module_details` (`<frozen runpy>`)

|      % | Samples | Caller                | Location         |
| -----: | ------: | --------------------- | ---------------- |
| 100.0% |       7 | `_get_module_details` | `<frozen runpy>` |
| 100.0% |       7 | `_run_module_as_main` | `<frozen runpy>` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>`)

|     % | Samples | Caller     | Location                                                |
| ----: | ------: | ---------- | ------------------------------------------------------- |
| 66.7% |       2 | `<module>` | `/venv/lib/python3.11/site-packages/blib2to3/pygram.py` |
| 66.7% |       2 | `<module>` | `/venv/lib/python3.11/site-packages/black/nodes.py`     |
| 33.3% |       1 | `<module>` | `/venv/lib/python3.11/site-packages/click/core.py`      |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller     | Location                                 |
| -----: | ------: | ---------- | ---------------------------------------- |
| 100.0% |       1 | `get_code` | `<frozen importlib._bootstrap_external>` |

##### `get_code` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller        | Location                                 |
| -----: | ------: | ------------- | ---------------------------------------- |
| 100.0% |       1 | `exec_module` | `<frozen importlib._bootstrap_external>` |

##### `convert_class` (`/usr/lib/python3.11/enum.py`)

|      % | Samples | Caller     | Location                      |
| -----: | ------: | ---------- | ----------------------------- |
| 100.0% |       1 | `<module>` | `/usr/lib/python3.11/uuid.py` |

##### `<module>` (`/usr/lib/python3.11/uuid.py`)

|      % | Samples | Caller                      | Location                        |
| -----: | ------: | --------------------------- | ------------------------------- |
| 100.0% |       1 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `_path_stat` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller               | Location                                 |
| -----: | ------: | -------------------- | ---------------------------------------- |
| 100.0% |       1 | `_path_is_mode_type` | `<frozen importlib._bootstrap_external>` |

##### `_path_is_mode_type` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller         | Location                                 |
| -----: | ------: | -------------- | ---------------------------------------- |
| 100.0% |       1 | `_path_isfile` | `<frozen importlib._bootstrap_external>` |

##### `_path_isfile` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller      | Location                                 |
| -----: | ------: | ----------- | ---------------------------------------- |
| 100.0% |       1 | `find_spec` | `<frozen importlib._bootstrap_external>` |

##### `find_spec` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller       | Location                                 |
| -----: | ------: | ------------ | ---------------------------------------- |
| 100.0% |       1 | `_get_spec`  | `<frozen importlib._bootstrap_external>` |
| 100.0% |       1 | `_find_spec` | `<frozen importlib._bootstrap>`          |

##### `_get_spec` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller      | Location                                 |
| -----: | ------: | ----------- | ---------------------------------------- |
| 100.0% |       1 | `find_spec` | `<frozen importlib._bootstrap_external>` |

##### `_find_spec` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller                    | Location                        |
| -----: | ------: | ------------------------- | ------------------------------- |
| 100.0% |       1 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_run_module_as_main` (`<frozen runpy>`)

|     % | Samples | Callee                | Location         |
| ----: | ------: | --------------------- | ---------------- |
| 96.4% |     190 | `_run_code`           | `<frozen runpy>` |
|  3.6% |       7 | `_get_module_details` | `<frozen runpy>` |

##### `format_file_contents` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|     % | Samples | Callee                            | Location                                               |
| ----: | ------: | --------------------------------- | ------------------------------------------------------ |
| 61.6% |     117 | `format_str`                      | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| 38.4% |      73 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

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
| 43.0% |      71 | `visit`                  | `/venv/lib/python3.11/site-packages/black/nodes.py`    |
| 38.8% |      64 | `lib2to3_parse`          | `/venv/lib/python3.11/site-packages/black/parsing.py`  |
|  7.3% |      12 | `transform_line`         | `/venv/lib/python3.11/site-packages/black/linegen.py`  |
|  7.3% |      12 | `detect_target_versions` | `/venv/lib/python3.11/site-packages/black/__init__.py` |
|  1.8% |       3 | `__str__`                | `/venv/lib/python3.11/site-packages/black/lines.py`    |

##### `format_str` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Callee             | Location                                               |
| -----: | ------: | ------------------ | ------------------------------------------------------ |
| 100.0% |     117 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `check_stability_and_equivalence` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|     % | Samples | Callee              | Location                                               |
| ----: | ------: | ------------------- | ------------------------------------------------------ |
| 68.5% |      50 | `assert_stable`     | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| 31.5% |      23 | `assert_equivalent` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Callee              | Location                                                |
| -----: | ------: | ------------------- | ------------------------------------------------------- |
| 100.0% |      71 | `visit_default`     | `/venv/lib/python3.11/site-packages/black/nodes.py`     |
|  35.2% |      25 | `append`            | `/venv/lib/python3.11/site-packages/black/lines.py`     |
|  21.1% |      15 | `generate_comments` | `/venv/lib/python3.11/site-packages/black/comments.py`  |
|   2.8% |       2 | `prefix`            | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % | Samples | Callee              | Location                                              |
| -----: | ------: | ------------------- | ----------------------------------------------------- |
| 100.0% |      71 | `visit_default`     | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  97.2% |      69 | `visit_suite`       | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  97.2% |      69 | `visit_funcdef`     | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  97.2% |      69 | `visit_stmt`        | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  57.7% |      41 | `visit_simple_stmt` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % | Samples | Callee  | Location                                            |
| -----: | ------: | ------- | --------------------------------------------------- |
| 100.0% |      71 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `visit_suite` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Callee          | Location                                              |
| -----: | ------: | --------------- | ----------------------------------------------------- |
| 100.0% |      69 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Callee  | Location                                            |
| -----: | ------: | ------- | --------------------------------------------------- |
| 100.0% |      69 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Callee                       | Location                                              |
| -----: | ------: | ---------------------------- | ----------------------------------------------------- |
| 100.0% |      69 | `visit`                      | `/venv/lib/python3.11/site-packages/black/nodes.py`   |
|   5.8% |       4 | `normalize_invisible_parens` | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|   2.9% |       2 | `line`                       | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|     % | Samples | Callee     | Location                                                      |
| ----: | ------: | ---------- | ------------------------------------------------------------- |
| 75.0% |      48 | `addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`  |
| 21.9% |      14 | `__next__` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `exec_module` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Callee                      | Location                                 |
| -----: | ------: | --------------------------- | ---------------------------------------- |
| 100.0% |       7 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`          |
|  14.3% |       1 | `get_code`                  | `<frozen importlib._bootstrap_external>` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee        | Location                                 |
| -----: | ------: | ------------- | ---------------------------------------- |
| 100.0% |       7 | `exec_module` | `<frozen importlib._bootstrap_external>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee           | Location                        |
| -----: | ------: | ---------------- | ------------------------------- |
| 100.0% |       7 | `_load_unlocked` | `<frozen importlib._bootstrap>` |
|  14.3% |       1 | `_find_spec`     | `<frozen importlib._bootstrap>` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee                    | Location                        |
| -----: | ------: | ------------------------- | ------------------------------- |
| 100.0% |       7 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee           | Location                                                      |
| -----: | ------: | ---------------- | ------------------------------------------------------------- |
| 100.0% |       7 | `<module>`       | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
|  71.4% |       5 | `<module>`       | `/venv/lib/python3.11/site-packages/black/nodes.py`           |
|  71.4% |       5 | `<module>`       | `/venv/lib/python3.11/site-packages/black/comments.py`        |
|  42.9% |       3 | `_find_and_load` | `<frozen importlib._bootstrap>`                               |
|  28.6% |       2 | `<module>`       | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `_get_module_details` (`<frozen runpy>`)

|      % | Samples | Callee                | Location                        |
| -----: | ------: | --------------------- | ------------------------------- |
| 100.0% |       7 | `_find_and_load`      | `<frozen importlib._bootstrap>` |
| 100.0% |       7 | `_get_module_details` | `<frozen runpy>`                |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee                      | Location                        |
| -----: | ------: | --------------------------- | ------------------------------- |
| 100.0% |       3 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `get_code` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Callee              | Location                                 |
| -----: | ------: | ------------------- | ---------------------------------------- |
| 100.0% |       1 | `_compile_bytecode` | `<frozen importlib._bootstrap_external>` |

##### `<module>` (`/usr/lib/python3.11/uuid.py`)

|      % | Samples | Callee          | Location                      |
| -----: | ------: | --------------- | ----------------------------- |
| 100.0% |       1 | `convert_class` | `/usr/lib/python3.11/enum.py` |

##### `_path_is_mode_type` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Callee       | Location                                 |
| -----: | ------: | ------------ | ---------------------------------------- |
| 100.0% |       1 | `_path_stat` | `<frozen importlib._bootstrap_external>` |

##### `_path_isfile` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Callee               | Location                                 |
| -----: | ------: | -------------------- | ---------------------------------------- |
| 100.0% |       1 | `_path_is_mode_type` | `<frozen importlib._bootstrap_external>` |

##### `find_spec` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Callee         | Location                                 |
| -----: | ------: | -------------- | ---------------------------------------- |
| 100.0% |       1 | `_path_isfile` | `<frozen importlib._bootstrap_external>` |
| 100.0% |       1 | `_get_spec`    | `<frozen importlib._bootstrap_external>` |

##### `_get_spec` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Callee      | Location                                 |
| -----: | ------: | ----------- | ---------------------------------------- |
| 100.0% |       1 | `find_spec` | `<frozen importlib._bootstrap_external>` |

##### `_find_spec` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee      | Location                                 |
| -----: | ------: | ----------- | ---------------------------------------- |
| 100.0% |       1 | `find_spec` | `<frozen importlib._bootstrap_external>` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `format_file_contents` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_as_main`

|    % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ---: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 9.2% |      19 | `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 5.8% |      12 | `parse` (`/usr/lib/python3.11/ast.py`) ← `_parse_single_version` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `parse_ast` ← `assert_equivalent` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 3.9% |       8 | `__new__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `convert` ← `shift` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 3.4% |       7 | `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`) ← `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_tokens` ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 2.9% |       6 | `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `detect_target_versions` ← `_format_str_once` ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 2.9% |       6 | `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 2.9% |       6 | `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 2.4% |       5 | `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 1.5% |       3 | `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `assert_equivalent` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 1.5% |       3 | `convert` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `shift` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 1.5% |       3 | `_hugging_power_ops_line_to_string` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `transform_line` ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 1.5% |       3 | `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 1.5% |       3 | `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `detect_target_versions` ← `_format_str_once` ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 1.5% |       3 | `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`) ← `mark` ← `append` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` |
| 1.5% |       3 | `generate_comments` (`/venv/lib/python3.11/site-packages/black/comments.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 1.5% |       3 | `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`) ← `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_tokens` ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 1.5% |       3 | `push` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 1.5% |       3 | `update_sibling_maps` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `prev_sibling` ← `whitespace` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `append` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 1.0% |       2 | `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 1.0% |       2 | `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
