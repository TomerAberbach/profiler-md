# Tracing profile

Spent 26.17s in a 6.42s recording.

| Category         |     % |   Time |
| ---------------- | ----: | -----: |
| Standard library | 91.8% | 24.03s |
| Native           |  7.9% |  2.06s |
| Compiler         |  0.2% | 57.7ms |
| Ours             |  0.1% | 16.5ms |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 19.75s (75.5%, self 4.6%) Elab.async
│   ├── 15.32s (58.5%, self 1.3%) Elab.definition.value
│   │   ├── 13.09s (50.0%) Elab.step: Lean.Parser.Tactic.tacticSeq
│   │   │   └── … 13.08s (50.0%, self 2.3%) Elab.step: Lean.Parser.Tactic.tacticSeq1Indented
│   │   │       ├── 7.62s (29.1%, self 13.9%) Elab.step: Lean.Parser.Tactic.simp
│   │   │       │   ├── 2.78s (10.6%) Meta.realizeConst
│   │   │       │   ├── 541.6ms (2.1%, self 1.3%, self 7.6% globally) Meta.isDefEq
│   │   │       │   │   └── 107.5ms (0.4%) Meta.isDefEq.onFailure
│   │   │       │   ├── 320.3ms (1.2%, self 5.9% globally) Meta.whnf
│   │   │       │   └── 333.3ms (1.3%) 5 more callees, led by (0.4%) Elab.step: Lean.Parser.Term.app
│   │   │       ├── 1.57s (6.0%, self 4.5%) Elab.step: Lean.Parser.Tactic.simpa
│   │   │       │   └── 403.8ms (1.5%) 4 more callees, led by (0.7%) Elab.step: Lean.Parser.Term.app
│   │   │       ├── 496.1ms (1.9%, self 0.8%) Elab.step: Lean.Parser.Tactic.unfold
│   │   │       │   └── 295.6ms (1.1%) 4 more callees, led by (0.4%) Meta.isDefEq
│   │   │       ├── 294.5ms (1.1%, self 0.7%) Elab.step: Lean.Parser.Tactic.simpaUsingBang
│   │   │       └── 2.49s (9.5%) 29 more callees, led by (2.3%) Elab.step: Lean.Parser.Tactic.refine
│   │   └── … 1.79s (6.8%, self 2.6%, self 3.7% globally) Elab.step: Lean.Parser.Term.match
│   │       └── 1.10s (4.2%) 13 more callees, led by (0.9%) Meta.check
│   ├── 2.43s (9.3%, self 2.1%) Elab.def.processPreDef
│   │   ├── … 1.40s (5.4%) Elab.step: Lean.Parser.Tactic.tacticSeq1Indented
│   │   │   ├── 939.5ms (3.6%, self 2.9%) Elab.step: tacticDecreasing_trivial
│   │   │   │   └── 150.4ms (0.6%) Elab.step: Lean.Parser.Tactic.first
│   │   │   └── 413.8ms (1.6%) 7 more callees, led by (0.9%) Elab.step: Lean.Parser.Tactic.assumption
│   │   └── 392.6ms (1.5%, self 2.5% globally) addDecl
│   └── 779.1ms (3.0%) 4 more callees, led by (1.5%) Elab.lint
└── 6.42s (24.5%, self 6.9%) runFrontend
    ├── 2.55s (9.7%, self 2.0%) Elab.command: Lean.Parser.Command.theorem
    │   └── … 2.00s (7.7%, self 0.7%) Elab.definition.header
    │       ├── 650.9ms (2.5%) Elab.step: Lean.Parser.Term.forall
    │       │   ├── 425.2ms (1.6%) Elab.step: Lean.Parser.Term.arrow
    │       │   │   ├── 262.2ms (1.0%, self 1.5% globally) Elab.step: Lean.Parser.Term.app
    │       │   │   │   └── 165.2ms (0.6%, self 1.0% globally) Elab.app.args
    │       │   │   └── 123.8ms (0.5%) Elab.step: «term_=_»
    │       │   └── 181.8ms (0.7%) 2 more callees, led by (0.7%) Elab.step: «term_=_»
    │       ├── 650.1ms (2.5%, self 4.4% globally) Elab.step: ident
    │       └── 519.4ms (2.0%) 5 more callees, led by (1.2%) Elab.step: «term_=_»
    ├── 1.62s (6.2%) Elab.command: Lean.Parser.Command.inductive
    │   └── 1.57s (6.0%) addDecl
    │       └── 1.57s (6.0%, self 7.9% globally) Kernel
    └── 442.0ms (1.7%) 3 more callees, led by (1.1%) Elab.command: Lean.Parser.Command.structure
