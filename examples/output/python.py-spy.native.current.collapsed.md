# Sampling profile

Collected 486 samples.

| Category         |     % | Samples |
| ---------------- | ----: | ------: |
| Third-party      | 87.0% |     423 |
| Standard library |  5.6% |      27 |
| Native           |  5.3% |      26 |
| Ours             |  2.1% |      10 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── 486 samples (100.0%) 0x7fdc4bc8e24a at /usr/lib/x86_64-linux-gnu/libc.so.6
    └── 486 samples (100.0%) _run_module_as_main at <frozen runpy>
        ├── … 476 samples (97.9%) main at /venv/lib/python3.11/site-packages/click/core.py
        │   ├── … 472 samples (97.1%) CPyDef_black___format_file_contents at /venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so
        │   │   ├── 337 samples (69.3%) CPyDef_black___format_str
        │   │   │   └── 337 samples (69.3%) CPyDef_black____format_str_once
        │   │   │       ├── … 137 samples (28.2%, self 3.3%, self 4.3% globally) CPyDef_driver___Driver___parse_tokens at /venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so
        │   │   │       │   ├── 71 samples (14.6%) CPyDef_parse___Parser___addtoken
        │   │   │       │   │   └── 71 samples (14.6%, self 3.1%, self 4.5% globally) CPyDef_parse___Parser____addtoken
        │   │   │       │   │       ├── 22 samples (4.5%, self 3.1%, self 3.9% globally) CPyDef_parse___Parser___push
        │   │   │       │   │       │   ├── 4 samples (0.8%, self 1.9% globally) pytree___Leaf_traverse
        │   │   │       │   │       │   └── 1 sample (0.2%, self 1.2% globally) 0x7fdc4b090510
        │   │   │       │   │       ├── 18 samples (3.7%, self 1.0%, self 2.1% globally) CPyDef_parse___Parser___shift
        │   │   │       │   │       │   └── 13 samples (2.7%, self 1.6%, self 2.9% globally) CPyDef_pytree___convert
        │   │   │       │   │       │       └── 5 samples (1.0%) 5 more callees, led by (0.2%) 0x7fdc4b08fe90
        │   │   │       │   │       └── 14 samples (2.9%, self 1.4%, self 2.7% globally) CPyDef_parse___Parser___pop
        │   │   │       │   │           └── 6 samples (1.2%, self 1.0%) CPyDef_pytree___convert
        │   │   │       │   ├── 43 samples (8.8%, self 0.6%) CPyDef_driver___TokenProxy_____next__
        │   │   │       │   │   └── 40 samples (8.2%, self 4.7%, self 6.8% globally) CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__
        │   │   │       │   │       └── 17 samples (3.5%) 9 more callees, led by (0.6%) malloc at /usr/lib/x86_64-linux-gnu/libc.so.6
        │   │   │       │   └── 6 samples (1.2%) debug at /usr/lib/python3.11/logging/__init__.py
        │   │   │       │       └── 4 samples (0.8%) isEnabledFor
        │   │   │       ├── 124 samples (25.5%, self 4.9%, self 5.8% globally) CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__
        │   │   │       │   └── 100 samples (20.6%) 15 more callees, led by (8.8%) CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__ at /venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so
        │   │   │       ├── 43 samples (8.8%, self 1.4%) CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__
        │   │   │       │   ├── … 14 samples (2.9%) CPyDef_linegen___run_transformer at /venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so
        │   │   │       │   │   ├── 6 samples (1.2%, self 1.0%, self 2.5% globally) CPy_AddTraceback
        │   │   │       │   │   └── 8 samples (1.6%) 3 more callees, led by (1.0%) CPyDef_linegen____rhs_transform_line_gen_____mypyc_generator_helper__
        │   │   │       │   └── 22 samples (4.5%) 6 more callees, led by (2.5%) CPyDef_linegen____hugging_power_ops_line_to_string
        │   │   │       ├── 11 samples (2.3%) CPyDef_black___detect_target_versions
        │   │   │       │   └── 11 samples (2.3%, self 1.6%, self 2.3% globally) CPyDef_black___get_features_used
        │   │   │       │       └── 2 samples (0.4%) CPyDef_pytree___pre_order_Node_gen_____mypyc_generator_helper__
        │   │   │       └── 21 samples (4.3%) 4 more callees, led by (1.9%) CPyDef_lines___EmptyLineTracker___maybe_empty_lines
        │   │   └── 135 samples (27.8%) CPyDef_black___check_stability_and_equivalence
        │   │       ├── 102 samples (21.0%) CPyDef_black___assert_stable
        │   │       │   └── 102 samples (21.0%) CPyDef_black____format_str_once
        │   │       │       └── 102 samples (21.0%) 8 more callees, led by (12.6%) CPyDef_parsing___lib2to3_parse
        │   │       └── 33 samples (6.8%) CPyDef_black___assert_equivalent …
        │   └── 4 samples (0.8%) make_context …
        └── 10 samples (2.1%) _get_module_details …
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|    % | Samples | Function                                                                        | Location                                                                                         |
| ---: | ------: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 6.8% |      33 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__`            | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 5.8% |      28 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__`                 | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 4.5% |      22 | `CPyDef_parse___Parser____addtoken`                                             | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 4.3% |      21 | `CPyDef_driver___Driver___parse_tokens`                                         | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 3.9% |      19 | `CPyDef_parse___Parser___push`                                                  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 2.9% |      14 | `CPyDef_pytree___convert`                                                       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 2.7% |      13 | `CPyDef_parse___Parser___pop`                                                   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 2.5% |      12 | `CPy_AddTraceback`                                                              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 2.3% |      11 | `CPyDef_black___get_features_used`                                              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 2.1% |      10 | `__init__`                                                                      | `<string>`                                                                                       |
| 2.1% |      10 | `CPyDef_nodes___whitespace`                                                     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 2.1% |      10 | `CPyDef_parse___Parser___shift`                                                 | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 2.1% |      10 | `CPyDef_parsing____stringify_ast_gen_____mypyc_generator_helper__`              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.9% |       9 | `pytree___Leaf_traverse`                                                        | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.9% |       9 | `parse`                                                                         | `/usr/lib/python3.11/ast.py`                                                                     |
| 1.6% |       8 | `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__`              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.6% |       8 | `CPyDef_comments___generate_comments_gen_____mypyc_generator_helper__`          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.4% |       7 | `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.2% |       6 | `CPyDef_strings___sub_twice`                                                    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.2% |       6 | `0x7fdc4b090510`                                                                | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Third-party

|    % | Samples | Function                                                                        | Location                                                                                         |
| ---: | ------: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 6.8% |      33 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__`            | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 5.8% |      28 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__`                 | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 4.5% |      22 | `CPyDef_parse___Parser____addtoken`                                             | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 4.3% |      21 | `CPyDef_driver___Driver___parse_tokens`                                         | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 3.9% |      19 | `CPyDef_parse___Parser___push`                                                  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 2.9% |      14 | `CPyDef_pytree___convert`                                                       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 2.7% |      13 | `CPyDef_parse___Parser___pop`                                                   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 2.5% |      12 | `CPy_AddTraceback`                                                              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 2.3% |      11 | `CPyDef_black___get_features_used`                                              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 2.1% |      10 | `CPyDef_nodes___whitespace`                                                     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 2.1% |      10 | `CPyDef_parse___Parser___shift`                                                 | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 2.1% |      10 | `CPyDef_parsing____stringify_ast_gen_____mypyc_generator_helper__`              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.9% |       9 | `pytree___Leaf_traverse`                                                        | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.6% |       8 | `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__`              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.6% |       8 | `CPyDef_comments___generate_comments_gen_____mypyc_generator_helper__`          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.4% |       7 | `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.2% |       6 | `CPyDef_strings___sub_twice`                                                    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.2% |       6 | `0x7fdc4b090510`                                                                | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 1.0% |       5 | `CPyDef_lines___Line_____str__`                                                 | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 0.8% |       4 | `CPyDef_linegen____hugging_power_ops_line_to_string`                            | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### Standard library

