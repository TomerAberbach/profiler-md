# Peak memory profile diff

Held 78.6 MiB (-1.702 KiB, ~0%) over 22,680 → 22,679 allocations (3.55 KiB per allocation) in a 4.17s → 4.54s recording.

| Category         | Change |      Delta |             % |                Size |     Allocations |
| ---------------- | -----: | ---------: | ------------: | ------------------: | --------------: |
| Ours             |  -1.5% | -1.002 MiB | 82.9% → 81.7% | 65.2 MiB → 64.2 MiB | 21,440 → 21,439 |
| Standard library |  +7.6% |     +1 MiB | 16.7% → 18.0% | 13.1 MiB → 14.1 MiB |           1,007 |
| Third-party      |  +0.1% |     +172 B |          0.3% |   274 KiB → 275 KiB |             233 |

Paths starting with `./` or `../` are relative to `/src/black/src/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
└── 78.6 MiB (100.0%) _run_tracker at /venv13/lib/python3.11/site-packages/memray/commands/run.py:40
    └── 78.6 MiB (100.0%) run_module at <frozen runpy>:201
        ├── … 74 MiB (94.2%) format_file_contents at ./black/__init__.py:1054 → 1059
        │   ├── 51.8 MiB (65.9%) format_str at 1189 → 1168
        │   │   └── 51.8 MiB (65.9%) _format_str_once at 1236 → 1215
        │   │       ├── 36.4 MiB (46.4%, self <0.1% → 1.3%) visit at ./black/nodes.py:163 → 152
        │   │       │   ├── … 32.3 MiB → 31.3 MiB (41.1% → 39.8%, self 2.5%, self 3.8% globally) visit_default at ./black/linegen.py:134
        │   │       │   │   ├── 21.3 MiB → 19.3 MiB (27.1% → 24.5%) append at ./black/lines.py:63 → 52
        │   │       │   │   │   ├── 20.2 MiB → 17.2 MiB (25.7% → 21.9%, self 21.9%, self 23.2% globally) mark at ./black/brackets.py:70
        │   │       │   │   │   │   └── 3 MiB → 0 B (3.8% → 0.0%) is_split_before_delimiter at 232
        │   │       │   │   │   └── 1.05 MiB → 2.05 MiB (1.3% → 2.6%) 2 more callees, led by (1.3%) is_complex_subscript at 441 → 430
        │   │       │   │   └── 9 MiB → 10 MiB (11.5% → 12.7%) generate_comments at ./black/comments.py:52 …
        │   │       │   ├── … 1 MiB (1.3%) visit_stmt at ./black/linegen.py:199
        │   │       │   │   ├── … 0 B → 1 MiB (0.0% → 1.3%, self 8.9% → 10.2% globally) changed at ./blib2to3/pytree.py:171 → 160
        │   │       │   │   └── 1 MiB → 0 B (1.3% → 0.0%) line at 109
        │   │       │   │       └── 1 MiB → 0 B (1.3% → 0.0%, self 2.5% → 0.0% globally) __init__ at <string>:2
        │   │       │   └── 3.17 MiB (4.0%) 6 more callees, led by (0.9% → 2.1%) visit_STRING at ./black/linegen.py:413
        │   │       ├── … 12.1 MiB (15.3%) parse_tokens at ./blib2to3/pgen2/driver.py:114
        │   │       │   ├── 9.04 MiB → 12 MiB (11.5% → 15.3%, self <0.1% → 2.5%) addtoken at ./blib2to3/pgen2/parse.py:242 → 230
        │   │       │   │   └── 9 MiB → 10 MiB (11.5% → 12.7%, self 1.3% → 0.0%) _addtoken at 290 → 278
        │   │       │   │       ├── 3 MiB → 7 MiB (3.8% → 8.9%, self 0.0% → 1.3%) shift at 373 → 361
        │   │       │   │       │   └── 3 MiB → 6 MiB (3.8% → 7.6%) convert at ./blib2to3/pytree.py:486 → 475
        │   │       │   │       │       ├── 2 MiB → 5 MiB (2.5% → 6.4%, self 3.8% → 6.4% globally) __new__ at 81 → 70
        │   │       │   │       │       └── 1 MiB (1.3%) __init__ at 400 → 389
        │   │       │   │       └── 5 MiB → 3 MiB (6.4% → 3.8%) 2 more callees, led by (5.1% → 3.8%) pop at 398 → 386
        │   │       │   └── 3.01 MiB → 8.27 KiB (3.8% → <0.1%) __next__ at 80
        │   │       │       └── 3 MiB → 0 B (3.8% → 0.0%) generate_tokens at ./blib2to3/pgen2/tokenize.py:565
        │   │       ├── 2.01 MiB → 3.01 MiB (2.6% → 3.8%) transform_line at ./black/linegen.py:601
        │   │       │   ├── 2.01 MiB (2.6%) run_transformer at 1755 → 1771
        │   │       │   │   └── 2.01 MiB (2.6%, self 1.3% → <0.1%) _rhs at 650
        │   │       │   │       └── 1.01 MiB → 2.01 MiB (1.3% → 2.6%) right_hand_split at 809
        │   │       │   │           ├── 1 MiB (1.3%, self 1.3% → <0.1%) _first_right_hand_split at 829
        │   │       │   │           │   └── 618 B → 1 MiB (<0.1% → 1.3%) bracket_split_build_line at 1082 → 1123 …
        │   │       │   │           └── 1,000 B → 1 MiB (<0.1% → 1.3%) _maybe_split_omitting_optional_parens at 932 …
        │   │       │   └── 0 B → 1 MiB (0.0% → 1.3%) contains_uncollapsable_type_comments at ./black/lines.py:265
        │   │       └── 1 MiB → 0 B (1.3% → 0.0%) __str__ at ./black/lines.py:490
        │   └── 22.3 MiB (28.3%) check_stability_and_equivalence at 1037 → 1042
        │       └── 22.3 MiB (28.3%, self 9.0%) assert_equivalent at 1524 → 1510
        │           └── 15.2 MiB (19.3%) 2 more callees, led by (11.6%) parse_ast at ./black/parsing.py:129 → 137
        └── 4.29 MiB (5.5%) _get_module_details at 105 …
```

## Hottest functions

### Self size

#### Regressions

Functions with the largest increase in bytes held at peak memory within the function body, excluding callees. Categories account for at least 1.0% of self size on the base or the current side.

|     Change |      Delta |            % |                Size | Allocations | Function                               | Location                                                      |
| ---------: | ---------: | -----------: | ------------------: | ----------: | -------------------------------------- | ------------------------------------------------------------- |
| +174762.7% |     +2 MiB | <0.1% → 2.5% |    1.17 KiB → 2 MiB |       2 → 4 | `addtoken`                             | `./blib2to3/pgen2/parse.py:242 → 230`                         |
|     +66.7% |     +2 MiB |  3.8% → 6.4% |       3 MiB → 5 MiB |       3 → 5 | `__new__`                              | `./blib2to3/pytree.py:81 → 70`                                |
|  +42077.7% |     +1 MiB | <0.1% → 1.3% |    2.43 KiB → 1 MiB |       2 → 3 | `_compile`                             | `/usr/lib/python3.11/re/_compiler.py:37`                      |
|        new |     +1 MiB |  0.0% → 1.3% |         0 B → 1 MiB |       0 → 1 | `shift`                                | `./blib2to3/pgen2/parse.py:373 → 361`                         |
|  +30552.9% |     +1 MiB | <0.1% → 1.3% |    3.35 KiB → 1 MiB |       4 → 5 | `visit`                                | `./black/nodes.py:163 → 152`                                  |
|  +45432.2% |     +1 MiB | <0.1% → 1.3% |    2.25 KiB → 1 MiB |       3 → 4 | `visit_STRING`                         | `./black/linegen.py:413`                                      |
|     +14.3% |     +1 MiB | 8.9% → 10.2% |       7 MiB → 8 MiB |       7 → 8 | `changed`                              | `./blib2to3/pytree.py:171 → 160`                              |
|     +50.0% |     +1 MiB |  2.5% → 3.8% |       2 MiB → 3 MiB |       2 → 3 | `generate_comments`                    | `./black/comments.py:52`                                      |
|        new |     +1 MiB |  0.0% → 1.3% |         0 B → 1 MiB |       0 → 1 | `is_complex_subscript`                 | `./black/lines.py:441 → 430`                                  |
|    +703.4% |     +1 MiB |  0.2% → 1.5% |  146 KiB → 1.14 MiB |   195 → 196 | `update_sibling_maps`                  | `./blib2to3/pytree.py:369 → 358`                              |
|        new |     +1 MiB |  0.0% → 1.3% |         0 B → 1 MiB |       0 → 1 | `comments_after`                       | `./black/lines.py:418`                                        |
|        new |     +1 MiB |  0.0% → 1.3% |         0 B → 1 MiB |       0 → 1 | `contains_uncollapsable_type_comments` | `./black/lines.py:265`                                        |
|        new |     +1 MiB |  0.0% → 1.3% |         0 B → 1 MiB |       0 → 1 | `replace`                              | `/usr/lib/python3.11/dataclasses.py:1443`                     |
|     +22.0% | +1.484 KiB |        <0.1% | 6.73 KiB → 8.22 KiB |       8 → 9 | `__setattr__`                          | `/usr/lib/python3.11/enum.py:831`                             |
|      +4.4% |     +172 B |        <0.1% | 3.79 KiB → 3.96 KiB |           3 | `new_func`                             | `/venv13/lib/python3.11/site-packages/click/decorators.py:33` |
|        ~0% |     +104 B |         0.3% |             225 KiB |           5 | `_format_str_once`                     | `./black/__init__.py:1236 → 1215`                             |
|      +1.5% |      +96 B |        <0.1% | 6.24 KiB → 6.33 KiB |           4 | `append`                               | `./black/lines.py:63 → 52`                                    |
|      +5.5% |      +64 B |        <0.1% | 1.13 KiB → 1.19 KiB |           1 | `get_cache_file`                       | `./black/cache.py:50`                                         |
|     +10.1% |      +60 B |        <0.1% |       594 B → 654 B |           1 | `check_stability_and_equivalence`      | `./black/__init__.py:1037 → 1042`                             |

##### Ours

|     Change |  Delta |            % |                Size | Allocations | Function                               | Location                              |
| ---------: | -----: | -----------: | ------------------: | ----------: | -------------------------------------- | ------------------------------------- |
| +174762.7% | +2 MiB | <0.1% → 2.5% |    1.17 KiB → 2 MiB |       2 → 4 | `addtoken`                             | `./blib2to3/pgen2/parse.py:242 → 230` |
|     +66.7% | +2 MiB |  3.8% → 6.4% |       3 MiB → 5 MiB |       3 → 5 | `__new__`                              | `./blib2to3/pytree.py:81 → 70`        |
|        new | +1 MiB |  0.0% → 1.3% |         0 B → 1 MiB |       0 → 1 | `shift`                                | `./blib2to3/pgen2/parse.py:373 → 361` |
|  +30552.9% | +1 MiB | <0.1% → 1.3% |    3.35 KiB → 1 MiB |       4 → 5 | `visit`                                | `./black/nodes.py:163 → 152`          |
|  +45432.2% | +1 MiB | <0.1% → 1.3% |    2.25 KiB → 1 MiB |       3 → 4 | `visit_STRING`                         | `./black/linegen.py:413`              |
|     +14.3% | +1 MiB | 8.9% → 10.2% |       7 MiB → 8 MiB |       7 → 8 | `changed`                              | `./blib2to3/pytree.py:171 → 160`      |
|     +50.0% | +1 MiB |  2.5% → 3.8% |       2 MiB → 3 MiB |       2 → 3 | `generate_comments`                    | `./black/comments.py:52`              |
|        new | +1 MiB |  0.0% → 1.3% |         0 B → 1 MiB |       0 → 1 | `is_complex_subscript`                 | `./black/lines.py:441 → 430`          |
|    +703.4% | +1 MiB |  0.2% → 1.5% |  146 KiB → 1.14 MiB |   195 → 196 | `update_sibling_maps`                  | `./blib2to3/pytree.py:369 → 358`      |
|        new | +1 MiB |  0.0% → 1.3% |         0 B → 1 MiB |       0 → 1 | `comments_after`                       | `./black/lines.py:418`                |
|        new | +1 MiB |  0.0% → 1.3% |         0 B → 1 MiB |       0 → 1 | `contains_uncollapsable_type_comments` | `./black/lines.py:265`                |
|        ~0% | +104 B |         0.3% |             225 KiB |           5 | `_format_str_once`                     | `./black/__init__.py:1236 → 1215`     |
|      +1.5% |  +96 B |        <0.1% | 6.24 KiB → 6.33 KiB |           4 | `append`                               | `./black/lines.py:63 → 52`            |
|      +5.5% |  +64 B |        <0.1% | 1.13 KiB → 1.19 KiB |           1 | `get_cache_file`                       | `./black/cache.py:50`                 |
|     +10.1% |  +60 B |        <0.1% |       594 B → 654 B |           1 | `check_stability_and_equivalence`      | `./black/__init__.py:1037 → 1042`     |

##### Standard library

|    Change |      Delta |            % |                Size | Allocations | Function      | Location                                  |
| --------: | ---------: | -----------: | ------------------: | ----------: | ------------- | ----------------------------------------- |
| +42077.7% |     +1 MiB | <0.1% → 1.3% |    2.43 KiB → 1 MiB |       2 → 3 | `_compile`    | `/usr/lib/python3.11/re/_compiler.py:37`  |
|       new |     +1 MiB |  0.0% → 1.3% |         0 B → 1 MiB |       0 → 1 | `replace`     | `/usr/lib/python3.11/dataclasses.py:1443` |
|    +22.0% | +1.484 KiB |        <0.1% | 6.73 KiB → 8.22 KiB |       8 → 9 | `__setattr__` | `/usr/lib/python3.11/enum.py:831`         |

#### Improvements

Functions with the largest decrease in bytes held at peak memory within the function body, excluding callees. Categories account for at least 1.0% of self size on the base or the current side.

|  Change |      Delta |            % |                Size | Allocations | Function                    | Location                                     |
| ------: | ---------: | -----------: | ------------------: | ----------: | --------------------------- | -------------------------------------------- |
| removed |     -3 MiB |  3.8% → 0.0% |         3 MiB → 0 B |       3 → 0 | `generate_tokens`           | `./blib2to3/pgen2/tokenize.py:565`           |
| removed |     -3 MiB |  3.8% → 0.0% |         3 MiB → 0 B |       3 → 0 | `is_split_before_delimiter` | `./black/brackets.py:232`                    |
| removed |     -2 MiB |  2.5% → 0.0% |         2 MiB → 0 B |       2 → 0 | `__init__`                  | `<string>:2`                                 |
|  -99.9% |     -1 MiB | 1.3% → <0.1% |       1 MiB → 784 B |       2 → 1 | `_first_right_hand_split`   | `./black/linegen.py:829`                     |
| removed |     -1 MiB |  1.3% → 0.0% |         1 MiB → 0 B |       1 → 0 | `__init__`                  | `/usr/lib/python3.11/re/_parser.py:109`      |
| removed |     -1 MiB |  1.3% → 0.0% |         1 MiB → 0 B |       1 → 0 | `_addtoken`                 | `./blib2to3/pgen2/parse.py:290 → 278`        |
| removed |     -1 MiB |  1.3% → 0.0% |         1 MiB → 0 B |       1 → 0 | `push`                      | `./blib2to3/pgen2/parse.py:386`              |
|  -99.9% |     -1 MiB | 1.3% → <0.1% |    1 MiB → 1.09 KiB |       2 → 1 | `_rhs`                      | `./black/linegen.py:650`                     |
| removed |     -1 MiB |  1.3% → 0.0% |         1 MiB → 0 B |       1 → 0 | `__str__`                   | `./black/lines.py:490`                       |
| removed |     -1 MiB |  1.3% → 0.0% |         1 MiB → 0 B |       1 → 0 | `pre_order`                 | `./blib2to3/pytree.py:314`                   |
|  -16.8% | -1.703 KiB |        <0.1% | 10.1 KiB → 8.42 KiB |           9 | `<module>`                  | `./black/trans.py:1`                         |
|   -3.3% |     -768 B |        <0.1% |   23 KiB → 22.2 KiB |     26 → 25 | `__new__`                   | `/usr/lib/python3.11/enum.py:488`            |
|  -15.1% |     -752 B |        <0.1% | 4.86 KiB → 4.13 KiB |           5 | `<module>`                  | `./black/ranges.py:1`                        |
|     ~0% |     -213 B |         3.2% |            2.54 MiB |   604 → 603 | `_compile_bytecode`         | `<frozen importlib._bootstrap_external>:727` |
|     ~0% |       -8 B |        <0.1% |            20.7 KiB |          14 | `<module>`                  | `./blib2to3/pgen2/tokenize.py:1`             |

##### Ours

|  Change |      Delta |            % |                Size | Allocations | Function                    | Location                              |
| ------: | ---------: | -----------: | ------------------: | ----------: | --------------------------- | ------------------------------------- |
| removed |     -3 MiB |  3.8% → 0.0% |         3 MiB → 0 B |       3 → 0 | `generate_tokens`           | `./blib2to3/pgen2/tokenize.py:565`    |
| removed |     -3 MiB |  3.8% → 0.0% |         3 MiB → 0 B |       3 → 0 | `is_split_before_delimiter` | `./black/brackets.py:232`             |
| removed |     -2 MiB |  2.5% → 0.0% |         2 MiB → 0 B |       2 → 0 | `__init__`                  | `<string>:2`                          |
|  -99.9% |     -1 MiB | 1.3% → <0.1% |       1 MiB → 784 B |       2 → 1 | `_first_right_hand_split`   | `./black/linegen.py:829`              |
| removed |     -1 MiB |  1.3% → 0.0% |         1 MiB → 0 B |       1 → 0 | `_addtoken`                 | `./blib2to3/pgen2/parse.py:290 → 278` |
| removed |     -1 MiB |  1.3% → 0.0% |         1 MiB → 0 B |       1 → 0 | `push`                      | `./blib2to3/pgen2/parse.py:386`       |
|  -99.9% |     -1 MiB | 1.3% → <0.1% |    1 MiB → 1.09 KiB |       2 → 1 | `_rhs`                      | `./black/linegen.py:650`              |
| removed |     -1 MiB |  1.3% → 0.0% |         1 MiB → 0 B |       1 → 0 | `__str__`                   | `./black/lines.py:490`                |
| removed |     -1 MiB |  1.3% → 0.0% |         1 MiB → 0 B |       1 → 0 | `pre_order`                 | `./blib2to3/pytree.py:314`            |
|  -16.8% | -1.703 KiB |        <0.1% | 10.1 KiB → 8.42 KiB |           9 | `<module>`                  | `./black/trans.py:1`                  |
|  -15.1% |     -752 B |        <0.1% | 4.86 KiB → 4.13 KiB |           5 | `<module>`                  | `./black/ranges.py:1`                 |
|     ~0% |       -8 B |        <0.1% |            20.7 KiB |          14 | `<module>`                  | `./blib2to3/pgen2/tokenize.py:1`      |

##### Standard library

|  Change |  Delta |           % |              Size | Allocations | Function            | Location                                     |
| ------: | -----: | ----------: | ----------------: | ----------: | ------------------- | -------------------------------------------- |
| removed | -1 MiB | 1.3% → 0.0% |       1 MiB → 0 B |       1 → 0 | `__init__`          | `/usr/lib/python3.11/re/_parser.py:109`      |
|   -3.3% | -768 B |       <0.1% | 23 KiB → 22.2 KiB |     26 → 25 | `__new__`           | `/usr/lib/python3.11/enum.py:488`            |
|     ~0% | -213 B |        3.2% |          2.54 MiB |   604 → 603 | `_compile_bytecode` | `<frozen importlib._bootstrap_external>:727` |

#### Lines

Lines with the largest change in contribution to each function's self size.

##### `addtoken` (`./blib2to3/pgen2/parse.py:230`)

|     Change |  Delta |              % |          Size | Allocations | Location                              |
| ---------: | -----: | -------------: | ------------: | ----------: | ------------------------------------- |
| +327680.0% | +2 MiB | 53.3% → 100.0% | 640 B → 2 MiB |       1 → 3 | `./blib2to3/pgen2/parse.py:252 → 240` |

##### `__new__` (`./blib2to3/pytree.py:70`)

| Change |  Delta |      % |          Size | Allocations | Location                       |
| -----: | -----: | -----: | ------------: | ----------: | ------------------------------ |
| +66.7% | +2 MiB | 100.0% | 3 MiB → 5 MiB |       3 → 5 | `./blib2to3/pytree.py:84 → 73` |

##### `_compile` (`/usr/lib/python3.11/re/_compiler.py:37`)

| Change |  Delta |            % |        Size | Allocations | Location                                  |
| -----: | -----: | -----------: | ----------: | ----------: | ----------------------------------------- |
|    new | +1 MiB | 0.0% → 99.8% | 0 B → 1 MiB |       0 → 1 | `/usr/lib/python3.11/re/_compiler.py:111` |

##### `shift` (`./blib2to3/pgen2/parse.py:361`)

| Change |  Delta |             % |        Size | Allocations | Location                        |
| -----: | -----: | ------------: | ----------: | ----------: | ------------------------------- |
|    new | +1 MiB | 0.0% → 100.0% | 0 B → 1 MiB |       0 → 1 | `./blib2to3/pgen2/parse.py:371` |

##### `visit` (`./black/nodes.py:152`)

|    Change |  Delta |             % |             Size | Allocations | Location                     |
| --------: | -----: | ------------: | ---------------: | ----------: | ---------------------------- |
| +38241.3% | +1 MiB | 79.9% → 99.9% | 2.68 KiB → 1 MiB |       3 → 4 | `./black/nodes.py:183 → 172` |

##### `visit_STRING` (`./black/linegen.py:413`)

| Change |  Delta |            % |        Size | Allocations | Location                 |
| -----: | -----: | -----------: | ----------: | ----------: | ------------------------ |
|    new | +1 MiB | 0.0% → 99.8% | 0 B → 1 MiB |       0 → 1 | `./black/linegen.py:427` |

##### `changed` (`./blib2to3/pytree.py:160`)

|  Change |  Delta |             % |          Size | Allocations | Location                         |
| ------: | -----: | ------------: | ------------: | ----------: | -------------------------------- |
| +250.0% | +5 MiB | 28.6% → 87.5% | 2 MiB → 7 MiB |       2 → 7 | `./blib2to3/pytree.py:176 → 165` |
|  -80.0% | -4 MiB | 71.4% → 12.5% | 5 MiB → 1 MiB |       5 → 1 | `./blib2to3/pytree.py:175 → 164` |

##### `generate_comments` (`./black/comments.py:52`)

|  Change |  Delta |            % |        Size | Allocations | Location                 |
| ------: | -----: | -----------: | ----------: | ----------: | ------------------------ |
|     new | +2 MiB | 0.0% → 66.7% | 0 B → 2 MiB |       0 → 2 | `./black/comments.py:76` |
| removed | -1 MiB | 50.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `./black/comments.py:75` |

##### `is_complex_subscript` (`./black/lines.py:430`)

| Change |  Delta |             % |        Size | Allocations | Location               |
| -----: | -----: | ------------: | ----------: | ----------: | ---------------------- |
|    new | +1 MiB | 0.0% → 100.0% | 0 B → 1 MiB |       0 → 1 | `./black/lines.py:445` |

##### `update_sibling_maps` (`./blib2to3/pytree.py:358`)

|   Change |  Delta |             % |                Size | Allocations | Location                         |
| -------: | -----: | ------------: | ------------------: | ----------: | -------------------------------- |
| +1456.7% | +1 MiB | 48.3% → 93.6% | 70.3 KiB → 1.07 MiB |     93 → 94 | `./blib2to3/pytree.py:376 → 365` |

##### `comments_after` (`./black/lines.py:418`)

| Change |  Delta |             % |        Size | Allocations | Location               |
| -----: | -----: | ------------: | ----------: | ----------: | ---------------------- |
|    new | +1 MiB | 0.0% → 100.0% | 0 B → 1 MiB |       0 → 1 | `./black/lines.py:420` |

##### `contains_uncollapsable_type_comments` (`./black/lines.py:265`)

| Change |  Delta |             % |        Size | Allocations | Location               |
| -----: | -----: | ------------: | ----------: | ----------: | ---------------------- |
|    new | +1 MiB | 0.0% → 100.0% | 0 B → 1 MiB |       0 → 1 | `./black/lines.py:278` |

##### `replace` (`/usr/lib/python3.11/dataclasses.py:1443`)

| Change |  Delta |             % |        Size | Allocations | Location                                  |
| -----: | -----: | ------------: | ----------: | ----------: | ----------------------------------------- |
|    new | +1 MiB | 0.0% → 100.0% | 0 B → 1 MiB |       0 → 1 | `/usr/lib/python3.11/dataclasses.py:1484` |

##### `__setattr__` (`/usr/lib/python3.11/enum.py:831`)

| Change |      Delta |      % |                Size | Allocations | Location                          |
| -----: | ---------: | -----: | ------------------: | ----------: | --------------------------------- |
| +22.0% | +1.484 KiB | 100.0% | 6.73 KiB → 8.22 KiB |       8 → 9 | `/usr/lib/python3.11/enum.py:842` |

##### `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`)

| Change |  Delta |      % |                Size | Allocations | Location                                                      |
| -----: | -----: | -----: | ------------------: | ----------: | ------------------------------------------------------------- |
|  +4.4% | +172 B | 100.0% | 3.79 KiB → 3.96 KiB |           3 | `/venv13/lib/python3.11/site-packages/click/decorators.py:34` |

##### `_format_str_once` (`./black/__init__.py:1215`)

| Change |  Delta |           % |          Size | Allocations | Location                          |
| -----: | -----: | ----------: | ------------: | ----------: | --------------------------------- |
| +13.0% | +104 B | 0.3% → 0.4% | 800 B → 904 B |           1 | `./black/__init__.py:1239 → 1218` |

##### `append` (`./black/lines.py:52`)

| Change | Delta |             % |             Size | Allocations | Location                   |
| -----: | ----: | ------------: | ---------------: | ----------: | -------------------------- |
|  +2.3% | +96 B | 64.1% → 64.6% | 4 KiB → 4.09 KiB |           1 | `./black/lines.py:89 → 78` |

##### `get_cache_file` (`./black/cache.py:50`)

| Change | Delta |      % |                Size | Allocations | Location              |
| -----: | ----: | -----: | ------------------: | ----------: | --------------------- |
|  +5.5% | +64 B | 100.0% | 1.13 KiB → 1.19 KiB |           1 | `./black/cache.py:51` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1042`)

| Change | Delta |      % |          Size | Allocations | Location                          |
| -----: | ----: | -----: | ------------: | ----------: | --------------------------------- |
| +10.1% | +60 B | 100.0% | 594 B → 654 B |           1 | `./black/__init__.py:1050 → 1055` |

##### `generate_tokens` (`./blib2to3/pgen2/tokenize.py:565`)

|  Change |  Delta |            % |        Size | Allocations | Location                           |
| ------: | -----: | -----------: | ----------: | ----------: | ---------------------------------- |
| removed | -2 MiB | 66.7% → 0.0% | 2 MiB → 0 B |       2 → 0 | `./blib2to3/pgen2/tokenize.py:614` |
| removed | -1 MiB | 33.3% → 0.0% | 1 MiB → 0 B |       1 → 0 | `./blib2to3/pgen2/tokenize.py:879` |

##### `is_split_before_delimiter` (`./black/brackets.py:232`)

|  Change |  Delta |             % |        Size | Allocations | Location                  |
| ------: | -----: | ------------: | ----------: | ----------: | ------------------------- |
| removed | -3 MiB | 100.0% → 0.0% | 3 MiB → 0 B |       3 → 0 | `./black/brackets.py:240` |

##### `__init__` (`<string>:2`)

|  Change |  Delta |            % |        Size | Allocations | Location     |
| ------: | -----: | -----------: | ----------: | ----------: | ------------ |
| removed | -1 MiB | 50.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `<string>:7` |
| removed | -1 MiB | 50.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `<string>:9` |

##### `_first_right_hand_split` (`./black/linegen.py:829`)

|  Change |  Delta |             % |             Size | Allocations | Location                 |
| ------: | -----: | ------------: | ---------------: | ----------: | ------------------------ |
| removed | -1 MiB |  99.9% → 0.0% |      1 MiB → 0 B |       1 → 0 | `./black/linegen.py:859` |
|  -25.9% | -274 B | 0.1% → 100.0% | 1.03 KiB → 784 B |           1 | `./black/linegen.py:918` |

##### `__init__` (`/usr/lib/python3.11/re/_parser.py:109`)

|  Change |  Delta |             % |        Size | Allocations | Location                                |
| ------: | -----: | ------------: | ----------: | ----------: | --------------------------------------- |
| removed | -1 MiB | 100.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `/usr/lib/python3.11/re/_parser.py:112` |

##### `_addtoken` (`./blib2to3/pgen2/parse.py:278`)

|  Change |  Delta |             % |        Size | Allocations | Location                        |
| ------: | -----: | ------------: | ----------: | ----------: | ------------------------------- |
| removed | -1 MiB | 100.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `./blib2to3/pgen2/parse.py:314` |

##### `push` (`./blib2to3/pgen2/parse.py:386`)

|  Change |  Delta |             % |        Size | Allocations | Location                        |
| ------: | -----: | ------------: | ----------: | ----------: | ------------------------------- |
| removed | -1 MiB | 100.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `./blib2to3/pgen2/parse.py:394` |

##### `_rhs` (`./black/linegen.py:650`)

| Change |  Delta |      % |             Size | Allocations | Location                 |
| -----: | -----: | -----: | ---------------: | ----------: | ------------------------ |
| -99.9% | -1 MiB | 100.0% | 1 MiB → 1.09 KiB |       2 → 1 | `./black/linegen.py:659` |

##### `__str__` (`./black/lines.py:490`)

|  Change |  Delta |             % |        Size | Allocations | Location               |
| ------: | -----: | ------------: | ----------: | ----------: | ---------------------- |
| removed | -1 MiB | 100.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `./black/lines.py:504` |

##### `pre_order` (`./blib2to3/pytree.py:314`)

|  Change |  Delta |             % |        Size | Allocations | Location                   |
| ------: | -----: | ------------: | ----------: | ----------: | -------------------------- |
| removed | -1 MiB | 100.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `./blib2to3/pytree.py:316` |

##### `<module>` (`./black/trans.py:1`)

|  Change |      Delta |            % |           Size | Allocations | Location                |
| ------: | ---------: | -----------: | -------------: | ----------: | ----------------------- |
| removed | -3.187 KiB | 31.5% → 0.0% | 3.19 KiB → 0 B |       1 → 0 | `./black/trans.py:1914` |
|     new | +1.484 KiB | 0.0% → 17.6% | 0 B → 1.48 KiB |       0 → 1 | `./black/trans.py:41`   |

##### `__new__` (`/usr/lib/python3.11/enum.py:488`)

| Change |  Delta |      % |              Size | Allocations | Location                          |
| -----: | -----: | -----: | ----------------: | ----------: | --------------------------------- |
|  -3.3% | -768 B | 100.0% | 23 KiB → 22.2 KiB |     26 → 25 | `/usr/lib/python3.11/enum.py:554` |

##### `<module>` (`./black/ranges.py:1`)

|  Change |      Delta |            % |           Size | Allocations | Location                |
| ------: | ---------: | -----------: | -------------: | ----------: | ----------------------- |
| removed | -1.484 KiB | 30.5% → 0.0% | 1.48 KiB → 0 B |       1 → 0 | `./black/ranges.py:509` |
|     new |     +768 B | 0.0% → 18.2% |    0 B → 768 B |       0 → 1 | `./black/ranges.py:7`   |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>:727`)

| Change |  Delta |      % |     Size | Allocations | Location                                     |
| -----: | -----: | -----: | -------: | ----------: | -------------------------------------------- |
|    ~0% | -213 B | 100.0% | 2.54 MiB |   604 → 603 | `<frozen importlib._bootstrap_external>:729` |

##### `<module>` (`./blib2to3/pgen2/tokenize.py:1`)