```

## Hottest functions

### Self time

Functions with the most time spent within the function body, excluding callees.

|     % |    Time | Function                                           | Location    |
| ----: | ------: | -------------------------------------------------- | ----------- |
| 13.9% |   3.64s | `Elab.step: Lean.Parser.Tactic.simp`               | `<unknown>` |
| 10.9% |   2.86s | `Meta.realizeConst`                                | `<unknown>` |
|  7.9% |   2.06s | `Kernel`                                           | `<unknown>` |
|  7.6% |   2.00s | `Meta.isDefEq`                                     | `<unknown>` |
|  6.9% |   1.81s | `runFrontend`                                      | `<unknown>` |
|  5.9% |   1.56s | `Meta.whnf`                                        | `<unknown>` |
|  4.6% |   1.21s | `Elab.async`                                       | `<unknown>` |
|  4.5% |   1.17s | `Elab.step: Lean.Parser.Tactic.simpa`              | `<unknown>` |
|  4.4% |   1.14s | `Elab.step: ident`                                 | `<unknown>` |
|  3.7% | 971.3ms | `Elab.step: Lean.Parser.Term.match`                | `<unknown>` |
|  2.9% | 755.4ms | `Elab.step: tacticDecreasing_trivial`              | `<unknown>` |
|  2.5% | 661.0ms | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |
|  2.5% | 647.0ms | `addDecl`                                          | `<unknown>` |
|  2.3% | 608.2ms | `Elab.command: Lean.Parser.Command.theorem`        | `<unknown>` |
|  2.1% | 552.2ms | `Elab.def.processPreDef`                           | `<unknown>` |
|  1.5% | 380.7ms | `Elab.step: Lean.Parser.Term.app`                  | `<unknown>` |
|  1.3% | 332.6ms | `Elab.definition.value`                            | `<unknown>` |
|  1.0% | 258.1ms | `Elab.app.args`                                    | `<unknown>` |
|  0.9% | 229.5ms | `Meta.synthInstance`                               | `<unknown>` |
|  0.8% | 200.5ms | `Elab.step: Lean.Parser.Tactic.unfold`             | `<unknown>` |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Standard library

|     % |    Time | Function                                           | Location    |
| ----: | ------: | -------------------------------------------------- | ----------- |
| 13.9% |   3.64s | `Elab.step: Lean.Parser.Tactic.simp`               | `<unknown>` |
| 10.9% |   2.86s | `Meta.realizeConst`                                | `<unknown>` |
|  7.6% |   2.00s | `Meta.isDefEq`                                     | `<unknown>` |
|  6.9% |   1.81s | `runFrontend`                                      | `<unknown>` |
|  5.9% |   1.56s | `Meta.whnf`                                        | `<unknown>` |
|  4.6% |   1.21s | `Elab.async`                                       | `<unknown>` |
|  4.5% |   1.17s | `Elab.step: Lean.Parser.Tactic.simpa`              | `<unknown>` |
|  4.4% |   1.14s | `Elab.step: ident`                                 | `<unknown>` |
|  3.7% | 971.3ms | `Elab.step: Lean.Parser.Term.match`                | `<unknown>` |
|  2.9% | 755.4ms | `Elab.step: tacticDecreasing_trivial`              | `<unknown>` |
|  2.5% | 661.0ms | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |
|  2.5% | 647.0ms | `addDecl`                                          | `<unknown>` |
|  2.3% | 608.2ms | `Elab.command: Lean.Parser.Command.theorem`        | `<unknown>` |
|  2.1% | 552.2ms | `Elab.def.processPreDef`                           | `<unknown>` |
|  1.5% | 380.7ms | `Elab.step: Lean.Parser.Term.app`                  | `<unknown>` |
|  1.3% | 332.6ms | `Elab.definition.value`                            | `<unknown>` |
|  1.0% | 258.1ms | `Elab.app.args`                                    | `<unknown>` |
|  0.9% | 229.5ms | `Meta.synthInstance`                               | `<unknown>` |
|  0.8% | 200.5ms | `Elab.step: Lean.Parser.Tactic.unfold`             | `<unknown>` |
|  0.7% | 194.0ms | `Elab.step: Lean.Parser.Tactic.simpaUsingBang`     | `<unknown>` |

##### Native

|    % |  Time | Function | Location    |
| ---: | ----: | -------- | ----------- |
| 7.9% | 2.06s | `Kernel` | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's self time. Inlining can make caller attribution imprecise.

##### `Elab.step: Lean.Parser.Tactic.simp` (`<unknown>`)

|      % |  Time | Caller                                             | Location    |
| -----: | ----: | -------------------------------------------------- | ----------- |
| 100.0% | 3.64s | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |

##### `Meta.realizeConst` (`<unknown>`)

|     % |   Time | Caller                                     | Location    |
| ----: | -----: | ------------------------------------------ | ----------- |
| 97.0% |  2.78s | `Elab.step: Lean.Parser.Tactic.simp`       | `<unknown>` |
|  1.2% | 33.5ms | `Elab.step: Lean.Parser.Tactic.rewriteSeq` | `<unknown>` |
|  1.0% | 30.0ms | `Elab.step: Lean.Parser.Tactic.split`      | `<unknown>` |
|  0.7% | 21.3ms | `ReservedNameAction`                       | `<unknown>` |

##### `Kernel` (`<unknown>`)

|     % |    Time | Caller       | Location    |
| ----: | ------: | ------------ | ----------- |
| 89.7% |   1.85s | `addDecl`    | `<unknown>` |
| 10.3% | 211.8ms | `Elab.async` | `<unknown>` |

##### `Meta.isDefEq` (`<unknown>`)

|     % |    Time | Caller                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 33.2% | 664.7ms | `Meta.isDefEq`                       | `<unknown>` |
| 13.6% | 272.2ms | `Meta.isDefEq.assign.checkTypes`     | `<unknown>` |
| 12.5% | 250.8ms | `Meta.check`                         | `<unknown>` |
|  5.7% | 114.3ms | `Meta.synthInstance.tryResolve`      | `<unknown>` |
|  5.0% | 100.7ms | `Elab.step: Lean.Parser.Tactic.simp` | `<unknown>` |

##### `Meta.whnf` (`<unknown>`)

|     % |    Time | Caller                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 20.7% | 322.0ms | `Elab.step: Lean.Parser.Term.match`  | `<unknown>` |
| 19.2% | 299.1ms | `Elab.step: Lean.Parser.Tactic.simp` | `<unknown>` |
| 11.2% | 173.6ms | `Meta.isDefEq`                       | `<unknown>` |
|  8.5% | 132.0ms | `Meta.whnf`                          | `<unknown>` |
|  6.5% | 100.9ms | `Meta.synthInstance`                 | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.simpa` (`<unknown>`)

