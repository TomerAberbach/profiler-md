# Sampling profile diff

Collected 972 → 1,136 samples (+164 samples, +16.9%).

| Category          | Change | Delta |             % |   Samples |
| ----------------- | -----: | ----: | ------------: | --------: |
| Ours              |  +9.0% |   +57 | 65.1% → 60.7% | 633 → 690 |
| Garbage collector | +32.5% |  +106 | 33.5% → 38.0% | 326 → 432 |
| Standard library  |  +7.7% |    +1 |   1.3% → 1.2% |   13 → 14 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
└── 972 → 1,136 samples (100.0%) _run_module_as_main at <frozen runpy>
    └── 972 → 1,136 samples (100.0%) _run_code
        ├── … 945 → 1,107 samples (97.2% → 97.4%) format_file_contents at __init__.py
        │   ├── 487 → 576 samples (50.1% → 50.7%, self 0.5% → 0.4%) check_stability_and_equivalence
        │   │   ├── 412 → 506 samples (42.4% → 44.5%) assert_stable
        │   │   │   └── 409 → 504 samples (42.1% → 44.4%) _format_str_once
        │   │   │       ├── … 305 → 385 samples (31.4% → 33.9%, self 1.3% → 1.2%) Driver.parse_tokens at driver.py
        │   │   │       │   ├── 274 → 363 samples (28.2% → 32.0%, self 0.6% → 0.7%) Parser.addtoken at parse.py
        │   │   │       │   │   ├── 262 → 352 samples (27.0% → 31.0%, self 5.0% → 4.6%) Parser._addtoken
        │   │   │       │   │   │   ├── 198 → 276 samples (20.4% → 24.3%, self 33.5% → 38.0% globally) (garbage collector)
        │   │   │       │   │   │   ├── 7 → 10 samples (0.7% → 0.9%, self 0.5% → 0.3%) Parser.pop
        │   │   │       │   │   │   │   └── 2 → 7 samples (0.2% → 0.6%) convert at pytree.py
        │   │   │       │   │   │   └── 8 → 14 samples (0.8% → 1.2%) 2 more callees, led by (0.7% → 1.1%) Parser.shift
        │   │   │       │   │   └── 4 → 3 samples (0.4% → 0.3%) generate_tokens at tokenize.py
        │   │   │       │   └── 18 → 8 samples (1.9% → 0.7%) 3 more callees, led by (1.7% → 0.6%) TokenProxy.__next__
        │   │   │       ├── 14 → 18 samples (1.4% → 1.6%) transform_line at linegen.py
        │   │   │       │   ├── … 0 → 7 samples (0.0% → 0.6%) Leaf.prefix at pytree.py
        │   │   │       │   └── 3 samples (0.3%) run_transformer
        │   │   │       ├── 0 → 8 samples (0.0% → 0.7%, self 0.4% → 0.9% globally) EmptyLineTracker.maybe_empty_lines at lines.py
        │   │   │       └── 88 → 92 samples (9.1% → 8.1%) 5 more callees, led by (4.7% → 4.8%) Visitor.visit at nodes.py
        │   │   └── 70 → 65 samples (7.2% → 5.7%, self 0.6% → 0.4%) assert_equivalent
        │   │       ├── … 38 → 47 samples (3.9% → 4.1%) parse at ast.py
        │   │       └── 24 → 8 samples (2.5% → 0.7%, self 1.9% → 0.6%) _stringify_ast at parsing.py
        │   │           └── 6 → 1 sample (0.6% → 0.1%) _stringify_ast_with_new_parent
        │   └── 458 → 531 samples (47.1% → 46.7%, self 0.5%) format_str
        │       └── 453 → 525 samples (46.6% → 46.2%, self 0.6% → 0.4%) _format_str_once
        │           ├── … 199 → 246 samples (20.5% → 21.7%, self 2.7% → 3.3%, self 4.0% → 4.6% globally) Driver.parse_tokens at driver.py
        │           │   ├── 153 → 183 samples (15.7% → 16.1%, self 0.9% → 0.8%, self 1.5% globally) Parser.addtoken at parse.py
        │           │   │   ├── 138 → 164 samples (14.2% → 14.4%, self 10.2% → 9.3%, self 15.7% → 14.3% globally) Parser._addtoken
        │           │   │   │   ├── 11 → 30 samples (1.1% → 2.6%, self 0.6% → 2.0%, self 1.1% → 2.3% globally) Parser.pop
        │           │   │   │   │   └── 5 → 6 samples (0.5%, self 0.3% → 1.1% globally) convert at pytree.py
        │           │   │   │   └── 28 samples (2.9% → 2.5%) 3 more callees, led by (1.5% → 1.3%) Parser.shift
        │           │   │   └── 6 → 7 samples (0.6%, self 2.9% → 2.4% globally) generate_tokens at tokenize.py
        │           │   └── 20 → 25 samples (2.1% → 2.2%) 6 more callees, led by (1.3% → 1.4%) TokenProxy.__next__
        │           ├── 88 → 84 samples (9.1% → 7.4%, self 1.9% → 1.5%, self 2.5% → 2.6% globally) Visitor.visit at nodes.py
        │           │   ├── … 0 → 2 samples (0.0% → 0.2%, self 2.2% → 1.1% globally) Line.append at lines.py
        │           │   └── 70 → 63 samples (7.2% → 5.5%) 9 more callees, led by (3.2% → 2.2%) LineGenerator.visit_default at linegen.py
        │           ├── 3 → 7 samples (0.3% → 0.6%, self 0.1% → 0.5%) LinesBlock.all_lines at lines.py
        │           └── 156 → 184 samples (16.0% → 16.2%) 5 more callees, led by (7.8% → 8.7%) transform_line at linegen.py
        └── 27 → 25 samples (2.8% → 2.2%) run_module …
```

## Hottest functions

### Self samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |   Samples | Function                             | Location         |
| ------: | ----: | ------------: | --------: | ------------------------------------ | ---------------- |
|  +32.5% |  +106 | 33.5% → 38.0% | 326 → 432 | `(garbage collector)`                | `<unknown>`      |
| +136.4% |   +15 |   1.1% → 2.3% |   11 → 26 | `Parser.pop`                         | `parse.py`       |
|  +33.3% |   +13 |   4.0% → 4.6% |   39 → 52 | `Driver.parse_tokens`                | `driver.py`      |
|   +6.5% |   +10 | 15.7% → 14.3% | 153 → 163 | `Parser._addtoken`                   | `parse.py`       |
| +300.0% |    +9 |   0.3% → 1.1% |    3 → 12 | `convert`                            | `pytree.py`      |
|  +23.7% |    +9 |   3.9% → 4.1% |   38 → 47 | `parse`                              | `ast.py`         |
|     new |    +8 |   0.0% → 0.7% |     0 → 8 | `Leaf.prefix`                        | `pytree.py`      |
| +150.0% |    +6 |   0.4% → 0.9% |    4 → 10 | `EmptyLineTracker.maybe_empty_lines` | `lines.py`       |
| +125.0% |    +5 |   0.4% → 0.8% |     4 → 9 | `LinesBlock.all_lines`               | `lines.py`       |
|  +20.8% |    +5 |   2.5% → 2.6% |   24 → 29 | `Visitor.visit`                      | `nodes.py`       |
| +133.3% |    +4 |   0.3% → 0.6% |     3 → 7 | `whitespace`                         | `nodes.py`       |
|     new |    +3 |   0.0% → 0.3% |     0 → 3 | `Leaf.clone`                         | `pytree.py`      |
|  +50.0% |    +3 |   0.6% → 0.8% |     6 → 9 | `Parser.push`                        | `parse.py`       |
|  +75.0% |    +3 |   0.4% → 0.6% |     4 → 7 | `_FuncBuilder.add_fns_to_class`      | `dataclasses.py` |
|  +13.3% |    +2 |          1.5% |   15 → 17 | `Parser.addtoken`                    | `parse.py`       |
|     new |    +2 |   0.0% → 0.2% |     0 → 2 | `format_file_in_place`               | `__init__.py`    |
|     new |    +2 |   0.0% → 0.2% |     0 → 2 | `is_name_token`                      | `nodes.py`       |
|     new |    +1 |   0.0% → 0.1% |     0 → 1 | `<module>`                           | `tags.py`        |
|     new |    +1 |   0.0% → 0.1% |     0 → 1 | `Base.__new__`                       | `pytree.py`      |
|  +20.0% |    +1 |          0.5% |     5 → 6 | `BracketTracker.mark`                | `brackets.py`    |

##### Ours

|  Change | Delta |             % |   Samples | Function                             | Location         |
| ------: | ----: | ------------: | --------: | ------------------------------------ | ---------------- |
| +136.4% |   +15 |   1.1% → 2.3% |   11 → 26 | `Parser.pop`                         | `parse.py`       |
|  +33.3% |   +13 |   4.0% → 4.6% |   39 → 52 | `Driver.parse_tokens`                | `driver.py`      |
|   +6.5% |   +10 | 15.7% → 14.3% | 153 → 163 | `Parser._addtoken`                   | `parse.py`       |
| +300.0% |    +9 |   0.3% → 1.1% |    3 → 12 | `convert`                            | `pytree.py`      |
|  +23.7% |    +9 |   3.9% → 4.1% |   38 → 47 | `parse`                              | `ast.py`         |
|     new |    +8 |   0.0% → 0.7% |     0 → 8 | `Leaf.prefix`                        | `pytree.py`      |
| +150.0% |    +6 |   0.4% → 0.9% |    4 → 10 | `EmptyLineTracker.maybe_empty_lines` | `lines.py`       |
| +125.0% |    +5 |   0.4% → 0.8% |     4 → 9 | `LinesBlock.all_lines`               | `lines.py`       |
|  +20.8% |    +5 |   2.5% → 2.6% |   24 → 29 | `Visitor.visit`                      | `nodes.py`       |
| +133.3% |    +4 |   0.3% → 0.6% |     3 → 7 | `whitespace`                         | `nodes.py`       |
|     new |    +3 |   0.0% → 0.3% |     0 → 3 | `Leaf.clone`                         | `pytree.py`      |
|  +50.0% |    +3 |   0.6% → 0.8% |     6 → 9 | `Parser.push`                        | `parse.py`       |
|  +75.0% |    +3 |   0.4% → 0.6% |     4 → 7 | `_FuncBuilder.add_fns_to_class`      | `dataclasses.py` |
|  +13.3% |    +2 |          1.5% |   15 → 17 | `Parser.addtoken`                    | `parse.py`       |
|     new |    +2 |   0.0% → 0.2% |     0 → 2 | `format_file_in_place`               | `__init__.py`    |
|     new |    +2 |   0.0% → 0.2% |     0 → 2 | `is_name_token`                      | `nodes.py`       |
|     new |    +1 |   0.0% → 0.1% |     0 → 1 | `<module>`                           | `tags.py`        |
|     new |    +1 |   0.0% → 0.1% |     0 → 1 | `Base.__new__`                       | `pytree.py`      |
|  +20.0% |    +1 |          0.5% |     5 → 6 | `BracketTracker.mark`                | `brackets.py`    |
|     new |    +1 |   0.0% → 0.1% |     0 → 1 | `Cache.hash_digest`                  | `cache.py`       |

##### Garbage collector

| Change | Delta |             % |   Samples | Function              | Location    |
| -----: | ----: | ------------: | --------: | --------------------- | ----------- |
| +32.5% |  +106 | 33.5% → 38.0% | 326 → 432 | `(garbage collector)` | `<unknown>` |

##### Standard library

|  Change | Delta |           % | Samples | Function                            | Location                                 |
| ------: | ----: | ----------: | ------: | ----------------------------------- | ---------------------------------------- |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `BufferedIncrementalDecoder.decode` | `<frozen codecs>`                        |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `FileFinder.find_spec`              | `<frozen importlib._bootstrap_external>` |
| +100.0% |    +1 | 0.1% → 0.2% |   1 → 2 | `FileLoader.get_data`               | `<frozen importlib._bootstrap_external>` |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % | Samples | Function                                                | Location                                 |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------- | ---------------------------------------- |
|  -61.1% |   -11 | 1.9% → 0.6% |  18 → 7 | `_stringify_ast`                                        | `parsing.py`                             |
|  -38.1% |    -8 | 2.2% → 1.1% | 21 → 13 | `Line.append`                                           | `lines.py`                               |
|  -46.2% |    -6 | 1.3% → 0.6% |  13 → 7 | `normalize_invisible_parens`                            | `linegen.py`                             |
|  -83.3% |    -5 | 0.6% → 0.1% |   6 → 1 | `_stringify_ast_with_new_parent`                        | `parsing.py`                             |
|  -71.4% |    -5 | 0.7% → 0.2% |   7 → 2 | `line_to_string`                                        | `lines.py`                               |
|  -57.1% |    -4 | 0.7% → 0.3% |   7 → 3 | `LineGenerator.visit_power`                             | `linegen.py`                             |
|  -37.5% |    -3 | 0.8% → 0.4% |   8 → 5 | `_format_str_once`                                      | `__init__.py`                            |
|  -37.5% |    -3 | 0.8% → 0.4% |   8 → 5 | `wrap_in_parentheses`                                   | `nodes.py`                               |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `Line.comments_after`                                   | `lines.py`                               |
|  -66.7% |    -2 | 0.3% → 0.1% |   3 → 1 | `Line.contains_implicit_multiline_string_with_comments` | `lines.py`                               |
|  -28.6% |    -2 | 0.7% → 0.4% |   7 → 5 | `transform_line`                                        | `linegen.py`                             |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<module>`                                              | `__init__.py`                            |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<module>`                                              | `brackets.py`                            |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<module>`                                              | `nodes.py`                               |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `Base.changed`                                          | `pytree.py`                              |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `BracketTracker.maybe_decrement_after_lambda_arguments` | `brackets.py`                            |
|  -33.3% |    -1 | 0.3% → 0.2% |   3 → 2 | `Line.__str__`                                          | `lines.py`                               |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `Line.is_complex_subscript`                             | `lines.py`                               |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `Line.is_def`                                           | `lines.py`                               |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `PathFinder._path_importer_cache`                       | `<frozen importlib._bootstrap_external>` |