|  Change |      Delta |            % |           Size | Allocations | Location                               |
| ------: | ---------: | -----------: | -------------: | ----------: | -------------------------------------- |
| removed | -3.187 KiB | 15.4% → 0.0% | 3.19 KiB → 0 B |       1 → 0 | `./blib2to3/pgen2/tokenize.py:170`     |
|     new | +3.187 KiB | 0.0% → 15.4% | 0 B → 3.19 KiB |       0 → 1 | `./blib2to3/pgen2/tokenize.py:163`     |
|   -1.3% |       -8 B |         2.8% |  600 B → 592 B |           1 | `./blib2to3/pgen2/tokenize.py:76 → 65` |

#### Callers

Callers with the largest change in contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `addtoken` (`./blib2to3/pgen2/parse.py:230`)

|     Change |  Delta |      % |             Size | Allocations | Caller         | Location                         |
| ---------: | -----: | -----: | ---------------: | ----------: | -------------- | -------------------------------- |
| +174762.7% | +2 MiB | 100.0% | 1.17 KiB → 2 MiB |       2 → 4 | `parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `__new__` (`./blib2to3/pytree.py:70`)

| Change |  Delta |      % |          Size | Allocations | Caller    | Location                         |
| -----: | -----: | -----: | ------------: | ----------: | --------- | -------------------------------- |
| +66.7% | +2 MiB | 100.0% | 3 MiB → 5 MiB |       3 → 5 | `convert` | `./blib2to3/pytree.py:486 → 475` |

##### `_compile` (`/usr/lib/python3.11/re/_compiler.py:37`)

|    Change |  Delta |      % |             Size | Allocations | Caller     | Location                                 |
| --------: | -----: | -----: | ---------------: | ----------: | ---------- | ---------------------------------------- |
| +42077.7% | +1 MiB | 100.0% | 2.43 KiB → 1 MiB |       2 → 3 | `_compile` | `/usr/lib/python3.11/re/_compiler.py:37` |

##### `shift` (`./blib2to3/pgen2/parse.py:361`)

| Change |  Delta |             % |        Size | Allocations | Caller      | Location                              |
| -----: | -----: | ------------: | ----------: | ----------: | ----------- | ------------------------------------- |
|    new | +1 MiB | 0.0% → 100.0% | 0 B → 1 MiB |       0 → 1 | `_addtoken` | `./blib2to3/pgen2/parse.py:290 → 278` |

##### `visit` (`./black/nodes.py:152`)

|    Change |  Delta |             % |             Size | Allocations | Caller          | Location                     |
| --------: | -----: | ------------: | ---------------: | ----------: | --------------- | ---------------------------- |
| +38241.3% | +1 MiB | 79.9% → 99.9% | 2.68 KiB → 1 MiB |       3 → 4 | `visit_default` | `./black/nodes.py:187 → 176` |

##### `visit_STRING` (`./black/linegen.py:413`)

|    Change |  Delta |      % |             Size | Allocations | Caller  | Location                     |
| --------: | -----: | -----: | ---------------: | ----------: | ------- | ---------------------------- |
| +45432.2% | +1 MiB | 100.0% | 2.25 KiB → 1 MiB |       3 → 4 | `visit` | `./black/nodes.py:163 → 152` |

##### `changed` (`./blib2to3/pytree.py:160`)

| Change |  Delta |             % |          Size | Allocations | Caller    | Location                         |
| -----: | -----: | ------------: | ------------: | ----------: | --------- | -------------------------------- |
| +75.0% | +3 MiB | 57.1% → 87.5% | 4 MiB → 7 MiB |       4 → 7 | `changed` | `./blib2to3/pytree.py:171 → 160` |
| -66.7% | -2 MiB | 42.9% → 12.5% | 3 MiB → 1 MiB |       3 → 1 | `prefix`  | `./blib2to3/pytree.py:480 → 469` |

##### `generate_comments` (`./black/comments.py:52`)

| Change |  Delta |      % |          Size | Allocations | Caller          | Location                 |
| -----: | -----: | -----: | ------------: | ----------: | --------------- | ------------------------ |
| +50.0% | +1 MiB | 100.0% | 2 MiB → 3 MiB |       2 → 3 | `visit_default` | `./black/linegen.py:134` |

##### `is_complex_subscript` (`./black/lines.py:430`)

| Change |  Delta |             % |        Size | Allocations | Caller   | Location                   |
| -----: | -----: | ------------: | ----------: | ----------: | -------- | -------------------------- |
|    new | +1 MiB | 0.0% → 100.0% | 0 B → 1 MiB |       0 → 1 | `append` | `./black/lines.py:63 → 52` |

##### `update_sibling_maps` (`./blib2to3/pytree.py:358`)

|  Change |  Delta |      % |               Size | Allocations | Caller         | Location                         |
| ------: | -----: | -----: | -----------------: | ----------: | -------------- | -------------------------------- |
| +703.4% | +1 MiB | 100.0% | 146 KiB → 1.14 MiB |   195 → 196 | `prev_sibling` | `./blib2to3/pytree.py:207 → 196` |

##### `comments_after` (`./black/lines.py:418`)

| Change |  Delta |             % |        Size | Allocations | Caller                     | Location                  |
| -----: | -----: | ------------: | ----------: | ----------: | -------------------------- | ------------------------- |
|    new | +1 MiB | 0.0% → 100.0% | 0 B → 1 MiB |       0 → 1 | `bracket_split_build_line` | `./black/linegen.py:1123` |

##### `contains_uncollapsable_type_comments` (`./black/lines.py:265`)

| Change |  Delta |             % |        Size | Allocations | Caller           | Location                 |
| -----: | -----: | ------------: | ----------: | ----------: | ---------------- | ------------------------ |
|    new | +1 MiB | 0.0% → 100.0% | 0 B → 1 MiB |       0 → 1 | `transform_line` | `./black/linegen.py:601` |

##### `replace` (`/usr/lib/python3.11/dataclasses.py:1443`)

| Change |  Delta |             % |        Size | Allocations | Caller                                  | Location                 |
| -----: | -----: | ------------: | ----------: | ----------: | --------------------------------------- | ------------------------ |
|    new | +1 MiB | 0.0% → 100.0% | 0 B → 1 MiB |       0 → 1 | `_maybe_split_omitting_optional_parens` | `./black/linegen.py:932` |

##### `__setattr__` (`/usr/lib/python3.11/enum.py:831`)

| Change |      Delta |             % |                Size | Allocations | Caller    | Location                          |
| -----: | ---------: | ------------: | ------------------: | ----------: | --------- | --------------------------------- |
| +66.0% | +1.484 KiB | 33.4% → 45.4% | 2.25 KiB → 3.73 KiB |       3 → 4 | `__new__` | `/usr/lib/python3.11/enum.py:488` |

##### `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`)

| Change |  Delta |      % |                Size | Allocations | Caller   | Location                                                 |
| -----: | -----: | -----: | ------------------: | ----------: | -------- | -------------------------------------------------------- |
|  +4.4% | +172 B | 100.0% | 3.79 KiB → 3.96 KiB |           3 | `invoke` | `/venv13/lib/python3.11/site-packages/click/core.py:857` |

##### `_format_str_once` (`./black/__init__.py:1215`)

| Change |  Delta |      % |    Size | Allocations | Caller       | Location                          |
| -----: | -----: | -----: | ------: | ----------: | ------------ | --------------------------------- |
|    ~0% | +104 B | 100.0% | 225 KiB |           5 | `format_str` | `./black/__init__.py:1189 → 1168` |

##### `append` (`./black/lines.py:52`)

| Change | Delta |      % |                Size | Allocations | Caller          | Location                 |
| -----: | ----: | -----: | ------------------: | ----------: | --------------- | ------------------------ |
|  +1.5% | +96 B | 100.0% | 6.24 KiB → 6.33 KiB |           4 | `visit_default` | `./black/linegen.py:134` |

##### `get_cache_file` (`./black/cache.py:50`)

| Change | Delta |      % |                Size | Allocations | Caller | Location              |
| -----: | ----: | -----: | ------------------: | ----------: | ------ | --------------------- |
|  +5.5% | +64 B | 100.0% | 1.13 KiB → 1.19 KiB |           1 | `read` | `./black/cache.py:60` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1042`)

| Change | Delta |      % |          Size | Allocations | Caller                 | Location                          |
| -----: | ----: | -----: | ------------: | ----------: | ---------------------- | --------------------------------- |
| +10.1% | +60 B | 100.0% | 594 B → 654 B |           1 | `format_file_contents` | `./black/__init__.py:1054 → 1059` |

##### `generate_tokens` (`./blib2to3/pgen2/tokenize.py:565`)

|  Change |  Delta |             % |        Size | Allocations | Caller     | Location                        |
| ------: | -----: | ------------: | ----------: | ----------: | ---------- | ------------------------------- |
| removed | -3 MiB | 100.0% → 0.0% | 3 MiB → 0 B |       3 → 0 | `__next__` | `./blib2to3/pgen2/driver.py:80` |

##### `is_split_before_delimiter` (`./black/brackets.py:232`)

|  Change |  Delta |             % |        Size | Allocations | Caller | Location                 |
| ------: | -----: | ------------: | ----------: | ----------: | ------ | ------------------------ |
| removed | -3 MiB | 100.0% → 0.0% | 3 MiB → 0 B |       3 → 0 | `mark` | `./black/brackets.py:70` |

##### `__init__` (`<string>:2`)

|  Change |  Delta |             % |        Size | Allocations | Caller     | Location     |
| ------: | -----: | ------------: | ----------: | ----------: | ---------- | ------------ |
| removed | -2 MiB | 100.0% → 0.0% | 2 MiB → 0 B |       2 → 0 | `__init__` | `<string>:2` |

##### `_first_right_hand_split` (`./black/linegen.py:829`)

| Change |  Delta |      % |          Size | Allocations | Caller             | Location                 |
| -----: | -----: | -----: | ------------: | ----------: | ------------------ | ------------------------ |
| -99.9% | -1 MiB | 100.0% | 1 MiB → 784 B |       2 → 1 | `right_hand_split` | `./black/linegen.py:809` |

##### `__init__` (`/usr/lib/python3.11/re/_parser.py:109`)

|  Change |  Delta |             % |        Size | Allocations | Caller   | Location                                |
| ------: | -----: | ------------: | ----------: | ----------: | -------- | --------------------------------------- |
| removed | -1 MiB | 100.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `_parse` | `/usr/lib/python3.11/re/_parser.py:507` |

##### `_addtoken` (`./blib2to3/pgen2/parse.py:278`)

|  Change |  Delta |             % |        Size | Allocations | Caller     | Location                              |
| ------: | -----: | ------------: | ----------: | ----------: | ---------- | ------------------------------------- |
| removed | -1 MiB | 100.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `addtoken` | `./blib2to3/pgen2/parse.py:242 → 230` |

##### `push` (`./blib2to3/pgen2/parse.py:386`)

|  Change |  Delta |             % |        Size | Allocations | Caller      | Location                        |
| ------: | -----: | ------------: | ----------: | ----------: | ----------- | ------------------------------- |
| removed | -1 MiB | 100.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `_addtoken` | `./blib2to3/pgen2/parse.py:290` |

##### `_rhs` (`./black/linegen.py:650`)

| Change |  Delta |      % |             Size | Allocations | Caller            | Location                         |
| -----: | -----: | -----: | ---------------: | ----------: | ----------------- | -------------------------------- |
| -99.9% | -1 MiB | 100.0% | 1 MiB → 1.09 KiB |       2 → 1 | `run_transformer` | `./black/linegen.py:1755 → 1771` |

##### `__str__` (`./black/lines.py:490`)

|  Change |  Delta |             % |        Size | Allocations | Caller             | Location                   |
| ------: | -----: | ------------: | ----------: | ----------: | ------------------ | -------------------------- |
| removed | -1 MiB | 100.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `_format_str_once` | `./black/__init__.py:1236` |

##### `pre_order` (`./blib2to3/pytree.py:314`)

|  Change |  Delta |             % |        Size | Allocations | Caller                 | Location               |
| ------: | -----: | ------------: | ----------: | ----------: | ---------------------- | ---------------------- |
| removed | -1 MiB | 100.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `is_complex_subscript` | `./black/lines.py:441` |

##### `<module>` (`./black/trans.py:1`)

| Change |      Delta |      % |                Size | Allocations | Caller                      | Location                            |
| -----: | ---------: | -----: | ------------------: | ----------: | --------------------------- | ----------------------------------- |
| -16.8% | -1.703 KiB | 100.0% | 10.1 KiB → 8.42 KiB |           9 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233` |

##### `__new__` (`/usr/lib/python3.11/enum.py:488`)

| Change |  Delta |             % |                Size | Allocations | Caller     | Location            |
| -----: | -----: | ------------: | ------------------: | ----------: | ---------- | ------------------- |
|  -9.8% | -768 B | 33.2% → 31.0% | 7.64 KiB → 6.89 KiB |       9 → 8 | `<module>` | `./black/mode.py:1` |

##### `<module>` (`./black/ranges.py:1`)

| Change |  Delta |      % |                Size | Allocations | Caller                      | Location                            |
| -----: | -----: | -----: | ------------------: | ----------: | --------------------------- | ----------------------------------- |
| -15.1% | -752 B | 100.0% | 4.86 KiB → 4.13 KiB |           5 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>:727`)

| Change |  Delta |      % |     Size | Allocations | Caller     | Location                                      |
| -----: | -----: | -----: | -------: | ----------: | ---------- | --------------------------------------------- |
|    ~0% | -213 B | 100.0% | 2.54 MiB |   604 → 603 | `get_code` | `<frozen importlib._bootstrap_external>:1007` |

##### `<module>` (`./blib2to3/pgen2/tokenize.py:1`)

| Change | Delta |      % |     Size | Allocations | Caller                      | Location                            |
| -----: | ----: | -----: | -------: | ----------: | --------------------------- | ----------------------------------- |
|    ~0% |  -8 B | 100.0% | 20.7 KiB |          14 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233` |

### Total size

Every value includes callees.

#### Regressions

Functions with the largest increase in bytes held at peak memory within the function and its callees. Categories account for at least 1.0% of self size on the base or the current side.

|     Change |  Delta |             % |                Size | Allocations | Function                                | Location                                  |
| ---------: | -----: | ------------: | ------------------: | ----------: | --------------------------------------- | ----------------------------------------- |
|    +133.3% | +4 MiB |   3.8% → 8.9% |       3 MiB → 7 MiB |       3 → 7 | `shift`                                 | `./blib2to3/pgen2/parse.py:373 → 361`     |
|     +33.2% | +3 MiB | 11.5% → 15.3% |   9.04 MiB → 12 MiB |     16 → 19 | `addtoken`                              | `./blib2to3/pgen2/parse.py:242 → 230`     |
|     +40.0% | +2 MiB |   6.4% → 8.9% |       5 MiB → 7 MiB |      9 → 11 | `convert`                               | `./blib2to3/pytree.py:486 → 475`          |
|     +66.7% | +2 MiB |   3.8% → 6.4% |       3 MiB → 5 MiB |       3 → 5 | `__new__`                               | `./blib2to3/pytree.py:81 → 70`            |
|  +10781.2% | +1 MiB |  <0.1% → 1.3% |  9.5 KiB → 1.01 MiB |       6 → 7 | `_code`                                 | `/usr/lib/python3.11/re/_compiler.py:571` |
|  +42077.7% | +1 MiB |  <0.1% → 1.3% |    2.43 KiB → 1 MiB |       2 → 3 | `_compile`                              | `/usr/lib/python3.11/re/_compiler.py:37`  |
|     +11.1% | +1 MiB | 11.5% → 12.7% |      9 MiB → 10 MiB |     13 → 14 | `_addtoken`                             | `./blib2to3/pgen2/parse.py:290 → 278`     |
|    +146.6% | +1 MiB |   0.9% → 2.1% |  698 KiB → 1.68 MiB |   900 → 901 | `visit_STRING`                          | `./black/linegen.py:413`                  |
|  +88712.0% | +1 MiB |  <0.1% → 1.3% |    1.15 KiB → 1 MiB |       1 → 2 | `normalize_invisible_parens`            | `./black/linegen.py:1328 → 1344`          |
| +169672.5% | +1 MiB |  <0.1% → 1.3% |       618 B → 1 MiB |       1 → 2 | `bracket_split_build_line`              | `./black/linegen.py:1082 → 1123`          |
| +104857.6% | +1 MiB |  <0.1% → 1.3% |     1,000 B → 1 MiB |       1 → 2 | `_maybe_split_omitting_optional_parens` | `./black/linegen.py:932`                  |
|     +14.3% | +1 MiB |  8.9% → 10.2% |       7 MiB → 8 MiB |       7 → 8 | `changed`                               | `./blib2to3/pytree.py:171 → 160`          |
|     +14.3% | +1 MiB |  8.9% → 10.2% |       7 MiB → 8 MiB |       7 → 8 | `prefix`                                | `./blib2to3/pytree.py:480 → 469`          |
|        new | +1 MiB |   0.0% → 1.3% |         0 B → 1 MiB |       0 → 1 | `prefix`                                | `./blib2to3/pytree.py:318`                |
|     +11.1% | +1 MiB | 11.5% → 12.7% |      9 MiB → 10 MiB |      9 → 10 | `generate_comments`                     | `./black/comments.py:52`                  |
|    +703.4% | +1 MiB |   0.2% → 1.5% |  146 KiB → 1.14 MiB |   195 → 196 | `update_sibling_maps`                   | `./blib2to3/pytree.py:369 → 358`          |
|    +703.4% | +1 MiB |   0.2% → 1.5% |  146 KiB → 1.14 MiB |   195 → 196 | `prev_sibling`                          | `./blib2to3/pytree.py:207 → 196`          |
|   +1838.6% | +1 MiB |   0.1% → 1.3% | 55.7 KiB → 1.05 MiB |     89 → 90 | `whitespace`                            | `./black/nodes.py:194 → 183`              |
|   +2719.3% | +1 MiB |  <0.1% → 1.3% | 37.7 KiB → 1.04 MiB |     66 → 67 | `preceding_leaf`                        | `./black/nodes.py:441 → 436`              |
|        new | +1 MiB |   0.0% → 1.3% |         0 B → 1 MiB |       0 → 1 | `comments_after`                        | `./black/lines.py:418`                    |

##### Ours

|     Change |  Delta |             % |                Size | Allocations | Function                                | Location                              |
| ---------: | -----: | ------------: | ------------------: | ----------: | --------------------------------------- | ------------------------------------- |
|    +133.3% | +4 MiB |   3.8% → 8.9% |       3 MiB → 7 MiB |       3 → 7 | `shift`                                 | `./blib2to3/pgen2/parse.py:373 → 361` |
|     +33.2% | +3 MiB | 11.5% → 15.3% |   9.04 MiB → 12 MiB |     16 → 19 | `addtoken`                              | `./blib2to3/pgen2/parse.py:242 → 230` |
|     +40.0% | +2 MiB |   6.4% → 8.9% |       5 MiB → 7 MiB |      9 → 11 | `convert`                               | `./blib2to3/pytree.py:486 → 475`      |
|     +66.7% | +2 MiB |   3.8% → 6.4% |       3 MiB → 5 MiB |       3 → 5 | `__new__`                               | `./blib2to3/pytree.py:81 → 70`        |
|     +11.1% | +1 MiB | 11.5% → 12.7% |      9 MiB → 10 MiB |     13 → 14 | `_addtoken`                             | `./blib2to3/pgen2/parse.py:290 → 278` |
|    +146.6% | +1 MiB |   0.9% → 2.1% |  698 KiB → 1.68 MiB |   900 → 901 | `visit_STRING`                          | `./black/linegen.py:413`              |
|  +88712.0% | +1 MiB |  <0.1% → 1.3% |    1.15 KiB → 1 MiB |       1 → 2 | `normalize_invisible_parens`            | `./black/linegen.py:1328 → 1344`      |
| +169672.5% | +1 MiB |  <0.1% → 1.3% |       618 B → 1 MiB |       1 → 2 | `bracket_split_build_line`              | `./black/linegen.py:1082 → 1123`      |
| +104857.6% | +1 MiB |  <0.1% → 1.3% |     1,000 B → 1 MiB |       1 → 2 | `_maybe_split_omitting_optional_parens` | `./black/linegen.py:932`              |
|     +14.3% | +1 MiB |  8.9% → 10.2% |       7 MiB → 8 MiB |       7 → 8 | `changed`                               | `./blib2to3/pytree.py:171 → 160`      |
|     +14.3% | +1 MiB |  8.9% → 10.2% |       7 MiB → 8 MiB |       7 → 8 | `prefix`                                | `./blib2to3/pytree.py:480 → 469`      |
|        new | +1 MiB |   0.0% → 1.3% |         0 B → 1 MiB |       0 → 1 | `prefix`                                | `./blib2to3/pytree.py:318`            |
|     +11.1% | +1 MiB | 11.5% → 12.7% |      9 MiB → 10 MiB |      9 → 10 | `generate_comments`                     | `./black/comments.py:52`              |
|    +703.4% | +1 MiB |   0.2% → 1.5% |  146 KiB → 1.14 MiB |   195 → 196 | `update_sibling_maps`                   | `./blib2to3/pytree.py:369 → 358`      |
|    +703.4% | +1 MiB |   0.2% → 1.5% |  146 KiB → 1.14 MiB |   195 → 196 | `prev_sibling`                          | `./blib2to3/pytree.py:207 → 196`      |
|   +1838.6% | +1 MiB |   0.1% → 1.3% | 55.7 KiB → 1.05 MiB |     89 → 90 | `whitespace`                            | `./black/nodes.py:194 → 183`          |
|   +2719.3% | +1 MiB |  <0.1% → 1.3% | 37.7 KiB → 1.04 MiB |     66 → 67 | `preceding_leaf`                        | `./black/nodes.py:441 → 436`          |
|        new | +1 MiB |   0.0% → 1.3% |         0 B → 1 MiB |       0 → 1 | `comments_after`                        | `./black/lines.py:418`                |
|        new | +1 MiB |   0.0% → 1.3% |         0 B → 1 MiB |       0 → 1 | `wrap_in_parentheses`                   | `./black/nodes.py:930`                |
|        new | +1 MiB |   0.0% → 1.3% |         0 B → 1 MiB |       0 → 1 | `contains_uncollapsable_type_comments`  | `./black/lines.py:265`                |

##### Standard library

|    Change |      Delta |            % |                Size | Allocations | Function           | Location                                  |
| --------: | ---------: | -----------: | ------------------: | ----------: | ------------------ | ----------------------------------------- |
| +10781.2% |     +1 MiB | <0.1% → 1.3% |  9.5 KiB → 1.01 MiB |       6 → 7 | `_code`            | `/usr/lib/python3.11/re/_compiler.py:571` |
| +42077.7% |     +1 MiB | <0.1% → 1.3% |    2.43 KiB → 1 MiB |       2 → 3 | `_compile`         | `/usr/lib/python3.11/re/_compiler.py:37`  |
|       new |     +1 MiB |  0.0% → 1.3% |         0 B → 1 MiB |       0 → 1 | `replace`          | `/usr/lib/python3.11/dataclasses.py:1443` |
|    +22.0% | +1.484 KiB |        <0.1% | 6.73 KiB → 8.22 KiB |       8 → 9 | `__setattr__`      | `/usr/lib/python3.11/enum.py:831`         |
|     +2.3% |     +752 B |        <0.1% | 31.4 KiB → 32.1 KiB |          37 | `__new__`          | `/usr/lib/python3.11/enum.py:488`         |
|       ~0% |     +222 B |        94.5% |            74.3 MiB |      21,396 | `_run_code`        | `<frozen runpy>:65`                       |
|       ~0% |     +222 B |        94.5% |            74.3 MiB |      21,396 | `_run_module_code` | `<frozen runpy>:91`                       |

#### Improvements

Functions with the largest decrease in bytes held at peak memory within the function and its callees. Categories account for at least 1.0% of self size on the base or the current side.

|  Change |      Delta |             % |                Size |     Allocations | Function                    | Location                                |
| ------: | ---------: | ------------: | ------------------: | --------------: | --------------------------- | --------------------------------------- |
|  -13.9% | -3.999 MiB | 36.7% → 31.6% | 28.8 MiB → 24.8 MiB | 13,407 → 13,403 | `visit_simple_stmt`         | `./black/linegen.py:295`                |
|  -99.7% |     -3 MiB |  3.8% → <0.1% | 3.01 MiB → 8.27 KiB |           4 → 1 | `__next__`                  | `./blib2to3/pgen2/driver.py:80`         |
| removed |     -3 MiB |   3.8% → 0.0% |         3 MiB → 0 B |           3 → 0 | `generate_tokens`           | `./blib2to3/pgen2/tokenize.py:565`      |
|  -14.1% |     -3 MiB | 27.0% → 23.2% | 21.2 MiB → 18.2 MiB | 20,793 → 20,790 | `mark`                      | `./black/brackets.py:70`                |
| removed |     -3 MiB |   3.8% → 0.0% |         3 MiB → 0 B |           3 → 0 | `is_split_before_delimiter` | `./black/brackets.py:232`               |
| removed |     -2 MiB |   2.5% → 0.0% |         2 MiB → 0 B |           2 → 0 | `__init__`                  | `<string>:2`                            |
| removed |     -2 MiB |   2.5% → 0.0% |         2 MiB → 0 B |           2 → 0 | `line`                      | `./black/linegen.py:109`                |
|   -9.0% | -1.999 MiB | 28.4% → 25.8% | 22.3 MiB → 20.3 MiB | 20,887 → 20,885 | `append`                    | `./black/lines.py:63 → 52`              |
|  -98.6% |     -1 MiB |  1.3% → <0.1% | 1.01 MiB → 14.4 KiB |           6 → 5 | `parse`                     | `/usr/lib/python3.11/re/_parser.py:970` |
|  -98.7% |     -1 MiB |  1.3% → <0.1% | 1.01 MiB → 13.6 KiB |           5 → 4 | `_parse_sub`                | `/usr/lib/python3.11/re/_parser.py:447` |
|  -99.5% |     -1 MiB |  1.3% → <0.1% | 1.01 MiB → 5.61 KiB |           4 → 3 | `_parse`                    | `/usr/lib/python3.11/re/_parser.py:507` |
| removed |     -1 MiB |   1.3% → 0.0% |         1 MiB → 0 B |           1 → 0 | `__init__`                  | `/usr/lib/python3.11/re/_parser.py:109` |
|  -25.0% |     -1 MiB |   5.1% → 3.8% |       4 MiB → 3 MiB |           8 → 7 | `pop`                       | `./blib2to3/pgen2/parse.py:398 → 386`   |
| removed |     -1 MiB |   1.3% → 0.0% |         1 MiB → 0 B |           1 → 0 | `push`                      | `./blib2to3/pgen2/parse.py:386`         |
| removed |     -1 MiB |   1.3% → 0.0% |         1 MiB → 0 B |           1 → 0 | `__str__`                   | `./black/lines.py:490`                  |
|   -2.8% |     -1 MiB | 45.6% → 44.3% | 35.8 MiB → 34.8 MiB | 20,273 → 20,272 | `visit_funcdef`             | `./black/linegen.py:254`                |
| removed |     -1 MiB |   1.3% → 0.0% |         1 MiB → 0 B |           1 → 0 | `pre_order`                 | `./blib2to3/pytree.py:314`              |
|     ~0% | -1.918 KiB |          5.5% |            4.29 MiB |   1,282 → 1,281 | `_get_module_details`       | `<frozen runpy>:105`                    |
|     ~0% | -1.918 KiB |          5.5% | 4.29 MiB → 4.28 MiB |   1,275 → 1,274 | `_find_and_load`            | `<frozen importlib._bootstrap>:1167`    |
|     ~0% | -1.918 KiB |   5.5% → 5.4% |            4.28 MiB |   1,273 → 1,272 | `_find_and_load_unlocked`   | `<frozen importlib._bootstrap>:1122`    |

##### Ours

|  Change |      Delta |             % |                Size |     Allocations | Function                    | Location                              |
| ------: | ---------: | ------------: | ------------------: | --------------: | --------------------------- | ------------------------------------- |
|  -13.9% | -3.999 MiB | 36.7% → 31.6% | 28.8 MiB → 24.8 MiB | 13,407 → 13,403 | `visit_simple_stmt`         | `./black/linegen.py:295`              |
|  -99.7% |     -3 MiB |  3.8% → <0.1% | 3.01 MiB → 8.27 KiB |           4 → 1 | `__next__`                  | `./blib2to3/pgen2/driver.py:80`       |
| removed |     -3 MiB |   3.8% → 0.0% |         3 MiB → 0 B |           3 → 0 | `generate_tokens`           | `./blib2to3/pgen2/tokenize.py:565`    |
|  -14.1% |     -3 MiB | 27.0% → 23.2% | 21.2 MiB → 18.2 MiB | 20,793 → 20,790 | `mark`                      | `./black/brackets.py:70`              |
| removed |     -3 MiB |   3.8% → 0.0% |         3 MiB → 0 B |           3 → 0 | `is_split_before_delimiter` | `./black/brackets.py:232`             |
| removed |     -2 MiB |   2.5% → 0.0% |         2 MiB → 0 B |           2 → 0 | `__init__`                  | `<string>:2`                          |
| removed |     -2 MiB |   2.5% → 0.0% |         2 MiB → 0 B |           2 → 0 | `line`                      | `./black/linegen.py:109`              |
|   -9.0% | -1.999 MiB | 28.4% → 25.8% | 22.3 MiB → 20.3 MiB | 20,887 → 20,885 | `append`                    | `./black/lines.py:63 → 52`            |
|  -25.0% |     -1 MiB |   5.1% → 3.8% |       4 MiB → 3 MiB |           8 → 7 | `pop`                       | `./blib2to3/pgen2/parse.py:398 → 386` |
| removed |     -1 MiB |   1.3% → 0.0% |         1 MiB → 0 B |           1 → 0 | `push`                      | `./blib2to3/pgen2/parse.py:386`       |
| removed |     -1 MiB |   1.3% → 0.0% |         1 MiB → 0 B |           1 → 0 | `__str__`                   | `./black/lines.py:490`                |
|   -2.8% |     -1 MiB | 45.6% → 44.3% | 35.8 MiB → 34.8 MiB | 20,273 → 20,272 | `visit_funcdef`             | `./black/linegen.py:254`              |
| removed |     -1 MiB |   1.3% → 0.0% |         1 MiB → 0 B |           1 → 0 | `pre_order`                 | `./blib2to3/pytree.py:314`            |
|   -1.3% | -1.703 KiB |          0.2% |   133 KiB → 131 KiB |             138 | `<module>`                  | `./black/linegen.py:1`                |
|   -5.3% | -1.703 KiB |         <0.1% |   32 KiB → 30.3 KiB |              32 | `<module>`                  | `./black/trans.py:1`                  |
|     ~0% |  -1.46 KiB |          5.4% |            4.25 MiB |           1,240 | `<module>`                  | `./black/__init__.py:1`               |
|  -15.1% |     -752 B |         <0.1% | 4.86 KiB → 4.13 KiB |               5 | `<module>`                  | `./black/ranges.py:1`                 |
|     ~0% |     -274 B |          2.6% |            2.01 MiB |               8 | `_rhs`                      | `./black/linegen.py:650`              |
|     ~0% |     -274 B |          2.6% |            2.01 MiB |              10 | `run_transformer`           | `./black/linegen.py:1755 → 1771`      |
|     ~0% |     -274 B |          1.3% |               1 MiB |               3 | `_first_right_hand_split`   | `./black/linegen.py:829`              |

##### Standard library

|  Change |      Delta |            % |                Size |     Allocations | Function                    | Location                                      |
| ------: | ---------: | -----------: | ------------------: | --------------: | --------------------------- | --------------------------------------------- |
|  -98.6% |     -1 MiB | 1.3% → <0.1% | 1.01 MiB → 14.4 KiB |           6 → 5 | `parse`                     | `/usr/lib/python3.11/re/_parser.py:970`       |
|  -98.7% |     -1 MiB | 1.3% → <0.1% | 1.01 MiB → 13.6 KiB |           5 → 4 | `_parse_sub`                | `/usr/lib/python3.11/re/_parser.py:447`       |
|  -99.5% |     -1 MiB | 1.3% → <0.1% | 1.01 MiB → 5.61 KiB |           4 → 3 | `_parse`                    | `/usr/lib/python3.11/re/_parser.py:507`       |
| removed |     -1 MiB |  1.3% → 0.0% |         1 MiB → 0 B |           1 → 0 | `__init__`                  | `/usr/lib/python3.11/re/_parser.py:109`       |
|     ~0% | -1.918 KiB |         5.5% |            4.29 MiB |   1,282 → 1,281 | `_get_module_details`       | `<frozen runpy>:105`                          |
|     ~0% | -1.918 KiB |         5.5% | 4.29 MiB → 4.28 MiB |   1,275 → 1,274 | `_find_and_load`            | `<frozen importlib._bootstrap>:1167`          |
|     ~0% | -1.918 KiB |  5.5% → 5.4% |            4.28 MiB |   1,273 → 1,272 | `_find_and_load_unlocked`   | `<frozen importlib._bootstrap>:1122`          |
|     ~0% | -1.918 KiB |  5.5% → 5.4% |            4.28 MiB |   1,272 → 1,271 | `_load_unlocked`            | `<frozen importlib._bootstrap>:666`           |
|     ~0% | -1.918 KiB |         5.4% |            4.28 MiB |   1,270 → 1,269 | `exec_module`               | `<frozen importlib._bootstrap_external>:934`  |
|     ~0% | -1.702 KiB |       100.0% |            78.6 MiB | 22,679 → 22,678 | `run_module`                | `<frozen runpy>:201`                          |
|     ~0% |  -1.46 KiB |         5.4% |            4.25 MiB |           1,240 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233`           |
|     ~0% |     -213 B |         3.2% |            2.54 MiB |       604 → 603 | `_compile_bytecode`         | `<frozen importlib._bootstrap_external>:727`  |
|     ~0% |     -213 B |         3.2% |            2.54 MiB |       604 → 603 | `get_code`                  | `<frozen importlib._bootstrap_external>:1007` |
|     ~0% |       -8 B |         1.7% |            1.34 MiB |             319 | `_handle_fromlist`          | `<frozen importlib._bootstrap>:1209`          |

