# Sampling profile diff

Collected 203 → 206 samples (+3 samples, +1.5%).

| Category         | Change | Delta |             % |   Samples |
| ---------------- | -----: | ----: | ------------: | --------: |
| Third-party      |  -1.7% |    -3 | 85.7% → 83.0% | 174 → 171 |
| Standard library |  -4.5% |    -1 | 10.8% → 10.2% |   22 → 21 |
| Unknown          | +57.1% |    +4 |   3.4% → 5.3% |    7 → 11 |
| Ours             |    new |    +3 |   0.0% → 1.5% |     0 → 3 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
├── 196 → 195 samples (96.6% → 94.7%) _run_module_as_main at <frozen runpy>
│   ├── … 190 → 191 samples (93.6% → 92.7%) format_file_contents at /venv/lib/python3.11/site-packages/black/__init__.py
│   │   ├── 118 → 122 samples (58.1% → 59.2%) format_str
│   │   │   └── 118 → 121 samples (58.1% → 58.7%) _format_str_once
│   │   │       ├── 52 → 49 samples (25.6% → 23.8%, self 1.0%) visit at /venv/lib/python3.11/site-packages/black/nodes.py
│   │   │       │   ├── … 40 → 34 samples (19.7% → 16.5%, self 2.5% → 1.0%) visit_default at /venv/lib/python3.11/site-packages/black/linegen.py
│   │   │       │   │   ├── 32 → 24 samples (15.8% → 11.7%, self 2.0% → 1.9%, self 4.4% → 2.4% globally) append at /venv/lib/python3.11/site-packages/black/lines.py
│   │   │       │   │   │   ├── 15 → 13 samples (7.4% → 6.3%, self 3.0% → 3.9%, self 3.0% → 5.3% globally) mark at /venv/lib/python3.11/site-packages/black/brackets.py
│   │   │       │   │   │   │   └── 9 → 4 samples (4.4% → 1.9%, self 5.4% → 1.9% globally) is_split_before_delimiter
│   │   │       │   │   │   ├── 13 → 4 samples (6.4% → 1.9%, self 2.0% → 1.0%) whitespace at /venv/lib/python3.11/site-packages/black/nodes.py
│   │   │       │   │   │   │   ├── 6 → 1 sample (3.0% → 0.5%, self 0.5% → 1.0% globally) prev_sibling at /venv/lib/python3.11/site-packages/blib2to3/pytree.py
│   │   │       │   │   │   │   │   └── 6 → 1 sample (3.0% → 0.5%, self 3.9% → 1.0% globally) update_sibling_maps
│   │   │       │   │   │   │   └── 3 → 1 sample (1.5% → 0.5%) preceding_leaf …
│   │   │       │   │   │   └── 0 → 2 samples (0.0% → 1.0%) is_complex_subscript
│   │   │       │   │   └── 3 → 8 samples (1.5% → 3.9%) 5 more callees, led by (1.5% → 1.9%) generate_comments at /venv/lib/python3.11/site-packages/black/comments.py
│   │   │       │   └── 10 → 13 samples (4.9% → 6.3%) 9 more callees, led by (1.5%) visit_STRING at /venv/lib/python3.11/site-packages/black/linegen.py
│   │   │       ├── … 39 → 42 samples (19.2% → 20.4%, self 1.5% → 1.0%) parse_tokens at /venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py
│   │   │       │   ├── 22 → 31 samples (10.8% → 15.0%) addtoken at /venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py
│   │   │       │   │   └── 22 → 30 samples (10.8% → 14.6%, self 4.4% → 3.9%, self 6.4% → 7.8% globally) _addtoken
│   │   │       │   │       ├── 3 → 13 samples (1.5% → 6.3%) push
│   │   │       │   │       └── 10 → 9 samples (4.9% → 4.4%) 2 more callees, led by (3.0% → 1.9%) pop
│   │   │       │   └── 14 → 9 samples (6.9% → 4.4%) __next__
│   │   │       │       └── 14 → 8 samples (6.9% → 3.9%, self 3.4% → 3.9%, self 5.9% → 6.8% globally) generate_tokens at /venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py
│   │   │       │           └── 7 → 0 samples (3.4% → 0.0%) is_fstring_start
│   │   │       │               └── 7 → 0 samples (3.4% → 0.0%) <genexpr>
│   │   │       ├── 12 → 14 samples (5.9% → 6.8%, self 0.0% → 1.0%, self 2.0% → 1.5% globally) transform_line at /venv/lib/python3.11/site-packages/black/linegen.py
│   │   │       │   ├── 1 → 6 samples (0.5% → 2.9%) line_to_string at /venv/lib/python3.11/site-packages/black/lines.py
│   │   │       │   │   └── 1 → 6 samples (0.5% → 2.9%, self 0.5% → 1.9%, self 1.0% → 2.9% globally) __str__
│   │   │       │   │       └── 0 → 2 samples (0.0% → 1.0%) __str__ at /venv/lib/python3.11/site-packages/blib2to3/pytree.py
│   │   │       │   └── 11 → 6 samples (5.4% → 2.9%) 6 more callees, led by (3.0% → 2.4%) run_transformer
│   │   │       └── 15 → 16 samples (7.4% → 7.8%) 5 more callees, led by (3.4% → 2.4%) maybe_empty_lines at /venv/lib/python3.11/site-packages/black/lines.py
│   │   └── 72 → 69 samples (35.5% → 33.5%) check_stability_and_equivalence
│   │       ├── 51 → 47 samples (25.1% → 22.8%) assert_stable
│   │       │   └── 51 → 47 samples (25.1% → 22.8%) _format_str_once
│   │       │       └── 51 → 47 samples (25.1% → 22.8%) 8 more callees, led by (8.9% → 7.3%) visit at /venv/lib/python3.11/site-packages/black/nodes.py
│   │       └── 20 → 22 samples (9.9% → 10.7%) assert_equivalent
│   │           ├── … 12 → 17 samples (5.9% → 8.3%) parse at /usr/lib/python3.11/ast.py
│   │           └── 7 → 4 samples (3.4% → 1.9%) _stringify_ast at /venv/lib/python3.11/site-packages/black/parsing.py
│   └── 6 → 4 samples (3.0% → 1.9%) _get_module_details …
└── 7 → 11 samples (3.4% → 5.3%) (no call stack)
```

## Hottest functions

### Self samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % | Samples | Function               | Location                                                        |
| ------: | ----: | ----------: | ------: | ---------------------- | --------------------------------------------------------------- |
| +366.7% |   +11 | 1.5% → 6.8% |  3 → 14 | `push`                 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
| +250.0% |    +5 | 1.0% → 3.4% |   2 → 7 | `__init__`             | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|  +83.3% |    +5 | 3.0% → 5.3% |  6 → 11 | `mark`                 | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
|  +41.7% |    +5 | 5.9% → 8.3% | 12 → 17 | `parse`                | `/usr/lib/python3.11/ast.py`                                    |
|  +57.1% |    +4 | 3.4% → 5.3% |  7 → 11 | `(no call stack)`      | `<unknown>`                                                     |
| +200.0% |    +4 | 1.0% → 2.9% |   2 → 6 | `__str__`              | `/venv/lib/python3.11/site-packages/black/lines.py`             |
|     new |    +3 | 0.0% → 1.5% |   0 → 3 | `__init__`             | `<string>`                                                      |
|  +23.1% |    +3 | 6.4% → 7.8% | 13 → 16 | `_addtoken`            | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
|     new |    +3 | 0.0% → 1.5% |   0 → 3 | `visit_power`          | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
|     new |    +2 | 0.0% → 1.0% |   0 → 2 | `__str__`              | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|     new |    +2 | 0.0% → 1.0% |   0 → 2 | `_compile_bytecode`    | `<frozen importlib._bootstrap_external>`                        |
|     new |    +2 | 0.0% → 1.0% |   0 → 2 | `append_comment`       | `/venv/lib/python3.11/site-packages/black/lines.py`             |
| +100.0% |    +2 | 1.0% → 1.9% |   2 → 4 | `changed`              | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|  +16.7% |    +2 | 5.9% → 6.8% | 12 → 14 | `generate_tokens`      | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |
| +100.0% |    +2 | 1.0% → 1.9% |   2 → 4 | `hug_power_op`         | `/venv/lib/python3.11/site-packages/black/trans.py`             |
|     new |    +2 | 0.0% → 1.0% |   0 → 2 | `leaves`               | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|     new |    +2 | 0.0% → 1.0% |   0 → 2 | `maybe_empty_lines`    | `/venv/lib/python3.11/site-packages/black/lines.py`             |
|     new |    +2 | 0.0% → 1.0% |   0 → 2 | `visit_default`        | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
|     new |    +1 | 0.0% → 0.5% |   0 → 1 | `SpooledTemporaryFile` | `/usr/lib/python3.11/tempfile.py`                               |
|     new |    +1 | 0.0% → 0.5% |   0 → 1 | `__init__`             | `/venv/lib/python3.11/site-packages/black/trans.py`             |

##### Third-party

|  Change | Delta |           % | Samples | Function            | Location                                                        |
| ------: | ----: | ----------: | ------: | ------------------- | --------------------------------------------------------------- |
| +366.7% |   +11 | 1.5% → 6.8% |  3 → 14 | `push`              | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
| +250.0% |    +5 | 1.0% → 3.4% |   2 → 7 | `__init__`          | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|  +83.3% |    +5 | 3.0% → 5.3% |  6 → 11 | `mark`              | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
| +200.0% |    +4 | 1.0% → 2.9% |   2 → 6 | `__str__`           | `/venv/lib/python3.11/site-packages/black/lines.py`             |
|  +23.1% |    +3 | 6.4% → 7.8% | 13 → 16 | `_addtoken`         | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
|     new |    +3 | 0.0% → 1.5% |   0 → 3 | `visit_power`       | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
|     new |    +2 | 0.0% → 1.0% |   0 → 2 | `__str__`           | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|     new |    +2 | 0.0% → 1.0% |   0 → 2 | `append_comment`    | `/venv/lib/python3.11/site-packages/black/lines.py`             |
| +100.0% |    +2 | 1.0% → 1.9% |   2 → 4 | `changed`           | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|  +16.7% |    +2 | 5.9% → 6.8% | 12 → 14 | `generate_tokens`   | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |
| +100.0% |    +2 | 1.0% → 1.9% |   2 → 4 | `hug_power_op`      | `/venv/lib/python3.11/site-packages/black/trans.py`             |
|     new |    +2 | 0.0% → 1.0% |   0 → 2 | `leaves`            | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|     new |    +2 | 0.0% → 1.0% |   0 → 2 | `maybe_empty_lines` | `/venv/lib/python3.11/site-packages/black/lines.py`             |
|     new |    +2 | 0.0% → 1.0% |   0 → 2 | `visit_default`     | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
|     new |    +1 | 0.0% → 0.5% |   0 → 1 | `__init__`          | `/venv/lib/python3.11/site-packages/black/trans.py`             |
|     new |    +1 | 0.0% → 0.5% |   0 → 1 | `__next__`          | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`   |
|     new |    +1 | 0.0% → 0.5% |   0 → 1 | `any_open_brackets` | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
|  +33.3% |    +1 | 1.5% → 1.9% |   3 → 4 | `convert`           | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|     new |    +1 | 0.0% → 0.5% |   0 → 1 | `format_str`        | `/venv/lib/python3.11/site-packages/black/__init__.py`          |
|     new |    +1 | 0.0% → 0.5% |   0 → 1 | `get_open_lsqb`     | `/venv/lib/python3.11/site-packages/black/brackets.py`          |

##### Standard library

| Change | Delta |           % | Samples | Function               | Location                                 |
| -----: | ----: | ----------: | ------: | ---------------------- | ---------------------------------------- |
| +41.7% |    +5 | 5.9% → 8.3% | 12 → 17 | `parse`                | `/usr/lib/python3.11/ast.py`             |
|    new |    +2 | 0.0% → 1.0% |   0 → 2 | `_compile_bytecode`    | `<frozen importlib._bootstrap_external>` |
|    new |    +1 | 0.0% → 0.5% |   0 → 1 | `SpooledTemporaryFile` | `/usr/lib/python3.11/tempfile.py`        |
|    new |    +1 | 0.0% → 0.5% |   0 → 1 | `get_data`             | `<frozen importlib._bootstrap_external>` |

##### Unknown

| Change | Delta |           % | Samples | Function          | Location    |
| -----: | ----: | ----------: | ------: | ----------------- | ----------- |
| +57.1% |    +4 | 3.4% → 5.3% |  7 → 11 | `(no call stack)` | `<unknown>` |

##### Ours