|    % | Samples | Function            | Location                                  |
| ---: | ------: | ------------------- | ----------------------------------------- |
| 1.9% |       9 | `parse`             | `/usr/lib/python3.11/ast.py`              |
| 0.8% |       4 | `isEnabledFor`      | `/usr/lib/python3.11/logging/__init__.py` |
| 0.6% |       3 | `_compile_bytecode` | `<frozen importlib._bootstrap_external>`  |
| 0.4% |       2 | `_subx`             | `/usr/lib/python3.11/re/__init__.py`      |
| 0.4% |       2 | `debug`             | `/usr/lib/python3.11/logging/__init__.py` |
| 0.2% |       1 | `_code`             | `/usr/lib/python3.11/re/_compiler.py`     |
| 0.2% |       1 | `_compile`          | `/usr/lib/python3.11/re/__init__.py`      |
| 0.2% |       1 | `__hash__`          | `/usr/lib/python3.11/enum.py`             |
| 0.2% |       1 | `_parse`            | `/usr/lib/python3.11/re/_parser.py`       |
| 0.2% |       1 | `decode`            | `<frozen codecs>`                         |
| 0.2% |       1 | `_create_fn`        | `/usr/lib/python3.11/dataclasses.py`      |
| 0.2% |       1 | `_compile`          | `/usr/lib/python3.11/re/_compiler.py`     |

##### Native

|    % | Samples | Function         | Location                                         |
| ---: | ------: | ---------------- | ------------------------------------------------ |
| 0.6% |       3 | `0x7fdc4bdb9d8a` | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
| 0.6% |       3 | `0x7fdc4bdb9d8c` | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
| 0.4% |       2 | `realloc`        | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
| 0.4% |       2 | `free`           | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
| 0.4% |       2 | `malloc`         | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
| 0.4% |       2 | `0x7fdc4bdba480` | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
| 0.4% |       2 | `0x7fdc4bdb9c53` | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
| 0.2% |       1 | `0x7fdc4bcfd307` | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
| 0.2% |       1 | `0x7fdc4bf98ce7` | `/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2` |
| 0.2% |       1 | `0x7fdc4bcfd386` | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
| 0.2% |       1 | `0x7fdc4bdbc517` | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
| 0.2% |       1 | `0x7fdc4bcfd1cf` | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
| 0.2% |       1 | `0x7fdc4bcfe6e8` | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
| 0.2% |       1 | `0x7fdc4bcfd2cf` | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
| 0.2% |       1 | `0x7fdc4bcfeae8` | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
| 0.2% |       1 | `0x7fdc4bdb9a80` | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
| 0.2% |       1 | `0x7fdc4bcfe799` | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |

##### Ours

|    % | Samples | Function   | Location   |
| ---: | ------: | ---------- | ---------- |
| 2.1% |      10 | `__init__` | `<string>` |

#### Lines

Lines with the largest contribution to each function's self samples.

##### `__init__` (`<string>`)

|     % | Samples | Location     |
| ----: | ------: | ------------ |
| 40.0% |       4 | `<string>:6` |
| 20.0% |       2 | `<string>:7` |
| 20.0% |       2 | `<string>:3` |
| 10.0% |       1 | `<string>:8` |
| 10.0% |       1 | `<string>:4` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

|      % | Samples | Location                        |
| -----: | ------: | ------------------------------- |
| 100.0% |       9 | `/usr/lib/python3.11/ast.py:50` |

##### `isEnabledFor` (`/usr/lib/python3.11/logging/__init__.py`)

|      % | Samples | Location                                       |
| -----: | ------: | ---------------------------------------------- |
| 100.0% |       4 | `/usr/lib/python3.11/logging/__init__.py:1742` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Location                                     |
| -----: | ------: | -------------------------------------------- |
| 100.0% |       3 | `<frozen importlib._bootstrap_external>:729` |

##### `_subx` (`/usr/lib/python3.11/re/__init__.py`)

|     % | Samples | Location                                 |
| ----: | ------: | ---------------------------------------- |
| 50.0% |       1 | `/usr/lib/python3.11/re/__init__.py:315` |
| 50.0% |       1 | `/usr/lib/python3.11/re/__init__.py:317` |

##### `debug` (`/usr/lib/python3.11/logging/__init__.py`)

|      % | Samples | Location                                       |
| -----: | ------: | ---------------------------------------------- |
| 100.0% |       2 | `/usr/lib/python3.11/logging/__init__.py:1476` |

##### `_code` (`/usr/lib/python3.11/re/_compiler.py`)

|      % | Samples | Location                                  |
| -----: | ------: | ----------------------------------------- |
| 100.0% |       1 | `/usr/lib/python3.11/re/_compiler.py:580` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py`)

|      % | Samples | Location                                 |
| -----: | ------: | ---------------------------------------- |
| 100.0% |       1 | `/usr/lib/python3.11/re/__init__.py:274` |

##### `__hash__` (`/usr/lib/python3.11/enum.py`)

|      % | Samples | Location                           |
| -----: | ------: | ---------------------------------- |
| 100.0% |       1 | `/usr/lib/python3.11/enum.py:1229` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py`)

|      % | Samples | Location                                |
| -----: | ------: | --------------------------------------- |
| 100.0% |       1 | `/usr/lib/python3.11/re/_parser.py:885` |

##### `decode` (`<frozen codecs>`)

|      % | Samples | Location              |
| -----: | ------: | --------------------- |
| 100.0% |       1 | `<frozen codecs>:322` |

##### `_create_fn` (`/usr/lib/python3.11/dataclasses.py`)

|      % | Samples | Location                                 |
| -----: | ------: | ---------------------------------------- |
| 100.0% |       1 | `/usr/lib/python3.11/dataclasses.py:433` |

##### `_compile` (`/usr/lib/python3.11/re/_compiler.py`)

|      % | Samples | Location                                 |
| -----: | ------: | ---------------------------------------- |
| 100.0% |       1 | `/usr/lib/python3.11/re/_compiler.py:56` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                                  | Location                                                                                         |
| -----: | ------: | --------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |      33 | `CPyDef_driver___TokenProxy_____next__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|     % | Samples | Caller                                                                          | Location                                                                                         |
| ----: | ------: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 64.3% |      18 | `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__`         | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 32.1% |       9 | `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__`    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  3.6% |       1 | `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_parse___Parser____addtoken` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                             | Location                                                                                         |
| -----: | ------: | ---------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |      22 | `CPyDef_parse___Parser___addtoken` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_driver___Driver___parse_tokens` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                                  | Location                                                                                         |
| -----: | ------: | --------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |      21 | `CPyDef_driver___Driver___parse_string` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_parse___Parser___push` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                              | Location                                                                                         |
| -----: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |      19 | `CPyDef_parse___Parser____addtoken` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_pytree___convert` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|     % | Samples | Caller                          | Location                                                                                         |
| ----: | ------: | ------------------------------- | ------------------------------------------------------------------------------------------------ |
| 64.3% |       9 | `CPyDef_parse___Parser___shift` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 35.7% |       5 | `CPyDef_parse___Parser___pop`   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_parse___Parser___pop` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                              | Location                                                                                         |
| -----: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |      13 | `CPyDef_parse___Parser____addtoken` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPy_AddTraceback` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|     % | Samples | Caller                                                             | Location                                                                                         |
| ----: | ------: | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| 41.7% |       5 | `CPyDef_linegen___run_transformer`                                 | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 33.3% |       4 | `CPyDef_trans___hug_power_op_gen_____mypyc_generator_helper__`     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 16.7% |       2 | `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  8.3% |       1 | `CPyDef_lines___Line___is_def`                                     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_black___get_features_used` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                                  | Location                                                                                         |
| -----: | ------: | --------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |      11 | `CPyDef_black___detect_target_versions` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `__init__` (`<string>`)

