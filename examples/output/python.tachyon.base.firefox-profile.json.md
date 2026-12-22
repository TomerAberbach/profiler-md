# Sampling profile

Collected 1,804 samples in a 2.96s recording.

| Category          |     % | Samples |
| ----------------- | ----: | ------: |
| Ours              | 66.9% |   1,207 |
| Garbage collector | 33.0% |     595 |
| Standard library  |  0.1% |       2 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── 1,804 samples (100.0%) _run_module_as_main at <frozen runpy>
    └── 1,804 samples (100.0%) _run_code
        ├── … 1,788 samples (99.1%) format_file_contents at __init__.py
        │   ├── 925 samples (51.3%) check_stability_and_equivalence
        │   │   ├── 839 samples (46.5%) assert_stable
        │   │   │   └── 832 samples (46.1%) _format_str_once
        │   │   │       ├── … 599 samples (33.2%, self 0.6%) Driver.parse_tokens at driver.py
        │   │   │       │   ├── 565 samples (31.3%) Parser.addtoken at parse.py
        │   │   │       │   │   └── 553 samples (30.7%, self 4.5%, self 13.0% globally) Parser._addtoken
        │   │   │       │   │       ├── 423 samples (23.4%, self 33.0% globally) (garbage collector)
        │   │   │       │   │       ├── 32 samples (1.8%, self 0.7%, self 1.4% globally) Parser.pop
        │   │   │       │   │       │   └── 19 samples (1.1%, self 0.8%) convert at pytree.py
        │   │   │       │   │       └── 17 samples (0.9%) 2 more callees, led by (0.8%) Parser.shift
        │   │   │       │   └── 23 samples (1.3%) 2 more callees, led by (1.2%) TokenProxy.__next__
        │   │   │       └── 226 samples (12.5%) 6 more callees, led by (8.0%) Visitor.visit at nodes.py
        │   │   └── 79 samples (4.4%, self 0.7%) assert_equivalent
        │   │       ├── … 46 samples (2.5%) parse at ast.py
        │   │       └── 17 samples (0.9%, self 0.8%) _stringify_ast at parsing.py
        │   └── 863 samples (47.8%) format_str
        │       └── 858 samples (47.6%) _format_str_once
        │           ├── 306 samples (17.0%, self 2.4%) Visitor.visit at nodes.py
        │           │   ├── … 159 samples (8.8%, self 0.6%) LineGenerator.visit_default at linegen.py
        │           │   │   ├── 116 samples (6.4%, self 0.8%, self 2.2% globally) Line.append at lines.py
        │           │   │   │   ├── 50 samples (2.8%, self 1.8%) whitespace at nodes.py
        │           │   │   │   │   └── 17 samples (0.9%) Base.prev_sibling at pytree.py
        │           │   │   │   ├── 37 samples (2.1%, self 1.9%, self 2.7% globally) BracketTracker.mark at brackets.py
        │           │   │   │   └── 14 samples (0.8%) 2 more callees, led by (0.6%) Line.is_complex_subscript
        │           │   │   ├── 10 samples (0.6%) Visitor.visit_default at nodes.py
        │           │   │   └── 22 samples (1.2%) 2 more callees, led by (1.2%) generate_comments at comments.py
        │           │   └── 103 samples (5.7%) 8 more callees, led by (2.8%) (garbage collector)
        │           ├── … 286 samples (15.9%, self 1.4%, self 2.1% globally) Driver.parse_tokens at driver.py
        │           │   ├── 34 samples (1.9%) TokenProxy.__next__
        │           │   │   └── 30 samples (1.7%, self 1.3%, self 2.8% globally) generate_tokens at tokenize.py
        │           │   └── 226 samples (12.5%) 4 more callees, led by (11.6%) Parser.addtoken at parse.py
        │           ├── 145 samples (8.0%) detect_target_versions
        │           │   └── 145 samples (8.0%, self 7.6%, self 9.8% globally) get_features_used
        │           ├── 13 samples (0.7%) normalize_fmt_off at comments.py
        │           │   └── 13 samples (0.7%, self 0.7%) convert_one_fmt_off_pair
        │           └── 101 samples (5.6%) 3 more callees, led by (3.9%) transform_line at linegen.py
        └── … 10 samples (0.6%) _FuncBuilder.add_fns_to_class at dataclasses.py
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Samples | Function                            | Location      |
| ----: | ------: | ----------------------------------- | ------------- |
| 33.0% |     595 | `(garbage collector)`               | `<unknown>`   |
| 13.0% |     235 | `Parser._addtoken`                  | `parse.py`    |
|  9.8% |     176 | `get_features_used`                 | `__init__.py` |
|  2.9% |      53 | `Visitor.visit`                     | `nodes.py`    |
|  2.8% |      51 | `generate_tokens`                   | `tokenize.py` |
|  2.7% |      48 | `BracketTracker.mark`               | `brackets.py` |
|  2.5% |      46 | `parse`                             | `ast.py`      |
|  2.2% |      39 | `Line.append`                       | `lines.py`    |
|  2.1% |      37 | `Driver.parse_tokens`               | `driver.py`   |
|  2.0% |      36 | `whitespace`                        | `nodes.py`    |
|  1.4% |      25 | `Parser.pop`                        | `parse.py`    |
|  1.2% |      21 | `convert`                           | `pytree.py`   |
|  0.9% |      17 | `Line.__str__`                      | `lines.py`    |
|  0.9% |      16 | `LineGenerator.visit_default`       | `linegen.py`  |
|  0.8% |      15 | `Visitor.visit_default`             | `nodes.py`    |
|  0.8% |      15 | `_hugging_power_ops_line_to_string` | `linegen.py`  |
|  0.8% |      15 | `_stringify_ast`                    | `parsing.py`  |
|  0.8% |      15 | `convert_one_fmt_off_pair`          | `comments.py` |
|  0.8% |      15 | `normalize_invisible_parens`        | `linegen.py`  |
|  0.8% |      14 | `Leaf.prefix`                       | `pytree.py`   |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Ours

