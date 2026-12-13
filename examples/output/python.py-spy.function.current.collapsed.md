# Sampling profile

Collected 231 samples.

| Category         |     % | Samples |
| ---------------- | ----: | ------: |
| Third-party      | 89.6% |     207 |
| Standard library |  7.8% |      18 |
| Unknown          |  2.2% |       5 |
| Ours             |  0.4% |       1 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 226 samples (97.8%) _run_module_as_main at <frozen runpy>
│   ├── … 222 samples (96.1%) format_file_contents at /venv/lib/python3.11/site-packages/black/__init__.py
│   │   ├── 147 samples (63.6%) format_str
│   │   │   └── 147 samples (63.6%, self 0.9%) _format_str_once
│   │   │       ├── … 62 samples (26.8%, self 0.9%) parse_tokens at /venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py
│   │   │       │   ├── 45 samples (19.5%) addtoken at /venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py
│   │   │       │   │   └── 45 samples (19.5%, self 6.1%, self 9.1% globally) _addtoken
│   │   │       │   │       ├── 19 samples (8.2%) push
│   │   │       │   │       └── 12 samples (5.2%) 2 more callees, led by (2.6%) pop
│   │   │       │   └── 14 samples (6.1%, self 0.9%) __next__
│   │   │       │       └── 12 samples (5.2%, self 4.8%, self 9.5% globally) generate_tokens at /venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py
│   │   │       ├── 44 samples (19.0%, self 1.7% globally) visit at /venv/lib/python3.11/site-packages/black/nodes.py
│   │   │       │   ├── … 31 samples (13.4%, self 2.6%, self 3.9% globally) visit_default at /venv/lib/python3.11/site-packages/black/linegen.py
│   │   │       │   │   ├── 20 samples (8.7%) append at /venv/lib/python3.11/site-packages/black/lines.py
│   │   │       │   │   │   ├── 16 samples (6.9%, self 3.0%) mark at /venv/lib/python3.11/site-packages/black/brackets.py
│   │   │       │   │   │   │   └── 8 samples (3.5%, self 4.8% globally) is_split_before_delimiter
│   │   │       │   │   │   └── 3 samples (1.3%) whitespace at /venv/lib/python3.11/site-packages/black/nodes.py …
│   │   │       │   │   └── 5 samples (2.2%) generate_comments at /venv/lib/python3.11/site-packages/black/comments.py
│   │   │       │   │       └── … 3 samples (1.3%, self 2.6% globally) changed at /venv/lib/python3.11/site-packages/blib2to3/pytree.py
│   │   │       │   └── 12 samples (5.2%) 5 more callees, led by (1.7%) visit_NUMBER at /venv/lib/python3.11/site-packages/black/linegen.py
│   │   │       ├── 21 samples (9.1%, self 1.3%) transform_line at /venv/lib/python3.11/site-packages/black/linegen.py
│   │   │       │   ├── … 7 samples (3.0%) line_to_string at /venv/lib/python3.11/site-packages/black/lines.py
│   │   │       │   │   └── 6 samples (2.6%, self 1.7%, self 2.6% globally) __str__
│   │   │       │   │       └── 2 samples (0.9%) __str__ at /venv/lib/python3.11/site-packages/blib2to3/pytree.py
│   │   │       │   ├── 4 samples (1.7%, self 1.3%) run_transformer
│   │   │       │   ├── 3 samples (1.3%) contains_implicit_multiline_string_with_comments at /venv/lib/python3.11/site-packages/black/lines.py
│   │   │       │   └── 4 samples (1.7%) 2 more callees, led by (1.3%) _hugging_power_ops_line_to_string at /venv/lib/python3.11/site-packages/black/linegen.py
│   │   │       ├── 10 samples (4.3%) detect_target_versions
│   │   │       │   └── 10 samples (4.3%, self 3.9%) get_features_used
│   │   │       └── 8 samples (3.5%) 3 more callees, led by (1.7%) maybe_empty_lines at /venv/lib/python3.11/site-packages/black/lines.py
│   │   └── 75 samples (32.5%) check_stability_and_equivalence
│   │       ├── 51 samples (22.1%) assert_stable
│   │       │   └── 51 samples (22.1%) _format_str_once
│   │       │       └── 51 samples (22.1%) 6 more callees, led by (10.4%) lib2to3_parse at /venv/lib/python3.11/site-packages/black/parsing.py
│   │       └── 24 samples (10.4%) assert_equivalent
│   │           ├── … 13 samples (5.6%) parse at /usr/lib/python3.11/ast.py
│   │           └── 11 samples (4.8%, self 3.0%) _stringify_ast at /venv/lib/python3.11/site-packages/black/parsing.py
│   │               └── 4 samples (1.7%) _stringify_ast_with_new_parent
│   └── 4 samples (1.7%) _get_module_details …
└── 5 samples (2.2%) (no call stack)
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|    % | Samples | Function                                           | Location                                                        |
| ---: | ------: | -------------------------------------------------- | --------------------------------------------------------------- |
| 9.5% |      22 | `generate_tokens`                                  | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |
| 9.1% |      21 | `_addtoken`                                        | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
| 8.2% |      19 | `push`                                             | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
| 5.6% |      13 | `parse`                                            | `/usr/lib/python3.11/ast.py`                                    |
| 4.8% |      11 | `is_split_before_delimiter`                        | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
| 4.3% |      10 | `get_features_used`                                | `/venv/lib/python3.11/site-packages/black/__init__.py`          |
| 3.9% |       9 | `visit_default`                                    | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
| 3.5% |       8 | `mark`                                             | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
| 3.0% |       7 | `_stringify_ast`                                   | `/venv/lib/python3.11/site-packages/black/parsing.py`           |
| 2.6% |       6 | `__str__`                                          | `/venv/lib/python3.11/site-packages/black/lines.py`             |
| 2.6% |       6 | `changed`                                          | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 2.2% |       5 | `(no call stack)`                                  | `<unknown>`                                                     |
| 2.2% |       5 | `convert`                                          | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 1.7% |       4 | `__init__`                                         | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 1.7% |       4 | `__new__`                                          | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 1.7% |       4 | `_stringify_ast_with_new_parent`                   | `/venv/lib/python3.11/site-packages/black/parsing.py`           |
| 1.7% |       4 | `contains_implicit_multiline_string_with_comments` | `/venv/lib/python3.11/site-packages/black/lines.py`             |
| 1.7% |       4 | `update_sibling_maps`                              | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 1.7% |       4 | `visit`                                            | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
| 1.3% |       3 | `convert_one_fmt_off_pair`                         | `/venv/lib/python3.11/site-packages/black/comments.py`          |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Third-party

