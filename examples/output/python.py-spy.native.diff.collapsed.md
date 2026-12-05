# Sampling profile diff

Collected 503 → 486 samples (-17 samples, -3.4%).

| Category         |  Change | Delta |             % |   Samples |
| ---------------- | ------: | ----: | ------------: | --------: |
| Third-party      |   -4.3% |   -19 | 87.9% → 87.0% | 442 → 423 |
| Standard library |  -32.5% |   -13 |   8.0% → 5.6% |   40 → 27 |
| Native           |  +44.4% |    +8 |   3.6% → 5.3% |   18 → 26 |
| Ours             | +233.3% |    +7 |   0.6% → 2.1% |    3 → 10 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
└── 501 → 486 samples (99.6% → 100.0%, self 2.8% → 3.9%) (unsymbolized) at /usr/lib/x86_64-linux-gnu/libc.so.6
    ├── 484 → 466 samples (96.2% → 95.9%) _run_module_as_main at <frozen runpy>
    │   ├── … 463 → 457 samples (92.0% → 94.0%) main at /venv/lib/python3.11/site-packages/click/core.py
    │   │   ├── … 463 → 453 samples (92.0% → 93.2%) CPyDef_black___format_file_contents at /venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so
    │   │   │   ├── 363 → 327 samples (72.2% → 67.3%) CPyDef_black___format_str
    │   │   │   │   └── 363 → 327 samples (72.2% → 67.3%) CPyDef_black____format_str_once
    │   │   │   │       ├── 149 → 123 samples (29.6% → 25.3%, self 5.4% → 4.9%, self 6.4% → 5.8% globally) CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__
    │   │   │   │       │   ├── … 46 → 43 samples (9.1% → 8.8%, self 1.0% → 0.8%, self 1.8% → 1.4% globally) CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__ at /venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so
    │   │   │   │       │   │   ├── 1 → 2 samples (0.2% → 0.4%, self 1.4% → 0.2% globally) CPyDef_linegen___line_LineGenerator_gen_____mypyc_generator_helper__
    │   │   │   │       │   │   │   └── 0 → 2 samples (0.0% → 0.4%, self 0.2% → 2.1% globally) __init__ at <string>
    │   │   │   │       │   │   └── 40 → 37 samples (8.0% → 7.6%) 4 more callees, led by (4.4% → 4.7%) CPyDef_lines___Line___append
    │   │   │   │       │   └── 76 → 56 samples (15.1% → 11.5%) 19 more callees, led by (3.0% → 2.3%) CPyDef_linegen___visit_STRING_LineGenerator_gen_____mypyc_generator_helper__ at /venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so
    │   │   │   │       ├── … 118 → 128 samples (23.5% → 26.3%, self 3.0% → 3.3%, self 3.6% → 4.3% globally) CPyDef_driver___Driver___parse_tokens at /venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so
    │   │   │   │       │   ├── 72 → 70 samples (14.3% → 14.4%) CPyDef_parse___Parser___addtoken
    │   │   │   │       │   │   └── 69 → 70 samples (13.7% → 14.4%, self 3.2% → 3.1%, self 4.0% → 4.5% globally) CPyDef_parse___Parser____addtoken
    │   │   │   │       │   │       ├── 25 → 22 samples (5.0% → 4.5%, self 3.0% → 3.1%, self 3.4% → 3.9% globally) CPyDef_parse___Parser___push
    │   │   │   │       │   │       │   ├── 4 → 1 sample (0.8% → 0.2%, self 7.0% → 8.6% globally) (unsymbolized)
    │   │   │   │       │   │       │   └── 6 samples (1.2%) 5 more callees, led by (0.2% → 0.8%) pytree___Leaf_traverse
    │   │   │   │       │   │       ├── 10 → 18 samples (2.0% → 3.7%, self 0.8% → 1.0%, self 1.0% → 2.1% globally) CPyDef_parse___Parser___shift
    │   │   │   │       │   │       │   └── 5 → 13 samples (1.0% → 2.7%, self 0.2% → 1.6%, self 0.2% → 2.9% globally) CPyDef_pytree___convert
    │   │   │   │       │   │       │       └── 4 → 5 samples (0.8% → 1.0%) 5 more callees, led by (0.8% → 0.2%) CPyDef_pytree___Leaf_____init__
    │   │   │   │       │   │       └── 18 → 15 samples (3.6% → 3.1%) 3 more callees, led by (3.2% → 2.7%) CPyDef_parse___Parser___pop
    │   │   │   │       │   └── 31 → 42 samples (6.2% → 8.6%) 3 more callees, led by (5.8% → 7.2%) CPyDef_driver___TokenProxy_____next__
    │   │   │   │       ├── 50 → 43 samples (9.9% → 8.8%, self 1.4%) CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__
    │   │   │   │       │   ├── … 20 → 14 samples (4.0% → 2.9%) CPyDef_linegen___run_transformer at /venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so
    │   │   │   │       │   │   ├── 12 → 6 samples (2.4% → 1.2%, self 2.4% → 1.0%, self 4.0% → 2.5% globally) CPy_AddTraceback
    │   │   │   │       │   │   └── 7 → 8 samples (1.4% → 1.6%) 6 more callees, led by (0.6% → 1.0%) CPyDef_linegen____rhs_transform_line_gen_____mypyc_generator_helper__
    │   │   │   │       │   └── 23 → 22 samples (4.6% → 4.5%) 9 more callees, led by (1.8% → 2.5%) CPyDef_linegen____hugging_power_ops_line_to_string
    │   │   │   │       └── 44 → 32 samples (8.7% → 6.6%) 6 more callees, led by (2.2% → 2.3%) CPyDef_black___detect_target_versions
    │   │   │   └── 100 → 126 samples (19.9% → 25.9%) CPyDef_black___check_stability_and_equivalence
    │   │   │       ├── 69 → 96 samples (13.7% → 19.8%) CPyDef_black___assert_stable
    │   │   │       │   └── 69 → 96 samples (13.7% → 19.8%) CPyDef_black____format_str_once
    │   │   │       │       └── 69 → 96 samples (13.7% → 19.8%) 8 more callees, led by (4.4% → 11.5%) CPyDef_parsing___lib2to3_parse
    │   │   │       └── 31 → 30 samples (6.2%) CPyDef_black___assert_equivalent
    │   │   │           ├── … 17 → 12 samples (3.4% → 2.5%, self 3.2% → 1.9%) parse at /usr/lib/python3.11/ast.py
    │   │   │           │   └── 0 → 3 samples (0.0% → 0.6%, self 0.6% → 1.9% globally) pytree___Leaf_traverse at /venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so
    │   │   │           └── 13 → 18 samples (2.6% → 3.7%) 2 more callees, led by (2.6% → 3.5%) CPyDef_parsing____stringify_ast_gen_____mypyc_generator_helper__
    │   │   └── 0 → 4 samples (0.0% → 0.8%) make_context …
    │   └── 21 → 9 samples (4.2% → 1.9%) _get_module_details …
    └── 3 → 1 sample (0.6% → 0.2%) 4 more callees, led by (0.0% → 0.2%) (unsymbolized) at /usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2
```

## Hottest functions

### Self samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|   Change | Delta |           % | Samples | Function                                                             | Location                                                                                         |
| -------: | ----: | ----------: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +1300.0% |   +13 | 0.2% → 2.9% |  1 → 14 | `CPyDef_pytree___convert`                                            | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +900.0% |    +9 | 0.2% → 2.1% |  1 → 10 | `__init__`                                                           | `<string>`                                                                                       |
|   +20.0% |    +7 | 7.0% → 8.6% | 35 → 42 | `(unsymbolized)`                                                     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|   +22.2% |    +6 | 5.4% → 6.8% | 27 → 33 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +200.0% |    +6 | 0.6% → 1.9% |   3 → 9 | `pytree___Leaf_traverse`                                             | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|   +35.7% |    +5 | 2.8% → 3.9% | 14 → 19 | `(unsymbolized)`                                                     | `/usr/lib/x86_64-linux-gnu/libc.so.6`                                                            |
|  +100.0% |    +5 | 1.0% → 2.1% |  5 → 10 | `CPyDef_parse___Parser___shift`                                      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|   +57.1% |    +4 | 1.4% → 2.3% |  7 → 11 | `CPyDef_black___get_features_used`                                   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|      new |    +4 | 0.0% → 0.8% |   0 → 4 | `CPyDef_driver___TokenProxy_____next__`                              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|      new |    +4 | 0.0% → 0.8% |   0 → 4 | `isEnabledFor`                                                       | `/usr/lib/python3.11/logging/__init__.py`                                                        |
|   +42.9% |    +3 | 1.4% → 2.1% |  7 → 10 | `CPyDef_nodes___whitespace`                                          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|   +16.7% |    +3 | 3.6% → 4.3% | 18 → 21 | `CPyDef_driver___Driver___parse_tokens`                              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +300.0% |    +3 | 0.2% → 0.8% |   1 → 4 | `CPyDef_linegen____hugging_power_ops_line_to_string`                 | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|   +42.9% |    +3 | 1.4% → 2.1% |  7 → 10 | `CPyDef_parsing____stringify_ast_gen_____mypyc_generator_helper__`   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|      new |    +3 | 0.0% → 0.6% |   0 → 3 | `nodes___visit_default_Visitor_env_dealloc`                          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|      new |    +3 | 0.0% → 0.6% |   0 → 3 | `CPyDef_brackets___is_split_before_delimiter`                        | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|   +11.8% |    +2 | 3.4% → 3.9% | 17 → 19 | `CPyDef_parse___Parser___push`                                       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|   +10.0% |    +2 | 4.0% → 4.5% | 20 → 22 | `CPyDef_parse___Parser____addtoken`                                  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|      new |    +2 | 0.0% → 0.4% |   0 → 2 | `nodes___visit_Visitor_env_dealloc`                                  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|      new |    +2 | 0.0% → 0.4% |   0 → 2 | `free`                                                               | `/usr/lib/x86_64-linux-gnu/libc.so.6`                                                            |

##### Third-party

|   Change | Delta |           % | Samples | Function                                                             | Location                                                                                         |
| -------: | ----: | ----------: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +1300.0% |   +13 | 0.2% → 2.9% |  1 → 14 | `CPyDef_pytree___convert`                                            | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|   +20.0% |    +7 | 7.0% → 8.6% | 35 → 42 | `(unsymbolized)`                                                     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|   +22.2% |    +6 | 5.4% → 6.8% | 27 → 33 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +200.0% |    +6 | 0.6% → 1.9% |   3 → 9 | `pytree___Leaf_traverse`                                             | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +100.0% |    +5 | 1.0% → 2.1% |  5 → 10 | `CPyDef_parse___Parser___shift`                                      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|   +57.1% |    +4 | 1.4% → 2.3% |  7 → 11 | `CPyDef_black___get_features_used`                                   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|      new |    +4 | 0.0% → 0.8% |   0 → 4 | `CPyDef_driver___TokenProxy_____next__`                              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|   +42.9% |    +3 | 1.4% → 2.1% |  7 → 10 | `CPyDef_nodes___whitespace`                                          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|   +16.7% |    +3 | 3.6% → 4.3% | 18 → 21 | `CPyDef_driver___Driver___parse_tokens`                              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +300.0% |    +3 | 0.2% → 0.8% |   1 → 4 | `CPyDef_linegen____hugging_power_ops_line_to_string`                 | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|   +42.9% |    +3 | 1.4% → 2.1% |  7 → 10 | `CPyDef_parsing____stringify_ast_gen_____mypyc_generator_helper__`   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|      new |    +3 | 0.0% → 0.6% |   0 → 3 | `nodes___visit_default_Visitor_env_dealloc`                          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|      new |    +3 | 0.0% → 0.6% |   0 → 3 | `CPyDef_brackets___is_split_before_delimiter`                        | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|   +11.8% |    +2 | 3.4% → 3.9% | 17 → 19 | `CPyDef_parse___Parser___push`                                       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|   +10.0% |    +2 | 4.0% → 4.5% | 20 → 22 | `CPyDef_parse___Parser____addtoken`                                  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|      new |    +2 | 0.0% → 0.4% |   0 → 2 | `nodes___visit_Visitor_env_dealloc`                                  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|      new |    +2 | 0.0% → 0.4% |   0 → 2 | `CPyDef_lines___LinesBlock___all_lines`                              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +200.0% |    +2 | 0.2% → 0.6% |   1 → 3 | `CPyDef_nodes___wrap_in_parentheses`                                 | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +200.0% |    +2 | 0.2% → 0.6% |   1 → 3 | `CPyDef_nodes___Visitor___visit_default`                             | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +200.0% |    +2 | 0.2% → 0.6% |   1 → 3 | `CPyTagged_StealAsObject`                                            | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### Standard library

| Change | Delta |           % | Samples | Function            | Location                                  |
| -----: | ----: | ----------: | ------: | ------------------- | ----------------------------------------- |
|    new |    +4 | 0.0% → 0.8% |   0 → 4 | `isEnabledFor`      | `/usr/lib/python3.11/logging/__init__.py` |
|    new |    +2 | 0.0% → 0.4% |   0 → 2 | `_subx`             | `/usr/lib/python3.11/re/__init__.py`      |
| +50.0% |    +1 | 0.4% → 0.6% |   2 → 3 | `_compile_bytecode` | `<frozen importlib._bootstrap_external>`  |
|    new |    +1 | 0.0% → 0.2% |   0 → 1 | `_compile`          | `/usr/lib/python3.11/re/__init__.py`      |
|    new |    +1 | 0.0% → 0.2% |   0 → 1 | `_code`             | `/usr/lib/python3.11/re/_compiler.py`     |
|    new |    +1 | 0.0% → 0.2% |   0 → 1 | `decode`            | `<frozen codecs>`                         |
|    new |    +1 | 0.0% → 0.2% |   0 → 1 | `_create_fn`        | `/usr/lib/python3.11/dataclasses.py`      |

##### Native

|  Change | Delta |           % | Samples | Function         | Location                                         |
| ------: | ----: | ----------: | ------: | ---------------- | ------------------------------------------------ |
|  +35.7% |    +5 | 2.8% → 3.9% | 14 → 19 | `(unsymbolized)` | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
|     new |    +2 | 0.0% → 0.4% |   0 → 2 | `free`           | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
| +100.0% |    +1 | 0.2% → 0.4% |   1 → 2 | `malloc`         | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
| +100.0% |    +1 | 0.2% → 0.4% |   1 → 2 | `realloc`        | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
|     new |    +1 | 0.0% → 0.2% |   0 → 1 | `(unsymbolized)` | `/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2` |

##### Ours

|  Change | Delta |           % | Samples | Function   | Location   |
| ------: | ----: | ----------: | ------: | ---------- | ---------- |
| +900.0% |    +9 | 0.2% → 2.1% |  1 → 10 | `__init__` | `<string>` |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % | Samples | Function                                                                        | Location                                                                                         |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -40.0% |    -8 | 4.0% → 2.5% | 20 → 12 | `CPy_AddTraceback`                                                              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -43.8% |    -7 | 3.2% → 1.9% |  16 → 9 | `parse`                                                                         | `/usr/lib/python3.11/ast.py`                                                                     |
|  -42.9% |    -6 | 2.8% → 1.6% |  14 → 8 | `CPyDef_comments___generate_comments_gen_____mypyc_generator_helper__`          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -85.7% |    -6 | 1.4% → 0.2% |   7 → 1 | `CPyDef_linegen___line_LineGenerator_gen_____mypyc_generator_helper__`          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -5 | 1.0% → 0.0% |   5 → 0 | `CPyDef_nodes___make_simple_prefix`                                             | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -12.5% |    -4 | 6.4% → 5.8% | 32 → 28 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__`                 | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -4 | 0.8% → 0.0% |   4 → 0 | `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__`    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -4 | 0.8% → 0.0% |   4 → 0 | `CPyDef_brackets___BracketTracker___mark`                                       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -75.0% |    -3 | 0.8% → 0.2% |   4 → 1 | `CPyDef_comments___normalize_trailing_prefix`                                   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -75.0% |    -3 | 0.8% → 0.2% |   4 → 1 | `pytree___Leaf_clear`                                                           | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -37.5% |    -3 | 1.6% → 1.0% |   8 → 5 | `CPyDef_lines___Line_____str__`                                                 | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -75.0% |    -3 | 0.8% → 0.2% |   4 → 1 | `CPyDict_Build`                                                                 | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -3 | 0.6% → 0.0% |   3 → 0 | `CPyDef_strings___assert_is_leaf_string`                                        | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -22.2% |    -2 | 1.8% → 1.4% |   9 → 7 | `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -66.7% |    -2 | 0.6% → 0.2% |   3 → 1 | `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__`         | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -2 | 0.4% → 0.0% |   2 → 0 | `CPyDef_black____format_str_once`                                               | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -2 | 0.4% → 0.0% |   2 → 0 | `CPyDef_lines___Line_____bool__`                                                | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -66.7% |    -2 | 0.6% → 0.2% |   3 → 1 | `CPyDef_pytree___leaves_Base_gen_____mypyc_generator_helper__`                  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -2 | 0.4% → 0.0% |   2 → 0 | `CPyDef_linegen___run_transformer`                                              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -2 | 0.4% → 0.0% |   2 → 0 | `CPyDef_strings___normalize_string_quotes`                                      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### Third-party

|  Change | Delta |           % | Samples | Function                                                                        | Location                                                                                         |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -40.0% |    -8 | 4.0% → 2.5% | 20 → 12 | `CPy_AddTraceback`                                                              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -42.9% |    -6 | 2.8% → 1.6% |  14 → 8 | `CPyDef_comments___generate_comments_gen_____mypyc_generator_helper__`          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -85.7% |    -6 | 1.4% → 0.2% |   7 → 1 | `CPyDef_linegen___line_LineGenerator_gen_____mypyc_generator_helper__`          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -5 | 1.0% → 0.0% |   5 → 0 | `CPyDef_nodes___make_simple_prefix`                                             | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -12.5% |    -4 | 6.4% → 5.8% | 32 → 28 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__`                 | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -4 | 0.8% → 0.0% |   4 → 0 | `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__`    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -4 | 0.8% → 0.0% |   4 → 0 | `CPyDef_brackets___BracketTracker___mark`                                       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -75.0% |    -3 | 0.8% → 0.2% |   4 → 1 | `CPyDef_comments___normalize_trailing_prefix`                                   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -75.0% |    -3 | 0.8% → 0.2% |   4 → 1 | `pytree___Leaf_clear`                                                           | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -37.5% |    -3 | 1.6% → 1.0% |   8 → 5 | `CPyDef_lines___Line_____str__`                                                 | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -75.0% |    -3 | 0.8% → 0.2% |   4 → 1 | `CPyDict_Build`                                                                 | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -3 | 0.6% → 0.0% |   3 → 0 | `CPyDef_strings___assert_is_leaf_string`                                        | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -22.2% |    -2 | 1.8% → 1.4% |   9 → 7 | `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -66.7% |    -2 | 0.6% → 0.2% |   3 → 1 | `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__`         | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -2 | 0.4% → 0.0% |   2 → 0 | `CPyDef_black____format_str_once`                                               | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -2 | 0.4% → 0.0% |   2 → 0 | `CPyDef_lines___Line_____bool__`                                                | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -66.7% |    -2 | 0.6% → 0.2% |   3 → 1 | `CPyDef_pytree___leaves_Base_gen_____mypyc_generator_helper__`                  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -2 | 0.4% → 0.0% |   2 → 0 | `CPyDef_linegen___run_transformer`                                              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -2 | 0.4% → 0.0% |   2 → 0 | `CPyDef_strings___normalize_string_quotes`                                      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -2 | 0.4% → 0.0% |   2 → 0 | `CPyDef_linegen___visit_DEDENT_LineGenerator_gen_____mypyc_generator_helper__`  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### Standard library

|  Change | Delta |           % | Samples | Function                    | Location                                      |
| ------: | ----: | ----------: | ------: | --------------------------- | --------------------------------------------- |
|  -43.8% |    -7 | 3.2% → 1.9% |  16 → 9 | `parse`                     | `/usr/lib/python3.11/ast.py`                  |
| removed |    -2 | 0.4% → 0.0% |   2 → 0 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`               |
|  -66.7% |    -2 | 0.6% → 0.2% |   3 → 1 | `__hash__`                  | `/usr/lib/python3.11/enum.py`                 |
|  -66.7% |    -2 | 0.6% → 0.2% |   3 → 1 | `_parse`                    | `/usr/lib/python3.11/re/_parser.py`           |
| removed |    -2 | 0.4% → 0.0% |   2 → 0 | `split`                     | `/usr/lib/python3.11/re/__init__.py`          |
| removed |    -1 | 0.2% → 0.0% |   1 → 0 | `__prepare__`               | `/usr/lib/python3.11/enum.py`                 |
| removed |    -1 | 0.2% → 0.0% |   1 → 0 | `update_wrapper`            | `/usr/lib/python3.11/functools.py`            |
| removed |    -1 | 0.2% → 0.0% |   1 → 0 | `namedtuple`                | `/usr/lib/python3.11/collections/__init__.py` |
|  -50.0% |    -1 | 0.4% → 0.2% |   2 → 1 | `_compile`                  | `/usr/lib/python3.11/re/_compiler.py`         |
| removed |    -1 | 0.2% → 0.0% |   1 → 0 | `get_data`                  | `<frozen importlib._bootstrap_external>`      |
| removed |    -1 | 0.2% → 0.0% |   1 → 0 | `find_spec`                 | `<frozen importlib._bootstrap_external>`      |
| removed |    -1 | 0.2% → 0.0% |   1 → 0 | `_get_module_lock`          | `<frozen importlib._bootstrap>`               |
| removed |    -1 | 0.2% → 0.0% |   1 → 0 | `<module>`                  | `/usr/lib/python3.11/base64.py`               |
| removed |    -1 | 0.2% → 0.0% |   1 → 0 | `_bytes_to_codes`           | `/usr/lib/python3.11/re/_compiler.py`         |