| Change | Delta |           % | Samples | Function   | Location   |
| -----: | ----: | ----------: | ------: | ---------- | ---------- |
|    new |    +3 | 0.0% → 1.5% |   0 → 3 | `__init__` | `<string>` |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % | Samples | Function                    | Location                                                        |
| ------: | ----: | ----------: | ------: | --------------------------- | --------------------------------------------------------------- |
|  -63.6% |    -7 | 5.4% → 1.9% |  11 → 4 | `is_split_before_delimiter` | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
|  -85.7% |    -6 | 3.4% → 0.5% |   7 → 1 | `<genexpr>`                 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |
|  -75.0% |    -6 | 3.9% → 1.0% |   8 → 2 | `update_sibling_maps`       | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|  -80.0% |    -4 | 2.5% → 0.5% |   5 → 1 | `_maybe_empty_lines`        | `/venv/lib/python3.11/site-packages/black/lines.py`             |
|  -44.4% |    -4 | 4.4% → 2.4% |   9 → 5 | `append`                    | `/venv/lib/python3.11/site-packages/black/lines.py`             |
| removed |    -4 | 2.0% → 0.0% |   4 → 0 | `is_line_short_enough`      | `/venv/lib/python3.11/site-packages/black/lines.py`             |
|  -75.0% |    -3 | 2.0% → 0.5% |   4 → 1 | `__new__`                   | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|  -42.9% |    -3 | 3.4% → 1.9% |   7 → 4 | `_stringify_ast`            | `/venv/lib/python3.11/site-packages/black/parsing.py`           |
| removed |    -3 | 1.5% → 0.0% |   3 → 0 | `_type_check`               | `/usr/lib/python3.11/typing.py`                                 |
| removed |    -3 | 1.5% → 0.0% |   3 → 0 | `sub_twice`                 | `/venv/lib/python3.11/site-packages/black/strings.py`           |
| removed |    -2 | 1.0% → 0.0% |   2 → 0 | `_parse`                    | `/usr/lib/python3.11/re/_parser.py`                             |
|  -66.7% |    -2 | 1.5% → 0.5% |   3 → 1 | `pre_order`                 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|  -50.0% |    -2 | 2.0% → 1.0% |   4 → 2 | `type_repr`                 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|  -40.0% |    -2 | 2.5% → 1.5% |   5 → 3 | `visit_default`             | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
|  -50.0% |    -2 | 2.0% → 1.0% |   4 → 2 | `whitespace`                | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
| removed |    -1 | 0.5% → 0.0% |   1 → 0 | `<lambda>`                  | `/venv/lib/python3.11/site-packages/black/lines.py`             |
| removed |    -1 | 0.5% → 0.0% |   1 → 0 | `__bool__`                  | `/venv/lib/python3.11/site-packages/black/lines.py`             |
| removed |    -1 | 0.5% → 0.0% |   1 → 0 | `__getitem__`               | `/usr/lib/python3.11/typing.py`                                 |
| removed |    -1 | 0.5% → 0.0% |   1 → 0 | `__len__`                   | `/usr/lib/python3.11/re/_parser.py`                             |
|  -50.0% |    -1 | 1.0% → 0.5% |   2 → 1 | `all_lines`                 | `/venv/lib/python3.11/site-packages/black/lines.py`             |

##### Third-party

|  Change | Delta |           % | Samples | Function                          | Location                                                        |
| ------: | ----: | ----------: | ------: | --------------------------------- | --------------------------------------------------------------- |
|  -63.6% |    -7 | 5.4% → 1.9% |  11 → 4 | `is_split_before_delimiter`       | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
|  -85.7% |    -6 | 3.4% → 0.5% |   7 → 1 | `<genexpr>`                       | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |
|  -75.0% |    -6 | 3.9% → 1.0% |   8 → 2 | `update_sibling_maps`             | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|  -80.0% |    -4 | 2.5% → 0.5% |   5 → 1 | `_maybe_empty_lines`              | `/venv/lib/python3.11/site-packages/black/lines.py`             |
|  -44.4% |    -4 | 4.4% → 2.4% |   9 → 5 | `append`                          | `/venv/lib/python3.11/site-packages/black/lines.py`             |
| removed |    -4 | 2.0% → 0.0% |   4 → 0 | `is_line_short_enough`            | `/venv/lib/python3.11/site-packages/black/lines.py`             |
|  -75.0% |    -3 | 2.0% → 0.5% |   4 → 1 | `__new__`                         | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|  -42.9% |    -3 | 3.4% → 1.9% |   7 → 4 | `_stringify_ast`                  | `/venv/lib/python3.11/site-packages/black/parsing.py`           |
| removed |    -3 | 1.5% → 0.0% |   3 → 0 | `sub_twice`                       | `/venv/lib/python3.11/site-packages/black/strings.py`           |
|  -66.7% |    -2 | 1.5% → 0.5% |   3 → 1 | `pre_order`                       | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|  -50.0% |    -2 | 2.0% → 1.0% |   4 → 2 | `type_repr`                       | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|  -40.0% |    -2 | 2.5% → 1.5% |   5 → 3 | `visit_default`                   | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
|  -50.0% |    -2 | 2.0% → 1.0% |   4 → 2 | `whitespace`                      | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
| removed |    -1 | 0.5% → 0.0% |   1 → 0 | `<lambda>`                        | `/venv/lib/python3.11/site-packages/black/lines.py`             |
| removed |    -1 | 0.5% → 0.0% |   1 → 0 | `__bool__`                        | `/venv/lib/python3.11/site-packages/black/lines.py`             |
|  -50.0% |    -1 | 1.0% → 0.5% |   2 → 1 | `all_lines`                       | `/venv/lib/python3.11/site-packages/black/lines.py`             |
| removed |    -1 | 0.5% → 0.0% |   1 → 0 | `assert_is_leaf_string`           | `/venv/lib/python3.11/site-packages/black/strings.py`           |
| removed |    -1 | 0.5% → 0.0% |   1 → 0 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py`          |
|  -50.0% |    -1 | 1.0% → 0.5% |   2 → 1 | `classify`                        | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`    |
|  -50.0% |    -1 | 1.0% → 0.5% |   2 → 1 | `clone`                           | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |

##### Standard library

|  Change | Delta |           % | Samples | Function      | Location                             |
| ------: | ----: | ----------: | ------: | ------------- | ------------------------------------ |
| removed |    -3 | 1.5% → 0.0% |   3 → 0 | `_type_check` | `/usr/lib/python3.11/typing.py`      |
| removed |    -2 | 1.0% → 0.0% |   2 → 0 | `_parse`      | `/usr/lib/python3.11/re/_parser.py`  |
| removed |    -1 | 0.5% → 0.0% |   1 → 0 | `__getitem__` | `/usr/lib/python3.11/typing.py`      |
| removed |    -1 | 0.5% → 0.0% |   1 → 0 | `__len__`     | `/usr/lib/python3.11/re/_parser.py`  |
| removed |    -1 | 0.5% → 0.0% |   1 → 0 | `inner`       | `/usr/lib/python3.11/typing.py`      |
| removed |    -1 | 0.5% → 0.0% |   1 → 0 | `replace`     | `/usr/lib/python3.11/dataclasses.py` |
| removed |    -1 | 0.5% → 0.0% |   1 → 0 | `search`      | `/usr/lib/python3.11/re/__init__.py` |

#### Lines

Lines with the largest change in contribution to each function's self samples.

##### `push` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|  Change | Delta |             % | Samples | Location                                                               |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------------- |
| +400.0% |    +8 | 66.7% → 71.4% |  2 → 10 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:394 → 382` |
|     new |    +3 |  0.0% → 21.4% |   0 → 3 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:384`       |
|     new |    +1 |   0.0% → 7.1% |   0 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:374`       |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:395`       |

##### `__init__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|  Change | Delta |             % | Samples | Location                                                          |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------- |
|     new |    +3 |  0.0% → 42.9% |   0 → 3 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:255`       |
| +100.0% |    +1 | 50.0% → 28.6% |   1 → 2 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:267 → 256` |
|     new |    +1 |  0.0% → 14.3% |   0 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:258`       |
| removed |    -1 |  50.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:400`       |
|     new |    +1 |  0.0% → 14.3% |   0 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:406`       |

##### `mark` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|  Change | Delta |             % | Samples | Location                                                   |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------- |
| +300.0% |    +6 | 33.3% → 72.7% |   2 → 8 | `/venv/lib/python3.11/site-packages/black/brackets.py:112` |
|     new |    +1 |   0.0% → 9.1% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/brackets.py:70`  |
| removed |    -1 |  16.7% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/brackets.py:98`  |
|     new |    +1 |   0.0% → 9.1% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/brackets.py:99`  |
| removed |    -1 |  16.7% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/brackets.py:113` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

| Change | Delta |      % | Samples | Location                        |
| -----: | ----: | -----: | ------: | ------------------------------- |
| +41.7% |    +5 | 100.0% | 12 → 17 | `/usr/lib/python3.11/ast.py:50` |

##### `__str__` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |             % | Samples | Location                                                |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------- |
|     new |    +5 |  0.0% → 83.3% |   0 → 5 | `/venv/lib/python3.11/site-packages/black/lines.py:490` |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `/venv/lib/python3.11/site-packages/black/lines.py:501` |
|     new |    +1 |  0.0% → 16.7% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/lines.py:488` |

##### `__init__` (`<string>`)

| Change | Delta |             % | Samples | Location     |
| -----: | ----: | ------------: | ------: | ------------ |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `<string>:7` |

##### `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|  Change | Delta |            % | Samples | Location                                                               |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------------------------- |
| +400.0% |    +4 | 7.7% → 31.3% |   1 → 5 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:297 → 285` |
|     new |    +3 | 0.0% → 18.8% |   0 → 3 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:287`       |
|  -66.7% |    -2 | 23.1% → 6.3% |   3 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:314 → 302` |
|  -50.0% |    -1 | 15.4% → 6.3% |   2 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:298 → 286` |
| removed |    -1 |  7.7% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:290`       |

##### `visit_power` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |            % | Samples | Location                                                  |
| -----: | ----: | -----------: | ------: | --------------------------------------------------------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `/venv/lib/python3.11/site-packages/black/linegen.py:343` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/linegen.py:342` |

##### `__str__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

| Change | Delta |            % | Samples | Location                                                    |
| -----: | ----: | -----------: | ------: | ----------------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:429` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:435` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |             % | Samples | Location                                     |
| -----: | ----: | ------------: | ------: | -------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `<frozen importlib._bootstrap_external>:729` |

##### `append_comment` (`/venv/lib/python3.11/site-packages/black/lines.py`)

| Change | Delta |            % | Samples | Location                                                |
| -----: | ----: | -----------: | ------: | ------------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/lines.py:381` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/lines.py:390` |

##### `changed` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|  Change | Delta |             % | Samples | Location                                                          |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------- |
| +200.0% |    +2 | 50.0% → 75.0% |   1 → 3 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:175 → 164` |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:163`       |
| removed |    -1 |  50.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:172`       |

##### `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

|  Change | Delta |            % | Samples | Location                                                                  |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------- |
|  -87.5% |    -7 | 66.7% → 7.1% |   8 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:875 → 864` |
|     new |    +2 | 0.0% → 14.3% |   0 → 2 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:815`       |
|     new |    +1 |  0.0% → 7.1% |   0 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:596`       |
|     new |    +1 |  0.0% → 7.1% |   0 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:599`       |
| +100.0% |    +1 | 8.3% → 14.3% |   1 → 2 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:614 → 603` |

##### `hug_power_op` (`/venv/lib/python3.11/site-packages/black/trans.py`)

|  Change | Delta |              % | Samples | Location                                               |
| ------: | ----: | -------------: | ------: | ------------------------------------------------------ |
| +300.0% |    +3 | 50.0% → 100.0% |   1 → 4 | `/venv/lib/python3.11/site-packages/black/trans.py:91` |
| removed |    -1 |   50.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/trans.py:85` |

##### `leaves` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

| Change | Delta |             % | Samples | Location                                                    |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:212` |

##### `maybe_empty_lines` (`/venv/lib/python3.11/site-packages/black/lines.py`)

| Change | Delta |            % | Samples | Location                                                |
| -----: | ----: | -----------: | ------: | ------------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/lines.py:573` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/lines.py:583` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

| Change | Delta |            % | Samples | Location                                                |
| -----: | ----: | -----------: | ------: | ------------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/nodes.py:176` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/nodes.py:180` |

##### `SpooledTemporaryFile` (`/usr/lib/python3.11/tempfile.py`)

| Change | Delta |             % | Samples | Location                              |
| -----: | ----: | ------------: | ------: | ------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `/usr/lib/python3.11/tempfile.py:844` |

##### `__init__` (`/venv/lib/python3.11/site-packages/black/trans.py`)

| Change | Delta |             % | Samples | Location                                                |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/trans.py:278` |

##### `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

| Change | Delta |             % | Samples | Location                                                         |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py:84` |

##### `any_open_brackets` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

| Change | Delta |             % | Samples | Location                                                   |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/brackets.py:137` |

##### `convert` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|  Change | Delta |            % | Samples | Location                                                    |
| ------: | ----: | -----------: | ------: | ----------------------------------------------------------- |
|     new |    +1 | 0.0% → 25.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:475` |
|     new |    +1 | 0.0% → 25.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:489` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:494` |

##### `format_str` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |             % | Samples | Location                                                    |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/__init__.py:1204` |

##### `get_open_lsqb` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

| Change | Delta |             % | Samples | Location                                                   |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/brackets.py:215` |

##### `get_data` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |             % | Samples | Location                                      |
| -----: | ----: | ------------: | ------: | --------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<frozen importlib._bootstrap_external>:1130` |

##### `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

|  Change | Delta |              % | Samples | Location                                                   |
| ------: | ----: | -------------: | ------: | ---------------------------------------------------------- |
|  -60.0% |    -6 | 90.9% → 100.0% |  10 → 4 | `/venv/lib/python3.11/site-packages/black/brackets.py:240` |
| removed |    -1 |    9.1% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/brackets.py:270` |

##### `<genexpr>` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

| Change | Delta |      % | Samples | Location                                                                  |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------- |
| -85.7% |    -6 | 100.0% |   7 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py:471 → 460` |

