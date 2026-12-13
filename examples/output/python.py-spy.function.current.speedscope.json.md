# Sampling profile

Spent 1.88s over 188 samples (10.0ms per sample).

| Category         |     % |    Time | Samples |
| ---------------- | ----: | ------: | ------: |
| Third-party      | 84.6% |   1.59s |     159 |
| Standard library | 10.1% | 190.0ms |      19 |
| Unknown          |  4.8% |  90.0ms |       9 |
| Ours             |  0.5% |  10.0ms |       1 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 1.79s (95.2%) _run_module_as_main at <frozen runpy>
│   ├── … 1.77s (94.1%) format_file_contents at /venv/lib/python3.11/site-packages/black/__init__.py
│   │   ├── 930.0ms (49.5%) format_str
│   │   │   └── 930.0ms (49.5%) _format_str_once
│   │   │       ├── … 460.0ms (24.5%, self 1.1%, self 1.6% globally) parse_tokens at /venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py
│   │   │       │   ├── 360.0ms (19.1%, self 1.6%) addtoken at /venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py
│   │   │       │   │   ├── 320.0ms (17.0%, self 6.4%, self 15.4% globally) _addtoken
│   │   │       │   │   │   ├── 90.0ms (4.8%) pop
│   │   │       │   │   │   ├── 80.0ms (4.3%) push
│   │   │       │   │   │   └── 30.0ms (1.6%) shift …
│   │   │       │   │   └── 10.0ms (0.5%) classify
│   │   │       │   └── 80.0ms (4.3%) __next__
│   │   │       │       └── 80.0ms (4.3%, self 3.7%, self 4.3% globally) generate_tokens at /venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py
│   │   │       │           └── 10.0ms (0.5%) is_fstring_start …
│   │   │       ├── 340.0ms (18.1%, self 1.1%) visit at /venv/lib/python3.11/site-packages/black/nodes.py
│   │   │       │   ├── … 230.0ms (12.2%, self 0.5%, self 1.6% globally) visit_default at /venv/lib/python3.11/site-packages/black/linegen.py
│   │   │       │   │   ├── 120.0ms (6.4%, self 4.3%, self 6.9% globally) generate_comments at /venv/lib/python3.11/site-packages/black/comments.py
│   │   │       │   │   │   └── … 40.0ms (2.1%, self 2.7% globally) changed at /venv/lib/python3.11/site-packages/blib2to3/pytree.py
│   │   │       │   │   └── 100.0ms (5.3%, self 1.1%, self 1.6% globally) append at /venv/lib/python3.11/site-packages/black/lines.py
│   │   │       │   │       ├── 40.0ms (2.1%, self 1.1%, self 2.7% globally) mark at /venv/lib/python3.11/site-packages/black/brackets.py
│   │   │       │   │       │   └── 20.0ms (1.1%) is_split_before_delimiter
│   │   │       │   │       └── 40.0ms (2.1%, self 0.5%, self 1.6% globally) whitespace at /venv/lib/python3.11/site-packages/black/nodes.py
│   │   │       │   │           └── 30.0ms (1.6%) prev_sibling at /venv/lib/python3.11/site-packages/blib2to3/pytree.py …
│   │   │       │   └── 90.0ms (4.8%) 5 more callees, led by (2.7%) visit_stmt at /venv/lib/python3.11/site-packages/black/linegen.py
│   │   │       └── 130.0ms (6.9%) 5 more callees, led by (2.7%) detect_target_versions
│   │   └── 840.0ms (44.7%, self 0.5%) check_stability_and_equivalence
│   │       ├── 590.0ms (31.4%) assert_stable
│   │       │   └── 590.0ms (31.4%) _format_str_once
│   │       │       ├── 90.0ms (4.8%) detect_target_versions
│   │       │       │   └── 90.0ms (4.8%, self 4.3%, self 6.4% globally) get_features_used
│   │       │       │       └── 10.0ms (0.5%, self 1.1% globally) pre_order at /venv/lib/python3.11/site-packages/blib2to3/pytree.py
│   │       │       ├── 70.0ms (3.7%, self 1.6%) transform_line at /venv/lib/python3.11/site-packages/black/linegen.py
│   │       │       │   └── 40.0ms (2.1%) 3 more callees, led by (1.1%) run_transformer
│   │       │       └── 430.0ms (22.9%) 5 more callees, led by (11.7%) lib2to3_parse at /venv/lib/python3.11/site-packages/black/parsing.py
│   │       └── 240.0ms (12.8%) assert_equivalent
│   │           ├── … 170.0ms (9.0%) parse at /usr/lib/python3.11/ast.py
│   │           └── 70.0ms (3.7%, self 2.1%) _stringify_ast at /venv/lib/python3.11/site-packages/black/parsing.py
│   │               └── … 30.0ms (1.6%) _stringify_ast_with_new_parent at /venv/lib/python3.11/site-packages/black/parsing.py
│   └── 20.0ms (1.1%) _get_module_details …
└── 90.0ms (4.8%) (no call stack)
```

## Hottest functions

### Self time

Functions with the most time spent within the function body, excluding callees.

|     % |    Time | Samples | Function                         | Location                                                        |
| ----: | ------: | ------: | -------------------------------- | --------------------------------------------------------------- |
| 15.4% | 290.0ms |      29 | `_addtoken`                      | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
|  9.0% | 170.0ms |      17 | `parse`                          | `/usr/lib/python3.11/ast.py`                                    |
|  6.9% | 130.0ms |      13 | `generate_comments`              | `/venv/lib/python3.11/site-packages/black/comments.py`          |
|  6.4% | 120.0ms |      12 | `get_features_used`              | `/venv/lib/python3.11/site-packages/black/__init__.py`          |
|  4.8% |  90.0ms |       9 | `(no call stack)`                | `<unknown>`                                                     |
|  4.8% |  90.0ms |       9 | `pop`                            | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
|  4.3% |  80.0ms |       8 | `generate_tokens`                | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |
|  4.3% |  80.0ms |       8 | `push`                           | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
|  2.7% |  50.0ms |       5 | `changed`                        | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|  2.7% |  50.0ms |       5 | `mark`                           | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
|  2.1% |  40.0ms |       4 | `_stringify_ast`                 | `/venv/lib/python3.11/site-packages/black/parsing.py`           |
|  1.6% |  30.0ms |       3 | `_stringify_ast_with_new_parent` | `/venv/lib/python3.11/site-packages/black/parsing.py`           |
|  1.6% |  30.0ms |       3 | `addtoken`                       | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
|  1.6% |  30.0ms |       3 | `append`                         | `/venv/lib/python3.11/site-packages/black/lines.py`             |
|  1.6% |  30.0ms |       3 | `hug_power_op`                   | `/venv/lib/python3.11/site-packages/black/trans.py`             |
|  1.6% |  30.0ms |       3 | `is_multiline_string`            | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
|  1.6% |  30.0ms |       3 | `parse_tokens`                   | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`   |
|  1.6% |  30.0ms |       3 | `transform_line`                 | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
|  1.6% |  30.0ms |       3 | `visit_default`                  | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
|  1.6% |  30.0ms |       3 | `whitespace`                     | `/venv/lib/python3.11/site-packages/black/nodes.py`             |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Third-party

