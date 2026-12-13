# Sampling profile

Collected 216 samples.

| Category         |     % | Samples |
| ---------------- | ----: | ------: |
| Third-party      | 85.2% |     184 |
| Standard library |  6.9% |      15 |
| Unknown          |  5.1% |      11 |
| Ours             |  2.8% |       6 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 205 samples (94.9%) _run_module_as_main at <frozen runpy>
│   ├── … 200 samples (92.6%) format_file_contents at /venv/lib/python3.11/site-packages/black/__init__.py
│   │   ├── 120 samples (55.6%) format_str
│   │   │   └── 120 samples (55.6%) _format_str_once
│   │   │       ├── … 51 samples (23.6%, self 0.9%) parse_tokens at /venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py
│   │   │       │   ├── 43 samples (19.9%, self 0.9%) addtoken at /venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py
│   │   │       │   │   └── 40 samples (18.5%, self 5.1%, self 6.5% globally) _addtoken
│   │   │       │   │       ├── 16 samples (7.4%) shift
│   │   │       │   │       │   └── 15 samples (6.9%, self 1.9% globally) convert at /venv/lib/python3.11/site-packages/blib2to3/pytree.py
│   │   │       │   │       │       └── 14 samples (6.5%) __new__
│   │   │       │   │       ├── 7 samples (3.2%, self 4.2% globally) push
│   │   │       │   │       └── 6 samples (2.8%) pop …
│   │   │       │   └── 6 samples (2.8%) __next__ …
│   │   │       ├── 49 samples (22.7%, self 1.4% globally) visit at /venv/lib/python3.11/site-packages/black/nodes.py
│   │   │       │   ├── … 34 samples (15.7%, self 3.2%, self 4.2% globally) visit_default at /venv/lib/python3.11/site-packages/black/linegen.py
│   │   │       │   │   ├── 17 samples (7.9%, self 1.4% globally) append at /venv/lib/python3.11/site-packages/black/lines.py
│   │   │       │   │   │   ├── 11 samples (5.1%, self 3.7%) mark at /venv/lib/python3.11/site-packages/black/brackets.py
│   │   │       │   │   │   │   └── 2 samples (0.9%) maybe_decrement_after_for_loop_variable
│   │   │       │   │   │   └── 5 samples (2.3%) 2 more callees, led by (1.4%) whitespace at /venv/lib/python3.11/site-packages/black/nodes.py
│   │   │       │   │   └── 10 samples (4.6%) 4 more callees, led by (2.8%) generate_comments at /venv/lib/python3.11/site-packages/black/comments.py
│   │   │       │   └── 14 samples (6.5%) 7 more callees, led by (1.9%) visit_stmt at /venv/lib/python3.11/site-packages/black/linegen.py
│   │   │       ├── 7 samples (3.2%) detect_target_versions
│   │   │       │   └── 7 samples (3.2%, self 2.3%, self 3.2% globally) get_features_used
│   │   │       │       └── 2 samples (0.9%) pre_order at /venv/lib/python3.11/site-packages/blib2to3/pytree.py
│   │   │       └── 13 samples (6.0%) 3 more callees, led by (3.2%) transform_line at /venv/lib/python3.11/site-packages/black/linegen.py
│   │   └── 80 samples (37.0%) check_stability_and_equivalence
│   │       ├── 57 samples (26.4%) assert_stable
│   │       │   └── 57 samples (26.4%) _format_str_once
│   │       │       ├── … 20 samples (9.3%, self 1.4%, self 2.3% globally) parse_tokens at /venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py
│   │       │       │   ├── 10 samples (4.6%) addtoken at /venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py …
│   │       │       │   └── 7 samples (3.2%) __next__
│   │       │       │       └── 7 samples (3.2%, self 2.3%, self 4.6% globally) generate_tokens at /venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py
│   │       │       │           └── 2 samples (0.9%) is_fstring_start
│   │       │       └── 37 samples (17.1%) 4 more callees, led by (12.5%) visit at /venv/lib/python3.11/site-packages/black/nodes.py
│   │       └── 23 samples (10.6%) assert_equivalent
│   │           ├── 12 samples (5.6%, self 4.6%) _stringify_ast at /venv/lib/python3.11/site-packages/black/parsing.py
│   │           │   └── … 2 samples (0.9%) _stringify_ast_with_new_parent at /venv/lib/python3.11/site-packages/black/parsing.py
│   │           └── … 10 samples (4.6%) parse at /usr/lib/python3.11/ast.py
│   └── 5 samples (2.3%) _get_module_details …
└── 11 samples (5.1%) (no call stack)
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|    % | Samples | Function                    | Location                                                        |
| ---: | ------: | --------------------------- | --------------------------------------------------------------- |
| 6.5% |      14 | `__new__`                   | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 6.5% |      14 | `_addtoken`                 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
| 5.1% |      11 | `(no call stack)`           | `<unknown>`                                                     |
| 4.6% |      10 | `_stringify_ast`            | `/venv/lib/python3.11/site-packages/black/parsing.py`           |
| 4.6% |      10 | `generate_tokens`           | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |
| 4.6% |      10 | `parse`                     | `/usr/lib/python3.11/ast.py`                                    |
| 4.2% |       9 | `mark`                      | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
| 4.2% |       9 | `push`                      | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
| 4.2% |       9 | `visit_default`             | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
| 3.2% |       7 | `get_features_used`         | `/venv/lib/python3.11/site-packages/black/__init__.py`          |
| 3.2% |       7 | `update_sibling_maps`       | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 2.8% |       6 | `__init__`                  | `<string>`                                                      |
| 2.3% |       5 | `is_split_before_delimiter` | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
| 2.3% |       5 | `parse_tokens`              | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`   |
| 1.9% |       4 | `convert`                   | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 1.9% |       4 | `transform_line`            | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
| 1.9% |       4 | `visit_default`             | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
| 1.4% |       3 | `__init__`                  | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 1.4% |       3 | `addtoken`                  | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
| 1.4% |       3 | `append`                    | `/venv/lib/python3.11/site-packages/black/lines.py`             |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Third-party

|    % | Samples | Function                    | Location                                                        |
| ---: | ------: | --------------------------- | --------------------------------------------------------------- |
| 6.5% |      14 | `__new__`                   | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 6.5% |      14 | `_addtoken`                 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
| 4.6% |      10 | `_stringify_ast`            | `/venv/lib/python3.11/site-packages/black/parsing.py`           |
| 4.6% |      10 | `generate_tokens`           | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |
| 4.2% |       9 | `mark`                      | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
| 4.2% |       9 | `push`                      | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
| 4.2% |       9 | `visit_default`             | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
| 3.2% |       7 | `get_features_used`         | `/venv/lib/python3.11/site-packages/black/__init__.py`          |
| 3.2% |       7 | `update_sibling_maps`       | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 2.3% |       5 | `is_split_before_delimiter` | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
| 2.3% |       5 | `parse_tokens`              | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`   |
| 1.9% |       4 | `convert`                   | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 1.9% |       4 | `transform_line`            | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
| 1.9% |       4 | `visit_default`             | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
| 1.4% |       3 | `__init__`                  | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 1.4% |       3 | `addtoken`                  | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
| 1.4% |       3 | `append`                    | `/venv/lib/python3.11/site-packages/black/lines.py`             |
| 1.4% |       3 | `convert_one_fmt_off_pair`  | `/venv/lib/python3.11/site-packages/black/comments.py`          |
| 1.4% |       3 | `generate_comments`         | `/venv/lib/python3.11/site-packages/black/comments.py`          |
| 1.4% |       3 | `hug_power_op`              | `/venv/lib/python3.11/site-packages/black/trans.py`             |