|    % | Samples | Function                                           | Location                                                        |
| ---: | ------: | -------------------------------------------------- | --------------------------------------------------------------- |
| 9.5% |      22 | `generate_tokens`                                  | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |
| 9.1% |      21 | `_addtoken`                                        | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
| 8.2% |      19 | `push`                                             | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
| 4.8% |      11 | `is_split_before_delimiter`                        | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
| 4.3% |      10 | `get_features_used`                                | `/venv/lib/python3.11/site-packages/black/__init__.py`          |
| 3.9% |       9 | `visit_default`                                    | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
| 3.5% |       8 | `mark`                                             | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
| 3.0% |       7 | `_stringify_ast`                                   | `/venv/lib/python3.11/site-packages/black/parsing.py`           |
| 2.6% |       6 | `__str__`                                          | `/venv/lib/python3.11/site-packages/black/lines.py`             |
| 2.6% |       6 | `changed`                                          | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 2.2% |       5 | `convert`                                          | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 1.7% |       4 | `__init__`                                         | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 1.7% |       4 | `__new__`                                          | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 1.7% |       4 | `_stringify_ast_with_new_parent`                   | `/venv/lib/python3.11/site-packages/black/parsing.py`           |
| 1.7% |       4 | `contains_implicit_multiline_string_with_comments` | `/venv/lib/python3.11/site-packages/black/lines.py`             |
| 1.7% |       4 | `update_sibling_maps`                              | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 1.7% |       4 | `visit`                                            | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
| 1.3% |       3 | `convert_one_fmt_off_pair`                         | `/venv/lib/python3.11/site-packages/black/comments.py`          |
| 1.3% |       3 | `parse_tokens`                                     | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`   |
| 1.3% |       3 | `pop`                                              | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |

##### Standard library

|    % | Samples | Function            | Location                                      |
| ---: | ------: | ------------------- | --------------------------------------------- |
| 5.6% |      13 | `parse`             | `/usr/lib/python3.11/ast.py`                  |
| 0.4% |       1 | `_compile`          | `/usr/lib/python3.11/re/__init__.py`          |
| 0.4% |       1 | `_compile_bytecode` | `<frozen importlib._bootstrap_external>`      |
| 0.4% |       1 | `_compile_charset`  | `/usr/lib/python3.11/re/_compiler.py`         |
| 0.4% |       1 | `debug`             | `/usr/lib/python3.11/logging/__init__.py`     |
| 0.4% |       1 | `namedtuple`        | `/usr/lib/python3.11/collections/__init__.py` |

##### Unknown

|    % | Samples | Function          | Location    |
| ---: | ------: | ----------------- | ----------- |
| 2.2% |       5 | `(no call stack)` | `<unknown>` |

#### Lines

Lines with the largest contribution to each function's self samples.

##### `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

|      % | Samples | Location                                                            |
| -----: | ------: | ------------------------------------------------------------------- |
| 100.0% |      22 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:554` |

##### `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|      % | Samples | Location                                                         |
| -----: | ------: | ---------------------------------------------------------------- |
| 100.0% |      21 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:278` |

##### `push` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|      % | Samples | Location                                                         |
| -----: | ------: | ---------------------------------------------------------------- |
| 100.0% |      19 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:374` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

|      % | Samples | Location                        |
| -----: | ------: | ------------------------------- |
| 100.0% |      13 | `/usr/lib/python3.11/ast.py:33` |

##### `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|      % | Samples | Location                                                   |
| -----: | ------: | ---------------------------------------------------------- |
| 100.0% |      11 | `/venv/lib/python3.11/site-packages/black/brackets.py:232` |

##### `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Location                                                    |
| -----: | ------: | ----------------------------------------------------------- |
| 100.0% |      10 | `/venv/lib/python3.11/site-packages/black/__init__.py:1286` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Location                                                  |
| -----: | ------: | --------------------------------------------------------- |
| 100.0% |       9 | `/venv/lib/python3.11/site-packages/black/linegen.py:134` |

##### `mark` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|      % | Samples | Location                                                  |
| -----: | ------: | --------------------------------------------------------- |
| 100.0% |       8 | `/venv/lib/python3.11/site-packages/black/brackets.py:70` |

##### `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|      % | Samples | Location                                                  |
| -----: | ------: | --------------------------------------------------------- |
| 100.0% |       7 | `/venv/lib/python3.11/site-packages/black/parsing.py:182` |