|     % | Samples | Function                            | Location      |
| ----: | ------: | ----------------------------------- | ------------- |
| 13.0% |     235 | `Parser._addtoken`                  | `parse.py`    |
|  9.8% |     176 | `get_features_used`                 | `__init__.py` |
|  2.9% |      53 | `Visitor.visit`                     | `nodes.py`    |
|  2.8% |      51 | `generate_tokens`                   | `tokenize.py` |
|  2.7% |      48 | `BracketTracker.mark`               | `brackets.py` |
|  2.5% |      46 | `parse`                             | `ast.py`      |
|  2.2% |      39 | `Line.append`                       | `lines.py`    |
|  2.1% |      37 | `Driver.parse_tokens`               | `driver.py`   |
|  2.0% |      36 | `whitespace`                        | `nodes.py`    |
|  1.4% |      25 | `Parser.pop`                        | `parse.py`    |
|  1.2% |      21 | `convert`                           | `pytree.py`   |
|  0.9% |      17 | `Line.__str__`                      | `lines.py`    |
|  0.9% |      16 | `LineGenerator.visit_default`       | `linegen.py`  |
|  0.8% |      15 | `Visitor.visit_default`             | `nodes.py`    |
|  0.8% |      15 | `_hugging_power_ops_line_to_string` | `linegen.py`  |
|  0.8% |      15 | `_stringify_ast`                    | `parsing.py`  |
|  0.8% |      15 | `convert_one_fmt_off_pair`          | `comments.py` |
|  0.8% |      15 | `normalize_invisible_parens`        | `linegen.py`  |
|  0.8% |      14 | `Leaf.prefix`                       | `pytree.py`   |
|  0.8% |      14 | `_format_str_once`                  | `__init__.py` |

##### Garbage collector

|     % | Samples | Function              | Location    |
| ----: | ------: | --------------------- | ----------- |
| 33.0% |     595 | `(garbage collector)` | `<unknown>` |

#### Lines

Lines with the largest contribution to each function's self samples.

##### `Parser._addtoken` (`parse.py`)

|     % | Samples | Location       |
| ----: | ------: | -------------- |
| 19.1% |      45 | `parse.py:293` |
| 14.9% |      35 | `parse.py:328` |
| 12.3% |      29 | `parse.py:311` |
| 11.5% |      27 | `parse.py:305` |
| 10.2% |      24 | `parse.py:297` |

##### `get_features_used` (`__init__.py`)

|     % | Samples | Location           |
| ----: | ------: | ------------------ |
| 29.0% |      51 | `__init__.py:1367` |
| 14.2% |      25 | `__init__.py:1386` |
| 13.6% |      24 | `__init__.py:1335` |
| 10.8% |      19 | `__init__.py:1424` |
|  8.0% |      14 | `__init__.py:1440` |

##### `Visitor.visit` (`nodes.py`)

|     % | Samples | Location       |
| ----: | ------: | -------------- |
| 37.7% |      20 | `nodes.py:183` |
| 32.1% |      17 | `nodes.py:181` |
| 18.9% |      10 | `nodes.py:185` |
|  7.5% |       4 | `nodes.py:182` |
|  3.8% |       2 | `nodes.py:163` |

##### `generate_tokens` (`tokenize.py`)

|     % | Samples | Location          |
| ----: | ------: | ----------------- |
| 17.6% |       9 | `tokenize.py:624` |
| 11.8% |       6 | `tokenize.py:875` |
| 11.8% |       6 | `tokenize.py:878` |
|  9.8% |       5 | `tokenize.py:739` |
|  7.8% |       4 | `tokenize.py:877` |

##### `BracketTracker.mark` (`brackets.py`)

|     % | Samples | Location          |
| ----: | ------: | ----------------- |
| 62.5% |      30 | `brackets.py:112` |
| 16.7% |       8 | `brackets.py:101` |
| 10.4% |       5 | `brackets.py:121` |
|  6.3% |       3 | `brackets.py:114` |
|  2.1% |       1 | `brackets.py:100` |