##### Standard library

|    % | Samples | Function   | Location                         |
| ---: | ------: | ---------- | -------------------------------- |
| 4.6% |      10 | `parse`    | `/usr/lib/python3.11/ast.py`     |
| 0.9% |       2 | `__new__`  | `<frozen abc>`                   |
| 0.5% |       1 | `<module>` | `/usr/lib/python3.11/locale.py`  |
| 0.5% |       1 | `__init__` | `/usr/lib/python3.11/typing.py`  |
| 0.5% |       1 | `__str__`  | `/usr/lib/python3.11/inspect.py` |

##### Unknown

|    % | Samples | Function          | Location    |
| ---: | ------: | ----------------- | ----------- |
| 5.1% |      11 | `(no call stack)` | `<unknown>` |

##### Ours

|    % | Samples | Function   | Location   |
| ---: | ------: | ---------- | ---------- |
| 2.8% |       6 | `__init__` | `<string>` |

#### Lines

Lines with the largest contribution to each function's self samples.

##### `__new__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|      % | Samples | Location                                                   |
| -----: | ------: | ---------------------------------------------------------- |
| 100.0% |      14 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:73` |

##### `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|     % | Samples | Location                                                         |
| ----: | ------: | ---------------------------------------------------------------- |
| 28.6% |       4 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:302` |
| 21.4% |       3 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:286` |
| 14.3% |       2 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:287` |
|  7.1% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:282` |
|  7.1% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:285` |

##### `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|     % | Samples | Location                                                  |
| ----: | ------: | --------------------------------------------------------- |
| 40.0% |       4 | `/venv/lib/python3.11/site-packages/black/parsing.py:205` |
| 30.0% |       3 | `/venv/lib/python3.11/site-packages/black/parsing.py:252` |
| 10.0% |       1 | `/venv/lib/python3.11/site-packages/black/parsing.py:193` |
| 10.0% |       1 | `/venv/lib/python3.11/site-packages/black/parsing.py:222` |
| 10.0% |       1 | `/venv/lib/python3.11/site-packages/black/parsing.py:248` |

##### `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

|     % | Samples | Location                                                            |
| ----: | ------: | ------------------------------------------------------------------- |
| 60.0% |       6 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:864` |
| 10.0% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:603` |
| 10.0% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:701` |
| 10.0% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:891` |
| 10.0% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:962` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

|      % | Samples | Location                        |
| -----: | ------: | ------------------------------- |
| 100.0% |      10 | `/usr/lib/python3.11/ast.py:50` |

##### `mark` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|     % | Samples | Location                                                   |
| ----: | ------: | ---------------------------------------------------------- |
| 44.4% |       4 | `/venv/lib/python3.11/site-packages/black/brackets.py:112` |
| 33.3% |       3 | `/venv/lib/python3.11/site-packages/black/brackets.py:96`  |
| 11.1% |       1 | `/venv/lib/python3.11/site-packages/black/brackets.py:111` |
| 11.1% |       1 | `/venv/lib/python3.11/site-packages/black/brackets.py:122` |

##### `push` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|     % | Samples | Location                                                         |
| ----: | ------: | ---------------------------------------------------------------- |
| 44.4% |       4 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:382` |
| 44.4% |       4 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:383` |
| 11.1% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:374` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|     % | Samples | Location                                                  |
| ----: | ------: | --------------------------------------------------------- |
| 33.3% |       3 | `/venv/lib/python3.11/site-packages/black/linegen.py:134` |
| 33.3% |       3 | `/venv/lib/python3.11/site-packages/black/linegen.py:158` |
| 22.2% |       2 | `/venv/lib/python3.11/site-packages/black/linegen.py:155` |
| 11.1% |       1 | `/venv/lib/python3.11/site-packages/black/linegen.py:156` |

