# Tracing profile

Spent 37.54s in an 8.43s recording.

| Category         |     % |    Time |
| ---------------- | ----: | ------: |
| Standard library | 89.7% |  33.66s |
| Native           |  9.3% |   3.49s |
| Ours             |  0.9% | 321.4ms |
| Compiler         |  0.2% |  62.4ms |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 29.12s (77.6%, self 3.8%) Elab.async
│   ├── 20.75s (55.3%, self 0.8%) Elab.definition.value
│   │   ├── 14.65s (39.0%) Elab.step: Lean.Parser.Tactic.tacticSeq
│   │   │   └── … 14.59s (38.9%, self 1.6%) Elab.step: Lean.Parser.Tactic.tacticSeq1Indented
│   │   │       ├── 7.44s (19.8%, self 12.8%) Elab.step: Lean.Parser.Tactic.simp
│   │   │       │   ├── 914.2ms (2.4%, self 1.7%, self 9.8% globally) Meta.isDefEq
│   │   │       │   │   └── 140.9ms (0.4%) Meta.isDefEq.onFailure
│   │   │       │   ├── 506.7ms (1.3%, self 2.4% globally) Meta.realizeConst
│   │   │       │   ├── 227.2ms (0.6%, self 1.4% globally) Meta.synthInstance
│   │   │       │   └── 972.0ms (2.6%) 7 more callees, led by (0.8%) Elab.step: Lean.Parser.Term.app
│   │   │       ├── 954.0ms (2.5%, self 1.5%) Elab.step: Lean.Parser.Tactic.simpa
│   │   │       │   └── 275.3ms (0.7%) Elab.step: Lean.Parser.Term.app
│   │   │       └── 5.58s (14.9%) 34 more callees, led by (2.0%) Elab.step: Lean.Parser.Tactic.refine
│   │   ├── … 4.73s (12.6%, self 3.8%, self 5.4% globally) Elab.step: Lean.Parser.Term.match
│   │   │   ├── … 1.06s (2.8%) Elab.step: Lean.Parser.Term.anonymousCtor
│   │   │   │   └── … 935.7ms (2.5%, self 1.8%, self 6.0% globally) Elab.step: Lean.Parser.Term.app
│   │   │   │       └── 278.1ms (0.7%) Elab.app.args …
│   │   │   └── 2.26s (6.0%) 11 more callees, led by (1.3%) Elab.step: Lean.Parser.Term.clear
│   │   └── 790.1ms (2.1%) Elab.step: Lean.Parser.Term.proj
│   │       ├── 404.9ms (1.1%) Elab.step: Lean.Parser.Term.paren …
│   │       └── 384.1ms (1.0%, self 1.4% globally) Elab.app.args
│   │           └── … 381.9ms (1.0%, self 7.3% globally) Meta.whnf
│   ├── 5.17s (13.8%, self 2.2%) Elab.def.processPreDef
│   │   ├── … 3.23s (8.6%) Elab.step: Lean.Parser.Tactic.tacticSeq1Indented
│   │   │   ├── 1.46s (3.9%, self 2.8%) Elab.step: tacticDecreasing_trivial
│   │   │   │   └── 412.4ms (1.1%) 8 more callees, led by (0.6%) Elab.step: Lean.Parser.Tactic.first
│   │   │   └── 1.66s (4.4%) 11 more callees, led by (1.3%) Elab.step: Lean.Parser.Tactic.assumption
│   │   └── 1.08s (2.9%) 7 more callees, led by (2.0%) addDecl
│   ├── 1.07s (2.9%, self 1.5%) Elab.lint
│   │   └── 500.7ms (1.3%) 5 more callees, led by (0.8%) Elab.lint: Batteries.Linter.UnreachableTactic.unreachableTacticLinter
│   └── 509.2ms (1.4%) Kernel
└── 8.43s (22.4%, self 5.6%) runFrontend
    ├── 3.31s (8.8%, self 2.2%) Elab.command: Lean.Parser.Command.theorem
    │   └── 2.48s (6.6%, self 0.6%) Elab.definition.header
    │       ├── 664.1ms (1.8%, self 1.7%, self 5.2% globally) Elab.step: ident
    │       └── 1.61s (4.3%) 5 more callees, led by (3.2%) Elab.step: Lean.Parser.Term.forall
    ├── 2.81s (7.5%) Elab.command: Lean.Parser.Command.inductive
    │   └── 2.79s (7.4%, self 2.4% globally) addDecl
    │       └── 2.79s (7.4%, self 9.3% globally) Kernel
    └── 218.7ms (0.6%) 3 more callees, led by (0.5%) Elab.command: Lean.Parser.Command.structure