##### Ours

|  Change | Delta |           % | Samples | Function                                                | Location      |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------- | ------------- |
|  -61.1% |   -11 | 1.9% → 0.6% |  18 → 7 | `_stringify_ast`                                        | `parsing.py`  |
|  -38.1% |    -8 | 2.2% → 1.1% | 21 → 13 | `Line.append`                                           | `lines.py`    |
|  -46.2% |    -6 | 1.3% → 0.6% |  13 → 7 | `normalize_invisible_parens`                            | `linegen.py`  |
|  -83.3% |    -5 | 0.6% → 0.1% |   6 → 1 | `_stringify_ast_with_new_parent`                        | `parsing.py`  |
|  -71.4% |    -5 | 0.7% → 0.2% |   7 → 2 | `line_to_string`                                        | `lines.py`    |
|  -57.1% |    -4 | 0.7% → 0.3% |   7 → 3 | `LineGenerator.visit_power`                             | `linegen.py`  |
|  -37.5% |    -3 | 0.8% → 0.4% |   8 → 5 | `_format_str_once`                                      | `__init__.py` |
|  -37.5% |    -3 | 0.8% → 0.4% |   8 → 5 | `wrap_in_parentheses`                                   | `nodes.py`    |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `Line.comments_after`                                   | `lines.py`    |
|  -66.7% |    -2 | 0.3% → 0.1% |   3 → 1 | `Line.contains_implicit_multiline_string_with_comments` | `lines.py`    |
|  -28.6% |    -2 | 0.7% → 0.4% |   7 → 5 | `transform_line`                                        | `linegen.py`  |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<module>`                                              | `__init__.py` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<module>`                                              | `brackets.py` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<module>`                                              | `nodes.py`    |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `Base.changed`                                          | `pytree.py`   |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `BracketTracker.maybe_decrement_after_lambda_arguments` | `brackets.py` |
|  -33.3% |    -1 | 0.3% → 0.2% |   3 → 2 | `Line.__str__`                                          | `lines.py`    |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `Line.is_complex_subscript`                             | `lines.py`    |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `Line.is_def`                                           | `lines.py`    |
|  -50.0% |    -1 | 0.2% → 0.1% |   2 → 1 | `TokenProxy.__next__`                                   | `driver.py`   |

##### Standard library

|  Change | Delta |           % | Samples | Function                          | Location                                 |
| ------: | ----: | ----------: | ------: | --------------------------------- | ---------------------------------------- |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `PathFinder._path_importer_cache` | `<frozen importlib._bootstrap_external>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `PathFinder.find_spec`            | `<frozen importlib._bootstrap_external>` |

#### Lines

Lines with the largest change in contribution to each function's self samples.

##### `Parser.pop` (`parse.py`)

|  Change | Delta |             % | Samples | Location             |
| ------: | ----: | ------------: | ------: | -------------------- |
| +100.0% |    +5 | 45.5% → 38.5% |  5 → 10 | `parse.py:404 → 392` |
|     new |    +3 |  0.0% → 11.5% |   0 → 3 | `parse.py:393`       |
| +150.0% |    +3 | 18.2% → 19.2% |   2 → 5 | `parse.py:406 → 394` |
| +150.0% |    +3 | 18.2% → 19.2% |   2 → 5 | `parse.py:408 → 396` |
|     new |    +1 |   0.0% → 3.8% |   0 → 1 | `parse.py:386`       |

##### `Driver.parse_tokens` (`driver.py`)

|  Change | Delta |             % | Samples | Location        |
| ------: | ----: | ------------: | ------: | --------------- |
|  +63.6% |   +14 | 56.4% → 69.2% | 22 → 36 | `driver.py:162` |
|  +44.4% |    +4 | 23.1% → 25.0% |  9 → 13 | `driver.py:128` |
| removed |    -1 |   2.6% → 0.0% |   1 → 0 | `driver.py:130` |
| removed |    -1 |   2.6% → 0.0% |   1 → 0 | `driver.py:140` |
| removed |    -1 |   2.6% → 0.0% |   1 → 0 | `driver.py:151` |

##### `Parser._addtoken` (`parse.py`)

|  Change | Delta |             % | Samples | Location             |
| ------: | ----: | ------------: | ------: | -------------------- |
|  -64.3% |    -9 |   9.2% → 3.1% |  14 → 5 | `parse.py:299 → 287` |
| +266.7% |    +8 |   2.0% → 6.7% |  3 → 11 | `parse.py:295 → 283` |
| +400.0% |    +4 |   0.7% → 3.1% |   1 → 5 | `parse.py:302 → 290` |
|  +14.8% |    +4 | 17.6% → 19.0% | 27 → 31 | `parse.py:328 → 316` |
| removed |    -3 |   2.0% → 0.0% |   3 → 0 | `parse.py:319`       |

##### `convert` (`pytree.py`)

|  Change | Delta |             % | Samples | Location              |
| ------: | ----: | ------------: | ------: | --------------------- |
|     new |    +4 |  0.0% → 33.3% |   0 → 4 | `pytree.py:490`       |
| +300.0% |    +3 |         33.3% |   1 → 4 | `pytree.py:503 → 492` |
|     new |    +1 |   0.0% → 8.3% |   0 → 1 | `pytree.py:483`       |
|     new |    +1 |   0.0% → 8.3% |   0 → 1 | `pytree.py:484`       |
| +100.0% |    +1 | 33.3% → 16.7% |   1 → 2 | `pytree.py:500 → 489` |

##### `parse` (`ast.py`)

| Change | Delta |      % | Samples | Location    |
| -----: | ----: | -----: | ------: | ----------- |
| +23.7% |    +9 | 100.0% | 38 → 47 | `ast.py:46` |

##### `Leaf.prefix` (`pytree.py`)

| Change | Delta |             % | Samples | Location        |
| -----: | ----: | ------------: | ------: | --------------- |
|    new |    +8 | 0.0% → 100.0% |   0 → 8 | `pytree.py:467` |

##### `EmptyLineTracker.maybe_empty_lines` (`lines.py`)

|  Change | Delta |             % | Samples | Location             |
| ------: | ----: | ------------: | ------: | -------------------- |
| +166.7% |    +5 | 75.0% → 80.0% |   3 → 8 | `lines.py:571 → 560` |
| +100.0% |    +1 | 25.0% → 20.0% |   1 → 2 | `lines.py:584 → 573` |

##### `LinesBlock.all_lines` (`lines.py`)

|  Change | Delta |             % | Samples | Location             |
| ------: | ----: | ------------: | ------: | -------------------- |
| +133.3% |    +4 | 75.0% → 77.8% |   3 → 7 | `lines.py:539 → 528` |
| +100.0% |    +1 | 25.0% → 22.2% |   1 → 2 | `lines.py:541 → 530` |

##### `Visitor.visit` (`nodes.py`)

|  Change | Delta |             % | Samples | Location             |
| ------: | ----: | ------------: | ------: | -------------------- |
|     new |   +15 |  0.0% → 51.7% |  0 → 15 | `nodes.py:172`       |
| removed |   -10 |  41.7% → 0.0% |  10 → 0 | `nodes.py:183`       |
| +300.0% |    +9 | 12.5% → 41.4% |  3 → 12 | `nodes.py:181 → 174` |
| removed |    -9 |  37.5% → 0.0% |   9 → 0 | `nodes.py:185`       |
|     new |    +2 |   0.0% → 6.9% |   0 → 2 | `nodes.py:152`       |

##### `whitespace` (`nodes.py`)

|  Change | Delta |            % | Samples | Location       |
| ------: | ----: | -----------: | ------: | -------------- |
|     new |    +5 | 0.0% → 71.4% |   0 → 5 | `nodes.py:360` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `nodes.py:201` |
|     new |    +1 | 0.0% → 14.3% |   0 → 1 | `nodes.py:202` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `nodes.py:223` |
|     new |    +1 | 0.0% → 14.3% |   0 → 1 | `nodes.py:267` |

##### `Leaf.clone` (`pytree.py`)

| Change | Delta |            % | Samples | Location        |
| -----: | ----: | -----------: | ------: | --------------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `pytree.py:444` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `pytree.py:448` |

##### `Parser.push` (`parse.py`)

|  Change | Delta |             % | Samples | Location             |
| ------: | ----: | ------------: | ------: | -------------------- |
|     new |    +3 |  0.0% → 33.3% |   0 → 3 | `parse.py:382`       |
| +300.0% |    +3 | 16.7% → 44.4% |   1 → 4 | `parse.py:396 → 384` |
|  -66.7% |    -2 | 50.0% → 11.1% |   3 → 1 | `parse.py:395 → 383` |
| removed |    -1 |  16.7% → 0.0% |   1 → 0 | `parse.py:386`       |

##### `_FuncBuilder.add_fns_to_class` (`dataclasses.py`)

| Change | Delta |      % | Samples | Location             |
| -----: | ----: | -----: | ------: | -------------------- |
| +75.0% |    +3 | 100.0% |   4 → 7 | `dataclasses.py:499` |

##### `Parser.addtoken` (`parse.py`)

|  Change | Delta |              % | Samples | Location             |
| ------: | ----: | -------------: | ------: | -------------------- |
|  +30.8% |    +4 | 86.7% → 100.0% | 13 → 17 | `parse.py:252 → 240` |
| removed |    -1 |    6.7% → 0.0% |   1 → 0 | `parse.py:245`       |
| removed |    -1 |    6.7% → 0.0% |   1 → 0 | `parse.py:246`       |

##### `format_file_in_place` (`__init__.py`)

| Change | Delta |             % | Samples | Location          |
| -----: | ----: | ------------: | ------: | ----------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `__init__.py:962` |

##### `is_name_token` (`nodes.py`)

| Change | Delta |             % | Samples | Location       |
| -----: | ----: | ------------: | ------: | -------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `nodes.py:975` |

##### `<module>` (`tags.py`)

| Change | Delta |             % | Samples | Location     |
| -----: | ----: | ------------: | ------: | ------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `tags.py:12` |

##### `Base.__new__` (`pytree.py`)

| Change | Delta |             % | Samples | Location       |
| -----: | ----: | ------------: | ------: | -------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `pytree.py:73` |

##### `BracketTracker.mark` (`brackets.py`)

|  Change | Delta |            % | Samples | Location          |
| ------: | ----: | -----------: | ------: | ----------------- |
|     new |    +4 | 0.0% → 66.7% |   0 → 4 | `brackets.py:112` |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `brackets.py:70`  |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `brackets.py:114` |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `brackets.py:123` |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `brackets.py:125` |

##### `Cache.hash_digest` (`cache.py`)

| Change | Delta |             % | Samples | Location      |
| -----: | ----: | ------------: | ------: | ------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `cache.py:91` |

##### `BufferedIncrementalDecoder.decode` (`<frozen codecs>`)

| Change | Delta |             % | Samples | Location              |
| -----: | ----: | ------------: | ------: | --------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<frozen codecs>:325` |

##### `FileFinder.find_spec` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |             % | Samples | Location                                      |
| -----: | ----: | ------------: | ------: | --------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<frozen importlib._bootstrap_external>:1393` |

##### `FileLoader.get_data` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |            % | Samples | Location                                     |
| -----: | ----: | -----------: | ------: | -------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `<frozen importlib._bootstrap_external>:923` |

##### `_stringify_ast` (`parsing.py`)

|  Change | Delta |             % | Samples | Location               |
| ------: | ----: | ------------: | ------: | ---------------------- |
|  -66.7% |    -6 | 50.0% → 42.9% |   9 → 3 | `parsing.py:214 → 222` |
|  -50.0% |    -3 | 33.3% → 42.9% |   6 → 3 | `parsing.py:217 → 225` |
| removed |    -2 |  11.1% → 0.0% |   2 → 0 | `parsing.py:185`       |
| removed |    -1 |   5.6% → 0.0% |   1 → 0 | `parsing.py:177`       |
|     new |    +1 |  0.0% → 14.3% |   0 → 1 | `parsing.py:252`       |

##### `Line.append` (`lines.py`)

|  Change | Delta |            % | Samples | Location           |
| ------: | ----: | -----------: | ------: | ------------------ |
|  -80.0% |    -4 | 23.8% → 7.7% |   5 → 1 | `lines.py:95 → 84` |
| removed |    -2 |  9.5% → 0.0% |   2 → 0 | `lines.py:86`      |
| +100.0% |    +1 | 4.8% → 15.4% |   1 → 2 | `lines.py:76 → 65` |
| removed |    -1 |  4.8% → 0.0% |   1 → 0 | `lines.py:91`      |
| removed |    -1 |  4.8% → 0.0% |   1 → 0 | `lines.py:101`     |