|     % |    Time | Samples | Function                         | Location                                                        |
| ----: | ------: | ------: | -------------------------------- | --------------------------------------------------------------- |
| 15.4% | 290.0ms |      29 | `_addtoken`                      | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
|  6.9% | 130.0ms |      13 | `generate_comments`              | `/venv/lib/python3.11/site-packages/black/comments.py`          |
|  6.4% | 120.0ms |      12 | `get_features_used`              | `/venv/lib/python3.11/site-packages/black/__init__.py`          |
|  4.8% |  90.0ms |       9 | `pop`                            | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
|  4.3% |  80.0ms |       8 | `generate_tokens`                | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |
|  4.3% |  80.0ms |       8 | `push`                           | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
|  2.7% |  50.0ms |       5 | `changed`                        | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|  2.7% |  50.0ms |       5 | `mark`                           | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
|  2.1% |  40.0ms |       4 | `_stringify_ast`                 | `/venv/lib/python3.11/site-packages/black/parsing.py`           |
|  1.6% |  30.0ms |       3 | `_stringify_ast_with_new_parent` | `/venv/lib/python3.11/site-packages/black/parsing.py`           |
|  1.6% |  30.0ms |       3 | `addtoken`                       | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
|  1.6% |  30.0ms |       3 | `append`                         | `/venv/lib/python3.11/site-packages/black/lines.py`             |
|  1.6% |  30.0ms |       3 | `hug_power_op`                   | `/venv/lib/python3.11/site-packages/black/trans.py`             |
|  1.6% |  30.0ms |       3 | `is_multiline_string`            | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
|  1.6% |  30.0ms |       3 | `parse_tokens`                   | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`   |
|  1.6% |  30.0ms |       3 | `transform_line`                 | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
|  1.6% |  30.0ms |       3 | `visit_default`                  | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
|  1.6% |  30.0ms |       3 | `whitespace`                     | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
|  1.1% |  20.0ms |       2 | `__new__`                        | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|  1.1% |  20.0ms |       2 | `is_comment`                     | `/venv/lib/python3.11/site-packages/black/lines.py`             |

##### Standard library

|    % |    Time | Samples | Function            | Location                                 |
| ---: | ------: | ------: | ------------------- | ---------------------------------------- |
| 9.0% | 170.0ms |      17 | `parse`             | `/usr/lib/python3.11/ast.py`             |
| 0.5% |  10.0ms |       1 | `__new__`           | `<frozen abc>`                           |
| 0.5% |  10.0ms |       1 | `_compile_bytecode` | `<frozen importlib._bootstrap_external>` |

##### Unknown

|    % |   Time | Samples | Function          | Location    |
| ---: | -----: | ------: | ----------------- | ----------- |
| 4.8% | 90.0ms |       9 | `(no call stack)` | `<unknown>` |

#### Lines

Lines with the largest contribution to each function's self time.

##### `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|      % |    Time | Samples | Location                                                         |
| -----: | ------: | ------: | ---------------------------------------------------------------- |
| 100.0% | 290.0ms |      29 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:278` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

|      % |    Time | Samples | Location                        |
| -----: | ------: | ------: | ------------------------------- |
| 100.0% | 170.0ms |      17 | `/usr/lib/python3.11/ast.py:33` |

##### `generate_comments` (`/venv/lib/python3.11/site-packages/black/comments.py`)

|      % |    Time | Samples | Location                                                  |
| -----: | ------: | ------: | --------------------------------------------------------- |
| 100.0% | 130.0ms |      13 | `/venv/lib/python3.11/site-packages/black/comments.py:52` |

##### `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % |    Time | Samples | Location                                                    |
| -----: | ------: | ------: | ----------------------------------------------------------- |
| 100.0% | 120.0ms |      12 | `/venv/lib/python3.11/site-packages/black/__init__.py:1286` |

##### `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|      % |   Time | Samples | Location                                                         |
| -----: | -----: | ------: | ---------------------------------------------------------------- |
| 100.0% | 90.0ms |       9 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:386` |

##### `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

