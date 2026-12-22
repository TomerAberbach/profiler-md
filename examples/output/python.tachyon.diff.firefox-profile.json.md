# Sampling profile diff

Collected 1,804 → 1,589 samples (-215 samples, -11.9%) in a 2.96s → 2.76s recording.

| Category          |   Change | Delta |             % |       Samples |
| ----------------- | -------: | ----: | ------------: | ------------: |
| Ours              |    -5.6% |   -67 | 66.9% → 71.7% | 1,207 → 1,140 |
| Garbage collector |   -28.4% |  -169 | 33.0% → 26.8% |     595 → 426 |
| Standard library  | +1050.0% |   +21 |   0.1% → 1.4% |        2 → 23 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
└── 1,804 → 1,589 samples (100.0%) _run_module_as_main at <frozen runpy>
    └── 1,804 → 1,589 samples (100.0%) _run_code
        ├── … 1,788 → 1,539 samples (99.1% → 96.9%) format_file_in_place at __init__.py
        │   └── 1,788 → 1,536 samples (99.1% → 96.7%) format_file_contents
        │       ├── 925 → 752 samples (51.3% → 47.3%, self 0.4% → 1.6%) check_stability_and_equivalence
        │       │   ├── 839 → 532 samples (46.5% → 33.5%) assert_stable
        │       │   │   └── 832 → 527 samples (46.1% → 33.2%) _format_str_once
        │       │   │       ├── … 599 → 349 samples (33.2% → 22.0%, self 0.6%, self 2.1% → 3.6% globally) Driver.parse_tokens at driver.py
        │       │   │       │   ├── 565 → 321 samples (31.3% → 20.2%, self 0.6% → 0.8% globally) Parser.addtoken at parse.py
        │       │   │       │   │   └── 553 → 315 samples (30.7% → 19.8%, self 4.5% → 2.8%, self 13.0% → 10.5% globally) Parser._addtoken
        │       │   │       │   │       ├── 423 → 243 samples (23.4% → 15.3%, self 33.0% → 26.8% globally) (garbage collector)
        │       │   │       │   │       ├── 32 → 15 samples (1.8% → 0.9%, self 0.7% → 0.4%, self 1.4% → 2.4% globally) Parser.pop
        │       │   │       │   │       │   └── 19 → 8 samples (1.1% → 0.5%, self 0.8% → 0.1%) convert at pytree.py
        │       │   │       │   │       └── 17 → 13 samples (0.9% → 0.8%) 2 more callees, led by (0.8% → 0.6%) Parser.shift
        │       │   │       │   └── 23 → 18 samples (1.3% → 1.1%) 4 more callees, led by (1.2% → 0.9%) TokenProxy.__next__
        │       │   │       ├── 145 → 105 samples (8.0% → 6.6%, self 0.5% → 1.9%) Visitor.visit at nodes.py
        │       │   │       │   └── 136 → 75 samples (7.5% → 4.7%) 10 more callees, led by (5.2% → 1.9%) LineGenerator.visit_default at linegen.py
        │       │   │       ├── 23 → 10 samples (1.3% → 0.6%, self 0.6% → 0.5% globally) transform_line at linegen.py
        │       │   │       │   ├── 9 → 5 samples (0.5% → 0.3%) run_transformer
        │       │   │       │   └── 8 → 1 sample (0.4% → 0.1%) _hugging_power_ops_line_to_string
        │       │   │       └── 58 samples (3.2% → 3.7%) 5 more callees, led by (2.5% → 2.6%) detect_target_versions
        │       │   └── 79 → 194 samples (4.4% → 12.2%, self 0.7% → 2.0%) assert_equivalent
        │       │       ├── 17 → 116 samples (0.9% → 7.3%, self 0.8% → 7.2%) _stringify_ast at parsing.py
        │       │       └── 50 → 47 samples (2.8% → 3.0%) parse_ast at parsing.py …
        │       └── 863 → 784 samples (47.8% → 49.3%, self 0.3% → 0.8%) format_str
        │           └── 858 → 772 samples (47.6% → 48.6%) _format_str_once
        │               ├── 306 → 284 samples (17.0% → 17.9%, self 2.4% → 3.0%, self 2.9% → 4.8% globally) Visitor.visit at nodes.py
        │               │   ├── … 159 → 152 samples (8.8% → 9.6%, self 0.6% → 0.4%) LineGenerator.visit_default at linegen.py
        │               │   │   ├── 116 → 58 samples (6.4% → 3.7%, self 0.8% → 0.5%, self 2.2% → 0.7% globally) Line.append at lines.py
        │               │   │   │   ├── 50 → 22 samples (2.8% → 1.4%, self 1.8% → 0.5%) whitespace at nodes.py
        │               │   │   │   │   └── 17 → 14 samples (0.9%) 2 more callees, led by (0.9% → 0.6%) Base.prev_sibling at pytree.py
        │               │   │   │   ├── 37 → 27 samples (2.1% → 1.7%, self 1.9% → 1.6%, self 2.7% → 2.0% globally) BracketTracker.mark at brackets.py
        │               │   │   │   └── 11 → 0 samples (0.6% → 0.0%) Line.is_complex_subscript
        │               │   │   │       └── 11 → 0 samples (0.6% → 0.0%) BracketTracker.get_open_lsqb at brackets.py
        │               │   │   └── 32 → 87 samples (1.8% → 5.5%) 3 more callees, led by (1.2% → 5.3%) generate_comments at comments.py
        │               │   └── 103 → 85 samples (5.7% → 5.3%) 11 more callees, led by (2.8% → 0.9%) (garbage collector)
        │               ├── 145 → 64 samples (8.0% → 4.0%) detect_target_versions
        │               │   └── 145 → 63 samples (8.0% → 4.0%, self 7.6% → 3.9%, self 9.8% → 6.5% globally) get_features_used
        │               └── 400 → 417 samples (22.2% → 26.2%) 6 more callees, led by (15.9% → 19.7%) lib2to3_parse at parsing.py
        └── 16 → 44 samples (0.9% → 2.8%) run_module …
```

## Hottest functions

### Self samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|   Change | Delta |           % |  Samples | Function                                                | Location                                 |
| -------: | ----: | ----------: | -------: | ------------------------------------------------------- | ---------------------------------------- |
|  +660.0% |   +99 | 0.8% → 7.2% | 15 → 114 | `_stringify_ast`                                        | `parsing.py`                             |
|   +45.3% |   +24 | 2.9% → 4.8% |  53 → 77 | `Visitor.visit`                                         | `nodes.py`                               |
|   +54.1% |   +20 | 2.1% → 3.6% |  37 → 57 | `Driver.parse_tokens`                                   | `driver.py`                              |
|  +158.3% |   +19 | 0.7% → 2.0% |  12 → 31 | `assert_equivalent`                                     | `__init__.py`                            |
|  +271.4% |   +19 | 0.4% → 1.6% |   7 → 26 | `check_stability_and_equivalence`                       | `__init__.py`                            |
|      new |   +15 | 0.0% → 0.9% |   0 → 15 | `is_fstring`                                            | `nodes.py`                               |
|   +52.0% |   +13 | 1.4% → 2.4% |  25 → 38 | `Parser.pop`                                            | `parse.py`                               |
|  +133.3% |   +12 | 0.5% → 1.3% |   9 → 21 | `Node.update_sibling_maps`                              | `pytree.py`                              |
|   +80.0% |   +12 | 0.8% → 1.7% |  15 → 27 | `convert_one_fmt_off_pair`                              | `comments.py`                            |
| +1000.0% |   +10 | 0.1% → 0.7% |   1 → 11 | `_compile_bytecode`                                     | `<frozen importlib._bootstrap_external>` |
|   +75.0% |    +9 | 0.7% → 1.3% |  12 → 21 | `Parser.shift`                                          | `parse.py`                               |
|      new |    +9 | 0.0% → 0.6% |    0 → 9 | `_call_with_frames_removed`                             | `<frozen importlib._bootstrap>`          |
|  +900.0% |    +9 | 0.1% → 0.6% |   1 → 10 | `sub_twice`                                             | `strings.py`                             |
|      new |    +8 | 0.0% → 0.5% |    0 → 8 | `_parse`                                                | `_parser.py`                             |
|  +700.0% |    +7 | 0.1% → 0.5% |    1 → 8 | `Line.contains_implicit_multiline_string_with_comments` | `lines.py`                               |
|  +140.0% |    +7 | 0.3% → 0.8% |   5 → 12 | `format_str`                                            | `__init__.py`                            |
|      new |    +7 | 0.0% → 0.4% |    0 → 7 | `is_stub_suite`                                         | `nodes.py`                               |
|  +166.7% |    +5 | 0.2% → 0.5% |    3 → 8 | `Base.__new__`                                          | `pytree.py`                              |
|  +400.0% |    +4 | 0.1% → 0.3% |    1 → 5 | `Node.__init__`                                         | `pytree.py`                              |
|  +400.0% |    +4 | 0.1% → 0.3% |    1 → 5 | `has_triple_quotes`                                     | `strings.py`                             |

##### Ours

|  Change | Delta |           % |  Samples | Function                                                | Location      |
| ------: | ----: | ----------: | -------: | ------------------------------------------------------- | ------------- |
| +660.0% |   +99 | 0.8% → 7.2% | 15 → 114 | `_stringify_ast`                                        | `parsing.py`  |
|  +45.3% |   +24 | 2.9% → 4.8% |  53 → 77 | `Visitor.visit`                                         | `nodes.py`    |
|  +54.1% |   +20 | 2.1% → 3.6% |  37 → 57 | `Driver.parse_tokens`                                   | `driver.py`   |
| +158.3% |   +19 | 0.7% → 2.0% |  12 → 31 | `assert_equivalent`                                     | `__init__.py` |
| +271.4% |   +19 | 0.4% → 1.6% |   7 → 26 | `check_stability_and_equivalence`                       | `__init__.py` |
|     new |   +15 | 0.0% → 0.9% |   0 → 15 | `is_fstring`                                            | `nodes.py`    |
|  +52.0% |   +13 | 1.4% → 2.4% |  25 → 38 | `Parser.pop`                                            | `parse.py`    |
| +133.3% |   +12 | 0.5% → 1.3% |   9 → 21 | `Node.update_sibling_maps`                              | `pytree.py`   |
|  +80.0% |   +12 | 0.8% → 1.7% |  15 → 27 | `convert_one_fmt_off_pair`                              | `comments.py` |
|  +75.0% |    +9 | 0.7% → 1.3% |  12 → 21 | `Parser.shift`                                          | `parse.py`    |
| +900.0% |    +9 | 0.1% → 0.6% |   1 → 10 | `sub_twice`                                             | `strings.py`  |
|     new |    +8 | 0.0% → 0.5% |    0 → 8 | `_parse`                                                | `_parser.py`  |
| +700.0% |    +7 | 0.1% → 0.5% |    1 → 8 | `Line.contains_implicit_multiline_string_with_comments` | `lines.py`    |
| +140.0% |    +7 | 0.3% → 0.8% |   5 → 12 | `format_str`                                            | `__init__.py` |
|     new |    +7 | 0.0% → 0.4% |    0 → 7 | `is_stub_suite`                                         | `nodes.py`    |
| +166.7% |    +5 | 0.2% → 0.5% |    3 → 8 | `Base.__new__`                                          | `pytree.py`   |
| +400.0% |    +4 | 0.1% → 0.3% |    1 → 5 | `Node.__init__`                                         | `pytree.py`   |
| +400.0% |    +4 | 0.1% → 0.3% |    1 → 5 | `has_triple_quotes`                                     | `strings.py`  |
|     new |    +3 | 0.0% → 0.2% |    0 → 3 | `Line.contains_uncollapsable_type_comments`             | `lines.py`    |
|     new |    +3 | 0.0% → 0.2% |    0 → 3 | `_compile`                                              | `__init__.py` |

##### Standard library

|   Change | Delta |           % | Samples | Function                    | Location                                 |
| -------: | ----: | ----------: | ------: | --------------------------- | ---------------------------------------- |
| +1000.0% |   +10 | 0.1% → 0.7% |  1 → 11 | `_compile_bytecode`         | `<frozen importlib._bootstrap_external>` |
|      new |    +9 | 0.0% → 0.6% |   0 → 9 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`          |
|      new |    +2 | 0.0% → 0.1% |   0 → 2 | `cache_from_source`         | `<frozen importlib._bootstrap_external>` |
|      new |    +1 | 0.0% → 0.1% |   0 → 1 | `_path_stat`                | `<frozen importlib._bootstrap_external>` |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |   Samples | Function                            | Location      |
| ------: | ----: | ------------: | --------: | ----------------------------------- | ------------- |
|  -28.4% |  -169 | 33.0% → 26.8% | 595 → 426 | `(garbage collector)`               | `<unknown>`   |
|  -40.9% |   -72 |   9.8% → 6.5% | 176 → 104 | `get_features_used`                 | `__init__.py` |
|  -28.9% |   -68 | 13.0% → 10.5% | 235 → 167 | `Parser._addtoken`                  | `parse.py`    |
|  -71.8% |   -28 |   2.2% → 0.7% |   39 → 11 | `Line.append`                       | `lines.py`    |
|  -69.4% |   -25 |   2.0% → 0.7% |   36 → 11 | `whitespace`                        | `nodes.py`    |
|  -35.4% |   -17 |   2.7% → 2.0% |   48 → 31 | `BracketTracker.mark`               | `brackets.py` |
|  -76.2% |   -16 |   1.2% → 0.3% |    21 → 5 | `convert`                           | `pytree.py`   |
| removed |   -14 |   0.8% → 0.0% |    14 → 0 | `Leaf.prefix`                       | `pytree.py`   |
|  -80.0% |   -12 |   0.8% → 0.2% |    15 → 3 | `_hugging_power_ops_line_to_string` | `linegen.py`  |
| removed |   -11 |   0.6% → 0.0% |    11 → 0 | `BracketTracker.get_open_lsqb`      | `brackets.py` |
|  -73.3% |   -11 |   0.8% → 0.3% |    15 → 4 | `Visitor.visit_default`             | `nodes.py`    |
|  -58.8% |   -10 |   0.9% → 0.4% |    17 → 7 | `Line.__str__`                      | `lines.py`    |
| removed |   -10 |   0.6% → 0.0% |    10 → 0 | `Line.is_decorator`                 | `lines.py`    |
| removed |   -10 |   0.6% → 0.0% |    10 → 0 | `is_parent_function_or_class`       | `nodes.py`    |
| removed |    -8 |   0.4% → 0.0% |     8 → 0 | `Base.prev_sibling`                 | `pytree.py`   |
| removed |    -8 |   0.4% → 0.0% |     8 → 0 | `Node.pre_order`                    | `pytree.py`   |
|  -37.5% |    -6 |   0.9% → 0.6% |   16 → 10 | `LineGenerator.visit_default`       | `linegen.py`  |
|  -11.8% |    -6 |          2.8% |   51 → 45 | `generate_tokens`                   | `tokenize.py` |
|  -75.0% |    -6 |   0.4% → 0.1% |     8 → 2 | `line_to_string`                    | `lines.py`    |
|  -40.0% |    -6 |   0.8% → 0.6% |    15 → 9 | `normalize_invisible_parens`        | `linegen.py`  |

##### Ours