##### `parse` (`ast.py`)

|      % | Samples | Location    |
| -----: | ------: | ----------- |
| 100.0% |      46 | `ast.py:46` |

##### `Line.append` (`lines.py`)

|     % | Samples | Location       |
| ----: | ------: | -------------- |
| 53.8% |      21 | `lines.py:89`  |
| 20.5% |       8 | `lines.py:95`  |
| 15.4% |       6 | `lines.py:79`  |
|  7.7% |       3 | `lines.py:86`  |
|  2.6% |       1 | `lines.py:101` |

##### `Driver.parse_tokens` (`driver.py`)

|     % | Samples | Location        |
| ----: | ------: | --------------- |
| 48.6% |      18 | `driver.py:162` |
| 16.2% |       6 | `driver.py:128` |
| 10.8% |       4 | `driver.py:167` |
|  5.4% |       2 | `driver.py:152` |
|  5.4% |       2 | `driver.py:161` |

##### `whitespace` (`nodes.py`)

|     % | Samples | Location       |
| ----: | ------: | -------------- |
| 47.2% |      17 | `nodes.py:226` |
| 25.0% |       9 | `nodes.py:287` |
| 22.2% |       8 | `nodes.py:223` |
|  2.8% |       1 | `nodes.py:229` |
|  2.8% |       1 | `nodes.py:365` |

##### `Parser.pop` (`parse.py`)

|     % | Samples | Location       |
| ----: | ------: | -------------- |
| 56.0% |      14 | `parse.py:408` |
| 20.0% |       5 | `parse.py:404` |
| 12.0% |       3 | `parse.py:407` |
|  8.0% |       2 | `parse.py:406` |
|  4.0% |       1 | `parse.py:403` |

##### `convert` (`pytree.py`)

|     % | Samples | Location        |
| ----: | ------: | --------------- |
| 81.0% |      17 | `pytree.py:501` |
|  9.5% |       2 | `pytree.py:495` |
|  9.5% |       2 | `pytree.py:503` |

##### `Line.__str__` (`lines.py`)

|     % | Samples | Location       |
| ----: | ------: | -------------- |
| 41.2% |       7 | `lines.py:501` |
| 35.3% |       6 | `lines.py:499` |
| 23.5% |       4 | `lines.py:500` |

##### `LineGenerator.visit_default` (`linegen.py`)

|     % | Samples | Location         |
| ----: | ------: | ---------------- |
| 37.5% |       6 | `linegen.py:158` |
| 25.0% |       4 | `linegen.py:155` |
| 18.8% |       3 | `linegen.py:156` |
|  6.3% |       1 | `linegen.py:134` |
|  6.3% |       1 | `linegen.py:136` |

##### `Visitor.visit_default` (`nodes.py`)

|     % | Samples | Location       |
| ----: | ------: | -------------- |
| 53.3% |       8 | `nodes.py:187` |
| 46.7% |       7 | `nodes.py:191` |

##### `_hugging_power_ops_line_to_string` (`linegen.py`)

|      % | Samples | Location         |
| -----: | ------: | ---------------- |
| 100.0% |      15 | `linegen.py:596` |

##### `_stringify_ast` (`parsing.py`)

|     % | Samples | Location         |
| ----: | ------: | ---------------- |
| 46.7% |       7 | `parsing.py:214` |
| 20.0% |       3 | `parsing.py:197` |
| 20.0% |       3 | `parsing.py:217` |
| 13.3% |       2 | `parsing.py:185` |

##### `convert_one_fmt_off_pair` (`comments.py`)

|     % | Samples | Location          |
| ----: | ------: | ----------------- |
| 93.3% |      14 | `comments.py:184` |
|  6.7% |       1 | `comments.py:186` |

##### `normalize_invisible_parens` (`linegen.py`)

|     % | Samples | Location          |
| ----: | ------: | ----------------- |
| 40.0% |       6 | `linegen.py:1384` |
| 40.0% |       6 | `linegen.py:1432` |
| 13.3% |       2 | `linegen.py:1437` |
|  6.7% |       1 | `linegen.py:1408` |

##### `Leaf.prefix` (`pytree.py`)

|     % | Samples | Location        |
| ----: | ------: | --------------- |
| 92.9% |      13 | `pytree.py:482` |
|  7.1% |       1 | `pytree.py:480` |

##### `_format_str_once` (`__init__.py`)

|     % | Samples | Location           |
| ----: | ------: | ------------------ |
| 42.9% |       6 | `__init__.py:1268` |
| 21.4% |       3 | `__init__.py:1270` |
| 14.3% |       2 | `__init__.py:1271` |
|  7.1% |       1 | `__init__.py:1274` |
|  7.1% |       1 | `__init__.py:1279` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `(garbage collector)` (`<unknown>`)