```

## Hottest functions

### Self time

Functions with the most time spent within the function body, excluding callees.

|     % |    Time | Function                                                                | Location    |
| ----: | ------: | ----------------------------------------------------------------------- | ----------- |
| 13.2% |   4.95s | `Elab.step: Lean.Parser.Tactic.simp`                                    | `<unknown>` |
|  9.8% |   3.68s | `Meta.isDefEq`                                                          | `<unknown>` |
|  9.3% |   3.49s | `Kernel`                                                                | `<unknown>` |
|  7.3% |   2.74s | `Meta.whnf`                                                             | `<unknown>` |
|  6.0% |   2.25s | `Elab.step: Lean.Parser.Term.app`                                       | `<unknown>` |
|  5.6% |   2.09s | `runFrontend`                                                           | `<unknown>` |
|  5.4% |   2.01s | `Elab.step: Lean.Parser.Term.match`                                     | `<unknown>` |
|  5.2% |   1.93s | `Elab.step: ident`                                                      | `<unknown>` |
|  3.8% |   1.44s | `Elab.async`                                                            | `<unknown>` |
|  2.8% |   1.05s | `Elab.step: tacticDecreasing_trivial`                                   | `<unknown>` |
|  2.4% | 917.0ms | `addDecl`                                                               | `<unknown>` |
|  2.4% | 888.2ms | `Meta.realizeConst`                                                     | `<unknown>` |
|  2.2% | 823.2ms | `Elab.command: Lean.Parser.Command.theorem`                             | `<unknown>` |
|  2.2% | 819.0ms | `Elab.def.processPreDef`                                                | `<unknown>` |
|  1.9% | 726.3ms | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented`                      | `<unknown>` |
|  1.5% | 569.3ms | `Elab.lint`                                                             | `<unknown>` |
|  1.5% | 568.5ms | `Elab.step: Lean.Parser.Tactic.simpa`                                   | `<unknown>` |
|  1.4% | 541.2ms | `Meta.synthInstance`                                                    | `<unknown>` |
|  1.4% | 525.9ms | `Elab.app.args`                                                         | `<unknown>` |
|  0.8% | 299.8ms | `Elab.lint: Batteries.Linter.UnreachableTactic.unreachableTacticLinter` | `<unknown>` |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Standard library

|     % |    Time | Function                                           | Location    |
| ----: | ------: | -------------------------------------------------- | ----------- |
| 13.2% |   4.95s | `Elab.step: Lean.Parser.Tactic.simp`               | `<unknown>` |
|  9.8% |   3.68s | `Meta.isDefEq`                                     | `<unknown>` |
|  7.3% |   2.74s | `Meta.whnf`                                        | `<unknown>` |
|  6.0% |   2.25s | `Elab.step: Lean.Parser.Term.app`                  | `<unknown>` |
|  5.6% |   2.09s | `runFrontend`                                      | `<unknown>` |
|  5.4% |   2.01s | `Elab.step: Lean.Parser.Term.match`                | `<unknown>` |
|  5.2% |   1.93s | `Elab.step: ident`                                 | `<unknown>` |
|  3.8% |   1.44s | `Elab.async`                                       | `<unknown>` |
|  2.8% |   1.05s | `Elab.step: tacticDecreasing_trivial`              | `<unknown>` |
|  2.4% | 917.0ms | `addDecl`                                          | `<unknown>` |
|  2.4% | 888.2ms | `Meta.realizeConst`                                | `<unknown>` |
|  2.2% | 823.2ms | `Elab.command: Lean.Parser.Command.theorem`        | `<unknown>` |
|  2.2% | 819.0ms | `Elab.def.processPreDef`                           | `<unknown>` |
|  1.9% | 726.3ms | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |
|  1.5% | 569.3ms | `Elab.lint`                                        | `<unknown>` |
|  1.5% | 568.5ms | `Elab.step: Lean.Parser.Tactic.simpa`              | `<unknown>` |
|  1.4% | 541.2ms | `Meta.synthInstance`                               | `<unknown>` |
|  1.4% | 525.9ms | `Elab.app.args`                                    | `<unknown>` |
|  0.8% | 299.6ms | `Elab.definition.value`                            | `<unknown>` |
|  0.7% | 277.0ms | `Elab.step: Lean.Parser.Tactic.first`              | `<unknown>` |

##### Native

|    % |  Time | Function | Location    |
| ---: | ----: | -------- | ----------- |
| 9.3% | 3.49s | `Kernel` | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's self time. Inlining can make caller attribution imprecise.

##### `Elab.step: Lean.Parser.Tactic.simp` (`<unknown>`)

|     % |   Time | Caller                                             | Location    |
| ----: | -----: | -------------------------------------------------- | ----------- |
| 99.0% |  4.90s | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |
|  1.0% | 51.7ms | `Elab.step: tacticClean_wf`                        | `<unknown>` |

##### `Meta.isDefEq` (`<unknown>`)

|     % |    Time | Caller                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 47.9% |   1.76s | `Meta.isDefEq`                       | `<unknown>` |
| 10.0% | 368.2ms | `Meta.check`                         | `<unknown>` |
|  7.3% | 267.8ms | `Elab.step: Lean.Parser.Tactic.simp` | `<unknown>` |
|  5.8% | 213.6ms | `Meta.isDefEq.assign.checkTypes`     | `<unknown>` |
|  5.7% | 210.3ms | `Meta.synthInstance.tryResolve`      | `<unknown>` |

##### `Kernel` (`<unknown>`)

|     % |    Time | Caller       | Location    |
| ----: | ------: | ------------ | ----------- |
| 85.4% |   2.98s | `addDecl`    | `<unknown>` |
| 14.6% | 509.2ms | `Elab.async` | `<unknown>` |

##### `Meta.whnf` (`<unknown>`)