##### `normalize_invisible_parens` (`linegen.py`)

|  Change | Delta |            % | Samples | Location          |
| ------: | ----: | -----------: | ------: | ----------------- |
| removed |    -6 | 46.2% → 0.0% |   6 → 0 | `linegen.py:1432` |
|     new |    +4 | 0.0% → 57.1% |   0 → 4 | `linegen.py:1448` |
|     new |    +2 | 0.0% → 28.6% |   0 → 2 | `linegen.py:1355` |
| removed |    -2 | 15.4% → 0.0% |   2 → 0 | `linegen.py:1406` |
| removed |    -2 | 15.4% → 0.0% |   2 → 0 | `linegen.py:1431` |

##### `_stringify_ast_with_new_parent` (`parsing.py`)

|  Change | Delta |              % | Samples | Location               |
| ------: | ----: | -------------: | ------: | ---------------------- |
|  -80.0% |    -4 | 83.3% → 100.0% |   5 → 1 | `parsing.py:170 → 178` |
| removed |    -1 |   16.7% → 0.0% |   1 → 0 | `parsing.py:166`       |

##### `line_to_string` (`lines.py`)

| Change | Delta |      % | Samples | Location               |
| -----: | ----: | -----: | ------: | ---------------------- |
| -71.4% |    -5 | 100.0% |   7 → 2 | `lines.py:1078 → 1067` |

##### `LineGenerator.visit_power` (`linegen.py`)

|  Change | Delta |              % | Samples | Location         |
| ------: | ----: | -------------: | ------: | ---------------- |
|  -50.0% |    -3 | 85.7% → 100.0% |   6 → 3 | `linegen.py:363` |
| removed |    -1 |   14.3% → 0.0% |   1 → 0 | `linegen.py:342` |

##### `_format_str_once` (`__init__.py`)

|  Change | Delta |             % | Samples | Location                  |
| ------: | ----: | ------------: | ------: | ------------------------- |
|  -20.0% |    -1 | 62.5% → 80.0% |   5 → 4 | `__init__.py:1268 → 1247` |
|     new |    +1 |  0.0% → 20.0% |   0 → 1 | `__init__.py:1266`        |
| removed |    -1 |  12.5% → 0.0% |   1 → 0 | `__init__.py:1269`        |
| removed |    -1 |  12.5% → 0.0% |   1 → 0 | `__init__.py:1271`        |
| removed |    -1 |  12.5% → 0.0% |   1 → 0 | `__init__.py:1274`        |

##### `wrap_in_parentheses` (`nodes.py`)

|  Change | Delta |             % | Samples | Location             |
| ------: | ----: | ------------: | ------: | -------------------- |
|  +50.0% |    +1 | 25.0% → 60.0% |   2 → 3 | `nodes.py:948 → 941` |
| removed |    -1 |  12.5% → 0.0% |   1 → 0 | `nodes.py:943`       |
| removed |    -1 |  12.5% → 0.0% |   1 → 0 | `nodes.py:945`       |
| removed |    -1 |  12.5% → 0.0% |   1 → 0 | `nodes.py:946`       |
| removed |    -1 |  12.5% → 0.0% |   1 → 0 | `nodes.py:947`       |

##### `Line.comments_after` (`lines.py`)

|  Change | Delta |             % | Samples | Location       |
| ------: | ----: | ------------: | ------: | -------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `lines.py:431` |

##### `Line.contains_implicit_multiline_string_with_comments` (`lines.py`)

|  Change | Delta |              % | Samples | Location             |
| ------: | ----: | -------------: | ------: | -------------------- |
|  -50.0% |    -1 | 66.7% → 100.0% |   2 → 1 | `lines.py:263 → 252` |
| removed |    -1 |   33.3% → 0.0% |   1 → 0 | `lines.py:274`       |

##### `transform_line` (`linegen.py`)

|  Change | Delta |            % | Samples | Location         |
| ------: | ----: | -----------: | ------: | ---------------- |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `linegen.py:601` |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `linegen.py:715` |

##### `<module>` (`__init__.py`)

|  Change | Delta |             % | Samples | Location          |
| ------: | ----: | ------------: | ------: | ----------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `__init__.py:490` |

##### `<module>` (`brackets.py`)

|  Change | Delta |             % | Samples | Location         |
| ------: | ----: | ------------: | ------: | ---------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `brackets.py:54` |

##### `<module>` (`nodes.py`)

|  Change | Delta |             % | Samples | Location       |
| ------: | ----: | ------------: | ------: | -------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `nodes.py:160` |

##### `Base.changed` (`pytree.py`)

|  Change | Delta |             % | Samples | Location        |
| ------: | ----: | ------------: | ------: | --------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `pytree.py:175` |

##### `BracketTracker.maybe_decrement_after_lambda_arguments` (`brackets.py`)

|  Change | Delta |             % | Samples | Location          |
| ------: | ----: | ------------: | ------: | ----------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `brackets.py:211` |

##### `Line.__str__` (`lines.py`)

|  Change | Delta |              % | Samples | Location             |
| ------: | ----: | -------------: | ------: | -------------------- |
| removed |    -2 |   66.7% → 0.0% |   2 → 0 | `lines.py:497`       |
| +100.0% |    +1 | 33.3% → 100.0% |   1 → 2 | `lines.py:500 → 489` |

##### `Line.is_complex_subscript` (`lines.py`)

|  Change | Delta |             % | Samples | Location       |
| ------: | ----: | ------------: | ------: | -------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `lines.py:456` |

##### `Line.is_def` (`lines.py`)

|  Change | Delta |             % | Samples | Location       |
| ------: | ----: | ------------: | ------: | -------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `lines.py:169` |

##### `PathFinder._path_importer_cache` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |             % | Samples | Location                                      |
| ------: | ----: | ------------: | ------: | --------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<frozen importlib._bootstrap_external>:1229` |

##### `TokenProxy.__next__` (`driver.py`)

| Change | Delta |      % | Samples | Location       |
| -----: | ----: | -----: | ------: | -------------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `driver.py:92` |

##### `PathFinder.find_spec` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |             % | Samples | Location                                      |
| ------: | ----: | ------------: | ------: | --------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<frozen importlib._bootstrap_external>:1270` |

#### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `(garbage collector)` (`<unknown>`)

|  Change | Delta |             % |   Samples | Caller                    | Location          |
| ------: | ----: | ------------: | --------: | ------------------------- | ----------------- |
|  +36.9% |   +76 | 63.2% → 65.3% | 206 → 282 | `Parser._addtoken`        | `parse.py`        |
|  +51.1% |   +23 | 13.8% → 15.7% |   45 → 68 | `Line.clone`              | `lines.py`        |
|  -85.7% |    -6 |   2.1% → 0.2% |     7 → 1 | `generate_tokens`         | `tokenize.py`     |
| +150.0% |    +3 |   0.6% → 1.2% |     2 → 5 | `catch_warnings.__exit__` | `_py_warnings.py` |
| +100.0% |    +2 |   0.6% → 0.9% |     2 → 4 | `Line.__str__`            | `lines.py`        |

##### `Parser.pop` (`parse.py`)

|  Change | Delta |      % | Samples | Caller             | Location   |
| ------: | ----: | -----: | ------: | ------------------ | ---------- |
| +136.4% |   +15 | 100.0% | 11 → 26 | `Parser._addtoken` | `parse.py` |

##### `Driver.parse_tokens` (`driver.py`)

| Change | Delta |      % | Samples | Caller                | Location    |
| -----: | ----: | -----: | ------: | --------------------- | ----------- |
| +33.3% |   +13 | 100.0% | 39 → 52 | `Driver.parse_string` | `driver.py` |

##### `Parser._addtoken` (`parse.py`)

|  Change | Delta |             % |   Samples | Caller                             | Location      |
| ------: | ----: | ------------: | --------: | ---------------------------------- | ------------- |
|   +6.8% |   +10 | 96.7% → 96.9% | 148 → 158 | `Parser.addtoken`                  | `parse.py`    |
|  -66.7% |    -2 |   2.0% → 0.6% |     3 → 1 | `TokenProxy.__next__`              | `driver.py`   |
|     new |    +1 |   0.0% → 0.6% |     0 → 1 | `Driver._partially_consume_prefix` | `driver.py`   |
| removed |    -1 |   0.7% → 0.0% |     1 → 0 | `Driver.parse_tokens`              | `driver.py`   |
| +100.0% |    +1 |   0.7% → 1.2% |     1 → 2 | `Logger.debug`                     | `__init__.py` |

##### `convert` (`pytree.py`)

|  Change | Delta |             % | Samples | Caller         | Location   |
| ------: | ----: | ------------: | ------: | -------------- | ---------- |
| +250.0% |    +5 | 66.7% → 58.3% |   2 → 7 | `Parser.pop`   | `parse.py` |
|     new |    +4 |  0.0% → 33.3% |   0 → 4 | `Parser.shift` | `parse.py` |

##### `parse` (`ast.py`)

| Change | Delta |      % | Samples | Caller                  | Location     |
| -----: | ----: | -----: | ------: | ----------------------- | ------------ |
| +23.7% |    +9 | 100.0% | 38 → 47 | `_parse_single_version` | `parsing.py` |

##### `Leaf.prefix` (`pytree.py`)

| Change | Delta |            % | Samples | Caller                     | Location     |
| -----: | ----: | -----------: | ------: | -------------------------- | ------------ |
|    new |    +7 | 0.0% → 87.5% |   0 → 7 | `Leaf.clone`               | `pytree.py`  |
|    new |    +1 | 0.0% → 12.5% |   0 → 1 | `LineGenerator.visit_stmt` | `linegen.py` |

##### `EmptyLineTracker.maybe_empty_lines` (`lines.py`)

|  Change | Delta |      % | Samples | Caller             | Location      |
| ------: | ----: | -----: | ------: | ------------------ | ------------- |
| +150.0% |    +6 | 100.0% |  4 → 10 | `_format_str_once` | `__init__.py` |

##### `LinesBlock.all_lines` (`lines.py`)

|  Change | Delta |      % | Samples | Caller             | Location      |
| ------: | ----: | -----: | ------: | ------------------ | ------------- |
| +125.0% |    +5 | 100.0% |   4 → 9 | `_format_str_once` | `__init__.py` |

##### `Visitor.visit` (`nodes.py`)

| Change | Delta |             % | Samples | Caller                        | Location     |
| -----: | ----: | ------------: | ------: | ----------------------------- | ------------ |
|    new |    +3 |  0.0% → 10.3% |   0 → 3 | `LineGenerator.visit_funcdef` | `linegen.py` |
| +11.1% |    +2 | 75.0% → 69.0% | 18 → 20 | `Visitor.visit_default`       | `nodes.py`   |

##### `whitespace` (`nodes.py`)

|  Change | Delta |              % | Samples | Caller                      | Location      |
| ------: | ----: | -------------: | ------: | --------------------------- | ------------- |
| +250.0% |    +5 | 66.7% → 100.0% |   2 → 7 | `Line.append`               | `lines.py`    |
| removed |    -1 |   33.3% → 0.0% |   1 → 0 | `normalize_trailing_prefix` | `comments.py` |

##### `Leaf.clone` (`pytree.py`)

| Change | Delta |             % | Samples | Caller         | Location   |
| -----: | ----: | ------------: | ------: | -------------- | ---------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `hug_power_op` | `trans.py` |

##### `Parser.push` (`parse.py`)

| Change | Delta |      % | Samples | Caller             | Location   |
| -----: | ----: | -----: | ------: | ------------------ | ---------- |
| +50.0% |    +3 | 100.0% |   6 → 9 | `Parser._addtoken` | `parse.py` |

##### `_FuncBuilder.add_fns_to_class` (`dataclasses.py`)

| Change | Delta |      % | Samples | Caller           | Location         |
| -----: | ----: | -----: | ------: | ---------------- | ---------------- |
| +75.0% |    +3 | 100.0% |   4 → 7 | `_process_class` | `dataclasses.py` |

##### `Parser.addtoken` (`parse.py`)

| Change | Delta |      % | Samples | Caller                | Location    |
| -----: | ----: | -----: | ------: | --------------------- | ----------- |
| +13.3% |    +2 | 100.0% | 15 → 17 | `Driver.parse_tokens` | `driver.py` |

##### `format_file_in_place` (`__init__.py`)

| Change | Delta |             % | Samples | Caller         | Location      |
| -----: | ----: | ------------: | ------: | -------------- | ------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `reformat_one` | `__init__.py` |

##### `is_name_token` (`nodes.py`)

| Change | Delta |             % | Samples | Caller                     | Location     |
| -----: | ----: | ------------: | ------: | -------------------------- | ------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `LineGenerator.visit_stmt` | `linegen.py` |

##### `<module>` (`tags.py`)

| Change | Delta |             % | Samples | Caller                      | Location                        |
| -----: | ----: | ------------: | ------: | --------------------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `Base.__new__` (`pytree.py`)

| Change | Delta |             % | Samples | Caller    | Location    |
| -----: | ----: | ------------: | ------: | --------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `convert` | `pytree.py` |

##### `BracketTracker.mark` (`brackets.py`)

