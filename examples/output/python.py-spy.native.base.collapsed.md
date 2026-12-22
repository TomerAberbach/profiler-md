# Sampling profile

Collected 503 samples.

| Category         |     % | Samples |
| ---------------- | ----: | ------: |
| Third-party      | 87.9% |     442 |
| Standard library |  8.0% |      40 |
| Native           |  3.6% |      18 |
| Ours             |  0.6% |       3 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── 501 samples (99.6%, self 1.0%) 0x7f647db8924a at /usr/lib/x86_64-linux-gnu/libc.so.6
    ├── 493 samples (98.0%) _run_module_as_main at <frozen runpy>
    │   ├── … 472 samples (93.8%) CPyDef_black___format_file_contents at /venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so
    │   │   ├── 367 samples (73.0%) CPyDef_black___format_str
    │   │   │   └── 367 samples (73.0%) CPyDef_black____format_str_once
    │   │   │       ├── 151 samples (30.0%, self 5.4%, self 6.4% globally) CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__
    │   │   │       │   ├── … 46 samples (9.1%, self 1.0%, self 1.8% globally) CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__ at /venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so
    │   │   │       │   │   ├── 12 samples (2.4%, self 1.6%, self 2.8% globally) CPyDef_comments___generate_comments_gen_____mypyc_generator_helper__
    │   │   │       │   │   │   └── 4 samples (0.8%) CPyDef_comments___normalize_trailing_prefix …
    │   │   │       │   │   └── 29 samples (5.8%) 3 more callees, led by (4.4%) CPyDef_lines___Line___append
    │   │   │       │   ├── … 5 samples (1.0%) CPyDef_linegen___visit_simple_stmt_LineGenerator_gen_____mypyc_generator_helper__ at /venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so
    │   │   │       │   │   └── 3 samples (0.6%, self 1.4% globally) CPyDef_linegen___line_LineGenerator_gen_____mypyc_generator_helper__
    │   │   │       │   └── 73 samples (14.5%) 17 more callees, led by (3.0%) CPyDef_linegen___visit_STRING_LineGenerator_gen_____mypyc_generator_helper__ at /venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so
    │   │   │       ├── … 120 samples (23.9%, self 3.0%, self 3.6% globally) CPyDef_driver___Driver___parse_tokens at /venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so
    │   │   │       │   ├── 73 samples (14.5%) CPyDef_parse___Parser___addtoken
    │   │   │       │   │   └── 70 samples (13.9%, self 3.2%, self 4.0% globally) CPyDef_parse___Parser____addtoken
    │   │   │       │   │       ├── 26 samples (5.2%, self 3.0%) CPyDef_parse___Parser___push
    │   │   │       │   │       │   └── 11 samples (2.2%) 6 more callees, led by (0.8%) pytree___Node_clear
    │   │   │       │   │       ├── 16 samples (3.2%, self 2.6%) CPyDef_parse___Parser___pop
    │   │   │       │   │       │   └── 3 samples (0.6%) CPyDef_pytree___convert …
    │   │   │       │   │       └── 12 samples (2.4%) 3 more callees, led by (2.0%) CPyDef_parse___Parser___shift
    │   │   │       │   └── 30 samples (6.0%) CPyDef_driver___TokenProxy_____next__
    │   │   │       │       └── 30 samples (6.0%, self 4.4%, self 5.4% globally) CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__
    │   │   │       │           └── 8 samples (1.6%) 7 more callees, led by (0.4%) 0x7f647d090820
    │   │   │       ├── 50 samples (9.9%, self 1.4%) CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__
    │   │   │       │   ├── … 20 samples (4.0%) CPyDef_linegen___run_transformer at /venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so
    │   │   │       │   │   ├── 12 samples (2.4%, self 4.0% globally) CPy_AddTraceback
    │   │   │       │   │   └── 7 samples (1.4%) 4 more callees, led by (0.6%) CPyDef_linegen____rhs_transform_line_gen_____mypyc_generator_helper__
    │   │   │       │   └── 23 samples (4.6%) 8 more callees, led by (1.8%) CPyDef_linegen____hugging_power_ops_line_to_string
    │   │   │       ├── 6 samples (1.2%, self 1.0%, self 1.6% globally) CPyDef_lines___Line_____str__
    │   │   │       └── 38 samples (7.6%) 5 more callees, led by (2.6%) CPyDef_lines___EmptyLineTracker___maybe_empty_lines
    │   │   └── 105 samples (20.9%) CPyDef_black___check_stability_and_equivalence
    │   │       ├── 73 samples (14.5%) CPyDef_black___assert_stable
    │   │       │   └── 73 samples (14.5%) CPyDef_black____format_str_once
    │   │       │       └── 73 samples (14.5%) 6 more callees, led by (6.8%) CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__
    │   │       └── 32 samples (6.4%) CPyDef_black___assert_equivalent
    │   │           ├── … 17 samples (3.4%, self 3.2%) parse at /usr/lib/python3.11/ast.py
    │   │           └── 14 samples (2.8%) 2 more callees, led by (2.6%) CPyDef_parsing____stringify_ast_gen_____mypyc_generator_helper__
    │   └── 21 samples (4.2%) _get_module_details …
    └── 1 sample (0.2%) pytree___Leaf_traverse at /venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|    % | Samples | Function                                                                        | Location                                                                                         |
| ---: | ------: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 6.4% |      32 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__`                 | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 5.4% |      27 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__`            | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 4.0% |      20 | `CPyDef_parse___Parser____addtoken`                                             | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 4.0% |      20 | `CPy_AddTraceback`                                                              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 3.6% |      18 | `CPyDef_driver___Driver___parse_tokens`                                         | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 3.4% |      17 | `CPyDef_parse___Parser___push`                                                  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 3.2% |      16 | `parse`                                                                         | `/usr/lib/python3.11/ast.py`                                                                     |
| 3.0% |      15 | `CPyDef_parse___Parser___pop`                                                   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 2.8% |      14 | `CPyDef_comments___generate_comments_gen_____mypyc_generator_helper__`          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.8% |       9 | `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.6% |       8 | `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__`              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.6% |       8 | `CPyDef_lines___Line_____str__`                                                 | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.6% |       8 | `CPyDef_strings___sub_twice`                                                    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.4% |       7 | `CPyDef_black___get_features_used`                                              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.4% |       7 | `CPyDef_linegen___line_LineGenerator_gen_____mypyc_generator_helper__`          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.4% |       7 | `CPyDef_nodes___whitespace`                                                     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.4% |       7 | `CPyDef_parsing____stringify_ast_gen_____mypyc_generator_helper__`              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.0% |       5 | `0x7f647db8924a`                                                                | `/usr/lib/x86_64-linux-gnu/libc.so.6`                                                            |
| 1.0% |       5 | `CPyDef_lines___Line___contains_implicit_multiline_string_with_comments`        | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.0% |       5 | `CPyDef_nodes___make_simple_prefix`                                             | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Third-party

|    % | Samples | Function                                                                        | Location                                                                                         |
| ---: | ------: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 6.4% |      32 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__`                 | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 5.4% |      27 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__`            | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 4.0% |      20 | `CPyDef_parse___Parser____addtoken`                                             | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 4.0% |      20 | `CPy_AddTraceback`                                                              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 3.6% |      18 | `CPyDef_driver___Driver___parse_tokens`                                         | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 3.4% |      17 | `CPyDef_parse___Parser___push`                                                  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 3.0% |      15 | `CPyDef_parse___Parser___pop`                                                   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 2.8% |      14 | `CPyDef_comments___generate_comments_gen_____mypyc_generator_helper__`          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.8% |       9 | `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.6% |       8 | `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__`              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.6% |       8 | `CPyDef_lines___Line_____str__`                                                 | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.6% |       8 | `CPyDef_strings___sub_twice`                                                    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.4% |       7 | `CPyDef_black___get_features_used`                                              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.4% |       7 | `CPyDef_linegen___line_LineGenerator_gen_____mypyc_generator_helper__`          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.4% |       7 | `CPyDef_nodes___whitespace`                                                     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.4% |       7 | `CPyDef_parsing____stringify_ast_gen_____mypyc_generator_helper__`              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.0% |       5 | `CPyDef_lines___Line___contains_implicit_multiline_string_with_comments`        | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.0% |       5 | `CPyDef_nodes___make_simple_prefix`                                             | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.0% |       5 | `CPyDef_parse___Parser___shift`                                                 | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.0% |       5 | `CPyStr_Build`                                                                  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### Standard library