##### Native

|  Change | Delta |           % | Samples | Function        | Location                              |
| ------: | ----: | ----------: | ------: | --------------- | ------------------------------------- |
| removed |    -1 | 0.2% → 0.0% |   1 → 0 | `__libc_malloc` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
| removed |    -1 | 0.2% → 0.0% |   1 → 0 | `tcgetattr`     | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### Ours

|  Change | Delta |           % | Samples | Function         | Location |
| ------: | ----: | ----------: | ------: | ---------------- | -------- |
| removed |    -2 | 0.4% → 0.0% |   2 → 0 | `0x7ffdae94da29` | `[vdso]` |

#### Lines

Lines with the largest change in contribution to each function's self samples.

##### `__init__` (`<string>`)

|  Change | Delta |              % | Samples | Location     |
| ------: | ----: | -------------: | ------: | ------------ |
| +300.0% |    +3 | 100.0% → 40.0% |   1 → 4 | `<string>:6` |
|     new |    +2 |   0.0% → 20.0% |   0 → 2 | `<string>:3` |
|     new |    +2 |   0.0% → 20.0% |   0 → 2 | `<string>:7` |
|     new |    +1 |   0.0% → 10.0% |   0 → 1 | `<string>:4` |
|     new |    +1 |   0.0% → 10.0% |   0 → 1 | `<string>:8` |

##### `isEnabledFor` (`/usr/lib/python3.11/logging/__init__.py`)

| Change | Delta |             % | Samples | Location                                       |
| -----: | ----: | ------------: | ------: | ---------------------------------------------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `/usr/lib/python3.11/logging/__init__.py:1742` |

##### `_subx` (`/usr/lib/python3.11/re/__init__.py`)

| Change | Delta |            % | Samples | Location                                 |
| -----: | ----: | -----------: | ------: | ---------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `/usr/lib/python3.11/re/__init__.py:315` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `/usr/lib/python3.11/re/__init__.py:317` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |      % | Samples | Location                                     |
| -----: | ----: | -----: | ------: | -------------------------------------------- |
| +50.0% |    +1 | 100.0% |   2 → 3 | `<frozen importlib._bootstrap_external>:729` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py`)

| Change | Delta |             % | Samples | Location                                 |
| -----: | ----: | ------------: | ------: | ---------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `/usr/lib/python3.11/re/__init__.py:274` |

##### `_code` (`/usr/lib/python3.11/re/_compiler.py`)

| Change | Delta |             % | Samples | Location                                  |
| -----: | ----: | ------------: | ------: | ----------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `/usr/lib/python3.11/re/_compiler.py:580` |

##### `decode` (`<frozen codecs>`)

| Change | Delta |             % | Samples | Location              |
| -----: | ----: | ------------: | ------: | --------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<frozen codecs>:322` |

##### `_create_fn` (`/usr/lib/python3.11/dataclasses.py`)

| Change | Delta |             % | Samples | Location                                 |
| -----: | ----: | ------------: | ------: | ---------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `/usr/lib/python3.11/dataclasses.py:433` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

| Change | Delta |      % | Samples | Location                        |
| -----: | ----: | -----: | ------: | ------------------------------- |
| -43.8% |    -7 | 100.0% |  16 → 9 | `/usr/lib/python3.11/ast.py:50` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|  Change | Delta |             % | Samples | Location                            |
| ------: | ----: | ------------: | ------: | ----------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `<frozen importlib._bootstrap>:241` |

##### `__hash__` (`/usr/lib/python3.11/enum.py`)

| Change | Delta |      % | Samples | Location                           |
| -----: | ----: | -----: | ------: | ---------------------------------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `/usr/lib/python3.11/enum.py:1229` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py`)

|  Change | Delta |            % | Samples | Location                                |
| ------: | ----: | -----------: | ------: | --------------------------------------- |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `/usr/lib/python3.11/re/_parser.py:512` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `/usr/lib/python3.11/re/_parser.py:525` |

##### `split` (`/usr/lib/python3.11/re/__init__.py`)

|  Change | Delta |             % | Samples | Location                                 |
| ------: | ----: | ------------: | ------: | ---------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `/usr/lib/python3.11/re/__init__.py:206` |

##### `__prepare__` (`/usr/lib/python3.11/enum.py`)

|  Change | Delta |             % | Samples | Location                          |
| ------: | ----: | ------------: | ------: | --------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `/usr/lib/python3.11/enum.py:473` |

##### `update_wrapper` (`/usr/lib/python3.11/functools.py`)

|  Change | Delta |             % | Samples | Location                              |
| ------: | ----: | ------------: | ------: | ------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `/usr/lib/python3.11/functools.py:56` |

##### `namedtuple` (`/usr/lib/python3.11/collections/__init__.py`)

|  Change | Delta |             % | Samples | Location                                          |
| ------: | ----: | ------------: | ------: | ------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `/usr/lib/python3.11/collections/__init__.py:434` |

##### `_compile` (`/usr/lib/python3.11/re/_compiler.py`)

|  Change | Delta |             % | Samples | Location                                  |
| ------: | ----: | ------------: | ------: | ----------------------------------------- |
| removed |    -1 |  50.0% → 0.0% |   1 → 0 | `/usr/lib/python3.11/re/_compiler.py:57`  |
| removed |    -1 |  50.0% → 0.0% |   1 → 0 | `/usr/lib/python3.11/re/_compiler.py:103` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `/usr/lib/python3.11/re/_compiler.py:56`  |

##### `get_data` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |             % | Samples | Location                                      |
| ------: | ----: | ------------: | ------: | --------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<frozen importlib._bootstrap_external>:1130` |

##### `find_spec` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |             % | Samples | Location                                      |
| ------: | ----: | ------------: | ------: | --------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<frozen importlib._bootstrap_external>:1643` |

##### `_get_module_lock` (`<frozen importlib._bootstrap>`)

|  Change | Delta |             % | Samples | Location                            |
| ------: | ----: | ------------: | ------: | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<frozen importlib._bootstrap>:196` |

##### `<module>` (`/usr/lib/python3.11/base64.py`)

|  Change | Delta |             % | Samples | Location                            |
| ------: | ----: | ------------: | ------: | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `/usr/lib/python3.11/base64.py:265` |

##### `_bytes_to_codes` (`/usr/lib/python3.11/re/_compiler.py`)

|  Change | Delta |             % | Samples | Location                                  |
| ------: | ----: | ------------: | ------: | ----------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `/usr/lib/python3.11/re/_compiler.py:389` |

#### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `CPyDef_pytree___convert` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |              % | Samples | Caller                          | Location                                                                                         |
| ------: | ----: | -------------: | ------: | ------------------------------- | ------------------------------------------------------------------------------------------------ |
| +800.0% |    +8 | 100.0% → 64.3% |   1 → 9 | `CPyDef_parse___Parser___shift` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|     new |    +5 |   0.0% → 35.7% |   0 → 5 | `CPyDef_parse___Parser___pop`   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `__init__` (`<string>`)

|  Change | Delta |              % | Samples | Caller                                                                 | Location                                                                                         |
| ------: | ----: | -------------: | ------: | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|     new |    +4 |   0.0% → 40.0% |   0 → 4 | `__init__`                                                             | `<string>`                                                                                       |
|     new |    +3 |   0.0% → 30.0% |   0 → 3 | `CPyDef_linegen___line_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| +100.0% |    +1 | 100.0% → 20.0% |   1 → 2 | `CPyDef_lines___LinesBlock___all_lines`                                | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|     new |    +1 |   0.0% → 10.0% |   0 → 1 | `CPyDef_lines___Line___clone`                                          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `(unsymbolized)` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |            % | Samples | Caller                                                         | Location                                                                                         |
| ------: | ----: | -----------: | ------: | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +300.0% |    +3 |  2.9% → 9.5% |   1 → 4 | `CPyDef_parse___Parser____addtoken`                            | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| +200.0% |    +2 |  2.9% → 7.1% |   1 → 3 | `CPyDef_parse___Parser___pop`                                  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -2 |  5.7% → 0.0% |   2 → 0 | `comments___generate_comments_env_dealloc`                     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -50.0% |    -2 | 11.4% → 4.8% |   4 → 2 | `CPyDef_parse___Parser___push`                                 | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -2 |  5.7% → 0.0% |   2 → 0 | `CPyDef_pytree___leaves_Base_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % | Samples | Caller                                  | Location                                                                                         |
| -----: | ----: | -----: | ------: | --------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +22.2% |    +6 | 100.0% | 27 → 33 | `CPyDef_driver___TokenProxy_____next__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `pytree___Leaf_traverse` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |             % | Samples | Caller                              | Location                                                                                         |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| +300.0% |    +3 | 33.3% → 44.4% |   1 → 4 | `CPyDef_parse___Parser___push`      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|     new |    +3 |  0.0% → 33.3% |   0 → 3 | `parse`                             | `/usr/lib/python3.11/ast.py`                                                                     |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `CPyDef_parse___Parser____addtoken` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `(unsymbolized)`                    | `/usr/lib/x86_64-linux-gnu/libc.so.6`                                                            |
|     new |    +1 |  0.0% → 11.1% |   0 → 1 | `CPyDef_pytree___convert`           | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `(unsymbolized)` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|  Change | Delta |            % | Samples | Caller                                                               | Location                                                                                         |
| ------: | ----: | -----------: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +600.0% |    +6 | 7.1% → 36.8% |   1 → 7 | `(unsymbolized)`                                                     | `/usr/lib/x86_64-linux-gnu/libc.so.6`                                                            |
|     new |    +4 | 0.0% → 21.1% |   0 → 4 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| +300.0% |    +3 | 7.1% → 21.1% |   1 → 4 | `free`                                                               | `/usr/lib/x86_64-linux-gnu/libc.so.6`                                                            |
| removed |    -1 |  7.1% → 0.0% |   1 → 0 | `CPyDef_pytree___Leaf___leaves`                                      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -1 |  7.1% → 0.0% |   1 → 0 | `CPyDef_linegen___normalize_invisible_parens`                        | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_parse___Parser___shift` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |      % | Samples | Caller                              | Location                                                                                         |
| ------: | ----: | -----: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| +100.0% |    +5 | 100.0% |  5 → 10 | `CPyDef_parse___Parser____addtoken` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_black___get_features_used` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % | Samples | Caller                                  | Location                                                                                         |
| -----: | ----: | -----: | ------: | --------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +57.1% |    +4 | 100.0% |  7 → 11 | `CPyDef_black___detect_target_versions` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_driver___TokenProxy_____next__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |             % | Samples | Caller                                  | Location                                                                                         |
| -----: | ----: | ------------: | ------: | --------------------------------------- | ------------------------------------------------------------------------------------------------ |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `CPyDef_driver___Driver___parse_tokens` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `isEnabledFor` (`/usr/lib/python3.11/logging/__init__.py`)

| Change | Delta |             % | Samples | Caller  | Location                                  |
| -----: | ----: | ------------: | ------: | ------- | ----------------------------------------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `debug` | `/usr/lib/python3.11/logging/__init__.py` |

##### `CPyDef_nodes___whitespace` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % | Samples | Caller                         | Location                                                                                         |
| -----: | ----: | -----: | ------: | ------------------------------ | ------------------------------------------------------------------------------------------------ |
| +42.9% |    +3 | 100.0% |  7 → 10 | `CPyDef_lines___Line___append` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_driver___Driver___parse_tokens` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % | Samples | Caller                                  | Location                                                                                         |
| -----: | ----: | -----: | ------: | --------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +16.7% |    +3 | 100.0% | 18 → 21 | `CPyDef_driver___Driver___parse_string` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_linegen____hugging_power_ops_line_to_string` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |      % | Samples | Caller                                                             | Location                                                                                         |
| ------: | ----: | -----: | ------: | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| +300.0% |    +3 | 100.0% |   1 → 4 | `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_parsing____stringify_ast_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % | Samples | Caller                                                                             | Location                                                                                         |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +42.9% |    +3 | 100.0% |  7 → 10 | `CPyDef_parsing____stringify_ast_with_new_parent_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `nodes___visit_default_Visitor_env_dealloc` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |             % | Samples | Caller                                      | Location                                                                                         |
| -----: | ----: | ------------: | ------: | ------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `nodes___visit_default_Visitor_gen_dealloc` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_brackets___is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |             % | Samples | Caller                                    | Location                                                                                         |
| -----: | ----: | ------------: | ------: | ----------------------------------------- | ------------------------------------------------------------------------------------------------ |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `CPyDef_brackets___BracketTracker___mark` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_parse___Parser___push` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % | Samples | Caller                              | Location                                                                                         |
| -----: | ----: | -----: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| +11.8% |    +2 | 100.0% | 17 → 19 | `CPyDef_parse___Parser____addtoken` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_parse___Parser____addtoken` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % | Samples | Caller                             | Location                                                                                         |
| -----: | ----: | -----: | ------: | ---------------------------------- | ------------------------------------------------------------------------------------------------ |
| +10.0% |    +2 | 100.0% | 20 → 22 | `CPyDef_parse___Parser___addtoken` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `nodes___visit_Visitor_env_dealloc` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |             % | Samples | Caller                              | Location                                                                                         |
| -----: | ----: | ------------: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `nodes___visit_Visitor_gen_dealloc` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `free` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

| Change | Delta |            % | Samples | Caller                                                               | Location                                                                                         |
| -----: | ----: | -----------: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `CPyDef_strings___sub_twice`                                         | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_lines___LinesBlock___all_lines` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |             % | Samples | Caller                            | Location                                                                                         |
| -----: | ----: | ------------: | ------: | --------------------------------- | ------------------------------------------------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `CPyDef_black____format_str_once` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_nodes___wrap_in_parentheses` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |      % | Samples | Caller                                        | Location                                                                                         |
| ------: | ----: | -----: | ------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +200.0% |    +2 | 100.0% |   1 → 3 | `CPyDef_linegen___normalize_invisible_parens` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_nodes___Visitor___visit_default` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |      % | Samples | Caller                                                                          | Location                                                                                         |
| ------: | ----: | -----: | ------: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +200.0% |    +2 | 100.0% |   1 → 3 | `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyTagged_StealAsObject` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |             % | Samples | Caller                                                               | Location                                                                                         |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|     new |    +2 |  0.0% → 66.7% |   0 → 2 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `CPyDef_nodes___whitespace`                                          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|     new |    +1 |  0.0% → 33.3% |   0 → 1 | `CPyDef_parsing____stringify_ast_gen_____mypyc_generator_helper__`   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `_subx` (`/usr/lib/python3.11/re/__init__.py`)