| Change | Delta |      % | Samples | Caller        | Location   |
| -----: | ----: | -----: | ------: | ------------- | ---------- |
| +20.0% |    +1 | 100.0% |   5 → 6 | `Line.append` | `lines.py` |

##### `Cache.hash_digest` (`cache.py`)

| Change | Delta |             % | Samples | Caller                | Location   |
| -----: | ----: | ------------: | ------: | --------------------- | ---------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Cache.get_file_data` | `cache.py` |

##### `BufferedIncrementalDecoder.decode` (`<frozen codecs>`)

| Change | Delta |             % | Samples | Caller         | Location      |
| -----: | ----: | ------------: | ------: | -------------- | ------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `decode_bytes` | `__init__.py` |

##### `FileFinder.find_spec` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |             % | Samples | Caller                 | Location                                 |
| -----: | ----: | ------------: | ------: | ---------------------- | ---------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PathFinder._get_spec` | `<frozen importlib._bootstrap_external>` |

##### `FileLoader.get_data` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |      % | Samples | Caller                  | Location                                 |
| ------: | ----: | -----: | ------: | ----------------------- | ---------------------------------------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `SourceLoader.get_code` | `<frozen importlib._bootstrap_external>` |

##### `_stringify_ast` (`parsing.py`)

|  Change | Delta |              % | Samples | Caller                           | Location      |
| ------: | ----: | -------------: | ------: | -------------------------------- | ------------- |
|  -58.8% |   -10 | 94.4% → 100.0% |  17 → 7 | `_stringify_ast_with_new_parent` | `parsing.py`  |
| removed |    -1 |    5.6% → 0.0% |   1 → 0 | `assert_equivalent`              | `__init__.py` |

##### `Line.append` (`lines.py`)

|  Change | Delta |             % | Samples | Caller                        | Location     |
| ------: | ----: | ------------: | ------: | ----------------------------- | ------------ |
|  -42.1% |    -8 | 90.5% → 84.6% | 19 → 11 | `LineGenerator.visit_default` | `linegen.py` |
| +100.0% |    +1 |  4.8% → 15.4% |   1 → 2 | `bracket_split_build_line`    | `linegen.py` |
| removed |    -1 |   4.8% → 0.0% |   1 → 0 | `hug_power_op`                | `trans.py`   |

##### `normalize_invisible_parens` (`linegen.py`)

| Change | Delta |      % | Samples | Caller                     | Location     |
| -----: | ----: | -----: | ------: | -------------------------- | ------------ |
| -46.2% |    -6 | 100.0% |  13 → 7 | `LineGenerator.visit_stmt` | `linegen.py` |

##### `_stringify_ast_with_new_parent` (`parsing.py`)

| Change | Delta |      % | Samples | Caller           | Location     |
| -----: | ----: | -----: | ------: | ---------------- | ------------ |
| -83.3% |    -5 | 100.0% |   6 → 1 | `_stringify_ast` | `parsing.py` |

##### `line_to_string` (`lines.py`)

| Change | Delta |      % | Samples | Caller           | Location     |
| -----: | ----: | -----: | ------: | ---------------- | ------------ |
| -71.4% |    -5 | 100.0% |   7 → 2 | `transform_line` | `linegen.py` |

##### `LineGenerator.visit_power` (`linegen.py`)

| Change | Delta |      % | Samples | Caller          | Location   |
| -----: | ----: | -----: | ------: | --------------- | ---------- |
| -57.1% |    -4 | 100.0% |   7 → 3 | `Visitor.visit` | `nodes.py` |

##### `_format_str_once` (`__init__.py`)

| Change | Delta |             % | Samples | Caller          | Location      |
| -----: | ----: | ------------: | ------: | --------------- | ------------- |
| -33.3% |    -2 | 75.0% → 80.0% |   6 → 4 | `format_str`    | `__init__.py` |
| -50.0% |    -1 | 25.0% → 20.0% |   2 → 1 | `assert_stable` | `__init__.py` |

##### `wrap_in_parentheses` (`nodes.py`)

| Change | Delta |      % | Samples | Caller                       | Location     |
| -----: | ----: | -----: | ------: | ---------------------------- | ------------ |
| -37.5% |    -3 | 100.0% |   8 → 5 | `normalize_invisible_parens` | `linegen.py` |

##### `Line.comments_after` (`lines.py`)

|  Change | Delta |            % | Samples | Caller                     | Location     |
| ------: | ----: | -----------: | ------: | -------------------------- | ------------ |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `bracket_split_build_line` | `linegen.py` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `hug_power_op`             | `trans.py`   |

##### `Line.contains_implicit_multiline_string_with_comments` (`lines.py`)

| Change | Delta |      % | Samples | Caller           | Location     |
| -----: | ----: | -----: | ------: | ---------------- | ------------ |
| -66.7% |    -2 | 100.0% |   3 → 1 | `transform_line` | `linegen.py` |

##### `transform_line` (`linegen.py`)

| Change | Delta |             % | Samples | Caller             | Location      |
| -----: | ----: | ------------: | ------: | ------------------ | ------------- |
| -33.3% |    -2 | 85.7% → 80.0% |   6 → 4 | `_format_str_once` | `__init__.py` |

##### `<module>` (`__init__.py`)

|  Change | Delta |             % | Samples | Caller                      | Location                        |
| ------: | ----: | ------------: | ------: | --------------------------- | ------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `<module>` (`brackets.py`)

|  Change | Delta |             % | Samples | Caller                      | Location                        |
| ------: | ----: | ------------: | ------: | --------------------------- | ------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `<module>` (`nodes.py`)

|  Change | Delta |             % | Samples | Caller                      | Location                        |
| ------: | ----: | ------------: | ------: | --------------------------- | ------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `Base.changed` (`pytree.py`)

|  Change | Delta |             % | Samples | Caller         | Location    |
| ------: | ----: | ------------: | ------: | -------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Base.changed` | `pytree.py` |

##### `BracketTracker.maybe_decrement_after_lambda_arguments` (`brackets.py`)

|  Change | Delta |             % | Samples | Caller        | Location   |
| ------: | ----: | ------------: | ------: | ------------- | ---------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Line.append` | `lines.py` |

##### `Line.__str__` (`lines.py`)

|  Change | Delta |            % | Samples | Caller             | Location      |
| ------: | ----: | -----------: | ------: | ------------------ | ------------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `_format_str_once` | `__init__.py` |
|     new |    +1 | 0.0% → 50.0% |   0 → 1 | `line_to_string`   | `lines.py`    |

##### `Line.is_complex_subscript` (`lines.py`)

|  Change | Delta |             % | Samples | Caller        | Location   |
| ------: | ----: | ------------: | ------: | ------------- | ---------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Line.append` | `lines.py` |

##### `Line.is_def` (`lines.py`)

|  Change | Delta |             % | Samples | Caller                                | Location   |
| ------: | ----: | ------------: | ------: | ------------------------------------- | ---------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `EmptyLineTracker._maybe_empty_lines` | `lines.py` |

##### `PathFinder._path_importer_cache` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |             % | Samples | Caller                 | Location                                 |
| ------: | ----: | ------------: | ------: | ---------------------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PathFinder._get_spec` | `<frozen importlib._bootstrap_external>` |

##### `TokenProxy.__next__` (`driver.py`)

| Change | Delta |      % | Samples | Caller                | Location    |
| -----: | ----: | -----: | ------: | --------------------- | ----------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `Driver.parse_tokens` | `driver.py` |

##### `PathFinder.find_spec` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |             % | Samples | Caller       | Location                        |
| ------: | ----: | ------------: | ------: | ------------ | ------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `_find_spec` | `<frozen importlib._bootstrap>` |

### Total samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

| Change | Delta |             % |     Samples | Function                         | Location         |
| -----: | ----: | ------------: | ----------: | -------------------------------- | ---------------- |
| +19.4% |  +167 | 88.7% → 90.6% | 862 → 1,029 | `_format_str_once`               | `__init__.py`    |
| +17.6% |  +166 | 97.2% → 97.8% | 945 → 1,111 | `<module>`                       | `__main__.py`    |
| +17.6% |  +166 | 97.2% → 97.8% | 945 → 1,111 | `Command.__call__`               | `core.py`        |
| +17.6% |  +166 | 97.2% → 97.8% | 945 → 1,111 | `Command.invoke`                 | `core.py`        |
| +17.6% |  +166 | 97.2% → 97.8% | 945 → 1,111 | `Command.main`                   | `core.py`        |
| +17.6% |  +166 | 97.2% → 97.8% | 945 → 1,111 | `Context.invoke`                 | `core.py`        |
| +17.6% |  +166 | 97.2% → 97.8% | 945 → 1,111 | `_run_module_code`               | `<frozen runpy>` |
| +17.6% |  +166 | 97.2% → 97.8% | 945 → 1,111 | `main`                           | `__init__.py`    |
| +17.6% |  +166 | 97.2% → 97.8% | 945 → 1,111 | `pass_context.<locals>.new_func` | `decorators.py`  |
| +17.6% |  +166 | 97.2% → 97.8% | 945 → 1,111 | `patched_main`                   | `__init__.py`    |
| +17.6% |  +166 | 97.2% → 97.8% | 945 → 1,111 | `reformat_one`                   | `__init__.py`    |
| +17.5% |  +165 | 97.2% → 97.7% | 945 → 1,110 | `format_file_in_place`           | `__init__.py`    |
| +16.9% |  +164 |        100.0% | 972 → 1,136 | `_run_code`                      | `<frozen runpy>` |
| +16.9% |  +164 |        100.0% | 972 → 1,136 | `_run_module_as_main`            | `<frozen runpy>` |
| +16.9% |  +164 |        100.0% | 972 → 1,136 | `run_module`                     | `<frozen runpy>` |
| +17.1% |  +162 | 97.2% → 97.4% | 945 → 1,107 | `format_file_contents`           | `__init__.py`    |
| +25.2% |  +127 | 51.9% → 55.5% |   504 → 631 | `Driver.parse_string`            | `driver.py`      |
| +25.2% |  +127 | 51.9% → 55.5% |   504 → 631 | `Driver.parse_tokens`            | `driver.py`      |
| +25.0% |  +126 | 52.0% → 55.5% |   505 → 631 | `lib2to3_parse`                  | `parsing.py`     |
| +27.9% |  +119 | 43.9% → 48.1% |   427 → 546 | `Parser.addtoken`                | `parse.py`       |

##### Ours

| Change | Delta |             % |     Samples | Function                          | Location        |
| -----: | ----: | ------------: | ----------: | --------------------------------- | --------------- |
| +19.4% |  +167 | 88.7% → 90.6% | 862 → 1,029 | `_format_str_once`                | `__init__.py`   |
| +17.6% |  +166 | 97.2% → 97.8% | 945 → 1,111 | `<module>`                        | `__main__.py`   |
| +17.6% |  +166 | 97.2% → 97.8% | 945 → 1,111 | `Command.__call__`                | `core.py`       |
| +17.6% |  +166 | 97.2% → 97.8% | 945 → 1,111 | `Command.invoke`                  | `core.py`       |
| +17.6% |  +166 | 97.2% → 97.8% | 945 → 1,111 | `Command.main`                    | `core.py`       |
| +17.6% |  +166 | 97.2% → 97.8% | 945 → 1,111 | `Context.invoke`                  | `core.py`       |
| +17.6% |  +166 | 97.2% → 97.8% | 945 → 1,111 | `main`                            | `__init__.py`   |
| +17.6% |  +166 | 97.2% → 97.8% | 945 → 1,111 | `pass_context.<locals>.new_func`  | `decorators.py` |
| +17.6% |  +166 | 97.2% → 97.8% | 945 → 1,111 | `patched_main`                    | `__init__.py`   |
| +17.6% |  +166 | 97.2% → 97.8% | 945 → 1,111 | `reformat_one`                    | `__init__.py`   |
| +17.5% |  +165 | 97.2% → 97.7% | 945 → 1,110 | `format_file_in_place`            | `__init__.py`   |
| +17.1% |  +162 | 97.2% → 97.4% | 945 → 1,107 | `format_file_contents`            | `__init__.py`   |
| +25.2% |  +127 | 51.9% → 55.5% |   504 → 631 | `Driver.parse_string`             | `driver.py`     |
| +25.2% |  +127 | 51.9% → 55.5% |   504 → 631 | `Driver.parse_tokens`             | `driver.py`     |
| +25.0% |  +126 | 52.0% → 55.5% |   505 → 631 | `lib2to3_parse`                   | `parsing.py`    |
| +27.9% |  +119 | 43.9% → 48.1% |   427 → 546 | `Parser.addtoken`                 | `parse.py`      |
| +28.6% |  +116 | 41.7% → 45.9% |   405 → 521 | `Parser._addtoken`                | `parse.py`      |
| +22.8% |   +94 | 42.4% → 44.5% |   412 → 506 | `assert_stable`                   | `__init__.py`   |
| +18.3% |   +89 | 50.1% → 50.7% |   487 → 576 | `check_stability_and_equivalence` | `__init__.py`   |
| +15.9% |   +73 | 47.1% → 46.7% |   458 → 531 | `format_str`                      | `__init__.py`   |

##### Garbage collector

| Change | Delta |             % |   Samples | Function              | Location    |
| -----: | ----: | ------------: | --------: | --------------------- | ----------- |
| +32.5% |  +106 | 33.5% → 38.0% | 326 → 432 | `(garbage collector)` | `<unknown>` |