#### Callers

Callers with the largest change in contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `shift` (`./blib2to3/pgen2/parse.py:361`)

|  Change |  Delta |      % |          Size | Allocations | Caller      | Location                              |
| ------: | -----: | -----: | ------------: | ----------: | ----------- | ------------------------------------- |
| +133.3% | +4 MiB | 100.0% | 3 MiB → 7 MiB |       3 → 7 | `_addtoken` | `./blib2to3/pgen2/parse.py:290 → 278` |

##### `addtoken` (`./blib2to3/pgen2/parse.py:230`)

| Change |  Delta |      % |              Size | Allocations | Caller         | Location                         |
| -----: | -----: | -----: | ----------------: | ----------: | -------------- | -------------------------------- |
| +33.2% | +3 MiB | 100.0% | 9.04 MiB → 12 MiB |     16 → 19 | `parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `convert` (`./blib2to3/pytree.py:475`)

|  Change |  Delta |             % |          Size | Allocations | Caller  | Location                              |
| ------: | -----: | ------------: | ------------: | ----------: | ------- | ------------------------------------- |
| +100.0% | +3 MiB | 60.0% → 85.7% | 3 MiB → 6 MiB |       3 → 6 | `shift` | `./blib2to3/pgen2/parse.py:373 → 361` |
|  -49.9% | -1 MiB | 40.0% → 14.3% | 2 MiB → 1 MiB |       6 → 5 | `pop`   | `./blib2to3/pgen2/parse.py:398 → 386` |

##### `__new__` (`./blib2to3/pytree.py:70`)

| Change |  Delta |      % |          Size | Allocations | Caller    | Location                         |
| -----: | -----: | -----: | ------------: | ----------: | --------- | -------------------------------- |
| +66.7% | +2 MiB | 100.0% | 3 MiB → 5 MiB |       3 → 5 | `convert` | `./blib2to3/pytree.py:486 → 475` |

##### `_code` (`/usr/lib/python3.11/re/_compiler.py:571`)

|    Change |  Delta |      % |               Size | Allocations | Caller    | Location                                  |
| --------: | -----: | -----: | -----------------: | ----------: | --------- | ----------------------------------------- |
| +10781.2% | +1 MiB | 100.0% | 9.5 KiB → 1.01 MiB |       6 → 7 | `compile` | `/usr/lib/python3.11/re/_compiler.py:738` |

##### `_compile` (`/usr/lib/python3.11/re/_compiler.py:37`)

|    Change |  Delta |      % |             Size | Allocations | Caller     | Location                                  |
| --------: | -----: | -----: | ---------------: | ----------: | ---------- | ----------------------------------------- |
| +42077.7% | +1 MiB | 100.0% | 2.43 KiB → 1 MiB |       2 → 3 | `_compile` | `/usr/lib/python3.11/re/_compiler.py:37`  |
| +42077.7% | +1 MiB | 100.0% | 2.43 KiB → 1 MiB |       2 → 3 | `_code`    | `/usr/lib/python3.11/re/_compiler.py:571` |

##### `_addtoken` (`./blib2to3/pgen2/parse.py:278`)

| Change |  Delta |      % |           Size | Allocations | Caller     | Location                              |
| -----: | -----: | -----: | -------------: | ----------: | ---------- | ------------------------------------- |
| +11.1% | +1 MiB | 100.0% | 9 MiB → 10 MiB |     13 → 14 | `addtoken` | `./blib2to3/pgen2/parse.py:242 → 230` |

##### `visit_STRING` (`./black/linegen.py:413`)

|  Change |  Delta |      % |               Size | Allocations | Caller  | Location                     |
| ------: | -----: | -----: | -----------------: | ----------: | ------- | ---------------------------- |
| +146.6% | +1 MiB | 100.0% | 698 KiB → 1.68 MiB |   900 → 901 | `visit` | `./black/nodes.py:163 → 152` |

##### `normalize_invisible_parens` (`./black/linegen.py:1344`)

|    Change |  Delta |      % |             Size | Allocations | Caller       | Location                 |
| --------: | -----: | -----: | ---------------: | ----------: | ------------ | ------------------------ |
| +88712.0% | +1 MiB | 100.0% | 1.15 KiB → 1 MiB |       1 → 2 | `visit_stmt` | `./black/linegen.py:199` |

##### `bracket_split_build_line` (`./black/linegen.py:1123`)

|     Change |  Delta |      % |          Size | Allocations | Caller                    | Location                 |
| ---------: | -----: | -----: | ------------: | ----------: | ------------------------- | ------------------------ |
| +169672.5% | +1 MiB | 100.0% | 618 B → 1 MiB |       1 → 2 | `_first_right_hand_split` | `./black/linegen.py:829` |

##### `_maybe_split_omitting_optional_parens` (`./black/linegen.py:932`)

|     Change |  Delta |      % |            Size | Allocations | Caller             | Location                 |
| ---------: | -----: | -----: | --------------: | ----------: | ------------------ | ------------------------ |
| +104857.6% | +1 MiB | 100.0% | 1,000 B → 1 MiB |       1 → 2 | `right_hand_split` | `./black/linegen.py:809` |

##### `changed` (`./blib2to3/pytree.py:160`)

| Change |  Delta |             % |          Size | Allocations | Caller    | Location                         |
| -----: | -----: | ------------: | ------------: | ----------: | --------- | -------------------------------- |
| +75.0% | +3 MiB | 57.1% → 87.5% | 4 MiB → 7 MiB |       4 → 7 | `changed` | `./blib2to3/pytree.py:171 → 160` |
| +14.3% | +1 MiB |        100.0% | 7 MiB → 8 MiB |       7 → 8 | `prefix`  | `./blib2to3/pytree.py:480 → 469` |

##### `prefix` (`./blib2to3/pytree.py:469`)

| Change |  Delta |            % |        Size | Allocations | Caller   | Location                   |
| -----: | -----: | -----------: | ----------: | ----------: | -------- | -------------------------- |
|    new | +1 MiB | 0.0% → 12.5% | 0 B → 1 MiB |       0 → 1 | `prefix` | `./blib2to3/pytree.py:318` |

##### `prefix` (`./blib2to3/pytree.py:318`)

| Change |  Delta |             % |        Size | Allocations | Caller                | Location               |
| -----: | -----: | ------------: | ----------: | ----------: | --------------------- | ---------------------- |
|    new | +1 MiB | 0.0% → 100.0% | 0 B → 1 MiB |       0 → 1 | `wrap_in_parentheses` | `./black/nodes.py:930` |

##### `generate_comments` (`./black/comments.py:52`)

| Change |  Delta |      % |           Size | Allocations | Caller          | Location                 |
| -----: | -----: | -----: | -------------: | ----------: | --------------- | ------------------------ |
| +11.1% | +1 MiB | 100.0% | 9 MiB → 10 MiB |      9 → 10 | `visit_default` | `./black/linegen.py:134` |

##### `update_sibling_maps` (`./blib2to3/pytree.py:358`)

|  Change |  Delta |      % |               Size | Allocations | Caller         | Location                         |
| ------: | -----: | -----: | -----------------: | ----------: | -------------- | -------------------------------- |
| +703.4% | +1 MiB | 100.0% | 146 KiB → 1.14 MiB |   195 → 196 | `prev_sibling` | `./blib2to3/pytree.py:207 → 196` |

##### `prev_sibling` (`./blib2to3/pytree.py:196`)

|   Change |  Delta |             % |                Size | Allocations | Caller           | Location                     |
| -------: | -----: | ------------: | ------------------: | ----------: | ---------------- | ---------------------------- |
| +2719.3% | +1 MiB | 25.9% → 90.8% | 37.7 KiB → 1.04 MiB |     66 → 67 | `preceding_leaf` | `./black/nodes.py:441 → 436` |

##### `whitespace` (`./black/nodes.py:183`)

|   Change |  Delta |      % |                Size | Allocations | Caller   | Location                   |
| -------: | -----: | -----: | ------------------: | ----------: | -------- | -------------------------- |
| +1838.6% | +1 MiB | 100.0% | 55.7 KiB → 1.05 MiB |     89 → 90 | `append` | `./black/lines.py:63 → 52` |

##### `preceding_leaf` (`./black/nodes.py:436`)

|   Change |  Delta |      % |                Size | Allocations | Caller       | Location                     |
| -------: | -----: | -----: | ------------------: | ----------: | ------------ | ---------------------------- |
| +2719.3% | +1 MiB | 100.0% | 37.7 KiB → 1.04 MiB |     66 → 67 | `whitespace` | `./black/nodes.py:194 → 183` |

##### `comments_after` (`./black/lines.py:418`)

| Change |  Delta |             % |        Size | Allocations | Caller                     | Location                  |
| -----: | -----: | ------------: | ----------: | ----------: | -------------------------- | ------------------------- |
|    new | +1 MiB | 0.0% → 100.0% | 0 B → 1 MiB |       0 → 1 | `bracket_split_build_line` | `./black/linegen.py:1123` |

##### `wrap_in_parentheses` (`./black/nodes.py:930`)

| Change |  Delta |             % |        Size | Allocations | Caller                       | Location                  |
| -----: | -----: | ------------: | ----------: | ----------: | ---------------------------- | ------------------------- |
|    new | +1 MiB | 0.0% → 100.0% | 0 B → 1 MiB |       0 → 1 | `normalize_invisible_parens` | `./black/linegen.py:1344` |

##### `contains_uncollapsable_type_comments` (`./black/lines.py:265`)

| Change |  Delta |             % |        Size | Allocations | Caller           | Location                 |
| -----: | -----: | ------------: | ----------: | ----------: | ---------------- | ------------------------ |
|    new | +1 MiB | 0.0% → 100.0% | 0 B → 1 MiB |       0 → 1 | `transform_line` | `./black/linegen.py:601` |

##### `replace` (`/usr/lib/python3.11/dataclasses.py:1443`)

| Change |  Delta |             % |        Size | Allocations | Caller                                  | Location                 |
| -----: | -----: | ------------: | ----------: | ----------: | --------------------------------------- | ------------------------ |
|    new | +1 MiB | 0.0% → 100.0% | 0 B → 1 MiB |       0 → 1 | `_maybe_split_omitting_optional_parens` | `./black/linegen.py:932` |

##### `__setattr__` (`/usr/lib/python3.11/enum.py:831`)

| Change |      Delta |             % |                Size | Allocations | Caller    | Location                          |
| -----: | ---------: | ------------: | ------------------: | ----------: | --------- | --------------------------------- |
| +66.0% | +1.484 KiB | 33.4% → 45.4% | 2.25 KiB → 3.73 KiB |       3 → 4 | `__new__` | `/usr/lib/python3.11/enum.py:488` |

##### `__new__` (`/usr/lib/python3.11/enum.py:488`)

| Change |  Delta |             % |                Size | Allocations | Caller     | Location            |
| -----: | -----: | ------------: | ------------------: | ----------: | ---------- | ------------------- |
|  +6.8% | +752 B | 34.4% → 35.9% | 10.8 KiB → 11.5 KiB |          13 | `<module>` | `./black/mode.py:1` |

##### `_run_code` (`<frozen runpy>:65`)

| Change |  Delta |      % |     Size | Allocations | Caller             | Location            |
| -----: | -----: | -----: | -------: | ----------: | ------------------ | ------------------- |
|    ~0% | +222 B | 100.0% | 74.3 MiB |      21,396 | `_run_module_code` | `<frozen runpy>:91` |

##### `_run_module_code` (`<frozen runpy>:91`)

| Change |  Delta |      % |     Size | Allocations | Caller       | Location             |
| -----: | -----: | -----: | -------: | ----------: | ------------ | -------------------- |
|    ~0% | +222 B | 100.0% | 74.3 MiB |      21,396 | `run_module` | `<frozen runpy>:201` |

##### `visit_simple_stmt` (`./black/linegen.py:295`)

| Change |      Delta |      % |                Size |     Allocations | Caller  | Location                     |
| -----: | ---------: | -----: | ------------------: | --------------: | ------- | ---------------------------- |
| -13.9% | -3.999 MiB | 100.0% | 28.8 MiB → 24.8 MiB | 13,407 → 13,403 | `visit` | `./black/nodes.py:163 → 152` |

##### `__next__` (`./blib2to3/pgen2/driver.py:80`)

| Change |  Delta |      % |                Size | Allocations | Caller         | Location                         |
| -----: | -----: | -----: | ------------------: | ----------: | -------------- | -------------------------------- |
| -99.7% | -3 MiB | 100.0% | 3.01 MiB → 8.27 KiB |       4 → 1 | `parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `generate_tokens` (`./blib2to3/pgen2/tokenize.py:565`)

|  Change |  Delta |             % |        Size | Allocations | Caller     | Location                        |
| ------: | -----: | ------------: | ----------: | ----------: | ---------- | ------------------------------- |
| removed | -3 MiB | 100.0% → 0.0% | 3 MiB → 0 B |       3 → 0 | `__next__` | `./blib2to3/pgen2/driver.py:80` |

##### `mark` (`./black/brackets.py:70`)

| Change |  Delta |      % |                Size |     Allocations | Caller   | Location                   |
| -----: | -----: | -----: | ------------------: | --------------: | -------- | -------------------------- |
| -14.1% | -3 MiB | 100.0% | 21.2 MiB → 18.2 MiB | 20,793 → 20,790 | `append` | `./black/lines.py:63 → 52` |

##### `is_split_before_delimiter` (`./black/brackets.py:232`)

|  Change |  Delta |             % |        Size | Allocations | Caller | Location                 |
| ------: | -----: | ------------: | ----------: | ----------: | ------ | ------------------------ |
| removed | -3 MiB | 100.0% → 0.0% | 3 MiB → 0 B |       3 → 0 | `mark` | `./black/brackets.py:70` |

##### `__init__` (`<string>:2`)

|  Change |  Delta |             % |        Size | Allocations | Caller     | Location                 |
| ------: | -----: | ------------: | ----------: | ----------: | ---------- | ------------------------ |
| removed | -2 MiB | 100.0% → 0.0% | 2 MiB → 0 B |       2 → 0 | `__init__` | `<string>:2`             |
| removed | -2 MiB | 100.0% → 0.0% | 2 MiB → 0 B |       2 → 0 | `line`     | `./black/linegen.py:109` |

##### `line` (`./black/linegen.py:109`)

|  Change |  Delta |            % |        Size | Allocations | Caller              | Location                 |
| ------: | -----: | -----------: | ----------: | ----------: | ------------------- | ------------------------ |
| removed | -1 MiB | 50.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `visit_stmt`        | `./black/linegen.py:199` |
| removed | -1 MiB | 50.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `visit_simple_stmt` | `./black/linegen.py:295` |

##### `append` (`./black/lines.py:52`)

| Change |      Delta |      % |                Size |     Allocations | Caller          | Location                 |
| -----: | ---------: | -----: | ------------------: | --------------: | --------------- | ------------------------ |
|  -9.0% | -1.999 MiB | 100.0% | 22.3 MiB → 20.3 MiB | 20,887 → 20,885 | `visit_default` | `./black/linegen.py:134` |

##### `parse` (`/usr/lib/python3.11/re/_parser.py:970`)

| Change |  Delta |      % |                Size | Allocations | Caller    | Location                                  |
| -----: | -----: | -----: | ------------------: | ----------: | --------- | ----------------------------------------- |
| -98.6% | -1 MiB | 100.0% | 1.01 MiB → 14.4 KiB |       6 → 5 | `compile` | `/usr/lib/python3.11/re/_compiler.py:738` |

##### `_parse_sub` (`/usr/lib/python3.11/re/_parser.py:447`)

| Change |  Delta |             % |                Size | Allocations | Caller   | Location                                |
| -----: | -----: | ------------: | ------------------: | ----------: | -------- | --------------------------------------- |
| -98.7% | -1 MiB |        100.0% | 1.01 MiB → 13.6 KiB |       5 → 4 | `parse`  | `/usr/lib/python3.11/re/_parser.py:970` |
| -99.8% | -1 MiB | 98.9% → 14.0% |     1 MiB → 1.9 KiB |       2 → 1 | `_parse` | `/usr/lib/python3.11/re/_parser.py:507` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py:507`)

| Change |  Delta |      % |                Size | Allocations | Caller       | Location                                |
| -----: | -----: | -----: | ------------------: | ----------: | ------------ | --------------------------------------- |
| -99.5% | -1 MiB | 100.0% | 1.01 MiB → 5.61 KiB |       4 → 3 | `_parse_sub` | `/usr/lib/python3.11/re/_parser.py:447` |

##### `__init__` (`/usr/lib/python3.11/re/_parser.py:109`)

|  Change |  Delta |             % |        Size | Allocations | Caller   | Location                                |
| ------: | -----: | ------------: | ----------: | ----------: | -------- | --------------------------------------- |
| removed | -1 MiB | 100.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `_parse` | `/usr/lib/python3.11/re/_parser.py:507` |

##### `pop` (`./blib2to3/pgen2/parse.py:386`)

| Change |  Delta |      % |          Size | Allocations | Caller      | Location                              |
| -----: | -----: | -----: | ------------: | ----------: | ----------- | ------------------------------------- |
| -25.0% | -1 MiB | 100.0% | 4 MiB → 3 MiB |       8 → 7 | `_addtoken` | `./blib2to3/pgen2/parse.py:290 → 278` |

##### `push` (`./blib2to3/pgen2/parse.py:386`)

|  Change |  Delta |             % |        Size | Allocations | Caller      | Location                        |
| ------: | -----: | ------------: | ----------: | ----------: | ----------- | ------------------------------- |
| removed | -1 MiB | 100.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `_addtoken` | `./blib2to3/pgen2/parse.py:290` |

##### `__str__` (`./black/lines.py:490`)

|  Change |  Delta |             % |        Size | Allocations | Caller             | Location                   |
| ------: | -----: | ------------: | ----------: | ----------: | ------------------ | -------------------------- |
| removed | -1 MiB | 100.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `_format_str_once` | `./black/__init__.py:1236` |

##### `visit_funcdef` (`./black/linegen.py:254`)

| Change |  Delta |      % |                Size |     Allocations | Caller  | Location                     |
| -----: | -----: | -----: | ------------------: | --------------: | ------- | ---------------------------- |
|  -2.8% | -1 MiB | 100.0% | 35.8 MiB → 34.8 MiB | 20,273 → 20,272 | `visit` | `./black/nodes.py:163 → 152` |

##### `pre_order` (`./blib2to3/pytree.py:314`)

|  Change |  Delta |             % |        Size | Allocations | Caller                 | Location               |
| ------: | -----: | ------------: | ----------: | ----------: | ---------------------- | ---------------------- |
| removed | -1 MiB | 100.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `is_complex_subscript` | `./black/lines.py:441` |

##### `_get_module_details` (`<frozen runpy>:105`)

| Change |      Delta |      % |                Size |   Allocations | Caller                | Location             |
| -----: | ---------: | -----: | ------------------: | ------------: | --------------------- | -------------------- |
|    ~0% | -1.918 KiB | 100.0% |            4.29 MiB | 1,282 → 1,281 | `run_module`          | `<frozen runpy>:201` |
|    ~0% | -1.918 KiB |  99.9% | 4.29 MiB → 4.28 MiB | 1,275 → 1,274 | `_get_module_details` | `<frozen runpy>:105` |

##### `_find_and_load` (`<frozen importlib._bootstrap>:1167`)

| Change |      Delta |      % |                Size |   Allocations | Caller                | Location                |
| -----: | ---------: | -----: | ------------------: | ------------: | --------------------- | ----------------------- |
|    ~0% | -1.918 KiB | 100.0% | 4.29 MiB → 4.28 MiB | 1,275 → 1,274 | `_get_module_details` | `<frozen runpy>:105`    |
|  -1.4% | -1.703 KiB |   2.8% |   124 KiB → 122 KiB |           130 | `<module>`            | `./black/linegen.py:1`  |
|    ~0% |  -1.46 KiB |  97.9% |            4.19 MiB |         1,195 | `<module>`            | `./black/__init__.py:1` |
|  +2.8% |     +837 B |   0.7% | 28.9 KiB → 29.7 KiB |            33 | `<module>`            | `./black/cache.py:1`    |
|  +0.1% |     +794 B |  28.9% |            1.24 MiB |     217 → 218 | `<module>`            | `./black/files.py:1`    |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>:1122`)

| Change |      Delta |      % |     Size |   Allocations | Caller           | Location                             |
| -----: | ---------: | -----: | -------: | ------------: | ---------------- | ------------------------------------ |
|    ~0% | -1.918 KiB | 100.0% | 4.28 MiB | 1,273 → 1,272 | `_find_and_load` | `<frozen importlib._bootstrap>:1167` |

##### `<module>` (`./black/linegen.py:1`)

| Change |      Delta |      % |              Size | Allocations | Caller                      | Location                            |
| -----: | ---------: | -----: | ----------------: | ----------: | --------------------------- | ----------------------------------- |
|  -1.3% | -1.703 KiB | 100.0% | 133 KiB → 131 KiB |         138 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233` |

##### `<module>` (`./black/trans.py:1`)

| Change |      Delta |      % |              Size | Allocations | Caller                      | Location                            |
| -----: | ---------: | -----: | ----------------: | ----------: | --------------------------- | ----------------------------------- |
|  -5.3% | -1.703 KiB | 100.0% | 32 KiB → 30.3 KiB |          32 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233` |

##### `<module>` (`./black/__init__.py:1`)

| Change |     Delta |      % |     Size | Allocations | Caller                      | Location                            |
| -----: | --------: | -----: | -------: | ----------: | --------------------------- | ----------------------------------- |
|    ~0% | -1.46 KiB | 100.0% | 4.25 MiB |       1,240 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233` |

##### `<module>` (`./black/ranges.py:1`)

| Change |  Delta |      % |                Size | Allocations | Caller                      | Location                            |
| -----: | -----: | -----: | ------------------: | ----------: | --------------------------- | ----------------------------------- |
| -15.1% | -752 B | 100.0% | 4.86 KiB → 4.13 KiB |           5 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233` |

##### `_rhs` (`./black/linegen.py:650`)

| Change |  Delta |      % |     Size | Allocations | Caller            | Location                         |
| -----: | -----: | -----: | -------: | ----------: | ----------------- | -------------------------------- |
|    ~0% | -274 B | 100.0% | 2.01 MiB |           8 | `run_transformer` | `./black/linegen.py:1755 → 1771` |

##### `run_transformer` (`./black/linegen.py:1771`)

| Change |  Delta |      % |     Size | Allocations | Caller           | Location                 |
| -----: | -----: | -----: | -------: | ----------: | ---------------- | ------------------------ |
|    ~0% | -274 B | 100.0% | 2.01 MiB |          10 | `transform_line` | `./black/linegen.py:601` |

##### `_first_right_hand_split` (`./black/linegen.py:829`)

| Change |  Delta |      % |  Size | Allocations | Caller             | Location                 |
| -----: | -----: | -----: | ----: | ----------: | ------------------ | ------------------------ |
|    ~0% | -274 B | 100.0% | 1 MiB |           3 | `right_hand_split` | `./black/linegen.py:809` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>:666`)

| Change |      Delta |      % |     Size |   Allocations | Caller                    | Location                             |
| -----: | ---------: | -----: | -------: | ------------: | ------------------------- | ------------------------------------ |
|    ~0% | -1.918 KiB | 100.0% | 4.28 MiB | 1,272 → 1,271 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>:1122` |

##### `exec_module` (`<frozen importlib._bootstrap_external>:934`)

| Change |      Delta |      % |     Size |   Allocations | Caller           | Location                            |
| -----: | ---------: | -----: | -------: | ------------: | ---------------- | ----------------------------------- |
|    ~0% | -1.918 KiB | 100.0% | 4.28 MiB | 1,270 → 1,269 | `_load_unlocked` | `<frozen importlib._bootstrap>:666` |

##### `run_module` (`<frozen runpy>:201`)

| Change |      Delta |      % |     Size |     Allocations | Caller         | Location                                                         |
| -----: | ---------: | -----: | -------: | --------------: | -------------- | ---------------------------------------------------------------- |
|    ~0% | -1.702 KiB | 100.0% | 78.6 MiB | 22,679 → 22,678 | `_run_tracker` | `/venv13/lib/python3.11/site-packages/memray/commands/run.py:40` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`)

| Change |     Delta |      % |     Size | Allocations | Caller             | Location                                     |
| -----: | --------: | -----: | -------: | ----------: | ------------------ | -------------------------------------------- |
|    ~0% | -1.46 KiB | 100.0% | 4.25 MiB |       1,240 | `exec_module`      | `<frozen importlib._bootstrap_external>:934` |
|    ~0% |      -8 B |  31.5% | 1.34 MiB |         319 | `_handle_fromlist` | `<frozen importlib._bootstrap>:1209`         |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>:727`)

| Change |  Delta |      % |     Size | Allocations | Caller     | Location                                      |
| -----: | -----: | -----: | -------: | ----------: | ---------- | --------------------------------------------- |
|    ~0% | -213 B | 100.0% | 2.54 MiB |   604 → 603 | `get_code` | `<frozen importlib._bootstrap_external>:1007` |

##### `get_code` (`<frozen importlib._bootstrap_external>:1007`)

| Change |  Delta |      % |     Size | Allocations | Caller        | Location                                     |
| -----: | -----: | -----: | -------: | ----------: | ------------- | -------------------------------------------- |
|    ~0% | -213 B | 100.0% | 2.54 MiB |   604 → 603 | `exec_module` | `<frozen importlib._bootstrap_external>:934` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>:1209`)

| Change | Delta |    % |    Size | Allocations | Caller     | Location                 |
| -----: | ----: | ---: | ------: | ----------: | ---------- | ------------------------ |
|    ~0% |  -8 B | 9.0% | 123 KiB |         114 | `<module>` | `./black/nodes.py:1`     |
|    ~0% |  -8 B | 8.3% | 114 KiB |         105 | `<module>` | `./blib2to3/pygram.py:1` |

#### Callees

Callees with the largest change in contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `shift` (`./blib2to3/pgen2/parse.py:361`)

|  Change |  Delta |              % |          Size | Allocations | Callee    | Location                         |
| ------: | -----: | -------------: | ------------: | ----------: | --------- | -------------------------------- |
| +100.0% | +3 MiB | 100.0% → 85.7% | 3 MiB → 6 MiB |       3 → 6 | `convert` | `./blib2to3/pytree.py:486 → 475` |

##### `addtoken` (`./blib2to3/pgen2/parse.py:230`)

| Change |  Delta |             % |           Size | Allocations | Callee      | Location                              |
| -----: | -----: | ------------: | -------------: | ----------: | ----------- | ------------------------------------- |
| +11.1% | +1 MiB | 99.6% → 83.1% | 9 MiB → 10 MiB |     13 → 14 | `_addtoken` | `./blib2to3/pgen2/parse.py:290 → 278` |

##### `convert` (`./blib2to3/pytree.py:475`)

| Change |  Delta |             % |          Size | Allocations | Callee    | Location                       |
| -----: | -----: | ------------: | ------------: | ----------: | --------- | ------------------------------ |
| +66.7% | +2 MiB | 60.0% → 71.4% | 3 MiB → 5 MiB |       3 → 5 | `__new__` | `./blib2to3/pytree.py:81 → 70` |

##### `_code` (`/usr/lib/python3.11/re/_compiler.py:571`)

|    Change |  Delta |             % |             Size | Allocations | Callee     | Location                                 |
| --------: | -----: | ------------: | ---------------: | ----------: | ---------- | ---------------------------------------- |
| +42077.7% | +1 MiB | 25.6% → 99.3% | 2.43 KiB → 1 MiB |       2 → 3 | `_compile` | `/usr/lib/python3.11/re/_compiler.py:37` |

##### `_compile` (`/usr/lib/python3.11/re/_compiler.py:37`)

|    Change |  Delta |      % |             Size | Allocations | Callee     | Location                                 |
| --------: | -----: | -----: | ---------------: | ----------: | ---------- | ---------------------------------------- |
| +42077.7% | +1 MiB | 100.0% | 2.43 KiB → 1 MiB |       2 → 3 | `_compile` | `/usr/lib/python3.11/re/_compiler.py:37` |

##### `_addtoken` (`./blib2to3/pgen2/parse.py:278`)

|  Change |  Delta |             % |          Size | Allocations | Callee  | Location                              |
| ------: | -----: | ------------: | ------------: | ----------: | ------- | ------------------------------------- |
| +133.3% | +4 MiB | 33.3% → 70.0% | 3 MiB → 7 MiB |       3 → 7 | `shift` | `./blib2to3/pgen2/parse.py:373 → 361` |
|  -25.0% | -1 MiB | 44.5% → 30.0% | 4 MiB → 3 MiB |       8 → 7 | `pop`   | `./blib2to3/pgen2/parse.py:398 → 386` |
| removed | -1 MiB |  11.1% → 0.0% |   1 MiB → 0 B |       1 → 0 | `push`  | `./blib2to3/pgen2/parse.py:386`       |

##### `normalize_invisible_parens` (`./black/linegen.py:1344`)

| Change |  Delta |            % |        Size | Allocations | Callee                | Location               |
| -----: | -----: | -----------: | ----------: | ----------: | --------------------- | ---------------------- |
|    new | +1 MiB | 0.0% → 99.9% | 0 B → 1 MiB |       0 → 1 | `wrap_in_parentheses` | `./black/nodes.py:930` |

##### `bracket_split_build_line` (`./black/linegen.py:1123`)

| Change |  Delta |            % |        Size | Allocations | Callee           | Location               |
| -----: | -----: | -----------: | ----------: | ----------: | ---------------- | ---------------------- |
|    new | +1 MiB | 0.0% → 99.9% | 0 B → 1 MiB |       0 → 1 | `comments_after` | `./black/lines.py:418` |

##### `_maybe_split_omitting_optional_parens` (`./black/linegen.py:932`)

| Change |  Delta |            % |        Size | Allocations | Callee    | Location                                  |
| -----: | -----: | -----------: | ----------: | ----------: | --------- | ----------------------------------------- |
|    new | +1 MiB | 0.0% → 99.9% | 0 B → 1 MiB |       0 → 1 | `replace` | `/usr/lib/python3.11/dataclasses.py:1443` |

##### `changed` (`./blib2to3/pytree.py:160`)

| Change |  Delta |             % |          Size | Allocations | Callee    | Location                         |
| -----: | -----: | ------------: | ------------: | ----------: | --------- | -------------------------------- |
| +75.0% | +3 MiB | 57.1% → 87.5% | 4 MiB → 7 MiB |       4 → 7 | `changed` | `./blib2to3/pytree.py:171 → 160` |

##### `prefix` (`./blib2to3/pytree.py:469`)

| Change |  Delta |      % |          Size | Allocations | Callee    | Location                         |
| -----: | -----: | -----: | ------------: | ----------: | --------- | -------------------------------- |
| +14.3% | +1 MiB | 100.0% | 7 MiB → 8 MiB |       7 → 8 | `changed` | `./blib2to3/pytree.py:171 → 160` |

##### `prefix` (`./blib2to3/pytree.py:318`)

| Change |  Delta |             % |        Size | Allocations | Callee   | Location                   |
| -----: | -----: | ------------: | ----------: | ----------: | -------- | -------------------------- |
|    new | +1 MiB | 0.0% → 100.0% | 0 B → 1 MiB |       0 → 1 | `prefix` | `./blib2to3/pytree.py:469` |

##### `prev_sibling` (`./blib2to3/pytree.py:196`)

|  Change |  Delta |      % |               Size | Allocations | Callee                | Location                         |
| ------: | -----: | -----: | -----------------: | ----------: | --------------------- | -------------------------------- |
| +703.4% | +1 MiB | 100.0% | 146 KiB → 1.14 MiB |   195 → 196 | `update_sibling_maps` | `./blib2to3/pytree.py:369 → 358` |

##### `whitespace` (`./black/nodes.py:183`)

|   Change |  Delta |             % |                Size | Allocations | Callee           | Location                     |
| -------: | -----: | ------------: | ------------------: | ----------: | ---------------- | ---------------------------- |
| +2719.3% | +1 MiB | 67.6% → 98.3% | 37.7 KiB → 1.04 MiB |     66 → 67 | `preceding_leaf` | `./black/nodes.py:441 → 436` |

##### `preceding_leaf` (`./black/nodes.py:436`)

|   Change |  Delta |      % |                Size | Allocations | Callee         | Location                         |
| -------: | -----: | -----: | ------------------: | ----------: | -------------- | -------------------------------- |
| +2719.3% | +1 MiB | 100.0% | 37.7 KiB → 1.04 MiB |     66 → 67 | `prev_sibling` | `./blib2to3/pytree.py:207 → 196` |

##### `wrap_in_parentheses` (`./black/nodes.py:930`)

| Change |  Delta |             % |        Size | Allocations | Callee   | Location                   |
| -----: | -----: | ------------: | ----------: | ----------: | -------- | -------------------------- |
|    new | +1 MiB | 0.0% → 100.0% | 0 B → 1 MiB |       0 → 1 | `prefix` | `./blib2to3/pytree.py:318` |

##### `__new__` (`/usr/lib/python3.11/enum.py:488`)

| Change |      Delta |            % |                Size | Allocations | Callee        | Location                          |
| -----: | ---------: | -----------: | ------------------: | ----------: | ------------- | --------------------------------- |
| +66.0% | +1.484 KiB | 7.2% → 11.6% | 2.25 KiB → 3.73 KiB |       3 → 4 | `__setattr__` | `/usr/lib/python3.11/enum.py:831` |

##### `_run_code` (`<frozen runpy>:65`)

| Change |  Delta |      % |     Size | Allocations | Callee     | Location                |
| -----: | -----: | -----: | -------: | ----------: | ---------- | ----------------------- |
|    ~0% | +222 B | 100.0% | 74.3 MiB |      21,396 | `<module>` | `./black/__main__.py:1` |

##### `_run_module_code` (`<frozen runpy>:91`)

| Change |  Delta |      % |     Size | Allocations | Callee      | Location            |
| -----: | -----: | -----: | -------: | ----------: | ----------- | ------------------- |
|    ~0% | +222 B | 100.0% | 74.3 MiB |      21,396 | `_run_code` | `<frozen runpy>:65` |

##### `visit_simple_stmt` (`./black/linegen.py:295`)

|  Change |      Delta |              % |                Size |     Allocations | Callee          | Location                 |
| ------: | ---------: | -------------: | ------------------: | --------------: | --------------- | ------------------------ |
|  -10.8% | -2.999 MiB | 96.5% → 100.0% | 27.8 MiB → 24.8 MiB | 13,406 → 13,403 | `visit_default` | `./black/linegen.py:134` |
| removed |     -1 MiB |    3.5% → 0.0% |         1 MiB → 0 B |           1 → 0 | `line`          | `./black/linegen.py:109` |

##### `__next__` (`./blib2to3/pgen2/driver.py:80`)

|  Change |  Delta |            % |        Size | Allocations | Callee            | Location                           |
| ------: | -----: | -----------: | ----------: | ----------: | ----------------- | ---------------------------------- |
| removed | -3 MiB | 99.7% → 0.0% | 3 MiB → 0 B |       3 → 0 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:565` |