| Change | Delta |             % | Samples | Caller                       | Location                                                                                         |
| -----: | ----: | ------------: | ------: | ---------------------------- | ------------------------------------------------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `CPyDef_strings___sub_twice` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |      % | Samples | Caller     | Location                                 |
| -----: | ----: | -----: | ------: | ---------- | ---------------------------------------- |
| +50.0% |    +1 | 100.0% |   2 → 3 | `get_code` | `<frozen importlib._bootstrap_external>` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py`)

| Change | Delta |             % | Samples | Caller   | Location                             |
| -----: | ----: | ------------: | ------: | -------- | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `search` | `/usr/lib/python3.11/re/__init__.py` |

##### `_code` (`/usr/lib/python3.11/re/_compiler.py`)

| Change | Delta |             % | Samples | Caller    | Location                              |
| -----: | ----: | ------------: | ------: | --------- | ------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `compile` | `/usr/lib/python3.11/re/_compiler.py` |

##### `decode` (`<frozen codecs>`)

| Change | Delta |             % | Samples | Caller                                                               | Location                                                                                         |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `_create_fn` (`/usr/lib/python3.11/dataclasses.py`)

| Change | Delta |             % | Samples | Caller     | Location                             |
| -----: | ----: | ------------: | ------: | ---------- | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_init_fn` | `/usr/lib/python3.11/dataclasses.py` |

##### `malloc` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

| Change | Delta |            % | Samples | Caller          | Location                                                                                         |
| -----: | ----: | -----------: | ------: | --------------- | ------------------------------------------------------------------------------------------------ |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `list_pop_impl` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `realloc` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|  Change | Delta |             % | Samples | Caller                         | Location                                                                                         |
| ------: | ----: | ------------: | ------: | ------------------------------ | ------------------------------------------------------------------------------------------------ |
|     new |    +2 | 0.0% → 100.0% |   0 → 2 | `list_pop_impl`                | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `CPyDef_parse___Parser___push` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `(unsymbolized)` (`/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2`)

| Change | Delta |             % | Samples | Caller           | Location                                         |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `(unsymbolized)` | `/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2` |

##### `CPy_AddTraceback` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |             % | Samples | Caller                                                             | Location                                                                                         |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
|  -58.3% |    -7 | 60.0% → 41.7% |  12 → 5 | `CPyDef_linegen___run_transformer`                                 | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -2 |  10.0% → 0.0% |   2 → 0 | `CPyDef_linegen____hugging_power_ops_line_to_string`               | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| +100.0% |    +2 | 10.0% → 33.3% |   2 → 4 | `CPyDef_trans___hug_power_op_gen_____mypyc_generator_helper__`     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| +100.0% |    +1 |  5.0% → 16.7% |   1 → 2 | `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -50.0% |    -1 |  10.0% → 8.3% |   2 → 1 | `CPyDef_lines___Line___is_def`                                     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

| Change | Delta |      % | Samples | Caller                                   | Location                                                                                         |
| -----: | ----: | -----: | ------: | ---------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -43.8% |    -7 | 100.0% |  16 → 9 | `CPyDef_parsing____parse_single_version` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_comments___generate_comments_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % | Samples | Caller                                                                          | Location                                                                                         |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -42.9% |    -6 | 100.0% |  14 → 8 | `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_linegen___line_LineGenerator_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |              % | Samples | Caller                                                                              | Location                                                                                         |
| ------: | ----: | -------------: | ------: | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| removed |    -2 |   28.6% → 0.0% |   2 → 0 | `CPyDef_linegen___visit_simple_stmt_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -1 |   14.3% → 0.0% |   1 → 0 | `CPyDef_linegen___visit_DEDENT_LineGenerator_gen_____mypyc_generator_helper__`      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -1 |   14.3% → 0.0% |   1 → 0 | `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__`        | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -1 |   14.3% → 0.0% |   1 → 0 | `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__`     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -50.0% |    -1 | 28.6% → 100.0% |   2 → 1 | `CPyDef_linegen___visit_INDENT_LineGenerator_gen_____mypyc_generator_helper__`      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_nodes___make_simple_prefix` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |             % | Samples | Caller                                        | Location                                                                                         |
| ------: | ----: | ------------: | ------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `CPyDef_comments___normalize_trailing_prefix` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |             % | Samples | Caller                                                                          | Location                                                                                         |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -21.7% |    -5 | 71.9% → 64.3% | 23 → 18 | `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__`         | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| +80.0% |    +4 | 15.6% → 32.1% |   5 → 9 | `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__`    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -75.0% |    -3 |  12.5% → 3.6% |   4 → 1 | `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |             % | Samples | Caller                                                          | Location                                                                                         |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_brackets___BracketTracker___mark` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |             % | Samples | Caller                         | Location                                                                                         |
| ------: | ----: | ------------: | ------: | ------------------------------ | ------------------------------------------------------------------------------------------------ |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `CPyDef_lines___Line___append` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_comments___normalize_trailing_prefix` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % | Samples | Caller                                                                 | Location                                                                                         |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -75.0% |    -3 | 100.0% |   4 → 1 | `CPyDef_comments___generate_comments_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `pytree___Leaf_clear` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |             % | Samples | Caller                         | Location                                                                                         |
| ------: | ----: | ------------: | ------: | ------------------------------ | ------------------------------------------------------------------------------------------------ |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `pytree___Leaf_dealloc`        | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `CPyDef_parse___Parser___push` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_lines___Line_____str__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |             % | Samples | Caller                            | Location                                                                                         |
| -----: | ----: | ------------: | ------: | --------------------------------- | ------------------------------------------------------------------------------------------------ |
| -66.7% |    -4 | 75.0% → 40.0% |   6 → 2 | `CPyDef_black____format_str_once` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| +50.0% |    +1 | 25.0% → 60.0% |   2 → 3 | `CPyDef_lines___line_to_string`   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDict_Build` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |            % | Samples | Caller                                                                 | Location                                                                                         |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| removed |    -3 | 75.0% → 0.0% |   3 → 0 | `CPyDef_linegen___line_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_strings___assert_is_leaf_string` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |             % | Samples | Caller                               | Location                                                                                         |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ------------------------------------------------------------------------------------------------ |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `CPyDef_strings___get_string_prefix` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |             % | Samples | Caller                                                                         | Location                                                                                         |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
|  -42.9% |    -3 | 77.8% → 57.1% |   7 → 4 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__`                | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|     new |    +2 |  0.0% → 28.6% |   0 → 2 | `CPyDef_linegen___visit_INDENT_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -1 |  11.1% → 0.0% |   1 → 0 | `CPyDef_linegen___visit_power_LineGenerator_gen_____mypyc_generator_helper__`  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % | Samples | Caller                                                                          | Location                                                                                         |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -66.7% |    -2 | 100.0% |   3 → 1 | `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_black____format_str_once` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |             % | Samples | Caller                      | Location                                                                                         |
| ------: | ----: | ------------: | ------: | --------------------------- | ------------------------------------------------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `CPyDef_black___format_str` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_lines___Line_____bool__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |            % | Samples | Caller                                       | Location                                                                                         |
| ------: | ----: | -----------: | ------: | -------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `CPyDef_lines___Line___is_class_paren_empty` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `CPyDef_lines___Line_____str__`              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_pytree___leaves_Base_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |             % | Samples | Caller                                                         | Location                                                                                         |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `CPyDef_pytree___leaves_Base_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `CPyDef_lines___Line___append_comment`                         | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_linegen___run_transformer` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |             % | Samples | Caller                                                             | Location                                                                                         |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_strings___normalize_string_quotes` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |             % | Samples | Caller                                                                         | Location                                                                                         |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `CPyDef_linegen___visit_STRING_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_linegen___visit_DEDENT_LineGenerator_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |             % | Samples | Caller                                                          | Location                                                                                         |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|  Change | Delta |            % | Samples | Caller          | Location                                 |
| ------: | ----: | -----------: | ------: | --------------- | ---------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `exec_module`   | `<frozen importlib._bootstrap_external>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `create_module` | `<frozen importlib._bootstrap>`          |

##### `__hash__` (`/usr/lib/python3.11/enum.py`)

| Change | Delta |      % | Samples | Caller                              | Location                                                                                         |
| -----: | ----: | -----: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| -66.7% |    -2 | 100.0% |   3 → 1 | `CPyDef_mode___Mode_____contains__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py`)

| Change | Delta |      % | Samples | Caller       | Location                            |
| -----: | ----: | -----: | ------: | ------------ | ----------------------------------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `_parse_sub` | `/usr/lib/python3.11/re/_parser.py` |

##### `split` (`/usr/lib/python3.11/re/__init__.py`)

|  Change | Delta |             % | Samples | Caller                            | Location                                                                                         |
| ------: | ----: | ------------: | ------: | --------------------------------- | ------------------------------------------------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `CPyDef_comments___list_comments` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `__prepare__` (`/usr/lib/python3.11/enum.py`)

|  Change | Delta |             % | Samples | Caller     | Location                                             |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<module>` | `/venv/lib/python3.11/site-packages/click/_utils.py` |

##### `update_wrapper` (`/usr/lib/python3.11/functools.py`)

|  Change | Delta |             % | Samples | Caller           | Location                            |
| ------: | ----: | ------------: | ------: | ---------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `contextmanager` | `/usr/lib/python3.11/contextlib.py` |

##### `namedtuple` (`/usr/lib/python3.11/collections/__init__.py`)

|  Change | Delta |             % | Samples | Caller     | Location                           |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<module>` | `/usr/lib/python3.11/traceback.py` |

##### `_compile` (`/usr/lib/python3.11/re/_compiler.py`)

| Change | Delta |      % | Samples | Caller     | Location                              |
| -----: | ----: | -----: | ------: | ---------- | ------------------------------------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `_compile` | `/usr/lib/python3.11/re/_compiler.py` |

##### `get_data` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |             % | Samples | Caller     | Location                                 |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `get_code` | `<frozen importlib._bootstrap_external>` |

##### `find_spec` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |             % | Samples | Caller      | Location                                 |
| ------: | ----: | ------------: | ------: | ----------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `_get_spec` | `<frozen importlib._bootstrap_external>` |

##### `_get_module_lock` (`<frozen importlib._bootstrap>`)

|  Change | Delta |             % | Samples | Caller      | Location                        |
| ------: | ----: | ------------: | ------: | ----------- | ------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `__enter__` | `<frozen importlib._bootstrap>` |

##### `<module>` (`/usr/lib/python3.11/base64.py`)

|  Change | Delta |             % | Samples | Caller                      | Location                        |
| ------: | ----: | ------------: | ------: | --------------------------- | ------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `_bytes_to_codes` (`/usr/lib/python3.11/re/_compiler.py`)

|  Change | Delta |             % | Samples | Caller              | Location                              |
| ------: | ----: | ------------: | ------: | ------------------- | ------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `_optimize_charset` | `/usr/lib/python3.11/re/_compiler.py` |

##### `__libc_malloc` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|  Change | Delta |             % | Samples | Caller                                     | Location                                                                                         |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `CPyDef_strings___normalize_string_prefix` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `tcgetattr` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|  Change | Delta |             % | Samples | Caller   | Location                              |
| ------: | ----: | ------------: | ------: | -------- | ------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `isatty` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `0x7ffdae94da29` (`[vdso]`)

|  Change | Delta |             % | Samples | Caller          | Location                              |
| ------: | ----: | ------------: | ------: | --------------- | ------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `clock_gettime` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

### Total samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |   Samples | Function                                                             | Location                                                                                         |
| ------: | ----: | ------------: | --------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  +40.1% |   +57 | 28.2% → 40.9% | 142 → 199 | `CPyDef_driver___Driver___parse_string`                              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +40.1% |   +57 | 28.2% → 40.9% | 142 → 199 | `CPyDef_parsing___lib2to3_parse`                                     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +39.4% |   +56 | 28.2% → 40.7% | 142 → 198 | `CPyDef_driver___Driver___parse_tokens`                              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +28.6% |   +30 | 20.9% → 27.8% | 105 → 135 | `CPyDef_black___check_stability_and_equivalence`                     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +39.7% |   +29 | 14.5% → 21.0% |  73 → 102 | `CPyDef_black___assert_stable`                                       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +69.4% |   +25 |  7.2% → 12.6% |   36 → 61 | `CPyDef_driver___TokenProxy_____next__`                              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +29.6% |   +24 | 16.1% → 21.6% |  81 → 105 | `CPyDef_parse___Parser____addtoken`                                  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +28.6% |   +24 | 16.7% → 22.2% |  84 → 108 | `CPyDef_parse___Parser___addtoken`                                   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +61.1% |   +22 |  7.2% → 11.9% |   36 → 58 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| +154.5% |   +17 |   2.2% → 5.8% |   11 → 28 | `CPyDef_parse___Parser___shift`                                      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| +187.5% |   +15 |   1.6% → 4.7% |    8 → 23 | `CPyDef_pytree___convert`                                            | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| +300.0% |    +9 |   0.6% → 2.5% |    3 → 12 | `__init__`                                                           | `<string>`                                                                                       |
|  +20.0% |    +7 |   7.0% → 8.6% |   35 → 42 | `(unsymbolized)`                                                     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| +700.0% |    +7 |   0.2% → 1.6% |     1 → 8 | `nodes___visit_default_Visitor_env_dealloc`                          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| +233.3% |    +7 |   0.6% → 2.1% |    3 → 10 | `nodes___visit_default_Visitor_gen_dealloc`                          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| +350.0% |    +7 |   0.4% → 1.9% |     2 → 9 | `realloc`                                                            | `/usr/lib/x86_64-linux-gnu/libc.so.6`                                                            |
|  +46.2% |    +6 |   2.6% → 3.9% |   13 → 19 | `nodes___visit_Visitor_env_dealloc`                                  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| +200.0% |    +6 |   0.6% → 1.9% |     3 → 9 | `pytree___Leaf_traverse`                                             | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| +500.0% |    +5 |   0.2% → 1.2% |     1 → 6 | `free`                                                               | `/usr/lib/x86_64-linux-gnu/libc.so.6`                                                            |
|     new |    +5 |   0.0% → 1.0% |     0 → 5 | `list_pop_impl`                                                      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### Third-party

|  Change | Delta |             % |   Samples | Function                                                             | Location                                                                                         |
| ------: | ----: | ------------: | --------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  +40.1% |   +57 | 28.2% → 40.9% | 142 → 199 | `CPyDef_driver___Driver___parse_string`                              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +40.1% |   +57 | 28.2% → 40.9% | 142 → 199 | `CPyDef_parsing___lib2to3_parse`                                     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +39.4% |   +56 | 28.2% → 40.7% | 142 → 198 | `CPyDef_driver___Driver___parse_tokens`                              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +28.6% |   +30 | 20.9% → 27.8% | 105 → 135 | `CPyDef_black___check_stability_and_equivalence`                     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +39.7% |   +29 | 14.5% → 21.0% |  73 → 102 | `CPyDef_black___assert_stable`                                       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +69.4% |   +25 |  7.2% → 12.6% |   36 → 61 | `CPyDef_driver___TokenProxy_____next__`                              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +29.6% |   +24 | 16.1% → 21.6% |  81 → 105 | `CPyDef_parse___Parser____addtoken`                                  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +28.6% |   +24 | 16.7% → 22.2% |  84 → 108 | `CPyDef_parse___Parser___addtoken`                                   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +61.1% |   +22 |  7.2% → 11.9% |   36 → 58 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| +154.5% |   +17 |   2.2% → 5.8% |   11 → 28 | `CPyDef_parse___Parser___shift`                                      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| +187.5% |   +15 |   1.6% → 4.7% |    8 → 23 | `CPyDef_pytree___convert`                                            | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +20.0% |    +7 |   7.0% → 8.6% |   35 → 42 | `(unsymbolized)`                                                     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| +700.0% |    +7 |   0.2% → 1.6% |     1 → 8 | `nodes___visit_default_Visitor_env_dealloc`                          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| +233.3% |    +7 |   0.6% → 2.1% |    3 → 10 | `nodes___visit_default_Visitor_gen_dealloc`                          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +46.2% |    +6 |   2.6% → 3.9% |   13 → 19 | `nodes___visit_Visitor_env_dealloc`                                  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| +200.0% |    +6 |   0.6% → 1.9% |     3 → 9 | `pytree___Leaf_traverse`                                             | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|     new |    +5 |   0.0% → 1.0% |     0 → 5 | `list_pop_impl`                                                      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|     new |    +5 |   0.0% → 1.0% |     0 → 5 | `CPyDef_brackets___is_split_before_delimiter`                        | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|   +0.8% |    +4 | 93.8% → 97.9% | 472 → 476 | `main`                                                               | `/venv/lib/python3.11/site-packages/click/core.py`                                               |
|   +0.8% |    +4 | 93.8% → 97.9% | 472 → 476 | `__call__`                                                           | `/venv/lib/python3.11/site-packages/click/core.py`                                               |

##### Standard library

