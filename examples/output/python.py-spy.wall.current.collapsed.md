# Sampling profile

Collected 206 samples.

| Category         |     % | Samples |
| ---------------- | ----: | ------: |
| Third-party      | 83.0% |     171 |
| Standard library | 10.2% |      21 |
| Unknown          |  5.3% |      11 |
| Ours             |  1.5% |       3 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 195 samples (94.7%) _run_module_as_main at <frozen runpy>
│   ├── … 191 samples (92.7%) format_file_contents at /venv/lib/python3.11/site-packages/black/__init__.py
│   │   ├── 122 samples (59.2%) format_str
│   │   │   └── 121 samples (58.7%) _format_str_once
│   │   │       ├── 49 samples (23.8%, self 1.0%) visit at /venv/lib/python3.11/site-packages/black/nodes.py
│   │   │       │   ├── … 34 samples (16.5%, self 1.0%) visit_default at /venv/lib/python3.11/site-packages/black/linegen.py
│   │   │       │   │   ├── 24 samples (11.7%, self 1.9%) append at /venv/lib/python3.11/site-packages/black/lines.py
│   │   │       │   │   │   ├── 13 samples (6.3%, self 3.9%, self 5.3% globally) mark at /venv/lib/python3.11/site-packages/black/brackets.py
│   │   │       │   │   │   │   └── 4 samples (1.9%) is_split_before_delimiter
│   │   │       │   │   │   └── 7 samples (3.4%) 3 more callees, led by (1.9%) whitespace at /venv/lib/python3.11/site-packages/black/nodes.py
│   │   │       │   │   ├── … 3 samples (1.5%) changed at /venv/lib/python3.11/site-packages/blib2to3/pytree.py
│   │   │       │   │   └── 4 samples (1.9%) 4 more callees, led by (0.5%) any_open_brackets at /venv/lib/python3.11/site-packages/black/brackets.py
│   │   │       │   └── 13 samples (6.3%) 7 more callees, led by (1.5%) visit_STRING at /venv/lib/python3.11/site-packages/black/linegen.py
│   │   │       ├── … 42 samples (20.4%, self 1.0%) parse_tokens at /venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py
│   │   │       │   ├── 31 samples (15.0%) addtoken at /venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py
│   │   │       │   │   └── 30 samples (14.6%, self 3.9%, self 7.8% globally) _addtoken
│   │   │       │   │       ├── 13 samples (6.3%) push
│   │   │       │   │       └── 9 samples (4.4%) 2 more callees, led by (2.4%) shift
│   │   │       │   └── 9 samples (4.4%) __next__
│   │   │       │       └── 8 samples (3.9%, self 6.8% globally) generate_tokens at /venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py
│   │   │       ├── 4 samples (1.9%) detect_target_versions
│   │   │       │   └── 4 samples (1.9%) get_features_used
│   │   │       └── 26 samples (12.6%) 5 more callees, led by (6.8%) transform_line at /venv/lib/python3.11/site-packages/black/linegen.py
│   │   └── 69 samples (33.5%) check_stability_and_equivalence
│   │       ├── 47 samples (22.8%) assert_stable
│   │       │   └── 47 samples (22.8%) _format_str_once
│   │       │       ├── … 21 samples (10.2%) parse_tokens at /venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py
│   │       │       │   ├── 14 samples (6.8%) addtoken at /venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py
│   │       │       │   │   └── 14 samples (6.8%, self 3.9%) _addtoken
│   │       │       │   │       └── 5 samples (2.4%, self 1.0% globally) pop
│   │       │       │   │           └── 5 samples (2.4%, self 1.0%, self 1.9% globally) convert at /venv/lib/python3.11/site-packages/blib2to3/pytree.py
│   │       │       │   │               └── 3 samples (1.5%, self 3.4% globally) __init__
│   │       │       │   └── 7 samples (3.4%) __next__ …
│   │       │       ├── … 4 samples (1.9%) hug_power_op at /venv/lib/python3.11/site-packages/black/trans.py
│   │       │       └── 21 samples (10.2%) 4 more callees, led by (7.3%) visit at /venv/lib/python3.11/site-packages/black/nodes.py
│   │       └── 22 samples (10.7%) assert_equivalent
│   │           ├── … 17 samples (8.3%) parse at /usr/lib/python3.11/ast.py
│   │           └── 4 samples (1.9%) _stringify_ast at /venv/lib/python3.11/site-packages/black/parsing.py
│   └── 4 samples (1.9%) _get_module_details …
└── 11 samples (5.3%) (no call stack)
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|    % | Samples | Function                    | Location                                                        |
| ---: | ------: | --------------------------- | --------------------------------------------------------------- |
| 8.3% |      17 | `parse`                     | `/usr/lib/python3.11/ast.py`                                    |
| 7.8% |      16 | `_addtoken`                 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
| 6.8% |      14 | `generate_tokens`           | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |
| 6.8% |      14 | `push`                      | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
| 5.3% |      11 | `(no call stack)`           | `<unknown>`                                                     |
| 5.3% |      11 | `mark`                      | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
| 3.4% |       7 | `__init__`                  | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 2.9% |       6 | `__str__`                   | `/venv/lib/python3.11/site-packages/black/lines.py`             |
| 2.4% |       5 | `append`                    | `/venv/lib/python3.11/site-packages/black/lines.py`             |
| 2.4% |       5 | `get_features_used`         | `/venv/lib/python3.11/site-packages/black/__init__.py`          |
| 1.9% |       4 | `_stringify_ast`            | `/venv/lib/python3.11/site-packages/black/parsing.py`           |
| 1.9% |       4 | `changed`                   | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 1.9% |       4 | `convert`                   | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 1.9% |       4 | `hug_power_op`              | `/venv/lib/python3.11/site-packages/black/trans.py`             |
| 1.9% |       4 | `is_split_before_delimiter` | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
| 1.5% |       3 | `__init__`                  | `<string>`                                                      |
| 1.5% |       3 | `prefix`                    | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 1.5% |       3 | `run_transformer`           | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
| 1.5% |       3 | `transform_line`            | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
| 1.5% |       3 | `visit`                     | `/venv/lib/python3.11/site-packages/black/nodes.py`             |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Third-party