|  Change | Delta |             % |   Samples | Function                            | Location      |
| ------: | ----: | ------------: | --------: | ----------------------------------- | ------------- |
|  -40.9% |   -72 |   9.8% → 6.5% | 176 → 104 | `get_features_used`                 | `__init__.py` |
|  -28.9% |   -68 | 13.0% → 10.5% | 235 → 167 | `Parser._addtoken`                  | `parse.py`    |
|  -71.8% |   -28 |   2.2% → 0.7% |   39 → 11 | `Line.append`                       | `lines.py`    |
|  -69.4% |   -25 |   2.0% → 0.7% |   36 → 11 | `whitespace`                        | `nodes.py`    |
|  -35.4% |   -17 |   2.7% → 2.0% |   48 → 31 | `BracketTracker.mark`               | `brackets.py` |
|  -76.2% |   -16 |   1.2% → 0.3% |    21 → 5 | `convert`                           | `pytree.py`   |
| removed |   -14 |   0.8% → 0.0% |    14 → 0 | `Leaf.prefix`                       | `pytree.py`   |
|  -80.0% |   -12 |   0.8% → 0.2% |    15 → 3 | `_hugging_power_ops_line_to_string` | `linegen.py`  |
| removed |   -11 |   0.6% → 0.0% |    11 → 0 | `BracketTracker.get_open_lsqb`      | `brackets.py` |
|  -73.3% |   -11 |   0.8% → 0.3% |    15 → 4 | `Visitor.visit_default`             | `nodes.py`    |
|  -58.8% |   -10 |   0.9% → 0.4% |    17 → 7 | `Line.__str__`                      | `lines.py`    |
| removed |   -10 |   0.6% → 0.0% |    10 → 0 | `Line.is_decorator`                 | `lines.py`    |
| removed |   -10 |   0.6% → 0.0% |    10 → 0 | `is_parent_function_or_class`       | `nodes.py`    |
| removed |    -8 |   0.4% → 0.0% |     8 → 0 | `Base.prev_sibling`                 | `pytree.py`   |
| removed |    -8 |   0.4% → 0.0% |     8 → 0 | `Node.pre_order`                    | `pytree.py`   |
|  -37.5% |    -6 |   0.9% → 0.6% |   16 → 10 | `LineGenerator.visit_default`       | `linegen.py`  |
|  -11.8% |    -6 |          2.8% |   51 → 45 | `generate_tokens`                   | `tokenize.py` |
|  -75.0% |    -6 |   0.4% → 0.1% |     8 → 2 | `line_to_string`                    | `lines.py`    |
|  -40.0% |    -6 |   0.8% → 0.6% |    15 → 9 | `normalize_invisible_parens`        | `linegen.py`  |
|  -85.7% |    -6 |   0.4% → 0.1% |     7 → 1 | `run_transformer`                   | `linegen.py`  |

##### Garbage collector

| Change | Delta |             % |   Samples | Function              | Location    |
| -----: | ----: | ------------: | --------: | --------------------- | ----------- |
| -28.4% |  -169 | 33.0% → 26.8% | 595 → 426 | `(garbage collector)` | `<unknown>` |

##### Standard library

|  Change | Delta |           % | Samples | Function              | Location                                 |
| ------: | ----: | ----------: | ------: | --------------------- | ---------------------------------------- |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `FileLoader.get_data` | `<frozen importlib._bootstrap_external>` |

#### Lines

Lines with the largest change in contribution to each function's self samples.

##### `_stringify_ast` (`parsing.py`)

|  Change | Delta |             % | Samples | Location               |
| ------: | ----: | ------------: | ------: | ---------------------- |
|     new |   +81 |  0.0% → 71.1% |  0 → 81 | `parsing.py:248`       |
| +166.7% |    +5 |  20.0% → 7.0% |   3 → 8 | `parsing.py:197 → 205` |
|  +71.4% |    +5 | 46.7% → 10.5% |  7 → 12 | `parsing.py:214 → 222` |
|     new |    +5 |   0.0% → 4.4% |   0 → 5 | `parsing.py:252`       |
| removed |    -2 |  13.3% → 0.0% |   2 → 0 | `parsing.py:185`       |

##### `Visitor.visit` (`nodes.py`)

|  Change | Delta |             % | Samples | Location             |
| ------: | ----: | ------------: | ------: | -------------------- |
|  +82.4% |   +14 | 32.1% → 40.3% | 17 → 31 | `nodes.py:181 → 170` |
|     new |   +12 |  0.0% → 15.6% |  0 → 12 | `nodes.py:162`       |
|  -60.0% |   -12 | 37.7% → 10.4% |  20 → 8 | `nodes.py:183 → 172` |
| +400.0% |    +8 |  3.8% → 13.0% |  2 → 10 | `nodes.py:163`       |
|     new |    +4 |   0.0% → 5.2% |   0 → 4 | `nodes.py:152`       |

##### `Driver.parse_tokens` (`driver.py`)

|  Change | Delta |             % | Samples | Location        |
| ------: | ----: | ------------: | ------: | --------------- |
| +100.0% |   +18 | 48.6% → 63.2% | 18 → 36 | `driver.py:162` |
| +150.0% |    +9 | 16.2% → 26.3% |  6 → 15 | `driver.py:128` |
| removed |    -4 |  10.8% → 0.0% |   4 → 0 | `driver.py:167` |
|     new |    +3 |   0.0% → 5.3% |   0 → 3 | `driver.py:172` |
| removed |    -2 |   5.4% → 0.0% |   2 → 0 | `driver.py:152` |

##### `assert_equivalent` (`__init__.py`)

|  Change | Delta |             % | Samples | Location                  |
| ------: | ----: | ------------: | ------: | ------------------------- |
| +283.3% |   +17 | 50.0% → 74.2% |  6 → 23 | `__init__.py:1547 → 1533` |
| +100.0% |    +4 | 33.3% → 25.8% |   4 → 8 | `__init__.py:1546 → 1532` |
| removed |    -2 |  16.7% → 0.0% |   2 → 0 | `__init__.py:1548`        |

##### `check_stability_and_equivalence` (`__init__.py`)

|  Change | Delta |             % | Samples | Location           |
| ------: | ----: | ------------: | ------: | ------------------ |
|     new |   +26 | 0.0% → 100.0% |  0 → 26 | `__init__.py:1055` |
| removed |    -7 | 100.0% → 0.0% |   7 → 0 | `__init__.py:1050` |

##### `is_fstring` (`nodes.py`)

| Change | Delta |             % | Samples | Location       |
| -----: | ----: | ------------: | ------: | -------------- |
|    new |   +15 | 0.0% → 100.0% |  0 → 15 | `nodes.py:762` |

##### `Parser.pop` (`parse.py`)

|  Change | Delta |             % | Samples | Location             |
| ------: | ----: | ------------: | ------: | -------------------- |
| +550.0% |   +11 |  8.0% → 34.2% |  2 → 13 | `parse.py:406 → 394` |
|  -64.3% |    -9 | 56.0% → 13.2% |  14 → 5 | `parse.py:408 → 396` |
|     new |    +8 |  0.0% → 21.1% |   0 → 8 | `parse.py:393`       |
| +200.0% |    +2 |   4.0% → 7.9% |   1 → 3 | `parse.py:403 → 391` |
|  +40.0% |    +2 | 20.0% → 18.4% |   5 → 7 | `parse.py:404 → 392` |

##### `Node.update_sibling_maps` (`pytree.py`)

|   Change | Delta |             % | Samples | Location              |
| -------: | ----: | ------------: | ------: | --------------------- |
| +1000.0% |   +10 | 11.1% → 52.4% |  1 → 11 | `pytree.py:376 → 365` |
|      new |    +1 |   0.0% → 4.8% |   0 → 1 | `pytree.py:360`       |
|   +12.5% |    +1 | 88.9% → 42.9% |   8 → 9 | `pytree.py:377 → 366` |

##### `convert_one_fmt_off_pair` (`comments.py`)

|   Change | Delta |             % | Samples | Location          |
| -------: | ----: | ------------: | ------: | ----------------- |
| +1400.0% |   +14 |  6.7% → 55.6% |  1 → 15 | `comments.py:186` |
|   -14.3% |    -2 | 93.3% → 44.4% | 14 → 12 | `comments.py:184` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|   Change | Delta |      % | Samples | Location                                     |
| -------: | ----: | -----: | ------: | -------------------------------------------- |
| +1000.0% |   +10 | 100.0% |  1 → 11 | `<frozen importlib._bootstrap_external>:500` |

##### `Parser.shift` (`parse.py`)

|  Change | Delta |             % | Samples | Location             |
| ------: | ----: | ------------: | ------: | -------------------- |
| +500.0% |    +5 |  8.3% → 28.6% |   1 → 6 | `parse.py:379 → 367` |
|  +44.4% |    +4 | 75.0% → 61.9% |  9 → 13 | `parse.py:381 → 369` |
|     new |    +1 |   0.0% → 4.8% |   0 → 1 | `parse.py:361`       |
| removed |    -1 |   8.3% → 0.0% |   1 → 0 | `parse.py:383`       |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

| Change | Delta |             % | Samples | Location                            |
| -----: | ----: | ------------: | ------: | ----------------------------------- |
|    new |    +9 | 0.0% → 100.0% |   0 → 9 | `<frozen importlib._bootstrap>:549` |

##### `sub_twice` (`strings.py`)

|  Change | Delta |      % | Samples | Location        |
| ------: | ----: | -----: | ------: | --------------- |
| +900.0% |    +9 | 100.0% |  1 → 10 | `strings.py:34` |

##### `_parse` (`_parser.py`)

| Change | Delta |            % | Samples | Location         |
| -----: | ----: | -----------: | ------: | ---------------- |
|    new |    +6 | 0.0% → 75.0% |   0 → 6 | `_parser.py:527` |
|    new |    +1 | 0.0% → 12.5% |   0 → 1 | `_parser.py:543` |
|    new |    +1 | 0.0% → 12.5% |   0 → 1 | `_parser.py:623` |

##### `Line.contains_implicit_multiline_string_with_comments` (`lines.py`)

|  Change | Delta |              % | Samples | Location             |
| ------: | ----: | -------------: | ------: | -------------------- |
| +600.0% |    +6 | 100.0% → 87.5% |   1 → 7 | `lines.py:263 → 252` |
|     new |    +1 |   0.0% → 12.5% |   0 → 1 | `lines.py:253`       |

##### `format_str` (`__init__.py`)

|  Change | Delta |              % | Samples | Location                  |
| ------: | ----: | -------------: | ------: | ------------------------- |
| +500.0% |   +10 | 40.0% → 100.0% |  2 → 12 | `__init__.py:1232 → 1211` |
| removed |    -3 |   60.0% → 0.0% |   3 → 0 | `__init__.py:1225`        |

##### `is_stub_suite` (`nodes.py`)

| Change | Delta |             % | Samples | Location       |
| -----: | ----: | ------------: | ------: | -------------- |
|    new |    +7 | 0.0% → 100.0% |   0 → 7 | `nodes.py:806` |

##### `Base.__new__` (`pytree.py`)

|  Change | Delta |      % | Samples | Location            |
| ------: | ----: | -----: | ------: | ------------------- |
| +166.7% |    +5 | 100.0% |   3 → 8 | `pytree.py:84 → 73` |

##### `Node.__init__` (`pytree.py`)

|  Change | Delta |             % | Samples | Location        |
| ------: | ----: | ------------: | ------: | --------------- |
|     new |    +5 | 0.0% → 100.0% |   0 → 5 | `pytree.py:258` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `pytree.py:268` |

##### `has_triple_quotes` (`strings.py`)

|  Change | Delta |      % | Samples | Location        |
| ------: | ----: | -----: | ------: | --------------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `strings.py:43` |

##### `Line.contains_uncollapsable_type_comments` (`lines.py`)

| Change | Delta |            % | Samples | Location       |
| -----: | ----: | -----------: | ------: | -------------- |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `lines.py:269` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `lines.py:270` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `lines.py:288` |

##### `_compile` (`__init__.py`)

| Change | Delta |             % | Samples | Location          |
| -----: | ----: | ------------: | ------: | ----------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `__init__.py:334` |

##### `cache_from_source` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |             % | Samples | Location                                     |
| -----: | ----: | ------------: | ------: | -------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `<frozen importlib._bootstrap_external>:296` |