##### `__str__` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|      % | Samples | Location                                                |
| -----: | ------: | ------------------------------------------------------- |
| 100.0% |       6 | `/venv/lib/python3.11/site-packages/black/lines.py:479` |

##### `changed` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|      % | Samples | Location                                                    |
| -----: | ------: | ----------------------------------------------------------- |
| 100.0% |       6 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:160` |

##### `convert` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|      % | Samples | Location                                                    |
| -----: | ------: | ----------------------------------------------------------- |
| 100.0% |       5 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:475` |

##### `__init__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|      % | Samples | Location                                                    |
| -----: | ------: | ----------------------------------------------------------- |
| 100.0% |       4 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:237` |

##### `__new__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|      % | Samples | Location                                                   |
| -----: | ------: | ---------------------------------------------------------- |
| 100.0% |       4 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:70` |

##### `_stringify_ast_with_new_parent` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|      % | Samples | Location                                                  |
| -----: | ------: | --------------------------------------------------------- |
| 100.0% |       4 | `/venv/lib/python3.11/site-packages/black/parsing.py:174` |

##### `contains_implicit_multiline_string_with_comments` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|      % | Samples | Location                                                |
| -----: | ------: | ------------------------------------------------------- |
| 100.0% |       4 | `/venv/lib/python3.11/site-packages/black/lines.py:250` |

##### `update_sibling_maps` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|      % | Samples | Location                                                    |
| -----: | ------: | ----------------------------------------------------------- |
| 100.0% |       4 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:358` |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % | Samples | Location                                                |
| -----: | ------: | ------------------------------------------------------- |
| 100.0% |       4 | `/venv/lib/python3.11/site-packages/black/nodes.py:152` |

##### `convert_one_fmt_off_pair` (`/venv/lib/python3.11/site-packages/black/comments.py`)

|      % | Samples | Location                                                   |
| -----: | ------: | ---------------------------------------------------------- |
| 100.0% |       3 | `/venv/lib/python3.11/site-packages/black/comments.py:177` |

##### `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|      % | Samples | Location                                                          |
| -----: | ------: | ----------------------------------------------------------------- |
| 100.0% |       3 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py:114` |

##### `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|      % | Samples | Location                                                         |
| -----: | ------: | ---------------------------------------------------------------- |
| 100.0% |       3 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:386` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py`)

|      % | Samples | Location                                 |
| -----: | ------: | ---------------------------------------- |
| 100.0% |       1 | `/usr/lib/python3.11/re/__init__.py:272` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Location                                     |
| -----: | ------: | -------------------------------------------- |
| 100.0% |       1 | `<frozen importlib._bootstrap_external>:727` |

##### `_compile_charset` (`/usr/lib/python3.11/re/_compiler.py`)

|      % | Samples | Location                                  |
| -----: | ------: | ----------------------------------------- |
| 100.0% |       1 | `/usr/lib/python3.11/re/_compiler.py:214` |

##### `debug` (`/usr/lib/python3.11/logging/__init__.py`)

|      % | Samples | Location                                       |
| -----: | ------: | ---------------------------------------------- |
| 100.0% |       1 | `/usr/lib/python3.11/logging/__init__.py:1467` |

##### `namedtuple` (`/usr/lib/python3.11/collections/__init__.py`)

|      % | Samples | Location                                          |
| -----: | ------: | ------------------------------------------------- |
| 100.0% |       1 | `/usr/lib/python3.11/collections/__init__.py:348` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

|      % | Samples | Caller     | Location                                                      |
| -----: | ------: | ---------- | ------------------------------------------------------------- |
| 100.0% |      22 | `__next__` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|      % | Samples | Caller     | Location                                                     |
| -----: | ------: | ---------- | ------------------------------------------------------------ |
| 100.0% |      21 | `addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `push` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|      % | Samples | Caller      | Location                                                     |
| -----: | ------: | ----------- | ------------------------------------------------------------ |
| 100.0% |      19 | `_addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

|      % | Samples | Caller                  | Location                                              |
| -----: | ------: | ----------------------- | ----------------------------------------------------- |
| 100.0% |      13 | `_parse_single_version` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|      % | Samples | Caller | Location                                               |
| -----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% |      11 | `mark` | `/venv/lib/python3.11/site-packages/black/brackets.py` |

