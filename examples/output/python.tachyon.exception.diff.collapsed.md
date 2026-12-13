# Sampling profile diff

Collected 1,434 → 1,596 samples (+162 samples, +11.3%).

| Category          |  Change | Delta |             % |       Samples |
| ----------------- | ------: | ----: | ------------: | ------------: |
| Ours              |   +6.5% |   +80 | 86.1% → 82.4% | 1,235 → 1,315 |
| Garbage collector |  +48.1% |   +75 | 10.9% → 14.5% |     156 → 231 |
| Standard library  |  +19.0% |    +8 |   2.9% → 3.1% |       42 → 50 |
| Native            | removed |    -1 |   0.1% → 0.0% |         1 → 0 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
└── … 1,433 → 1,594 samples (99.9%) pytest_pyfunc_call at python.py
    ├── … 180 → 203 samples (12.6% → 12.7%) Shrinker.step.<locals>.<lambda> at shrinker.py
    │   ├── … 136 → 163 samples (9.5% → 10.2%) ConjectureRunner.cached_test_function at engine.py
    │   │   └── … 135 → 163 samples (9.4% → 10.2%, self 0.9% → 1.2% globally) StateForActualGivenExecution._execute_once_for_engine at core.py
    │   │       ├── 29 → 52 samples (2.0% → 3.3%, self 1.4% → 1.5% globally) get_trimmed_traceback at escalation.py
    │   │       │   └── 22 → 50 samples (1.5% → 3.1%) extract_tb at traceback.py
    │   │       │       └── 22 → 50 samples (1.5% → 3.1%, self 5.6% → 4.6% globally) StackSummary._extract_from_extended_frame_gen
    │   │       │           └── 19 → 41 samples (1.3% → 2.6%, self 0.8% → 1.4% globally) _walk_tb_with_full_positions
    │   │       │               └── 19 → 39 samples (1.3% → 2.4%, self 58.3% → 56.1% globally) _get_code_position
    │   │       ├── 35 → 33 samples (2.4% → 2.1%, self 1.2% → 1.5% globally) extract_tb at traceback.py
    │   │       │   └── 34 → 31 samples (2.4% → 1.9%) StackSummary._extract_from_extended_frame_gen
    │   │       │       ├── 0 → 2 samples (0.0% → 0.1%, self 2.4% → 2.8% globally) checkcache at <frozen linecache>
    │   │       │       └── 33 → 27 samples (2.3% → 1.7%) 2 more callees, led by (2.2% → 1.6%) _walk_tb_with_full_positions
    │   │       └── 70 → 78 samples (4.9%) 5 more callees, led by (2.2% → 2.6%) InterestingOrigin.from_exception at escalation.py
    │   └── 38 → 34 samples (2.6% → 2.1%) 4 more callees, led by (2.3% → 1.8%) Shrinker.minimize_individual_choices
    ├── … 125 → 127 samples (8.7% → 8.0%) Shrinker.shrink at shrinker.py
    │   ├── … 117 → 119 samples (8.2% → 7.5%) Shrinker.step.<locals>.<lambda> at shrinker.py
    │   │   └── 117 → 119 samples (8.2% → 7.5%) 6 more callees, led by (4.4% → 3.6%) Shrinker.try_trivial_spans
    │   └── 8 samples (0.6% → 0.5%) Shrinker.initial_coarse_reduction …
    ├── … 106 → 148 samples (7.4% → 9.3%) given.<locals>.run_test_as_given.<locals>.wrapped_test at core.py
    │   ├── 84 → 115 samples (5.9% → 7.2%) StateForActualGivenExecution.run_engine
    │   │   └── 84 → 115 samples (5.9% → 7.2%) 5 more callees, led by (3.8% → 5.0%) ConjectureRunner.run at engine.py
    │   └── 22 → 33 samples (1.5% → 2.1%) get_trimmed_traceback at escalation.py …
    ├── … 103 → 112 samples (7.2% → 7.0%) ConjectureRunner._run at engine.py
    │   ├── … 101 → 111 samples (7.0%) Shrinker.step.<locals>.<lambda> at shrinker.py
    │   │   ├── … 97 → 102 samples (6.8% → 6.4%) Shrinker.run at common.py
    │   │   │   └── 97 → 102 samples (6.8% → 6.4%) 2 more callees, led by (5.3% → 5.0%) Integer.short_circuit at integer.py
    │   │   └── 2 → 4 samples (0.1% → 0.3%) Shrinker.try_trivial_spans
    │   └── … 1 → 0 samples (0.1% → 0.0%, self 1.0% → 0.4% globally) get_seeder_and_restorer.<locals>.restore_all at entropy.py
    ├── 116 → 78 samples (8.1% → 4.9%) accept.<locals>.test_dictionary at test_shrink_quality.py
    │   └── 116 → 78 samples (8.1% → 4.9%) flaky.<locals>.accept.<locals>.inner at utils.py …
    ├── … 48 → 121 samples (3.3% → 7.6%) StateForActualGivenExecution.run_engine at core.py
    │   ├── … 0 → 61 samples (0.0% → 3.8%, self 10.9% → 14.5% globally) (garbage collector)
    │   └── 45 → 59 samples (3.1% → 3.7%) 3 more callees, led by (2.8% → 3.5%) ConjectureRunner.run at engine.py
    ├── … 61 → 62 samples (4.3% → 3.9%) StateForActualGivenExecution._execute_once_for_engine at core.py
    │   ├── 12 → 5 samples (0.8% → 0.3%, self 0.2% → 0.5% globally) format_exception at escalation.py
    │   │   └── 11 → 5 samples (0.8% → 0.3%, self 1.5% → 0.8% globally) format_exception at traceback.py
    │   │       └── 7 → 5 samples (0.5% → 0.3%, self 0.8% → 0.2% globally) TracebackException.format
    │   └── 49 → 57 samples (3.4% → 3.6%) 5 more callees, led by (1.0% → 1.1%) extract_tb at traceback.py
    └── 681 → 730 samples (47.5% → 45.7%) 57 more callees, led by (5.0% → 4.6%) accept.<locals>.test_lowering_together_mixed at test_shrink_quality.py
```

## Hottest functions

### Self samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |   Samples | Function                                                | Location             |
| ------: | ----: | ------------: | --------: | ------------------------------------------------------- | -------------------- |
|  +48.1% |   +75 | 10.9% → 14.5% | 156 → 231 | `(garbage collector)`                                   | `<unknown>`          |
|   +7.1% |   +59 | 58.3% → 56.1% | 836 → 895 | `_get_code_position`                                    | `traceback.py`       |
|  +32.4% |   +11 |   2.4% → 2.8% |   34 → 45 | `checkcache`                                            | `<frozen linecache>` |
|  +83.3% |   +10 |   0.8% → 1.4% |   12 → 22 | `_walk_tb_with_full_positions`                          | `traceback.py`       |
|  +41.2% |    +7 |   1.2% → 1.5% |   17 → 24 | `extract_tb`                                            | `traceback.py`       |
|  +43.8% |    +7 |   1.1% → 1.4% |   16 → 23 | `parse`                                                 | `ast.py`             |
|  +46.2% |    +6 |   0.9% → 1.2% |   13 → 19 | `StateForActualGivenExecution._execute_once_for_engine` | `core.py`            |
| +100.0% |    +5 |   0.3% → 0.6% |    5 → 10 | `TreeRecordingObserver.conclude_test`                   | `datatree.py`        |
| +500.0% |    +5 |   0.1% → 0.4% |     1 → 6 | `Untokenizer.untokenize`                                | `tokenize.py`        |
| +166.7% |    +5 |   0.2% → 0.5% |     3 → 8 | `format_exception`                                      | `escalation.py`      |
|     new |    +5 |   0.0% → 0.3% |     0 → 5 | `recursive_property.<locals>.forced_or_cached_value`    | `strategies.py`      |
|     new |    +4 |   0.0% → 0.3% |     0 → 4 | `GenericCache.__balance`                                | `cache.py`           |
| +133.3% |    +4 |   0.2% → 0.4% |     3 → 7 | `Tracer.__exit__`                                       | `scrutineer.py`      |
|  +20.0% |    +4 |   1.4% → 1.5% |   20 → 24 | `get_trimmed_traceback`                                 | `escalation.py`      |
| +300.0% |    +3 |   0.1% → 0.3% |     1 → 4 | `ConjectureData.conclude_test`                          | `data.py`            |
|     new |    +2 |   0.0% → 0.1% |     0 → 2 | `ConjectureData.draw`                                   | `data.py`            |
| +100.0% |    +2 |   0.1% → 0.3% |     2 → 4 | `ConjectureData.stop_span`                              | `data.py`            |
| +100.0% |    +2 |   0.1% → 0.3% |     2 → 4 | `Node._repr_failure_py`                                 | `nodes.py`           |
|     new |    +2 |   0.0% → 0.1% |     0 → 2 | `Verbosity._int_value`                                  | `_settings.py`       |
|     new |    +2 |   0.0% → 0.1% |     0 → 2 | `deterministic_PRNG`                                    | `entropy.py`         |

##### Ours

|  Change | Delta |             % |   Samples | Function                                                | Location        |
| ------: | ----: | ------------: | --------: | ------------------------------------------------------- | --------------- |
|   +7.1% |   +59 | 58.3% → 56.1% | 836 → 895 | `_get_code_position`                                    | `traceback.py`  |
|  +83.3% |   +10 |   0.8% → 1.4% |   12 → 22 | `_walk_tb_with_full_positions`                          | `traceback.py`  |
|  +41.2% |    +7 |   1.2% → 1.5% |   17 → 24 | `extract_tb`                                            | `traceback.py`  |
|  +43.8% |    +7 |   1.1% → 1.4% |   16 → 23 | `parse`                                                 | `ast.py`        |
|  +46.2% |    +6 |   0.9% → 1.2% |   13 → 19 | `StateForActualGivenExecution._execute_once_for_engine` | `core.py`       |
| +100.0% |    +5 |   0.3% → 0.6% |    5 → 10 | `TreeRecordingObserver.conclude_test`                   | `datatree.py`   |
| +500.0% |    +5 |   0.1% → 0.4% |     1 → 6 | `Untokenizer.untokenize`                                | `tokenize.py`   |
| +166.7% |    +5 |   0.2% → 0.5% |     3 → 8 | `format_exception`                                      | `escalation.py` |
|     new |    +5 |   0.0% → 0.3% |     0 → 5 | `recursive_property.<locals>.forced_or_cached_value`    | `strategies.py` |
|     new |    +4 |   0.0% → 0.3% |     0 → 4 | `GenericCache.__balance`                                | `cache.py`      |
| +133.3% |    +4 |   0.2% → 0.4% |     3 → 7 | `Tracer.__exit__`                                       | `scrutineer.py` |
|  +20.0% |    +4 |   1.4% → 1.5% |   20 → 24 | `get_trimmed_traceback`                                 | `escalation.py` |
| +300.0% |    +3 |   0.1% → 0.3% |     1 → 4 | `ConjectureData.conclude_test`                          | `data.py`       |
|     new |    +2 |   0.0% → 0.1% |     0 → 2 | `ConjectureData.draw`                                   | `data.py`       |
| +100.0% |    +2 |   0.1% → 0.3% |     2 → 4 | `ConjectureData.stop_span`                              | `data.py`       |
| +100.0% |    +2 |   0.1% → 0.3% |     2 → 4 | `Node._repr_failure_py`                                 | `nodes.py`      |
|     new |    +2 |   0.0% → 0.1% |     0 → 2 | `Verbosity._int_value`                                  | `_settings.py`  |
|     new |    +2 |   0.0% → 0.1% |     0 → 2 | `deterministic_PRNG`                                    | `entropy.py`    |
|     new |    +2 |   0.0% → 0.1% |     0 → 2 | `many.more`                                             | `utils.py`      |
|     new |    +2 |   0.0% → 0.1% |     0 → 2 | `skip_exceptions_to_reraise`                            | `core.py`       |

##### Garbage collector

| Change | Delta |             % |   Samples | Function              | Location    |
| -----: | ----: | ------------: | --------: | --------------------- | ----------- |
| +48.1% |   +75 | 10.9% → 14.5% | 156 → 231 | `(garbage collector)` | `<unknown>` |

##### Standard library

| Change | Delta |           % | Samples | Function      | Location                    |
| -----: | ----: | ----------: | ------: | ------------- | --------------------------- |
| +32.4% |   +11 | 2.4% → 2.8% | 34 → 45 | `checkcache`  | `<frozen linecache>`        |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `Mapping.get` | `<frozen _collections_abc>` |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % | Samples | Function                                        | Location             |
| ------: | ----: | ----------: | ------: | ----------------------------------------------- | -------------------- |
|  -45.5% |   -10 | 1.5% → 0.8% | 22 → 12 | `format_exception`                              | `traceback.py`       |
|  -75.0% |    -9 | 0.8% → 0.2% |  12 → 3 | `TracebackException.format`                     | `traceback.py`       |
|  -50.0% |    -7 | 1.0% → 0.4% |  14 → 7 | `get_seeder_and_restorer.<locals>.restore_all`  | `entropy.py`         |
|   -7.5% |    -6 | 5.6% → 4.6% | 80 → 74 | `StackSummary._extract_from_extended_frame_gen` | `traceback.py`       |
|  -80.0% |    -4 | 0.3% → 0.1% |   5 → 1 | `ConjectureRunner.cached_test_function`         | `engine.py`          |
|  -44.4% |    -4 | 0.6% → 0.3% |   9 → 5 | `_GeneratorContextManager.__exit__`             | `contextlib.py`      |
|  -25.0% |    -4 | 1.1% → 0.8% | 16 → 12 | `getsourcefile`                                 | `inspect.py`         |
|  -42.9% |    -3 | 0.5% → 0.3% |   7 → 4 | `FrameSummary._set_lines`                       | `traceback.py`       |
|  -60.0% |    -3 | 0.3% → 0.1% |   5 → 2 | `_display_width`                                | `traceback.py`       |
|  -50.0% |    -3 | 0.4% → 0.2% |   6 → 3 | `_generate_tokens_from_c_tokenizer`             | `tokenize.py`        |
|  -42.9% |    -3 | 0.5% → 0.3% |   7 → 4 | `lazycache`                                     | `<frozen linecache>` |
|  -20.0% |    -2 | 0.7% → 0.5% |  10 → 8 | `StackSummary.format_frame_summary`             | `traceback.py`       |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `ensure_free_stackframes.__exit__`              | `junkdrawer.py`      |
|  -33.3% |    -2 | 0.4% → 0.3% |   6 → 4 | `getblock`                                      | `inspect.py`         |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `sort_key.<locals>.<genexpr>`                   | `shrinker.py`        |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `Config.getoption`                              | `__init__.py`        |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ConjectureData.draw_integer`                   | `data.py`            |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ConjectureData.start_span`                     | `data.py`            |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ConjectureRunner._cache_key`                   | `engine.py`          |
|  -50.0% |    -1 |        0.1% |   2 → 1 | `ConjectureRunner.test_function`                | `engine.py`          |

##### Ours

|  Change | Delta |           % | Samples | Function                                        | Location        |
| ------: | ----: | ----------: | ------: | ----------------------------------------------- | --------------- |
|  -45.5% |   -10 | 1.5% → 0.8% | 22 → 12 | `format_exception`                              | `traceback.py`  |
|  -75.0% |    -9 | 0.8% → 0.2% |  12 → 3 | `TracebackException.format`                     | `traceback.py`  |
|  -50.0% |    -7 | 1.0% → 0.4% |  14 → 7 | `get_seeder_and_restorer.<locals>.restore_all`  | `entropy.py`    |
|   -7.5% |    -6 | 5.6% → 4.6% | 80 → 74 | `StackSummary._extract_from_extended_frame_gen` | `traceback.py`  |
|  -80.0% |    -4 | 0.3% → 0.1% |   5 → 1 | `ConjectureRunner.cached_test_function`         | `engine.py`     |
|  -44.4% |    -4 | 0.6% → 0.3% |   9 → 5 | `_GeneratorContextManager.__exit__`             | `contextlib.py` |
|  -25.0% |    -4 | 1.1% → 0.8% | 16 → 12 | `getsourcefile`                                 | `inspect.py`    |
|  -42.9% |    -3 | 0.5% → 0.3% |   7 → 4 | `FrameSummary._set_lines`                       | `traceback.py`  |
|  -60.0% |    -3 | 0.3% → 0.1% |   5 → 2 | `_display_width`                                | `traceback.py`  |
|  -50.0% |    -3 | 0.4% → 0.2% |   6 → 3 | `_generate_tokens_from_c_tokenizer`             | `tokenize.py`   |
|  -20.0% |    -2 | 0.7% → 0.5% |  10 → 8 | `StackSummary.format_frame_summary`             | `traceback.py`  |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `ensure_free_stackframes.__exit__`              | `junkdrawer.py` |
|  -33.3% |    -2 | 0.4% → 0.3% |   6 → 4 | `getblock`                                      | `inspect.py`    |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `sort_key.<locals>.<genexpr>`                   | `shrinker.py`   |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `Config.getoption`                              | `__init__.py`   |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ConjectureData.draw_integer`                   | `data.py`       |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ConjectureData.start_span`                     | `data.py`       |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ConjectureRunner._cache_key`                   | `engine.py`     |
|  -50.0% |    -1 |        0.1% |   2 → 1 | `ConjectureRunner.test_function`                | `engine.py`     |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ExceptionInfo.getrepr`                         | `code.py`       |

##### Standard library