##### `_path_stat` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |             % | Samples | Location                                     |
| -----: | ----: | ------------: | ------: | -------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<frozen importlib._bootstrap_external>:152` |

##### `get_features_used` (`__init__.py`)

| Change | Delta |             % | Samples | Location                  |
| -----: | ----: | ------------: | ------: | ------------------------- |
| -84.3% |   -43 |  29.0% → 7.7% |  51 → 8 | `__init__.py:1367 → 1346` |
| -44.0% |   -11 | 14.2% → 13.5% | 25 → 14 | `__init__.py:1386 → 1365` |
| -42.1% |    -8 | 10.8% → 10.6% | 19 → 11 | `__init__.py:1424 → 1403` |
| -50.0% |    -6 |   6.8% → 5.8% |  12 → 6 | `__init__.py:1430 → 1409` |
| -42.9% |    -6 |   8.0% → 7.7% |  14 → 8 | `__init__.py:1440 → 1419` |

##### `Parser._addtoken` (`parse.py`)

|  Change | Delta |            % | Samples | Location             |
| ------: | ----: | -----------: | ------: | -------------------- |
|  -84.4% |   -38 | 19.1% → 4.2% |  45 → 7 | `parse.py:293 → 281` |
|  -44.4% |   -12 | 11.5% → 9.0% | 27 → 15 | `parse.py:305 → 293` |
|  -63.2% |   -12 |  8.1% → 4.2% |  19 → 7 | `parse.py:315 → 303` |
|  -41.7% |   -10 | 10.2% → 8.4% | 24 → 14 | `parse.py:297 → 285` |
| +266.7% |    +8 |  1.3% → 6.6% |  3 → 11 | `parse.py:299 → 287` |

##### `Line.append` (`lines.py`)

|  Change | Delta |             % | Samples | Location           |
| ------: | ----: | ------------: | ------: | ------------------ |
|  -71.4% |   -15 | 53.8% → 54.5% |  21 → 6 | `lines.py:89 → 78` |
|  -87.5% |    -7 |  20.5% → 9.1% |   8 → 1 | `lines.py:95 → 84` |
|  -83.3% |    -5 |  15.4% → 9.1% |   6 → 1 | `lines.py:79 → 68` |
| removed |    -3 |   7.7% → 0.0% |   3 → 0 | `lines.py:86`      |
|     new |    +2 |  0.0% → 18.2% |   0 → 2 | `lines.py:73`      |

##### `whitespace` (`nodes.py`)

|  Change | Delta |             % | Samples | Location             |
| ------: | ----: | ------------: | ------: | -------------------- |
| removed |   -17 |  47.2% → 0.0% |  17 → 0 | `nodes.py:226`       |
| removed |    -9 |  25.0% → 0.0% |   9 → 0 | `nodes.py:287`       |
|  -75.0% |    -6 | 22.2% → 18.2% |   8 → 2 | `nodes.py:223 → 212` |
|     new |    +5 |  0.0% → 45.5% |   0 → 5 | `nodes.py:422`       |
|     new |    +2 |  0.0% → 18.2% |   0 → 2 | `nodes.py:214`       |

##### `BracketTracker.mark` (`brackets.py`)

|  Change | Delta |             % | Samples | Location          |
| ------: | ----: | ------------: | ------: | ----------------- |
| removed |    -8 |  16.7% → 0.0% |   8 → 0 | `brackets.py:101` |
| removed |    -5 |  10.4% → 0.0% |   5 → 0 | `brackets.py:121` |
|     new |    +3 |   0.0% → 9.7% |   0 → 3 | `brackets.py:99`  |
|  -10.0% |    -3 | 62.5% → 87.1% | 30 → 27 | `brackets.py:112` |
|  -66.7% |    -2 |   6.3% → 3.2% |   3 → 1 | `brackets.py:114` |

##### `convert` (`pytree.py`)

|  Change | Delta |             % | Samples | Location              |
| ------: | ----: | ------------: | ------: | --------------------- |
|  -88.2% |   -15 | 81.0% → 40.0% |  17 → 2 | `pytree.py:501 → 490` |
| removed |    -2 |   9.5% → 0.0% |   2 → 0 | `pytree.py:495`       |
|     new |    +1 |  0.0% → 20.0% |   0 → 1 | `pytree.py:488`       |

##### `Leaf.prefix` (`pytree.py`)

|  Change | Delta |            % | Samples | Location        |
| ------: | ----: | -----------: | ------: | --------------- |
| removed |   -13 | 92.9% → 0.0% |  13 → 0 | `pytree.py:482` |
| removed |    -1 |  7.1% → 0.0% |   1 → 0 | `pytree.py:480` |

##### `_hugging_power_ops_line_to_string` (`linegen.py`)

| Change | Delta |      % | Samples | Location         |
| -----: | ----: | -----: | ------: | ---------------- |
| -80.0% |   -12 | 100.0% |  15 → 3 | `linegen.py:596` |

##### `BracketTracker.get_open_lsqb` (`brackets.py`)

|  Change | Delta |             % | Samples | Location          |
| ------: | ----: | ------------: | ------: | ----------------- |
| removed |   -11 | 100.0% → 0.0% |  11 → 0 | `brackets.py:215` |

##### `Visitor.visit_default` (`nodes.py`)

| Change | Delta |             % | Samples | Location             |
| -----: | ----: | ------------: | ------: | -------------------- |
| -87.5% |    -7 | 53.3% → 25.0% |   8 → 1 | `nodes.py:187 → 176` |
| -85.7% |    -6 | 46.7% → 25.0% |   7 → 1 | `nodes.py:191 → 180` |
|    new |    +2 |  0.0% → 50.0% |   0 → 2 | `nodes.py:178`       |

##### `Line.__str__` (`lines.py`)

|  Change | Delta |             % | Samples | Location             |
| ------: | ----: | ------------: | ------: | -------------------- |
| removed |    -6 |  35.3% → 0.0% |   6 → 0 | `lines.py:499`       |
|  -42.9% |    -3 | 41.2% → 57.1% |   7 → 4 | `lines.py:501 → 490` |
|  -50.0% |    -2 | 23.5% → 28.6% |   4 → 2 | `lines.py:500 → 489` |
|     new |    +1 |  0.0% → 14.3% |   0 → 1 | `lines.py:484`       |

##### `Line.is_decorator` (`lines.py`)

|  Change | Delta |             % | Samples | Location       |
| ------: | ----: | ------------: | ------: | -------------- |
| removed |   -10 | 100.0% → 0.0% |  10 → 0 | `lines.py:132` |

##### `is_parent_function_or_class` (`nodes.py`)

|  Change | Delta |             % | Samples | Location       |
| ------: | ----: | ------------: | ------: | -------------- |
| removed |   -10 | 100.0% → 0.0% |  10 → 0 | `nodes.py:794` |

##### `Base.prev_sibling` (`pytree.py`)

|  Change | Delta |             % | Samples | Location        |
| ------: | ----: | ------------: | ------: | --------------- |
| removed |    -8 | 100.0% → 0.0% |   8 → 0 | `pytree.py:216` |

##### `Node.pre_order` (`pytree.py`)

|  Change | Delta |             % | Samples | Location        |
| ------: | ----: | ------------: | ------: | --------------- |
| removed |    -8 | 100.0% → 0.0% |   8 → 0 | `pytree.py:318` |

##### `LineGenerator.visit_default` (`linegen.py`)

|  Change | Delta |             % | Samples | Location         |
| ------: | ----: | ------------: | ------: | ---------------- |
| removed |    -4 |  25.0% → 0.0% |   4 → 0 | `linegen.py:155` |
| removed |    -3 |  18.8% → 0.0% |   3 → 0 | `linegen.py:156` |
|  +50.0% |    +3 | 37.5% → 90.0% |   6 → 9 | `linegen.py:158` |
| removed |    -1 |   6.3% → 0.0% |   1 → 0 | `linegen.py:134` |
| removed |    -1 |   6.3% → 0.0% |   1 → 0 | `linegen.py:136` |

##### `generate_tokens` (`tokenize.py`)

|  Change | Delta |             % | Samples | Location                |
| ------: | ----: | ------------: | ------: | ----------------------- |
|     new |   +13 |  0.0% → 28.9% |  0 → 13 | `tokenize.py:885`       |
| removed |    -5 |   9.8% → 0.0% |   5 → 0 | `tokenize.py:739`       |
|  +66.7% |    +4 | 11.8% → 22.2% |  6 → 10 | `tokenize.py:875 → 864` |
|  -66.7% |    -4 |  11.8% → 4.4% |   6 → 2 | `tokenize.py:878 → 867` |
| removed |    -4 |   7.8% → 0.0% |   4 → 0 | `tokenize.py:877`       |

##### `line_to_string` (`lines.py`)

| Change | Delta |      % | Samples | Location               |
| -----: | ----: | -----: | ------: | ---------------------- |
| -75.0% |    -6 | 100.0% |   8 → 2 | `lines.py:1078 → 1067` |

##### `normalize_invisible_parens` (`linegen.py`)

|  Change | Delta |             % | Samples | Location                 |
| ------: | ----: | ------------: | ------: | ------------------------ |
| removed |    -6 |  40.0% → 0.0% |   6 → 0 | `linegen.py:1384`        |
|  -33.3% |    -2 | 40.0% → 44.4% |   6 → 4 | `linegen.py:1432 → 1448` |
|     new |    +1 |  0.0% → 11.1% |   0 → 1 | `linegen.py:1367`        |
|     new |    +1 |  0.0% → 11.1% |   0 → 1 | `linegen.py:1370`        |
|     new |    +1 |  0.0% → 11.1% |   0 → 1 | `linegen.py:1395`        |

##### `run_transformer` (`linegen.py`)

|  Change | Delta |              % | Samples | Location                 |
| ------: | ----: | -------------: | ------: | ------------------------ |
|  -75.0% |    -3 | 57.1% → 100.0% |   4 → 1 | `linegen.py:1766 → 1782` |
| removed |    -2 |   28.6% → 0.0% |   2 → 0 | `linegen.py:1763`        |
| removed |    -1 |   14.3% → 0.0% |   1 → 0 | `linegen.py:1770`        |

##### `FileLoader.get_data` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |             % | Samples | Location                                     |
| ------: | ----: | ------------: | ------: | -------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<frozen importlib._bootstrap_external>:923` |

#### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `_stringify_ast` (`parsing.py`)

|  Change | Delta |             % |  Samples | Caller                           | Location      |
| ------: | ----: | ------------: | -------: | -------------------------------- | ------------- |
| +841.7% |  +101 | 80.0% → 99.1% | 12 → 113 | `_stringify_ast_with_new_parent` | `parsing.py`  |
|  -66.7% |    -2 |  20.0% → 0.9% |    3 → 1 | `assert_equivalent`              | `__init__.py` |

##### `Visitor.visit` (`nodes.py`)

|  Change | Delta |             % | Samples | Caller                        | Location     |
| ------: | ----: | ------------: | ------: | ----------------------------- | ------------ |
| +320.0% |   +16 |  9.4% → 27.3% |  5 → 21 | `LineGenerator.visit_stmt`    | `linegen.py` |
|  +19.1% |    +9 | 88.7% → 72.7% | 47 → 56 | `Visitor.visit_default`       | `nodes.py`   |
| removed |    -1 |   1.9% → 0.0% |   1 → 0 | `LineGenerator.visit_funcdef` | `linegen.py` |

##### `Driver.parse_tokens` (`driver.py`)

| Change | Delta |      % | Samples | Caller                | Location    |
| -----: | ----: | -----: | ------: | --------------------- | ----------- |
| +54.1% |   +20 | 100.0% | 37 → 57 | `Driver.parse_string` | `driver.py` |

##### `assert_equivalent` (`__init__.py`)

|  Change | Delta |      % | Samples | Caller                            | Location      |
| ------: | ----: | -----: | ------: | --------------------------------- | ------------- |
| +158.3% |   +19 | 100.0% | 12 → 31 | `check_stability_and_equivalence` | `__init__.py` |

##### `check_stability_and_equivalence` (`__init__.py`)

|  Change | Delta |      % | Samples | Caller                 | Location      |
| ------: | ----: | -----: | ------: | ---------------------- | ------------- |
| +271.4% |   +19 | 100.0% |  7 → 26 | `format_file_contents` | `__init__.py` |

##### `is_fstring` (`nodes.py`)

| Change | Delta |             % | Samples | Caller                | Location   |
| -----: | ----: | ------------: | ------: | --------------------- | ---------- |
|    new |   +15 | 0.0% → 100.0% |  0 → 15 | `is_multiline_string` | `nodes.py` |

##### `Parser.pop` (`parse.py`)

| Change | Delta |      % | Samples | Caller             | Location   |
| -----: | ----: | -----: | ------: | ------------------ | ---------- |
| +52.0% |   +13 | 100.0% | 25 → 38 | `Parser._addtoken` | `parse.py` |

##### `Node.update_sibling_maps` (`pytree.py`)

|  Change | Delta |              % | Samples | Caller              | Location    |
| ------: | ----: | -------------: | ------: | ------------------- | ----------- |
| +122.2% |   +11 | 100.0% → 95.2% |  9 → 20 | `Base.prev_sibling` | `pytree.py` |
|     new |    +1 |    0.0% → 4.8% |   0 → 1 | `Base.next_sibling` | `pytree.py` |

##### `convert_one_fmt_off_pair` (`comments.py`)

| Change | Delta |      % | Samples | Caller              | Location      |
| -----: | ----: | -----: | ------: | ------------------- | ------------- |
| +80.0% |   +12 | 100.0% | 15 → 27 | `normalize_fmt_off` | `comments.py` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|   Change | Delta |      % | Samples | Caller                  | Location                                 |
| -------: | ----: | -----: | ------: | ----------------------- | ---------------------------------------- |
| +1000.0% |   +10 | 100.0% |  1 → 11 | `SourceLoader.get_code` | `<frozen importlib._bootstrap_external>` |

##### `Parser.shift` (`parse.py`)

| Change | Delta |      % | Samples | Caller             | Location   |
| -----: | ----: | -----: | ------: | ------------------ | ---------- |
| +75.0% |    +9 | 100.0% | 12 → 21 | `Parser._addtoken` | `parse.py` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

| Change | Delta |             % | Samples | Caller                              | Location                                 |
| -----: | ----: | ------------: | ------: | ----------------------------------- | ---------------------------------------- |
|    new |    +9 | 0.0% → 100.0% |   0 → 9 | `ExtensionFileLoader.create_module` | `<frozen importlib._bootstrap_external>` |

##### `sub_twice` (`strings.py`)

|  Change | Delta |      % | Samples | Caller                    | Location     |
| ------: | ----: | -----: | ------: | ------------------------- | ------------ |
| +900.0% |    +9 | 100.0% |  1 → 10 | `normalize_string_quotes` | `strings.py` |

##### `_parse` (`_parser.py`)

| Change | Delta |             % | Samples | Caller       | Location     |
| -----: | ----: | ------------: | ------: | ------------ | ------------ |
|    new |    +8 | 0.0% → 100.0% |   0 → 8 | `_parse_sub` | `_parser.py` |

##### `Line.contains_implicit_multiline_string_with_comments` (`lines.py`)

|  Change | Delta |      % | Samples | Caller           | Location     |
| ------: | ----: | -----: | ------: | ---------------- | ------------ |
| +700.0% |    +7 | 100.0% |   1 → 8 | `transform_line` | `linegen.py` |

##### `format_str` (`__init__.py`)

|  Change | Delta |      % | Samples | Caller                 | Location      |
| ------: | ----: | -----: | ------: | ---------------------- | ------------- |
| +140.0% |    +7 | 100.0% |  5 → 12 | `format_file_contents` | `__init__.py` |

##### `is_stub_suite` (`nodes.py`)

| Change | Delta |             % | Samples | Caller                            | Location     |
| -----: | ----: | ------------: | ------: | --------------------------------- | ------------ |
|    new |    +7 | 0.0% → 100.0% |   0 → 7 | `LineGenerator.visit_simple_stmt` | `linegen.py` |

##### `Base.__new__` (`pytree.py`)

|  Change | Delta |      % | Samples | Caller    | Location    |
| ------: | ----: | -----: | ------: | --------- | ----------- |
| +166.7% |    +5 | 100.0% |   3 → 8 | `convert` | `pytree.py` |

##### `Node.__init__` (`pytree.py`)

|  Change | Delta |      % | Samples | Caller    | Location    |
| ------: | ----: | -----: | ------: | --------- | ----------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `convert` | `pytree.py` |

##### `has_triple_quotes` (`strings.py`)

|  Change | Delta |      % | Samples | Caller                | Location   |
| ------: | ----: | -----: | ------: | --------------------- | ---------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `is_multiline_string` | `nodes.py` |

##### `Line.contains_uncollapsable_type_comments` (`lines.py`)

| Change | Delta |             % | Samples | Caller           | Location     |
| -----: | ----: | ------------: | ------: | ---------------- | ------------ |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `transform_line` | `linegen.py` |

##### `_compile` (`__init__.py`)

| Change | Delta |             % | Samples | Caller   | Location      |
| -----: | ----: | ------------: | ------: | -------- | ------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `search` | `__init__.py` |

##### `cache_from_source` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |             % | Samples | Caller                  | Location                                 |
| -----: | ----: | ------------: | ------: | ----------------------- | ---------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `SourceLoader.get_code` | `<frozen importlib._bootstrap_external>` |

