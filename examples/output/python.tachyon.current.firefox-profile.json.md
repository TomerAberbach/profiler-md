# Sampling profile

Collected 1,589 samples in a 2.76s recording.

| Category          |     % | Samples |
| ----------------- | ----: | ------: |
| Ours              | 71.7% |   1,140 |
| Garbage collector | 26.8% |     426 |
| Standard library  |  1.4% |      23 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── 1,589 samples (100.0%) _run_module_as_main at <frozen runpy>
    └── 1,589 samples (100.0%) _run_code
        ├── … 1,539 samples (96.9%) format_file_in_place at __init__.py
        │   └── 1,536 samples (96.7%) format_file_contents
        │       ├── 784 samples (49.3%, self 0.8%) format_str
        │       │   └── 772 samples (48.6%) _format_str_once
        │       │       ├── … 313 samples (19.7%, self 3.0%, self 3.6% globally) Driver.parse_tokens at driver.py
        │       │       │   ├── 216 samples (13.6%, self 0.6%) Parser.addtoken at parse.py
        │       │       │   │   ├── 195 samples (12.3%, self 7.1%, self 10.5% globally) Parser._addtoken
        │       │       │   │   │   ├── 51 samples (3.2%, self 2.0%) Parser.pop
        │       │       │   │   │   │   └── 20 samples (1.3%) 2 more callees, led by (1.0%) convert at pytree.py
        │       │       │   │   │   └── 31 samples (2.0%) 2 more callees, led by (1.2%) Parser.shift
        │       │       │   │   └── 10 samples (0.6%) generate_tokens at tokenize.py
        │       │       │   ├── 33 samples (2.1%) TokenProxy.__next__
        │       │       │   │   └── 30 samples (1.9%, self 1.5%, self 2.8% globally) generate_tokens at tokenize.py
        │       │       │   └── 11 samples (0.7%) (garbage collector)
        │       │       ├── 284 samples (17.9%, self 3.0%, self 4.8% globally) Visitor.visit at nodes.py
        │       │       │   ├── … 152 samples (9.6%) LineGenerator.visit_default at linegen.py
        │       │       │   │   ├── 58 samples (3.7%, self 0.5%) Line.append at lines.py
        │       │       │   │   │   ├── 27 samples (1.7%, self 1.6%) BracketTracker.mark at brackets.py
        │       │       │   │   │   └── 23 samples (1.4%) 2 more callees, led by (1.4%) whitespace at nodes.py
        │       │       │   │   └── 87 samples (5.5%) 2 more callees, led by (5.3%) generate_comments at comments.py
        │       │       │   └── 85 samples (5.3%) 8 more callees, led by (2.0%) LineGenerator.visit_stmt at linegen.py
        │       │       ├── 64 samples (4.0%) detect_target_versions
        │       │       │   └── 63 samples (4.0%, self 3.9%, self 6.5% globally) get_features_used
        │       │       └── 104 samples (6.5%) 5 more callees, led by (3.6%) transform_line at linegen.py
        │       └── 752 samples (47.3%, self 1.6%) check_stability_and_equivalence
        │           ├── 532 samples (33.5%) assert_stable
        │           │   └── 527 samples (33.2%) _format_str_once
        │           │       ├── … 349 samples (22.0%, self 0.6%) Driver.parse_tokens at driver.py
        │           │       │   ├── 321 samples (20.2%) Parser.addtoken at parse.py
        │           │       │   │   └── 315 samples (19.8%, self 2.8%) Parser._addtoken
        │           │       │   │       ├── 243 samples (15.3%, self 26.8% globally) (garbage collector)
        │           │       │   │       └── 28 samples (1.8%) 3 more callees, led by (0.9%) Parser.pop
        │           │       │   └── 18 samples (1.1%) 4 more callees, led by (0.9%) TokenProxy.__next__
        │           │       └── 173 samples (10.9%) 7 more callees, led by (6.6%) Visitor.visit at nodes.py
        │           └── 194 samples (12.2%, self 2.0%) assert_equivalent
        │               ├── 116 samples (7.3%, self 7.2%) _stringify_ast at parsing.py
        │               └── … 44 samples (2.8%) parse at ast.py
        └── 44 samples (2.8%) run_module …
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Samples | Function                             | Location      |
| ----: | ------: | ------------------------------------ | ------------- |
| 26.8% |     426 | `(garbage collector)`                | `<unknown>`   |
| 10.5% |     167 | `Parser._addtoken`                   | `parse.py`    |
|  7.2% |     114 | `_stringify_ast`                     | `parsing.py`  |
|  6.5% |     104 | `get_features_used`                  | `__init__.py` |
|  4.8% |      77 | `Visitor.visit`                      | `nodes.py`    |
|  3.6% |      57 | `Driver.parse_tokens`                | `driver.py`   |
|  2.8% |      45 | `generate_tokens`                    | `tokenize.py` |
|  2.8% |      44 | `parse`                              | `ast.py`      |
|  2.4% |      38 | `Parser.pop`                         | `parse.py`    |
|  2.0% |      31 | `BracketTracker.mark`                | `brackets.py` |
|  2.0% |      31 | `assert_equivalent`                  | `__init__.py` |
|  1.7% |      27 | `convert_one_fmt_off_pair`           | `comments.py` |
|  1.6% |      26 | `check_stability_and_equivalence`    | `__init__.py` |
|  1.3% |      21 | `Parser.shift`                       | `parse.py`    |
|  1.3% |      21 | `Node.update_sibling_maps`           | `pytree.py`   |
|  0.9% |      15 | `is_fstring`                         | `nodes.py`    |
|  0.8% |      13 | `EmptyLineTracker.maybe_empty_lines` | `lines.py`    |
|  0.8% |      12 | `_format_str_once`                   | `__init__.py` |
|  0.8% |      12 | `format_str`                         | `__init__.py` |
|  0.8% |      12 | `Parser.addtoken`                    | `parse.py`    |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Ours