##### `update_sibling_maps` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|  Change | Delta |             % | Samples | Location                                                          |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------- |
| removed |    -6 |  75.0% → 0.0% |   6 → 0 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:376`       |
|     new |    +1 |  0.0% → 50.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:364`       |
|  -50.0% |    -1 | 25.0% → 50.0% |   2 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:377 → 366` |

##### `_maybe_empty_lines` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |             % | Samples | Location                                                |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------- |
| removed |    -3 |  60.0% → 0.0% |   3 → 0 | `/venv/lib/python3.11/site-packages/black/lines.py:679` |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/lines.py:619` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/lines.py:620` |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/lines.py:685` |

##### `append` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |            % | Samples | Location                                               |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------ |
| removed |    -3 | 33.3% → 0.0% |   3 → 0 | `/venv/lib/python3.11/site-packages/black/lines.py:85` |
| removed |    -2 | 22.2% → 0.0% |   2 → 0 | `/venv/lib/python3.11/site-packages/black/lines.py:79` |
| removed |    -2 | 22.2% → 0.0% |   2 → 0 | `/venv/lib/python3.11/site-packages/black/lines.py:97` |
|     new |    +1 | 0.0% → 20.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/lines.py:73` |
|     new |    +1 | 0.0% → 20.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/lines.py:78` |

##### `is_line_short_enough` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |            % | Samples | Location                                                |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------- |
| removed |    -3 | 75.0% → 0.0% |   3 → 0 | `/venv/lib/python3.11/site-packages/black/lines.py:818` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/lines.py:822` |

##### `__new__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

| Change | Delta |      % | Samples | Location                                                        |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:84 → 73` |

##### `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|  Change | Delta |             % | Samples | Location                                                  |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------- |
| removed |    -2 |  28.6% → 0.0% |   2 → 0 | `/venv/lib/python3.11/site-packages/black/parsing.py:214` |
|     new |    +2 |  0.0% → 50.0% |   0 → 2 | `/venv/lib/python3.11/site-packages/black/parsing.py:225` |
| removed |    -1 |  14.3% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/parsing.py:176` |
| removed |    -1 |  14.3% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/parsing.py:185` |
|  -50.0% |    -1 | 28.6% → 25.0% |   2 → 1 | `/venv/lib/python3.11/site-packages/black/parsing.py:193` |

##### `_type_check` (`/usr/lib/python3.11/typing.py`)

|  Change | Delta |             % | Samples | Location                            |
| ------: | ----: | ------------: | ------: | ----------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `/usr/lib/python3.11/typing.py:186` |

##### `sub_twice` (`/venv/lib/python3.11/site-packages/black/strings.py`)

|  Change | Delta |             % | Samples | Location                                                 |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `/venv/lib/python3.11/site-packages/black/strings.py:34` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py`)

|  Change | Delta |             % | Samples | Location                                |
| ------: | ----: | ------------: | ------: | --------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `/usr/lib/python3.11/re/_parser.py:594` |

##### `pre_order` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

| Change | Delta |      % | Samples | Location                                                          |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:318 → 307` |

##### `type_repr` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|  Change | Delta |             % | Samples | Location                                                   |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------- |
| removed |    -2 |  50.0% → 0.0% |   2 → 0 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:40` |
| removed |    -2 |  50.0% → 0.0% |   2 → 0 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:42` |
|     new |    +2 | 0.0% → 100.0% |   0 → 2 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:43` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|  Change | Delta |             % | Samples | Location                                                  |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------- |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/linegen.py:134` |
|  -50.0% |    -1 | 40.0% → 33.3% |   2 → 1 | `/venv/lib/python3.11/site-packages/black/linegen.py:136` |

##### `whitespace` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

|  Change | Delta |            % | Samples | Location                                                |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------- |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/nodes.py:203` |
|     new |    +1 | 0.0% → 50.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/nodes.py:233` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/nodes.py:277` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/nodes.py:365` |

##### `<lambda>` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |             % | Samples | Location                                                |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/lines.py:264` |

##### `__bool__` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |             % | Samples | Location                                                |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/lines.py:506` |

##### `__getitem__` (`/usr/lib/python3.11/typing.py`)

|  Change | Delta |             % | Samples | Location                            |
| ------: | ----: | ------------: | ------: | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `/usr/lib/python3.11/typing.py:470` |

##### `__len__` (`/usr/lib/python3.11/re/_parser.py`)

|  Change | Delta |             % | Samples | Location                                |
| ------: | ----: | ------------: | ------: | --------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `/usr/lib/python3.11/re/_parser.py:159` |

##### `all_lines` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |             % | Samples | Location                                                |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `/venv/lib/python3.11/site-packages/black/lines.py:541` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/black/lines.py:530` |

##### `assert_is_leaf_string` (`/venv/lib/python3.11/site-packages/black/strings.py`)

|  Change | Delta |             % | Samples | Location                                                  |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/strings.py:127` |

##### `check_stability_and_equivalence` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|  Change | Delta |             % | Samples | Location                                                    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/black/__init__.py:1050` |

##### `classify` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|  Change | Delta |             % | Samples | Location                                                         |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:363` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py:333` |

##### `clone` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|  Change | Delta |            % | Samples | Location                                                    |
| ------: | ----: | -----------: | ------: | ----------------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py:458` |

##### `inner` (`/usr/lib/python3.11/typing.py`)

|  Change | Delta |             % | Samples | Location                            |
| ------: | ----: | ------------: | ------: | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `/usr/lib/python3.11/typing.py:341` |

##### `replace` (`/usr/lib/python3.11/dataclasses.py`)

|  Change | Delta |             % | Samples | Location                                  |
| ------: | ----: | ------------: | ------: | ----------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `/usr/lib/python3.11/dataclasses.py:1491` |

##### `search` (`/usr/lib/python3.11/re/__init__.py`)

|  Change | Delta |             % | Samples | Location                                 |
| ------: | ----: | ------------: | ------: | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `/usr/lib/python3.11/re/__init__.py:173` |

#### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `push` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|  Change | Delta |      % | Samples | Caller      | Location                                                     |
| ------: | ----: | -----: | ------: | ----------- | ------------------------------------------------------------ |
| +366.7% |   +11 | 100.0% |  3 → 14 | `_addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `__init__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|  Change | Delta |              % | Samples | Caller                | Location                                                |
| ------: | ----: | -------------: | ------: | --------------------- | ------------------------------------------------------- |
| +200.0% |    +4 | 100.0% → 85.7% |   2 → 6 | `convert`             | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |
|     new |    +1 |   0.0% → 14.3% |   0 → 1 | `wrap_in_parentheses` | `/venv/lib/python3.11/site-packages/black/nodes.py`     |

##### `mark` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

| Change | Delta |      % | Samples | Caller   | Location                                            |
| -----: | ----: | -----: | ------: | -------- | --------------------------------------------------- |
| +83.3% |    +5 | 100.0% |  6 → 11 | `append` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

| Change | Delta |      % | Samples | Caller                  | Location                                              |
| -----: | ----: | -----: | ------: | ----------------------- | ----------------------------------------------------- |
| +41.7% |    +5 | 100.0% | 12 → 17 | `_parse_single_version` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `__str__` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |             % | Samples | Caller             | Location                                               |
| ------: | ----: | ------------: | ------: | ------------------ | ------------------------------------------------------ |
| +300.0% |    +3 | 50.0% → 66.7% |   1 → 4 | `line_to_string`   | `/venv/lib/python3.11/site-packages/black/lines.py`    |
| +100.0% |    +1 | 50.0% → 33.3% |   1 → 2 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `__init__` (`<string>`)

| Change | Delta |            % | Samples | Caller              | Location                                            |
| -----: | ----: | -----------: | ------: | ------------------- | --------------------------------------------------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `maybe_empty_lines` | `/venv/lib/python3.11/site-packages/black/lines.py` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `all_lines`         | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

| Change | Delta |      % | Samples | Caller     | Location                                                     |
| -----: | ----: | -----: | ------: | ---------- | ------------------------------------------------------------ |
| +23.1% |    +3 | 100.0% | 13 → 16 | `addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `visit_power` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |             % | Samples | Caller  | Location                                            |
| -----: | ----: | ------------: | ------: | ------- | --------------------------------------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `__str__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

| Change | Delta |             % | Samples | Caller    | Location                                            |
| -----: | ----: | ------------: | ------: | --------- | --------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `__str__` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |             % | Samples | Caller     | Location                                 |
| -----: | ----: | ------------: | ------: | ---------- | ---------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `get_code` | `<frozen importlib._bootstrap_external>` |

##### `append_comment` (`/venv/lib/python3.11/site-packages/black/lines.py`)

| Change | Delta |             % | Samples | Caller   | Location                                            |
| -----: | ----: | ------------: | ------: | -------- | --------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `append` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `changed` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|  Change | Delta |             % | Samples | Caller    | Location                                                |
| ------: | ----: | ------------: | ------: | --------- | ------------------------------------------------------- |
| +200.0% |    +2 | 50.0% → 75.0% |   1 → 3 | `changed` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

| Change | Delta |      % | Samples | Caller     | Location                                                      |
| -----: | ----: | -----: | ------: | ---------- | ------------------------------------------------------------- |
| +16.7% |    +2 | 100.0% | 12 → 14 | `__next__` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `hug_power_op` (`/venv/lib/python3.11/site-packages/black/trans.py`)

|  Change | Delta |              % | Samples | Caller                              | Location                                              |
| ------: | ----: | -------------: | ------: | ----------------------------------- | ----------------------------------------------------- |
| +300.0% |    +3 | 50.0% → 100.0% |   1 → 4 | `_hugging_power_ops_line_to_string` | `/venv/lib/python3.11/site-packages/black/linegen.py` |
| removed |    -1 |   50.0% → 0.0% |   1 → 0 | `run_transformer`                   | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `leaves` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

| Change | Delta |             % | Samples | Caller   | Location                                                |
| -----: | ----: | ------------: | ------: | -------- | ------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `leaves` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `maybe_empty_lines` (`/venv/lib/python3.11/site-packages/black/lines.py`)

| Change | Delta |             % | Samples | Caller             | Location                                               |
| -----: | ----: | ------------: | ------: | ------------------ | ------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

| Change | Delta |             % | Samples | Caller          | Location                                              |
| -----: | ----: | ------------: | ------: | --------------- | ----------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `SpooledTemporaryFile` (`/usr/lib/python3.11/tempfile.py`)

| Change | Delta |             % | Samples | Caller     | Location                          |
| -----: | ----: | ------------: | ------: | ---------- | --------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<module>` | `/usr/lib/python3.11/tempfile.py` |

##### `__init__` (`/venv/lib/python3.11/site-packages/black/trans.py`)

| Change | Delta |             % | Samples | Caller           | Location                                              |
| -----: | ----: | ------------: | ------: | ---------------- | ----------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `transform_line` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

| Change | Delta |             % | Samples | Caller         | Location                                                      |
| -----: | ----: | ------------: | ------: | -------------- | ------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `parse_tokens` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `any_open_brackets` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

| Change | Delta |             % | Samples | Caller          | Location                                              |
| -----: | ----: | ------------: | ------: | --------------- | ----------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `convert` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|  Change | Delta |             % | Samples | Caller | Location                                                     |
| ------: | ----: | ------------: | ------: | ------ | ------------------------------------------------------------ |
| +100.0% |    +1 | 33.3% → 50.0% |   1 → 2 | `pop`  | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `format_str` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |             % | Samples | Caller                 | Location                                               |
| -----: | ----: | ------------: | ------: | ---------------------- | ------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `format_file_contents` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `get_open_lsqb` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

| Change | Delta |             % | Samples | Caller                 | Location                                            |
| -----: | ----: | ------------: | ------: | ---------------------- | --------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `is_complex_subscript` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `get_data` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |             % | Samples | Caller     | Location                                 |
| -----: | ----: | ------------: | ------: | ---------- | ---------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `get_code` | `<frozen importlib._bootstrap_external>` |

##### `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

| Change | Delta |      % | Samples | Caller | Location                                               |
| -----: | ----: | -----: | ------: | ------ | ------------------------------------------------------ |
| -63.6% |    -7 | 100.0% |  11 → 4 | `mark` | `/venv/lib/python3.11/site-packages/black/brackets.py` |

##### `<genexpr>` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

| Change | Delta |      % | Samples | Caller             | Location                                                        |
| -----: | ----: | -----: | ------: | ------------------ | --------------------------------------------------------------- |
| -85.7% |    -6 | 100.0% |   7 → 1 | `is_fstring_start` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |

##### `update_sibling_maps` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

| Change | Delta |      % | Samples | Caller         | Location                                                |
| -----: | ----: | -----: | ------: | -------------- | ------------------------------------------------------- |
| -75.0% |    -6 | 100.0% |   8 → 2 | `prev_sibling` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `_maybe_empty_lines` (`/venv/lib/python3.11/site-packages/black/lines.py`)

| Change | Delta |      % | Samples | Caller              | Location                                            |
| -----: | ----: | -----: | ------: | ------------------- | --------------------------------------------------- |
| -80.0% |    -4 | 100.0% |   5 → 1 | `maybe_empty_lines` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `append` (`/venv/lib/python3.11/site-packages/black/lines.py`)