##### `_path_stat` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |             % | Samples | Caller               | Location                                 |
| -----: | ----: | ------------: | ------: | -------------------- | ---------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_path_is_mode_type` | `<frozen importlib._bootstrap_external>` |

##### `(garbage collector)` (`<unknown>`)

|  Change | Delta |             % |   Samples | Caller                        | Location      |
| ------: | ----: | ------------: | --------: | ----------------------------- | ------------- |
|  -40.8% |  -176 | 72.4% → 59.9% | 431 → 255 | `Parser._addtoken`            | `parse.py`    |
| +957.1% |   +67 |  1.2% → 17.4% |    7 → 74 | `generate_comments`           | `comments.py` |
|  -64.0% |   -32 |   8.4% → 4.2% |   50 → 18 | `Visitor.visit`               | `nodes.py`    |
|  -86.2% |   -25 |   4.9% → 0.9% |    29 → 4 | `LineGenerator.visit_default` | `linegen.py`  |
|  -75.0% |    -9 |   2.0% → 0.7% |    12 → 3 | `Base.__new__`                | `pytree.py`   |

##### `get_features_used` (`__init__.py`)

| Change | Delta |      % |   Samples | Caller                   | Location      |
| -----: | ----: | -----: | --------: | ------------------------ | ------------- |
| -40.9% |   -72 | 100.0% | 176 → 104 | `detect_target_versions` | `__init__.py` |

##### `Parser._addtoken` (`parse.py`)

| Change | Delta |             % |   Samples | Caller                | Location    |
| -----: | ----: | ------------: | --------: | --------------------- | ----------- |
| -30.5% |   -69 | 96.2% → 94.0% | 226 → 157 | `Parser.addtoken`     | `parse.py`  |
| +25.0% |    +1 |   1.7% → 3.0% |     4 → 5 | `Driver.parse_tokens` | `driver.py` |

##### `Line.append` (`lines.py`)

| Change | Delta |              % | Samples | Caller                        | Location     |
| -----: | ----: | -------------: | ------: | ----------------------------- | ------------ |
| -76.9% |   -30 | 100.0% → 81.8% |  39 → 9 | `LineGenerator.visit_default` | `linegen.py` |
|    new |    +1 |    0.0% → 9.1% |   0 → 1 | `bracket_split_build_line`    | `linegen.py` |
|    new |    +1 |    0.0% → 9.1% |   0 → 1 | `hug_power_op`                | `trans.py`   |

##### `whitespace` (`nodes.py`)

|  Change | Delta |              % | Samples | Caller                               | Location   |
| ------: | ----: | -------------: | ------: | ------------------------------------ | ---------- |
|  -67.6% |   -23 | 94.4% → 100.0% | 34 → 11 | `Line.append`                        | `lines.py` |
| removed |    -1 |    2.8% → 0.0% |   1 → 0 | `EmptyLineTracker.maybe_empty_lines` | `lines.py` |
| removed |    -1 |    2.8% → 0.0% |   1 → 0 | `Visitor.visit`                      | `nodes.py` |

##### `BracketTracker.mark` (`brackets.py`)

|  Change | Delta |             % | Samples | Caller                               | Location   |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ---------- |
|  -34.8% |   -16 | 95.8% → 96.8% | 46 → 30 | `Line.append`                        | `lines.py` |
| removed |    -1 |   2.1% → 0.0% |   1 → 0 | `EmptyLineTracker.maybe_empty_lines` | `lines.py` |

##### `convert` (`pytree.py`)

| Change | Delta |             % | Samples | Caller         | Location   |
| -----: | ----: | ------------: | ------: | -------------- | ---------- |
| -82.4% |   -14 | 81.0% → 60.0% |  17 → 3 | `Parser.pop`   | `parse.py` |
| -50.0% |    -2 | 19.0% → 40.0% |   4 → 2 | `Parser.shift` | `parse.py` |

##### `Leaf.prefix` (`pytree.py`)

|  Change | Delta |             % | Samples | Caller                      | Location      |
| ------: | ----: | ------------: | ------: | --------------------------- | ------------- |
| removed |   -14 | 100.0% → 0.0% |  14 → 0 | `normalize_trailing_prefix` | `comments.py` |

##### `_hugging_power_ops_line_to_string` (`linegen.py`)

| Change | Delta |      % | Samples | Caller           | Location     |
| -----: | ----: | -----: | ------: | ---------------- | ------------ |
| -80.0% |   -12 | 100.0% |  15 → 3 | `transform_line` | `linegen.py` |

##### `BracketTracker.get_open_lsqb` (`brackets.py`)

|  Change | Delta |             % | Samples | Caller                      | Location   |
| ------: | ----: | ------------: | ------: | --------------------------- | ---------- |
| removed |   -11 | 100.0% → 0.0% |  11 → 0 | `Line.is_complex_subscript` | `lines.py` |

##### `Visitor.visit_default` (`nodes.py`)

| Change | Delta |      % | Samples | Caller                        | Location     |
| -----: | ----: | -----: | ------: | ----------------------------- | ------------ |
| -73.3% |   -11 | 100.0% |  15 → 4 | `LineGenerator.visit_default` | `linegen.py` |

##### `Line.__str__` (`lines.py`)

| Change | Delta |             % | Samples | Caller             | Location      |
| -----: | ----: | ------------: | ------: | ------------------ | ------------- |
| -92.3% |   -12 | 76.5% → 14.3% |  13 → 1 | `line_to_string`   | `lines.py`    |
|    new |    +5 |  0.0% → 71.4% |   0 → 5 | `_format_str_once` | `__init__.py` |
| -75.0% |    -3 | 23.5% → 14.3% |   4 → 1 | `run_transformer`  | `linegen.py`  |

##### `Line.is_decorator` (`lines.py`)

|  Change | Delta |             % | Samples | Caller                               | Location   |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ---------- |
| removed |   -10 | 100.0% → 0.0% |  10 → 0 | `EmptyLineTracker.maybe_empty_lines` | `lines.py` |

##### `is_parent_function_or_class` (`nodes.py`)

|  Change | Delta |             % | Samples | Caller          | Location   |
| ------: | ----: | ------------: | ------: | --------------- | ---------- |
| removed |   -10 | 100.0% → 0.0% |  10 → 0 | `is_stub_suite` | `nodes.py` |

##### `Base.prev_sibling` (`pytree.py`)

|  Change | Delta |             % | Samples | Caller       | Location   |
| ------: | ----: | ------------: | ------: | ------------ | ---------- |
| removed |    -8 | 100.0% → 0.0% |   8 → 0 | `whitespace` | `nodes.py` |

##### `Node.pre_order` (`pytree.py`)

|  Change | Delta |             % | Samples | Caller           | Location    |
| ------: | ----: | ------------: | ------: | ---------------- | ----------- |
| removed |    -8 | 100.0% → 0.0% |   8 → 0 | `Node.pre_order` | `pytree.py` |

##### `LineGenerator.visit_default` (`linegen.py`)

|  Change | Delta |             % | Samples | Caller                            | Location     |
| ------: | ----: | ------------: | ------: | --------------------------------- | ------------ |
|  -30.8% |    -4 | 81.3% → 90.0% |  13 → 9 | `Visitor.visit`                   | `nodes.py`   |
| removed |    -2 |  12.5% → 0.0% |   2 → 0 | `LineGenerator.visit_power`       | `linegen.py` |
|     new |    +1 |  0.0% → 10.0% |   0 → 1 | `LineGenerator.visit_simple_stmt` | `linegen.py` |
| removed |    -1 |   6.3% → 0.0% |   1 → 0 | `LineGenerator.visit_suite`       | `linegen.py` |

##### `generate_tokens` (`tokenize.py`)

| Change | Delta |             % | Samples | Caller                | Location    |
| -----: | ----: | ------------: | ------: | --------------------- | ----------- |
| -19.5% |    -8 | 80.4% → 73.3% | 41 → 33 | `TokenProxy.__next__` | `driver.py` |
| +20.0% |    +2 | 19.6% → 26.7% | 10 → 12 | `Parser.addtoken`     | `parse.py`  |

##### `line_to_string` (`lines.py`)

| Change | Delta |             % | Samples | Caller           | Location     |
| -----: | ----: | ------------: | ------: | ---------------- | ------------ |
| -85.7% |    -6 | 87.5% → 50.0% |   7 → 1 | `transform_line` | `linegen.py` |

##### `normalize_invisible_parens` (`linegen.py`)

| Change | Delta |      % | Samples | Caller                     | Location     |
| -----: | ----: | -----: | ------: | -------------------------- | ------------ |
| -40.0% |    -6 | 100.0% |  15 → 9 | `LineGenerator.visit_stmt` | `linegen.py` |

##### `run_transformer` (`linegen.py`)

| Change | Delta |      % | Samples | Caller           | Location     |
| -----: | ----: | -----: | ------: | ---------------- | ------------ |
| -85.7% |    -6 | 100.0% |   7 → 1 | `transform_line` | `linegen.py` |

##### `FileLoader.get_data` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |             % | Samples | Caller                  | Location                                 |
| ------: | ----: | ------------: | ------: | ----------------------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `SourceLoader.get_code` | `<frozen importlib._bootstrap_external>` |

### Total samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|   Change | Delta |            % |  Samples | Function                         | Location                                 |
| -------: | ----: | -----------: | -------: | -------------------------------- | ---------------------------------------- |
|  +145.6% |  +115 | 4.4% → 12.2% | 79 → 194 | `assert_equivalent`              | `__init__.py`                            |
|  +721.4% |  +101 |  0.8% → 7.2% | 14 → 115 | `_stringify_ast_with_new_parent` | `parsing.py`                             |
|  +582.4% |   +99 |  0.9% → 7.3% | 17 → 116 | `_stringify_ast`                 | `parsing.py`                             |
|   +73.6% |   +39 |  2.9% → 5.8% |  53 → 92 | `generate_comments`              | `comments.py`                            |
|  +175.0% |   +28 |  0.9% → 2.8% |  16 → 44 | `<module>`                       | `__init__.py`                            |
|  +175.0% |   +28 |  0.9% → 2.8% |  16 → 44 | `_LoaderBasics.exec_module`      | `<frozen importlib._bootstrap_external>` |
|  +175.0% |   +28 |  0.9% → 2.8% |  16 → 44 | `_call_with_frames_removed`      | `<frozen importlib._bootstrap>`          |
|  +175.0% |   +28 |  0.9% → 2.8% |  16 → 44 | `_find_and_load`                 | `<frozen importlib._bootstrap>`          |
|  +175.0% |   +28 |  0.9% → 2.8% |  16 → 44 | `_find_and_load_unlocked`        | `<frozen importlib._bootstrap>`          |
|  +175.0% |   +28 |  0.9% → 2.8% |  16 → 44 | `_get_module_details`            | `<frozen runpy>`                         |
|  +175.0% |   +28 |  0.9% → 2.8% |  16 → 44 | `_load_unlocked`                 | `<frozen importlib._bootstrap>`          |
|      new |   +21 |  0.0% → 1.3% |   0 → 21 | `<module>`                       | `cache.py`                               |
| +2000.0% |   +20 |  0.1% → 1.3% |   1 → 21 | `is_multiline_string`            | `nodes.py`                               |
|  +200.0% |   +18 |  0.5% → 1.7% |   9 → 27 | `Node.update_sibling_maps`       | `pytree.py`                              |
|   +48.5% |   +16 |  1.8% → 3.1% |  33 → 49 | `normalize_invisible_parens`     | `linegen.py`                             |
|      new |   +15 |  0.0% → 0.9% |   0 → 15 | `is_fstring`                     | `nodes.py`                               |
|  +140.0% |   +14 |  0.6% → 1.5% |  10 → 24 | `LineGenerator.visit_STRING`     | `linegen.py`                             |
|   +26.9% |   +14 |  2.9% → 4.2% |  52 → 66 | `Parser.pop`                     | `parse.py`                               |
|   +81.3% |   +13 |  0.9% → 1.8% |  16 → 29 | `convert_one_fmt_off_pair`       | `comments.py`                            |
|   +81.3% |   +13 |  0.9% → 1.8% |  16 → 29 | `normalize_fmt_off`              | `comments.py`                            |

##### Ours

|   Change | Delta |            % |  Samples | Function                         | Location      |
| -------: | ----: | -----------: | -------: | -------------------------------- | ------------- |
|  +145.6% |  +115 | 4.4% → 12.2% | 79 → 194 | `assert_equivalent`              | `__init__.py` |
|  +721.4% |  +101 |  0.8% → 7.2% | 14 → 115 | `_stringify_ast_with_new_parent` | `parsing.py`  |
|  +582.4% |   +99 |  0.9% → 7.3% | 17 → 116 | `_stringify_ast`                 | `parsing.py`  |
|   +73.6% |   +39 |  2.9% → 5.8% |  53 → 92 | `generate_comments`              | `comments.py` |
|  +175.0% |   +28 |  0.9% → 2.8% |  16 → 44 | `<module>`                       | `__init__.py` |
|      new |   +21 |  0.0% → 1.3% |   0 → 21 | `<module>`                       | `cache.py`    |
| +2000.0% |   +20 |  0.1% → 1.3% |   1 → 21 | `is_multiline_string`            | `nodes.py`    |
|  +200.0% |   +18 |  0.5% → 1.7% |   9 → 27 | `Node.update_sibling_maps`       | `pytree.py`   |
|   +48.5% |   +16 |  1.8% → 3.1% |  33 → 49 | `normalize_invisible_parens`     | `linegen.py`  |
|      new |   +15 |  0.0% → 0.9% |   0 → 15 | `is_fstring`                     | `nodes.py`    |
|  +140.0% |   +14 |  0.6% → 1.5% |  10 → 24 | `LineGenerator.visit_STRING`     | `linegen.py`  |
|   +26.9% |   +14 |  2.9% → 4.2% |  52 → 66 | `Parser.pop`                     | `parse.py`    |
|   +81.3% |   +13 |  0.9% → 1.8% |  16 → 29 | `convert_one_fmt_off_pair`       | `comments.py` |
|   +81.3% |   +13 |  0.9% → 1.8% |  16 → 29 | `normalize_fmt_off`              | `comments.py` |
|      new |   +12 |  0.0% → 0.8% |   0 → 12 | `preceding_leaf`                 | `nodes.py`    |
| +1100.0% |   +11 |  0.1% → 0.8% |   1 → 12 | `_compile`                       | `__init__.py` |
| +1000.0% |   +10 |  0.1% → 0.7% |   1 → 11 | `normalize_string_quotes`        | `strings.py`  |
|      new |    +9 |  0.0% → 0.6% |    0 → 9 | `<module>`                       | `hashlib.py`  |
|   +52.9% |    +9 |  0.9% → 1.6% |  17 → 26 | `Base.prev_sibling`              | `pytree.py`   |
|      new |    +9 |  0.0% → 0.6% |    0 → 9 | `Node.prefix`                    | `pytree.py`   |

##### Standard library

|  Change | Delta |           % | Samples | Function                                                  | Location                                 |
| ------: | ----: | ----------: | ------: | --------------------------------------------------------- | ---------------------------------------- |
| +175.0% |   +28 | 0.9% → 2.8% | 16 → 44 | `_LoaderBasics.exec_module`                               | `<frozen importlib._bootstrap_external>` |
| +175.0% |   +28 | 0.9% → 2.8% | 16 → 44 | `_call_with_frames_removed`                               | `<frozen importlib._bootstrap>`          |
| +175.0% |   +28 | 0.9% → 2.8% | 16 → 44 | `_find_and_load`                                          | `<frozen importlib._bootstrap>`          |
| +175.0% |   +28 | 0.9% → 2.8% | 16 → 44 | `_find_and_load_unlocked`                                 | `<frozen importlib._bootstrap>`          |
| +175.0% |   +28 | 0.9% → 2.8% | 16 → 44 | `_get_module_details`                                     | `<frozen runpy>`                         |
| +175.0% |   +28 | 0.9% → 2.8% | 16 → 44 | `_load_unlocked`                                          | `<frozen importlib._bootstrap>`          |
| +333.3% |   +10 | 0.2% → 0.8% |  3 → 13 | `SourceLoader.get_code`                                   | `<frozen importlib._bootstrap_external>` |
|     new |    +9 | 0.0% → 0.6% |   0 → 9 | `ExtensionFileLoader.create_module`                       | `<frozen importlib._bootstrap_external>` |
| +450.0% |    +9 | 0.1% → 0.7% |  2 → 11 | `_compile_bytecode`                                       | `<frozen importlib._bootstrap_external>` |
|     new |    +9 | 0.0% → 0.6% |   0 → 9 | `module_from_spec`                                        | `<frozen importlib._bootstrap>`          |
| +300.0% |    +6 | 0.1% → 0.5% |   2 → 8 | `_handle_fromlist`                                        | `<frozen importlib._bootstrap>`          |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `cache_from_source`                                       | `<frozen importlib._bootstrap_external>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `FileFinder.find_spec`                                    | `<frozen importlib._bootstrap_external>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `PathFinder._get_spec`                                    | `<frozen importlib._bootstrap_external>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `PathFinder.find_spec`                                    | `<frozen importlib._bootstrap_external>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `_BlockingOnManager.__enter__`                            | `<frozen importlib._bootstrap>`          |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `_HierarchicalLockManager.__enter__`                      | `<frozen importlib._bootstrap>`          |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `_ModuleLock.acquire`                                     | `<frozen importlib._bootstrap>`          |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `_WeakValueDictionary.__init__.<locals>.KeyedRef.__new__` | `<frozen importlib._bootstrap>`          |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `_WeakValueDictionary.setdefault`                         | `<frozen importlib._bootstrap>`          |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

| Change | Delta |             % |       Samples | Function                         | Location         |
| -----: | ----: | ------------: | ------------: | -------------------------------- | ---------------- |
| -23.1% |  -391 | 93.7% → 81.7% | 1,690 → 1,299 | `_format_str_once`               | `__init__.py`    |
| -36.6% |  -307 | 46.5% → 33.5% |     839 → 532 | `assert_stable`                  | `__init__.py`    |
| -14.1% |  -252 | 99.1% → 96.7% | 1,788 → 1,536 | `format_file_contents`           | `__init__.py`    |
| -13.9% |  -249 | 99.1% → 96.9% | 1,788 → 1,539 | `format_file_in_place`           | `__init__.py`    |
| -13.7% |  -245 | 99.1% → 97.1% | 1,788 → 1,543 | `reformat_one`                   | `__init__.py`    |
| -13.6% |  -244 | 99.1% → 97.2% | 1,788 → 1,544 | `Context.invoke`                 | `core.py`        |
| -13.6% |  -244 | 99.1% → 97.2% | 1,788 → 1,544 | `main`                           | `__init__.py`    |
| -13.6% |  -244 | 99.1% → 97.2% | 1,788 → 1,544 | `pass_context.<locals>.new_func` | `decorators.py`  |
| -13.6% |  -243 | 99.1% → 97.2% | 1,788 → 1,545 | `<module>`                       | `__main__.py`    |
| -13.6% |  -243 | 99.1% → 97.2% | 1,788 → 1,545 | `Command.__call__`               | `core.py`        |
| -13.6% |  -243 | 99.1% → 97.2% | 1,788 → 1,545 | `Command.invoke`                 | `core.py`        |
| -13.6% |  -243 | 99.1% → 97.2% | 1,788 → 1,545 | `Command.main`                   | `core.py`        |
| -13.6% |  -243 | 99.1% → 97.2% | 1,788 → 1,545 | `_run_module_code`               | `<frozen runpy>` |
| -13.6% |  -243 | 99.1% → 97.2% | 1,788 → 1,545 | `patched_main`                   | `__init__.py`    |
| -31.3% |  -237 | 42.0% → 32.7% |     757 → 520 | `Parser._addtoken`               | `parse.py`       |
| -30.6% |  -237 | 42.9% → 33.8% |     774 → 537 | `Parser.addtoken`                | `parse.py`       |
| -25.2% |  -223 | 49.1% → 41.7% |     885 → 662 | `Driver.parse_string`            | `driver.py`      |
| -25.2% |  -223 | 49.1% → 41.7% |     885 → 662 | `Driver.parse_tokens`            | `driver.py`      |
| -25.2% |  -223 | 49.1% → 41.7% |     885 → 662 | `lib2to3_parse`                  | `parsing.py`     |
| -11.9% |  -215 |        100.0% | 1,804 → 1,589 | `_run_code`                      | `<frozen runpy>` |

##### Ours

| Change | Delta |             % |       Samples | Function                          | Location        |
| -----: | ----: | ------------: | ------------: | --------------------------------- | --------------- |
| -23.1% |  -391 | 93.7% → 81.7% | 1,690 → 1,299 | `_format_str_once`                | `__init__.py`   |
| -36.6% |  -307 | 46.5% → 33.5% |     839 → 532 | `assert_stable`                   | `__init__.py`   |
| -14.1% |  -252 | 99.1% → 96.7% | 1,788 → 1,536 | `format_file_contents`            | `__init__.py`   |
| -13.9% |  -249 | 99.1% → 96.9% | 1,788 → 1,539 | `format_file_in_place`            | `__init__.py`   |
| -13.7% |  -245 | 99.1% → 97.1% | 1,788 → 1,543 | `reformat_one`                    | `__init__.py`   |
| -13.6% |  -244 | 99.1% → 97.2% | 1,788 → 1,544 | `Context.invoke`                  | `core.py`       |
| -13.6% |  -244 | 99.1% → 97.2% | 1,788 → 1,544 | `main`                            | `__init__.py`   |
| -13.6% |  -244 | 99.1% → 97.2% | 1,788 → 1,544 | `pass_context.<locals>.new_func`  | `decorators.py` |
| -13.6% |  -243 | 99.1% → 97.2% | 1,788 → 1,545 | `<module>`                        | `__main__.py`   |
| -13.6% |  -243 | 99.1% → 97.2% | 1,788 → 1,545 | `Command.__call__`                | `core.py`       |
| -13.6% |  -243 | 99.1% → 97.2% | 1,788 → 1,545 | `Command.invoke`                  | `core.py`       |
| -13.6% |  -243 | 99.1% → 97.2% | 1,788 → 1,545 | `Command.main`                    | `core.py`       |
| -13.6% |  -243 | 99.1% → 97.2% | 1,788 → 1,545 | `patched_main`                    | `__init__.py`   |
| -31.3% |  -237 | 42.0% → 32.7% |     757 → 520 | `Parser._addtoken`                | `parse.py`      |
| -30.6% |  -237 | 42.9% → 33.8% |     774 → 537 | `Parser.addtoken`                 | `parse.py`      |
| -25.2% |  -223 | 49.1% → 41.7% |     885 → 662 | `Driver.parse_string`             | `driver.py`     |
| -25.2% |  -223 | 49.1% → 41.7% |     885 → 662 | `Driver.parse_tokens`             | `driver.py`     |
| -25.2% |  -223 | 49.1% → 41.7% |     885 → 662 | `lib2to3_parse`                   | `parsing.py`    |
| -18.7% |  -173 | 51.3% → 47.3% |     925 → 752 | `check_stability_and_equivalence` | `__init__.py`   |
| -44.7% |   -85 |  10.5% → 6.6% |     190 → 105 | `get_features_used`               | `__init__.py`   |

##### Garbage collector

| Change | Delta |             % |   Samples | Function              | Location    |
| -----: | ----: | ------------: | --------: | --------------------- | ----------- |
| -28.4% |  -169 | 33.0% → 26.8% | 595 → 426 | `(garbage collector)` | `<unknown>` |

##### Standard library

|  Change | Delta |             % |       Samples | Function              | Location                                 |
| ------: | ----: | ------------: | ------------: | --------------------- | ---------------------------------------- |
|  -13.6% |  -243 | 99.1% → 97.2% | 1,788 → 1,545 | `_run_module_code`    | `<frozen runpy>`                         |
|  -11.9% |  -215 |        100.0% | 1,804 → 1,589 | `_run_code`           | `<frozen runpy>`                         |
|  -11.9% |  -215 |        100.0% | 1,804 → 1,589 | `_run_module_as_main` | `<frozen runpy>`                         |
|  -11.9% |  -215 |        100.0% | 1,804 → 1,589 | `run_module`          | `<frozen runpy>`                         |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `FileLoader.get_data` | `<frozen importlib._bootstrap_external>` |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `assert_equivalent` (`__init__.py`)

|  Change | Delta |      % |  Samples | Caller                            | Location      |
| ------: | ----: | -----: | -------: | --------------------------------- | ------------- |
| +145.6% |  +115 | 100.0% | 79 → 194 | `check_stability_and_equivalence` | `__init__.py` |

##### `_stringify_ast_with_new_parent` (`parsing.py`)

|  Change | Delta |      % |  Samples | Caller           | Location     |
| ------: | ----: | -----: | -------: | ---------------- | ------------ |
| +721.4% |  +101 | 100.0% | 14 → 115 | `_stringify_ast` | `parsing.py` |

##### `_stringify_ast` (`parsing.py`)

|  Change | Delta |             % |  Samples | Caller                           | Location      |
| ------: | ----: | ------------: | -------: | -------------------------------- | ------------- |
| +769.2% |  +100 | 76.5% → 97.4% | 13 → 113 | `_stringify_ast_with_new_parent` | `parsing.py`  |
| +582.4% |   +99 |        100.0% | 17 → 116 | `assert_equivalent`              | `__init__.py` |

##### `generate_comments` (`comments.py`)

| Change | Delta |      % | Samples | Caller                        | Location     |
| -----: | ----: | -----: | ------: | ----------------------------- | ------------ |
| +73.6% |   +39 | 100.0% | 53 → 92 | `LineGenerator.visit_default` | `linegen.py` |

##### `<module>` (`__init__.py`)

|  Change | Delta |      % | Samples | Caller                      | Location                        |
| ------: | ----: | -----: | ------: | --------------------------- | ------------------------------- |
| +175.0% |   +28 | 100.0% | 16 → 44 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `_LoaderBasics.exec_module` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |      % | Samples | Caller           | Location                        |
| ------: | ----: | -----: | ------: | ---------------- | ------------------------------- |
| +175.0% |   +28 | 100.0% | 16 → 44 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|  Change | Delta |             % | Samples | Caller                              | Location                                 |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ---------------------------------------- |
| +175.0% |   +28 |        100.0% | 16 → 44 | `_LoaderBasics.exec_module`         | `<frozen importlib._bootstrap_external>` |
|     new |    +9 |  0.0% → 20.5% |   0 → 9 | `ExtensionFileLoader.create_module` | `<frozen importlib._bootstrap_external>` |
| +300.0% |    +6 | 12.5% → 18.2% |   2 → 8 | `_handle_fromlist`                  | `<frozen importlib._bootstrap>`          |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|  Change | Delta |            % | Samples | Caller                | Location         |
| ------: | ----: | -----------: | ------: | --------------------- | ---------------- |
| +175.0% |   +28 |       100.0% | 16 → 44 | `<module>`            | `__init__.py`    |
| +175.0% |   +28 |       100.0% | 16 → 44 | `_get_module_details` | `<frozen runpy>` |
|     new |   +21 | 0.0% → 47.7% |  0 → 21 | `<module>`            | `cache.py`       |
| removed |   -11 | 68.8% → 0.0% |  11 → 0 | `<module>`            | `linegen.py`     |
|     new |    +9 | 0.0% → 20.5% |   0 → 9 | `<module>`            | `hashlib.py`     |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|  Change | Delta |      % | Samples | Caller           | Location                        |
| ------: | ----: | -----: | ------: | ---------------- | ------------------------------- |
| +175.0% |   +28 | 100.0% | 16 → 44 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `_get_module_details` (`<frozen runpy>`)

|  Change | Delta |      % | Samples | Caller                | Location         |
| ------: | ----: | -----: | ------: | --------------------- | ---------------- |
| +175.0% |   +28 | 100.0% | 16 → 44 | `_get_module_details` | `<frozen runpy>` |
| +175.0% |   +28 | 100.0% | 16 → 44 | `run_module`          | `<frozen runpy>` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

|  Change | Delta |      % | Samples | Caller                    | Location                        |
| ------: | ----: | -----: | ------: | ------------------------- | ------------------------------- |
| +175.0% |   +28 | 100.0% | 16 → 44 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `<module>` (`cache.py`)

| Change | Delta |             % | Samples | Caller                      | Location                        |
| -----: | ----: | ------------: | ------: | --------------------------- | ------------------------------- |
|    new |   +21 | 0.0% → 100.0% |  0 → 21 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `is_multiline_string` (`nodes.py`)

|  Change | Delta |              % | Samples | Caller                       | Location     |
| ------: | ----: | -------------: | ------: | ---------------------------- | ------------ |
|     new |   +16 |   0.0% → 76.2% |  0 → 16 | `normalize_invisible_parens` | `linegen.py` |
| +400.0% |    +4 | 100.0% → 23.8% |   1 → 5 | `LineGenerator.visit_STRING` | `linegen.py` |

##### `Node.update_sibling_maps` (`pytree.py`)

|  Change | Delta |              % | Samples | Caller              | Location    |
| ------: | ----: | -------------: | ------: | ------------------- | ----------- |
| +188.9% |   +17 | 100.0% → 96.3% |  9 → 26 | `Base.prev_sibling` | `pytree.py` |
|     new |    +1 |    0.0% → 3.7% |   0 → 1 | `Base.next_sibling` | `pytree.py` |

##### `normalize_invisible_parens` (`linegen.py`)

| Change | Delta |      % | Samples | Caller                     | Location     |
| -----: | ----: | -----: | ------: | -------------------------- | ------------ |
| +48.5% |   +16 | 100.0% | 33 → 49 | `LineGenerator.visit_stmt` | `linegen.py` |

##### `is_fstring` (`nodes.py`)

| Change | Delta |             % | Samples | Caller                | Location   |
| -----: | ----: | ------------: | ------: | --------------------- | ---------- |
|    new |   +15 | 0.0% → 100.0% |  0 → 15 | `is_multiline_string` | `nodes.py` |

##### `LineGenerator.visit_STRING` (`linegen.py`)

|  Change | Delta |      % | Samples | Caller          | Location   |
| ------: | ----: | -----: | ------: | --------------- | ---------- |
| +140.0% |   +14 | 100.0% | 10 → 24 | `Visitor.visit` | `nodes.py` |

##### `Parser.pop` (`parse.py`)

| Change | Delta |      % | Samples | Caller             | Location   |
| -----: | ----: | -----: | ------: | ------------------ | ---------- |
| +26.9% |   +14 | 100.0% | 52 → 66 | `Parser._addtoken` | `parse.py` |

##### `convert_one_fmt_off_pair` (`comments.py`)

| Change | Delta |      % | Samples | Caller              | Location      |
| -----: | ----: | -----: | ------: | ------------------- | ------------- |
| +81.3% |   +13 | 100.0% | 16 → 29 | `normalize_fmt_off` | `comments.py` |

##### `normalize_fmt_off` (`comments.py`)

| Change | Delta |      % | Samples | Caller             | Location      |
| -----: | ----: | -----: | ------: | ------------------ | ------------- |
| +81.3% |   +13 | 100.0% | 16 → 29 | `_format_str_once` | `__init__.py` |

##### `preceding_leaf` (`nodes.py`)

| Change | Delta |             % | Samples | Caller       | Location   |
| -----: | ----: | ------------: | ------: | ------------ | ---------- |
|    new |   +12 | 0.0% → 100.0% |  0 → 12 | `whitespace` | `nodes.py` |

##### `_compile` (`__init__.py`)

|  Change | Delta |              % | Samples | Caller    | Location      |
| ------: | ----: | -------------: | ------: | --------- | ------------- |
| +800.0% |    +8 | 100.0% → 75.0% |   1 → 9 | `compile` | `__init__.py` |
|     new |    +3 |   0.0% → 25.0% |   0 → 3 | `search`  | `__init__.py` |

##### `normalize_string_quotes` (`strings.py`)

|   Change | Delta |      % | Samples | Caller                       | Location     |
| -------: | ----: | -----: | ------: | ---------------------------- | ------------ |
| +1000.0% |   +10 | 100.0% |  1 → 11 | `LineGenerator.visit_STRING` | `linegen.py` |

##### `<module>` (`hashlib.py`)

| Change | Delta |             % | Samples | Caller                      | Location                        |
| -----: | ----: | ------------: | ------: | --------------------------- | ------------------------------- |
|    new |    +9 | 0.0% → 100.0% |   0 → 9 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `Base.prev_sibling` (`pytree.py`)

| Change | Delta |              % | Samples | Caller           | Location   |
| -----: | ----: | -------------: | ------: | ---------------- | ---------- |
|    new |   +12 |   0.0% → 46.2% |  0 → 12 | `preceding_leaf` | `nodes.py` |
| -17.6% |    -3 | 100.0% → 53.8% | 17 → 14 | `whitespace`     | `nodes.py` |

##### `Node.prefix` (`pytree.py`)

| Change | Delta |             % | Samples | Caller                | Location   |
| -----: | ----: | ------------: | ------: | --------------------- | ---------- |
|    new |    +9 | 0.0% → 100.0% |   0 → 9 | `wrap_in_parentheses` | `nodes.py` |

##### `SourceLoader.get_code` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |      % | Samples | Caller                      | Location                                 |
| ------: | ----: | -----: | ------: | --------------------------- | ---------------------------------------- |
| +333.3% |   +10 | 100.0% |  3 → 13 | `_LoaderBasics.exec_module` | `<frozen importlib._bootstrap_external>` |

##### `ExtensionFileLoader.create_module` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |             % | Samples | Caller             | Location                        |
| -----: | ----: | ------------: | ------: | ------------------ | ------------------------------- |
|    new |    +9 | 0.0% → 100.0% |   0 → 9 | `module_from_spec` | `<frozen importlib._bootstrap>` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |      % | Samples | Caller                  | Location                                 |
| ------: | ----: | -----: | ------: | ----------------------- | ---------------------------------------- |
| +450.0% |    +9 | 100.0% |  2 → 11 | `SourceLoader.get_code` | `<frozen importlib._bootstrap_external>` |

##### `module_from_spec` (`<frozen importlib._bootstrap>`)

| Change | Delta |             % | Samples | Caller           | Location                        |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------- |
|    new |    +9 | 0.0% → 100.0% |   0 → 9 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>`)