|  Change | Delta |             % |   Samples | Function            | Location                                  |
| ------: | ----: | ------------: | --------: | ------------------- | ----------------------------------------- |
|   +0.8% |    +4 | 93.8% → 97.9% | 472 → 476 | `_run_code`         | `<frozen runpy>`                          |
| +200.0% |    +4 |   0.4% → 1.2% |     2 → 6 | `debug`             | `/usr/lib/python3.11/logging/__init__.py` |
|     new |    +4 |   0.0% → 0.8% |     0 → 4 | `isEnabledFor`      | `/usr/lib/python3.11/logging/__init__.py` |
|     new |    +2 |   0.0% → 0.4% |     0 → 2 | `_subx`             | `/usr/lib/python3.11/re/__init__.py`      |
|  +50.0% |    +1 |   0.4% → 0.6% |     2 → 3 | `_compile_bytecode` | `<frozen importlib._bootstrap_external>`  |
|     new |    +1 |   0.0% → 0.2% |     0 → 1 | `match`             | `/usr/lib/python3.11/re/__init__.py`      |
|     new |    +1 |   0.0% → 0.2% |     0 → 1 | `search`            | `/usr/lib/python3.11/re/__init__.py`      |
|     new |    +1 |   0.0% → 0.2% |     0 → 1 | `<module>`          | `/usr/lib/python3.11/inspect.py`          |
|     new |    +1 |   0.0% → 0.2% |     0 → 1 | `<module>`          | `/usr/lib/python3.11/dataclasses.py`      |
|     new |    +1 |   0.0% → 0.2% |     0 → 1 | `decode`            | `<frozen codecs>`                         |
|     new |    +1 |   0.0% → 0.2% |     0 → 1 | `_create_fn`        | `/usr/lib/python3.11/dataclasses.py`      |
|     new |    +1 |   0.0% → 0.2% |     0 → 1 | `_init_fn`          | `/usr/lib/python3.11/dataclasses.py`      |
|     new |    +1 |   0.0% → 0.2% |     0 → 1 | `_process_class`    | `/usr/lib/python3.11/dataclasses.py`      |
|     new |    +1 |   0.0% → 0.2% |     0 → 1 | `wrap`              | `/usr/lib/python3.11/dataclasses.py`      |
|     new |    +1 |   0.0% → 0.2% |     0 → 1 | `dataclass`         | `/usr/lib/python3.11/dataclasses.py`      |
|     new |    +1 |   0.0% → 0.2% |     0 → 1 | `<module>`          | `/usr/lib/python3.11/tomllib/_re.py`      |
|     new |    +1 |   0.0% → 0.2% |     0 → 1 | `<module>`          | `/usr/lib/python3.11/tomllib/_parser.py`  |
|     new |    +1 |   0.0% → 0.2% |     0 → 1 | `<module>`          | `/usr/lib/python3.11/tomllib/__init__.py` |

##### Native

|  Change | Delta |           % | Samples | Function              | Location                                         |
| ------: | ----: | ----------: | ------: | --------------------- | ------------------------------------------------ |
| +350.0% |    +7 | 0.4% → 1.9% |   2 → 9 | `realloc`             | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
| +500.0% |    +5 | 0.2% → 1.2% |   1 → 6 | `free`                | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
| +100.0% |    +2 | 0.4% → 0.8% |   2 → 4 | `malloc`              | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
|     new |    +1 | 0.0% → 0.2% |   0 → 1 | `(unsymbolized)`      | `/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2` |
|     new |    +1 | 0.0% → 0.2% |   0 → 1 | `_dl_catch_exception` | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
|     new |    +1 | 0.0% → 0.2% |   0 → 1 | `_dl_catch_error`     | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
|     new |    +1 | 0.0% → 0.2% |   0 → 1 | `dlopen`              | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |

##### Ours

|  Change | Delta |           % | Samples | Function   | Location   |
| ------: | ----: | ----------: | ------: | ---------- | ---------- |
| +300.0% |    +9 | 0.6% → 2.5% |  3 → 12 | `__init__` | `<string>` |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

| Change | Delta |              % |   Samples | Function                                                                            | Location                                                                                         |
| -----: | ----: | -------------: | --------: | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -23.2% |   -42 |  36.0% → 28.6% | 181 → 139 | `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__`        | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -22.4% |   -39 |  34.6% → 27.8% | 174 → 135 | `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__`     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -20.5% |   -38 |  36.8% → 30.2% | 185 → 147 | `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__`     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -20.5% |   -38 |  36.8% → 30.2% | 185 → 147 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__`                     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -20.5% |   -38 |  36.8% → 30.2% | 185 → 147 | `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__`             | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -20.7% |   -36 |  34.6% → 28.4% | 174 → 138 | `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__`       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -8.2% |   -30 |  73.0% → 69.3% | 367 → 337 | `CPyDef_black___format_str`                                                         | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -30.2% |   -16 |   10.5% → 7.6% |   53 → 37 | `CPyDef_linegen___visit_power_LineGenerator_gen_____mypyc_generator_helper__`       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -3.0% |   -15 | 99.6% → 100.0% | 501 → 486 | `(unsymbolized)`                                                                    | `/usr/lib/x86_64-linux-gnu/libc.so.6`                                                            |
| -56.0% |   -14 |    5.0% → 2.3% |   25 → 11 | `CPyDef_comments___generate_comments_gen_____mypyc_generator_helper__`              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -14.1% |   -14 |  19.7% → 17.5% |   99 → 85 | `CPyDef_linegen___visit_simple_stmt_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -56.5% |   -13 |    4.6% → 2.1% |   23 → 10 | `_call_with_frames_removed`                                                         | `<frozen importlib._bootstrap>`                                                                  |
| -56.5% |   -13 |    4.6% → 2.1% |   23 → 10 | `_load_unlocked`                                                                    | `<frozen importlib._bootstrap>`                                                                  |
| -56.5% |   -13 |    4.6% → 2.1% |   23 → 10 | `_find_and_load_unlocked`                                                           | `<frozen importlib._bootstrap>`                                                                  |
| -56.5% |   -13 |    4.6% → 2.1% |   23 → 10 | `_find_and_load`                                                                    | `<frozen importlib._bootstrap>`                                                                  |
| -56.5% |   -13 |    4.6% → 2.1% |   23 → 10 | `create_module`                                                                     | `<frozen importlib._bootstrap_external>`                                                         |
| -56.5% |   -13 |    4.6% → 2.1% |   23 → 10 | `module_from_spec`                                                                  | `<frozen importlib._bootstrap>`                                                                  |
| -56.5% |   -13 |    4.6% → 2.1% |   23 → 10 | `_get_module_details`                                                               | `<frozen runpy>`                                                                                 |
| -57.1% |   -12 |    4.2% → 1.9% |    21 → 9 | `CPyDef_black_____top_level__`                                                      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -57.1% |   -12 |    4.2% → 1.9% |    21 → 9 | `CPyInit_black`                                                                     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### Third-party

| Change | Delta |             % |   Samples | Function                                                                            | Location                                                                                         |
| -----: | ----: | ------------: | --------: | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -23.2% |   -42 | 36.0% → 28.6% | 181 → 139 | `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__`        | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -22.4% |   -39 | 34.6% → 27.8% | 174 → 135 | `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__`     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -20.5% |   -38 | 36.8% → 30.2% | 185 → 147 | `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__`     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -20.5% |   -38 | 36.8% → 30.2% | 185 → 147 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__`                     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -20.5% |   -38 | 36.8% → 30.2% | 185 → 147 | `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__`             | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -20.7% |   -36 | 34.6% → 28.4% | 174 → 138 | `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__`       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -8.2% |   -30 | 73.0% → 69.3% | 367 → 337 | `CPyDef_black___format_str`                                                         | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -30.2% |   -16 |  10.5% → 7.6% |   53 → 37 | `CPyDef_linegen___visit_power_LineGenerator_gen_____mypyc_generator_helper__`       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -56.0% |   -14 |   5.0% → 2.3% |   25 → 11 | `CPyDef_comments___generate_comments_gen_____mypyc_generator_helper__`              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -14.1% |   -14 | 19.7% → 17.5% |   99 → 85 | `CPyDef_linegen___visit_simple_stmt_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -57.1% |   -12 |   4.2% → 1.9% |    21 → 9 | `CPyDef_black_____top_level__`                                                      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -57.1% |   -12 |   4.2% → 1.9% |    21 → 9 | `CPyInit_black`                                                                     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -81.8% |    -9 |   2.2% → 0.4% |    11 → 2 | `CPyImport_ImportMany`                                                              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -29.6% |    -8 |   5.4% → 3.9% |   27 → 19 | `CPyDef_linegen___run_transformer`                                                  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -13.3% |    -8 | 11.9% → 10.7% |   60 → 52 | `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__`                  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -53.3% |    -8 |   3.0% → 1.4% |    15 → 7 | `CPyImport_ImportFromMany`                                                          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -80.0% |    -8 |   2.0% → 0.4% |    10 → 2 | `CPyDef_nodes_____top_level__`                                                      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -80.0% |    -8 |   2.0% → 0.4% |    10 → 2 | `CPyInit_black___nodes`                                                             | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -70.0% |    -7 |   2.0% → 0.6% |    10 → 3 | `CPyDef_comments___normalize_trailing_prefix`                                       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -70.0% |    -7 |   2.0% → 0.6% |    10 → 3 | `CPyDef_comments_____top_level__`                                                   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### Standard library

|  Change | Delta |              % |   Samples | Function                    | Location                                 |
| ------: | ----: | -------------: | --------: | --------------------------- | ---------------------------------------- |
|  -56.5% |   -13 |    4.6% → 2.1% |   23 → 10 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`          |
|  -56.5% |   -13 |    4.6% → 2.1% |   23 → 10 | `_load_unlocked`            | `<frozen importlib._bootstrap>`          |
|  -56.5% |   -13 |    4.6% → 2.1% |   23 → 10 | `_find_and_load_unlocked`   | `<frozen importlib._bootstrap>`          |
|  -56.5% |   -13 |    4.6% → 2.1% |   23 → 10 | `_find_and_load`            | `<frozen importlib._bootstrap>`          |
|  -56.5% |   -13 |    4.6% → 2.1% |   23 → 10 | `create_module`             | `<frozen importlib._bootstrap_external>` |
|  -56.5% |   -13 |    4.6% → 2.1% |   23 → 10 | `module_from_spec`          | `<frozen importlib._bootstrap>`          |
|  -56.5% |   -13 |    4.6% → 2.1% |   23 → 10 | `_get_module_details`       | `<frozen runpy>`                         |
|  -66.7% |   -10 |    3.0% → 1.0% |    15 → 5 | `exec_module`               | `<frozen importlib._bootstrap_external>` |
|   -1.8% |    -9 | 98.4% → 100.0% | 495 → 486 | `_run_module_as_main`       | `<frozen runpy>`                         |
|  -62.5% |    -5 |    1.6% → 0.6% |     8 → 3 | `_handle_fromlist`          | `<frozen importlib._bootstrap>`          |
|  -66.7% |    -4 |    1.2% → 0.4% |     6 → 2 | `compile`                   | `/usr/lib/python3.11/re/__init__.py`     |
|  -50.0% |    -3 |    1.2% → 0.6% |     6 → 3 | `compile`                   | `/usr/lib/python3.11/re/_compiler.py`    |
| removed |    -3 |    0.6% → 0.0% |     3 → 0 | `get_data`                  | `<frozen importlib._bootstrap_external>` |
|  -11.8% |    -2 |    3.4% → 3.1% |   17 → 15 | `parse`                     | `/usr/lib/python3.11/ast.py`             |
|  -40.0% |    -2 |    1.0% → 0.6% |     5 → 3 | `get_code`                  | `<frozen importlib._bootstrap_external>` |
|  -66.7% |    -2 |    0.6% → 0.2% |     3 → 1 | `__hash__`                  | `/usr/lib/python3.11/enum.py`            |
|  -66.7% |    -2 |    0.6% → 0.2% |     3 → 1 | `_parse`                    | `/usr/lib/python3.11/re/_parser.py`      |
|  -66.7% |    -2 |    0.6% → 0.2% |     3 → 1 | `_parse_sub`                | `/usr/lib/python3.11/re/_parser.py`      |
|  -66.7% |    -2 |    0.6% → 0.2% |     3 → 1 | `parse`                     | `/usr/lib/python3.11/re/_parser.py`      |
|  -33.3% |    -2 |    1.2% → 0.8% |     6 → 4 | `_compile`                  | `/usr/lib/python3.11/re/__init__.py`     |

##### Native

|  Change | Delta |              % |   Samples | Function         | Location                              |
| ------: | ----: | -------------: | --------: | ---------------- | ------------------------------------- |
|   -3.0% |   -15 | 99.6% → 100.0% | 501 → 486 | `(unsymbolized)` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
| removed |    -2 |    0.4% → 0.0% |     2 → 0 | `clock_gettime`  | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
| removed |    -1 |    0.2% → 0.0% |     1 → 0 | `__libc_malloc`  | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
| removed |    -1 |    0.2% → 0.0% |     1 → 0 | `tcgetattr`      | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
| removed |    -1 |    0.2% → 0.0% |     1 → 0 | `isatty`         | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### Ours

|  Change | Delta |           % | Samples | Function         | Location |
| ------: | ----: | ----------: | ------: | ---------------- | -------- |
| removed |    -2 | 0.4% → 0.0% |   2 → 0 | `0x7ffdae94da29` | `[vdso]` |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `CPyDef_driver___Driver___parse_string` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % |   Samples | Caller                           | Location                                                                                         |
| -----: | ----: | -----: | --------: | -------------------------------- | ------------------------------------------------------------------------------------------------ |
| +40.1% |   +57 | 100.0% | 142 → 199 | `CPyDef_parsing___lib2to3_parse` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_parsing___lib2to3_parse` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % |   Samples | Caller                            | Location                                                                                         |
| -----: | ----: | -----: | --------: | --------------------------------- | ------------------------------------------------------------------------------------------------ |
| +40.1% |   +57 | 100.0% | 142 → 199 | `CPyDef_black____format_str_once` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_driver___Driver___parse_tokens` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % |   Samples | Caller                                  | Location                                                                                         |
| -----: | ----: | -----: | --------: | --------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +39.4% |   +56 | 100.0% | 142 → 198 | `CPyDef_driver___Driver___parse_string` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_black___check_stability_and_equivalence` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % |   Samples | Caller                                | Location                                                                                         |
| -----: | ----: | -----: | --------: | ------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +28.6% |   +30 | 100.0% | 105 → 135 | `CPyDef_black___format_file_contents` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_black___assert_stable` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % |  Samples | Caller                                           | Location                                                                                         |
| -----: | ----: | -----: | -------: | ------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| +39.7% |   +29 | 100.0% | 73 → 102 | `CPyDef_black___check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_driver___TokenProxy_____next__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % | Samples | Caller                                  | Location                                                                                         |
| -----: | ----: | -----: | ------: | --------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +69.4% |   +25 | 100.0% | 36 → 61 | `CPyDef_driver___Driver___parse_tokens` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_parse___Parser____addtoken` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % |  Samples | Caller                             | Location                                                                                         |
| -----: | ----: | -----: | -------: | ---------------------------------- | ------------------------------------------------------------------------------------------------ |
| +29.6% |   +24 | 100.0% | 81 → 105 | `CPyDef_parse___Parser___addtoken` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_parse___Parser___addtoken` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % |  Samples | Caller                                  | Location                                                                                         |
| -----: | ----: | -----: | -------: | --------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +28.6% |   +24 | 100.0% | 84 → 108 | `CPyDef_driver___Driver___parse_tokens` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |              % | Samples | Caller                                     | Location                                                                                         |
| -----: | ----: | -------------: | ------: | ------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| +58.3% |   +21 | 100.0% → 98.3% | 36 → 57 | `CPyDef_driver___TokenProxy_____next__`    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|    new |    +1 |    0.0% → 1.7% |   0 → 1 | `CPyDef_pgen___ParserGenerator___gettoken` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_parse___Parser___shift` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |      % | Samples | Caller                              | Location                                                                                         |
| ------: | ----: | -----: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| +154.5% |   +17 | 100.0% | 11 → 28 | `CPyDef_parse___Parser____addtoken` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_pytree___convert` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |             % | Samples | Caller                          | Location                                                                                         |
| ------: | ----: | ------------: | ------: | ------------------------------- | ------------------------------------------------------------------------------------------------ |
| +240.0% |   +12 | 62.5% → 73.9% |  5 → 17 | `CPyDef_parse___Parser___shift` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| +100.0% |    +3 | 37.5% → 26.1% |   3 → 6 | `CPyDef_parse___Parser___pop`   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `__init__` (`<string>`)

|  Change | Delta |             % | Samples | Caller                                                                 | Location                                                                                         |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +500.0% |    +5 | 33.3% → 50.0% |   1 → 6 | `CPyDef_linegen___line_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| +300.0% |    +3 |         33.3% |   1 → 4 | `__init__`                                                             | `<string>`                                                                                       |
| +100.0% |    +1 | 33.3% → 16.7% |   1 → 2 | `CPyDef_lines___LinesBlock___all_lines`                                | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| +100.0% |    +1 | 33.3% → 16.7% |   1 → 2 | `CPyDef_lines___EmptyLineTracker___maybe_empty_lines`                  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|     new |    +1 |   0.0% → 8.3% |   0 → 1 | `CPyDef_linegen___bracket_split_build_line`                            | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `(unsymbolized)` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |            % | Samples | Caller                                                         | Location                                                                                         |
| ------: | ----: | -----------: | ------: | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +300.0% |    +3 |  2.9% → 9.5% |   1 → 4 | `CPyDef_parse___Parser____addtoken`                            | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| +200.0% |    +2 |  2.9% → 7.1% |   1 → 3 | `CPyDef_parse___Parser___pop`                                  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -2 |  5.7% → 0.0% |   2 → 0 | `comments___generate_comments_env_dealloc`                     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -50.0% |    -2 | 11.4% → 4.8% |   4 → 2 | `CPyDef_parse___Parser___push`                                 | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -2 |  5.7% → 0.0% |   2 → 0 | `CPyDef_pytree___leaves_Base_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `nodes___visit_default_Visitor_env_dealloc` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |      % | Samples | Caller                                      | Location                                                                                         |
| ------: | ----: | -----: | ------: | ------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +700.0% |    +7 | 100.0% |   1 → 8 | `nodes___visit_default_Visitor_gen_dealloc` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `nodes___visit_default_Visitor_gen_dealloc` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |      % | Samples | Caller                                            | Location                                                                                         |
| ------: | ----: | -----: | ------: | ------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +233.3% |    +7 | 100.0% |  3 → 10 | `linegen___visit_default_LineGenerator_env_clear` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `realloc` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