##### `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller                   | Location                                               |
| -----: | ------: | ------------------------ | ------------------------------------------------------ |
| 100.0% |      10 | `detect_target_versions` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|     % | Samples | Caller         | Location                                              |
| ----: | ------: | -------------- | ----------------------------------------------------- |
| 77.8% |       7 | `visit`        | `/venv/lib/python3.11/site-packages/black/nodes.py`   |
| 22.2% |       2 | `visit_NUMBER` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `mark` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|      % | Samples | Caller   | Location                                            |
| -----: | ------: | -------- | --------------------------------------------------- |
| 100.0% |       8 | `append` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|     % | Samples | Caller                           | Location                                               |
| ----: | ------: | -------------------------------- | ------------------------------------------------------ |
| 85.7% |       6 | `_stringify_ast_with_new_parent` | `/venv/lib/python3.11/site-packages/black/parsing.py`  |
| 14.3% |       1 | `assert_equivalent`              | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `__str__` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|     % | Samples | Caller             | Location                                               |
| ----: | ------: | ------------------ | ------------------------------------------------------ |
| 83.3% |       5 | `line_to_string`   | `/venv/lib/python3.11/site-packages/black/lines.py`    |
| 16.7% |       1 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `changed` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|     % | Samples | Caller    | Location                                                |
| ----: | ------: | --------- | ------------------------------------------------------- |
| 83.3% |       5 | `prefix`  | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |
| 16.7% |       1 | `changed` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `convert` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|     % | Samples | Caller  | Location                                                     |
| ----: | ------: | ------- | ------------------------------------------------------------ |
| 60.0% |       3 | `shift` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |
| 40.0% |       2 | `pop`   | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `__init__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|      % | Samples | Caller    | Location                                                |
| -----: | ------: | --------- | ------------------------------------------------------- |
| 100.0% |       4 | `convert` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `__new__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|      % | Samples | Caller    | Location                                                |
| -----: | ------: | --------- | ------------------------------------------------------- |
| 100.0% |       4 | `convert` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `_stringify_ast_with_new_parent` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|      % | Samples | Caller           | Location                                              |
| -----: | ------: | ---------------- | ----------------------------------------------------- |
| 100.0% |       4 | `_stringify_ast` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `contains_implicit_multiline_string_with_comments` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|      % | Samples | Caller           | Location                                              |
| -----: | ------: | ---------------- | ----------------------------------------------------- |
| 100.0% |       4 | `transform_line` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `update_sibling_maps` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|      % | Samples | Caller         | Location                                                |
| -----: | ------: | -------------- | ------------------------------------------------------- |
| 100.0% |       4 | `prev_sibling` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|     % | Samples | Caller          | Location                                              |
| ----: | ------: | --------------- | ----------------------------------------------------- |
| 75.0% |       3 | `visit_stmt`    | `/venv/lib/python3.11/site-packages/black/linegen.py` |
| 25.0% |       1 | `visit_default` | `/venv/lib/python3.11/site-packages/black/nodes.py`   |

##### `convert_one_fmt_off_pair` (`/venv/lib/python3.11/site-packages/black/comments.py`)

|      % | Samples | Caller              | Location                                               |
| -----: | ------: | ------------------- | ------------------------------------------------------ |
| 100.0% |       3 | `normalize_fmt_off` | `/venv/lib/python3.11/site-packages/black/comments.py` |

##### `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|      % | Samples | Caller         | Location                                                      |
| -----: | ------: | -------------- | ------------------------------------------------------------- |
| 100.0% |       3 | `parse_string` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|      % | Samples | Caller      | Location                                                     |
| -----: | ------: | ----------- | ------------------------------------------------------------ |
| 100.0% |       3 | `_addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py`)

|      % | Samples | Caller   | Location                             |
| -----: | ------: | -------- | ------------------------------------ |
| 100.0% |       1 | `search` | `/usr/lib/python3.11/re/__init__.py` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller     | Location                                 |
| -----: | ------: | ---------- | ---------------------------------------- |
| 100.0% |       1 | `get_code` | `<frozen importlib._bootstrap_external>` |

##### `_compile_charset` (`/usr/lib/python3.11/re/_compiler.py`)

|      % | Samples | Caller     | Location                              |
| -----: | ------: | ---------- | ------------------------------------- |
| 100.0% |       1 | `_compile` | `/usr/lib/python3.11/re/_compiler.py` |

##### `debug` (`/usr/lib/python3.11/logging/__init__.py`)

|      % | Samples | Caller         | Location                                                      |
| -----: | ------: | -------------- | ------------------------------------------------------------- |
| 100.0% |       1 | `parse_tokens` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `namedtuple` (`/usr/lib/python3.11/collections/__init__.py`)

|      % | Samples | Caller     | Location                         |
| -----: | ------: | ---------- | -------------------------------- |
| 100.0% |       1 | `<module>` | `/usr/lib/python3.11/difflib.py` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function                          | Location                                                      |
| ----: | ------: | --------------------------------- | ------------------------------------------------------------- |
| 97.8% |     226 | `_run_module_as_main`             | `<frozen runpy>`                                              |
| 96.1% |     222 | `<module>`                        | `/venv/lib/python3.11/site-packages/black/__main__.py`        |
| 96.1% |     222 | `__call__`                        | `/venv/lib/python3.11/site-packages/click/core.py`            |
| 96.1% |     222 | `_run_code`                       | `<frozen runpy>`                                              |
| 96.1% |     222 | `format_file_contents`            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 96.1% |     222 | `format_file_in_place`            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 96.1% |     222 | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py`            |
| 96.1% |     222 | `main`                            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 96.1% |     222 | `main`                            | `/venv/lib/python3.11/site-packages/click/core.py`            |
| 96.1% |     222 | `new_func`                        | `/venv/lib/python3.11/site-packages/click/decorators.py`      |
| 96.1% |     222 | `patched_main`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 96.1% |     222 | `reformat_one`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 85.7% |     198 | `_format_str_once`                | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 63.6% |     147 | `format_str`                      | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 37.2% |      86 | `lib2to3_parse`                   | `/venv/lib/python3.11/site-packages/black/parsing.py`         |
| 37.2% |      86 | `parse_string`                    | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
| 37.2% |      86 | `parse_tokens`                    | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
| 32.5% |      75 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 27.3% |      63 | `visit`                           | `/venv/lib/python3.11/site-packages/black/nodes.py`           |
| 27.3% |      63 | `visit_default`                   | `/venv/lib/python3.11/site-packages/black/linegen.py`         |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Third-party

|     % | Samples | Function                          | Location                                                      |
| ----: | ------: | --------------------------------- | ------------------------------------------------------------- |
| 96.1% |     222 | `<module>`                        | `/venv/lib/python3.11/site-packages/black/__main__.py`        |
| 96.1% |     222 | `__call__`                        | `/venv/lib/python3.11/site-packages/click/core.py`            |
| 96.1% |     222 | `format_file_contents`            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 96.1% |     222 | `format_file_in_place`            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 96.1% |     222 | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py`            |
| 96.1% |     222 | `main`                            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 96.1% |     222 | `main`                            | `/venv/lib/python3.11/site-packages/click/core.py`            |
| 96.1% |     222 | `new_func`                        | `/venv/lib/python3.11/site-packages/click/decorators.py`      |
| 96.1% |     222 | `patched_main`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 96.1% |     222 | `reformat_one`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 85.7% |     198 | `_format_str_once`                | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 63.6% |     147 | `format_str`                      | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 37.2% |      86 | `lib2to3_parse`                   | `/venv/lib/python3.11/site-packages/black/parsing.py`         |
| 37.2% |      86 | `parse_string`                    | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
| 37.2% |      86 | `parse_tokens`                    | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
| 32.5% |      75 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 27.3% |      63 | `visit`                           | `/venv/lib/python3.11/site-packages/black/nodes.py`           |
| 27.3% |      63 | `visit_default`                   | `/venv/lib/python3.11/site-packages/black/linegen.py`         |
| 27.3% |      63 | `visit_default`                   | `/venv/lib/python3.11/site-packages/black/nodes.py`           |
| 27.3% |      63 | `visit_stmt`                      | `/venv/lib/python3.11/site-packages/black/linegen.py`         |