|    % | Samples | Function                    | Location                                                        |
| ---: | ------: | --------------------------- | --------------------------------------------------------------- |
| 7.8% |      16 | `_addtoken`                 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
| 6.8% |      14 | `generate_tokens`           | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |
| 6.8% |      14 | `push`                      | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
| 5.3% |      11 | `mark`                      | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
| 3.4% |       7 | `__init__`                  | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 2.9% |       6 | `__str__`                   | `/venv/lib/python3.11/site-packages/black/lines.py`             |
| 2.4% |       5 | `append`                    | `/venv/lib/python3.11/site-packages/black/lines.py`             |
| 2.4% |       5 | `get_features_used`         | `/venv/lib/python3.11/site-packages/black/__init__.py`          |
| 1.9% |       4 | `_stringify_ast`            | `/venv/lib/python3.11/site-packages/black/parsing.py`           |
| 1.9% |       4 | `changed`                   | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 1.9% |       4 | `convert`                   | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 1.9% |       4 | `hug_power_op`              | `/venv/lib/python3.11/site-packages/black/trans.py`             |
| 1.9% |       4 | `is_split_before_delimiter` | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
| 1.5% |       3 | `prefix`                    | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
| 1.5% |       3 | `run_transformer`           | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
| 1.5% |       3 | `transform_line`            | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
| 1.5% |       3 | `visit`                     | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
| 1.5% |       3 | `visit_default`             | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
| 1.5% |       3 | `visit_power`               | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
| 1.0% |       2 | `__str__`                   | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |

##### Standard library

|    % | Samples | Function               | Location                                 |
| ---: | ------: | ---------------------- | ---------------------------------------- |
| 8.3% |      17 | `parse`                | `/usr/lib/python3.11/ast.py`             |
| 1.0% |       2 | `_compile_bytecode`    | `<frozen importlib._bootstrap_external>` |
| 0.5% |       1 | `SpooledTemporaryFile` | `/usr/lib/python3.11/tempfile.py`        |
| 0.5% |       1 | `get_data`             | `<frozen importlib._bootstrap_external>` |

##### Unknown

|    % | Samples | Function          | Location    |
| ---: | ------: | ----------------- | ----------- |
| 5.3% |      11 | `(no call stack)` | `<unknown>` |

##### Ours

|    % | Samples | Function   | Location   |
| ---: | ------: | ---------- | ---------- |
| 1.5% |       3 | `__init__` | `<string>` |

#### Lines

Lines with the largest contribution to each function's self samples.

##### `parse` (`/usr/lib/python3.11/ast.py`)

|      % | Samples | Location                        |
| -----: | ------: | ------------------------------- |
| 100.0% |      17 | `/usr/lib/python3.11/ast.py:50` |

##### `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|     % | Samples | Location                                                         |
| ----: | ------: | ---------------------------------------------------------------- |
| 31.3% |       5 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:285` |
| 18.8% |       3 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:287` |
|  6.3% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:280` |
|  6.3% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:282` |
|  6.3% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:286` |

##### `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

|     % | Samples | Location                                                            |
| ----: | ------: | ------------------------------------------------------------------- |
| 14.3% |       2 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:603` |
| 14.3% |       2 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:815` |
|  7.1% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:596` |
|  7.1% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:599` |
|  7.1% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:613` |

##### `push` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|     % | Samples | Location                                                         |
| ----: | ------: | ---------------------------------------------------------------- |
| 71.4% |      10 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:382` |
| 21.4% |       3 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:384` |
|  7.1% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:374` |

##### `mark` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|     % | Samples | Location                                                   |
| ----: | ------: | ---------------------------------------------------------- |
| 72.7% |       8 | `/venv/lib/python3.11/site-packages/black/brackets.py:112` |
|  9.1% |       1 | `/venv/lib/python3.11/site-packages/black/brackets.py:70`  |
|  9.1% |       1 | `/venv/lib/python3.11/site-packages/black/brackets.py:99`  |
|  9.1% |       1 | `/venv/lib/python3.11/site-packages/black/brackets.py:122` |

##### `__init__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|     % | Samples | Location                                                    |
| ----: | ------: | ----------------------------------------------------------- |
| 42.9% |       3 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:255` |
| 28.6% |       2 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:256` |
| 14.3% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:258` |
| 14.3% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:406` |