##### `mark` (`./black/brackets.py:70`)

|  Change |  Delta |            % |        Size | Allocations | Callee                      | Location                  |
| ------: | -----: | -----------: | ----------: | ----------: | --------------------------- | ------------------------- |
| removed | -3 MiB | 14.1% → 0.0% | 3 MiB → 0 B |       3 → 0 | `is_split_before_delimiter` | `./black/brackets.py:232` |

##### `__init__` (`<string>:2`)

|  Change |  Delta |             % |        Size | Allocations | Callee     | Location     |
| ------: | -----: | ------------: | ----------: | ----------: | ---------- | ------------ |
| removed | -2 MiB | 100.0% → 0.0% | 2 MiB → 0 B |       2 → 0 | `__init__` | `<string>:2` |

##### `line` (`./black/linegen.py:109`)

|  Change |  Delta |             % |        Size | Allocations | Callee     | Location     |
| ------: | -----: | ------------: | ----------: | ----------: | ---------- | ------------ |
| removed | -2 MiB | 100.0% → 0.0% | 2 MiB → 0 B |       2 → 0 | `__init__` | `<string>:2` |

##### `append` (`./black/lines.py:52`)

|   Change |  Delta |             % |                Size |     Allocations | Callee       | Location                     |
| -------: | -----: | ------------: | ------------------: | --------------: | ------------ | ---------------------------- |
|   -14.1% | -3 MiB | 95.2% → 89.8% | 21.2 MiB → 18.2 MiB | 20,793 → 20,790 | `mark`       | `./black/brackets.py:70`     |
| +1838.6% | +1 MiB |   0.2% → 5.2% | 55.7 KiB → 1.05 MiB |         89 → 90 | `whitespace` | `./black/nodes.py:194 → 183` |

##### `parse` (`/usr/lib/python3.11/re/_parser.py:970`)

| Change |  Delta |             % |                Size | Allocations | Callee       | Location                                |
| -----: | -----: | ------------: | ------------------: | ----------: | ------------ | --------------------------------------- |
| -98.7% | -1 MiB | 99.9% → 94.4% | 1.01 MiB → 13.6 KiB |       5 → 4 | `_parse_sub` | `/usr/lib/python3.11/re/_parser.py:447` |

##### `_parse_sub` (`/usr/lib/python3.11/re/_parser.py:447`)

| Change |  Delta |             % |                Size | Allocations | Callee   | Location                                |
| -----: | -----: | ------------: | ------------------: | ----------: | -------- | --------------------------------------- |
| -99.5% | -1 MiB | 99.2% → 41.3% | 1.01 MiB → 5.61 KiB |       4 → 3 | `_parse` | `/usr/lib/python3.11/re/_parser.py:507` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py:507`)

|  Change |  Delta |             % |            Size | Allocations | Callee       | Location                                |
| ------: | -----: | ------------: | --------------: | ----------: | ------------ | --------------------------------------- |
| removed | -1 MiB |  99.5% → 0.0% |     1 MiB → 0 B |       1 → 0 | `__init__`   | `/usr/lib/python3.11/re/_parser.py:109` |
|  -99.8% | -1 MiB | 99.6% → 33.9% | 1 MiB → 1.9 KiB |       2 → 1 | `_parse_sub` | `/usr/lib/python3.11/re/_parser.py:447` |

##### `pop` (`./blib2to3/pgen2/parse.py:386`)

| Change |  Delta |             % |          Size | Allocations | Callee    | Location                         |
| -----: | -----: | ------------: | ------------: | ----------: | --------- | -------------------------------- |
| -49.9% | -1 MiB | 50.0% → 33.4% | 2 MiB → 1 MiB |       6 → 5 | `convert` | `./blib2to3/pytree.py:486 → 475` |

##### `visit_funcdef` (`./black/linegen.py:254`)

| Change |  Delta |      % |                Size |     Allocations | Callee  | Location                     |
| -----: | -----: | -----: | ------------------: | --------------: | ------- | ---------------------------- |
|  -2.8% | -1 MiB | 100.0% | 35.8 MiB → 34.8 MiB | 20,273 → 20,272 | `visit` | `./black/nodes.py:163 → 152` |

##### `_get_module_details` (`<frozen runpy>:105`)

| Change |      Delta |     % |                Size |   Allocations | Callee                | Location                             |
| -----: | ---------: | ----: | ------------------: | ------------: | --------------------- | ------------------------------------ |
|    ~0% | -1.918 KiB | 99.9% | 4.29 MiB → 4.28 MiB | 1,275 → 1,274 | `_find_and_load`      | `<frozen importlib._bootstrap>:1167` |
|    ~0% | -1.918 KiB | 99.9% | 4.29 MiB → 4.28 MiB | 1,275 → 1,274 | `_get_module_details` | `<frozen runpy>:105`                 |

##### `_find_and_load` (`<frozen importlib._bootstrap>:1167`)

| Change |      Delta |      % |     Size |   Allocations | Callee                    | Location                             |
| -----: | ---------: | -----: | -------: | ------------: | ------------------------- | ------------------------------------ |
|    ~0% | -1.918 KiB | 100.0% | 4.28 MiB | 1,273 → 1,272 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>:1122` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>:1122`)

| Change |      Delta |      % |     Size |   Allocations | Callee           | Location                            |
| -----: | ---------: | -----: | -------: | ------------: | ---------------- | ----------------------------------- |
|    ~0% | -1.918 KiB | 100.0% | 4.28 MiB | 1,272 → 1,271 | `_load_unlocked` | `<frozen importlib._bootstrap>:666` |

##### `<module>` (`./black/linegen.py:1`)

| Change |      Delta |             % |              Size | Allocations | Callee           | Location                             |
| -----: | ---------: | ------------: | ----------------: | ----------: | ---------------- | ------------------------------------ |
|  -1.4% | -1.703 KiB | 93.2% → 93.1% | 124 KiB → 122 KiB |         130 | `_find_and_load` | `<frozen importlib._bootstrap>:1167` |

##### `<module>` (`./black/__init__.py:1`)

| Change |     Delta |     % |     Size | Allocations | Callee           | Location                             |
| -----: | --------: | ----: | -------: | ----------: | ---------------- | ------------------------------------ |
|    ~0% | -1.46 KiB | 98.7% | 4.19 MiB |       1,195 | `_find_and_load` | `<frozen importlib._bootstrap>:1167` |

##### `_rhs` (`./black/linegen.py:650`)

| Change |          Delta |             % |                Size | Allocations | Callee             | Location                 |
| -----: | -------------: | ------------: | ------------------: | ----------: | ------------------ | ------------------------ |
| +99.4% | +1,023.732 KiB | 50.1% → 99.9% | 1.01 MiB → 2.01 MiB |       6 → 7 | `right_hand_split` | `./black/linegen.py:809` |

##### `run_transformer` (`./black/linegen.py:1771`)

| Change |  Delta |     % |     Size | Allocations | Callee | Location                 |
| -----: | -----: | ----: | -------: | ----------: | ------ | ------------------------ |
|    ~0% | -274 B | 99.9% | 2.01 MiB |           8 | `_rhs` | `./black/linegen.py:650` |

##### `_first_right_hand_split` (`./black/linegen.py:829`)

|     Change |  Delta |            % |          Size | Allocations | Callee                     | Location                         |
| ---------: | -----: | -----------: | ------------: | ----------: | -------------------------- | -------------------------------- |
| +169672.5% | +1 MiB | 0.1% → 99.9% | 618 B → 1 MiB |       1 → 2 | `bracket_split_build_line` | `./black/linegen.py:1082 → 1123` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>:666`)

| Change |      Delta |      % |     Size |   Allocations | Callee        | Location                                     |
| -----: | ---------: | -----: | -------: | ------------: | ------------- | -------------------------------------------- |
|    ~0% | -1.918 KiB | 100.0% | 4.28 MiB | 1,270 → 1,269 | `exec_module` | `<frozen importlib._bootstrap_external>:934` |

##### `exec_module` (`<frozen importlib._bootstrap_external>:934`)

| Change |     Delta |     % |     Size | Allocations | Callee                      | Location                                      |
| -----: | --------: | ----: | -------: | ----------: | --------------------------- | --------------------------------------------- |
|    ~0% | -1.46 KiB | 99.3% | 4.25 MiB |       1,240 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233`           |
|    ~0% |    -213 B | 59.3% | 2.54 MiB |   604 → 603 | `get_code`                  | `<frozen importlib._bootstrap_external>:1007` |

##### `run_module` (`<frozen runpy>:201`)

| Change |      Delta |     % |     Size |   Allocations | Callee                | Location             |
| -----: | ---------: | ----: | -------: | ------------: | --------------------- | -------------------- |
|    ~0% | -1.918 KiB |  5.5% | 4.29 MiB | 1,282 → 1,281 | `_get_module_details` | `<frozen runpy>:105` |
|    ~0% |     +222 B | 94.5% | 74.3 MiB |        21,396 | `_run_module_code`    | `<frozen runpy>:91`  |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`)

| Change |      Delta |           % |                Size | Allocations | Callee     | Location                |
| -----: | ---------: | ----------: | ------------------: | ----------: | ---------- | ----------------------- |
|  -1.3% | -1.703 KiB | 3.1% → 3.0% |   133 KiB → 131 KiB |         138 | `<module>` | `./black/linegen.py:1`  |
|  -5.3% | -1.703 KiB |        0.7% |   32 KiB → 30.3 KiB |          32 | `<module>` | `./black/trans.py:1`    |
|    ~0% |  -1.46 KiB |      100.0% |            4.25 MiB |       1,240 | `<module>` | `./black/__init__.py:1` |
|  +2.2% |     +837 B | 0.8% → 0.9% | 36.9 KiB → 37.8 KiB |          41 | `<module>` | `./black/cache.py:1`    |
|  +0.1% |     +794 B |       29.4% |            1.25 MiB |   219 → 220 | `<module>` | `./black/files.py:1`    |

##### `get_code` (`<frozen importlib._bootstrap_external>:1007`)