|     % | Samples | Caller                        | Location     |
| ----: | ------: | ----------------------------- | ------------ |
| 72.4% |     431 | `Parser._addtoken`            | `parse.py`   |
|  8.4% |      50 | `Visitor.visit`               | `nodes.py`   |
|  4.9% |      29 | `LineGenerator.visit_default` | `linegen.py` |
|  2.0% |      12 | `Base.__new__`                | `pytree.py`  |
|  2.0% |      12 | `Driver.parse_tokens`         | `driver.py`  |

##### `Parser._addtoken` (`parse.py`)

|     % | Samples | Caller                | Location      |
| ----: | ------: | --------------------- | ------------- |
| 96.2% |     226 | `Parser.addtoken`     | `parse.py`    |
|  1.7% |       4 | `Driver.parse_tokens` | `driver.py`   |
|  1.3% |       3 | `TokenProxy.__next__` | `driver.py`   |
|  0.9% |       2 | `Logger.debug`        | `__init__.py` |

##### `get_features_used` (`__init__.py`)

|      % | Samples | Caller                   | Location      |
| -----: | ------: | ------------------------ | ------------- |
| 100.0% |     176 | `detect_target_versions` | `__init__.py` |

##### `Visitor.visit` (`nodes.py`)

|     % | Samples | Caller                        | Location     |
| ----: | ------: | ----------------------------- | ------------ |
| 88.7% |      47 | `Visitor.visit_default`       | `nodes.py`   |
|  9.4% |       5 | `LineGenerator.visit_stmt`    | `linegen.py` |
|  1.9% |       1 | `LineGenerator.visit_funcdef` | `linegen.py` |

##### `generate_tokens` (`tokenize.py`)

|     % | Samples | Caller                | Location    |
| ----: | ------: | --------------------- | ----------- |
| 80.4% |      41 | `TokenProxy.__next__` | `driver.py` |
| 19.6% |      10 | `Parser.addtoken`     | `parse.py`  |

##### `BracketTracker.mark` (`brackets.py`)

|     % | Samples | Caller                               | Location     |
| ----: | ------: | ------------------------------------ | ------------ |
| 95.8% |      46 | `Line.append`                        | `lines.py`   |
|  2.1% |       1 | `EmptyLineTracker.maybe_empty_lines` | `lines.py`   |
|  2.1% |       1 | `normalize_invisible_parens`         | `linegen.py` |

##### `parse` (`ast.py`)

|      % | Samples | Caller                  | Location     |
| -----: | ------: | ----------------------- | ------------ |
| 100.0% |      46 | `_parse_single_version` | `parsing.py` |

##### `Line.append` (`lines.py`)

|      % | Samples | Caller                        | Location     |
| -----: | ------: | ----------------------------- | ------------ |
| 100.0% |      39 | `LineGenerator.visit_default` | `linegen.py` |

##### `Driver.parse_tokens` (`driver.py`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |      37 | `Driver.parse_string` | `driver.py` |

##### `whitespace` (`nodes.py`)

|     % | Samples | Caller                               | Location   |
| ----: | ------: | ------------------------------------ | ---------- |
| 94.4% |      34 | `Line.append`                        | `lines.py` |
|  2.8% |       1 | `EmptyLineTracker.maybe_empty_lines` | `lines.py` |
|  2.8% |       1 | `Visitor.visit`                      | `nodes.py` |

##### `Parser.pop` (`parse.py`)

|      % | Samples | Caller             | Location   |
| -----: | ------: | ------------------ | ---------- |
| 100.0% |      25 | `Parser._addtoken` | `parse.py` |

##### `convert` (`pytree.py`)

|     % | Samples | Caller         | Location   |
| ----: | ------: | -------------- | ---------- |
| 81.0% |      17 | `Parser.pop`   | `parse.py` |
| 19.0% |       4 | `Parser.shift` | `parse.py` |

##### `Line.__str__` (`lines.py`)

|     % | Samples | Caller            | Location     |
| ----: | ------: | ----------------- | ------------ |
| 76.5% |      13 | `line_to_string`  | `lines.py`   |
| 23.5% |       4 | `run_transformer` | `linegen.py` |

##### `LineGenerator.visit_default` (`linegen.py`)

|     % | Samples | Caller                      | Location     |
| ----: | ------: | --------------------------- | ------------ |
| 81.3% |      13 | `Visitor.visit`             | `nodes.py`   |
| 12.5% |       2 | `LineGenerator.visit_power` | `linegen.py` |
|  6.3% |       1 | `LineGenerator.visit_suite` | `linegen.py` |

##### `Visitor.visit_default` (`nodes.py`)

|      % | Samples | Caller                        | Location     |
| -----: | ------: | ----------------------------- | ------------ |
| 100.0% |      15 | `LineGenerator.visit_default` | `linegen.py` |

##### `_hugging_power_ops_line_to_string` (`linegen.py`)

|      % | Samples | Caller           | Location     |
| -----: | ------: | ---------------- | ------------ |
| 100.0% |      15 | `transform_line` | `linegen.py` |

##### `_stringify_ast` (`parsing.py`)