##### `__str__` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|     % | Samples | Location                                                |
| ----: | ------: | ------------------------------------------------------- |
| 83.3% |       5 | `/venv/lib/python3.11/site-packages/black/lines.py:490` |
| 16.7% |       1 | `/venv/lib/python3.11/site-packages/black/lines.py:488` |

##### `append` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|     % | Samples | Location                                               |
| ----: | ------: | ------------------------------------------------------ |
| 20.0% |       1 | `/venv/lib/python3.11/site-packages/black/lines.py:73` |
| 20.0% |       1 | `/venv/lib/python3.11/site-packages/black/lines.py:78` |
| 20.0% |       1 | `/venv/lib/python3.11/site-packages/black/lines.py:84` |
| 20.0% |       1 | `/venv/lib/python3.11/site-packages/black/lines.py:86` |
| 20.0% |       1 | `/venv/lib/python3.11/site-packages/black/lines.py:91` |

##### `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|     % | Samples | Location                                                    |
| ----: | ------: | ----------------------------------------------------------- |
| 60.0% |       3 | `/venv/lib/python3.11/site-packages/black/__init__.py:1403` |
| 20.0% |       1 | `/venv/lib/python3.11/site-packages/black/__init__.py:1346` |
| 20.0% |       1 | `/venv/lib/python3.11/site-packages/black/__init__.py:1419` |

##### `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|     % | Samples | Location                                                  |
| ----: | ------: | --------------------------------------------------------- |
| 50.0% |       2 | `/venv/lib/python3.11/site-packages/black/parsing.py:225` |
| 25.0% |       1 | `/venv/lib/python3.11/site-packages/black/parsing.py:193` |
| 25.0% |       1 | `/venv/lib/python3.11/site-packages/black/parsing.py:205` |

##### `changed` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|     % | Samples | Location                                                    |
| ----: | ------: | ----------------------------------------------------------- |
| 75.0% |       3 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:164` |
| 25.0% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:163` |

##### `convert` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|     % | Samples | Location                                                    |
| ----: | ------: | ----------------------------------------------------------- |
| 25.0% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:475` |
| 25.0% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:484` |
| 25.0% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:489` |
| 25.0% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:492` |

##### `hug_power_op` (`/venv/lib/python3.11/site-packages/black/trans.py`)

|      % | Samples | Location                                               |
| -----: | ------: | ------------------------------------------------------ |
| 100.0% |       4 | `/venv/lib/python3.11/site-packages/black/trans.py:91` |

##### `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|      % | Samples | Location                                                   |
| -----: | ------: | ---------------------------------------------------------- |
| 100.0% |       4 | `/venv/lib/python3.11/site-packages/black/brackets.py:240` |

##### `__init__` (`<string>`)

|      % | Samples | Location     |
| -----: | ------: | ------------ |
| 100.0% |       3 | `<string>:7` |

##### `prefix` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|     % | Samples | Location                                                    |
| ----: | ------: | ----------------------------------------------------------- |
| 33.3% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:309` |
| 33.3% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:318` |
| 33.3% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:471` |

##### `run_transformer` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Location                                                   |
| -----: | ------: | ---------------------------------------------------------- |
| 100.0% |       3 | `/venv/lib/python3.11/site-packages/black/linegen.py:1782` |

##### `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|     % | Samples | Location                                                  |
| ----: | ------: | --------------------------------------------------------- |
| 33.3% |       1 | `/venv/lib/python3.11/site-packages/black/linegen.py:601` |
| 33.3% |       1 | `/venv/lib/python3.11/site-packages/black/linegen.py:639` |
| 33.3% |       1 | `/venv/lib/python3.11/site-packages/black/linegen.py:714` |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|     % | Samples | Location                                                |
| ----: | ------: | ------------------------------------------------------- |
| 66.7% |       2 | `/venv/lib/python3.11/site-packages/black/nodes.py:174` |
| 33.3% |       1 | `/venv/lib/python3.11/site-packages/black/nodes.py:170` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|     % | Samples | Location                                                  |
| ----: | ------: | --------------------------------------------------------- |
| 66.7% |       2 | `/venv/lib/python3.11/site-packages/black/linegen.py:158` |
| 33.3% |       1 | `/venv/lib/python3.11/site-packages/black/linegen.py:136` |

##### `visit_power` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|     % | Samples | Location                                                  |
| ----: | ------: | --------------------------------------------------------- |
| 66.7% |       2 | `/venv/lib/python3.11/site-packages/black/linegen.py:343` |
| 33.3% |       1 | `/venv/lib/python3.11/site-packages/black/linegen.py:342` |

##### `__str__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|     % | Samples | Location                                                    |
| ----: | ------: | ----------------------------------------------------------- |
| 50.0% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:429` |
| 50.0% |       1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:435` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Location                                     |
| -----: | ------: | -------------------------------------------- |
| 100.0% |       2 | `<frozen importlib._bootstrap_external>:729` |

##### `SpooledTemporaryFile` (`/usr/lib/python3.11/tempfile.py`)

|      % | Samples | Location                              |
| -----: | ------: | ------------------------------------- |
| 100.0% |       1 | `/usr/lib/python3.11/tempfile.py:844` |