##### Standard library

|     % | Samples | Function                    | Location                                      |
| ----: | ------: | --------------------------- | --------------------------------------------- |
| 97.8% |     226 | `_run_module_as_main`       | `<frozen runpy>`                              |
| 96.1% |     222 | `_run_code`                 | `<frozen runpy>`                              |
|  5.6% |      13 | `parse`                     | `/usr/lib/python3.11/ast.py`                  |
|  1.7% |       4 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`               |
|  1.7% |       4 | `_find_and_load`            | `<frozen importlib._bootstrap>`               |
|  1.7% |       4 | `_find_and_load_unlocked`   | `<frozen importlib._bootstrap>`               |
|  1.7% |       4 | `_get_module_details`       | `<frozen runpy>`                              |
|  1.7% |       4 | `_load_unlocked`            | `<frozen importlib._bootstrap>`               |
|  1.7% |       4 | `exec_module`               | `<frozen importlib._bootstrap_external>`      |
|  0.9% |       2 | `_compile`                  | `/usr/lib/python3.11/re/__init__.py`          |
|  0.4% |       1 | `<module>`                  | `/usr/lib/python3.11/difflib.py`              |
|  0.4% |       1 | `_code`                     | `/usr/lib/python3.11/re/_compiler.py`         |
|  0.4% |       1 | `_compile`                  | `/usr/lib/python3.11/re/_compiler.py`         |
|  0.4% |       1 | `_compile_bytecode`         | `<frozen importlib._bootstrap_external>`      |
|  0.4% |       1 | `_compile_charset`          | `/usr/lib/python3.11/re/_compiler.py`         |
|  0.4% |       1 | `compile`                   | `/usr/lib/python3.11/re/__init__.py`          |
|  0.4% |       1 | `compile`                   | `/usr/lib/python3.11/re/_compiler.py`         |
|  0.4% |       1 | `debug`                     | `/usr/lib/python3.11/logging/__init__.py`     |
|  0.4% |       1 | `get_code`                  | `<frozen importlib._bootstrap_external>`      |
|  0.4% |       1 | `namedtuple`                | `/usr/lib/python3.11/collections/__init__.py` |

##### Unknown

|    % | Samples | Function          | Location    |
| ---: | ------: | ----------------- | ----------- |
| 2.2% |       5 | `(no call stack)` | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`)

|      % | Samples | Caller      | Location         |
| -----: | ------: | ----------- | ---------------- |
| 100.0% |     222 | `_run_code` | `<frozen runpy>` |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Caller         | Location                                               |
| -----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% |     222 | `patched_main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `_run_code` (`<frozen runpy>`)

|      % | Samples | Caller                | Location         |
| -----: | ------: | --------------------- | ---------------- |
| 100.0% |     222 | `_run_module_as_main` | `<frozen runpy>` |

##### `format_file_contents` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller                 | Location                                               |
| -----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |     222 | `format_file_in_place` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `format_file_in_place` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller         | Location                                               |
| -----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% |     222 | `reformat_one` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Caller   | Location                                           |
| -----: | ------: | -------- | -------------------------------------------------- |
| 100.0% |     222 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py` |
| 100.0% |     222 | `main`   | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller     | Location                                                 |
| -----: | ------: | ---------- | -------------------------------------------------------- |
| 100.0% |     222 | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Caller     | Location                                           |
| -----: | ------: | ---------- | -------------------------------------------------- |
| 100.0% |     222 | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`)

|      % | Samples | Caller   | Location                                           |
| -----: | ------: | -------- | -------------------------------------------------- |
| 100.0% |     222 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller     | Location                                               |
| -----: | ------: | ---------- | ------------------------------------------------------ |
| 100.0% |     222 | `<module>` | `/venv/lib/python3.11/site-packages/black/__main__.py` |

##### `reformat_one` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller | Location                                               |
| -----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% |     222 | `main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|     % | Samples | Caller          | Location                                               |
| ----: | ------: | --------------- | ------------------------------------------------------ |
| 74.2% |     147 | `format_str`    | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| 25.8% |      51 | `assert_stable` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `format_str` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller                 | Location                                               |
| -----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |     147 | `format_file_contents` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|      % | Samples | Caller             | Location                                               |
| -----: | ------: | ------------------ | ------------------------------------------------------ |
| 100.0% |      86 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `parse_string` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|      % | Samples | Caller          | Location                                              |
| -----: | ------: | --------------- | ----------------------------------------------------- |
| 100.0% |      86 | `lib2to3_parse` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|      % | Samples | Caller         | Location                                                      |
| -----: | ------: | -------------- | ------------------------------------------------------------- |
| 100.0% |      86 | `parse_string` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `check_stability_and_equivalence` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller                 | Location                                               |
| -----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |      75 | `format_file_contents` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % | Samples | Caller             | Location                                               |
| -----: | ------: | ------------------ | ------------------------------------------------------ |
| 100.0% |      63 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| 100.0% |      63 | `visit_default`    | `/venv/lib/python3.11/site-packages/black/nodes.py`    |
|  98.4% |      62 | `visit_stmt`       | `/venv/lib/python3.11/site-packages/black/linegen.py`  |
|  96.8% |      61 | `visit_funcdef`    | `/venv/lib/python3.11/site-packages/black/linegen.py`  |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Caller              | Location                                              |
| -----: | ------: | ------------------- | ----------------------------------------------------- |
| 100.0% |      63 | `visit`             | `/venv/lib/python3.11/site-packages/black/nodes.py`   |
|  96.8% |      61 | `visit_suite`       | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  76.2% |      48 | `visit_simple_stmt` | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  46.0% |      29 | `visit_power`       | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|   3.2% |       2 | `visit_NUMBER`      | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % | Samples | Caller          | Location                                              |
| -----: | ------: | --------------- | ----------------------------------------------------- |
| 100.0% |      63 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Caller  | Location                                            |
| -----: | ------: | ------- | --------------------------------------------------- |
| 100.0% |      63 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