|     % | Samples | Caller                                                                 | Location                                                                                         |
| ----: | ------: | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 40.0% |       4 | `__init__`                                                             | `<string>`                                                                                       |
| 30.0% |       3 | `CPyDef_linegen___line_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 20.0% |       2 | `CPyDef_lines___LinesBlock___all_lines`                                | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 10.0% |       1 | `CPyDef_lines___Line___clone`                                          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_nodes___whitespace` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                         | Location                                                                                         |
| -----: | ------: | ------------------------------ | ------------------------------------------------------------------------------------------------ |
| 100.0% |      10 | `CPyDef_lines___Line___append` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_parse___Parser___shift` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                              | Location                                                                                         |
| -----: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |      10 | `CPyDef_parse___Parser____addtoken` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_parsing____stringify_ast_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                                                                             | Location                                                                                         |
| -----: | ------: | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |      10 | `CPyDef_parsing____stringify_ast_with_new_parent_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `pytree___Leaf_traverse` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|     % | Samples | Caller                         | Location                                                                                         |
| ----: | ------: | ------------------------------ | ------------------------------------------------------------------------------------------------ |
| 44.4% |       4 | `CPyDef_parse___Parser___push` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 33.3% |       3 | `parse`                        | `/usr/lib/python3.11/ast.py`                                                                     |
| 11.1% |       1 | `CPyDef_pytree___convert`      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 11.1% |       1 | `CPy_AddTraceback`             | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

|      % | Samples | Caller                                   | Location                                                                                         |
| -----: | ------: | ---------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       9 | `CPyDef_parsing____parse_single_version` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                            | Location                                                                                         |
| -----: | ------: | --------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       8 | `CPyDef_black____format_str_once` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_comments___generate_comments_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                                                                          | Location                                                                                         |
| -----: | ------: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       8 | `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|     % | Samples | Caller                                                                         | Location                                                                                         |
| ----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| 57.1% |       4 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__`                | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 28.6% |       2 | `CPyDef_linegen___visit_INDENT_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 14.3% |       1 | `CPyDef_linegen___visit_NUMBER_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_strings___sub_twice` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                                     | Location                                                                                         |
| -----: | ------: | ------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| 100.0% |       6 | `CPyDef_strings___normalize_string_quotes` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `0x7fdc4b090510` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|     % | Samples | Caller                                        | Location                                                                                         |
| ----: | ------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 33.3% |       2 | `CPyDef_brackets___is_split_before_delimiter` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 16.7% |       1 | `CPyDef_parse___Parser___push`                | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 16.7% |       1 | `CPyDef_parse___Parser____addtoken`           | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 16.7% |       1 | `CPyTagged_StealAsObject`                     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 16.7% |       1 | `CPyDef_lines___Line_____str__`               | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_lines___Line_____str__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|     % | Samples | Caller                            | Location                                                                                         |
| ----: | ------: | --------------------------------- | ------------------------------------------------------------------------------------------------ |
| 60.0% |       3 | `CPyDef_lines___line_to_string`   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 40.0% |       2 | `CPyDef_black____format_str_once` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_linegen____hugging_power_ops_line_to_string` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                                                             | Location                                                                                         |
| -----: | ------: | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| 100.0% |       4 | `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `isEnabledFor` (`/usr/lib/python3.11/logging/__init__.py`)

|      % | Samples | Caller  | Location                                  |
| -----: | ------: | ------- | ----------------------------------------- |
| 100.0% |       4 | `debug` | `/usr/lib/python3.11/logging/__init__.py` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller     | Location                                 |
| -----: | ------: | ---------- | ---------------------------------------- |
| 100.0% |       3 | `get_code` | `<frozen importlib._bootstrap_external>` |

##### `0x7fdc4bdb9d8a` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller           | Location                              |
| -----: | ------: | ---------------- | ------------------------------------- |
| 100.0% |       3 | `0x7fdc4bcff462` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `0x7fdc4bdb9d8c` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller           | Location                              |
| -----: | ------: | ---------------- | ------------------------------------- |
| 100.0% |       3 | `0x7fdc4bcff462` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `_subx` (`/usr/lib/python3.11/re/__init__.py`)

|      % | Samples | Caller                       | Location                                                                                         |
| -----: | ------: | ---------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       2 | `CPyDef_strings___sub_twice` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `debug` (`/usr/lib/python3.11/logging/__init__.py`)

|      % | Samples | Caller                                  | Location                                                                                         |
| -----: | ------: | --------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       2 | `CPyDef_driver___Driver___parse_tokens` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `realloc` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller          | Location                                                                                         |
| -----: | ------: | --------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       2 | `list_pop_impl` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `free` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|     % | Samples | Caller                                                               | Location                                                                                         |
| ----: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 50.0% |       1 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 50.0% |       1 | `CPyDef_strings___sub_twice`                                         | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `malloc` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|     % | Samples | Caller                                                               | Location                                                                                         |
| ----: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 50.0% |       1 | `list_pop_impl`                                                      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 50.0% |       1 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `0x7fdc4bdba480` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|     % | Samples | Caller                                                               | Location                                                                                         |
| ----: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 50.0% |       1 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 50.0% |       1 | `CPyDef_parse___Parser___pop`                                        | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `0x7fdc4bdb9c53` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                                                               | Location                                                                                         |
| -----: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       2 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `_code` (`/usr/lib/python3.11/re/_compiler.py`)

|      % | Samples | Caller    | Location                              |
| -----: | ------: | --------- | ------------------------------------- |
| 100.0% |       1 | `compile` | `/usr/lib/python3.11/re/_compiler.py` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py`)

|      % | Samples | Caller   | Location                             |
| -----: | ------: | -------- | ------------------------------------ |
| 100.0% |       1 | `search` | `/usr/lib/python3.11/re/__init__.py` |

##### `__hash__` (`/usr/lib/python3.11/enum.py`)

|      % | Samples | Caller                              | Location                                                                                         |
| -----: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `CPyDef_mode___Mode_____contains__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py`)

|      % | Samples | Caller       | Location                            |
| -----: | ------: | ------------ | ----------------------------------- |
| 100.0% |       1 | `_parse_sub` | `/usr/lib/python3.11/re/_parser.py` |

##### `decode` (`<frozen codecs>`)

|      % | Samples | Caller                                                               | Location                                                                                         |
| -----: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `_create_fn` (`/usr/lib/python3.11/dataclasses.py`)

|      % | Samples | Caller     | Location                             |
| -----: | ------: | ---------- | ------------------------------------ |
| 100.0% |       1 | `_init_fn` | `/usr/lib/python3.11/dataclasses.py` |

##### `_compile` (`/usr/lib/python3.11/re/_compiler.py`)

|      % | Samples | Caller     | Location                              |
| -----: | ------: | ---------- | ------------------------------------- |
| 100.0% |       1 | `_compile` | `/usr/lib/python3.11/re/_compiler.py` |

##### `0x7fdc4bcfd307` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller | Location                              |
| -----: | ------: | ------ | ------------------------------------- |
| 100.0% |       1 | `free` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `0x7fdc4bf98ce7` (`/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2`)