##### Standard library

|  Change | Delta |             % |     Samples | Function                            | Location                                 |
| ------: | ----: | ------------: | ----------: | ----------------------------------- | ---------------------------------------- |
|  +17.6% |  +166 | 97.2% → 97.8% | 945 → 1,111 | `_run_module_code`                  | `<frozen runpy>`                         |
|  +16.9% |  +164 |        100.0% | 972 → 1,136 | `_run_code`                         | `<frozen runpy>`                         |
|  +16.9% |  +164 |        100.0% | 972 → 1,136 | `_run_module_as_main`               | `<frozen runpy>`                         |
|  +16.9% |  +164 |        100.0% | 972 → 1,136 | `run_module`                        | `<frozen runpy>`                         |
|     new |    +1 |   0.0% → 0.1% |       0 → 1 | `BufferedIncrementalDecoder.decode` | `<frozen codecs>`                        |
|     new |    +1 |   0.0% → 0.1% |       0 → 1 | `FileFinder.find_spec`              | `<frozen importlib._bootstrap_external>` |
| +100.0% |    +1 |   0.1% → 0.2% |       1 → 2 | `FileLoader.get_data`               | `<frozen importlib._bootstrap_external>` |
|  +33.3% |    +1 |   0.3% → 0.4% |       3 → 4 | `_handle_fromlist`                  | `<frozen importlib._bootstrap>`          |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % | Samples | Function                                                | Location                                 |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------- | ---------------------------------------- |
|  -66.7% |   -16 | 2.5% → 0.7% |  24 → 8 | `_stringify_ast`                                        | `parsing.py`                             |
|  -65.2% |   -15 | 2.4% → 0.7% |  23 → 8 | `_stringify_ast_with_new_parent`                        | `parsing.py`                             |
|  -23.3% |    -7 | 3.1% → 2.0% | 30 → 23 | `TokenProxy.__next__`                                   | `driver.py`                              |
|  -31.8% |    -7 | 2.3% → 1.3% | 22 → 15 | `normalize_invisible_parens`                            | `linegen.py`                             |
|   -7.1% |    -5 | 7.2% → 5.7% | 70 → 65 | `assert_equivalent`                                     | `__init__.py`                            |
|  -14.3% |    -5 | 3.6% → 2.6% | 35 → 30 | `generate_tokens`                                       | `tokenize.py`                            |
|  -11.4% |    -4 | 3.6% → 2.7% | 35 → 31 | `LineGenerator.visit_power`                             | `linegen.py`                             |
|  -75.0% |    -3 | 0.4% → 0.1% |   4 → 1 | `<module>`                                              | `gitignore.py`                           |
|  -75.0% |    -3 | 0.4% → 0.1% |   4 → 1 | `Line.contains_implicit_multiline_string_with_comments` | `lines.py`                               |
|  -60.0% |    -3 | 0.5% → 0.2% |   5 → 2 | `_compile`                                              | `__init__.py`                            |
|  -60.0% |    -3 | 0.5% → 0.2% |   5 → 2 | `compile`                                               | `__init__.py`                            |
|   -7.4% |    -2 | 2.8% → 2.2% | 27 → 25 | `<module>`                                              | `__init__.py`                            |
|  -66.7% |    -2 | 0.3% → 0.1% |   3 → 1 | `<module>`                                              | `agg.py`                                 |
|  -50.0% |    -2 | 0.4% → 0.2% |   4 → 2 | `<module>`                                              | `nodes.py`                               |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `Line.comments_after`                                   | `lines.py`                               |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `LineGenerator.visit_factor`                            | `linegen.py`                             |
|   -7.4% |    -2 | 2.8% → 2.2% | 27 → 25 | `_LoaderBasics.exec_module`                             | `<frozen importlib._bootstrap_external>` |
|   -7.4% |    -2 | 2.8% → 2.2% | 27 → 25 | `_call_with_frames_removed`                             | `<frozen importlib._bootstrap>`          |
|   -7.4% |    -2 | 2.8% → 2.2% | 27 → 25 | `_find_and_load`                                        | `<frozen importlib._bootstrap>`          |
|   -7.4% |    -2 | 2.8% → 2.2% | 27 → 25 | `_find_and_load_unlocked`                               | `<frozen importlib._bootstrap>`          |

##### Ours

|  Change | Delta |           % | Samples | Function                                                | Location       |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------- | -------------- |
|  -66.7% |   -16 | 2.5% → 0.7% |  24 → 8 | `_stringify_ast`                                        | `parsing.py`   |
|  -65.2% |   -15 | 2.4% → 0.7% |  23 → 8 | `_stringify_ast_with_new_parent`                        | `parsing.py`   |
|  -23.3% |    -7 | 3.1% → 2.0% | 30 → 23 | `TokenProxy.__next__`                                   | `driver.py`    |
|  -31.8% |    -7 | 2.3% → 1.3% | 22 → 15 | `normalize_invisible_parens`                            | `linegen.py`   |
|   -7.1% |    -5 | 7.2% → 5.7% | 70 → 65 | `assert_equivalent`                                     | `__init__.py`  |
|  -14.3% |    -5 | 3.6% → 2.6% | 35 → 30 | `generate_tokens`                                       | `tokenize.py`  |
|  -11.4% |    -4 | 3.6% → 2.7% | 35 → 31 | `LineGenerator.visit_power`                             | `linegen.py`   |
|  -75.0% |    -3 | 0.4% → 0.1% |   4 → 1 | `<module>`                                              | `gitignore.py` |
|  -75.0% |    -3 | 0.4% → 0.1% |   4 → 1 | `Line.contains_implicit_multiline_string_with_comments` | `lines.py`     |
|  -60.0% |    -3 | 0.5% → 0.2% |   5 → 2 | `_compile`                                              | `__init__.py`  |
|  -60.0% |    -3 | 0.5% → 0.2% |   5 → 2 | `compile`                                               | `__init__.py`  |
|   -7.4% |    -2 | 2.8% → 2.2% | 27 → 25 | `<module>`                                              | `__init__.py`  |
|  -66.7% |    -2 | 0.3% → 0.1% |   3 → 1 | `<module>`                                              | `agg.py`       |
|  -50.0% |    -2 | 0.4% → 0.2% |   4 → 2 | `<module>`                                              | `nodes.py`     |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `Line.comments_after`                                   | `lines.py`     |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `LineGenerator.visit_factor`                            | `linegen.py`   |
|  -50.0% |    -2 | 0.4% → 0.2% |   4 → 2 | `compile`                                               | `_compiler.py` |
|  -25.0% |    -2 | 0.8% → 0.5% |   8 → 6 | `line_to_string`                                        | `lines.py`     |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<module>`                                              | `_compat.py`   |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<module>`                                              | `backend.py`   |

##### Standard library

|  Change | Delta |           % | Samples | Function                          | Location                                 |
| ------: | ----: | ----------: | ------: | --------------------------------- | ---------------------------------------- |
|   -7.4% |    -2 | 2.8% → 2.2% | 27 → 25 | `_LoaderBasics.exec_module`       | `<frozen importlib._bootstrap_external>` |
|   -7.4% |    -2 | 2.8% → 2.2% | 27 → 25 | `_call_with_frames_removed`       | `<frozen importlib._bootstrap>`          |
|   -7.4% |    -2 | 2.8% → 2.2% | 27 → 25 | `_find_and_load`                  | `<frozen importlib._bootstrap>`          |
|   -7.4% |    -2 | 2.8% → 2.2% | 27 → 25 | `_find_and_load_unlocked`         | `<frozen importlib._bootstrap>`          |
|   -7.4% |    -2 | 2.8% → 2.2% | 27 → 25 | `_get_module_details`             | `<frozen runpy>`                         |
|   -7.4% |    -2 | 2.8% → 2.2% | 27 → 25 | `_load_unlocked`                  | `<frozen importlib._bootstrap>`          |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `PathFinder._path_importer_cache` | `<frozen importlib._bootstrap_external>` |
|  -50.0% |    -1 | 0.2% → 0.1% |   2 → 1 | `PathFinder.find_spec`            | `<frozen importlib._bootstrap_external>` |
|  -10.0% |    -1 | 1.0% → 0.8% |  10 → 9 | `_compile_bytecode`               | `<frozen importlib._bootstrap_external>` |
|  -50.0% |    -1 | 0.2% → 0.1% |   2 → 1 | `_find_spec`                      | `<frozen importlib._bootstrap>`          |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_format_str_once` (`__init__.py`)

| Change | Delta |             % |   Samples | Caller          | Location      |
| -----: | ----: | ------------: | --------: | --------------- | ------------- |
| +23.2% |   +95 | 47.4% → 49.0% | 409 → 504 | `assert_stable` | `__init__.py` |
| +15.9% |   +72 | 52.6% → 51.0% | 453 → 525 | `format_str`    | `__init__.py` |

##### `<module>` (`__main__.py`)

| Change | Delta |      % |     Samples | Caller      | Location         |
| -----: | ----: | -----: | ----------: | ----------- | ---------------- |
| +17.6% |  +166 | 100.0% | 945 → 1,111 | `_run_code` | `<frozen runpy>` |

##### `Command.__call__` (`core.py`)

| Change | Delta |      % |     Samples | Caller         | Location      |
| -----: | ----: | -----: | ----------: | -------------- | ------------- |
| +17.6% |  +166 | 100.0% | 945 → 1,111 | `patched_main` | `__init__.py` |

##### `Command.invoke` (`core.py`)

| Change | Delta |      % |     Samples | Caller         | Location  |
| -----: | ----: | -----: | ----------: | -------------- | --------- |
| +17.6% |  +166 | 100.0% | 945 → 1,111 | `Command.main` | `core.py` |

##### `Command.main` (`core.py`)

| Change | Delta |      % |     Samples | Caller             | Location  |
| -----: | ----: | -----: | ----------: | ------------------ | --------- |
| +17.6% |  +166 | 100.0% | 945 → 1,111 | `Command.__call__` | `core.py` |

##### `Context.invoke` (`core.py`)

| Change | Delta |      % |     Samples | Caller           | Location  |
| -----: | ----: | -----: | ----------: | ---------------- | --------- |
| +17.6% |  +166 | 100.0% | 945 → 1,111 | `Command.invoke` | `core.py` |

##### `_run_module_code` (`<frozen runpy>`)

| Change | Delta |      % |     Samples | Caller       | Location         |
| -----: | ----: | -----: | ----------: | ------------ | ---------------- |
| +17.6% |  +166 | 100.0% | 945 → 1,111 | `run_module` | `<frozen runpy>` |

##### `main` (`__init__.py`)

| Change | Delta |      % |     Samples | Caller                           | Location        |
| -----: | ----: | -----: | ----------: | -------------------------------- | --------------- |
| +17.6% |  +166 | 100.0% | 945 → 1,111 | `pass_context.<locals>.new_func` | `decorators.py` |

##### `pass_context.<locals>.new_func` (`decorators.py`)

| Change | Delta |      % |     Samples | Caller           | Location  |
| -----: | ----: | -----: | ----------: | ---------------- | --------- |
| +17.6% |  +166 | 100.0% | 945 → 1,111 | `Context.invoke` | `core.py` |

##### `patched_main` (`__init__.py`)

| Change | Delta |      % |     Samples | Caller     | Location      |
| -----: | ----: | -----: | ----------: | ---------- | ------------- |
| +17.6% |  +166 | 100.0% | 945 → 1,111 | `<module>` | `__main__.py` |

##### `reformat_one` (`__init__.py`)

| Change | Delta |      % |     Samples | Caller | Location      |
| -----: | ----: | -----: | ----------: | ------ | ------------- |
| +17.6% |  +166 | 100.0% | 945 → 1,111 | `main` | `__init__.py` |

##### `format_file_in_place` (`__init__.py`)

| Change | Delta |      % |     Samples | Caller         | Location      |
| -----: | ----: | -----: | ----------: | -------------- | ------------- |
| +17.5% |  +165 | 100.0% | 945 → 1,110 | `reformat_one` | `__init__.py` |

##### `_run_code` (`<frozen runpy>`)

| Change | Delta |             % |     Samples | Caller                | Location         |
| -----: | ----: | ------------: | ----------: | --------------------- | ---------------- |
| +17.6% |  +166 | 97.2% → 97.8% | 945 → 1,111 | `_run_module_code`    | `<frozen runpy>` |
| +16.9% |  +164 |        100.0% | 972 → 1,136 | `_run_module_as_main` | `<frozen runpy>` |

##### `run_module` (`<frozen runpy>`)

| Change | Delta |      % |     Samples | Caller      | Location         |
| -----: | ----: | -----: | ----------: | ----------- | ---------------- |
| +16.9% |  +164 | 100.0% | 972 → 1,136 | `_run_code` | `<frozen runpy>` |

##### `format_file_contents` (`__init__.py`)

| Change | Delta |      % |     Samples | Caller                 | Location      |
| -----: | ----: | -----: | ----------: | ---------------------- | ------------- |
| +17.1% |  +162 | 100.0% | 945 → 1,107 | `format_file_in_place` | `__init__.py` |

##### `Driver.parse_string` (`driver.py`)

| Change | Delta |      % |   Samples | Caller          | Location     |
| -----: | ----: | -----: | --------: | --------------- | ------------ |
| +25.2% |  +127 | 100.0% | 504 → 631 | `lib2to3_parse` | `parsing.py` |

##### `Driver.parse_tokens` (`driver.py`)

| Change | Delta |      % |   Samples | Caller                | Location    |
| -----: | ----: | -----: | --------: | --------------------- | ----------- |
| +25.2% |  +127 | 100.0% | 504 → 631 | `Driver.parse_string` | `driver.py` |

##### `lib2to3_parse` (`parsing.py`)

| Change | Delta |      % |   Samples | Caller             | Location      |
| -----: | ----: | -----: | --------: | ------------------ | ------------- |
| +25.0% |  +126 | 100.0% | 505 → 631 | `_format_str_once` | `__init__.py` |

##### `Parser.addtoken` (`parse.py`)

| Change | Delta |      % |   Samples | Caller                | Location    |
| -----: | ----: | -----: | --------: | --------------------- | ----------- |
| +27.9% |  +119 | 100.0% | 427 → 546 | `Driver.parse_tokens` | `driver.py` |

##### `Parser._addtoken` (`parse.py`)

|  Change | Delta |             % |   Samples | Caller                             | Location      |
| ------: | ----: | ------------: | --------: | ---------------------------------- | ------------- |
|  +29.0% |  +116 | 98.8% → 99.0% | 400 → 516 | `Parser.addtoken`                  | `parse.py`    |
|  -66.7% |    -2 |   0.7% → 0.2% |     3 → 1 | `TokenProxy.__next__`              | `driver.py`   |
|     new |    +1 |   0.0% → 0.2% |     0 → 1 | `Driver._partially_consume_prefix` | `driver.py`   |
| removed |    -1 |   0.2% → 0.0% |     1 → 0 | `Driver.parse_tokens`              | `driver.py`   |
| +100.0% |    +1 |   0.2% → 0.4% |     1 → 2 | `Logger.debug`                     | `__init__.py` |

##### `assert_stable` (`__init__.py`)

| Change | Delta |      % |   Samples | Caller                            | Location      |
| -----: | ----: | -----: | --------: | --------------------------------- | ------------- |
| +22.8% |   +94 | 100.0% | 412 → 506 | `check_stability_and_equivalence` | `__init__.py` |

##### `check_stability_and_equivalence` (`__init__.py`)

| Change | Delta |      % |   Samples | Caller                 | Location      |
| -----: | ----: | -----: | --------: | ---------------------- | ------------- |
| +18.3% |   +89 | 100.0% | 487 → 576 | `format_file_contents` | `__init__.py` |

##### `format_str` (`__init__.py`)

| Change | Delta |      % |   Samples | Caller                 | Location      |
| -----: | ----: | -----: | --------: | ---------------------- | ------------- |
| +15.9% |   +73 | 100.0% | 458 → 531 | `format_file_contents` | `__init__.py` |

##### `(garbage collector)` (`<unknown>`)

|  Change | Delta |             % |   Samples | Caller                    | Location          |
| ------: | ----: | ------------: | --------: | ------------------------- | ----------------- |
|  +36.9% |   +76 | 63.2% → 65.3% | 206 → 282 | `Parser._addtoken`        | `parse.py`        |
|  +51.1% |   +23 | 13.8% → 15.7% |   45 → 68 | `Line.clone`              | `lines.py`        |
|  -85.7% |    -6 |   2.1% → 0.2% |     7 → 1 | `generate_tokens`         | `tokenize.py`     |
| +150.0% |    +3 |   0.6% → 1.2% |     2 → 5 | `catch_warnings.__exit__` | `_py_warnings.py` |
| +100.0% |    +2 |   0.6% → 0.9% |     2 → 4 | `Line.__str__`            | `lines.py`        |

##### `BufferedIncrementalDecoder.decode` (`<frozen codecs>`)

| Change | Delta |             % | Samples | Caller         | Location      |
| -----: | ----: | ------------: | ------: | -------------- | ------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `decode_bytes` | `__init__.py` |

##### `FileFinder.find_spec` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |             % | Samples | Caller                 | Location                                 |
| -----: | ----: | ------------: | ------: | ---------------------- | ---------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PathFinder._get_spec` | `<frozen importlib._bootstrap_external>` |