|  Change | Delta |      % | Samples | Caller     | Location    |
| ------: | ----: | -----: | ------: | ---------- | ----------- |
| +300.0% |    +6 | 100.0% |   2 → 8 | `<module>` | `nodes.py`  |
| +300.0% |    +6 | 100.0% |   2 → 8 | `<module>` | `pygram.py` |

##### `cache_from_source` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |             % | Samples | Caller                  | Location                                 |
| -----: | ----: | ------------: | ------: | ----------------------- | ---------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `SourceLoader.get_code` | `<frozen importlib._bootstrap_external>` |

##### `FileFinder.find_spec` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |             % | Samples | Caller                 | Location                                 |
| -----: | ----: | ------------: | ------: | ---------------------- | ---------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PathFinder._get_spec` | `<frozen importlib._bootstrap_external>` |

##### `PathFinder._get_spec` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |             % | Samples | Caller                 | Location                                 |
| -----: | ----: | ------------: | ------: | ---------------------- | ---------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PathFinder.find_spec` | `<frozen importlib._bootstrap_external>` |

##### `PathFinder.find_spec` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |             % | Samples | Caller       | Location                        |
| -----: | ----: | ------------: | ------: | ------------ | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_find_spec` | `<frozen importlib._bootstrap>` |

##### `_BlockingOnManager.__enter__` (`<frozen importlib._bootstrap>`)

| Change | Delta |             % | Samples | Caller                | Location                        |
| -----: | ----: | ------------: | ------: | --------------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_ModuleLock.acquire` | `<frozen importlib._bootstrap>` |