##### `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|     % | Samples | Location                                                    |
| ----: | ------: | ----------------------------------------------------------- |
| 14.3% |       1 | `/venv/lib/python3.11/site-packages/black/__init__.py:1314` |
| 14.3% |       1 | `/venv/lib/python3.11/site-packages/black/__init__.py:1318` |
| 14.3% |       1 | `/venv/lib/python3.11/site-packages/black/__init__.py:1346` |
| 14.3% |       1 | `/venv/lib/python3.11/site-packages/black/__init__.py:1397` |
| 14.3% |       1 | `/venv/lib/python3.11/site-packages/black/__init__.py:1403` |

##### `update_sibling_maps` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|     % | Samples | Location                                                    |
| ----: | ------: | ----------------------------------------------------------- |
| 71.4% |       5 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:364` |
| 28.6% |       2 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:365` |

##### `__init__` (`<string>`)

|     % | Samples | Location     |
| ----: | ------: | ------------ |
| 33.3% |       2 | `<string>:5` |
| 16.7% |       1 | `<string>:2` |
| 16.7% |       1 | `<string>:4` |
| 16.7% |       1 | `<string>:6` |
| 16.7% |       1 | `<string>:9` |

##### `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|     % | Samples | Location                                                   |
| ----: | ------: | ---------------------------------------------------------- |
| 80.0% |       4 | `/venv/lib/python3.11/site-packages/black/brackets.py:240` |
| 20.0% |       1 | `/venv/lib/python3.11/site-packages/black/brackets.py:270` |

##### `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|     % | Samples | Location                                                          |
| ----: | ------: | ----------------------------------------------------------------- |
| 40.0% |       2 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py:138` |
| 20.0% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py:166` |
| 20.0% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py:167` |
| 20.0% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py:172` |

##### `convert` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|     % | Samples | Location                                                    |
| ----: | ------: | ----------------------------------------------------------- |
| 25.0% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:484` |
| 25.0% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:489` |
| 25.0% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:490` |
| 25.0% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:492` |

##### `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|     % | Samples | Location                                                  |
| ----: | ------: | --------------------------------------------------------- |
| 25.0% |       1 | `/venv/lib/python3.11/site-packages/black/linegen.py:624` |
| 25.0% |       1 | `/venv/lib/python3.11/site-packages/black/linegen.py:626` |
| 25.0% |       1 | `/venv/lib/python3.11/site-packages/black/linegen.py:679` |
| 25.0% |       1 | `/venv/lib/python3.11/site-packages/black/linegen.py:714` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|     % | Samples | Location                                                |
| ----: | ------: | ------------------------------------------------------- |
| 50.0% |       2 | `/venv/lib/python3.11/site-packages/black/nodes.py:176` |
| 50.0% |       2 | `/venv/lib/python3.11/site-packages/black/nodes.py:180` |

##### `__init__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|     % | Samples | Location                                                    |
| ----: | ------: | ----------------------------------------------------------- |
| 66.7% |       2 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:255` |
| 33.3% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:256` |

##### `addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|     % | Samples | Location                                                         |
| ----: | ------: | ---------------------------------------------------------------- |
| 66.7% |       2 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:240` |
| 33.3% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:239` |

##### `append` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|     % | Samples | Location                                               |
| ----: | ------: | ------------------------------------------------------ |
| 33.3% |       1 | `/venv/lib/python3.11/site-packages/black/lines.py:65` |
| 33.3% |       1 | `/venv/lib/python3.11/site-packages/black/lines.py:78` |
| 33.3% |       1 | `/venv/lib/python3.11/site-packages/black/lines.py:80` |

##### `convert_one_fmt_off_pair` (`/venv/lib/python3.11/site-packages/black/comments.py`)

|      % | Samples | Location                                                   |
| -----: | ------: | ---------------------------------------------------------- |
| 100.0% |       3 | `/venv/lib/python3.11/site-packages/black/comments.py:186` |

##### `generate_comments` (`/venv/lib/python3.11/site-packages/black/comments.py`)

|      % | Samples | Location                                                  |
| -----: | ------: | --------------------------------------------------------- |
| 100.0% |       3 | `/venv/lib/python3.11/site-packages/black/comments.py:72` |

##### `hug_power_op` (`/venv/lib/python3.11/site-packages/black/trans.py`)

|     % | Samples | Location                                               |
| ----: | ------: | ------------------------------------------------------ |
| 66.7% |       2 | `/venv/lib/python3.11/site-packages/black/trans.py:88` |
| 33.3% |       1 | `/venv/lib/python3.11/site-packages/black/trans.py:81` |

##### `__new__` (`<frozen abc>`)

|      % | Samples | Location           |
| -----: | ------: | ------------------ |
| 100.0% |       2 | `<frozen abc>:106` |

##### `<module>` (`/usr/lib/python3.11/locale.py`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       1 | `/usr/lib/python3.11/locale.py:1504` |

##### `__init__` (`/usr/lib/python3.11/typing.py`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       1 | `/usr/lib/python3.11/typing.py:1335` |

##### `__str__` (`/usr/lib/python3.11/inspect.py`)

|      % | Samples | Location                              |
| -----: | ------: | ------------------------------------- |
| 100.0% |       1 | `/usr/lib/python3.11/inspect.py:3231` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `__new__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|      % | Samples | Caller    | Location                                                |
| -----: | ------: | --------- | ------------------------------------------------------- |
| 100.0% |      14 | `convert` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|      % | Samples | Caller     | Location                                                     |
| -----: | ------: | ---------- | ------------------------------------------------------------ |
| 100.0% |      14 | `addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|      % | Samples | Caller                           | Location                                              |
| -----: | ------: | -------------------------------- | ----------------------------------------------------- |
| 100.0% |      10 | `_stringify_ast_with_new_parent` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

|      % | Samples | Caller     | Location                                                      |
| -----: | ------: | ---------- | ------------------------------------------------------------- |
| 100.0% |      10 | `__next__` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