|    % | Samples | Function                    | Location                                      |
| ---: | ------: | --------------------------- | --------------------------------------------- |
| 3.2% |      16 | `parse`                     | `/usr/lib/python3.11/ast.py`                  |
| 0.6% |       3 | `__hash__`                  | `/usr/lib/python3.11/enum.py`                 |
| 0.6% |       3 | `_parse`                    | `/usr/lib/python3.11/re/_parser.py`           |
| 0.4% |       2 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`               |
| 0.4% |       2 | `_compile`                  | `/usr/lib/python3.11/re/_compiler.py`         |
| 0.4% |       2 | `_compile_bytecode`         | `<frozen importlib._bootstrap_external>`      |
| 0.4% |       2 | `debug`                     | `/usr/lib/python3.11/logging/__init__.py`     |
| 0.4% |       2 | `split`                     | `/usr/lib/python3.11/re/__init__.py`          |
| 0.2% |       1 | `<module>`                  | `/usr/lib/python3.11/base64.py`               |
| 0.2% |       1 | `__prepare__`               | `/usr/lib/python3.11/enum.py`                 |
| 0.2% |       1 | `_bytes_to_codes`           | `/usr/lib/python3.11/re/_compiler.py`         |
| 0.2% |       1 | `_get_module_lock`          | `<frozen importlib._bootstrap>`               |
| 0.2% |       1 | `find_spec`                 | `<frozen importlib._bootstrap_external>`      |
| 0.2% |       1 | `get_data`                  | `<frozen importlib._bootstrap_external>`      |
| 0.2% |       1 | `namedtuple`                | `/usr/lib/python3.11/collections/__init__.py` |
| 0.2% |       1 | `update_wrapper`            | `/usr/lib/python3.11/functools.py`            |

##### Native

|    % | Samples | Function         | Location                              |
| ---: | ------: | ---------------- | ------------------------------------- |
| 1.0% |       5 | `0x7f647db8924a` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
| 0.4% |       2 | `0x7f647dcb5480` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
| 0.2% |       1 | `0x7f647dbf82cf` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
| 0.2% |       1 | `0x7f647dbf9668` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
| 0.2% |       1 | `0x7f647dcb4600` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
| 0.2% |       1 | `0x7f647dcb4aa1` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
| 0.2% |       1 | `0x7f647dcb4ad2` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
| 0.2% |       1 | `0x7f647dcb4c53` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
| 0.2% |       1 | `0x7f647dcb8230` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
| 0.2% |       1 | `__libc_malloc`  | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
| 0.2% |       1 | `malloc`         | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
| 0.2% |       1 | `realloc`        | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
| 0.2% |       1 | `tcgetattr`      | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

#### Lines

Lines with the largest contribution to each function's self samples.

##### `parse` (`/usr/lib/python3.11/ast.py`)

|      % | Samples | Location                        |
| -----: | ------: | ------------------------------- |
| 100.0% |      16 | `/usr/lib/python3.11/ast.py:50` |

##### `__hash__` (`/usr/lib/python3.11/enum.py`)

|      % | Samples | Location                           |
| -----: | ------: | ---------------------------------- |
| 100.0% |       3 | `/usr/lib/python3.11/enum.py:1229` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py`)

|     % | Samples | Location                                |
| ----: | ------: | --------------------------------------- |
| 33.3% |       1 | `/usr/lib/python3.11/re/_parser.py:512` |
| 33.3% |       1 | `/usr/lib/python3.11/re/_parser.py:525` |
| 33.3% |       1 | `/usr/lib/python3.11/re/_parser.py:885` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|      % | Samples | Location                            |
| -----: | ------: | ----------------------------------- |
| 100.0% |       2 | `<frozen importlib._bootstrap>:241` |

##### `_compile` (`/usr/lib/python3.11/re/_compiler.py`)

|     % | Samples | Location                                  |
| ----: | ------: | ----------------------------------------- |
| 50.0% |       1 | `/usr/lib/python3.11/re/_compiler.py:57`  |
| 50.0% |       1 | `/usr/lib/python3.11/re/_compiler.py:103` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Location                                     |
| -----: | ------: | -------------------------------------------- |
| 100.0% |       2 | `<frozen importlib._bootstrap_external>:729` |

##### `debug` (`/usr/lib/python3.11/logging/__init__.py`)

|      % | Samples | Location                                       |
| -----: | ------: | ---------------------------------------------- |
| 100.0% |       2 | `/usr/lib/python3.11/logging/__init__.py:1476` |

##### `split` (`/usr/lib/python3.11/re/__init__.py`)

|      % | Samples | Location                                 |
| -----: | ------: | ---------------------------------------- |
| 100.0% |       2 | `/usr/lib/python3.11/re/__init__.py:206` |

##### `<module>` (`/usr/lib/python3.11/base64.py`)

|      % | Samples | Location                            |
| -----: | ------: | ----------------------------------- |
| 100.0% |       1 | `/usr/lib/python3.11/base64.py:265` |

##### `__prepare__` (`/usr/lib/python3.11/enum.py`)

|      % | Samples | Location                          |
| -----: | ------: | --------------------------------- |
| 100.0% |       1 | `/usr/lib/python3.11/enum.py:473` |

##### `_bytes_to_codes` (`/usr/lib/python3.11/re/_compiler.py`)

|      % | Samples | Location                                  |
| -----: | ------: | ----------------------------------------- |
| 100.0% |       1 | `/usr/lib/python3.11/re/_compiler.py:389` |

##### `_get_module_lock` (`<frozen importlib._bootstrap>`)

|      % | Samples | Location                            |
| -----: | ------: | ----------------------------------- |
| 100.0% |       1 | `<frozen importlib._bootstrap>:196` |

##### `find_spec` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Location                                      |
| -----: | ------: | --------------------------------------------- |
| 100.0% |       1 | `<frozen importlib._bootstrap_external>:1643` |