|      % |   Time | Samples | Location                                                            |
| -----: | -----: | ------: | ------------------------------------------------------------------- |
| 100.0% | 80.0ms |       8 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:554` |

##### `push` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|      % |   Time | Samples | Location                                                         |
| -----: | -----: | ------: | ---------------------------------------------------------------- |
| 100.0% | 80.0ms |       8 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:374` |

##### `changed` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|      % |   Time | Samples | Location                                                    |
| -----: | -----: | ------: | ----------------------------------------------------------- |
| 100.0% | 50.0ms |       5 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:160` |

##### `mark` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|      % |   Time | Samples | Location                                                  |
| -----: | -----: | ------: | --------------------------------------------------------- |
| 100.0% | 50.0ms |       5 | `/venv/lib/python3.11/site-packages/black/brackets.py:70` |

##### `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|      % |   Time | Samples | Location                                                  |
| -----: | -----: | ------: | --------------------------------------------------------- |
| 100.0% | 40.0ms |       4 | `/venv/lib/python3.11/site-packages/black/parsing.py:182` |

##### `_stringify_ast_with_new_parent` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|      % |   Time | Samples | Location                                                  |
| -----: | -----: | ------: | --------------------------------------------------------- |
| 100.0% | 30.0ms |       3 | `/venv/lib/python3.11/site-packages/black/parsing.py:174` |

##### `addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|      % |   Time | Samples | Location                                                         |
| -----: | -----: | ------: | ---------------------------------------------------------------- |
| 100.0% | 30.0ms |       3 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:230` |

##### `append` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|      % |   Time | Samples | Location                                               |
| -----: | -----: | ------: | ------------------------------------------------------ |
| 100.0% | 30.0ms |       3 | `/venv/lib/python3.11/site-packages/black/lines.py:52` |

##### `hug_power_op` (`/venv/lib/python3.11/site-packages/black/trans.py`)

|      % |   Time | Samples | Location                                               |
| -----: | -----: | ------: | ------------------------------------------------------ |
| 100.0% | 30.0ms |       3 | `/venv/lib/python3.11/site-packages/black/trans.py:81` |

##### `is_multiline_string` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % |   Time | Samples | Location                                                |
| -----: | -----: | ------: | ------------------------------------------------------- |
| 100.0% | 30.0ms |       3 | `/venv/lib/python3.11/site-packages/black/nodes.py:773` |

##### `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|      % |   Time | Samples | Location                                                          |
| -----: | -----: | ------: | ----------------------------------------------------------------- |
| 100.0% | 30.0ms |       3 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py:114` |

##### `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % |   Time | Samples | Location                                                  |
| -----: | -----: | ------: | --------------------------------------------------------- |
| 100.0% | 30.0ms |       3 | `/venv/lib/python3.11/site-packages/black/linegen.py:601` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % |   Time | Samples | Location                                                  |
| -----: | -----: | ------: | --------------------------------------------------------- |
| 100.0% | 30.0ms |       3 | `/venv/lib/python3.11/site-packages/black/linegen.py:134` |

##### `whitespace` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % |   Time | Samples | Location                                                |
| -----: | -----: | ------: | ------------------------------------------------------- |
| 100.0% | 30.0ms |       3 | `/venv/lib/python3.11/site-packages/black/nodes.py:183` |

##### `__new__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|      % |   Time | Samples | Location                                                   |
| -----: | -----: | ------: | ---------------------------------------------------------- |
| 100.0% | 20.0ms |       2 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:70` |

##### `is_comment` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|      % |   Time | Samples | Location                                                |
| -----: | -----: | ------: | ------------------------------------------------------- |
| 100.0% | 20.0ms |       2 | `/venv/lib/python3.11/site-packages/black/lines.py:113` |

##### `__new__` (`<frozen abc>`)

|      % |   Time | Samples | Location           |
| -----: | -----: | ------: | ------------------ |
| 100.0% | 10.0ms |       1 | `<frozen abc>:105` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|      % |   Time | Samples | Location                                     |
| -----: | -----: | ------: | -------------------------------------------- |
| 100.0% | 10.0ms |       1 | `<frozen importlib._bootstrap_external>:727` |

#### Callers

Callers with the largest contribution to each function's self time. Inlining can make caller attribution imprecise.

##### `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|      % |    Time | Samples | Caller     | Location                                                     |
| -----: | ------: | ------: | ---------- | ------------------------------------------------------------ |
| 100.0% | 290.0ms |      29 | `addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

|      % |    Time | Samples | Caller                  | Location                                              |
| -----: | ------: | ------: | ----------------------- | ----------------------------------------------------- |
| 100.0% | 170.0ms |      17 | `_parse_single_version` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `generate_comments` (`/venv/lib/python3.11/site-packages/black/comments.py`)

|      % |    Time | Samples | Caller          | Location                                              |
| -----: | ------: | ------: | --------------- | ----------------------------------------------------- |
| 100.0% | 130.0ms |      13 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % |    Time | Samples | Caller                   | Location                                               |
| -----: | ------: | ------: | ------------------------ | ------------------------------------------------------ |
| 100.0% | 120.0ms |      12 | `detect_target_versions` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|      % |   Time | Samples | Caller      | Location                                                     |
| -----: | -----: | ------: | ----------- | ------------------------------------------------------------ |
| 100.0% | 90.0ms |       9 | `_addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