|     % | Samples | Caller                           | Location      |
| ----: | ------: | -------------------------------- | ------------- |
| 80.0% |      12 | `_stringify_ast_with_new_parent` | `parsing.py`  |
| 20.0% |       3 | `assert_equivalent`              | `__init__.py` |

##### `convert_one_fmt_off_pair` (`comments.py`)

|      % | Samples | Caller              | Location      |
| -----: | ------: | ------------------- | ------------- |
| 100.0% |      15 | `normalize_fmt_off` | `comments.py` |

##### `normalize_invisible_parens` (`linegen.py`)

|      % | Samples | Caller                     | Location     |
| -----: | ------: | -------------------------- | ------------ |
| 100.0% |      15 | `LineGenerator.visit_stmt` | `linegen.py` |

##### `Leaf.prefix` (`pytree.py`)

|      % | Samples | Caller                      | Location      |
| -----: | ------: | --------------------------- | ------------- |
| 100.0% |      14 | `normalize_trailing_prefix` | `comments.py` |

##### `_format_str_once` (`__init__.py`)

|     % | Samples | Caller          | Location      |
| ----: | ------: | --------------- | ------------- |
| 50.0% |       7 | `assert_stable` | `__init__.py` |
| 50.0% |       7 | `format_str`    | `__init__.py` |

### Total samples

Functions with the most samples collected within the function and its callees.

|      % | Samples | Function                          | Location         |
| -----: | ------: | --------------------------------- | ---------------- |
| 100.0% |   1,804 | `_run_code`                       | `<frozen runpy>` |
| 100.0% |   1,804 | `_run_module_as_main`             | `<frozen runpy>` |
| 100.0% |   1,804 | `run_module`                      | `<frozen runpy>` |
|  99.1% |   1,788 | `<module>`                        | `__main__.py`    |
|  99.1% |   1,788 | `Command.__call__`                | `core.py`        |
|  99.1% |   1,788 | `Command.invoke`                  | `core.py`        |
|  99.1% |   1,788 | `Command.main`                    | `core.py`        |
|  99.1% |   1,788 | `Context.invoke`                  | `core.py`        |
|  99.1% |   1,788 | `_run_module_code`                | `<frozen runpy>` |
|  99.1% |   1,788 | `format_file_contents`            | `__init__.py`    |
|  99.1% |   1,788 | `format_file_in_place`            | `__init__.py`    |
|  99.1% |   1,788 | `main`                            | `__init__.py`    |
|  99.1% |   1,788 | `pass_context.<locals>.new_func`  | `decorators.py`  |
|  99.1% |   1,788 | `patched_main`                    | `__init__.py`    |
|  99.1% |   1,788 | `reformat_one`                    | `__init__.py`    |
|  93.7% |   1,690 | `_format_str_once`                | `__init__.py`    |
|  51.3% |     925 | `check_stability_and_equivalence` | `__init__.py`    |
|  49.1% |     885 | `Driver.parse_string`             | `driver.py`      |
|  49.1% |     885 | `Driver.parse_tokens`             | `driver.py`      |
|  49.1% |     885 | `lib2to3_parse`                   | `parsing.py`     |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Ours

|     % | Samples | Function                          | Location        |
| ----: | ------: | --------------------------------- | --------------- |
| 99.1% |   1,788 | `<module>`                        | `__main__.py`   |
| 99.1% |   1,788 | `Command.__call__`                | `core.py`       |
| 99.1% |   1,788 | `Command.invoke`                  | `core.py`       |
| 99.1% |   1,788 | `Command.main`                    | `core.py`       |
| 99.1% |   1,788 | `Context.invoke`                  | `core.py`       |
| 99.1% |   1,788 | `format_file_contents`            | `__init__.py`   |
| 99.1% |   1,788 | `format_file_in_place`            | `__init__.py`   |
| 99.1% |   1,788 | `main`                            | `__init__.py`   |
| 99.1% |   1,788 | `pass_context.<locals>.new_func`  | `decorators.py` |
| 99.1% |   1,788 | `patched_main`                    | `__init__.py`   |
| 99.1% |   1,788 | `reformat_one`                    | `__init__.py`   |
| 93.7% |   1,690 | `_format_str_once`                | `__init__.py`   |
| 51.3% |     925 | `check_stability_and_equivalence` | `__init__.py`   |
| 49.1% |     885 | `Driver.parse_string`             | `driver.py`     |
| 49.1% |     885 | `Driver.parse_tokens`             | `driver.py`     |
| 49.1% |     885 | `lib2to3_parse`                   | `parsing.py`    |
| 47.8% |     863 | `format_str`                      | `__init__.py`   |
| 46.5% |     839 | `assert_stable`                   | `__init__.py`   |
| 42.9% |     774 | `Parser.addtoken`                 | `parse.py`      |
| 42.0% |     757 | `Parser._addtoken`                | `parse.py`      |

##### Garbage collector