##### `get_data` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Location                                      |
| -----: | ------: | --------------------------------------------- |
| 100.0% |       1 | `<frozen importlib._bootstrap_external>:1130` |

##### `namedtuple` (`/usr/lib/python3.11/collections/__init__.py`)

|      % | Samples | Location                                          |
| -----: | ------: | ------------------------------------------------- |
| 100.0% |       1 | `/usr/lib/python3.11/collections/__init__.py:434` |

##### `update_wrapper` (`/usr/lib/python3.11/functools.py`)

|      % | Samples | Location                              |
| -----: | ------: | ------------------------------------- |
| 100.0% |       1 | `/usr/lib/python3.11/functools.py:56` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|     % | Samples | Caller                                                                          | Location                                                                                         |
| ----: | ------: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 71.9% |      23 | `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__`         | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 15.6% |       5 | `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__`    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 12.5% |       4 | `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                                  | Location                                                                                         |
| -----: | ------: | --------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |      27 | `CPyDef_driver___TokenProxy_____next__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_parse___Parser____addtoken` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                             | Location                                                                                         |
| -----: | ------: | ---------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |      20 | `CPyDef_parse___Parser___addtoken` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPy_AddTraceback` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|     % | Samples | Caller                                                               | Location                                                                                         |
| ----: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 60.0% |      12 | `CPyDef_linegen___run_transformer`                                   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 10.0% |       2 | `CPyDef_linegen____hugging_power_ops_line_to_string`                 | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 10.0% |       2 | `CPyDef_lines___Line___is_def`                                       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 10.0% |       2 | `CPyDef_trans___hug_power_op_gen_____mypyc_generator_helper__`       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  5.0% |       1 | `CPyDef_linegen___right_hand_split_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_driver___Driver___parse_tokens` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                                  | Location                                                                                         |
| -----: | ------: | --------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |      18 | `CPyDef_driver___Driver___parse_string` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_parse___Parser___push` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                              | Location                                                                                         |
| -----: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |      17 | `CPyDef_parse___Parser____addtoken` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

|      % | Samples | Caller                                   | Location                                                                                         |
| -----: | ------: | ---------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |      16 | `CPyDef_parsing____parse_single_version` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_parse___Parser___pop` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                              | Location                                                                                         |
| -----: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |      15 | `CPyDef_parse___Parser____addtoken` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_comments___generate_comments_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                                                                          | Location                                                                                         |
| -----: | ------: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |      14 | `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|     % | Samples | Caller                                                                         | Location                                                                                         |
| ----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| 77.8% |       7 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__`                | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 11.1% |       1 | `CPyDef_linegen___visit_NUMBER_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 11.1% |       1 | `CPyDef_linegen___visit_power_LineGenerator_gen_____mypyc_generator_helper__`  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|     % | Samples | Caller                             | Location                                                                                         |
| ----: | ------: | ---------------------------------- | ------------------------------------------------------------------------------------------------ |
| 87.5% |       7 | `CPyDef_black____format_str_once`  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 12.5% |       1 | `CPyDef_linegen___run_transformer` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_lines___Line_____str__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|     % | Samples | Caller                            | Location                                                                                         |
| ----: | ------: | --------------------------------- | ------------------------------------------------------------------------------------------------ |
| 75.0% |       6 | `CPyDef_black____format_str_once` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 25.0% |       2 | `CPyDef_lines___line_to_string`   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_strings___sub_twice` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                                     | Location                                                                                         |
| -----: | ------: | ------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| 100.0% |       8 | `CPyDef_strings___normalize_string_quotes` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_black___get_features_used` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                                  | Location                                                                                         |
| -----: | ------: | --------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       7 | `CPyDef_black___detect_target_versions` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_linegen___line_LineGenerator_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|     % | Samples | Caller                                                                              | Location                                                                                         |
| ----: | ------: | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 28.6% |       2 | `CPyDef_linegen___visit_INDENT_LineGenerator_gen_____mypyc_generator_helper__`      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 28.6% |       2 | `CPyDef_linegen___visit_simple_stmt_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 14.3% |       1 | `CPyDef_linegen___visit_DEDENT_LineGenerator_gen_____mypyc_generator_helper__`      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 14.3% |       1 | `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__`     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 14.3% |       1 | `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__`        | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_nodes___whitespace` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                         | Location                                                                                         |
| -----: | ------: | ------------------------------ | ------------------------------------------------------------------------------------------------ |
| 100.0% |       7 | `CPyDef_lines___Line___append` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_parsing____stringify_ast_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                                                                             | Location                                                                                         |
| -----: | ------: | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       7 | `CPyDef_parsing____stringify_ast_with_new_parent_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_lines___Line___contains_implicit_multiline_string_with_comments` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                                                             | Location                                                                                         |
| -----: | ------: | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| 100.0% |       5 | `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_nodes___make_simple_prefix` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                                        | Location                                                                                         |
| -----: | ------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       5 | `CPyDef_comments___normalize_trailing_prefix` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_parse___Parser___shift` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                              | Location                                                                                         |
| -----: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       5 | `CPyDef_parse___Parser____addtoken` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyStr_Build` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                                                          | Location                                                                                         |
| -----: | ------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       5 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `__hash__` (`/usr/lib/python3.11/enum.py`)

|      % | Samples | Caller                              | Location                                                                                         |
| -----: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       3 | `CPyDef_mode___Mode_____contains__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py`)

|      % | Samples | Caller       | Location                            |
| -----: | ------: | ------------ | ----------------------------------- |
| 100.0% |       3 | `_parse_sub` | `/usr/lib/python3.11/re/_parser.py` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|     % | Samples | Caller          | Location                                 |
| ----: | ------: | --------------- | ---------------------------------------- |
| 50.0% |       1 | `create_module` | `<frozen importlib._bootstrap>`          |
| 50.0% |       1 | `exec_module`   | `<frozen importlib._bootstrap_external>` |

##### `_compile` (`/usr/lib/python3.11/re/_compiler.py`)

|      % | Samples | Caller     | Location                              |
| -----: | ------: | ---------- | ------------------------------------- |
| 100.0% |       2 | `_compile` | `/usr/lib/python3.11/re/_compiler.py` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller     | Location                                 |
| -----: | ------: | ---------- | ---------------------------------------- |
| 100.0% |       2 | `get_code` | `<frozen importlib._bootstrap_external>` |

##### `debug` (`/usr/lib/python3.11/logging/__init__.py`)

|      % | Samples | Caller                                  | Location                                                                                         |
| -----: | ------: | --------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       2 | `CPyDef_driver___Driver___parse_tokens` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `split` (`/usr/lib/python3.11/re/__init__.py`)

|      % | Samples | Caller                            | Location                                                                                         |
| -----: | ------: | --------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       2 | `CPyDef_comments___list_comments` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `0x7f647dcb5480` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|     % | Samples | Caller                             | Location                                                                                         |
| ----: | ------: | ---------------------------------- | ------------------------------------------------------------------------------------------------ |
| 50.0% |       1 | `CPyDef_black___get_features_used` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 50.0% |       1 | `CPyDef_pytree___Leaf___leaves`    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `<module>` (`/usr/lib/python3.11/base64.py`)

|      % | Samples | Caller                      | Location                        |
| -----: | ------: | --------------------------- | ------------------------------- |
| 100.0% |       1 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `__prepare__` (`/usr/lib/python3.11/enum.py`)

|      % | Samples | Caller     | Location                                             |
| -----: | ------: | ---------- | ---------------------------------------------------- |
| 100.0% |       1 | `<module>` | `/venv/lib/python3.11/site-packages/click/_utils.py` |

##### `_bytes_to_codes` (`/usr/lib/python3.11/re/_compiler.py`)

|      % | Samples | Caller              | Location                              |
| -----: | ------: | ------------------- | ------------------------------------- |
| 100.0% |       1 | `_optimize_charset` | `/usr/lib/python3.11/re/_compiler.py` |

##### `_get_module_lock` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |       1 | `__enter__` | `<frozen importlib._bootstrap>` |

##### `find_spec` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller      | Location                                 |
| -----: | ------: | ----------- | ---------------------------------------- |
| 100.0% |       1 | `_get_spec` | `<frozen importlib._bootstrap_external>` |

##### `get_data` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller     | Location                                 |
| -----: | ------: | ---------- | ---------------------------------------- |
| 100.0% |       1 | `get_code` | `<frozen importlib._bootstrap_external>` |

##### `namedtuple` (`/usr/lib/python3.11/collections/__init__.py`)

|      % | Samples | Caller     | Location                           |
| -----: | ------: | ---------- | ---------------------------------- |
| 100.0% |       1 | `<module>` | `/usr/lib/python3.11/traceback.py` |

##### `update_wrapper` (`/usr/lib/python3.11/functools.py`)

|      % | Samples | Caller           | Location                            |
| -----: | ------: | ---------------- | ----------------------------------- |
| 100.0% |       1 | `contextmanager` | `/usr/lib/python3.11/contextlib.py` |

##### `0x7f647dbf82cf` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller | Location                              |
| -----: | ------: | ------ | ------------------------------------- |
| 100.0% |       1 | `free` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `0x7f647dbf9668` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller   | Location                              |
| -----: | ------: | -------- | ------------------------------------- |
| 100.0% |       1 | `malloc` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `0x7f647dcb4600` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                                        | Location                                                                                         |
| -----: | ------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `CPyDef_linegen___normalize_invisible_parens` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `0x7f647dcb4aa1` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                             | Location                                                                                         |
| -----: | ------: | ---------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `CPyDef_black___assert_equivalent` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `0x7f647dcb4ad2` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                                                          | Location                                                                                         |
| -----: | ------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `0x7f647dcb4c53` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller           | Location                              |
| -----: | ------: | ---------------- | ------------------------------------- |
| 100.0% |       1 | `0x7f647dbfa462` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `0x7f647dcb8230` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                                                          | Location                                                                                         |
| -----: | ------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `__libc_malloc` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                                     | Location                                                                                         |
| -----: | ------: | ------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `CPyDef_strings___normalize_string_prefix` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `malloc` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                                                               | Location                                                                                         |
| -----: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `realloc` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                         | Location                                                                                         |
| -----: | ------: | ------------------------------ | ------------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `CPyDef_parse___Parser___push` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `tcgetattr` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller   | Location                              |
| -----: | ------: | -------- | ------------------------------------- |
| 100.0% |       1 | `isatty` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function                                                                        | Location                                                                                         |
| ----: | ------: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 99.6% |     501 | `0x7f647db8924a`                                                                | `/usr/lib/x86_64-linux-gnu/libc.so.6`                                                            |
| 98.4% |     495 | `_run_module_as_main`                                                           | `<frozen runpy>`                                                                                 |
| 93.8% |     472 | `<module>`                                                                      | `/venv/lib/python3.11/site-packages/black/__main__.py`                                           |
| 93.8% |     472 | `CPyDef_black___format_file_contents`                                           | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 93.8% |     472 | `CPyDef_black___format_file_in_place`                                           | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 93.8% |     472 | `CPyDef_black___main`                                                           | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 93.8% |     472 | `CPyDef_black___patched_main`                                                   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 93.8% |     472 | `CPyDef_black___reformat_one`                                                   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 93.8% |     472 | `CPyPy_black___main`                                                            | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 93.8% |     472 | `CPyPy_black___patched_main`                                                    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 93.8% |     472 | `CPyPy_black___reformat_one`                                                    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 93.8% |     472 | `__call__`                                                                      | `/venv/lib/python3.11/site-packages/click/core.py`                                               |
| 93.8% |     472 | `_run_code`                                                                     | `<frozen runpy>`                                                                                 |
| 93.8% |     472 | `invoke`                                                                        | `/venv/lib/python3.11/site-packages/click/core.py`                                               |
| 93.8% |     472 | `main`                                                                          | `/venv/lib/python3.11/site-packages/click/core.py`                                               |
| 93.8% |     472 | `new_func`                                                                      | `/venv/lib/python3.11/site-packages/click/decorators.py`                                         |
| 87.5% |     440 | `CPyDef_black____format_str_once`                                               | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 73.0% |     367 | `CPyDef_black___format_str`                                                     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 36.8% |     185 | `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 36.8% |     185 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__`                 | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Third-party

|     % | Samples | Function                                                                        | Location                                                                                         |
| ----: | ------: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 93.8% |     472 | `<module>`                                                                      | `/venv/lib/python3.11/site-packages/black/__main__.py`                                           |
| 93.8% |     472 | `CPyDef_black___format_file_contents`                                           | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 93.8% |     472 | `CPyDef_black___format_file_in_place`                                           | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 93.8% |     472 | `CPyDef_black___main`                                                           | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 93.8% |     472 | `CPyDef_black___patched_main`                                                   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 93.8% |     472 | `CPyDef_black___reformat_one`                                                   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 93.8% |     472 | `CPyPy_black___main`                                                            | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 93.8% |     472 | `CPyPy_black___patched_main`                                                    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 93.8% |     472 | `CPyPy_black___reformat_one`                                                    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 93.8% |     472 | `__call__`                                                                      | `/venv/lib/python3.11/site-packages/click/core.py`                                               |
| 93.8% |     472 | `invoke`                                                                        | `/venv/lib/python3.11/site-packages/click/core.py`                                               |
| 93.8% |     472 | `main`                                                                          | `/venv/lib/python3.11/site-packages/click/core.py`                                               |
| 93.8% |     472 | `new_func`                                                                      | `/venv/lib/python3.11/site-packages/click/decorators.py`                                         |
| 87.5% |     440 | `CPyDef_black____format_str_once`                                               | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 73.0% |     367 | `CPyDef_black___format_str`                                                     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 36.8% |     185 | `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 36.8% |     185 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__`                 | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 36.8% |     185 | `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__`         | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 36.0% |     181 | `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__`    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 34.6% |     174 | `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### Standard library