|      % |   Time | Samples | Caller     | Location                                                      |
| -----: | -----: | ------: | ---------- | ------------------------------------------------------------- |
| 100.0% | 80.0ms |       8 | `__next__` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `push` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|      % |   Time | Samples | Caller      | Location                                                     |
| -----: | -----: | ------: | ----------- | ------------------------------------------------------------ |
| 100.0% | 80.0ms |       8 | `_addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `changed` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|     % |   Time | Samples | Caller    | Location                                                |
| ----: | -----: | ------: | --------- | ------------------------------------------------------- |
| 60.0% | 30.0ms |       3 | `prefix`  | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |
| 40.0% | 20.0ms |       2 | `changed` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `mark` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|      % |   Time | Samples | Caller   | Location                                            |
| -----: | -----: | ------: | -------- | --------------------------------------------------- |
| 100.0% | 50.0ms |       5 | `append` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|      % |   Time | Samples | Caller                           | Location                                              |
| -----: | -----: | ------: | -------------------------------- | ----------------------------------------------------- |
| 100.0% | 40.0ms |       4 | `_stringify_ast_with_new_parent` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `_stringify_ast_with_new_parent` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|      % |   Time | Samples | Caller           | Location                                              |
| -----: | -----: | ------: | ---------------- | ----------------------------------------------------- |
| 100.0% | 30.0ms |       3 | `_stringify_ast` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|      % |   Time | Samples | Caller         | Location                                                      |
| -----: | -----: | ------: | -------------- | ------------------------------------------------------------- |
| 100.0% | 30.0ms |       3 | `parse_tokens` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `append` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|      % |   Time | Samples | Caller          | Location                                              |
| -----: | -----: | ------: | --------------- | ----------------------------------------------------- |
| 100.0% | 30.0ms |       3 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `hug_power_op` (`/venv/lib/python3.11/site-packages/black/trans.py`)

|     % |   Time | Samples | Caller                              | Location                                              |
| ----: | -----: | ------: | ----------------------------------- | ----------------------------------------------------- |
| 66.7% | 20.0ms |       2 | `run_transformer`                   | `/venv/lib/python3.11/site-packages/black/linegen.py` |
| 33.3% | 10.0ms |       1 | `_hugging_power_ops_line_to_string` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `is_multiline_string` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % |   Time | Samples | Caller                       | Location                                              |
| -----: | -----: | ------: | ---------------------------- | ----------------------------------------------------- |
| 100.0% | 30.0ms |       3 | `normalize_invisible_parens` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|      % |   Time | Samples | Caller         | Location                                                      |
| -----: | -----: | ------: | -------------- | ------------------------------------------------------------- |
| 100.0% | 30.0ms |       3 | `parse_string` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % |   Time | Samples | Caller             | Location                                               |
| -----: | -----: | ------: | ------------------ | ------------------------------------------------------ |
| 100.0% | 30.0ms |       3 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % |   Time | Samples | Caller  | Location                                            |
| -----: | -----: | ------: | ------- | --------------------------------------------------- |
| 100.0% | 30.0ms |       3 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `whitespace` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % |   Time | Samples | Caller   | Location                                            |
| -----: | -----: | ------: | -------- | --------------------------------------------------- |
| 100.0% | 30.0ms |       3 | `append` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `__new__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|      % |   Time | Samples | Caller    | Location                                                |
| -----: | -----: | ------: | --------- | ------------------------------------------------------- |
| 100.0% | 20.0ms |       2 | `convert` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `is_comment` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|      % |   Time | Samples | Caller              | Location                                            |
| -----: | -----: | ------: | ------------------- | --------------------------------------------------- |
| 100.0% | 20.0ms |       2 | `maybe_empty_lines` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `__new__` (`<frozen abc>`)

|      % |   Time | Samples | Caller     | Location                           |
| -----: | -----: | ------: | ---------- | ---------------------------------- |
| 100.0% | 10.0ms |       1 | `<module>` | `/usr/lib/python3.11/selectors.py` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|      % |   Time | Samples | Caller     | Location                                 |
| -----: | -----: | ------: | ---------- | ---------------------------------------- |
| 100.0% | 10.0ms |       1 | `get_code` | `<frozen importlib._bootstrap_external>` |

### Total time

Functions with the most time spent within the function and its callees. Every value includes callees.

|     % |    Time | Samples | Function                          | Location                                                      |
| ----: | ------: | ------: | --------------------------------- | ------------------------------------------------------------- |
| 95.2% |   1.79s |     179 | `_run_module_as_main`             | `<frozen runpy>`                                              |
| 94.1% |   1.77s |     177 | `<module>`                        | `/venv/lib/python3.11/site-packages/black/__main__.py`        |
| 94.1% |   1.77s |     177 | `__call__`                        | `/venv/lib/python3.11/site-packages/click/core.py`            |
| 94.1% |   1.77s |     177 | `_run_code`                       | `<frozen runpy>`                                              |
| 94.1% |   1.77s |     177 | `format_file_contents`            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 94.1% |   1.77s |     177 | `format_file_in_place`            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 94.1% |   1.77s |     177 | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py`            |
| 94.1% |   1.77s |     177 | `main`                            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 94.1% |   1.77s |     177 | `main`                            | `/venv/lib/python3.11/site-packages/click/core.py`            |
| 94.1% |   1.77s |     177 | `new_func`                        | `/venv/lib/python3.11/site-packages/click/decorators.py`      |
| 94.1% |   1.77s |     177 | `patched_main`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 94.1% |   1.77s |     177 | `reformat_one`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 80.9% |   1.52s |     152 | `_format_str_once`                | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 49.5% | 930.0ms |      93 | `format_str`                      | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 44.7% | 840.0ms |      84 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 36.2% | 680.0ms |      68 | `lib2to3_parse`                   | `/venv/lib/python3.11/site-packages/black/parsing.py`         |
| 36.2% | 680.0ms |      68 | `parse_string`                    | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
| 36.2% | 680.0ms |      68 | `parse_tokens`                    | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
| 31.4% | 590.0ms |      59 | `assert_stable`                   | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 29.8% | 560.0ms |      56 | `addtoken`                        | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`  |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Third-party