| Change | Delta |      % | Samples | Caller          | Location                                              |
| -----: | ----: | -----: | ------: | --------------- | ----------------------------------------------------- |
| -44.4% |    -4 | 100.0% |   9 → 5 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `is_line_short_enough` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |             % | Samples | Caller           | Location                                              |
| ------: | ----: | ------------: | ------: | ---------------- | ----------------------------------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `transform_line` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `__new__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|  Change | Delta |              % | Samples | Caller                | Location                                                |
| ------: | ----: | -------------: | ------: | --------------------- | ------------------------------------------------------- |
|  -66.7% |    -2 | 75.0% → 100.0% |   3 → 1 | `convert`             | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |
| removed |    -1 |   25.0% → 0.0% |   1 → 0 | `wrap_in_parentheses` | `/venv/lib/python3.11/site-packages/black/nodes.py`     |

##### `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

|  Change | Delta |              % | Samples | Caller                           | Location                                               |
| ------: | ----: | -------------: | ------: | -------------------------------- | ------------------------------------------------------ |
| removed |    -2 |   28.6% → 0.0% |   2 → 0 | `assert_equivalent`              | `/venv/lib/python3.11/site-packages/black/__init__.py` |
|  -20.0% |    -1 | 71.4% → 100.0% |   5 → 4 | `_stringify_ast_with_new_parent` | `/venv/lib/python3.11/site-packages/black/parsing.py`  |

##### `_type_check` (`/usr/lib/python3.11/typing.py`)

|  Change | Delta |             % | Samples | Caller     | Location                        |
| ------: | ----: | ------------: | ------: | ---------- | ------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `__init__` | `/usr/lib/python3.11/typing.py` |

##### `sub_twice` (`/venv/lib/python3.11/site-packages/black/strings.py`)

|  Change | Delta |             % | Samples | Caller                    | Location                                              |
| ------: | ----: | ------------: | ------: | ------------------------- | ----------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `normalize_string_quotes` | `/venv/lib/python3.11/site-packages/black/strings.py` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py`)

|  Change | Delta |             % | Samples | Caller       | Location                            |
| ------: | ----: | ------------: | ------: | ------------ | ----------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `_parse_sub` | `/usr/lib/python3.11/re/_parser.py` |

##### `pre_order` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

| Change | Delta |      % | Samples | Caller      | Location                                                |
| -----: | ----: | -----: | ------: | ----------- | ------------------------------------------------------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `pre_order` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `type_repr` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

| Change | Delta |      % | Samples | Caller  | Location                                            |
| -----: | ----: | -----: | ------: | ------- | --------------------------------------------------- |
| -50.0% |    -2 | 100.0% |   4 → 2 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |              % | Samples | Caller         | Location                                              |
| -----: | ----: | -------------: | ------: | -------------- | ----------------------------------------------------- |
| -60.0% |    -3 | 100.0% → 66.7% |   5 → 2 | `visit`        | `/venv/lib/python3.11/site-packages/black/nodes.py`   |
|    new |    +1 |   0.0% → 33.3% |   0 → 1 | `visit_factor` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `whitespace` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

| Change | Delta |      % | Samples | Caller   | Location                                            |
| -----: | ----: | -----: | ------: | -------- | --------------------------------------------------- |
| -50.0% |    -2 | 100.0% |   4 → 2 | `append` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `<lambda>` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |             % | Samples | Caller                                             | Location                                            |
| ------: | ----: | ------------: | ------: | -------------------------------------------------- | --------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `contains_implicit_multiline_string_with_comments` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `__bool__` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |             % | Samples | Caller                     | Location                                            |
| ------: | ----: | ------------: | ------: | -------------------------- | --------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `_is_triple_quoted_string` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `__getitem__` (`/usr/lib/python3.11/typing.py`)

|  Change | Delta |             % | Samples | Caller         | Location                                            |
| ------: | ----: | ------------: | ------: | -------------- | --------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `hug_power_op` | `/venv/lib/python3.11/site-packages/black/trans.py` |

##### `__len__` (`/usr/lib/python3.11/re/_parser.py`)

|  Change | Delta |             % | Samples | Caller        | Location                            |
| ------: | ----: | ------------: | ------: | ------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `__setitem__` | `/usr/lib/python3.11/re/_parser.py` |

##### `all_lines` (`/venv/lib/python3.11/site-packages/black/lines.py`)

| Change | Delta |      % | Samples | Caller             | Location                                               |
| -----: | ----: | -----: | ------: | ------------------ | ------------------------------------------------------ |
| -50.0% |    -1 | 100.0% |   2 → 1 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `assert_is_leaf_string` (`/venv/lib/python3.11/site-packages/black/strings.py`)

|  Change | Delta |             % | Samples | Caller              | Location                                              |
| ------: | ----: | ------------: | ------: | ------------------- | ----------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `get_string_prefix` | `/venv/lib/python3.11/site-packages/black/strings.py` |

##### `check_stability_and_equivalence` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

|  Change | Delta |             % | Samples | Caller                 | Location                                               |
| ------: | ----: | ------------: | ------: | ---------------------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `format_file_contents` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `classify` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

| Change | Delta |      % | Samples | Caller     | Location                                                     |
| -----: | ----: | -----: | ------: | ---------- | ------------------------------------------------------------ |
| -50.0% |    -1 | 100.0% |   2 → 1 | `addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `clone` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

| Change | Delta |      % | Samples | Caller         | Location                                            |
| -----: | ----: | -----: | ------: | -------------- | --------------------------------------------------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `hug_power_op` | `/venv/lib/python3.11/site-packages/black/trans.py` |

##### `inner` (`/usr/lib/python3.11/typing.py`)

|  Change | Delta |             % | Samples | Caller           | Location                                              |
| ------: | ----: | ------------: | ------: | ---------------- | ----------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `transform_line` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `replace` (`/usr/lib/python3.11/dataclasses.py`)

|  Change | Delta |             % | Samples | Caller                                  | Location                                              |
| ------: | ----: | ------------: | ------: | --------------------------------------- | ----------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `_maybe_split_omitting_optional_parens` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `search` (`/usr/lib/python3.11/re/__init__.py`)

|  Change | Delta |             % | Samples | Caller         | Location                                              |
| ------: | ----: | ------------: | ------: | -------------- | ----------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `visit_STRING` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

### Total samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |   Samples | Function                            | Location                                                      |
| ------: | ----: | ------------: | --------: | ----------------------------------- | ------------------------------------------------------------- |
|  +69.2% |   +18 | 12.8% → 21.4% |   26 → 44 | `_addtoken`                         | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`  |
|  +60.7% |   +17 | 13.8% → 21.8% |   28 → 45 | `addtoken`                          | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`  |
|  +23.5% |   +12 | 25.1% → 30.6% |   51 → 63 | `lib2to3_parse`                     | `/venv/lib/python3.11/site-packages/black/parsing.py`         |
|  +23.5% |   +12 | 25.1% → 30.6% |   51 → 63 | `parse_string`                      | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
|  +23.5% |   +12 | 25.1% → 30.6% |   51 → 63 | `parse_tokens`                      | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
| +366.7% |   +11 |   1.5% → 6.8% |    3 → 14 | `push`                              | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`  |
| +300.0% |    +6 |   1.0% → 3.9% |     2 → 8 | `__str__`                           | `/venv/lib/python3.11/site-packages/black/lines.py`           |
| +250.0% |    +5 |   1.0% → 3.4% |     2 → 7 | `__init__`                          | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`       |
|  +41.7% |    +5 |   5.9% → 8.3% |   12 → 17 | `_parse_single_version`             | `/venv/lib/python3.11/site-packages/black/parsing.py`         |
| +500.0% |    +5 |   0.5% → 2.9% |     1 → 6 | `line_to_string`                    | `/venv/lib/python3.11/site-packages/black/lines.py`           |
|  +41.7% |    +5 |   5.9% → 8.3% |   12 → 17 | `parse`                             | `/usr/lib/python3.11/ast.py`                                  |
|  +41.7% |    +5 |   5.9% → 8.3% |   12 → 17 | `parse_ast`                         | `/venv/lib/python3.11/site-packages/black/parsing.py`         |
|  +57.1% |    +4 |   3.4% → 5.3% |    7 → 11 | `(no call stack)`                   | `<unknown>`                                                   |
|   +3.4% |    +4 | 58.1% → 59.2% | 118 → 122 | `format_str`                        | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
|     new |    +3 |   0.0% → 1.5% |     0 → 3 | `__init__`                          | `<string>`                                                    |
| +300.0% |    +3 |   0.5% → 1.9% |     1 → 4 | `_hugging_power_ops_line_to_string` | `/venv/lib/python3.11/site-packages/black/linegen.py`         |
|  +37.5% |    +3 |   3.9% → 5.3% |    8 → 11 | `convert`                           | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`       |
|     new |    +3 |   0.0% → 1.5% |     0 → 3 | `get_code`                          | `<frozen importlib._bootstrap_external>`                      |
|  +50.0% |    +3 |   3.0% → 4.4% |     6 → 9 | `pop`                               | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`  |
|  +75.0% |    +3 |   2.0% → 3.4% |     4 → 7 | `prefix`                            | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`       |

##### Third-party

|  Change | Delta |             % |   Samples | Function                            | Location                                                      |
| ------: | ----: | ------------: | --------: | ----------------------------------- | ------------------------------------------------------------- |
|  +69.2% |   +18 | 12.8% → 21.4% |   26 → 44 | `_addtoken`                         | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`  |
|  +60.7% |   +17 | 13.8% → 21.8% |   28 → 45 | `addtoken`                          | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`  |
|  +23.5% |   +12 | 25.1% → 30.6% |   51 → 63 | `lib2to3_parse`                     | `/venv/lib/python3.11/site-packages/black/parsing.py`         |
|  +23.5% |   +12 | 25.1% → 30.6% |   51 → 63 | `parse_string`                      | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
|  +23.5% |   +12 | 25.1% → 30.6% |   51 → 63 | `parse_tokens`                      | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |
| +366.7% |   +11 |   1.5% → 6.8% |    3 → 14 | `push`                              | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`  |
| +300.0% |    +6 |   1.0% → 3.9% |     2 → 8 | `__str__`                           | `/venv/lib/python3.11/site-packages/black/lines.py`           |
| +250.0% |    +5 |   1.0% → 3.4% |     2 → 7 | `__init__`                          | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`       |
|  +41.7% |    +5 |   5.9% → 8.3% |   12 → 17 | `_parse_single_version`             | `/venv/lib/python3.11/site-packages/black/parsing.py`         |
| +500.0% |    +5 |   0.5% → 2.9% |     1 → 6 | `line_to_string`                    | `/venv/lib/python3.11/site-packages/black/lines.py`           |
|  +41.7% |    +5 |   5.9% → 8.3% |   12 → 17 | `parse_ast`                         | `/venv/lib/python3.11/site-packages/black/parsing.py`         |
|   +3.4% |    +4 | 58.1% → 59.2% | 118 → 122 | `format_str`                        | `/venv/lib/python3.11/site-packages/black/__init__.py`        |
| +300.0% |    +3 |   0.5% → 1.9% |     1 → 4 | `_hugging_power_ops_line_to_string` | `/venv/lib/python3.11/site-packages/black/linegen.py`         |
|  +37.5% |    +3 |   3.9% → 5.3% |    8 → 11 | `convert`                           | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`       |
|  +50.0% |    +3 |   3.0% → 4.4% |     6 → 9 | `pop`                               | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`  |
|  +75.0% |    +3 |   2.0% → 3.4% |     4 → 7 | `prefix`                            | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`       |
|     new |    +2 |   0.0% → 1.0% |     0 → 2 | `<module>`                          | `/venv/lib/python3.11/site-packages/black/cache.py`           |
|     new |    +2 |   0.0% → 1.0% |     0 → 2 | `<module>`                          | `/venv/lib/python3.11/site-packages/click/__init__.py`        |
|     new |    +2 |   0.0% → 1.0% |     0 → 2 | `<module>`                          | `/venv/lib/python3.11/site-packages/click/core.py`            |
|     new |    +2 |   0.0% → 1.0% |     0 → 2 | `__str__`                           | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`       |

##### Standard library

| Change | Delta |             % |   Samples | Function               | Location                                 |
| -----: | ----: | ------------: | --------: | ---------------------- | ---------------------------------------- |
| +41.7% |    +5 |   5.9% → 8.3% |   12 → 17 | `parse`                | `/usr/lib/python3.11/ast.py`             |
|    new |    +3 |   0.0% → 1.5% |     0 → 3 | `get_code`             | `<frozen importlib._bootstrap_external>` |
|    new |    +2 |   0.0% → 1.0% |     0 → 2 | `<module>`             | `/usr/lib/python3.11/tempfile.py`        |
|    new |    +2 |   0.0% → 1.0% |     0 → 2 | `_compile_bytecode`    | `<frozen importlib._bootstrap_external>` |
|    new |    +1 |   0.0% → 0.5% |     0 → 1 | `SpooledTemporaryFile` | `/usr/lib/python3.11/tempfile.py`        |
|  +0.5% |    +1 | 93.6% → 92.7% | 190 → 191 | `_run_code`            | `<frozen runpy>`                         |
|    new |    +1 |   0.0% → 0.5% |     0 → 1 | `get_data`             | `<frozen importlib._bootstrap_external>` |

##### Unknown

| Change | Delta |           % | Samples | Function          | Location    |
| -----: | ----: | ----------: | ------: | ----------------- | ----------- |
| +57.1% |    +4 | 3.4% → 5.3% |  7 → 11 | `(no call stack)` | `<unknown>` |

##### Ours

| Change | Delta |           % | Samples | Function   | Location   |
| -----: | ----: | ----------: | ------: | ---------- | ---------- |
|    new |    +3 | 0.0% → 1.5% |   0 → 3 | `__init__` | `<string>` |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

##### Third-party

|  Change | Delta |             % | Samples | Function                    | Location                                                        |
| ------: | ----: | ------------: | ------: | --------------------------- | --------------------------------------------------------------- |
|  -70.0% |    -7 |   4.9% → 1.5% |  10 → 3 | `_maybe_empty_lines`        | `/venv/lib/python3.11/site-packages/black/lines.py`             |
|  -10.1% |    -7 | 34.0% → 30.1% | 69 → 62 | `visit_stmt`                | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
|  -53.8% |    -7 |   6.4% → 2.9% |  13 → 6 | `whitespace`                | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
|  -85.7% |    -6 |   3.4% → 0.5% |   7 → 1 | `<genexpr>`                 | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |
|  -15.4% |    -6 | 19.2% → 16.0% | 39 → 33 | `append`                    | `/venv/lib/python3.11/site-packages/black/lines.py`             |
|  -85.7% |    -6 |   3.4% → 0.5% |   7 → 1 | `is_fstring_start`          | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |
|  -54.5% |    -6 |   5.4% → 2.4% |  11 → 5 | `is_split_before_delimiter` | `/venv/lib/python3.11/site-packages/black/brackets.py`          |
|  -75.0% |    -6 |   3.9% → 1.0% |   8 → 2 | `update_sibling_maps`       | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|   -8.6% |    -6 | 34.5% → 31.1% | 70 → 64 | `visit`                     | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
|   -8.6% |    -6 | 34.5% → 31.1% | 70 → 64 | `visit_default`             | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
|   -8.6% |    -6 | 34.5% → 31.1% | 70 → 64 | `visit_default`             | `/venv/lib/python3.11/site-packages/black/nodes.py`             |
|   -8.8% |    -6 | 33.5% → 30.1% | 68 → 62 | `visit_funcdef`             | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
|  -11.3% |    -6 | 26.1% → 22.8% | 53 → 47 | `visit_simple_stmt`         | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
|   -9.0% |    -6 | 33.0% → 29.6% | 67 → 61 | `visit_suite`               | `/venv/lib/python3.11/site-packages/black/linegen.py`           |
|  -25.0% |    -5 |   9.9% → 7.3% | 20 → 15 | `generate_tokens`           | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |
| removed |    -5 |   2.5% → 0.0% |   5 → 0 | `is_line_short_enough`      | `/venv/lib/python3.11/site-packages/black/lines.py`             |
|  -55.6% |    -5 |   4.4% → 1.9% |   9 → 4 | `prev_sibling`              | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py`         |
|  -20.0% |    -4 |   9.9% → 7.8% | 20 → 16 | `__next__`                  | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`   |
|   -7.8% |    -4 | 25.1% → 22.8% | 51 → 47 | `assert_stable`             | `/venv/lib/python3.11/site-packages/black/__init__.py`          |
|  -36.4% |    -4 |   5.4% → 3.4% |  11 → 7 | `maybe_empty_lines`         | `/venv/lib/python3.11/site-packages/black/lines.py`             |

##### Standard library

|  Change | Delta |             % |   Samples | Function                    | Location                                 |
| ------: | ----: | ------------: | --------: | --------------------------- | ---------------------------------------- |
| removed |    -3 |   1.5% → 0.0% |     3 → 0 | `__init__`                  | `/usr/lib/python3.11/typing.py`          |
| removed |    -3 |   1.5% → 0.0% |     3 → 0 | `_compile`                  | `/usr/lib/python3.11/re/__init__.py`     |
| removed |    -3 |   1.5% → 0.0% |     3 → 0 | `_parse`                    | `/usr/lib/python3.11/re/_parser.py`      |
| removed |    -3 |   1.5% → 0.0% |     3 → 0 | `_parse_sub`                | `/usr/lib/python3.11/re/_parser.py`      |
| removed |    -3 |   1.5% → 0.0% |     3 → 0 | `_type_check`               | `/usr/lib/python3.11/typing.py`          |
| removed |    -3 |   1.5% → 0.0% |     3 → 0 | `compile`                   | `/usr/lib/python3.11/re/__init__.py`     |
| removed |    -3 |   1.5% → 0.0% |     3 → 0 | `compile`                   | `/usr/lib/python3.11/re/_compiler.py`    |
| removed |    -3 |   1.5% → 0.0% |     3 → 0 | `parse`                     | `/usr/lib/python3.11/re/_parser.py`      |
|  -33.3% |    -2 |   3.0% → 1.9% |     6 → 4 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`          |
|  -33.3% |    -2 |   3.0% → 1.9% |     6 → 4 | `_find_and_load`            | `<frozen importlib._bootstrap>`          |
|  -33.3% |    -2 |   3.0% → 1.9% |     6 → 4 | `_find_and_load_unlocked`   | `<frozen importlib._bootstrap>`          |
|  -33.3% |    -2 |   3.0% → 1.9% |     6 → 4 | `_get_module_details`       | `<frozen runpy>`                         |
|  -33.3% |    -2 |   3.0% → 1.9% |     6 → 4 | `_load_unlocked`            | `<frozen importlib._bootstrap>`          |
|  -33.3% |    -2 |   3.0% → 1.9% |     6 → 4 | `exec_module`               | `<frozen importlib._bootstrap_external>` |
| removed |    -1 |   0.5% → 0.0% |     1 → 0 | `__getitem__`               | `/usr/lib/python3.11/typing.py`          |
| removed |    -1 |   0.5% → 0.0% |     1 → 0 | `__len__`                   | `/usr/lib/python3.11/re/_parser.py`      |
| removed |    -1 |   0.5% → 0.0% |     1 → 0 | `__setitem__`               | `/usr/lib/python3.11/re/_parser.py`      |
|   -0.5% |    -1 | 96.6% → 94.7% | 196 → 195 | `_run_module_as_main`       | `<frozen runpy>`                         |
| removed |    -1 |   0.5% → 0.0% |     1 → 0 | `inner`                     | `/usr/lib/python3.11/typing.py`          |
| removed |    -1 |   0.5% → 0.0% |     1 → 0 | `replace`                   | `/usr/lib/python3.11/dataclasses.py`     |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