|      % | Samples | Caller           | Location                                         |
| -----: | ------: | ---------------- | ------------------------------------------------ |
| 100.0% |       1 | `0x7fdc4bf7fbd5` | `/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2` |

##### `0x7fdc4bcfd386` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller | Location                              |
| -----: | ------: | ------ | ------------------------------------- |
| 100.0% |       1 | `free` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `0x7fdc4bdbc517` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                                                          | Location                                                                                         |
| -----: | ------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `0x7fdc4bcfd1cf` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller | Location                              |
| -----: | ------: | ------ | ------------------------------------- |
| 100.0% |       1 | `free` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `0x7fdc4bcfe6e8` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller   | Location                              |
| -----: | ------: | -------- | ------------------------------------- |
| 100.0% |       1 | `malloc` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `0x7fdc4bcfd2cf` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller | Location                              |
| -----: | ------: | ------ | ------------------------------------- |
| 100.0% |       1 | `free` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `0x7fdc4bcfeae8` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller   | Location                              |
| -----: | ------: | -------- | ------------------------------------- |
| 100.0% |       1 | `malloc` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `0x7fdc4bdb9a80` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                                                               | Location                                                                                         |
| -----: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `0x7fdc4bcfe799` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller           | Location                              |
| -----: | ------: | ---------------- | ------------------------------------- |
| 100.0% |       1 | `0x7fdc4bcff422` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

### Total samples

Functions with the most samples collected within the function and its callees.

|      % | Samples | Function                                | Location                                                                                         |
| -----: | ------: | --------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     486 | `_run_module_as_main`                   | `<frozen runpy>`                                                                                 |
| 100.0% |     486 | `0x7fdc4bc8e24a`                        | `/usr/lib/x86_64-linux-gnu/libc.so.6`                                                            |
|  97.9% |     476 | `main`                                  | `/venv/lib/python3.11/site-packages/click/core.py`                                               |
|  97.9% |     476 | `__call__`                              | `/venv/lib/python3.11/site-packages/click/core.py`                                               |
|  97.9% |     476 | `CPyDef_black___patched_main`           | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  97.9% |     476 | `CPyPy_black___patched_main`            | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  97.9% |     476 | `<module>`                              | `/venv/lib/python3.11/site-packages/black/__main__.py`                                           |
|  97.9% |     476 | `_run_code`                             | `<frozen runpy>`                                                                                 |
|  97.1% |     472 | `CPyDef_black___format_file_contents`   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  97.1% |     472 | `CPyDef_black___format_file_in_place`   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  97.1% |     472 | `CPyDef_black___reformat_one`           | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  97.1% |     472 | `CPyPy_black___reformat_one`            | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  97.1% |     472 | `CPyDef_black___main`                   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  97.1% |     472 | `CPyPy_black___main`                    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  97.1% |     472 | `new_func`                              | `/venv/lib/python3.11/site-packages/click/decorators.py`                                         |
|  97.1% |     472 | `invoke`                                | `/venv/lib/python3.11/site-packages/click/core.py`                                               |
|  90.3% |     439 | `CPyDef_black____format_str_once`       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  69.3% |     337 | `CPyDef_black___format_str`             | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  40.9% |     199 | `CPyDef_driver___Driver___parse_string` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  40.9% |     199 | `CPyDef_parsing___lib2to3_parse`        | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Third-party

|     % | Samples | Function                                                                | Location                                                                                         |
| ----: | ------: | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 97.9% |     476 | `main`                                                                  | `/venv/lib/python3.11/site-packages/click/core.py`                                               |
| 97.9% |     476 | `__call__`                                                              | `/venv/lib/python3.11/site-packages/click/core.py`                                               |
| 97.9% |     476 | `CPyDef_black___patched_main`                                           | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 97.9% |     476 | `CPyPy_black___patched_main`                                            | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 97.9% |     476 | `<module>`                                                              | `/venv/lib/python3.11/site-packages/black/__main__.py`                                           |
| 97.1% |     472 | `CPyDef_black___format_file_contents`                                   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 97.1% |     472 | `CPyDef_black___format_file_in_place`                                   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 97.1% |     472 | `CPyDef_black___reformat_one`                                           | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 97.1% |     472 | `CPyPy_black___reformat_one`                                            | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 97.1% |     472 | `CPyDef_black___main`                                                   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 97.1% |     472 | `CPyPy_black___main`                                                    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 97.1% |     472 | `new_func`                                                              | `/venv/lib/python3.11/site-packages/click/decorators.py`                                         |
| 97.1% |     472 | `invoke`                                                                | `/venv/lib/python3.11/site-packages/click/core.py`                                               |
| 90.3% |     439 | `CPyDef_black____format_str_once`                                       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 69.3% |     337 | `CPyDef_black___format_str`                                             | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 40.9% |     199 | `CPyDef_driver___Driver___parse_string`                                 | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 40.9% |     199 | `CPyDef_parsing___lib2to3_parse`                                        | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 40.7% |     198 | `CPyDef_driver___Driver___parse_tokens`                                 | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 30.2% |     147 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__`         | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 30.2% |     147 | `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### Standard library