|     % | Samples | Function                    | Location                                 |
| ----: | ------: | --------------------------- | ---------------------------------------- |
| 98.4% |     495 | `_run_module_as_main`       | `<frozen runpy>`                         |
| 93.8% |     472 | `_run_code`                 | `<frozen runpy>`                         |
|  4.6% |      23 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`          |
|  4.6% |      23 | `_find_and_load`            | `<frozen importlib._bootstrap>`          |
|  4.6% |      23 | `_find_and_load_unlocked`   | `<frozen importlib._bootstrap>`          |
|  4.6% |      23 | `_get_module_details`       | `<frozen runpy>`                         |
|  4.6% |      23 | `_load_unlocked`            | `<frozen importlib._bootstrap>`          |
|  4.6% |      23 | `create_module`             | `<frozen importlib._bootstrap_external>` |
|  4.6% |      23 | `module_from_spec`          | `<frozen importlib._bootstrap>`          |
|  3.4% |      17 | `parse`                     | `/usr/lib/python3.11/ast.py`             |
|  3.0% |      15 | `exec_module`               | `<frozen importlib._bootstrap_external>` |
|  1.6% |       8 | `_handle_fromlist`          | `<frozen importlib._bootstrap>`          |
|  1.2% |       6 | `_compile`                  | `/usr/lib/python3.11/re/__init__.py`     |
|  1.2% |       6 | `compile`                   | `/usr/lib/python3.11/re/__init__.py`     |
|  1.2% |       6 | `compile`                   | `/usr/lib/python3.11/re/_compiler.py`    |
|  1.0% |       5 | `get_code`                  | `<frozen importlib._bootstrap_external>` |
|  0.6% |       3 | `__hash__`                  | `/usr/lib/python3.11/enum.py`            |
|  0.6% |       3 | `_code`                     | `/usr/lib/python3.11/re/_compiler.py`    |
|  0.6% |       3 | `_compile`                  | `/usr/lib/python3.11/re/_compiler.py`    |
|  0.6% |       3 | `_parse`                    | `/usr/lib/python3.11/re/_parser.py`      |

##### Native

|     % | Samples | Function         | Location                              |
| ----: | ------: | ---------------- | ------------------------------------- |
| 99.6% |     501 | `0x7f647db8924a` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
|  0.4% |       2 | `0x7f647dcb5480` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
|  0.4% |       2 | `clock_gettime`  | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
|  0.4% |       2 | `malloc`         | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
|  0.4% |       2 | `realloc`        | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
|  0.2% |       1 | `0x3392d340`     | `<unknown>`                           |
|  0.2% |       1 | `0x7f647dbf82cf` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
|  0.2% |       1 | `0x7f647dbf9668` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
|  0.2% |       1 | `0x7f647dbfa462` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
|  0.2% |       1 | `0x7f647dcb4600` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
|  0.2% |       1 | `0x7f647dcb4aa1` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
|  0.2% |       1 | `0x7f647dcb4ad2` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
|  0.2% |       1 | `0x7f647dcb4c53` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
|  0.2% |       1 | `0x7f647dcb8230` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
|  0.2% |       1 | `__libc_malloc`  | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
|  0.2% |       1 | `free`           | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
|  0.2% |       1 | `isatty`         | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
|  0.2% |       1 | `tcgetattr`      | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_run_module_as_main` (`<frozen runpy>`)