|      % | Samples | Caller                  | Location                                              |
| -----: | ------: | ----------------------- | ----------------------------------------------------- |
| 100.0% |      10 | `_parse_single_version` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `mark` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|      % | Samples | Caller   | Location                                            |
| -----: | ------: | -------- | --------------------------------------------------- |
| 100.0% |       9 | `append` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `push` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|      % | Samples | Caller      | Location                                                     |
| -----: | ------: | ----------- | ------------------------------------------------------------ |
| 100.0% |       9 | `_addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Caller  | Location                                            |
| -----: | ------: | ------- | --------------------------------------------------- |
| 100.0% |       9 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller                   | Location                                               |
| -----: | ------: | ------------------------ | ------------------------------------------------------ |
| 100.0% |       7 | `detect_target_versions` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `update_sibling_maps` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|      % | Samples | Caller         | Location                                                |
| -----: | ------: | -------------- | ------------------------------------------------------- |
| 100.0% |       7 | `prev_sibling` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `__init__` (`<string>`)

|     % | Samples | Caller              | Location                                              |
| ----: | ------: | ------------------- | ----------------------------------------------------- |
| 66.7% |       4 | `line`              | `/venv/lib/python3.11/site-packages/black/linegen.py` |
| 16.7% |       1 | `__init__`          | `<string>`                                            |
| 16.7% |       1 | `maybe_empty_lines` | `/venv/lib/python3.11/site-packages/black/lines.py`   |

##### `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|      % | Samples | Caller | Location                                               |
| -----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% |       5 | `mark` | `/venv/lib/python3.11/site-packages/black/brackets.py` |

##### `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|      % | Samples | Caller         | Location                                                      |
| -----: | ------: | -------------- | ------------------------------------------------------------- |
| 100.0% |       5 | `parse_string` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `convert` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|     % | Samples | Caller  | Location                                                     |
| ----: | ------: | ------- | ------------------------------------------------------------ |
| 50.0% |       2 | `pop`   | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |
| 50.0% |       2 | `shift` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|     % | Samples | Caller             | Location                                               |
| ----: | ------: | ------------------ | ------------------------------------------------------ |
| 50.0% |       2 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| 50.0% |       2 | `run_transformer`  | `/venv/lib/python3.11/site-packages/black/linegen.py`  |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % | Samples | Caller          | Location                                              |
| -----: | ------: | --------------- | ----------------------------------------------------- |
| 100.0% |       4 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `__init__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|     % | Samples | Caller                | Location                                                |
| ----: | ------: | --------------------- | ------------------------------------------------------- |
| 66.7% |       2 | `convert`             | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |
| 33.3% |       1 | `wrap_in_parentheses` | `/venv/lib/python3.11/site-packages/black/nodes.py`     |

##### `addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|      % | Samples | Caller         | Location                                                      |
| -----: | ------: | -------------- | ------------------------------------------------------------- |
| 100.0% |       3 | `parse_tokens` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `append` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|      % | Samples | Caller          | Location                                              |
| -----: | ------: | --------------- | ----------------------------------------------------- |
| 100.0% |       3 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `convert_one_fmt_off_pair` (`/venv/lib/python3.11/site-packages/black/comments.py`)

|      % | Samples | Caller              | Location                                               |
| -----: | ------: | ------------------- | ------------------------------------------------------ |
| 100.0% |       3 | `normalize_fmt_off` | `/venv/lib/python3.11/site-packages/black/comments.py` |

##### `generate_comments` (`/venv/lib/python3.11/site-packages/black/comments.py`)

|      % | Samples | Caller          | Location                                              |
| -----: | ------: | --------------- | ----------------------------------------------------- |
| 100.0% |       3 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `hug_power_op` (`/venv/lib/python3.11/site-packages/black/trans.py`)

|     % | Samples | Caller                              | Location                                              |
| ----: | ------: | ----------------------------------- | ----------------------------------------------------- |
| 66.7% |       2 | `_hugging_power_ops_line_to_string` | `/venv/lib/python3.11/site-packages/black/linegen.py` |
| 33.3% |       1 | `run_transformer`                   | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `__new__` (`<frozen abc>`)

|      % | Samples | Caller     | Location                         |
| -----: | ------: | ---------- | -------------------------------- |
| 100.0% |       2 | `<module>` | `/usr/lib/python3.11/pathlib.py` |

##### `<module>` (`/usr/lib/python3.11/locale.py`)