|      % | Samples | Caller                  | Location                                              |
| -----: | ------: | ----------------------- | ----------------------------------------------------- |
| 100.0% |      13 | `_parse_single_version` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller        | Location                                 |
| -----: | ------: | ------------- | ---------------------------------------- |
| 100.0% |       4 | `exec_module` | `<frozen importlib._bootstrap_external>` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller                | Location                                               |
| -----: | ------: | --------------------- | ------------------------------------------------------ |
| 100.0% |       4 | `<module>`            | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| 100.0% |       4 | `_get_module_details` | `<frozen runpy>`                                       |
|  25.0% |       1 | `<module>`            | `/venv/lib/python3.11/site-packages/black/cache.py`    |
|  25.0% |       1 | `<module>`            | `/venv/lib/python3.11/site-packages/black/comments.py` |
|  25.0% |       1 | `<module>`            | `/venv/lib/python3.11/site-packages/black/files.py`    |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller           | Location                        |
| -----: | ------: | ---------------- | ------------------------------- |
| 100.0% |       4 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `_get_module_details` (`<frozen runpy>`)

|      % | Samples | Caller                | Location         |
| -----: | ------: | --------------------- | ---------------- |
| 100.0% |       4 | `_get_module_details` | `<frozen runpy>` |
| 100.0% |       4 | `_run_module_as_main` | `<frozen runpy>` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller                    | Location                        |
| -----: | ------: | ------------------------- | ------------------------------- |
| 100.0% |       4 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `exec_module` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller           | Location                        |
| -----: | ------: | ---------------- | ------------------------------- |
| 100.0% |       4 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py`)

|     % | Samples | Caller    | Location                             |
| ----: | ------: | --------- | ------------------------------------ |
| 50.0% |       1 | `compile` | `/usr/lib/python3.11/re/__init__.py` |
| 50.0% |       1 | `search`  | `/usr/lib/python3.11/re/__init__.py` |

##### `<module>` (`/usr/lib/python3.11/difflib.py`)

|      % | Samples | Caller                      | Location                        |
| -----: | ------: | --------------------------- | ------------------------------- |
| 100.0% |       1 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `_code` (`/usr/lib/python3.11/re/_compiler.py`)

|      % | Samples | Caller    | Location                              |
| -----: | ------: | --------- | ------------------------------------- |
| 100.0% |       1 | `compile` | `/usr/lib/python3.11/re/_compiler.py` |

##### `_compile` (`/usr/lib/python3.11/re/_compiler.py`)

|      % | Samples | Caller     | Location                              |
| -----: | ------: | ---------- | ------------------------------------- |
| 100.0% |       1 | `_code`    | `/usr/lib/python3.11/re/_compiler.py` |
| 100.0% |       1 | `_compile` | `/usr/lib/python3.11/re/_compiler.py` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller     | Location                                 |
| -----: | ------: | ---------- | ---------------------------------------- |
| 100.0% |       1 | `get_code` | `<frozen importlib._bootstrap_external>` |

##### `_compile_charset` (`/usr/lib/python3.11/re/_compiler.py`)

|      % | Samples | Caller     | Location                              |
| -----: | ------: | ---------- | ------------------------------------- |
| 100.0% |       1 | `_compile` | `/usr/lib/python3.11/re/_compiler.py` |

##### `compile` (`/usr/lib/python3.11/re/__init__.py`)

|      % | Samples | Caller    | Location                                                  |
| -----: | ------: | --------- | --------------------------------------------------------- |
| 100.0% |       1 | `Version` | `/venv/lib/python3.11/site-packages/packaging/version.py` |

##### `compile` (`/usr/lib/python3.11/re/_compiler.py`)

|      % | Samples | Caller     | Location                             |
| -----: | ------: | ---------- | ------------------------------------ |
| 100.0% |       1 | `_compile` | `/usr/lib/python3.11/re/__init__.py` |

##### `debug` (`/usr/lib/python3.11/logging/__init__.py`)

|      % | Samples | Caller         | Location                                                      |
| -----: | ------: | -------------- | ------------------------------------------------------------- |
| 100.0% |       1 | `parse_tokens` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `get_code` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller        | Location                                 |
| -----: | ------: | ------------- | ---------------------------------------- |
| 100.0% |       1 | `exec_module` | `<frozen importlib._bootstrap_external>` |

##### `namedtuple` (`/usr/lib/python3.11/collections/__init__.py`)

|      % | Samples | Caller     | Location                         |
| -----: | ------: | ---------- | -------------------------------- |
| 100.0% |       1 | `<module>` | `/usr/lib/python3.11/difflib.py` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_run_module_as_main` (`<frozen runpy>`)