| Change | Delta |              % | Samples | Caller                                                               | Location                                                                                         |
| -----: | ----: | -------------: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|    new |    +3 |   0.0% → 33.3% |   0 → 3 | `parse`                                                              | `/usr/lib/python3.11/ast.py`                                                                     |
|    new |    +3 |   0.0% → 33.3% |   0 → 3 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|    new |    +2 |   0.0% → 22.2% |   0 → 2 | `list_pop_impl`                                                      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -50.0% |    -1 | 100.0% → 11.1% |   2 → 1 | `CPyDef_parse___Parser___push`                                       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `nodes___visit_Visitor_env_dealloc` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % | Samples | Caller                              | Location                                                                                         |
| -----: | ----: | -----: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| +46.2% |    +6 | 100.0% | 13 → 19 | `nodes___visit_Visitor_gen_dealloc` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `pytree___Leaf_traverse` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |             % | Samples | Caller                              | Location                                                                                         |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| +300.0% |    +3 | 33.3% → 44.4% |   1 → 4 | `CPyDef_parse___Parser___push`      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|     new |    +3 |  0.0% → 33.3% |   0 → 3 | `parse`                             | `/usr/lib/python3.11/ast.py`                                                                     |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `CPyDef_parse___Parser____addtoken` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `(unsymbolized)`                    | `/usr/lib/x86_64-linux-gnu/libc.so.6`                                                            |
|     new |    +1 |  0.0% → 11.1% |   0 → 1 | `CPyDef_pytree___convert`           | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `free` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|  Change | Delta |              % | Samples | Caller                                                               | Location                                                                                         |
| ------: | ----: | -------------: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +300.0% |    +3 | 100.0% → 66.7% |   1 → 4 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|     new |    +1 |   0.0% → 16.7% |   0 → 1 | `CPyDef_strings___sub_twice`                                         | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|     new |    +1 |   0.0% → 16.7% |   0 → 1 | `CPyDef_strings___normalize_string_prefix`                           | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `list_pop_impl` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |            % | Samples | Caller                                                                       | Location                                                                                         |
| -----: | ----: | -----------: | ------: | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|    new |    +4 | 0.0% → 80.0% |   0 → 4 | `CPyDef_lines___EmptyLineTracker____maybe_empty_lines`                       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `CPyDef_brackets___BracketTracker___maybe_decrement_after_for_loop_variable` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_brackets___is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |             % | Samples | Caller                                    | Location                                                                                         |
| -----: | ----: | ------------: | ------: | ----------------------------------------- | ------------------------------------------------------------------------------------------------ |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `CPyDef_brackets___BracketTracker___mark` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py`)

| Change | Delta |      % |   Samples | Caller     | Location                                           |
| -----: | ----: | -----: | --------: | ---------- | -------------------------------------------------- |
|  +0.8% |    +4 | 100.0% | 472 → 476 | `__call__` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py`)

| Change | Delta |      % |   Samples | Caller                        | Location                                                                                         |
| -----: | ----: | -----: | --------: | ----------------------------- | ------------------------------------------------------------------------------------------------ |
|  +0.8% |    +4 | 100.0% | 472 → 476 | `CPyDef_black___patched_main` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `_run_code` (`<frozen runpy>`)

| Change | Delta |      % |   Samples | Caller                | Location         |
| -----: | ----: | -----: | --------: | --------------------- | ---------------- |
|  +0.8% |    +4 | 100.0% | 472 → 476 | `_run_module_as_main` | `<frozen runpy>` |

##### `debug` (`/usr/lib/python3.11/logging/__init__.py`)

|  Change | Delta |      % | Samples | Caller                                  | Location                                                                                         |
| ------: | ----: | -----: | ------: | --------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +200.0% |    +4 | 100.0% |   2 → 6 | `CPyDef_driver___Driver___parse_tokens` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `isEnabledFor` (`/usr/lib/python3.11/logging/__init__.py`)

| Change | Delta |             % | Samples | Caller  | Location                                  |
| -----: | ----: | ------------: | ------: | ------- | ----------------------------------------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `debug` | `/usr/lib/python3.11/logging/__init__.py` |

##### `_subx` (`/usr/lib/python3.11/re/__init__.py`)

| Change | Delta |             % | Samples | Caller                       | Location                                                                                         |
| -----: | ----: | ------------: | ------: | ---------------------------- | ------------------------------------------------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `CPyDef_strings___sub_twice` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |      % | Samples | Caller     | Location                                 |
| -----: | ----: | -----: | ------: | ---------- | ---------------------------------------- |
| +50.0% |    +1 | 100.0% |   2 → 3 | `get_code` | `<frozen importlib._bootstrap_external>` |

##### `match` (`/usr/lib/python3.11/re/__init__.py`)

| Change | Delta |             % | Samples | Caller                            | Location                                                                                         |
| -----: | ----: | ------------: | ------: | --------------------------------- | ------------------------------------------------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `CPyDef_comments___list_comments` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `search` (`/usr/lib/python3.11/re/__init__.py`)

| Change | Delta |             % | Samples | Caller                                                                         | Location                                                                                         |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `CPyDef_linegen___visit_STRING_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `<module>` (`/usr/lib/python3.11/inspect.py`)

| Change | Delta |             % | Samples | Caller                      | Location                        |
| -----: | ----: | ------------: | ------: | --------------------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `<module>` (`/usr/lib/python3.11/dataclasses.py`)

| Change | Delta |             % | Samples | Caller                      | Location                        |
| -----: | ----: | ------------: | ------: | --------------------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `decode` (`<frozen codecs>`)

| Change | Delta |             % | Samples | Caller                                                               | Location                                                                                         |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `_create_fn` (`/usr/lib/python3.11/dataclasses.py`)

| Change | Delta |             % | Samples | Caller     | Location                             |
| -----: | ----: | ------------: | ------: | ---------- | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_init_fn` | `/usr/lib/python3.11/dataclasses.py` |

##### `_init_fn` (`/usr/lib/python3.11/dataclasses.py`)

| Change | Delta |             % | Samples | Caller           | Location                             |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_process_class` | `/usr/lib/python3.11/dataclasses.py` |

##### `_process_class` (`/usr/lib/python3.11/dataclasses.py`)

| Change | Delta |             % | Samples | Caller | Location                             |
| -----: | ----: | ------------: | ------: | ------ | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `wrap` | `/usr/lib/python3.11/dataclasses.py` |

##### `wrap` (`/usr/lib/python3.11/dataclasses.py`)

| Change | Delta |             % | Samples | Caller      | Location                             |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `dataclass` | `/usr/lib/python3.11/dataclasses.py` |

##### `dataclass` (`/usr/lib/python3.11/dataclasses.py`)

| Change | Delta |             % | Samples | Caller                       | Location                                                                                         |
| -----: | ----: | ------------: | ------: | ---------------------------- | ------------------------------------------------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `CPyDataclass_SleightOfHand` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `<module>` (`/usr/lib/python3.11/tomllib/_re.py`)

| Change | Delta |             % | Samples | Caller                      | Location                        |
| -----: | ----: | ------------: | ------: | --------------------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `<module>` (`/usr/lib/python3.11/tomllib/_parser.py`)

| Change | Delta |             % | Samples | Caller                      | Location                        |
| -----: | ----: | ------------: | ------: | --------------------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `<module>` (`/usr/lib/python3.11/tomllib/__init__.py`)

| Change | Delta |             % | Samples | Caller                      | Location                        |
| -----: | ----: | ------------: | ------: | --------------------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `malloc` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|  Change | Delta |             % | Samples | Caller                                                               | Location                                                                                         |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +200.0% |    +2 | 50.0% → 75.0% |   1 → 3 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -1 |  50.0% → 0.0% |   1 → 0 | `CPyDef_strings___normalize_string_prefix`                           | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `list_pop_impl`                                                      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `(unsymbolized)` (`/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2`)

| Change | Delta |             % | Samples | Caller                | Location                                         |
| -----: | ----: | ------------: | ------: | --------------------- | ------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `(unsymbolized)`      | `/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2` |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_dl_catch_exception` | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `(unsymbolized)`      | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |

##### `_dl_catch_exception` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

| Change | Delta |             % | Samples | Caller            | Location                                         |
| -----: | ----: | ------------: | ------: | ----------------- | ------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `(unsymbolized)`  | `/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2` |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_dl_catch_error` | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |

##### `_dl_catch_error` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

| Change | Delta |             % | Samples | Caller           | Location                              |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `(unsymbolized)` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `dlopen` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

| Change | Delta |             % | Samples | Caller                      | Location                        |
| -----: | ----: | ------------: | ------: | --------------------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % |   Samples | Caller                                                          | Location                                                                                         |
| -----: | ----: | -----: | --------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -23.2% |   -42 | 100.0% | 181 → 139 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % |   Samples | Caller                                                          | Location                                                                                         |
| -----: | ----: | -----: | --------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -22.4% |   -39 | 100.0% | 174 → 135 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |             % |   Samples | Caller                                                                              | Location                                                                                         |
| -----: | ----: | ------------: | --------: | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -20.5% |   -38 |        100.0% | 185 → 147 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__`                     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -20.7% |   -36 | 94.1% → 93.9% | 174 → 138 | `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__`       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -31.4% |   -16 | 27.6% → 23.8% |   51 → 35 | `CPyDef_linegen___visit_power_LineGenerator_gen_____mypyc_generator_helper__`       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -13.7% |   -13 | 51.4% → 55.8% |   95 → 82 | `CPyDef_linegen___visit_simple_stmt_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|    new |    +3 |   0.0% → 2.0% |     0 → 3 | `CPyDef_linegen___visit_INDENT_LineGenerator_gen_____mypyc_generator_helper__`      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |              % |   Samples | Caller                                                                             | Location                                                                                         |
| ------: | ----: | -------------: | --------: | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -22.6% |   -40 |  95.7% → 93.2% | 177 → 137 | `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__`       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -21.6% |   -40 | 100.0% → 98.6% | 185 → 145 | `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__`            | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -22.0% |   -38 |  93.5% → 91.8% | 173 → 135 | `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__`    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -20.5% |   -38 |         100.0% | 185 → 147 | `CPyDef_black____format_str_once`                                                  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -2 |    1.1% → 0.0% |     2 → 0 | `CPyDef_linegen___visit_decorators_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % |   Samples | Caller                                                                          | Location                                                                                         |
| -----: | ----: | -----: | --------: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -20.5% |   -38 | 100.0% | 185 → 147 | `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % |   Samples | Caller                                                          | Location                                                                                         |
| -----: | ----: | -----: | --------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -20.7% |   -36 | 100.0% | 174 → 138 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_black___format_str` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % |   Samples | Caller                                | Location                                                                                         |
| -----: | ----: | -----: | --------: | ------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -8.2% |   -30 | 100.0% | 367 → 337 | `CPyDef_black___format_file_contents` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_linegen___visit_power_LineGenerator_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % | Samples | Caller                                                          | Location                                                                                         |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -30.2% |   -16 | 100.0% | 53 → 37 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `(unsymbolized)` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|  Change | Delta |           % | Samples | Caller                                                               | Location                                                                                         |
| ------: | ----: | ----------: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +600.0% |    +6 | 0.2% → 1.4% |   1 → 7 | `(unsymbolized)`                                                     | `/usr/lib/x86_64-linux-gnu/libc.so.6`                                                            |
| +600.0% |    +6 | 0.2% → 1.4% |   1 → 7 | `realloc`                                                            | `/usr/lib/x86_64-linux-gnu/libc.so.6`                                                            |
|     new |    +4 | 0.0% → 0.8% |   0 → 4 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| +300.0% |    +3 | 0.2% → 0.8% |   1 → 4 | `free`                                                               | `/usr/lib/x86_64-linux-gnu/libc.so.6`                                                            |
| removed |    -1 | 0.2% → 0.0% |   1 → 0 | `CPyDef_pytree___Leaf___leaves`                                      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_comments___generate_comments_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % | Samples | Caller                                                                          | Location                                                                                         |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -56.0% |   -14 | 100.0% | 25 → 11 | `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_linegen___visit_simple_stmt_LineGenerator_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % | Samples | Caller                                                          | Location                                                                                         |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -14.1% |   -14 | 100.0% | 99 → 85 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|  Change | Delta |             % | Samples | Caller                    | Location                                 |
| ------: | ----: | ------------: | ------: | ------------------------- | ---------------------------------------- |
|  -56.5% |   -13 |        100.0% | 23 → 10 | `create_module`           | `<frozen importlib._bootstrap_external>` |
|  -58.3% |    -7 | 52.2% → 50.0% |  12 → 5 | `exec_module`             | `<frozen importlib._bootstrap_external>` |
|  -62.5% |    -5 | 34.8% → 30.0% |   8 → 3 | `_handle_fromlist`        | `<frozen importlib._bootstrap>`          |
| removed |    -2 |   8.7% → 0.0% |   2 → 0 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>`          |
| removed |    -1 |   4.3% → 0.0% |   1 → 0 | `create_module`           | `<frozen importlib._bootstrap>`          |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

| Change | Delta |      % | Samples | Caller                    | Location                        |
| -----: | ----: | -----: | ------: | ------------------------- | ------------------------------- |
| -56.5% |   -13 | 100.0% | 23 → 10 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

| Change | Delta |      % | Samples | Caller           | Location                        |
| -----: | ----: | -----: | ------: | ---------------- | ------------------------------- |
| -56.5% |   -13 | 100.0% | 23 → 10 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|  Change | Delta |             % | Samples | Caller                      | Location                                                                                         |
| ------: | ----: | ------------: | ------: | --------------------------- | ------------------------------------------------------------------------------------------------ |
|  -56.5% |   -13 |        100.0% | 23 → 10 | `_get_module_details`       | `<frozen runpy>`                                                                                 |
|  -81.8% |    -9 | 47.8% → 20.0% |  11 → 2 | `CPyImport_ImportMany`      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -60.0% |    -9 | 65.2% → 60.0% |  15 → 6 | `CPyImport_ImportFromMany`  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -72.7% |    -8 | 47.8% → 30.0% |  11 → 3 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`                                                                  |
| removed |    -3 |  13.0% → 0.0% |   3 → 0 | `<module>`                  | `/venv/lib/python3.11/site-packages/click/core.py`                                               |

##### `create_module` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |      % | Samples | Caller             | Location                        |
| -----: | ----: | -----: | ------: | ------------------ | ------------------------------- |
| -56.5% |   -13 | 100.0% | 23 → 10 | `module_from_spec` | `<frozen importlib._bootstrap>` |

##### `module_from_spec` (`<frozen importlib._bootstrap>`)

| Change | Delta |      % | Samples | Caller           | Location                        |
| -----: | ----: | -----: | ------: | ---------------- | ------------------------------- |
| -56.5% |   -13 | 100.0% | 23 → 10 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_get_module_details` (`<frozen runpy>`)

| Change | Delta |      % | Samples | Caller                | Location         |
| -----: | ----: | -----: | ------: | --------------------- | ---------------- |
| -56.5% |   -13 | 100.0% | 23 → 10 | `_get_module_details` | `<frozen runpy>` |
| -56.5% |   -13 | 100.0% | 23 → 10 | `_run_module_as_main` | `<frozen runpy>` |

##### `CPyDef_black_____top_level__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % | Samples | Caller          | Location                                                                                         |
| -----: | ----: | -----: | ------: | --------------- | ------------------------------------------------------------------------------------------------ |
| -57.1% |   -12 | 100.0% |  21 → 9 | `CPyInit_black` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyInit_black` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % | Samples | Caller                      | Location                        |
| -----: | ----: | -----: | ------: | --------------------------- | ------------------------------- |
| -57.1% |   -12 | 100.0% |  21 → 9 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `CPyImport_ImportMany` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |              % | Samples | Caller                                       | Location                                                                                         |
| ------: | ----: | -------------: | ------: | -------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -60.0% |    -3 | 45.5% → 100.0% |   5 → 2 | `CPyDef_black_____top_level__`               | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -3 |   27.3% → 0.0% |   3 → 0 | `CPyDef_driver_____top_level__`              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -2 |   18.2% → 0.0% |   2 → 0 | `CPyDef_cache_____top_level__`               | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -1 |    9.1% → 0.0% |   1 → 0 | `CPyDef_handle_ipynb_magics_____top_level__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_linegen___run_transformer` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % | Samples | Caller                                                             | Location                                                                                         |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| -29.6% |    -8 | 100.0% | 27 → 19 | `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |             % | Samples | Caller                             | Location                                                                                         |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ------------------------------------------------------------------------------------------------ |
| -13.3% |    -8 |        100.0% | 60 → 52 | `CPyDef_black____format_str_once`  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -47.1% |    -8 | 28.3% → 17.3% |  17 → 9 | `CPyDef_linegen___run_transformer` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyImport_ImportFromMany` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |             % | Samples | Caller                            | Location                                                                                         |
| -----: | ----: | ------------: | ------: | --------------------------------- | ------------------------------------------------------------------------------------------------ |
| -90.0% |    -9 | 66.7% → 14.3% |  10 → 1 | `CPyDef_nodes_____top_level__`    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -53.3% |    -8 |        100.0% |  15 → 7 | `CPyDef_black_____top_level__`    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -80.0% |    -8 | 66.7% → 28.6% |  10 → 2 | `CPyDef_comments_____top_level__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -83.3% |    -5 | 40.0% → 14.3% |   6 → 1 | `CPyDef_pygram_____top_level__`   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -50.0% |    -1 | 13.3% → 14.3% |   2 → 1 | `CPyDef_driver_____top_level__`   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_nodes_____top_level__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % | Samples | Caller                  | Location                                                                                         |
| -----: | ----: | -----: | ------: | ----------------------- | ------------------------------------------------------------------------------------------------ |
| -80.0% |    -8 | 100.0% |  10 → 2 | `CPyInit_black___nodes` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyInit_black___nodes` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % | Samples | Caller                      | Location                        |
| -----: | ----: | -----: | ------: | --------------------------- | ------------------------------- |
| -80.0% |    -8 | 100.0% |  10 → 2 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `CPyDef_comments___normalize_trailing_prefix` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % | Samples | Caller                                                                 | Location                                                                                         |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -70.0% |    -7 | 100.0% |  10 → 3 | `CPyDef_comments___generate_comments_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_comments_____top_level__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % | Samples | Caller                     | Location                                                                                         |
| -----: | ----: | -----: | ------: | -------------------------- | ------------------------------------------------------------------------------------------------ |
| -70.0% |    -7 | 100.0% |  10 → 3 | `CPyInit_black___comments` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `exec_module` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |      % | Samples | Caller           | Location                        |
| -----: | ----: | -----: | ------: | ---------------- | ------------------------------- |
| -66.7% |   -10 | 100.0% |  15 → 5 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_run_module_as_main` (`<frozen runpy>`)

| Change | Delta |              % |   Samples | Caller           | Location                              |
| -----: | ----: | -------------: | --------: | ---------------- | ------------------------------------- |
|  -1.4% |    -7 | 99.6% → 100.0% | 493 → 486 | `(unsymbolized)` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>`)