|  Change | Delta |           % | Samples | Function    | Location             |
| ------: | ----: | ----------: | ------: | ----------- | -------------------- |
|  -42.9% |    -3 | 0.5% → 0.3% |   7 → 4 | `lazycache` | `<frozen linecache>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `getline`   | `<frozen linecache>` |

#### Lines

Lines with the largest change in contribution to each function's self samples.

##### `_get_code_position` (`traceback.py`)

| Change | Delta |             % |   Samples | Location           |
| -----: | ----: | ------------: | --------: | ------------------ |
|  +7.0% |   +58 | 99.8% → 99.7% | 834 → 892 | `traceback.py:475` |
| +50.0% |    +1 |   0.2% → 0.3% |     2 → 3 | `traceback.py:474` |

##### `checkcache` (`<frozen linecache>`)

|  Change | Delta |             % | Samples | Location                |
| ------: | ----: | ------------: | ------: | ----------------------- |
|  +28.6% |    +8 | 82.4% → 80.0% | 28 → 36 | `<frozen linecache>:98` |
| +300.0% |    +3 |   2.9% → 8.9% |   1 → 4 | `<frozen linecache>:94` |
|     new |    +1 |   0.0% → 2.2% |   0 → 1 | `<frozen linecache>:74` |
|     new |    +1 |   0.0% → 2.2% |   0 → 1 | `<frozen linecache>:82` |
| removed |    -1 |   2.9% → 0.0% |   1 → 0 | `<frozen linecache>:85` |

##### `_walk_tb_with_full_positions` (`traceback.py`)

| Change | Delta |      % | Samples | Location           |
| -----: | ----: | -----: | ------: | ------------------ |
| +83.3% |   +10 | 100.0% | 12 → 22 | `traceback.py:461` |

##### `extract_tb` (`traceback.py`)

|  Change | Delta |             % | Samples | Location           |
| ------: | ----: | ------------: | ------: | ------------------ |
|  +43.8% |    +7 | 94.1% → 95.8% | 16 → 23 | `traceback.py:123` |
|     new |    +1 |   0.0% → 4.2% |   0 → 1 | `traceback.py:110` |
| removed |    -1 |   5.9% → 0.0% |   1 → 0 | `traceback.py:124` |

##### `parse` (`ast.py`)

| Change | Delta |      % | Samples | Location    |
| -----: | ----: | -----: | ------: | ----------- |
| +43.8% |    +7 | 100.0% | 16 → 23 | `ast.py:46` |

##### `StateForActualGivenExecution._execute_once_for_engine` (`core.py`)

|  Change | Delta |             % | Samples | Location       |
| ------: | ----: | ------------: | ------: | -------------- |
| +166.7% |    +5 | 23.1% → 42.1% |   3 → 8 | `core.py:1284` |
| +400.0% |    +4 |  7.7% → 26.3% |   1 → 5 | `core.py:1315` |
| removed |    -2 |  15.4% → 0.0% |   2 → 0 | `core.py:1264` |
|     new |    +1 |   0.0% → 5.3% |   0 → 1 | `core.py:1239` |
| removed |    -1 |   7.7% → 0.0% |   1 → 0 | `core.py:1257` |

##### `TreeRecordingObserver.conclude_test` (`datatree.py`)

|  Change | Delta |             % | Samples | Location           |
| ------: | ----: | ------------: | ------: | ------------------ |
| +150.0% |    +3 | 40.0% → 50.0% |   2 → 5 | `datatree.py:1194` |
|     new |    +1 |  0.0% → 10.0% |   0 → 1 | `datatree.py:1157` |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `datatree.py:1162` |
| +100.0% |    +1 |         20.0% |   1 → 2 | `datatree.py:1168` |
|     new |    +1 |  0.0% → 10.0% |   0 → 1 | `datatree.py:1189` |

##### `Untokenizer.untokenize` (`tokenize.py`)

|  Change | Delta |              % | Samples | Location          |
| ------: | ----: | -------------: | ------: | ----------------- |
|     new |    +2 |   0.0% → 33.3% |   0 → 2 | `tokenize.py:264` |
| +100.0% |    +1 | 100.0% → 33.3% |   1 → 2 | `tokenize.py:230` |
|     new |    +1 |   0.0% → 16.7% |   0 → 1 | `tokenize.py:263` |
|     new |    +1 |   0.0% → 16.7% |   0 → 1 | `tokenize.py:265` |

##### `format_exception` (`escalation.py`)

|  Change | Delta |             % | Samples | Location            |
| ------: | ----: | ------------: | ------: | ------------------- |
|     new |    +4 |  0.0% → 50.0% |   0 → 4 | `escalation.py:166` |
|     new |    +2 |  0.0% → 25.0% |   0 → 2 | `escalation.py:163` |
|  -50.0% |    -1 | 66.7% → 12.5% |   2 → 1 | `escalation.py:164` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `escalation.py:169` |
|     new |    +1 |  0.0% → 12.5% |   0 → 1 | `escalation.py:175` |

##### `recursive_property.<locals>.forced_or_cached_value` (`strategies.py`)

| Change | Delta |            % | Samples | Location            |
| -----: | ----: | -----------: | ------: | ------------------- |
|    new |    +3 | 0.0% → 60.0% |   0 → 3 | `strategies.py:121` |
|    new |    +2 | 0.0% → 40.0% |   0 → 2 | `strategies.py:119` |

##### `GenericCache.__balance` (`cache.py`)

| Change | Delta |             % | Samples | Location       |
| -----: | ----: | ------------: | ------: | -------------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `cache.py:235` |

##### `Tracer.__exit__` (`scrutineer.py`)

|  Change | Delta |      % | Samples | Location            |
| ------: | ----: | -----: | ------: | ------------------- |
| +133.3% |    +4 | 100.0% |   3 → 7 | `scrutineer.py:146` |

##### `get_trimmed_traceback` (`escalation.py`)

|  Change | Delta |             % | Samples | Location           |
| ------: | ----: | ------------: | ------: | ------------------ |
|  +50.0% |    +4 | 40.0% → 50.0% |  8 → 12 | `escalation.py:76` |
| +150.0% |    +3 | 10.0% → 20.8% |   2 → 5 | `escalation.py:75` |
|  -75.0% |    -3 |  20.0% → 4.2% |   4 → 1 | `escalation.py:78` |

##### `ConjectureData.conclude_test` (`data.py`)

|  Change | Delta |      % | Samples | Location       |
| ------: | ----: | -----: | ------: | -------------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `data.py:1452` |

##### `ConjectureData.draw` (`data.py`)

| Change | Delta |            % | Samples | Location       |
| -----: | ----: | -----------: | ------: | -------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `data.py:1306` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `data.py:1338` |

##### `ConjectureData.stop_span` (`data.py`)

|  Change | Delta |      % | Samples | Location       |
| ------: | ----: | -----: | ------: | -------------- |
| +100.0% |    +2 | 100.0% |   2 → 4 | `data.py:1377` |

##### `Node._repr_failure_py` (`nodes.py`)

|  Change | Delta |             % | Samples | Location       |
| ------: | ----: | ------------: | ------: | -------------- |
|     new |    +3 |  0.0% → 75.0% |   0 → 3 | `nodes.py:444` |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `nodes.py:420` |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `nodes.py:448` |

##### `Verbosity._int_value` (`_settings.py`)

| Change | Delta |             % | Samples | Location           |
| -----: | ----: | ------------: | ------: | ------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `_settings.py:127` |

##### `deterministic_PRNG` (`entropy.py`)

| Change | Delta |             % | Samples | Location         |
| -----: | ----: | ------------: | ------: | ---------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `entropy.py:261` |

##### `many.more` (`utils.py`)

| Change | Delta |            % | Samples | Location       |
| -----: | ----: | -----------: | ------: | -------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `utils.py:332` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `utils.py:339` |

##### `skip_exceptions_to_reraise` (`core.py`)

| Change | Delta |            % | Samples | Location      |
| -----: | ----: | -----------: | ------: | ------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `core.py:792` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `core.py:793` |

##### `Mapping.get` (`<frozen _collections_abc>`)

| Change | Delta |             % | Samples | Location                        |
| -----: | ----: | ------------: | ------: | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<frozen _collections_abc>:795` |

##### `format_exception` (`traceback.py`)

| Change | Delta |             % | Samples | Location           |
| -----: | ----: | ------------: | ------: | ------------------ |
| -42.1% |    -8 | 86.4% → 91.7% | 19 → 11 | `traceback.py:200` |
| -66.7% |    -2 |  13.6% → 8.3% |   3 → 1 | `traceback.py:201` |

##### `TracebackException.format` (`traceback.py`)

|  Change | Delta |              % | Samples | Location            |
| ------: | ----: | -------------: | ------: | ------------------- |
|  -62.5% |    -5 | 66.7% → 100.0% |   8 → 3 | `traceback.py:1656` |
| removed |    -3 |   25.0% → 0.0% |   3 → 0 | `traceback.py:1614` |
| removed |    -1 |    8.3% → 0.0% |   1 → 0 | `traceback.py:1628` |

##### `get_seeder_and_restorer.<locals>.restore_all` (`entropy.py`)

| Change | Delta |             % | Samples | Location         |
| -----: | ----: | ------------: | ------: | ---------------- |
| -50.0% |    -5 |         71.4% |  10 → 5 | `entropy.py:236` |
| -66.7% |    -2 | 21.4% → 14.3% |   3 → 1 | `entropy.py:238` |

##### `StackSummary._extract_from_extended_frame_gen` (`traceback.py`)

| Change | Delta |             % | Samples | Location           |
| -----: | ----: | ------------: | ------: | ------------------ |
| -14.5% |    -8 | 68.8% → 63.5% | 55 → 47 | `traceback.py:529` |
| +50.0% |    +3 |  7.5% → 12.2% |   6 → 9 | `traceback.py:553` |
| -14.3% |    -2 | 17.5% → 16.2% | 14 → 12 | `traceback.py:548` |
|    new |    +1 |   0.0% → 1.4% |   0 → 1 | `traceback.py:530` |
| -25.0% |    -1 |   5.0% → 4.1% |   4 → 3 | `traceback.py:541` |

##### `ConjectureRunner.cached_test_function` (`engine.py`)

|  Change | Delta |             % | Samples | Location        |
| ------: | ----: | ------------: | ------: | --------------- |
| removed |    -3 |  60.0% → 0.0% |   3 → 0 | `engine.py:504` |
| removed |    -2 |  40.0% → 0.0% |   2 → 0 | `engine.py:550` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `engine.py:525` |

##### `_GeneratorContextManager.__exit__` (`contextlib.py`)

| Change | Delta |             % | Samples | Location            |
| -----: | ----: | ------------: | ------: | ------------------- |
| -60.0% |    -3 | 55.6% → 40.0% |   5 → 2 | `contextlib.py:257` |
| -50.0% |    -2 | 44.4% → 40.0% |   4 → 2 | `contextlib.py:224` |

##### `getsourcefile` (`inspect.py`)

|  Change | Delta |             % | Samples | Location         |
| ------: | ----: | ------------: | ------: | ---------------- |
|  -77.8% |    -7 | 56.3% → 16.7% |   9 → 2 | `inspect.py:895` |
| +100.0% |    +2 | 12.5% → 33.3% |   2 → 4 | `inspect.py:890` |
|     new |    +1 |   0.0% → 8.3% |   0 → 1 | `inspect.py:891` |
|     new |    +1 |   0.0% → 8.3% |   0 → 1 | `inspect.py:898` |
| removed |    -1 |   6.3% → 0.0% |   1 → 0 | `inspect.py:903` |

##### `FrameSummary._set_lines` (`traceback.py`)

|  Change | Delta |             % | Samples | Location           |
| ------: | ----: | ------------: | ------: | ------------------ |
| removed |    -1 |  14.3% → 0.0% |   1 → 0 | `traceback.py:394` |
|  -33.3% |    -1 | 42.9% → 50.0% |   3 → 2 | `traceback.py:398` |
|  -50.0% |    -1 | 28.6% → 25.0% |   2 → 1 | `traceback.py:400` |
| removed |    -1 |  14.3% → 0.0% |   1 → 0 | `traceback.py:403` |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `traceback.py:404` |

##### `_display_width` (`traceback.py`)

| Change | Delta |      % | Samples | Location            |
| -----: | ----: | -----: | ------: | ------------------- |
| -60.0% |    -3 | 100.0% |   5 → 2 | `traceback.py:1062` |

##### `_generate_tokens_from_c_tokenizer` (`tokenize.py`)

| Change | Delta |             % | Samples | Location          |
| -----: | ----: | ------------: | ------: | ----------------- |
| -66.7% |    -2 | 50.0% → 33.3% |   3 → 1 | `tokenize.py:634` |
| -33.3% |    -1 | 50.0% → 66.7% |   3 → 2 | `tokenize.py:635` |

##### `lazycache` (`<frozen linecache>`)

|  Change | Delta |            % | Samples | Location                 |
| ------: | ----: | -----------: | ------: | ------------------------ |
| removed |    -3 | 42.9% → 0.0% |   3 → 0 | `<frozen linecache>:213` |

##### `StackSummary.format_frame_summary` (`traceback.py`)

|  Change | Delta |             % | Samples | Location           |
| ------: | ----: | ------------: | ------: | ------------------ |
|  -80.0% |    -4 | 50.0% → 12.5% |   5 → 1 | `traceback.py:603` |
|     new |    +3 |  0.0% → 37.5% |   0 → 3 | `traceback.py:618` |
|     new |    +2 |  0.0% → 25.0% |   0 → 2 | `traceback.py:634` |
| removed |    -1 |  10.0% → 0.0% |   1 → 0 | `traceback.py:589` |
| removed |    -1 |  10.0% → 0.0% |   1 → 0 | `traceback.py:633` |

##### `ensure_free_stackframes.__exit__` (`junkdrawer.py`)

|  Change | Delta |             % | Samples | Location            |
| ------: | ----: | ------------: | ------: | ------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `junkdrawer.py:432` |

##### `getblock` (`inspect.py`)

|  Change | Delta |            % | Samples | Location          |
| ------: | ----: | -----------: | ------: | ----------------- |
| removed |    -1 | 16.7% → 0.0% |   1 → 0 | `inspect.py:1147` |
|  -33.3% |    -1 |        50.0% |   3 → 2 | `inspect.py:1149` |

##### `sort_key.<locals>.<genexpr>` (`shrinker.py`)

|  Change | Delta |             % | Samples | Location         |
| ------: | ----: | ------------: | ------: | ---------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `shrinker.py:93` |

##### `Config.getoption` (`__init__.py`)

|  Change | Delta |             % | Samples | Location           |
| ------: | ----: | ------------: | ------: | ------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `__init__.py:1935` |

##### `ConjectureData.draw_integer` (`data.py`)

|  Change | Delta |             % | Samples | Location      |
| ------: | ----: | ------------: | ------: | ------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `data.py:965` |

##### `ConjectureData.start_span` (`data.py`)

|  Change | Delta |             % | Samples | Location       |
| ------: | ----: | ------------: | ------: | -------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `data.py:1359` |

##### `ConjectureRunner._cache_key` (`engine.py`)

|  Change | Delta |             % | Samples | Location        |
| ------: | ----: | ------------: | ------: | --------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `engine.py:461` |

##### `ConjectureRunner.test_function` (`engine.py`)

|  Change | Delta |             % | Samples | Location        |
| ------: | ----: | ------------: | ------: | --------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `engine.py:599` |

##### `ExceptionInfo.getrepr` (`code.py`)

|  Change | Delta |             % | Samples | Location      |
| ------: | ----: | ------------: | ------: | ------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `code.py:758` |

##### `getline` (`<frozen linecache>`)