|     % | Samples | Function                             | Location      |
| ----: | ------: | ------------------------------------ | ------------- |
| 10.5% |     167 | `Parser._addtoken`                   | `parse.py`    |
|  7.2% |     114 | `_stringify_ast`                     | `parsing.py`  |
|  6.5% |     104 | `get_features_used`                  | `__init__.py` |
|  4.8% |      77 | `Visitor.visit`                      | `nodes.py`    |
|  3.6% |      57 | `Driver.parse_tokens`                | `driver.py`   |
|  2.8% |      45 | `generate_tokens`                    | `tokenize.py` |
|  2.8% |      44 | `parse`                              | `ast.py`      |
|  2.4% |      38 | `Parser.pop`                         | `parse.py`    |
|  2.0% |      31 | `BracketTracker.mark`                | `brackets.py` |
|  2.0% |      31 | `assert_equivalent`                  | `__init__.py` |
|  1.7% |      27 | `convert_one_fmt_off_pair`           | `comments.py` |
|  1.6% |      26 | `check_stability_and_equivalence`    | `__init__.py` |
|  1.3% |      21 | `Parser.shift`                       | `parse.py`    |
|  1.3% |      21 | `Node.update_sibling_maps`           | `pytree.py`   |
|  0.9% |      15 | `is_fstring`                         | `nodes.py`    |
|  0.8% |      13 | `EmptyLineTracker.maybe_empty_lines` | `lines.py`    |
|  0.8% |      12 | `_format_str_once`                   | `__init__.py` |
|  0.8% |      12 | `format_str`                         | `__init__.py` |
|  0.8% |      12 | `Parser.addtoken`                    | `parse.py`    |
|  0.7% |      11 | `whitespace`                         | `nodes.py`    |

##### Garbage collector

|     % | Samples | Function              | Location    |
| ----: | ------: | --------------------- | ----------- |
| 26.8% |     426 | `(garbage collector)` | `<unknown>` |

##### Standard library