##### `get_data` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Location                                      |
| -----: | ------: | --------------------------------------------- |
| 100.0% |       1 | `<frozen importlib._bootstrap_external>:1130` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `parse` (`/usr/lib/python3.11/ast.py`)

|      % | Samples | Caller                  | Location                                              |
| -----: | ------: | ----------------------- | ----------------------------------------------------- |
| 100.0% |      17 | `_parse_single_version` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|      % | Samples | Caller     | Location                                                     |
| -----: | ------: | ---------- | ------------------------------------------------------------ |
| 100.0% |      16 | `addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

|      % | Samples | Caller     | Location                                                      |
| -----: | ------: | ---------- | ------------------------------------------------------------- |
| 100.0% |      14 | `__next__` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `push` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|      % | Samples | Caller      | Location                                                     |
| -----: | ------: | ----------- | ------------------------------------------------------------ |
| 100.0% |      14 | `_addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `mark` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|      % | Samples | Caller   | Location                                            |
| -----: | ------: | -------- | --------------------------------------------------- |
| 100.0% |      11 | `append` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `__init__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|     % | Samples | Caller                | Location                                                |
| ----: | ------: | --------------------- | ------------------------------------------------------- |
| 85.7% |       6 | `convert`             | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |
| 14.3% |       1 | `wrap_in_parentheses` | `/venv/lib/python3.11/site-packages/black/nodes.py`     |

##### `__str__` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|     % | Samples | Caller             | Location                                               |
| ----: | ------: | ------------------ | ------------------------------------------------------ |
| 66.7% |       4 | `line_to_string`   | `/venv/lib/python3.11/site-packages/black/lines.py`    |
| 33.3% |       2 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `append` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|      % | Samples | Caller          | Location                                              |
| -----: | ------: | --------------- | ----------------------------------------------------- |
| 100.0% |       5 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller                   | Location                                               |
| -----: | ------: | ------------------------ | ------------------------------------------------------ |
| 100.0% |       5 | `detect_target_versions` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|      % | Samples | Caller                           | Location                                              |
| -----: | ------: | -------------------------------- | ----------------------------------------------------- |
| 100.0% |       4 | `_stringify_ast_with_new_parent` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `changed` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|     % | Samples | Caller    | Location                                                |
| ----: | ------: | --------- | ------------------------------------------------------- |
| 75.0% |       3 | `changed` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |
| 25.0% |       1 | `prefix`  | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `convert` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|     % | Samples | Caller  | Location                                                     |
| ----: | ------: | ------- | ------------------------------------------------------------ |
| 50.0% |       2 | `pop`   | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |
| 50.0% |       2 | `shift` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `hug_power_op` (`/venv/lib/python3.11/site-packages/black/trans.py`)

|      % | Samples | Caller                              | Location                                              |
| -----: | ------: | ----------------------------------- | ----------------------------------------------------- |
| 100.0% |       4 | `_hugging_power_ops_line_to_string` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|      % | Samples | Caller | Location                                               |
| -----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% |       4 | `mark` | `/venv/lib/python3.11/site-packages/black/brackets.py` |

##### `__init__` (`<string>`)

|     % | Samples | Caller              | Location                                            |
| ----: | ------: | ------------------- | --------------------------------------------------- |
| 66.7% |       2 | `maybe_empty_lines` | `/venv/lib/python3.11/site-packages/black/lines.py` |
| 33.3% |       1 | `all_lines`         | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `prefix` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|     % | Samples | Caller                       | Location                                              |
| ----: | ------: | ---------------------------- | ----------------------------------------------------- |
| 33.3% |       1 | `normalize_invisible_parens` | `/venv/lib/python3.11/site-packages/black/linegen.py` |
| 33.3% |       1 | `visit_default`              | `/venv/lib/python3.11/site-packages/black/linegen.py` |
| 33.3% |       1 | `wrap_in_parentheses`        | `/venv/lib/python3.11/site-packages/black/nodes.py`   |

##### `run_transformer` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Caller           | Location                                              |
| -----: | ------: | ---------------- | ----------------------------------------------------- |
| 100.0% |       3 | `transform_line` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Caller             | Location                                               |
| -----: | ------: | ------------------ | ------------------------------------------------------ |
| 100.0% |       3 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|     % | Samples | Caller          | Location                                              |
| ----: | ------: | --------------- | ----------------------------------------------------- |
| 66.7% |       2 | `visit_stmt`    | `/venv/lib/python3.11/site-packages/black/linegen.py` |
| 33.3% |       1 | `visit_default` | `/venv/lib/python3.11/site-packages/black/nodes.py`   |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|     % | Samples | Caller         | Location                                              |
| ----: | ------: | -------------- | ----------------------------------------------------- |
| 66.7% |       2 | `visit`        | `/venv/lib/python3.11/site-packages/black/nodes.py`   |
| 33.3% |       1 | `visit_factor` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit_power` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Caller  | Location                                            |
| -----: | ------: | ------- | --------------------------------------------------- |
| 100.0% |       3 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `__str__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|      % | Samples | Caller    | Location                                            |
| -----: | ------: | --------- | --------------------------------------------------- |
| 100.0% |       2 | `__str__` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller     | Location                                 |
| -----: | ------: | ---------- | ---------------------------------------- |
| 100.0% |       2 | `get_code` | `<frozen importlib._bootstrap_external>` |

##### `SpooledTemporaryFile` (`/usr/lib/python3.11/tempfile.py`)

|      % | Samples | Caller     | Location                          |
| -----: | ------: | ---------- | --------------------------------- |
| 100.0% |       1 | `<module>` | `/usr/lib/python3.11/tempfile.py` |

##### `get_data` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller     | Location                                 |
| -----: | ------: | ---------- | ---------------------------------------- |
| 100.0% |       1 | `get_code` | `<frozen importlib._bootstrap_external>` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function                          | Location                                                      |
| ----: | ------: | --------------------------------- | ------------------------------------------------------------- |
| 94.7% |     195 | `_run_module_as_main`             | `<frozen runpy>`                                              |
| 92.7% |     191 | `<module>`                        | `/venv/lib/python3.11/site-packages/black/__main__.py`        |
| 92.7% |     191 | `__call__`                        | `/venv/lib/python3.11/site-packages/click/core.py`            |
| 92.7% |     191 | `_run_code`                       | `<frozen runpy>`                                              |
| 92.7% |     191 | `format_file_contents`            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 92.7% |     191 | `format_file_in_place`            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 92.7% |     191 | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py`            |
| 92.7% |     191 | `main`                            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 92.7% |     191 | `main`                            | `/venv/lib/python3.11/site-packages/click/core.py`            |
| 92.7% |     191 | `new_func`                        | `/venv/lib/python3.11/site-packages/click/decorators.py`      |
| 92.7% |     191 | `patched_main`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 92.7% |     191 | `reformat_one`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 81.6% |     168 | `_format_str_once`                | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 59.2% |     122 | `format_str`                      | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 33.5% |      69 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 31.1% |      64 | `visit`                           | `/venv/lib/python3.11/site-packages/black/nodes.py`           |
| 31.1% |      64 | `visit_default`                   | `/venv/lib/python3.11/site-packages/black/linegen.py`         |
| 31.1% |      64 | `visit_default`                   | `/venv/lib/python3.11/site-packages/black/nodes.py`           |
| 30.6% |      63 | `lib2to3_parse`                   | `/venv/lib/python3.11/site-packages/black/parsing.py`         |
| 30.6% |      63 | `parse_string`                    | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Third-party