|  Change | Delta |             % | Samples | Location                |
| ------: | ----: | ------------: | ------: | ----------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<frozen linecache>:28` |

#### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `(garbage collector)` (`<unknown>`)

|   Change | Delta |             % |   Samples | Caller                                               | Location        |
| -------: | ----: | ------------: | --------: | ---------------------------------------------------- | --------------- |
| +6000.0% |   +60 |  0.6% → 26.4% |    1 → 61 | `namedtuple.<locals>._make`                          | `__init__.py`   |
|    +5.6% |    +7 | 80.8% → 57.6% | 126 → 133 | `recursive_property.<locals>.forced_or_cached_value` | `strategies.py` |
|  removed |    -3 |   1.9% → 0.0% |     3 → 0 | `getsource`                                          | `inspect.py`    |
|      new |    +3 |   0.0% → 1.3% |     0 → 3 | `suppress.__exit__`                                  | `contextlib.py` |
|      new |    +2 |   0.0% → 0.9% |     0 → 2 | `Tracer.trace_line`                                  | `scrutineer.py` |

##### `_get_code_position` (`traceback.py`)

| Change | Delta |      % |   Samples | Caller                         | Location       |
| -----: | ----: | -----: | --------: | ------------------------------ | -------------- |
|  +7.1% |   +59 | 100.0% | 836 → 895 | `_walk_tb_with_full_positions` | `traceback.py` |

##### `checkcache` (`<frozen linecache>`)

| Change | Delta |      % | Samples | Caller                                          | Location       |
| -----: | ----: | -----: | ------: | ----------------------------------------------- | -------------- |
| +32.4% |   +11 | 100.0% | 34 → 45 | `StackSummary._extract_from_extended_frame_gen` | `traceback.py` |

##### `_walk_tb_with_full_positions` (`traceback.py`)

| Change | Delta |      % | Samples | Caller                                          | Location       |
| -----: | ----: | -----: | ------: | ----------------------------------------------- | -------------- |
| +83.3% |   +10 | 100.0% | 12 → 22 | `StackSummary._extract_from_extended_frame_gen` | `traceback.py` |

##### `extract_tb` (`traceback.py`)

|  Change | Delta |             % | Samples | Caller                                                  | Location        |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------- | --------------- |
|  +36.4% |    +4 | 64.7% → 62.5% | 11 → 15 | `StateForActualGivenExecution._execute_once_for_engine` | `core.py`       |
| +133.3% |    +4 | 17.6% → 29.2% |   3 → 7 | `get_trimmed_traceback`                                 | `escalation.py` |
|  -33.3% |    -1 |  17.6% → 8.3% |   3 → 2 | `InterestingOrigin.from_exception`                      | `escalation.py` |

##### `parse` (`ast.py`)

| Change | Delta |             % | Samples | Caller                                     | Location        |
| -----: | ----: | ------------: | ------: | ------------------------------------------ | --------------- |
| +75.0% |    +9 | 75.0% → 91.3% | 12 → 21 | `_extract_caret_anchors_from_line_segment` | `traceback.py`  |
| -50.0% |    -1 |  12.5% → 4.3% |   2 → 1 | `StackSummary._should_show_carets`         | `traceback.py`  |
| -50.0% |    -1 |  12.5% → 4.3% |   2 → 1 | `_clean_source`                            | `reflection.py` |

##### `StateForActualGivenExecution._execute_once_for_engine` (`core.py`)

| Change | Delta |      % | Samples | Caller                                       | Location    |
| -----: | ----: | -----: | ------: | -------------------------------------------- | ----------- |
| +46.2% |    +6 | 100.0% | 13 → 19 | `ConjectureRunner.__stoppable_test_function` | `engine.py` |

##### `TreeRecordingObserver.conclude_test` (`datatree.py`)

|  Change | Delta |              % | Samples | Caller                        | Location    |
| ------: | ----: | -------------: | ------: | ----------------------------- | ----------- |
| +150.0% |    +6 | 80.0% → 100.0% |  4 → 10 | `ConjectureData.freeze`       | `data.py`   |
| removed |    -1 |   20.0% → 0.0% |   1 → 0 | `ConjectureRunner._cache_key` | `engine.py` |

##### `Untokenizer.untokenize` (`tokenize.py`)

|  Change | Delta |      % | Samples | Caller       | Location      |
| ------: | ----: | -----: | ------: | ------------ | ------------- |
| +500.0% |    +5 | 100.0% |   1 → 6 | `untokenize` | `tokenize.py` |

##### `format_exception` (`escalation.py`)

|  Change | Delta |              % | Samples | Caller                                                  | Location  |
| ------: | ----: | -------------: | ------: | ------------------------------------------------------- | --------- |
| +133.3% |    +4 | 100.0% → 87.5% |   3 → 7 | `StateForActualGivenExecution._execute_once_for_engine` | `core.py` |
|     new |    +1 |   0.0% → 12.5% |   0 → 1 | `StateForActualGivenExecution.run_engine`               | `core.py` |

##### `recursive_property.<locals>.forced_or_cached_value` (`strategies.py`)

| Change | Delta |            % | Samples | Caller                              | Location        |
| -----: | ----: | -----------: | ------: | ----------------------------------- | --------------- |
|    new |    +3 | 0.0% → 60.0% |   0 → 3 | `recursive_property`                | `strategies.py` |
|    new |    +2 | 0.0% → 40.0% |   0 → 2 | `recursive_property.<locals>.recur` | `strategies.py` |

##### `GenericCache.__balance` (`cache.py`)

| Change | Delta |             % | Samples | Caller                     | Location   |
| -----: | ----: | ------------: | ------: | -------------------------- | ---------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `GenericCache.__setitem__` | `cache.py` |

##### `Tracer.__exit__` (`scrutineer.py`)

|  Change | Delta |      % | Samples | Caller                                                  | Location  |
| ------: | ----: | -----: | ------: | ------------------------------------------------------- | --------- |
| +133.3% |    +4 | 100.0% |   3 → 7 | `StateForActualGivenExecution._execute_once_for_engine` | `core.py` |

##### `get_trimmed_traceback` (`escalation.py`)

| Change | Delta |             % | Samples | Caller                                                   | Location        |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------- | --------------- |
| +13.3% |    +2 | 75.0% → 70.8% | 15 → 17 | `StateForActualGivenExecution._execute_once_for_engine`  | `core.py`       |
|    new |    +2 |   0.0% → 8.3% |   0 → 2 | `StateForActualGivenExecution.run_engine`                | `core.py`       |
| -20.0% |    -1 | 25.0% → 16.7% |   5 → 4 | `InterestingOrigin.from_exception`                       | `escalation.py` |
|    new |    +1 |   0.0% → 4.2% |   0 → 1 | `given.<locals>.run_test_as_given.<locals>.wrapped_test` | `core.py`       |

##### `ConjectureData.conclude_test` (`data.py`)

|  Change | Delta |      % | Samples | Caller                            | Location  |
| ------: | ----: | -----: | ------: | --------------------------------- | --------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `ConjectureData.mark_interesting` | `data.py` |

##### `ConjectureData.draw` (`data.py`)

| Change | Delta |             % | Samples | Caller                  | Location         |
| -----: | ----: | ------------: | ------: | ----------------------- | ---------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `TupleStrategy.do_draw` | `collections.py` |

##### `ConjectureData.stop_span` (`data.py`)

|  Change | Delta |      % | Samples | Caller                  | Location  |
| ------: | ----: | -----: | ------: | ----------------------- | --------- |
| +100.0% |    +2 | 100.0% |   2 → 4 | `ConjectureData.freeze` | `data.py` |

##### `Node._repr_failure_py` (`nodes.py`)

|  Change | Delta |      % | Samples | Caller                  | Location    |
| ------: | ----: | -----: | ------: | ----------------------- | ----------- |
| +100.0% |    +2 | 100.0% |   2 → 4 | `Function.repr_failure` | `python.py` |

##### `Verbosity._int_value` (`_settings.py`)

| Change | Delta |             % | Samples | Caller                                          | Location       |
| -----: | ----: | ------------: | ------: | ----------------------------------------------- | -------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `StackSummary._extract_from_extended_frame_gen` | `traceback.py` |

##### `deterministic_PRNG` (`entropy.py`)

| Change | Delta |             % | Samples | Caller                              | Location        |
| -----: | ----: | ------------: | ------: | ----------------------------------- | --------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `_GeneratorContextManager.__exit__` | `contextlib.py` |

##### `many.more` (`utils.py`)

| Change | Delta |             % | Samples | Caller                              | Location         |
| -----: | ----: | ------------: | ------: | ----------------------------------- | ---------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `UniqueSampledListStrategy.do_draw` | `collections.py` |

##### `skip_exceptions_to_reraise` (`core.py`)

| Change | Delta |             % | Samples | Caller                                                  | Location  |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------- | --------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `StateForActualGivenExecution._execute_once_for_engine` | `core.py` |

##### `Mapping.get` (`<frozen _collections_abc>`)

| Change | Delta |             % | Samples | Caller                  | Location        |
| -----: | ----: | ------------: | ------: | ----------------------- | --------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `get_trimmed_traceback` | `escalation.py` |

##### `format_exception` (`traceback.py`)

| Change | Delta |             % | Samples | Caller                  | Location        |
| -----: | ----: | ------------: | ------: | ----------------------- | --------------- |
| -37.5% |    -6 | 72.7% → 83.3% | 16 → 10 | `format_exception`      | `escalation.py` |
| -66.7% |    -4 | 27.3% → 16.7% |   6 → 2 | `ExceptionInfo.getrepr` | `code.py`       |

##### `TracebackException.format` (`traceback.py`)

| Change | Delta |      % | Samples | Caller             | Location       |
| -----: | ----: | -----: | ------: | ------------------ | -------------- |
| -75.0% |    -9 | 100.0% |  12 → 3 | `format_exception` | `traceback.py` |

##### `get_seeder_and_restorer.<locals>.restore_all` (`entropy.py`)

| Change | Delta |      % | Samples | Caller               | Location     |
| -----: | ----: | -----: | ------: | -------------------- | ------------ |
| -50.0% |    -7 | 100.0% |  14 → 7 | `deterministic_PRNG` | `entropy.py` |

##### `StackSummary._extract_from_extended_frame_gen` (`traceback.py`)

| Change | Delta |              % | Samples | Caller                        | Location       |
| -----: | ----: | -------------: | ------: | ----------------------------- | -------------- |
| -10.0% |    -8 | 100.0% → 97.3% | 80 → 72 | `extract_tb`                  | `traceback.py` |
|    new |    +1 |    0.0% → 1.4% |   0 → 1 | `TracebackException.__init__` | `traceback.py` |
|    new |    +1 |    0.0% → 1.4% |   0 → 1 | `__init__`                    | `<unknown>`    |

##### `ConjectureRunner.cached_test_function` (`engine.py`)

|  Change | Delta |              % | Samples | Caller                                     | Location      |
| ------: | ----: | -------------: | ------: | ------------------------------------------ | ------------- |
|  -66.7% |    -2 | 60.0% → 100.0% |   3 → 1 | `Shrinker.cached_test_function`            | `shrinker.py` |
| removed |    -1 |   20.0% → 0.0% |   1 → 0 | `ConjectureRunner.generate_mutations_from` | `engine.py`   |
| removed |    -1 |   20.0% → 0.0% |   1 → 0 | `ConjectureRunner.generate_new_test_cases` | `engine.py`   |

##### `_GeneratorContextManager.__exit__` (`contextlib.py`)

| Change | Delta |      % | Samples | Caller                                      | Location  |
| -----: | ----: | -----: | ------: | ------------------------------------------- | --------- |
| -44.4% |    -4 | 100.0% |   9 → 5 | `StateForActualGivenExecution.execute_once` | `core.py` |

##### `getsourcefile` (`inspect.py`)

| Change | Delta |      % | Samples | Caller                  | Location        |
| -----: | ----: | -----: | ------: | ----------------------- | --------------- |
| -25.0% |    -4 | 100.0% | 16 → 12 | `get_trimmed_traceback` | `escalation.py` |

##### `FrameSummary._set_lines` (`traceback.py`)

| Change | Delta |      % | Samples | Caller              | Location       |
| -----: | ----: | -----: | ------: | ------------------- | -------------- |
| -42.9% |    -3 | 100.0% |   7 → 4 | `FrameSummary.line` | `traceback.py` |

##### `_display_width` (`traceback.py`)

| Change | Delta |      % | Samples | Caller                              | Location       |
| -----: | ----: | -----: | ------: | ----------------------------------- | -------------- |
| -60.0% |    -3 | 100.0% |   5 → 2 | `StackSummary.format_frame_summary` | `traceback.py` |

##### `_generate_tokens_from_c_tokenizer` (`tokenize.py`)

| Change | Delta |             % | Samples | Caller                             | Location        |
| -----: | ----: | ------------: | ------: | ---------------------------------- | --------------- |
| -66.7% |    -2 | 50.0% → 33.3% |   3 → 1 | `_clean_source.<locals>.<genexpr>` | `reflection.py` |
| -33.3% |    -1 | 50.0% → 66.7% |   3 → 2 | `getblock`                         | `inspect.py`    |

##### `lazycache` (`<frozen linecache>`)

| Change | Delta |      % | Samples | Caller                                          | Location       |
| -----: | ----: | -----: | ------: | ----------------------------------------------- | -------------- |
| -42.9% |    -3 | 100.0% |   7 → 4 | `StackSummary._extract_from_extended_frame_gen` | `traceback.py` |

##### `StackSummary.format_frame_summary` (`traceback.py`)

| Change | Delta |      % | Samples | Caller                | Location       |
| -----: | ----: | -----: | ------: | --------------------- | -------------- |
| -20.0% |    -2 | 100.0% |  10 → 8 | `StackSummary.format` | `traceback.py` |

##### `ensure_free_stackframes.__exit__` (`junkdrawer.py`)

|  Change | Delta |             % | Samples | Caller                                       | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `ConjectureRunner.__stoppable_test_function` | `engine.py` |

##### `getblock` (`inspect.py`)

| Change | Delta |      % | Samples | Caller           | Location     |
| -----: | ----: | -----: | ------: | ---------------- | ------------ |
| -33.3% |    -2 | 100.0% |   6 → 4 | `getsourcelines` | `inspect.py` |

##### `sort_key.<locals>.<genexpr>` (`shrinker.py`)

|  Change | Delta |             % | Samples | Caller     | Location      |
| ------: | ----: | ------------: | ------: | ---------- | ------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `sort_key` | `shrinker.py` |

##### `Config.getoption` (`__init__.py`)

|  Change | Delta |             % | Samples | Caller                  | Location   |
| ------: | ----: | ------------: | ------: | ----------------------- | ---------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Node._repr_failure_py` | `nodes.py` |

##### `ConjectureData.draw_integer` (`data.py`)

|  Change | Delta |             % | Samples | Caller                                 | Location        |
| ------: | ----: | ------------: | ------: | -------------------------------------- | --------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `SampledFromStrategy.do_filtered_draw` | `strategies.py` |

##### `ConjectureData.start_span` (`data.py`)

|  Change | Delta |             % | Samples | Caller                | Location  |
| ------: | ----: | ------------: | ------: | --------------------- | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ConjectureData.draw` | `data.py` |

##### `ConjectureRunner._cache_key` (`engine.py`)

|  Change | Delta |             % | Samples | Caller                                  | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ConjectureRunner.cached_test_function` | `engine.py` |

##### `ConjectureRunner.test_function` (`engine.py`)

|  Change | Delta |            % | Samples | Caller                                     | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------ | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `ConjectureRunner.generate_new_test_cases` | `engine.py` |

##### `ExceptionInfo.getrepr` (`code.py`)