|     % | Samples | Function              | Location    |
| ----: | ------: | --------------------- | ----------- |
| 33.0% |     595 | `(garbage collector)` | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_run_code` (`<frozen runpy>`)

|      % | Samples | Caller                | Location         |
| -----: | ------: | --------------------- | ---------------- |
| 100.0% |   1,804 | `_run_module_as_main` | `<frozen runpy>` |
|  99.1% |   1,788 | `_run_module_code`    | `<frozen runpy>` |

##### `run_module` (`<frozen runpy>`)

|      % | Samples | Caller      | Location         |
| -----: | ------: | ----------- | ---------------- |
| 100.0% |   1,804 | `_run_code` | `<frozen runpy>` |

##### `<module>` (`__main__.py`)

|      % | Samples | Caller      | Location         |
| -----: | ------: | ----------- | ---------------- |
| 100.0% |   1,788 | `_run_code` | `<frozen runpy>` |

##### `Command.__call__` (`core.py`)

|      % | Samples | Caller         | Location      |
| -----: | ------: | -------------- | ------------- |
| 100.0% |   1,788 | `patched_main` | `__init__.py` |

##### `Command.invoke` (`core.py`)

|      % | Samples | Caller         | Location  |
| -----: | ------: | -------------- | --------- |
| 100.0% |   1,788 | `Command.main` | `core.py` |

##### `Command.main` (`core.py`)

|      % | Samples | Caller             | Location  |
| -----: | ------: | ------------------ | --------- |
| 100.0% |   1,788 | `Command.__call__` | `core.py` |

##### `Context.invoke` (`core.py`)

|      % | Samples | Caller           | Location  |
| -----: | ------: | ---------------- | --------- |
| 100.0% |   1,788 | `Command.invoke` | `core.py` |

##### `_run_module_code` (`<frozen runpy>`)

|      % | Samples | Caller       | Location         |
| -----: | ------: | ------------ | ---------------- |
| 100.0% |   1,788 | `run_module` | `<frozen runpy>` |

##### `format_file_contents` (`__init__.py`)

|      % | Samples | Caller                 | Location      |
| -----: | ------: | ---------------------- | ------------- |
| 100.0% |   1,788 | `format_file_in_place` | `__init__.py` |

##### `format_file_in_place` (`__init__.py`)

|      % | Samples | Caller         | Location      |
| -----: | ------: | -------------- | ------------- |
| 100.0% |   1,788 | `reformat_one` | `__init__.py` |

##### `main` (`__init__.py`)

|      % | Samples | Caller                           | Location        |
| -----: | ------: | -------------------------------- | --------------- |
| 100.0% |   1,788 | `pass_context.<locals>.new_func` | `decorators.py` |

##### `pass_context.<locals>.new_func` (`decorators.py`)

|      % | Samples | Caller           | Location  |
| -----: | ------: | ---------------- | --------- |
| 100.0% |   1,788 | `Context.invoke` | `core.py` |

##### `patched_main` (`__init__.py`)

|      % | Samples | Caller     | Location      |
| -----: | ------: | ---------- | ------------- |
| 100.0% |   1,788 | `<module>` | `__main__.py` |

##### `reformat_one` (`__init__.py`)

|      % | Samples | Caller | Location      |
| -----: | ------: | ------ | ------------- |
| 100.0% |   1,788 | `main` | `__init__.py` |

##### `_format_str_once` (`__init__.py`)

|     % | Samples | Caller          | Location      |
| ----: | ------: | --------------- | ------------- |
| 50.8% |     858 | `format_str`    | `__init__.py` |
| 49.2% |     832 | `assert_stable` | `__init__.py` |

##### `check_stability_and_equivalence` (`__init__.py`)

|      % | Samples | Caller                 | Location      |
| -----: | ------: | ---------------------- | ------------- |
| 100.0% |     925 | `format_file_contents` | `__init__.py` |

##### `Driver.parse_string` (`driver.py`)

|      % | Samples | Caller          | Location     |
| -----: | ------: | --------------- | ------------ |
| 100.0% |     885 | `lib2to3_parse` | `parsing.py` |

##### `Driver.parse_tokens` (`driver.py`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |     885 | `Driver.parse_string` | `driver.py` |

##### `lib2to3_parse` (`parsing.py`)

|      % | Samples | Caller             | Location      |
| -----: | ------: | ------------------ | ------------- |
| 100.0% |     885 | `_format_str_once` | `__init__.py` |

##### `format_str` (`__init__.py`)

|      % | Samples | Caller                 | Location      |
| -----: | ------: | ---------------------- | ------------- |
| 100.0% |     863 | `format_file_contents` | `__init__.py` |

##### `assert_stable` (`__init__.py`)

|      % | Samples | Caller                            | Location      |
| -----: | ------: | --------------------------------- | ------------- |
| 100.0% |     839 | `check_stability_and_equivalence` | `__init__.py` |

##### `Parser.addtoken` (`parse.py`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |     774 | `Driver.parse_tokens` | `driver.py` |

##### `Parser._addtoken` (`parse.py`)

|     % | Samples | Caller                | Location      |
| ----: | ------: | --------------------- | ------------- |
| 98.8% |     748 | `Parser.addtoken`     | `parse.py`    |
|  0.5% |       4 | `Driver.parse_tokens` | `driver.py`   |
|  0.4% |       3 | `TokenProxy.__next__` | `driver.py`   |
|  0.3% |       2 | `Logger.debug`        | `__init__.py` |

##### `(garbage collector)` (`<unknown>`)

|     % | Samples | Caller                        | Location     |
| ----: | ------: | ----------------------------- | ------------ |
| 72.4% |     431 | `Parser._addtoken`            | `parse.py`   |
|  8.4% |      50 | `Visitor.visit`               | `nodes.py`   |
|  4.9% |      29 | `LineGenerator.visit_default` | `linegen.py` |
|  2.0% |      12 | `Base.__new__`                | `pytree.py`  |
|  2.0% |      12 | `Driver.parse_tokens`         | `driver.py`  |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_run_code` (`<frozen runpy>`)