| Change |  Delta |      % |     Size | Allocations | Callee              | Location                                     |
| -----: | -----: | -----: | -------: | ----------: | ------------------- | -------------------------------------------- |
|    ~0% | -213 B | 100.0% | 2.54 MiB |   604 → 603 | `_compile_bytecode` | `<frozen importlib._bootstrap_external>:727` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>:1209`)

| Change | Delta |      % |     Size | Allocations | Callee                      | Location                            |
| -----: | ----: | -----: | -------: | ----------: | --------------------------- | ----------------------------------- |
|    ~0% |  -8 B | 100.0% | 1.34 MiB |         319 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in bytes held at peak memory in their leaf frame.

Common call stack: `run_module` (`<frozen runpy>:201`) ← `_run_tracker` (`/venv13/lib/python3.11/site-packages/memray/commands/run.py:40`)

|     Change |  Delta |            % |                Size | Allocations | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ---------: | -----: | -----------: | ------------------: | ----------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
|    +150.0% | +3 MiB |  2.5% → 6.4% |       2 MiB → 5 MiB |       2 → 5 | `__new__` (`./blib2to3/pytree.py:70`) ← `convert` (475) ← `shift` (`./blib2to3/pgen2/parse.py:361`) ← `_addtoken` (278) ← `addtoken` (230) ← `parse_tokens` (`./blib2to3/pgen2/driver.py:114`) ← `parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|   +8373.9% | +3 MiB | <0.1% → 3.9% | 36.7 KiB → 3.04 MiB |     41 → 44 | `_stringify_ast` (`./black/parsing.py:182`) ← `_stringify_ast_with_new_parent` (174) ← `_stringify_ast` (182) ← `_stringify_ast_with_new_parent` (174) ← `_stringify_ast` (182) ← `_stringify_ast_with_new_parent` (174) ← `_stringify_ast` (182) ← `_stringify_ast_with_new_parent` (174) ← `_stringify_ast` (182) ← `assert_equivalent` (`./black/__init__.py:1510`) ← `check_stability_and_equivalence` (1042) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| +174762.7% | +2 MiB | <0.1% → 2.5% |    1.17 KiB → 2 MiB |       2 → 4 | `addtoken` (`./blib2to3/pgen2/parse.py:230`) ← `parse_tokens` (`./blib2to3/pgen2/driver.py:114`) ← `parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| +171897.7% | +1 MiB | <0.1% → 1.3% |       610 B → 1 MiB |       1 → 2 | `visit_STRING` (`./black/linegen.py:413`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|     +91.7% | +1 MiB |  1.4% → 2.7% | 1.09 MiB → 2.09 MiB |   125 → 126 | `mark` (`./black/brackets.py:70`) ← `append` (`./black/lines.py:52`) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|    +100.0% | +1 MiB |  1.3% → 2.5% |       1 MiB → 2 MiB |       1 → 2 | `changed` (`./blib2to3/pytree.py:160`) ← `changed` (160) ← `prefix` (469) ← `normalize_trailing_prefix` (`./black/comments.py:127`) ← `generate_comments` (52) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  +19504.8% | +1 MiB | <0.1% → 1.3% | 5.25 KiB → 1.01 MiB |       7 → 8 | `mark` (`./black/brackets.py:70`) ← `append` (`./black/lines.py:52`) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|        new | +1 MiB |  0.0% → 1.3% |         0 B → 1 MiB |       0 → 1 | `_compile` (`/usr/lib/python3.11/re/_compiler.py:37`) ← `_compile` (37) ← `_code` (571) ← `compile` (738) ← `_compile` (`/usr/lib/python3.11/re/__init__.py:272`) ← `compile` (225) ← `<module>` (`./black/strings.py:1`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`) ← `exec_module` (`<frozen importlib._bootstrap_external>:934`) ← `_load_unlocked` (`<frozen importlib._bootstrap>:666`) ← `_find_and_load_unlocked` (1122) ← `_find_and_load` (1167) ← `<module>` (`./black/nodes.py:1`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`) ← `exec_module` (`<frozen importlib._bootstrap_external>:934`) ← `_load_unlocked` (`<frozen importlib._bootstrap>:666`) ← `_find_and_load_unlocked` (1122) ← `_find_and_load` (1167) ← `<module>` (`./black/comments.py:1`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`) ← `exec_module` (`<frozen importlib._bootstrap_external>:934`) ← `_load_unlocked` (`<frozen importlib._bootstrap>:666`) ← `_find_and_load_unlocked` (1122) ← `_find_and_load` (1167) ← `<module>` (`./black/__init__.py:1`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`) ← `exec_module` (`<frozen importlib._bootstrap_external>:934`) ← `_load_unlocked` (`<frozen importlib._bootstrap>:666`) ← `_find_and_load_unlocked` (1122) ← `_find_and_load` (1167) ← `_get_module_details` (`<frozen runpy>:105`) ← `_get_module_details` (105)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|        new | +1 MiB |  0.0% → 1.3% |         0 B → 1 MiB |       0 → 1 | `shift` (`./blib2to3/pgen2/parse.py:361`) ← `_addtoken` (278) ← `addtoken` (230) ← `parse_tokens` (`./blib2to3/pgen2/driver.py:114`) ← `parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|        new | +1 MiB |  0.0% → 1.3% |         0 B → 1 MiB |       0 → 1 | `comments_after` (`./black/lines.py:418`) ← `bracket_split_build_line` (`./black/linegen.py:1123`) ← `_first_right_hand_split` (829) ← `right_hand_split` (809) ← `_rhs` (650) ← `run_transformer` (1771) ← `transform_line` (601) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|        new | +1 MiB |  0.0% → 1.3% |         0 B → 1 MiB |       0 → 1 | `update_sibling_maps` (`./blib2to3/pytree.py:358`) ← `prev_sibling` (196) ← `preceding_leaf` (`./black/nodes.py:436`) ← `whitespace` (183) ← `append` (`./black/lines.py:52`) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                |
|        new | +1 MiB |  0.0% → 1.3% |         0 B → 1 MiB |       0 → 1 | `changed` (`./blib2to3/pytree.py:160`) ← `changed` (160) ← `prefix` (469) ← `normalize_trailing_prefix` (`./black/comments.py:127`) ← `generate_comments` (52) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91) |
|        new | +1 MiB |  0.0% → 1.3% |         0 B → 1 MiB |       0 → 1 | `changed` (`./blib2to3/pytree.py:160`) ← `changed` (160) ← `prefix` (469) ← `normalize_trailing_prefix` (`./black/comments.py:127`) ← `generate_comments` (52) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                    |
|        new | +1 MiB |  0.0% → 1.3% |         0 B → 1 MiB |       0 → 1 | `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|        new | +1 MiB |  0.0% → 1.3% |         0 B → 1 MiB |       0 → 1 | `generate_comments` (`./black/comments.py:52`) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                  |
|        new | +1 MiB |  0.0% → 1.3% |         0 B → 1 MiB |       0 → 1 | `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|        new | +1 MiB |  0.0% → 1.3% |         0 B → 1 MiB |       0 → 1 | `changed` (`./blib2to3/pytree.py:160`) ← `changed` (160) ← `prefix` (469) ← `normalize_trailing_prefix` (`./black/comments.py:127`) ← `generate_comments` (52) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|        new | +1 MiB |  0.0% → 1.3% |         0 B → 1 MiB |       0 → 1 | `generate_comments` (`./black/comments.py:52`) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|        new | +1 MiB |  0.0% → 1.3% |         0 B → 1 MiB |       0 → 1 | `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|        new | +1 MiB |  0.0% → 1.3% |         0 B → 1 MiB |       0 → 1 | `generate_comments` (`./black/comments.py:52`) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |

### Improvements

Call stacks with the largest decrease in bytes held at peak memory in their leaf frame.

Common call stack: `run_module` (`<frozen runpy>:201`) ← `_run_tracker` (`/venv13/lib/python3.11/site-packages/memray/commands/run.py:40`)

|  Change |  Delta |            % |               Size | Allocations | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------: | -----: | -----------: | -----------------: | ----------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed | -3 MiB |  3.8% → 0.0% |        3 MiB → 0 B |       3 → 0 | `generate_tokens` (`./blib2to3/pgen2/tokenize.py:565`) ← `__next__` (`./blib2to3/pgen2/driver.py:80`) ← `parse_tokens` (114) ← `parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| removed | -2 MiB |  2.5% → 0.0% |        2 MiB → 0 B |       2 → 0 | `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| removed | -2 MiB |  2.5% → 0.0% |        2 MiB → 0 B |       2 → 0 | `is_split_before_delimiter` (`./black/brackets.py:232`) ← `mark` (70) ← `append` (`./black/lines.py:63`) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| removed | -2 MiB |  2.5% → 0.0% |        2 MiB → 0 B |       2 → 0 | `_stringify_ast` (`./black/parsing.py:174`) ← `_stringify_ast_with_new_parent` (166) ← `_stringify_ast` (174) ← `_stringify_ast_with_new_parent` (166) ← `_stringify_ast` (174) ← `_stringify_ast_with_new_parent` (166) ← `_stringify_ast` (174) ← `_stringify_ast_with_new_parent` (166) ← `_stringify_ast` (174) ← `_stringify_ast_with_new_parent` (166) ← `_stringify_ast` (174) ← `_stringify_ast_with_new_parent` (166) ← `_stringify_ast` (174) ← `assert_equivalent` (`./black/__init__.py:1524`) ← `check_stability_and_equivalence` (1037) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  -66.7% | -2 MiB |  3.8% → 1.3% |      3 MiB → 1 MiB |       3 → 1 | `_stringify_ast` (`./black/parsing.py:182`) ← `_stringify_ast_with_new_parent` (174) ← `_stringify_ast` (182) ← `_stringify_ast_with_new_parent` (174) ← `_stringify_ast` (182) ← `_stringify_ast_with_new_parent` (174) ← `_stringify_ast` (182) ← `_stringify_ast_with_new_parent` (174) ← `_stringify_ast` (182) ← `_stringify_ast_with_new_parent` (174) ← `_stringify_ast` (182) ← `assert_equivalent` (`./black/__init__.py:1510`) ← `check_stability_and_equivalence` (1042) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  -99.9% | -1 MiB | 1.3% → <0.1% |      1 MiB → 784 B |       2 → 1 | `_first_right_hand_split` (`./black/linegen.py:829`) ← `right_hand_split` (809) ← `_rhs` (650) ← `run_transformer` (1771) ← `transform_line` (601) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| removed | -1 MiB |  1.3% → 0.0% |        1 MiB → 0 B |       1 → 0 | `__init__` (`/usr/lib/python3.11/re/_parser.py:109`) ← `_parse` (507) ← `_parse_sub` (447) ← `_parse` (507) ← `_parse_sub` (447) ← `_parse` (507) ← `_parse_sub` (447) ← `_parse` (507) ← `_parse_sub` (447) ← `parse` (970) ← `compile` (`/usr/lib/python3.11/re/_compiler.py:738`) ← `_compile` (`/usr/lib/python3.11/re/__init__.py:272`) ← `compile` (225) ← `<module>` (`./black/strings.py:1`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`) ← `exec_module` (`<frozen importlib._bootstrap_external>:934`) ← `_load_unlocked` (`<frozen importlib._bootstrap>:666`) ← `_find_and_load_unlocked` (1122) ← `_find_and_load` (1167) ← `<module>` (`./black/nodes.py:1`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`) ← `exec_module` (`<frozen importlib._bootstrap_external>:934`) ← `_load_unlocked` (`<frozen importlib._bootstrap>:666`) ← `_find_and_load_unlocked` (1122) ← `_find_and_load` (1167) ← `<module>` (`./black/comments.py:1`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`) ← `exec_module` (`<frozen importlib._bootstrap_external>:934`) ← `_load_unlocked` (`<frozen importlib._bootstrap>:666`) ← `_find_and_load_unlocked` (1122) ← `_find_and_load` (1167) ← `<module>` (`./black/__init__.py:1`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`) ← `exec_module` (`<frozen importlib._bootstrap_external>:934`) ← `_load_unlocked` (`<frozen importlib._bootstrap>:666`) ← `_find_and_load_unlocked` (1122) ← `_find_and_load` (1167) ← `_get_module_details` (`<frozen runpy>:105`) ← `_get_module_details` (105)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| removed | -1 MiB |  1.3% → 0.0% |        1 MiB → 0 B |       1 → 0 | `__new__` (`./blib2to3/pytree.py:81`) ← `convert` (486) ← `pop` (`./blib2to3/pgen2/parse.py:398`) ← `_addtoken` (290) ← `addtoken` (242) ← `parse_tokens` (`./blib2to3/pgen2/driver.py:114`) ← `parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| removed | -1 MiB |  1.3% → 0.0% |        1 MiB → 0 B |       1 → 0 | `_addtoken` (`./blib2to3/pgen2/parse.py:290`) ← `addtoken` (242) ← `parse_tokens` (`./blib2to3/pgen2/driver.py:114`) ← `parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| removed | -1 MiB |  1.3% → 0.0% |        1 MiB → 0 B |       1 → 0 | `push` (`./blib2to3/pgen2/parse.py:386`) ← `_addtoken` (290) ← `addtoken` (242) ← `parse_tokens` (`./blib2to3/pgen2/driver.py:114`) ← `parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  -99.9% | -1 MiB | 1.3% → <0.1% |   1 MiB → 1.09 KiB |       2 → 1 | `_rhs` (`./black/linegen.py:650`) ← `run_transformer` (1771) ← `transform_line` (601) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| removed | -1 MiB |  1.3% → 0.0% |        1 MiB → 0 B |       1 → 0 | `__str__` (`./black/lines.py:490`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  -96.6% | -1 MiB | 1.3% → <0.1% |  1.04 MiB → 36 KiB |     49 → 48 | `mark` (`./black/brackets.py:70`) ← `append` (`./black/lines.py:52`) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| removed | -1 MiB |  1.3% → 0.0% |        1 MiB → 0 B |       1 → 0 | `__init__` (`<string>:2`) ← `__init__` (2) ← `line` (`./black/linegen.py:109`) ← `visit_stmt` (199) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| removed | -1 MiB |  1.3% → 0.0% |        1 MiB → 0 B |       1 → 0 | `changed` (`./blib2to3/pytree.py:171`) ← `changed` (171) ← `prefix` (480) ← `normalize_trailing_prefix` (`./black/comments.py:127`) ← `generate_comments` (52) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91) |
| removed | -1 MiB |  1.3% → 0.0% |        1 MiB → 0 B |       1 → 0 | `changed` (`./blib2to3/pytree.py:171`) ← `changed` (171) ← `prefix` (480) ← `normalize_trailing_prefix` (`./black/comments.py:127`) ← `generate_comments` (52) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                              |
| removed | -1 MiB |  1.3% → 0.0% |        1 MiB → 0 B |       1 → 0 | `changed` (`./blib2to3/pytree.py:171`) ← `prefix` (480) ← `normalize_trailing_prefix` (`./black/comments.py:127`) ← `generate_comments` (52) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                        |
| removed | -1 MiB |  1.3% → 0.0% |        1 MiB → 0 B |       1 → 0 | `pre_order` (`./blib2to3/pytree.py:314`) ← `is_complex_subscript` (`./black/lines.py:441`) ← `append` (63) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                    |
|  -64.1% | -1 MiB |  2.0% → 0.7% | 1.56 MiB → 575 KiB |   767 → 766 | `mark` (`./black/brackets.py:70`) ← `append` (`./black/lines.py:52`) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| removed | -1 MiB |  1.3% → 0.0% |        1 MiB → 0 B |       1 → 0 | `is_split_before_delimiter` (`./black/brackets.py:232`) ← `mark` (70) ← `append` (`./black/lines.py:63`) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |

# Leaked memory profile diff

Leaked 59.9 MiB (-1.702 KiB, ~0%) over 22,485 → 22,484 allocations (2.73 KiB per allocation) in a 4.17s → 4.54s recording.

| Category         | Change |      Delta |     % |     Size | Allocations |
| ---------------- | -----: | ---------: | ----: | -------: | ----------: |
| Ours             |    ~0% | -2.396 KiB | 88.2% | 52.9 MiB |      21,383 |
| Standard library |    ~0% |     +539 B | 11.4% | 6.82 MiB |   872 → 871 |
| Third-party      |  +0.1% |     +172 B |  0.4% |  237 KiB |         230 |

Paths starting with `./` or `../` are relative to `/src/black/src/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
└── 59.9 MiB (100.0%) _run_tracker at /venv13/lib/python3.11/site-packages/memray/commands/run.py:40
    └── 59.9 MiB (100.0%) run_module at <frozen runpy>:201
        ├── … 55.6 MiB (92.8%) format_file_contents at ./black/__init__.py:1054 → 1059
        │   ├── 36.1 MiB (60.2%) format_str at 1189 → 1168
        │   │   └── 36.1 MiB (60.2%) _format_str_once at 1236 → 1215
        │   │       ├── 21 MiB (35.1%, self <0.1% → 1.7%) visit at ./black/nodes.py:163 → 152
        │   │       │   ├── … 18 MiB → 17 MiB (30.0% → 28.4%, self 3.3%, self 5.0% globally) visit_default at ./black/linegen.py:134
        │   │       │   │   ├── 9 MiB → 10 MiB (15.0% → 16.7%) generate_comments at ./black/comments.py:52 …
        │   │       │   │   └── 7 MiB → 5 MiB (11.7% → 8.4%) append at ./black/lines.py:63 → 52
        │   │       │   │       ├── 6 MiB → 3 MiB (10.0% → 5.0%, self 5.0%) mark at ./black/brackets.py:70
        │   │       │   │       │   └── 3 MiB → 0 B (5.0% → 0.0%) is_split_before_delimiter at 232
        │   │       │   │       └── 1 MiB → 2 MiB (1.7% → 3.3%) 2 more callees, led by (1.7%) is_complex_subscript at 441 → 430
        │   │       │   ├── … 1 MiB (1.7%) visit_stmt at ./black/linegen.py:199
        │   │       │   │   ├── … 0 B → 1 MiB (0.0% → 1.7%, self 11.7% → 13.4% globally) changed at ./blib2to3/pytree.py:171 → 160
        │   │       │   │   └── 1 MiB → 0 B (1.7% → 0.0%) line at 109
        │   │       │   │       └── 1 MiB → 0 B (1.7% → 0.0%, self 3.3% → 0.0% globally) __init__ at <string>:2
        │   │       │   └── 2.01 MiB (3.4%) 5 more callees, led by (1.7%) visit_power at ./black/linegen.py:341
        │   │       ├── … 12 MiB (20.1%) parse_tokens at ./blib2to3/pgen2/driver.py:114
        │   │       │   ├── 9 MiB → 12 MiB (15.0% → 20.0%, self <0.1% → 3.3%) addtoken at ./blib2to3/pgen2/parse.py:242 → 230
        │   │       │   │   └── 9 MiB → 10 MiB (15.0% → 16.7%, self 1.7% → 0.0%) _addtoken at 290 → 278
        │   │       │   │       ├── 3 MiB → 7 MiB (5.0% → 11.7%, self 0.0% → 1.7%) shift at 373 → 361
        │   │       │   │       │   └── 3 MiB → 6 MiB (5.0% → 10.0%) convert at ./blib2to3/pytree.py:486 → 475
        │   │       │   │       │       ├── 2 MiB → 5 MiB (3.3% → 8.3%, self 5.0% → 8.3% globally) __new__ at 81 → 70
        │   │       │   │       │       └── 1 MiB (1.7%) __init__ at 400 → 389
        │   │       │   │       └── 5 MiB → 3 MiB (8.3% → 5.0%) 2 more callees, led by (6.7% → 5.0%) pop at 398 → 386
        │   │       │   └── 3.01 MiB → 8.27 KiB (5.0% → <0.1%) __next__ at 80
        │   │       │       └── 3 MiB → 0 B (5.0% → 0.0%) generate_tokens at ./blib2to3/pgen2/tokenize.py:565
        │   │       └── 3.04 MiB (5.1%) 6 more callees, led by (3.4% → 5.0%) transform_line at ./black/linegen.py:601
        │   └── 19.5 MiB (32.6%) check_stability_and_equivalence at 1037 → 1042
        │       ├── … 15.4 MiB (25.7%) visit at ./black/nodes.py:163 → 152
        │       │   ├── … 14.2 MiB (23.7%, self 30.4% globally) mark at ./black/brackets.py:70
        │       │   └── 1.15 MiB (1.9%) 2 more callees, led by (1.1%) visit_STRING at ./black/linegen.py:413
        │       └── 4.01 MiB (6.7%) assert_equivalent at 1524 → 1510 …
        └── … 4.24 MiB (7.1%) exec_module at <frozen importlib._bootstrap_external>:934
            ├── 2.54 MiB (4.2%) get_code at 1007 …
            └── 1.7 MiB (2.8%) _call_with_frames_removed at <frozen importlib._bootstrap>:233
                ├── … 1 MiB (1.7%) compile at /usr/lib/python3.11/re/_compiler.py:738
                │   ├── 694 B → 1 MiB (<0.1% → 1.7%) _code at 571 …
                │   └── … 1 MiB → 0 B (1.7% → 0.0%) __init__ at /usr/lib/python3.11/re/_parser.py:109
                └── 710 KiB → 709 KiB (1.2%) 69 more callees, led by (0.2%) <module> at ./black/nodes.py:1
```

## Hottest functions

### Self size

#### Regressions

Functions with the largest increase in bytes never freed within the function body, excluding callees. Categories account for at least 1.0% of self size on the base or the current side.

|     Change |      Delta |             % |                Size | Allocations | Function                               | Location                                                      |
| ---------: | ---------: | ------------: | ------------------: | ----------: | -------------------------------------- | ------------------------------------------------------------- |
| +174762.7% |     +2 MiB |  <0.1% → 3.3% |    1.17 KiB → 2 MiB |       2 → 4 | `addtoken`                             | `./blib2to3/pgen2/parse.py:242 → 230`                         |
|     +66.7% |     +2 MiB |   5.0% → 8.3% |       3 MiB → 5 MiB |       3 → 5 | `__new__`                              | `./blib2to3/pytree.py:81 → 70`                                |
|  +42077.7% |     +1 MiB |  <0.1% → 1.7% |    2.43 KiB → 1 MiB |       2 → 3 | `_compile`                             | `/usr/lib/python3.11/re/_compiler.py:37`                      |
|        new |     +1 MiB |   0.0% → 1.7% |         0 B → 1 MiB |       0 → 1 | `shift`                                | `./blib2to3/pgen2/parse.py:373 → 361`                         |
|  +30552.9% |     +1 MiB |  <0.1% → 1.7% |    3.35 KiB → 1 MiB |       4 → 5 | `visit`                                | `./black/nodes.py:163 → 152`                                  |
|  +45432.2% |     +1 MiB |  <0.1% → 1.7% |    2.25 KiB → 1 MiB |       3 → 4 | `visit_STRING`                         | `./black/linegen.py:413`                                      |
|     +14.3% |     +1 MiB | 11.7% → 13.4% |       7 MiB → 8 MiB |       7 → 8 | `changed`                              | `./blib2to3/pytree.py:171 → 160`                              |
|     +50.0% |     +1 MiB |   3.3% → 5.0% |       2 MiB → 3 MiB |       2 → 3 | `generate_comments`                    | `./black/comments.py:52`                                      |
|        new |     +1 MiB |   0.0% → 1.7% |         0 B → 1 MiB |       0 → 1 | `is_complex_subscript`                 | `./black/lines.py:441 → 430`                                  |
|    +100.0% |     +1 MiB |   1.7% → 3.3% |       1 MiB → 2 MiB |       1 → 2 | `_stringify_ast`                       | `./black/parsing.py:174 → 182`                                |
|    +703.4% |     +1 MiB |   0.2% → 1.9% |  146 KiB → 1.14 MiB |   195 → 196 | `update_sibling_maps`                  | `./blib2to3/pytree.py:369 → 358`                              |
|        new |     +1 MiB |   0.0% → 1.7% |         0 B → 1 MiB |       0 → 1 | `comments_after`                       | `./black/lines.py:418`                                        |
|        new |     +1 MiB |   0.0% → 1.7% |         0 B → 1 MiB |       0 → 1 | `contains_uncollapsable_type_comments` | `./black/lines.py:265`                                        |
|        new |     +1 MiB |   0.0% → 1.7% |         0 B → 1 MiB |       0 → 1 | `replace`                              | `/usr/lib/python3.11/dataclasses.py:1443`                     |
|     +22.0% | +1.484 KiB |         <0.1% | 6.73 KiB → 8.22 KiB |       8 → 9 | `__setattr__`                          | `/usr/lib/python3.11/enum.py:831`                             |
|      +5.5% |     +172 B |         <0.1% | 3.04 KiB → 3.21 KiB |           2 | `new_func`                             | `/venv13/lib/python3.11/site-packages/click/decorators.py:33` |
|      +3.3% |     +104 B |         <0.1% |  3.1 KiB → 3.21 KiB |           4 | `_format_str_once`                     | `./black/__init__.py:1236 → 1215`                             |
|      +1.5% |      +96 B |         <0.1% | 6.24 KiB → 6.33 KiB |           4 | `append`                               | `./black/lines.py:63 → 52`                                    |
|      +5.5% |      +64 B |         <0.1% | 1.13 KiB → 1.19 KiB |           1 | `get_cache_file`                       | `./black/cache.py:50`                                         |
|     +10.1% |      +60 B |         <0.1% |       594 B → 654 B |           1 | `check_stability_and_equivalence`      | `./black/__init__.py:1037 → 1042`                             |

##### Ours

|     Change |  Delta |             % |                Size | Allocations | Function                               | Location                              |
| ---------: | -----: | ------------: | ------------------: | ----------: | -------------------------------------- | ------------------------------------- |
| +174762.7% | +2 MiB |  <0.1% → 3.3% |    1.17 KiB → 2 MiB |       2 → 4 | `addtoken`                             | `./blib2to3/pgen2/parse.py:242 → 230` |
|     +66.7% | +2 MiB |   5.0% → 8.3% |       3 MiB → 5 MiB |       3 → 5 | `__new__`                              | `./blib2to3/pytree.py:81 → 70`        |
|        new | +1 MiB |   0.0% → 1.7% |         0 B → 1 MiB |       0 → 1 | `shift`                                | `./blib2to3/pgen2/parse.py:373 → 361` |
|  +30552.9% | +1 MiB |  <0.1% → 1.7% |    3.35 KiB → 1 MiB |       4 → 5 | `visit`                                | `./black/nodes.py:163 → 152`          |
|  +45432.2% | +1 MiB |  <0.1% → 1.7% |    2.25 KiB → 1 MiB |       3 → 4 | `visit_STRING`                         | `./black/linegen.py:413`              |
|     +14.3% | +1 MiB | 11.7% → 13.4% |       7 MiB → 8 MiB |       7 → 8 | `changed`                              | `./blib2to3/pytree.py:171 → 160`      |
|     +50.0% | +1 MiB |   3.3% → 5.0% |       2 MiB → 3 MiB |       2 → 3 | `generate_comments`                    | `./black/comments.py:52`              |
|        new | +1 MiB |   0.0% → 1.7% |         0 B → 1 MiB |       0 → 1 | `is_complex_subscript`                 | `./black/lines.py:441 → 430`          |
|    +100.0% | +1 MiB |   1.7% → 3.3% |       1 MiB → 2 MiB |       1 → 2 | `_stringify_ast`                       | `./black/parsing.py:174 → 182`        |
|    +703.4% | +1 MiB |   0.2% → 1.9% |  146 KiB → 1.14 MiB |   195 → 196 | `update_sibling_maps`                  | `./blib2to3/pytree.py:369 → 358`      |
|        new | +1 MiB |   0.0% → 1.7% |         0 B → 1 MiB |       0 → 1 | `comments_after`                       | `./black/lines.py:418`                |
|        new | +1 MiB |   0.0% → 1.7% |         0 B → 1 MiB |       0 → 1 | `contains_uncollapsable_type_comments` | `./black/lines.py:265`                |
|      +3.3% | +104 B |         <0.1% |  3.1 KiB → 3.21 KiB |           4 | `_format_str_once`                     | `./black/__init__.py:1236 → 1215`     |
|      +1.5% |  +96 B |         <0.1% | 6.24 KiB → 6.33 KiB |           4 | `append`                               | `./black/lines.py:63 → 52`            |
|      +5.5% |  +64 B |         <0.1% | 1.13 KiB → 1.19 KiB |           1 | `get_cache_file`                       | `./black/cache.py:50`                 |
|     +10.1% |  +60 B |         <0.1% |       594 B → 654 B |           1 | `check_stability_and_equivalence`      | `./black/__init__.py:1037 → 1042`     |

##### Standard library

|    Change |      Delta |            % |                Size | Allocations | Function      | Location                                  |
| --------: | ---------: | -----------: | ------------------: | ----------: | ------------- | ----------------------------------------- |
| +42077.7% |     +1 MiB | <0.1% → 1.7% |    2.43 KiB → 1 MiB |       2 → 3 | `_compile`    | `/usr/lib/python3.11/re/_compiler.py:37`  |
|       new |     +1 MiB |  0.0% → 1.7% |         0 B → 1 MiB |       0 → 1 | `replace`     | `/usr/lib/python3.11/dataclasses.py:1443` |
|    +22.0% | +1.484 KiB |        <0.1% | 6.73 KiB → 8.22 KiB |       8 → 9 | `__setattr__` | `/usr/lib/python3.11/enum.py:831`         |

#### Improvements

Functions with the largest decrease in bytes never freed within the function body, excluding callees. Categories account for at least 1.0% of self size on the base or the current side.

|  Change |      Delta |            % |                Size | Allocations | Function                    | Location                                     |
| ------: | ---------: | -----------: | ------------------: | ----------: | --------------------------- | -------------------------------------------- |
| removed |     -3 MiB |  5.0% → 0.0% |         3 MiB → 0 B |       3 → 0 | `generate_tokens`           | `./blib2to3/pgen2/tokenize.py:565`           |
| removed |     -3 MiB |  5.0% → 0.0% |         3 MiB → 0 B |       3 → 0 | `is_split_before_delimiter` | `./black/brackets.py:232`                    |
| removed |     -2 MiB |  3.3% → 0.0% |         2 MiB → 0 B |       2 → 0 | `__init__`                  | `<string>:2`                                 |
|  -99.9% |     -1 MiB | 1.7% → <0.1% |       1 MiB → 784 B |       2 → 1 | `_first_right_hand_split`   | `./black/linegen.py:829`                     |
| removed |     -1 MiB |  1.7% → 0.0% |         1 MiB → 0 B |       1 → 0 | `__init__`                  | `/usr/lib/python3.11/re/_parser.py:109`      |
| removed |     -1 MiB |  1.7% → 0.0% |         1 MiB → 0 B |       1 → 0 | `_addtoken`                 | `./blib2to3/pgen2/parse.py:290 → 278`        |
| removed |     -1 MiB |  1.7% → 0.0% |         1 MiB → 0 B |       1 → 0 | `push`                      | `./blib2to3/pgen2/parse.py:386`              |
|  -99.9% |     -1 MiB | 1.7% → <0.1% |    1 MiB → 1.09 KiB |       2 → 1 | `_rhs`                      | `./black/linegen.py:650`                     |
| removed |     -1 MiB |  1.7% → 0.0% |         1 MiB → 0 B |       1 → 0 | `__str__`                   | `./black/lines.py:490`                       |
| removed |     -1 MiB |  1.7% → 0.0% |         1 MiB → 0 B |       1 → 0 | `pre_order`                 | `./blib2to3/pytree.py:314`                   |
|  -33.3% |     -1 MiB |  5.0% → 3.3% | 3.01 MiB → 2.01 MiB |       4 → 3 | `parse`                     | `/usr/lib/python3.11/ast.py:33`              |
|  -16.8% | -1.703 KiB |        <0.1% | 10.1 KiB → 8.42 KiB |           9 | `<module>`                  | `./black/trans.py:1`                         |
|   -3.3% |     -768 B |        <0.1% |   23 KiB → 22.2 KiB |     26 → 25 | `__new__`                   | `/usr/lib/python3.11/enum.py:488`            |
|  -15.1% |     -752 B |        <0.1% | 4.86 KiB → 4.13 KiB |           5 | `<module>`                  | `./black/ranges.py:1`                        |
|     ~0% |     -213 B |         4.2% |            2.54 MiB |   604 → 603 | `_compile_bytecode`         | `<frozen importlib._bootstrap_external>:727` |
|     ~0% |       -8 B |        <0.1% |            20.7 KiB |          14 | `<module>`                  | `./blib2to3/pgen2/tokenize.py:1`             |

##### Ours

|  Change |      Delta |            % |                Size | Allocations | Function                    | Location                              |
| ------: | ---------: | -----------: | ------------------: | ----------: | --------------------------- | ------------------------------------- |
| removed |     -3 MiB |  5.0% → 0.0% |         3 MiB → 0 B |       3 → 0 | `generate_tokens`           | `./blib2to3/pgen2/tokenize.py:565`    |
| removed |     -3 MiB |  5.0% → 0.0% |         3 MiB → 0 B |       3 → 0 | `is_split_before_delimiter` | `./black/brackets.py:232`             |
| removed |     -2 MiB |  3.3% → 0.0% |         2 MiB → 0 B |       2 → 0 | `__init__`                  | `<string>:2`                          |
|  -99.9% |     -1 MiB | 1.7% → <0.1% |       1 MiB → 784 B |       2 → 1 | `_first_right_hand_split`   | `./black/linegen.py:829`              |
| removed |     -1 MiB |  1.7% → 0.0% |         1 MiB → 0 B |       1 → 0 | `_addtoken`                 | `./blib2to3/pgen2/parse.py:290 → 278` |
| removed |     -1 MiB |  1.7% → 0.0% |         1 MiB → 0 B |       1 → 0 | `push`                      | `./blib2to3/pgen2/parse.py:386`       |
|  -99.9% |     -1 MiB | 1.7% → <0.1% |    1 MiB → 1.09 KiB |       2 → 1 | `_rhs`                      | `./black/linegen.py:650`              |
| removed |     -1 MiB |  1.7% → 0.0% |         1 MiB → 0 B |       1 → 0 | `__str__`                   | `./black/lines.py:490`                |
| removed |     -1 MiB |  1.7% → 0.0% |         1 MiB → 0 B |       1 → 0 | `pre_order`                 | `./blib2to3/pytree.py:314`            |
|  -16.8% | -1.703 KiB |        <0.1% | 10.1 KiB → 8.42 KiB |           9 | `<module>`                  | `./black/trans.py:1`                  |
|  -15.1% |     -752 B |        <0.1% | 4.86 KiB → 4.13 KiB |           5 | `<module>`                  | `./black/ranges.py:1`                 |
|     ~0% |       -8 B |        <0.1% |            20.7 KiB |          14 | `<module>`                  | `./blib2to3/pgen2/tokenize.py:1`      |

##### Standard library

|  Change |  Delta |           % |                Size | Allocations | Function            | Location                                     |
| ------: | -----: | ----------: | ------------------: | ----------: | ------------------- | -------------------------------------------- |
| removed | -1 MiB | 1.7% → 0.0% |         1 MiB → 0 B |       1 → 0 | `__init__`          | `/usr/lib/python3.11/re/_parser.py:109`      |
|  -33.3% | -1 MiB | 5.0% → 3.3% | 3.01 MiB → 2.01 MiB |       4 → 3 | `parse`             | `/usr/lib/python3.11/ast.py:33`              |
|   -3.3% | -768 B |       <0.1% |   23 KiB → 22.2 KiB |     26 → 25 | `__new__`           | `/usr/lib/python3.11/enum.py:488`            |
|     ~0% | -213 B |        4.2% |            2.54 MiB |   604 → 603 | `_compile_bytecode` | `<frozen importlib._bootstrap_external>:727` |

#### Lines

Lines with the largest change in contribution to each function's self size.

##### `addtoken` (`./blib2to3/pgen2/parse.py:230`)

|     Change |  Delta |              % |          Size | Allocations | Location                              |
| ---------: | -----: | -------------: | ------------: | ----------: | ------------------------------------- |
| +327680.0% | +2 MiB | 53.3% → 100.0% | 640 B → 2 MiB |       1 → 3 | `./blib2to3/pgen2/parse.py:252 → 240` |

##### `__new__` (`./blib2to3/pytree.py:70`)

| Change |  Delta |      % |          Size | Allocations | Location                       |
| -----: | -----: | -----: | ------------: | ----------: | ------------------------------ |
| +66.7% | +2 MiB | 100.0% | 3 MiB → 5 MiB |       3 → 5 | `./blib2to3/pytree.py:84 → 73` |

##### `_compile` (`/usr/lib/python3.11/re/_compiler.py:37`)

| Change |  Delta |            % |        Size | Allocations | Location                                  |
| -----: | -----: | -----------: | ----------: | ----------: | ----------------------------------------- |
|    new | +1 MiB | 0.0% → 99.8% | 0 B → 1 MiB |       0 → 1 | `/usr/lib/python3.11/re/_compiler.py:111` |

##### `shift` (`./blib2to3/pgen2/parse.py:361`)

| Change |  Delta |             % |        Size | Allocations | Location                        |
| -----: | -----: | ------------: | ----------: | ----------: | ------------------------------- |
|    new | +1 MiB | 0.0% → 100.0% | 0 B → 1 MiB |       0 → 1 | `./blib2to3/pgen2/parse.py:371` |

##### `visit` (`./black/nodes.py:152`)

|    Change |  Delta |             % |             Size | Allocations | Location                     |
| --------: | -----: | ------------: | ---------------: | ----------: | ---------------------------- |
| +38241.3% | +1 MiB | 79.9% → 99.9% | 2.68 KiB → 1 MiB |       3 → 4 | `./black/nodes.py:183 → 172` |

##### `visit_STRING` (`./black/linegen.py:413`)

| Change |  Delta |            % |        Size | Allocations | Location                 |
| -----: | -----: | -----------: | ----------: | ----------: | ------------------------ |
|    new | +1 MiB | 0.0% → 99.8% | 0 B → 1 MiB |       0 → 1 | `./black/linegen.py:427` |

##### `changed` (`./blib2to3/pytree.py:160`)

|  Change |  Delta |             % |          Size | Allocations | Location                         |
| ------: | -----: | ------------: | ------------: | ----------: | -------------------------------- |
| +250.0% | +5 MiB | 28.6% → 87.5% | 2 MiB → 7 MiB |       2 → 7 | `./blib2to3/pytree.py:176 → 165` |
|  -80.0% | -4 MiB | 71.4% → 12.5% | 5 MiB → 1 MiB |       5 → 1 | `./blib2to3/pytree.py:175 → 164` |

##### `generate_comments` (`./black/comments.py:52`)

|  Change |  Delta |            % |        Size | Allocations | Location                 |
| ------: | -----: | -----------: | ----------: | ----------: | ------------------------ |
|     new | +2 MiB | 0.0% → 66.7% | 0 B → 2 MiB |       0 → 2 | `./black/comments.py:76` |
| removed | -1 MiB | 50.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `./black/comments.py:75` |

##### `is_complex_subscript` (`./black/lines.py:430`)

| Change |  Delta |             % |        Size | Allocations | Location               |
| -----: | -----: | ------------: | ----------: | ----------: | ---------------------- |
|    new | +1 MiB | 0.0% → 100.0% | 0 B → 1 MiB |       0 → 1 | `./black/lines.py:445` |

##### `_stringify_ast` (`./black/parsing.py:182`)

|  Change |  Delta |             % |        Size | Allocations | Location                 |
| ------: | -----: | ------------: | ----------: | ----------: | ------------------------ |
| removed | -1 MiB | 100.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `./black/parsing.py:240` |
|     new | +1 MiB |  0.0% → 50.0% | 0 B → 1 MiB |       0 → 1 | `./black/parsing.py:193` |
|     new | +1 MiB |  0.0% → 50.0% | 0 B → 1 MiB |       0 → 1 | `./black/parsing.py:205` |

##### `update_sibling_maps` (`./blib2to3/pytree.py:358`)

|   Change |  Delta |             % |                Size | Allocations | Location                         |
| -------: | -----: | ------------: | ------------------: | ----------: | -------------------------------- |
| +1456.7% | +1 MiB | 48.3% → 93.6% | 70.3 KiB → 1.07 MiB |     93 → 94 | `./blib2to3/pytree.py:376 → 365` |

##### `comments_after` (`./black/lines.py:418`)

| Change |  Delta |             % |        Size | Allocations | Location               |
| -----: | -----: | ------------: | ----------: | ----------: | ---------------------- |
|    new | +1 MiB | 0.0% → 100.0% | 0 B → 1 MiB |       0 → 1 | `./black/lines.py:420` |

##### `contains_uncollapsable_type_comments` (`./black/lines.py:265`)

| Change |  Delta |             % |        Size | Allocations | Location               |
| -----: | -----: | ------------: | ----------: | ----------: | ---------------------- |
|    new | +1 MiB | 0.0% → 100.0% | 0 B → 1 MiB |       0 → 1 | `./black/lines.py:278` |

##### `replace` (`/usr/lib/python3.11/dataclasses.py:1443`)

| Change |  Delta |             % |        Size | Allocations | Location                                  |
| -----: | -----: | ------------: | ----------: | ----------: | ----------------------------------------- |
|    new | +1 MiB | 0.0% → 100.0% | 0 B → 1 MiB |       0 → 1 | `/usr/lib/python3.11/dataclasses.py:1484` |

##### `__setattr__` (`/usr/lib/python3.11/enum.py:831`)

| Change |      Delta |      % |                Size | Allocations | Location                          |
| -----: | ---------: | -----: | ------------------: | ----------: | --------------------------------- |
| +22.0% | +1.484 KiB | 100.0% | 6.73 KiB → 8.22 KiB |       8 → 9 | `/usr/lib/python3.11/enum.py:842` |

##### `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`)

| Change |  Delta |      % |                Size | Allocations | Location                                                      |
| -----: | -----: | -----: | ------------------: | ----------: | ------------------------------------------------------------- |
|  +5.5% | +172 B | 100.0% | 3.04 KiB → 3.21 KiB |           2 | `/venv13/lib/python3.11/site-packages/click/decorators.py:34` |

##### `_format_str_once` (`./black/__init__.py:1215`)

| Change |  Delta |             % |          Size | Allocations | Location                          |
| -----: | -----: | ------------: | ------------: | ----------: | --------------------------------- |
| +13.0% | +104 B | 25.2% → 27.5% | 800 B → 904 B |           1 | `./black/__init__.py:1239 → 1218` |

##### `append` (`./black/lines.py:52`)

| Change | Delta |             % |             Size | Allocations | Location                   |
| -----: | ----: | ------------: | ---------------: | ----------: | -------------------------- |
|  +2.3% | +96 B | 64.1% → 64.6% | 4 KiB → 4.09 KiB |           1 | `./black/lines.py:89 → 78` |

##### `get_cache_file` (`./black/cache.py:50`)

| Change | Delta |      % |                Size | Allocations | Location              |
| -----: | ----: | -----: | ------------------: | ----------: | --------------------- |
|  +5.5% | +64 B | 100.0% | 1.13 KiB → 1.19 KiB |           1 | `./black/cache.py:51` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1042`)

| Change | Delta |      % |          Size | Allocations | Location                          |
| -----: | ----: | -----: | ------------: | ----------: | --------------------------------- |
| +10.1% | +60 B | 100.0% | 594 B → 654 B |           1 | `./black/__init__.py:1050 → 1055` |

##### `generate_tokens` (`./blib2to3/pgen2/tokenize.py:565`)

|  Change |  Delta |            % |        Size | Allocations | Location                           |
| ------: | -----: | -----------: | ----------: | ----------: | ---------------------------------- |
| removed | -2 MiB | 66.7% → 0.0% | 2 MiB → 0 B |       2 → 0 | `./blib2to3/pgen2/tokenize.py:614` |
| removed | -1 MiB | 33.3% → 0.0% | 1 MiB → 0 B |       1 → 0 | `./blib2to3/pgen2/tokenize.py:879` |

##### `is_split_before_delimiter` (`./black/brackets.py:232`)

|  Change |  Delta |             % |        Size | Allocations | Location                  |
| ------: | -----: | ------------: | ----------: | ----------: | ------------------------- |
| removed | -3 MiB | 100.0% → 0.0% | 3 MiB → 0 B |       3 → 0 | `./black/brackets.py:240` |

##### `__init__` (`<string>:2`)

|  Change |  Delta |            % |        Size | Allocations | Location     |
| ------: | -----: | -----------: | ----------: | ----------: | ------------ |
| removed | -1 MiB | 50.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `<string>:7` |
| removed | -1 MiB | 50.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `<string>:9` |

##### `_first_right_hand_split` (`./black/linegen.py:829`)

|  Change |  Delta |             % |             Size | Allocations | Location                 |
| ------: | -----: | ------------: | ---------------: | ----------: | ------------------------ |
| removed | -1 MiB |  99.9% → 0.0% |      1 MiB → 0 B |       1 → 0 | `./black/linegen.py:859` |
|  -25.9% | -274 B | 0.1% → 100.0% | 1.03 KiB → 784 B |           1 | `./black/linegen.py:918` |

##### `__init__` (`/usr/lib/python3.11/re/_parser.py:109`)

|  Change |  Delta |             % |        Size | Allocations | Location                                |
| ------: | -----: | ------------: | ----------: | ----------: | --------------------------------------- |
| removed | -1 MiB | 100.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `/usr/lib/python3.11/re/_parser.py:112` |

##### `_addtoken` (`./blib2to3/pgen2/parse.py:278`)

|  Change |  Delta |             % |        Size | Allocations | Location                        |
| ------: | -----: | ------------: | ----------: | ----------: | ------------------------------- |
| removed | -1 MiB | 100.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `./blib2to3/pgen2/parse.py:314` |

##### `push` (`./blib2to3/pgen2/parse.py:386`)

|  Change |  Delta |             % |        Size | Allocations | Location                        |
| ------: | -----: | ------------: | ----------: | ----------: | ------------------------------- |
| removed | -1 MiB | 100.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `./blib2to3/pgen2/parse.py:394` |

##### `_rhs` (`./black/linegen.py:650`)

| Change |  Delta |      % |             Size | Allocations | Location                 |
| -----: | -----: | -----: | ---------------: | ----------: | ------------------------ |
| -99.9% | -1 MiB | 100.0% | 1 MiB → 1.09 KiB |       2 → 1 | `./black/linegen.py:659` |

##### `__str__` (`./black/lines.py:490`)

|  Change |  Delta |             % |        Size | Allocations | Location               |
| ------: | -----: | ------------: | ----------: | ----------: | ---------------------- |
| removed | -1 MiB | 100.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `./black/lines.py:504` |

##### `pre_order` (`./blib2to3/pytree.py:314`)

|  Change |  Delta |             % |        Size | Allocations | Location                   |
| ------: | -----: | ------------: | ----------: | ----------: | -------------------------- |
| removed | -1 MiB | 100.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `./blib2to3/pytree.py:316` |

##### `parse` (`/usr/lib/python3.11/ast.py:33`)

| Change |  Delta |      % |                Size | Allocations | Location                        |
| -----: | -----: | -----: | ------------------: | ----------: | ------------------------------- |
| -33.3% | -1 MiB | 100.0% | 3.01 MiB → 2.01 MiB |       4 → 3 | `/usr/lib/python3.11/ast.py:50` |

##### `<module>` (`./black/trans.py:1`)

|  Change |      Delta |            % |           Size | Allocations | Location                |
| ------: | ---------: | -----------: | -------------: | ----------: | ----------------------- |
| removed | -3.187 KiB | 31.5% → 0.0% | 3.19 KiB → 0 B |       1 → 0 | `./black/trans.py:1914` |
|     new | +1.484 KiB | 0.0% → 17.6% | 0 B → 1.48 KiB |       0 → 1 | `./black/trans.py:41`   |

##### `__new__` (`/usr/lib/python3.11/enum.py:488`)

| Change |  Delta |      % |              Size | Allocations | Location                          |
| -----: | -----: | -----: | ----------------: | ----------: | --------------------------------- |
|  -3.3% | -768 B | 100.0% | 23 KiB → 22.2 KiB |     26 → 25 | `/usr/lib/python3.11/enum.py:554` |

##### `<module>` (`./black/ranges.py:1`)

|  Change |      Delta |            % |           Size | Allocations | Location                |
| ------: | ---------: | -----------: | -------------: | ----------: | ----------------------- |
| removed | -1.484 KiB | 30.5% → 0.0% | 1.48 KiB → 0 B |       1 → 0 | `./black/ranges.py:509` |
|     new |     +768 B | 0.0% → 18.2% |    0 B → 768 B |       0 → 1 | `./black/ranges.py:7`   |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>:727`)

| Change |  Delta |      % |     Size | Allocations | Location                                     |
| -----: | -----: | -----: | -------: | ----------: | -------------------------------------------- |
|    ~0% | -213 B | 100.0% | 2.54 MiB |   604 → 603 | `<frozen importlib._bootstrap_external>:729` |

##### `<module>` (`./blib2to3/pgen2/tokenize.py:1`)

|  Change |      Delta |            % |           Size | Allocations | Location                               |
| ------: | ---------: | -----------: | -------------: | ----------: | -------------------------------------- |
| removed | -3.187 KiB | 15.4% → 0.0% | 3.19 KiB → 0 B |       1 → 0 | `./blib2to3/pgen2/tokenize.py:170`     |
|     new | +3.187 KiB | 0.0% → 15.4% | 0 B → 3.19 KiB |       0 → 1 | `./blib2to3/pgen2/tokenize.py:163`     |
|   -1.3% |       -8 B |         2.8% |  600 B → 592 B |           1 | `./blib2to3/pgen2/tokenize.py:76 → 65` |

#### Callers

Callers with the largest change in contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `addtoken` (`./blib2to3/pgen2/parse.py:230`)