|  Change | Delta |             % | Samples | Caller                  | Location   |
| ------: | ----: | ------------: | ------: | ----------------------- | ---------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Node._repr_failure_py` | `nodes.py` |

##### `getline` (`<frozen linecache>`)

|  Change | Delta |             % | Samples | Caller                    | Location       |
| ------: | ----: | ------------: | ------: | ------------------------- | -------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `FrameSummary._set_lines` | `traceback.py` |

### Total samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

| Change | Delta |      % |       Samples | Function                                                 | Location         |
| -----: | ----: | -----: | ------------: | -------------------------------------------------------- | ---------------- |
| +11.3% |  +162 |  99.9% | 1,433 → 1,595 | `<module>`                                               | `__main__.py`    |
| +11.3% |  +162 |  99.9% | 1,433 → 1,595 | `HookCaller.__call__`                                    | `_hooks.py`      |
| +11.3% |  +162 |  99.9% | 1,433 → 1,595 | `PluginManager._hookexec`                                | `_manager.py`    |
| +11.3% |  +162 |  99.9% | 1,433 → 1,595 | `_console_main`                                          | `__init__.py`    |
| +11.3% |  +162 |  99.9% | 1,433 → 1,595 | `_main`                                                  | `__init__.py`    |
| +11.3% |  +162 |  99.9% | 1,433 → 1,595 | `_multicall`                                             | `_callers.py`    |
| +11.3% |  +162 | 100.0% | 1,434 → 1,596 | `_run_code`                                              | `<frozen runpy>` |
| +11.3% |  +162 | 100.0% | 1,434 → 1,596 | `_run_module_as_main`                                    | `<frozen runpy>` |
| +11.3% |  +162 |  99.9% | 1,433 → 1,595 | `_run_module_code`                                       | `<frozen runpy>` |
| +11.3% |  +162 |  99.8% | 1,431 → 1,593 | `accept.<locals>.inner`                                  | `debug.py`       |
| +11.3% |  +162 |  99.8% | 1,431 → 1,593 | `minimal`                                                | `debug.py`       |
| +11.3% |  +162 | 100.0% | 1,434 → 1,596 | `run_module`                                             | `<frozen runpy>` |
| +11.2% |  +161 |  99.9% | 1,433 → 1,594 | `CallInfo.from_call`                                     | `runner.py`      |
| +11.2% |  +161 |  99.9% | 1,433 → 1,594 | `Function.runtest`                                       | `python.py`      |
| +11.2% |  +161 |  99.9% | 1,433 → 1,594 | `_main`                                                  | `main.py`        |
| +11.2% |  +161 |  99.9% | 1,433 → 1,594 | `call_and_report`                                        | `runner.py`      |
| +11.2% |  +161 |  99.9% | 1,433 → 1,594 | `call_and_report.<locals>.<lambda>`                      | `runner.py`      |
| +11.2% |  +161 |  99.9% | 1,433 → 1,594 | `given.<locals>.run_test_as_given.<locals>.wrapped_test` | `core.py`        |
| +11.2% |  +161 |  99.9% | 1,433 → 1,594 | `pytest_cmdline_main`                                    | `main.py`        |
| +11.2% |  +161 |  99.9% | 1,433 → 1,594 | `pytest_pyfunc_call`                                     | `python.py`      |

##### Ours

| Change | Delta |     % |       Samples | Function                                                 | Location      |
| -----: | ----: | ----: | ------------: | -------------------------------------------------------- | ------------- |
| +11.3% |  +162 | 99.9% | 1,433 → 1,595 | `<module>`                                               | `__main__.py` |
| +11.3% |  +162 | 99.9% | 1,433 → 1,595 | `HookCaller.__call__`                                    | `_hooks.py`   |
| +11.3% |  +162 | 99.9% | 1,433 → 1,595 | `PluginManager._hookexec`                                | `_manager.py` |
| +11.3% |  +162 | 99.9% | 1,433 → 1,595 | `_console_main`                                          | `__init__.py` |
| +11.3% |  +162 | 99.9% | 1,433 → 1,595 | `_main`                                                  | `__init__.py` |
| +11.3% |  +162 | 99.9% | 1,433 → 1,595 | `_multicall`                                             | `_callers.py` |
| +11.3% |  +162 | 99.8% | 1,431 → 1,593 | `accept.<locals>.inner`                                  | `debug.py`    |
| +11.3% |  +162 | 99.8% | 1,431 → 1,593 | `minimal`                                                | `debug.py`    |
| +11.2% |  +161 | 99.9% | 1,433 → 1,594 | `CallInfo.from_call`                                     | `runner.py`   |
| +11.2% |  +161 | 99.9% | 1,433 → 1,594 | `Function.runtest`                                       | `python.py`   |
| +11.2% |  +161 | 99.9% | 1,433 → 1,594 | `_main`                                                  | `main.py`     |
| +11.2% |  +161 | 99.9% | 1,433 → 1,594 | `call_and_report`                                        | `runner.py`   |
| +11.2% |  +161 | 99.9% | 1,433 → 1,594 | `call_and_report.<locals>.<lambda>`                      | `runner.py`   |
| +11.2% |  +161 | 99.9% | 1,433 → 1,594 | `given.<locals>.run_test_as_given.<locals>.wrapped_test` | `core.py`     |
| +11.2% |  +161 | 99.9% | 1,433 → 1,594 | `pytest_cmdline_main`                                    | `main.py`     |
| +11.2% |  +161 | 99.9% | 1,433 → 1,594 | `pytest_pyfunc_call`                                     | `python.py`   |
| +11.2% |  +161 | 99.9% | 1,433 → 1,594 | `pytest_runtest_call`                                    | `runner.py`   |
| +11.2% |  +161 | 99.9% | 1,433 → 1,594 | `pytest_runtest_protocol`                                | `runner.py`   |
| +11.2% |  +161 | 99.9% | 1,433 → 1,594 | `pytest_runtestloop`                                     | `main.py`     |
| +11.2% |  +161 | 99.9% | 1,433 → 1,594 | `runtestprotocol`                                        | `runner.py`   |

##### Garbage collector

| Change | Delta |             % |   Samples | Function              | Location    |
| -----: | ----: | ------------: | --------: | --------------------- | ----------- |
| +48.1% |   +75 | 10.9% → 14.5% | 156 → 231 | `(garbage collector)` | `<unknown>` |

##### Standard library

|  Change | Delta |           % |       Samples | Function                    | Location                        |
| ------: | ----: | ----------: | ------------: | --------------------------- | ------------------------------- |
|  +11.3% |  +162 |      100.0% | 1,434 → 1,596 | `_run_code`                 | `<frozen runpy>`                |
|  +11.3% |  +162 |      100.0% | 1,434 → 1,596 | `_run_module_as_main`       | `<frozen runpy>`                |
|  +11.3% |  +162 |       99.9% | 1,433 → 1,595 | `_run_module_code`          | `<frozen runpy>`                |
|  +11.3% |  +162 |      100.0% | 1,434 → 1,596 | `run_module`                | `<frozen runpy>`                |
|  +32.4% |   +11 | 2.4% → 2.8% |       34 → 45 | `checkcache`                | `<frozen linecache>`            |
|     new |    +1 | 0.0% → 0.1% |         0 → 1 | `Mapping.get`               | `<frozen _collections_abc>`     |
| +100.0% |    +1 |        0.1% |         1 → 2 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |
| +100.0% |    +1 |        0.1% |         1 → 2 | `_find_and_load`            | `<frozen importlib._bootstrap>` |
| +100.0% |    +1 |        0.1% |         1 → 2 | `_find_and_load_unlocked`   | `<frozen importlib._bootstrap>` |
|     new |    +1 | 0.0% → 0.1% |         0 → 1 | `_gcd_import`               | `<frozen importlib._bootstrap>` |
|     new |    +1 | 0.0% → 0.1% |         0 → 1 | `_handle_fromlist`          | `<frozen importlib._bootstrap>` |
| +100.0% |    +1 |        0.1% |         1 → 2 | `_load_unlocked`            | `<frozen importlib._bootstrap>` |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

##### Ours

| Change | Delta |             % |   Samples | Function                                              | Location                 |
| -----: | ----: | ------------: | --------: | ----------------------------------------------------- | ------------------------ |
| -32.8% |   -38 |   8.1% → 4.9% |  116 → 78 | `accept.<locals>.test_dictionary`                     | `test_shrink_quality.py` |
| -32.8% |   -38 |   8.1% → 4.9% |  116 → 78 | `test_dictionary`                                     | `test_shrink_quality.py` |
| -15.1% |   -23 |  10.6% → 8.1% | 152 → 129 | `flaky.<locals>.accept.<locals>.inner`                | `utils.py`               |
|  -5.1% |   -14 | 19.0% → 16.2% | 273 → 259 | `Integer.short_circuit`                               | `integer.py`             |
| -15.6% |   -14 |   6.3% → 4.8% |   90 → 76 | `format_exception`                                    | `traceback.py`           |
| -20.5% |    -9 |   3.1% → 2.2% |   44 → 35 | `test_lists_forced_near_top`                          | `test_shrink_quality.py` |
| -33.3% |    -8 |   1.7% → 1.0% |   24 → 16 | `_GeneratorContextManager.__exit__`                   | `contextlib.py`          |
|  -8.0% |    -8 |   7.0% → 5.8% |  100 → 92 | `format_exception`                                    | `escalation.py`          |
| -53.3% |    -8 |   1.0% → 0.4% |    15 → 7 | `get_seeder_and_restorer.<locals>.restore_all`        | `entropy.py`             |
| -14.9% |    -7 |   3.3% → 2.5% |   47 → 40 | `Shrinker.redistribute_numeric_pairs`                 | `shrinker.py`            |
| -14.9% |    -7 |   3.3% → 2.5% |   47 → 40 | `Shrinker.redistribute_numeric_pairs.<locals>.boost`  | `shrinker.py`            |
| -40.0% |    -6 |   1.0% → 0.6% |    15 → 9 | `deterministic_PRNG`                                  | `entropy.py`             |
| -50.0% |    -4 |   0.6% → 0.3% |     8 → 4 | `FrameSummary._set_lines`                             | `traceback.py`           |
| -11.8% |    -4 |   2.4% → 1.9% |   34 → 30 | `FrameSummary.line`                                   | `traceback.py`           |
|  -6.1% |    -4 |   4.6% → 3.9% |   66 → 62 | `TracebackException.format`                           | `traceback.py`           |
| -36.4% |    -4 |   0.8% → 0.4% |    11 → 7 | `test_minimize_duplicated_characters_within_a_choice` | `test_shrink_quality.py` |
| -80.0% |    -4 |   0.3% → 0.1% |     5 → 1 | `test_minimize_list_of_fairly_non_unique_ints`        | `test_shrink_quality.py` |
| -57.1% |    -4 |   0.5% → 0.2% |     7 → 3 | `test_shrink_text_differs_from_upper_to_ascii`        | `test_shrink_quality.py` |
| -75.0% |    -3 |   0.3% → 0.1% |     4 → 1 | `BuildsStrategy.do_validate`                          | `core.py`                |
| -15.0% |    -3 |   1.4% → 1.1% |   20 → 17 | `ExceptionInfo.getrepr`                               | `code.py`                |

##### Standard library

|  Change | Delta |           % | Samples | Function    | Location             |
| ------: | ----: | ----------: | ------: | ----------- | -------------------- |
|  -42.9% |    -3 | 0.5% → 0.3% |   7 → 4 | `lazycache` | `<frozen linecache>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `getline`   | `<frozen linecache>` |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `<module>` (`__main__.py`)

| Change | Delta |      % |       Samples | Caller      | Location         |
| -----: | ----: | -----: | ------------: | ----------- | ---------------- |
| +11.3% |  +162 | 100.0% | 1,433 → 1,595 | `_run_code` | `<frozen runpy>` |

##### `HookCaller.__call__` (`_hooks.py`)

| Change | Delta |              % |       Samples | Caller                              | Location      |
| -----: | ----: | -------------: | ------------: | ----------------------------------- | ------------- |
| +11.2% |  +161 | 100.0% → 99.9% | 1,433 → 1,594 | `Function.runtest`                  | `python.py`   |
| +11.2% |  +161 | 100.0% → 99.9% | 1,433 → 1,594 | `_main`                             | `__init__.py` |
| +11.2% |  +161 | 100.0% → 99.9% | 1,433 → 1,594 | `_main`                             | `main.py`     |
| +11.2% |  +161 | 100.0% → 99.9% | 1,433 → 1,594 | `call_and_report.<locals>.<lambda>` | `runner.py`   |
| +11.2% |  +161 | 100.0% → 99.9% | 1,433 → 1,594 | `pytest_runtestloop`                | `main.py`     |

##### `PluginManager._hookexec` (`_manager.py`)

| Change | Delta |      % |       Samples | Caller                | Location    |
| -----: | ----: | -----: | ------------: | --------------------- | ----------- |
| +11.3% |  +162 | 100.0% | 1,433 → 1,595 | `HookCaller.__call__` | `_hooks.py` |

##### `_console_main` (`__init__.py`)

| Change | Delta |      % |       Samples | Caller     | Location      |
| -----: | ----: | -----: | ------------: | ---------- | ------------- |
| +11.3% |  +162 | 100.0% | 1,433 → 1,595 | `<module>` | `__main__.py` |

##### `_main` (`__init__.py`)

| Change | Delta |      % |       Samples | Caller          | Location      |
| -----: | ----: | -----: | ------------: | --------------- | ------------- |
| +11.3% |  +162 | 100.0% | 1,433 → 1,595 | `_console_main` | `__init__.py` |

##### `_multicall` (`_callers.py`)

| Change | Delta |      % |       Samples | Caller                    | Location      |
| -----: | ----: | -----: | ------------: | ------------------------- | ------------- |
| +11.3% |  +162 | 100.0% | 1,433 → 1,595 | `PluginManager._hookexec` | `_manager.py` |

##### `_run_code` (`<frozen runpy>`)

| Change | Delta |      % |       Samples | Caller                | Location         |
| -----: | ----: | -----: | ------------: | --------------------- | ---------------- |
| +11.3% |  +162 | 100.0% | 1,434 → 1,596 | `_run_module_as_main` | `<frozen runpy>` |
| +11.3% |  +162 |  99.9% | 1,433 → 1,595 | `_run_module_code`    | `<frozen runpy>` |

##### `_run_module_code` (`<frozen runpy>`)

| Change | Delta |      % |       Samples | Caller       | Location         |
| -----: | ----: | -----: | ------------: | ------------ | ---------------- |
| +11.3% |  +162 | 100.0% | 1,433 → 1,595 | `run_module` | `<frozen runpy>` |

##### `accept.<locals>.inner` (`debug.py`)

|  Change | Delta |           % |       Samples | Caller                                                   | Location   |
| ------: | ----: | ----------: | ------------: | -------------------------------------------------------- | ---------- |
|  +11.3% |  +162 |      100.0% | 1,431 → 1,593 | `minimal`                                                | `debug.py` |
| +100.0% |    +2 | 0.1% → 0.3% |         2 → 4 | `StateForActualGivenExecution.execute_once.<locals>.run` | `core.py`  |

##### `minimal` (`debug.py`)

|  Change | Delta |             % |   Samples | Caller                                      | Location                 |
| ------: | ----: | ------------: | --------: | ------------------------------------------- | ------------------------ |
| +132.7% |   +73 |   3.8% → 8.0% |  55 → 128 | `test_lowering_together_negative`           | `test_shrink_quality.py` |
|  +39.6% |   +42 |   7.4% → 9.3% | 106 → 148 | `test_minimize_one_of`                      | `test_shrink_quality.py` |
|  -32.8% |   -38 |   8.1% → 4.9% |  116 → 78 | `test_dictionary`                           | `test_shrink_quality.py` |
|  +12.1% |   +22 | 12.7% → 12.8% | 182 → 204 | `test_find_large_union_list`                | `test_shrink_quality.py` |
|  +41.7% |   +15 |   2.5% → 3.2% |   36 → 51 | `test_can_ignore_left_hand_side_of_flatmap` | `test_shrink_quality.py` |

##### `run_module` (`<frozen runpy>`)

| Change | Delta |      % |       Samples | Caller      | Location         |
| -----: | ----: | -----: | ------------: | ----------- | ---------------- |
| +11.3% |  +162 | 100.0% | 1,434 → 1,596 | `_run_code` | `<frozen runpy>` |

##### `CallInfo.from_call` (`runner.py`)

| Change | Delta |      % |       Samples | Caller            | Location    |
| -----: | ----: | -----: | ------------: | ----------------- | ----------- |
| +11.2% |  +161 | 100.0% | 1,433 → 1,594 | `call_and_report` | `runner.py` |

##### `Function.runtest` (`python.py`)

| Change | Delta |      % |       Samples | Caller                | Location    |
| -----: | ----: | -----: | ------------: | --------------------- | ----------- |
| +11.2% |  +161 | 100.0% | 1,433 → 1,594 | `pytest_runtest_call` | `runner.py` |

##### `_main` (`main.py`)

| Change | Delta |      % |       Samples | Caller         | Location  |
| -----: | ----: | -----: | ------------: | -------------- | --------- |
| +11.2% |  +161 | 100.0% | 1,433 → 1,594 | `wrap_session` | `main.py` |

##### `call_and_report` (`runner.py`)

| Change | Delta |      % |       Samples | Caller            | Location    |
| -----: | ----: | -----: | ------------: | ----------------- | ----------- |
| +11.2% |  +161 | 100.0% | 1,433 → 1,594 | `runtestprotocol` | `runner.py` |

##### `call_and_report.<locals>.<lambda>` (`runner.py`)

| Change | Delta |      % |       Samples | Caller               | Location    |
| -----: | ----: | -----: | ------------: | -------------------- | ----------- |
| +11.2% |  +161 | 100.0% | 1,433 → 1,594 | `CallInfo.from_call` | `runner.py` |

##### `given.<locals>.run_test_as_given.<locals>.wrapped_test` (`core.py`)

|  Change | Delta |           % |       Samples | Caller                                            | Location                 |
| ------: | ----: | ----------: | ------------: | ------------------------------------------------- | ------------------------ |
|  +11.3% |  +162 |       99.9% | 1,431 → 1,593 | `accept.<locals>.inner`                           | `debug.py`               |
| +132.7% |   +73 | 3.8% → 8.0% |      55 → 128 | `accept.<locals>.test_lowering_together_negative` | `test_shrink_quality.py` |
|  +18.3% |   +11 | 4.2% → 4.5% |       60 → 71 | `accept.<locals>.test_lowering_together_positive` | `test_shrink_quality.py` |
|  +26.1% |    +6 | 1.6% → 1.8% |       23 → 29 | `accept.<locals>.test_perfectly_shrinks_integers` | `test_shrink_quality.py` |
|   +2.8% |    +2 | 5.0% → 4.6% |       71 → 73 | `accept.<locals>.test_lowering_together_mixed`    | `test_shrink_quality.py` |

##### `pytest_cmdline_main` (`main.py`)

| Change | Delta |      % |       Samples | Caller       | Location      |
| -----: | ----: | -----: | ------------: | ------------ | ------------- |
| +11.2% |  +161 | 100.0% | 1,433 → 1,594 | `_multicall` | `_callers.py` |

##### `pytest_pyfunc_call` (`python.py`)

| Change | Delta |      % |       Samples | Caller       | Location      |
| -----: | ----: | -----: | ------------: | ------------ | ------------- |
| +11.2% |  +161 | 100.0% | 1,433 → 1,594 | `_multicall` | `_callers.py` |

##### `pytest_runtest_call` (`runner.py`)

| Change | Delta |      % |       Samples | Caller       | Location      |
| -----: | ----: | -----: | ------------: | ------------ | ------------- |
| +11.2% |  +161 | 100.0% | 1,433 → 1,594 | `_multicall` | `_callers.py` |

##### `pytest_runtest_protocol` (`runner.py`)

| Change | Delta |      % |       Samples | Caller       | Location      |
| -----: | ----: | -----: | ------------: | ------------ | ------------- |
| +11.2% |  +161 | 100.0% | 1,433 → 1,594 | `_multicall` | `_callers.py` |

##### `pytest_runtestloop` (`main.py`)

| Change | Delta |      % |       Samples | Caller       | Location      |
| -----: | ----: | -----: | ------------: | ------------ | ------------- |
| +11.2% |  +161 | 100.0% | 1,433 → 1,594 | `_multicall` | `_callers.py` |

##### `runtestprotocol` (`runner.py`)

| Change | Delta |      % |       Samples | Caller                    | Location    |
| -----: | ----: | -----: | ------------: | ------------------------- | ----------- |
| +11.2% |  +161 | 100.0% | 1,433 → 1,594 | `pytest_runtest_protocol` | `runner.py` |

##### `(garbage collector)` (`<unknown>`)

|   Change | Delta |             % |   Samples | Caller                                               | Location        |
| -------: | ----: | ------------: | --------: | ---------------------------------------------------- | --------------- |
| +6000.0% |   +60 |  0.6% → 26.4% |    1 → 61 | `namedtuple.<locals>._make`                          | `__init__.py`   |
|    +5.6% |    +7 | 80.8% → 57.6% | 126 → 133 | `recursive_property.<locals>.forced_or_cached_value` | `strategies.py` |
|  removed |    -3 |   1.9% → 0.0% |     3 → 0 | `getsource`                                          | `inspect.py`    |
|      new |    +3 |   0.0% → 1.3% |     0 → 3 | `suppress.__exit__`                                  | `contextlib.py` |
|      new |    +2 |   0.0% → 0.9% |     0 → 2 | `Tracer.trace_line`                                  | `scrutineer.py` |