|     % | Samples | Function                          | Location                                                      |
| ----: | ------: | --------------------------------- | ------------------------------------------------------------- |
| 92.7% |     191 | `<module>`                        | `/venv/lib/python3.11/site-packages/black/__main__.py`        |
| 92.7% |     191 | `__call__`                        | `/venv/lib/python3.11/site-packages/click/core.py`            |
| 92.7% |     191 | `format_file_contents`            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 92.7% |     191 | `format_file_in_place`            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 92.7% |     191 | `invoke`                          | `/venv/lib/python3.11/site-packages/click/core.py`            |
| 92.7% |     191 | `main`                            | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 92.7% |     191 | `main`                            | `/venv/lib/python3.11/site-packages/click/core.py`            |
| 92.7% |     191 | `new_func`                        | `/venv/lib/python3.11/site-packages/click/decorators.py`      |
| 92.7% |     191 | `patched_main`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 92.7% |     191 | `reformat_one`                    | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 81.6% |     168 | `_format_str_once`                | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 59.2% |     122 | `format_str`                      | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 33.5% |      69 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| 31.1% |      64 | `visit`                           | `/venv/lib/python3.11/site-packages/black/nodes.py`           |
| 31.1% |      64 | `visit_default`                   | `/venv/lib/python3.11/site-packages/black/linegen.py`         |
| 31.1% |      64 | `visit_default`                   | `/venv/lib/python3.11/site-packages/black/nodes.py`           |
| 30.6% |      63 | `lib2to3_parse`                   | `/venv/lib/python3.11/site-packages/black/parsing.py`         |
| 30.6% |      63 | `parse_string`                    | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
| 30.6% |      63 | `parse_tokens`                    | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
| 30.1% |      62 | `visit_funcdef`                   | `/venv/lib/python3.11/site-packages/black/linegen.py`         |

##### Standard library