|      % |  Time | Caller                                             | Location    |
| -----: | ----: | -------------------------------------------------- | ----------- |
| 100.0% | 1.17s | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |

##### `Elab.step: ident` (`<unknown>`)

|     % |    Time | Caller                                     | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 56.8% | 650.1ms | `Elab.definition.header`                   | `<unknown>` |
| 19.0% | 217.5ms | `Elab.app.args`                            | `<unknown>` |
|  7.2% |  82.4ms | `Elab.step: Lean.Parser.Term.match`        | `<unknown>` |
|  6.7% |  76.8ms | `Elab.step: Lean.Parser.Tactic.rewriteSeq` | `<unknown>` |
|  6.2% |  70.9ms | `Elab.step: Lean.Parser.Tactic.simp`       | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.match` (`<unknown>`)

|     % |    Time | Caller                                         | Location    |
| ----: | ------: | ---------------------------------------------- | ----------- |
| 65.2% | 632.9ms | `Elab.step: Lean.Parser.Term.fun`              | `<unknown>` |
| 17.3% | 167.8ms | `Elab.step: Lean.Parser.Term.noImplicitLambda` | `<unknown>` |
| 15.8% | 153.5ms | `Elab.step: Lean.Parser.Term.let`              | `<unknown>` |
|  1.5% |  14.2ms | `Elab.step: Lean.Parser.Term.have`             | `<unknown>` |
|  0.3% |   2.9ms | `Elab.step: Lean.Parser.Term.clear`            | `<unknown>` |

##### `Elab.step: tacticDecreasing_trivial` (`<unknown>`)

|      % |    Time | Caller                                             | Location    |
| -----: | ------: | -------------------------------------------------- | ----------- |
| 100.0% | 755.4ms | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` (`<unknown>`)

|      % |    Time | Caller                                    | Location    |
| -----: | ------: | ----------------------------------------- | ----------- |
| 100.0% | 661.0ms | `Elab.step: Lean.Parser.Tactic.tacticSeq` | `<unknown>` |

##### `addDecl` (`<unknown>`)

|     % |    Time | Caller                                        | Location    |
| ----: | ------: | --------------------------------------------- | ----------- |
| 60.7% | 392.6ms | `Elab.def.processPreDef`                      | `<unknown>` |
| 30.2% | 195.1ms | `Elab.step: Lean.Parser.Term.match`           | `<unknown>` |
|  9.1% |  59.2ms | `Elab.step: Lean.Parser.Tactic.simp`          | `<unknown>` |
| <0.1% |   0.1ms | `Elab.command: Lean.Parser.Command.inductive` | `<unknown>` |
| <0.1% |  26.0µs | `Elab.command: Lean.Parser.Command.structure` | `<unknown>` |

##### `Elab.command: Lean.Parser.Command.theorem` (`<unknown>`)

|     % |    Time | Caller                                      | Location    |
| ----: | ------: | ------------------------------------------- | ----------- |
| 85.2% | 518.2ms | `runFrontend`                               | `<unknown>` |
| 11.8% |  71.9ms | `Elab.command: Lean.Parser.Command.in`      | `<unknown>` |
|  3.0% |  18.0ms | `Elab.command: Lean.Parser.Command.theorem` | `<unknown>` |

##### `Elab.def.processPreDef` (`<unknown>`)

|      % |    Time | Caller       | Location    |
| -----: | ------: | ------------ | ----------- |
| 100.0% | 552.2ms | `Elab.async` | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.app` (`<unknown>`)

|     % |   Time | Caller                                | Location    |
| ----: | -----: | ------------------------------------- | ----------- |
| 25.5% | 96.9ms | `Elab.step: Lean.Parser.Term.arrow`   | `<unknown>` |
| 18.6% | 70.7ms | `Elab.step: Lean.Parser.Term.binrel`  | `<unknown>` |
| 11.5% | 43.9ms | `Elab.app.args`                       | `<unknown>` |
|  9.5% | 36.3ms | `Elab.step: term!_`                   | `<unknown>` |
|  5.9% | 22.6ms | `Elab.step: Lean.Parser.Tactic.simpa` | `<unknown>` |

##### `Elab.definition.value` (`<unknown>`)

|      % |    Time | Caller       | Location    |
| -----: | ------: | ------------ | ----------- |
| 100.0% | 332.6ms | `Elab.async` | `<unknown>` |

##### `Elab.app.args` (`<unknown>`)

|     % |    Time | Caller                                 | Location    |
| ----: | ------: | -------------------------------------- | ----------- |
| 78.5% | 202.5ms | `Elab.step: Lean.Parser.Term.app`      | `<unknown>` |
|  8.4% |  21.8ms | `Elab.step: ident`                     | `<unknown>` |
|  6.6% |  17.1ms | `Elab.step: Lean.Parser.Term.dotIdent` | `<unknown>` |
|  5.7% |  14.6ms | `Elab.step: Lean.Parser.Term.proj`     | `<unknown>` |
|  0.7% |   1.9ms | `Elab.step: Lean.Parser.Term.binop`    | `<unknown>` |

##### `Meta.synthInstance` (`<unknown>`)

|     % |   Time | Caller                              | Location    |
| ----: | -----: | ----------------------------------- | ----------- |
| 31.3% | 71.9ms | `Elab.app.finalize`                 | `<unknown>` |
| 23.9% | 54.8ms | `Elab.step: Lean.Parser.Term.binop` | `<unknown>` |
| 18.3% | 42.0ms | `Meta.synthInstance`                | `<unknown>` |
| 12.6% | 28.9ms | `Meta.synthInstance.apply`          | `<unknown>` |
|  9.5% | 21.8ms | `Meta.isDefEq.onFailure`            | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.unfold` (`<unknown>`)