|      % | Samples | Function                    | Location                                  |
| -----: | ------: | --------------------------- | ----------------------------------------- |
| 100.0% |     486 | `_run_module_as_main`       | `<frozen runpy>`                          |
|  97.9% |     476 | `_run_code`                 | `<frozen runpy>`                          |
|   3.1% |      15 | `parse`                     | `/usr/lib/python3.11/ast.py`              |
|   2.1% |      10 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`           |
|   2.1% |      10 | `create_module`             | `<frozen importlib._bootstrap_external>`  |
|   2.1% |      10 | `module_from_spec`          | `<frozen importlib._bootstrap>`           |
|   2.1% |      10 | `_load_unlocked`            | `<frozen importlib._bootstrap>`           |
|   2.1% |      10 | `_find_and_load_unlocked`   | `<frozen importlib._bootstrap>`           |
|   2.1% |      10 | `_find_and_load`            | `<frozen importlib._bootstrap>`           |
|   2.1% |      10 | `_get_module_details`       | `<frozen runpy>`                          |
|   1.2% |       6 | `debug`                     | `/usr/lib/python3.11/logging/__init__.py` |
|   1.0% |       5 | `exec_module`               | `<frozen importlib._bootstrap_external>`  |
|   0.8% |       4 | `_compile`                  | `/usr/lib/python3.11/re/__init__.py`      |
|   0.8% |       4 | `isEnabledFor`              | `/usr/lib/python3.11/logging/__init__.py` |
|   0.6% |       3 | `compile`                   | `/usr/lib/python3.11/re/_compiler.py`     |
|   0.6% |       3 | `_compile_bytecode`         | `<frozen importlib._bootstrap_external>`  |
|   0.6% |       3 | `get_code`                  | `<frozen importlib._bootstrap_external>`  |
|   0.6% |       3 | `_handle_fromlist`          | `<frozen importlib._bootstrap>`           |
|   0.4% |       2 | `_code`                     | `/usr/lib/python3.11/re/_compiler.py`     |
|   0.4% |       2 | `_subx`                     | `/usr/lib/python3.11/re/__init__.py`      |

##### Native

|      % | Samples | Function              | Location                                         |
| -----: | ------: | --------------------- | ------------------------------------------------ |
| 100.0% |     486 | `0x7fdc4bc8e24a`      | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
|   1.9% |       9 | `realloc`             | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
|   1.2% |       6 | `free`                | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
|   1.2% |       6 | `0x7fdc4bcff462`      | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
|   0.8% |       4 | `malloc`              | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
|   0.6% |       3 | `0x7fdc4bdb9d8a`      | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
|   0.6% |       3 | `0x7fdc4bdb9d8c`      | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
|   0.4% |       2 | `0x7fdc4bdba480`      | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
|   0.4% |       2 | `0x7fdc4bdb9c53`      | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
|   0.2% |       1 | `0x7fdc4bcfd307`      | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
|   0.2% |       1 | `0x7fdc4bf98ce7`      | `/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2` |
|   0.2% |       1 | `0x7fdc4bf7fbd5`      | `/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2` |
|   0.2% |       1 | `0x7fdc4bf800c5`      | `/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2` |
|   0.2% |       1 | `0x7fdc4bf83a55`      | `/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2` |
|   0.2% |       1 | `_dl_catch_exception` | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
|   0.2% |       1 | `0x7fdc4bf83216`      | `/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2` |
|   0.2% |       1 | `0x7fdc4bf83608`      | `/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2` |
|   0.2% |       1 | `0x7fdc4bcec4b8`      | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
|   0.2% |       1 | `_dl_catch_error`     | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
|   0.2% |       1 | `0x7fdc4bcebfa7`      | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |

##### Ours

|    % | Samples | Function   | Location   |
| ---: | ------: | ---------- | ---------- |
| 2.5% |      12 | `__init__` | `<string>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_run_module_as_main` (`<frozen runpy>`)

|      % | Samples | Caller           | Location                              |
| -----: | ------: | ---------------- | ------------------------------------- |
| 100.0% |     486 | `0x7fdc4bc8e24a` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Caller     | Location                                           |
| -----: | ------: | ---------- | -------------------------------------------------- |
| 100.0% |     476 | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Caller                        | Location                                                                                         |
| -----: | ------: | ----------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     476 | `CPyDef_black___patched_main` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_black___patched_main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                       | Location                                                                                         |
| -----: | ------: | ---------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     476 | `CPyPy_black___patched_main` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyPy_black___patched_main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller     | Location                                               |
| -----: | ------: | ---------- | ------------------------------------------------------ |
| 100.0% |     476 | `<module>` | `/venv/lib/python3.11/site-packages/black/__main__.py` |

##### `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`)

|      % | Samples | Caller      | Location         |
| -----: | ------: | ----------- | ---------------- |
| 100.0% |     476 | `_run_code` | `<frozen runpy>` |

##### `_run_code` (`<frozen runpy>`)

|      % | Samples | Caller                | Location         |
| -----: | ------: | --------------------- | ---------------- |
| 100.0% |     476 | `_run_module_as_main` | `<frozen runpy>` |

##### `CPyDef_black___format_file_contents` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                                | Location                                                                                         |
| -----: | ------: | ------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     472 | `CPyDef_black___format_file_in_place` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_black___format_file_in_place` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                        | Location                                                                                         |
| -----: | ------: | ----------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     472 | `CPyDef_black___reformat_one` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_black___reformat_one` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                       | Location                                                                                         |
| -----: | ------: | ---------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     472 | `CPyPy_black___reformat_one` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyPy_black___reformat_one` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                | Location                                                                                         |
| -----: | ------: | --------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     472 | `CPyDef_black___main` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_black___main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller               | Location                                                                                         |
| -----: | ------: | -------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     472 | `CPyPy_black___main` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyPy_black___main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller     | Location                                                 |
| -----: | ------: | ---------- | -------------------------------------------------------- |
| 100.0% |     472 | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`)

|      % | Samples | Caller   | Location                                           |
| -----: | ------: | -------- | -------------------------------------------------- |
| 100.0% |     472 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Caller   | Location                                           |
| -----: | ------: | -------- | -------------------------------------------------- |
| 100.0% |     472 | `invoke` | `/venv/lib/python3.11/site-packages/click/core.py` |
| 100.0% |     472 | `main`   | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `CPyDef_black____format_str_once` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|     % | Samples | Caller                         | Location                                                                                         |
| ----: | ------: | ------------------------------ | ------------------------------------------------------------------------------------------------ |
| 76.8% |     337 | `CPyDef_black___format_str`    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 23.2% |     102 | `CPyDef_black___assert_stable` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_black___format_str` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                                | Location                                                                                         |
| -----: | ------: | ------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     337 | `CPyDef_black___format_file_contents` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_driver___Driver___parse_string` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                           | Location                                                                                         |
| -----: | ------: | -------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     199 | `CPyDef_parsing___lib2to3_parse` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_parsing___lib2to3_parse` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                            | Location                                                                                         |
| -----: | ------: | --------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     199 | `CPyDef_black____format_str_once` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_driver___Driver___parse_tokens` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                                  | Location                                                                                         |
| -----: | ------: | --------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     198 | `CPyDef_driver___Driver___parse_string` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                                                                          | Location                                                                                         |
| -----: | ------: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     147 | `CPyDef_black____format_str_once`                                               | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  98.6% |     145 | `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__`         | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  93.2% |     137 | `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__`    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  91.8% |     135 | `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Caller                                                                          | Location                                                                                         |
| -----: | ------: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     147 | `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

|      % | Samples | Caller                                   | Location                                                                                         |
| -----: | ------: | ---------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |      15 | `CPyDef_parsing____parse_single_version` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `__init__` (`<string>`)

|     % | Samples | Caller                                                                 | Location                                                                                         |
| ----: | ------: | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 50.0% |       6 | `CPyDef_linegen___line_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 33.3% |       4 | `__init__`                                                             | `<string>`                                                                                       |
| 16.7% |       2 | `CPyDef_lines___LinesBlock___all_lines`                                | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 16.7% |       2 | `CPyDef_lines___EmptyLineTracker___maybe_empty_lines`                  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  8.3% |       1 | `CPyDef_linegen___bracket_split_build_line`                            | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller             | Location                                 |
| -----: | ------: | ------------------ | ---------------------------------------- |
| 100.0% |      10 | `create_module`    | `<frozen importlib._bootstrap_external>` |
|  50.0% |       5 | `exec_module`      | `<frozen importlib._bootstrap_external>` |
|  30.0% |       3 | `_handle_fromlist` | `<frozen importlib._bootstrap>`          |

##### `create_module` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller             | Location                        |
| -----: | ------: | ------------------ | ------------------------------- |
| 100.0% |      10 | `module_from_spec` | `<frozen importlib._bootstrap>` |

##### `module_from_spec` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller           | Location                        |
| -----: | ------: | ---------------- | ------------------------------- |
| 100.0% |      10 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller                    | Location                        |
| -----: | ------: | ------------------------- | ------------------------------- |
| 100.0% |      10 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller           | Location                        |
| -----: | ------: | ---------------- | ------------------------------- |
| 100.0% |      10 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller                      | Location                                                                                         |
| -----: | ------: | --------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |      10 | `_get_module_details`       | `<frozen runpy>`                                                                                 |
|  60.0% |       6 | `CPyImport_ImportFromMany`  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  30.0% |       3 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`                                                                  |
|  20.0% |       2 | `<module>`                  | `/venv/lib/python3.11/site-packages/click/__init__.py`                                           |
|  20.0% |       2 | `CPyImport_ImportMany`      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `_get_module_details` (`<frozen runpy>`)

|      % | Samples | Caller                | Location         |
| -----: | ------: | --------------------- | ---------------- |
| 100.0% |      10 | `_get_module_details` | `<frozen runpy>` |
| 100.0% |      10 | `_run_module_as_main` | `<frozen runpy>` |

##### `realloc` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|     % | Samples | Caller                                                               | Location                                                                                         |
| ----: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 33.3% |       3 | `parse`                                                              | `/usr/lib/python3.11/ast.py`                                                                     |
| 33.3% |       3 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 22.2% |       2 | `list_pop_impl`                                                      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 11.1% |       1 | `CPyDef_parse___Parser___push`                                       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `debug` (`/usr/lib/python3.11/logging/__init__.py`)

|      % | Samples | Caller                                  | Location                                                                                         |
| -----: | ------: | --------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       6 | `CPyDef_driver___Driver___parse_tokens` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `free` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|     % | Samples | Caller                                                               | Location                                                                                         |
| ----: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 66.7% |       4 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 16.7% |       1 | `CPyDef_strings___sub_twice`                                         | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 16.7% |       1 | `CPyDef_strings___normalize_string_prefix`                           | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `0x7fdc4bcff462` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller    | Location                              |
| -----: | ------: | --------- | ------------------------------------- |
| 100.0% |       6 | `realloc` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `exec_module` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller           | Location                        |
| -----: | ------: | ---------------- | ------------------------------- |
| 100.0% |       5 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py`)