##### `FileLoader.get_data` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |      % | Samples | Caller                  | Location                                 |
| ------: | ----: | -----: | ------: | ----------------------- | ---------------------------------------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `SourceLoader.get_code` | `<frozen importlib._bootstrap_external>` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>`)

|  Change | Delta |             % | Samples | Caller     | Location  |
| ------: | ----: | ------------: | ------: | ---------- | --------- |
| +100.0% |    +1 | 33.3% → 50.0% |   1 → 2 | `<module>` | `core.py` |

##### `_stringify_ast` (`parsing.py`)

| Change | Delta |              % | Samples | Caller                           | Location      |
| -----: | ----: | -------------: | ------: | -------------------------------- | ------------- |
| -66.7% |   -16 |         100.0% |  24 → 8 | `assert_equivalent`              | `__init__.py` |
| -61.9% |   -13 | 87.5% → 100.0% |  21 → 8 | `_stringify_ast_with_new_parent` | `parsing.py`  |

##### `_stringify_ast_with_new_parent` (`parsing.py`)

| Change | Delta |      % | Samples | Caller           | Location     |
| -----: | ----: | -----: | ------: | ---------------- | ------------ |
| -65.2% |   -15 | 100.0% |  23 → 8 | `_stringify_ast` | `parsing.py` |

##### `TokenProxy.__next__` (`driver.py`)

| Change | Delta |      % | Samples | Caller                | Location    |
| -----: | ----: | -----: | ------: | --------------------- | ----------- |
| -23.3% |    -7 | 100.0% | 30 → 23 | `Driver.parse_tokens` | `driver.py` |

##### `normalize_invisible_parens` (`linegen.py`)

| Change | Delta |      % | Samples | Caller                     | Location     |
| -----: | ----: | -----: | ------: | -------------------------- | ------------ |
| -31.8% |    -7 | 100.0% | 22 → 15 | `LineGenerator.visit_stmt` | `linegen.py` |

##### `assert_equivalent` (`__init__.py`)

| Change | Delta |      % | Samples | Caller                            | Location      |
| -----: | ----: | -----: | ------: | --------------------------------- | ------------- |
|  -7.1% |    -5 | 100.0% | 70 → 65 | `check_stability_and_equivalence` | `__init__.py` |

##### `generate_tokens` (`tokenize.py`)

|  Change | Delta |             % | Samples | Caller                | Location    |
| ------: | ----: | ------------: | ------: | --------------------- | ----------- |
|  -16.7% |    -4 | 68.6% → 66.7% | 24 → 20 | `TokenProxy.__next__` | `driver.py` |
| removed |    -1 |   2.9% → 0.0% |   1 → 0 | `Driver.parse_tokens` | `driver.py` |

##### `LineGenerator.visit_power` (`linegen.py`)

| Change | Delta |      % | Samples | Caller          | Location   |
| -----: | ----: | -----: | ------: | --------------- | ---------- |
| -11.4% |    -4 | 100.0% | 35 → 31 | `Visitor.visit` | `nodes.py` |

##### `<module>` (`gitignore.py`)

| Change | Delta |      % | Samples | Caller                      | Location                        |
| -----: | ----: | -----: | ------: | --------------------------- | ------------------------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `Line.contains_implicit_multiline_string_with_comments` (`lines.py`)

| Change | Delta |      % | Samples | Caller           | Location     |
| -----: | ----: | -----: | ------: | ---------------- | ------------ |
| -75.0% |    -3 | 100.0% |   4 → 1 | `transform_line` | `linegen.py` |

##### `_compile` (`__init__.py`)

| Change | Delta |      % | Samples | Caller    | Location      |
| -----: | ----: | -----: | ------: | --------- | ------------- |
| -60.0% |    -3 | 100.0% |   5 → 2 | `compile` | `__init__.py` |

##### `compile` (`__init__.py`)

|  Change | Delta |             % | Samples | Caller         | Location        |
| ------: | ----: | ------------: | ------: | -------------- | --------------- |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `<module>`     | `_compat.py`    |
|  -50.0% |    -1 | 40.0% → 50.0% |   2 → 1 | `<module>`     | `tokenize.py`   |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `Specifier`    | `specifiers.py` |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `Version`      | `version.py`    |
|     new |    +1 |  0.0% → 50.0% |   0 → 1 | `_sys_version` | `platform.py`   |

##### `<module>` (`__init__.py`)

| Change | Delta |      % | Samples | Caller                      | Location                        |
| -----: | ----: | -----: | ------: | --------------------------- | ------------------------------- |
|  -7.4% |    -2 | 100.0% | 27 → 25 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `<module>` (`agg.py`)

| Change | Delta |      % | Samples | Caller                      | Location                        |
| -----: | ----: | -----: | ------: | --------------------------- | ------------------------------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `<module>` (`nodes.py`)

| Change | Delta |      % | Samples | Caller                      | Location                        |
| -----: | ----: | -----: | ------: | --------------------------- | ------------------------------- |
| -50.0% |    -2 | 100.0% |   4 → 2 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `Line.comments_after` (`lines.py`)

|  Change | Delta |            % | Samples | Caller                     | Location     |
| ------: | ----: | -----------: | ------: | -------------------------- | ------------ |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `bracket_split_build_line` | `linegen.py` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `hug_power_op`             | `trans.py`   |

##### `LineGenerator.visit_factor` (`linegen.py`)

|  Change | Delta |             % | Samples | Caller          | Location   |
| ------: | ----: | ------------: | ------: | --------------- | ---------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `Visitor.visit` | `nodes.py` |

##### `_LoaderBasics.exec_module` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |      % | Samples | Caller           | Location                        |
| -----: | ----: | -----: | ------: | ---------------- | ------------------------------- |
|  -7.4% |    -2 | 100.0% | 27 → 25 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|  Change | Delta |             % | Samples | Caller                      | Location                                 |
| ------: | ----: | ------------: | ------: | --------------------------- | ---------------------------------------- |
|   -7.4% |    -2 |        100.0% | 27 → 25 | `_LoaderBasics.exec_module` | `<frozen importlib._bootstrap_external>` |
| removed |    -1 |   3.7% → 0.0% |   1 → 0 | `_find_and_load_unlocked`   | `<frozen importlib._bootstrap>`          |
|  +33.3% |    +1 | 11.1% → 16.0% |   3 → 4 | `_handle_fromlist`          | `<frozen importlib._bootstrap>`          |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|  Change | Delta |             % | Samples | Caller                | Location         |
| ------: | ----: | ------------: | ------: | --------------------- | ---------------- |
|  -75.0% |    -3 |  14.8% → 4.0% |   4 → 1 | `<module>`            | `gitignore.py`   |
|   -7.7% |    -2 | 96.3% → 96.0% | 26 → 24 | `<module>`            | `__init__.py`    |
|  -66.7% |    -2 |  11.1% → 4.0% |   3 → 1 | `<module>`            | `agg.py`         |
|   -7.4% |    -2 |        100.0% | 27 → 25 | `_get_module_details` | `<frozen runpy>` |
| removed |    -1 |   3.7% → 0.0% |   1 → 0 | `<module>`            | `backend.py`     |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

| Change | Delta |      % | Samples | Caller           | Location                        |
| -----: | ----: | -----: | ------: | ---------------- | ------------------------------- |
|  -7.4% |    -2 | 100.0% | 27 → 25 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `compile` (`_compiler.py`)

| Change | Delta |      % | Samples | Caller     | Location      |
| -----: | ----: | -----: | ------: | ---------- | ------------- |
| -50.0% |    -2 | 100.0% |   4 → 2 | `_compile` | `__init__.py` |

##### `line_to_string` (`lines.py`)

| Change | Delta |      % | Samples | Caller           | Location     |
| -----: | ----: | -----: | ------: | ---------------- | ------------ |
| -25.0% |    -2 | 100.0% |   8 → 6 | `transform_line` | `linegen.py` |

##### `<module>` (`_compat.py`)

|  Change | Delta |             % | Samples | Caller                      | Location                        |
| ------: | ----: | ------------: | ------: | --------------------------- | ------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `<module>` (`backend.py`)

|  Change | Delta |             % | Samples | Caller                      | Location                        |
| ------: | ----: | ------------: | ------: | --------------------------- | ------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `_get_module_details` (`<frozen runpy>`)

| Change | Delta |      % | Samples | Caller                | Location         |
| -----: | ----: | -----: | ------: | --------------------- | ---------------- |
|  -7.4% |    -2 | 100.0% | 27 → 25 | `_get_module_details` | `<frozen runpy>` |
|  -7.4% |    -2 | 100.0% | 27 → 25 | `run_module`          | `<frozen runpy>` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

| Change | Delta |      % | Samples | Caller                    | Location                        |
| -----: | ----: | -----: | ------: | ------------------------- | ------------------------------- |
|  -7.4% |    -2 | 100.0% | 27 → 25 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `PathFinder._path_importer_cache` (`<frozen importlib._bootstrap_external>`)

|  Change | Delta |             % | Samples | Caller                 | Location                                 |
| ------: | ----: | ------------: | ------: | ---------------------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PathFinder._get_spec` | `<frozen importlib._bootstrap_external>` |