|      % | Samples | Caller                      | Location                        |
| -----: | ------: | --------------------------- | ------------------------------- |
| 100.0% |       1 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `__init__` (`/usr/lib/python3.11/typing.py`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |       1 | `TypeGuard` | `/usr/lib/python3.11/typing.py` |

##### `__str__` (`/usr/lib/python3.11/inspect.py`)

|      % | Samples | Caller           | Location                             |
| -----: | ------: | ---------------- | ------------------------------------ |
| 100.0% |       1 | `_process_class` | `/usr/lib/python3.11/dataclasses.py` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function                          | Location                                                 |
| ----: | ------: | --------------------------------- | -------------------------------------------------------- |
| 94.9% |     205 | `_run_module_as_main`             | `<frozen runpy>`                                         |
| 92.6% |     200 | `<module>`                        | `/venv/lib/python3.11/site-packages/black/__main__.py`   |
| 92.6% |     200 | `__call__`                        | `/venv/lib/python3.11/site-packages/click/core.py`       |
| 92.6% |     200 | `_run_code`                       | `<frozen runpy>`                                         |
| 92.6% |     200 | `format_file_contents`            | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 92.6% |     200 | `format_file_in_place`            | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 92.6% |     200 | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py`       |
| 92.6% |     200 | `main`                            | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 92.6% |     200 | `main`                            | `/venv/lib/python3.11/site-packages/click/core.py`       |
| 92.6% |     200 | `new_func`                        | `/venv/lib/python3.11/site-packages/click/decorators.py` |
| 92.6% |     200 | `patched_main`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 92.6% |     200 | `reformat_one`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 81.9% |     177 | `_format_str_once`                | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 55.6% |     120 | `format_str`                      | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 37.0% |      80 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 35.2% |      76 | `visit`                           | `/venv/lib/python3.11/site-packages/black/nodes.py`      |
| 35.2% |      76 | `visit_default`                   | `/venv/lib/python3.11/site-packages/black/linegen.py`    |
| 35.2% |      76 | `visit_default`                   | `/venv/lib/python3.11/site-packages/black/nodes.py`      |
| 34.3% |      74 | `visit_stmt`                      | `/venv/lib/python3.11/site-packages/black/linegen.py`    |
| 33.8% |      73 | `visit_suite`                     | `/venv/lib/python3.11/site-packages/black/linegen.py`    |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Third-party

|     % | Samples | Function                          | Location                                                 |
| ----: | ------: | --------------------------------- | -------------------------------------------------------- |
| 92.6% |     200 | `<module>`                        | `/venv/lib/python3.11/site-packages/black/__main__.py`   |
| 92.6% |     200 | `__call__`                        | `/venv/lib/python3.11/site-packages/click/core.py`       |
| 92.6% |     200 | `format_file_contents`            | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 92.6% |     200 | `format_file_in_place`            | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 92.6% |     200 | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py`       |
| 92.6% |     200 | `main`                            | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 92.6% |     200 | `main`                            | `/venv/lib/python3.11/site-packages/click/core.py`       |
| 92.6% |     200 | `new_func`                        | `/venv/lib/python3.11/site-packages/click/decorators.py` |
| 92.6% |     200 | `patched_main`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 92.6% |     200 | `reformat_one`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 81.9% |     177 | `_format_str_once`                | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 55.6% |     120 | `format_str`                      | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 37.0% |      80 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py`   |
| 35.2% |      76 | `visit`                           | `/venv/lib/python3.11/site-packages/black/nodes.py`      |
| 35.2% |      76 | `visit_default`                   | `/venv/lib/python3.11/site-packages/black/linegen.py`    |
| 35.2% |      76 | `visit_default`                   | `/venv/lib/python3.11/site-packages/black/nodes.py`      |
| 34.3% |      74 | `visit_stmt`                      | `/venv/lib/python3.11/site-packages/black/linegen.py`    |
| 33.8% |      73 | `visit_suite`                     | `/venv/lib/python3.11/site-packages/black/linegen.py`    |
| 33.3% |      72 | `visit_funcdef`                   | `/venv/lib/python3.11/site-packages/black/linegen.py`    |
| 32.9% |      71 | `lib2to3_parse`                   | `/venv/lib/python3.11/site-packages/black/parsing.py`    |

##### Standard library

|     % | Samples | Function                    | Location                                 |
| ----: | ------: | --------------------------- | ---------------------------------------- |
| 94.9% |     205 | `_run_module_as_main`       | `<frozen runpy>`                         |
| 92.6% |     200 | `_run_code`                 | `<frozen runpy>`                         |
|  4.6% |      10 | `parse`                     | `/usr/lib/python3.11/ast.py`             |
|  2.3% |       5 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`          |
|  2.3% |       5 | `_find_and_load`            | `<frozen importlib._bootstrap>`          |
|  2.3% |       5 | `_find_and_load_unlocked`   | `<frozen importlib._bootstrap>`          |
|  2.3% |       5 | `_get_module_details`       | `<frozen runpy>`                         |
|  2.3% |       5 | `_load_unlocked`            | `<frozen importlib._bootstrap>`          |
|  2.3% |       5 | `exec_module`               | `<frozen importlib._bootstrap_external>` |
|  0.9% |       2 | `<module>`                  | `/usr/lib/python3.11/pathlib.py`         |
|  0.9% |       2 | `__new__`                   | `<frozen abc>`                           |
|  0.5% |       1 | `<module>`                  | `/usr/lib/python3.11/locale.py`          |
|  0.5% |       1 | `TypeGuard`                 | `/usr/lib/python3.11/typing.py`          |
|  0.5% |       1 | `__getitem__`               | `/usr/lib/python3.11/typing.py`          |
|  0.5% |       1 | `__init__`                  | `/usr/lib/python3.11/typing.py`          |
|  0.5% |       1 | `__str__`                   | `/usr/lib/python3.11/inspect.py`         |
|  0.5% |       1 | `_expand_lang`              | `/usr/lib/python3.11/gettext.py`         |
|  0.5% |       1 | `_process_class`            | `/usr/lib/python3.11/dataclasses.py`     |
|  0.5% |       1 | `dataclass`                 | `/usr/lib/python3.11/dataclasses.py`     |
|  0.5% |       1 | `dgettext`                  | `/usr/lib/python3.11/gettext.py`         |

##### Unknown

|    % | Samples | Function          | Location    |
| ---: | ------: | ----------------- | ----------- |
| 5.1% |      11 | `(no call stack)` | `<unknown>` |

##### Ours

|    % | Samples | Function   | Location   |
| ---: | ------: | ---------- | ---------- |
| 2.8% |       6 | `__init__` | `<string>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`)