| Change | Delta |      % | Samples | Caller     | Location                                                     |
| -----: | ----: | -----: | ------: | ---------- | ------------------------------------------------------------ |
| +69.2% |   +18 | 100.0% | 26 → 44 | `addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

| Change | Delta |      % | Samples | Caller         | Location                                                      |
| -----: | ----: | -----: | ------: | -------------- | ------------------------------------------------------------- |
| +60.7% |   +17 | 100.0% | 28 → 45 | `parse_tokens` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

| Change | Delta |      % | Samples | Caller             | Location                                               |
| -----: | ----: | -----: | ------: | ------------------ | ------------------------------------------------------ |
| +23.5% |   +12 | 100.0% | 51 → 63 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `parse_string` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

| Change | Delta |      % | Samples | Caller          | Location                                              |
| -----: | ----: | -----: | ------: | --------------- | ----------------------------------------------------- |
| +23.5% |   +12 | 100.0% | 51 → 63 | `lib2to3_parse` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

| Change | Delta |      % | Samples | Caller         | Location                                                      |
| -----: | ----: | -----: | ------: | -------------- | ------------------------------------------------------------- |
| +23.5% |   +12 | 100.0% | 51 → 63 | `parse_string` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `push` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|  Change | Delta |      % | Samples | Caller      | Location                                                     |
| ------: | ----: | -----: | ------: | ----------- | ------------------------------------------------------------ |
| +366.7% |   +11 | 100.0% |  3 → 14 | `_addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `__str__` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |             % | Samples | Caller             | Location                                               |
| ------: | ----: | ------------: | ------: | ------------------ | ------------------------------------------------------ |
| +500.0% |    +5 | 50.0% → 75.0% |   1 → 6 | `line_to_string`   | `/venv/lib/python3.11/site-packages/black/lines.py`    |
| +100.0% |    +1 | 50.0% → 25.0% |   1 → 2 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `__init__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|  Change | Delta |              % | Samples | Caller                | Location                                                |
| ------: | ----: | -------------: | ------: | --------------------- | ------------------------------------------------------- |
| +200.0% |    +4 | 100.0% → 85.7% |   2 → 6 | `convert`             | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |
|     new |    +1 |   0.0% → 14.3% |   0 → 1 | `wrap_in_parentheses` | `/venv/lib/python3.11/site-packages/black/nodes.py`     |

##### `_parse_single_version` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

| Change | Delta |      % | Samples | Caller      | Location                                              |
| -----: | ----: | -----: | ------: | ----------- | ----------------------------------------------------- |
| +41.7% |    +5 | 100.0% | 12 → 17 | `parse_ast` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `line_to_string` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |      % | Samples | Caller           | Location                                              |
| ------: | ----: | -----: | ------: | ---------------- | ----------------------------------------------------- |
| +500.0% |    +5 | 100.0% |   1 → 6 | `transform_line` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `parse` (`/usr/lib/python3.11/ast.py`)

| Change | Delta |      % | Samples | Caller                  | Location                                              |
| -----: | ----: | -----: | ------: | ----------------------- | ----------------------------------------------------- |
| +41.7% |    +5 | 100.0% | 12 → 17 | `_parse_single_version` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `parse_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

| Change | Delta |      % | Samples | Caller              | Location                                               |
| -----: | ----: | -----: | ------: | ------------------- | ------------------------------------------------------ |
| +41.7% |    +5 | 100.0% | 12 → 17 | `assert_equivalent` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `format_str` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % |   Samples | Caller                 | Location                                               |
| -----: | ----: | -----: | --------: | ---------------------- | ------------------------------------------------------ |
|  +3.4% |    +4 | 100.0% | 118 → 122 | `format_file_contents` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `__init__` (`<string>`)

| Change | Delta |            % | Samples | Caller              | Location                                            |
| -----: | ----: | -----------: | ------: | ------------------- | --------------------------------------------------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `maybe_empty_lines` | `/venv/lib/python3.11/site-packages/black/lines.py` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `all_lines`         | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `_hugging_power_ops_line_to_string` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|  Change | Delta |      % | Samples | Caller           | Location                                              |
| ------: | ----: | -----: | ------: | ---------------- | ----------------------------------------------------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `transform_line` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `convert` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

| Change | Delta |             % | Samples | Caller | Location                                                     |
| -----: | ----: | ------------: | ------: | ------ | ------------------------------------------------------------ |
| +75.0% |    +3 | 50.0% → 63.6% |   4 → 7 | `pop`  | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `get_code` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |             % | Samples | Caller        | Location                                 |
| -----: | ----: | ------------: | ------: | ------------- | ---------------------------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `exec_module` | `<frozen importlib._bootstrap_external>` |

##### `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

| Change | Delta |      % | Samples | Caller      | Location                                                     |
| -----: | ----: | -----: | ------: | ----------- | ------------------------------------------------------------ |
| +50.0% |    +3 | 100.0% |   6 → 9 | `_addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `prefix` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|  Change | Delta |             % | Samples | Caller                      | Location                                               |
| ------: | ----: | ------------: | ------: | --------------------------- | ------------------------------------------------------ |
| +200.0% |    +2 | 25.0% → 42.9% |   1 → 3 | `normalize_trailing_prefix` | `/venv/lib/python3.11/site-packages/black/comments.py` |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `maybe_empty_lines`         | `/venv/lib/python3.11/site-packages/black/lines.py`    |
|     new |    +1 |  0.0% → 14.3% |   0 → 1 | `visit_default`             | `/venv/lib/python3.11/site-packages/black/linegen.py`  |
| +100.0% |    +1 | 25.0% → 28.6% |   1 → 2 | `wrap_in_parentheses`       | `/venv/lib/python3.11/site-packages/black/nodes.py`    |

##### `<module>` (`/venv/lib/python3.11/site-packages/black/cache.py`)

| Change | Delta |             % | Samples | Caller                      | Location                        |
| -----: | ----: | ------------: | ------: | --------------------------- | ------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `<module>` (`/venv/lib/python3.11/site-packages/click/__init__.py`)

| Change | Delta |             % | Samples | Caller                      | Location                        |
| -----: | ----: | ------------: | ------: | --------------------------- | ------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `<module>` (`/venv/lib/python3.11/site-packages/click/core.py`)

| Change | Delta |             % | Samples | Caller                      | Location                        |
| -----: | ----: | ------------: | ------: | --------------------------- | ------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `__str__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

| Change | Delta |             % | Samples | Caller    | Location                                            |
| -----: | ----: | ------------: | ------: | --------- | --------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `__str__` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `<module>` (`/usr/lib/python3.11/tempfile.py`)

| Change | Delta |             % | Samples | Caller                      | Location                        |
| -----: | ----: | ------------: | ------: | --------------------------- | ------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |             % | Samples | Caller     | Location                                 |
| -----: | ----: | ------------: | ------: | ---------- | ---------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `get_code` | `<frozen importlib._bootstrap_external>` |

##### `SpooledTemporaryFile` (`/usr/lib/python3.11/tempfile.py`)