##### `checkcache` (`<frozen linecache>`)

| Change | Delta |      % | Samples | Caller                                          | Location       |
| -----: | ----: | -----: | ------: | ----------------------------------------------- | -------------- |
| +32.4% |   +11 | 100.0% | 34 → 45 | `StackSummary._extract_from_extended_frame_gen` | `traceback.py` |

##### `Mapping.get` (`<frozen _collections_abc>`)

| Change | Delta |             % | Samples | Caller                  | Location        |
| -----: | ----: | ------------: | ------: | ----------------------- | --------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `get_trimmed_traceback` | `escalation.py` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

| Change | Delta |            % | Samples | Caller             | Location                        |
| -----: | ----: | -----------: | ------: | ------------------ | ------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `_handle_fromlist` | `<frozen importlib._bootstrap>` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|  Change | Delta |            % | Samples | Caller                      | Location                        |
| ------: | ----: | -----------: | ------: | --------------------------- | ------------------------------- |
| +100.0% |    +1 |       100.0% |   1 → 2 | `<module>`                  | `__init__.py`                   |
|     new |    +1 | 0.0% → 50.0% |   0 → 1 | `<module>`                  | `conftest.py`                   |
|     new |    +1 | 0.0% → 50.0% |   0 → 1 | `<module>`                  | `core.py`                       |
|     new |    +1 | 0.0% → 50.0% |   0 → 1 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |
|     new |    +1 | 0.0% → 50.0% |   0 → 1 | `_gcd_import`               | `<frozen importlib._bootstrap>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|  Change | Delta |      % | Samples | Caller           | Location                        |
| ------: | ----: | -----: | ------: | ---------------- | ------------------------------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `_gcd_import` (`<frozen importlib._bootstrap>`)

| Change | Delta |             % | Samples | Caller          | Location      |
| -----: | ----: | ------------: | ------: | --------------- | ------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `import_module` | `__init__.py` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>`)

| Change | Delta |             % | Samples | Caller     | Location  |
| -----: | ----: | ------------: | ------: | ---------- | --------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<module>` | `core.py` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

|  Change | Delta |      % | Samples | Caller                    | Location                        |
| ------: | ----: | -----: | ------: | ------------------------- | ------------------------------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `accept.<locals>.test_dictionary` (`test_shrink_quality.py`)

| Change | Delta |      % |  Samples | Caller               | Location    |
| -----: | ----: | -----: | -------: | -------------------- | ----------- |
| -32.8% |   -38 | 100.0% | 116 → 78 | `pytest_pyfunc_call` | `python.py` |

##### `test_dictionary` (`test_shrink_quality.py`)

| Change | Delta |      % |  Samples | Caller                                 | Location   |
| -----: | ----: | -----: | -------: | -------------------------------------- | ---------- |
| -32.8% |   -38 | 100.0% | 116 → 78 | `flaky.<locals>.accept.<locals>.inner` | `utils.py` |

##### `flaky.<locals>.accept.<locals>.inner` (`utils.py`)

| Change | Delta |             % |  Samples | Caller                                                      | Location                 |
| -----: | ----: | ------------: | -------: | ----------------------------------------------------------- | ------------------------ |
| -32.8% |   -38 | 76.3% → 60.5% | 116 → 78 | `accept.<locals>.test_dictionary`                           | `test_shrink_quality.py` |
| +41.7% |   +15 | 23.7% → 39.5% |  36 → 51 | `accept.<locals>.test_can_ignore_left_hand_side_of_flatmap` | `test_shrink_quality.py` |

##### `Integer.short_circuit` (`integer.py`)

| Change | Delta |      % |   Samples | Caller         | Location    |
| -----: | ----: | -----: | --------: | -------------- | ----------- |
|  -5.1% |   -14 | 100.0% | 273 → 259 | `Shrinker.run` | `common.py` |

##### `format_exception` (`traceback.py`)

| Change | Delta |             % | Samples | Caller                  | Location        |
| -----: | ----: | ------------: | ------: | ----------------------- | --------------- |
| -16.4% |   -12 | 81.1% → 80.3% | 73 → 61 | `format_exception`      | `escalation.py` |
| -17.6% |    -3 | 18.9% → 18.4% | 17 → 14 | `ExceptionInfo.getrepr` | `code.py`       |
|    new |    +1 |   0.0% → 1.3% |   0 → 1 | `get_trimmed_traceback` | `escalation.py` |

##### `test_lists_forced_near_top` (`test_shrink_quality.py`)

| Change | Delta |      % | Samples | Caller               | Location    |
| -----: | ----: | -----: | ------: | -------------------- | ----------- |
| -20.5% |    -9 | 100.0% | 44 → 35 | `pytest_pyfunc_call` | `python.py` |

##### `_GeneratorContextManager.__exit__` (`contextlib.py`)

| Change | Delta |             % | Samples | Caller                                                  | Location     |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------- | ------------ |
| -40.9% |    -9 | 91.7% → 81.3% | 22 → 13 | `StateForActualGivenExecution.execute_once`             | `core.py`    |
|    new |    +2 |  0.0% → 12.5% |   0 → 2 | `BuildContext.prep_args_kwargs_from_strategies`         | `control.py` |
| -50.0% |    -1 |   8.3% → 6.3% |   2 → 1 | `StateForActualGivenExecution._execute_once_for_engine` | `core.py`    |

##### `format_exception` (`escalation.py`)

| Change | Delta |             % | Samples | Caller                                                  | Location  |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------- | --------- |
|  -5.3% |    -5 | 95.0% → 97.8% | 95 → 90 | `StateForActualGivenExecution._execute_once_for_engine` | `core.py` |
| -60.0% |    -3 |   5.0% → 2.2% |   5 → 2 | `StateForActualGivenExecution.run_engine`               | `core.py` |

##### `get_seeder_and_restorer.<locals>.restore_all` (`entropy.py`)

| Change | Delta |      % | Samples | Caller               | Location     |
| -----: | ----: | -----: | ------: | -------------------- | ------------ |
| -53.3% |    -8 | 100.0% |  15 → 7 | `deterministic_PRNG` | `entropy.py` |

##### `Shrinker.redistribute_numeric_pairs` (`shrinker.py`)

| Change | Delta |      % | Samples | Caller                            | Location      |
| -----: | ----: | -----: | ------: | --------------------------------- | ------------- |
| -14.9% |    -7 | 100.0% | 47 → 40 | `Shrinker.step.<locals>.<lambda>` | `shrinker.py` |

##### `Shrinker.redistribute_numeric_pairs.<locals>.boost` (`shrinker.py`)

| Change | Delta |      % | Samples | Caller         | Location        |
| -----: | ----: | -----: | ------: | -------------- | --------------- |
| -14.9% |    -7 | 100.0% | 47 → 40 | `find_integer` | `junkdrawer.py` |

##### `deterministic_PRNG` (`entropy.py`)

| Change | Delta |      % | Samples | Caller                              | Location        |
| -----: | ----: | -----: | ------: | ----------------------------------- | --------------- |
| -40.0% |    -6 | 100.0% |  15 → 9 | `_GeneratorContextManager.__exit__` | `contextlib.py` |

##### `FrameSummary._set_lines` (`traceback.py`)

| Change | Delta |      % | Samples | Caller              | Location       |
| -----: | ----: | -----: | ------: | ------------------- | -------------- |
| -50.0% |    -4 | 100.0% |   8 → 4 | `FrameSummary.line` | `traceback.py` |

##### `FrameSummary.line` (`traceback.py`)

| Change | Delta |      % | Samples | Caller                                          | Location       |
| -----: | ----: | -----: | ------: | ----------------------------------------------- | -------------- |
| -11.8% |    -4 | 100.0% | 34 → 30 | `StackSummary._extract_from_extended_frame_gen` | `traceback.py` |

##### `TracebackException.format` (`traceback.py`)

| Change | Delta |      % | Samples | Caller             | Location       |
| -----: | ----: | -----: | ------: | ------------------ | -------------- |
|  -6.1% |    -4 | 100.0% | 66 → 62 | `format_exception` | `traceback.py` |

##### `test_minimize_duplicated_characters_within_a_choice` (`test_shrink_quality.py`)

| Change | Delta |      % | Samples | Caller               | Location    |
| -----: | ----: | -----: | ------: | -------------------- | ----------- |
| -36.4% |    -4 | 100.0% |  11 → 7 | `pytest_pyfunc_call` | `python.py` |

##### `test_minimize_list_of_fairly_non_unique_ints` (`test_shrink_quality.py`)

| Change | Delta |      % | Samples | Caller               | Location    |
| -----: | ----: | -----: | ------: | -------------------- | ----------- |
| -80.0% |    -4 | 100.0% |   5 → 1 | `pytest_pyfunc_call` | `python.py` |

##### `test_shrink_text_differs_from_upper_to_ascii` (`test_shrink_quality.py`)

| Change | Delta |      % | Samples | Caller               | Location    |
| -----: | ----: | -----: | ------: | -------------------- | ----------- |
| -57.1% |    -4 | 100.0% |   7 → 3 | `pytest_pyfunc_call` | `python.py` |

##### `BuildsStrategy.do_validate` (`core.py`)

| Change | Delta |      % | Samples | Caller                    | Location        |
| -----: | ----: | -----: | ------: | ------------------------- | --------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `SearchStrategy.validate` | `strategies.py` |

##### `ExceptionInfo.getrepr` (`code.py`)

| Change | Delta |      % | Samples | Caller                  | Location   |
| -----: | ----: | -----: | ------: | ----------------------- | ---------- |
| -15.0% |    -3 | 100.0% | 20 → 17 | `Node._repr_failure_py` | `nodes.py` |

##### `lazycache` (`<frozen linecache>`)

| Change | Delta |      % | Samples | Caller                                          | Location       |
| -----: | ----: | -----: | ------: | ----------------------------------------------- | -------------- |
| -42.9% |    -3 | 100.0% |   7 → 4 | `StackSummary._extract_from_extended_frame_gen` | `traceback.py` |

##### `getline` (`<frozen linecache>`)

|  Change | Delta |             % | Samples | Caller                    | Location       |
| ------: | ----: | ------------: | ------: | ------------------------- | -------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `FrameSummary._set_lines` | `traceback.py` |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `<module>` (`__main__.py`)

| Change | Delta |      % |       Samples | Callee          | Location      |
| -----: | ----: | -----: | ------------: | --------------- | ------------- |
| +11.3% |  +162 | 100.0% | 1,433 → 1,595 | `_console_main` | `__init__.py` |

##### `HookCaller.__call__` (`_hooks.py`)

| Change | Delta |      % |       Samples | Callee                    | Location      |
| -----: | ----: | -----: | ------------: | ------------------------- | ------------- |
| +11.3% |  +162 | 100.0% | 1,433 → 1,595 | `PluginManager._hookexec` | `_manager.py` |

##### `PluginManager._hookexec` (`_manager.py`)

| Change | Delta |      % |       Samples | Callee       | Location      |
| -----: | ----: | -----: | ------------: | ------------ | ------------- |
| +11.3% |  +162 | 100.0% | 1,433 → 1,595 | `_multicall` | `_callers.py` |

##### `_console_main` (`__init__.py`)

| Change | Delta |      % |       Samples | Callee  | Location      |
| -----: | ----: | -----: | ------------: | ------- | ------------- |
| +11.3% |  +162 | 100.0% | 1,433 → 1,595 | `_main` | `__init__.py` |

##### `_main` (`__init__.py`)

| Change | Delta |              % |       Samples | Callee                | Location      |
| -----: | ----: | -------------: | ------------: | --------------------- | ------------- |
| +11.2% |  +161 | 100.0% → 99.9% | 1,433 → 1,594 | `HookCaller.__call__` | `_hooks.py`   |
|    new |    +1 |    0.0% → 0.1% |         0 → 1 | `_prepareconfig`      | `__init__.py` |

##### `_multicall` (`_callers.py`)

| Change | Delta |              % |       Samples | Callee                    | Location    |
| -----: | ----: | -------------: | ------------: | ------------------------- | ----------- |
| +11.2% |  +161 | 100.0% → 99.9% | 1,433 → 1,594 | `pytest_cmdline_main`     | `main.py`   |
| +11.2% |  +161 | 100.0% → 99.9% | 1,433 → 1,594 | `pytest_pyfunc_call`      | `python.py` |
| +11.2% |  +161 | 100.0% → 99.9% | 1,433 → 1,594 | `pytest_runtest_call`     | `runner.py` |
| +11.2% |  +161 | 100.0% → 99.9% | 1,433 → 1,594 | `pytest_runtest_protocol` | `runner.py` |
| +11.2% |  +161 | 100.0% → 99.9% | 1,433 → 1,594 | `pytest_runtestloop`      | `main.py`   |

##### `_run_code` (`<frozen runpy>`)

| Change | Delta |      % |       Samples | Callee       | Location         |
| -----: | ----: | -----: | ------------: | ------------ | ---------------- |
| +11.3% |  +162 |  99.9% | 1,433 → 1,595 | `<module>`   | `__main__.py`    |
| +11.3% |  +162 | 100.0% | 1,434 → 1,596 | `run_module` | `<frozen runpy>` |

##### `_run_module_as_main` (`<frozen runpy>`)

| Change | Delta |      % |       Samples | Callee      | Location         |
| -----: | ----: | -----: | ------------: | ----------- | ---------------- |
| +11.3% |  +162 | 100.0% | 1,434 → 1,596 | `_run_code` | `<frozen runpy>` |

##### `_run_module_code` (`<frozen runpy>`)

| Change | Delta |      % |       Samples | Callee      | Location         |
| -----: | ----: | -----: | ------------: | ----------- | ---------------- |
| +11.3% |  +162 | 100.0% | 1,433 → 1,595 | `_run_code` | `<frozen runpy>` |

##### `accept.<locals>.inner` (`debug.py`)

|  Change | Delta |           % |       Samples | Callee                                                    | Location  |
| ------: | ----: | ----------: | ------------: | --------------------------------------------------------- | --------- |
|  +11.3% |  +162 |      100.0% | 1,431 → 1,593 | `given.<locals>.run_test_as_given.<locals>.wrapped_test`  | `core.py` |
| +100.0% |    +2 | 0.1% → 0.3% |         2 → 4 | `StateForActualGivenExecution.execute_once.<locals>.test` | `core.py` |

##### `minimal` (`debug.py`)

| Change | Delta |      % |       Samples | Callee                  | Location   |
| -----: | ----: | -----: | ------------: | ----------------------- | ---------- |
| +11.3% |  +162 | 100.0% | 1,431 → 1,593 | `accept.<locals>.inner` | `debug.py` |

##### `run_module` (`<frozen runpy>`)

| Change | Delta |     % |       Samples | Callee             | Location         |
| -----: | ----: | ----: | ------------: | ------------------ | ---------------- |
| +11.3% |  +162 | 99.9% | 1,433 → 1,595 | `_run_module_code` | `<frozen runpy>` |

##### `CallInfo.from_call` (`runner.py`)

| Change | Delta |      % |       Samples | Callee                              | Location    |
| -----: | ----: | -----: | ------------: | ----------------------------------- | ----------- |
| +11.2% |  +161 | 100.0% | 1,433 → 1,594 | `call_and_report.<locals>.<lambda>` | `runner.py` |

##### `Function.runtest` (`python.py`)

| Change | Delta |      % |       Samples | Callee                | Location    |
| -----: | ----: | -----: | ------------: | --------------------- | ----------- |
| +11.2% |  +161 | 100.0% | 1,433 → 1,594 | `HookCaller.__call__` | `_hooks.py` |

##### `_main` (`main.py`)

| Change | Delta |      % |       Samples | Callee                | Location    |
| -----: | ----: | -----: | ------------: | --------------------- | ----------- |
| +11.2% |  +161 | 100.0% | 1,433 → 1,594 | `HookCaller.__call__` | `_hooks.py` |

##### `call_and_report` (`runner.py`)

| Change | Delta |      % |       Samples | Callee               | Location    |
| -----: | ----: | -----: | ------------: | -------------------- | ----------- |
| +11.2% |  +161 | 100.0% | 1,433 → 1,594 | `CallInfo.from_call` | `runner.py` |

##### `call_and_report.<locals>.<lambda>` (`runner.py`)

| Change | Delta |      % |       Samples | Callee                | Location    |
| -----: | ----: | -----: | ------------: | --------------------- | ----------- |
| +11.2% |  +161 | 100.0% | 1,433 → 1,594 | `HookCaller.__call__` | `_hooks.py` |

##### `given.<locals>.run_test_as_given.<locals>.wrapped_test` (`core.py`)

| Change | Delta |             % |       Samples | Callee                                    | Location        |
| -----: | ----: | ------------: | ------------: | ----------------------------------------- | --------------- |
| +10.3% |  +143 | 97.0% → 96.2% | 1,390 → 1,533 | `StateForActualGivenExecution.run_engine` | `core.py`       |
| +29.4% |   +20 |   4.7% → 5.5% |       68 → 88 | `get_trimmed_traceback`                   | `escalation.py` |

##### `pytest_cmdline_main` (`main.py`)

| Change | Delta |      % |       Samples | Callee         | Location  |
| -----: | ----: | -----: | ------------: | -------------- | --------- |
| +11.2% |  +161 | 100.0% | 1,433 → 1,594 | `wrap_session` | `main.py` |

##### `pytest_pyfunc_call` (`python.py`)

|  Change | Delta |             % |   Samples | Callee                                                      | Location                 |
| ------: | ----: | ------------: | --------: | ----------------------------------------------------------- | ------------------------ |
| +132.7% |   +73 |   3.8% → 8.0% |  55 → 128 | `accept.<locals>.test_lowering_together_negative`           | `test_shrink_quality.py` |
|  +39.6% |   +42 |   7.4% → 9.3% | 106 → 148 | `test_minimize_one_of`                                      | `test_shrink_quality.py` |
|  -32.8% |   -38 |   8.1% → 4.9% |  116 → 78 | `accept.<locals>.test_dictionary`                           | `test_shrink_quality.py` |
|  +12.1% |   +22 | 12.7% → 12.8% | 182 → 204 | `test_find_large_union_list`                                | `test_shrink_quality.py` |
|  +41.7% |   +15 |   2.5% → 3.2% |   36 → 51 | `accept.<locals>.test_can_ignore_left_hand_side_of_flatmap` | `test_shrink_quality.py` |

##### `pytest_runtest_call` (`runner.py`)

| Change | Delta |      % |       Samples | Callee             | Location    |
| -----: | ----: | -----: | ------------: | ------------------ | ----------- |
| +11.2% |  +161 | 100.0% | 1,433 → 1,594 | `Function.runtest` | `python.py` |

##### `pytest_runtest_protocol` (`runner.py`)

| Change | Delta |      % |       Samples | Callee            | Location    |
| -----: | ----: | -----: | ------------: | ----------------- | ----------- |
| +11.2% |  +161 | 100.0% | 1,433 → 1,594 | `runtestprotocol` | `runner.py` |

##### `pytest_runtestloop` (`main.py`)

| Change | Delta |      % |       Samples | Callee                | Location    |
| -----: | ----: | -----: | ------------: | --------------------- | ----------- |
| +11.2% |  +161 | 100.0% | 1,433 → 1,594 | `HookCaller.__call__` | `_hooks.py` |

##### `runtestprotocol` (`runner.py`)

| Change | Delta |      % |       Samples | Callee            | Location    |
| -----: | ----: | -----: | ------------: | ----------------- | ----------- |
| +11.2% |  +161 | 100.0% | 1,433 → 1,594 | `call_and_report` | `runner.py` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>`)