|     % |    Time | Samples | Function                          | Location                                                      |
| ----: | ------: | ------: | --------------------------------- | ------------------------------------------------------------- |
| 94.1% |   1.77s |     177 | `<module>`                        | `/venv/lib/python3.11/site-packages/black/__main__.py`        |
| 94.1% |   1.77s |     177 | `__call__`                        | `/venv/lib/python3.11/site-packages/click/core.py`            |
| 94.1% |   1.77s |     177 | `format_file_contents`            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 94.1% |   1.77s |     177 | `format_file_in_place`            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 94.1% |   1.77s |     177 | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py`            |
| 94.1% |   1.77s |     177 | `main`                            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 94.1% |   1.77s |     177 | `main`                            | `/venv/lib/python3.11/site-packages/click/core.py`            |
| 94.1% |   1.77s |     177 | `new_func`                        | `/venv/lib/python3.11/site-packages/click/decorators.py`      |
| 94.1% |   1.77s |     177 | `patched_main`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 94.1% |   1.77s |     177 | `reformat_one`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 80.9% |   1.52s |     152 | `_format_str_once`                | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 49.5% | 930.0ms |      93 | `format_str`                      | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 44.7% | 840.0ms |      84 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 36.2% | 680.0ms |      68 | `lib2to3_parse`                   | `/venv/lib/python3.11/site-packages/black/parsing.py`         |
| 36.2% | 680.0ms |      68 | `parse_string`                    | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
| 36.2% | 680.0ms |      68 | `parse_tokens`                    | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
| 31.4% | 590.0ms |      59 | `assert_stable`                   | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 29.8% | 560.0ms |      56 | `addtoken`                        | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`  |
| 27.7% | 520.0ms |      52 | `_addtoken`                       | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`  |
| 27.7% | 520.0ms |      52 | `visit`                           | `/venv/lib/python3.11/site-packages/black/nodes.py`           |

##### Standard library

|     % |    Time | Samples | Function                    | Location                                 |
| ----: | ------: | ------: | --------------------------- | ---------------------------------------- |
| 95.2% |   1.79s |     179 | `_run_module_as_main`       | `<frozen runpy>`                         |
| 94.1% |   1.77s |     177 | `_run_code`                 | `<frozen runpy>`                         |
|  9.0% | 170.0ms |      17 | `parse`                     | `/usr/lib/python3.11/ast.py`             |
|  1.1% |  20.0ms |       2 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`          |
|  1.1% |  20.0ms |       2 | `_find_and_load`            | `<frozen importlib._bootstrap>`          |
|  1.1% |  20.0ms |       2 | `_find_and_load_unlocked`   | `<frozen importlib._bootstrap>`          |
|  1.1% |  20.0ms |       2 | `_get_module_details`       | `<frozen runpy>`                         |
|  1.1% |  20.0ms |       2 | `_load_unlocked`            | `<frozen importlib._bootstrap>`          |
|  1.1% |  20.0ms |       2 | `exec_module`               | `<frozen importlib._bootstrap_external>` |
|  0.5% |  10.0ms |       1 | `<module>`                  | `/usr/lib/python3.11/selectors.py`       |
|  0.5% |  10.0ms |       1 | `<module>`                  | `/usr/lib/python3.11/subprocess.py`      |
|  0.5% |  10.0ms |       1 | `__new__`                   | `<frozen abc>`                           |
|  0.5% |  10.0ms |       1 | `_compile_bytecode`         | `<frozen importlib._bootstrap_external>` |
|  0.5% |  10.0ms |       1 | `get_code`                  | `<frozen importlib._bootstrap_external>` |

##### Unknown

|    % |   Time | Samples | Function          | Location    |
| ---: | -----: | ------: | ----------------- | ----------- |
| 4.8% | 90.0ms |       9 | `(no call stack)` | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`)

|      % |  Time | Samples | Caller      | Location         |
| -----: | ----: | ------: | ----------- | ---------------- |
| 100.0% | 1.77s |     177 | `_run_code` | `<frozen runpy>` |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % |  Time | Samples | Caller         | Location                                               |
| -----: | ----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% | 1.77s |     177 | `patched_main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `_run_code` (`<frozen runpy>`)

|      % |  Time | Samples | Caller                | Location         |
| -----: | ----: | ------: | --------------------- | ---------------- |
| 100.0% | 1.77s |     177 | `_run_module_as_main` | `<frozen runpy>` |

##### `format_file_contents` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % |  Time | Samples | Caller                 | Location                                               |
| -----: | ----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% | 1.77s |     177 | `format_file_in_place` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `format_file_in_place` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % |  Time | Samples | Caller         | Location                                               |
| -----: | ----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% | 1.77s |     177 | `reformat_one` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % |  Time | Samples | Caller   | Location                                           |
| -----: | ----: | ------: | -------- | -------------------------------------------------- |
| 100.0% | 1.77s |     177 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py` |
| 100.0% | 1.77s |     177 | `main`   | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % |  Time | Samples | Caller     | Location                                                 |
| -----: | ----: | ------: | ---------- | -------------------------------------------------------- |
| 100.0% | 1.77s |     177 | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % |  Time | Samples | Caller     | Location                                           |
| -----: | ----: | ------: | ---------- | -------------------------------------------------- |
| 100.0% | 1.77s |     177 | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`)

|      % |  Time | Samples | Caller   | Location                                           |
| -----: | ----: | ------: | -------- | -------------------------------------------------- |
| 100.0% | 1.77s |     177 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % |  Time | Samples | Caller     | Location                                               |
| -----: | ----: | ------: | ---------- | ------------------------------------------------------ |
| 100.0% | 1.77s |     177 | `<module>` | `/venv/lib/python3.11/site-packages/black/__main__.py` |