| Change | Delta |             % | Samples | Caller     | Location                          |
| -----: | ----: | ------------: | ------: | ---------- | --------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<module>` | `/usr/lib/python3.11/tempfile.py` |

##### `_run_code` (`<frozen runpy>`)

| Change | Delta |      % |   Samples | Caller                | Location         |
| -----: | ----: | -----: | --------: | --------------------- | ---------------- |
|  +0.5% |    +1 | 100.0% | 190 → 191 | `_run_module_as_main` | `<frozen runpy>` |

##### `get_data` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |             % | Samples | Caller     | Location                                 |
| -----: | ----: | ------------: | ------: | ---------- | ---------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `get_code` | `<frozen importlib._bootstrap_external>` |

##### `_maybe_empty_lines` (`/venv/lib/python3.11/site-packages/black/lines.py`)

| Change | Delta |      % | Samples | Caller              | Location                                            |
| -----: | ----: | -----: | ------: | ------------------- | --------------------------------------------------- |
| -70.0% |    -7 | 100.0% |  10 → 3 | `maybe_empty_lines` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |      % | Samples | Caller  | Location                                            |
| -----: | ----: | -----: | ------: | ------- | --------------------------------------------------- |
| -10.1% |    -7 | 100.0% | 69 → 62 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `whitespace` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

| Change | Delta |      % | Samples | Caller   | Location                                            |
| -----: | ----: | -----: | ------: | -------- | --------------------------------------------------- |
| -53.8% |    -7 | 100.0% |  13 → 6 | `append` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `<genexpr>` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

| Change | Delta |      % | Samples | Caller             | Location                                                        |
| -----: | ----: | -----: | ------: | ------------------ | --------------------------------------------------------------- |
| -85.7% |    -6 | 100.0% |   7 → 1 | `is_fstring_start` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |

##### `append` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |             % | Samples | Caller                     | Location                                              |
| ------: | ----: | ------------: | ------: | -------------------------- | ----------------------------------------------------- |
|  -15.8% |    -6 | 97.4% → 97.0% | 38 → 32 | `visit_default`            | `/venv/lib/python3.11/site-packages/black/linegen.py` |
| removed |    -1 |   2.6% → 0.0% |   1 → 0 | `bracket_split_build_line` | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|     new |    +1 |   0.0% → 3.0% |   0 → 1 | `hug_power_op`             | `/venv/lib/python3.11/site-packages/black/trans.py`   |

##### `is_fstring_start` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

| Change | Delta |      % | Samples | Caller            | Location                                                        |
| -----: | ----: | -----: | ------: | ----------------- | --------------------------------------------------------------- |
| -85.7% |    -6 | 100.0% |   7 → 1 | `generate_tokens` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |

##### `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

| Change | Delta |      % | Samples | Caller | Location                                               |
| -----: | ----: | -----: | ------: | ------ | ------------------------------------------------------ |
| -54.5% |    -6 | 100.0% |  11 → 5 | `mark` | `/venv/lib/python3.11/site-packages/black/brackets.py` |

##### `update_sibling_maps` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

| Change | Delta |      % | Samples | Caller         | Location                                                |
| -----: | ----: | -----: | ------: | -------------- | ------------------------------------------------------- |
| -75.0% |    -6 | 100.0% |   8 → 2 | `prev_sibling` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

| Change | Delta |             % | Samples | Caller             | Location                                               |
| -----: | ----: | ------------: | ------: | ------------------ | ------------------------------------------------------ |
| -10.1% |    -7 | 98.6% → 96.9% | 69 → 62 | `visit_stmt`       | `/venv/lib/python3.11/site-packages/black/linegen.py`  |
|  -8.6% |    -6 |        100.0% | 70 → 64 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |
|  -8.6% |    -6 |        100.0% | 70 → 64 | `visit_default`    | `/venv/lib/python3.11/site-packages/black/nodes.py`    |
|  -8.8% |    -6 | 97.1% → 96.9% | 68 → 62 | `visit_funcdef`    | `/venv/lib/python3.11/site-packages/black/linegen.py`  |
|    new |    +2 |   0.0% → 3.1% |   0 → 2 | `visit_decorators` | `/venv/lib/python3.11/site-packages/black/linegen.py`  |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |             % | Samples | Caller              | Location                                              |
| -----: | ----: | ------------: | ------: | ------------------- | ----------------------------------------------------- |
|  -8.6% |    -6 |        100.0% | 70 → 64 | `visit`             | `/venv/lib/python3.11/site-packages/black/nodes.py`   |
| -11.5% |    -6 | 74.3% → 71.9% | 52 → 46 | `visit_simple_stmt` | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  -9.0% |    -6 | 95.7% → 95.3% | 67 → 61 | `visit_suite`       | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|    new |    +2 |   0.0% → 3.1% |   0 → 2 | `visit_NUMBER`      | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|    new |    +2 |   0.0% → 3.1% |   0 → 2 | `visit_factor`      | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

| Change | Delta |      % | Samples | Caller          | Location                                              |
| -----: | ----: | -----: | ------: | --------------- | ----------------------------------------------------- |
|  -8.6% |    -6 | 100.0% | 70 → 64 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |      % | Samples | Caller  | Location                                            |
| -----: | ----: | -----: | ------: | ------- | --------------------------------------------------- |
|  -8.8% |    -6 | 100.0% | 68 → 62 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `visit_simple_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |      % | Samples | Caller  | Location                                            |
| -----: | ----: | -----: | ------: | ------- | --------------------------------------------------- |
| -11.3% |    -6 | 100.0% | 53 → 47 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `visit_suite` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |      % | Samples | Caller  | Location                                            |
| -----: | ----: | -----: | ------: | ------- | --------------------------------------------------- |
|  -9.0% |    -6 | 100.0% | 67 → 61 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

| Change | Delta |      % | Samples | Caller     | Location                                                      |
| -----: | ----: | -----: | ------: | ---------- | ------------------------------------------------------------- |
| -25.0% |    -5 | 100.0% | 20 → 15 | `__next__` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `is_line_short_enough` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |             % | Samples | Caller           | Location                                              |
| ------: | ----: | ------------: | ------: | ---------------- | ----------------------------------------------------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `transform_line` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `prev_sibling` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

| Change | Delta |             % | Samples | Caller           | Location                                            |
| -----: | ----: | ------------: | ------: | ---------------- | --------------------------------------------------- |
| -66.7% |    -4 | 66.7% → 50.0% |   6 → 2 | `whitespace`     | `/venv/lib/python3.11/site-packages/black/nodes.py` |
| -33.3% |    -1 | 33.3% → 50.0% |   3 → 2 | `preceding_leaf` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

| Change | Delta |      % | Samples | Caller         | Location                                                      |
| -----: | ----: | -----: | ------: | -------------- | ------------------------------------------------------------- |
| -20.0% |    -4 | 100.0% | 20 → 16 | `parse_tokens` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `assert_stable` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % | Samples | Caller                            | Location                                               |
| -----: | ----: | -----: | ------: | --------------------------------- | ------------------------------------------------------ |
|  -7.8% |    -4 | 100.0% | 51 → 47 | `check_stability_and_equivalence` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `maybe_empty_lines` (`/venv/lib/python3.11/site-packages/black/lines.py`)

| Change | Delta |      % | Samples | Caller             | Location                                               |
| -----: | ----: | -----: | ------: | ------------------ | ------------------------------------------------------ |
| -36.4% |    -4 | 100.0% |  11 → 7 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `__init__` (`/usr/lib/python3.11/typing.py`)

|  Change | Delta |             % | Samples | Caller     | Location                                                       |
| ------: | ----: | ------------: | ------: | ---------- | -------------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `<module>` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/grammar.py` |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `__init__` | `/usr/lib/python3.11/typing.py`                                |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py`)

|  Change | Delta |             % | Samples | Caller    | Location                             |
| ------: | ----: | ------------: | ------: | --------- | ------------------------------------ |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `compile` | `/usr/lib/python3.11/re/__init__.py` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py`)

|  Change | Delta |             % | Samples | Caller       | Location                            |
| ------: | ----: | ------------: | ------: | ------------ | ----------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `_parse_sub` | `/usr/lib/python3.11/re/_parser.py` |

##### `_parse_sub` (`/usr/lib/python3.11/re/_parser.py`)

|  Change | Delta |             % | Samples | Caller   | Location                            |
| ------: | ----: | ------------: | ------: | -------- | ----------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `_parse` | `/usr/lib/python3.11/re/_parser.py` |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `parse`  | `/usr/lib/python3.11/re/_parser.py` |

##### `_type_check` (`/usr/lib/python3.11/typing.py`)

|  Change | Delta |             % | Samples | Caller     | Location                        |
| ------: | ----: | ------------: | ------: | ---------- | ------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `__init__` | `/usr/lib/python3.11/typing.py` |

##### `compile` (`/usr/lib/python3.11/re/__init__.py`)

|  Change | Delta |             % | Samples | Caller      | Location                                                     |
| ------: | ----: | ------------: | ------: | ----------- | ------------------------------------------------------------ |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `Specifier` | `/venv/lib/python3.11/site-packages/packaging/specifiers.py` |

##### `compile` (`/usr/lib/python3.11/re/_compiler.py`)

|  Change | Delta |             % | Samples | Caller     | Location                             |
| ------: | ----: | ------------: | ------: | ---------- | ------------------------------------ |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `_compile` | `/usr/lib/python3.11/re/__init__.py` |

##### `parse` (`/usr/lib/python3.11/re/_parser.py`)

|  Change | Delta |             % | Samples | Caller    | Location                              |
| ------: | ----: | ------------: | ------: | --------- | ------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `compile` | `/usr/lib/python3.11/re/_compiler.py` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

| Change | Delta |      % | Samples | Caller        | Location                                 |
| -----: | ----: | -----: | ------: | ------------- | ---------------------------------------- |
| -33.3% |    -2 | 100.0% |   6 → 4 | `exec_module` | `<frozen importlib._bootstrap_external>` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|  Change | Delta |            % | Samples | Caller     | Location                                                |
| ------: | ----: | -----------: | ------: | ---------- | ------------------------------------------------------- |
| removed |    -3 | 50.0% → 0.0% |   3 → 0 | `<module>` | `/venv/lib/python3.11/site-packages/black/comments.py`  |
| removed |    -3 | 50.0% → 0.0% |   3 → 0 | `<module>` | `/venv/lib/python3.11/site-packages/black/files.py`     |
| removed |    -3 | 50.0% → 0.0% |   3 → 0 | `<module>` | `/venv/lib/python3.11/site-packages/black/nodes.py`     |
| removed |    -3 | 50.0% → 0.0% |   3 → 0 | `<module>` | `/venv/lib/python3.11/site-packages/black/strings.py`   |
| removed |    -3 | 50.0% → 0.0% |   3 → 0 | `<module>` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

| Change | Delta |      % | Samples | Caller           | Location                        |
| -----: | ----: | -----: | ------: | ---------------- | ------------------------------- |
| -33.3% |    -2 | 100.0% |   6 → 4 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `_get_module_details` (`<frozen runpy>`)

| Change | Delta |      % | Samples | Caller                | Location         |
| -----: | ----: | -----: | ------: | --------------------- | ---------------- |
| -33.3% |    -2 | 100.0% |   6 → 4 | `_get_module_details` | `<frozen runpy>` |
| -33.3% |    -2 | 100.0% |   6 → 4 | `_run_module_as_main` | `<frozen runpy>` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

| Change | Delta |      % | Samples | Caller                    | Location                        |
| -----: | ----: | -----: | ------: | ------------------------- | ------------------------------- |
| -33.3% |    -2 | 100.0% |   6 → 4 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `exec_module` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |      % | Samples | Caller           | Location                        |
| -----: | ----: | -----: | ------: | ---------------- | ------------------------------- |
| -33.3% |    -2 | 100.0% |   6 → 4 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `__getitem__` (`/usr/lib/python3.11/typing.py`)

|  Change | Delta |             % | Samples | Caller         | Location                                            |
| ------: | ----: | ------------: | ------: | -------------- | --------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `hug_power_op` | `/venv/lib/python3.11/site-packages/black/trans.py` |

##### `__len__` (`/usr/lib/python3.11/re/_parser.py`)

|  Change | Delta |             % | Samples | Caller        | Location                            |
| ------: | ----: | ------------: | ------: | ------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `__setitem__` | `/usr/lib/python3.11/re/_parser.py` |

##### `__setitem__` (`/usr/lib/python3.11/re/_parser.py`)

|  Change | Delta |             % | Samples | Caller   | Location                            |
| ------: | ----: | ------------: | ------: | -------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `_parse` | `/usr/lib/python3.11/re/_parser.py` |

##### `inner` (`/usr/lib/python3.11/typing.py`)

|  Change | Delta |             % | Samples | Caller           | Location                                              |
| ------: | ----: | ------------: | ------: | ---------------- | ----------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `transform_line` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `replace` (`/usr/lib/python3.11/dataclasses.py`)

|  Change | Delta |             % | Samples | Caller                                  | Location                                              |
| ------: | ----: | ------------: | ------: | --------------------------------------- | ----------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `_maybe_split_omitting_optional_parens` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

|  Change | Delta |             % | Samples | Callee  | Location                                                     |
| ------: | ----: | ------------: | ------: | ------- | ------------------------------------------------------------ |
| +366.7% |   +11 | 11.5% → 31.8% |  3 → 14 | `push`  | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |
|  +50.0% |    +3 | 23.1% → 20.5% |   6 → 9 | `pop`   | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |
|  +25.0% |    +1 | 15.4% → 11.4% |   4 → 5 | `shift` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