|      % |    Time | Caller                                             | Location    |
| -----: | ------: | -------------------------------------------------- | ----------- |
| 100.0% | 200.5ms | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.simpaUsingBang` (`<unknown>`)

|      % |    Time | Caller                                             | Location    |
| -----: | ------: | -------------------------------------------------- | ----------- |
| 100.0% | 194.0ms | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |

### Total time

Functions with the most time spent within the function and its callees.

|     % |   Time | Function                                           | Location    |
| ----: | -----: | -------------------------------------------------- | ----------- |
| 75.5% | 19.75s | `Elab.async`                                       | `<unknown>` |
| 58.5% | 15.32s | `Elab.definition.value`                            | `<unknown>` |
| 55.4% | 14.49s | `Elab.step: Lean.Parser.Tactic.tacticSeq`          | `<unknown>` |
| 55.4% | 14.49s | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |
| 30.0% |  7.86s | `Elab.step: Lean.Parser.Tactic.simp`               | `<unknown>` |
| 24.5% |  6.42s | `runFrontend`                                      | `<unknown>` |
| 10.9% |  2.86s | `Meta.realizeConst`                                | `<unknown>` |
| 10.8% |  2.83s | `Elab.step: Lean.Parser.Tactic.paren`              | `<unknown>` |
| 10.1% |  2.64s | `Elab.step: Lean.Parser.Term.match`                | `<unknown>` |
| 10.1% |  2.64s | `Elab.command: Lean.Parser.Command.theorem`        | `<unknown>` |
| 10.0% |  2.61s | `Meta.isDefEq`                                     | `<unknown>` |
|  9.5% |  2.50s | `addDecl`                                          | `<unknown>` |
|  9.4% |  2.46s | `Elab.step: Lean.Parser.Tactic.focus`              | `<unknown>` |
|  9.3% |  2.43s | `Elab.def.processPreDef`                           | `<unknown>` |
|  7.9% |  2.06s | `Kernel`                                           | `<unknown>` |
|  7.8% |  2.04s | `Elab.step: Lean.Parser.Tactic.case`               | `<unknown>` |
|  7.7% |  2.02s | `Elab.definition.header`                           | `<unknown>` |
|  7.2% |  1.88s | `Elab.step: Lean.Parser.Term.fun`                  | `<unknown>` |
|  7.2% |  1.88s | `Elab.step: Lean.Parser.Term.app`                  | `<unknown>` |
|  7.1% |  1.85s | `Elab.step: Lean.Parser.Term.explicit`             | `<unknown>` |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Standard library

|     % |   Time | Function                                           | Location    |
| ----: | -----: | -------------------------------------------------- | ----------- |
| 75.5% | 19.75s | `Elab.async`                                       | `<unknown>` |
| 58.5% | 15.32s | `Elab.definition.value`                            | `<unknown>` |
| 55.4% | 14.49s | `Elab.step: Lean.Parser.Tactic.tacticSeq`          | `<unknown>` |
| 55.4% | 14.49s | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |
| 30.0% |  7.86s | `Elab.step: Lean.Parser.Tactic.simp`               | `<unknown>` |
| 24.5% |  6.42s | `runFrontend`                                      | `<unknown>` |
| 10.9% |  2.86s | `Meta.realizeConst`                                | `<unknown>` |
| 10.8% |  2.83s | `Elab.step: Lean.Parser.Tactic.paren`              | `<unknown>` |
| 10.1% |  2.64s | `Elab.step: Lean.Parser.Term.match`                | `<unknown>` |
| 10.1% |  2.64s | `Elab.command: Lean.Parser.Command.theorem`        | `<unknown>` |
| 10.0% |  2.61s | `Meta.isDefEq`                                     | `<unknown>` |
|  9.5% |  2.50s | `addDecl`                                          | `<unknown>` |
|  9.4% |  2.46s | `Elab.step: Lean.Parser.Tactic.focus`              | `<unknown>` |
|  9.3% |  2.43s | `Elab.def.processPreDef`                           | `<unknown>` |
|  7.8% |  2.04s | `Elab.step: Lean.Parser.Tactic.case`               | `<unknown>` |
|  7.7% |  2.02s | `Elab.definition.header`                           | `<unknown>` |
|  7.2% |  1.88s | `Elab.step: Lean.Parser.Term.fun`                  | `<unknown>` |
|  7.2% |  1.88s | `Elab.step: Lean.Parser.Term.app`                  | `<unknown>` |
|  7.1% |  1.85s | `Elab.step: Lean.Parser.Term.explicit`             | `<unknown>` |
|  7.1% |  1.85s | `Elab.app.args`                                    | `<unknown>` |

##### Native

|    % |  Time | Function | Location    |
| ---: | ----: | -------- | ----------- |
| 7.9% | 2.06s | `Kernel` | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `Elab.definition.value` (`<unknown>`)

|      % |   Time | Caller       | Location    |
| -----: | -----: | ------------ | ----------- |
| 100.0% | 15.32s | `Elab.async` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.tacticSeq` (`<unknown>`)