##### `_HierarchicalLockManager.__enter__` (`<frozen importlib._bootstrap>`)

| Change | Delta |             % | Samples | Caller           | Location                        |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `_ModuleLock.acquire` (`<frozen importlib._bootstrap>`)

| Change | Delta |             % | Samples | Caller                               | Location                        |
| -----: | ----: | ------------: | ------: | ------------------------------------ | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_HierarchicalLockManager.__enter__` | `<frozen importlib._bootstrap>` |

##### `_WeakValueDictionary.__init__.<locals>.KeyedRef.__new__` (`<frozen importlib._bootstrap>`)

| Change | Delta |             % | Samples | Caller                            | Location                        |
| -----: | ----: | ------------: | ------: | --------------------------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_WeakValueDictionary.setdefault` | `<frozen importlib._bootstrap>` |

##### `_WeakValueDictionary.setdefault` (`<frozen importlib._bootstrap>`)

| Change | Delta |             % | Samples | Caller                         | Location                        |
| -----: | ----: | ------------: | ------: | ------------------------------ | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_BlockingOnManager.__enter__` | `<frozen importlib._bootstrap>` |

##### `_format_str_once` (`__init__.py`)

| Change | Delta |             % |   Samples | Caller          | Location      |
| -----: | ----: | ------------: | --------: | --------------- | ------------- |
| -36.7% |  -305 | 49.2% → 40.6% | 832 → 527 | `assert_stable` | `__init__.py` |
| -10.0% |   -86 | 50.8% → 59.4% | 858 → 772 | `format_str`    | `__init__.py` |

##### `assert_stable` (`__init__.py`)

| Change | Delta |      % |   Samples | Caller                            | Location      |
| -----: | ----: | -----: | --------: | --------------------------------- | ------------- |
| -36.6% |  -307 | 100.0% | 839 → 532 | `check_stability_and_equivalence` | `__init__.py` |

##### `format_file_contents` (`__init__.py`)

| Change | Delta |      % |       Samples | Caller                 | Location      |
| -----: | ----: | -----: | ------------: | ---------------------- | ------------- |
| -14.1% |  -252 | 100.0% | 1,788 → 1,536 | `format_file_in_place` | `__init__.py` |

##### `format_file_in_place` (`__init__.py`)

| Change | Delta |      % |       Samples | Caller         | Location      |
| -----: | ----: | -----: | ------------: | -------------- | ------------- |
| -13.9% |  -249 | 100.0% | 1,788 → 1,539 | `reformat_one` | `__init__.py` |

##### `reformat_one` (`__init__.py`)

| Change | Delta |      % |       Samples | Caller | Location      |
| -----: | ----: | -----: | ------------: | ------ | ------------- |
| -13.7% |  -245 | 100.0% | 1,788 → 1,543 | `main` | `__init__.py` |

##### `Context.invoke` (`core.py`)

| Change | Delta |      % |       Samples | Caller           | Location  |
| -----: | ----: | -----: | ------------: | ---------------- | --------- |
| -13.6% |  -244 | 100.0% | 1,788 → 1,544 | `Command.invoke` | `core.py` |

##### `main` (`__init__.py`)

| Change | Delta |      % |       Samples | Caller                           | Location        |
| -----: | ----: | -----: | ------------: | -------------------------------- | --------------- |
| -13.6% |  -244 | 100.0% | 1,788 → 1,544 | `pass_context.<locals>.new_func` | `decorators.py` |

##### `pass_context.<locals>.new_func` (`decorators.py`)

| Change | Delta |      % |       Samples | Caller           | Location  |
| -----: | ----: | -----: | ------------: | ---------------- | --------- |
| -13.6% |  -244 | 100.0% | 1,788 → 1,544 | `Context.invoke` | `core.py` |

##### `<module>` (`__main__.py`)

| Change | Delta |      % |       Samples | Caller      | Location         |
| -----: | ----: | -----: | ------------: | ----------- | ---------------- |
| -13.6% |  -243 | 100.0% | 1,788 → 1,545 | `_run_code` | `<frozen runpy>` |

##### `Command.__call__` (`core.py`)

| Change | Delta |      % |       Samples | Caller         | Location      |
| -----: | ----: | -----: | ------------: | -------------- | ------------- |
| -13.6% |  -243 | 100.0% | 1,788 → 1,545 | `patched_main` | `__init__.py` |

##### `Command.invoke` (`core.py`)

| Change | Delta |      % |       Samples | Caller         | Location  |
| -----: | ----: | -----: | ------------: | -------------- | --------- |
| -13.6% |  -243 | 100.0% | 1,788 → 1,545 | `Command.main` | `core.py` |

##### `Command.main` (`core.py`)

| Change | Delta |      % |       Samples | Caller             | Location  |
| -----: | ----: | -----: | ------------: | ------------------ | --------- |
| -13.6% |  -243 | 100.0% | 1,788 → 1,545 | `Command.__call__` | `core.py` |

##### `_run_module_code` (`<frozen runpy>`)

| Change | Delta |      % |       Samples | Caller       | Location         |
| -----: | ----: | -----: | ------------: | ------------ | ---------------- |
| -13.6% |  -243 | 100.0% | 1,788 → 1,545 | `run_module` | `<frozen runpy>` |

##### `patched_main` (`__init__.py`)

| Change | Delta |      % |       Samples | Caller     | Location      |
| -----: | ----: | -----: | ------------: | ---------- | ------------- |
| -13.6% |  -243 | 100.0% | 1,788 → 1,545 | `<module>` | `__main__.py` |

##### `Parser._addtoken` (`parse.py`)

| Change | Delta |             % |   Samples | Caller                | Location    |
| -----: | ----: | ------------: | --------: | --------------------- | ----------- |
| -31.8% |  -238 | 98.8% → 98.1% | 748 → 510 | `Parser.addtoken`     | `parse.py`  |
| +25.0% |    +1 |   0.5% → 1.0% |     4 → 5 | `Driver.parse_tokens` | `driver.py` |

##### `Parser.addtoken` (`parse.py`)

| Change | Delta |      % |   Samples | Caller                | Location    |
| -----: | ----: | -----: | --------: | --------------------- | ----------- |
| -30.6% |  -237 | 100.0% | 774 → 537 | `Driver.parse_tokens` | `driver.py` |

##### `Driver.parse_string` (`driver.py`)

| Change | Delta |      % |   Samples | Caller          | Location     |
| -----: | ----: | -----: | --------: | --------------- | ------------ |
| -25.2% |  -223 | 100.0% | 885 → 662 | `lib2to3_parse` | `parsing.py` |

##### `Driver.parse_tokens` (`driver.py`)

| Change | Delta |      % |   Samples | Caller                | Location    |
| -----: | ----: | -----: | --------: | --------------------- | ----------- |
| -25.2% |  -223 | 100.0% | 885 → 662 | `Driver.parse_string` | `driver.py` |

##### `lib2to3_parse` (`parsing.py`)

| Change | Delta |      % |   Samples | Caller             | Location      |
| -----: | ----: | -----: | --------: | ------------------ | ------------- |
| -25.2% |  -223 | 100.0% | 885 → 662 | `_format_str_once` | `__init__.py` |

##### `_run_code` (`<frozen runpy>`)

| Change | Delta |             % |       Samples | Caller                | Location         |
| -----: | ----: | ------------: | ------------: | --------------------- | ---------------- |
| -13.6% |  -243 | 99.1% → 97.2% | 1,788 → 1,545 | `_run_module_code`    | `<frozen runpy>` |
| -11.9% |  -215 |        100.0% | 1,804 → 1,589 | `_run_module_as_main` | `<frozen runpy>` |

##### `check_stability_and_equivalence` (`__init__.py`)

| Change | Delta |      % |   Samples | Caller                 | Location      |
| -----: | ----: | -----: | --------: | ---------------------- | ------------- |
| -18.7% |  -173 | 100.0% | 925 → 752 | `format_file_contents` | `__init__.py` |

##### `get_features_used` (`__init__.py`)

| Change | Delta |      % |   Samples | Caller                   | Location      |
| -----: | ----: | -----: | --------: | ------------------------ | ------------- |
| -44.7% |   -85 | 100.0% | 190 → 105 | `detect_target_versions` | `__init__.py` |

##### `(garbage collector)` (`<unknown>`)

|  Change | Delta |             % |   Samples | Caller                        | Location      |
| ------: | ----: | ------------: | --------: | ----------------------------- | ------------- |
|  -40.8% |  -176 | 72.4% → 59.9% | 431 → 255 | `Parser._addtoken`            | `parse.py`    |
| +957.1% |   +67 |  1.2% → 17.4% |    7 → 74 | `generate_comments`           | `comments.py` |
|  -64.0% |   -32 |   8.4% → 4.2% |   50 → 18 | `Visitor.visit`               | `nodes.py`    |
|  -86.2% |   -25 |   4.9% → 0.9% |    29 → 4 | `LineGenerator.visit_default` | `linegen.py`  |
|  -75.0% |    -9 |   2.0% → 0.7% |    12 → 3 | `Base.__new__`                | `pytree.py`   |

##### `run_module` (`<frozen runpy>`)

| Change | Delta |      % |       Samples | Caller      | Location         |
| -----: | ----: | -----: | ------------: | ----------- | ---------------- |
| -11.9% |  -215 | 100.0% | 1,804 → 1,589 | `_run_code` | `<frozen runpy>` |

##### `FileLoader.get_data` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |             % | Samples | Caller                  | Location                                 |
| ------: | ----: | ------------: | ------: | ----------------------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `SourceLoader.get_code` | `<frozen importlib._bootstrap_external>` |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `assert_equivalent` (`__init__.py`)

|  Change | Delta |             % |  Samples | Callee           | Location     |
| ------: | ----: | ------------: | -------: | ---------------- | ------------ |
| +582.4% |   +99 | 21.5% → 59.8% | 17 → 116 | `_stringify_ast` | `parsing.py` |
|   -6.0% |    -3 | 63.3% → 24.2% |  50 → 47 | `parse_ast`      | `parsing.py` |

##### `_stringify_ast_with_new_parent` (`parsing.py`)

|  Change | Delta |             % |  Samples | Callee           | Location     |
| ------: | ----: | ------------: | -------: | ---------------- | ------------ |
| +769.2% |  +100 | 92.9% → 98.3% | 13 → 113 | `_stringify_ast` | `parsing.py` |

##### `_stringify_ast` (`parsing.py`)

|  Change | Delta |             % |  Samples | Callee                           | Location     |
| ------: | ----: | ------------: | -------: | -------------------------------- | ------------ |
| +721.4% |  +101 | 82.4% → 99.1% | 14 → 115 | `_stringify_ast_with_new_parent` | `parsing.py` |

##### `generate_comments` (`comments.py`)

|  Change | Delta |             % | Samples | Callee                      | Location      |
| ------: | ----: | ------------: | ------: | --------------------------- | ------------- |
| +957.1% |   +67 | 13.2% → 80.4% |  7 → 74 | `(garbage collector)`       | `<unknown>`   |
|  -76.5% |   -26 |  64.2% → 8.7% |  34 → 8 | `normalize_trailing_prefix` | `comments.py` |

##### `<module>` (`__init__.py`)

|  Change | Delta |      % | Samples | Callee           | Location                        |
| ------: | ----: | -----: | ------: | ---------------- | ------------------------------- |
| +175.0% |   +28 | 100.0% | 16 → 44 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `_LoaderBasics.exec_module` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |             % | Samples | Callee                      | Location                                 |
| ------: | ----: | ------------: | ------: | --------------------------- | ---------------------------------------- |
| +175.0% |   +28 |        100.0% | 16 → 44 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`          |
| +333.3% |   +10 | 18.8% → 29.5% |  3 → 13 | `SourceLoader.get_code`     | `<frozen importlib._bootstrap_external>` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|  Change | Delta |            % | Samples | Callee     | Location      |
| ------: | ----: | -----------: | ------: | ---------- | ------------- |
| +175.0% |   +28 |       100.0% | 16 → 44 | `<module>` | `__init__.py` |
|     new |   +21 | 0.0% → 47.7% |  0 → 21 | `<module>` | `cache.py`    |
| removed |   -11 | 68.8% → 0.0% |  11 → 0 | `<module>` | `linegen.py`  |
| removed |   -10 | 62.5% → 0.0% |  10 → 0 | `<module>` | `lines.py`    |
|     new |    +9 | 0.0% → 20.5% |   0 → 9 | `<module>` | `hashlib.py`  |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|  Change | Delta |           % | Samples | Callee                               | Location                        |
| ------: | ----: | ----------: | ------: | ------------------------------------ | ------------------------------- |
| +175.0% |   +28 |      100.0% | 16 → 44 | `_find_and_load_unlocked`            | `<frozen importlib._bootstrap>` |
|     new |    +1 | 0.0% → 2.3% |   0 → 1 | `_HierarchicalLockManager.__enter__` | `<frozen importlib._bootstrap>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|  Change | Delta |           % | Samples | Callee           | Location                        |
| ------: | ----: | ----------: | ------: | ---------------- | ------------------------------- |
| +175.0% |   +28 |      100.0% | 16 → 44 | `_load_unlocked` | `<frozen importlib._bootstrap>` |
|     new |    +1 | 0.0% → 2.3% |   0 → 1 | `_find_spec`     | `<frozen importlib._bootstrap>` |

##### `_get_module_details` (`<frozen runpy>`)

|  Change | Delta |      % | Samples | Callee                | Location                        |
| ------: | ----: | -----: | ------: | --------------------- | ------------------------------- |
| +175.0% |   +28 | 100.0% | 16 → 44 | `_find_and_load`      | `<frozen importlib._bootstrap>` |
| +175.0% |   +28 | 100.0% | 16 → 44 | `_get_module_details` | `<frozen runpy>`                |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

|  Change | Delta |            % | Samples | Callee                      | Location                                 |
| ------: | ----: | -----------: | ------: | --------------------------- | ---------------------------------------- |
| +175.0% |   +28 |       100.0% | 16 → 44 | `_LoaderBasics.exec_module` | `<frozen importlib._bootstrap_external>` |
|     new |    +9 | 0.0% → 20.5% |   0 → 9 | `module_from_spec`          | `<frozen importlib._bootstrap>`          |

##### `<module>` (`cache.py`)

| Change | Delta |             % | Samples | Callee           | Location                        |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------- |
|    new |   +21 | 0.0% → 100.0% |  0 → 21 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `is_multiline_string` (`nodes.py`)

|  Change | Delta |              % | Samples | Callee              | Location     |
| ------: | ----: | -------------: | ------: | ------------------- | ------------ |
|     new |   +15 |   0.0% → 71.4% |  0 → 15 | `is_fstring`        | `nodes.py`   |
| +400.0% |    +4 | 100.0% → 23.8% |   1 → 5 | `has_triple_quotes` | `strings.py` |

##### `Node.update_sibling_maps` (`pytree.py`)

| Change | Delta |            % | Samples | Callee                | Location    |
| -----: | ----: | -----------: | ------: | --------------------- | ----------- |
|    new |    +6 | 0.0% → 22.2% |   0 → 6 | `(garbage collector)` | `<unknown>` |

##### `normalize_invisible_parens` (`linegen.py`)

| Change | Delta |             % | Samples | Callee                                | Location     |
| -----: | ----: | ------------: | ------: | ------------------------------------- | ------------ |
|    new |   +16 |  0.0% → 32.7% |  0 → 16 | `is_multiline_string`                 | `nodes.py`   |
| +29.4% |    +5 | 51.5% → 44.9% | 17 → 22 | `wrap_in_parentheses`                 | `nodes.py`   |
|    new |    +1 |   0.0% → 2.0% |   0 → 1 | `maybe_make_parens_invisible_in_atom` | `linegen.py` |

##### `LineGenerator.visit_STRING` (`linegen.py`)

|   Change | Delta |             % | Samples | Callee                        | Location      |
| -------: | ----: | ------------: | ------: | ----------------------------- | ------------- |
| +1000.0% |   +10 | 10.0% → 45.8% |  1 → 11 | `normalize_string_quotes`     | `strings.py`  |
|  +400.0% |    +4 | 10.0% → 20.8% |   1 → 5 | `is_multiline_string`         | `nodes.py`    |
|  removed |    -3 |  30.0% → 0.0% |   3 → 0 | `LineGenerator.visit_default` | `linegen.py`  |
|      new |    +3 |  0.0% → 12.5% |   0 → 3 | `search`                      | `__init__.py` |
|  removed |    -1 |  10.0% → 0.0% |   1 → 0 | `normalize_string_prefix`     | `strings.py`  |

##### `Parser.pop` (`parse.py`)

| Change | Delta |             % | Samples | Callee                | Location    |
| -----: | ----: | ------------: | ------: | --------------------- | ----------- |
|    new |    +4 |   0.0% → 6.1% |   0 → 4 | `(garbage collector)` | `<unknown>` |
| -11.1% |    -3 | 51.9% → 36.4% | 27 → 24 | `convert`             | `pytree.py` |

##### `convert_one_fmt_off_pair` (`comments.py`)

|  Change | Delta |           % | Samples | Callee        | Location    |
| ------: | ----: | ----------: | ------: | ------------- | ----------- |
| +100.0% |    +1 | 6.3% → 6.9% |   1 → 2 | `Base.leaves` | `pytree.py` |

##### `normalize_fmt_off` (`comments.py`)

| Change | Delta |      % | Samples | Callee                     | Location      |
| -----: | ----: | -----: | ------: | -------------------------- | ------------- |
| +81.3% |   +13 | 100.0% | 16 → 29 | `convert_one_fmt_off_pair` | `comments.py` |

##### `preceding_leaf` (`nodes.py`)

| Change | Delta |             % | Samples | Callee              | Location    |
| -----: | ----: | ------------: | ------: | ------------------- | ----------- |
|    new |   +12 | 0.0% → 100.0% |  0 → 12 | `Base.prev_sibling` | `pytree.py` |

##### `_compile` (`__init__.py`)

|  Change | Delta |              % | Samples | Callee    | Location       |
| ------: | ----: | -------------: | ------: | --------- | -------------- |
| +800.0% |    +8 | 100.0% → 75.0% |   1 → 9 | `compile` | `_compiler.py` |

##### `normalize_string_quotes` (`strings.py`)

|  Change | Delta |              % | Samples | Callee      | Location     |
| ------: | ----: | -------------: | ------: | ----------- | ------------ |
| +900.0% |    +9 | 100.0% → 90.9% |  1 → 10 | `sub_twice` | `strings.py` |

##### `<module>` (`hashlib.py`)

| Change | Delta |             % | Samples | Callee           | Location                        |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------- |
|    new |    +9 | 0.0% → 100.0% |   0 → 9 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `Base.prev_sibling` (`pytree.py`)

|  Change | Delta |              % | Samples | Callee                     | Location    |
| ------: | ----: | -------------: | ------: | -------------------------- | ----------- |
| +188.9% |   +17 | 52.9% → 100.0% |  9 → 26 | `Node.update_sibling_maps` | `pytree.py` |

##### `Node.prefix` (`pytree.py`)

| Change | Delta |             % | Samples | Callee        | Location    |
| -----: | ----: | ------------: | ------: | ------------- | ----------- |
|    new |    +9 | 0.0% → 100.0% |   0 → 9 | `Leaf.prefix` | `pytree.py` |

##### `SourceLoader.get_code` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |             % | Samples | Callee                | Location                                 |
| ------: | ----: | ------------: | ------: | --------------------- | ---------------------------------------- |
| +450.0% |    +9 | 66.7% → 84.6% |  2 → 11 | `_compile_bytecode`   | `<frozen importlib._bootstrap_external>` |
|     new |    +2 |  0.0% → 15.4% |   0 → 2 | `cache_from_source`   | `<frozen importlib._bootstrap_external>` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `FileLoader.get_data` | `<frozen importlib._bootstrap_external>` |

##### `ExtensionFileLoader.create_module` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |             % | Samples | Callee                      | Location                        |
| -----: | ----: | ------------: | ------: | --------------------------- | ------------------------------- |
|    new |    +9 | 0.0% → 100.0% |   0 → 9 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |            % | Samples | Callee                | Location    |
| ------: | ----: | -----------: | ------: | --------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `(garbage collector)` | `<unknown>` |

##### `module_from_spec` (`<frozen importlib._bootstrap>`)

| Change | Delta |             % | Samples | Callee                              | Location                                 |
| -----: | ----: | ------------: | ------: | ----------------------------------- | ---------------------------------------- |
|    new |    +9 | 0.0% → 100.0% |   0 → 9 | `ExtensionFileLoader.create_module` | `<frozen importlib._bootstrap_external>` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>`)