| Change | Delta |             % | Samples | Callee      | Location                                                     |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------------------------------------ |
| +69.2% |   +18 | 92.9% → 97.8% | 26 → 44 | `_addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |
| -50.0% |    -1 |   7.1% → 2.2% |   2 → 1 | `classify`  | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py` |

##### `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

| Change | Delta |      % | Samples | Callee         | Location                                                      |
| -----: | ----: | -----: | ------: | -------------- | ------------------------------------------------------------- |
| +23.5% |   +12 | 100.0% | 51 → 63 | `parse_string` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `parse_string` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

| Change | Delta |      % | Samples | Callee         | Location                                                      |
| -----: | ----: | -----: | ------: | -------------- | ------------------------------------------------------------- |
| +23.5% |   +12 | 100.0% | 51 → 63 | `parse_tokens` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

| Change | Delta |             % | Samples | Callee     | Location                                                      |
| -----: | ----: | ------------: | ------: | ---------- | ------------------------------------------------------------- |
| +60.7% |   +17 | 54.9% → 71.4% | 28 → 45 | `addtoken` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`  |
| -20.0% |    -4 | 39.2% → 25.4% | 20 → 16 | `__next__` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py` |

##### `__str__` (`/venv/lib/python3.11/site-packages/black/lines.py`)

| Change | Delta |            % | Samples | Callee    | Location                                                |
| -----: | ----: | -----------: | ------: | --------- | ------------------------------------------------------- |
|    new |    +2 | 0.0% → 25.0% |   0 → 2 | `__str__` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `_parse_single_version` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

| Change | Delta |      % | Samples | Callee  | Location                     |
| -----: | ----: | -----: | ------: | ------- | ---------------------------- |
| +41.7% |    +5 | 100.0% | 12 → 17 | `parse` | `/usr/lib/python3.11/ast.py` |

##### `line_to_string` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |      % | Samples | Callee    | Location                                            |
| ------: | ----: | -----: | ------: | --------- | --------------------------------------------------- |
| +500.0% |    +5 | 100.0% |   1 → 6 | `__str__` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `parse_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`)

| Change | Delta |      % | Samples | Callee                  | Location                                              |
| -----: | ----: | -----: | ------: | ----------------------- | ----------------------------------------------------- |
| +41.7% |    +5 | 100.0% | 12 → 17 | `_parse_single_version` | `/venv/lib/python3.11/site-packages/black/parsing.py` |

##### `format_str` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |              % |   Samples | Callee             | Location                                               |
| -----: | ----: | -------------: | --------: | ------------------ | ------------------------------------------------------ |
|  +2.5% |    +3 | 100.0% → 99.2% | 118 → 121 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `_hugging_power_ops_line_to_string` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|  Change | Delta |      % | Samples | Callee         | Location                                            |
| ------: | ----: | -----: | ------: | -------------- | --------------------------------------------------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `hug_power_op` | `/venv/lib/python3.11/site-packages/black/trans.py` |

##### `convert` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|  Change | Delta |             % | Samples | Callee     | Location                                                |
| ------: | ----: | ------------: | ------: | ---------- | ------------------------------------------------------- |
| +200.0% |    +4 | 25.0% → 54.5% |   2 → 6 | `__init__` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |
|  -66.7% |    -2 |  37.5% → 9.1% |   3 → 1 | `__new__`  | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `get_code` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |            % | Samples | Callee              | Location                                 |
| -----: | ----: | -----------: | ------: | ------------------- | ---------------------------------------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `_compile_bytecode` | `<frozen importlib._bootstrap_external>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `get_data`          | `<frozen importlib._bootstrap_external>` |

##### `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`)

| Change | Delta |             % | Samples | Callee    | Location                                                |
| -----: | ----: | ------------: | ------: | --------- | ------------------------------------------------------- |
| +75.0% |    +3 | 66.7% → 77.8% |   4 → 7 | `convert` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `prefix` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

|  Change | Delta |             % | Samples | Callee    | Location                                                |
| ------: | ----: | ------------: | ------: | --------- | ------------------------------------------------------- |
| +100.0% |    +2 | 50.0% → 57.1% |   2 → 4 | `changed` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `<module>` (`/venv/lib/python3.11/site-packages/black/cache.py`)

| Change | Delta |             % | Samples | Callee           | Location                        |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `<module>` (`/venv/lib/python3.11/site-packages/click/__init__.py`)

| Change | Delta |             % | Samples | Callee           | Location                        |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `<module>` (`/venv/lib/python3.11/site-packages/click/core.py`)

| Change | Delta |             % | Samples | Callee           | Location                        |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `<module>` (`/usr/lib/python3.11/tempfile.py`)

| Change | Delta |            % | Samples | Callee                 | Location                          |
| -----: | ----: | -----------: | ------: | ---------------------- | --------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `SpooledTemporaryFile` | `/usr/lib/python3.11/tempfile.py` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `_find_and_load`       | `<frozen importlib._bootstrap>`   |

##### `_run_code` (`<frozen runpy>`)

| Change | Delta |      % |   Samples | Callee     | Location                                               |
| -----: | ----: | -----: | --------: | ---------- | ------------------------------------------------------ |
|  +0.5% |    +1 | 100.0% | 190 → 191 | `<module>` | `/venv/lib/python3.11/site-packages/black/__main__.py` |

##### `_maybe_empty_lines` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |            % | Samples | Callee         | Location                                            |
| ------: | ----: | -----------: | ------: | -------------- | --------------------------------------------------- |
| removed |    -3 | 30.0% → 0.0% |   3 → 0 | `is_docstring` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |           % | Samples | Callee                       | Location                                              |
| -----: | ----: | ----------: | ------: | ---------------------------- | ----------------------------------------------------- |
| -10.1% |    -7 |      100.0% | 69 → 62 | `visit`                      | `/venv/lib/python3.11/site-packages/black/nodes.py`   |
| -16.7% |    -1 | 8.7% → 8.1% |   6 → 5 | `normalize_invisible_parens` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `whitespace` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

| Change | Delta |             % | Samples | Callee           | Location                                                |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------------------------------- |
| -66.7% |    -4 | 46.2% → 33.3% |   6 → 2 | `prev_sibling`   | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |
| -33.3% |    -1 | 23.1% → 33.3% |   3 → 2 | `preceding_leaf` | `/venv/lib/python3.11/site-packages/black/nodes.py`     |

##### `append` (`/venv/lib/python3.11/site-packages/black/lines.py`)

| Change | Delta |             % | Samples | Callee                     | Location                                            |
| -----: | ----: | ------------: | ------: | -------------------------- | --------------------------------------------------- |
| -53.8% |    -7 | 33.3% → 18.2% |  13 → 6 | `whitespace`               | `/venv/lib/python3.11/site-packages/black/nodes.py` |
|    new |    +2 |   0.0% → 6.1% |   0 → 2 | `append_comment`           | `/venv/lib/python3.11/site-packages/black/lines.py` |
|    new |    +2 |   0.0% → 6.1% |   0 → 2 | `is_complex_subscript`     | `/venv/lib/python3.11/site-packages/black/lines.py` |
|    new |    +1 |   0.0% → 3.0% |   0 → 1 | `has_magic_trailing_comma` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `is_fstring_start` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

| Change | Delta |      % | Samples | Callee      | Location                                                        |
| -----: | ----: | -----: | ------: | ----------- | --------------------------------------------------------------- |
| -85.7% |    -6 | 100.0% |   7 → 1 | `<genexpr>` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |

##### `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`)

| Change | Delta |            % | Samples | Callee      | Location                                            |
| -----: | ----: | -----------: | ------: | ----------- | --------------------------------------------------- |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `is_vararg` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

| Change | Delta |             % | Samples | Callee              | Location                                              |
| -----: | ----: | ------------: | ------: | ------------------- | ----------------------------------------------------- |
| -10.1% |    -7 | 98.6% → 96.9% | 69 → 62 | `visit_stmt`        | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  -8.6% |    -6 |        100.0% | 70 → 64 | `visit_default`     | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  -8.8% |    -6 | 97.1% → 96.9% | 68 → 62 | `visit_funcdef`     | `/venv/lib/python3.11/site-packages/black/linegen.py` |
| -11.3% |    -6 | 75.7% → 73.4% | 53 → 47 | `visit_simple_stmt` | `/venv/lib/python3.11/site-packages/black/linegen.py` |
|  -9.0% |    -6 | 95.7% → 95.3% | 67 → 61 | `visit_suite`       | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |             % | Samples | Callee              | Location                                               |
| -----: | ----: | ------------: | ------: | ------------------- | ------------------------------------------------------ |
| -15.8% |    -6 | 54.3% → 50.0% | 38 → 32 | `append`            | `/venv/lib/python3.11/site-packages/black/lines.py`    |
|  -8.6% |    -6 |        100.0% | 70 → 64 | `visit_default`     | `/venv/lib/python3.11/site-packages/black/nodes.py`    |
| +66.7% |    +2 |   4.3% → 7.8% |   3 → 5 | `generate_comments` | `/venv/lib/python3.11/site-packages/black/comments.py` |
|    new |    +1 |   0.0% → 1.6% |   0 → 1 | `any_open_brackets` | `/venv/lib/python3.11/site-packages/black/brackets.py` |
|    new |    +1 |   0.0% → 1.6% |   0 → 1 | `line`              | `/venv/lib/python3.11/site-packages/black/linegen.py`  |

##### `visit_default` (`/venv/lib/python3.11/site-packages/black/nodes.py`)

| Change | Delta |      % | Samples | Callee  | Location                                            |
| -----: | ----: | -----: | ------: | ------- | --------------------------------------------------- |
|  -8.6% |    -6 | 100.0% | 70 → 64 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |      % | Samples | Callee  | Location                                            |
| -----: | ----: | -----: | ------: | ------- | --------------------------------------------------- |
|  -8.8% |    -6 | 100.0% | 68 → 62 | `visit` | `/venv/lib/python3.11/site-packages/black/nodes.py` |

##### `visit_simple_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

| Change | Delta |             % | Samples | Callee          | Location                                              |
| -----: | ----: | ------------: | ------: | --------------- | ----------------------------------------------------- |
| -11.5% |    -6 | 98.1% → 97.9% | 52 → 46 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |

##### `visit_suite` (`/venv/lib/python3.11/site-packages/black/linegen.py`)

|  Change | Delta |           % | Samples | Callee          | Location                                              |
| ------: | ----: | ----------: | ------: | --------------- | ----------------------------------------------------- |
|   -9.0% |    -6 |      100.0% | 67 → 61 | `visit_default` | `/venv/lib/python3.11/site-packages/black/linegen.py` |
| removed |    -1 | 1.5% → 0.0% |   1 → 0 | `is_stub_suite` | `/venv/lib/python3.11/site-packages/black/nodes.py`   |

##### `generate_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`)

|  Change | Delta |            % | Samples | Callee             | Location                                                        |
| ------: | ----: | -----------: | ------: | ------------------ | --------------------------------------------------------------- |
|  -85.7% |    -6 | 35.0% → 6.7% |   7 → 1 | `is_fstring_start` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |
| removed |    -1 |  5.0% → 0.0% |   1 → 0 | `current`          | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |

##### `is_line_short_enough` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |            % | Samples | Callee                         | Location                                            |
| ------: | ----: | -----------: | ------: | ------------------------------ | --------------------------------------------------- |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `contains_standalone_comments` | `/venv/lib/python3.11/site-packages/black/lines.py` |

##### `prev_sibling` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`)

| Change | Delta |             % | Samples | Callee                | Location                                                |
| -----: | ----: | ------------: | ------: | --------------------- | ------------------------------------------------------- |
| -75.0% |    -6 | 88.9% → 50.0% |   8 → 2 | `update_sibling_maps` | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`)

| Change | Delta |              % | Samples | Callee            | Location                                                        |
| -----: | ----: | -------------: | ------: | ----------------- | --------------------------------------------------------------- |
| -25.0% |    -5 | 100.0% → 93.8% | 20 → 15 | `generate_tokens` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py` |

##### `assert_stable` (`/venv/lib/python3.11/site-packages/black/__init__.py`)

| Change | Delta |      % | Samples | Callee             | Location                                               |
| -----: | ----: | -----: | ------: | ------------------ | ------------------------------------------------------ |
|  -7.8% |    -4 | 100.0% | 51 → 47 | `_format_str_once` | `/venv/lib/python3.11/site-packages/black/__init__.py` |

##### `maybe_empty_lines` (`/venv/lib/python3.11/site-packages/black/lines.py`)

|  Change | Delta |             % | Samples | Callee               | Location                                                |
| ------: | ----: | ------------: | ------: | -------------------- | ------------------------------------------------------- |
|  -70.0% |    -7 | 90.9% → 42.9% |  10 → 3 | `_maybe_empty_lines` | `/venv/lib/python3.11/site-packages/black/lines.py`     |
|     new |    +2 |  0.0% → 28.6% |   0 → 2 | `__init__`           | `<string>`                                              |
| removed |    -1 |   9.1% → 0.0% |   1 → 0 | `prefix`             | `/venv/lib/python3.11/site-packages/blib2to3/pytree.py` |

##### `__init__` (`/usr/lib/python3.11/typing.py`)