| Change | Delta |            % | Samples | Callee           | Location                        |
| -----: | ----: | -----------: | ------: | ---------------- | ------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `_find_and_load` (`<frozen importlib._bootstrap>`)

|  Change | Delta |      % | Samples | Callee                    | Location                        |
| ------: | ----: | -----: | ------: | ------------------------- | ------------------------------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>`)

|  Change | Delta |      % | Samples | Callee           | Location                        |
| ------: | ----: | -----: | ------: | ---------------- | ------------------------------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `_load_unlocked` | `<frozen importlib._bootstrap>` |

##### `_gcd_import` (`<frozen importlib._bootstrap>`)

| Change | Delta |             % | Samples | Callee           | Location                        |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_find_and_load` | `<frozen importlib._bootstrap>` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>`)

| Change | Delta |             % | Samples | Callee                      | Location                        |
| -----: | ----: | ------------: | ------: | --------------------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>`)

| Change | Delta |            % | Samples | Callee                               | Location     |
| -----: | ----: | -----------: | ------: | ------------------------------------ | ------------ |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `AssertionRewritingHook.exec_module` | `rewrite.py` |

##### `accept.<locals>.test_dictionary` (`test_shrink_quality.py`)

| Change | Delta |      % |  Samples | Callee                                 | Location   |
| -----: | ----: | -----: | -------: | -------------------------------------- | ---------- |
| -32.8% |   -38 | 100.0% | 116 → 78 | `flaky.<locals>.accept.<locals>.inner` | `utils.py` |

##### `test_dictionary` (`test_shrink_quality.py`)

| Change | Delta |      % |  Samples | Callee    | Location   |
| -----: | ----: | -----: | -------: | --------- | ---------- |
| -32.8% |   -38 | 100.0% | 116 → 78 | `minimal` | `debug.py` |

##### `flaky.<locals>.accept.<locals>.inner` (`utils.py`)

| Change | Delta |             % |  Samples | Callee                                      | Location                 |
| -----: | ----: | ------------: | -------: | ------------------------------------------- | ------------------------ |
| -32.8% |   -38 | 76.3% → 60.5% | 116 → 78 | `test_dictionary`                           | `test_shrink_quality.py` |
| +41.7% |   +15 | 23.7% → 39.5% |  36 → 51 | `test_can_ignore_left_hand_side_of_flatmap` | `test_shrink_quality.py` |

##### `Integer.short_circuit` (`integer.py`)

| Change | Delta |             % |   Samples | Callee              | Location    |
| -----: | ----: | ------------: | --------: | ------------------- | ----------- |
| -12.8% |   -15 | 42.9% → 39.4% | 117 → 102 | `Shrinker.consider` | `common.py` |

##### `format_exception` (`traceback.py`)

| Change | Delta |             % | Samples | Callee                        | Location       |
| -----: | ----: | ------------: | ------: | ----------------------------- | -------------- |
|  -6.1% |    -4 | 73.3% → 81.6% | 66 → 62 | `TracebackException.format`   | `traceback.py` |
|    new |    +1 |   0.0% → 1.3% |   0 → 1 | `FrameSummary.__init__`       | `traceback.py` |
| -50.0% |    -1 |   2.2% → 1.3% |   2 → 1 | `TracebackException.__init__` | `traceback.py` |

##### `test_lists_forced_near_top` (`test_shrink_quality.py`)

| Change | Delta |      % | Samples | Callee    | Location   |
| -----: | ----: | -----: | ------: | --------- | ---------- |
| -20.5% |    -9 | 100.0% | 44 → 35 | `minimal` | `debug.py` |

##### `_GeneratorContextManager.__exit__` (`contextlib.py`)

| Change | Delta |             % | Samples | Callee                  | Location         |
| -----: | ----: | ------------: | ------: | ----------------------- | ---------------- |
| -40.0% |    -6 | 62.5% → 56.3% |  15 → 9 | `deterministic_PRNG`    | `entropy.py`     |
|    new |    +1 |   0.0% → 6.3% |   0 → 1 | `(garbage collector)`   | `<unknown>`      |
|    new |    +1 |   0.0% → 6.3% |   0 → 1 | `TupleStrategy.do_draw` | `collections.py` |

##### `format_exception` (`escalation.py`)

| Change | Delta |             % | Samples | Callee                  | Location       |
| -----: | ----: | ------------: | ------: | ----------------------- | -------------- |
| -16.4% |   -12 | 73.0% → 66.3% | 73 → 61 | `format_exception`      | `traceback.py` |
|  -4.2% |    -1 | 24.0% → 25.0% | 24 → 23 | `Function.repr_failure` | `python.py`    |

##### `get_seeder_and_restorer.<locals>.restore_all` (`entropy.py`)

|  Change | Delta |           % | Samples | Callee            | Location    |
| ------: | ----: | ----------: | ------: | ----------------- | ----------- |
| removed |    -1 | 6.7% → 0.0% |   1 → 0 | `Random.setstate` | `random.py` |

##### `Shrinker.redistribute_numeric_pairs` (`shrinker.py`)

| Change | Delta |      % | Samples | Callee         | Location        |
| -----: | ----: | -----: | ------: | -------------- | --------------- |
| -14.9% |    -7 | 100.0% | 47 → 40 | `find_integer` | `junkdrawer.py` |

##### `Shrinker.redistribute_numeric_pairs.<locals>.boost` (`shrinker.py`)

| Change | Delta |      % | Samples | Callee                        | Location      |
| -----: | ----: | -----: | ------: | ----------------------------- | ------------- |
| -14.9% |    -7 | 100.0% | 47 → 40 | `Shrinker.consider_new_nodes` | `shrinker.py` |

##### `deterministic_PRNG` (`entropy.py`)

| Change | Delta |              % | Samples | Callee                                         | Location     |
| -----: | ----: | -------------: | ------: | ---------------------------------------------- | ------------ |
| -53.3% |    -8 | 100.0% → 77.8% |  15 → 7 | `get_seeder_and_restorer.<locals>.restore_all` | `entropy.py` |

##### `FrameSummary._set_lines` (`traceback.py`)

|  Change | Delta |            % | Samples | Callee    | Location             |
| ------: | ----: | -----------: | ------: | --------- | -------------------- |
| removed |    -1 | 12.5% → 0.0% |   1 → 0 | `getline` | `<frozen linecache>` |

##### `FrameSummary.line` (`traceback.py`)

| Change | Delta |             % | Samples | Callee                    | Location       |
| -----: | ----: | ------------: | ------: | ------------------------- | -------------- |
| -50.0% |    -4 | 23.5% → 13.3% |   8 → 4 | `FrameSummary._set_lines` | `traceback.py` |

##### `TracebackException.format` (`traceback.py`)

|  Change | Delta |             % | Samples | Callee                        | Location       |
| ------: | ----: | ------------: | ------: | ----------------------------- | -------------- |
|   +9.4% |    +5 | 80.3% → 93.5% | 53 → 58 | `StackSummary.format`         | `traceback.py` |
|     new |    +1 |   0.0% → 1.6% |   0 → 1 | `_ExceptionPrintContext.emit` | `traceback.py` |
| removed |    -1 |   1.5% → 0.0% |   1 → 0 | `__init__`                    | `<unknown>`    |

##### `test_minimize_duplicated_characters_within_a_choice` (`test_shrink_quality.py`)

| Change | Delta |      % | Samples | Callee    | Location   |
| -----: | ----: | -----: | ------: | --------- | ---------- |
| -36.4% |    -4 | 100.0% |  11 → 7 | `minimal` | `debug.py` |

##### `test_minimize_list_of_fairly_non_unique_ints` (`test_shrink_quality.py`)

| Change | Delta |      % | Samples | Callee    | Location   |
| -----: | ----: | -----: | ------: | --------- | ---------- |
| -80.0% |    -4 | 100.0% |   5 → 1 | `minimal` | `debug.py` |

##### `test_shrink_text_differs_from_upper_to_ascii` (`test_shrink_quality.py`)

| Change | Delta |      % | Samples | Callee    | Location   |
| -----: | ----: | -----: | ------: | --------- | ---------- |
| -57.1% |    -4 | 100.0% |   7 → 3 | `minimal` | `debug.py` |

##### `BuildsStrategy.do_validate` (`core.py`)

| Change | Delta |      % | Samples | Callee                    | Location        |
| -----: | ----: | -----: | ------: | ------------------------- | --------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `SearchStrategy.validate` | `strategies.py` |

##### `ExceptionInfo.getrepr` (`code.py`)

| Change | Delta |             % | Samples | Callee                    | Location       |
| -----: | ----: | ------------: | ------: | ------------------------- | -------------- |
| -17.6% |    -3 | 85.0% → 82.4% | 17 → 14 | `format_exception`        | `traceback.py` |
|    new |    +1 |   0.0% → 5.9% |   0 → 1 | `ExceptionInfo.traceback` | `code.py`      |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