|     % | Samples | Caller           | Location                              |
| ----: | ------: | ---------------- | ------------------------------------- |
| 99.6% |     493 | `0x7f647db8924a` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`)

|      % | Samples | Caller      | Location         |
| -----: | ------: | ----------- | ---------------- |
| 100.0% |     472 | `_run_code` | `<frozen runpy>` |

##### `CPyDef_black___format_file_contents` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                                | Location                                                                                         |
| -----: | ------: | ------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     472 | `CPyDef_black___format_file_in_place` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_black___format_file_in_place` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                        | Location                                                                                         |
| -----: | ------: | ----------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     472 | `CPyDef_black___reformat_one` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_black___main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller               | Location                                                                                         |
| -----: | ------: | -------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     472 | `CPyPy_black___main` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_black___patched_main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                       | Location                                                                                         |
| -----: | ------: | ---------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     472 | `CPyPy_black___patched_main` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_black___reformat_one` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                       | Location                                                                                         |
| -----: | ------: | ---------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     472 | `CPyPy_black___reformat_one` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyPy_black___main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller     | Location                                                 |
| -----: | ------: | ---------- | -------------------------------------------------------- |
| 100.0% |     472 | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py` |

##### `CPyPy_black___patched_main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller     | Location                                               |
| -----: | ------: | ---------- | ------------------------------------------------------ |
| 100.0% |     472 | `<module>` | `/venv/lib/python3.11/site-packages/black/__main__.py` |

##### `CPyPy_black___reformat_one` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                | Location                                                                                         |
| -----: | ------: | --------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     472 | `CPyDef_black___main` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Caller                        | Location                                                                                         |
| -----: | ------: | ----------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     472 | `CPyDef_black___patched_main` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `_run_code` (`<frozen runpy>`)

|      % | Samples | Caller                | Location         |
| -----: | ------: | --------------------- | ---------------- |
| 100.0% |     472 | `_run_module_as_main` | `<frozen runpy>` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Caller   | Location                                           |
| -----: | ------: | -------- | -------------------------------------------------- |
| 100.0% |     472 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py` |
| 100.0% |     472 | `main`   | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Caller     | Location                                           |
| -----: | ------: | ---------- | -------------------------------------------------- |
| 100.0% |     472 | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`)

|      % | Samples | Caller   | Location                                           |
| -----: | ------: | -------- | -------------------------------------------------- |
| 100.0% |     472 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `CPyDef_black____format_str_once` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|     % | Samples | Caller                         | Location                                                                                         |
| ----: | ------: | ------------------------------ | ------------------------------------------------------------------------------------------------ |
| 83.4% |     367 | `CPyDef_black___format_str`    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 16.6% |      73 | `CPyDef_black___assert_stable` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_black___format_str` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                                | Location                                                                                         |
| -----: | ------: | ------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     367 | `CPyDef_black___format_file_contents` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                                                                              | Location                                                                                         |
| -----: | ------: | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     185 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__`                     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  94.1% |     174 | `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__`       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  51.4% |      95 | `CPyDef_linegen___visit_simple_stmt_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  27.6% |      51 | `CPyDef_linegen___visit_power_LineGenerator_gen_____mypyc_generator_helper__`       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|   1.6% |       3 | `CPyDef_linegen___visit_DEDENT_LineGenerator_gen_____mypyc_generator_helper__`      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                                                                             | Location                                                                                         |
| -----: | ------: | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     185 | `CPyDef_black____format_str_once`                                                  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 100.0% |     185 | `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__`            | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  95.7% |     177 | `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__`       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  93.5% |     173 | `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__`    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|   1.1% |       2 | `CPyDef_linegen___visit_decorators_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                                                                          | Location                                                                                         |
| -----: | ------: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     185 | `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                                                          | Location                                                                                         |
| -----: | ------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     181 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                                                          | Location                                                                                         |
| -----: | ------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     174 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller                    | Location                                 |
| -----: | ------: | ------------------------- | ---------------------------------------- |
| 100.0% |      23 | `create_module`           | `<frozen importlib._bootstrap_external>` |
|  52.2% |      12 | `exec_module`             | `<frozen importlib._bootstrap_external>` |
|  34.8% |       8 | `_handle_fromlist`        | `<frozen importlib._bootstrap>`          |
|   8.7% |       2 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>`          |
|   4.3% |       1 | `create_module`           | `<frozen importlib._bootstrap>`          |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller                      | Location                                                                                         |
| -----: | ------: | --------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |      23 | `_get_module_details`       | `<frozen runpy>`                                                                                 |
|  65.2% |      15 | `CPyImport_ImportFromMany`  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  47.8% |      11 | `CPyImport_ImportMany`      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  47.8% |      11 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`                                                                  |
|  13.0% |       3 | `<module>`                  | `/venv/lib/python3.11/site-packages/black/files.py`                                              |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller           | Location                        |
| -----: | ------: | ---------------- | ------------------------------- |
| 100.0% |      23 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `_get_module_details` (`<frozen runpy>`)

|      % | Samples | Caller                | Location         |
| -----: | ------: | --------------------- | ---------------- |
| 100.0% |      23 | `_get_module_details` | `<frozen runpy>` |
| 100.0% |      23 | `_run_module_as_main` | `<frozen runpy>` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller                    | Location                        |
| -----: | ------: | ------------------------- | ------------------------------- |
| 100.0% |      23 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `create_module` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller             | Location                        |
| -----: | ------: | ------------------ | ------------------------------- |
| 100.0% |      23 | `module_from_spec` | `<frozen importlib._bootstrap>` |

##### `module_from_spec` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller           | Location                        |
| -----: | ------: | ---------------- | ------------------------------- |
| 100.0% |      23 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

|      % | Samples | Caller                                   | Location                                                                                         |
| -----: | ------: | ---------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |      17 | `CPyDef_parsing____parse_single_version` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `exec_module` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller           | Location                        |
| -----: | ------: | ---------------- | ------------------------------- |
| 100.0% |      15 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller                     | Location                                                                                         |
| -----: | ------: | -------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       8 | `CPyImport_ImportFromMany` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py`)