|     % | Samples | Function                    | Location                                 |
| ----: | ------: | --------------------------- | ---------------------------------------- |
| 94.7% |     195 | `_run_module_as_main`       | `<frozen runpy>`                         |
| 92.7% |     191 | `_run_code`                 | `<frozen runpy>`                         |
|  8.3% |      17 | `parse`                     | `/usr/lib/python3.11/ast.py`             |
|  1.9% |       4 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`          |
|  1.9% |       4 | `_find_and_load`            | `<frozen importlib._bootstrap>`          |
|  1.9% |       4 | `_find_and_load_unlocked`   | `<frozen importlib._bootstrap>`          |
|  1.9% |       4 | `_get_module_details`       | `<frozen runpy>`                         |
|  1.9% |       4 | `_load_unlocked`            | `<frozen importlib._bootstrap>`          |
|  1.9% |       4 | `exec_module`               | `<frozen importlib._bootstrap_external>` |
|  1.5% |       3 | `get_code`                  | `<frozen importlib._bootstrap_external>` |
|  1.0% |       2 | `<module>`                  | `/usr/lib/python3.11/tempfile.py`        |
|  1.0% |       2 | `_compile_bytecode`         | `<frozen importlib._bootstrap_external>` |
|  0.5% |       1 | `SpooledTemporaryFile`      | `/usr/lib/python3.11/tempfile.py`        |
|  0.5% |       1 | `get_data`                  | `<frozen importlib._bootstrap_external>` |

##### Unknown

|    % | Samples | Function          | Location    |
| ---: | ------: | ----------------- | ----------- |
| 5.3% |      11 | `(no call stack)` | `<unknown>` |

##### Ours

|    % | Samples | Function   | Location   |
| ---: | ------: | ---------- | ---------- |
| 1.5% |       3 | `__init__` | `<string>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`)

|      % | Samples | Caller      | Location         |
| -----: | ------: | ----------- | ---------------- |
| 100.0% |     191 | `_run_code` | `<frozen runpy>` |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Caller         | Location                                               |
| -----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% |     191 | `patched_main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `_run_code` (`<frozen runpy>`)

|      % | Samples | Caller                | Location         |
| -----: | ------: | --------------------- | ---------------- |
| 100.0% |     191 | `_run_module_as_main` | `<frozen runpy>` |

##### `format_file_contents` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller                 | Location                                               |
| -----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |     191 | `format_file_in_place` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `format_file_in_place` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller         | Location                                               |
| -----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% |     191 | `reformat_one` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Caller   | Location                                           |
| -----: | ------: | -------- | -------------------------------------------------- |
| 100.0% |     191 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py` |
| 100.0% |     191 | `main`   | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller     | Location                                                 |
| -----: | ------: | ---------- | -------------------------------------------------------- |
| 100.0% |     191 | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Caller     | Location                                           |
| -----: | ------: | ---------- | -------------------------------------------------- |
| 100.0% |     191 | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`)

|      % | Samples | Caller   | Location                                           |
| -----: | ------: | -------- | -------------------------------------------------- |
| 100.0% |     191 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller     | Location                                               |
| -----: | ------: | ---------- | ------------------------------------------------------ |
| 100.0% |     191 | `<module>` | `/venv/lib/python3.11/site-packages/black/__main__.py` |

##### `reformat_one` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller | Location                                               |
| -----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% |     191 | `main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|     % | Samples | Caller          | Location                                               |
| ----: | ------: | --------------- | ------------------------------------------------------ |
| 72.0% |     121 | `format_str`    | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| 28.0% |      47 | `assert_stable` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `format_str` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller                 | Location                                               |
| -----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |     122 | `format_file_contents` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `check_stability_and_equivalence` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Caller                 | Location                                               |
| -----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |      69 | `format_file_contents` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % | Samples | Caller             | Location                                               |
| -----: | ------: | ------------------ | ------------------------------------------------------ |
| 100.0% |      64 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| 100.0% |      64 | `visit_default`    | `/venv/lib/python3.11/site-packages/black/nodes.py`    |
|  96.9% |      62 | `visit_funcdef`    | `/venv/lib/python3.11/site-packages/black/linegen.py`  |
|  96.9% |      62 | `visit_stmt`       | `/venv/lib/python3.11/site-packages/black/linegen.py`  |
|   3.1% |       2 | `visit_decorators` | `/venv/lib/python3.11/site-packages/black/linegen.py`  |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Caller              | Location                                              |
| -----: | ------: | ------------------- | ----------------------------------------------------- |
| 100.0% |      64 | `visit`             | `/venv/lib/python3.11/site-packages/black/nodes.py`   |
|  95.3% |      61 | `visit_suite`       | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  71.9% |      46 | `visit_simple_stmt` | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  35.9% |      23 | `visit_power`       | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|   3.1% |       2 | `visit_NUMBER`      | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % | Samples | Caller          | Location                                              |
| -----: | ------: | --------------- | ----------------------------------------------------- |
| 100.0% |      64 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|      % | Samples | Caller             | Location                                               |
| -----: | ------: | ------------------ | ------------------------------------------------------ |
| 100.0% |      63 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `parse_string` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|      % | Samples | Caller          | Location                                              |
| -----: | ------: | --------------- | ----------------------------------------------------- |
| 100.0% |      63 | `lib2to3_parse` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|      % | Samples | Caller         | Location                                                      |
| -----: | ------: | -------------- | ------------------------------------------------------------- |
| 100.0% |      63 | `parse_string` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Caller  | Location                                            |
| -----: | ------: | ------- | --------------------------------------------------- |
| 100.0% |      62 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

|      % | Samples | Caller                  | Location                                              |
| -----: | ------: | ----------------------- | ----------------------------------------------------- |
| 100.0% |      17 | `_parse_single_version` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller        | Location                                 |
| -----: | ------: | ------------- | ---------------------------------------- |
| 100.0% |       4 | `exec_module` | `<frozen importlib._bootstrap_external>` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller                | Location                                               |
| -----: | ------: | --------------------- | ------------------------------------------------------ |
| 100.0% |       4 | `<module>`            | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| 100.0% |       4 | `_get_module_details` | `<frozen runpy>`                                       |
|  50.0% |       2 | `<module>`            | `/venv/lib/python3.11/site-packages/black/cache.py`    |
|  50.0% |       2 | `<module>`            | `/venv/lib/python3.11/site-packages/click/__init__.py` |
|  50.0% |       2 | `<module>`            | `/venv/lib/python3.11/site-packages/click/core.py`     |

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

##### `get_code` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller        | Location                                 |
| -----: | ------: | ------------- | ---------------------------------------- |
| 100.0% |       3 | `exec_module` | `<frozen importlib._bootstrap_external>` |

##### `__init__` (`<string>`)

|     % | Samples | Caller              | Location                                            |
| ----: | ------: | ------------------- | --------------------------------------------------- |
| 66.7% |       2 | `maybe_empty_lines` | `/venv/lib/python3.11/site-packages/black/lines.py` |
| 33.3% |       1 | `all_lines`         | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `<module>` (`/usr/lib/python3.11/tempfile.py`)

|      % | Samples | Caller                      | Location                        |
| -----: | ------: | --------------------------- | ------------------------------- |
| 100.0% |       2 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller     | Location                                 |
| -----: | ------: | ---------- | ---------------------------------------- |
| 100.0% |       2 | `get_code` | `<frozen importlib._bootstrap_external>` |

##### `SpooledTemporaryFile` (`/usr/lib/python3.11/tempfile.py`)

|      % | Samples | Caller     | Location                          |
| -----: | ------: | ---------- | --------------------------------- |
| 100.0% |       1 | `<module>` | `/usr/lib/python3.11/tempfile.py` |

##### `get_data` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller     | Location                                 |
| -----: | ------: | ---------- | ---------------------------------------- |
| 100.0% |       1 | `get_code` | `<frozen importlib._bootstrap_external>` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_run_module_as_main` (`<frozen runpy>`)