|  Change | Delta |      % | Samples | Callee                      | Location                        |
| ------: | ----: | -----: | ------: | --------------------------- | ------------------------------- |
| +300.0% |    +6 | 100.0% |   2 → 8 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `FileFinder.find_spec` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |             % | Samples | Callee         | Location                                 |
| -----: | ----: | ------------: | ------: | -------------- | ---------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_path_isfile` | `<frozen importlib._bootstrap_external>` |

##### `PathFinder._get_spec` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |             % | Samples | Callee                 | Location                                 |
| -----: | ----: | ------------: | ------: | ---------------------- | ---------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `FileFinder.find_spec` | `<frozen importlib._bootstrap_external>` |

##### `PathFinder.find_spec` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |             % | Samples | Callee                 | Location                                 |
| -----: | ----: | ------------: | ------: | ---------------------- | ---------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PathFinder._get_spec` | `<frozen importlib._bootstrap_external>` |

##### `_BlockingOnManager.__enter__` (`<frozen importlib._bootstrap>`)

| Change | Delta |             % | Samples | Callee                            | Location                        |
| -----: | ----: | ------------: | ------: | --------------------------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_WeakValueDictionary.setdefault` | `<frozen importlib._bootstrap>` |

##### `_HierarchicalLockManager.__enter__` (`<frozen importlib._bootstrap>`)

| Change | Delta |             % | Samples | Callee                | Location                        |
| -----: | ----: | ------------: | ------: | --------------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_ModuleLock.acquire` | `<frozen importlib._bootstrap>` |

##### `_ModuleLock.acquire` (`<frozen importlib._bootstrap>`)

| Change | Delta |             % | Samples | Callee                         | Location                        |
| -----: | ----: | ------------: | ------: | ------------------------------ | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_BlockingOnManager.__enter__` | `<frozen importlib._bootstrap>` |

##### `_WeakValueDictionary.__init__.<locals>.KeyedRef.__new__` (`<frozen importlib._bootstrap>`)

| Change | Delta |             % | Samples | Callee                | Location    |
| -----: | ----: | ------------: | ------: | --------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `(garbage collector)` | `<unknown>` |

##### `_WeakValueDictionary.setdefault` (`<frozen importlib._bootstrap>`)

| Change | Delta |             % | Samples | Callee                                                    | Location                        |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_WeakValueDictionary.__init__.<locals>.KeyedRef.__new__` | `<frozen importlib._bootstrap>` |

##### `_format_str_once` (`__init__.py`)

| Change | Delta |             % |   Samples | Callee                   | Location      |
| -----: | ----: | ------------: | --------: | ------------------------ | ------------- |
| -25.2% |  -223 | 52.4% → 51.0% | 885 → 662 | `lib2to3_parse`          | `parsing.py`  |
| -44.2% |   -84 |  11.2% → 8.2% | 190 → 106 | `detect_target_versions` | `__init__.py` |
| -13.7% |   -62 | 26.7% → 29.9% | 451 → 389 | `Visitor.visit`          | `nodes.py`    |
| -28.0% |   -26 |   5.5% → 5.2% |   93 → 67 | `transform_line`         | `linegen.py`  |
| +81.3% |   +13 |   0.9% → 2.2% |   16 → 29 | `normalize_fmt_off`      | `comments.py` |

##### `assert_stable` (`__init__.py`)

| Change | Delta |             % |   Samples | Callee             | Location      |
| -----: | ----: | ------------: | --------: | ------------------ | ------------- |
| -36.7% |  -305 | 99.2% → 99.1% | 832 → 527 | `_format_str_once` | `__init__.py` |

##### `format_file_contents` (`__init__.py`)

| Change | Delta |             % |   Samples | Callee                            | Location      |
| -----: | ----: | ------------: | --------: | --------------------------------- | ------------- |
| -18.7% |  -173 | 51.7% → 49.0% | 925 → 752 | `check_stability_and_equivalence` | `__init__.py` |
|  -9.2% |   -79 | 48.3% → 51.0% | 863 → 784 | `format_str`                      | `__init__.py` |

##### `format_file_in_place` (`__init__.py`)

| Change | Delta |              % |       Samples | Callee                 | Location      |
| -----: | ----: | -------------: | ------------: | ---------------------- | ------------- |
| -14.1% |  -252 | 100.0% → 99.8% | 1,788 → 1,536 | `format_file_contents` | `__init__.py` |

##### `reformat_one` (`__init__.py`)

| Change | Delta |              % |       Samples | Callee                 | Location      |
| -----: | ----: | -------------: | ------------: | ---------------------- | ------------- |
| -13.9% |  -249 | 100.0% → 99.7% | 1,788 → 1,539 | `format_file_in_place` | `__init__.py` |
|    new |    +3 |    0.0% → 0.2% |         0 → 3 | `Cache.write`          | `cache.py`    |
|    new |    +1 |    0.0% → 0.1% |         0 → 1 | `Cache.read`           | `cache.py`    |

##### `Context.invoke` (`core.py`)

| Change | Delta |      % |       Samples | Callee                           | Location        |
| -----: | ----: | -----: | ------------: | -------------------------------- | --------------- |
| -13.6% |  -244 | 100.0% | 1,788 → 1,544 | `pass_context.<locals>.new_func` | `decorators.py` |

##### `main` (`__init__.py`)

| Change | Delta |              % |       Samples | Callee         | Location      |
| -----: | ----: | -------------: | ------------: | -------------- | ------------- |
| -13.7% |  -245 | 100.0% → 99.9% | 1,788 → 1,543 | `reformat_one` | `__init__.py` |
|    new |    +1 |    0.0% → 0.1% |         0 → 1 | `get_sources`  | `__init__.py` |

##### `pass_context.<locals>.new_func` (`decorators.py`)

| Change | Delta |      % |       Samples | Callee | Location      |
| -----: | ----: | -----: | ------------: | ------ | ------------- |
| -13.6% |  -244 | 100.0% | 1,788 → 1,544 | `main` | `__init__.py` |

##### `<module>` (`__main__.py`)