|      % | Samples | Callee       | Location         |
| -----: | ------: | ------------ | ---------------- |
| 100.0% |   1,804 | `run_module` | `<frozen runpy>` |
|  99.1% |   1,788 | `<module>`   | `__main__.py`    |

##### `_run_module_as_main` (`<frozen runpy>`)

|      % | Samples | Callee      | Location         |
| -----: | ------: | ----------- | ---------------- |
| 100.0% |   1,804 | `_run_code` | `<frozen runpy>` |

##### `run_module` (`<frozen runpy>`)

|     % | Samples | Callee                | Location         |
| ----: | ------: | --------------------- | ---------------- |
| 99.1% |   1,788 | `_run_module_code`    | `<frozen runpy>` |
|  0.9% |      16 | `_get_module_details` | `<frozen runpy>` |

##### `<module>` (`__main__.py`)

|      % | Samples | Callee         | Location      |
| -----: | ------: | -------------- | ------------- |
| 100.0% |   1,788 | `patched_main` | `__init__.py` |

##### `Command.__call__` (`core.py`)

|      % | Samples | Callee         | Location  |
| -----: | ------: | -------------- | --------- |
| 100.0% |   1,788 | `Command.main` | `core.py` |

##### `Command.invoke` (`core.py`)

|      % | Samples | Callee           | Location  |
| -----: | ------: | ---------------- | --------- |
| 100.0% |   1,788 | `Context.invoke` | `core.py` |

##### `Command.main` (`core.py`)

|      % | Samples | Callee           | Location  |
| -----: | ------: | ---------------- | --------- |
| 100.0% |   1,788 | `Command.invoke` | `core.py` |

##### `Context.invoke` (`core.py`)

|      % | Samples | Callee                           | Location        |
| -----: | ------: | -------------------------------- | --------------- |
| 100.0% |   1,788 | `pass_context.<locals>.new_func` | `decorators.py` |

##### `_run_module_code` (`<frozen runpy>`)

|      % | Samples | Callee      | Location         |
| -----: | ------: | ----------- | ---------------- |
| 100.0% |   1,788 | `_run_code` | `<frozen runpy>` |

##### `format_file_contents` (`__init__.py`)

|     % | Samples | Callee                            | Location      |
| ----: | ------: | --------------------------------- | ------------- |
| 51.7% |     925 | `check_stability_and_equivalence` | `__init__.py` |
| 48.3% |     863 | `format_str`                      | `__init__.py` |

##### `format_file_in_place` (`__init__.py`)

|      % | Samples | Callee                 | Location      |
| -----: | ------: | ---------------------- | ------------- |
| 100.0% |   1,788 | `format_file_contents` | `__init__.py` |

##### `main` (`__init__.py`)

|      % | Samples | Callee         | Location      |
| -----: | ------: | -------------- | ------------- |
| 100.0% |   1,788 | `reformat_one` | `__init__.py` |

##### `pass_context.<locals>.new_func` (`decorators.py`)

|      % | Samples | Callee | Location      |
| -----: | ------: | ------ | ------------- |
| 100.0% |   1,788 | `main` | `__init__.py` |

##### `patched_main` (`__init__.py`)

|      % | Samples | Callee             | Location  |
| -----: | ------: | ------------------ | --------- |
| 100.0% |   1,788 | `Command.__call__` | `core.py` |

##### `reformat_one` (`__init__.py`)

|      % | Samples | Callee                 | Location      |
| -----: | ------: | ---------------------- | ------------- |
| 100.0% |   1,788 | `format_file_in_place` | `__init__.py` |

##### `_format_str_once` (`__init__.py`)

|     % | Samples | Callee                               | Location      |
| ----: | ------: | ------------------------------------ | ------------- |
| 52.4% |     885 | `lib2to3_parse`                      | `parsing.py`  |
| 26.7% |     451 | `Visitor.visit`                      | `nodes.py`    |
| 11.2% |     190 | `detect_target_versions`             | `__init__.py` |
|  5.5% |      93 | `transform_line`                     | `linegen.py`  |
|  1.8% |      31 | `EmptyLineTracker.maybe_empty_lines` | `lines.py`    |