|     % |    Time | Caller                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 57.4% |   1.57s | `Meta.whnf`                          | `<unknown>` |
| 10.1% | 276.5ms | `Elab.step: Lean.Parser.Tactic.simp` | `<unknown>` |
|  5.4% | 149.0ms | `Elab.step: ident`                   | `<unknown>` |
|  4.6% | 125.5ms | `Meta.isDefEq`                       | `<unknown>` |
|  3.8% | 104.8ms | `Elab.step: Lean.Parser.Term.match`  | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.app` (`<unknown>`)

|     % |    Time | Caller                                      | Location    |
| ----: | ------: | ------------------------------------------- | ----------- |
| 41.8% | 941.3ms | `Elab.step: Lean.Parser.Term.anonymousCtor` | `<unknown>` |
| 30.7% | 691.8ms | `Elab.step: Lean.Parser.Term.paren`         | `<unknown>` |
|  5.8% | 131.4ms | `Elab.step: Lean.Parser.Tactic.simpa`       | `<unknown>` |
|  4.4% |  99.0ms | `Elab.step: Lean.Parser.Tactic.simp`        | `<unknown>` |
|  4.1% |  92.0ms | `Elab.step: Lean.Parser.Term.arrow`         | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.match` (`<unknown>`)

|     % |    Time | Caller                                         | Location    |
| ----: | ------: | ---------------------------------------------- | ----------- |
| 56.3% |   1.13s | `Elab.step: Lean.Parser.Term.fun`              | `<unknown>` |
| 21.1% | 424.7ms | `Elab.step: Lean.Parser.Term.let`              | `<unknown>` |
| 15.9% | 318.7ms | `Elab.step: Lean.Parser.Term.noImplicitLambda` | `<unknown>` |
|  4.1% |  81.7ms | `Elab.step: Lean.Parser.Term.have`             | `<unknown>` |
|  1.6% |  31.7ms | `Elab.step: Lean.Parser.Term.clear`            | `<unknown>` |

##### `Elab.step: ident` (`<unknown>`)

|     % |    Time | Caller                                | Location    |
| ----: | ------: | ------------------------------------- | ----------- |
| 33.1% | 639.6ms | `Elab.definition.header`              | `<unknown>` |
| 21.4% | 414.8ms | `Elab.step: Lean.Parser.Term.match`   | `<unknown>` |
| 14.9% | 287.7ms | `Elab.app.args`                       | `<unknown>` |
| 11.6% | 224.0ms | `Elab.step: Lean.Parser.Tactic.exact` | `<unknown>` |
|  5.5% | 106.6ms | `Elab.step: Lean.Parser.Tactic.simp`  | `<unknown>` |

##### `Elab.step: tacticDecreasing_trivial` (`<unknown>`)

|      % |  Time | Caller                                             | Location    |
| -----: | ----: | -------------------------------------------------- | ----------- |
| 100.0% | 1.05s | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |

##### `addDecl` (`<unknown>`)

|     % |    Time | Caller                                | Location    |
| ----: | ------: | ------------------------------------- | ----------- |
| 82.9% | 760.3ms | `Elab.def.processPreDef`              | `<unknown>` |
|  7.2% |  65.8ms | `Elab.step: Lean.Parser.Term.match`   | `<unknown>` |
|  6.9% |  63.6ms | `Elab.step: Lean.Parser.Tactic.simp`  | `<unknown>` |
|  1.6% |  14.7ms | `Meta.IndPredBelow.match`             | `<unknown>` |
|  1.4% |  12.6ms | `Elab.step: Lean.Parser.Tactic.simpa` | `<unknown>` |

##### `Meta.realizeConst` (`<unknown>`)

|     % |    Time | Caller                                     | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 57.0% | 506.7ms | `Elab.step: Lean.Parser.Tactic.simp`       | `<unknown>` |
| 22.0% | 195.8ms | `Elab.step: Lean.Parser.Tactic.unfold`     | `<unknown>` |
| 16.0% | 142.2ms | `Elab.step: Lean.Parser.Tactic.rewriteSeq` | `<unknown>` |
|  4.9% |  43.6ms | `Elab.step: Lean.Parser.Tactic.split`      | `<unknown>` |

##### `Elab.command: Lean.Parser.Command.theorem` (`<unknown>`)

|     % |    Time | Caller                                      | Location    |
| ----: | ------: | ------------------------------------------- | ----------- |
| 95.6% | 787.1ms | `runFrontend`                               | `<unknown>` |
|  3.1% |  25.4ms | `Elab.command: Lean.Parser.Command.theorem` | `<unknown>` |
|  1.3% |  10.7ms | `Elab.command: Lean.Parser.Command.in`      | `<unknown>` |

##### `Elab.def.processPreDef` (`<unknown>`)

|      % |    Time | Caller       | Location    |
| -----: | ------: | ------------ | ----------- |
| 100.0% | 819.0ms | `Elab.async` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` (`<unknown>`)

|      % |    Time | Caller                                    | Location    |
| -----: | ------: | ----------------------------------------- | ----------- |
| 100.0% | 726.3ms | `Elab.step: Lean.Parser.Tactic.tacticSeq` | `<unknown>` |

##### `Elab.lint` (`<unknown>`)

|      % |    Time | Caller       | Location    |
| -----: | ------: | ------------ | ----------- |
| 100.0% | 569.3ms | `Elab.async` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.simpa` (`<unknown>`)

|      % |    Time | Caller                                             | Location    |
| -----: | ------: | -------------------------------------------------- | ----------- |
| 100.0% | 568.5ms | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |

##### `Meta.synthInstance` (`<unknown>`)

|     % |    Time | Caller                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 62.3% | 337.4ms | `Meta.synthInstance`                 | `<unknown>` |
| 16.6% |  89.6ms | `Elab.app.finalize`                  | `<unknown>` |
|  6.8% |  36.6ms | `Elab.step: Lean.Parser.Tactic.simp` | `<unknown>` |
|  6.1% |  32.8ms | `Meta.isDefEq.onFailure`             | `<unknown>` |
|  3.4% |  18.5ms | `Elab.app.args`                      | `<unknown>` |