|     % |   Time | Caller                                   | Location    |
| ----: | -----: | ---------------------------------------- | ----------- |
| 90.3% | 13.09s | `Elab.definition.value`                  | `<unknown>` |
| 19.5% |  2.83s | `Elab.step: Lean.Parser.Tactic.paren`    | `<unknown>` |
| 17.0% |  2.46s | `Elab.step: Lean.Parser.Tactic.focus`    | `<unknown>` |
| 14.0% |  2.04s | `Elab.step: Lean.Parser.Tactic.case`     | `<unknown>` |
| 11.3% |  1.64s | `Elab.step: Lean.Parser.Tactic.allGoals` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` (`<unknown>`)

|      % |   Time | Caller                                    | Location    |
| -----: | -----: | ----------------------------------------- | ----------- |
| 100.0% | 14.49s | `Elab.step: Lean.Parser.Tactic.tacticSeq` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.simp` (`<unknown>`)

|      % |  Time | Caller                                             | Location    |
| -----: | ----: | -------------------------------------------------- | ----------- |
| 100.0% | 7.86s | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |

##### `Meta.realizeConst` (`<unknown>`)

|     % |   Time | Caller                                     | Location    |
| ----: | -----: | ------------------------------------------ | ----------- |
| 97.0% |  2.78s | `Elab.step: Lean.Parser.Tactic.simp`       | `<unknown>` |
|  1.2% | 33.5ms | `Elab.step: Lean.Parser.Tactic.rewriteSeq` | `<unknown>` |
|  1.0% | 30.0ms | `Elab.step: Lean.Parser.Tactic.split`      | `<unknown>` |
|  0.7% | 21.3ms | `ReservedNameAction`                       | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.paren` (`<unknown>`)

|     % |    Time | Caller                                             | Location    |
| ----: | ------: | -------------------------------------------------- | ----------- |
| 49.7% |   1.41s | `Elab.step: tacticDecreasing_with_`                | `<unknown>` |
| 26.0% | 737.3ms | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |
| 24.4% | 691.8ms | `Elab.step: Lean.Parser.Tactic.rwSeq`              | `<unknown>` |
|  5.6% | 158.1ms | `Elab.step: Lean.Parser.Tactic.withAnnotateState`  | `<unknown>` |
|  4.0% | 112.8ms | `Elab.step: Lean.Parser.Tactic.induction`          | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.match` (`<unknown>`)

|     % |    Time | Caller                                         | Location    |
| ----: | ------: | ---------------------------------------------- | ----------- |
| 68.4% |   1.81s | `Elab.step: Lean.Parser.Term.fun`              | `<unknown>` |
| 25.7% | 679.1ms | `Elab.step: Lean.Parser.Term.let`              | `<unknown>` |
| 14.3% | 378.1ms | `Elab.step: Lean.Parser.Term.noImplicitLambda` | `<unknown>` |
|  2.2% |  58.9ms | `Elab.step: Lean.Parser.Term.have`             | `<unknown>` |
|  0.7% |  17.7ms | `Elab.step: Lean.Parser.Term.clear`            | `<unknown>` |

##### `Elab.command: Lean.Parser.Command.theorem` (`<unknown>`)

|     % |    Time | Caller                                      | Location    |
| ----: | ------: | ------------------------------------------- | ----------- |
| 96.6% |   2.55s | `runFrontend`                               | `<unknown>` |
|  6.3% | 167.3ms | `Elab.command: Lean.Parser.Command.theorem` | `<unknown>` |
|  3.4% |  89.6ms | `Elab.command: Lean.Parser.Command.in`      | `<unknown>` |

##### `Meta.isDefEq` (`<unknown>`)

|     % |    Time | Caller                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 48.0% |   1.25s | `Meta.isDefEq`                       | `<unknown>` |
| 20.7% | 541.6ms | `Elab.step: Lean.Parser.Tactic.simp` | `<unknown>` |
| 11.3% | 293.9ms | `Meta.isDefEq.assign.checkTypes`     | `<unknown>` |
| 10.0% | 261.1ms | `Meta.check`                         | `<unknown>` |
|  7.7% | 200.0ms | `Elab.app.finalize`                  | `<unknown>` |

##### `addDecl` (`<unknown>`)