|    % | Samples | Function                    | Location                                 |
| ---: | ------: | --------------------------- | ---------------------------------------- |
| 0.7% |      11 | `_compile_bytecode`         | `<frozen importlib._bootstrap_external>` |
| 0.6% |       9 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`          |
| 0.1% |       2 | `cache_from_source`         | `<frozen importlib._bootstrap_external>` |
| 0.1% |       1 | `_path_stat`                | `<frozen importlib._bootstrap_external>` |

#### Lines

Lines with the largest contribution to each function's self samples.

##### `Parser._addtoken` (`parse.py`)

|     % | Samples | Location       |
| ----: | ------: | -------------- |
| 18.6% |      31 | `parse.py:316` |
| 16.2% |      27 | `parse.py:299` |
|  9.0% |      15 | `parse.py:293` |
|  8.4% |      14 | `parse.py:285` |
|  7.2% |      12 | `parse.py:291` |

##### `_stringify_ast` (`parsing.py`)

|     % | Samples | Location         |
| ----: | ------: | ---------------- |
| 71.1% |      81 | `parsing.py:248` |
| 10.5% |      12 | `parsing.py:222` |
|  7.0% |       8 | `parsing.py:205` |
|  4.4% |       5 | `parsing.py:252` |
|  3.5% |       4 | `parsing.py:225` |

##### `get_features_used` (`__init__.py`)

|     % | Samples | Location           |
| ----: | ------: | ------------------ |
| 26.9% |      28 | `__init__.py:1314` |
| 13.5% |      14 | `__init__.py:1365` |
| 10.6% |      11 | `__init__.py:1403` |
|  7.7% |       8 | `__init__.py:1419` |
|  7.7% |       8 | `__init__.py:1346` |

##### `Visitor.visit` (`nodes.py`)

|     % | Samples | Location       |
| ----: | ------: | -------------- |
| 40.3% |      31 | `nodes.py:170` |
| 15.6% |      12 | `nodes.py:162` |
| 14.3% |      11 | `nodes.py:174` |
| 13.0% |      10 | `nodes.py:163` |
| 10.4% |       8 | `nodes.py:172` |

##### `Driver.parse_tokens` (`driver.py`)

|     % | Samples | Location        |
| ----: | ------: | --------------- |
| 63.2% |      36 | `driver.py:162` |
| 26.3% |      15 | `driver.py:128` |
|  5.3% |       3 | `driver.py:172` |
|  3.5% |       2 | `driver.py:151` |
|  1.8% |       1 | `driver.py:154` |

##### `generate_tokens` (`tokenize.py`)

|     % | Samples | Location          |
| ----: | ------: | ----------------- |
| 28.9% |      13 | `tokenize.py:885` |
| 22.2% |      10 | `tokenize.py:864` |
| 15.6% |       7 | `tokenize.py:613` |
|  6.7% |       3 | `tokenize.py:693` |
|  4.4% |       2 | `tokenize.py:962` |

##### `parse` (`ast.py`)

|      % | Samples | Location    |
| -----: | ------: | ----------- |
| 100.0% |      44 | `ast.py:46` |

##### `Parser.pop` (`parse.py`)

|     % | Samples | Location       |
| ----: | ------: | -------------- |
| 34.2% |      13 | `parse.py:394` |
| 21.1% |       8 | `parse.py:393` |
| 18.4% |       7 | `parse.py:392` |
| 13.2% |       5 | `parse.py:396` |
|  7.9% |       3 | `parse.py:391` |

##### `BracketTracker.mark` (`brackets.py`)

|     % | Samples | Location          |
| ----: | ------: | ----------------- |
| 87.1% |      27 | `brackets.py:112` |
|  9.7% |       3 | `brackets.py:99`  |
|  3.2% |       1 | `brackets.py:114` |

##### `assert_equivalent` (`__init__.py`)

|     % | Samples | Location           |
| ----: | ------: | ------------------ |
| 74.2% |      23 | `__init__.py:1533` |
| 25.8% |       8 | `__init__.py:1532` |

##### `convert_one_fmt_off_pair` (`comments.py`)

|     % | Samples | Location          |
| ----: | ------: | ----------------- |
| 55.6% |      15 | `comments.py:186` |
| 44.4% |      12 | `comments.py:184` |

##### `check_stability_and_equivalence` (`__init__.py`)

|      % | Samples | Location           |
| -----: | ------: | ------------------ |
| 100.0% |      26 | `__init__.py:1055` |

##### `Parser.shift` (`parse.py`)

|     % | Samples | Location       |
| ----: | ------: | -------------- |
| 61.9% |      13 | `parse.py:369` |
| 28.6% |       6 | `parse.py:367` |
|  4.8% |       1 | `parse.py:361` |
|  4.8% |       1 | `parse.py:370` |

##### `Node.update_sibling_maps` (`pytree.py`)

|     % | Samples | Location        |
| ----: | ------: | --------------- |
| 52.4% |      11 | `pytree.py:365` |
| 42.9% |       9 | `pytree.py:366` |
|  4.8% |       1 | `pytree.py:360` |

##### `is_fstring` (`nodes.py`)

|      % | Samples | Location       |
| -----: | ------: | -------------- |
| 100.0% |      15 | `nodes.py:762` |

##### `EmptyLineTracker.maybe_empty_lines` (`lines.py`)

|     % | Samples | Location       |
| ----: | ------: | -------------- |
| 69.2% |       9 | `lines.py:560` |
| 15.4% |       2 | `lines.py:573` |
|  7.7% |       1 | `lines.py:595` |
|  7.7% |       1 | `lines.py:592` |

##### `_format_str_once` (`__init__.py`)

|     % | Samples | Location           |
| ----: | ------: | ------------------ |
| 58.3% |       7 | `__init__.py:1247` |
| 16.7% |       2 | `__init__.py:1258` |
|  8.3% |       1 | `__init__.py:1248` |
|  8.3% |       1 | `__init__.py:1253` |
|  8.3% |       1 | `__init__.py:1250` |

##### `format_str` (`__init__.py`)

|      % | Samples | Location           |
| -----: | ------: | ------------------ |
| 100.0% |      12 | `__init__.py:1211` |

##### `Parser.addtoken` (`parse.py`)

|     % | Samples | Location       |
| ----: | ------: | -------------- |
| 91.7% |      11 | `parse.py:240` |
|  8.3% |       1 | `parse.py:234` |

##### `whitespace` (`nodes.py`)

|     % | Samples | Location       |
| ----: | ------: | -------------- |
| 45.5% |       5 | `nodes.py:422` |
| 18.2% |       2 | `nodes.py:212` |
| 18.2% |       2 | `nodes.py:214` |
|  9.1% |       1 | `nodes.py:195` |
|  9.1% |       1 | `nodes.py:282` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Location                                     |
| -----: | ------: | -------------------------------------------- |
| 100.0% |      11 | `<frozen importlib._bootstrap_external>:500` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|      % | Samples | Location                            |
| -----: | ------: | ----------------------------------- |
| 100.0% |       9 | `<frozen importlib._bootstrap>:549` |

##### `cache_from_source` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Location                                     |
| -----: | ------: | -------------------------------------------- |
| 100.0% |       2 | `<frozen importlib._bootstrap_external>:296` |

##### `_path_stat` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Location                                     |
| -----: | ------: | -------------------------------------------- |
| 100.0% |       1 | `<frozen importlib._bootstrap_external>:152` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `(garbage collector)` (`<unknown>`)

|     % | Samples | Caller                | Location      |
| ----: | ------: | --------------------- | ------------- |
| 59.9% |     255 | `Parser._addtoken`    | `parse.py`    |
| 17.4% |      74 | `generate_comments`   | `comments.py` |
|  4.2% |      18 | `Visitor.visit`       | `nodes.py`    |
|  2.6% |      11 | `Driver.parse_tokens` | `driver.py`   |
|  1.9% |       8 | `hug_power_op`        | `trans.py`    |

##### `Parser._addtoken` (`parse.py`)

|     % | Samples | Caller                | Location      |
| ----: | ------: | --------------------- | ------------- |
| 94.0% |     157 | `Parser.addtoken`     | `parse.py`    |
|  3.0% |       5 | `Driver.parse_tokens` | `driver.py`   |
|  1.8% |       3 | `TokenProxy.__next__` | `driver.py`   |
|  1.2% |       2 | `Logger.debug`        | `__init__.py` |

##### `_stringify_ast` (`parsing.py`)

|     % | Samples | Caller                           | Location      |
| ----: | ------: | -------------------------------- | ------------- |
| 99.1% |     113 | `_stringify_ast_with_new_parent` | `parsing.py`  |
|  0.9% |       1 | `assert_equivalent`              | `__init__.py` |

##### `get_features_used` (`__init__.py`)

|      % | Samples | Caller                   | Location      |
| -----: | ------: | ------------------------ | ------------- |
| 100.0% |     104 | `detect_target_versions` | `__init__.py` |

##### `Visitor.visit` (`nodes.py`)

|     % | Samples | Caller                     | Location     |
| ----: | ------: | -------------------------- | ------------ |
| 72.7% |      56 | `Visitor.visit_default`    | `nodes.py`   |
| 27.3% |      21 | `LineGenerator.visit_stmt` | `linegen.py` |

##### `Driver.parse_tokens` (`driver.py`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |      57 | `Driver.parse_string` | `driver.py` |

##### `generate_tokens` (`tokenize.py`)

|     % | Samples | Caller                | Location    |
| ----: | ------: | --------------------- | ----------- |
| 73.3% |      33 | `TokenProxy.__next__` | `driver.py` |
| 26.7% |      12 | `Parser.addtoken`     | `parse.py`  |

##### `parse` (`ast.py`)

|      % | Samples | Caller                  | Location     |
| -----: | ------: | ----------------------- | ------------ |
| 100.0% |      44 | `_parse_single_version` | `parsing.py` |

##### `Parser.pop` (`parse.py`)

|      % | Samples | Caller             | Location   |
| -----: | ------: | ------------------ | ---------- |
| 100.0% |      38 | `Parser._addtoken` | `parse.py` |

##### `BracketTracker.mark` (`brackets.py`)

|     % | Samples | Caller                       | Location     |
| ----: | ------: | ---------------------------- | ------------ |
| 96.8% |      30 | `Line.append`                | `lines.py`   |
|  3.2% |       1 | `normalize_invisible_parens` | `linegen.py` |

##### `assert_equivalent` (`__init__.py`)

|      % | Samples | Caller                            | Location      |
| -----: | ------: | --------------------------------- | ------------- |
| 100.0% |      31 | `check_stability_and_equivalence` | `__init__.py` |

##### `convert_one_fmt_off_pair` (`comments.py`)

|      % | Samples | Caller              | Location      |
| -----: | ------: | ------------------- | ------------- |
| 100.0% |      27 | `normalize_fmt_off` | `comments.py` |

##### `check_stability_and_equivalence` (`__init__.py`)

|      % | Samples | Caller                 | Location      |
| -----: | ------: | ---------------------- | ------------- |
| 100.0% |      26 | `format_file_contents` | `__init__.py` |

##### `Parser.shift` (`parse.py`)

|      % | Samples | Caller             | Location   |
| -----: | ------: | ------------------ | ---------- |
| 100.0% |      21 | `Parser._addtoken` | `parse.py` |

##### `Node.update_sibling_maps` (`pytree.py`)

|     % | Samples | Caller              | Location    |
| ----: | ------: | ------------------- | ----------- |
| 95.2% |      20 | `Base.prev_sibling` | `pytree.py` |
|  4.8% |       1 | `Base.next_sibling` | `pytree.py` |

##### `is_fstring` (`nodes.py`)

|      % | Samples | Caller                | Location   |
| -----: | ------: | --------------------- | ---------- |
| 100.0% |      15 | `is_multiline_string` | `nodes.py` |

##### `EmptyLineTracker.maybe_empty_lines` (`lines.py`)

|      % | Samples | Caller             | Location      |
| -----: | ------: | ------------------ | ------------- |
| 100.0% |      13 | `_format_str_once` | `__init__.py` |

##### `_format_str_once` (`__init__.py`)

|     % | Samples | Caller          | Location      |
| ----: | ------: | --------------- | ------------- |
| 58.3% |       7 | `format_str`    | `__init__.py` |
| 41.7% |       5 | `assert_stable` | `__init__.py` |

##### `format_str` (`__init__.py`)

|      % | Samples | Caller                 | Location      |
| -----: | ------: | ---------------------- | ------------- |
| 100.0% |      12 | `format_file_contents` | `__init__.py` |

##### `Parser.addtoken` (`parse.py`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |      12 | `Driver.parse_tokens` | `driver.py` |

##### `whitespace` (`nodes.py`)

|      % | Samples | Caller        | Location   |
| -----: | ------: | ------------- | ---------- |
| 100.0% |      11 | `Line.append` | `lines.py` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller                  | Location                                 |
| -----: | ------: | ----------------------- | ---------------------------------------- |
| 100.0% |      11 | `SourceLoader.get_code` | `<frozen importlib._bootstrap_external>` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller                              | Location                                 |
| -----: | ------: | ----------------------------------- | ---------------------------------------- |
| 100.0% |       9 | `ExtensionFileLoader.create_module` | `<frozen importlib._bootstrap_external>` |

##### `cache_from_source` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller                  | Location                                 |
| -----: | ------: | ----------------------- | ---------------------------------------- |
| 100.0% |       2 | `SourceLoader.get_code` | `<frozen importlib._bootstrap_external>` |

##### `_path_stat` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller               | Location                                 |
| -----: | ------: | -------------------- | ---------------------------------------- |
| 100.0% |       1 | `_path_is_mode_type` | `<frozen importlib._bootstrap_external>` |

### Total samples

Functions with the most samples collected within the function and its callees.

|      % | Samples | Function                          | Location         |
| -----: | ------: | --------------------------------- | ---------------- |
| 100.0% |   1,589 | `run_module`                      | `<frozen runpy>` |
| 100.0% |   1,589 | `_run_code`                       | `<frozen runpy>` |
| 100.0% |   1,589 | `_run_module_as_main`             | `<frozen runpy>` |
|  97.2% |   1,545 | `Command.invoke`                  | `core.py`        |
|  97.2% |   1,545 | `Command.main`                    | `core.py`        |
|  97.2% |   1,545 | `Command.__call__`                | `core.py`        |
|  97.2% |   1,545 | `patched_main`                    | `__init__.py`    |
|  97.2% |   1,545 | `<module>`                        | `__main__.py`    |
|  97.2% |   1,545 | `_run_module_code`                | `<frozen runpy>` |
|  97.2% |   1,544 | `main`                            | `__init__.py`    |
|  97.2% |   1,544 | `pass_context.<locals>.new_func`  | `decorators.py`  |
|  97.2% |   1,544 | `Context.invoke`                  | `core.py`        |
|  97.1% |   1,543 | `reformat_one`                    | `__init__.py`    |
|  96.9% |   1,539 | `format_file_in_place`            | `__init__.py`    |
|  96.7% |   1,536 | `format_file_contents`            | `__init__.py`    |
|  81.7% |   1,299 | `_format_str_once`                | `__init__.py`    |
|  49.3% |     784 | `format_str`                      | `__init__.py`    |
|  47.3% |     752 | `check_stability_and_equivalence` | `__init__.py`    |
|  41.7% |     662 | `Driver.parse_tokens`             | `driver.py`      |
|  41.7% |     662 | `Driver.parse_string`             | `driver.py`      |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Ours

|     % | Samples | Function                          | Location        |
| ----: | ------: | --------------------------------- | --------------- |
| 97.2% |   1,545 | `Command.invoke`                  | `core.py`       |
| 97.2% |   1,545 | `Command.main`                    | `core.py`       |
| 97.2% |   1,545 | `Command.__call__`                | `core.py`       |
| 97.2% |   1,545 | `patched_main`                    | `__init__.py`   |
| 97.2% |   1,545 | `<module>`                        | `__main__.py`   |
| 97.2% |   1,544 | `main`                            | `__init__.py`   |
| 97.2% |   1,544 | `pass_context.<locals>.new_func`  | `decorators.py` |
| 97.2% |   1,544 | `Context.invoke`                  | `core.py`       |
| 97.1% |   1,543 | `reformat_one`                    | `__init__.py`   |
| 96.9% |   1,539 | `format_file_in_place`            | `__init__.py`   |
| 96.7% |   1,536 | `format_file_contents`            | `__init__.py`   |
| 81.7% |   1,299 | `_format_str_once`                | `__init__.py`   |
| 49.3% |     784 | `format_str`                      | `__init__.py`   |
| 47.3% |     752 | `check_stability_and_equivalence` | `__init__.py`   |
| 41.7% |     662 | `Driver.parse_tokens`             | `driver.py`     |
| 41.7% |     662 | `Driver.parse_string`             | `driver.py`     |
| 41.7% |     662 | `lib2to3_parse`                   | `parsing.py`    |
| 33.8% |     537 | `Parser.addtoken`                 | `parse.py`      |
| 33.5% |     532 | `assert_stable`                   | `__init__.py`   |
| 32.7% |     520 | `Parser._addtoken`                | `parse.py`      |

##### Garbage collector

|     % | Samples | Function              | Location    |
| ----: | ------: | --------------------- | ----------- |
| 26.8% |     426 | `(garbage collector)` | `<unknown>` |

##### Standard library

|      % | Samples | Function                                                  | Location                                 |
| -----: | ------: | --------------------------------------------------------- | ---------------------------------------- |
| 100.0% |   1,589 | `run_module`                                              | `<frozen runpy>`                         |
| 100.0% |   1,589 | `_run_code`                                               | `<frozen runpy>`                         |
| 100.0% |   1,589 | `_run_module_as_main`                                     | `<frozen runpy>`                         |
|  97.2% |   1,545 | `_run_module_code`                                        | `<frozen runpy>`                         |
|   2.8% |      44 | `_LoaderBasics.exec_module`                               | `<frozen importlib._bootstrap_external>` |
|   2.8% |      44 | `_load_unlocked`                                          | `<frozen importlib._bootstrap>`          |
|   2.8% |      44 | `_find_and_load_unlocked`                                 | `<frozen importlib._bootstrap>`          |
|   2.8% |      44 | `_find_and_load`                                          | `<frozen importlib._bootstrap>`          |
|   2.8% |      44 | `_call_with_frames_removed`                               | `<frozen importlib._bootstrap>`          |
|   2.8% |      44 | `_get_module_details`                                     | `<frozen runpy>`                         |
|   0.8% |      13 | `SourceLoader.get_code`                                   | `<frozen importlib._bootstrap_external>` |
|   0.7% |      11 | `_compile_bytecode`                                       | `<frozen importlib._bootstrap_external>` |
|   0.6% |       9 | `ExtensionFileLoader.create_module`                       | `<frozen importlib._bootstrap_external>` |
|   0.6% |       9 | `module_from_spec`                                        | `<frozen importlib._bootstrap>`          |
|   0.5% |       8 | `_handle_fromlist`                                        | `<frozen importlib._bootstrap>`          |
|   0.1% |       2 | `cache_from_source`                                       | `<frozen importlib._bootstrap_external>` |
|   0.1% |       1 | `_WeakValueDictionary.__init__.<locals>.KeyedRef.__new__` | `<frozen importlib._bootstrap>`          |
|   0.1% |       1 | `_WeakValueDictionary.setdefault`                         | `<frozen importlib._bootstrap>`          |
|   0.1% |       1 | `_BlockingOnManager.__enter__`                            | `<frozen importlib._bootstrap>`          |
|   0.1% |       1 | `_ModuleLock.acquire`                                     | `<frozen importlib._bootstrap>`          |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `run_module` (`<frozen runpy>`)

|      % | Samples | Caller      | Location         |
| -----: | ------: | ----------- | ---------------- |
| 100.0% |   1,589 | `_run_code` | `<frozen runpy>` |

##### `_run_code` (`<frozen runpy>`)

|      % | Samples | Caller                | Location         |
| -----: | ------: | --------------------- | ---------------- |
| 100.0% |   1,589 | `_run_module_as_main` | `<frozen runpy>` |
|  97.2% |   1,545 | `_run_module_code`    | `<frozen runpy>` |

##### `Command.invoke` (`core.py`)

|      % | Samples | Caller         | Location  |
| -----: | ------: | -------------- | --------- |
| 100.0% |   1,545 | `Command.main` | `core.py` |

##### `Command.main` (`core.py`)

|      % | Samples | Caller             | Location  |
| -----: | ------: | ------------------ | --------- |
| 100.0% |   1,545 | `Command.__call__` | `core.py` |

##### `Command.__call__` (`core.py`)

|      % | Samples | Caller         | Location      |
| -----: | ------: | -------------- | ------------- |
| 100.0% |   1,545 | `patched_main` | `__init__.py` |

##### `patched_main` (`__init__.py`)

|      % | Samples | Caller     | Location      |
| -----: | ------: | ---------- | ------------- |
| 100.0% |   1,545 | `<module>` | `__main__.py` |

##### `<module>` (`__main__.py`)

|      % | Samples | Caller      | Location         |
| -----: | ------: | ----------- | ---------------- |
| 100.0% |   1,545 | `_run_code` | `<frozen runpy>` |

##### `_run_module_code` (`<frozen runpy>`)

|      % | Samples | Caller       | Location         |
| -----: | ------: | ------------ | ---------------- |
| 100.0% |   1,545 | `run_module` | `<frozen runpy>` |

##### `main` (`__init__.py`)

|      % | Samples | Caller                           | Location        |
| -----: | ------: | -------------------------------- | --------------- |
| 100.0% |   1,544 | `pass_context.<locals>.new_func` | `decorators.py` |

##### `pass_context.<locals>.new_func` (`decorators.py`)

|      % | Samples | Caller           | Location  |
| -----: | ------: | ---------------- | --------- |
| 100.0% |   1,544 | `Context.invoke` | `core.py` |

##### `Context.invoke` (`core.py`)

|      % | Samples | Caller           | Location  |
| -----: | ------: | ---------------- | --------- |
| 100.0% |   1,544 | `Command.invoke` | `core.py` |

##### `reformat_one` (`__init__.py`)

|      % | Samples | Caller | Location      |
| -----: | ------: | ------ | ------------- |
| 100.0% |   1,543 | `main` | `__init__.py` |

##### `format_file_in_place` (`__init__.py`)

|      % | Samples | Caller         | Location      |
| -----: | ------: | -------------- | ------------- |
| 100.0% |   1,539 | `reformat_one` | `__init__.py` |

##### `format_file_contents` (`__init__.py`)

|      % | Samples | Caller                 | Location      |
| -----: | ------: | ---------------------- | ------------- |
| 100.0% |   1,536 | `format_file_in_place` | `__init__.py` |

##### `_format_str_once` (`__init__.py`)

|     % | Samples | Caller          | Location      |
| ----: | ------: | --------------- | ------------- |
| 59.4% |     772 | `format_str`    | `__init__.py` |
| 40.6% |     527 | `assert_stable` | `__init__.py` |

##### `format_str` (`__init__.py`)

|      % | Samples | Caller                 | Location      |
| -----: | ------: | ---------------------- | ------------- |
| 100.0% |     784 | `format_file_contents` | `__init__.py` |

##### `check_stability_and_equivalence` (`__init__.py`)

|      % | Samples | Caller                 | Location      |
| -----: | ------: | ---------------------- | ------------- |
| 100.0% |     752 | `format_file_contents` | `__init__.py` |

##### `Driver.parse_tokens` (`driver.py`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |     662 | `Driver.parse_string` | `driver.py` |

##### `Driver.parse_string` (`driver.py`)

|      % | Samples | Caller          | Location     |
| -----: | ------: | --------------- | ------------ |
| 100.0% |     662 | `lib2to3_parse` | `parsing.py` |

##### `lib2to3_parse` (`parsing.py`)

|      % | Samples | Caller             | Location      |
| -----: | ------: | ------------------ | ------------- |
| 100.0% |     662 | `_format_str_once` | `__init__.py` |

##### `Parser.addtoken` (`parse.py`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |     537 | `Driver.parse_tokens` | `driver.py` |

##### `assert_stable` (`__init__.py`)

|      % | Samples | Caller                            | Location      |
| -----: | ------: | --------------------------------- | ------------- |
| 100.0% |     532 | `check_stability_and_equivalence` | `__init__.py` |

##### `Parser._addtoken` (`parse.py`)

|     % | Samples | Caller                | Location      |
| ----: | ------: | --------------------- | ------------- |
| 98.1% |     510 | `Parser.addtoken`     | `parse.py`    |
|  1.0% |       5 | `Driver.parse_tokens` | `driver.py`   |
|  0.6% |       3 | `TokenProxy.__next__` | `driver.py`   |
|  0.4% |       2 | `Logger.debug`        | `__init__.py` |

##### `(garbage collector)` (`<unknown>`)

|     % | Samples | Caller                | Location      |
| ----: | ------: | --------------------- | ------------- |
| 59.9% |     255 | `Parser._addtoken`    | `parse.py`    |
| 17.4% |      74 | `generate_comments`   | `comments.py` |
|  4.2% |      18 | `Visitor.visit`       | `nodes.py`    |
|  2.6% |      11 | `Driver.parse_tokens` | `driver.py`   |
|  1.9% |       8 | `hug_power_op`        | `trans.py`    |

##### `_LoaderBasics.exec_module` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller           | Location                        |
| -----: | ------: | ---------------- | ------------------------------- |
| 100.0% |      44 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller                    | Location                        |
| -----: | ------: | ------------------------- | ------------------------------- |
| 100.0% |      44 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller           | Location                        |
| -----: | ------: | ---------------- | ------------------------------- |
| 100.0% |      44 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller                | Location         |
| -----: | ------: | --------------------- | ---------------- |
| 100.0% |      44 | `<module>`            | `__init__.py`    |
| 100.0% |      44 | `_get_module_details` | `<frozen runpy>` |
|  47.7% |      21 | `<module>`            | `cache.py`       |
|  22.7% |      10 | `<module>`            | `comments.py`    |
|  20.5% |       9 | `<module>`            | `hashlib.py`     |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller                              | Location                                 |
| -----: | ------: | ----------------------------------- | ---------------------------------------- |
| 100.0% |      44 | `_LoaderBasics.exec_module`         | `<frozen importlib._bootstrap_external>` |
|  20.5% |       9 | `ExtensionFileLoader.create_module` | `<frozen importlib._bootstrap_external>` |
|  18.2% |       8 | `_handle_fromlist`                  | `<frozen importlib._bootstrap>`          |

##### `_get_module_details` (`<frozen runpy>`)

|      % | Samples | Caller                | Location         |
| -----: | ------: | --------------------- | ---------------- |
| 100.0% |      44 | `_get_module_details` | `<frozen runpy>` |
| 100.0% |      44 | `run_module`          | `<frozen runpy>` |

##### `SourceLoader.get_code` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller                      | Location                                 |
| -----: | ------: | --------------------------- | ---------------------------------------- |
| 100.0% |      13 | `_LoaderBasics.exec_module` | `<frozen importlib._bootstrap_external>` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller                  | Location                                 |
| -----: | ------: | ----------------------- | ---------------------------------------- |
| 100.0% |      11 | `SourceLoader.get_code` | `<frozen importlib._bootstrap_external>` |

##### `ExtensionFileLoader.create_module` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller             | Location                        |
| -----: | ------: | ------------------ | ------------------------------- |
| 100.0% |       9 | `module_from_spec` | `<frozen importlib._bootstrap>` |

##### `module_from_spec` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller           | Location                        |
| -----: | ------: | ---------------- | ------------------------------- |
| 100.0% |       9 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller     | Location    |
| -----: | ------: | ---------- | ----------- |
| 100.0% |       8 | `<module>` | `pygram.py` |
| 100.0% |       8 | `<module>` | `nodes.py`  |

##### `cache_from_source` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Caller                  | Location                                 |
| -----: | ------: | ----------------------- | ---------------------------------------- |
| 100.0% |       2 | `SourceLoader.get_code` | `<frozen importlib._bootstrap_external>` |

##### `_WeakValueDictionary.__init__.<locals>.KeyedRef.__new__` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller                            | Location                        |
| -----: | ------: | --------------------------------- | ------------------------------- |
| 100.0% |       1 | `_WeakValueDictionary.setdefault` | `<frozen importlib._bootstrap>` |

##### `_WeakValueDictionary.setdefault` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller                         | Location                        |
| -----: | ------: | ------------------------------ | ------------------------------- |
| 100.0% |       1 | `_BlockingOnManager.__enter__` | `<frozen importlib._bootstrap>` |

##### `_BlockingOnManager.__enter__` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller                | Location                        |
| -----: | ------: | --------------------- | ------------------------------- |
| 100.0% |       1 | `_ModuleLock.acquire` | `<frozen importlib._bootstrap>` |

##### `_ModuleLock.acquire` (`<frozen importlib._bootstrap>`)

|      % | Samples | Caller                               | Location                        |
| -----: | ------: | ------------------------------------ | ------------------------------- |
| 100.0% |       1 | `_HierarchicalLockManager.__enter__` | `<frozen importlib._bootstrap>` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `run_module` (`<frozen runpy>`)

|     % | Samples | Callee                | Location         |
| ----: | ------: | --------------------- | ---------------- |
| 97.2% |   1,545 | `_run_module_code`    | `<frozen runpy>` |
|  2.8% |      44 | `_get_module_details` | `<frozen runpy>` |

##### `_run_code` (`<frozen runpy>`)

|      % | Samples | Callee       | Location         |
| -----: | ------: | ------------ | ---------------- |
| 100.0% |   1,589 | `run_module` | `<frozen runpy>` |
|  97.2% |   1,545 | `<module>`   | `__main__.py`    |

##### `_run_module_as_main` (`<frozen runpy>`)

|      % | Samples | Callee      | Location         |
| -----: | ------: | ----------- | ---------------- |
| 100.0% |   1,589 | `_run_code` | `<frozen runpy>` |

##### `Command.invoke` (`core.py`)

|     % | Samples | Callee           | Location  |
| ----: | ------: | ---------------- | --------- |
| 99.9% |   1,544 | `Context.invoke` | `core.py` |

##### `Command.main` (`core.py`)

|      % | Samples | Callee           | Location  |
| -----: | ------: | ---------------- | --------- |
| 100.0% |   1,545 | `Command.invoke` | `core.py` |

##### `Command.__call__` (`core.py`)

|      % | Samples | Callee         | Location  |
| -----: | ------: | -------------- | --------- |
| 100.0% |   1,545 | `Command.main` | `core.py` |

##### `patched_main` (`__init__.py`)

|      % | Samples | Callee             | Location  |
| -----: | ------: | ------------------ | --------- |
| 100.0% |   1,545 | `Command.__call__` | `core.py` |

##### `<module>` (`__main__.py`)

|      % | Samples | Callee         | Location      |
| -----: | ------: | -------------- | ------------- |
| 100.0% |   1,545 | `patched_main` | `__init__.py` |

##### `_run_module_code` (`<frozen runpy>`)

|      % | Samples | Callee      | Location         |
| -----: | ------: | ----------- | ---------------- |
| 100.0% |   1,545 | `_run_code` | `<frozen runpy>` |

##### `main` (`__init__.py`)

|     % | Samples | Callee         | Location      |
| ----: | ------: | -------------- | ------------- |
| 99.9% |   1,543 | `reformat_one` | `__init__.py` |
|  0.1% |       1 | `get_sources`  | `__init__.py` |

##### `pass_context.<locals>.new_func` (`decorators.py`)

|      % | Samples | Callee | Location      |
| -----: | ------: | ------ | ------------- |
| 100.0% |   1,544 | `main` | `__init__.py` |

##### `Context.invoke` (`core.py`)

|      % | Samples | Callee                           | Location        |
| -----: | ------: | -------------------------------- | --------------- |
| 100.0% |   1,544 | `pass_context.<locals>.new_func` | `decorators.py` |

##### `reformat_one` (`__init__.py`)

|     % | Samples | Callee                 | Location      |
| ----: | ------: | ---------------------- | ------------- |
| 99.7% |   1,539 | `format_file_in_place` | `__init__.py` |
|  0.2% |       3 | `Cache.write`          | `cache.py`    |
|  0.1% |       1 | `Cache.read`           | `cache.py`    |

##### `format_file_in_place` (`__init__.py`)

|     % | Samples | Callee                 | Location      |
| ----: | ------: | ---------------------- | ------------- |
| 99.8% |   1,536 | `format_file_contents` | `__init__.py` |

##### `format_file_contents` (`__init__.py`)

|     % | Samples | Callee                            | Location      |
| ----: | ------: | --------------------------------- | ------------- |
| 51.0% |     784 | `format_str`                      | `__init__.py` |
| 49.0% |     752 | `check_stability_and_equivalence` | `__init__.py` |

##### `_format_str_once` (`__init__.py`)

|     % | Samples | Callee                   | Location      |
| ----: | ------: | ------------------------ | ------------- |
| 51.0% |     662 | `lib2to3_parse`          | `parsing.py`  |
| 29.9% |     389 | `Visitor.visit`          | `nodes.py`    |
|  8.2% |     106 | `detect_target_versions` | `__init__.py` |
|  5.2% |      67 | `transform_line`         | `linegen.py`  |
|  2.2% |      29 | `normalize_fmt_off`      | `comments.py` |

##### `format_str` (`__init__.py`)

|     % | Samples | Callee             | Location      |
| ----: | ------: | ------------------ | ------------- |
| 98.5% |     772 | `_format_str_once` | `__init__.py` |

##### `check_stability_and_equivalence` (`__init__.py`)

|     % | Samples | Callee              | Location      |
| ----: | ------: | ------------------- | ------------- |
| 70.7% |     532 | `assert_stable`     | `__init__.py` |
| 25.8% |     194 | `assert_equivalent` | `__init__.py` |

##### `Driver.parse_tokens` (`driver.py`)

|     % | Samples | Callee                | Location      |
| ----: | ------: | --------------------- | ------------- |
| 81.1% |     537 | `Parser.addtoken`     | `parse.py`    |
|  7.1% |      47 | `TokenProxy.__next__` | `driver.py`   |
|  1.7% |      11 | `(garbage collector)` | `<unknown>`   |
|  0.8% |       5 | `Parser._addtoken`    | `parse.py`    |
|  0.5% |       3 | `Logger.debug`        | `__init__.py` |

##### `Driver.parse_string` (`driver.py`)

|      % | Samples | Callee                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |     662 | `Driver.parse_tokens` | `driver.py` |

##### `lib2to3_parse` (`parsing.py`)

|      % | Samples | Callee                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |     662 | `Driver.parse_string` | `driver.py` |

##### `Parser.addtoken` (`parse.py`)

|     % | Samples | Callee             | Location      |
| ----: | ------: | ------------------ | ------------- |
| 95.0% |     510 | `Parser._addtoken` | `parse.py`    |
|  2.2% |      12 | `generate_tokens`  | `tokenize.py` |
|  0.6% |       3 | `Parser.classify`  | `parse.py`    |

##### `assert_stable` (`__init__.py`)

|     % | Samples | Callee             | Location      |
| ----: | ------: | ------------------ | ------------- |
| 99.1% |     527 | `_format_str_once` | `__init__.py` |

##### `Parser._addtoken` (`parse.py`)

|     % | Samples | Callee                | Location    |
| ----: | ------: | --------------------- | ----------- |
| 49.0% |     255 | `(garbage collector)` | `<unknown>` |
| 12.7% |      66 | `Parser.pop`          | `parse.py`  |
|  5.4% |      28 | `Parser.shift`        | `parse.py`  |
|  0.8% |       4 | `Parser.push`         | `parse.py`  |

##### `_LoaderBasics.exec_module` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Callee                      | Location                                 |
| -----: | ------: | --------------------------- | ---------------------------------------- |
| 100.0% |      44 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>`          |
|  29.5% |      13 | `SourceLoader.get_code`     | `<frozen importlib._bootstrap_external>` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee                      | Location                                 |
| -----: | ------: | --------------------------- | ---------------------------------------- |
| 100.0% |      44 | `_LoaderBasics.exec_module` | `<frozen importlib._bootstrap_external>` |
|  20.5% |       9 | `module_from_spec`          | `<frozen importlib._bootstrap>`          |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee           | Location                        |
| -----: | ------: | ---------------- | ------------------------------- |
| 100.0% |      44 | `_load_unlocked` | `<frozen importlib._bootstrap>` |
|   2.3% |       1 | `_find_spec`     | `<frozen importlib._bootstrap>` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee                               | Location                        |
| -----: | ------: | ------------------------------------ | ------------------------------- |
| 100.0% |      44 | `_find_and_load_unlocked`            | `<frozen importlib._bootstrap>` |
|   2.3% |       1 | `_HierarchicalLockManager.__enter__` | `<frozen importlib._bootstrap>` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee     | Location      |
| -----: | ------: | ---------- | ------------- |
| 100.0% |      44 | `<module>` | `__init__.py` |
|  47.7% |      21 | `<module>` | `cache.py`    |
|  22.7% |      10 | `<module>` | `comments.py` |
|  20.5% |       9 | `<module>` | `hashlib.py`  |
|  18.2% |       8 | `<module>` | `unix.py`     |