##### `check_stability_and_equivalence` (`__init__.py`)

|     % | Samples | Callee              | Location      |
| ----: | ------: | ------------------- | ------------- |
| 90.7% |     839 | `assert_stable`     | `__init__.py` |
|  8.5% |      79 | `assert_equivalent` | `__init__.py` |

##### `Driver.parse_string` (`driver.py`)

|      % | Samples | Callee                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |     885 | `Driver.parse_tokens` | `driver.py` |

##### `Driver.parse_tokens` (`driver.py`)

|     % | Samples | Callee                | Location      |
| ----: | ------: | --------------------- | ------------- |
| 87.5% |     774 | `Parser.addtoken`     | `parse.py`    |
|  6.3% |      56 | `TokenProxy.__next__` | `driver.py`   |
|  1.4% |      12 | `(garbage collector)` | `<unknown>`   |
|  0.5% |       4 | `Parser._addtoken`    | `parse.py`    |
|  0.2% |       2 | `Logger.debug`        | `__init__.py` |

##### `lib2to3_parse` (`parsing.py`)

|      % | Samples | Callee                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |     885 | `Driver.parse_string` | `driver.py` |

##### `format_str` (`__init__.py`)

|     % | Samples | Callee             | Location      |
| ----: | ------: | ------------------ | ------------- |
| 99.4% |     858 | `_format_str_once` | `__init__.py` |

##### `assert_stable` (`__init__.py`)

|     % | Samples | Callee             | Location      |
| ----: | ------: | ------------------ | ------------- |
| 99.2% |     832 | `_format_str_once` | `__init__.py` |

##### `Parser.addtoken` (`parse.py`)

|     % | Samples | Callee             | Location      |
| ----: | ------: | ------------------ | ------------- |
| 96.6% |     748 | `Parser._addtoken` | `parse.py`    |
|  1.3% |      10 | `generate_tokens`  | `tokenize.py` |
|  0.6% |       5 | `Parser.classify`  | `parse.py`    |

##### `Parser._addtoken` (`parse.py`)

|     % | Samples | Callee                | Location    |
| ----: | ------: | --------------------- | ----------- |
| 56.9% |     431 | `(garbage collector)` | `<unknown>` |
|  6.9% |      52 | `Parser.pop`          | `parse.py`  |
|  4.1% |      31 | `Parser.shift`        | `parse.py`  |
|  1.1% |       8 | `Parser.push`         | `parse.py`  |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `format_file_contents` (`__init__.py`) ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code` ← `run_module` ← `_run_code` ← `_run_module_as_main`

|     % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 23.4% |     423 | `(garbage collector)` ← `Parser._addtoken` (`parse.py`) ← `Parser.addtoken` ← `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  8.0% |     145 | `Parser._addtoken` (`parse.py`) ← `Parser.addtoken` ← `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  7.6% |     137 | `get_features_used` (`__init__.py`) ← `detect_target_versions` ← `_format_str_once` ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  4.5% |      81 | `Parser._addtoken` (`parse.py`) ← `Parser.addtoken` ← `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  2.8% |      50 | `(garbage collector)` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_simple_stmt` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  2.5% |      46 | `parse` (`ast.py`) ← `_parse_single_version` (`parsing.py`) ← `parse_ast` ← `assert_equivalent` (`__init__.py`) ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  2.2% |      39 | `get_features_used` (`__init__.py`) ← `detect_target_versions` ← `_format_str_once` ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  1.6% |      29 | `(garbage collector)` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_power` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_simple_stmt` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                    |
|  1.4% |      26 | `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  1.3% |      23 | `generate_tokens` (`tokenize.py`) ← `TokenProxy.__next__` (`driver.py`) ← `Driver.parse_tokens` ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  1.0% |      18 | `generate_tokens` (`tokenize.py`) ← `TokenProxy.__next__` (`driver.py`) ← `Driver.parse_tokens` ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  0.9% |      16 | `whitespace` (`nodes.py`) ← `Line.append` (`lines.py`) ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_power` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                     |
|  0.8% |      15 | `convert` (`pytree.py`) ← `Parser.pop` (`parse.py`) ← `Parser._addtoken` ← `Parser.addtoken` ← `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  0.7% |      13 | `BracketTracker.mark` (`brackets.py`) ← `Line.append` (`lines.py`) ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_simple_stmt` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  0.7% |      13 | `Leaf.prefix` (`pytree.py`) ← `normalize_trailing_prefix` (`comments.py`) ← `generate_comments` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_power` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_simple_stmt` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence` |
|  0.7% |      13 | `Parser.pop` (`parse.py`) ← `Parser._addtoken` ← `Parser.addtoken` ← `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  0.7% |      12 | `(garbage collector)` ← `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  0.7% |      12 | `Line.append` (`lines.py`) ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_power` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_simple_stmt` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                       |
|  0.7% |      12 | `Parser.pop` (`parse.py`) ← `Parser._addtoken` ← `Parser.addtoken` ← `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  0.7% |      12 | `assert_equivalent` (`__init__.py`) ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