|      % | Samples | Caller    | Location                             |
| -----: | ------: | --------- | ------------------------------------ |
| 100.0% |       6 | `compile` | `/usr/lib/python3.11/re/__init__.py` |

##### `compile` (`/usr/lib/python3.11/re/__init__.py`)

|     % | Samples | Caller                            | Location                                                                                         |
| ----: | ------: | --------------------------------- | ------------------------------------------------------------------------------------------------ |
| 33.3% |       2 | `CPyDef_tokenize_____top_level__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 16.7% |       1 | `CPyDef_strings_____top_level__`  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 16.7% |       1 | `PercentStyle`                    | `/usr/lib/python3.11/logging/__init__.py`                                                        |
| 16.7% |       1 | `StrFormatStyle`                  | `/usr/lib/python3.11/logging/__init__.py`                                                        |
| 16.7% |       1 | `TextWrapper`                     | `/usr/lib/python3.11/textwrap.py`                                                                |

##### `compile` (`/usr/lib/python3.11/re/_compiler.py`)

|      % | Samples | Caller     | Location                             |
| -----: | ------: | ---------- | ------------------------------------ |
| 100.0% |       6 | `_compile` | `/usr/lib/python3.11/re/__init__.py` |

##### `get_code` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller        | Location                                 |
| -----: | ------: | ------------- | ---------------------------------------- |
| 100.0% |       5 | `exec_module` | `<frozen importlib._bootstrap_external>` |

##### `__hash__` (`/usr/lib/python3.11/enum.py`)

|      % | Samples | Caller                              | Location                                                                                         |
| -----: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       3 | `CPyDef_mode___Mode_____contains__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `_code` (`/usr/lib/python3.11/re/_compiler.py`)

|      % | Samples | Caller    | Location                              |
| -----: | ------: | --------- | ------------------------------------- |
| 100.0% |       3 | `compile` | `/usr/lib/python3.11/re/_compiler.py` |

##### `_compile` (`/usr/lib/python3.11/re/_compiler.py`)

|      % | Samples | Caller     | Location                              |
| -----: | ------: | ---------- | ------------------------------------- |
| 100.0% |       3 | `_code`    | `/usr/lib/python3.11/re/_compiler.py` |
|  66.7% |       2 | `_compile` | `/usr/lib/python3.11/re/_compiler.py` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py`)

|      % | Samples | Caller       | Location                            |
| -----: | ------: | ------------ | ----------------------------------- |
| 100.0% |       3 | `_parse_sub` | `/usr/lib/python3.11/re/_parser.py` |

##### `0x7f647dcb5480` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|     % | Samples | Caller                             | Location                                                                                         |
| ----: | ------: | ---------------------------------- | ------------------------------------------------------------------------------------------------ |
| 50.0% |       1 | `CPyDef_black___get_features_used` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 50.0% |       1 | `CPyDef_pytree___Leaf___leaves`    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `clock_gettime` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|     % | Samples | Caller       | Location                                 |
| ----: | ------: | ------------ | ---------------------------------------- |
| 50.0% |       1 | `0x3392d340` | `<unknown>`                              |
| 50.0% |       1 | `get_data`   | `<frozen importlib._bootstrap_external>` |

##### `malloc` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|     % | Samples | Caller                                                               | Location                                                                                         |
| ----: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 50.0% |       1 | `CPyDef_strings___normalize_string_prefix`                           | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 50.0% |       1 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `realloc` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                         | Location                                                                                         |
| -----: | ------: | ------------------------------ | ------------------------------------------------------------------------------------------------ |
| 100.0% |       2 | `CPyDef_parse___Parser___push` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `0x3392d340` (`<unknown>`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |       1 | `__enter__` | `<frozen importlib._bootstrap>` |

##### `0x7f647dbf82cf` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller | Location                              |
| -----: | ------: | ------ | ------------------------------------- |
| 100.0% |       1 | `free` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `0x7f647dbf9668` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller   | Location                              |
| -----: | ------: | -------- | ------------------------------------- |
| 100.0% |       1 | `malloc` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `0x7f647dbfa462` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller    | Location                              |
| -----: | ------: | --------- | ------------------------------------- |
| 100.0% |       1 | `realloc` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `0x7f647dcb4600` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                                        | Location                                                                                         |
| -----: | ------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `CPyDef_linegen___normalize_invisible_parens` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `0x7f647dcb4aa1` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                             | Location                                                                                         |
| -----: | ------: | ---------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `CPyDef_black___assert_equivalent` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `0x7f647dcb4ad2` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                                                          | Location                                                                                         |
| -----: | ------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `0x7f647dcb4c53` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller           | Location                              |
| -----: | ------: | ---------------- | ------------------------------------- |
| 100.0% |       1 | `0x7f647dbfa462` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `0x7f647dcb8230` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                                                          | Location                                                                                         |
| -----: | ------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `__libc_malloc` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                                     | Location                                                                                         |
| -----: | ------: | ------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `CPyDef_strings___normalize_string_prefix` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `free` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                                                               | Location                                                                                         |
| -----: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `isatty` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller     | Location                                 |
| -----: | ------: | ---------- | ---------------------------------------- |
| 100.0% |       1 | `get_data` | `<frozen importlib._bootstrap_external>` |

##### `tcgetattr` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller   | Location                              |
| -----: | ------: | -------- | ------------------------------------- |
| 100.0% |       1 | `isatty` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `0x7f647db8924a` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|     % | Samples | Callee                   | Location                                                                                         |
| ----: | ------: | ------------------------ | ------------------------------------------------------------------------------------------------ |
| 98.4% |     493 | `_run_module_as_main`    | `<frozen runpy>`                                                                                 |
|  0.2% |       1 | `pytree___Leaf_traverse` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  0.2% |       1 | `pytree___Node_clear`    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  0.2% |       1 | `pytree___Node_traverse` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `_run_module_as_main` (`<frozen runpy>`)

|     % | Samples | Callee                | Location         |
| ----: | ------: | --------------------- | ---------------- |
| 95.4% |     472 | `_run_code`           | `<frozen runpy>` |
|  4.6% |      23 | `_get_module_details` | `<frozen runpy>` |

##### `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`)

|      % | Samples | Callee                       | Location                                                                                         |
| -----: | ------: | ---------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     472 | `CPyPy_black___patched_main` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_black___format_file_contents` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|     % | Samples | Callee                                           | Location                                                                                         |
| ----: | ------: | ------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| 77.8% |     367 | `CPyDef_black___format_str`                      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 22.2% |     105 | `CPyDef_black___check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_black___format_file_in_place` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Callee                                | Location                                                                                         |
| -----: | ------: | ------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     472 | `CPyDef_black___format_file_contents` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_black___main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Callee                       | Location                                                                                         |
| -----: | ------: | ---------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     472 | `CPyPy_black___reformat_one` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_black___patched_main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Callee     | Location                                           |
| -----: | ------: | ---------- | -------------------------------------------------- |
| 100.0% |     472 | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `CPyDef_black___reformat_one` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Callee                                | Location                                                                                         |
| -----: | ------: | ------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     472 | `CPyDef_black___format_file_in_place` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyPy_black___main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Callee                | Location                                                                                         |
| -----: | ------: | --------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     472 | `CPyDef_black___main` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyPy_black___patched_main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Callee                        | Location                                                                                         |
| -----: | ------: | ----------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     472 | `CPyDef_black___patched_main` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyPy_black___reformat_one` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Callee                        | Location                                                                                         |
| -----: | ------: | ----------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     472 | `CPyDef_black___reformat_one` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Callee | Location                                           |
| -----: | ------: | ------ | -------------------------------------------------- |
| 100.0% |     472 | `main` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `_run_code` (`<frozen runpy>`)

|      % | Samples | Callee     | Location                                               |
| -----: | ------: | ---------- | ------------------------------------------------------ |
| 100.0% |     472 | `<module>` | `/venv/lib/python3.11/site-packages/black/__main__.py` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Callee     | Location                                                 |
| -----: | ------: | ---------- | -------------------------------------------------------- |
| 100.0% |     472 | `invoke`   | `/venv/lib/python3.11/site-packages/click/core.py`       |
| 100.0% |     472 | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Callee   | Location                                           |
| -----: | ------: | -------- | -------------------------------------------------- |
| 100.0% |     472 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`)