##### `_get_module_details` (`<frozen runpy>`)

|      % | Samples | Callee                | Location                        |
| -----: | ------: | --------------------- | ------------------------------- |
| 100.0% |      44 | `_find_and_load`      | `<frozen importlib._bootstrap>` |
| 100.0% |      44 | `_get_module_details` | `<frozen runpy>`                |

##### `SourceLoader.get_code` (`<frozen importlib._bootstrap_external>`)

|     % | Samples | Callee              | Location                                 |
| ----: | ------: | ------------------- | ---------------------------------------- |
| 84.6% |      11 | `_compile_bytecode` | `<frozen importlib._bootstrap_external>` |
| 15.4% |       2 | `cache_from_source` | `<frozen importlib._bootstrap_external>` |

##### `ExtensionFileLoader.create_module` (`<frozen importlib._bootstrap_external>`)

|      % | Samples | Callee                      | Location                        |
| -----: | ------: | --------------------------- | ------------------------------- |
| 100.0% |       9 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `module_from_spec` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee                              | Location                                 |
| -----: | ------: | ----------------------------------- | ---------------------------------------- |
| 100.0% |       9 | `ExtensionFileLoader.create_module` | `<frozen importlib._bootstrap_external>` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee                      | Location                        |
| -----: | ------: | --------------------------- | ------------------------------- |
| 100.0% |       8 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `_WeakValueDictionary.__init__.<locals>.KeyedRef.__new__` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |       1 | `(garbage collector)` | `<unknown>` |