|      % | Samples | Caller      | Location         |
| -----: | ------: | ----------- | ---------------- |
| 100.0% |     200 | `_run_code` | `<frozen runpy>` |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Caller         | Location                                               |
| -----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% |     200 | `patched_main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `_run_code` (`<frozen runpy>`)

|      % | Samples | Caller                | Location         |
| -----: | ------: | --------------------- | ---------------- |
| 100.0% |     200 | `_run_module_as_main` | `<frozen runpy>` |

##### `format_file_contents` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller                 | Location                                               |
| -----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |     200 | `format_file_in_place` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `format_file_in_place` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller         | Location                                               |
| -----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% |     200 | `reformat_one` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Caller   | Location                                           |
| -----: | ------: | -------- | -------------------------------------------------- |
| 100.0% |     200 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py` |
| 100.0% |     200 | `main`   | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller     | Location                                                 |
| -----: | ------: | ---------- | -------------------------------------------------------- |
| 100.0% |     200 | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Caller     | Location                                           |
| -----: | ------: | ---------- | -------------------------------------------------- |
| 100.0% |     200 | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`)

|      % | Samples | Caller   | Location                                           |
| -----: | ------: | -------- | -------------------------------------------------- |
| 100.0% |     200 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller     | Location                                               |
| -----: | ------: | ---------- | ------------------------------------------------------ |
| 100.0% |     200 | `<module>` | `/venv/lib/python3.11/site-packages/black/__main__.py` |

##### `reformat_one` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller | Location                                               |
| -----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% |     200 | `main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|     % | Samples | Caller          | Location                                               |
| ----: | ------: | --------------- | ------------------------------------------------------ |
| 67.8% |     120 | `format_str`    | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| 32.2% |      57 | `assert_stable` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `format_str` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller                 | Location                                               |
| -----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |     120 | `format_file_contents` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `check_stability_and_equivalence` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller                 | Location                                               |
| -----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |      80 | `format_file_contents` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % | Samples | Caller             | Location                                               |
| -----: | ------: | ------------------ | ------------------------------------------------------ |
| 100.0% |      76 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |
|  98.7% |      75 | `visit_default`    | `/venv/lib/python3.11/site-packages/black/nodes.py`    |
|  97.4% |      74 | `visit_stmt`       | `/venv/lib/python3.11/site-packages/black/linegen.py`  |
|  93.4% |      71 | `visit_funcdef`    | `/venv/lib/python3.11/site-packages/black/linegen.py`  |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Caller              | Location                                              |
| -----: | ------: | ------------------- | ----------------------------------------------------- |
| 100.0% |      76 | `visit`             | `/venv/lib/python3.11/site-packages/black/nodes.py`   |
|  96.1% |      73 | `visit_suite`       | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  67.1% |      51 | `visit_simple_stmt` | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  34.2% |      26 | `visit_power`       | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|   2.6% |       2 | `visit_NUMBER`      | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % | Samples | Caller          | Location                                              |
| -----: | ------: | --------------- | ----------------------------------------------------- |
| 100.0% |      76 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Caller  | Location                                            |
| -----: | ------: | ------- | --------------------------------------------------- |
| 100.0% |      74 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `visit_suite` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Caller  | Location                                            |
| -----: | ------: | ------- | --------------------------------------------------- |
| 100.0% |      73 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Caller  | Location                                            |
| -----: | ------: | ------- | --------------------------------------------------- |
| 100.0% |      72 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|      % | Samples | Caller             | Location                                               |
| -----: | ------: | ------------------ | ------------------------------------------------------ |
| 100.0% |      71 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

|      % | Samples | Caller                  | Location                                              |
| -----: | ------: | ----------------------- | ----------------------------------------------------- |
| 100.0% |      10 | `_parse_single_version` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `__init__` (`<string>`)

|     % | Samples | Caller              | Location                                              |
| ----: | ------: | ------------------- | ----------------------------------------------------- |
| 83.3% |       5 | `line`              | `/venv/lib/python3.11/site-packages/black/linegen.py` |
| 16.7% |       1 | `__init__`          | `<string>`                                            |
| 16.7% |       1 | `maybe_empty_lines` | `/venv/lib/python3.11/site-packages/black/lines.py`   |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller        | Location                                 |
| -----: | ------: | ------------- | ---------------------------------------- |
| 100.0% |       5 | `exec_module` | `<frozen importlib._bootstrap_external>` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller                | Location                                               |
| -----: | ------: | --------------------- | ------------------------------------------------------ |
| 100.0% |       5 | `_get_module_details` | `<frozen runpy>`                                       |
|  80.0% |       4 | `<module>`            | `/venv/lib/python3.11/site-packages/black/__init__.py` |
|  20.0% |       1 | `<module>`            | `/venv/lib/python3.11/site-packages/black/cache.py`    |
|  20.0% |       1 | `<module>`            | `/venv/lib/python3.11/site-packages/black/files.py`    |
|  20.0% |       1 | `_expand_lang`        | `/usr/lib/python3.11/gettext.py`                       |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller           | Location                        |
| -----: | ------: | ---------------- | ------------------------------- |
| 100.0% |       5 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `_get_module_details` (`<frozen runpy>`)

|      % | Samples | Caller                | Location         |
| -----: | ------: | --------------------- | ---------------- |
| 100.0% |       5 | `_get_module_details` | `<frozen runpy>` |
| 100.0% |       5 | `_run_module_as_main` | `<frozen runpy>` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller                    | Location                        |
| -----: | ------: | ------------------------- | ------------------------------- |
| 100.0% |       5 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `exec_module` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller           | Location                        |
| -----: | ------: | ---------------- | ------------------------------- |
| 100.0% |       5 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `<module>` (`/usr/lib/python3.11/pathlib.py`)

|      % | Samples | Caller                      | Location                        |
| -----: | ------: | --------------------------- | ------------------------------- |
| 100.0% |       2 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `__new__` (`<frozen abc>`)

|      % | Samples | Caller     | Location                         |
| -----: | ------: | ---------- | -------------------------------- |
| 100.0% |       2 | `<module>` | `/usr/lib/python3.11/pathlib.py` |

##### `<module>` (`/usr/lib/python3.11/locale.py`)

|      % | Samples | Caller                      | Location                        |
| -----: | ------: | --------------------------- | ------------------------------- |
| 100.0% |       1 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `TypeGuard` (`/usr/lib/python3.11/typing.py`)

|      % | Samples | Caller        | Location                        |
| -----: | ------: | ------------- | ------------------------------- |
| 100.0% |       1 | `__getitem__` | `/usr/lib/python3.11/typing.py` |

##### `__getitem__` (`/usr/lib/python3.11/typing.py`)