|     % | Samples | Callee                | Location         |
| ----: | ------: | --------------------- | ---------------- |
| 98.2% |     222 | `_run_code`           | `<frozen runpy>` |
|  1.8% |       4 | `_get_module_details` | `<frozen runpy>` |

##### `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`)

|      % | Samples | Callee         | Location                                               |
| -----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% |     222 | `patched_main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Callee | Location                                           |
| -----: | ------: | ------ | -------------------------------------------------- |
| 100.0% |     222 | `main` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `_run_code` (`<frozen runpy>`)

|      % | Samples | Callee     | Location                                               |
| -----: | ------: | ---------- | ------------------------------------------------------ |
| 100.0% |     222 | `<module>` | `/venv/lib/python3.11/site-packages/black/__main__.py` |

##### `format_file_contents` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|     % | Samples | Callee                            | Location                                               |
| ----: | ------: | --------------------------------- | ------------------------------------------------------ |
| 66.2% |     147 | `format_str`                      | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| 33.8% |      75 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `format_file_in_place` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Callee                 | Location                                               |
| -----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |     222 | `format_file_contents` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Callee     | Location                                                 |
| -----: | ------: | ---------- | -------------------------------------------------------- |
| 100.0% |     222 | `invoke`   | `/venv/lib/python3.11/site-packages/click/core.py`       |
| 100.0% |     222 | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py` |

##### `main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Callee         | Location                                               |
| -----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% |     222 | `reformat_one` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Callee   | Location                                           |
| -----: | ------: | -------- | -------------------------------------------------- |
| 100.0% |     222 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`)

|      % | Samples | Callee | Location                                               |
| -----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% |     222 | `main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Callee     | Location                                           |
| -----: | ------: | ---------- | -------------------------------------------------- |
| 100.0% |     222 | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `reformat_one` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Callee                 | Location                                               |
| -----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |     222 | `format_file_in_place` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|     % | Samples | Callee                   | Location                                               |
| ----: | ------: | ------------------------ | ------------------------------------------------------ |
| 43.4% |      86 | `lib2to3_parse`          | `/venv/lib/python3.11/site-packages/black/parsing.py`  |
| 31.8% |      63 | `visit`                  | `/venv/lib/python3.11/site-packages/black/nodes.py`    |
| 11.6% |      23 | `transform_line`         | `/venv/lib/python3.11/site-packages/black/linegen.py`  |
|  6.6% |      13 | `detect_target_versions` | `/venv/lib/python3.11/site-packages/black/__init__.py` |
|  2.5% |       5 | `normalize_fmt_off`      | `/venv/lib/python3.11/site-packages/black/comments.py` |

##### `format_str` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Callee             | Location                                               |
| -----: | ------: | ------------------ | ------------------------------------------------------ |
| 100.0% |     147 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|      % | Samples | Callee         | Location                                                      |
| -----: | ------: | -------------- | ------------------------------------------------------------- |
| 100.0% |      86 | `parse_string` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `parse_string` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|      % | Samples | Callee         | Location                                                      |
| -----: | ------: | -------------- | ------------------------------------------------------------- |
| 100.0% |      86 | `parse_tokens` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|     % | Samples | Callee     | Location                                                      |
| ----: | ------: | ---------- | ------------------------------------------------------------- |
| 66.3% |      57 | `addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`  |
| 29.1% |      25 | `__next__` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
|  1.2% |       1 | `debug`    | `/usr/lib/python3.11/logging/__init__.py`                     |