##### `_WeakValueDictionary.setdefault` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee                                                    | Location                        |
| -----: | ------: | --------------------------------------------------------- | ------------------------------- |
| 100.0% |       1 | `_WeakValueDictionary.__init__.<locals>.KeyedRef.__new__` | `<frozen importlib._bootstrap>` |

##### `_BlockingOnManager.__enter__` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee                            | Location                        |
| -----: | ------: | --------------------------------- | ------------------------------- |
| 100.0% |       1 | `_WeakValueDictionary.setdefault` | `<frozen importlib._bootstrap>` |

##### `_ModuleLock.acquire` (`<frozen importlib._bootstrap>`)

|      % | Samples | Callee                         | Location                        |
| -----: | ------: | ------------------------------ | ------------------------------- |
| 100.0% |       1 | `_BlockingOnManager.__enter__` | `<frozen importlib._bootstrap>` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `format_file_contents` (`__init__.py`) ← `format_file_in_place` ← `reformat_one` ← `main` ← `pass_context.<locals>.new_func` (`decorators.py`) ← `Context.invoke` (`core.py`) ← `Command.invoke` ← `Command.main` ← `Command.__call__` ← `patched_main` (`__init__.py`) ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code` ← `run_module` ← `_run_code` ← `_run_module_as_main`

|     % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 15.3% |     243 | `(garbage collector)` ← `Parser._addtoken` (`parse.py`) ← `Parser.addtoken` ← `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  7.1% |     113 | `Parser._addtoken` (`parse.py`) ← `Parser.addtoken` ← `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  5.2% |      82 | `_stringify_ast` (`parsing.py`) ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `_stringify_ast_with_new_parent` ← `_stringify_ast` ← `assert_equivalent` (`__init__.py`) ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  3.9% |      62 | `get_features_used` (`__init__.py`) ← `detect_target_versions` ← `_format_str_once` ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  3.8% |      60 | `(garbage collector)` ← `generate_comments` (`comments.py`) ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_simple_stmt` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  3.0% |      47 | `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  2.8% |      44 | `parse` (`ast.py`) ← `_parse_single_version` (`parsing.py`) ← `parse_ast` ← `assert_equivalent` (`__init__.py`) ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  2.8% |      44 | `Parser._addtoken` (`parse.py`) ← `Parser.addtoken` ← `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  2.6% |      42 | `get_features_used` (`__init__.py`) ← `detect_target_versions` ← `_format_str_once` ← `assert_stable` ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  2.0% |      31 | `Parser.pop` (`parse.py`) ← `Parser._addtoken` ← `Parser.addtoken` ← `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  2.0% |      31 | `assert_equivalent` (`__init__.py`) ← `check_stability_and_equivalence`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  1.7% |      27 | `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_power` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_simple_stmt` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  1.6% |      26 | `check_stability_and_equivalence` (`__init__.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  1.5% |      24 | `generate_tokens` (`tokenize.py`) ← `TokenProxy.__next__` (`driver.py`) ← `Driver.parse_tokens` ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  1.4% |      22 | `convert_one_fmt_off_pair` (`comments.py`) ← `normalize_fmt_off` ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  1.0% |      16 | `Parser.shift` (`parse.py`) ← `Parser._addtoken` ← `Parser.addtoken` ← `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  0.9% |      15 | `is_fstring` (`nodes.py`) ← `is_multiline_string` ← `normalize_invisible_parens` (`linegen.py`) ← `LineGenerator.visit_stmt` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_simple_stmt` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  0.8% |      13 | `BracketTracker.mark` (`brackets.py`) ← `Line.append` (`lines.py`) ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_power` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_simple_stmt` ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_funcdef` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `LineGenerator.visit_suite` ← `Visitor.visit` (`nodes.py`) ← `LineGenerator.visit_stmt` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `Visitor.visit_default` ← `LineGenerator.visit_default` (`linegen.py`) ← `Visitor.visit` (`nodes.py`) ← `_format_str_once` (`__init__.py`) ← `format_str` |
|  0.8% |      12 | `(garbage collector)` ← `Parser._addtoken` (`parse.py`) ← `Parser.addtoken` ← `Driver.parse_tokens` (`driver.py`) ← `Driver.parse_string` ← `lib2to3_parse` (`parsing.py`) ← `_format_str_once` (`__init__.py`) ← `format_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  0.8% |      12 | `format_str` (`__init__.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