|     % | Samples | Caller    | Location                             |
| ----: | ------: | --------- | ------------------------------------ |
| 50.0% |       2 | `compile` | `/usr/lib/python3.11/re/__init__.py` |
| 25.0% |       1 | `match`   | `/usr/lib/python3.11/re/__init__.py` |
| 25.0% |       1 | `search`  | `/usr/lib/python3.11/re/__init__.py` |

##### `isEnabledFor` (`/usr/lib/python3.11/logging/__init__.py`)

|      % | Samples | Caller  | Location                                  |
| -----: | ------: | ------- | ----------------------------------------- |
| 100.0% |       4 | `debug` | `/usr/lib/python3.11/logging/__init__.py` |

##### `malloc` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|     % | Samples | Caller                                                               | Location                                                                                         |
| ----: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 75.0% |       3 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 25.0% |       1 | `list_pop_impl`                                                      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `compile` (`/usr/lib/python3.11/re/_compiler.py`)

|      % | Samples | Caller     | Location                             |
| -----: | ------: | ---------- | ------------------------------------ |
| 100.0% |       3 | `_compile` | `/usr/lib/python3.11/re/__init__.py` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller     | Location                                 |
| -----: | ------: | ---------- | ---------------------------------------- |
| 100.0% |       3 | `get_code` | `<frozen importlib._bootstrap_external>` |

##### `get_code` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller        | Location                                 |
| -----: | ------: | ------------- | ---------------------------------------- |
| 100.0% |       3 | `exec_module` | `<frozen importlib._bootstrap_external>` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>`)

|     % | Samples | Caller                     | Location                                                                                         |
| ----: | ------: | -------------------------- | ------------------------------------------------------------------------------------------------ |
| 66.7% |       2 | `<module>`                 | `/venv/lib/python3.11/site-packages/click/core.py`                                               |
| 33.3% |       1 | `CPyImport_ImportFromMany` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `0x7fdc4bdb9d8a` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller           | Location                              |
| -----: | ------: | ---------------- | ------------------------------------- |
| 100.0% |       3 | `0x7fdc4bcff462` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `0x7fdc4bdb9d8c` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller           | Location                              |
| -----: | ------: | ---------------- | ------------------------------------- |
| 100.0% |       3 | `0x7fdc4bcff462` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `_code` (`/usr/lib/python3.11/re/_compiler.py`)

|      % | Samples | Caller    | Location                              |
| -----: | ------: | --------- | ------------------------------------- |
| 100.0% |       2 | `compile` | `/usr/lib/python3.11/re/_compiler.py` |

##### `_subx` (`/usr/lib/python3.11/re/__init__.py`)

|      % | Samples | Caller                       | Location                                                                                         |
| -----: | ------: | ---------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       2 | `CPyDef_strings___sub_twice` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `0x7fdc4bdba480` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|     % | Samples | Caller                                                               | Location                                                                                         |
| ----: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 50.0% |       1 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 50.0% |       1 | `CPyDef_parse___Parser___pop`                                        | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `0x7fdc4bdb9c53` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                                                               | Location                                                                                         |
| -----: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       2 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `0x7fdc4bcfd307` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller | Location                              |
| -----: | ------: | ------ | ------------------------------------- |
| 100.0% |       1 | `free` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `0x7fdc4bf98ce7` (`/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2`)

|      % | Samples | Caller           | Location                                         |
| -----: | ------: | ---------------- | ------------------------------------------------ |
| 100.0% |       1 | `0x7fdc4bf7fbd5` | `/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2` |

##### `0x7fdc4bf7fbd5` (`/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2`)

|      % | Samples | Caller           | Location                                         |
| -----: | ------: | ---------------- | ------------------------------------------------ |
| 100.0% |       1 | `0x7fdc4bf800c5` | `/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2` |

##### `0x7fdc4bf800c5` (`/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2`)

|      % | Samples | Caller           | Location                                         |
| -----: | ------: | ---------------- | ------------------------------------------------ |
| 100.0% |       1 | `0x7fdc4bf83a55` | `/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2` |

##### `0x7fdc4bf83a55` (`/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2`)

|      % | Samples | Caller                | Location                              |
| -----: | ------: | --------------------- | ------------------------------------- |
| 100.0% |       1 | `_dl_catch_exception` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `_dl_catch_exception` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller            | Location                                         |
| -----: | ------: | ----------------- | ------------------------------------------------ |
| 100.0% |       1 | `0x7fdc4bf83216`  | `/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2` |
| 100.0% |       1 | `0x7fdc4bf83608`  | `/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2` |
| 100.0% |       1 | `_dl_catch_error` | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |

##### `0x7fdc4bf83216` (`/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2`)

|      % | Samples | Caller                | Location                              |
| -----: | ------: | --------------------- | ------------------------------------- |
| 100.0% |       1 | `_dl_catch_exception` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `0x7fdc4bf83608` (`/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2`)

|      % | Samples | Caller           | Location                              |
| -----: | ------: | ---------------- | ------------------------------------- |
| 100.0% |       1 | `0x7fdc4bcec4b8` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `0x7fdc4bcec4b8` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                | Location                              |
| -----: | ------: | --------------------- | ------------------------------------- |
| 100.0% |       1 | `_dl_catch_exception` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `_dl_catch_error` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller           | Location                              |
| -----: | ------: | ---------------- | ------------------------------------- |
| 100.0% |       1 | `0x7fdc4bcebfa7` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `0x7fdc4bcebfa7` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Caller   | Location                              |
| -----: | ------: | -------- | ------------------------------------- |
| 100.0% |       1 | `dlopen` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_run_module_as_main` (`<frozen runpy>`)

|     % | Samples | Callee                | Location         |
| ----: | ------: | --------------------- | ---------------- |
| 97.9% |     476 | `_run_code`           | `<frozen runpy>` |
|  2.1% |      10 | `_get_module_details` | `<frozen runpy>` |

##### `0x7fdc4bc8e24a` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Callee                | Location         |
| -----: | ------: | --------------------- | ---------------- |
| 100.0% |     486 | `_run_module_as_main` | `<frozen runpy>` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py`)

|     % | Samples | Callee         | Location                                           |
| ----: | ------: | -------------- | -------------------------------------------------- |
| 99.2% |     472 | `invoke`       | `/venv/lib/python3.11/site-packages/click/core.py` |
|  0.8% |       4 | `make_context` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Callee | Location                                           |
| -----: | ------: | ------ | -------------------------------------------------- |
| 100.0% |     476 | `main` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `CPyDef_black___patched_main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Callee     | Location                                           |
| -----: | ------: | ---------- | -------------------------------------------------- |
| 100.0% |     476 | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `CPyPy_black___patched_main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Callee                        | Location                                                                                         |
| -----: | ------: | ----------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     476 | `CPyDef_black___patched_main` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`)