##### `Elab.app.args` (`<unknown>`)

|     % |    Time | Caller                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 57.4% | 302.1ms | `Elab.step: Lean.Parser.Term.app`    | `<unknown>` |
| 21.6% | 113.4ms | `Elab.step: Lean.Parser.Term.binop`  | `<unknown>` |
| 20.9% | 109.6ms | `Elab.step: ident`                   | `<unknown>` |
|  0.1% |   0.7ms | `Elab.step: Lean.Parser.Term.proj`   | `<unknown>` |
| <0.1% |  39.1µs | `Elab.step: Lean.Parser.Term.binrel` | `<unknown>` |

##### `Elab.lint: Batteries.Linter.UnreachableTactic.unreachableTacticLinter` (`<unknown>`)

|      % |    Time | Caller      | Location    |
| -----: | ------: | ----------- | ----------- |
| 100.0% | 299.8ms | `Elab.lint` | `<unknown>` |

##### `Elab.definition.value` (`<unknown>`)

|      % |    Time | Caller       | Location    |
| -----: | ------: | ------------ | ----------- |
| 100.0% | 299.6ms | `Elab.async` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.first` (`<unknown>`)

|     % |    Time | Caller                                             | Location    |
| ----: | ------: | -------------------------------------------------- | ----------- |
| 76.4% | 211.6ms | `Elab.step: tacticDecreasing_trivial`              | `<unknown>` |
|  8.6% |  23.7ms | `Elab.step: Array.tacticArray_mem_dec`             | `<unknown>` |
|  7.7% |  21.4ms | `Elab.step: Array.tacticArray_get_dec`             | `<unknown>` |
|  5.1% |  14.1ms | `Elab.step: List.tacticSizeOf_list_dec`            | `<unknown>` |
|  2.1% |   5.8ms | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |

### Total time

Functions with the most time spent within the function and its callees.

|     % |   Time | Function                                           | Location    |
| ----: | -----: | -------------------------------------------------- | ----------- |
| 77.6% | 29.12s | `Elab.async`                                       | `<unknown>` |
| 55.3% | 20.75s | `Elab.definition.value`                            | `<unknown>` |
| 47.8% | 17.95s | `Elab.step: Lean.Parser.Tactic.tacticSeq`          | `<unknown>` |
| 47.8% | 17.93s | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |
| 22.4% |  8.43s | `runFrontend`                                      | `<unknown>` |
| 20.4% |  7.65s | `Elab.step: Lean.Parser.Tactic.simp`               | `<unknown>` |
| 16.1% |  6.03s | `Meta.isDefEq`                                     | `<unknown>` |
| 15.4% |  5.76s | `Elab.step: Lean.Parser.Term.match`                | `<unknown>` |
| 14.4% |  5.41s | `Elab.step: Lean.Parser.Tactic.paren`              | `<unknown>` |
| 13.8% |  5.17s | `Elab.def.processPreDef`                           | `<unknown>` |
| 13.6% |  5.10s | `Elab.step: Lean.Parser.Term.app`                  | `<unknown>` |
| 13.5% |  5.06s | `Elab.step: Lean.Parser.Term.fun`                  | `<unknown>` |
| 13.0% |  4.87s | `Elab.step: Lean.Parser.Term.explicit`             | `<unknown>` |
| 12.1% |  4.54s | `Elab.app.args`                                    | `<unknown>` |
| 10.4% |  3.90s | `addDecl`                                          | `<unknown>` |
|  9.6% |  3.61s | `Elab.step: Lean.Parser.Tactic.first`              | `<unknown>` |
|  9.3% |  3.49s | `Kernel`                                           | `<unknown>` |
|  8.8% |  3.32s | `Elab.command: Lean.Parser.Command.theorem`        | `<unknown>` |
|  8.8% |  3.29s | `Elab.step: Lean.Parser.Tactic.focus`              | `<unknown>` |
|  8.7% |  3.27s | `Elab.step: tacticDecreasing_tactic`               | `<unknown>` |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Standard library

|     % |   Time | Function                                           | Location    |
| ----: | -----: | -------------------------------------------------- | ----------- |
| 77.6% | 29.12s | `Elab.async`                                       | `<unknown>` |
| 55.3% | 20.75s | `Elab.definition.value`                            | `<unknown>` |
| 47.8% | 17.95s | `Elab.step: Lean.Parser.Tactic.tacticSeq`          | `<unknown>` |
| 47.8% | 17.93s | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |
| 22.4% |  8.43s | `runFrontend`                                      | `<unknown>` |
| 20.4% |  7.65s | `Elab.step: Lean.Parser.Tactic.simp`               | `<unknown>` |
| 16.1% |  6.03s | `Meta.isDefEq`                                     | `<unknown>` |
| 15.4% |  5.76s | `Elab.step: Lean.Parser.Term.match`                | `<unknown>` |
| 14.4% |  5.41s | `Elab.step: Lean.Parser.Tactic.paren`              | `<unknown>` |
| 13.8% |  5.17s | `Elab.def.processPreDef`                           | `<unknown>` |
| 13.6% |  5.10s | `Elab.step: Lean.Parser.Term.app`                  | `<unknown>` |
| 13.5% |  5.06s | `Elab.step: Lean.Parser.Term.fun`                  | `<unknown>` |
| 13.0% |  4.87s | `Elab.step: Lean.Parser.Term.explicit`             | `<unknown>` |
| 12.1% |  4.54s | `Elab.app.args`                                    | `<unknown>` |
| 10.4% |  3.90s | `addDecl`                                          | `<unknown>` |
|  9.6% |  3.61s | `Elab.step: Lean.Parser.Tactic.first`              | `<unknown>` |
|  8.8% |  3.32s | `Elab.command: Lean.Parser.Command.theorem`        | `<unknown>` |
|  8.8% |  3.29s | `Elab.step: Lean.Parser.Tactic.focus`              | `<unknown>` |
|  8.7% |  3.27s | `Elab.step: tacticDecreasing_tactic`               | `<unknown>` |
|  8.7% |  3.27s | `Elab.step: tacticDecreasing_with_`                | `<unknown>` |

##### Native

|    % |  Time | Function | Location    |
| ---: | ----: | -------- | ----------- |
| 9.3% | 3.49s | `Kernel` | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `Elab.definition.value` (`<unknown>`)

|      % |   Time | Caller       | Location    |
| -----: | -----: | ------------ | ----------- |
| 100.0% | 20.75s | `Elab.async` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.tacticSeq` (`<unknown>`)