##### `check_stability_and_equivalence` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|     % | Samples | Callee              | Location                                               |
| ----: | ------: | ------------------- | ------------------------------------------------------ |
| 68.0% |      51 | `assert_stable`     | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| 32.0% |      24 | `assert_equivalent` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % | Samples | Callee              | Location                                              |
| -----: | ------: | ------------------- | ----------------------------------------------------- |
| 100.0% |      63 | `visit_default`     | `/venv/lib/python3.11/site-packages/black/linegen.py` |
| 100.0% |      63 | `visit_stmt`        | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  96.8% |      61 | `visit_funcdef`     | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  96.8% |      61 | `visit_suite`       | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  76.2% |      48 | `visit_simple_stmt` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Callee              | Location                                               |
| -----: | ------: | ------------------- | ------------------------------------------------------ |
| 100.0% |      63 | `visit_default`     | `/venv/lib/python3.11/site-packages/black/nodes.py`    |
|  44.4% |      28 | `append`            | `/venv/lib/python3.11/site-packages/black/lines.py`    |
|  12.7% |       8 | `generate_comments` | `/venv/lib/python3.11/site-packages/black/comments.py` |
|   1.6% |       1 | `any_open_brackets` | `/venv/lib/python3.11/site-packages/black/brackets.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % | Samples | Callee  | Location                                            |
| -----: | ------: | ------- | --------------------------------------------------- |
| 100.0% |      63 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|     % | Samples | Callee                       | Location                                              |
| ----: | ------: | ---------------------------- | ----------------------------------------------------- |
| 98.4% |      62 | `visit`                      | `/venv/lib/python3.11/site-packages/black/nodes.py`   |
|  9.5% |       6 | `normalize_invisible_parens` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee     | Location                                               |
| -----: | ------: | ---------- | ------------------------------------------------------ |
| 100.0% |       4 | `<module>` | `/venv/lib/python3.11/site-packages/black/__init__.py` |
|  25.0% |       1 | `<module>` | `/usr/lib/python3.11/difflib.py`                       |
|  25.0% |       1 | `<module>` | `/venv/lib/python3.11/site-packages/black/cache.py`    |
|  25.0% |       1 | `<module>` | `/venv/lib/python3.11/site-packages/black/comments.py` |
|  25.0% |       1 | `<module>` | `/venv/lib/python3.11/site-packages/black/files.py`    |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee                    | Location                        |
| -----: | ------: | ------------------------- | ------------------------------- |
| 100.0% |       4 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee           | Location                        |
| -----: | ------: | ---------------- | ------------------------------- |
| 100.0% |       4 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_get_module_details` (`<frozen runpy>`)

|      % | Samples | Callee                | Location                        |
| -----: | ------: | --------------------- | ------------------------------- |
| 100.0% |       4 | `_find_and_load`      | `<frozen importlib._bootstrap>` |
| 100.0% |       4 | `_get_module_details` | `<frozen runpy>`                |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee        | Location                                 |
| -----: | ------: | ------------- | ---------------------------------------- |
| 100.0% |       4 | `exec_module` | `<frozen importlib._bootstrap_external>` |

##### `exec_module` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Callee                      | Location                                 |
| -----: | ------: | --------------------------- | ---------------------------------------- |
| 100.0% |       4 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`          |
|  25.0% |       1 | `get_code`                  | `<frozen importlib._bootstrap_external>` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py`)

|     % | Samples | Callee    | Location                              |
| ----: | ------: | --------- | ------------------------------------- |
| 50.0% |       1 | `compile` | `/usr/lib/python3.11/re/_compiler.py` |

##### `<module>` (`/usr/lib/python3.11/difflib.py`)

|      % | Samples | Callee       | Location                                      |
| -----: | ------: | ------------ | --------------------------------------------- |
| 100.0% |       1 | `namedtuple` | `/usr/lib/python3.11/collections/__init__.py` |

##### `_code` (`/usr/lib/python3.11/re/_compiler.py`)

|      % | Samples | Callee     | Location                              |
| -----: | ------: | ---------- | ------------------------------------- |
| 100.0% |       1 | `_compile` | `/usr/lib/python3.11/re/_compiler.py` |

##### `_compile` (`/usr/lib/python3.11/re/_compiler.py`)

|      % | Samples | Callee             | Location                              |
| -----: | ------: | ------------------ | ------------------------------------- |
| 100.0% |       1 | `_compile`         | `/usr/lib/python3.11/re/_compiler.py` |
| 100.0% |       1 | `_compile_charset` | `/usr/lib/python3.11/re/_compiler.py` |

##### `compile` (`/usr/lib/python3.11/re/__init__.py`)

|      % | Samples | Callee     | Location                             |
| -----: | ------: | ---------- | ------------------------------------ |
| 100.0% |       1 | `_compile` | `/usr/lib/python3.11/re/__init__.py` |

##### `compile` (`/usr/lib/python3.11/re/_compiler.py`)

|      % | Samples | Callee  | Location                              |
| -----: | ------: | ------- | ------------------------------------- |
| 100.0% |       1 | `_code` | `/usr/lib/python3.11/re/_compiler.py` |

##### `get_code` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Callee              | Location                                 |
| -----: | ------: | ------------------- | ---------------------------------------- |
| 100.0% |       1 | `_compile_bytecode` | `<frozen importlib._bootstrap_external>` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `format_file_contents` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_as_main`

|    % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ---: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 8.2% |      19 | `push` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 6.1% |      14 | `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 5.6% |      13 | `parse` (`/usr/lib/python3.11/ast.py`) ← `_parse_single_version` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `parse_ast` ← `assert_equivalent` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 4.8% |      11 | `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`) ← `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_tokens` ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 4.8% |      11 | `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`) ← `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_tokens` ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 3.9% |       9 | `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `detect_target_versions` ← `_format_str_once` ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 3.0% |       7 | `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 2.6% |       6 | `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`) ← `mark` ← `append` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` |
| 1.7% |       4 | `__str__` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `line_to_string` ← `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 1.7% |       4 | `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `assert_equivalent` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 1.3% |       3 | `__init__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `convert` ← `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 1.3% |       3 | `__new__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `convert` ← `shift` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 1.3% |       3 | `_stringify_ast_with_new_parent` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_stringify_ast` ← `assert_equivalent` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 1.3% |       3 | `contains_implicit_multiline_string_with_comments` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 1.3% |       3 | `convert` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `shift` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 1.3% |       3 | `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`) ← `mark` ← `append` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 1.3% |       3 | `run_transformer` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `transform_line` ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 1.3% |       3 | `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 0.9% |       2 | `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_tokens` ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 0.9% |       2 | `__str__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `__str__` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `line_to_string` ← `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `run_transformer` ← `transform_line` ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