|     % |    Time | Caller                                        | Location    |
| ----: | ------: | --------------------------------------------- | ----------- |
| 62.9% |   1.57s | `Elab.command: Lean.Parser.Command.inductive` | `<unknown>` |
| 15.7% | 392.6ms | `Elab.def.processPreDef`                      | `<unknown>` |
| 11.2% | 279.2ms | `Elab.command: Lean.Parser.Command.structure` | `<unknown>` |
|  7.8% | 195.1ms | `Elab.step: Lean.Parser.Term.match`           | `<unknown>` |
|  2.4% |  59.2ms | `Elab.step: Lean.Parser.Tactic.simp`          | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.focus` (`<unknown>`)

|     % |    Time | Caller                                             | Location    |
| ----: | ------: | -------------------------------------------------- | ----------- |
| 73.5% |   1.81s | `Elab.step: Lean.Parser.Tactic.«tactic_<;>_»`      | `<unknown>` |
| 21.2% | 521.2ms | `Elab.step: Lean.Parser.Tactic.tacticRefine_lift_` | `<unknown>` |
|  3.1% |  76.3ms | `Elab.step: Batteries.Tactic.seq_focus`            | `<unknown>` |
|  2.3% |  56.1ms | `Elab.step: Lean.Parser.Tactic.tacticHave__`       | `<unknown>` |

##### `Elab.def.processPreDef` (`<unknown>`)

|      % |  Time | Caller       | Location    |
| -----: | ----: | ------------ | ----------- |
| 100.0% | 2.43s | `Elab.async` | `<unknown>` |

##### `Kernel` (`<unknown>`)

|     % |    Time | Caller       | Location    |
| ----: | ------: | ------------ | ----------- |
| 89.7% |   1.85s | `addDecl`    | `<unknown>` |
| 10.3% | 211.8ms | `Elab.async` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.case` (`<unknown>`)

|     % |    Time | Caller                                             | Location    |
| ----: | ------: | -------------------------------------------------- | ----------- |
| 55.2% |   1.12s | `Elab.step: Lean.Parser.Tactic.match`              | `<unknown>` |
| 34.0% | 692.8ms | `Elab.step: Lean.Parser.Tactic.«tacticNext_=>_»`   | `<unknown>` |
| 12.2% | 248.0ms | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |

##### `Elab.definition.header` (`<unknown>`)

|      % |  Time | Caller                                      | Location    |
| -----: | ----: | ------------------------------------------- | ----------- |
| 100.0% | 2.02s | `Elab.command: Lean.Parser.Command.theorem` | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.fun` (`<unknown>`)

|     % |   Time | Caller                                 | Location    |
| ----: | -----: | -------------------------------------- | ----------- |
| 98.0% |  1.85s | `Elab.step: Lean.Parser.Term.explicit` | `<unknown>` |
|  2.0% | 36.8ms | `Elab.step: Lean.Parser.Term.paren`    | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.app` (`<unknown>`)

|     % |    Time | Caller                                      | Location    |
| ----: | ------: | ------------------------------------------- | ----------- |
| 24.2% | 455.8ms | `Elab.step: Lean.Parser.Term.binrel`        | `<unknown>` |
| 20.4% | 383.9ms | `Elab.step: Lean.Parser.Term.anonymousCtor` | `<unknown>` |
| 13.9% | 262.2ms | `Elab.step: Lean.Parser.Term.arrow`         | `<unknown>` |
| 12.0% | 225.8ms | `Elab.step: Lean.Parser.Term.paren`         | `<unknown>` |
|  9.6% | 180.4ms | `Elab.step: Lean.Parser.Tactic.simpa`       | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.explicit` (`<unknown>`)

|      % |   Time | Caller                              | Location    |
| -----: | -----: | ----------------------------------- | ----------- |
| 100.0% |  1.85s | `Elab.definition.value`             | `<unknown>` |
|  98.3% |  1.82s | `Elab.step: Lean.Parser.Term.fun`   | `<unknown>` |
|   0.8% | 14.2ms | `Elab.step: Lean.Parser.Term.match` | `<unknown>` |

##### `Elab.app.args` (`<unknown>`)

|     % |    Time | Caller                                 | Location    |
| ----: | ------: | -------------------------------------- | ----------- |
| 87.6% |   1.62s | `Elab.step: Lean.Parser.Term.app`      | `<unknown>` |
| 16.9% | 312.8ms | `Elab.step: Lean.Parser.Term.binop`    | `<unknown>` |
|  7.1% | 131.1ms | `Elab.step: Lean.Parser.Term.binrel`   | `<unknown>` |
|  6.8% | 125.2ms | `Elab.step: ident`                     | `<unknown>` |
|  0.9% |  17.1ms | `Elab.step: Lean.Parser.Term.dotIdent` | `<unknown>` |

#### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `Elab.async` (`<unknown>`)

|     % |    Time | Callee                   | Location    |
| ----: | ------: | ------------------------ | ----------- |
| 77.6% |  15.32s | `Elab.definition.value`  | `<unknown>` |
| 12.3% |   2.43s | `Elab.def.processPreDef` | `<unknown>` |
|  2.0% | 389.9ms | `Elab.lint`              | `<unknown>` |
|  1.1% | 211.8ms | `Kernel`                 | `<unknown>` |
|  0.6% | 119.7ms | `Elab.def.maxSharing`    | `<unknown>` |

##### `Elab.definition.value` (`<unknown>`)

|     % |   Time | Callee                                      | Location    |
| ----: | -----: | ------------------------------------------- | ----------- |
| 85.4% | 13.09s | `Elab.step: Lean.Parser.Tactic.tacticSeq`   | `<unknown>` |
| 12.1% |  1.85s | `Elab.step: Lean.Parser.Term.explicit`      | `<unknown>` |
|  0.1% | 22.4ms | `Elab.step: Lean.Parser.Term.app`           | `<unknown>` |
|  0.1% | 21.0ms | `Elab.step: Lean.Parser.Term.anonymousCtor` | `<unknown>` |
|  0.1% | 10.6ms | `Elab.step: ident`                          | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.tacticSeq` (`<unknown>`)