|      % | Samples | Callee                       | Location                                                                                         |
| -----: | ------: | ---------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     476 | `CPyPy_black___patched_main` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `_run_code` (`<frozen runpy>`)

|      % | Samples | Callee     | Location                                               |
| -----: | ------: | ---------- | ------------------------------------------------------ |
| 100.0% |     476 | `<module>` | `/venv/lib/python3.11/site-packages/black/__main__.py` |

##### `CPyDef_black___format_file_contents` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|     % | Samples | Callee                                           | Location                                                                                         |
| ----: | ------: | ------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| 71.4% |     337 | `CPyDef_black___format_str`                      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 28.6% |     135 | `CPyDef_black___check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_black___format_file_in_place` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Callee                                | Location                                                                                         |
| -----: | ------: | ------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     472 | `CPyDef_black___format_file_contents` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_black___reformat_one` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Callee                                | Location                                                                                         |
| -----: | ------: | ------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     472 | `CPyDef_black___format_file_in_place` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyPy_black___reformat_one` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Callee                        | Location                                                                                         |
| -----: | ------: | ----------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     472 | `CPyDef_black___reformat_one` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_black___main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Callee                       | Location                                                                                         |
| -----: | ------: | ---------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     472 | `CPyPy_black___reformat_one` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyPy_black___main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Callee                | Location                                                                                         |
| -----: | ------: | --------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     472 | `CPyDef_black___main` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`)

|      % | Samples | Callee               | Location                                                                                         |
| -----: | ------: | -------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     472 | `CPyPy_black___main` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`)

|      % | Samples | Callee     | Location                                                 |
| -----: | ------: | ---------- | -------------------------------------------------------- |
| 100.0% |     472 | `new_func` | `/venv/lib/python3.11/site-packages/click/decorators.py` |
| 100.0% |     472 | `invoke`   | `/venv/lib/python3.11/site-packages/click/core.py`       |