|     % | Samples | Callee                | Location         |
| ----: | ------: | --------------------- | ---------------- |
| 97.9% |     191 | `_run_code`           | `<frozen runpy>` |
|  2.1% |       4 | `_get_module_details` | `<frozen runpy>` |

##### `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`)

|      % | Samples | Callee         | Location                                               |
| -----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% |     191 | `patched_main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Callee | Location                                           |
| -----: | ------: | ------ | -------------------------------------------------- |
| 100.0% |     191 | `main` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `_run_code` (`<frozen runpy>`)

|      % | Samples | Callee     | Location                                               |
| -----: | ------: | ---------- | ------------------------------------------------------ |
| 100.0% |     191 | `<module>` | `/venv/lib/python3.11/site-packages/black/__main__.py` |

##### `format_file_contents` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|     % | Samples | Callee                            | Location                                               |
| ----: | ------: | --------------------------------- | ------------------------------------------------------ |
| 63.9% |     122 | `format_str`                      | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| 36.1% |      69 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `format_file_in_place` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Callee                 | Location                                               |
| -----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |     191 | `format_file_contents` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Callee     | Location                                                 |
| -----: | ------: | ---------- | -------------------------------------------------------- |
| 100.0% |     191 | `invoke`   | `/venv/lib/python3.11/site-packages/click/core.py`       |
| 100.0% |     191 | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py` |