##### `reformat_one` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % |  Time | Samples | Caller | Location                                               |
| -----: | ----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% | 1.77s |     177 | `main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|     % |    Time | Samples | Caller          | Location                                               |
| ----: | ------: | ------: | --------------- | ------------------------------------------------------ |
| 61.2% | 930.0ms |      93 | `format_str`    | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| 38.8% | 590.0ms |      59 | `assert_stable` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `format_str` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % |    Time | Samples | Caller                 | Location                                               |
| -----: | ------: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% | 930.0ms |      93 | `format_file_contents` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `check_stability_and_equivalence` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % |    Time | Samples | Caller                 | Location                                               |
| -----: | ------: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% | 840.0ms |      84 | `format_file_contents` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|      % |    Time | Samples | Caller             | Location                                               |
| -----: | ------: | ------: | ------------------ | ------------------------------------------------------ |
| 100.0% | 680.0ms |      68 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `parse_string` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|      % |    Time | Samples | Caller          | Location                                              |
| -----: | ------: | ------: | --------------- | ----------------------------------------------------- |
| 100.0% | 680.0ms |      68 | `lib2to3_parse` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|      % |    Time | Samples | Caller         | Location                                                      |
| -----: | ------: | ------: | -------------- | ------------------------------------------------------------- |
| 100.0% | 680.0ms |      68 | `parse_string` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `assert_stable` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % |    Time | Samples | Caller                            | Location                                               |
| -----: | ------: | ------: | --------------------------------- | ------------------------------------------------------ |
| 100.0% | 590.0ms |      59 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|      % |    Time | Samples | Caller         | Location                                                      |
| -----: | ------: | ------: | -------------- | ------------------------------------------------------------- |
| 100.0% | 560.0ms |      56 | `parse_tokens` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|      % |    Time | Samples | Caller     | Location                                                     |
| -----: | ------: | ------: | ---------- | ------------------------------------------------------------ |
| 100.0% | 520.0ms |      52 | `addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % |    Time | Samples | Caller             | Location                                               |
| -----: | ------: | ------: | ------------------ | ------------------------------------------------------ |
| 100.0% | 520.0ms |      52 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| 100.0% | 520.0ms |      52 | `visit_default`    | `/venv/lib/python3.11/site-packages/black/nodes.py`    |
|  98.1% | 510.0ms |      51 | `visit_stmt`       | `/venv/lib/python3.11/site-packages/black/linegen.py`  |
|  96.2% | 500.0ms |      50 | `visit_funcdef`    | `/venv/lib/python3.11/site-packages/black/linegen.py`  |

##### `parse` (`/usr/lib/python3.11/ast.py`)

|      % |    Time | Samples | Caller                  | Location                                              |
| -----: | ------: | ------: | ----------------------- | ----------------------------------------------------- |
| 100.0% | 170.0ms |      17 | `_parse_single_version` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|      % |   Time | Samples | Caller        | Location                                 |
| -----: | -----: | ------: | ------------- | ---------------------------------------- |
| 100.0% | 20.0ms |       2 | `exec_module` | `<frozen importlib._bootstrap_external>` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|      % |   Time | Samples | Caller                | Location                                                     |
| -----: | -----: | ------: | --------------------- | ------------------------------------------------------------ |
| 100.0% | 20.0ms |       2 | `<module>`            | `/venv/lib/python3.11/site-packages/black/__init__.py`       |
| 100.0% | 20.0ms |       2 | `<module>`            | `/venv/lib/python3.11/site-packages/black/files.py`          |
| 100.0% | 20.0ms |       2 | `<module>`            | `/venv/lib/python3.11/site-packages/packaging/specifiers.py` |
| 100.0% | 20.0ms |       2 | `_get_module_details` | `<frozen runpy>`                                             |
|  50.0% | 10.0ms |       1 | `<module>`            | `/usr/lib/python3.11/subprocess.py`                          |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % |   Time | Samples | Caller           | Location                        |
| -----: | -----: | ------: | ---------------- | ------------------------------- |
| 100.0% | 20.0ms |       2 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `_get_module_details` (`<frozen runpy>`)

|      % |   Time | Samples | Caller                | Location         |
| -----: | -----: | ------: | --------------------- | ---------------- |
| 100.0% | 20.0ms |       2 | `_get_module_details` | `<frozen runpy>` |
| 100.0% | 20.0ms |       2 | `_run_module_as_main` | `<frozen runpy>` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % |   Time | Samples | Caller                    | Location                        |
| -----: | -----: | ------: | ------------------------- | ------------------------------- |
| 100.0% | 20.0ms |       2 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `exec_module` (`<frozen importlib._bootstrap_external>`)

|      % |   Time | Samples | Caller           | Location                        |
| -----: | -----: | ------: | ---------------- | ------------------------------- |
| 100.0% | 20.0ms |       2 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `<module>` (`/usr/lib/python3.11/selectors.py`)

|      % |   Time | Samples | Caller                      | Location                        |
| -----: | -----: | ------: | --------------------------- | ------------------------------- |
| 100.0% | 10.0ms |       1 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `<module>` (`/usr/lib/python3.11/subprocess.py`)

|      % |   Time | Samples | Caller                      | Location                        |
| -----: | -----: | ------: | --------------------------- | ------------------------------- |
| 100.0% | 10.0ms |       1 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `__new__` (`<frozen abc>`)

|      % |   Time | Samples | Caller     | Location                           |
| -----: | -----: | ------: | ---------- | ---------------------------------- |
| 100.0% | 10.0ms |       1 | `<module>` | `/usr/lib/python3.11/selectors.py` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|      % |   Time | Samples | Caller     | Location                                 |
| -----: | -----: | ------: | ---------- | ---------------------------------------- |
| 100.0% | 10.0ms |       1 | `get_code` | `<frozen importlib._bootstrap_external>` |