|      % |   Time | Callee                                             | Location    |
| -----: | -----: | -------------------------------------------------- | ----------- |
| 100.0% | 14.49s | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` (`<unknown>`)

|     % |  Time | Callee                                        | Location    |
| ----: | ----: | --------------------------------------------- | ----------- |
| 54.2% | 7.86s | `Elab.step: Lean.Parser.Tactic.simp`          | `<unknown>` |
| 12.5% | 1.81s | `Elab.step: Lean.Parser.Tactic.«tactic_<;>_»` | `<unknown>` |
| 12.1% | 1.76s | `Elab.step: Lean.Parser.Tactic.simpa`         | `<unknown>` |
| 11.7% | 1.70s | `Elab.step: Lean.Parser.Tactic.allGoals`      | `<unknown>` |
| 10.8% | 1.56s | `Elab.step: Lean.Parser.Tactic.match`         | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.simp` (`<unknown>`)

|     % |    Time | Callee                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 35.4% |   2.78s | `Meta.realizeConst`                       | `<unknown>` |
|  6.9% | 541.6ms | `Meta.isDefEq`                            | `<unknown>` |
|  4.1% | 320.3ms | `Meta.whnf`                               | `<unknown>` |
|  3.0% | 238.2ms | `Elab.step: Lean.Parser.Tactic.tacticSeq` | `<unknown>` |
|  1.4% | 112.2ms | `Elab.step: Lean.Parser.Term.app`         | `<unknown>` |

##### `runFrontend` (`<unknown>`)

|     % |    Time | Callee                                         | Location    |
| ----: | ------: | ---------------------------------------------- | ----------- |
| 39.7% |   2.55s | `Elab.command: Lean.Parser.Command.theorem`    | `<unknown>` |
| 25.2% |   1.62s | `Elab.command: Lean.Parser.Command.inductive`  | `<unknown>` |
|  4.5% | 290.5ms | `Elab.command: Lean.Parser.Command.structure`  | `<unknown>` |
|  1.9% | 120.0ms | `Elab.command: Lean.Parser.Command.in`         | `<unknown>` |
|  0.5% |  31.5ms | `Elab.command: Lean.Parser.Command.definition` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.paren` (`<unknown>`)

|      % |  Time | Callee                                    | Location    |
| -----: | ----: | ----------------------------------------- | ----------- |
| 100.0% | 2.83s | `Elab.step: Lean.Parser.Tactic.tacticSeq` | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.match` (`<unknown>`)

|     % |    Time | Callee                                      | Location    |
| ----: | ------: | ------------------------------------------- | ----------- |
| 15.4% | 407.0ms | `Elab.step: Lean.Parser.Term.clear`         | `<unknown>` |
| 14.1% | 371.4ms | `Meta.check`                                | `<unknown>` |
| 12.2% | 322.0ms | `Meta.whnf`                                 | `<unknown>` |
| 10.9% | 286.7ms | `Elab.step: Lean.Parser.Term.anonymousCtor` | `<unknown>` |
|  7.4% | 195.1ms | `addDecl`                                   | `<unknown>` |

##### `Elab.command: Lean.Parser.Command.theorem` (`<unknown>`)

|     % |    Time | Callee                                      | Location    |
| ----: | ------: | ------------------------------------------- | ----------- |
| 76.6% |   2.02s | `Elab.definition.header`                    | `<unknown>` |
|  6.3% | 167.3ms | `Elab.command: Lean.Parser.Command.theorem` | `<unknown>` |
|  0.4% |  10.3ms | `Elab.attribute`                            | `<unknown>` |

##### `Meta.isDefEq` (`<unknown>`)

|     % |    Time | Callee                   | Location    |
| ----: | ------: | ------------------------ | ----------- |
| 48.0% |   1.25s | `Meta.isDefEq`           | `<unknown>` |
| 13.8% | 359.3ms | `Meta.isDefEq.assign`    | `<unknown>` |
| 13.3% | 347.5ms | `Meta.isDefEq.onFailure` | `<unknown>` |
|  9.6% | 251.9ms | `Meta.whnf`              | `<unknown>` |
|  3.5% |  92.2ms | `Meta.isDefEq.delta`     | `<unknown>` |

##### `addDecl` (`<unknown>`)

|     % |  Time | Callee   | Location    |
| ----: | ----: | -------- | ----------- |
| 74.1% | 1.85s | `Kernel` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.focus` (`<unknown>`)

|      % |  Time | Callee                                    | Location    |
| -----: | ----: | ----------------------------------------- | ----------- |
| 100.0% | 2.46s | `Elab.step: Lean.Parser.Tactic.tacticSeq` | `<unknown>` |

##### `Elab.def.processPreDef` (`<unknown>`)

|     % |    Time | Callee                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 57.9% |   1.41s | `Elab.step: tacticDecreasing_tactic` | `<unknown>` |
| 16.1% | 392.6ms | `addDecl`                            | `<unknown>` |
|  1.9% |  47.0ms | `Meta.check`                         | `<unknown>` |
|  0.9% |  22.3ms | `Meta.IndPredBelow.match`            | `<unknown>` |
|  0.4% |  10.3ms | `Meta.appBuilder`                    | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.case` (`<unknown>`)