##### `CPyDef_black____format_str_once` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|     % | Samples | Callee                                                             | Location                                                                                         |
| ----: | ------: | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| 45.3% |     199 | `CPyDef_parsing___lib2to3_parse`                                   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 33.5% |     147 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__`    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 11.8% |      52 | `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  3.2% |      14 | `CPyDef_black___detect_target_versions`                            | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  2.5% |      11 | `CPyDef_lines___EmptyLineTracker___maybe_empty_lines`              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_black___format_str` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Callee                            | Location                                                                                         |
| -----: | ------: | --------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     337 | `CPyDef_black____format_str_once` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_driver___Driver___parse_string` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|     % | Samples | Callee                                  | Location                                                                                         |
| ----: | ------: | --------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 99.5% |     198 | `CPyDef_driver___Driver___parse_tokens` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_parsing___lib2to3_parse` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Callee                                  | Location                                                                                         |
| -----: | ------: | --------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     199 | `CPyDef_driver___Driver___parse_string` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_driver___Driver___parse_tokens` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|     % | Samples | Callee                                               | Location                                                                                         |
| ----: | ------: | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 54.5% |     108 | `CPyDef_parse___Parser___addtoken`                   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 30.8% |      61 | `CPyDef_driver___TokenProxy_____next__`              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  3.0% |       6 | `debug`                                              | `/usr/lib/python3.11/logging/__init__.py`                                                        |
|  0.5% |       1 | `0x7fdc4b08f340`                                     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  0.5% |       1 | `CPyDef_driver___Driver____partially_consume_prefix` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|      % | Samples | Callee                                                                              | Location                                                                                         |
| -----: | ------: | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     147 | `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__`     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  94.6% |     139 | `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__`        | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  93.9% |     138 | `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__`       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  91.8% |     135 | `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__`     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  57.8% |      85 | `CPyDef_linegen___visit_simple_stmt_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|     % | Samples | Callee                                                          | Location                                                                                         |
| ----: | ------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 98.6% |     145 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 10.9% |      16 | `nodes___visit_Visitor_gen_dealloc`                             | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  1.4% |       2 | `CPyDef_nodes___Visitor___visit`                                | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

|     % | Samples | Callee                   | Location                                                                                         |
| ----: | ------: | ------------------------ | ------------------------------------------------------------------------------------------------ |
| 20.0% |       3 | `realloc`                | `/usr/lib/x86_64-linux-gnu/libc.so.6`                                                            |
| 20.0% |       3 | `pytree___Leaf_traverse` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `__init__` (`<string>`)

|     % | Samples | Callee                                  | Location                                                                                         |
| ----: | ------: | --------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 33.3% |       4 | `__init__`                              | `<string>`                                                                                       |
|  8.3% |       1 | `lines___LinesBlock_set_previous_block` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  8.3% |       1 | `lines___LinesBlock_set_original_line`  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|     % | Samples | Callee                     | Location                                                                                         |
| ----: | ------: | -------------------------- | ------------------------------------------------------------------------------------------------ |
| 90.0% |       9 | `CPyInit_black`            | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 30.0% |       3 | `_find_and_load`           | `<frozen importlib._bootstrap>`                                                                  |
| 30.0% |       3 | `CPyInit_black___comments` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| 20.0% |       2 | `<module>`                 | `/venv/lib/python3.11/site-packages/click/core.py`                                               |
| 20.0% |       2 | `<module>`                 | `/venv/lib/python3.11/site-packages/click/__init__.py`                                           |

##### `create_module` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Callee                      | Location                        |
| -----: | ------: | --------------------------- | ------------------------------- |
| 100.0% |      10 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `module_from_spec` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee          | Location                                 |
| -----: | ------: | --------------- | ---------------------------------------- |
| 100.0% |      10 | `create_module` | `<frozen importlib._bootstrap_external>` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee             | Location                                 |
| -----: | ------: | ------------------ | ---------------------------------------- |
| 100.0% |      10 | `module_from_spec` | `<frozen importlib._bootstrap>`          |
|  50.0% |       5 | `exec_module`      | `<frozen importlib._bootstrap_external>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee           | Location                        |
| -----: | ------: | ---------------- | ------------------------------- |
| 100.0% |      10 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee                    | Location                        |
| -----: | ------: | ------------------------- | ------------------------------- |
| 100.0% |      10 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_get_module_details` (`<frozen runpy>`)

|      % | Samples | Callee                | Location                        |
| -----: | ------: | --------------------- | ------------------------------- |
| 100.0% |      10 | `_find_and_load`      | `<frozen importlib._bootstrap>` |
| 100.0% |      10 | `_get_module_details` | `<frozen runpy>`                |

##### `realloc` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|     % | Samples | Callee           | Location                              |
| ----: | ------: | ---------------- | ------------------------------------- |
| 66.7% |       6 | `0x7fdc4bcff462` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
| 11.1% |       1 | `0x7fdc4bcff422` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `debug` (`/usr/lib/python3.11/logging/__init__.py`)

|     % | Samples | Callee         | Location                                  |
| ----: | ------: | -------------- | ----------------------------------------- |
| 66.7% |       4 | `isEnabledFor` | `/usr/lib/python3.11/logging/__init__.py` |

##### `free` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|     % | Samples | Callee           | Location                              |
| ----: | ------: | ---------------- | ------------------------------------- |
| 16.7% |       1 | `0x7fdc4bcfd307` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
| 16.7% |       1 | `0x7fdc4bcfd386` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
| 16.7% |       1 | `0x7fdc4bcfd1cf` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
| 16.7% |       1 | `0x7fdc4bcfd2cf` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `0x7fdc4bcff462` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|     % | Samples | Callee           | Location                              |
| ----: | ------: | ---------------- | ------------------------------------- |
| 50.0% |       3 | `0x7fdc4bdb9d8a` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
| 50.0% |       3 | `0x7fdc4bdb9d8c` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `exec_module` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Callee                      | Location                                 |
| -----: | ------: | --------------------------- | ---------------------------------------- |
| 100.0% |       5 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`          |
|  60.0% |       3 | `get_code`                  | `<frozen importlib._bootstrap_external>` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py`)

|     % | Samples | Callee    | Location                              |
| ----: | ------: | --------- | ------------------------------------- |
| 75.0% |       3 | `compile` | `/usr/lib/python3.11/re/_compiler.py` |

##### `malloc` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|     % | Samples | Callee           | Location                              |
| ----: | ------: | ---------------- | ------------------------------------- |
| 25.0% |       1 | `0x7fdc4bcfe6e8` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
| 25.0% |       1 | `0x7fdc4bcfeae8` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `compile` (`/usr/lib/python3.11/re/_compiler.py`)

|     % | Samples | Callee  | Location                              |
| ----: | ------: | ------- | ------------------------------------- |
| 66.7% |       2 | `_code` | `/usr/lib/python3.11/re/_compiler.py` |
| 33.3% |       1 | `parse` | `/usr/lib/python3.11/re/_parser.py`   |

##### `get_code` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Callee              | Location                                 |
| -----: | ------: | ------------------- | ---------------------------------------- |
| 100.0% |       3 | `_compile_bytecode` | `<frozen importlib._bootstrap_external>` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee                      | Location                        |
| -----: | ------: | --------------------------- | ------------------------------- |
| 100.0% |       3 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `_code` (`/usr/lib/python3.11/re/_compiler.py`)

|     % | Samples | Callee     | Location                              |
| ----: | ------: | ---------- | ------------------------------------- |
| 50.0% |       1 | `_compile` | `/usr/lib/python3.11/re/_compiler.py` |

##### `0x7fdc4bf7fbd5` (`/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2`)

|      % | Samples | Callee           | Location                                         |
| -----: | ------: | ---------------- | ------------------------------------------------ |
| 100.0% |       1 | `0x7fdc4bf98ce7` | `/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2` |

##### `0x7fdc4bf800c5` (`/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2`)

|      % | Samples | Callee           | Location                                         |
| -----: | ------: | ---------------- | ------------------------------------------------ |
| 100.0% |       1 | `0x7fdc4bf7fbd5` | `/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2` |

##### `0x7fdc4bf83a55` (`/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2`)

|      % | Samples | Callee           | Location                                         |
| -----: | ------: | ---------------- | ------------------------------------------------ |
| 100.0% |       1 | `0x7fdc4bf800c5` | `/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2` |

##### `_dl_catch_exception` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Callee           | Location                                         |
| -----: | ------: | ---------------- | ------------------------------------------------ |
| 100.0% |       1 | `0x7fdc4bf83a55` | `/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2` |
| 100.0% |       1 | `0x7fdc4bf83216` | `/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2` |
| 100.0% |       1 | `0x7fdc4bcec4b8` | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |

##### `0x7fdc4bf83216` (`/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2`)

|      % | Samples | Callee                | Location                              |
| -----: | ------: | --------------------- | ------------------------------------- |
| 100.0% |       1 | `_dl_catch_exception` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `0x7fdc4bf83608` (`/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2`)

|      % | Samples | Callee                | Location                              |
| -----: | ------: | --------------------- | ------------------------------------- |
| 100.0% |       1 | `_dl_catch_exception` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `0x7fdc4bcec4b8` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Callee           | Location                                         |
| -----: | ------: | ---------------- | ------------------------------------------------ |
| 100.0% |       1 | `0x7fdc4bf83608` | `/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2` |

##### `_dl_catch_error` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Callee                | Location                              |
| -----: | ------: | --------------------- | ------------------------------------- |
| 100.0% |       1 | `_dl_catch_exception` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `0x7fdc4bcebfa7` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|      % | Samples | Callee            | Location                              |
| -----: | ------: | ----------------- | ------------------------------------- |
| 100.0% |       1 | `_dl_catch_error` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `CPyDef_black___format_file_contents` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_black___format_file_in_place` ← `CPyDef_black___reformat_one` ← `CPyPy_black___reformat_one` ← `CPyDef_black___main` ← `CPyPy_black___main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `CPyDef_black___patched_main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyPy_black___patched_main` ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_as_main` ← `0x7fdc4bc8e24a` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|    % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ---: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 4.7% |      23 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_driver___TokenProxy_____next__` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 3.3% |      16 | `CPyDef_driver___Driver___parse_tokens` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 3.1% |      15 | `CPyDef_parse___Parser___push` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_parse___Parser____addtoken` ← `CPyDef_parse___Parser___addtoken` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 3.1% |      15 | `CPyDef_parse___Parser____addtoken` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_parse___Parser___addtoken` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 2.1% |      10 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_driver___TokenProxy_____next__` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___assert_stable` ← `CPyDef_black___check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 1.9% |       9 | `parse` (`/usr/lib/python3.11/ast.py`) ← `CPyDef_parsing____parse_single_version` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_parsing___parse_ast` ← `CPyDef_black___assert_equivalent` ← `CPyDef_black___check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 1.6% |       8 | `CPyDef_pytree___convert` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_parse___Parser___shift` ← `CPyDef_parse___Parser____addtoken` ← `CPyDef_parse___Parser___addtoken` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 1.6% |       8 | `CPyDef_black___get_features_used` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_black___detect_target_versions` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 1.4% |       7 | `CPyDef_parse___Parser____addtoken` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_parse___Parser___addtoken` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___assert_stable` ← `CPyDef_black___check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 1.4% |       7 | `CPyDef_parse___Parser___pop` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_parse___Parser____addtoken` ← `CPyDef_parse___Parser___addtoken` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 1.4% |       7 | `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 1.2% |       6 | `CPyDef_nodes___whitespace` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_lines___Line___append` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_simple_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str` |
| 1.2% |       6 | `CPyDef_parse___Parser___pop` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_parse___Parser____addtoken` ← `CPyDef_parse___Parser___addtoken` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___assert_stable` ← `CPyDef_black___check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 1.0% |       5 | `CPyDef_parse___Parser___shift` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_parse___Parser____addtoken` ← `CPyDef_parse___Parser___addtoken` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___assert_stable` ← `CPyDef_black___check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 1.0% |       5 | `CPyDef_parse___Parser___shift` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_parse___Parser____addtoken` ← `CPyDef_parse___Parser___addtoken` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 1.0% |       5 | `CPyDef_pytree___convert` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_parse___Parser___pop` ← `CPyDef_parse___Parser____addtoken` ← `CPyDef_parse___Parser___addtoken` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 1.0% |       5 | `CPyDef_driver___Driver___parse_tokens` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___assert_stable` ← `CPyDef_black___check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 0.8% |       4 | `CPyDef_parsing____stringify_ast_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_parsing____stringify_ast_with_new_parent_gen_____mypyc_generator_helper__` ← `CPyDef_parsing____stringify_ast_gen_____mypyc_generator_helper__` ← `CPyDef_parsing____stringify_ast_with_new_parent_gen_____mypyc_generator_helper__` ← `CPyDef_parsing____stringify_ast_gen_____mypyc_generator_helper__` ← `CPyDef_parsing____stringify_ast_with_new_parent_gen_____mypyc_generator_helper__` ← `CPyDef_parsing____stringify_ast_gen_____mypyc_generator_helper__` ← `CPyDef_black___assert_equivalent` ← `CPyDef_black___check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 0.8% |       4 | `CPyDef_linegen____hugging_power_ops_line_to_string` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 0.8% |       4 | `CPyDef_parse___Parser___push` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_parse___Parser____addtoken` ← `CPyDef_parse___Parser___addtoken` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___assert_stable` ← `CPyDef_black___check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