##### `get_code` (`<frozen importlib._bootstrap_external>`)

|      % |   Time | Samples | Caller        | Location                                 |
| -----: | -----: | ------: | ------------- | ---------------------------------------- |
| 100.0% | 10.0ms |       1 | `exec_module` | `<frozen importlib._bootstrap_external>` |

#### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_run_module_as_main` (`<frozen runpy>`)

|     % |   Time | Samples | Callee                | Location         |
| ----: | -----: | ------: | --------------------- | ---------------- |
| 98.9% |  1.77s |     177 | `_run_code`           | `<frozen runpy>` |
|  1.1% | 20.0ms |       2 | `_get_module_details` | `<frozen runpy>` |

##### `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`)

|      % |  Time | Samples | Callee         | Location                                               |
| -----: | ----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% | 1.77s |     177 | `patched_main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % |  Time | Samples | Callee | Location                                           |
| -----: | ----: | ------: | ------ | -------------------------------------------------- |
| 100.0% | 1.77s |     177 | `main` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `_run_code` (`<frozen runpy>`)

|      % |  Time | Samples | Callee     | Location                                               |
| -----: | ----: | ------: | ---------- | ------------------------------------------------------ |
| 100.0% | 1.77s |     177 | `<module>` | `/venv/lib/python3.11/site-packages/black/__main__.py` |

##### `format_file_contents` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|     % |    Time | Samples | Callee                            | Location                                               |
| ----: | ------: | ------: | --------------------------------- | ------------------------------------------------------ |
| 52.5% | 930.0ms |      93 | `format_str`                      | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| 47.5% | 840.0ms |      84 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `format_file_in_place` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % |  Time | Samples | Callee                 | Location                                               |
| -----: | ----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% | 1.77s |     177 | `format_file_contents` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % |  Time | Samples | Callee     | Location                                                 |
| -----: | ----: | ------: | ---------- | -------------------------------------------------------- |
| 100.0% | 1.77s |     177 | `invoke`   | `/venv/lib/python3.11/site-packages/click/core.py`       |
| 100.0% | 1.77s |     177 | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py` |

##### `main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % |  Time | Samples | Callee         | Location                                               |
| -----: | ----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% | 1.77s |     177 | `reformat_one` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % |  Time | Samples | Callee   | Location                                           |
| -----: | ----: | ------: | -------- | -------------------------------------------------- |
| 100.0% | 1.77s |     177 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`)

|      % |  Time | Samples | Callee | Location                                               |
| -----: | ----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% | 1.77s |     177 | `main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % |  Time | Samples | Callee     | Location                                           |
| -----: | ----: | ------: | ---------- | -------------------------------------------------- |
| 100.0% | 1.77s |     177 | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `reformat_one` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % |  Time | Samples | Callee                 | Location                                               |
| -----: | ----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% | 1.77s |     177 | `format_file_in_place` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|     % |    Time | Samples | Callee                   | Location                                               |
| ----: | ------: | ------: | ------------------------ | ------------------------------------------------------ |
| 44.7% | 680.0ms |      68 | `lib2to3_parse`          | `/venv/lib/python3.11/site-packages/black/parsing.py`  |
| 34.2% | 520.0ms |      52 | `visit`                  | `/venv/lib/python3.11/site-packages/black/nodes.py`    |
|  9.2% | 140.0ms |      14 | `detect_target_versions` | `/venv/lib/python3.11/site-packages/black/__init__.py` |
|  5.9% |  90.0ms |       9 | `transform_line`         | `/venv/lib/python3.11/site-packages/black/linegen.py`  |
|  2.6% |  40.0ms |       4 | `maybe_empty_lines`      | `/venv/lib/python3.11/site-packages/black/lines.py`    |

##### `format_str` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % |    Time | Samples | Callee             | Location                                               |
| -----: | ------: | ------: | ------------------ | ------------------------------------------------------ |
| 100.0% | 930.0ms |      93 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `check_stability_and_equivalence` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|     % |    Time | Samples | Callee              | Location                                               |
| ----: | ------: | ------: | ------------------- | ------------------------------------------------------ |
| 70.2% | 590.0ms |      59 | `assert_stable`     | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| 28.6% | 240.0ms |      24 | `assert_equivalent` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|      % |    Time | Samples | Callee         | Location                                                      |
| -----: | ------: | ------: | -------------- | ------------------------------------------------------------- |
| 100.0% | 680.0ms |      68 | `parse_string` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `parse_string` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|      % |    Time | Samples | Callee         | Location                                                      |
| -----: | ------: | ------: | -------------- | ------------------------------------------------------------- |
| 100.0% | 680.0ms |      68 | `parse_tokens` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|     % |    Time | Samples | Callee     | Location                                                      |
| ----: | ------: | ------: | ---------- | ------------------------------------------------------------- |
| 82.4% | 560.0ms |      56 | `addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`  |
| 13.2% |  90.0ms |       9 | `__next__` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `assert_stable` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % |    Time | Samples | Callee             | Location                                               |
| -----: | ------: | ------: | ------------------ | ------------------------------------------------------ |
| 100.0% | 590.0ms |      59 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|     % |    Time | Samples | Callee      | Location                                                     |
| ----: | ------: | ------: | ----------- | ------------------------------------------------------------ |
| 92.9% | 520.0ms |      52 | `_addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |
|  1.8% |  10.0ms |       1 | `classify`  | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|     % |   Time | Samples | Callee  | Location                                                     |
| ----: | -----: | ------: | ------- | ------------------------------------------------------------ |
| 17.3% | 90.0ms |       9 | `pop`   | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |
| 15.4% | 80.0ms |       8 | `push`  | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |
| 11.5% | 60.0ms |       6 | `shift` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % |    Time | Samples | Callee              | Location                                              |
| -----: | ------: | ------: | ------------------- | ----------------------------------------------------- |
| 100.0% | 520.0ms |      52 | `visit_default`     | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  98.1% | 510.0ms |      51 | `visit_stmt`        | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  98.1% | 510.0ms |      51 | `visit_suite`       | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  96.2% | 500.0ms |      50 | `visit_funcdef`     | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  78.8% | 410.0ms |      41 | `visit_simple_stmt` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|      % |   Time | Samples | Callee     | Location                                                     |
| -----: | -----: | ------: | ---------- | ------------------------------------------------------------ |
| 100.0% | 20.0ms |       2 | `<module>` | `/venv/lib/python3.11/site-packages/black/__init__.py`       |
| 100.0% | 20.0ms |       2 | `<module>` | `/venv/lib/python3.11/site-packages/black/files.py`          |
| 100.0% | 20.0ms |       2 | `<module>` | `/venv/lib/python3.11/site-packages/packaging/specifiers.py` |
|  50.0% | 10.0ms |       1 | `<module>` | `/usr/lib/python3.11/selectors.py`                           |
|  50.0% | 10.0ms |       1 | `<module>` | `/usr/lib/python3.11/subprocess.py`                          |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|      % |   Time | Samples | Callee                    | Location                        |
| -----: | -----: | ------: | ------------------------- | ------------------------------- |
| 100.0% | 20.0ms |       2 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % |   Time | Samples | Callee           | Location                        |
| -----: | -----: | ------: | ---------------- | ------------------------------- |
| 100.0% | 20.0ms |       2 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_get_module_details` (`<frozen runpy>`)