|     % |   Time | Caller                                   | Location    |
| ----: | -----: | ---------------------------------------- | ----------- |
| 81.6% | 14.65s | `Elab.definition.value`                  | `<unknown>` |
| 30.1% |  5.40s | `Elab.step: Lean.Parser.Tactic.paren`    | `<unknown>` |
| 20.1% |  3.61s | `Elab.step: Lean.Parser.Tactic.first`    | `<unknown>` |
| 18.3% |  3.29s | `Elab.step: Lean.Parser.Tactic.focus`    | `<unknown>` |
| 10.2% |  1.83s | `Elab.step: Lean.Parser.Tactic.allGoals` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` (`<unknown>`)

|      % |   Time | Caller                                    | Location    |
| -----: | -----: | ----------------------------------------- | ----------- |
| 100.0% | 17.93s | `Elab.step: Lean.Parser.Tactic.tacticSeq` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.simp` (`<unknown>`)

|     % |   Time | Caller                                             | Location    |
| ----: | -----: | -------------------------------------------------- | ----------- |
| 99.3% |  7.60s | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |
|  0.7% | 51.7ms | `Elab.step: tacticClean_wf`                        | `<unknown>` |

##### `Meta.isDefEq` (`<unknown>`)

|     % |    Time | Caller                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 62.6% |   3.78s | `Meta.isDefEq`                       | `<unknown>` |
| 21.0% |   1.27s | `Elab.app.finalize`                  | `<unknown>` |
| 15.8% | 950.3ms | `Elab.step: Lean.Parser.Tactic.simp` | `<unknown>` |
|  8.5% | 511.2ms | `Meta.synthInstance.tryResolve`      | `<unknown>` |
|  8.3% | 502.1ms | `Meta.isDefEq.delta`                 | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.match` (`<unknown>`)

|     % |    Time | Caller                                         | Location    |
| ----: | ------: | ---------------------------------------------- | ----------- |
| 82.1% |   4.73s | `Elab.step: Lean.Parser.Term.fun`              | `<unknown>` |
| 33.5% |   1.93s | `Elab.step: Lean.Parser.Term.let`              | `<unknown>` |
|  7.6% | 438.0ms | `Elab.step: Lean.Parser.Term.noImplicitLambda` | `<unknown>` |
|  7.5% | 430.9ms | `Elab.step: Lean.Parser.Term.clear`            | `<unknown>` |
|  3.5% | 199.2ms | `Elab.step: Lean.Parser.Term.have`             | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.paren` (`<unknown>`)

|     % |    Time | Caller                                             | Location    |
| ----: | ------: | -------------------------------------------------- | ----------- |
| 60.5% |   3.27s | `Elab.step: tacticDecreasing_with_`                | `<unknown>` |
| 26.8% |   1.45s | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |
| 24.2% |   1.31s | `Elab.step: Lean.Parser.Tactic.rwSeq`              | `<unknown>` |
|  8.7% | 468.3ms | `Elab.step: Lean.Parser.Tactic.withAnnotateState`  | `<unknown>` |
|  2.0% | 107.2ms | `Elab.step: Lean.Parser.Tactic.induction`          | `<unknown>` |

##### `Elab.def.processPreDef` (`<unknown>`)

|      % |  Time | Caller       | Location    |
| -----: | ----: | ------------ | ----------- |
| 100.0% | 5.17s | `Elab.async` | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.app` (`<unknown>`)

|     % |    Time | Caller                                      | Location    |
| ----: | ------: | ------------------------------------------- | ----------- |
| 34.8% |   1.77s | `Elab.step: Lean.Parser.Term.anonymousCtor` | `<unknown>` |
| 18.6% | 949.5ms | `Elab.step: Lean.Parser.Term.paren`         | `<unknown>` |
| 12.0% | 610.8ms | `Elab.step: Lean.Parser.Term.binrel`        | `<unknown>` |
|  6.7% | 343.4ms | `Elab.step: Lean.Parser.Term.arrow`         | `<unknown>` |
|  6.6% | 339.0ms | `Elab.step: Lean.Parser.Term.clear`         | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.fun` (`<unknown>`)