|     Change |  Delta |      % |             Size | Allocations | Caller         | Location                         |
| ---------: | -----: | -----: | ---------------: | ----------: | -------------- | -------------------------------- |
| +174762.7% | +2 MiB | 100.0% | 1.17 KiB → 2 MiB |       2 → 4 | `parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `__new__` (`./blib2to3/pytree.py:70`)

| Change |  Delta |      % |          Size | Allocations | Caller    | Location                         |
| -----: | -----: | -----: | ------------: | ----------: | --------- | -------------------------------- |
| +66.7% | +2 MiB | 100.0% | 3 MiB → 5 MiB |       3 → 5 | `convert` | `./blib2to3/pytree.py:486 → 475` |

##### `_compile` (`/usr/lib/python3.11/re/_compiler.py:37`)

|    Change |  Delta |      % |             Size | Allocations | Caller     | Location                                 |
| --------: | -----: | -----: | ---------------: | ----------: | ---------- | ---------------------------------------- |
| +42077.7% | +1 MiB | 100.0% | 2.43 KiB → 1 MiB |       2 → 3 | `_compile` | `/usr/lib/python3.11/re/_compiler.py:37` |

##### `shift` (`./blib2to3/pgen2/parse.py:361`)

| Change |  Delta |             % |        Size | Allocations | Caller      | Location                              |
| -----: | -----: | ------------: | ----------: | ----------: | ----------- | ------------------------------------- |
|    new | +1 MiB | 0.0% → 100.0% | 0 B → 1 MiB |       0 → 1 | `_addtoken` | `./blib2to3/pgen2/parse.py:290 → 278` |

##### `visit` (`./black/nodes.py:152`)

|    Change |  Delta |             % |             Size | Allocations | Caller          | Location                     |
| --------: | -----: | ------------: | ---------------: | ----------: | --------------- | ---------------------------- |
| +38241.3% | +1 MiB | 79.9% → 99.9% | 2.68 KiB → 1 MiB |       3 → 4 | `visit_default` | `./black/nodes.py:187 → 176` |

##### `visit_STRING` (`./black/linegen.py:413`)

|    Change |  Delta |      % |             Size | Allocations | Caller  | Location                     |
| --------: | -----: | -----: | ---------------: | ----------: | ------- | ---------------------------- |
| +45432.2% | +1 MiB | 100.0% | 2.25 KiB → 1 MiB |       3 → 4 | `visit` | `./black/nodes.py:163 → 152` |

##### `changed` (`./blib2to3/pytree.py:160`)

| Change |  Delta |             % |          Size | Allocations | Caller    | Location                         |
| -----: | -----: | ------------: | ------------: | ----------: | --------- | -------------------------------- |
| +75.0% | +3 MiB | 57.1% → 87.5% | 4 MiB → 7 MiB |       4 → 7 | `changed` | `./blib2to3/pytree.py:171 → 160` |
| -66.7% | -2 MiB | 42.9% → 12.5% | 3 MiB → 1 MiB |       3 → 1 | `prefix`  | `./blib2to3/pytree.py:480 → 469` |

##### `generate_comments` (`./black/comments.py:52`)

| Change |  Delta |      % |          Size | Allocations | Caller          | Location                 |
| -----: | -----: | -----: | ------------: | ----------: | --------------- | ------------------------ |
| +50.0% | +1 MiB | 100.0% | 2 MiB → 3 MiB |       2 → 3 | `visit_default` | `./black/linegen.py:134` |

##### `is_complex_subscript` (`./black/lines.py:430`)

| Change |  Delta |             % |        Size | Allocations | Caller   | Location                   |
| -----: | -----: | ------------: | ----------: | ----------: | -------- | -------------------------- |
|    new | +1 MiB | 0.0% → 100.0% | 0 B → 1 MiB |       0 → 1 | `append` | `./black/lines.py:63 → 52` |

##### `_stringify_ast` (`./black/parsing.py:182`)

|  Change |  Delta |      % |          Size | Allocations | Caller                           | Location                       |
| ------: | -----: | -----: | ------------: | ----------: | -------------------------------- | ------------------------------ |
| +100.0% | +1 MiB | 100.0% | 1 MiB → 2 MiB |       1 → 2 | `_stringify_ast_with_new_parent` | `./black/parsing.py:166 → 174` |

##### `update_sibling_maps` (`./blib2to3/pytree.py:358`)

|  Change |  Delta |      % |               Size | Allocations | Caller         | Location                         |
| ------: | -----: | -----: | -----------------: | ----------: | -------------- | -------------------------------- |
| +703.4% | +1 MiB | 100.0% | 146 KiB → 1.14 MiB |   195 → 196 | `prev_sibling` | `./blib2to3/pytree.py:207 → 196` |

##### `comments_after` (`./black/lines.py:418`)

| Change |  Delta |             % |        Size | Allocations | Caller                     | Location                  |
| -----: | -----: | ------------: | ----------: | ----------: | -------------------------- | ------------------------- |
|    new | +1 MiB | 0.0% → 100.0% | 0 B → 1 MiB |       0 → 1 | `bracket_split_build_line` | `./black/linegen.py:1123` |

##### `contains_uncollapsable_type_comments` (`./black/lines.py:265`)

| Change |  Delta |             % |        Size | Allocations | Caller           | Location                 |
| -----: | -----: | ------------: | ----------: | ----------: | ---------------- | ------------------------ |
|    new | +1 MiB | 0.0% → 100.0% | 0 B → 1 MiB |       0 → 1 | `transform_line` | `./black/linegen.py:601` |

##### `replace` (`/usr/lib/python3.11/dataclasses.py:1443`)

| Change |  Delta |             % |        Size | Allocations | Caller                                  | Location                 |
| -----: | -----: | ------------: | ----------: | ----------: | --------------------------------------- | ------------------------ |
|    new | +1 MiB | 0.0% → 100.0% | 0 B → 1 MiB |       0 → 1 | `_maybe_split_omitting_optional_parens` | `./black/linegen.py:932` |

##### `__setattr__` (`/usr/lib/python3.11/enum.py:831`)

| Change |      Delta |             % |                Size | Allocations | Caller    | Location                          |
| -----: | ---------: | ------------: | ------------------: | ----------: | --------- | --------------------------------- |
| +66.0% | +1.484 KiB | 33.4% → 45.4% | 2.25 KiB → 3.73 KiB |       3 → 4 | `__new__` | `/usr/lib/python3.11/enum.py:488` |

##### `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`)

| Change |  Delta |      % |                Size | Allocations | Caller   | Location                                                 |
| -----: | -----: | -----: | ------------------: | ----------: | -------- | -------------------------------------------------------- |
|  +5.5% | +172 B | 100.0% | 3.04 KiB → 3.21 KiB |           2 | `invoke` | `/venv13/lib/python3.11/site-packages/click/core.py:857` |

##### `_format_str_once` (`./black/__init__.py:1215`)

| Change |  Delta |      % |               Size | Allocations | Caller       | Location                          |
| -----: | -----: | -----: | -----------------: | ----------: | ------------ | --------------------------------- |
|  +3.3% | +104 B | 100.0% | 3.1 KiB → 3.21 KiB |           4 | `format_str` | `./black/__init__.py:1189 → 1168` |

##### `append` (`./black/lines.py:52`)

| Change | Delta |      % |                Size | Allocations | Caller          | Location                 |
| -----: | ----: | -----: | ------------------: | ----------: | --------------- | ------------------------ |
|  +1.5% | +96 B | 100.0% | 6.24 KiB → 6.33 KiB |           4 | `visit_default` | `./black/linegen.py:134` |

##### `get_cache_file` (`./black/cache.py:50`)

| Change | Delta |      % |                Size | Allocations | Caller | Location              |
| -----: | ----: | -----: | ------------------: | ----------: | ------ | --------------------- |
|  +5.5% | +64 B | 100.0% | 1.13 KiB → 1.19 KiB |           1 | `read` | `./black/cache.py:60` |

##### `check_stability_and_equivalence` (`./black/__init__.py:1042`)

| Change | Delta |      % |          Size | Allocations | Caller                 | Location                          |
| -----: | ----: | -----: | ------------: | ----------: | ---------------------- | --------------------------------- |
| +10.1% | +60 B | 100.0% | 594 B → 654 B |           1 | `format_file_contents` | `./black/__init__.py:1054 → 1059` |

##### `generate_tokens` (`./blib2to3/pgen2/tokenize.py:565`)

|  Change |  Delta |             % |        Size | Allocations | Caller     | Location                        |
| ------: | -----: | ------------: | ----------: | ----------: | ---------- | ------------------------------- |
| removed | -3 MiB | 100.0% → 0.0% | 3 MiB → 0 B |       3 → 0 | `__next__` | `./blib2to3/pgen2/driver.py:80` |

##### `is_split_before_delimiter` (`./black/brackets.py:232`)

|  Change |  Delta |             % |        Size | Allocations | Caller | Location                 |
| ------: | -----: | ------------: | ----------: | ----------: | ------ | ------------------------ |
| removed | -3 MiB | 100.0% → 0.0% | 3 MiB → 0 B |       3 → 0 | `mark` | `./black/brackets.py:70` |

##### `__init__` (`<string>:2`)

|  Change |  Delta |             % |        Size | Allocations | Caller     | Location     |
| ------: | -----: | ------------: | ----------: | ----------: | ---------- | ------------ |
| removed | -2 MiB | 100.0% → 0.0% | 2 MiB → 0 B |       2 → 0 | `__init__` | `<string>:2` |

##### `_first_right_hand_split` (`./black/linegen.py:829`)

| Change |  Delta |      % |          Size | Allocations | Caller             | Location                 |
| -----: | -----: | -----: | ------------: | ----------: | ------------------ | ------------------------ |
| -99.9% | -1 MiB | 100.0% | 1 MiB → 784 B |       2 → 1 | `right_hand_split` | `./black/linegen.py:809` |

##### `__init__` (`/usr/lib/python3.11/re/_parser.py:109`)

|  Change |  Delta |             % |        Size | Allocations | Caller   | Location                                |
| ------: | -----: | ------------: | ----------: | ----------: | -------- | --------------------------------------- |
| removed | -1 MiB | 100.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `_parse` | `/usr/lib/python3.11/re/_parser.py:507` |

##### `_addtoken` (`./blib2to3/pgen2/parse.py:278`)

|  Change |  Delta |             % |        Size | Allocations | Caller     | Location                              |
| ------: | -----: | ------------: | ----------: | ----------: | ---------- | ------------------------------------- |
| removed | -1 MiB | 100.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `addtoken` | `./blib2to3/pgen2/parse.py:242 → 230` |

##### `push` (`./blib2to3/pgen2/parse.py:386`)

|  Change |  Delta |             % |        Size | Allocations | Caller      | Location                        |
| ------: | -----: | ------------: | ----------: | ----------: | ----------- | ------------------------------- |
| removed | -1 MiB | 100.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `_addtoken` | `./blib2to3/pgen2/parse.py:290` |

##### `_rhs` (`./black/linegen.py:650`)

| Change |  Delta |      % |             Size | Allocations | Caller            | Location                         |
| -----: | -----: | -----: | ---------------: | ----------: | ----------------- | -------------------------------- |
| -99.9% | -1 MiB | 100.0% | 1 MiB → 1.09 KiB |       2 → 1 | `run_transformer` | `./black/linegen.py:1755 → 1771` |

##### `__str__` (`./black/lines.py:490`)

|  Change |  Delta |             % |        Size | Allocations | Caller             | Location                   |
| ------: | -----: | ------------: | ----------: | ----------: | ------------------ | -------------------------- |
| removed | -1 MiB | 100.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `_format_str_once` | `./black/__init__.py:1236` |

##### `pre_order` (`./blib2to3/pytree.py:314`)

|  Change |  Delta |             % |        Size | Allocations | Caller                 | Location               |
| ------: | -----: | ------------: | ----------: | ----------: | ---------------------- | ---------------------- |
| removed | -1 MiB | 100.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `is_complex_subscript` | `./black/lines.py:441` |

##### `parse` (`/usr/lib/python3.11/ast.py:33`)

| Change |  Delta |      % |                Size | Allocations | Caller                  | Location                       |
| -----: | -----: | -----: | ------------------: | ----------: | ----------------------- | ------------------------------ |
| -33.3% | -1 MiB | 100.0% | 3.01 MiB → 2.01 MiB |       4 → 3 | `_parse_single_version` | `./black/parsing.py:117 → 125` |

##### `<module>` (`./black/trans.py:1`)

| Change |      Delta |      % |                Size | Allocations | Caller                      | Location                            |
| -----: | ---------: | -----: | ------------------: | ----------: | --------------------------- | ----------------------------------- |
| -16.8% | -1.703 KiB | 100.0% | 10.1 KiB → 8.42 KiB |           9 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233` |

##### `__new__` (`/usr/lib/python3.11/enum.py:488`)

| Change |  Delta |             % |                Size | Allocations | Caller     | Location            |
| -----: | -----: | ------------: | ------------------: | ----------: | ---------- | ------------------- |
|  -9.8% | -768 B | 33.2% → 31.0% | 7.64 KiB → 6.89 KiB |       9 → 8 | `<module>` | `./black/mode.py:1` |

##### `<module>` (`./black/ranges.py:1`)

| Change |  Delta |      % |                Size | Allocations | Caller                      | Location                            |
| -----: | -----: | -----: | ------------------: | ----------: | --------------------------- | ----------------------------------- |
| -15.1% | -752 B | 100.0% | 4.86 KiB → 4.13 KiB |           5 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233` |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>:727`)

| Change |  Delta |      % |     Size | Allocations | Caller     | Location                                      |
| -----: | -----: | -----: | -------: | ----------: | ---------- | --------------------------------------------- |
|    ~0% | -213 B | 100.0% | 2.54 MiB |   604 → 603 | `get_code` | `<frozen importlib._bootstrap_external>:1007` |

##### `<module>` (`./blib2to3/pgen2/tokenize.py:1`)

| Change | Delta |      % |     Size | Allocations | Caller                      | Location                            |
| -----: | ----: | -----: | -------: | ----------: | --------------------------- | ----------------------------------- |
|    ~0% |  -8 B | 100.0% | 20.7 KiB |          14 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233` |

### Total size

Every value includes callees.

#### Regressions

Functions with the largest increase in bytes never freed within the function and its callees. Categories account for at least 1.0% of self size on the base or the current side.

|     Change |  Delta |             % |                Size | Allocations | Function                                | Location                                  |
| ---------: | -----: | ------------: | ------------------: | ----------: | --------------------------------------- | ----------------------------------------- |
|    +133.3% | +4 MiB |  5.0% → 11.7% |       3 MiB → 7 MiB |       3 → 7 | `shift`                                 | `./blib2to3/pgen2/parse.py:373 → 361`     |
|     +33.2% | +3 MiB | 15.1% → 20.1% |   9.04 MiB → 12 MiB |     16 → 19 | `addtoken`                              | `./blib2to3/pgen2/parse.py:242 → 230`     |
|     +40.0% | +2 MiB |  8.3% → 11.7% |       5 MiB → 7 MiB |      9 → 11 | `convert`                               | `./blib2to3/pytree.py:486 → 475`          |
|     +66.7% | +2 MiB |   5.0% → 8.3% |       3 MiB → 5 MiB |       3 → 5 | `__new__`                               | `./blib2to3/pytree.py:81 → 70`            |
|  +10781.2% | +1 MiB |  <0.1% → 1.7% |  9.5 KiB → 1.01 MiB |       6 → 7 | `_code`                                 | `/usr/lib/python3.11/re/_compiler.py:571` |
|  +42077.7% | +1 MiB |  <0.1% → 1.7% |    2.43 KiB → 1 MiB |       2 → 3 | `_compile`                              | `/usr/lib/python3.11/re/_compiler.py:37`  |
|     +11.1% | +1 MiB | 15.0% → 16.7% |      9 MiB → 10 MiB |     13 → 14 | `_addtoken`                             | `./blib2to3/pgen2/parse.py:290 → 278`     |
|    +146.6% | +1 MiB |   1.1% → 2.8% |  698 KiB → 1.68 MiB |   900 → 901 | `visit_STRING`                          | `./black/linegen.py:413`                  |
|  +88712.0% | +1 MiB |  <0.1% → 1.7% |    1.15 KiB → 1 MiB |       1 → 2 | `normalize_invisible_parens`            | `./black/linegen.py:1328 → 1344`          |
| +169672.5% | +1 MiB |  <0.1% → 1.7% |       618 B → 1 MiB |       1 → 2 | `bracket_split_build_line`              | `./black/linegen.py:1082 → 1123`          |
| +104857.6% | +1 MiB |  <0.1% → 1.7% |     1,000 B → 1 MiB |       1 → 2 | `_maybe_split_omitting_optional_parens` | `./black/linegen.py:932`                  |
|     +14.3% | +1 MiB | 11.7% → 13.4% |       7 MiB → 8 MiB |       7 → 8 | `changed`                               | `./blib2to3/pytree.py:171 → 160`          |
|     +14.3% | +1 MiB | 11.7% → 13.4% |       7 MiB → 8 MiB |       7 → 8 | `prefix`                                | `./blib2to3/pytree.py:480 → 469`          |
|        new | +1 MiB |   0.0% → 1.7% |         0 B → 1 MiB |       0 → 1 | `prefix`                                | `./blib2to3/pytree.py:318`                |
|     +11.1% | +1 MiB | 15.0% → 16.7% |      9 MiB → 10 MiB |      9 → 10 | `generate_comments`                     | `./black/comments.py:52`                  |
|    +100.0% | +1 MiB |   1.7% → 3.3% |       1 MiB → 2 MiB |       1 → 2 | `_stringify_ast`                        | `./black/parsing.py:174 → 182`            |
|    +100.0% | +1 MiB |   1.7% → 3.3% |       1 MiB → 2 MiB |       1 → 2 | `_stringify_ast_with_new_parent`        | `./black/parsing.py:166 → 174`            |
|    +703.4% | +1 MiB |   0.2% → 1.9% |  146 KiB → 1.14 MiB |   195 → 196 | `update_sibling_maps`                   | `./blib2to3/pytree.py:369 → 358`          |
|    +703.4% | +1 MiB |   0.2% → 1.9% |  146 KiB → 1.14 MiB |   195 → 196 | `prev_sibling`                          | `./blib2to3/pytree.py:207 → 196`          |
|   +1838.6% | +1 MiB |   0.1% → 1.8% | 55.7 KiB → 1.05 MiB |     89 → 90 | `whitespace`                            | `./black/nodes.py:194 → 183`              |

##### Ours

|     Change |  Delta |             % |                Size | Allocations | Function                                | Location                              |
| ---------: | -----: | ------------: | ------------------: | ----------: | --------------------------------------- | ------------------------------------- |
|    +133.3% | +4 MiB |  5.0% → 11.7% |       3 MiB → 7 MiB |       3 → 7 | `shift`                                 | `./blib2to3/pgen2/parse.py:373 → 361` |
|     +33.2% | +3 MiB | 15.1% → 20.1% |   9.04 MiB → 12 MiB |     16 → 19 | `addtoken`                              | `./blib2to3/pgen2/parse.py:242 → 230` |
|     +40.0% | +2 MiB |  8.3% → 11.7% |       5 MiB → 7 MiB |      9 → 11 | `convert`                               | `./blib2to3/pytree.py:486 → 475`      |
|     +66.7% | +2 MiB |   5.0% → 8.3% |       3 MiB → 5 MiB |       3 → 5 | `__new__`                               | `./blib2to3/pytree.py:81 → 70`        |
|     +11.1% | +1 MiB | 15.0% → 16.7% |      9 MiB → 10 MiB |     13 → 14 | `_addtoken`                             | `./blib2to3/pgen2/parse.py:290 → 278` |
|    +146.6% | +1 MiB |   1.1% → 2.8% |  698 KiB → 1.68 MiB |   900 → 901 | `visit_STRING`                          | `./black/linegen.py:413`              |
|  +88712.0% | +1 MiB |  <0.1% → 1.7% |    1.15 KiB → 1 MiB |       1 → 2 | `normalize_invisible_parens`            | `./black/linegen.py:1328 → 1344`      |
| +169672.5% | +1 MiB |  <0.1% → 1.7% |       618 B → 1 MiB |       1 → 2 | `bracket_split_build_line`              | `./black/linegen.py:1082 → 1123`      |
| +104857.6% | +1 MiB |  <0.1% → 1.7% |     1,000 B → 1 MiB |       1 → 2 | `_maybe_split_omitting_optional_parens` | `./black/linegen.py:932`              |
|     +14.3% | +1 MiB | 11.7% → 13.4% |       7 MiB → 8 MiB |       7 → 8 | `changed`                               | `./blib2to3/pytree.py:171 → 160`      |
|     +14.3% | +1 MiB | 11.7% → 13.4% |       7 MiB → 8 MiB |       7 → 8 | `prefix`                                | `./blib2to3/pytree.py:480 → 469`      |
|        new | +1 MiB |   0.0% → 1.7% |         0 B → 1 MiB |       0 → 1 | `prefix`                                | `./blib2to3/pytree.py:318`            |
|     +11.1% | +1 MiB | 15.0% → 16.7% |      9 MiB → 10 MiB |      9 → 10 | `generate_comments`                     | `./black/comments.py:52`              |
|    +100.0% | +1 MiB |   1.7% → 3.3% |       1 MiB → 2 MiB |       1 → 2 | `_stringify_ast`                        | `./black/parsing.py:174 → 182`        |
|    +100.0% | +1 MiB |   1.7% → 3.3% |       1 MiB → 2 MiB |       1 → 2 | `_stringify_ast_with_new_parent`        | `./black/parsing.py:166 → 174`        |
|    +703.4% | +1 MiB |   0.2% → 1.9% |  146 KiB → 1.14 MiB |   195 → 196 | `update_sibling_maps`                   | `./blib2to3/pytree.py:369 → 358`      |
|    +703.4% | +1 MiB |   0.2% → 1.9% |  146 KiB → 1.14 MiB |   195 → 196 | `prev_sibling`                          | `./blib2to3/pytree.py:207 → 196`      |
|   +1838.6% | +1 MiB |   0.1% → 1.8% | 55.7 KiB → 1.05 MiB |     89 → 90 | `whitespace`                            | `./black/nodes.py:194 → 183`          |
|   +2719.3% | +1 MiB |   0.1% → 1.7% | 37.7 KiB → 1.04 MiB |     66 → 67 | `preceding_leaf`                        | `./black/nodes.py:441 → 436`          |
|        new | +1 MiB |   0.0% → 1.7% |         0 B → 1 MiB |       0 → 1 | `comments_after`                        | `./black/lines.py:418`                |

##### Standard library

|    Change |      Delta |            % |                Size | Allocations | Function           | Location                                  |
| --------: | ---------: | -----------: | ------------------: | ----------: | ------------------ | ----------------------------------------- |
| +10781.2% |     +1 MiB | <0.1% → 1.7% |  9.5 KiB → 1.01 MiB |       6 → 7 | `_code`            | `/usr/lib/python3.11/re/_compiler.py:571` |
| +42077.7% |     +1 MiB | <0.1% → 1.7% |    2.43 KiB → 1 MiB |       2 → 3 | `_compile`         | `/usr/lib/python3.11/re/_compiler.py:37`  |
|       new |     +1 MiB |  0.0% → 1.7% |         0 B → 1 MiB |       0 → 1 | `replace`          | `/usr/lib/python3.11/dataclasses.py:1443` |
|    +22.0% | +1.484 KiB |        <0.1% | 6.73 KiB → 8.22 KiB |       8 → 9 | `__setattr__`      | `/usr/lib/python3.11/enum.py:831`         |
|     +2.3% |     +752 B |         0.1% | 31.4 KiB → 32.1 KiB |          37 | `__new__`          | `/usr/lib/python3.11/enum.py:488`         |
|       ~0% |     +222 B |        92.9% |            55.7 MiB |      21,202 | `_run_code`        | `<frozen runpy>:65`                       |
|       ~0% |     +222 B |        92.9% |            55.7 MiB |      21,202 | `_run_module_code` | `<frozen runpy>:91`                       |

#### Improvements

Functions with the largest decrease in bytes never freed within the function and its callees. Categories account for at least 1.0% of self size on the base or the current side.

|  Change |      Delta |             % |                Size |     Allocations | Function                    | Location                                |
| ------: | ---------: | ------------: | ------------------: | --------------: | --------------------------- | --------------------------------------- |
|  -13.9% | -3.999 MiB | 48.1% → 41.4% | 28.8 MiB → 24.8 MiB | 13,407 → 13,403 | `visit_simple_stmt`         | `./black/linegen.py:295`                |
|  -99.7% |     -3 MiB |  5.0% → <0.1% | 3.01 MiB → 8.27 KiB |           4 → 1 | `__next__`                  | `./blib2to3/pgen2/driver.py:80`         |
| removed |     -3 MiB |   5.0% → 0.0% |         3 MiB → 0 B |           3 → 0 | `generate_tokens`           | `./blib2to3/pgen2/tokenize.py:565`      |
|  -14.1% |     -3 MiB | 35.4% → 30.4% | 21.2 MiB → 18.2 MiB | 20,793 → 20,790 | `mark`                      | `./black/brackets.py:70`                |
| removed |     -3 MiB |   5.0% → 0.0% |         3 MiB → 0 B |           3 → 0 | `is_split_before_delimiter` | `./black/brackets.py:232`               |
| removed |     -2 MiB |   3.3% → 0.0% |         2 MiB → 0 B |           2 → 0 | `__init__`                  | `<string>:2`                            |
| removed |     -2 MiB |   3.3% → 0.0% |         2 MiB → 0 B |           2 → 0 | `line`                      | `./black/linegen.py:109`                |
|   -9.0% | -1.999 MiB | 37.2% → 33.9% | 22.3 MiB → 20.3 MiB | 20,887 → 20,885 | `append`                    | `./black/lines.py:63 → 52`              |
|  -98.6% |     -1 MiB |  1.7% → <0.1% | 1.01 MiB → 14.4 KiB |           6 → 5 | `parse`                     | `/usr/lib/python3.11/re/_parser.py:970` |
|  -98.7% |     -1 MiB |  1.7% → <0.1% | 1.01 MiB → 13.6 KiB |           5 → 4 | `_parse_sub`                | `/usr/lib/python3.11/re/_parser.py:447` |
|  -99.5% |     -1 MiB |  1.7% → <0.1% | 1.01 MiB → 5.61 KiB |           4 → 3 | `_parse`                    | `/usr/lib/python3.11/re/_parser.py:507` |
| removed |     -1 MiB |   1.7% → 0.0% |         1 MiB → 0 B |           1 → 0 | `__init__`                  | `/usr/lib/python3.11/re/_parser.py:109` |
|  -25.0% |     -1 MiB |   6.7% → 5.0% |       4 MiB → 3 MiB |           8 → 7 | `pop`                       | `./blib2to3/pgen2/parse.py:398 → 386`   |
| removed |     -1 MiB |   1.7% → 0.0% |         1 MiB → 0 B |           1 → 0 | `push`                      | `./blib2to3/pgen2/parse.py:386`         |
| removed |     -1 MiB |   1.7% → 0.0% |         1 MiB → 0 B |           1 → 0 | `__str__`                   | `./black/lines.py:490`                  |
|   -2.8% |     -1 MiB | 59.8% → 58.1% | 35.8 MiB → 34.8 MiB | 20,273 → 20,272 | `visit_funcdef`             | `./black/linegen.py:254`                |
| removed |     -1 MiB |   1.7% → 0.0% |         1 MiB → 0 B |           1 → 0 | `pre_order`                 | `./blib2to3/pytree.py:314`              |
|  -33.3% |     -1 MiB |   5.0% → 3.3% | 3.01 MiB → 2.01 MiB |           4 → 3 | `parse`                     | `/usr/lib/python3.11/ast.py:33`         |
|  -33.3% |     -1 MiB |   5.0% → 3.3% | 3.01 MiB → 2.01 MiB |           4 → 3 | `_parse_single_version`     | `./black/parsing.py:117 → 125`          |
|  -33.3% |     -1 MiB |   5.0% → 3.3% | 3.01 MiB → 2.01 MiB |           4 → 3 | `parse_ast`                 | `./black/parsing.py:129 → 137`          |

##### Ours

|  Change |      Delta |             % |                Size |     Allocations | Function                    | Location                              |
| ------: | ---------: | ------------: | ------------------: | --------------: | --------------------------- | ------------------------------------- |
|  -13.9% | -3.999 MiB | 48.1% → 41.4% | 28.8 MiB → 24.8 MiB | 13,407 → 13,403 | `visit_simple_stmt`         | `./black/linegen.py:295`              |
|  -99.7% |     -3 MiB |  5.0% → <0.1% | 3.01 MiB → 8.27 KiB |           4 → 1 | `__next__`                  | `./blib2to3/pgen2/driver.py:80`       |
| removed |     -3 MiB |   5.0% → 0.0% |         3 MiB → 0 B |           3 → 0 | `generate_tokens`           | `./blib2to3/pgen2/tokenize.py:565`    |
|  -14.1% |     -3 MiB | 35.4% → 30.4% | 21.2 MiB → 18.2 MiB | 20,793 → 20,790 | `mark`                      | `./black/brackets.py:70`              |
| removed |     -3 MiB |   5.0% → 0.0% |         3 MiB → 0 B |           3 → 0 | `is_split_before_delimiter` | `./black/brackets.py:232`             |
| removed |     -2 MiB |   3.3% → 0.0% |         2 MiB → 0 B |           2 → 0 | `__init__`                  | `<string>:2`                          |
| removed |     -2 MiB |   3.3% → 0.0% |         2 MiB → 0 B |           2 → 0 | `line`                      | `./black/linegen.py:109`              |
|   -9.0% | -1.999 MiB | 37.2% → 33.9% | 22.3 MiB → 20.3 MiB | 20,887 → 20,885 | `append`                    | `./black/lines.py:63 → 52`            |
|  -25.0% |     -1 MiB |   6.7% → 5.0% |       4 MiB → 3 MiB |           8 → 7 | `pop`                       | `./blib2to3/pgen2/parse.py:398 → 386` |
| removed |     -1 MiB |   1.7% → 0.0% |         1 MiB → 0 B |           1 → 0 | `push`                      | `./blib2to3/pgen2/parse.py:386`       |
| removed |     -1 MiB |   1.7% → 0.0% |         1 MiB → 0 B |           1 → 0 | `__str__`                   | `./black/lines.py:490`                |
|   -2.8% |     -1 MiB | 59.8% → 58.1% | 35.8 MiB → 34.8 MiB | 20,273 → 20,272 | `visit_funcdef`             | `./black/linegen.py:254`              |
| removed |     -1 MiB |   1.7% → 0.0% |         1 MiB → 0 B |           1 → 0 | `pre_order`                 | `./blib2to3/pytree.py:314`            |
|  -33.3% |     -1 MiB |   5.0% → 3.3% | 3.01 MiB → 2.01 MiB |           4 → 3 | `_parse_single_version`     | `./black/parsing.py:117 → 125`        |
|  -33.3% |     -1 MiB |   5.0% → 3.3% | 3.01 MiB → 2.01 MiB |           4 → 3 | `parse_ast`                 | `./black/parsing.py:129 → 137`        |
|   -1.3% | -1.703 KiB |          0.2% |   133 KiB → 131 KiB |             138 | `<module>`                  | `./black/linegen.py:1`                |
|   -5.3% | -1.703 KiB |  0.1% → <0.1% |   32 KiB → 30.3 KiB |              32 | `<module>`                  | `./black/trans.py:1`                  |
|     ~0% |  -1.46 KiB |          7.0% |            4.21 MiB |           1,239 | `<module>`                  | `./black/__init__.py:1`               |
|  -15.1% |     -752 B |         <0.1% | 4.86 KiB → 4.13 KiB |               5 | `<module>`                  | `./black/ranges.py:1`                 |
|     ~0% |     -274 B |          3.3% |            2.01 MiB |               8 | `_rhs`                      | `./black/linegen.py:650`              |

##### Standard library

|  Change |      Delta |            % |                Size |     Allocations | Function                    | Location                                      |
| ------: | ---------: | -----------: | ------------------: | --------------: | --------------------------- | --------------------------------------------- |
|  -98.6% |     -1 MiB | 1.7% → <0.1% | 1.01 MiB → 14.4 KiB |           6 → 5 | `parse`                     | `/usr/lib/python3.11/re/_parser.py:970`       |
|  -98.7% |     -1 MiB | 1.7% → <0.1% | 1.01 MiB → 13.6 KiB |           5 → 4 | `_parse_sub`                | `/usr/lib/python3.11/re/_parser.py:447`       |
|  -99.5% |     -1 MiB | 1.7% → <0.1% | 1.01 MiB → 5.61 KiB |           4 → 3 | `_parse`                    | `/usr/lib/python3.11/re/_parser.py:507`       |
| removed |     -1 MiB |  1.7% → 0.0% |         1 MiB → 0 B |           1 → 0 | `__init__`                  | `/usr/lib/python3.11/re/_parser.py:109`       |
|  -33.3% |     -1 MiB |  5.0% → 3.3% | 3.01 MiB → 2.01 MiB |           4 → 3 | `parse`                     | `/usr/lib/python3.11/ast.py:33`               |
|     ~0% | -1.918 KiB |         7.1% | 4.26 MiB → 4.25 MiB |   1,281 → 1,280 | `_get_module_details`       | `<frozen runpy>:105`                          |
|     ~0% | -1.918 KiB |         7.1% |            4.25 MiB |   1,274 → 1,273 | `_find_and_load`            | `<frozen importlib._bootstrap>:1167`          |
|     ~0% | -1.918 KiB |         7.1% |            4.25 MiB |   1,272 → 1,271 | `_find_and_load_unlocked`   | `<frozen importlib._bootstrap>:1122`          |
|     ~0% | -1.918 KiB |         7.1% |            4.25 MiB |   1,271 → 1,270 | `_load_unlocked`            | `<frozen importlib._bootstrap>:666`           |
|     ~0% | -1.918 KiB |         7.1% | 4.25 MiB → 4.24 MiB |   1,269 → 1,268 | `exec_module`               | `<frozen importlib._bootstrap_external>:934`  |
|     ~0% | -1.702 KiB |       100.0% |            59.9 MiB | 22,484 → 22,483 | `run_module`                | `<frozen runpy>:201`                          |
|     ~0% |  -1.46 KiB |         7.0% |            4.21 MiB |           1,239 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233`           |
|     ~0% |     -213 B |         4.2% |            2.54 MiB |       604 → 603 | `_compile_bytecode`         | `<frozen importlib._bootstrap_external>:727`  |
|     ~0% |     -213 B |         4.2% |            2.54 MiB |       604 → 603 | `get_code`                  | `<frozen importlib._bootstrap_external>:1007` |
|     ~0% |       -8 B |         2.2% |             1.3 MiB |             318 | `_handle_fromlist`          | `<frozen importlib._bootstrap>:1209`          |