|      % | Samples | Callee               | Location                                                                                         |
| -----: | ------: | -------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     472 | `CPyPy_black___main` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_black____format_str_once` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|     % | Samples | Callee                                                             | Location                                                                                         |
| ----: | ------: | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| 42.0% |     185 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__`    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 32.3% |     142 | `CPyDef_parsing___lib2to3_parse`                                   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 13.6% |      60 | `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  3.2% |      14 | `CPyDef_black___detect_target_versions`                            | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  3.2% |      14 | `CPyDef_comments___convert_one_fmt_off_pair`                       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_black___format_str` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Callee                            | Location                                                                                         |
| -----: | ------: | --------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     367 | `CPyDef_black____format_str_once` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Callee                                                                  | Location                                                                                         |
| -----: | ------: | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     185 | `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  13.5% |      25 | `CPyDef_comments___generate_comments_gen_____mypyc_generator_helper__`  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  13.0% |      24 | `CPyDef_lines___Line___append`                                          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|   0.5% |       1 | `CPyDef_linegen___line_LineGenerator_gen_____mypyc_generator_helper__`  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|   0.5% |       1 | `CPyDef_nodes___Visitor___visit_default`                                | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Callee                                                                              | Location                                                                                         |
| -----: | ------: | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     185 | `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__`     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  97.8% |     181 | `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__`        | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  94.1% |     174 | `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__`     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  94.1% |     174 | `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__`       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  53.5% |      99 | `CPyDef_linegen___visit_simple_stmt_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Callee                                                          | Location                                                                                         |
| -----: | ------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     185 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|   6.5% |      12 | `nodes___visit_Visitor_gen_dealloc`                             | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|   1.1% |       2 | `CPyDef_nodes___Visitor___visit`                                | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|   0.5% |       1 | `CPyDef_nodes___visit_Visitor_gen_____next__`                   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|     % | Samples | Callee                                                                 | Location                                                                                         |
| ----: | ------: | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 97.8% |     177 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__`        | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  5.0% |       9 | `CPyDef_linegen___normalize_invisible_parens`                          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  1.1% |       2 | `CPyDef_linegen___line_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  1.1% |       2 | `nodes___visit_Visitor_gen_dealloc`                                    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  0.6% |       1 | `0x7f647d090b40`                                                       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|     % | Samples | Callee                                                          | Location                                                                                         |
| ----: | ------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 99.4% |     173 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  0.6% |       1 | `nodes___visit_Visitor_gen_dealloc`                             | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|     % | Samples | Callee                      | Location                                                                                         |
| ----: | ------: | --------------------------- | ------------------------------------------------------------------------------------------------ |
| 91.3% |      21 | `CPyInit_black`             | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 47.8% |      11 | `_find_and_load`            | `<frozen importlib._bootstrap>`                                                                  |
| 43.5% |      10 | `CPyInit_black___comments`  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 43.5% |      10 | `CPyInit_black___nodes`     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 30.4% |       7 | `CPyInit_blib2to3___pygram` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee                    | Location                        |
| -----: | ------: | ------------------------- | ------------------------------- |
| 100.0% |      23 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |
|   4.3% |       1 | `__enter__`               | `<frozen importlib._bootstrap>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee                      | Location                        |
| -----: | ------: | --------------------------- | ------------------------------- |
| 100.0% |      23 | `_load_unlocked`            | `<frozen importlib._bootstrap>` |
|   8.7% |       2 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |
|   8.7% |       2 | `_find_spec`                | `<frozen importlib._bootstrap>` |

##### `_get_module_details` (`<frozen runpy>`)

|      % | Samples | Callee                | Location                        |
| -----: | ------: | --------------------- | ------------------------------- |
| 100.0% |      23 | `_find_and_load`      | `<frozen importlib._bootstrap>` |
| 100.0% |      23 | `_get_module_details` | `<frozen runpy>`                |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee             | Location                                 |
| -----: | ------: | ------------------ | ---------------------------------------- |
| 100.0% |      23 | `module_from_spec` | `<frozen importlib._bootstrap>`          |
|  65.2% |      15 | `exec_module`      | `<frozen importlib._bootstrap_external>` |

##### `create_module` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Callee                      | Location                        |
| -----: | ------: | --------------------------- | ------------------------------- |
| 100.0% |      23 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `module_from_spec` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee          | Location                                 |
| -----: | ------: | --------------- | ---------------------------------------- |
| 100.0% |      23 | `create_module` | `<frozen importlib._bootstrap_external>` |
|   4.3% |       1 | `create_module` | `<frozen importlib._bootstrap>`          |

##### `parse` (`/usr/lib/python3.11/ast.py`)

|    % | Samples | Callee                | Location                                                                                         |
| ---: | ------: | --------------------- | ------------------------------------------------------------------------------------------------ |
| 5.9% |       1 | `pytree___Node_clear` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `exec_module` (`<frozen importlib._bootstrap_external>`)

|     % | Samples | Callee                      | Location                                 |
| ----: | ------: | --------------------------- | ---------------------------------------- |
| 80.0% |      12 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`          |
| 33.3% |       5 | `get_code`                  | `<frozen importlib._bootstrap_external>` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee                      | Location                        |
| -----: | ------: | --------------------------- | ------------------------------- |
| 100.0% |       8 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py`)

|      % | Samples | Callee    | Location                              |
| -----: | ------: | --------- | ------------------------------------- |
| 100.0% |       6 | `compile` | `/usr/lib/python3.11/re/_compiler.py` |

##### `compile` (`/usr/lib/python3.11/re/__init__.py`)

|      % | Samples | Callee     | Location                             |
| -----: | ------: | ---------- | ------------------------------------ |
| 100.0% |       6 | `_compile` | `/usr/lib/python3.11/re/__init__.py` |

##### `compile` (`/usr/lib/python3.11/re/_compiler.py`)

|     % | Samples | Callee  | Location                              |
| ----: | ------: | ------- | ------------------------------------- |
| 50.0% |       3 | `_code` | `/usr/lib/python3.11/re/_compiler.py` |
| 50.0% |       3 | `parse` | `/usr/lib/python3.11/re/_parser.py`   |

##### `get_code` (`<frozen importlib._bootstrap_external>`)

|     % | Samples | Callee              | Location                                 |
| ----: | ------: | ------------------- | ---------------------------------------- |
| 60.0% |       3 | `get_data`          | `<frozen importlib._bootstrap_external>` |
| 40.0% |       2 | `_compile_bytecode` | `<frozen importlib._bootstrap_external>` |

##### `_code` (`/usr/lib/python3.11/re/_compiler.py`)

|      % | Samples | Callee     | Location                              |
| -----: | ------: | ---------- | ------------------------------------- |
| 100.0% |       3 | `_compile` | `/usr/lib/python3.11/re/_compiler.py` |

##### `_compile` (`/usr/lib/python3.11/re/_compiler.py`)

|     % | Samples | Callee              | Location                              |
| ----: | ------: | ------------------- | ------------------------------------- |
| 66.7% |       2 | `_compile`          | `/usr/lib/python3.11/re/_compiler.py` |
| 33.3% |       1 | `_optimize_charset` | `/usr/lib/python3.11/re/_compiler.py` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py`)