|      % | Samples | Caller  | Location                        |
| -----: | ------: | ------- | ------------------------------- |
| 100.0% |       1 | `inner` | `/usr/lib/python3.11/typing.py` |

##### `__init__` (`/usr/lib/python3.11/typing.py`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |       1 | `TypeGuard` | `/usr/lib/python3.11/typing.py` |

##### `__str__` (`/usr/lib/python3.11/inspect.py`)

|      % | Samples | Caller           | Location                             |
| -----: | ------: | ---------------- | ------------------------------------ |
| 100.0% |       1 | `_process_class` | `/usr/lib/python3.11/dataclasses.py` |

##### `_expand_lang` (`/usr/lib/python3.11/gettext.py`)

|      % | Samples | Caller | Location                         |
| -----: | ------: | ------ | -------------------------------- |
| 100.0% |       1 | `find` | `/usr/lib/python3.11/gettext.py` |

##### `_process_class` (`/usr/lib/python3.11/dataclasses.py`)

|      % | Samples | Caller | Location                             |
| -----: | ------: | ------ | ------------------------------------ |
| 100.0% |       1 | `wrap` | `/usr/lib/python3.11/dataclasses.py` |

##### `dataclass` (`/usr/lib/python3.11/dataclasses.py`)

|      % | Samples | Caller     | Location                                           |
| -----: | ------: | ---------- | -------------------------------------------------- |
| 100.0% |       1 | `<module>` | `/venv/lib/python3.11/site-packages/black/mode.py` |

##### `dgettext` (`/usr/lib/python3.11/gettext.py`)

|      % | Samples | Caller    | Location                         |
| -----: | ------: | --------- | -------------------------------- |
| 100.0% |       1 | `gettext` | `/usr/lib/python3.11/gettext.py` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_run_module_as_main` (`<frozen runpy>`)

|     % | Samples | Callee                | Location         |
| ----: | ------: | --------------------- | ---------------- |
| 97.6% |     200 | `_run_code`           | `<frozen runpy>` |
|  2.4% |       5 | `_get_module_details` | `<frozen runpy>` |

##### `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`)

|      % | Samples | Callee         | Location                                               |
| -----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% |     200 | `patched_main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Callee | Location                                           |
| -----: | ------: | ------ | -------------------------------------------------- |
| 100.0% |     200 | `main` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `_run_code` (`<frozen runpy>`)

|      % | Samples | Callee     | Location                                               |
| -----: | ------: | ---------- | ------------------------------------------------------ |
| 100.0% |     200 | `<module>` | `/venv/lib/python3.11/site-packages/black/__main__.py` |

##### `format_file_contents` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|     % | Samples | Callee                            | Location                                               |
| ----: | ------: | --------------------------------- | ------------------------------------------------------ |
| 60.0% |     120 | `format_str`                      | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| 40.0% |      80 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `format_file_in_place` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Callee                 | Location                                               |
| -----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |     200 | `format_file_contents` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Callee     | Location                                                 |
| -----: | ------: | ---------- | -------------------------------------------------------- |
| 100.0% |     200 | `invoke`   | `/venv/lib/python3.11/site-packages/click/core.py`       |
| 100.0% |     200 | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py` |

##### `main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Callee         | Location                                               |
| -----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% |     200 | `reformat_one` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Callee   | Location                                           |
| -----: | ------: | -------- | -------------------------------------------------- |
| 100.0% |     200 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`)

|      % | Samples | Callee | Location                                               |
| -----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% |     200 | `main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Callee     | Location                                           |
| -----: | ------: | ---------- | -------------------------------------------------- |
| 100.0% |     200 | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `reformat_one` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Callee                 | Location                                               |
| -----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |     200 | `format_file_in_place` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|     % | Samples | Callee                   | Location                                               |
| ----: | ------: | ------------------------ | ------------------------------------------------------ |
| 42.9% |      76 | `visit`                  | `/venv/lib/python3.11/site-packages/black/nodes.py`    |
| 40.1% |      71 | `lib2to3_parse`          | `/venv/lib/python3.11/site-packages/black/parsing.py`  |
|  7.9% |      14 | `transform_line`         | `/venv/lib/python3.11/site-packages/black/linegen.py`  |
|  5.1% |       9 | `detect_target_versions` | `/venv/lib/python3.11/site-packages/black/__init__.py` |
|  3.4% |       6 | `normalize_fmt_off`      | `/venv/lib/python3.11/site-packages/black/comments.py` |