##### `PathFinder.find_spec` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |      % | Samples | Caller       | Location                        |
| -----: | ----: | -----: | ------: | ------------ | ------------------------------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `_find_spec` | `<frozen importlib._bootstrap>` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |      % | Samples | Caller                  | Location                                 |
| -----: | ----: | -----: | ------: | ----------------------- | ---------------------------------------- |
| -10.0% |    -1 | 100.0% |  10 → 9 | `SourceLoader.get_code` | `<frozen importlib._bootstrap_external>` |

##### `_find_spec` (`<frozen importlib._bootstrap>`)

| Change | Delta |      % | Samples | Caller                    | Location                        |
| -----: | ----: | -----: | ------: | ------------------------- | ------------------------------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_format_str_once` (`__init__.py`)

| Change | Delta |             % |   Samples | Callee                               | Location     |
| -----: | ----: | ------------: | --------: | ------------------------------------ | ------------ |
| +25.0% |  +126 | 58.6% → 61.3% | 505 → 631 | `lib2to3_parse`                      | `parsing.py` |
| +30.0% |   +27 | 10.4% → 11.4% |  90 → 117 | `transform_line`                     | `linegen.py` |
| +70.0% |    +7 |   1.2% → 1.7% |   10 → 17 | `EmptyLineTracker.maybe_empty_lines` | `lines.py`   |
|  +3.7% |    +5 | 15.5% → 13.5% | 134 → 139 | `Visitor.visit`                      | `nodes.py`   |
| +66.7% |    +4 |   0.7% → 1.0% |    6 → 10 | `LinesBlock.all_lines`               | `lines.py`   |

##### `<module>` (`__main__.py`)

| Change | Delta |      % |     Samples | Callee         | Location      |
| -----: | ----: | -----: | ----------: | -------------- | ------------- |
| +17.6% |  +166 | 100.0% | 945 → 1,111 | `patched_main` | `__init__.py` |

##### `Command.__call__` (`core.py`)

| Change | Delta |      % |     Samples | Callee         | Location  |
| -----: | ----: | -----: | ----------: | -------------- | --------- |
| +17.6% |  +166 | 100.0% | 945 → 1,111 | `Command.main` | `core.py` |

##### `Command.invoke` (`core.py`)

| Change | Delta |      % |     Samples | Callee           | Location  |
| -----: | ----: | -----: | ----------: | ---------------- | --------- |
| +17.6% |  +166 | 100.0% | 945 → 1,111 | `Context.invoke` | `core.py` |

##### `Command.main` (`core.py`)

| Change | Delta |      % |     Samples | Callee           | Location  |
| -----: | ----: | -----: | ----------: | ---------------- | --------- |
| +17.6% |  +166 | 100.0% | 945 → 1,111 | `Command.invoke` | `core.py` |

##### `Context.invoke` (`core.py`)

| Change | Delta |      % |     Samples | Callee                           | Location        |
| -----: | ----: | -----: | ----------: | -------------------------------- | --------------- |
| +17.6% |  +166 | 100.0% | 945 → 1,111 | `pass_context.<locals>.new_func` | `decorators.py` |

##### `_run_module_code` (`<frozen runpy>`)

| Change | Delta |      % |     Samples | Callee      | Location         |
| -----: | ----: | -----: | ----------: | ----------- | ---------------- |
| +17.6% |  +166 | 100.0% | 945 → 1,111 | `_run_code` | `<frozen runpy>` |

##### `main` (`__init__.py`)

| Change | Delta |      % |     Samples | Callee         | Location      |
| -----: | ----: | -----: | ----------: | -------------- | ------------- |
| +17.6% |  +166 | 100.0% | 945 → 1,111 | `reformat_one` | `__init__.py` |

##### `pass_context.<locals>.new_func` (`decorators.py`)

| Change | Delta |      % |     Samples | Callee | Location      |
| -----: | ----: | -----: | ----------: | ------ | ------------- |
| +17.6% |  +166 | 100.0% | 945 → 1,111 | `main` | `__init__.py` |

##### `patched_main` (`__init__.py`)

| Change | Delta |      % |     Samples | Callee             | Location  |
| -----: | ----: | -----: | ----------: | ------------------ | --------- |
| +17.6% |  +166 | 100.0% | 945 → 1,111 | `Command.__call__` | `core.py` |

##### `reformat_one` (`__init__.py`)

| Change | Delta |              % |     Samples | Callee                 | Location      |
| -----: | ----: | -------------: | ----------: | ---------------------- | ------------- |
| +17.5% |  +165 | 100.0% → 99.9% | 945 → 1,110 | `format_file_in_place` | `__init__.py` |
|    new |    +1 |    0.0% → 0.1% |       0 → 1 | `Cache.write`          | `cache.py`    |

##### `format_file_in_place` (`__init__.py`)

| Change | Delta |              % |     Samples | Callee                 | Location      |
| -----: | ----: | -------------: | ----------: | ---------------------- | ------------- |
| +17.1% |  +162 | 100.0% → 99.7% | 945 → 1,107 | `format_file_contents` | `__init__.py` |
|    new |    +1 |    0.0% → 0.1% |       0 → 1 | `decode_bytes`         | `__init__.py` |

##### `_run_code` (`<frozen runpy>`)

| Change | Delta |             % |     Samples | Callee       | Location         |
| -----: | ----: | ------------: | ----------: | ------------ | ---------------- |
| +17.6% |  +166 | 97.2% → 97.8% | 945 → 1,111 | `<module>`   | `__main__.py`    |
| +16.9% |  +164 |        100.0% | 972 → 1,136 | `run_module` | `<frozen runpy>` |

##### `_run_module_as_main` (`<frozen runpy>`)

| Change | Delta |      % |     Samples | Callee      | Location         |
| -----: | ----: | -----: | ----------: | ----------- | ---------------- |
| +16.9% |  +164 | 100.0% | 972 → 1,136 | `_run_code` | `<frozen runpy>` |

##### `run_module` (`<frozen runpy>`)

| Change | Delta |             % |     Samples | Callee                | Location         |
| -----: | ----: | ------------: | ----------: | --------------------- | ---------------- |
| +17.6% |  +166 | 97.2% → 97.8% | 945 → 1,111 | `_run_module_code`    | `<frozen runpy>` |
|  -7.4% |    -2 |   2.8% → 2.2% |     27 → 25 | `_get_module_details` | `<frozen runpy>` |

##### `format_file_contents` (`__init__.py`)

| Change | Delta |             % |   Samples | Callee                            | Location      |
| -----: | ----: | ------------: | --------: | --------------------------------- | ------------- |
| +18.3% |   +89 | 51.5% → 52.0% | 487 → 576 | `check_stability_and_equivalence` | `__init__.py` |
| +15.9% |   +73 | 48.5% → 48.0% | 458 → 531 | `format_str`                      | `__init__.py` |

##### `Driver.parse_string` (`driver.py`)

| Change | Delta |      % |   Samples | Callee                | Location    |
| -----: | ----: | -----: | --------: | --------------------- | ----------- |
| +25.2% |  +127 | 100.0% | 504 → 631 | `Driver.parse_tokens` | `driver.py` |

##### `Driver.parse_tokens` (`driver.py`)

|  Change | Delta |             % |   Samples | Callee                             | Location      |
| ------: | ----: | ------------: | --------: | ---------------------------------- | ------------- |
|  +27.9% |  +119 | 84.7% → 86.5% | 427 → 546 | `Parser.addtoken`                  | `parse.py`    |
|  -23.3% |    -7 |   6.0% → 3.6% |   30 → 23 | `TokenProxy.__next__`              | `driver.py`   |
|  +20.0% |    +1 |          1.0% |     5 → 6 | `(garbage collector)`              | `<unknown>`   |
|     new |    +1 |   0.0% → 0.2% |     0 → 1 | `Driver._partially_consume_prefix` | `driver.py`   |
| +100.0% |    +1 |   0.2% → 0.3% |     1 → 2 | `Logger.debug`                     | `__init__.py` |

##### `lib2to3_parse` (`parsing.py`)

| Change | Delta |              % |   Samples | Callee                | Location    |
| -----: | ----: | -------------: | --------: | --------------------- | ----------- |
| +25.2% |  +127 | 99.8% → 100.0% | 504 → 631 | `Driver.parse_string` | `driver.py` |

##### `Parser.addtoken` (`parse.py`)

| Change | Delta |             % |   Samples | Callee             | Location   |
| -----: | ----: | ------------: | --------: | ------------------ | ---------- |
| +29.0% |  +116 | 93.7% → 94.5% | 400 → 516 | `Parser._addtoken` | `parse.py` |
| +50.0% |    +1 |          0.5% |     2 → 3 | `Parser.classify`  | `parse.py` |

##### `Parser._addtoken` (`parse.py`)

|  Change | Delta |             % |   Samples | Callee                | Location    |
| ------: | ----: | ------------: | --------: | --------------------- | ----------- |
|  +36.9% |   +76 | 50.9% → 54.1% | 206 → 282 | `(garbage collector)` | `<unknown>` |
| +122.2% |   +22 |   4.4% → 7.7% |   18 → 40 | `Parser.pop`          | `parse.py`  |
|  +22.7% |    +5 |   5.4% → 5.2% |   22 → 27 | `Parser.shift`        | `parse.py`  |
|  +50.0% |    +3 |   1.5% → 1.7% |     6 → 9 | `Parser.push`         | `parse.py`  |

##### `assert_stable` (`__init__.py`)

| Change | Delta |             % |   Samples | Callee             | Location      |
| -----: | ----: | ------------: | --------: | ------------------ | ------------- |
| +23.2% |   +95 | 99.3% → 99.6% | 409 → 504 | `_format_str_once` | `__init__.py` |

##### `check_stability_and_equivalence` (`__init__.py`)

| Change | Delta |             % |   Samples | Callee              | Location      |
| -----: | ----: | ------------: | --------: | ------------------- | ------------- |
| +22.8% |   +94 | 84.6% → 87.8% | 412 → 506 | `assert_stable`     | `__init__.py` |
|  -7.1% |    -5 | 14.4% → 11.3% |   70 → 65 | `assert_equivalent` | `__init__.py` |

##### `format_str` (`__init__.py`)

| Change | Delta |     % |   Samples | Callee             | Location      |
| -----: | ----: | ----: | --------: | ------------------ | ------------- |
| +15.9% |   +72 | 98.9% | 453 → 525 | `_format_str_once` | `__init__.py` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>`)

| Change | Delta |      % | Samples | Callee                      | Location                        |
| -----: | ----: | -----: | ------: | --------------------------- | ------------------------------- |
| +33.3% |    +1 | 100.0% |   3 → 4 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `_stringify_ast` (`parsing.py`)

| Change | Delta |              % | Samples | Callee                           | Location     |
| -----: | ----: | -------------: | ------: | -------------------------------- | ------------ |
| -65.2% |   -15 | 95.8% → 100.0% |  23 → 8 | `_stringify_ast_with_new_parent` | `parsing.py` |

##### `_stringify_ast_with_new_parent` (`parsing.py`)

| Change | Delta |              % | Samples | Callee           | Location     |
| -----: | ----: | -------------: | ------: | ---------------- | ------------ |
| -61.9% |   -13 | 91.3% → 100.0% |  21 → 8 | `_stringify_ast` | `parsing.py` |

##### `TokenProxy.__next__` (`driver.py`)

| Change | Delta |             % | Samples | Callee             | Location      |
| -----: | ----: | ------------: | ------: | ------------------ | ------------- |
| -16.7% |    -4 | 80.0% → 87.0% | 24 → 20 | `generate_tokens`  | `tokenize.py` |
| -66.7% |    -2 |  10.0% → 4.3% |   3 → 1 | `Parser._addtoken` | `parse.py`    |

##### `normalize_invisible_parens` (`linegen.py`)

| Change | Delta |             % | Samples | Callee                | Location   |
| -----: | ----: | ------------: | ------: | --------------------- | ---------- |
| -11.1% |    -1 | 40.9% → 53.3% |   9 → 8 | `wrap_in_parentheses` | `nodes.py` |

##### `assert_equivalent` (`__init__.py`)

| Change | Delta |             % | Samples | Callee           | Location     |
| -----: | ----: | ------------: | ------: | ---------------- | ------------ |
| -66.7% |   -16 | 34.3% → 12.3% |  24 → 8 | `_stringify_ast` | `parsing.py` |
| +30.0% |   +12 | 57.1% → 80.0% | 40 → 52 | `parse_ast`      | `parsing.py` |

##### `generate_tokens` (`tokenize.py`)

| Change | Delta |            % | Samples | Callee                | Location      |
| -----: | ----: | -----------: | ------: | --------------------- | ------------- |
| -85.7% |    -6 | 20.0% → 3.3% |   7 → 1 | `(garbage collector)` | `<unknown>`   |
|    new |    +2 |  0.0% → 6.7% |   0 → 2 | `is_fstring_start`    | `tokenize.py` |

##### `LineGenerator.visit_power` (`linegen.py`)

|  Change | Delta |             % | Samples | Callee                        | Location      |
| ------: | ----: | ------------: | ------: | ----------------------------- | ------------- |
|  +50.0% |    +1 |   5.7% → 9.7% |   2 → 3 | `(garbage collector)`         | `<unknown>`   |
|   -3.6% |    -1 | 80.0% → 87.1% | 28 → 27 | `LineGenerator.visit_default` | `linegen.py`  |
| removed |    -1 |   2.9% → 0.0% |   1 → 0 | `normalize_trailing_prefix`   | `comments.py` |