| Change | Delta |      % |       Samples | Callee         | Location      |
| -----: | ----: | -----: | ------------: | -------------- | ------------- |
| -13.6% |  -243 | 100.0% | 1,788 → 1,545 | `patched_main` | `__init__.py` |

##### `Command.__call__` (`core.py`)

| Change | Delta |      % |       Samples | Callee         | Location  |
| -----: | ----: | -----: | ------------: | -------------- | --------- |
| -13.6% |  -243 | 100.0% | 1,788 → 1,545 | `Command.main` | `core.py` |

##### `Command.invoke` (`core.py`)

| Change | Delta |              % |       Samples | Callee           | Location  |
| -----: | ----: | -------------: | ------------: | ---------------- | --------- |
| -13.6% |  -244 | 100.0% → 99.9% | 1,788 → 1,544 | `Context.invoke` | `core.py` |

##### `Command.main` (`core.py`)

| Change | Delta |      % |       Samples | Callee           | Location  |
| -----: | ----: | -----: | ------------: | ---------------- | --------- |
| -13.6% |  -243 | 100.0% | 1,788 → 1,545 | `Command.invoke` | `core.py` |

##### `_run_module_code` (`<frozen runpy>`)

| Change | Delta |      % |       Samples | Callee      | Location         |
| -----: | ----: | -----: | ------------: | ----------- | ---------------- |
| -13.6% |  -243 | 100.0% | 1,788 → 1,545 | `_run_code` | `<frozen runpy>` |

##### `patched_main` (`__init__.py`)

| Change | Delta |      % |       Samples | Callee             | Location  |
| -----: | ----: | -----: | ------------: | ------------------ | --------- |
| -13.6% |  -243 | 100.0% | 1,788 → 1,545 | `Command.__call__` | `core.py` |

##### `Parser._addtoken` (`parse.py`)

| Change | Delta |             % |   Samples | Callee                | Location    |
| -----: | ----: | ------------: | --------: | --------------------- | ----------- |
| -40.8% |  -176 | 56.9% → 49.0% | 431 → 255 | `(garbage collector)` | `<unknown>` |
| +26.9% |   +14 |  6.9% → 12.7% |   52 → 66 | `Parser.pop`          | `parse.py`  |
| -50.0% |    -4 |   1.1% → 0.8% |     8 → 4 | `Parser.push`         | `parse.py`  |
|  -9.7% |    -3 |   4.1% → 5.4% |   31 → 28 | `Parser.shift`        | `parse.py`  |

##### `Parser.addtoken` (`parse.py`)

| Change | Delta |             % |   Samples | Callee             | Location      |
| -----: | ----: | ------------: | --------: | ------------------ | ------------- |
| -31.8% |  -238 | 96.6% → 95.0% | 748 → 510 | `Parser._addtoken` | `parse.py`    |
| -40.0% |    -2 |          0.6% |     5 → 3 | `Parser.classify`  | `parse.py`    |
| +20.0% |    +2 |   1.3% → 2.2% |   10 → 12 | `generate_tokens`  | `tokenize.py` |

##### `Driver.parse_string` (`driver.py`)

| Change | Delta |      % |   Samples | Callee                | Location    |
| -----: | ----: | -----: | --------: | --------------------- | ----------- |
| -25.2% |  -223 | 100.0% | 885 → 662 | `Driver.parse_tokens` | `driver.py` |

##### `Driver.parse_tokens` (`driver.py`)

| Change | Delta |             % |   Samples | Callee                             | Location      |
| -----: | ----: | ------------: | --------: | ---------------------------------- | ------------- |
| -30.6% |  -237 | 87.5% → 81.1% | 774 → 537 | `Parser.addtoken`                  | `parse.py`    |
| -16.1% |    -9 |   6.3% → 7.1% |   56 → 47 | `TokenProxy.__next__`              | `driver.py`   |
|    new |    +2 |   0.0% → 0.3% |     0 → 2 | `Driver._partially_consume_prefix` | `driver.py`   |
|  -8.3% |    -1 |   1.4% → 1.7% |   12 → 11 | `(garbage collector)`              | `<unknown>`   |
| +50.0% |    +1 |   0.2% → 0.5% |     2 → 3 | `Logger.debug`                     | `__init__.py` |

##### `lib2to3_parse` (`parsing.py`)

| Change | Delta |      % |   Samples | Callee                | Location    |
| -----: | ----: | -----: | --------: | --------------------- | ----------- |
| -25.2% |  -223 | 100.0% | 885 → 662 | `Driver.parse_string` | `driver.py` |

##### `_run_code` (`<frozen runpy>`)

| Change | Delta |             % |       Samples | Callee       | Location         |
| -----: | ----: | ------------: | ------------: | ------------ | ---------------- |
| -13.6% |  -243 | 99.1% → 97.2% | 1,788 → 1,545 | `<module>`   | `__main__.py`    |
| -11.9% |  -215 |        100.0% | 1,804 → 1,589 | `run_module` | `<frozen runpy>` |

##### `check_stability_and_equivalence` (`__init__.py`)

|  Change | Delta |             % |   Samples | Callee              | Location      |
| ------: | ----: | ------------: | --------: | ------------------- | ------------- |
|  -36.6% |  -307 | 90.7% → 70.7% | 839 → 532 | `assert_stable`     | `__init__.py` |
| +145.6% |  +115 |  8.5% → 25.8% |  79 → 194 | `assert_equivalent` | `__init__.py` |

##### `get_features_used` (`__init__.py`)

|  Change | Delta |           % | Samples | Callee            | Location    |
| ------: | ----: | ----------: | ------: | ----------------- | ----------- |
| removed |    -9 | 4.7% → 0.0% |   9 → 0 | `Node.pre_order`  | `pytree.py` |
| removed |    -4 | 2.1% → 0.0% |   4 → 0 | `is_number_token` | `nodes.py`  |

##### `_run_module_as_main` (`<frozen runpy>`)

| Change | Delta |      % |       Samples | Callee      | Location         |
| -----: | ----: | -----: | ------------: | ----------- | ---------------- |
| -11.9% |  -215 | 100.0% | 1,804 → 1,589 | `_run_code` | `<frozen runpy>` |

##### `run_module` (`<frozen runpy>`)

|  Change | Delta |             % |       Samples | Callee                | Location         |
| ------: | ----: | ------------: | ------------: | --------------------- | ---------------- |
|  -13.6% |  -243 | 99.1% → 97.2% | 1,788 → 1,545 | `_run_module_code`    | `<frozen runpy>` |
| +175.0% |   +28 |   0.9% → 2.8% |       16 → 44 | `_get_module_details` | `<frozen runpy>` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

Common call stack: `run_module` (`<frozen runpy>`) ← `_run_code` ← `_run_module_as_main`

|   Change | Delta |           % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| -------: | ----: | ----------: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +1540.0% |   +77 | 0.3% → 5.2% |  5 → 82 | `_stringify_ast` (`parsing.py`) ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `assert_equivalent` (`__init__.py`) ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|      new |   +60 | 0.0% → 3.8% |  0 → 60 | `(garbage collector)` ← `generate_comments` (`comments.py`) ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_simple_stmt` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| +2600.0% |   +26 | 0.1% → 1.7% |  1 → 27 | `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_power` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_simple_stmt` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|   +80.8% |   +21 | 1.4% → 3.0% | 26 → 47 | `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  +158.3% |   +19 | 0.7% → 2.0% | 12 → 31 | `Parser.pop` (`parse.py`) ← `Parser._addtoken` ← `Parser.addtoken` ← `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  +158.3% |   +19 | 0.7% → 2.0% | 12 → 31 | `assert_equivalent` (`__init__.py`) ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  +271.4% |   +19 | 0.4% → 1.6% |  7 → 26 | `check_stability_and_equivalence` (`__init__.py`) ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|      new |   +15 | 0.0% → 0.9% |  0 → 15 | `is_fstring` (`nodes.py`) ← `is_multiline_string` ← `normalize_invisible_parens` (`linegen.py`) ← `LineGenerator.visit_stmt` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_simple_stmt` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|      new |   +13 | 0.0% → 0.8% |  0 → 13 | `BracketTracker.mark` (`brackets.py`) ← `Line.append` (`lines.py`) ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_power` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_simple_stmt` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code` |
|      new |   +11 | 0.0% → 0.7% |  0 → 11 | `(garbage collector)` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_power` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_power` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_simple_stmt` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|      new |   +11 | 0.0% → 0.7% |  0 → 11 | `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|      new |   +11 | 0.0% → 0.7% |  0 → 11 | `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_simple_stmt` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|      new |   +11 | 0.0% → 0.7% |  0 → 11 | `hug_power_op` (`trans.py`) ← `_hugging_power_ops_line_to_string` (`linegen.py`) ← `transform_line` ← `_format_str_once` (`__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|   +83.3% |   +10 | 0.7% → 1.4% | 12 → 22 | `convert_one_fmt_off_pair` (`comments.py`) ← `normalize_fmt_off` ← `_format_str_once` (`__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|      new |    +9 | 0.0% → 0.6% |   0 → 9 | `Base.changed` (`pytree.py`) ← `Base.changed` ← `Base.changed` ← `Leaf.prefix` ← `Node.prefix` ← `wrap_in_parentheses` (`nodes.py`) ← `normalize_invisible_parens` (`linegen.py`) ← `LineGenerator.visit_stmt` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|      new |    +9 | 0.0% → 0.6% |   0 → 9 | `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `ExtensionFileLoader.create_module` (`<frozen importlib._bootstrap_external>`) ← `module_from_spec` (`<frozen importlib._bootstrap>`) ← `_load_unlocked` ← `_find_and_load_unlocked` ← `_find_and_load` ← `<module>` (`hashlib.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `_LoaderBasics.exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `<module>` (`cache.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `_LoaderBasics.exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `<module>` (`__init__.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `_LoaderBasics.exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `_get_module_details` (`<frozen runpy>`) ← `_get_module_details`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|      new |    +9 | 0.0% → 0.6% |   0 → 9 | `sub_twice` (`strings.py`) ← `normalize_string_quotes` ← `LineGenerator.visit_STRING` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_power` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|      new |    +8 | 0.0% → 0.5% |   0 → 8 | `(garbage collector)` ← `generate_comments` (`comments.py`) ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_simple_stmt` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|      new |    +8 | 0.0% → 0.5% |   0 → 8 | `Node.update_sibling_maps` (`pytree.py`) ← `Base.prev_sibling` ← `whitespace` (`nodes.py`) ← `Line.append` (`lines.py`) ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_simple_stmt` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  +100.0% |    +8 | 0.4% → 1.0% |  8 → 16 | `Parser.shift` (`parse.py`) ← `Parser._addtoken` ← `Parser.addtoken` ← `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |

### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

Common call stack: `run_module` (`<frozen runpy>`) ← `_run_code` ← `_run_module_as_main`

|  Change | Delta |             % |   Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------: | ----: | ------------: | --------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -42.6% |  -180 | 23.4% → 15.3% | 423 → 243 | `(garbage collector)` ← `Parser._addtoken` (`parse.py`) ← `Parser.addtoken` ← `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  -54.7% |   -75 |   7.6% → 3.9% |  137 → 62 | `get_features_used` (`__init__.py`) ← `detect_target_versions` ← `_format_str_once` ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| removed |   -50 |   2.8% → 0.0% |    50 → 0 | `(garbage collector)` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_simple_stmt` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  -45.7% |   -37 |   4.5% → 2.8% |   81 → 44 | `Parser._addtoken` (`parse.py`) ← `Parser.addtoken` ← `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  -22.1% |   -32 |   8.0% → 7.1% | 145 → 113 | `Parser._addtoken` (`parse.py`) ← `Parser.addtoken` ← `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  -86.2% |   -25 |   1.6% → 0.3% |    29 → 4 | `(garbage collector)` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_power` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_simple_stmt` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                         |
| removed |   -16 |   0.9% → 0.0% |    16 → 0 | `whitespace` (`nodes.py`) ← `Line.append` (`lines.py`) ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_power` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| removed |   -13 |   0.7% → 0.0% |    13 → 0 | `Leaf.prefix` (`pytree.py`) ← `normalize_trailing_prefix` (`comments.py`) ← `generate_comments` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_power` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_simple_stmt` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                      |
|  -86.7% |   -13 |   0.8% → 0.1% |    15 → 2 | `convert` (`pytree.py`) ← `Parser.pop` (`parse.py`) ← `Parser._addtoken` ← `Parser.addtoken` ← `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  -92.3% |   -12 |   0.7% → 0.1% |    13 → 1 | `BracketTracker.mark` (`brackets.py`) ← `Line.append` (`lines.py`) ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_simple_stmt` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| removed |   -12 |   0.7% → 0.0% |    12 → 0 | `Line.append` (`lines.py`) ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_power` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_simple_stmt` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| removed |   -10 |   0.6% → 0.0% |    10 → 0 | `Line.is_decorator` (`lines.py`) ← `EmptyLineTracker.maybe_empty_lines` ← `_format_str_once` (`__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| removed |   -10 |   0.6% → 0.0% |    10 → 0 | `_FuncBuilder.add_fns_to_class` (`dataclasses.py`) ← `_process_class` ← `dataclass.<locals>.wrap` ← `dataclass` ← `<module>` (`lines.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `_LoaderBasics.exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `<module>` (`linegen.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `_LoaderBasics.exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `<module>` (`__init__.py`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>`) ← `_LoaderBasics.exec_module` (`<frozen importlib._bootstrap_external>`) ← `_load_unlocked` (`<frozen importlib._bootstrap>`) ← `_find_and_load_unlocked` ← `_find_and_load` ← `_get_module_details` (`<frozen runpy>`) ← `_get_module_details`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| removed |   -10 |   0.6% → 0.0% |    10 → 0 | `is_parent_function_or_class` (`nodes.py`) ← `is_stub_suite` ← `LineGenerator.visit_simple_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  -90.0% |    -9 |   0.6% → 0.1% |    10 → 1 | `Line.__str__` (`lines.py`) ← `line_to_string` ← `transform_line` (`linegen.py`) ← `_format_str_once` (`__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  -50.0% |    -9 |   1.0% → 0.6% |    18 → 9 | `generate_tokens` (`tokenize.py`) ← `TokenProxy.__next__` (`driver.py`) ← `Driver.parse_tokens` ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| removed |    -8 |   0.4% → 0.0% |     8 → 0 | `(garbage collector)` ← `Base.__new__` (`pytree.py`) ← `Leaf.clone` ← `hug_power_op` (`trans.py`) ← `run_transformer` (`linegen.py`) ← `transform_line` ← `_format_str_once` (`__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| removed |    -8 |   0.4% → 0.0% |     8 → 0 | `Base.prev_sibling` (`pytree.py`) ← `whitespace` (`nodes.py`) ← `Line.append` (`lines.py`) ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_power` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_power` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_simple_stmt` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                     |
| removed |    -8 |   0.4% → 0.0% |     8 → 0 | `BracketTracker.get_open_lsqb` (`brackets.py`) ← `Line.is_complex_subscript` (`lines.py`) ← `Line.append` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_power` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_simple_stmt` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code`                                                                                                                                                                                                                                                                                                           |
| removed |    -8 |   0.4% → 0.0% |     8 → 0 | `BracketTracker.mark` (`brackets.py`) ← `Line.append` (`lines.py`) ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_factor` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_power` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_power` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `format_str` ← `format_file_contents` ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code` |