##### `format_str` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Callee             | Location                                               |
| -----: | ------: | ------------------ | ------------------------------------------------------ |
| 100.0% |     120 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `check_stability_and_equivalence` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|     % | Samples | Callee              | Location                                               |
| ----: | ------: | ------------------- | ------------------------------------------------------ |
| 71.3% |      57 | `assert_stable`     | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| 28.8% |      23 | `assert_equivalent` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % | Samples | Callee              | Location                                              |
| -----: | ------: | ------------------- | ----------------------------------------------------- |
| 100.0% |      76 | `visit_default`     | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  97.4% |      74 | `visit_stmt`        | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  96.1% |      73 | `visit_suite`       | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  94.7% |      72 | `visit_funcdef`     | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  67.1% |      51 | `visit_simple_stmt` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Callee              | Location                                                |
| -----: | ------: | ------------------- | ------------------------------------------------------- |
| 100.0% |      76 | `visit_default`     | `/venv/lib/python3.11/site-packages/black/nodes.py`     |
|  40.8% |      31 | `append`            | `/venv/lib/python3.11/site-packages/black/lines.py`     |
|  11.8% |       9 | `generate_comments` | `/venv/lib/python3.11/site-packages/black/comments.py`  |
|   2.6% |       2 | `line`              | `/venv/lib/python3.11/site-packages/black/linegen.py`   |
|   1.3% |       1 | `prefix`            | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|     % | Samples | Callee  | Location                                            |
| ----: | ------: | ------- | --------------------------------------------------- |
| 98.7% |      75 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Callee                       | Location                                              |
| -----: | ------: | ---------------------------- | ----------------------------------------------------- |
| 100.0% |      74 | `visit`                      | `/venv/lib/python3.11/site-packages/black/nodes.py`   |
|   8.1% |       6 | `normalize_invisible_parens` | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|   1.4% |       1 | `line`                       | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit_suite` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Callee          | Location                                              |
| -----: | ------: | --------------- | ----------------------------------------------------- |
| 100.0% |      73 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|     % | Samples | Callee  | Location                                            |
| ----: | ------: | ------- | --------------------------------------------------- |
| 98.6% |      71 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|      % | Samples | Callee         | Location                                                      |
| -----: | ------: | -------------- | ------------------------------------------------------------- |
| 100.0% |      71 | `parse_string` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `__init__` (`<string>`)

|     % | Samples | Callee     | Location   |
| ----: | ------: | ---------- | ---------- |
| 16.7% |       1 | `__init__` | `<string>` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee     | Location                                               |
| -----: | ------: | ---------- | ------------------------------------------------------ |
| 100.0% |       5 | `<module>` | `/venv/lib/python3.11/site-packages/black/__init__.py` |
|  40.0% |       2 | `<module>` | `/usr/lib/python3.11/pathlib.py`                       |
|  20.0% |       1 | `<module>` | `/usr/lib/python3.11/locale.py`                        |
|  20.0% |       1 | `<module>` | `/venv/lib/python3.11/site-packages/black/cache.py`    |
|  20.0% |       1 | `<module>` | `/venv/lib/python3.11/site-packages/black/files.py`    |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee                    | Location                        |
| -----: | ------: | ------------------------- | ------------------------------- |
| 100.0% |       5 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee           | Location                        |
| -----: | ------: | ---------------- | ------------------------------- |
| 100.0% |       5 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_get_module_details` (`<frozen runpy>`)

|      % | Samples | Callee                | Location                        |
| -----: | ------: | --------------------- | ------------------------------- |
| 100.0% |       5 | `_find_and_load`      | `<frozen importlib._bootstrap>` |
| 100.0% |       5 | `_get_module_details` | `<frozen runpy>`                |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee        | Location                                 |
| -----: | ------: | ------------- | ---------------------------------------- |
| 100.0% |       5 | `exec_module` | `<frozen importlib._bootstrap_external>` |

##### `exec_module` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Callee                      | Location                        |
| -----: | ------: | --------------------------- | ------------------------------- |
| 100.0% |       5 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `<module>` (`/usr/lib/python3.11/pathlib.py`)

|      % | Samples | Callee    | Location       |
| -----: | ------: | --------- | -------------- |
| 100.0% |       2 | `__new__` | `<frozen abc>` |

##### `TypeGuard` (`/usr/lib/python3.11/typing.py`)

|      % | Samples | Callee     | Location                        |
| -----: | ------: | ---------- | ------------------------------- |
| 100.0% |       1 | `__init__` | `/usr/lib/python3.11/typing.py` |

##### `__getitem__` (`/usr/lib/python3.11/typing.py`)

|      % | Samples | Callee      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |       1 | `TypeGuard` | `/usr/lib/python3.11/typing.py` |

##### `_expand_lang` (`/usr/lib/python3.11/gettext.py`)

|      % | Samples | Callee           | Location                        |
| -----: | ------: | ---------------- | ------------------------------- |
| 100.0% |       1 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `_process_class` (`/usr/lib/python3.11/dataclasses.py`)

|      % | Samples | Callee    | Location                         |
| -----: | ------: | --------- | -------------------------------- |
| 100.0% |       1 | `__str__` | `/usr/lib/python3.11/inspect.py` |

##### `dataclass` (`/usr/lib/python3.11/dataclasses.py`)

|      % | Samples | Callee | Location                             |
| -----: | ------: | ------ | ------------------------------------ |
| 100.0% |       1 | `wrap` | `/usr/lib/python3.11/dataclasses.py` |

##### `dgettext` (`/usr/lib/python3.11/gettext.py`)

|      % | Samples | Callee        | Location                         |
| -----: | ------: | ------------- | -------------------------------- |
| 100.0% |       1 | `translation` | `/usr/lib/python3.11/gettext.py` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `_run_module_as_main` (`<frozen runpy>`)

|    % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ---: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 6.5% |      14 | `__new__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `convert` ← `shift` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 5.1% |      11 | `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 4.6% |      10 | `parse` (`/usr/lib/python3.11/ast.py`) ← `_parse_single_version` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `parse_ast` ← `assert_equivalent` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 3.2% |       7 | `push` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 2.3% |       5 | `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`) ← `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_tokens` ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 2.3% |       5 | `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`) ← `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_tokens` ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 2.3% |       5 | `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `detect_target_versions` ← `_format_str_once` ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 2.3% |       5 | `update_sibling_maps` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `prev_sibling` ← `whitespace` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `append` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`) |
| 1.4% |       3 | `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 1.4% |       3 | `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `assert_equivalent` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 1.4% |       3 | `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `assert_equivalent` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 1.4% |       3 | `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`) ← `mark` ← `append` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 1.4% |       3 | `mark` (`/venv/lib/python3.11/site-packages/black/brackets.py`) ← `append` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 1.4% |       3 | `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 1.4% |       3 | `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 0.9% |       2 | `__contains__` (`/venv/lib/python3.11/site-packages/black/mode.py`) ← `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `run_transformer` ← `transform_line` ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 0.9% |       2 | `__new__` (`<frozen abc>`) ← `<module>` (`/usr/lib/python3.11/pathlib.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `<module>` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `_get_module_details` (`<frozen runpy>`) ← `_get_module_details`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 0.9% |       2 | `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `assert_equivalent` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 0.9% |       2 | `addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 0.9% |       2 | `convert` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