Common call stack: `pytest_pyfunc_call` (`python.py`) ← `_multicall` (`_callers.py`) ← `PluginManager._hookexec` (`_manager.py`) ← `HookCaller.__call__` (`_hooks.py`) ← `Function.runtest` (`python.py`) ← `pytest_runtest_call` (`runner.py`) ← `_multicall` (`_callers.py`) ← `PluginManager._hookexec` (`_manager.py`) ← `HookCaller.__call__` (`_hooks.py`) ← `call_and_report.<locals>.<lambda>` (`runner.py`) ← `CallInfo.from_call` ← `call_and_report` ← `runtestprotocol` ← `pytest_runtest_protocol` ← `_multicall` (`_callers.py`) ← `PluginManager._hookexec` (`_manager.py`) ← `HookCaller.__call__` (`_hooks.py`) ← `pytest_runtestloop` (`main.py`) ← `_multicall` (`_callers.py`) ← `PluginManager._hookexec` (`_manager.py`) ← `HookCaller.__call__` (`_hooks.py`) ← `_main` (`main.py`) ← `wrap_session` ← `pytest_cmdline_main` ← `_multicall` (`_callers.py`) ← `PluginManager._hookexec` (`_manager.py`) ← `HookCaller.__call__` (`_hooks.py`) ← `_main` (`__init__.py`) ← `_console_main` ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code` ← `run_module` ← `_run_code` ← `_run_module_as_main`

|  Change | Delta |           % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------: | ----: | ----------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|     new |   +61 | 0.0% → 3.8% |  0 → 61 | `(garbage collector)` ← `namedtuple.<locals>._make` (`__init__.py`) ← `_generate_tokens_from_c_tokenizer` (`tokenize.py`) ← `getblock` (`inspect.py`) ← `getsourcelines` ← `getsource` ← `function_digest` (`reflection.py`) ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_lowering_together_negative` (`test_shrink_quality.py`) ← `StateForActualGivenExecution.execute_once.<locals>.test` (`core.py`) ← `accept.<locals>.test_lowering_together_negative` (`test_shrink_quality.py`) ← `StateForActualGivenExecution.execute_once.<locals>.run` (`core.py`) ← `default_executor` ← `StateForActualGivenExecution.execute_once` ← `StateForActualGivenExecution._execute_once_for_engine` ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.generate_new_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.test_lowering_together_negative` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| +105.3% |   +20 | 1.3% → 2.4% | 19 → 39 | `_get_code_position` (`traceback.py`) ← `_walk_tb_with_full_positions` ← `StackSummary._extract_from_extended_frame_gen` ← `extract_tb` ← `get_trimmed_traceback` (`escalation.py`) ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `Shrinker.cached_test_function` (`shrinker.py`) ← `Shrinker.try_trivial_spans` ← `Shrinker.step.<locals>.<lambda>` ← `ChoiceTree.step` (`choicetree.py`) ← `Shrinker.step` (`shrinker.py`) ← `Shrinker.fixate_shrink_passes` ← `Shrinker.greedy_shrink` ← `Shrinker.shrink` ← `ConjectureRunner.shrink` (`engine.py`) ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_find_large_union_list` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  +46.2% |   +12 | 1.8% → 2.4% | 26 → 38 | `_get_code_position` (`traceback.py`) ← `_walk_tb_with_full_positions` ← `StackSummary._extract_from_extended_frame_gen` ← `extract_tb` ← `get_trimmed_traceback` (`escalation.py`) ← `InterestingOrigin.from_exception` ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `Shrinker.cached_test_function` (`shrinker.py`) ← `Shrinker.try_trivial_spans` ← `Shrinker.step.<locals>.<lambda>` ← `ChoiceTree.step` (`choicetree.py`) ← `Shrinker.step` (`shrinker.py`) ← `Shrinker.fixate_shrink_passes` ← `Shrinker.greedy_shrink` ← `Shrinker.shrink` ← `ConjectureRunner.shrink` (`engine.py`) ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_find_large_union_list` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  +88.9% |    +8 | 0.6% → 1.1% |  9 → 17 | `_get_code_position` (`traceback.py`) ← `_walk_tb_with_full_positions` ← `StackSummary._extract_from_extended_frame_gen` ← `extract_tb` ← `get_trimmed_traceback` (`escalation.py`) ← `InterestingOrigin.from_exception` ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `Shrinker.cached_test_function` (`shrinker.py`) ← `Shrinker.try_trivial_spans` ← `Shrinker.step.<locals>.<lambda>` ← `ChoiceTree.step` (`choicetree.py`) ← `Shrinker.step` (`shrinker.py`) ← `Shrinker.fixate_shrink_passes` ← `Shrinker.greedy_shrink` ← `Shrinker.shrink` ← `ConjectureRunner.shrink` (`engine.py`) ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_minimize_list_of_lists` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  +18.4% |    +7 | 2.6% → 2.8% | 38 → 45 | `(garbage collector)` ← `recursive_property.<locals>.forced_or_cached_value` (`strategies.py`) ← `recursive_property` ← `SearchStrategy.is_empty` ← `ConjectureData.draw` (`data.py`) ← `ListStrategy.do_draw` (`collections.py`) ← `ConjectureData.draw` (`data.py`) ← `BuildContext.prep_args_kwargs_from_strategies` (`control.py`) ← `StateForActualGivenExecution.execute_once.<locals>.run` (`core.py`) ← `default_executor` ← `StateForActualGivenExecution.execute_once` ← `StateForActualGivenExecution._execute_once_for_engine` ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `Shrinker.cached_test_function` (`shrinker.py`) ← `Shrinker.try_shrinking_nodes` ← `Shrinker.minimize_nodes.<locals>.<lambda>` ← `Shrinker.consider` (`common.py`) ← `Integer.mask_high_bits.<locals>.try_mask` (`integer.py`) ← `find_integer` (`junkdrawer.py`) ← `Integer.mask_high_bits` (`integer.py`) ← `Integer.short_circuit` ← `Shrinker.run` (`common.py`) ← `Shrinker.shrink` ← `Shrinker.minimize_nodes` (`shrinker.py`) ← `Shrinker.minimize_individual_choices` ← `Shrinker.step.<locals>.<lambda>` ← `ChoiceTree.step` (`choicetree.py`) ← `Shrinker.step` (`shrinker.py`) ← `Shrinker.fixate_shrink_passes` ← `Shrinker.greedy_shrink` ← `Shrinker.shrink` ← `ConjectureRunner.shrink` (`engine.py`) ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_minimize_multiple_elements_in_silly_large_int_range_min_is_not_dupe` (`test_shrink_quality.py`)                                                                                                                                                                                                                             |
| +233.3% |    +7 | 0.2% → 0.6% |  3 → 10 | `_get_code_position` (`traceback.py`) ← `_walk_tb_with_full_positions` ← `StackSummary._extract_from_extended_frame_gen` ← `extract_tb` ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `Shrinker.cached_test_function` (`shrinker.py`) ← `Shrinker.try_trivial_spans` ← `Shrinker.step.<locals>.<lambda>` ← `ChoiceTree.step` (`choicetree.py`) ← `Shrinker.step` (`shrinker.py`) ← `Shrinker.fixate_shrink_passes` ← `Shrinker.greedy_shrink` ← `Shrinker.shrink` ← `ConjectureRunner.shrink` (`engine.py`) ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_can_ignore_left_hand_side_of_flatmap` (`test_shrink_quality.py`) ← `flaky.<locals>.accept.<locals>.inner` (`utils.py`) ← `accept.<locals>.test_can_ignore_left_hand_side_of_flatmap` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| +140.0% |    +7 | 0.3% → 0.8% |  5 → 12 | `_get_code_position` (`traceback.py`) ← `_walk_tb_with_full_positions` ← `StackSummary._extract_from_extended_frame_gen` ← `extract_tb` ← `get_trimmed_traceback` (`escalation.py`) ← `InterestingOrigin.from_exception` ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_minimize_one_of` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  +38.9% |    +7 | 1.3% → 1.6% | 18 → 25 | `_get_code_position` (`traceback.py`) ← `_walk_tb_with_full_positions` ← `StackSummary._extract_from_extended_frame_gen` ← `extract_tb` ← `get_trimmed_traceback` (`escalation.py`) ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_minimize_one_of` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  +33.3% |    +7 | 1.5% → 1.8% | 21 → 28 | `_get_code_position` (`traceback.py`) ← `_walk_tb_with_full_positions` ← `StackSummary._extract_from_extended_frame_gen` ← `extract_tb` ← `get_trimmed_traceback` (`escalation.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` (`core.py`) ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_minimize_one_of` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| +300.0% |    +6 | 0.1% → 0.5% |   2 → 8 | `_get_code_position` (`traceback.py`) ← `_walk_tb_with_full_positions` ← `StackSummary._extract_from_extended_frame_gen` ← `extract_tb` ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `Shrinker.cached_test_function` (`shrinker.py`) ← `Shrinker.try_trivial_spans` ← `Shrinker.step.<locals>.<lambda>` ← `ChoiceTree.step` (`choicetree.py`) ← `Shrinker.step` (`shrinker.py`) ← `Shrinker.fixate_shrink_passes` ← `Shrinker.greedy_shrink` ← `Shrinker.shrink` ← `ConjectureRunner.shrink` (`engine.py`) ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_minimize_long_list` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| +250.0% |    +5 | 0.1% → 0.4% |   2 → 7 | `StackSummary._extract_from_extended_frame_gen` (`traceback.py`) ← `extract_tb` ← `get_trimmed_traceback` (`escalation.py`) ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `Shrinker.cached_test_function` (`shrinker.py`) ← `Shrinker.try_trivial_spans` ← `Shrinker.step.<locals>.<lambda>` ← `ChoiceTree.step` (`choicetree.py`) ← `Shrinker.step` (`shrinker.py`) ← `Shrinker.fixate_shrink_passes` ← `Shrinker.greedy_shrink` ← `Shrinker.shrink` ← `ConjectureRunner.shrink` (`engine.py`) ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_find_large_union_list` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|     new |    +5 | 0.0% → 0.3% |   0 → 5 | `_get_code_position` (`traceback.py`) ← `_walk_tb_with_full_positions` ← `StackSummary._extract_from_extended_frame_gen` ← `extract_tb` ← `get_trimmed_traceback` (`escalation.py`) ← `InterestingOrigin.from_exception` ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `Shrinker.cached_test_function` (`shrinker.py`) ← `Shrinker.try_shrinking_nodes` ← `Shrinker.minimize_nodes.<locals>.<lambda>` ← `Shrinker.consider` (`common.py`) ← `Shrinker.delegate.<locals>.<lambda>` ← `Shrinker.consider` ← `Integer.shrink_by_multiples.<locals>.shrunk` (`integer.py`) ← `find_integer` (`junkdrawer.py`) ← `Integer.shrink_by_multiples` (`integer.py`) ← `Integer.run_step` ← `Shrinker.run` (`common.py`) ← `Shrinker.shrink` ← `Shrinker.call_shrinker` ← `Shrinker.delegate` ← `Float.run_step` (`floats.py`) ← `Shrinker.run` (`common.py`) ← `Shrinker.shrink` ← `Shrinker.minimize_nodes` (`shrinker.py`) ← `Shrinker.minimize_individual_choices` ← `Shrinker.step.<locals>.<lambda>` ← `ChoiceTree.step` (`choicetree.py`) ← `Shrinker.step` (`shrinker.py`) ← `Shrinker.fixate_shrink_passes` ← `Shrinker.greedy_shrink` ← `Shrinker.shrink` ← `ConjectureRunner.shrink` (`engine.py`) ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_sum_of_pair_separated_float` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                           |
|  +71.4% |    +5 | 0.5% → 0.8% |  7 → 12 | `_get_code_position` (`traceback.py`) ← `_walk_tb_with_full_positions` ← `StackSummary._extract_from_extended_frame_gen` ← `extract_tb` ← `get_trimmed_traceback` (`escalation.py`) ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `ConjectureRunner.generate_new_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_minimize_one_of` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `GenericCache.__balance` (`cache.py`) ← `GenericCache.__setitem__` ← `ConjectureRunner._cache` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `Shrinker.cached_test_function` (`shrinker.py`) ← `Shrinker.try_shrinking_nodes` ← `Shrinker.minimize_nodes.<locals>.<lambda>` ← `Shrinker.consider` (`common.py`) ← `Integer.shrink_by_multiples.<locals>.shrunk` (`integer.py`) ← `find_integer` (`junkdrawer.py`) ← `Integer.shrink_by_multiples` (`integer.py`) ← `Integer.run_step` ← `Shrinker.run` (`common.py`) ← `Shrinker.shrink` ← `Shrinker.minimize_nodes` (`shrinker.py`) ← `Shrinker.minimize_individual_choices` ← `Shrinker.step.<locals>.<lambda>` ← `ChoiceTree.step` (`choicetree.py`) ← `Shrinker.step` (`shrinker.py`) ← `Shrinker.fixate_shrink_passes` ← `Shrinker.greedy_shrink` ← `Shrinker.shrink` ← `ConjectureRunner.shrink` (`engine.py`) ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_perfectly_shrinks_integers` (`test_shrink_quality.py`) ← `StateForActualGivenExecution.execute_once.<locals>.test` (`core.py`) ← `accept.<locals>.test_perfectly_shrinks_integers` (`test_shrink_quality.py`) ← `StateForActualGivenExecution.execute_once.<locals>.run` (`core.py`) ← `default_executor` ← `StateForActualGivenExecution.execute_once` ← `StateForActualGivenExecution._execute_once_for_engine` ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.generate_new_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.test_perfectly_shrinks_integers` (`test_shrink_quality.py`) |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `_get_code_position` (`traceback.py`) ← `_walk_tb_with_full_positions` ← `StackSummary._extract_from_extended_frame_gen` ← `extract_tb` ← `InterestingOrigin.from_exception` (`escalation.py`) ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `ConjectureRunner.generate_new_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_minimize_one_of` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  +36.4% |    +4 | 0.8% → 0.9% | 11 → 15 | `_get_code_position` (`traceback.py`) ← `_walk_tb_with_full_positions` ← `StackSummary._extract_from_extended_frame_gen` ← `extract_tb` ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `Shrinker.cached_test_function` (`shrinker.py`) ← `Shrinker.try_trivial_spans` ← `Shrinker.step.<locals>.<lambda>` ← `ChoiceTree.step` (`choicetree.py`) ← `Shrinker.step` (`shrinker.py`) ← `Shrinker.fixate_shrink_passes` ← `Shrinker.greedy_shrink` ← `Shrinker.shrink` ← `ConjectureRunner.shrink` (`engine.py`) ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_minimize_sets_of_sets` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `_get_code_position` (`traceback.py`) ← `_walk_tb_with_full_positions` ← `StackSummary._extract_from_extended_frame_gen` ← `extract_tb` ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `Shrinker.try_shrinking_nodes` (`shrinker.py`) ← `Shrinker.minimize_nodes` ← `Shrinker.minimize_individual_choices` ← `Shrinker.step.<locals>.<lambda>` ← `ChoiceTree.step` (`choicetree.py`) ← `Shrinker.step` (`shrinker.py`) ← `Shrinker.fixate_shrink_passes` ← `Shrinker.greedy_shrink` ← `Shrinker.shrink` ← `ConjectureRunner.shrink` (`engine.py`) ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_dictionary` (`test_shrink_quality.py`) ← `flaky.<locals>.accept.<locals>.inner` (`utils.py`) ← `accept.<locals>.test_dictionary` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| +400.0% |    +4 | 0.1% → 0.3% |   1 → 5 | `_get_code_position` (`traceback.py`) ← `_walk_tb_with_full_positions` ← `StackSummary._extract_from_extended_frame_gen` ← `extract_tb` ← `get_trimmed_traceback` (`escalation.py`) ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `Shrinker.cached_test_function` (`shrinker.py`) ← `Shrinker.consider_new_nodes` ← `Shrinker.redistribute_numeric_pairs.<locals>.boost` ← `find_integer` (`junkdrawer.py`) ← `Shrinker.redistribute_numeric_pairs` (`shrinker.py`) ← `Shrinker.step.<locals>.<lambda>` ← `ChoiceTree.step` (`choicetree.py`) ← `Shrinker.step` (`shrinker.py`) ← `Shrinker.fixate_shrink_passes` ← `Shrinker.greedy_shrink` ← `Shrinker.shrink` ← `ConjectureRunner.shrink` (`engine.py`) ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_sum_of_pair_mixed` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  +80.0% |    +4 | 0.3% → 0.6% |   5 → 9 | `_get_code_position` (`traceback.py`) ← `_walk_tb_with_full_positions` ← `StackSummary._extract_from_extended_frame_gen` ← `extract_tb` ← `get_trimmed_traceback` (`escalation.py`) ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `Shrinker.cached_test_function` (`shrinker.py`) ← `Shrinker.try_shrinking_nodes` ← `Shrinker.minimize_nodes.<locals>.<lambda>` ← `Shrinker.consider` (`common.py`) ← `Integer.mask_high_bits.<locals>.try_mask` (`integer.py`) ← `find_integer` (`junkdrawer.py`) ← `Integer.mask_high_bits` (`integer.py`) ← `Integer.short_circuit` ← `Shrinker.run` (`common.py`) ← `Shrinker.shrink` ← `Shrinker.minimize_nodes` (`shrinker.py`) ← `Shrinker.minimize_individual_choices` ← `Shrinker.step.<locals>.<lambda>` ← `ChoiceTree.step` (`choicetree.py`) ← `Shrinker.step` (`shrinker.py`) ← `Shrinker.fixate_shrink_passes` ← `Shrinker.greedy_shrink` ← `Shrinker.shrink` ← `ConjectureRunner.shrink` (`engine.py`) ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_minimize_multiple_elements_in_silly_large_int_range_min_is_not_dupe` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| +400.0% |    +4 | 0.1% → 0.3% |   1 → 5 | `_get_code_position` (`traceback.py`) ← `_walk_tb_with_full_positions` ← `StackSummary._extract_from_extended_frame_gen` ← `extract_tb` ← `get_trimmed_traceback` (`escalation.py`) ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `Shrinker.cached_test_function` (`shrinker.py`) ← `Shrinker.try_trivial_spans` ← `Shrinker.step.<locals>.<lambda>` ← `ChoiceTree.step` (`choicetree.py`) ← `Shrinker.step` (`shrinker.py`) ← `Shrinker.fixate_shrink_passes` ← `Shrinker.greedy_shrink` ← `Shrinker.shrink` ← `ConjectureRunner.shrink` (`engine.py`) ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_can_find_sets_unique_by_incomplete_data` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |

### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

Common call stack: `pytest_pyfunc_call` (`python.py`) ← `_multicall` (`_callers.py`) ← `PluginManager._hookexec` (`_manager.py`) ← `HookCaller.__call__` (`_hooks.py`) ← `Function.runtest` (`python.py`) ← `pytest_runtest_call` (`runner.py`) ← `_multicall` (`_callers.py`) ← `PluginManager._hookexec` (`_manager.py`) ← `HookCaller.__call__` (`_hooks.py`) ← `call_and_report.<locals>.<lambda>` (`runner.py`) ← `CallInfo.from_call` ← `call_and_report` ← `runtestprotocol` ← `pytest_runtest_protocol` ← `_multicall` (`_callers.py`) ← `PluginManager._hookexec` (`_manager.py`) ← `HookCaller.__call__` (`_hooks.py`) ← `pytest_runtestloop` (`main.py`) ← `_multicall` (`_callers.py`) ← `PluginManager._hookexec` (`_manager.py`) ← `HookCaller.__call__` (`_hooks.py`) ← `_main` (`main.py`) ← `wrap_session` ← `pytest_cmdline_main` ← `_multicall` (`_callers.py`) ← `PluginManager._hookexec` (`_manager.py`) ← `HookCaller.__call__` (`_hooks.py`) ← `_main` (`__init__.py`) ← `_console_main` ← `<module>` (`__main__.py`) ← `_run_code` (`<frozen runpy>`) ← `_run_module_code` ← `run_module` ← `_run_code` ← `_run_module_as_main`

|  Change | Delta |           % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
|  -21.9% |    -7 | 2.2% → 1.6% | 32 → 25 | `_get_code_position` (`traceback.py`) ← `_walk_tb_with_full_positions` ← `StackSummary._extract_from_extended_frame_gen` ← `extract_tb` ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `Shrinker.cached_test_function` (`shrinker.py`) ← `Shrinker.try_trivial_spans` ← `Shrinker.step.<locals>.<lambda>` ← `ChoiceTree.step` (`choicetree.py`) ← `Shrinker.step` (`shrinker.py`) ← `Shrinker.fixate_shrink_passes` ← `Shrinker.greedy_shrink` ← `Shrinker.shrink` ← `ConjectureRunner.shrink` (`engine.py`) ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_find_large_union_list` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  -58.3% |    -7 | 0.8% → 0.3% |  12 → 5 | `_get_code_position` (`traceback.py`) ← `_walk_tb_with_full_positions` ← `StackSummary._extract_from_extended_frame_gen` ← `extract_tb` ← `get_trimmed_traceback` (`escalation.py`) ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `Shrinker.cached_test_function` (`shrinker.py`) ← `Shrinker.try_trivial_spans` ← `Shrinker.step.<locals>.<lambda>` ← `ChoiceTree.step` (`choicetree.py`) ← `Shrinker.step` (`shrinker.py`) ← `Shrinker.fixate_shrink_passes` ← `Shrinker.greedy_shrink` ← `Shrinker.shrink` ← `ConjectureRunner.shrink` (`engine.py`) ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_minimize_list_of_lists` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| removed |    -5 | 0.3% → 0.0% |   5 → 0 | `_get_code_position` (`traceback.py`) ← `_walk_tb_with_full_positions` ← `StackSummary._extract_from_extended_frame_gen` ← `extract_tb` ← `get_trimmed_traceback` (`escalation.py`) ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `Shrinker.cached_test_function` (`shrinker.py`) ← `Shrinker.try_trivial_spans` ← `Shrinker.step.<locals>.<lambda>` ← `ChoiceTree.step` (`choicetree.py`) ← `Shrinker.step` (`shrinker.py`) ← `Shrinker.fixate_shrink_passes` ← `Shrinker.greedy_shrink` ← `Shrinker.shrink` ← `ConjectureRunner.shrink` (`engine.py`) ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_dictionary` (`test_shrink_quality.py`) ← `flaky.<locals>.accept.<locals>.inner` (`utils.py`) ← `accept.<locals>.test_dictionary` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  -31.3% |    -5 | 1.1% → 0.7% | 16 → 11 | `_get_code_position` (`traceback.py`) ← `_walk_tb_with_full_positions` ← `StackSummary._extract_from_extended_frame_gen` ← `extract_tb` ← `get_trimmed_traceback` (`escalation.py`) ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `Shrinker.cached_test_function` (`shrinker.py`) ← `Shrinker.try_trivial_spans` ← `Shrinker.step.<locals>.<lambda>` ← `ChoiceTree.step` (`choicetree.py`) ← `Shrinker.step` (`shrinker.py`) ← `Shrinker.fixate_shrink_passes` ← `Shrinker.greedy_shrink` ← `Shrinker.shrink` ← `ConjectureRunner.shrink` (`engine.py`) ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_minimize_sets_of_sets` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  -83.3% |    -5 | 0.4% → 0.1% |   6 → 1 | `_get_code_position` (`traceback.py`) ← `_walk_tb_with_full_positions` ← `StackSummary._extract_from_extended_frame_gen` ← `extract_tb` ← `get_trimmed_traceback` (`escalation.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` (`core.py`) ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_dictionary` (`test_shrink_quality.py`) ← `flaky.<locals>.accept.<locals>.inner` (`utils.py`) ← `accept.<locals>.test_dictionary` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `(garbage collector)` ← `recursive_property.<locals>.forced_or_cached_value` (`strategies.py`) ← `recursive_property` ← `SearchStrategy.is_empty` ← `ConjectureData.draw` (`data.py`) ← `BuildContext.prep_args_kwargs_from_strategies` (`control.py`) ← `StateForActualGivenExecution.execute_once.<locals>.run` (`core.py`) ← `default_executor` ← `StateForActualGivenExecution.execute_once` ← `StateForActualGivenExecution._execute_once_for_engine` ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `Shrinker.cached_test_function` (`shrinker.py`) ← `Shrinker.try_shrinking_nodes` ← `Shrinker.minimize_nodes.<locals>.<lambda>` ← `Shrinker.consider` (`common.py`) ← `Integer.short_circuit` (`integer.py`) ← `Shrinker.run` (`common.py`) ← `Shrinker.shrink` ← `Shrinker.minimize_nodes` (`shrinker.py`) ← `Shrinker.minimize_individual_choices` ← `Shrinker.step.<locals>.<lambda>` ← `ChoiceTree.step` (`choicetree.py`) ← `Shrinker.step` (`shrinker.py`) ← `Shrinker.fixate_shrink_passes` ← `Shrinker.greedy_shrink` ← `Shrinker.shrink` ← `ConjectureRunner.shrink` (`engine.py`) ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_lowering_together_mixed` (`test_shrink_quality.py`) ← `StateForActualGivenExecution.execute_once.<locals>.test` (`core.py`) ← `accept.<locals>.test_lowering_together_mixed` (`test_shrink_quality.py`) ← `StateForActualGivenExecution.execute_once.<locals>.run` (`core.py`) ← `default_executor` ← `StateForActualGivenExecution.execute_once` ← `StateForActualGivenExecution._execute_once_for_engine` ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.generate_new_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.test_lowering_together_mixed` (`test_shrink_quality.py`) |
|  -80.0% |    -4 | 0.3% → 0.1% |   5 → 1 | `_get_code_position` (`traceback.py`) ← `_walk_tb_with_full_positions` ← `StackSummary._extract_from_extended_frame_gen` ← `extract_tb` ← `get_trimmed_traceback` (`escalation.py`) ← `InterestingOrigin.from_exception` ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `Shrinker.cached_test_function` (`shrinker.py`) ← `Shrinker.try_shrinking_nodes` ← `Shrinker.minimize_nodes.<locals>.<lambda>` ← `Shrinker.consider` (`common.py`) ← `Integer.mask_high_bits.<locals>.try_mask` (`integer.py`) ← `find_integer` (`junkdrawer.py`) ← `Integer.mask_high_bits` (`integer.py`) ← `Integer.short_circuit` ← `Shrinker.run` (`common.py`) ← `Shrinker.shrink` ← `Shrinker.minimize_nodes` (`shrinker.py`) ← `Shrinker.minimize_individual_choices` ← `Shrinker.step.<locals>.<lambda>` ← `ChoiceTree.step` (`choicetree.py`) ← `Shrinker.step` (`shrinker.py`) ← `Shrinker.fixate_shrink_passes` ← `Shrinker.greedy_shrink` ← `Shrinker.shrink` ← `ConjectureRunner.shrink` (`engine.py`) ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_dictionary` (`test_shrink_quality.py`) ← `flaky.<locals>.accept.<locals>.inner` (`utils.py`) ← `accept.<locals>.test_dictionary` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  -28.6% |    -4 | 1.0% → 0.6% | 14 → 10 | `_get_code_position` (`traceback.py`) ← `_walk_tb_with_full_positions` ← `StackSummary._extract_from_extended_frame_gen` ← `extract_tb` ← `get_trimmed_traceback` (`escalation.py`) ← `InterestingOrigin.from_exception` ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `Shrinker.cached_test_function` (`shrinker.py`) ← `Shrinker.try_shrinking_nodes` ← `Shrinker.minimize_nodes.<locals>.<lambda>` ← `Shrinker.consider` (`common.py`) ← `Integer.mask_high_bits.<locals>.try_mask` (`integer.py`) ← `find_integer` (`junkdrawer.py`) ← `Integer.mask_high_bits` (`integer.py`) ← `Integer.short_circuit` ← `Shrinker.run` (`common.py`) ← `Shrinker.shrink` ← `Shrinker.minimize_nodes` (`shrinker.py`) ← `Shrinker.minimize_individual_choices` ← `Shrinker.step.<locals>.<lambda>` ← `ChoiceTree.step` (`choicetree.py`) ← `Shrinker.step` (`shrinker.py`) ← `Shrinker.fixate_shrink_passes` ← `Shrinker.greedy_shrink` ← `Shrinker.shrink` ← `ConjectureRunner.shrink` (`engine.py`) ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_minimize_multiple_elements_in_silly_large_int_range_min_is_not_dupe` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  -80.0% |    -4 | 0.3% → 0.1% |   5 → 1 | `_get_code_position` (`traceback.py`) ← `_walk_tb_with_full_positions` ← `StackSummary._extract_from_extended_frame_gen` ← `extract_tb` ← `get_trimmed_traceback` (`escalation.py`) ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `Shrinker.try_shrinking_nodes` (`shrinker.py`) ← `Shrinker.minimize_nodes.<locals>.<lambda>` ← `Shrinker.consider` (`common.py`) ← `Integer.short_circuit` (`integer.py`) ← `Shrinker.run` (`common.py`) ← `Shrinker.shrink` ← `Shrinker.minimize_nodes` (`shrinker.py`) ← `Shrinker.minimize_individual_choices` ← `Shrinker.step.<locals>.<lambda>` ← `ChoiceTree.step` (`choicetree.py`) ← `Shrinker.step` (`shrinker.py`) ← `Shrinker.fixate_shrink_passes` ← `Shrinker.greedy_shrink` ← `Shrinker.shrink` ← `ConjectureRunner.shrink` (`engine.py`) ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_find_large_union_list` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `(garbage collector)` ← `getsource` (`inspect.py`) ← `function_digest` (`reflection.py`) ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_lowering_together_positive` (`test_shrink_quality.py`) ← `StateForActualGivenExecution.execute_once.<locals>.test` (`core.py`) ← `accept.<locals>.test_lowering_together_positive` (`test_shrink_quality.py`) ← `StateForActualGivenExecution.execute_once.<locals>.run` (`core.py`) ← `default_executor` ← `StateForActualGivenExecution.execute_once` ← `StateForActualGivenExecution._execute_once_for_engine` ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `ConjectureRunner.generate_new_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.test_lowering_together_positive` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `StackSummary._extract_from_extended_frame_gen` (`traceback.py`) ← `extract_tb` ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `Shrinker.cached_test_function` (`shrinker.py`) ← `Shrinker.try_trivial_spans` ← `Shrinker.step.<locals>.<lambda>` ← `ChoiceTree.step` (`choicetree.py`) ← `Shrinker.step` (`shrinker.py`) ← `Shrinker.fixate_shrink_passes` ← `Shrinker.greedy_shrink` ← `Shrinker.shrink` ← `ConjectureRunner.shrink` (`engine.py`) ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_minimize_sets_of_sets` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `StackSummary._extract_from_extended_frame_gen` (`traceback.py`) ← `extract_tb` ← `get_trimmed_traceback` (`escalation.py`) ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `Shrinker.cached_test_function` (`shrinker.py`) ← `Shrinker.consider_new_nodes` ← `Shrinker.lower_common_node_offset.<locals>.consider` ← `Shrinker.lower_common_node_offset.<locals>.<lambda>` ← `Shrinker.consider` (`common.py`) ← `Integer.mask_high_bits.<locals>.try_mask` (`integer.py`) ← `find_integer` (`junkdrawer.py`) ← `Integer.mask_high_bits` (`integer.py`) ← `Integer.short_circuit` ← `Shrinker.run` (`common.py`) ← `Shrinker.shrink` ← `Shrinker.lower_common_node_offset` (`shrinker.py`) ← `Shrinker.try_shrinking_nodes` ← `Shrinker.minimize_nodes.<locals>.<lambda>` ← `Shrinker.consider` (`common.py`) ← `Integer.mask_high_bits.<locals>.try_mask` (`integer.py`) ← `find_integer` (`junkdrawer.py`) ← `Integer.mask_high_bits` (`integer.py`) ← `Integer.short_circuit` ← `Shrinker.run` (`common.py`) ← `Shrinker.shrink` ← `Shrinker.minimize_nodes` (`shrinker.py`) ← `Shrinker.minimize_duplicated_choices` ← `Shrinker.step.<locals>.<lambda>` ← `ChoiceTree.step` (`choicetree.py`) ← `Shrinker.step` (`shrinker.py`) ← `Shrinker.fixate_shrink_passes` ← `Shrinker.greedy_shrink` ← `Shrinker.shrink` ← `ConjectureRunner.shrink` (`engine.py`) ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_containment` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `TracebackException.format` (`traceback.py`) ← `format_exception` ← `format_exception` (`escalation.py`) ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `Shrinker.cached_test_function` (`shrinker.py`) ← `Shrinker.try_trivial_spans` ← `Shrinker.step.<locals>.<lambda>` ← `ChoiceTree.step` (`choicetree.py`) ← `Shrinker.step` (`shrinker.py`) ← `Shrinker.fixate_shrink_passes` ← `Shrinker.greedy_shrink` ← `Shrinker.shrink` ← `ConjectureRunner.shrink` (`engine.py`) ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_minimize_list_of_lists` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  -75.0% |    -3 | 0.3% → 0.1% |   4 → 1 | `_get_code_position` (`traceback.py`) ← `_walk_tb_with_full_positions` ← `StackSummary._extract_from_extended_frame_gen` ← `extract_tb` ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `Shrinker.cached_test_function` (`shrinker.py`) ← `Shrinker.try_shrinking_nodes` ← `Shrinker.minimize_nodes.<locals>.<lambda>` ← `Shrinker.consider` (`common.py`) ← `Integer.mask_high_bits.<locals>.try_mask` (`integer.py`) ← `find_integer` (`junkdrawer.py`) ← `Integer.mask_high_bits` (`integer.py`) ← `Integer.short_circuit` ← `Shrinker.run` (`common.py`) ← `Shrinker.shrink` ← `Shrinker.minimize_nodes` (`shrinker.py`) ← `Shrinker.minimize_individual_choices` ← `Shrinker.step.<locals>.<lambda>` ← `ChoiceTree.step` (`choicetree.py`) ← `Shrinker.step` (`shrinker.py`) ← `Shrinker.fixate_shrink_passes` ← `Shrinker.greedy_shrink` ← `Shrinker.shrink` ← `ConjectureRunner.shrink` (`engine.py`) ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_find_large_union_list` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  -33.3% |    -3 | 0.6% → 0.4% |   9 → 6 | `_get_code_position` (`traceback.py`) ← `_walk_tb_with_full_positions` ← `StackSummary._extract_from_extended_frame_gen` ← `extract_tb` ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `Shrinker.cached_test_function` (`shrinker.py`) ← `Shrinker.try_shrinking_nodes` ← `Shrinker.minimize_nodes.<locals>.<lambda>` ← `Shrinker.consider` (`common.py`) ← `Integer.mask_high_bits.<locals>.try_mask` (`integer.py`) ← `find_integer` (`junkdrawer.py`) ← `Integer.mask_high_bits` (`integer.py`) ← `Integer.short_circuit` ← `Shrinker.run` (`common.py`) ← `Shrinker.shrink` ← `Shrinker.minimize_nodes` (`shrinker.py`) ← `Shrinker.minimize_individual_choices` ← `Shrinker.step.<locals>.<lambda>` ← `ChoiceTree.step` (`choicetree.py`) ← `Shrinker.step` (`shrinker.py`) ← `Shrinker.fixate_shrink_passes` ← `Shrinker.greedy_shrink` ← `Shrinker.shrink` ← `ConjectureRunner.shrink` (`engine.py`) ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_minimize_multiple_elements_in_silly_large_int_range_min_is_not_dupe` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  -42.9% |    -3 | 0.5% → 0.3% |   7 → 4 | `_get_code_position` (`traceback.py`) ← `_walk_tb_with_full_positions` ← `StackSummary._extract_from_extended_frame_gen` ← `extract_tb` ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `Shrinker.try_shrinking_nodes` (`shrinker.py`) ← `Shrinker.minimize_nodes.<locals>.<lambda>` ← `Shrinker.consider` (`common.py`) ← `Integer.short_circuit` (`integer.py`) ← `Shrinker.run` (`common.py`) ← `Shrinker.shrink` ← `Shrinker.minimize_nodes` (`shrinker.py`) ← `Shrinker.minimize_individual_choices` ← `Shrinker.step.<locals>.<lambda>` ← `ChoiceTree.step` (`choicetree.py`) ← `Shrinker.step` (`shrinker.py`) ← `Shrinker.fixate_shrink_passes` ← `Shrinker.greedy_shrink` ← `Shrinker.shrink` ← `ConjectureRunner.shrink` (`engine.py`) ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_dictionary` (`test_shrink_quality.py`) ← `flaky.<locals>.accept.<locals>.inner` (`utils.py`) ← `accept.<locals>.test_dictionary` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `_get_code_position` (`traceback.py`) ← `_walk_tb_with_full_positions` ← `StackSummary._extract_from_extended_frame_gen` ← `extract_tb` ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_dictionary` (`test_shrink_quality.py`) ← `flaky.<locals>.accept.<locals>.inner` (`utils.py`) ← `accept.<locals>.test_dictionary` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  -60.0% |    -3 | 0.3% → 0.1% |   5 → 2 | `_get_code_position` (`traceback.py`) ← `_walk_tb_with_full_positions` ← `StackSummary._extract_from_extended_frame_gen` ← `extract_tb` ← `get_trimmed_traceback` (`escalation.py`) ← `InterestingOrigin.from_exception` ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `Shrinker.cached_test_function` (`shrinker.py`) ← `Shrinker.try_shrinking_nodes` ← `Shrinker.minimize_nodes.<locals>.<lambda>` ← `Shrinker.consider` (`common.py`) ← `Integer.shrink_by_multiples.<locals>.shrunk` (`integer.py`) ← `find_integer` (`junkdrawer.py`) ← `Integer.shrink_by_multiples` (`integer.py`) ← `Integer.run_step` ← `Shrinker.run` (`common.py`) ← `Shrinker.shrink` ← `Shrinker.minimize_nodes` (`shrinker.py`) ← `Shrinker.minimize_individual_choices` ← `Shrinker.step.<locals>.<lambda>` ← `ChoiceTree.step` (`choicetree.py`) ← `Shrinker.step` (`shrinker.py`) ← `Shrinker.fixate_shrink_passes` ← `Shrinker.greedy_shrink` ← `Shrinker.shrink` ← `ConjectureRunner.shrink` (`engine.py`) ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_perfectly_shrinks_integers` (`test_shrink_quality.py`) ← `StateForActualGivenExecution.execute_once.<locals>.test` (`core.py`) ← `accept.<locals>.test_perfectly_shrinks_integers` (`test_shrink_quality.py`) ← `StateForActualGivenExecution.execute_once.<locals>.run` (`core.py`) ← `default_executor` ← `StateForActualGivenExecution.execute_once` ← `StateForActualGivenExecution._execute_once_for_engine` ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.generate_new_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.test_perfectly_shrinks_integers` (`test_shrink_quality.py`)                       |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `_get_code_position` (`traceback.py`) ← `_walk_tb_with_full_positions` ← `StackSummary._extract_from_extended_frame_gen` ← `extract_tb` ← `get_trimmed_traceback` (`escalation.py`) ← `InterestingOrigin.from_exception` ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `Shrinker.cached_test_function` (`shrinker.py`) ← `Shrinker.try_shrinking_nodes` ← `Shrinker.minimize_nodes.<locals>.<lambda>` ← `String.__init__.<locals>.<lambda>` (`string.py`) ← `Shrinker.consider` (`common.py`) ← `Collection.run_step.<locals>.delete_k` (`collection.py`) ← `find_integer` (`junkdrawer.py`) ← `Collection.run_step` (`collection.py`) ← `Shrinker.run` (`common.py`) ← `Shrinker.shrink` ← `Shrinker.minimize_nodes` (`shrinker.py`) ← `Shrinker.minimize_individual_choices` ← `Shrinker.step.<locals>.<lambda>` ← `ChoiceTree.step` (`choicetree.py`) ← `Shrinker.step` (`shrinker.py`) ← `Shrinker.fixate_shrink_passes` ← `Shrinker.greedy_shrink` ← `Shrinker.shrink` ← `ConjectureRunner.shrink` (`engine.py`) ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_minimize_duplicated_characters_within_a_choice` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `_get_code_position` (`traceback.py`) ← `_walk_tb_with_full_positions` ← `StackSummary._extract_from_extended_frame_gen` ← `extract_tb` ← `get_trimmed_traceback` (`escalation.py`) ← `InterestingOrigin.from_exception` ← `StateForActualGivenExecution._execute_once_for_engine` (`core.py`) ← `ConjectureRunner.__stoppable_test_function` (`engine.py`) ← `ConjectureRunner.test_function` ← `ConjectureRunner.cached_test_function` ← `Shrinker.cached_test_function` (`shrinker.py`) ← `Shrinker.try_trivial_spans` ← `Shrinker.step.<locals>.<lambda>` ← `ChoiceTree.step` (`choicetree.py`) ← `Shrinker.step` (`shrinker.py`) ← `Shrinker.fixate_shrink_passes` ← `Shrinker.greedy_shrink` ← `Shrinker.shrink` ← `ConjectureRunner.shrink` (`engine.py`) ← `ConjectureRunner.shrink_interesting_test_cases` ← `ConjectureRunner._run` ← `ConjectureRunner.run` ← `StateForActualGivenExecution.run_engine` (`core.py`) ← `given.<locals>.run_test_as_given.<locals>.wrapped_test` ← `accept.<locals>.inner` (`debug.py`) ← `minimal` ← `test_can_find_sets_unique_by_incomplete_data` (`test_shrink_quality.py`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