|     % |    Time | Caller                                 | Location    |
| ----: | ------: | -------------------------------------- | ----------- |
| 95.9% |   4.85s | `Elab.step: Lean.Parser.Term.explicit` | `<unknown>` |
|  3.6% | 180.3ms | `Elab.app.args`                        | `<unknown>` |
|  0.6% |  28.7ms | `Elab.step: Lean.Parser.Term.paren`    | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.explicit` (`<unknown>`)

|     % |   Time | Caller                              | Location    |
| ----: | -----: | ----------------------------------- | ----------- |
| 99.7% |  4.85s | `Elab.definition.value`             | `<unknown>` |
| 95.4% |  4.64s | `Elab.step: Lean.Parser.Term.fun`   | `<unknown>` |
|  0.3% | 12.9ms | `Elab.step: Lean.Parser.Term.match` | `<unknown>` |

##### `Elab.app.args` (`<unknown>`)

|     % |    Time | Caller                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 78.0% |   3.54s | `Elab.step: Lean.Parser.Term.app`    | `<unknown>` |
| 15.4% | 699.0ms | `Elab.step: ident`                   | `<unknown>` |
| 10.7% | 485.3ms | `Elab.step: Lean.Parser.Term.binop`  | `<unknown>` |
|  9.3% | 421.5ms | `Elab.step: Lean.Parser.Term.proj`   | `<unknown>` |
|  0.9% |  39.2ms | `Elab.step: Lean.Parser.Term.binrel` | `<unknown>` |

##### `addDecl` (`<unknown>`)

|     % |    Time | Caller                                        | Location    |
| ----: | ------: | --------------------------------------------- | ----------- |
| 71.6% |   2.79s | `Elab.command: Lean.Parser.Command.inductive` | `<unknown>` |
| 19.5% | 760.3ms | `Elab.def.processPreDef`                      | `<unknown>` |
|  4.9% | 191.9ms | `Elab.command: Lean.Parser.Command.structure` | `<unknown>` |
|  1.7% |  65.8ms | `Elab.step: Lean.Parser.Term.match`           | `<unknown>` |
|  1.6% |  63.6ms | `Elab.step: Lean.Parser.Tactic.simp`          | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.first` (`<unknown>`)

|     % |    Time | Caller                                             | Location    |
| ----: | ------: | -------------------------------------------------- | ----------- |
| 87.0% |   3.14s | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |
| 26.8% | 968.4ms | `Elab.step: tacticDecreasing_trivial`              | `<unknown>` |
| 13.0% | 468.3ms | `Elab.step: Lean.Parser.Tactic.tacticTry_`         | `<unknown>` |
|  4.3% | 155.0ms | `Elab.step: List.tacticSizeOf_list_dec`            | `<unknown>` |
|  2.6% |  95.5ms | `Elab.step: Array.tacticArray_get_dec`             | `<unknown>` |

##### `Kernel` (`<unknown>`)

|     % |    Time | Caller       | Location    |
| ----: | ------: | ------------ | ----------- |
| 85.4% |   2.98s | `addDecl`    | `<unknown>` |
| 14.6% | 509.2ms | `Elab.async` | `<unknown>` |

##### `Elab.command: Lean.Parser.Command.theorem` (`<unknown>`)

|     % |    Time | Caller                                      | Location    |
| ----: | ------: | ------------------------------------------- | ----------- |
| 99.7% |   3.31s | `runFrontend`                               | `<unknown>` |
|  3.4% | 112.5ms | `Elab.command: Lean.Parser.Command.theorem` | `<unknown>` |
|  0.3% |  10.7ms | `Elab.command: Lean.Parser.Command.in`      | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.focus` (`<unknown>`)

|     % |    Time | Caller                                             | Location    |
| ----: | ------: | -------------------------------------------------- | ----------- |
| 77.9% |   2.56s | `Elab.step: Lean.Parser.Tactic.«tactic_<;>_»`      | `<unknown>` |
| 19.4% | 640.2ms | `Elab.step: Lean.Parser.Tactic.tacticRefine_lift_` | `<unknown>` |
|  2.1% |  67.6ms | `Elab.step: Batteries.Tactic.seq_focus`            | `<unknown>` |
|  0.6% |  19.9ms | `Elab.step: Lean.Parser.Tactic.tacticHave__`       | `<unknown>` |

##### `Elab.step: tacticDecreasing_tactic` (`<unknown>`)

|      % |  Time | Caller                   | Location    |
| -----: | ----: | ------------------------ | ----------- |
| 100.0% | 3.27s | `Elab.def.processPreDef` | `<unknown>` |

##### `Elab.step: tacticDecreasing_with_` (`<unknown>`)

|      % |  Time | Caller                               | Location    |
| -----: | ----: | ------------------------------------ | ----------- |
| 100.0% | 3.27s | `Elab.step: tacticDecreasing_tactic` | `<unknown>` |

#### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `Elab.async` (`<unknown>`)

|     % |    Time | Callee                   | Location    |
| ----: | ------: | ------------------------ | ----------- |
| 71.2% |  20.75s | `Elab.definition.value`  | `<unknown>` |
| 17.8% |   5.17s | `Elab.def.processPreDef` | `<unknown>` |
|  3.7% |   1.07s | `Elab.lint`              | `<unknown>` |
|  1.7% | 509.2ms | `Kernel`                 | `<unknown>` |
|  0.3% |  80.4ms | `Elab.def.maxSharing`    | `<unknown>` |

##### `Elab.definition.value` (`<unknown>`)

|     % |    Time | Callee                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 70.6% |  14.65s | `Elab.step: Lean.Parser.Tactic.tacticSeq` | `<unknown>` |
| 23.4% |   4.85s | `Elab.step: Lean.Parser.Term.explicit`    | `<unknown>` |
|  3.8% | 790.1ms | `Elab.step: Lean.Parser.Term.proj`        | `<unknown>` |
|  0.5% |  94.8ms | `Elab.step: Lean.Parser.Term.app`         | `<unknown>` |
|  0.2% |  31.2ms | `Meta.instantiateMVars`                   | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.tacticSeq` (`<unknown>`)