|      % |   Time | Samples | Callee                | Location                        |
| -----: | -----: | ------: | --------------------- | ------------------------------- |
| 100.0% | 20.0ms |       2 | `_find_and_load`      | `<frozen importlib._bootstrap>` |
| 100.0% | 20.0ms |       2 | `_get_module_details` | `<frozen runpy>`                |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % |   Time | Samples | Callee        | Location                                 |
| -----: | -----: | ------: | ------------- | ---------------------------------------- |
| 100.0% | 20.0ms |       2 | `exec_module` | `<frozen importlib._bootstrap_external>` |

##### `exec_module` (`<frozen importlib._bootstrap_external>`)

|      % |   Time | Samples | Callee                      | Location                                 |
| -----: | -----: | ------: | --------------------------- | ---------------------------------------- |
| 100.0% | 20.0ms |       2 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`          |
|  50.0% | 10.0ms |       1 | `get_code`                  | `<frozen importlib._bootstrap_external>` |

##### `<module>` (`/usr/lib/python3.11/selectors.py`)

|      % |   Time | Samples | Callee    | Location       |
| -----: | -----: | ------: | --------- | -------------- |
| 100.0% | 10.0ms |       1 | `__new__` | `<frozen abc>` |

##### `<module>` (`/usr/lib/python3.11/subprocess.py`)

|      % |   Time | Samples | Callee           | Location                        |
| -----: | -----: | ------: | ---------------- | ------------------------------- |
| 100.0% | 10.0ms |       1 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `get_code` (`<frozen importlib._bootstrap_external>`)

|      % |   Time | Samples | Callee              | Location                                 |
| -----: | -----: | ------: | ------------------- | ---------------------------------------- |
| 100.0% | 10.0ms |       1 | `_compile_bytecode` | `<frozen importlib._bootstrap_external>` |

## Hottest call stacks

Call stacks with the most time spent in their leaf frame.

Common call stack: `format_file_contents` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_as_main`

|    % |    Time | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ---: | ------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 9.0% | 170.0ms |      17 | `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 9.0% | 170.0ms |      17 | `parse` (`/usr/lib/python3.11/ast.py`) ← `_parse_single_version` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `parse_ast` ← `assert_equivalent` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 6.4% | 120.0ms |      12 | `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 4.8% |  90.0ms |       9 | `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 4.3% |  80.0ms |       8 | `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `detect_target_versions` ← `_format_str_once` ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 4.3% |  80.0ms |       8 | `push` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 3.7% |  70.0ms |       7 | `generate_comments` (`/venv/lib/python3.11/site-packages/black/comments.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 3.7% |  70.0ms |       7 | `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`) ← `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_tokens` ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 2.7% |  50.0ms |       5 | `generate_comments` (`/venv/lib/python3.11/site-packages/black/comments.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                 |
| 2.1% |  40.0ms |       4 | `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `detect_target_versions` ← `_format_str_once` ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 1.6% |  30.0ms |       3 | `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `assert_equivalent` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 1.6% |  30.0ms |       3 | `addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 1.6% |  30.0ms |       3 | `is_multiline_string` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `normalize_invisible_parens` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 1.6% |  30.0ms |       3 | `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 1.1% |  20.0ms |       2 | `changed` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `prefix` ← `normalize_trailing_prefix` (`/venv/lib/python3.11/site-packages/black/comments.py`) ← `generate_comments` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                           |
| 1.1% |  20.0ms |       2 | `hug_power_op` (`/venv/lib/python3.11/site-packages/black/trans.py`) ← `run_transformer` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `transform_line` ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 1.1% |  20.0ms |       2 | `mark` (`/venv/lib/python3.11/site-packages/black/brackets.py`) ← `append` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 1.1% |  20.0ms |       2 | `normalize_string_prefix` (`/venv/lib/python3.11/site-packages/black/strings.py`) ← `visit_STRING` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` |
| 1.1% |  20.0ms |       2 | `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 1.1% |  20.0ms |       2 | `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