#### Callers

Callers with the largest change in contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `shift` (`./blib2to3/pgen2/parse.py:361`)

|  Change |  Delta |      % |          Size | Allocations | Caller      | Location                              |
| ------: | -----: | -----: | ------------: | ----------: | ----------- | ------------------------------------- |
| +133.3% | +4 MiB | 100.0% | 3 MiB → 7 MiB |       3 → 7 | `_addtoken` | `./blib2to3/pgen2/parse.py:290 → 278` |

##### `addtoken` (`./blib2to3/pgen2/parse.py:230`)

| Change |  Delta |      % |              Size | Allocations | Caller         | Location                         |
| -----: | -----: | -----: | ----------------: | ----------: | -------------- | -------------------------------- |
| +33.2% | +3 MiB | 100.0% | 9.04 MiB → 12 MiB |     16 → 19 | `parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `convert` (`./blib2to3/pytree.py:475`)

|  Change |  Delta |             % |          Size | Allocations | Caller  | Location                              |
| ------: | -----: | ------------: | ------------: | ----------: | ------- | ------------------------------------- |
| +100.0% | +3 MiB | 60.0% → 85.7% | 3 MiB → 6 MiB |       3 → 6 | `shift` | `./blib2to3/pgen2/parse.py:373 → 361` |
|  -49.9% | -1 MiB | 40.0% → 14.3% | 2 MiB → 1 MiB |       6 → 5 | `pop`   | `./blib2to3/pgen2/parse.py:398 → 386` |

##### `__new__` (`./blib2to3/pytree.py:70`)

| Change |  Delta |      % |          Size | Allocations | Caller    | Location                         |
| -----: | -----: | -----: | ------------: | ----------: | --------- | -------------------------------- |
| +66.7% | +2 MiB | 100.0% | 3 MiB → 5 MiB |       3 → 5 | `convert` | `./blib2to3/pytree.py:486 → 475` |

##### `_code` (`/usr/lib/python3.11/re/_compiler.py:571`)

|    Change |  Delta |      % |               Size | Allocations | Caller    | Location                                  |
| --------: | -----: | -----: | -----------------: | ----------: | --------- | ----------------------------------------- |
| +10781.2% | +1 MiB | 100.0% | 9.5 KiB → 1.01 MiB |       6 → 7 | `compile` | `/usr/lib/python3.11/re/_compiler.py:738` |

##### `_compile` (`/usr/lib/python3.11/re/_compiler.py:37`)

|    Change |  Delta |      % |             Size | Allocations | Caller     | Location                                  |
| --------: | -----: | -----: | ---------------: | ----------: | ---------- | ----------------------------------------- |
| +42077.7% | +1 MiB | 100.0% | 2.43 KiB → 1 MiB |       2 → 3 | `_compile` | `/usr/lib/python3.11/re/_compiler.py:37`  |
| +42077.7% | +1 MiB | 100.0% | 2.43 KiB → 1 MiB |       2 → 3 | `_code`    | `/usr/lib/python3.11/re/_compiler.py:571` |

##### `_addtoken` (`./blib2to3/pgen2/parse.py:278`)

| Change |  Delta |      % |           Size | Allocations | Caller     | Location                              |
| -----: | -----: | -----: | -------------: | ----------: | ---------- | ------------------------------------- |
| +11.1% | +1 MiB | 100.0% | 9 MiB → 10 MiB |     13 → 14 | `addtoken` | `./blib2to3/pgen2/parse.py:242 → 230` |

##### `visit_STRING` (`./black/linegen.py:413`)

|  Change |  Delta |      % |               Size | Allocations | Caller  | Location                     |
| ------: | -----: | -----: | -----------------: | ----------: | ------- | ---------------------------- |
| +146.6% | +1 MiB | 100.0% | 698 KiB → 1.68 MiB |   900 → 901 | `visit` | `./black/nodes.py:163 → 152` |

##### `normalize_invisible_parens` (`./black/linegen.py:1344`)

|    Change |  Delta |      % |             Size | Allocations | Caller       | Location                 |
| --------: | -----: | -----: | ---------------: | ----------: | ------------ | ------------------------ |
| +88712.0% | +1 MiB | 100.0% | 1.15 KiB → 1 MiB |       1 → 2 | `visit_stmt` | `./black/linegen.py:199` |

##### `bracket_split_build_line` (`./black/linegen.py:1123`)

|     Change |  Delta |      % |          Size | Allocations | Caller                    | Location                 |
| ---------: | -----: | -----: | ------------: | ----------: | ------------------------- | ------------------------ |
| +169672.5% | +1 MiB | 100.0% | 618 B → 1 MiB |       1 → 2 | `_first_right_hand_split` | `./black/linegen.py:829` |

##### `_maybe_split_omitting_optional_parens` (`./black/linegen.py:932`)

|     Change |  Delta |      % |            Size | Allocations | Caller             | Location                 |
| ---------: | -----: | -----: | --------------: | ----------: | ------------------ | ------------------------ |
| +104857.6% | +1 MiB | 100.0% | 1,000 B → 1 MiB |       1 → 2 | `right_hand_split` | `./black/linegen.py:809` |

##### `changed` (`./blib2to3/pytree.py:160`)

| Change |  Delta |             % |          Size | Allocations | Caller    | Location                         |
| -----: | -----: | ------------: | ------------: | ----------: | --------- | -------------------------------- |
| +75.0% | +3 MiB | 57.1% → 87.5% | 4 MiB → 7 MiB |       4 → 7 | `changed` | `./blib2to3/pytree.py:171 → 160` |
| +14.3% | +1 MiB |        100.0% | 7 MiB → 8 MiB |       7 → 8 | `prefix`  | `./blib2to3/pytree.py:480 → 469` |

##### `prefix` (`./blib2to3/pytree.py:469`)

| Change |  Delta |            % |        Size | Allocations | Caller   | Location                   |
| -----: | -----: | -----------: | ----------: | ----------: | -------- | -------------------------- |
|    new | +1 MiB | 0.0% → 12.5% | 0 B → 1 MiB |       0 → 1 | `prefix` | `./blib2to3/pytree.py:318` |

##### `prefix` (`./blib2to3/pytree.py:318`)

| Change |  Delta |             % |        Size | Allocations | Caller                | Location               |
| -----: | -----: | ------------: | ----------: | ----------: | --------------------- | ---------------------- |
|    new | +1 MiB | 0.0% → 100.0% | 0 B → 1 MiB |       0 → 1 | `wrap_in_parentheses` | `./black/nodes.py:930` |

##### `generate_comments` (`./black/comments.py:52`)

| Change |  Delta |      % |           Size | Allocations | Caller          | Location                 |
| -----: | -----: | -----: | -------------: | ----------: | --------------- | ------------------------ |
| +11.1% | +1 MiB | 100.0% | 9 MiB → 10 MiB |      9 → 10 | `visit_default` | `./black/linegen.py:134` |

##### `_stringify_ast` (`./black/parsing.py:182`)

|  Change |  Delta |      % |          Size | Allocations | Caller                           | Location                          |
| ------: | -----: | -----: | ------------: | ----------: | -------------------------------- | --------------------------------- |
| +100.0% | +1 MiB | 100.0% | 1 MiB → 2 MiB |       1 → 2 | `_stringify_ast_with_new_parent` | `./black/parsing.py:166 → 174`    |
| +100.0% | +1 MiB | 100.0% | 1 MiB → 2 MiB |       1 → 2 | `assert_equivalent`              | `./black/__init__.py:1524 → 1510` |

##### `_stringify_ast_with_new_parent` (`./black/parsing.py:174`)

|  Change |  Delta |      % |          Size | Allocations | Caller           | Location                       |
| ------: | -----: | -----: | ------------: | ----------: | ---------------- | ------------------------------ |
| +100.0% | +1 MiB | 100.0% | 1 MiB → 2 MiB |       1 → 2 | `_stringify_ast` | `./black/parsing.py:174 → 182` |

##### `update_sibling_maps` (`./blib2to3/pytree.py:358`)

|  Change |  Delta |      % |               Size | Allocations | Caller         | Location                         |
| ------: | -----: | -----: | -----------------: | ----------: | -------------- | -------------------------------- |
| +703.4% | +1 MiB | 100.0% | 146 KiB → 1.14 MiB |   195 → 196 | `prev_sibling` | `./blib2to3/pytree.py:207 → 196` |

##### `prev_sibling` (`./blib2to3/pytree.py:196`)

|   Change |  Delta |             % |                Size | Allocations | Caller           | Location                     |
| -------: | -----: | ------------: | ------------------: | ----------: | ---------------- | ---------------------------- |
| +2719.3% | +1 MiB | 25.9% → 90.8% | 37.7 KiB → 1.04 MiB |     66 → 67 | `preceding_leaf` | `./black/nodes.py:441 → 436` |

##### `whitespace` (`./black/nodes.py:183`)

|   Change |  Delta |      % |                Size | Allocations | Caller   | Location                   |
| -------: | -----: | -----: | ------------------: | ----------: | -------- | -------------------------- |
| +1838.6% | +1 MiB | 100.0% | 55.7 KiB → 1.05 MiB |     89 → 90 | `append` | `./black/lines.py:63 → 52` |

##### `preceding_leaf` (`./black/nodes.py:436`)

|   Change |  Delta |      % |                Size | Allocations | Caller       | Location                     |
| -------: | -----: | -----: | ------------------: | ----------: | ------------ | ---------------------------- |
| +2719.3% | +1 MiB | 100.0% | 37.7 KiB → 1.04 MiB |     66 → 67 | `whitespace` | `./black/nodes.py:194 → 183` |

##### `comments_after` (`./black/lines.py:418`)

| Change |  Delta |             % |        Size | Allocations | Caller                     | Location                  |
| -----: | -----: | ------------: | ----------: | ----------: | -------------------------- | ------------------------- |
|    new | +1 MiB | 0.0% → 100.0% | 0 B → 1 MiB |       0 → 1 | `bracket_split_build_line` | `./black/linegen.py:1123` |

##### `replace` (`/usr/lib/python3.11/dataclasses.py:1443`)

| Change |  Delta |             % |        Size | Allocations | Caller                                  | Location                 |
| -----: | -----: | ------------: | ----------: | ----------: | --------------------------------------- | ------------------------ |
|    new | +1 MiB | 0.0% → 100.0% | 0 B → 1 MiB |       0 → 1 | `_maybe_split_omitting_optional_parens` | `./black/linegen.py:932` |

##### `__setattr__` (`/usr/lib/python3.11/enum.py:831`)

| Change |      Delta |             % |                Size | Allocations | Caller    | Location                          |
| -----: | ---------: | ------------: | ------------------: | ----------: | --------- | --------------------------------- |
| +66.0% | +1.484 KiB | 33.4% → 45.4% | 2.25 KiB → 3.73 KiB |       3 → 4 | `__new__` | `/usr/lib/python3.11/enum.py:488` |

##### `__new__` (`/usr/lib/python3.11/enum.py:488`)

| Change |  Delta |             % |                Size | Allocations | Caller     | Location            |
| -----: | -----: | ------------: | ------------------: | ----------: | ---------- | ------------------- |
|  +6.8% | +752 B | 34.4% → 35.9% | 10.8 KiB → 11.5 KiB |          13 | `<module>` | `./black/mode.py:1` |

##### `_run_code` (`<frozen runpy>:65`)

| Change |  Delta |      % |     Size | Allocations | Caller             | Location            |
| -----: | -----: | -----: | -------: | ----------: | ------------------ | ------------------- |
|    ~0% | +222 B | 100.0% | 55.7 MiB |      21,202 | `_run_module_code` | `<frozen runpy>:91` |

##### `_run_module_code` (`<frozen runpy>:91`)

| Change |  Delta |      % |     Size | Allocations | Caller       | Location             |
| -----: | -----: | -----: | -------: | ----------: | ------------ | -------------------- |
|    ~0% | +222 B | 100.0% | 55.7 MiB |      21,202 | `run_module` | `<frozen runpy>:201` |

##### `visit_simple_stmt` (`./black/linegen.py:295`)

| Change |      Delta |      % |                Size |     Allocations | Caller  | Location                     |
| -----: | ---------: | -----: | ------------------: | --------------: | ------- | ---------------------------- |
| -13.9% | -3.999 MiB | 100.0% | 28.8 MiB → 24.8 MiB | 13,407 → 13,403 | `visit` | `./black/nodes.py:163 → 152` |

##### `__next__` (`./blib2to3/pgen2/driver.py:80`)

| Change |  Delta |      % |                Size | Allocations | Caller         | Location                         |
| -----: | -----: | -----: | ------------------: | ----------: | -------------- | -------------------------------- |
| -99.7% | -3 MiB | 100.0% | 3.01 MiB → 8.27 KiB |       4 → 1 | `parse_tokens` | `./blib2to3/pgen2/driver.py:114` |

##### `generate_tokens` (`./blib2to3/pgen2/tokenize.py:565`)

|  Change |  Delta |             % |        Size | Allocations | Caller     | Location                        |
| ------: | -----: | ------------: | ----------: | ----------: | ---------- | ------------------------------- |
| removed | -3 MiB | 100.0% → 0.0% | 3 MiB → 0 B |       3 → 0 | `__next__` | `./blib2to3/pgen2/driver.py:80` |

##### `mark` (`./black/brackets.py:70`)

| Change |  Delta |      % |                Size |     Allocations | Caller   | Location                   |
| -----: | -----: | -----: | ------------------: | --------------: | -------- | -------------------------- |
| -14.1% | -3 MiB | 100.0% | 21.2 MiB → 18.2 MiB | 20,793 → 20,790 | `append` | `./black/lines.py:63 → 52` |

##### `is_split_before_delimiter` (`./black/brackets.py:232`)

|  Change |  Delta |             % |        Size | Allocations | Caller | Location                 |
| ------: | -----: | ------------: | ----------: | ----------: | ------ | ------------------------ |
| removed | -3 MiB | 100.0% → 0.0% | 3 MiB → 0 B |       3 → 0 | `mark` | `./black/brackets.py:70` |

##### `__init__` (`<string>:2`)

|  Change |  Delta |             % |        Size | Allocations | Caller     | Location                 |
| ------: | -----: | ------------: | ----------: | ----------: | ---------- | ------------------------ |
| removed | -2 MiB | 100.0% → 0.0% | 2 MiB → 0 B |       2 → 0 | `__init__` | `<string>:2`             |
| removed | -2 MiB | 100.0% → 0.0% | 2 MiB → 0 B |       2 → 0 | `line`     | `./black/linegen.py:109` |

##### `line` (`./black/linegen.py:109`)

|  Change |  Delta |            % |        Size | Allocations | Caller              | Location                 |
| ------: | -----: | -----------: | ----------: | ----------: | ------------------- | ------------------------ |
| removed | -1 MiB | 50.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `visit_stmt`        | `./black/linegen.py:199` |
| removed | -1 MiB | 50.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `visit_simple_stmt` | `./black/linegen.py:295` |

##### `append` (`./black/lines.py:52`)

| Change |      Delta |      % |                Size |     Allocations | Caller          | Location                 |
| -----: | ---------: | -----: | ------------------: | --------------: | --------------- | ------------------------ |
|  -9.0% | -1.999 MiB | 100.0% | 22.3 MiB → 20.3 MiB | 20,887 → 20,885 | `visit_default` | `./black/linegen.py:134` |

##### `parse` (`/usr/lib/python3.11/re/_parser.py:970`)

| Change |  Delta |      % |                Size | Allocations | Caller    | Location                                  |
| -----: | -----: | -----: | ------------------: | ----------: | --------- | ----------------------------------------- |
| -98.6% | -1 MiB | 100.0% | 1.01 MiB → 14.4 KiB |       6 → 5 | `compile` | `/usr/lib/python3.11/re/_compiler.py:738` |

##### `_parse_sub` (`/usr/lib/python3.11/re/_parser.py:447`)

| Change |  Delta |             % |                Size | Allocations | Caller   | Location                                |
| -----: | -----: | ------------: | ------------------: | ----------: | -------- | --------------------------------------- |
| -98.7% | -1 MiB |        100.0% | 1.01 MiB → 13.6 KiB |       5 → 4 | `parse`  | `/usr/lib/python3.11/re/_parser.py:970` |
| -99.8% | -1 MiB | 98.9% → 14.0% |     1 MiB → 1.9 KiB |       2 → 1 | `_parse` | `/usr/lib/python3.11/re/_parser.py:507` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py:507`)

| Change |  Delta |      % |                Size | Allocations | Caller       | Location                                |
| -----: | -----: | -----: | ------------------: | ----------: | ------------ | --------------------------------------- |
| -99.5% | -1 MiB | 100.0% | 1.01 MiB → 5.61 KiB |       4 → 3 | `_parse_sub` | `/usr/lib/python3.11/re/_parser.py:447` |

##### `__init__` (`/usr/lib/python3.11/re/_parser.py:109`)

|  Change |  Delta |             % |        Size | Allocations | Caller   | Location                                |
| ------: | -----: | ------------: | ----------: | ----------: | -------- | --------------------------------------- |
| removed | -1 MiB | 100.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `_parse` | `/usr/lib/python3.11/re/_parser.py:507` |

##### `pop` (`./blib2to3/pgen2/parse.py:386`)

| Change |  Delta |      % |          Size | Allocations | Caller      | Location                              |
| -----: | -----: | -----: | ------------: | ----------: | ----------- | ------------------------------------- |
| -25.0% | -1 MiB | 100.0% | 4 MiB → 3 MiB |       8 → 7 | `_addtoken` | `./blib2to3/pgen2/parse.py:290 → 278` |

##### `push` (`./blib2to3/pgen2/parse.py:386`)

|  Change |  Delta |             % |        Size | Allocations | Caller      | Location                        |
| ------: | -----: | ------------: | ----------: | ----------: | ----------- | ------------------------------- |
| removed | -1 MiB | 100.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `_addtoken` | `./blib2to3/pgen2/parse.py:290` |

##### `__str__` (`./black/lines.py:490`)

|  Change |  Delta |             % |        Size | Allocations | Caller             | Location                   |
| ------: | -----: | ------------: | ----------: | ----------: | ------------------ | -------------------------- |
| removed | -1 MiB | 100.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `_format_str_once` | `./black/__init__.py:1236` |

##### `visit_funcdef` (`./black/linegen.py:254`)

| Change |  Delta |      % |                Size |     Allocations | Caller  | Location                     |
| -----: | -----: | -----: | ------------------: | --------------: | ------- | ---------------------------- |
|  -2.8% | -1 MiB | 100.0% | 35.8 MiB → 34.8 MiB | 20,273 → 20,272 | `visit` | `./black/nodes.py:163 → 152` |

##### `pre_order` (`./blib2to3/pytree.py:314`)

|  Change |  Delta |             % |        Size | Allocations | Caller                 | Location               |
| ------: | -----: | ------------: | ----------: | ----------: | ---------------------- | ---------------------- |
| removed | -1 MiB | 100.0% → 0.0% | 1 MiB → 0 B |       1 → 0 | `is_complex_subscript` | `./black/lines.py:441` |

##### `parse` (`/usr/lib/python3.11/ast.py:33`)

| Change |  Delta |      % |                Size | Allocations | Caller                  | Location                       |
| -----: | -----: | -----: | ------------------: | ----------: | ----------------------- | ------------------------------ |
| -33.3% | -1 MiB | 100.0% | 3.01 MiB → 2.01 MiB |       4 → 3 | `_parse_single_version` | `./black/parsing.py:117 → 125` |

##### `_parse_single_version` (`./black/parsing.py:125`)

| Change |  Delta |      % |                Size | Allocations | Caller      | Location                       |
| -----: | -----: | -----: | ------------------: | ----------: | ----------- | ------------------------------ |
| -33.3% | -1 MiB | 100.0% | 3.01 MiB → 2.01 MiB |       4 → 3 | `parse_ast` | `./black/parsing.py:129 → 137` |

##### `parse_ast` (`./black/parsing.py:137`)

| Change |  Delta |      % |                Size | Allocations | Caller              | Location                          |
| -----: | -----: | -----: | ------------------: | ----------: | ------------------- | --------------------------------- |
| -33.3% | -1 MiB | 100.0% | 3.01 MiB → 2.01 MiB |       4 → 3 | `assert_equivalent` | `./black/__init__.py:1524 → 1510` |

##### `<module>` (`./black/linegen.py:1`)

| Change |      Delta |      % |              Size | Allocations | Caller                      | Location                            |
| -----: | ---------: | -----: | ----------------: | ----------: | --------------------------- | ----------------------------------- |
|  -1.3% | -1.703 KiB | 100.0% | 133 KiB → 131 KiB |         138 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233` |

##### `<module>` (`./black/trans.py:1`)

| Change |      Delta |      % |              Size | Allocations | Caller                      | Location                            |
| -----: | ---------: | -----: | ----------------: | ----------: | --------------------------- | ----------------------------------- |
|  -5.3% | -1.703 KiB | 100.0% | 32 KiB → 30.3 KiB |          32 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233` |

##### `<module>` (`./black/__init__.py:1`)

| Change |     Delta |      % |     Size | Allocations | Caller                      | Location                            |
| -----: | --------: | -----: | -------: | ----------: | --------------------------- | ----------------------------------- |
|    ~0% | -1.46 KiB | 100.0% | 4.21 MiB |       1,239 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233` |

##### `<module>` (`./black/ranges.py:1`)

| Change |  Delta |      % |                Size | Allocations | Caller                      | Location                            |
| -----: | -----: | -----: | ------------------: | ----------: | --------------------------- | ----------------------------------- |
| -15.1% | -752 B | 100.0% | 4.86 KiB → 4.13 KiB |           5 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233` |

##### `_rhs` (`./black/linegen.py:650`)

| Change |  Delta |      % |     Size | Allocations | Caller            | Location                         |
| -----: | -----: | -----: | -------: | ----------: | ----------------- | -------------------------------- |
|    ~0% | -274 B | 100.0% | 2.01 MiB |           8 | `run_transformer` | `./black/linegen.py:1755 → 1771` |

##### `_get_module_details` (`<frozen runpy>:105`)

| Change |      Delta |      % |                Size |   Allocations | Caller                | Location             |
| -----: | ---------: | -----: | ------------------: | ------------: | --------------------- | -------------------- |
|    ~0% | -1.918 KiB | 100.0% | 4.26 MiB → 4.25 MiB | 1,281 → 1,280 | `run_module`          | `<frozen runpy>:201` |
|    ~0% | -1.918 KiB |  99.9% |            4.25 MiB | 1,274 → 1,273 | `_get_module_details` | `<frozen runpy>:105` |

##### `_find_and_load` (`<frozen importlib._bootstrap>:1167`)

| Change |      Delta |             % |                Size |   Allocations | Caller                | Location                |
| -----: | ---------: | ------------: | ------------------: | ------------: | --------------------- | ----------------------- |
|    ~0% | -1.918 KiB |        100.0% |            4.25 MiB | 1,274 → 1,273 | `_get_module_details` | `<frozen runpy>:105`    |
|  -1.4% | -1.703 KiB |          2.8% |   124 KiB → 122 KiB |           130 | `<module>`            | `./black/linegen.py:1`  |
|    ~0% |  -1.46 KiB |         97.9% |            4.16 MiB |         1,194 | `<module>`            | `./black/__init__.py:1` |
|  +2.8% |     +837 B |          0.7% | 28.9 KiB → 29.7 KiB |            33 | `<module>`            | `./black/cache.py:1`    |
|  +0.1% |     +794 B | 28.3% → 28.4% |             1.2 MiB |     216 → 217 | `<module>`            | `./black/files.py:1`    |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>:1122`)

| Change |      Delta |      % |     Size |   Allocations | Caller           | Location                             |
| -----: | ---------: | -----: | -------: | ------------: | ---------------- | ------------------------------------ |
|    ~0% | -1.918 KiB | 100.0% | 4.25 MiB | 1,272 → 1,271 | `_find_and_load` | `<frozen importlib._bootstrap>:1167` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>:666`)

| Change |      Delta |      % |     Size |   Allocations | Caller                    | Location                             |
| -----: | ---------: | -----: | -------: | ------------: | ------------------------- | ------------------------------------ |
|    ~0% | -1.918 KiB | 100.0% | 4.25 MiB | 1,271 → 1,270 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>:1122` |

##### `exec_module` (`<frozen importlib._bootstrap_external>:934`)

| Change |      Delta |      % |                Size |   Allocations | Caller           | Location                            |
| -----: | ---------: | -----: | ------------------: | ------------: | ---------------- | ----------------------------------- |
|    ~0% | -1.918 KiB | 100.0% | 4.25 MiB → 4.24 MiB | 1,269 → 1,268 | `_load_unlocked` | `<frozen importlib._bootstrap>:666` |

##### `run_module` (`<frozen runpy>:201`)

| Change |      Delta |      % |     Size |     Allocations | Caller         | Location                                                         |
| -----: | ---------: | -----: | -------: | --------------: | -------------- | ---------------------------------------------------------------- |
|    ~0% | -1.702 KiB | 100.0% | 59.9 MiB | 22,484 → 22,483 | `_run_tracker` | `/venv13/lib/python3.11/site-packages/memray/commands/run.py:40` |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`)

| Change |     Delta |      % |     Size | Allocations | Caller             | Location                                     |
| -----: | --------: | -----: | -------: | ----------: | ------------------ | -------------------------------------------- |
|    ~0% | -1.46 KiB | 100.0% | 4.21 MiB |       1,239 | `exec_module`      | `<frozen importlib._bootstrap_external>:934` |
|    ~0% |      -8 B |  31.0% |  1.3 MiB |         318 | `_handle_fromlist` | `<frozen importlib._bootstrap>:1209`         |

##### `_compile_bytecode` (`<frozen importlib._bootstrap_external>:727`)

| Change |  Delta |      % |     Size | Allocations | Caller     | Location                                      |
| -----: | -----: | -----: | -------: | ----------: | ---------- | --------------------------------------------- |
|    ~0% | -213 B | 100.0% | 2.54 MiB |   604 → 603 | `get_code` | `<frozen importlib._bootstrap_external>:1007` |

##### `get_code` (`<frozen importlib._bootstrap_external>:1007`)