|     % |   Time | Callee                                             | Location    |
| ----: | -----: | -------------------------------------------------- | ----------- |
| 99.9% | 17.93s | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` (`<unknown>`)

|     % |  Time | Callee                                        | Location    |
| ----: | ----: | --------------------------------------------- | ----------- |
| 42.4% | 7.60s | `Elab.step: Lean.Parser.Tactic.simp`          | `<unknown>` |
| 17.5% | 3.14s | `Elab.step: Lean.Parser.Tactic.first`         | `<unknown>` |
| 15.0% | 2.69s | `Elab.step: tacticDecreasing_trivial`         | `<unknown>` |
| 13.2% | 2.38s | `Elab.step: Lean.Parser.Tactic.«tactic_<;>_»` | `<unknown>` |
| 10.4% | 1.86s | `Elab.step: Lean.Parser.Tactic.allGoals`      | `<unknown>` |

##### `runFrontend` (`<unknown>`)

|     % |    Time | Callee                                         | Location    |
| ----: | ------: | ---------------------------------------------- | ----------- |
| 39.3% |   3.31s | `Elab.command: Lean.Parser.Command.theorem`    | `<unknown>` |
| 33.3% |   2.81s | `Elab.command: Lean.Parser.Command.inductive`  | `<unknown>` |
|  2.3% | 194.5ms | `Elab.command: Lean.Parser.Command.structure`  | `<unknown>` |
|  0.2% |  13.3ms | `Elab.command: Lean.Parser.Command.definition` | `<unknown>` |
|  0.1% |  10.9ms | `Elab.command: Lean.Parser.Command.in`         | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.simp` (`<unknown>`)

|     % |    Time | Callee                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 12.4% | 950.3ms | `Meta.isDefEq`                    | `<unknown>` |
|  6.6% | 506.7ms | `Meta.realizeConst`               | `<unknown>` |
|  4.0% | 302.7ms | `Elab.step: Lean.Parser.Term.app` | `<unknown>` |
|  3.6% | 276.5ms | `Meta.whnf`                       | `<unknown>` |
|  3.0% | 227.2ms | `Meta.synthInstance`              | `<unknown>` |

##### `Meta.isDefEq` (`<unknown>`)

|     % |    Time | Callee                   | Location    |
| ----: | ------: | ------------------------ | ----------- |
| 62.6% |   3.78s | `Meta.isDefEq`           | `<unknown>` |
| 24.2% |   1.46s | `Meta.whnf`              | `<unknown>` |
| 10.7% | 648.1ms | `Meta.isDefEq.assign`    | `<unknown>` |
|  9.0% | 541.4ms | `Meta.isDefEq.onFailure` | `<unknown>` |
|  8.8% | 530.1ms | `Meta.isDefEq.delta`     | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.match` (`<unknown>`)

|     % |    Time | Callee                                      | Location    |
| ----: | ------: | ------------------------------------------- | ----------- |
| 42.9% |   2.47s | `Elab.step: Lean.Parser.Term.clear`         | `<unknown>` |
| 22.8% |   1.31s | `Elab.step: Lean.Parser.Term.anonymousCtor` | `<unknown>` |
|  9.1% | 524.1ms | `Elab.step: ident`                          | `<unknown>` |
|  6.1% | 349.7ms | `Meta.check`                                | `<unknown>` |
|  4.2% | 244.2ms | `Meta.isDefEq`                              | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.paren` (`<unknown>`)

|      % |  Time | Callee                                    | Location    |
| -----: | ----: | ----------------------------------------- | ----------- |
| 100.0% | 5.40s | `Elab.step: Lean.Parser.Tactic.tacticSeq` | `<unknown>` |

##### `Elab.def.processPreDef` (`<unknown>`)

|     % |    Time | Callee                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 63.2% |   3.27s | `Elab.step: tacticDecreasing_tactic` | `<unknown>` |
| 14.7% | 760.3ms | `addDecl`                            | `<unknown>` |
|  2.6% | 136.2ms | `Meta.check`                         | `<unknown>` |
|  1.2% |  59.8ms | `Meta.whnf`                          | `<unknown>` |
|  1.0% |  53.5ms | `Meta.IndPredBelow.match`            | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.app` (`<unknown>`)

|     % |  Time | Callee          | Location    |
| ----: | ----: | --------------- | ----------- |
| 69.4% | 3.54s | `Elab.app.args` | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.fun` (`<unknown>`)