##### `main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Callee         | Location                                               |
| -----: | ------: | -------------- | ------------------------------------------------------ |
| 100.0% |     191 | `reformat_one` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Callee   | Location                                           |
| -----: | ------: | -------- | -------------------------------------------------- |
| 100.0% |     191 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`)

|      % | Samples | Callee | Location                                               |
| -----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% |     191 | `main` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Callee     | Location                                           |
| -----: | ------: | ---------- | -------------------------------------------------- |
| 100.0% |     191 | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `reformat_one` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|      % | Samples | Callee                 | Location                                               |
| -----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |     191 | `format_file_in_place` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|     % | Samples | Callee                   | Location                                               |
| ----: | ------: | ------------------------ | ------------------------------------------------------ |
| 38.1% |      64 | `visit`                  | `/venv/lib/python3.11/site-packages/black/nodes.py`    |
| 37.5% |      63 | `lib2to3_parse`          | `/venv/lib/python3.11/site-packages/black/parsing.py`  |
| 11.3% |      19 | `transform_line`         | `/venv/lib/python3.11/site-packages/black/linegen.py`  |
|  4.2% |       7 | `detect_target_versions` | `/venv/lib/python3.11/site-packages/black/__init__.py` |
|  4.2% |       7 | `maybe_empty_lines`      | `/venv/lib/python3.11/site-packages/black/lines.py`    |

##### `format_str` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|     % | Samples | Callee             | Location                                               |
| ----: | ------: | ------------------ | ------------------------------------------------------ |
| 99.2% |     121 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `check_stability_and_equivalence` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|     % | Samples | Callee              | Location                                               |
| ----: | ------: | ------------------- | ------------------------------------------------------ |
| 68.1% |      47 | `assert_stable`     | `/venv/lib/python3.11/site-packages/black/__init__.py` |
| 31.9% |      22 | `assert_equivalent` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % | Samples | Callee              | Location                                              |
| -----: | ------: | ------------------- | ----------------------------------------------------- |
| 100.0% |      64 | `visit_default`     | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  96.9% |      62 | `visit_funcdef`     | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  96.9% |      62 | `visit_stmt`        | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  95.3% |      61 | `visit_suite`       | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  73.4% |      47 | `visit_simple_stmt` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Callee              | Location                                               |
| -----: | ------: | ------------------- | ------------------------------------------------------ |
| 100.0% |      64 | `visit_default`     | `/venv/lib/python3.11/site-packages/black/nodes.py`    |
|  50.0% |      32 | `append`            | `/venv/lib/python3.11/site-packages/black/lines.py`    |
|   7.8% |       5 | `generate_comments` | `/venv/lib/python3.11/site-packages/black/comments.py` |
|   1.6% |       1 | `any_open_brackets` | `/venv/lib/python3.11/site-packages/black/brackets.py` |
|   1.6% |       1 | `line`              | `/venv/lib/python3.11/site-packages/black/linegen.py`  |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|      % | Samples | Callee  | Location                                            |
| -----: | ------: | ------- | --------------------------------------------------- |
| 100.0% |      64 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|      % | Samples | Callee         | Location                                                      |
| -----: | ------: | -------------- | ------------------------------------------------------------- |
| 100.0% |      63 | `parse_string` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `parse_string` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|      % | Samples | Callee         | Location                                                      |
| -----: | ------: | -------------- | ------------------------------------------------------------- |
| 100.0% |      63 | `parse_tokens` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

|     % | Samples | Callee     | Location                                                      |
| ----: | ------: | ---------- | ------------------------------------------------------------- |
| 71.4% |      45 | `addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`  |
| 25.4% |      16 | `__next__` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|      % | Samples | Callee  | Location                                            |
| -----: | ------: | ------- | --------------------------------------------------- |
| 100.0% |      62 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee     | Location                                               |
| -----: | ------: | ---------- | ------------------------------------------------------ |
| 100.0% |       4 | `<module>` | `/venv/lib/python3.11/site-packages/black/__init__.py` |
|  50.0% |       2 | `<module>` | `/usr/lib/python3.11/tempfile.py`                      |
|  50.0% |       2 | `<module>` | `/venv/lib/python3.11/site-packages/black/cache.py`    |
|  50.0% |       2 | `<module>` | `/venv/lib/python3.11/site-packages/click/__init__.py` |
|  50.0% |       2 | `<module>` | `/venv/lib/python3.11/site-packages/click/core.py`     |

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
|  75.0% |       3 | `get_code`                  | `<frozen importlib._bootstrap_external>` |

##### `get_code` (`<frozen importlib._bootstrap_external>`)

|     % | Samples | Callee              | Location                                 |
| ----: | ------: | ------------------- | ---------------------------------------- |
| 66.7% |       2 | `_compile_bytecode` | `<frozen importlib._bootstrap_external>` |
| 33.3% |       1 | `get_data`          | `<frozen importlib._bootstrap_external>` |

##### `<module>` (`/usr/lib/python3.11/tempfile.py`)

|     % | Samples | Callee                 | Location                          |
| ----: | ------: | ---------------------- | --------------------------------- |
| 50.0% |       1 | `SpooledTemporaryFile` | `/usr/lib/python3.11/tempfile.py` |
| 50.0% |       1 | `_find_and_load`       | `<frozen importlib._bootstrap>`   |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `_run_module_as_main` (`<frozen runpy>`)

|    % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ---: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 8.3% |      17 | `parse` (`/usr/lib/python3.11/ast.py`) ← `_parse_single_version` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `parse_ast` ← `assert_equivalent` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 6.3% |      13 | `push` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 3.9% |       8 | `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 3.9% |       8 | `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 3.9% |       8 | `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`) ← `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_tokens` ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 2.9% |       6 | `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`) ← `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_tokens` ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 1.9% |       4 | `__str__` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `line_to_string` ← `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 1.9% |       4 | `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `detect_target_versions` ← `_format_str_once` ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 1.9% |       4 | `hug_power_op` (`/venv/lib/python3.11/site-packages/black/trans.py`) ← `_hugging_power_ops_line_to_string` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `transform_line` ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 1.5% |       3 | `__init__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `convert` ← `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 1.5% |       3 | `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`) ← `mark` ← `append` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 1.5% |       3 | `run_transformer` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `transform_line` ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 1.0% |       2 | `__init__` (`<string>`) ← `maybe_empty_lines` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 1.0% |       2 | `__init__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `convert` ← `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 1.0% |       2 | `__str__` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 1.0% |       2 | `__str__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `__str__` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `line_to_string` ← `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 1.0% |       2 | `_compile_bytecode` (`<frozen importlib._bootstrap_external>`) ← `get_code` ← `exec_module` ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `<module>` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `<module>` (`/venv/lib/python3.11/site-packages/click/__init__.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `<module>` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `_get_module_details` (`<frozen runpy>`) ← `_get_module_details`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 1.0% |       2 | `changed` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `changed` ← `prefix` ← `normalize_trailing_prefix` (`/venv/lib/python3.11/site-packages/black/comments.py`) ← `generate_comments` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`) |
| 1.0% |       2 | `convert` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 1.0% |       2 | `convert` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `shift` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