| Change | Delta |              % | Samples | Caller                     | Location                                                                                         |
| -----: | ----: | -------------: | ------: | -------------------------- | ------------------------------------------------------------------------------------------------ |
| -87.5% |    -7 | 100.0% → 33.3% |   8 → 1 | `CPyImport_ImportFromMany` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|    new |    +2 |   0.0% → 66.7% |   0 → 2 | `<module>`                 | `/venv/lib/python3.11/site-packages/click/core.py`                                               |

##### `compile` (`/usr/lib/python3.11/re/__init__.py`)

|  Change | Delta |            % | Samples | Caller                            | Location                                                                                         |
| ------: | ----: | -----------: | ------: | --------------------------------- | ------------------------------------------------------------------------------------------------ |
| removed |    -2 | 33.3% → 0.0% |   2 → 0 | `CPyDef_tokenize_____top_level__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -1 | 16.7% → 0.0% |   1 → 0 | `CPyDef_strings_____top_level__`  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -1 | 16.7% → 0.0% |   1 → 0 | `StrFormatStyle`                  | `/usr/lib/python3.11/logging/__init__.py`                                                        |
| removed |    -1 | 16.7% → 0.0% |   1 → 0 | `TextWrapper`                     | `/usr/lib/python3.11/textwrap.py`                                                                |
| removed |    -1 | 16.7% → 0.0% |   1 → 0 | `PercentStyle`                    | `/usr/lib/python3.11/logging/__init__.py`                                                        |

##### `compile` (`/usr/lib/python3.11/re/_compiler.py`)

| Change | Delta |      % | Samples | Caller     | Location                             |
| -----: | ----: | -----: | ------: | ---------- | ------------------------------------ |
| -50.0% |    -3 | 100.0% |   6 → 3 | `_compile` | `/usr/lib/python3.11/re/__init__.py` |

##### `get_data` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |             % | Samples | Caller     | Location                                 |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `get_code` | `<frozen importlib._bootstrap_external>` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

| Change | Delta |      % | Samples | Caller                                   | Location                                                                                         |
| -----: | ----: | -----: | ------: | ---------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -11.8% |    -2 | 100.0% | 17 → 15 | `CPyDef_parsing____parse_single_version` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `get_code` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |      % | Samples | Caller        | Location                                 |
| -----: | ----: | -----: | ------: | ------------- | ---------------------------------------- |
| -40.0% |    -2 | 100.0% |   5 → 3 | `exec_module` | `<frozen importlib._bootstrap_external>` |

##### `__hash__` (`/usr/lib/python3.11/enum.py`)

| Change | Delta |      % | Samples | Caller                              | Location                                                                                         |
| -----: | ----: | -----: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| -66.7% |    -2 | 100.0% |   3 → 1 | `CPyDef_mode___Mode_____contains__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py`)

| Change | Delta |      % | Samples | Caller       | Location                            |
| -----: | ----: | -----: | ------: | ------------ | ----------------------------------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `_parse_sub` | `/usr/lib/python3.11/re/_parser.py` |

##### `_parse_sub` (`/usr/lib/python3.11/re/_parser.py`)

| Change | Delta |      % | Samples | Caller   | Location                            |
| -----: | ----: | -----: | ------: | -------- | ----------------------------------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `_parse` | `/usr/lib/python3.11/re/_parser.py` |
| -66.7% |    -2 | 100.0% |   3 → 1 | `parse`  | `/usr/lib/python3.11/re/_parser.py` |

##### `parse` (`/usr/lib/python3.11/re/_parser.py`)

| Change | Delta |      % | Samples | Caller    | Location                              |
| -----: | ----: | -----: | ------: | --------- | ------------------------------------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `compile` | `/usr/lib/python3.11/re/_compiler.py` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py`)

| Change | Delta |              % | Samples | Caller    | Location                             |
| -----: | ----: | -------------: | ------: | --------- | ------------------------------------ |
| -66.7% |    -4 | 100.0% → 50.0% |   6 → 2 | `compile` | `/usr/lib/python3.11/re/__init__.py` |
|    new |    +1 |   0.0% → 25.0% |   0 → 1 | `match`   | `/usr/lib/python3.11/re/__init__.py` |
|    new |    +1 |   0.0% → 25.0% |   0 → 1 | `search`  | `/usr/lib/python3.11/re/__init__.py` |

##### `clock_gettime` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|  Change | Delta |            % | Samples | Caller           | Location                                 |
| ------: | ----: | -----------: | ------: | ---------------- | ---------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `get_data`       | `<frozen importlib._bootstrap_external>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `(unsymbolized)` | `<unknown>`                              |

##### `__libc_malloc` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|  Change | Delta |             % | Samples | Caller                                     | Location                                                                                         |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `CPyDef_strings___normalize_string_prefix` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `tcgetattr` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|  Change | Delta |             % | Samples | Caller   | Location                              |
| ------: | ----: | ------------: | ------: | -------- | ------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `isatty` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `isatty` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|  Change | Delta |             % | Samples | Caller     | Location                                 |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `get_data` | `<frozen importlib._bootstrap_external>` |

##### `0x7ffdae94da29` (`[vdso]`)

|  Change | Delta |             % | Samples | Caller          | Location                              |
| ------: | ----: | ------------: | ------: | --------------- | ------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `clock_gettime` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `CPyDef_driver___Driver___parse_string` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |              % |   Samples | Callee                                  | Location                                                                                         |
| -----: | ----: | -------------: | --------: | --------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +39.4% |   +56 | 100.0% → 99.5% | 142 → 198 | `CPyDef_driver___Driver___parse_tokens` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_parsing___lib2to3_parse` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % |   Samples | Callee                                  | Location                                                                                         |
| -----: | ----: | -----: | --------: | --------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +40.1% |   +57 | 100.0% | 142 → 199 | `CPyDef_driver___Driver___parse_string` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_driver___Driver___parse_tokens` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |             % |  Samples | Callee                                               | Location                                                                                         |
| ------: | ----: | ------------: | -------: | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  +69.4% |   +25 | 25.4% → 30.8% |  36 → 61 | `CPyDef_driver___TokenProxy_____next__`              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +28.6% |   +24 | 59.2% → 54.5% | 84 → 108 | `CPyDef_parse___Parser___addtoken`                   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| +200.0% |    +4 |   1.4% → 3.0% |    2 → 6 | `debug`                                              | `/usr/lib/python3.11/logging/__init__.py`                                                        |
|  -50.0% |    -1 |   1.4% → 0.5% |    2 → 1 | `CPyDef_driver___Driver____partially_consume_prefix` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|     new |    +1 |   0.0% → 0.5% |    0 → 1 | `(unsymbolized)`                                     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_black___check_stability_and_equivalence` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |             % |  Samples | Callee                             | Location                                                                                         |
| -----: | ----: | ------------: | -------: | ---------------------------------- | ------------------------------------------------------------------------------------------------ |
| +39.7% |   +29 | 69.5% → 75.6% | 73 → 102 | `CPyDef_black___assert_stable`     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +3.1% |    +1 | 30.5% → 24.4% |  32 → 33 | `CPyDef_black___assert_equivalent` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_black___assert_stable` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % |  Samples | Callee                            | Location                                                                                         |
| -----: | ----: | -----: | -------: | --------------------------------- | ------------------------------------------------------------------------------------------------ |
| +39.7% |   +29 | 100.0% | 73 → 102 | `CPyDef_black____format_str_once` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_driver___TokenProxy_____next__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |              % | Samples | Callee                                                               | Location                                                                                         |
| -----: | ----: | -------------: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +58.3% |   +21 | 100.0% → 93.4% | 36 → 57 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_parse___Parser____addtoken` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |             % | Samples | Callee                          | Location                                                                                         |
| ------: | ----: | ------------: | ------: | ------------------------------- | ------------------------------------------------------------------------------------------------ |
| +154.5% |   +17 | 13.6% → 26.7% | 11 → 28 | `CPyDef_parse___Parser___shift` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +21.1% |    +4 | 23.5% → 21.9% | 19 → 23 | `CPyDef_parse___Parser___pop`   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| +300.0% |    +3 |   1.2% → 3.8% |   1 → 4 | `(unsymbolized)`                | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -1 |   1.2% → 0.0% |   1 → 0 | `pytree___Leaf_traverse`        | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -1 |   1.2% → 0.0% |   1 → 0 | `pytree___Node_traverse`        | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_parse___Parser___addtoken` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |             % |  Samples | Callee                              | Location                                                                                         |
| ------: | ----: | ------------: | -------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
|  +29.6% |   +24 | 96.4% → 97.2% | 81 → 105 | `CPyDef_parse___Parser____addtoken` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -2 |   2.4% → 0.0% |    2 → 0 | `CPyDef_parse___Parser___classify`  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|     new |    +2 |   0.0% → 1.9% |    0 → 2 | `(unsymbolized)`                    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |           % | Samples | Callee                    | Location                                                                                         |
| ------: | ----: | ----------: | ------: | ------------------------- | ------------------------------------------------------------------------------------------------ |
|     new |    +4 | 0.0% → 6.9% |   0 → 4 | `(unsymbolized)`          | `/usr/lib/x86_64-linux-gnu/libc.so.6`                                                            |
| +300.0% |    +3 | 2.8% → 6.9% |   1 → 4 | `free`                    | `/usr/lib/x86_64-linux-gnu/libc.so.6`                                                            |
|     new |    +3 | 0.0% → 5.2% |   0 → 3 | `CPyTagged_StealAsObject` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|     new |    +3 | 0.0% → 5.2% |   0 → 3 | `realloc`                 | `/usr/lib/x86_64-linux-gnu/libc.so.6`                                                            |
| +200.0% |    +2 | 2.8% → 5.2% |   1 → 3 | `malloc`                  | `/usr/lib/x86_64-linux-gnu/libc.so.6`                                                            |

##### `CPyDef_parse___Parser___shift` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |             % | Samples | Callee                    | Location                                                                                         |
| ------: | ----: | ------------: | ------: | ------------------------- | ------------------------------------------------------------------------------------------------ |
| +240.0% |   +12 | 45.5% → 60.7% |  5 → 17 | `CPyDef_pytree___convert` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_pytree___convert` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |            % | Samples | Callee                            | Location                                                                                         |
| -----: | ----: | -----------: | ------: | --------------------------------- | ------------------------------------------------------------------------------------------------ |
| -66.7% |    -2 | 37.5% → 4.3% |   3 → 1 | `CPyDef_pytree___Node_____init__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|    new |    +1 |  0.0% → 4.3% |   0 → 1 | `(unsymbolized)`                  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|    new |    +1 |  0.0% → 4.3% |   0 → 1 | `parse___Parser_traverse`         | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|    new |    +1 |  0.0% → 4.3% |   0 → 1 | `pytree___Leaf_traverse`          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|    new |    +1 |  0.0% → 4.3% |   0 → 1 | `pytree___Node_traverse`          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `__init__` (`<string>`)

|  Change | Delta |            % | Samples | Callee                                           | Location                                                                                         |
| ------: | ----: | -----------: | ------: | ------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| +300.0% |    +3 |        33.3% |   1 → 4 | `__init__`                                       | `<string>`                                                                                       |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `brackets___BracketTracker_set__for_loop_depths` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `lines___LinesBlock_set_form_feed`               | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|     new |    +1 |  0.0% → 8.3% |   0 → 1 | `lines___LinesBlock_set_previous_block`          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|     new |    +1 |  0.0% → 8.3% |   0 → 1 | `lines___LinesBlock_set_original_line`           | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `nodes___visit_default_Visitor_env_dealloc` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |              % | Samples | Callee                                    | Location                                                                                         |
| ------: | ----: | -------------: | ------: | ----------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +400.0% |    +4 | 100.0% → 62.5% |   1 → 5 | `nodes___visit_default_Visitor_env_clear` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `nodes___visit_default_Visitor_gen_dealloc` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |             % | Samples | Callee                                      | Location                                                                                         |
| ------: | ----: | ------------: | ------: | ------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +700.0% |    +7 | 33.3% → 80.0% |   1 → 8 | `nodes___visit_default_Visitor_env_dealloc` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -50.0% |    -1 | 66.7% → 10.0% |   2 → 1 | `(unsymbolized)`                            | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `realloc` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|  Change | Delta |             % | Samples | Callee           | Location                              |
| ------: | ----: | ------------: | ------: | ---------------- | ------------------------------------- |
| +600.0% |    +6 | 50.0% → 77.8% |   1 → 7 | `(unsymbolized)` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `nodes___visit_Visitor_env_dealloc` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |              % | Samples | Callee                            | Location                                                                                         |
| -----: | ----: | -------------: | ------: | --------------------------------- | ------------------------------------------------------------------------------------------------ |
| +30.8% |    +4 | 100.0% → 89.5% | 13 → 17 | `nodes___visit_Visitor_env_clear` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `free` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|  Change | Delta |              % | Samples | Callee           | Location                              |
| ------: | ----: | -------------: | ------: | ---------------- | ------------------------------------- |
| +300.0% |    +3 | 100.0% → 66.7% |   1 → 4 | `(unsymbolized)` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `list_pop_impl` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |            % | Samples | Callee    | Location                              |
| -----: | ----: | -----------: | ------: | --------- | ------------------------------------- |
|    new |    +2 | 0.0% → 40.0% |   0 → 2 | `realloc` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `malloc`  | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `CPyDef_brackets___is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |            % | Samples | Callee           | Location                                                                                         |
| -----: | ----: | -----------: | ------: | ---------------- | ------------------------------------------------------------------------------------------------ |
|    new |    +2 | 0.0% → 40.0% |   0 → 2 | `(unsymbolized)` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `main` (`/venv/lib/python3.11/site-packages/click/core.py`)

| Change | Delta |           % | Samples | Callee         | Location                                           |
| -----: | ----: | ----------: | ------: | -------------- | -------------------------------------------------- |
|    new |    +4 | 0.0% → 0.8% |   0 → 4 | `make_context` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `__call__` (`/venv/lib/python3.11/site-packages/click/core.py`)

| Change | Delta |      % |   Samples | Callee | Location                                           |
| -----: | ----: | -----: | --------: | ------ | -------------------------------------------------- |
|  +0.8% |    +4 | 100.0% | 472 → 476 | `main` | `/venv/lib/python3.11/site-packages/click/core.py` |

##### `_run_code` (`<frozen runpy>`)

| Change | Delta |      % |   Samples | Callee     | Location                                               |
| -----: | ----: | -----: | --------: | ---------- | ------------------------------------------------------ |
|  +0.8% |    +4 | 100.0% | 472 → 476 | `<module>` | `/venv/lib/python3.11/site-packages/black/__main__.py` |

##### `debug` (`/usr/lib/python3.11/logging/__init__.py`)

| Change | Delta |            % | Samples | Callee         | Location                                  |
| -----: | ----: | -----------: | ------: | -------------- | ----------------------------------------- |
|    new |    +4 | 0.0% → 66.7% |   0 → 4 | `isEnabledFor` | `/usr/lib/python3.11/logging/__init__.py` |

##### `match` (`/usr/lib/python3.11/re/__init__.py`)

| Change | Delta |             % | Samples | Callee     | Location                             |
| -----: | ----: | ------------: | ------: | ---------- | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_compile` | `/usr/lib/python3.11/re/__init__.py` |

##### `search` (`/usr/lib/python3.11/re/__init__.py`)

| Change | Delta |             % | Samples | Callee     | Location                             |
| -----: | ----: | ------------: | ------: | ---------- | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_compile` | `/usr/lib/python3.11/re/__init__.py` |

##### `<module>` (`/usr/lib/python3.11/inspect.py`)

| Change | Delta |             % | Samples | Callee           | Location                        |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `<module>` (`/usr/lib/python3.11/dataclasses.py`)

| Change | Delta |             % | Samples | Callee           | Location                        |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `_init_fn` (`/usr/lib/python3.11/dataclasses.py`)

| Change | Delta |             % | Samples | Callee       | Location                             |
| -----: | ----: | ------------: | ------: | ------------ | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_create_fn` | `/usr/lib/python3.11/dataclasses.py` |

##### `_process_class` (`/usr/lib/python3.11/dataclasses.py`)

| Change | Delta |             % | Samples | Callee     | Location                             |
| -----: | ----: | ------------: | ------: | ---------- | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_init_fn` | `/usr/lib/python3.11/dataclasses.py` |

##### `wrap` (`/usr/lib/python3.11/dataclasses.py`)