|     % |    Time | Callee                                 | Location    |
| ----: | ------: | -------------------------------------- | ----------- |
| 93.5% |   4.73s | `Elab.step: Lean.Parser.Term.match`    | `<unknown>` |
| 91.7% |   4.64s | `Elab.step: Lean.Parser.Term.explicit` | `<unknown>` |
|  3.3% | 169.3ms | `Elab.step: «term_=_»`                 | `<unknown>` |
|  0.6% |  28.6ms | `Elab.step: «term_::_»`                | `<unknown>` |
|  0.4% |  18.5ms | `Meta.isDefEq`                         | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.explicit` (`<unknown>`)

|     % |  Time | Callee                            | Location    |
| ----: | ----: | --------------------------------- | ----------- |
| 99.7% | 4.85s | `Elab.step: Lean.Parser.Term.fun` | `<unknown>` |

##### `Elab.app.args` (`<unknown>`)

|     % |    Time | Callee                                      | Location    |
| ----: | ------: | ------------------------------------------- | ----------- |
| 37.6% |   1.70s | `Elab.app.finalize`                         | `<unknown>` |
| 22.9% |   1.04s | `Elab.step: Lean.Parser.Term.anonymousCtor` | `<unknown>` |
| 20.9% | 949.7ms | `Elab.step: Lean.Parser.Term.paren`         | `<unknown>` |
|  9.9% | 446.9ms | `Elab.step: ident`                          | `<unknown>` |
|  7.1% | 321.6ms | `Meta.isDefEq`                              | `<unknown>` |

##### `addDecl` (`<unknown>`)

|     % |  Time | Callee   | Location    |
| ----: | ----: | -------- | ----------- |
| 76.5% | 2.98s | `Kernel` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.first` (`<unknown>`)

|     % |  Time | Callee                                    | Location    |
| ----: | ----: | ----------------------------------------- | ----------- |
| 99.9% | 3.61s | `Elab.step: Lean.Parser.Tactic.tacticSeq` | `<unknown>` |

##### `Elab.command: Lean.Parser.Command.theorem` (`<unknown>`)

|     % |    Time | Callee                                      | Location    |
| ----: | ------: | ------------------------------------------- | ----------- |
| 74.8% |   2.48s | `Elab.definition.header`                    | `<unknown>` |
|  3.4% | 112.5ms | `Elab.command: Lean.Parser.Command.theorem` | `<unknown>` |
|  0.4% |  12.0ms | `Elab.attribute`                            | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.focus` (`<unknown>`)

|     % |  Time | Callee                                    | Location    |
| ----: | ----: | ----------------------------------------- | ----------- |
| 99.9% | 3.29s | `Elab.step: Lean.Parser.Tactic.tacticSeq` | `<unknown>` |

##### `Elab.step: tacticDecreasing_tactic` (`<unknown>`)

|      % |  Time | Callee                              | Location    |
| -----: | ----: | ----------------------------------- | ----------- |
| 100.0% | 3.27s | `Elab.step: tacticDecreasing_with_` | `<unknown>` |

##### `Elab.step: tacticDecreasing_with_` (`<unknown>`)

|      % |  Time | Callee                                | Location    |
| -----: | ----: | ------------------------------------- | ----------- |
| 100.0% | 3.27s | `Elab.step: Lean.Parser.Tactic.paren` | `<unknown>` |

## Hottest call stacks

Call stacks with the most time spent in their leaf frame.

|    % |    Time | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ---: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 8.6% |   3.24s | `Elab.step: Lean.Parser.Tactic.simp` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                          |
| 7.4% |   2.79s | `Kernel` ← `addDecl` ← `Elab.command: Lean.Parser.Command.inductive` ← `runFrontend`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 2.8% |   1.05s | `Elab.step: tacticDecreasing_trivial` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.first` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.first` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.paren` ← `Elab.step: tacticDecreasing_with_` ← `Elab.step: tacticDecreasing_tactic` ← `Elab.def.processPreDef` ← `Elab.async` |
| 2.4% | 886.7ms | `Elab.step: Lean.Parser.Tactic.simp` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.allGoals` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.focus` ← `Elab.step: Lean.Parser.Tactic.«tactic_<;>_»` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                                                     |
| 2.2% | 819.0ms | `Elab.def.processPreDef` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 2.1% | 787.1ms | `Elab.command: Lean.Parser.Command.theorem` ← `runFrontend`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 2.0% | 760.3ms | `addDecl` ← `Elab.def.processPreDef` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 1.7% | 639.6ms | `Elab.step: ident` ← `Elab.definition.header` ← `Elab.command: Lean.Parser.Command.theorem` ← `runFrontend`                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 1.5% | 569.3ms | `Elab.lint` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 1.4% | 509.2ms | `Kernel` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 1.1% | 418.1ms | `Elab.step: Lean.Parser.Term.match` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                     |
| 1.1% | 404.8ms | `Elab.step: Lean.Parser.Term.app` ← `Elab.step: Lean.Parser.Term.paren` ← `Elab.step: Lean.Parser.Term.proj` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 1.1% | 395.1ms | `Elab.step: Lean.Parser.Term.match` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                  |
| 1.0% | 362.6ms | `Meta.realizeConst` ← `Elab.step: Lean.Parser.Tactic.simp` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.allGoals` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.focus` ← `Elab.step: Lean.Parser.Tactic.«tactic_<;>_»` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                               |
| 0.9% | 329.3ms | `Elab.step: Lean.Parser.Tactic.simpa` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                         |
| 0.8% | 299.8ms | `Elab.lint: Batteries.Linter.UnreachableTactic.unreachableTacticLinter` ← `Elab.lint` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 0.8% | 299.6ms | `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 0.8% | 292.9ms | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 0.8% | 291.5ms | `Elab.step: Lean.Parser.Term.match` ← `Elab.step: Lean.Parser.Term.noImplicitLambda` ← `Elab.step: Lean.Parser.Tactic.refine` ← `Elab.step: Lean.Parser.Tactic.match` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                         |
| 0.6% | 237.5ms | `Elab.step: ident` ← `Elab.step: Lean.Parser.Term.match` ← `Elab.step: Lean.Parser.Term.let` ← `Elab.step: Lean.Parser.Term.clear` ← `Elab.step: Lean.Parser.Term.clear` ← `Elab.step: Lean.Parser.Term.match` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                       |