| Change |  Delta |      % |     Size | Allocations | Caller        | Location                                     |
| -----: | -----: | -----: | -------: | ----------: | ------------- | -------------------------------------------- |
|    ~0% | -213 B | 100.0% | 2.54 MiB |   604 → 603 | `exec_module` | `<frozen importlib._bootstrap_external>:934` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>:1209`)

| Change | Delta |    % |    Size | Allocations | Caller     | Location                 |
| -----: | ----: | ---: | ------: | ----------: | ---------- | ------------------------ |
|    ~0% |  -8 B | 9.2% | 123 KiB |         114 | `<module>` | `./black/nodes.py:1`     |
|    ~0% |  -8 B | 8.5% | 114 KiB |         105 | `<module>` | `./blib2to3/pygram.py:1` |

#### Callees

Callees with the largest change in contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `shift` (`./blib2to3/pgen2/parse.py:361`)

|  Change |  Delta |              % |          Size | Allocations | Callee    | Location                         |
| ------: | -----: | -------------: | ------------: | ----------: | --------- | -------------------------------- |
| +100.0% | +3 MiB | 100.0% → 85.7% | 3 MiB → 6 MiB |       3 → 6 | `convert` | `./blib2to3/pytree.py:486 → 475` |

##### `addtoken` (`./blib2to3/pgen2/parse.py:230`)

| Change |  Delta |             % |           Size | Allocations | Callee      | Location                              |
| -----: | -----: | ------------: | -------------: | ----------: | ----------- | ------------------------------------- |
| +11.1% | +1 MiB | 99.6% → 83.1% | 9 MiB → 10 MiB |     13 → 14 | `_addtoken` | `./blib2to3/pgen2/parse.py:290 → 278` |

##### `convert` (`./blib2to3/pytree.py:475`)

| Change |  Delta |             % |          Size | Allocations | Callee    | Location                       |
| -----: | -----: | ------------: | ------------: | ----------: | --------- | ------------------------------ |
| +66.7% | +2 MiB | 60.0% → 71.4% | 3 MiB → 5 MiB |       3 → 5 | `__new__` | `./blib2to3/pytree.py:81 → 70` |

##### `_code` (`/usr/lib/python3.11/re/_compiler.py:571`)

|    Change |  Delta |             % |             Size | Allocations | Callee     | Location                                 |
| --------: | -----: | ------------: | ---------------: | ----------: | ---------- | ---------------------------------------- |
| +42077.7% | +1 MiB | 25.6% → 99.3% | 2.43 KiB → 1 MiB |       2 → 3 | `_compile` | `/usr/lib/python3.11/re/_compiler.py:37` |

##### `_compile` (`/usr/lib/python3.11/re/_compiler.py:37`)

|    Change |  Delta |      % |             Size | Allocations | Callee     | Location                                 |
| --------: | -----: | -----: | ---------------: | ----------: | ---------- | ---------------------------------------- |
| +42077.7% | +1 MiB | 100.0% | 2.43 KiB → 1 MiB |       2 → 3 | `_compile` | `/usr/lib/python3.11/re/_compiler.py:37` |

##### `_addtoken` (`./blib2to3/pgen2/parse.py:278`)

|  Change |  Delta |             % |          Size | Allocations | Callee  | Location                              |
| ------: | -----: | ------------: | ------------: | ----------: | ------- | ------------------------------------- |
| +133.3% | +4 MiB | 33.3% → 70.0% | 3 MiB → 7 MiB |       3 → 7 | `shift` | `./blib2to3/pgen2/parse.py:373 → 361` |
|  -25.0% | -1 MiB | 44.5% → 30.0% | 4 MiB → 3 MiB |       8 → 7 | `pop`   | `./blib2to3/pgen2/parse.py:398 → 386` |
| removed | -1 MiB |  11.1% → 0.0% |   1 MiB → 0 B |       1 → 0 | `push`  | `./blib2to3/pgen2/parse.py:386`       |

##### `normalize_invisible_parens` (`./black/linegen.py:1344`)

| Change |  Delta |            % |        Size | Allocations | Callee                | Location               |
| -----: | -----: | -----------: | ----------: | ----------: | --------------------- | ---------------------- |
|    new | +1 MiB | 0.0% → 99.9% | 0 B → 1 MiB |       0 → 1 | `wrap_in_parentheses` | `./black/nodes.py:930` |

##### `bracket_split_build_line` (`./black/linegen.py:1123`)

| Change |  Delta |            % |        Size | Allocations | Callee           | Location               |
| -----: | -----: | -----------: | ----------: | ----------: | ---------------- | ---------------------- |
|    new | +1 MiB | 0.0% → 99.9% | 0 B → 1 MiB |       0 → 1 | `comments_after` | `./black/lines.py:418` |

##### `_maybe_split_omitting_optional_parens` (`./black/linegen.py:932`)

| Change |  Delta |            % |        Size | Allocations | Callee    | Location                                  |
| -----: | -----: | -----------: | ----------: | ----------: | --------- | ----------------------------------------- |
|    new | +1 MiB | 0.0% → 99.9% | 0 B → 1 MiB |       0 → 1 | `replace` | `/usr/lib/python3.11/dataclasses.py:1443` |

##### `changed` (`./blib2to3/pytree.py:160`)

| Change |  Delta |             % |          Size | Allocations | Callee    | Location                         |
| -----: | -----: | ------------: | ------------: | ----------: | --------- | -------------------------------- |
| +75.0% | +3 MiB | 57.1% → 87.5% | 4 MiB → 7 MiB |       4 → 7 | `changed` | `./blib2to3/pytree.py:171 → 160` |

##### `prefix` (`./blib2to3/pytree.py:469`)

| Change |  Delta |      % |          Size | Allocations | Callee    | Location                         |
| -----: | -----: | -----: | ------------: | ----------: | --------- | -------------------------------- |
| +14.3% | +1 MiB | 100.0% | 7 MiB → 8 MiB |       7 → 8 | `changed` | `./blib2to3/pytree.py:171 → 160` |

##### `prefix` (`./blib2to3/pytree.py:318`)

| Change |  Delta |             % |        Size | Allocations | Callee   | Location                   |
| -----: | -----: | ------------: | ----------: | ----------: | -------- | -------------------------- |
|    new | +1 MiB | 0.0% → 100.0% | 0 B → 1 MiB |       0 → 1 | `prefix` | `./blib2to3/pytree.py:469` |

##### `_stringify_ast` (`./black/parsing.py:182`)

|  Change |  Delta |      % |          Size | Allocations | Callee                           | Location                       |
| ------: | -----: | -----: | ------------: | ----------: | -------------------------------- | ------------------------------ |
| +100.0% | +1 MiB | 100.0% | 1 MiB → 2 MiB |       1 → 2 | `_stringify_ast_with_new_parent` | `./black/parsing.py:166 → 174` |

##### `_stringify_ast_with_new_parent` (`./black/parsing.py:174`)

|  Change |  Delta |      % |          Size | Allocations | Callee           | Location                       |
| ------: | -----: | -----: | ------------: | ----------: | ---------------- | ------------------------------ |
| +100.0% | +1 MiB | 100.0% | 1 MiB → 2 MiB |       1 → 2 | `_stringify_ast` | `./black/parsing.py:174 → 182` |

##### `prev_sibling` (`./blib2to3/pytree.py:196`)

|  Change |  Delta |      % |               Size | Allocations | Callee                | Location                         |
| ------: | -----: | -----: | -----------------: | ----------: | --------------------- | -------------------------------- |
| +703.4% | +1 MiB | 100.0% | 146 KiB → 1.14 MiB |   195 → 196 | `update_sibling_maps` | `./blib2to3/pytree.py:369 → 358` |

##### `whitespace` (`./black/nodes.py:183`)

|   Change |  Delta |             % |                Size | Allocations | Callee           | Location                     |
| -------: | -----: | ------------: | ------------------: | ----------: | ---------------- | ---------------------------- |
| +2719.3% | +1 MiB | 67.6% → 98.3% | 37.7 KiB → 1.04 MiB |     66 → 67 | `preceding_leaf` | `./black/nodes.py:441 → 436` |

##### `preceding_leaf` (`./black/nodes.py:436`)

|   Change |  Delta |      % |                Size | Allocations | Callee         | Location                         |
| -------: | -----: | -----: | ------------------: | ----------: | -------------- | -------------------------------- |
| +2719.3% | +1 MiB | 100.0% | 37.7 KiB → 1.04 MiB |     66 → 67 | `prev_sibling` | `./blib2to3/pytree.py:207 → 196` |

##### `__new__` (`/usr/lib/python3.11/enum.py:488`)

| Change |      Delta |            % |                Size | Allocations | Callee        | Location                          |
| -----: | ---------: | -----------: | ------------------: | ----------: | ------------- | --------------------------------- |
| +66.0% | +1.484 KiB | 7.2% → 11.6% | 2.25 KiB → 3.73 KiB |       3 → 4 | `__setattr__` | `/usr/lib/python3.11/enum.py:831` |

##### `_run_code` (`<frozen runpy>:65`)

| Change |  Delta |      % |     Size | Allocations | Callee     | Location                |
| -----: | -----: | -----: | -------: | ----------: | ---------- | ----------------------- |
|    ~0% | +222 B | 100.0% | 55.7 MiB |      21,202 | `<module>` | `./black/__main__.py:1` |

##### `_run_module_code` (`<frozen runpy>:91`)

| Change |  Delta |      % |     Size | Allocations | Callee      | Location            |
| -----: | -----: | -----: | -------: | ----------: | ----------- | ------------------- |
|    ~0% | +222 B | 100.0% | 55.7 MiB |      21,202 | `_run_code` | `<frozen runpy>:65` |

##### `visit_simple_stmt` (`./black/linegen.py:295`)

|  Change |      Delta |              % |                Size |     Allocations | Callee          | Location                 |
| ------: | ---------: | -------------: | ------------------: | --------------: | --------------- | ------------------------ |
|  -10.8% | -2.999 MiB | 96.5% → 100.0% | 27.8 MiB → 24.8 MiB | 13,406 → 13,403 | `visit_default` | `./black/linegen.py:134` |
| removed |     -1 MiB |    3.5% → 0.0% |         1 MiB → 0 B |           1 → 0 | `line`          | `./black/linegen.py:109` |

##### `__next__` (`./blib2to3/pgen2/driver.py:80`)

|  Change |  Delta |            % |        Size | Allocations | Callee            | Location                           |
| ------: | -----: | -----------: | ----------: | ----------: | ----------------- | ---------------------------------- |
| removed | -3 MiB | 99.7% → 0.0% | 3 MiB → 0 B |       3 → 0 | `generate_tokens` | `./blib2to3/pgen2/tokenize.py:565` |

##### `mark` (`./black/brackets.py:70`)

|  Change |  Delta |            % |        Size | Allocations | Callee                      | Location                  |
| ------: | -----: | -----------: | ----------: | ----------: | --------------------------- | ------------------------- |
| removed | -3 MiB | 14.1% → 0.0% | 3 MiB → 0 B |       3 → 0 | `is_split_before_delimiter` | `./black/brackets.py:232` |

##### `__init__` (`<string>:2`)

|  Change |  Delta |             % |        Size | Allocations | Callee     | Location     |
| ------: | -----: | ------------: | ----------: | ----------: | ---------- | ------------ |
| removed | -2 MiB | 100.0% → 0.0% | 2 MiB → 0 B |       2 → 0 | `__init__` | `<string>:2` |

##### `line` (`./black/linegen.py:109`)

|  Change |  Delta |             % |        Size | Allocations | Callee     | Location     |
| ------: | -----: | ------------: | ----------: | ----------: | ---------- | ------------ |
| removed | -2 MiB | 100.0% → 0.0% | 2 MiB → 0 B |       2 → 0 | `__init__` | `<string>:2` |

##### `append` (`./black/lines.py:52`)

|   Change |  Delta |             % |                Size |     Allocations | Callee       | Location                     |
| -------: | -----: | ------------: | ------------------: | --------------: | ------------ | ---------------------------- |
|   -14.1% | -3 MiB | 95.2% → 89.8% | 21.2 MiB → 18.2 MiB | 20,793 → 20,790 | `mark`       | `./black/brackets.py:70`     |
| +1838.6% | +1 MiB |   0.2% → 5.2% | 55.7 KiB → 1.05 MiB |         89 → 90 | `whitespace` | `./black/nodes.py:194 → 183` |

##### `parse` (`/usr/lib/python3.11/re/_parser.py:970`)

| Change |  Delta |             % |                Size | Allocations | Callee       | Location                                |
| -----: | -----: | ------------: | ------------------: | ----------: | ------------ | --------------------------------------- |
| -98.7% | -1 MiB | 99.9% → 94.4% | 1.01 MiB → 13.6 KiB |       5 → 4 | `_parse_sub` | `/usr/lib/python3.11/re/_parser.py:447` |

##### `_parse_sub` (`/usr/lib/python3.11/re/_parser.py:447`)

| Change |  Delta |             % |                Size | Allocations | Callee   | Location                                |
| -----: | -----: | ------------: | ------------------: | ----------: | -------- | --------------------------------------- |
| -99.5% | -1 MiB | 99.2% → 41.3% | 1.01 MiB → 5.61 KiB |       4 → 3 | `_parse` | `/usr/lib/python3.11/re/_parser.py:507` |

##### `_parse` (`/usr/lib/python3.11/re/_parser.py:507`)

|  Change |  Delta |             % |            Size | Allocations | Callee       | Location                                |
| ------: | -----: | ------------: | --------------: | ----------: | ------------ | --------------------------------------- |
| removed | -1 MiB |  99.5% → 0.0% |     1 MiB → 0 B |       1 → 0 | `__init__`   | `/usr/lib/python3.11/re/_parser.py:109` |
|  -99.8% | -1 MiB | 99.6% → 33.9% | 1 MiB → 1.9 KiB |       2 → 1 | `_parse_sub` | `/usr/lib/python3.11/re/_parser.py:447` |

##### `pop` (`./blib2to3/pgen2/parse.py:386`)

| Change |  Delta |             % |          Size | Allocations | Callee    | Location                         |
| -----: | -----: | ------------: | ------------: | ----------: | --------- | -------------------------------- |
| -49.9% | -1 MiB | 50.0% → 33.4% | 2 MiB → 1 MiB |       6 → 5 | `convert` | `./blib2to3/pytree.py:486 → 475` |

##### `visit_funcdef` (`./black/linegen.py:254`)

| Change |  Delta |      % |                Size |     Allocations | Callee  | Location                     |
| -----: | -----: | -----: | ------------------: | --------------: | ------- | ---------------------------- |
|  -2.8% | -1 MiB | 100.0% | 35.8 MiB → 34.8 MiB | 20,273 → 20,272 | `visit` | `./black/nodes.py:163 → 152` |

##### `_parse_single_version` (`./black/parsing.py:125`)

| Change |  Delta |      % |                Size | Allocations | Callee  | Location                        |
| -----: | -----: | -----: | ------------------: | ----------: | ------- | ------------------------------- |
| -33.3% | -1 MiB | 100.0% | 3.01 MiB → 2.01 MiB |       4 → 3 | `parse` | `/usr/lib/python3.11/ast.py:33` |

##### `parse_ast` (`./black/parsing.py:137`)

| Change |  Delta |      % |                Size | Allocations | Callee                  | Location                       |
| -----: | -----: | -----: | ------------------: | ----------: | ----------------------- | ------------------------------ |
| -33.3% | -1 MiB | 100.0% | 3.01 MiB → 2.01 MiB |       4 → 3 | `_parse_single_version` | `./black/parsing.py:117 → 125` |

##### `<module>` (`./black/linegen.py:1`)

| Change |      Delta |             % |              Size | Allocations | Callee           | Location                             |
| -----: | ---------: | ------------: | ----------------: | ----------: | ---------------- | ------------------------------------ |
|  -1.4% | -1.703 KiB | 93.2% → 93.1% | 124 KiB → 122 KiB |         130 | `_find_and_load` | `<frozen importlib._bootstrap>:1167` |

##### `<module>` (`./black/__init__.py:1`)

| Change |     Delta |     % |     Size | Allocations | Callee           | Location                             |
| -----: | --------: | ----: | -------: | ----------: | ---------------- | ------------------------------------ |
|    ~0% | -1.46 KiB | 98.7% | 4.16 MiB |       1,194 | `_find_and_load` | `<frozen importlib._bootstrap>:1167` |

##### `_rhs` (`./black/linegen.py:650`)

| Change |          Delta |             % |                Size | Allocations | Callee             | Location                 |
| -----: | -------------: | ------------: | ------------------: | ----------: | ------------------ | ------------------------ |
| +99.4% | +1,023.732 KiB | 50.1% → 99.9% | 1.01 MiB → 2.01 MiB |       6 → 7 | `right_hand_split` | `./black/linegen.py:809` |

##### `_get_module_details` (`<frozen runpy>:105`)

| Change |      Delta |     % |     Size |   Allocations | Callee                | Location                             |
| -----: | ---------: | ----: | -------: | ------------: | --------------------- | ------------------------------------ |
|    ~0% | -1.918 KiB | 99.9% | 4.25 MiB | 1,274 → 1,273 | `_find_and_load`      | `<frozen importlib._bootstrap>:1167` |
|    ~0% | -1.918 KiB | 99.9% | 4.25 MiB | 1,274 → 1,273 | `_get_module_details` | `<frozen runpy>:105`                 |

##### `_find_and_load` (`<frozen importlib._bootstrap>:1167`)

| Change |      Delta |      % |     Size |   Allocations | Callee                    | Location                             |
| -----: | ---------: | -----: | -------: | ------------: | ------------------------- | ------------------------------------ |
|    ~0% | -1.918 KiB | 100.0% | 4.25 MiB | 1,272 → 1,271 | `_find_and_load_unlocked` | `<frozen importlib._bootstrap>:1122` |

##### `_find_and_load_unlocked` (`<frozen importlib._bootstrap>:1122`)

| Change |      Delta |      % |     Size |   Allocations | Callee           | Location                            |
| -----: | ---------: | -----: | -------: | ------------: | ---------------- | ----------------------------------- |
|    ~0% | -1.918 KiB | 100.0% | 4.25 MiB | 1,271 → 1,270 | `_load_unlocked` | `<frozen importlib._bootstrap>:666` |

##### `_load_unlocked` (`<frozen importlib._bootstrap>:666`)

| Change |      Delta |      % |                Size |   Allocations | Callee        | Location                                     |
| -----: | ---------: | -----: | ------------------: | ------------: | ------------- | -------------------------------------------- |
|    ~0% | -1.918 KiB | 100.0% | 4.25 MiB → 4.24 MiB | 1,269 → 1,268 | `exec_module` | `<frozen importlib._bootstrap_external>:934` |

##### `exec_module` (`<frozen importlib._bootstrap_external>:934`)

| Change |     Delta |     % |     Size | Allocations | Callee                      | Location                                      |
| -----: | --------: | ----: | -------: | ----------: | --------------------------- | --------------------------------------------- |
|    ~0% | -1.46 KiB | 99.3% | 4.21 MiB |       1,239 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233`           |
|    ~0% |    -213 B | 59.8% | 2.54 MiB |   604 → 603 | `get_code`                  | `<frozen importlib._bootstrap_external>:1007` |

##### `run_module` (`<frozen runpy>:201`)

| Change |      Delta |     % |                Size |   Allocations | Callee                | Location             |
| -----: | ---------: | ----: | ------------------: | ------------: | --------------------- | -------------------- |
|    ~0% | -1.918 KiB |  7.1% | 4.26 MiB → 4.25 MiB | 1,281 → 1,280 | `_get_module_details` | `<frozen runpy>:105` |
|    ~0% |     +222 B | 92.9% |            55.7 MiB |        21,202 | `_run_module_code`    | `<frozen runpy>:91`  |

##### `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`)

| Change |      Delta |           % |                Size | Allocations | Callee     | Location                |
| -----: | ---------: | ----------: | ------------------: | ----------: | ---------- | ----------------------- |
|  -1.3% | -1.703 KiB | 3.1% → 3.0% |   133 KiB → 131 KiB |         138 | `<module>` | `./black/linegen.py:1`  |
|  -5.3% | -1.703 KiB |        0.7% |   32 KiB → 30.3 KiB |          32 | `<module>` | `./black/trans.py:1`    |
|    ~0% |  -1.46 KiB |      100.0% |            4.21 MiB |       1,239 | `<module>` | `./black/__init__.py:1` |
|  +2.2% |     +837 B |        0.9% | 36.9 KiB → 37.8 KiB |          41 | `<module>` | `./black/cache.py:1`    |
|  +0.1% |     +794 B |       28.8% |            1.21 MiB |   218 → 219 | `<module>` | `./black/files.py:1`    |

##### `get_code` (`<frozen importlib._bootstrap_external>:1007`)

| Change |  Delta |      % |     Size | Allocations | Callee              | Location                                     |
| -----: | -----: | -----: | -------: | ----------: | ------------------- | -------------------------------------------- |
|    ~0% | -213 B | 100.0% | 2.54 MiB |   604 → 603 | `_compile_bytecode` | `<frozen importlib._bootstrap_external>:727` |

##### `_handle_fromlist` (`<frozen importlib._bootstrap>:1209`)

| Change | Delta |      % |    Size | Allocations | Callee                      | Location                            |
| -----: | ----: | -----: | ------: | ----------: | --------------------------- | ----------------------------------- |
|    ~0% |  -8 B | 100.0% | 1.3 MiB |         318 | `_call_with_frames_removed` | `<frozen importlib._bootstrap>:233` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in bytes never freed in their leaf frame.

Common call stack: `run_module` (`<frozen runpy>:201`) ← `_run_tracker` (`/venv13/lib/python3.11/site-packages/memray/commands/run.py:40`)

|     Change |  Delta |            % |             Size | Allocations | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ---------: | -----: | -----------: | ---------------: | ----------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
|    +150.0% | +3 MiB |  3.3% → 8.3% |    2 MiB → 5 MiB |       2 → 5 | `__new__` (`./blib2to3/pytree.py:70`) ← `convert` (475) ← `shift` (`./blib2to3/pgen2/parse.py:361`) ← `_addtoken` (278) ← `addtoken` (230) ← `parse_tokens` (`./blib2to3/pgen2/driver.py:114`) ← `parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| +174762.7% | +2 MiB | <0.1% → 3.3% | 1.17 KiB → 2 MiB |       2 → 4 | `addtoken` (`./blib2to3/pgen2/parse.py:230`) ← `parse_tokens` (`./blib2to3/pgen2/driver.py:114`) ← `parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| +171897.7% | +1 MiB | <0.1% → 1.7% |    610 B → 1 MiB |       1 → 2 | `visit_STRING` (`./black/linegen.py:413`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|    +100.0% | +1 MiB |  1.7% → 3.3% |    1 MiB → 2 MiB |       1 → 2 | `mark` (`./black/brackets.py:70`) ← `append` (`./black/lines.py:52`) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|    +100.0% | +1 MiB |  1.7% → 3.3% |    1 MiB → 2 MiB |       1 → 2 | `changed` (`./blib2to3/pytree.py:160`) ← `changed` (160) ← `prefix` (469) ← `normalize_trailing_prefix` (`./black/comments.py:127`) ← `generate_comments` (52) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|        new | +1 MiB |  0.0% → 1.7% |      0 B → 1 MiB |       0 → 1 | `_compile` (`/usr/lib/python3.11/re/_compiler.py:37`) ← `_compile` (37) ← `_code` (571) ← `compile` (738) ← `_compile` (`/usr/lib/python3.11/re/__init__.py:272`) ← `compile` (225) ← `<module>` (`./black/strings.py:1`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`) ← `exec_module` (`<frozen importlib._bootstrap_external>:934`) ← `_load_unlocked` (`<frozen importlib._bootstrap>:666`) ← `_find_and_load_unlocked` (1122) ← `_find_and_load` (1167) ← `<module>` (`./black/nodes.py:1`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`) ← `exec_module` (`<frozen importlib._bootstrap_external>:934`) ← `_load_unlocked` (`<frozen importlib._bootstrap>:666`) ← `_find_and_load_unlocked` (1122) ← `_find_and_load` (1167) ← `<module>` (`./black/comments.py:1`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`) ← `exec_module` (`<frozen importlib._bootstrap_external>:934`) ← `_load_unlocked` (`<frozen importlib._bootstrap>:666`) ← `_find_and_load_unlocked` (1122) ← `_find_and_load` (1167) ← `<module>` (`./black/__init__.py:1`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`) ← `exec_module` (`<frozen importlib._bootstrap_external>:934`) ← `_load_unlocked` (`<frozen importlib._bootstrap>:666`) ← `_find_and_load_unlocked` (1122) ← `_find_and_load` (1167) ← `_get_module_details` (`<frozen runpy>:105`) ← `_get_module_details` (105)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|        new | +1 MiB |  0.0% → 1.7% |      0 B → 1 MiB |       0 → 1 | `shift` (`./blib2to3/pgen2/parse.py:361`) ← `_addtoken` (278) ← `addtoken` (230) ← `parse_tokens` (`./blib2to3/pgen2/driver.py:114`) ← `parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|        new | +1 MiB |  0.0% → 1.7% |      0 B → 1 MiB |       0 → 1 | `comments_after` (`./black/lines.py:418`) ← `bracket_split_build_line` (`./black/linegen.py:1123`) ← `_first_right_hand_split` (829) ← `right_hand_split` (809) ← `_rhs` (650) ← `run_transformer` (1771) ← `transform_line` (601) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|        new | +1 MiB |  0.0% → 1.7% |      0 B → 1 MiB |       0 → 1 | `update_sibling_maps` (`./blib2to3/pytree.py:358`) ← `prev_sibling` (196) ← `preceding_leaf` (`./black/nodes.py:436`) ← `whitespace` (183) ← `append` (`./black/lines.py:52`) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                |
|        new | +1 MiB |  0.0% → 1.7% |      0 B → 1 MiB |       0 → 1 | `changed` (`./blib2to3/pytree.py:160`) ← `changed` (160) ← `prefix` (469) ← `normalize_trailing_prefix` (`./black/comments.py:127`) ← `generate_comments` (52) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91) |
|        new | +1 MiB |  0.0% → 1.7% |      0 B → 1 MiB |       0 → 1 | `changed` (`./blib2to3/pytree.py:160`) ← `changed` (160) ← `prefix` (469) ← `normalize_trailing_prefix` (`./black/comments.py:127`) ← `generate_comments` (52) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                    |
|        new | +1 MiB |  0.0% → 1.7% |      0 B → 1 MiB |       0 → 1 | `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|        new | +1 MiB |  0.0% → 1.7% |      0 B → 1 MiB |       0 → 1 | `generate_comments` (`./black/comments.py:52`) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                  |
|        new | +1 MiB |  0.0% → 1.7% |      0 B → 1 MiB |       0 → 1 | `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|        new | +1 MiB |  0.0% → 1.7% |      0 B → 1 MiB |       0 → 1 | `changed` (`./blib2to3/pytree.py:160`) ← `changed` (160) ← `prefix` (469) ← `normalize_trailing_prefix` (`./black/comments.py:127`) ← `generate_comments` (52) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|        new | +1 MiB |  0.0% → 1.7% |      0 B → 1 MiB |       0 → 1 | `generate_comments` (`./black/comments.py:52`) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|        new | +1 MiB |  0.0% → 1.7% |      0 B → 1 MiB |       0 → 1 | `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|        new | +1 MiB |  0.0% → 1.7% |      0 B → 1 MiB |       0 → 1 | `generate_comments` (`./black/comments.py:52`) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|        new | +1 MiB |  0.0% → 1.7% |      0 B → 1 MiB |       0 → 1 | `changed` (`./blib2to3/pytree.py:160`) ← `changed` (160) ← `changed` (160) ← `prefix` (469) ← `normalize_trailing_prefix` (`./black/comments.py:127`) ← `generate_comments` (52) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                       |
|        new | +1 MiB |  0.0% → 1.7% |      0 B → 1 MiB |       0 → 1 | `changed` (`./blib2to3/pytree.py:160`) ← `changed` (160) ← `changed` (160) ← `changed` (160) ← `prefix` (469) ← `prefix` (318) ← `wrap_in_parentheses` (`./black/nodes.py:930`) ← `normalize_invisible_parens` (`./black/linegen.py:1344`) ← `visit_stmt` (199) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:152`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:152`) ← `visit_default` (176) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:152`) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |

### Improvements

Call stacks with the largest decrease in bytes never freed in their leaf frame.

Common call stack: `run_module` (`<frozen runpy>:201`) ← `_run_tracker` (`/venv13/lib/python3.11/site-packages/memray/commands/run.py:40`)

|  Change |  Delta |            % |             Size | Allocations | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------: | -----: | -----------: | ---------------: | ----------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed | -3 MiB |  5.0% → 0.0% |      3 MiB → 0 B |       3 → 0 | `generate_tokens` (`./blib2to3/pgen2/tokenize.py:565`) ← `__next__` (`./blib2to3/pgen2/driver.py:80`) ← `parse_tokens` (114) ← `parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| removed | -2 MiB |  3.3% → 0.0% |      2 MiB → 0 B |       2 → 0 | `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| removed | -2 MiB |  3.3% → 0.0% |      2 MiB → 0 B |       2 → 0 | `is_split_before_delimiter` (`./black/brackets.py:232`) ← `mark` (70) ← `append` (`./black/lines.py:63`) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  -99.9% | -1 MiB | 1.7% → <0.1% |    1 MiB → 784 B |       2 → 1 | `_first_right_hand_split` (`./black/linegen.py:829`) ← `right_hand_split` (809) ← `_rhs` (650) ← `run_transformer` (1771) ← `transform_line` (601) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| removed | -1 MiB |  1.7% → 0.0% |      1 MiB → 0 B |       1 → 0 | `__init__` (`/usr/lib/python3.11/re/_parser.py:109`) ← `_parse` (507) ← `_parse_sub` (447) ← `_parse` (507) ← `_parse_sub` (447) ← `_parse` (507) ← `_parse_sub` (447) ← `_parse` (507) ← `_parse_sub` (447) ← `parse` (970) ← `compile` (`/usr/lib/python3.11/re/_compiler.py:738`) ← `_compile` (`/usr/lib/python3.11/re/__init__.py:272`) ← `compile` (225) ← `<module>` (`./black/strings.py:1`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`) ← `exec_module` (`<frozen importlib._bootstrap_external>:934`) ← `_load_unlocked` (`<frozen importlib._bootstrap>:666`) ← `_find_and_load_unlocked` (1122) ← `_find_and_load` (1167) ← `<module>` (`./black/nodes.py:1`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`) ← `exec_module` (`<frozen importlib._bootstrap_external>:934`) ← `_load_unlocked` (`<frozen importlib._bootstrap>:666`) ← `_find_and_load_unlocked` (1122) ← `_find_and_load` (1167) ← `<module>` (`./black/comments.py:1`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`) ← `exec_module` (`<frozen importlib._bootstrap_external>:934`) ← `_load_unlocked` (`<frozen importlib._bootstrap>:666`) ← `_find_and_load_unlocked` (1122) ← `_find_and_load` (1167) ← `<module>` (`./black/__init__.py:1`) ← `_call_with_frames_removed` (`<frozen importlib._bootstrap>:233`) ← `exec_module` (`<frozen importlib._bootstrap_external>:934`) ← `_load_unlocked` (`<frozen importlib._bootstrap>:666`) ← `_find_and_load_unlocked` (1122) ← `_find_and_load` (1167) ← `_get_module_details` (`<frozen runpy>:105`) ← `_get_module_details` (105)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| removed | -1 MiB |  1.7% → 0.0% |      1 MiB → 0 B |       1 → 0 | `__new__` (`./blib2to3/pytree.py:81`) ← `convert` (486) ← `pop` (`./blib2to3/pgen2/parse.py:398`) ← `_addtoken` (290) ← `addtoken` (242) ← `parse_tokens` (`./blib2to3/pgen2/driver.py:114`) ← `parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| removed | -1 MiB |  1.7% → 0.0% |      1 MiB → 0 B |       1 → 0 | `_addtoken` (`./blib2to3/pgen2/parse.py:290`) ← `addtoken` (242) ← `parse_tokens` (`./blib2to3/pgen2/driver.py:114`) ← `parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| removed | -1 MiB |  1.7% → 0.0% |      1 MiB → 0 B |       1 → 0 | `push` (`./blib2to3/pgen2/parse.py:386`) ← `_addtoken` (290) ← `addtoken` (242) ← `parse_tokens` (`./blib2to3/pgen2/driver.py:114`) ← `parse_string` (198) ← `lib2to3_parse` (`./black/parsing.py:55`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  -99.9% | -1 MiB | 1.7% → <0.1% | 1 MiB → 1.09 KiB |       2 → 1 | `_rhs` (`./black/linegen.py:650`) ← `run_transformer` (1771) ← `transform_line` (601) ← `_format_str_once` (`./black/__init__.py:1215`) ← `format_str` (1168) ← `format_file_contents` (1059) ← `format_file_in_place` (922) ← `reformat_one` (865) ← `main` (240) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1580`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| removed | -1 MiB |  1.7% → 0.0% |      1 MiB → 0 B |       1 → 0 | `__str__` (`./black/lines.py:490`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| removed | -1 MiB |  1.7% → 0.0% |      1 MiB → 0 B |       1 → 0 | `mark` (`./black/brackets.py:70`) ← `append` (`./black/lines.py:63`) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| removed | -1 MiB |  1.7% → 0.0% |      1 MiB → 0 B |       1 → 0 | `__init__` (`<string>:2`) ← `__init__` (2) ← `line` (`./black/linegen.py:109`) ← `visit_stmt` (199) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| removed | -1 MiB |  1.7% → 0.0% |      1 MiB → 0 B |       1 → 0 | `changed` (`./blib2to3/pytree.py:171`) ← `changed` (171) ← `prefix` (480) ← `normalize_trailing_prefix` (`./black/comments.py:127`) ← `generate_comments` (52) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91) |
| removed | -1 MiB |  1.7% → 0.0% |      1 MiB → 0 B |       1 → 0 | `changed` (`./blib2to3/pytree.py:171`) ← `changed` (171) ← `prefix` (480) ← `normalize_trailing_prefix` (`./black/comments.py:127`) ← `generate_comments` (52) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                              |
| removed | -1 MiB |  1.7% → 0.0% |      1 MiB → 0 B |       1 → 0 | `changed` (`./blib2to3/pytree.py:171`) ← `prefix` (480) ← `normalize_trailing_prefix` (`./black/comments.py:127`) ← `generate_comments` (52) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                        |
| removed | -1 MiB |  1.7% → 0.0% |      1 MiB → 0 B |       1 → 0 | `pre_order` (`./blib2to3/pytree.py:314`) ← `is_complex_subscript` (`./black/lines.py:441`) ← `append` (63) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                    |
| removed | -1 MiB |  1.7% → 0.0% |      1 MiB → 0 B |       1 → 0 | `mark` (`./black/brackets.py:70`) ← `append` (`./black/lines.py:63`) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| removed | -1 MiB |  1.7% → 0.0% |      1 MiB → 0 B |       1 → 0 | `is_split_before_delimiter` (`./black/brackets.py:232`) ← `mark` (70) ← `append` (`./black/lines.py:63`) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| removed | -1 MiB |  1.7% → 0.0% |      1 MiB → 0 B |       1 → 0 | `__init__` (`<string>:2`) ← `__init__` (2) ← `line` (`./black/linegen.py:109`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| removed | -1 MiB |  1.7% → 0.0% |      1 MiB → 0 B |       1 → 0 | `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_power` (341) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_simple_stmt` (295) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_funcdef` (`./black/linegen.py:254`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit_suite` (288) ← `visit` (`./black/nodes.py:163`) ← `visit_stmt` (`./black/linegen.py:199`) ← `visit` (`./black/nodes.py:163`) ← `visit_default` (187) ← `visit_default` (`./black/linegen.py:134`) ← `visit` (`./black/nodes.py:163`) ← `_format_str_once` (`./black/__init__.py:1236`) ← `format_str` (1189) ← `format_file_contents` (1054) ← `format_file_in_place` (917) ← `reformat_one` (860) ← `main` (244) ← `new_func` (`/venv13/lib/python3.11/site-packages/click/decorators.py:33`) ← `invoke` (`/venv13/lib/python3.11/site-packages/click/core.py:857`) ← `invoke` (1401) ← `main` (1484) ← `__call__` (1629) ← `patched_main` (`./black/__init__.py:1594`) ← `<module>` (`./black/__main__.py:1`) ← `_run_code` (`<frozen runpy>:65`) ← `_run_module_code` (91)                                                                                                                                                                                                                                                                                                                                                            |