| Change | Delta |             % | Samples | Callee           | Location                             |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_process_class` | `/usr/lib/python3.11/dataclasses.py` |

##### `dataclass` (`/usr/lib/python3.11/dataclasses.py`)

| Change | Delta |             % | Samples | Callee | Location                             |
| -----: | ----: | ------------: | ------: | ------ | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `wrap` | `/usr/lib/python3.11/dataclasses.py` |

##### `<module>` (`/usr/lib/python3.11/tomllib/_re.py`)

| Change | Delta |             % | Samples | Callee    | Location                             |
| -----: | ----: | ------------: | ------: | --------- | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `compile` | `/usr/lib/python3.11/re/__init__.py` |

##### `<module>` (`/usr/lib/python3.11/tomllib/_parser.py`)

| Change | Delta |             % | Samples | Callee           | Location                        |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `<module>` (`/usr/lib/python3.11/tomllib/__init__.py`)

| Change | Delta |             % | Samples | Callee           | Location                        |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `malloc` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|  Change | Delta |     % | Samples | Callee           | Location                              |
| ------: | ----: | ----: | ------: | ---------------- | ------------------------------------- |
| +100.0% |    +1 | 50.0% |   1 → 2 | `(unsymbolized)` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `(unsymbolized)` (`/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2`)

| Change | Delta |             % | Samples | Callee                | Location                                         |
| -----: | ----: | ------------: | ------: | --------------------- | ------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `(unsymbolized)`      | `/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2` |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_dl_catch_exception` | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |

##### `_dl_catch_exception` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

| Change | Delta |             % | Samples | Callee           | Location                                         |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `(unsymbolized)` | `/usr/lib/x86_64-linux-gnu/ld-linux-x86-64.so.2` |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `(unsymbolized)` | `/usr/lib/x86_64-linux-gnu/libc.so.6`            |

##### `_dl_catch_error` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

| Change | Delta |             % | Samples | Callee                | Location                              |
| -----: | ----: | ------------: | ------: | --------------------- | ------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_dl_catch_exception` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `dlopen` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

| Change | Delta |             % | Samples | Callee           | Location                              |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `(unsymbolized)` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |             % |   Samples | Callee                                                                 | Location                                                                                         |
| ------: | ----: | ------------: | --------: | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -22.6% |   -40 | 97.8% → 98.6% | 177 → 137 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__`        | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -2 |   1.1% → 0.0% |     2 → 0 | `CPyDef_linegen___line_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +50.0% |    +1 |   1.1% → 2.2% |     2 → 3 | `nodes___visit_Visitor_gen_dealloc`                                    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -1 |   0.6% → 0.0% |     1 → 0 | `(unsymbolized)`                                                       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |              % |   Samples | Callee                                                          | Location                                                                                         |
| ------: | ----: | -------------: | --------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -22.0% |   -38 | 99.4% → 100.0% | 173 → 135 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -1 |    0.6% → 0.0% |     1 → 0 | `nodes___visit_Visitor_gen_dealloc`                             | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |             % |   Samples | Callee                                                                  | Location                                                                                         |
| ------: | ----: | ------------: | --------: | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -20.5% |   -38 |        100.0% | 185 → 147 | `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -56.0% |   -14 |  13.5% → 7.5% |   25 → 11 | `CPyDef_comments___generate_comments_gen_____mypyc_generator_helper__`  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|   +8.3% |    +2 | 13.0% → 17.7% |   24 → 26 | `CPyDef_lines___Line___append`                                          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| +200.0% |    +2 |   0.5% → 2.0% |     1 → 3 | `CPyDef_nodes___Visitor___visit_default`                                | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| +100.0% |    +1 |   0.5% → 1.4% |     1 → 2 | `CPyDef_linegen___line_LineGenerator_gen_____mypyc_generator_helper__`  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |             % |   Samples | Callee                                                                          | Location                                                                                         |
| -----: | ----: | ------------: | --------: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -23.2% |   -42 | 97.8% → 94.6% | 181 → 139 | `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__`    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -22.4% |   -39 | 94.1% → 91.8% | 174 → 135 | `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -20.5% |   -38 |        100.0% | 185 → 147 | `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -20.7% |   -36 | 94.1% → 93.9% | 174 → 138 | `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__`   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -30.2% |   -16 | 28.6% → 25.2% |   53 → 37 | `CPyDef_linegen___visit_power_LineGenerator_gen_____mypyc_generator_helper__`   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |              % |   Samples | Callee                                                          | Location                                                                                         |
| ------: | ----: | -------------: | --------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -21.6% |   -40 | 100.0% → 98.6% | 185 → 145 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +33.3% |    +4 |   6.5% → 10.9% |   12 → 16 | `nodes___visit_Visitor_gen_dealloc`                             | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -1 |    0.5% → 0.0% |     1 → 0 | `CPyDef_nodes___visit_Visitor_gen_____next__`                   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |           % |   Samples | Callee                                                                          | Location                                                                                         |
| ------: | ----: | ----------: | --------: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -20.7% |   -36 |      100.0% | 174 → 138 | `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -1 | 0.6% → 0.0% |     1 → 0 | `CPyDef_nodes___is_stub_suite`                                                  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_black___format_str` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % |   Samples | Callee                            | Location                                                                                         |
| -----: | ----: | -----: | --------: | --------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -8.2% |   -30 | 100.0% | 367 → 337 | `CPyDef_black____format_str_once` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_linegen___visit_power_LineGenerator_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |             % | Samples | Callee                                                                          | Location                                                                                         |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -31.4% |   -16 | 96.2% → 94.6% | 51 → 35 | `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `(unsymbolized)` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|  Change | Delta |              % |   Samples | Callee                   | Location                                                                                         |
| ------: | ----: | -------------: | --------: | ------------------------ | ------------------------------------------------------------------------------------------------ |
|   -1.4% |    -7 | 98.4% → 100.0% | 493 → 486 | `_run_module_as_main`    | `<frozen runpy>`                                                                                 |
| +600.0% |    +6 |    0.2% → 1.4% |     1 → 7 | `(unsymbolized)`         | `/usr/lib/x86_64-linux-gnu/libc.so.6`                                                            |
| removed |    -1 |    0.2% → 0.0% |     1 → 0 | `pytree___Leaf_traverse` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -1 |    0.2% → 0.0% |     1 → 0 | `pytree___Node_clear`    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -1 |    0.2% → 0.0% |     1 → 0 | `pytree___Node_traverse` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_comments___generate_comments_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |             % | Samples | Callee                                        | Location                                                                                         |
| ------: | ----: | ------------: | ------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -70.0% |    -7 | 40.0% → 27.3% |  10 → 3 | `CPyDef_comments___normalize_trailing_prefix` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -1 |   4.0% → 0.0% |   1 → 0 | `(unsymbolized)`                              | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_linegen___visit_simple_stmt_LineGenerator_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |             % | Samples | Callee                                                                          | Location                                                                                         |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -13.7% |   -13 | 96.0% → 96.5% | 95 → 82 | `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -75.0% |    -3 |   4.0% → 1.2% |   4 → 1 | `CPyDef_linegen___line_LineGenerator_gen_____mypyc_generator_helper__`          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|    new |    +1 |   0.0% → 1.2% |   0 → 1 | `CPyDef_nodes___is_stub_suite`                                                  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|    new |    +1 |   0.0% → 1.2% |   0 → 1 | `CPyDef_linegen___LineGenerator___visit_default`                                | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

| Change | Delta |             % | Samples | Callee                      | Location                                                                                         |
| -----: | ----: | ------------: | ------: | --------------------------- | ------------------------------------------------------------------------------------------------ |
| -57.1% |   -12 | 91.3% → 90.0% |  21 → 9 | `CPyInit_black`             | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -72.7% |    -8 | 47.8% → 30.0% |  11 → 3 | `_find_and_load`            | `<frozen importlib._bootstrap>`                                                                  |
| -80.0% |    -8 | 43.5% → 20.0% |  10 → 2 | `CPyInit_black___nodes`     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -70.0% |    -7 | 43.5% → 30.0% |  10 → 3 | `CPyInit_black___comments`  | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -85.7% |    -6 | 30.4% → 10.0% |   7 → 1 | `CPyInit_blib2to3___pygram` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

| Change | Delta |             % | Samples | Callee             | Location                                 |
| -----: | ----: | ------------: | ------: | ------------------ | ---------------------------------------- |
| -56.5% |   -13 |        100.0% | 23 → 10 | `module_from_spec` | `<frozen importlib._bootstrap>`          |
| -66.7% |   -10 | 65.2% → 50.0% |  15 → 5 | `exec_module`      | `<frozen importlib._bootstrap_external>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|  Change | Delta |           % | Samples | Callee                      | Location                        |
| ------: | ----: | ----------: | ------: | --------------------------- | ------------------------------- |
|  -56.5% |   -13 |      100.0% | 23 → 10 | `_load_unlocked`            | `<frozen importlib._bootstrap>` |
| removed |    -2 | 8.7% → 0.0% |   2 → 0 | `_find_spec`                | `<frozen importlib._bootstrap>` |
| removed |    -2 | 8.7% → 0.0% |   2 → 0 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|  Change | Delta |           % | Samples | Callee                    | Location                        |
| ------: | ----: | ----------: | ------: | ------------------------- | ------------------------------- |
|  -56.5% |   -13 |      100.0% | 23 → 10 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |
| removed |    -1 | 4.3% → 0.0% |   1 → 0 | `__enter__`               | `<frozen importlib._bootstrap>` |

##### `create_module` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |      % | Samples | Callee                      | Location                        |
| -----: | ----: | -----: | ------: | --------------------------- | ------------------------------- |
| -56.5% |   -13 | 100.0% | 23 → 10 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `module_from_spec` (`<frozen importlib._bootstrap>`)

|  Change | Delta |           % | Samples | Callee          | Location                                 |
| ------: | ----: | ----------: | ------: | --------------- | ---------------------------------------- |
|  -56.5% |   -13 |      100.0% | 23 → 10 | `create_module` | `<frozen importlib._bootstrap_external>` |
| removed |    -1 | 4.3% → 0.0% |   1 → 0 | `create_module` | `<frozen importlib._bootstrap>`          |

##### `_get_module_details` (`<frozen runpy>`)

| Change | Delta |      % | Samples | Callee                | Location                        |
| -----: | ----: | -----: | ------: | --------------------- | ------------------------------- |
| -56.5% |   -13 | 100.0% | 23 → 10 | `_find_and_load`      | `<frozen importlib._bootstrap>` |
| -56.5% |   -13 | 100.0% | 23 → 10 | `_get_module_details` | `<frozen runpy>`                |

##### `CPyDef_black_____top_level__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |             % | Samples | Callee                     | Location                                                                                         |
| -----: | ----: | ------------: | ------: | -------------------------- | ------------------------------------------------------------------------------------------------ |
| -53.3% |    -8 | 71.4% → 77.8% |  15 → 7 | `CPyImport_ImportFromMany` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| -60.0% |    -3 | 23.8% → 22.2% |   5 → 2 | `CPyImport_ImportMany`     | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyInit_black` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % | Samples | Callee                         | Location                                                                                         |
| -----: | ----: | -----: | ------: | ------------------------------ | ------------------------------------------------------------------------------------------------ |
| -57.1% |   -12 | 100.0% |  21 → 9 | `CPyDef_black_____top_level__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyImport_ImportMany` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % | Samples | Callee           | Location                        |
| -----: | ----: | -----: | ------: | ---------------- | ------------------------------- |
| -81.8% |    -9 | 100.0% |  11 → 2 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `CPyDef_linegen___run_transformer` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |             % | Samples | Callee                                                                  | Location                                                                                         |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -47.1% |    -8 | 63.0% → 47.4% |  17 → 9 | `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__`      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -50.0% |    -6 | 44.4% → 31.6% |  12 → 6 | `CPy_AddTraceback`                                                      | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  +75.0% |    +3 | 14.8% → 36.8% |   4 → 7 | `CPyDef_linegen____rhs_transform_line_gen_____mypyc_generator_helper__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -2 |   7.4% → 0.0% |   2 → 0 | `CPyDef_linegen___transform_line`                                       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|     new |    +2 |  0.0% → 10.5% |   0 → 2 | `CPyDef_trans___hug_power_op_gen_____mypyc_generator_helper__`          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |             % | Samples | Callee                                                                   | Location                                                                                         |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
|  -29.6% |    -8 | 45.0% → 36.5% | 27 → 19 | `CPyDef_linegen___run_transformer`                                       | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| +150.0% |    +3 |   3.3% → 9.6% |   2 → 5 | `CPyDef_lines___line_to_string`                                          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -2 |   3.3% → 0.0% |   2 → 0 | `(unsymbolized)`                                                         | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -33.3% |    -2 |  10.0% → 7.7% |   6 → 4 | `CPyDef_lines___Line___contains_implicit_multiline_string_with_comments` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|  -33.3% |    -1 |   5.0% → 3.8% |   3 → 2 | `CPyDef_lines___is_line_short_enough`                                    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyImport_ImportFromMany` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |              % | Samples | Callee             | Location                        |
| -----: | ----: | -------------: | ------: | ------------------ | ------------------------------- |
| -60.0% |    -9 | 100.0% → 85.7% |  15 → 6 | `_find_and_load`   | `<frozen importlib._bootstrap>` |
| -87.5% |    -7 |  53.3% → 14.3% |   8 → 1 | `_handle_fromlist` | `<frozen importlib._bootstrap>` |

##### `CPyDef_nodes_____top_level__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |              % | Samples | Callee                       | Location                                                                                         |
| -----: | ----: | -------------: | ------: | ---------------------------- | ------------------------------------------------------------------------------------------------ |
| -90.0% |    -9 | 100.0% → 50.0% |  10 → 1 | `CPyImport_ImportFromMany`   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|    new |    +1 |   0.0% → 50.0% |   0 → 1 | `CPyDef_pygram___initialize` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyInit_black___nodes` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |      % | Samples | Callee                         | Location                                                                                         |
| -----: | ----: | -----: | ------: | ------------------------------ | ------------------------------------------------------------------------------------------------ |
| -80.0% |    -8 | 100.0% |  10 → 2 | `CPyDef_nodes_____top_level__` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_comments___normalize_trailing_prefix` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

|  Change | Delta |            % | Samples | Callee                              | Location                                                                                         |
| ------: | ----: | -----------: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| removed |    -5 | 50.0% → 0.0% |   5 → 0 | `CPyDef_nodes___make_simple_prefix` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|     new |    +1 | 0.0% → 33.3% |   0 → 1 | `pytree___Leaf_set_prefix`          | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `CPyDef_comments_____top_level__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`)

| Change | Delta |              % | Samples | Callee                       | Location                                                                                         |
| -----: | ----: | -------------: | ------: | ---------------------------- | ------------------------------------------------------------------------------------------------ |
| -80.0% |    -8 | 100.0% → 66.7% |  10 → 2 | `CPyImport_ImportFromMany`   | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
|    new |    +1 |   0.0% → 33.3% |   0 → 1 | `CPyDataclass_SleightOfHand` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `exec_module` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |              % | Samples | Callee                      | Location                                 |
| -----: | ----: | -------------: | ------: | --------------------------- | ---------------------------------------- |
| -58.3% |    -7 | 80.0% → 100.0% |  12 → 5 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`          |
| -40.0% |    -2 |  33.3% → 60.0% |   5 → 3 | `get_code`                  | `<frozen importlib._bootstrap_external>` |

##### `_run_module_as_main` (`<frozen runpy>`)

| Change | Delta |             % |   Samples | Callee                | Location         |
| -----: | ----: | ------------: | --------: | --------------------- | ---------------- |
| -56.5% |   -13 |   4.6% → 2.1% |   23 → 10 | `_get_module_details` | `<frozen runpy>` |
|  +0.8% |    +4 | 95.4% → 97.9% | 472 → 476 | `_run_code`           | `<frozen runpy>` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>`)

| Change | Delta |      % | Samples | Callee                      | Location                        |
| -----: | ----: | -----: | ------: | --------------------------- | ------------------------------- |
| -62.5% |    -5 | 100.0% |   8 → 3 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `compile` (`/usr/lib/python3.11/re/__init__.py`)

| Change | Delta |      % | Samples | Callee     | Location                             |
| -----: | ----: | -----: | ------: | ---------- | ------------------------------------ |
| -66.7% |    -4 | 100.0% |   6 → 2 | `_compile` | `/usr/lib/python3.11/re/__init__.py` |

##### `compile` (`/usr/lib/python3.11/re/_compiler.py`)

| Change | Delta |             % | Samples | Callee  | Location                              |
| -----: | ----: | ------------: | ------: | ------- | ------------------------------------- |
| -66.7% |    -2 | 50.0% → 33.3% |   3 → 1 | `parse` | `/usr/lib/python3.11/re/_parser.py`   |
| -33.3% |    -1 | 50.0% → 66.7% |   3 → 2 | `_code` | `/usr/lib/python3.11/re/_compiler.py` |

##### `get_data` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |            % | Samples | Callee          | Location                              |
| ------: | ----: | -----------: | ------: | --------------- | ------------------------------------- |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `clock_gettime` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `isatty`        | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

|  Change | Delta |            % | Samples | Callee                   | Location                                                                                         |
| ------: | ----: | -----------: | ------: | ------------------------ | ------------------------------------------------------------------------------------------------ |
|     new |    +3 | 0.0% → 20.0% |   0 → 3 | `realloc`                | `/usr/lib/x86_64-linux-gnu/libc.so.6`                                                            |
|     new |    +3 | 0.0% → 20.0% |   0 → 3 | `pytree___Leaf_traverse` | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |
| removed |    -1 |  5.9% → 0.0% |   1 → 0 | `pytree___Node_clear`    | `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so` |

##### `get_code` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |              % | Samples | Callee              | Location                                 |
| ------: | ----: | -------------: | ------: | ------------------- | ---------------------------------------- |
| removed |    -3 |   60.0% → 0.0% |   3 → 0 | `get_data`          | `<frozen importlib._bootstrap_external>` |
|  +50.0% |    +1 | 40.0% → 100.0% |   2 → 3 | `_compile_bytecode` | `<frozen importlib._bootstrap_external>` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py`)

| Change | Delta |      % | Samples | Callee       | Location                            |
| -----: | ----: | -----: | ------: | ------------ | ----------------------------------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `_parse_sub` | `/usr/lib/python3.11/re/_parser.py` |

##### `_parse_sub` (`/usr/lib/python3.11/re/_parser.py`)

| Change | Delta |      % | Samples | Callee   | Location                            |
| -----: | ----: | -----: | ------: | -------- | ----------------------------------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `_parse` | `/usr/lib/python3.11/re/_parser.py` |

##### `parse` (`/usr/lib/python3.11/re/_parser.py`)

| Change | Delta |      % | Samples | Callee       | Location                            |
| -----: | ----: | -----: | ------: | ------------ | ----------------------------------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `_parse_sub` | `/usr/lib/python3.11/re/_parser.py` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py`)