|      % | Samples | Callee       | Location                            |
| -----: | ------: | ------------ | ----------------------------------- |
| 100.0% |       3 | `_parse_sub` | `/usr/lib/python3.11/re/_parser.py` |

##### `clock_gettime` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Callee           | Location |
| -----: | ------: | ---------------- | -------- |
| 100.0% |       2 | `0x7ffdae94da29` | `[vdso]` |

##### `malloc` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|     % | Samples | Callee           | Location                              |
| ----: | ------: | ---------------- | ------------------------------------- |
| 50.0% |       1 | `0x7f647dbf9668` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `realloc` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|     % | Samples | Callee           | Location                              |
| ----: | ------: | ---------------- | ------------------------------------- |
| 50.0% |       1 | `0x7f647dbfa462` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `0x3392d340` (`<unknown>`)

|      % | Samples | Callee          | Location                              |
| -----: | ------: | --------------- | ------------------------------------- |
| 100.0% |       1 | `clock_gettime` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `0x7f647dbfa462` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Callee           | Location                              |
| -----: | ------: | ---------------- | ------------------------------------- |
| 100.0% |       1 | `0x7f647dcb4c53` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `free` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Callee           | Location                              |
| -----: | ------: | ---------------- | ------------------------------------- |
| 100.0% |       1 | `0x7f647dbf82cf` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `isatty` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Callee      | Location                              |
| -----: | ------: | ----------- | ------------------------------------- |
| 100.0% |       1 | `tcgetattr` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `CPyDef_black___format_file_contents` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_black___format_file_in_place` ← `CPyDef_black___reformat_one` ← `CPyPy_black___reformat_one` ← `CPyDef_black___main` ← `CPyPy_black___main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `CPyDef_black___patched_main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyPy_black___patched_main` ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_as_main` ← `0x7f647db8924a` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|    % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ---: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 4.4% |      22 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_driver___TokenProxy_____next__` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 3.2% |      16 | `CPyDef_parse___Parser____addtoken` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_parse___Parser___addtoken` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 3.2% |      16 | `parse` (`/usr/lib/python3.11/ast.py`) ← `CPyDef_parsing____parse_single_version` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_parsing___parse_ast` ← `CPyDef_black___assert_equivalent` ← `CPyDef_black___check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 3.0% |      15 | `CPyDef_driver___Driver___parse_tokens` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 3.0% |      15 | `CPyDef_parse___Parser___push` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_parse___Parser____addtoken` ← `CPyDef_parse___Parser___addtoken` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 2.6% |      13 | `CPyDef_parse___Parser___pop` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_parse___Parser____addtoken` ← `CPyDef_parse___Parser___addtoken` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 2.2% |      11 | `CPy_AddTraceback` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_linegen___run_transformer` ← `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___run_transformer` ← `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___run_transformer` ← `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___run_transformer` ← `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 1.2% |       6 | `CPyDef_black___get_features_used` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_black___detect_target_versions` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 1.2% |       6 | `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 1.0% |       5 | `CPyDef_lines___Line_____str__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 1.0% |       5 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_driver___TokenProxy_____next__` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___assert_stable` ← `CPyDef_black___check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 0.8% |       4 | `CPyDef_lines___Line___contains_implicit_multiline_string_with_comments` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 0.8% |       4 | `CPyDef_parse___Parser____addtoken` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_parse___Parser___addtoken` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___assert_stable` ← `CPyDef_black___check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 0.8% |       4 | `CPyDef_parse___Parser___shift` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_parse___Parser____addtoken` ← `CPyDef_parse___Parser___addtoken` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 0.8% |       4 | `CPyDef_pytree___Leaf_____init__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_pytree___convert` ← `CPyDef_parse___Parser___shift` ← `CPyDef_parse___Parser____addtoken` ← `CPyDef_parse___Parser___addtoken` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 0.6% |       3 | `CPyDef_driver___Driver___parse_tokens` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___assert_stable` ← `CPyDef_black___check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 0.6% |       3 | `CPyDef_linegen___normalize_invisible_parens` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 0.6% |       3 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 0.6% |       3 | `CPyDef_nodes___whitespace` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_lines___Line___append` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_simple_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str` |
| 0.6% |       3 | `CPyDef_pytree___Node_____init__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_pytree___convert` ← `CPyDef_parse___Parser___pop` ← `CPyDef_parse___Parser____addtoken` ← `CPyDef_parse___Parser___addtoken` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