##### `<module>` (`gitignore.py`)

| Change | Delta |      % | Samples | Callee           | Location                        |
| -----: | ----: | -----: | ------: | ---------------- | ------------------------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `Line.contains_implicit_multiline_string_with_comments` (`lines.py`)

|  Change | Delta |            % | Samples | Callee                | Location    |
| ------: | ----: | -----------: | ------: | --------------------- | ----------- |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `(garbage collector)` | `<unknown>` |

##### `_compile` (`__init__.py`)

| Change | Delta |              % | Samples | Callee    | Location       |
| -----: | ----: | -------------: | ------: | --------- | -------------- |
| -50.0% |    -2 | 80.0% → 100.0% |   4 → 2 | `compile` | `_compiler.py` |

##### `compile` (`__init__.py`)

| Change | Delta |      % | Samples | Callee     | Location      |
| -----: | ----: | -----: | ------: | ---------- | ------------- |
| -60.0% |    -3 | 100.0% |   5 → 2 | `_compile` | `__init__.py` |

##### `<module>` (`__init__.py`)

| Change | Delta |             % | Samples | Callee                  | Location                        |
| -----: | ----: | ------------: | ------: | ----------------------- | ------------------------------- |
|  -7.7% |    -2 | 96.3% → 96.0% | 26 → 24 | `_find_and_load`        | `<frozen importlib._bootstrap>` |
|    new |    +1 |   0.0% → 4.0% |   0 → 1 | `python_implementation` | `platform.py`                   |

##### `<module>` (`agg.py`)

| Change | Delta |      % | Samples | Callee           | Location                        |
| -----: | ----: | -----: | ------: | ---------------- | ------------------------------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `<module>` (`nodes.py`)

|  Change | Delta |            % | Samples | Callee           | Location                        |
| ------: | ----: | -----------: | ------: | ---------------- | ------------------------------- |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `LineGenerator.visit_factor` (`linegen.py`)

|  Change | Delta |             % | Samples | Callee                        | Location     |
| ------: | ----: | ------------: | ------: | ----------------------------- | ------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `LineGenerator.visit_default` | `linegen.py` |

##### `_LoaderBasics.exec_module` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |      % | Samples | Callee                      | Location                        |
| -----: | ----: | -----: | ------: | --------------------------- | ------------------------------- |
|  -7.4% |    -2 | 100.0% | 27 → 25 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|  Change | Delta |            % | Samples | Callee     | Location       |
| ------: | ----: | -----------: | ------: | ---------- | -------------- |
|  -75.0% |    -3 | 14.8% → 4.0% |   4 → 1 | `<module>` | `gitignore.py` |
|   -7.4% |    -2 |       100.0% | 27 → 25 | `<module>` | `__init__.py`  |
|  -66.7% |    -2 | 11.1% → 4.0% |   3 → 1 | `<module>` | `agg.py`       |
|  -50.0% |    -2 | 14.8% → 8.0% |   4 → 2 | `<module>` | `nodes.py`     |
| removed |    -1 |  3.7% → 0.0% |   1 → 0 | `<module>` | `_compat.py`   |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

| Change | Delta |      % | Samples | Callee                    | Location                        |
| -----: | ----: | -----: | ------: | ------------------------- | ------------------------------- |
|  -7.4% |    -2 | 100.0% | 27 → 25 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|  Change | Delta |           % | Samples | Callee                      | Location                        |
| ------: | ----: | ----------: | ------: | --------------------------- | ------------------------------- |
|   -7.4% |    -2 |      100.0% | 27 → 25 | `_load_unlocked`            | `<frozen importlib._bootstrap>` |
| removed |    -1 | 3.7% → 0.0% |   1 → 0 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |
|  -50.0% |    -1 | 7.4% → 4.0% |   2 → 1 | `_find_spec`                | `<frozen importlib._bootstrap>` |

##### `compile` (`_compiler.py`)

|  Change | Delta |              % | Samples | Callee  | Location       |
| ------: | ----: | -------------: | ------: | ------- | -------------- |
| removed |    -1 |   25.0% → 0.0% |   1 → 0 | `_code` | `_compiler.py` |
|  -33.3% |    -1 | 75.0% → 100.0% |   3 → 2 | `parse` | `_parser.py`   |

##### `line_to_string` (`lines.py`)

|  Change | Delta |             % | Samples | Callee         | Location   |
| ------: | ----: | ------------: | ------: | -------------- | ---------- |
| +300.0% |    +3 | 12.5% → 66.7% |   1 → 4 | `Line.__str__` | `lines.py` |

##### `<module>` (`_compat.py`)

|  Change | Delta |             % | Samples | Callee    | Location      |
| ------: | ----: | ------------: | ------: | --------- | ------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `compile` | `__init__.py` |

##### `<module>` (`backend.py`)

|  Change | Delta |             % | Samples | Callee           | Location                        |
| ------: | ----: | ------------: | ------: | ---------------- | ------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `_get_module_details` (`<frozen runpy>`)

| Change | Delta |      % | Samples | Callee                | Location                        |
| -----: | ----: | -----: | ------: | --------------------- | ------------------------------- |
|  -7.4% |    -2 | 100.0% | 27 → 25 | `_find_and_load`      | `<frozen importlib._bootstrap>` |
|  -7.4% |    -2 | 100.0% | 27 → 25 | `_get_module_details` | `<frozen runpy>`                |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

| Change | Delta |      % | Samples | Callee                      | Location                                 |
| -----: | ----: | -----: | ------: | --------------------------- | ---------------------------------------- |
|  -7.4% |    -2 | 100.0% | 27 → 25 | `_LoaderBasics.exec_module` | `<frozen importlib._bootstrap_external>` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

| Change | Delta |             % | Samples | Callee                | Location    |
| -----: | ----: | ------------: | ------: | --------------------- | ----------- |
| -50.0% |    -1 | 20.0% → 11.1% |   2 → 1 | `(garbage collector)` | `<unknown>` |

##### `_find_spec` (`<frozen importlib._bootstrap>`)

| Change | Delta |      % | Samples | Callee                 | Location                                 |
| -----: | ----: | -----: | ------: | ---------------------- | ---------------------------------------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `PathFinder.find_spec` | `<frozen importlib._bootstrap_external>` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

Common call stack: `format_file_contents` (`__init__.py`) ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code` ← `run_module` ← `_run_code` ← `_run_module_as_main`

|  Change | Delta |             % |   Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ------: | ----: | ------------: | --------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  +39.4% |   +78 | 20.4% → 24.3% | 198 → 276 | `(garbage collector)` ← `Parser._addtoken` (`parse.py`) ← `Parser.addtoken` ← `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  +51.1% |   +23 |   4.6% → 6.0% |   45 → 68 | `(garbage collector)` ← `Line.clone` (`lines.py`) ← `hug_power_op` (`trans.py`) ← `_hugging_power_ops_line_to_string` (`linegen.py`) ← `transform_line` ← `run_transformer` ← `transform_line` ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| +283.3% |   +17 |   0.6% → 2.0% |    6 → 23 | `Parser.pop` (`parse.py`) ← `Parser._addtoken` ← `Parser.addtoken` ← `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  +46.2% |   +12 |   2.7% → 3.3% |   26 → 38 | `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  +23.7% |    +9 |   3.9% → 4.1% |   38 → 47 | `parse` (`ast.py`) ← `_parse_single_version` (`parsing.py`) ← `parse_ast` ← `assert_equivalent` (`__init__.py`) ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|     new |    +7 |   0.0% → 0.6% |     0 → 7 | `Leaf.prefix` (`pytree.py`) ← `Leaf.clone` ← `hug_power_op` (`trans.py`) ← `_hugging_power_ops_line_to_string` (`linegen.py`) ← `transform_line` ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|   +7.1% |    +7 |  10.2% → 9.3% |  99 → 106 | `Parser._addtoken` (`parse.py`) ← `Parser.addtoken` ← `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| +500.0% |    +5 |   0.1% → 0.5% |     1 → 6 | `LinesBlock.all_lines` (`lines.py`) ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  +71.4% |    +5 |   0.7% → 1.1% |    7 → 12 | `generate_tokens` (`tokenize.py`) ← `TokenProxy.__next__` (`driver.py`) ← `Driver.parse_tokens` ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|     new |    +4 |   0.0% → 0.4% |     0 → 4 | `EmptyLineTracker.maybe_empty_lines` (`lines.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|     new |    +4 |   0.0% → 0.4% |     0 → 4 | `convert` (`pytree.py`) ← `Parser.pop` (`parse.py`) ← `Parser._addtoken` ← `Parser.addtoken` ← `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|   +6.8% |    +4 |   6.1% → 5.5% |   59 → 63 | `get_features_used` (`__init__.py`) ← `detect_target_versions` ← `_format_str_once` ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|     new |    +4 |   0.0% → 0.4% |     0 → 4 | `whitespace` (`nodes.py`) ← `Line.append` (`lines.py`) ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_simple_stmt` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` |
| +150.0% |    +3 |   0.2% → 0.4% |     2 → 5 | `(garbage collector)` ← `catch_warnings.__exit__` (`_py_warnings.py`) ← `_parse_single_version` (`parsing.py`) ← `parse_ast` ← `assert_equivalent` (`__init__.py`) ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|   +6.1% |    +3 |   5.0% → 4.6% |   49 → 52 | `Parser._addtoken` (`parse.py`) ← `Parser.addtoken` ← `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|     new |    +3 |   0.0% → 0.3% |     0 → 3 | `Parser.classify` (`parse.py`) ← `Parser.addtoken` ← `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| +300.0% |    +3 |   0.1% → 0.4% |     1 → 4 | `Parser.shift` (`parse.py`) ← `Parser._addtoken` ← `Parser.addtoken` ← `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|     new |    +3 |   0.0% → 0.3% |     0 → 3 | `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  +42.9% |    +3 |   0.7% → 0.9% |    7 → 10 | `convert_one_fmt_off_pair` (`comments.py`) ← `normalize_fmt_off` ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| +200.0% |    +2 |   0.1% → 0.3% |     1 → 3 | `(garbage collector)` ← `Line.__str__` (`lines.py`) ← `line_to_string` ← `transform_line` (`linegen.py`) ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |

### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

Common call stack: `format_file_contents` (`__init__.py`) ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code` ← `run_module` ← `_run_code` ← `_run_module_as_main`

|  Change | Delta |           % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
|  -85.7% |    -6 | 0.7% → 0.1% |   7 → 1 | `line_to_string` (`lines.py`) ← `transform_line` (`linegen.py`) ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  -83.3% |    -5 | 0.6% → 0.1% |   6 → 1 | `_stringify_ast` (`parsing.py`) ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `assert_equivalent` (`__init__.py`) ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  -50.0% |    -5 | 1.0% → 0.4% |  10 → 5 | `generate_tokens` (`tokenize.py`) ← `TokenProxy.__next__` (`driver.py`) ← `Driver.parse_tokens` ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  -80.0% |    -4 | 0.5% → 0.1% |   5 → 1 | `(garbage collector)` ← `generate_tokens` (`tokenize.py`) ← `TokenProxy.__next__` (`driver.py`) ← `Driver.parse_tokens` ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| removed |    -4 | 0.4% → 0.0% |   4 → 0 | `(garbage collector)` ← `hug_power_op` (`trans.py`) ← `_hugging_power_ops_line_to_string` (`linegen.py`) ← `transform_line` ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| removed |    -3 | 0.3% → 0.0% |   3 → 0 | `Line.append` (`lines.py`) ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| removed |    -3 | 0.3% → 0.0% |   3 → 0 | `_stringify_ast` (`parsing.py`) ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `assert_equivalent` (`__init__.py`) ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  -60.0% |    -3 | 0.5% → 0.2% |   5 → 2 | `convert_one_fmt_off_pair` (`comments.py`) ← `normalize_fmt_off` ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|   -9.1% |    -3 | 3.4% → 2.6% | 33 → 30 | `get_features_used` (`__init__.py`) ← `detect_target_versions` ← `_format_str_once` ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `(garbage collector)` ← `Line.contains_uncollapsable_type_comments` (`lines.py`) ← `transform_line` (`linegen.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  -25.0% |    -2 | 0.8% → 0.5% |   8 → 6 | `(garbage collector)` ← `Parser._addtoken` (`parse.py`) ← `Parser.addtoken` ← `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  -50.0% |    -2 | 0.4% → 0.2% |   4 → 2 | `(garbage collector)` ← `__create_fn__.<locals>.__init__` (`<string>`) ← `EmptyLineTracker.maybe_empty_lines` (`lines.py`) ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `(garbage collector)` ← `generate_tokens` (`tokenize.py`) ← `TokenProxy.__next__` (`driver.py`) ← `Driver.parse_tokens` ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `LineGenerator.visit_power` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_simple_stmt` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                 |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `Parser.classify` (`parse.py`) ← `Parser.addtoken` ← `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  -40.0% |    -2 | 0.5% → 0.3% |   5 → 3 | `Parser.pop` (`parse.py`) ← `Parser._addtoken` ← `Parser.addtoken` ← `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  -16.7% |    -2 | 1.2% → 0.9% | 12 → 10 | `Parser.shift` (`parse.py`) ← `Parser._addtoken` ← `Parser.addtoken` ← `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `TokenProxy.__next__` (`driver.py`) ← `Driver.parse_tokens` ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                             |