|  Change | Delta |             % | Samples | Callee        | Location                        |
| ------: | ----: | ------------: | ------: | ------------- | ------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `__init__`    | `/usr/lib/python3.11/typing.py` |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `_type_check` | `/usr/lib/python3.11/typing.py` |

##### `_compile` (`/usr/lib/python3.11/re/__init__.py`)

|  Change | Delta |             % | Samples | Callee    | Location                              |
| ------: | ----: | ------------: | ------: | --------- | ------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `compile` | `/usr/lib/python3.11/re/_compiler.py` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py`)

|  Change | Delta |             % | Samples | Callee        | Location                            |
| ------: | ----: | ------------: | ------: | ------------- | ----------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `_parse_sub`  | `/usr/lib/python3.11/re/_parser.py` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `__setitem__` | `/usr/lib/python3.11/re/_parser.py` |

##### `_parse_sub` (`/usr/lib/python3.11/re/_parser.py`)

|  Change | Delta |             % | Samples | Callee   | Location                            |
| ------: | ----: | ------------: | ------: | -------- | ----------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `_parse` | `/usr/lib/python3.11/re/_parser.py` |

##### `compile` (`/usr/lib/python3.11/re/__init__.py`)

|  Change | Delta |             % | Samples | Callee     | Location                             |
| ------: | ----: | ------------: | ------: | ---------- | ------------------------------------ |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `_compile` | `/usr/lib/python3.11/re/__init__.py` |

##### `compile` (`/usr/lib/python3.11/re/_compiler.py`)

|  Change | Delta |             % | Samples | Callee  | Location                            |
| ------: | ----: | ------------: | ------: | ------- | ----------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `parse` | `/usr/lib/python3.11/re/_parser.py` |

##### `parse` (`/usr/lib/python3.11/re/_parser.py`)

|  Change | Delta |             % | Samples | Callee       | Location                            |
| ------: | ----: | ------------: | ------: | ------------ | ----------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `_parse_sub` | `/usr/lib/python3.11/re/_parser.py` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|  Change | Delta |            % | Samples | Callee     | Location                                                       |
| ------: | ----: | -----------: | ------: | ---------- | -------------------------------------------------------------- |
| removed |    -3 | 50.0% → 0.0% |   3 → 0 | `<module>` | `/venv/lib/python3.11/site-packages/black/comments.py`         |
| removed |    -3 | 50.0% → 0.0% |   3 → 0 | `<module>` | `/venv/lib/python3.11/site-packages/black/files.py`            |
| removed |    -3 | 50.0% → 0.0% |   3 → 0 | `<module>` | `/venv/lib/python3.11/site-packages/black/nodes.py`            |
| removed |    -3 | 50.0% → 0.0% |   3 → 0 | `<module>` | `/venv/lib/python3.11/site-packages/black/strings.py`          |
| removed |    -3 | 50.0% → 0.0% |   3 → 0 | `<module>` | `/venv/lib/python3.11/site-packages/blib2to3/pgen2/grammar.py` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

| Change | Delta |      % | Samples | Callee                    | Location                        |
| -----: | ----: | -----: | ------: | ------------------------- | ------------------------------- |
| -33.3% |    -2 | 100.0% |   6 → 4 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

| Change | Delta |      % | Samples | Callee           | Location                        |
| -----: | ----: | -----: | ------: | ---------------- | ------------------------------- |
| -33.3% |    -2 | 100.0% |   6 → 4 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_get_module_details` (`<frozen runpy>`)

| Change | Delta |      % | Samples | Callee                | Location                        |
| -----: | ----: | -----: | ------: | --------------------- | ------------------------------- |
| -33.3% |    -2 | 100.0% |   6 → 4 | `_find_and_load`      | `<frozen importlib._bootstrap>` |
| -33.3% |    -2 | 100.0% |   6 → 4 | `_get_module_details` | `<frozen runpy>`                |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

| Change | Delta |      % | Samples | Callee        | Location                                 |
| -----: | ----: | -----: | ------: | ------------- | ---------------------------------------- |
| -33.3% |    -2 | 100.0% |   6 → 4 | `exec_module` | `<frozen importlib._bootstrap_external>` |

##### `exec_module` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |            % | Samples | Callee                      | Location                                 |
| -----: | ----: | -----------: | ------: | --------------------------- | ---------------------------------------- |
|    new |    +3 | 0.0% → 75.0% |   0 → 3 | `get_code`                  | `<frozen importlib._bootstrap_external>` |
| -33.3% |    -2 |       100.0% |   6 → 4 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`          |

##### `__setitem__` (`/usr/lib/python3.11/re/_parser.py`)

|  Change | Delta |             % | Samples | Callee    | Location                            |
| ------: | ----: | ------------: | ------: | --------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `__len__` | `/usr/lib/python3.11/re/_parser.py` |

##### `_run_module_as_main` (`<frozen runpy>`)

| Change | Delta |             % |   Samples | Callee                | Location         |
| -----: | ----: | ------------: | --------: | --------------------- | ---------------- |
| -33.3% |    -2 |   3.1% → 2.1% |     6 → 4 | `_get_module_details` | `<frozen runpy>` |
|  +0.5% |    +1 | 96.9% → 97.9% | 190 → 191 | `_run_code`           | `<frozen runpy>` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

Common call stack: `_run_module_as_main` (`<frozen runpy>`)

|  Change | Delta |           % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------: | ----: | ----------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +333.3% |   +10 | 1.5% → 6.3% |  3 → 13 | `push` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  +41.7% |    +5 | 5.9% → 8.3% | 12 → 17 | `parse` (`/usr/lib/python3.11/ast.py`) ← `_parse_single_version` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `parse_ast` ← `assert_equivalent` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| +100.0% |    +4 | 2.0% → 3.9% |   4 → 8 | `_addtoken` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|     new |    +4 | 0.0% → 1.9% |   0 → 4 | `hug_power_op` (`/venv/lib/python3.11/site-packages/black/trans.py`) ← `_hugging_power_ops_line_to_string` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `transform_line` ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|     new |    +3 | 0.0% → 1.5% |   0 → 3 | `__init__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `convert` ← `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| +300.0% |    +3 | 0.5% → 1.9% |   1 → 4 | `__str__` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `line_to_string` ← `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|     new |    +2 | 0.0% → 1.0% |   0 → 2 | `__init__` (`<string>`) ← `maybe_empty_lines` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|     new |    +2 | 0.0% → 1.0% |   0 → 2 | `__str__` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|     new |    +2 | 0.0% → 1.0% |   0 → 2 | `__str__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `__str__` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `line_to_string` ← `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|     new |    +2 | 0.0% → 1.0% |   0 → 2 | `_compile_bytecode` (`<frozen importlib._bootstrap_external>`) ← `get_code` ← `exec_module` ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `<module>` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `<module>` (`/venv/lib/python3.11/site-packages/click/__init__.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `<module>` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `_get_module_details` (`<frozen runpy>`) ← `_get_module_details`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|     new |    +2 | 0.0% → 1.0% |   0 → 2 | `changed` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `changed` ← `prefix` ← `normalize_trailing_prefix` (`/venv/lib/python3.11/site-packages/black/comments.py`) ← `generate_comments` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`) |
|     new |    +2 | 0.0% → 1.0% |   0 → 2 | `convert` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|     new |    +2 | 0.0% → 1.0% |   0 → 2 | `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|     new |    +2 | 0.0% → 1.0% |   0 → 2 | `type_repr` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_decorators` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|     new |    +2 | 0.0% → 1.0% |   0 → 2 | `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|     new |    +2 | 0.0% → 1.0% |   0 → 2 | `visit_power` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|     new |    +1 | 0.0% → 0.5% |   0 → 1 | `<genexpr>` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`) ← `is_fstring_start` ← `generate_tokens` ← `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_tokens` ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|     new |    +1 | 0.0% → 0.5% |   0 → 1 | `SpooledTemporaryFile` (`/usr/lib/python3.11/tempfile.py`) ← `<module>` ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `<module>` (`/venv/lib/python3.11/site-packages/black/cache.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `<module>` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `_get_module_details` (`<frozen runpy>`) ← `_get_module_details`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|     new |    +1 | 0.0% → 0.5% |   0 → 1 | `__contains__` (`/venv/lib/python3.11/site-packages/black/mode.py`) ← `is_docstring` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_STRING` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|     new |    +1 | 0.0% → 0.5% |   0 → 1 | `__init__` (`<string>`) ← `all_lines` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |

### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

Common call stack: `_run_module_as_main` (`<frozen runpy>`)

|  Change | Delta |           % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| removed |    -7 | 3.4% → 0.0% |   7 → 0 | `<genexpr>` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/tokenize.py`) ← `is_fstring_start` ← `generate_tokens` ← `__next__` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_tokens` ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| removed |    -6 | 3.0% → 0.0% |   6 → 0 | `update_sibling_maps` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `prev_sibling` ← `whitespace` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `append` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`) |
|  -62.5% |    -5 | 3.9% → 1.5% |   8 → 3 | `is_split_before_delimiter` (`/venv/lib/python3.11/site-packages/black/brackets.py`) ← `mark` ← `append` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  -75.0% |    -3 | 2.0% → 0.5% |   4 → 1 | `_maybe_empty_lines` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `maybe_empty_lines` ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| removed |    -3 | 1.5% → 0.0% |   3 → 0 | `_type_check` (`/usr/lib/python3.11/typing.py`) ← `__init__` ← `__init__` ← `<module>` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/grammar.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `<module>` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `<module>` (`/venv/lib/python3.11/site-packages/black/strings.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `<module>` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `<module>` (`/venv/lib/python3.11/site-packages/black/comments.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `<module>` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `_get_module_details` (`<frozen runpy>`) ← `_get_module_details`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| removed |    -3 | 1.5% → 0.0% |   3 → 0 | `append` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| removed |    -3 | 1.5% → 0.0% |   3 → 0 | `is_line_short_enough` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  -75.0% |    -3 | 2.0% → 0.5% |   4 → 1 | `transform_line` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| removed |    -2 | 1.0% → 0.0% |   2 → 0 | `__new__` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `convert` ← `pop` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `_addtoken` ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| removed |    -2 | 1.0% → 0.0% |   2 → 0 | `_parse` (`/usr/lib/python3.11/re/_parser.py`) ← `_parse_sub` ← `_parse` ← `_parse_sub` ← `_parse` ← `_parse_sub` ← `_parse` ← `_parse_sub` ← `_parse` ← `_parse_sub` ← `parse` ← `compile` (`/usr/lib/python3.11/re/_compiler.py`) ← `_compile` (`/usr/lib/python3.11/re/__init__.py`) ← `compile` ← `Specifier` (`/venv/lib/python3.11/site-packages/packaging/specifiers.py`) ← `<module>` ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `<module>` (`/venv/lib/python3.11/site-packages/black/files.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `<module>` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `_get_module_details` (`<frozen runpy>`) ← `_get_module_details`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| removed |    -2 | 1.0% → 0.0% |   2 → 0 | `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `assert_equivalent` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  -66.7% |    -2 | 1.5% → 0.5% |   3 → 1 | `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `assert_equivalent` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| removed |    -2 | 1.0% → 0.0% |   2 → 0 | `_stringify_ast` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `assert_equivalent` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| removed |    -2 | 1.0% → 0.0% |   2 → 0 | `classify` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/parse.py`) ← `addtoken` ← `parse_tokens` (`/venv/lib/python3.11/site-packages/blib2to3/pgen2/driver.py`) ← `parse_string` ← `lib2to3_parse` (`/venv/lib/python3.11/site-packages/black/parsing.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| removed |    -2 | 1.0% → 0.0% |   2 → 0 | `pre_order` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `pre_order` ← `pre_order` ← `pre_order` ← `pre_order` ← `pre_order` ← `pre_order` ← `pre_order` ← `pre_order` ← `pre_order` ← `pre_order` ← `pre_order` ← `get_features_used` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `detect_target_versions` ← `_format_str_once` ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| removed |    -2 | 1.0% → 0.0% |   2 → 0 | `sub_twice` (`/venv/lib/python3.11/site-packages/black/strings.py`) ← `normalize_string_quotes` ← `visit_STRING` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                         |
| removed |    -2 | 1.0% → 0.0% |   2 → 0 | `type_repr` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_simple_stmt` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| removed |    -2 | 1.0% → 0.0% |   2 → 0 | `type_repr` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| removed |    -2 | 1.0% → 0.0% |   2 → 0 | `update_sibling_maps` (`/venv/lib/python3.11/site-packages/blib2to3/pytree.py`) ← `prev_sibling` ← `preceding_leaf` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `whitespace` ← `append` (`/venv/lib/python3.11/site-packages/black/lines.py`) ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_power` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| removed |    -2 | 1.0% → 0.0% |   2 → 0 | `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_funcdef` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit_suite` ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_stmt` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `visit_default` ← `visit_default` (`/venv/lib/python3.11/site-packages/black/linegen.py`) ← `visit` (`/venv/lib/python3.11/site-packages/black/nodes.py`) ← `_format_str_once` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `new_func` (`/venv/lib/python3.11/site-packages/click/decorators.py`) ← `invoke` (`/venv/lib/python3.11/site-packages/click/core.py`) ← `invoke` ← `main` ← `__call__` ← `patched_main` (`/venv/lib/python3.11/site-packages/black/__init__.py`) ← `<module>` (`/venv/lib/python3.11/site-packages/black/__main__.py`) ← `_run_code` (`<frozen runpy>`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