|      % |  Time | Callee                                    | Location    |
| -----: | ----: | ----------------------------------------- | ----------- |
| 100.0% | 2.04s | `Elab.step: Lean.Parser.Tactic.tacticSeq` | `<unknown>` |

##### `Elab.definition.header` (`<unknown>`)

|     % |    Time | Callee                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 32.2% | 650.9ms | `Elab.step: Lean.Parser.Term.forall` | `<unknown>` |
| 32.2% | 650.1ms | `Elab.step: ident`                   | `<unknown>` |
| 16.3% | 328.3ms | `Elab.step: «term_=_»`               | `<unknown>` |
|  4.8% |  97.3ms | `Elab.step: «term_↔_»`               | `<unknown>` |
|  4.0% |  81.0ms | `Elab.step: Lean.Parser.Term.app`    | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.fun` (`<unknown>`)

|     % |   Time | Callee                                 | Location    |
| ----: | -----: | -------------------------------------- | ----------- |
| 96.4% |  1.82s | `Elab.step: Lean.Parser.Term.explicit` | `<unknown>` |
| 95.9% |  1.81s | `Elab.step: Lean.Parser.Term.match`    | `<unknown>` |
|  1.9% | 36.4ms | `Elab.step: term!_`                    | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.app` (`<unknown>`)

|     % |   Time | Callee                              | Location    |
| ----: | -----: | ----------------------------------- | ----------- |
| 85.9% |  1.62s | `Elab.app.args`                     | `<unknown>` |
|  2.9% | 54.1ms | `Elab.step: Lean.Parser.Term.paren` | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.explicit` (`<unknown>`)

|     % |  Time | Callee                            | Location    |
| ----: | ----: | --------------------------------- | ----------- |
| 99.9% | 1.85s | `Elab.step: Lean.Parser.Term.fun` | `<unknown>` |

##### `Elab.app.args` (`<unknown>`)

|     % |    Time | Callee                                      | Location    |
| ----: | ------: | ------------------------------------------- | ----------- |
| 35.2% | 650.0ms | `Elab.app.finalize`                         | `<unknown>` |
| 28.5% | 525.9ms | `Elab.step: Lean.Parser.Term.paren`         | `<unknown>` |
| 18.0% | 332.1ms | `Elab.step: ident`                          | `<unknown>` |
| 11.8% | 218.0ms | `Elab.step: Lean.Parser.Term.anonymousCtor` | `<unknown>` |
| 10.5% | 194.1ms | `Meta.isDefEq`                              | `<unknown>` |

## Hottest call stacks

Call stacks with the most time spent in their leaf frame.

|    % |    Time | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ---: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 8.7% |   2.27s | `Elab.step: Lean.Parser.Tactic.simp` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                          |
| 6.0% |   1.57s | `Meta.realizeConst` ← `Elab.step: Lean.Parser.Tactic.simp` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                    |
| 6.0% |   1.57s | `Kernel` ← `addDecl` ← `Elab.command: Lean.Parser.Command.inductive` ← `runFrontend`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 3.8% |   1.00s | `Meta.realizeConst` ← `Elab.step: Lean.Parser.Tactic.simp` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.allGoals` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.focus` ← `Elab.step: Lean.Parser.Tactic.«tactic_<;>_»` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                               |
| 2.9% | 755.4ms | `Elab.step: tacticDecreasing_trivial` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.first` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.first` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.paren` ← `Elab.step: tacticDecreasing_with_` ← `Elab.step: tacticDecreasing_tactic` ← `Elab.def.processPreDef` ← `Elab.async` |
| 2.4% | 625.8ms | `Elab.step: ident` ← `Elab.definition.header` ← `Elab.command: Lean.Parser.Command.theorem` ← `runFrontend`                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 2.1% | 552.2ms | `Elab.def.processPreDef` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 2.0% | 518.2ms | `Elab.command: Lean.Parser.Command.theorem` ← `runFrontend`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 1.8% | 464.1ms | `Elab.step: Lean.Parser.Tactic.simpa` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                         |
| 1.6% | 418.6ms | `Elab.step: Lean.Parser.Tactic.simp` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.allGoals` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.focus` ← `Elab.step: Lean.Parser.Tactic.«tactic_<;>_»` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                                                     |
| 1.5% | 396.7ms | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 1.5% | 392.6ms | `addDecl` ← `Elab.def.processPreDef` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 1.3% | 341.5ms | `Elab.step: Lean.Parser.Term.match` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                  |
| 1.3% | 338.4ms | `Elab.step: Lean.Parser.Tactic.simp` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.case` ← `Elab.step: Lean.Parser.Tactic.match` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                                                                                                         |
| 1.3% | 332.6ms | `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 1.1% | 279.2ms | `Kernel` ← `addDecl` ← `Elab.command: Lean.Parser.Command.structure` ← `runFrontend`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 0.8% | 211.8ms | `Kernel` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 0.7% | 190.2ms | `Elab.step: Lean.Parser.Tactic.simpa` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.case` ← `Elab.step: Lean.Parser.Tactic.match` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                                                                                                        |
| 0.7% | 185.5ms | `Elab.step: Lean.Parser.Term.match` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                     |
| 0.7% | 178.5ms | `Elab.definition.header` ← `Elab.command: Lean.Parser.Command.theorem` ← `runFrontend`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