| Change | Delta |              % | Samples | Callee    | Location                              |
| -----: | ----: | -------------: | ------: | --------- | ------------------------------------- |
| -50.0% |    -3 | 100.0% → 75.0% |   6 → 3 | `compile` | `/usr/lib/python3.11/re/_compiler.py` |

##### `clock_gettime` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|  Change | Delta |             % | Samples | Callee           | Location |
| ------: | ----: | ------------: | ------: | ---------------- | -------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `0x7ffdae94da29` | `[vdso]` |

##### `isatty` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|  Change | Delta |             % | Samples | Callee      | Location                              |
| ------: | ----: | ------------: | ------: | ----------- | ------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `tcgetattr` | `/usr/lib/x86_64-linux-gnu/libc.so.6` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

Common call stack: `CPyDef_black___format_file_contents` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_black___format_file_in_place` ← `CPyDef_black___reformat_one` ← `CPyPy_black___reformat_one` ← `CPyDef_black___main` ← `CPyPy_black___main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `CPyDef_black___patched_main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyPy_black___patched_main` ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_as_main` ← `(unsymbolized)` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|  Change | Delta |           % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ------: | ----: | ----------: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +700.0% |    +7 | 0.2% → 1.6% |   1 → 8 | `CPyDef_pytree___convert` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_parse___Parser___shift` ← `CPyDef_parse___Parser____addtoken` ← `CPyDef_parse___Parser___addtoken` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| +100.0% |    +5 | 1.0% → 2.1% |  5 → 10 | `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_driver___TokenProxy_____next__` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___assert_stable` ← `CPyDef_black___check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|     new |    +5 | 0.0% → 1.0% |   0 → 5 | `CPyDef_pytree___convert` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_parse___Parser___pop` ← `CPyDef_parse___Parser____addtoken` ← `CPyDef_parse___Parser___addtoken` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| +200.0% |    +4 | 0.4% → 1.2% |   2 → 6 | `CPyDef_parse___Parser___pop` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_parse___Parser____addtoken` ← `CPyDef_parse___Parser___addtoken` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___assert_stable` ← `CPyDef_black___check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| +400.0% |    +4 | 0.2% → 1.0% |   1 → 5 | `CPyDef_parse___Parser___shift` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_parse___Parser____addtoken` ← `CPyDef_parse___Parser___addtoken` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___assert_stable` ← `CPyDef_black___check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|     new |    +4 | 0.0% → 0.8% |   0 → 4 | `CPyDef_parsing____stringify_ast_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_parsing____stringify_ast_with_new_parent_gen_____mypyc_generator_helper__` ← `CPyDef_parsing____stringify_ast_gen_____mypyc_generator_helper__` ← `CPyDef_parsing____stringify_ast_with_new_parent_gen_____mypyc_generator_helper__` ← `CPyDef_parsing____stringify_ast_gen_____mypyc_generator_helper__` ← `CPyDef_parsing____stringify_ast_with_new_parent_gen_____mypyc_generator_helper__` ← `CPyDef_parsing____stringify_ast_gen_____mypyc_generator_helper__` ← `CPyDef_black___assert_equivalent` ← `CPyDef_black___check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|     new |    +4 | 0.0% → 0.8% |   0 → 4 | `isEnabledFor` (`/usr/lib/python3.11/logging/__init__.py`) ← `debug` ← `CPyDef_driver___Driver___parse_tokens` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| +100.0% |    +3 | 0.6% → 1.2% |   3 → 6 | `CPyDef_nodes___whitespace` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_lines___Line___append` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_simple_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                              |
|  +75.0% |    +3 | 0.8% → 1.4% |   4 → 7 | `CPyDef_parse___Parser____addtoken` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_parse___Parser___addtoken` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___assert_stable` ← `CPyDef_black___check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| +300.0% |    +3 | 0.2% → 0.8% |   1 → 4 | `CPyDef_linegen____hugging_power_ops_line_to_string` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| +300.0% |    +3 | 0.2% → 0.8% |   1 → 4 | `pytree___Leaf_traverse` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_parse___Parser___push` ← `CPyDef_parse___Parser____addtoken` ← `CPyDef_parse___Parser___addtoken` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|     new |    +3 | 0.0% → 0.6% |   0 → 3 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_simple_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|     new |    +3 | 0.0% → 0.6% |   0 → 3 | `(unsymbolized)` (`/usr/lib/x86_64-linux-gnu/libc.so.6`) ← `free` ← `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_driver___TokenProxy_____next__` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___assert_stable` ← `CPyDef_black___check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|     new |    +3 | 0.0% → 0.6% |   0 → 3 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_power_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_simple_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str` |
|     new |    +3 | 0.0% → 0.6% |   0 → 3 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|     new |    +3 | 0.0% → 0.6% |   0 → 3 | `(unsymbolized)` (`/usr/lib/x86_64-linux-gnu/libc.so.6`) ← `CPyDef_tokenize___generate_tokens_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_driver___TokenProxy_____next__` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|     new |    +3 | 0.0% → 0.6% |   0 → 3 | `CPyDef_nodes___wrap_in_parentheses` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_linegen___normalize_invisible_parens` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_simple_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|     new |    +3 | 0.0% → 0.6% |   0 → 3 | `CPyDef_nodes___whitespace` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_lines___Line___append` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|     new |    +3 | 0.0% → 0.6% |   0 → 3 | `(unsymbolized)` (`/usr/lib/x86_64-linux-gnu/libc.so.6`) ← `(unsymbolized)` ← `realloc` ← `parse` (`/usr/lib/python3.11/ast.py`) ← `CPyDef_parsing____parse_single_version` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_parsing___parse_ast` ← `CPyDef_black___assert_equivalent` ← `CPyDef_black___check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|     new |    +3 | 0.0% → 0.6% |   0 → 3 | `CPyDef_driver___TokenProxy_____next__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |

### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

Common call stack: `_run_module_as_main` (`<frozen runpy>`) ← `(unsymbolized)` (`/usr/lib/x86_64-linux-gnu/libc.so.6`)

|  Change | Delta |           % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------: | ----: | ----------: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -63.6% |    -7 | 2.2% → 0.8% |  11 → 4 | `CPy_AddTraceback` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_linegen___run_transformer` ← `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___run_transformer` ← `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___run_transformer` ← `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___run_transformer` ← `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str` ← `CPyDef_black___format_file_contents` ← `CPyDef_black___format_file_in_place` ← `CPyDef_black___reformat_one` ← `CPyPy_black___reformat_one` ← `CPyDef_black___main` ← `CPyPy_black___main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `CPyDef_black___patched_main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyPy_black___patched_main` ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  -43.8% |    -7 | 3.2% → 1.9% |  16 → 9 | `parse` (`/usr/lib/python3.11/ast.py`) ← `CPyDef_parsing____parse_single_version` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_parsing___parse_ast` ← `CPyDef_black___assert_equivalent` ← `CPyDef_black___check_stability_and_equivalence` ← `CPyDef_black___format_file_contents` ← `CPyDef_black___format_file_in_place` ← `CPyDef_black___reformat_one` ← `CPyPy_black___reformat_one` ← `CPyDef_black___main` ← `CPyPy_black___main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `CPyDef_black___patched_main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyPy_black___patched_main` ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  -46.2% |    -6 | 2.6% → 1.4% |  13 → 7 | `CPyDef_parse___Parser___pop` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_parse___Parser____addtoken` ← `CPyDef_parse___Parser___addtoken` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str` ← `CPyDef_black___format_file_contents` ← `CPyDef_black___format_file_in_place` ← `CPyDef_black___reformat_one` ← `CPyPy_black___reformat_one` ← `CPyDef_black___main` ← `CPyPy_black___main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `CPyDef_black___patched_main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyPy_black___patched_main` ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| removed |    -4 | 0.8% → 0.0% |   4 → 0 | `CPyDef_pytree___Leaf_____init__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_pytree___convert` ← `CPyDef_parse___Parser___shift` ← `CPyDef_parse___Parser____addtoken` ← `CPyDef_parse___Parser___addtoken` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str` ← `CPyDef_black___format_file_contents` ← `CPyDef_black___format_file_in_place` ← `CPyDef_black___reformat_one` ← `CPyPy_black___reformat_one` ← `CPyDef_black___main` ← `CPyPy_black___main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `CPyDef_black___patched_main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyPy_black___patched_main` ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  -80.0% |    -4 | 1.0% → 0.2% |   5 → 1 | `CPyDef_lines___Line_____str__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str` ← `CPyDef_black___format_file_contents` ← `CPyDef_black___format_file_in_place` ← `CPyDef_black___reformat_one` ← `CPyPy_black___reformat_one` ← `CPyDef_black___main` ← `CPyPy_black___main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `CPyDef_black___patched_main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyPy_black___patched_main` ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  -75.0% |    -3 | 0.8% → 0.2% |   4 → 1 | `(unsymbolized)` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_parse___Parser___push` ← `CPyDef_parse___Parser____addtoken` ← `CPyDef_parse___Parser___addtoken` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str` ← `CPyDef_black___format_file_contents` ← `CPyDef_black___format_file_in_place` ← `CPyDef_black___reformat_one` ← `CPyPy_black___reformat_one` ← `CPyDef_black___main` ← `CPyPy_black___main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `CPyDef_black___patched_main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyPy_black___patched_main` ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| removed |    -3 | 0.6% → 0.0% |   3 → 0 | `CPyDef_linegen___normalize_invisible_parens` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str` ← `CPyDef_black___format_file_contents` ← `CPyDef_black___format_file_in_place` ← `CPyDef_black___reformat_one` ← `CPyPy_black___reformat_one` ← `CPyDef_black___main` ← `CPyPy_black___main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `CPyDef_black___patched_main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyPy_black___patched_main` ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  -66.7% |    -2 | 0.6% → 0.2% |   3 → 1 | `CPyDef_pytree___Node_____init__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_pytree___convert` ← `CPyDef_parse___Parser___pop` ← `CPyDef_parse___Parser____addtoken` ← `CPyDef_parse___Parser___addtoken` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str` ← `CPyDef_black___format_file_contents` ← `CPyDef_black___format_file_in_place` ← `CPyDef_black___reformat_one` ← `CPyPy_black___reformat_one` ← `CPyDef_black___main` ← `CPyPy_black___main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `CPyDef_black___patched_main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyPy_black___patched_main` ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| removed |    -2 | 0.4% → 0.0% |   2 → 0 | `CPyDef_strings___sub_twice` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_strings___normalize_string_quotes` ← `CPyDef_linegen___visit_STRING_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_power_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_simple_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str` ← `CPyDef_black___format_file_contents` ← `CPyDef_black___format_file_in_place` ← `CPyDef_black___reformat_one` ← `CPyPy_black___reformat_one` ← `CPyDef_black___main` ← `CPyPy_black___main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `CPyDef_black___patched_main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyPy_black___patched_main` ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| removed |    -2 | 0.4% → 0.0% |   2 → 0 | `pytree___Leaf_clear` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `pytree___Leaf_dealloc` ← `pytree___Node_clear` ← `CPyDef_parse___Parser___push` ← `CPyDef_parse___Parser____addtoken` ← `CPyDef_parse___Parser___addtoken` ← `CPyDef_driver___Driver___parse_tokens` ← `CPyDef_driver___Driver___parse_string` ← `CPyDef_parsing___lib2to3_parse` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str` ← `CPyDef_black___format_file_contents` ← `CPyDef_black___format_file_in_place` ← `CPyDef_black___reformat_one` ← `CPyPy_black___reformat_one` ← `CPyDef_black___main` ← `CPyPy_black___main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `CPyDef_black___patched_main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyPy_black___patched_main` ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| removed |    -2 | 0.4% → 0.0% |   2 → 0 | `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_power_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_power_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_simple_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str` ← `CPyDef_black___format_file_contents` ← `CPyDef_black___format_file_in_place` ← `CPyDef_black___reformat_one` ← `CPyPy_black___reformat_one` ← `CPyDef_black___main` ← `CPyPy_black___main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `CPyDef_black___patched_main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyPy_black___patched_main` ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`) |
| removed |    -2 | 0.4% → 0.0% |   2 → 0 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_simple_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str` ← `CPyDef_black___format_file_contents` ← `CPyDef_black___format_file_in_place` ← `CPyDef_black___reformat_one` ← `CPyPy_black___reformat_one` ← `CPyDef_black___main` ← `CPyPy_black___main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `CPyDef_black___patched_main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyPy_black___patched_main` ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| removed |    -2 | 0.4% → 0.0% |   2 → 0 | `CPyDef_lines___is_line_short_enough` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str` ← `CPyDef_black___format_file_contents` ← `CPyDef_black___format_file_in_place` ← `CPyDef_black___reformat_one` ← `CPyPy_black___reformat_one` ← `CPyDef_black___main` ← `CPyPy_black___main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `CPyDef_black___patched_main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyPy_black___patched_main` ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| removed |    -2 | 0.4% → 0.0% |   2 → 0 | `(unsymbolized)` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `comments___generate_comments_env_dealloc` ← `comments___generate_comments_gen_dealloc` ← `linegen___visit_default_LineGenerator_env_clear` ← `linegen___visit_default_LineGenerator_env_dealloc` ← `linegen___visit_default_LineGenerator_gen_dealloc` ← `linegen___visit_INDENT_LineGenerator_env_clear` ← `linegen___visit_INDENT_LineGenerator_env_dealloc` ← `linegen___visit_INDENT_LineGenerator_gen_dealloc` ← `nodes___visit_Visitor_env_clear` ← `nodes___visit_Visitor_env_dealloc` ← `nodes___visit_Visitor_gen_dealloc` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str` ← `CPyDef_black___format_file_contents` ← `CPyDef_black___format_file_in_place` ← `CPyDef_black___reformat_one` ← `CPyPy_black___reformat_one` ← `CPyDef_black___main` ← `CPyPy_black___main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `CPyDef_black___patched_main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyPy_black___patched_main` ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| removed |    -2 | 0.4% → 0.0% |   2 → 0 | `_compile_bytecode` (`<frozen importlib._bootstrap_external>`) ← `get_code` ← `exec_module` ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `CPyImport_ImportMany` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_cache_____top_level__` ← `CPyInit_black___cache` ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `create_module` (`<frozen importlib._bootstrap_external>`) ← `module_from_spec` (`<frozen importlib._bootstrap>`) ← `_load_unlocked` ← `_find_and_load_unlocked` ← `_find_and_load` ← `CPyImport_ImportFromMany` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_black_____top_level__` ← `CPyInit_black` ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `create_module` (`<frozen importlib._bootstrap_external>`) ← `module_from_spec` (`<frozen importlib._bootstrap>`) ← `_load_unlocked` ← `_find_and_load_unlocked` ← `_find_and_load` ← `_get_module_details` (`<frozen runpy>`) ← `_get_module_details`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| removed |    -2 | 0.4% → 0.0% |   2 → 0 | `CPyDef_brackets___BracketTracker___mark` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_lines___Line___append` ← `CPyDef_linegen___bracket_split_build_line` ← `CPyDef_linegen____first_right_hand_split` ← `CPyDef_linegen___right_hand_split_gen_____mypyc_generator_helper__` ← `CPyDef_linegen____rhs_transform_line_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___run_transformer` ← `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str` ← `CPyDef_black___format_file_contents` ← `CPyDef_black___format_file_in_place` ← `CPyDef_black___reformat_one` ← `CPyPy_black___reformat_one` ← `CPyDef_black___main` ← `CPyPy_black___main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `CPyDef_black___patched_main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyPy_black___patched_main` ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  -66.7% |    -2 | 0.6% → 0.2% |   3 → 1 | `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str` ← `CPyDef_black___format_file_contents` ← `CPyDef_black___format_file_in_place` ← `CPyDef_black___reformat_one` ← `CPyPy_black___reformat_one` ← `CPyDef_black___main` ← `CPyPy_black___main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `CPyDef_black___patched_main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyPy_black___patched_main` ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| removed |    -2 | 0.4% → 0.0% |   2 → 0 | `CPyDef_strings___sub_twice` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_strings___normalize_string_quotes` ← `CPyDef_linegen___visit_STRING_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_power_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_simple_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str` ← `CPyDef_black___format_file_contents` ← `CPyDef_black___format_file_in_place` ← `CPyDef_black___reformat_one` ← `CPyPy_black___reformat_one` ← `CPyDef_black___main` ← `CPyPy_black___main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `CPyDef_black___patched_main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyPy_black___patched_main` ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| removed |    -2 | 0.4% → 0.0% |   2 → 0 | `(unsymbolized)` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_linegen___transform_line_gen_____mypyc_generator_helper__` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str` ← `CPyDef_black___format_file_contents` ← `CPyDef_black___format_file_in_place` ← `CPyDef_black___reformat_one` ← `CPyPy_black___reformat_one` ← `CPyDef_black___main` ← `CPyPy_black___main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `CPyDef_black___patched_main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyPy_black___patched_main` ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| removed |    -2 | 0.4% → 0.0% |   2 → 0 | `CPyDef_strings___normalize_string_prefix` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyDef_linegen___visit_STRING_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_simple_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_funcdef_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_suite_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_stmt_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_default_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_linegen___visit_default_LineGenerator_gen_____mypyc_generator_helper__` ← `CPyDef_nodes___visit_Visitor_gen_____mypyc_generator_helper__` ← `CPyDef_black____format_str_once` ← `CPyDef_black___format_str` ← `CPyDef_black___format_file_contents` ← `CPyDef_black___format_file_in_place` ← `CPyDef_black___reformat_one` ← `CPyPy_black___reformat_one` ← `CPyDef_black___main` ← `CPyPy_black___main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `CPyDef_black___patched_main` (`/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`) ← `CPyPy_black___patched_main` ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
