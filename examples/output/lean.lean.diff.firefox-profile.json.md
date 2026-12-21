# Tracing profile diff

Spent 37.54s → 26.17s (-11.373s, -30.3%) in an 8.43s → 6.42s recording.

| Category         | Change |     Delta |             % |             Time |
| ---------------- | -----: | --------: | ------------: | ---------------: |
| Standard library | -28.6% |   -9.631s | 89.7% → 91.8% |  33.66s → 24.03s |
| Native           | -41.0% |   -1.432s |   9.3% → 7.9% |    3.49s → 2.06s |
| Ours             | -94.9% | -304.93ms |   0.9% → 0.1% | 321.4ms → 16.5ms |
| Compiler         |  -7.6% |   -4.71ms |          0.2% |  62.4ms → 57.7ms |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
├── 29.12s → 19.75s (77.6% → 75.5%, self 3.8% → 4.6%) Elab.async
│   ├── 20.75s → 15.32s (55.3% → 58.5%, self 0.8% → 1.3%) Elab.definition.value
│   │   ├── 14.65s → 13.09s (39.0% → 50.0%) Elab.step: Lean.Parser.Tactic.tacticSeq
│   │   │   └── … 14.59s → 13.08s (38.9% → 50.0%, self 1.6% → 2.3%) Elab.step: Lean.Parser.Tactic.tacticSeq1Indented
│   │   │       ├── 7.44s → 7.62s (19.8% → 29.1%, self 12.8% → 13.9%) Elab.step: Lean.Parser.Tactic.simp
│   │   │       │   ├── 506.7ms → 2.78s (1.3% → 10.6%, self 2.4% → 10.9% globally) Meta.realizeConst
│   │   │       │   ├── 227.2ms → 12.5ms (0.6% → <0.1%, self 1.4% → 0.9% globally) Meta.synthInstance
│   │   │       │   └── 1.89s → 1.18s (5.0% → 4.5%) 8 more callees, led by (2.4% → 2.1%) Meta.isDefEq
│   │   │       ├── 954.0ms → 1.57s (2.5% → 6.0%, self 1.5% → 4.5%) Elab.step: Lean.Parser.Tactic.simpa
│   │   │       │   └── 385.5ms → 403.8ms (1.0% → 1.5%) 5 more callees, led by (0.7%) Elab.step: Lean.Parser.Term.app
│   │   │       └── 5.58s → 3.29s (14.9% → 12.6%) 35 more callees, led by (2.0% → 2.3%) Elab.step: Lean.Parser.Tactic.refine
│   │   ├── … 4.73s → 1.79s (12.6% → 6.8%, self 3.8% → 2.6%, self 5.4% → 3.7% globally) Elab.step: Lean.Parser.Term.match
│   │   │   ├── … 1.06s → 74.9ms (2.8% → 0.3%) Elab.step: Lean.Parser.Term.anonymousCtor
│   │   │   │   └── … 935.7ms → 14.8ms (2.5% → 0.1%, self 1.8% → <0.1%, self 6.0% → 1.5% globally) Elab.step: Lean.Parser.Term.app
│   │   │   │       └── 278.1ms → 14.8ms (0.7% → 0.1%) Elab.app.args …
│   │   │   ├── … 476.3ms → 72.3ms (1.3% → 0.3%, self 1.0% → 0.3%, self 5.2% → 4.4% globally) Elab.step: ident
│   │   │   ├── … 146.8ms → 0ms (0.4% → 0.0%) Meta.Match.match
│   │   │   └── 1.64s → 955.1ms (4.4% → 3.6%) 12 more callees, led by (0.9%) Meta.check
│   │   └── 790.1ms → 0ms (2.1% → 0.0%) Elab.step: Lean.Parser.Term.proj
│   │       ├── 404.9ms → 0ms (1.1% → 0.0%) Elab.step: Lean.Parser.Term.paren …
│   │       └── … 383.6ms → 0ms (1.0% → 0.0%, self 9.8% → 7.6% globally) Meta.isDefEq
│   │           └── … 381.9ms → 0ms (1.0% → 0.0%, self 7.3% → 5.9% globally) Meta.whnf
│   ├── 5.17s → 2.43s (13.8% → 9.3%, self 2.2% → 2.1%) Elab.def.processPreDef
│   │   ├── … 3.23s → 1.40s (8.6% → 5.4%) Elab.step: Lean.Parser.Tactic.tacticSeq1Indented
│   │   │   ├── 1.46s → 939.5ms (3.9% → 3.6%, self 2.8% → 2.9%) Elab.step: tacticDecreasing_trivial
│   │   │   │   └── 412.4ms → 184.1ms (1.1% → 0.7%) 8 more callees, led by (0.6%) Elab.step: Lean.Parser.Tactic.first
│   │   │   └── 1.66s → 413.8ms (4.4% → 1.6%) 11 more callees, led by (1.3% → 0.9%) Elab.step: Lean.Parser.Tactic.assumption
│   │   └── 1.08s → 472.3ms (2.9% → 1.8%) 8 more callees, led by (2.0% → 1.5%) addDecl
│   ├── 1.07s → 389.9ms (2.9% → 1.5%, self 1.5% → 0.7%) Elab.lint
│   │   ├── 299.8ms → 0ms (0.8% → 0.0%) Elab.lint: Batteries.Linter.UnreachableTactic.unreachableTacticLinter
│   │   └── 43.7ms → 172.1ms (0.1% → 0.7%) Elab.lint: Lean.Linter.constructorNameAsVariable
│   └── 684.1ms → 389.3ms (1.8% → 1.5%) 4 more callees, led by (1.4% → 0.8%) Kernel
└── 8.43s → 6.42s (22.4% → 24.5%, self 5.6% → 6.9%) runFrontend
    ├── 3.31s → 2.55s (8.8% → 9.7%, self 2.2% → 2.0%) Elab.command: Lean.Parser.Command.theorem
    │   └── … 2.48s → 2.00s (6.6% → 7.7%, self 0.6% → 0.7%) Elab.definition.header
    │       └── 2.27s → 1.82s (6.1% → 7.0%) 8 more callees, led by (3.2% → 2.5%) Elab.step: Lean.Parser.Term.forall
    ├── 2.81s → 1.62s (7.5% → 6.2%) Elab.command: Lean.Parser.Command.inductive
    │   └── 2.79s → 1.57s (7.4% → 6.0%, self 2.4% → 2.5% globally) addDecl
    │       └── 2.79s → 1.57s (7.4% → 6.0%, self 9.3% → 7.9% globally) Kernel
    └── 218.7ms → 442.0ms (0.6% → 1.7%) 3 more callees, led by (0.5% → 1.1%) Elab.command: Lean.Parser.Command.structure
```

## Hottest functions

### Self time

#### Regressions

Functions with the largest increase in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

|   Change |     Delta |            % |              Time | Function                                           | Location    |
| -------: | --------: | -----------: | ----------------: | -------------------------------------------------- | ----------- |
|  +222.5% |   +1.976s | 2.4% → 10.9% |   888.2ms → 2.86s | `Meta.realizeConst`                                | `<unknown>` |
|  +105.1% | +597.62ms |  1.5% → 4.5% |   568.5ms → 1.17s | `Elab.step: Lean.Parser.Tactic.simpa`              | `<unknown>` |
|  +293.7% | +128.39ms |  0.1% → 0.7% |  43.7ms → 172.1ms | `Elab.lint: Lean.Linter.constructorNameAsVariable` | `<unknown>` |
| +7854.5% |  +72.60ms | <0.1% → 0.3% |    0.9ms → 73.5ms | `Meta.Tactic.simp.discharge`                       | `<unknown>` |
|   +34.2% |  +49.39ms |  0.4% → 0.7% | 144.6ms → 194.0ms | `Elab.step: Lean.Parser.Tactic.simpaUsingBang`     | `<unknown>` |
|   +48.9% |  +39.31ms |  0.2% → 0.5% |  80.4ms → 119.7ms | `Elab.def.maxSharing`                              | `<unknown>` |
|   +19.9% |  +33.26ms |  0.4% → 0.8% | 167.3ms → 200.5ms | `Elab.step: Lean.Parser.Tactic.unfold`             | `<unknown>` |
|   +11.0% |  +33.01ms |  0.8% → 1.3% | 299.6ms → 332.6ms | `Elab.definition.value`                            | `<unknown>` |
|      new |  +29.73ms |  0.0% → 0.1% |      0ms → 29.7ms | `Elab.command: Lean.Parser.Command.attribute`      | `<unknown>` |
|   +94.8% |  +26.55ms |  0.1% → 0.2% |   28.0ms → 54.6ms | `Elab.step: Lean.Parser.Tactic.match`              | `<unknown>` |
|  +208.5% |  +24.73ms | <0.1% → 0.1% |   11.9ms → 36.6ms | `Elab.step: Lean.Parser.Tactic.induction`          | `<unknown>` |
| +9722.1% |  +24.22ms | <0.1% → 0.1% |    0.2ms → 24.5ms | `Elab.step: Lean.Parser.Term.have`                 | `<unknown>` |
|      new |  +21.67ms |  0.0% → 0.1% |      0ms → 21.7ms | `Meta.isLevelDefEq`                                | `<unknown>` |
|  +308.6% |  +21.17ms | <0.1% → 0.1% |    6.9ms → 28.0ms | `Elab.step: Lean.Parser.Tactic.congr`              | `<unknown>` |
|      new |  +20.87ms |  0.0% → 0.1% |      0ms → 20.9ms | `Meta.synthInstance.resume`                        | `<unknown>` |
|  +137.0% |  +18.21ms | <0.1% → 0.1% |   13.3ms → 31.5ms | `Elab.command: Lean.Parser.Command.definition`     | `<unknown>` |
| +5411.0% |  +16.16ms | <0.1% → 0.1% |    0.3ms → 16.5ms | `Elab.step: Batteries.Tactic.seq_focus`            | `<unknown>` |
|   +86.2% |  +12.75ms | <0.1% → 0.1% |   14.8ms → 27.5ms | `Elab.step: Lean.Parser.Tactic.simpAll`            | `<unknown>` |
|      new |  +11.99ms | 0.0% → <0.1% |      0ms → 12.0ms | `Elab.lint: Lean.Linter.DefProp.defPropLinter`     | `<unknown>` |
| +1348.0% |  +11.36ms |        <0.1% |    0.8ms → 12.2ms | `Elab.step: Lean.Parser.Term.let`                  | `<unknown>` |

##### Standard library

|   Change |     Delta |            % |              Time | Function                                           | Location    |
| -------: | --------: | -----------: | ----------------: | -------------------------------------------------- | ----------- |
|  +222.5% |   +1.976s | 2.4% → 10.9% |   888.2ms → 2.86s | `Meta.realizeConst`                                | `<unknown>` |
|  +105.1% | +597.62ms |  1.5% → 4.5% |   568.5ms → 1.17s | `Elab.step: Lean.Parser.Tactic.simpa`              | `<unknown>` |
|  +293.7% | +128.39ms |  0.1% → 0.7% |  43.7ms → 172.1ms | `Elab.lint: Lean.Linter.constructorNameAsVariable` | `<unknown>` |
| +7854.5% |  +72.60ms | <0.1% → 0.3% |    0.9ms → 73.5ms | `Meta.Tactic.simp.discharge`                       | `<unknown>` |
|   +34.2% |  +49.39ms |  0.4% → 0.7% | 144.6ms → 194.0ms | `Elab.step: Lean.Parser.Tactic.simpaUsingBang`     | `<unknown>` |
|   +48.9% |  +39.31ms |  0.2% → 0.5% |  80.4ms → 119.7ms | `Elab.def.maxSharing`                              | `<unknown>` |
|   +19.9% |  +33.26ms |  0.4% → 0.8% | 167.3ms → 200.5ms | `Elab.step: Lean.Parser.Tactic.unfold`             | `<unknown>` |
|   +11.0% |  +33.01ms |  0.8% → 1.3% | 299.6ms → 332.6ms | `Elab.definition.value`                            | `<unknown>` |
|      new |  +29.73ms |  0.0% → 0.1% |      0ms → 29.7ms | `Elab.command: Lean.Parser.Command.attribute`      | `<unknown>` |
|   +94.8% |  +26.55ms |  0.1% → 0.2% |   28.0ms → 54.6ms | `Elab.step: Lean.Parser.Tactic.match`              | `<unknown>` |
|  +208.5% |  +24.73ms | <0.1% → 0.1% |   11.9ms → 36.6ms | `Elab.step: Lean.Parser.Tactic.induction`          | `<unknown>` |
| +9722.1% |  +24.22ms | <0.1% → 0.1% |    0.2ms → 24.5ms | `Elab.step: Lean.Parser.Term.have`                 | `<unknown>` |
|      new |  +21.67ms |  0.0% → 0.1% |      0ms → 21.7ms | `Meta.isLevelDefEq`                                | `<unknown>` |
|  +308.6% |  +21.17ms | <0.1% → 0.1% |    6.9ms → 28.0ms | `Elab.step: Lean.Parser.Tactic.congr`              | `<unknown>` |
|      new |  +20.87ms |  0.0% → 0.1% |      0ms → 20.9ms | `Meta.synthInstance.resume`                        | `<unknown>` |
|  +137.0% |  +18.21ms | <0.1% → 0.1% |   13.3ms → 31.5ms | `Elab.command: Lean.Parser.Command.definition`     | `<unknown>` |
|   +86.2% |  +12.75ms | <0.1% → 0.1% |   14.8ms → 27.5ms | `Elab.step: Lean.Parser.Tactic.simpAll`            | `<unknown>` |
|      new |  +11.99ms | 0.0% → <0.1% |      0ms → 12.0ms | `Elab.lint: Lean.Linter.DefProp.defPropLinter`     | `<unknown>` |
| +1348.0% |  +11.36ms |        <0.1% |    0.8ms → 12.2ms | `Elab.step: Lean.Parser.Term.let`                  | `<unknown>` |
|   +70.8% |  +11.26ms | <0.1% → 0.1% |   15.9ms → 27.2ms | `Meta.synthInstance.apply`                         | `<unknown>` |

#### Improvements

Functions with the largest decrease in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |             % |              Time | Function                                                                | Location    |
| ------: | --------: | ------------: | ----------------: | ----------------------------------------------------------------------- | ----------- |
|  -83.1% |   -1.871s |   6.0% → 1.5% |   2.25s → 380.7ms | `Elab.step: Lean.Parser.Term.app`                                       | `<unknown>` |
|  -45.7% |   -1.683s |   9.8% → 7.6% |     3.68s → 2.00s | `Meta.isDefEq`                                                          | `<unknown>` |
|  -41.0% |   -1.432s |   9.3% → 7.9% |     3.49s → 2.06s | `Kernel`                                                                | `<unknown>` |
|  -26.5% |   -1.312s | 13.2% → 13.9% |     4.95s → 3.64s | `Elab.step: Lean.Parser.Tactic.simp`                                    | `<unknown>` |
|  -43.2% |   -1.183s |   7.3% → 5.9% |     2.74s → 1.56s | `Meta.whnf`                                                             | `<unknown>` |
|  -51.7% |   -1.038s |   5.4% → 3.7% |   2.01s → 971.3ms | `Elab.step: Lean.Parser.Term.match`                                     | `<unknown>` |
|  -40.8% | -790.02ms |   5.2% → 4.4% |     1.93s → 1.14s | `Elab.step: ident`                                                      | `<unknown>` |
|  -69.9% | -397.71ms |   1.5% → 0.7% | 569.3ms → 171.6ms | `Elab.lint`                                                             | `<unknown>` |
|  -57.6% | -311.77ms |   1.4% → 0.9% | 541.2ms → 229.5ms | `Meta.synthInstance`                                                    | `<unknown>` |
| removed | -299.84ms |   0.8% → 0.0% |     299.8ms → 0ms | `Elab.lint: Batteries.Linter.UnreachableTactic.unreachableTacticLinter` | `<unknown>` |
|  -27.8% | -290.81ms |   2.8% → 2.9% |   1.05s → 755.4ms | `Elab.step: tacticDecreasing_trivial`                                   | `<unknown>` |
|  -13.5% | -282.07ms |   5.6% → 6.9% |     2.09s → 1.81s | `runFrontend`                                                           | `<unknown>` |
|  -29.4% | -270.02ms |   2.4% → 2.5% | 917.0ms → 647.0ms | `addDecl`                                                               | `<unknown>` |
|  -50.9% | -267.77ms |   1.4% → 1.0% | 525.9ms → 258.1ms | `Elab.app.args`                                                         | `<unknown>` |
|  -32.6% | -266.75ms |   2.2% → 2.1% | 819.0ms → 552.2ms | `Elab.def.processPreDef`                                                | `<unknown>` |
|  -16.0% | -231.13ms |   3.8% → 4.6% |     1.44s → 1.21s | `Elab.async`                                                            | `<unknown>` |
|  -26.1% | -214.98ms |   2.2% → 2.3% | 823.2ms → 608.2ms | `Elab.command: Lean.Parser.Command.theorem`                             | `<unknown>` |
|  -99.9% | -213.05ms |  0.6% → <0.1% |   213.2ms → 0.1ms | `Meta.isDefEq.assign.checkTypes`                                        | `<unknown>` |
|  -88.0% | -192.71ms |   0.6% → 0.1% |  218.9ms → 26.2ms | `Elab.step: Lean.Parser.Term.binop`                                     | `<unknown>` |
| removed | -175.17ms |   0.5% → 0.0% |     175.2ms → 0ms | `Meta.Match.match`                                                      | `<unknown>` |

##### Standard library

|  Change |     Delta |             % |              Time | Function                                    | Location    |
| ------: | --------: | ------------: | ----------------: | ------------------------------------------- | ----------- |
|  -83.1% |   -1.871s |   6.0% → 1.5% |   2.25s → 380.7ms | `Elab.step: Lean.Parser.Term.app`           | `<unknown>` |
|  -45.7% |   -1.683s |   9.8% → 7.6% |     3.68s → 2.00s | `Meta.isDefEq`                              | `<unknown>` |
|  -26.5% |   -1.312s | 13.2% → 13.9% |     4.95s → 3.64s | `Elab.step: Lean.Parser.Tactic.simp`        | `<unknown>` |
|  -43.2% |   -1.183s |   7.3% → 5.9% |     2.74s → 1.56s | `Meta.whnf`                                 | `<unknown>` |
|  -51.7% |   -1.038s |   5.4% → 3.7% |   2.01s → 971.3ms | `Elab.step: Lean.Parser.Term.match`         | `<unknown>` |
|  -40.8% | -790.02ms |   5.2% → 4.4% |     1.93s → 1.14s | `Elab.step: ident`                          | `<unknown>` |
|  -69.9% | -397.71ms |   1.5% → 0.7% | 569.3ms → 171.6ms | `Elab.lint`                                 | `<unknown>` |
|  -57.6% | -311.77ms |   1.4% → 0.9% | 541.2ms → 229.5ms | `Meta.synthInstance`                        | `<unknown>` |
|  -27.8% | -290.81ms |   2.8% → 2.9% |   1.05s → 755.4ms | `Elab.step: tacticDecreasing_trivial`       | `<unknown>` |
|  -13.5% | -282.07ms |   5.6% → 6.9% |     2.09s → 1.81s | `runFrontend`                               | `<unknown>` |
|  -29.4% | -270.02ms |   2.4% → 2.5% | 917.0ms → 647.0ms | `addDecl`                                   | `<unknown>` |
|  -50.9% | -267.77ms |   1.4% → 1.0% | 525.9ms → 258.1ms | `Elab.app.args`                             | `<unknown>` |
|  -32.6% | -266.75ms |   2.2% → 2.1% | 819.0ms → 552.2ms | `Elab.def.processPreDef`                    | `<unknown>` |
|  -16.0% | -231.13ms |   3.8% → 4.6% |     1.44s → 1.21s | `Elab.async`                                | `<unknown>` |
|  -26.1% | -214.98ms |   2.2% → 2.3% | 823.2ms → 608.2ms | `Elab.command: Lean.Parser.Command.theorem` | `<unknown>` |
|  -99.9% | -213.05ms |  0.6% → <0.1% |   213.2ms → 0.1ms | `Meta.isDefEq.assign.checkTypes`            | `<unknown>` |
|  -88.0% | -192.71ms |   0.6% → 0.1% |  218.9ms → 26.2ms | `Elab.step: Lean.Parser.Term.binop`         | `<unknown>` |
| removed | -175.17ms |   0.5% → 0.0% |     175.2ms → 0ms | `Meta.Match.match`                          | `<unknown>` |
|  -84.6% | -140.11ms |   0.4% → 0.1% |  165.5ms → 25.4ms | `Elab.step: Lean.Parser.Tactic.grind`       | `<unknown>` |
|  -64.4% | -118.05ms |   0.5% → 0.2% |  183.4ms → 65.3ms | `Meta.isDefEq.assign`                       | `<unknown>` |

##### Native

| Change |   Delta |           % |          Time | Function | Location    |
| -----: | ------: | ----------: | ------------: | -------- | ----------- |
| -41.0% | -1.432s | 9.3% → 7.9% | 3.49s → 2.06s | `Kernel` | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's self time. Inlining can make caller attribution imprecise.

##### `Meta.realizeConst` (`<unknown>`)

|  Change |     Delta |             % |             Time | Caller                                     | Location    |
| ------: | --------: | ------------: | ---------------: | ------------------------------------------ | ----------- |
| +448.6% |   +2.273s | 57.0% → 97.0% |  506.7ms → 2.78s | `Elab.step: Lean.Parser.Tactic.simp`       | `<unknown>` |
| removed | -195.75ms |  22.0% → 0.0% |    195.8ms → 0ms | `Elab.step: Lean.Parser.Tactic.unfold`     | `<unknown>` |
|  -76.5% | -108.76ms |  16.0% → 1.2% | 142.2ms → 33.5ms | `Elab.step: Lean.Parser.Tactic.rewriteSeq` | `<unknown>` |
|     new |  +21.33ms |   0.0% → 0.7% |     0ms → 21.3ms | `ReservedNameAction`                       | `<unknown>` |
|  -31.0% |  -13.53ms |   4.9% → 1.0% |  43.6ms → 30.0ms | `Elab.step: Lean.Parser.Tactic.split`      | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.simpa` (`<unknown>`)

|  Change |     Delta |      % |            Time | Caller                                             | Location    |
| ------: | --------: | -----: | --------------: | -------------------------------------------------- | ----------- |
| +105.1% | +597.62ms | 100.0% | 568.5ms → 1.17s | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |

##### `Elab.lint: Lean.Linter.constructorNameAsVariable` (`<unknown>`)

|  Change |     Delta |      % |             Time | Caller      | Location    |
| ------: | --------: | -----: | ---------------: | ----------- | ----------- |
| +293.7% | +128.39ms | 100.0% | 43.7ms → 172.1ms | `Elab.lint` | `<unknown>` |

##### `Meta.Tactic.simp.discharge` (`<unknown>`)

|   Change |    Delta |              % |           Time | Caller                                         | Location    |
| -------: | -------: | -------------: | -------------: | ---------------------------------------------- | ----------- |
|      new | +45.73ms |   0.0% → 62.2% |   0ms → 45.7ms | `Elab.step: Lean.Parser.Tactic.simpaUsingBang` | `<unknown>` |
| +2887.6% | +26.69ms | 100.0% → 37.6% | 0.9ms → 27.6ms | `Elab.step: Lean.Parser.Tactic.simp`           | `<unknown>` |
|      new |  +0.18ms |    0.0% → 0.2% |    0ms → 0.2ms | `Elab.step: Lean.Parser.Tactic.split`          | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.simpaUsingBang` (`<unknown>`)

| Change |    Delta |      % |              Time | Caller                                             | Location    |
| -----: | -------: | -----: | ----------------: | -------------------------------------------------- | ----------- |
| +34.2% | +49.39ms | 100.0% | 144.6ms → 194.0ms | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |

##### `Elab.def.maxSharing` (`<unknown>`)

| Change |    Delta |      % |             Time | Caller       | Location    |
| -----: | -------: | -----: | ---------------: | ------------ | ----------- |
| +48.9% | +39.31ms | 100.0% | 80.4ms → 119.7ms | `Elab.async` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.unfold` (`<unknown>`)

| Change |    Delta |      % |              Time | Caller                                             | Location    |
| -----: | -------: | -----: | ----------------: | -------------------------------------------------- | ----------- |
| +19.9% | +33.26ms | 100.0% | 167.3ms → 200.5ms | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |

##### `Elab.definition.value` (`<unknown>`)

| Change |    Delta |      % |              Time | Caller       | Location    |
| -----: | -------: | -----: | ----------------: | ------------ | ----------- |
| +11.0% | +33.01ms | 100.0% | 299.6ms → 332.6ms | `Elab.async` | `<unknown>` |

##### `Elab.command: Lean.Parser.Command.attribute` (`<unknown>`)

| Change |    Delta |             % |         Time | Caller                                      | Location    |
| -----: | -------: | ------------: | -----------: | ------------------------------------------- | ----------- |
|    new | +29.73ms | 0.0% → 100.0% | 0ms → 29.7ms | `Elab.command: Lean.Parser.commandUnseal__` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.match` (`<unknown>`)

|  Change |    Delta |              % |            Time | Caller                                             | Location    |
| ------: | -------: | -------------: | --------------: | -------------------------------------------------- | ----------- |
|  +95.1% | +26.60ms | 99.8% → 100.0% | 28.0ms → 54.6ms | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |
| removed |  -0.05ms |    0.2% → 0.0% |     0.1ms → 0ms | `Elab.step: Lean.Parser.Tactic.seq1`               | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.induction` (`<unknown>`)

|  Change |    Delta |      % |            Time | Caller                                             | Location    |
| ------: | -------: | -----: | --------------: | -------------------------------------------------- | ----------- |
| +208.5% | +24.73ms | 100.0% | 11.9ms → 36.6ms | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.have` (`<unknown>`)

|    Change |    Delta |             % |           Time | Caller                                         | Location    |
| --------: | -------: | ------------: | -------------: | ---------------------------------------------- | ----------- |
| +12198.9% | +24.01ms | 79.0% → 98.9% | 0.2ms → 24.2ms | `Elab.step: Lean.Parser.Term.noImplicitLambda` | `<unknown>` |
|       new |  +0.19ms |   0.0% → 0.8% |    0ms → 0.2ms | `Elab.step: Lean.Parser.Term.suffices`         | `<unknown>` |
|       new |  +0.07ms |   0.0% → 0.3% |    0ms → 0.1ms | `Elab.step: Lean.Parser.Term.paren`            | `<unknown>` |
|   removed |  -0.05ms |  21.0% → 0.0% |    0.1ms → 0ms | `Elab.step: Lean.Parser.Term.show`             | `<unknown>` |

##### `Meta.isLevelDefEq` (`<unknown>`)

| Change |    Delta |             % |         Time | Caller         | Location    |
| -----: | -------: | ------------: | -----------: | -------------- | ----------- |
|    new | +21.67ms | 0.0% → 100.0% | 0ms → 21.7ms | `Meta.isDefEq` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.congr` (`<unknown>`)

|  Change |    Delta |      % |           Time | Caller                                             | Location    |
| ------: | -------: | -----: | -------------: | -------------------------------------------------- | ----------- |
| +308.6% | +21.17ms | 100.0% | 6.9ms → 28.0ms | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |

##### `Meta.synthInstance.resume` (`<unknown>`)

| Change |    Delta |             % |         Time | Caller               | Location    |
| -----: | -------: | ------------: | -----------: | -------------------- | ----------- |
|    new | +20.87ms | 0.0% → 100.0% | 0ms → 20.9ms | `Meta.synthInstance` | `<unknown>` |

##### `Elab.command: Lean.Parser.Command.definition` (`<unknown>`)

|  Change |    Delta |      % |            Time | Caller        | Location    |
| ------: | -------: | -----: | --------------: | ------------- | ----------- |
| +137.0% | +18.21ms | 100.0% | 13.3ms → 31.5ms | `runFrontend` | `<unknown>` |

##### `Elab.step: Batteries.Tactic.seq_focus` (`<unknown>`)

|   Change |    Delta |      % |           Time | Caller                                             | Location    |
| -------: | -------: | -----: | -------------: | -------------------------------------------------- | ----------- |
| +5411.0% | +16.16ms | 100.0% | 0.3ms → 16.5ms | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.simpAll` (`<unknown>`)

| Change |    Delta |      % |            Time | Caller                                             | Location    |
| -----: | -------: | -----: | --------------: | -------------------------------------------------- | ----------- |
| +86.2% | +12.75ms | 100.0% | 14.8ms → 27.5ms | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |

##### `Elab.lint: Lean.Linter.DefProp.defPropLinter` (`<unknown>`)

| Change |    Delta |             % |         Time | Caller      | Location    |
| -----: | -------: | ------------: | -----------: | ----------- | ----------- |
|    new | +11.99ms | 0.0% → 100.0% | 0ms → 12.0ms | `Elab.lint` | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.let` (`<unknown>`)

|   Change |    Delta |             % |           Time | Caller                                         | Location    |
| -------: | -------: | ------------: | -------------: | ---------------------------------------------- | ----------- |
| +1896.2% | +11.45ms | 71.6% → 98.7% | 0.6ms → 12.0ms | `Elab.step: Lean.Parser.Term.clear`            | `<unknown>` |
|   -34.8% |  -0.08ms |  28.4% → 1.3% |          0.2ms | `Elab.step: Lean.Parser.Term.noImplicitLambda` | `<unknown>` |

##### `Meta.synthInstance.apply` (`<unknown>`)

| Change |    Delta |      % |            Time | Caller               | Location    |
| -----: | -------: | -----: | --------------: | -------------------- | ----------- |
| +70.8% | +11.26ms | 100.0% | 15.9ms → 27.2ms | `Meta.synthInstance` | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.app` (`<unknown>`)

| Change |     Delta |            % |             Time | Caller                                      | Location    |
| -----: | --------: | -----------: | ---------------: | ------------------------------------------- | ----------- |
| -98.5% | -927.13ms | 41.8% → 3.7% | 941.3ms → 14.2ms | `Elab.step: Lean.Parser.Term.anonymousCtor` | `<unknown>` |
| -98.4% | -680.69ms | 30.7% → 2.9% | 691.8ms → 11.1ms | `Elab.step: Lean.Parser.Term.paren`         | `<unknown>` |
| -82.8% | -108.81ms |  5.8% → 5.9% | 131.4ms → 22.6ms | `Elab.step: Lean.Parser.Tactic.simpa`       | `<unknown>` |
| -99.8% |  -98.89ms | 4.4% → <0.1% |   99.0ms → 0.2ms | `Elab.step: Lean.Parser.Tactic.simp`        | `<unknown>` |
| -99.4% |  -84.09ms |  3.8% → 0.1% |   84.6ms → 0.5ms | `Elab.step: Lean.Parser.Tactic.exact`       | `<unknown>` |

##### `Meta.isDefEq` (`<unknown>`)

| Change |     Delta |             % |              Time | Caller                               | Location    |
| -----: | --------: | ------------: | ----------------: | ------------------------------------ | ----------- |
| -62.3% |   -1.099s | 47.9% → 33.2% |   1.76s → 664.7ms | `Meta.isDefEq`                       | `<unknown>` |
| -62.4% | -167.07ms |   7.3% → 5.0% | 267.8ms → 100.7ms | `Elab.step: Lean.Parser.Tactic.simp` | `<unknown>` |
| -74.3% | -136.64ms |   5.0% → 2.4% |  183.9ms → 47.3ms | `Elab.app.finalize`                  | `<unknown>` |
| -31.9% | -117.38ms | 10.0% → 12.5% | 368.2ms → 250.8ms | `Meta.check`                         | `<unknown>` |
| -45.7% |  -96.03ms |          5.7% | 210.3ms → 114.3ms | `Meta.synthInstance.tryResolve`      | `<unknown>` |

##### `Kernel` (`<unknown>`)

| Change |     Delta |             % |              Time | Caller       | Location    |
| -----: | --------: | ------------: | ----------------: | ------------ | ----------- |
| -38.0% |   -1.134s | 85.4% → 89.7% |     2.98s → 1.85s | `addDecl`    | `<unknown>` |
| -58.4% | -297.41ms | 14.6% → 10.3% | 509.2ms → 211.8ms | `Elab.async` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.simp` (`<unknown>`)

|  Change |    Delta |              % |          Time | Caller                                             | Location    |
| ------: | -------: | -------------: | ------------: | -------------------------------------------------- | ----------- |
|  -25.7% |  -1.260s | 99.0% → 100.0% | 4.90s → 3.64s | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |
| removed | -51.74ms |    1.0% → 0.0% |  51.7ms → 0ms | `Elab.step: tacticClean_wf`                        | `<unknown>` |

##### `Meta.whnf` (`<unknown>`)

|  Change |     Delta |            % |              Time | Caller                                      | Location    |
| ------: | --------: | -----------: | ----------------: | ------------------------------------------- | ----------- |
|  -91.6% |   -1.440s | 57.4% → 8.5% |   1.57s → 132.0ms | `Meta.whnf`                                 | `<unknown>` |
| +207.2% | +217.17ms | 3.8% → 20.7% | 104.8ms → 322.0ms | `Elab.step: Lean.Parser.Term.match`         | `<unknown>` |
|     new |  +84.73ms |  0.0% → 5.4% |      0ms → 84.7ms | `Elab.step: Lean.Parser.Tactic.unfold`      | `<unknown>` |
|  -52.1% |  -77.64ms |  5.4% → 4.6% |  149.0ms → 71.3ms | `Elab.step: ident`                          | `<unknown>` |
| +666.9% |  +75.06ms |  0.4% → 5.5% |   11.3ms → 86.3ms | `Elab.step: Lean.Parser.Term.anonymousCtor` | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.match` (`<unknown>`)

| Change |     Delta |             % |              Time | Caller                                         | Location    |
| -----: | --------: | ------------: | ----------------: | ---------------------------------------------- | ----------- |
| -44.1% | -498.88ms | 56.3% → 65.2% |   1.13s → 632.9ms | `Elab.step: Lean.Parser.Term.fun`              | `<unknown>` |
| -63.9% | -271.23ms | 21.1% → 15.8% | 424.7ms → 153.5ms | `Elab.step: Lean.Parser.Term.let`              | `<unknown>` |
| -47.3% | -150.88ms | 15.9% → 17.3% | 318.7ms → 167.8ms | `Elab.step: Lean.Parser.Term.noImplicitLambda` | `<unknown>` |
| -82.6% |  -67.53ms |   4.1% → 1.5% |   81.7ms → 14.2ms | `Elab.step: Lean.Parser.Term.have`             | `<unknown>` |
| -90.9% |  -28.85ms |   1.6% → 0.3% |    31.7ms → 2.9ms | `Elab.step: Lean.Parser.Term.clear`            | `<unknown>` |

##### `Elab.step: ident` (`<unknown>`)

| Change |     Delta |             % |              Time | Caller                                | Location    |
| -----: | --------: | ------------: | ----------------: | ------------------------------------- | ----------- |
| -80.1% | -332.42ms |  21.4% → 7.2% |  414.8ms → 82.4ms | `Elab.step: Lean.Parser.Term.match`   | `<unknown>` |
| -94.4% | -211.51ms |  11.6% → 1.1% |  224.0ms → 12.5ms | `Elab.step: Lean.Parser.Tactic.exact` | `<unknown>` |
| -99.4% |  -79.41ms |  4.1% → <0.1% |    79.9ms → 0.5ms | `Elab.step: «term[_]»`                | `<unknown>` |
| -24.4% |  -70.17ms | 14.9% → 19.0% | 287.7ms → 217.5ms | `Elab.app.args`                       | `<unknown>` |
| -33.5% |  -35.70ms |   5.5% → 6.2% |  106.6ms → 70.9ms | `Elab.step: Lean.Parser.Tactic.simp`  | `<unknown>` |

##### `Elab.lint` (`<unknown>`)

| Change |     Delta |      % |              Time | Caller       | Location    |
| -----: | --------: | -----: | ----------------: | ------------ | ----------- |
| -69.9% | -397.71ms | 100.0% | 569.3ms → 171.6ms | `Elab.async` | `<unknown>` |

##### `Meta.synthInstance` (`<unknown>`)

|    Change |     Delta |             % |             Time | Caller                               | Location    |
| --------: | --------: | ------------: | ---------------: | ------------------------------------ | ----------- |
|    -87.6% | -295.44ms | 62.3% → 18.3% | 337.4ms → 42.0ms | `Meta.synthInstance`                 | `<unknown>` |
| +13610.5% |  +54.37ms |  0.1% → 23.9% |   0.4ms → 54.8ms | `Elab.step: Lean.Parser.Term.binop`  | `<unknown>` |
|    -96.4% |  -35.31ms |   6.8% → 0.6% |   36.6ms → 1.3ms | `Elab.step: Lean.Parser.Tactic.simp` | `<unknown>` |
|   +185.2% |  +18.79ms |  1.9% → 12.6% |  10.1ms → 28.9ms | `Meta.synthInstance.apply`           | `<unknown>` |
|   removed |  -18.51ms |   3.4% → 0.0% |     18.5ms → 0ms | `Elab.app.args`                      | `<unknown>` |

##### `Elab.lint: Batteries.Linter.UnreachableTactic.unreachableTacticLinter` (`<unknown>`)

|  Change |     Delta |             % |          Time | Caller      | Location    |
| ------: | --------: | ------------: | ------------: | ----------- | ----------- |
| removed | -299.84ms | 100.0% → 0.0% | 299.8ms → 0ms | `Elab.lint` | `<unknown>` |

##### `Elab.step: tacticDecreasing_trivial` (`<unknown>`)

| Change |     Delta |      % |            Time | Caller                                             | Location    |
| -----: | --------: | -----: | --------------: | -------------------------------------------------- | ----------- |
| -27.8% | -290.81ms | 100.0% | 1.05s → 755.4ms | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |

##### `addDecl` (`<unknown>`)

|  Change |     Delta |             % |              Time | Caller                                | Location    |
| ------: | --------: | ------------: | ----------------: | ------------------------------------- | ----------- |
|  -48.4% | -367.66ms | 82.9% → 60.7% | 760.3ms → 392.6ms | `Elab.def.processPreDef`              | `<unknown>` |
| +196.7% | +129.37ms |  7.2% → 30.2% |  65.8ms → 195.1ms | `Elab.step: Lean.Parser.Term.match`   | `<unknown>` |
| removed |  -14.70ms |   1.6% → 0.0% |      14.7ms → 0ms | `Meta.IndPredBelow.match`             | `<unknown>` |
| removed |  -12.56ms |   1.4% → 0.0% |      12.6ms → 0ms | `Elab.step: Lean.Parser.Tactic.simpa` | `<unknown>` |
|   -6.9% |   -4.39ms |   6.9% → 9.1% |   63.6ms → 59.2ms | `Elab.step: Lean.Parser.Tactic.simp`  | `<unknown>` |

##### `Elab.app.args` (`<unknown>`)

|   Change |     Delta |             % |              Time | Caller                                 | Location    |
| -------: | --------: | ------------: | ----------------: | -------------------------------------- | ----------- |
|   -98.3% | -111.52ms |  21.6% → 0.7% |   113.4ms → 1.9ms | `Elab.step: Lean.Parser.Term.binop`    | `<unknown>` |
|   -33.0% |  -99.58ms | 57.4% → 78.5% | 302.1ms → 202.5ms | `Elab.step: Lean.Parser.Term.app`      | `<unknown>` |
|   -80.1% |  -87.88ms |  20.9% → 8.4% |  109.6ms → 21.8ms | `Elab.step: ident`                     | `<unknown>` |
|      new |  +17.13ms |   0.0% → 6.6% |      0ms → 17.1ms | `Elab.step: Lean.Parser.Term.dotIdent` | `<unknown>` |
| +1995.4% |  +13.90ms |   0.1% → 5.7% |    0.7ms → 14.6ms | `Elab.step: Lean.Parser.Term.proj`     | `<unknown>` |

##### `Elab.def.processPreDef` (`<unknown>`)

| Change |     Delta |      % |              Time | Caller       | Location    |
| -----: | --------: | -----: | ----------------: | ------------ | ----------- |
| -32.6% | -266.75ms | 100.0% | 819.0ms → 552.2ms | `Elab.async` | `<unknown>` |

##### `Elab.command: Lean.Parser.Command.theorem` (`<unknown>`)

|  Change |     Delta |             % |              Time | Caller                                      | Location    |
| ------: | --------: | ------------: | ----------------: | ------------------------------------------- | ----------- |
|  -34.2% | -268.83ms | 95.6% → 85.2% | 787.1ms → 518.2ms | `runFrontend`                               | `<unknown>` |
| +569.5% |  +61.18ms |  1.3% → 11.8% |   10.7ms → 71.9ms | `Elab.command: Lean.Parser.Command.in`      | `<unknown>` |
|  -28.9% |   -7.33ms |   3.1% → 3.0% |   25.4ms → 18.0ms | `Elab.command: Lean.Parser.Command.theorem` | `<unknown>` |

##### `Meta.isDefEq.assign.checkTypes` (`<unknown>`)

| Change |     Delta |      % |            Time | Caller                | Location    |
| -----: | --------: | -----: | --------------: | --------------------- | ----------- |
| -99.9% | -213.05ms | 100.0% | 213.2ms → 0.1ms | `Meta.isDefEq.assign` | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.binop` (`<unknown>`)

|  Change |     Delta |             % |             Time | Caller                              | Location    |
| ------: | --------: | ------------: | ---------------: | ----------------------------------- | ----------- |
|  -89.0% | -107.65ms | 55.2% → 50.7% | 120.9ms → 13.3ms | `Elab.step: «term_+_»`              | `<unknown>` |
|  -89.7% |  -86.94ms | 44.3% → 38.0% |   96.9ms → 9.9ms | `Elab.step: «term_++_»`             | `<unknown>` |
| +172.1% |   +1.88ms |  0.5% → 11.3% |    1.1ms → 3.0ms | `Elab.step: Lean.Parser.Term.match` | `<unknown>` |

##### `Meta.Match.match` (`<unknown>`)

|  Change |     Delta |             % |          Time | Caller                              | Location    |
| ------: | --------: | ------------: | ------------: | ----------------------------------- | ----------- |
| removed | -175.17ms | 100.0% → 0.0% | 175.2ms → 0ms | `Elab.step: Lean.Parser.Term.match` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.grind` (`<unknown>`)

| Change |     Delta |      % |             Time | Caller                                             | Location    |
| -----: | --------: | -----: | ---------------: | -------------------------------------------------- | ----------- |
| -84.6% | -140.11ms | 100.0% | 165.5ms → 25.4ms | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |

##### `Meta.isDefEq.assign` (`<unknown>`)

| Change |     Delta |      % |             Time | Caller         | Location    |
| -----: | --------: | -----: | ---------------: | -------------- | ----------- |
| -64.4% | -118.05ms | 100.0% | 183.4ms → 65.3ms | `Meta.isDefEq` | `<unknown>` |

### Total time

#### Regressions

Functions with the largest increase in time spent within the function and its callees. Categories account for at least 1.0% of self time on the base or the current side.

|   Change |     Delta |             % |              Time | Function                                           | Location    |
| -------: | --------: | ------------: | ----------------: | -------------------------------------------------- | ----------- |
|  +222.5% |   +1.976s |  2.4% → 10.9% |   888.2ms → 2.86s | `Meta.realizeConst`                                | `<unknown>` |
|   +80.2% | +783.30ms |   2.6% → 6.7% |   976.8ms → 1.76s | `Elab.step: Lean.Parser.Tactic.simpa`              | `<unknown>` |
|   +20.3% | +343.27ms |   4.5% → 7.8% |     1.69s → 2.04s | `Elab.step: Lean.Parser.Tactic.case`               | `<unknown>` |
|    +2.7% | +207.67ms | 20.4% → 30.0% |     7.65s → 7.86s | `Elab.step: Lean.Parser.Tactic.simp`               | `<unknown>` |
|   +12.2% | +169.26ms |   3.7% → 6.0% |     1.39s → 1.56s | `Elab.step: Lean.Parser.Tactic.match`              | `<unknown>` |
|   +40.7% | +167.77ms |   1.1% → 2.2% | 412.3ms → 580.1ms | `Elab.step: Lean.Parser.Tactic.induction`          | `<unknown>` |
|  +815.2% | +148.96ms |  <0.1% → 0.6% |  18.3ms → 167.2ms | `Meta.Tactic.simp.discharge`                       | `<unknown>` |
|  +293.7% | +128.39ms |   0.1% → 0.7% |  43.7ms → 172.1ms | `Elab.lint: Lean.Linter.constructorNameAsVariable` | `<unknown>` |
| +1000.9% | +109.10ms |  <0.1% → 0.5% |  10.9ms → 120.0ms | `Elab.command: Lean.Parser.Command.in`             | `<unknown>` |
|   +49.3% |  +95.98ms |   0.5% → 1.1% | 194.5ms → 290.5ms | `Elab.command: Lean.Parser.Command.structure`      | `<unknown>` |
|      new |  +60.95ms |   0.0% → 0.2% |      0ms → 61.0ms | `omega`                                            | `<unknown>` |
|  +236.4% |  +50.30ms |   0.1% → 0.3% |   21.3ms → 71.6ms | `Elab.coe`                                         | `<unknown>` |
|   +48.9% |  +39.31ms |   0.2% → 0.5% |  80.4ms → 119.7ms | `Elab.def.maxSharing`                              | `<unknown>` |
|      new |  +36.40ms |   0.0% → 0.1% |      0ms → 36.4ms | `Elab.step: term!_`                                | `<unknown>` |
|      new |  +29.79ms |   0.0% → 0.1% |      0ms → 29.8ms | `Elab.command: Lean.Parser.commandUnseal__`        | `<unknown>` |
|      new |  +29.73ms |   0.0% → 0.1% |      0ms → 29.7ms | `Elab.command: Lean.Parser.Command.attribute`      | `<unknown>` |
|      new |  +29.47ms |   0.0% → 0.1% |      0ms → 29.5ms | `Elab.step: Lean.Parser.Term.typeAscription`       | `<unknown>` |
|   +36.7% |  +24.89ms |   0.2% → 0.4% |   67.9ms → 92.8ms | `Elab.step: Batteries.Tactic.seq_focus`            | `<unknown>` |
|   +42.5% |  +23.82ms |   0.1% → 0.3% |   56.0ms → 79.8ms | `Meta.isDefEq.hint`                                | `<unknown>` |
|    +3.4% |  +22.47ms |   1.8% → 2.6% | 670.4ms → 692.8ms | `Elab.step: Lean.Parser.Tactic.«tacticNext_=>_»`   | `<unknown>` |

##### Standard library

|   Change |     Delta |             % |              Time | Function                                           | Location    |
| -------: | --------: | ------------: | ----------------: | -------------------------------------------------- | ----------- |
|  +222.5% |   +1.976s |  2.4% → 10.9% |   888.2ms → 2.86s | `Meta.realizeConst`                                | `<unknown>` |
|   +80.2% | +783.30ms |   2.6% → 6.7% |   976.8ms → 1.76s | `Elab.step: Lean.Parser.Tactic.simpa`              | `<unknown>` |
|   +20.3% | +343.27ms |   4.5% → 7.8% |     1.69s → 2.04s | `Elab.step: Lean.Parser.Tactic.case`               | `<unknown>` |
|    +2.7% | +207.67ms | 20.4% → 30.0% |     7.65s → 7.86s | `Elab.step: Lean.Parser.Tactic.simp`               | `<unknown>` |
|   +12.2% | +169.26ms |   3.7% → 6.0% |     1.39s → 1.56s | `Elab.step: Lean.Parser.Tactic.match`              | `<unknown>` |
|   +40.7% | +167.77ms |   1.1% → 2.2% | 412.3ms → 580.1ms | `Elab.step: Lean.Parser.Tactic.induction`          | `<unknown>` |
|  +815.2% | +148.96ms |  <0.1% → 0.6% |  18.3ms → 167.2ms | `Meta.Tactic.simp.discharge`                       | `<unknown>` |
|  +293.7% | +128.39ms |   0.1% → 0.7% |  43.7ms → 172.1ms | `Elab.lint: Lean.Linter.constructorNameAsVariable` | `<unknown>` |
| +1000.9% | +109.10ms |  <0.1% → 0.5% |  10.9ms → 120.0ms | `Elab.command: Lean.Parser.Command.in`             | `<unknown>` |
|   +49.3% |  +95.98ms |   0.5% → 1.1% | 194.5ms → 290.5ms | `Elab.command: Lean.Parser.Command.structure`      | `<unknown>` |
|      new |  +60.95ms |   0.0% → 0.2% |      0ms → 61.0ms | `omega`                                            | `<unknown>` |
|  +236.4% |  +50.30ms |   0.1% → 0.3% |   21.3ms → 71.6ms | `Elab.coe`                                         | `<unknown>` |
|   +48.9% |  +39.31ms |   0.2% → 0.5% |  80.4ms → 119.7ms | `Elab.def.maxSharing`                              | `<unknown>` |
|      new |  +36.40ms |   0.0% → 0.1% |      0ms → 36.4ms | `Elab.step: term!_`                                | `<unknown>` |
|      new |  +29.79ms |   0.0% → 0.1% |      0ms → 29.8ms | `Elab.command: Lean.Parser.commandUnseal__`        | `<unknown>` |
|      new |  +29.73ms |   0.0% → 0.1% |      0ms → 29.7ms | `Elab.command: Lean.Parser.Command.attribute`      | `<unknown>` |
|      new |  +29.47ms |   0.0% → 0.1% |      0ms → 29.5ms | `Elab.step: Lean.Parser.Term.typeAscription`       | `<unknown>` |
|   +42.5% |  +23.82ms |   0.1% → 0.3% |   56.0ms → 79.8ms | `Meta.isDefEq.hint`                                | `<unknown>` |
|    +3.4% |  +22.47ms |   1.8% → 2.6% | 670.4ms → 692.8ms | `Elab.step: Lean.Parser.Tactic.«tacticNext_=>_»`   | `<unknown>` |
|      new |  +21.67ms |   0.0% → 0.1% |      0ms → 21.7ms | `Meta.isLevelDefEq`                                | `<unknown>` |

#### Improvements

Functions with the largest decrease in time spent within the function and its callees. Categories account for at least 1.0% of self time on the base or the current side.

| Change |   Delta |             % |            Time | Function                                           | Location    |
| -----: | ------: | ------------: | --------------: | -------------------------------------------------- | ----------- |
| -32.2% | -9.370s | 77.6% → 75.5% | 29.12s → 19.75s | `Elab.async`                                       | `<unknown>` |
| -26.1% | -5.423s | 55.3% → 58.5% | 20.75s → 15.32s | `Elab.definition.value`                            | `<unknown>` |
| -19.3% | -3.458s | 47.8% → 55.4% | 17.95s → 14.49s | `Elab.step: Lean.Parser.Tactic.tacticSeq`          | `<unknown>` |
| -19.2% | -3.443s | 47.8% → 55.4% | 17.93s → 14.49s | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |
| -56.7% | -3.422s | 16.1% → 10.0% |   6.03s → 2.61s | `Meta.isDefEq`                                     | `<unknown>` |
| -63.1% | -3.216s |  13.6% → 7.2% |   5.10s → 1.88s | `Elab.step: Lean.Parser.Term.app`                  | `<unknown>` |
| -62.8% | -3.178s |  13.5% → 7.2% |   5.06s → 1.88s | `Elab.step: Lean.Parser.Term.fun`                  | `<unknown>` |
| -54.2% | -3.124s | 15.4% → 10.1% |   5.76s → 2.64s | `Elab.step: Lean.Parser.Term.match`                | `<unknown>` |
| -62.0% | -3.019s |  13.0% → 7.1% |   4.87s → 1.85s | `Elab.step: Lean.Parser.Term.explicit`             | `<unknown>` |
| -53.0% | -2.741s |  13.8% → 9.3% |   5.17s → 2.43s | `Elab.def.processPreDef`                           | `<unknown>` |
| -59.3% | -2.690s |  12.1% → 7.1% |   4.54s → 1.85s | `Elab.app.args`                                    | `<unknown>` |
| -47.6% | -2.572s | 14.4% → 10.8% |   5.41s → 2.83s | `Elab.step: Lean.Parser.Tactic.paren`              | `<unknown>` |
| -58.5% | -2.109s |   9.6% → 5.7% |   3.61s → 1.50s | `Elab.step: Lean.Parser.Tactic.first`              | `<unknown>` |
| -83.5% | -2.064s |   6.6% → 1.6% | 2.47s → 407.0ms | `Elab.step: Lean.Parser.Term.clear`                | `<unknown>` |
| -23.8% | -2.002s | 22.4% → 24.5% |   8.43s → 6.42s | `runFrontend`                                      | `<unknown>` |
| -57.0% | -1.864s |   8.7% → 5.4% |   3.27s → 1.41s | `Elab.step: tacticDecreasing_with_`                | `<unknown>` |
| -57.0% | -1.864s |   8.7% → 5.4% |   3.27s → 1.41s | `Elab.step: tacticDecreasing_tactic`               | `<unknown>` |
| -51.8% | -1.441s |   7.4% → 5.1% |   2.78s → 1.34s | `Elab.step: ident`                                 | `<unknown>` |
| -41.0% | -1.432s |   9.3% → 7.9% |   3.49s → 2.06s | `Kernel`                                           | `<unknown>` |
| -52.4% | -1.412s |   7.2% → 4.9% |   2.69s → 1.28s | `Elab.step: tacticDecreasing_trivial`              | `<unknown>` |

##### Standard library

| Change |   Delta |             % |            Time | Function                                           | Location    |
| -----: | ------: | ------------: | --------------: | -------------------------------------------------- | ----------- |
| -32.2% | -9.370s | 77.6% → 75.5% | 29.12s → 19.75s | `Elab.async`                                       | `<unknown>` |
| -26.1% | -5.423s | 55.3% → 58.5% | 20.75s → 15.32s | `Elab.definition.value`                            | `<unknown>` |
| -19.3% | -3.458s | 47.8% → 55.4% | 17.95s → 14.49s | `Elab.step: Lean.Parser.Tactic.tacticSeq`          | `<unknown>` |
| -19.2% | -3.443s | 47.8% → 55.4% | 17.93s → 14.49s | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |
| -56.7% | -3.422s | 16.1% → 10.0% |   6.03s → 2.61s | `Meta.isDefEq`                                     | `<unknown>` |
| -63.1% | -3.216s |  13.6% → 7.2% |   5.10s → 1.88s | `Elab.step: Lean.Parser.Term.app`                  | `<unknown>` |
| -62.8% | -3.178s |  13.5% → 7.2% |   5.06s → 1.88s | `Elab.step: Lean.Parser.Term.fun`                  | `<unknown>` |
| -54.2% | -3.124s | 15.4% → 10.1% |   5.76s → 2.64s | `Elab.step: Lean.Parser.Term.match`                | `<unknown>` |
| -62.0% | -3.019s |  13.0% → 7.1% |   4.87s → 1.85s | `Elab.step: Lean.Parser.Term.explicit`             | `<unknown>` |
| -53.0% | -2.741s |  13.8% → 9.3% |   5.17s → 2.43s | `Elab.def.processPreDef`                           | `<unknown>` |
| -59.3% | -2.690s |  12.1% → 7.1% |   4.54s → 1.85s | `Elab.app.args`                                    | `<unknown>` |
| -47.6% | -2.572s | 14.4% → 10.8% |   5.41s → 2.83s | `Elab.step: Lean.Parser.Tactic.paren`              | `<unknown>` |
| -58.5% | -2.109s |   9.6% → 5.7% |   3.61s → 1.50s | `Elab.step: Lean.Parser.Tactic.first`              | `<unknown>` |
| -83.5% | -2.064s |   6.6% → 1.6% | 2.47s → 407.0ms | `Elab.step: Lean.Parser.Term.clear`                | `<unknown>` |
| -23.8% | -2.002s | 22.4% → 24.5% |   8.43s → 6.42s | `runFrontend`                                      | `<unknown>` |
| -57.0% | -1.864s |   8.7% → 5.4% |   3.27s → 1.41s | `Elab.step: tacticDecreasing_with_`                | `<unknown>` |
| -57.0% | -1.864s |   8.7% → 5.4% |   3.27s → 1.41s | `Elab.step: tacticDecreasing_tactic`               | `<unknown>` |
| -51.8% | -1.441s |   7.4% → 5.1% |   2.78s → 1.34s | `Elab.step: ident`                                 | `<unknown>` |
| -52.4% | -1.412s |   7.2% → 4.9% |   2.69s → 1.28s | `Elab.step: tacticDecreasing_trivial`              | `<unknown>` |
| -36.0% | -1.404s |  10.4% → 9.5% |   3.90s → 2.50s | `addDecl`                                          | `<unknown>` |

##### Native

| Change |   Delta |           % |          Time | Function | Location    |
| -----: | ------: | ----------: | ------------: | -------- | ----------- |
| -41.0% | -1.432s | 9.3% → 7.9% | 3.49s → 2.06s | `Kernel` | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `Meta.realizeConst` (`<unknown>`)

|  Change |     Delta |             % |             Time | Caller                                     | Location    |
| ------: | --------: | ------------: | ---------------: | ------------------------------------------ | ----------- |
| +448.6% |   +2.273s | 57.0% → 97.0% |  506.7ms → 2.78s | `Elab.step: Lean.Parser.Tactic.simp`       | `<unknown>` |
| removed | -195.75ms |  22.0% → 0.0% |    195.8ms → 0ms | `Elab.step: Lean.Parser.Tactic.unfold`     | `<unknown>` |
|  -76.5% | -108.76ms |  16.0% → 1.2% | 142.2ms → 33.5ms | `Elab.step: Lean.Parser.Tactic.rewriteSeq` | `<unknown>` |
|     new |  +21.33ms |   0.0% → 0.7% |     0ms → 21.3ms | `ReservedNameAction`                       | `<unknown>` |
|  -31.0% |  -13.53ms |   4.9% → 1.0% |  43.6ms → 30.0ms | `Elab.step: Lean.Parser.Tactic.split`      | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.simpa` (`<unknown>`)

| Change |     Delta |      % |            Time | Caller                                             | Location    |
| -----: | --------: | -----: | --------------: | -------------------------------------------------- | ----------- |
| +80.2% | +783.30ms | 100.0% | 976.8ms → 1.76s | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.case` (`<unknown>`)

| Change |     Delta |             % |              Time | Caller                                             | Location    |
| -----: | --------: | ------------: | ----------------: | -------------------------------------------------- | ----------- |
| +22.3% | +204.61ms | 54.3% → 55.2% |   919.4ms → 1.12s | `Elab.step: Lean.Parser.Tactic.match`              | `<unknown>` |
| -23.0% |  -74.08ms | 19.0% → 12.2% | 322.1ms → 248.0ms | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |
|  +3.4% |  +22.49ms | 39.6% → 34.0% | 670.3ms → 692.8ms | `Elab.step: Lean.Parser.Tactic.«tacticNext_=>_»`   | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.simp` (`<unknown>`)

|  Change |     Delta |              % |          Time | Caller                                             | Location    |
| ------: | --------: | -------------: | ------------: | -------------------------------------------------- | ----------- |
|   +3.4% | +259.41ms | 99.3% → 100.0% | 7.60s → 7.86s | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |
| removed |  -51.74ms |    0.7% → 0.0% |  51.7ms → 0ms | `Elab.step: tacticClean_wf`                        | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.match` (`<unknown>`)

|  Change |     Delta |              % |          Time | Caller                                             | Location    |
| ------: | --------: | -------------: | ------------: | -------------------------------------------------- | ----------- |
|  +16.9% | +225.47ms | 96.0% → 100.0% | 1.33s → 1.56s | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |
| removed |  -56.21ms |    4.0% → 0.0% |  56.2ms → 0ms | `Elab.step: Lean.Parser.Tactic.seq1`               | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.induction` (`<unknown>`)

| Change |     Delta |      % |              Time | Caller                                             | Location    |
| -----: | --------: | -----: | ----------------: | -------------------------------------------------- | ----------- |
| +40.7% | +167.77ms | 100.0% | 412.3ms → 580.1ms | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |

##### `Meta.Tactic.simp.discharge` (`<unknown>`)

|  Change |    Delta |              % |            Time | Caller                                         | Location    |
| ------: | -------: | -------------: | --------------: | ---------------------------------------------- | ----------- |
|     new | +58.01ms |   0.0% → 34.7% |    0ms → 58.0ms | `Elab.step: Lean.Parser.Tactic.split`          | `<unknown>` |
|     new | +45.73ms |   0.0% → 27.3% |    0ms → 45.7ms | `Elab.step: Lean.Parser.Tactic.simpaUsingBang` | `<unknown>` |
| +247.5% | +45.22ms | 100.0% → 38.0% | 18.3ms → 63.5ms | `Elab.step: Lean.Parser.Tactic.simp`           | `<unknown>` |

##### `Elab.lint: Lean.Linter.constructorNameAsVariable` (`<unknown>`)

|  Change |     Delta |      % |             Time | Caller      | Location    |
| ------: | --------: | -----: | ---------------: | ----------- | ----------- |
| +293.7% | +128.39ms | 100.0% | 43.7ms → 172.1ms | `Elab.lint` | `<unknown>` |

##### `Elab.command: Lean.Parser.Command.in` (`<unknown>`)

|   Change |     Delta |      % |             Time | Caller        | Location    |
| -------: | --------: | -----: | ---------------: | ------------- | ----------- |
| +1000.9% | +109.10ms | 100.0% | 10.9ms → 120.0ms | `runFrontend` | `<unknown>` |

##### `Elab.command: Lean.Parser.Command.structure` (`<unknown>`)

| Change |    Delta |      % |              Time | Caller        | Location    |
| -----: | -------: | -----: | ----------------: | ------------- | ----------- |
| +49.3% | +95.98ms | 100.0% | 194.5ms → 290.5ms | `runFrontend` | `<unknown>` |

##### `omega` (`<unknown>`)

| Change |    Delta |             % |         Time | Caller                                | Location    |
| -----: | -------: | ------------: | -----------: | ------------------------------------- | ----------- |
|    new | +60.95ms | 0.0% → 100.0% | 0ms → 61.0ms | `Elab.step: Lean.Parser.Tactic.omega` | `<unknown>` |

##### `Elab.coe` (`<unknown>`)

|  Change |    Delta |              % |            Time | Caller                              | Location    |
| ------: | -------: | -------------: | --------------: | ----------------------------------- | ----------- |
| +121.9% | +25.93ms | 100.0% → 66.0% | 21.3ms → 47.2ms | `Elab.app.args`                     | `<unknown>` |
|     new | +24.37ms |   0.0% → 34.0% |    0ms → 24.4ms | `Elab.step: Lean.Parser.Term.match` | `<unknown>` |

##### `Elab.def.maxSharing` (`<unknown>`)

| Change |    Delta |      % |             Time | Caller       | Location    |
| -----: | -------: | -----: | ---------------: | ------------ | ----------- |
| +48.9% | +39.31ms | 100.0% | 80.4ms → 119.7ms | `Elab.async` | `<unknown>` |

##### `Elab.step: term!_` (`<unknown>`)

| Change |    Delta |             % |         Time | Caller                            | Location    |
| -----: | -------: | ------------: | -----------: | --------------------------------- | ----------- |
|    new | +36.40ms | 0.0% → 100.0% | 0ms → 36.4ms | `Elab.step: Lean.Parser.Term.fun` | `<unknown>` |

##### `Elab.command: Lean.Parser.commandUnseal__` (`<unknown>`)

| Change |    Delta |             % |         Time | Caller                                 | Location    |
| -----: | -------: | ------------: | -----------: | -------------------------------------- | ----------- |
|    new | +29.79ms | 0.0% → 100.0% | 0ms → 29.8ms | `Elab.command: Lean.Parser.Command.in` | `<unknown>` |

##### `Elab.command: Lean.Parser.Command.attribute` (`<unknown>`)

| Change |    Delta |             % |         Time | Caller                                      | Location    |
| -----: | -------: | ------------: | -----------: | ------------------------------------------- | ----------- |
|    new | +29.73ms | 0.0% → 100.0% | 0ms → 29.7ms | `Elab.command: Lean.Parser.commandUnseal__` | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.typeAscription` (`<unknown>`)

| Change |    Delta |             % |         Time | Caller                                | Location    |
| -----: | -------: | ------------: | -----------: | ------------------------------------- | ----------- |
|    new | +29.47ms | 0.0% → 100.0% | 0ms → 29.5ms | `Elab.step: Lean.Parser.Tactic.simpa` | `<unknown>` |

##### `Elab.step: Batteries.Tactic.seq_focus` (`<unknown>`)

| Change |    Delta |      % |            Time | Caller                                             | Location    |
| -----: | -------: | -----: | --------------: | -------------------------------------------------- | ----------- |
| +36.7% | +24.89ms | 100.0% | 67.9ms → 92.8ms | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |

##### `Meta.isDefEq.hint` (`<unknown>`)

| Change |    Delta |      % |            Time | Caller                   | Location    |
| -----: | -------: | -----: | --------------: | ------------------------ | ----------- |
| +42.5% | +23.82ms | 100.0% | 56.0ms → 79.8ms | `Meta.isDefEq.onFailure` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.«tacticNext_=>_»` (`<unknown>`)

| Change |    Delta |      % |              Time | Caller                                             | Location    |
| -----: | -------: | -----: | ----------------: | -------------------------------------------------- | ----------- |
|  +3.4% | +22.47ms | 100.0% | 670.4ms → 692.8ms | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |

##### `Meta.isLevelDefEq` (`<unknown>`)

| Change |    Delta |             % |         Time | Caller         | Location    |
| -----: | -------: | ------------: | -----------: | -------------- | ----------- |
|    new | +21.67ms | 0.0% → 100.0% | 0ms → 21.7ms | `Meta.isDefEq` | `<unknown>` |

##### `Elab.definition.value` (`<unknown>`)

| Change |   Delta |      % |            Time | Caller       | Location    |
| -----: | ------: | -----: | --------------: | ------------ | ----------- |
| -26.1% | -5.423s | 100.0% | 20.75s → 15.32s | `Elab.async` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.tacticSeq` (`<unknown>`)

| Change |     Delta |             % |              Time | Caller                                        | Location    |
| -----: | --------: | ------------: | ----------------: | --------------------------------------------- | ----------- |
| -47.6% |   -2.572s | 30.1% → 19.5% |     5.40s → 2.83s | `Elab.step: Lean.Parser.Tactic.paren`         | `<unknown>` |
| -58.6% |   -2.113s | 20.1% → 10.3% |     3.61s → 1.49s | `Elab.step: Lean.Parser.Tactic.first`         | `<unknown>` |
| -10.7% |   -1.567s | 81.6% → 90.3% |   14.65s → 13.09s | `Elab.definition.value`                       | `<unknown>` |
| -25.1% | -825.60ms | 18.3% → 17.0% |     3.29s → 2.46s | `Elab.step: Lean.Parser.Tactic.focus`         | `<unknown>` |
| -79.5% | -574.08ms |   4.0% → 1.0% | 722.4ms → 148.3ms | `Elab.step: Lean.Parser.Tactic.withReducible` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` (`<unknown>`)

| Change |   Delta |      % |            Time | Caller                                    | Location    |
| -----: | ------: | -----: | --------------: | ----------------------------------------- | ----------- |
| -19.2% | -3.443s | 100.0% | 17.93s → 14.49s | `Elab.step: Lean.Parser.Tactic.tacticSeq` | `<unknown>` |

##### `Meta.isDefEq` (`<unknown>`)

| Change |     Delta |             % |              Time | Caller                                | Location    |
| -----: | --------: | ------------: | ----------------: | ------------------------------------- | ----------- |
| -66.8% |   -2.524s | 62.6% → 48.0% |     3.78s → 1.25s | `Meta.isDefEq`                        | `<unknown>` |
| -84.2% |   -1.066s |  21.0% → 7.7% |   1.27s → 200.0ms | `Elab.app.finalize`                   | `<unknown>` |
| -82.4% | -413.75ms |   8.3% → 3.4% |  502.1ms → 88.4ms | `Meta.isDefEq.delta`                  | `<unknown>` |
| -43.0% | -408.74ms | 15.8% → 20.7% | 950.3ms → 541.6ms | `Elab.step: Lean.Parser.Tactic.simp`  | `<unknown>` |
| -94.0% | -367.31ms |   6.5% → 0.9% |  390.7ms → 23.4ms | `Elab.step: Lean.Parser.Tactic.apply` | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.app` (`<unknown>`)

|  Change |     Delta |             % |              Time | Caller                                      | Location    |
| ------: | --------: | ------------: | ----------------: | ------------------------------------------- | ----------- |
|  -78.4% |   -1.390s | 34.8% → 20.4% |   1.77s → 383.9ms | `Elab.step: Lean.Parser.Term.anonymousCtor` | `<unknown>` |
|  -76.2% | -723.69ms | 18.6% → 12.0% | 949.5ms → 225.8ms | `Elab.step: Lean.Parser.Term.paren`         | `<unknown>` |
| removed | -338.96ms |   6.6% → 0.0% |     339.0ms → 0ms | `Elab.step: Lean.Parser.Term.clear`         | `<unknown>` |
| removed | -245.50ms |   4.8% → 0.0% |     245.5ms → 0ms | `Elab.step: Lean.Parser.Tactic.apply`       | `<unknown>` |
|  -62.9% | -190.50ms |   5.9% → 6.0% | 302.7ms → 112.2ms | `Elab.step: Lean.Parser.Tactic.simp`        | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.fun` (`<unknown>`)

|  Change |     Delta |             % |            Time | Caller                                 | Location    |
| ------: | --------: | ------------: | --------------: | -------------------------------------- | ----------- |
|  -61.9% |   -3.006s | 95.9% → 98.0% |   4.85s → 1.85s | `Elab.step: Lean.Parser.Term.explicit` | `<unknown>` |
| removed | -180.27ms |   3.6% → 0.0% |   180.3ms → 0ms | `Elab.app.args`                        | `<unknown>` |
|  +28.4% |   +8.13ms |   0.6% → 2.0% | 28.7ms → 36.8ms | `Elab.step: Lean.Parser.Term.paren`    | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.match` (`<unknown>`)

| Change |     Delta |             % |              Time | Caller                                         | Location    |
| -----: | --------: | ------------: | ----------------: | ---------------------------------------------- | ----------- |
| -61.8% |   -2.926s | 82.1% → 68.4% |     4.73s → 1.81s | `Elab.step: Lean.Parser.Term.fun`              | `<unknown>` |
| -64.8% |   -1.251s | 33.5% → 25.7% |   1.93s → 679.1ms | `Elab.step: Lean.Parser.Term.let`              | `<unknown>` |
| -95.9% | -413.16ms |   7.5% → 0.7% |  430.9ms → 17.7ms | `Elab.step: Lean.Parser.Term.clear`            | `<unknown>` |
| -70.4% | -140.27ms |   3.5% → 2.2% |  199.2ms → 58.9ms | `Elab.step: Lean.Parser.Term.have`             | `<unknown>` |
| -13.7% |  -59.95ms |  7.6% → 14.3% | 438.0ms → 378.1ms | `Elab.step: Lean.Parser.Term.noImplicitLambda` | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.explicit` (`<unknown>`)

| Change |   Delta |              % |            Time | Caller                              | Location    |
| -----: | ------: | -------------: | --------------: | ----------------------------------- | ----------- |
| -61.9% | -3.006s | 99.7% → 100.0% |   4.85s → 1.85s | `Elab.definition.value`             | `<unknown>` |
| -60.9% | -2.826s |  95.4% → 98.3% |   4.64s → 1.82s | `Elab.step: Lean.Parser.Term.fun`   | `<unknown>` |
|  +9.6% | +1.25ms |    0.3% → 0.8% | 12.9ms → 14.2ms | `Elab.step: Lean.Parser.Term.match` | `<unknown>` |

##### `Elab.def.processPreDef` (`<unknown>`)

| Change |   Delta |      % |          Time | Caller       | Location    |
| -----: | ------: | -----: | ------------: | ------------ | ----------- |
| -53.0% | -2.741s | 100.0% | 5.17s → 2.43s | `Elab.async` | `<unknown>` |

##### `Elab.app.args` (`<unknown>`)

|  Change |     Delta |             % |              Time | Caller                               | Location    |
| ------: | --------: | ------------: | ----------------: | ------------------------------------ | ----------- |
|  -54.3% |   -1.920s | 78.0% → 87.6% |     3.54s → 1.62s | `Elab.step: Lean.Parser.Term.app`    | `<unknown>` |
|  -82.1% | -573.81ms |  15.4% → 6.8% | 699.0ms → 125.2ms | `Elab.step: ident`                   | `<unknown>` |
|  -96.5% | -406.91ms |   9.3% → 0.8% |  421.5ms → 14.6ms | `Elab.step: Lean.Parser.Term.proj`   | `<unknown>` |
|  -35.6% | -172.53ms | 10.7% → 16.9% | 485.3ms → 312.8ms | `Elab.step: Lean.Parser.Term.binop`  | `<unknown>` |
| +234.6% |  +91.93ms |   0.9% → 7.1% |  39.2ms → 131.1ms | `Elab.step: Lean.Parser.Term.binrel` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.paren` (`<unknown>`)

| Change |     Delta |             % |              Time | Caller                                             | Location    |
| -----: | --------: | ------------: | ----------------: | -------------------------------------------------- | ----------- |
| -57.0% |   -1.864s | 60.5% → 49.7% |     3.27s → 1.41s | `Elab.step: tacticDecreasing_with_`                | `<unknown>` |
| -49.0% | -708.98ms | 26.8% → 26.0% |   1.45s → 737.3ms | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |
| -47.0% | -613.99ms | 24.2% → 24.4% |   1.31s → 691.8ms | `Elab.step: Lean.Parser.Tactic.rwSeq`              | `<unknown>` |
| -66.2% | -310.24ms |   8.7% → 5.6% | 468.3ms → 158.1ms | `Elab.step: Lean.Parser.Tactic.withAnnotateState`  | `<unknown>` |
|  +5.2% |   +5.54ms |   2.0% → 4.0% | 107.2ms → 112.8ms | `Elab.step: Lean.Parser.Tactic.induction`          | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.first` (`<unknown>`)

|  Change |     Delta |             % |              Time | Caller                                             | Location    |
| ------: | --------: | ------------: | ----------------: | -------------------------------------------------- | ----------- |
|  -56.2% |   -1.766s | 87.0% → 91.7% |     3.14s → 1.37s | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |
|  -51.6% | -499.81ms | 26.8% → 31.3% | 968.4ms → 468.6ms | `Elab.step: tacticDecreasing_trivial`              | `<unknown>` |
|  -73.3% | -343.33ms |  13.0% → 8.3% | 468.3ms → 125.0ms | `Elab.step: Lean.Parser.Tactic.tacticTry_`         | `<unknown>` |
| removed | -154.96ms |   4.3% → 0.0% |     155.0ms → 0ms | `Elab.step: List.tacticSizeOf_list_dec`            | `<unknown>` |
|  -89.1% |  -85.05ms |   2.6% → 0.7% |   95.5ms → 10.4ms | `Elab.step: Array.tacticArray_get_dec`             | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.clear` (`<unknown>`)

| Change |   Delta |             % |            Time | Caller                              | Location    |
| -----: | ------: | ------------: | --------------: | ----------------------------------- | ----------- |
| -83.5% | -2.064s |        100.0% | 2.47s → 407.0ms | `Elab.step: Lean.Parser.Term.match` | `<unknown>` |
| -84.3% | -1.958s | 93.9% → 89.4% | 2.32s → 363.9ms | `Elab.step: Lean.Parser.Term.clear` | `<unknown>` |

##### `Elab.step: tacticDecreasing_with_` (`<unknown>`)

| Change |   Delta |      % |          Time | Caller                               | Location    |
| -----: | ------: | -----: | ------------: | ------------------------------------ | ----------- |
| -57.0% | -1.864s | 100.0% | 3.27s → 1.41s | `Elab.step: tacticDecreasing_tactic` | `<unknown>` |

##### `Elab.step: tacticDecreasing_tactic` (`<unknown>`)

| Change |   Delta |      % |          Time | Caller                   | Location    |
| -----: | ------: | -----: | ------------: | ------------------------ | ----------- |
| -57.0% | -1.864s | 100.0% | 3.27s → 1.41s | `Elab.def.processPreDef` | `<unknown>` |

##### `Elab.step: ident` (`<unknown>`)

|  Change |     Delta |             % |              Time | Caller                                         | Location    |
| ------: | --------: | ------------: | ----------------: | ---------------------------------------------- | ----------- |
|  -84.3% | -441.67ms |  18.8% → 6.1% |  524.1ms → 82.4ms | `Elab.step: Lean.Parser.Term.match`            | `<unknown>` |
|  -90.9% | -346.68ms |  13.7% → 2.6% |  381.3ms → 34.6ms | `Elab.step: Lean.Parser.Tactic.exact`          | `<unknown>` |
|  -88.5% | -178.11ms |   7.2% → 1.7% |  201.2ms → 23.1ms | `Elab.step: Lean.Parser.Term.binrel`           | `<unknown>` |
| removed | -160.90ms |   5.8% → 0.0% |     160.9ms → 0ms | `Elab.step: Lean.Parser.Tactic.simpaUsingBang` | `<unknown>` |
|  -25.7% | -114.85ms | 16.1% → 24.8% | 446.9ms → 332.1ms | `Elab.app.args`                                | `<unknown>` |

##### `Kernel` (`<unknown>`)

| Change |     Delta |             % |              Time | Caller       | Location    |
| -----: | --------: | ------------: | ----------------: | ------------ | ----------- |
| -38.0% |   -1.134s | 85.4% → 89.7% |     2.98s → 1.85s | `addDecl`    | `<unknown>` |
| -58.4% | -297.41ms | 14.6% → 10.3% | 509.2ms → 211.8ms | `Elab.async` | `<unknown>` |

##### `Elab.step: tacticDecreasing_trivial` (`<unknown>`)

| Change |   Delta |      % |          Time | Caller                                             | Location    |
| -----: | ------: | -----: | ------------: | -------------------------------------------------- | ----------- |
| -52.4% | -1.412s | 100.0% | 2.69s → 1.28s | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |

##### `addDecl` (`<unknown>`)

|  Change |     Delta |             % |              Time | Caller                                        | Location    |
| ------: | --------: | ------------: | ----------------: | --------------------------------------------- | ----------- |
|  -43.7% |   -1.222s | 71.6% → 62.9% |     2.79s → 1.57s | `Elab.command: Lean.Parser.Command.inductive` | `<unknown>` |
|  -48.4% | -367.66ms | 19.5% → 15.7% | 760.3ms → 392.6ms | `Elab.def.processPreDef`                      | `<unknown>` |
| +196.7% | +129.37ms |   1.7% → 7.8% |  65.8ms → 195.1ms | `Elab.step: Lean.Parser.Term.match`           | `<unknown>` |
|  +45.5% |  +87.35ms |  4.9% → 11.2% | 191.9ms → 279.2ms | `Elab.command: Lean.Parser.Command.structure` | `<unknown>` |
| removed |  -14.70ms |   0.4% → 0.0% |      14.7ms → 0ms | `Meta.IndPredBelow.match`                     | `<unknown>` |

#### Callees

Callees with the largest change in contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `Elab.step: Lean.Parser.Tactic.simpa` (`<unknown>`)

|  Change |     Delta |             % |              Time | Callee                                       | Location    |
| ------: | --------: | ------------: | ----------------: | -------------------------------------------- | ----------- |
| +732.1% | +167.38ms |  2.3% → 10.8% |  22.9ms → 190.2ms | `Elab.step: Lean.Parser.Tactic.tacticSeq`    | `<unknown>` |
|  -34.5% |  -94.87ms | 28.2% → 10.3% | 275.3ms → 180.4ms | `Elab.step: Lean.Parser.Term.app`            | `<unknown>` |
|  +64.8% |  +63.28ms |  10.0% → 9.1% |  97.6ms → 160.9ms | `Meta.isDefEq`                               | `<unknown>` |
|     new |  +32.98ms |   0.0% → 1.9% |      0ms → 33.0ms | `Meta.whnf`                                  | `<unknown>` |
|     new |  +29.47ms |   0.0% → 1.7% |      0ms → 29.5ms | `Elab.step: Lean.Parser.Term.typeAscription` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.case` (`<unknown>`)

| Change |     Delta |              % |          Time | Callee                                    | Location    |
| -----: | --------: | -------------: | ------------: | ----------------------------------------- | ----------- |
| +20.3% | +343.18ms | 99.9% → 100.0% | 1.69s → 2.04s | `Elab.step: Lean.Parser.Tactic.tacticSeq` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.simp` (`<unknown>`)

|  Change |     Delta |            % |              Time | Callee                                    | Location    |
| ------: | --------: | -----------: | ----------------: | ----------------------------------------- | ----------- |
| +448.6% |   +2.273s | 6.6% → 35.4% |   506.7ms → 2.78s | `Meta.realizeConst`                       | `<unknown>` |
|  -43.0% | -408.74ms | 12.4% → 6.9% | 950.3ms → 541.6ms | `Meta.isDefEq`                            | `<unknown>` |
|  -94.5% | -214.72ms |  3.0% → 0.2% |  227.2ms → 12.5ms | `Meta.synthInstance`                      | `<unknown>` |
| +546.8% | +201.35ms |  0.5% → 3.0% |  36.8ms → 238.2ms | `Elab.step: Lean.Parser.Tactic.tacticSeq` | `<unknown>` |
|  -62.9% | -190.50ms |  4.0% → 1.4% | 302.7ms → 112.2ms | `Elab.step: Lean.Parser.Term.app`         | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.match` (`<unknown>`)

| Change |     Delta |             % |              Time | Callee                                 | Location    |
| -----: | --------: | ------------: | ----------------: | -------------------------------------- | ----------- |
| +22.3% | +204.61ms | 66.2% → 72.1% |   919.4ms → 1.12s | `Elab.step: Lean.Parser.Tactic.case`   | `<unknown>` |
| -14.0% |  -61.90ms | 31.8% → 24.4% | 441.3ms → 379.4ms | `Elab.step: Lean.Parser.Tactic.refine` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.induction` (`<unknown>`)

| Change |     Delta |             % |              Time | Callee                                    | Location    |
| -----: | --------: | ------------: | ----------------: | ----------------------------------------- | ----------- |
| +46.9% | +137.49ms | 71.1% → 74.3% | 293.2ms → 430.7ms | `Elab.step: Lean.Parser.Tactic.tacticSeq` | `<unknown>` |
|  +5.2% |   +5.54ms | 26.0% → 19.4% | 107.2ms → 112.8ms | `Elab.step: Lean.Parser.Tactic.paren`     | `<unknown>` |

##### `Meta.Tactic.simp.discharge` (`<unknown>`)

|  Change |    Delta |             % |            Time | Callee         | Location    |
| ------: | -------: | ------------: | --------------: | -------------- | ----------- |
| +440.2% | +76.36ms | 94.9% → 56.0% | 17.3ms → 93.7ms | `Meta.isDefEq` | `<unknown>` |

##### `Elab.command: Lean.Parser.Command.in` (`<unknown>`)

|  Change |    Delta |             % |            Time | Callee                                      | Location    |
| ------: | -------: | ------------: | --------------: | ------------------------------------------- | ----------- |
| +734.0% | +78.85ms | 98.6% → 74.7% | 10.7ms → 89.6ms | `Elab.command: Lean.Parser.Command.theorem` | `<unknown>` |
|     new | +29.79ms |  0.0% → 24.8% |    0ms → 29.8ms | `Elab.command: Lean.Parser.commandUnseal__` | `<unknown>` |

##### `Elab.command: Lean.Parser.Command.structure` (`<unknown>`)

| Change |    Delta |             % |              Time | Callee    | Location    |
| -----: | -------: | ------------: | ----------------: | --------- | ----------- |
| +45.5% | +87.35ms | 98.6% → 96.1% | 191.9ms → 279.2ms | `addDecl` | `<unknown>` |

##### `omega` (`<unknown>`)

| Change |    Delta |            % |         Time | Callee            | Location    |
| -----: | -------: | -----------: | -----------: | ----------------- | ----------- |
|    new | +59.49ms | 0.0% → 97.6% | 0ms → 59.5ms | `Meta.appBuilder` | `<unknown>` |

##### `Elab.coe` (`<unknown>`)

|  Change |    Delta |             % |            Time | Callee               | Location    |
| ------: | -------: | ------------: | --------------: | -------------------- | ----------- |
| +553.2% | +60.21ms | 51.2% → 99.3% | 10.9ms → 71.1ms | `Meta.synthInstance` | `<unknown>` |

##### `Elab.step: term!_` (`<unknown>`)

| Change |    Delta |            % |         Time | Callee                            | Location    |
| -----: | -------: | -----------: | -----------: | --------------------------------- | ----------- |
|    new | +36.29ms | 0.0% → 99.7% | 0ms → 36.3ms | `Elab.step: Lean.Parser.Term.app` | `<unknown>` |

##### `Elab.command: Lean.Parser.commandUnseal__` (`<unknown>`)

| Change |    Delta |            % |         Time | Callee                                        | Location    |
| -----: | -------: | -----------: | -----------: | --------------------------------------------- | ----------- |
|    new | +29.73ms | 0.0% → 99.8% | 0ms → 29.7ms | `Elab.command: Lean.Parser.Command.attribute` | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.typeAscription` (`<unknown>`)

| Change |    Delta |            % |         Time | Callee                                      | Location    |
| -----: | -------: | -----------: | -----------: | ------------------------------------------- | ----------- |
|    new | +29.08ms | 0.0% → 98.7% | 0ms → 29.1ms | `Elab.step: Lean.Parser.Term.anonymousCtor` | `<unknown>` |

##### `Elab.step: Batteries.Tactic.seq_focus` (`<unknown>`)

| Change |   Delta |             % |            Time | Callee                                | Location    |
| -----: | ------: | ------------: | --------------: | ------------------------------------- | ----------- |
| +12.9% | +8.73ms | 99.6% → 82.3% | 67.6ms → 76.3ms | `Elab.step: Lean.Parser.Tactic.focus` | `<unknown>` |

##### `Meta.isDefEq.hint` (`<unknown>`)

| Change |    Delta |     % |            Time | Callee         | Location    |
| -----: | -------: | ----: | --------------: | -------------- | ----------- |
| +42.5% | +23.77ms | 99.8% | 55.9ms → 79.6ms | `Meta.isDefEq` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.«tacticNext_=>_»` (`<unknown>`)

| Change |    Delta |      % |              Time | Callee                               | Location    |
| -----: | -------: | -----: | ----------------: | ------------------------------------ | ----------- |
|  +3.4% | +22.49ms | 100.0% | 670.3ms → 692.8ms | `Elab.step: Lean.Parser.Tactic.case` | `<unknown>` |

##### `Elab.async` (`<unknown>`)

| Change |     Delta |             % |              Time | Callee                   | Location    |
| -----: | --------: | ------------: | ----------------: | ------------------------ | ----------- |
| -26.1% |   -5.423s | 71.2% → 77.6% |   20.75s → 15.32s | `Elab.definition.value`  | `<unknown>` |
| -53.0% |   -2.741s | 17.8% → 12.3% |     5.17s → 2.43s | `Elab.def.processPreDef` | `<unknown>` |
| -63.6% | -680.09ms |   3.7% → 2.0% |   1.07s → 389.9ms | `Elab.lint`              | `<unknown>` |
| -58.4% | -297.41ms |   1.7% → 1.1% | 509.2ms → 211.8ms | `Kernel`                 | `<unknown>` |
| +48.9% |  +39.31ms |   0.3% → 0.6% |  80.4ms → 119.7ms | `Elab.def.maxSharing`    | `<unknown>` |

##### `Elab.definition.value` (`<unknown>`)

|  Change |     Delta |             % |            Time | Callee                                    | Location    |
| ------: | --------: | ------------: | --------------: | ----------------------------------------- | ----------- |
|  -61.9% |   -3.006s | 23.4% → 12.1% |   4.85s → 1.85s | `Elab.step: Lean.Parser.Term.explicit`    | `<unknown>` |
|  -10.7% |   -1.567s | 70.6% → 85.4% | 14.65s → 13.09s | `Elab.step: Lean.Parser.Tactic.tacticSeq` | `<unknown>` |
| removed | -790.08ms |   3.8% → 0.0% |   790.1ms → 0ms | `Elab.step: Lean.Parser.Term.proj`        | `<unknown>` |
|  -76.4% |  -72.44ms |   0.5% → 0.1% | 94.8ms → 22.4ms | `Elab.step: Lean.Parser.Term.app`         | `<unknown>` |
| removed |  -31.19ms |   0.2% → 0.0% |    31.2ms → 0ms | `Meta.instantiateMVars`                   | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.tacticSeq` (`<unknown>`)

| Change |   Delta |              % |            Time | Callee                                             | Location    |
| -----: | ------: | -------------: | --------------: | -------------------------------------------------- | ----------- |
| -19.2% | -3.443s | 99.9% → 100.0% | 17.93s → 14.49s | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` (`<unknown>`)

| Change |     Delta |            % |             Time | Callee                                | Location    |
| -----: | --------: | -----------: | ---------------: | ------------------------------------- | ----------- |
| -56.2% |   -1.766s | 17.5% → 9.5% |    3.14s → 1.37s | `Elab.step: Lean.Parser.Tactic.first` | `<unknown>` |
| -52.4% |   -1.412s | 15.0% → 8.8% |    2.69s → 1.28s | `Elab.step: tacticDecreasing_trivial` | `<unknown>` |
| +80.2% | +783.30ms | 5.4% → 12.1% |  976.8ms → 1.76s | `Elab.step: Lean.Parser.Tactic.simpa` | `<unknown>` |
| -95.5% | -770.29ms |  4.5% → 0.2% | 806.2ms → 35.9ms | `Elab.step: Lean.Parser.Tactic.apply` | `<unknown>` |
| -49.0% | -708.98ms |  8.1% → 5.1% |  1.45s → 737.3ms | `Elab.step: Lean.Parser.Tactic.paren` | `<unknown>` |

##### `Meta.isDefEq` (`<unknown>`)

| Change |     Delta |             % |              Time | Callee                   | Location    |
| -----: | --------: | ------------: | ----------------: | ------------------------ | ----------- |
| -66.8% |   -2.524s | 62.6% → 48.0% |     3.78s → 1.25s | `Meta.isDefEq`           | `<unknown>` |
| -82.7% |   -1.207s |  24.2% → 9.6% |   1.46s → 251.9ms | `Meta.whnf`              | `<unknown>` |
| -82.6% | -437.88ms |   8.8% → 3.5% |  530.1ms → 92.2ms | `Meta.isDefEq.delta`     | `<unknown>` |
| -44.6% | -288.84ms | 10.7% → 13.8% | 648.1ms → 359.3ms | `Meta.isDefEq.assign`    | `<unknown>` |
| -35.8% | -193.94ms |  9.0% → 13.3% | 541.4ms → 347.5ms | `Meta.isDefEq.onFailure` | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.app` (`<unknown>`)

| Change |    Delta |             % |          Time | Callee                              | Location    |
| -----: | -------: | ------------: | ------------: | ----------------------------------- | ----------- |
| -54.3% |  -1.920s | 69.4% → 85.9% | 3.54s → 1.62s | `Elab.app.args`                     | `<unknown>` |
|    new | +54.10ms |   0.0% → 2.9% |  0ms → 54.1ms | `Elab.step: Lean.Parser.Term.paren` | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.fun` (`<unknown>`)

|  Change |     Delta |             % |          Time | Callee                                 | Location    |
| ------: | --------: | ------------: | ------------: | -------------------------------------- | ----------- |
|  -61.8% |   -2.926s | 93.5% → 95.9% | 4.73s → 1.81s | `Elab.step: Lean.Parser.Term.match`    | `<unknown>` |
|  -60.9% |   -2.826s | 91.7% → 96.4% | 4.64s → 1.82s | `Elab.step: Lean.Parser.Term.explicit` | `<unknown>` |
| removed | -169.30ms |   3.3% → 0.0% | 169.3ms → 0ms | `Elab.step: «term_=_»`                 | `<unknown>` |
|     new |  +36.40ms |   0.0% → 1.9% |  0ms → 36.4ms | `Elab.step: term!_`                    | `<unknown>` |
| removed |  -28.59ms |   0.6% → 0.0% |  28.6ms → 0ms | `Elab.step: «term_::_»`                | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.match` (`<unknown>`)

|  Change |     Delta |             % |              Time | Callee                                      | Location    |
| ------: | --------: | ------------: | ----------------: | ------------------------------------------- | ----------- |
|  -83.5% |   -2.064s | 42.9% → 15.4% |   2.47s → 407.0ms | `Elab.step: Lean.Parser.Term.clear`         | `<unknown>` |
|  -78.1% |   -1.025s | 22.8% → 10.9% |   1.31s → 286.7ms | `Elab.step: Lean.Parser.Term.anonymousCtor` | `<unknown>` |
|  -84.3% | -441.67ms |   9.1% → 3.1% |  524.1ms → 82.4ms | `Elab.step: ident`                          | `<unknown>` |
| +207.2% | +217.17ms |  1.8% → 12.2% | 104.8ms → 322.0ms | `Meta.whnf`                                 | `<unknown>` |
| removed | -196.57ms |   3.4% → 0.0% |     196.6ms → 0ms | `Meta.Match.match`                          | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.explicit` (`<unknown>`)

| Change |   Delta |             % |          Time | Callee                            | Location    |
| -----: | ------: | ------------: | ------------: | --------------------------------- | ----------- |
| -61.9% | -3.006s | 99.7% → 99.9% | 4.85s → 1.85s | `Elab.step: Lean.Parser.Term.fun` | `<unknown>` |

##### `Elab.def.processPreDef` (`<unknown>`)

|  Change |     Delta |             % |              Time | Callee                               | Location    |
| ------: | --------: | ------------: | ----------------: | ------------------------------------ | ----------- |
|  -57.0% |   -1.864s | 63.2% → 57.9% |     3.27s → 1.41s | `Elab.step: tacticDecreasing_tactic` | `<unknown>` |
|  -48.4% | -367.66ms | 14.7% → 16.1% | 760.3ms → 392.6ms | `addDecl`                            | `<unknown>` |
|  -65.5% |  -89.19ms |   2.6% → 1.9% |  136.2ms → 47.0ms | `Meta.check`                         | `<unknown>` |
| removed |  -59.78ms |   1.2% → 0.0% |      59.8ms → 0ms | `Meta.whnf`                          | `<unknown>` |
| removed |  -32.06ms |   0.6% → 0.0% |      32.1ms → 0ms | `Meta.isDefEq`                       | `<unknown>` |

##### `Elab.app.args` (`<unknown>`)

|  Change |     Delta |             % |              Time | Callee                                      | Location    |
| ------: | --------: | ------------: | ----------------: | ------------------------------------------- | ----------- |
|  -61.9% |   -1.055s | 37.6% → 35.2% |   1.70s → 650.0ms | `Elab.app.finalize`                         | `<unknown>` |
|  -79.0% | -819.54ms | 22.9% → 11.8% |   1.04s → 218.0ms | `Elab.step: Lean.Parser.Term.anonymousCtor` | `<unknown>` |
|  -44.6% | -423.87ms | 20.9% → 28.5% | 949.7ms → 525.9ms | `Elab.step: Lean.Parser.Term.paren`         | `<unknown>` |
|  -75.9% | -201.43ms |   5.9% → 3.5% |  265.4ms → 64.0ms | `Elab.step: «term_+_»`                      | `<unknown>` |
| removed | -180.27ms |   4.0% → 0.0% |     180.3ms → 0ms | `Elab.step: Lean.Parser.Term.fun`           | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.paren` (`<unknown>`)

| Change |   Delta |      % |          Time | Callee                                    | Location    |
| -----: | ------: | -----: | ------------: | ----------------------------------------- | ----------- |
| -47.6% | -2.572s | 100.0% | 5.40s → 2.83s | `Elab.step: Lean.Parser.Tactic.tacticSeq` | `<unknown>` |

##### `Elab.step: Lean.Parser.Tactic.first` (`<unknown>`)

| Change |   Delta |             % |          Time | Callee                                    | Location    |
| -----: | ------: | ------------: | ------------: | ----------------------------------------- | ----------- |
| -58.6% | -2.113s | 99.9% → 99.6% | 3.61s → 1.49s | `Elab.step: Lean.Parser.Tactic.tacticSeq` | `<unknown>` |

##### `Elab.step: Lean.Parser.Term.clear` (`<unknown>`)

|  Change |     Delta |             % |             Time | Callee                                      | Location    |
| ------: | --------: | ------------: | ---------------: | ------------------------------------------- | ----------- |
|  -84.3% |   -1.958s | 93.9% → 89.4% |  2.32s → 363.9ms | `Elab.step: Lean.Parser.Term.clear`         | `<unknown>` |
|  -80.8% |   -1.242s | 62.2% → 72.3% |  1.54s → 294.4ms | `Elab.step: Lean.Parser.Term.let`           | `<unknown>` |
|  -95.9% | -413.16ms |  17.4% → 4.3% | 430.9ms → 17.7ms | `Elab.step: Lean.Parser.Term.match`         | `<unknown>` |
| removed | -338.96ms |  13.7% → 0.0% |    339.0ms → 0ms | `Elab.step: Lean.Parser.Term.app`           | `<unknown>` |
|  -53.1% |  -45.47ms |   3.5% → 9.9% |  85.7ms → 40.2ms | `Elab.step: Lean.Parser.Term.anonymousCtor` | `<unknown>` |

##### `runFrontend` (`<unknown>`)

|   Change |     Delta |             % |              Time | Callee                                         | Location    |
| -------: | --------: | ------------: | ----------------: | ---------------------------------------------- | ----------- |
|   -42.2% |   -1.184s | 33.3% → 25.2% |     2.81s → 1.62s | `Elab.command: Lean.Parser.Command.inductive`  | `<unknown>` |
|   -22.9% | -758.95ms | 39.3% → 39.7% |     3.31s → 2.55s | `Elab.command: Lean.Parser.Command.theorem`    | `<unknown>` |
| +1000.9% | +109.10ms |   0.1% → 1.9% |  10.9ms → 120.0ms | `Elab.command: Lean.Parser.Command.in`         | `<unknown>` |
|   +49.3% |  +95.98ms |   2.3% → 4.5% | 194.5ms → 290.5ms | `Elab.command: Lean.Parser.Command.structure`  | `<unknown>` |
|  +137.0% |  +18.21ms |   0.2% → 0.5% |   13.3ms → 31.5ms | `Elab.command: Lean.Parser.Command.definition` | `<unknown>` |

##### `Elab.step: tacticDecreasing_with_` (`<unknown>`)

| Change |   Delta |      % |          Time | Callee                                | Location    |
| -----: | ------: | -----: | ------------: | ------------------------------------- | ----------- |
| -57.0% | -1.864s | 100.0% | 3.27s → 1.41s | `Elab.step: Lean.Parser.Tactic.paren` | `<unknown>` |

##### `Elab.step: tacticDecreasing_tactic` (`<unknown>`)

| Change |   Delta |      % |          Time | Callee                              | Location    |
| -----: | ------: | -----: | ------------: | ----------------------------------- | ----------- |
| -57.0% | -1.864s | 100.0% | 3.27s → 1.41s | `Elab.step: tacticDecreasing_with_` | `<unknown>` |

##### `Elab.step: ident` (`<unknown>`)

| Change |     Delta |            % |              Time | Callee          | Location    |
| -----: | --------: | -----------: | ----------------: | --------------- | ----------- |
| -82.1% | -573.81ms | 25.1% → 9.3% | 699.0ms → 125.2ms | `Elab.app.args` | `<unknown>` |
| -52.1% |  -77.64ms |  5.4% → 5.3% |  149.0ms → 71.3ms | `Meta.whnf`     | `<unknown>` |

##### `Elab.step: tacticDecreasing_trivial` (`<unknown>`)

|  Change |     Delta |             % |              Time | Callee                                        | Location    |
| ------: | --------: | ------------: | ----------------: | --------------------------------------------- | ----------- |
|  -51.6% | -499.81ms | 36.0% → 36.6% | 968.4ms → 468.6ms | `Elab.step: Lean.Parser.Tactic.first`         | `<unknown>` |
|  -94.7% | -178.22ms |   7.0% → 0.8% |  188.2ms → 10.0ms | `Elab.step: Lean.Parser.Tactic.«tactic_<;>_»` | `<unknown>` |
| removed | -155.06ms |   5.8% → 0.0% |     155.1ms → 0ms | `Elab.step: List.tacticSizeOf_list_dec`       | `<unknown>` |
| removed | -118.55ms |   4.4% → 0.0% |     118.5ms → 0ms | `Elab.step: Lean.Parser.Tactic.omega`         | `<unknown>` |
|  -89.1% |  -85.11ms |   3.5% → 0.8% |   95.6ms → 10.5ms | `Elab.step: Array.tacticArray_get_dec`        | `<unknown>` |

##### `addDecl` (`<unknown>`)

| Change |   Delta |             % |          Time | Callee   | Location    |
| -----: | ------: | ------------: | ------------: | -------- | ----------- |
| -38.0% | -1.134s | 76.5% → 74.1% | 2.98s → 1.85s | `Kernel` | `<unknown>` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in time spent in their leaf frame.

|  Change |     Delta |            % |              Time | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ------: | --------: | -----------: | ----------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +992.8% |   +1.430s |  0.4% → 6.0% |   144.0ms → 1.57s | `Meta.realizeConst` ← `Elab.step: Lean.Parser.Tactic.simp` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| +177.1% | +642.24ms |  1.0% → 3.8% |   362.6ms → 1.00s | `Meta.realizeConst` ← `Elab.step: Lean.Parser.Tactic.simp` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.allGoals` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.focus` ← `Elab.step: Lean.Parser.Tactic.«tactic_<;>_»` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                              |
| +879.1% | +135.34ms | <0.1% → 0.6% |  15.4ms → 150.7ms | `Meta.whnf` ← `Elab.step: Lean.Parser.Term.match` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  +41.0% | +134.89ms |  0.9% → 1.8% | 329.3ms → 464.1ms | `Elab.step: Lean.Parser.Tactic.simpa` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| +489.1% | +133.53ms |  0.1% → 0.6% |  27.3ms → 160.8ms | `Elab.step: Lean.Parser.Tactic.simpa` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.cdot` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.case` ← `Elab.step: Lean.Parser.Tactic.«tacticNext_=>_»` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.cdot` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                         |
|     new | +132.71ms |  0.0% → 0.5% |     0ms → 132.7ms | `Meta.realizeConst` ← `Elab.step: Lean.Parser.Tactic.simp` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.case` ← `Elab.step: Lean.Parser.Tactic.match` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                                  |
| +293.7% | +128.39ms |  0.1% → 0.7% |  43.7ms → 172.1ms | `Elab.lint: Lean.Linter.constructorNameAsVariable` ← `Elab.lint` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  +54.7% | +119.62ms |  0.6% → 1.3% | 218.8ms → 338.4ms | `Elab.step: Lean.Parser.Tactic.simp` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.case` ← `Elab.step: Lean.Parser.Tactic.match` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                                                        |
| +143.6% | +112.11ms |  0.2% → 0.7% |  78.1ms → 190.2ms | `Elab.step: Lean.Parser.Tactic.simpa` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.case` ← `Elab.step: Lean.Parser.Tactic.match` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                                                       |
|  +35.4% | +103.80ms |  0.8% → 1.5% | 292.9ms → 396.7ms | `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| +523.3% | +100.36ms |  0.1% → 0.5% |  19.2ms → 119.5ms | `Elab.step: Lean.Parser.Tactic.simpa` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.cdot` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| +407.7% |  +93.05ms |  0.1% → 0.4% |  22.8ms → 115.9ms | `Elab.step: Lean.Parser.Tactic.simp` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.simpa` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.cdot` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.case` ← `Elab.step: Lean.Parser.Tactic.«tacticNext_=>_»` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.cdot` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async` |
|  +45.5% |  +87.35ms |  0.5% → 1.1% | 191.9ms → 279.2ms | `Kernel` ← `addDecl` ← `Elab.command: Lean.Parser.Command.structure` ← `runFrontend`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|     new |  +69.91ms |  0.0% → 0.3% |      0ms → 69.9ms | `Meta.isDefEq` ← `Meta.check` ← `Elab.step: Lean.Parser.Term.match` ← `Elab.step: Lean.Parser.Term.noImplicitLambda` ← `Elab.step: Lean.Parser.Tactic.refine` ← `Elab.step: Lean.Parser.Tactic.match` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                                        |
|     new |  +67.86ms |  0.0% → 0.3% |      0ms → 67.9ms | `Meta.realizeConst` ← `Elab.step: Lean.Parser.Tactic.simp` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.induction` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                                      |
| +477.1% |  +66.52ms | <0.1% → 0.3% |   13.9ms → 80.5ms | `Elab.step: Lean.Parser.Tactic.simp` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.refine` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| +156.0% |  +64.55ms |  0.1% → 0.4% |  41.4ms → 105.9ms | `addDecl` ← `Elab.step: Lean.Parser.Term.match` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|     new |  +62.82ms |  0.0% → 0.2% |      0ms → 62.8ms | `Meta.whnf` ← `Elab.step: Lean.Parser.Tactic.unfold` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|     new |  +61.51ms |  0.0% → 0.2% |      0ms → 61.5ms | `Elab.step: Lean.Parser.Tactic.rewriteSeq` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.paren` ← `Elab.step: Lean.Parser.Tactic.rwSeq` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.case` ← `Elab.step: Lean.Parser.Tactic.match` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                                                                                                 |
|     new |  +61.20ms |  0.0% → 0.2% |      0ms → 61.2ms | `Meta.check` ← `Elab.step: Lean.Parser.Term.match` ← `Elab.step: Lean.Parser.Term.let` ← `Elab.step: Lean.Parser.Term.noImplicitLambda` ← `Elab.step: Lean.Parser.Tactic.refine` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.paren` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.focus` ← `Elab.step: Lean.Parser.Tactic.tacticRefine_lift_` ← `Elab.step: Lean.Parser.Tactic.tacticLet__` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                                        |

### Improvements

Call stacks with the largest decrease in time spent in their leaf frame.

|  Change |     Delta |           % |              Time | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ------: | --------: | ----------: | ----------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -43.7% |   -1.222s | 7.4% → 6.0% |     2.79s → 1.57s | `Kernel` ← `addDecl` ← `Elab.command: Lean.Parser.Command.inductive` ← `runFrontend`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  -29.9% | -971.37ms | 8.6% → 8.7% |     3.24s → 2.27s | `Elab.step: Lean.Parser.Tactic.simp` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  -52.8% | -468.03ms | 2.4% → 1.6% | 886.7ms → 418.6ms | `Elab.step: Lean.Parser.Tactic.simp` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.allGoals` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.focus` ← `Elab.step: Lean.Parser.Tactic.«tactic_<;>_»` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                                                                                  |
| removed | -404.83ms | 1.1% → 0.0% |     404.8ms → 0ms | `Elab.step: Lean.Parser.Term.app` ← `Elab.step: Lean.Parser.Term.paren` ← `Elab.step: Lean.Parser.Term.proj` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  -69.9% | -397.71ms | 1.5% → 0.7% | 569.3ms → 171.6ms | `Elab.lint` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  -48.4% | -367.66ms | 2.0% → 1.5% | 760.3ms → 392.6ms | `addDecl` ← `Elab.def.processPreDef` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| removed | -299.84ms | 0.8% → 0.0% |     299.8ms → 0ms | `Elab.lint: Batteries.Linter.UnreachableTactic.unreachableTacticLinter` ← `Elab.lint` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  -58.4% | -297.41ms | 1.4% → 0.8% | 509.2ms → 211.8ms | `Kernel` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  -27.8% | -290.81ms | 2.8% → 2.9% |   1.05s → 755.4ms | `Elab.step: tacticDecreasing_trivial` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.first` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.first` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.step: Lean.Parser.Tactic.paren` ← `Elab.step: tacticDecreasing_with_` ← `Elab.step: tacticDecreasing_tactic` ← `Elab.def.processPreDef` ← `Elab.async`                              |
|  -34.2% | -268.83ms | 2.1% → 2.0% | 787.1ms → 518.2ms | `Elab.command: Lean.Parser.Command.theorem` ← `runFrontend`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  -32.6% | -266.75ms | 2.2% → 2.1% | 819.0ms → 552.2ms | `Elab.def.processPreDef` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| removed | -237.45ms | 0.6% → 0.0% |     237.5ms → 0ms | `Elab.step: ident` ← `Elab.step: Lean.Parser.Term.match` ← `Elab.step: Lean.Parser.Term.let` ← `Elab.step: Lean.Parser.Term.clear` ← `Elab.step: Lean.Parser.Term.clear` ← `Elab.step: Lean.Parser.Term.match` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                    |
|  -55.6% | -232.64ms | 1.1% → 0.7% | 418.1ms → 185.5ms | `Elab.step: Lean.Parser.Term.match` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                                                  |
| removed | -195.75ms | 0.5% → 0.0% |     195.8ms → 0ms | `Meta.realizeConst` ← `Elab.step: Lean.Parser.Tactic.unfold` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                                                                                                                                                               |
| removed | -161.50ms | 0.4% → 0.0% |     161.5ms → 0ms | `Elab.step: Lean.Parser.Term.app` ← `Elab.step: Lean.Parser.Term.paren` ← `Elab.app.args` ← `Elab.step: Lean.Parser.Term.app` ← `Elab.step: Lean.Parser.Tactic.simp` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                                                       |
|  -68.8% | -160.41ms | 0.6% → 0.3% |  233.0ms → 72.6ms | `Elab.step: Lean.Parser.Term.match` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                     |
| removed | -158.95ms | 0.4% → 0.0% |     158.9ms → 0ms | `Meta.isDefEq` ← `Meta.isDefEq` ← `Meta.isDefEq` ← `Meta.isDefEq` ← `Meta.isDefEq` ← `Meta.isDefEq.delta` ← `Meta.isDefEq` ← `Meta.isDefEq` ← `Meta.isDefEq` ← `Meta.isDefEq` ← `Meta.isDefEq` ← `Meta.isDefEq` ← `Meta.isDefEq` ← `Meta.isDefEq` ← `Meta.isDefEq` ← `Meta.isDefEq` ← `Meta.isDefEq` ← `Meta.isDefEq` ← `Meta.isDefEq` ← `Elab.app.finalize` ← `Elab.app.finalize` ← `Elab.app.args` ← `Elab.step: ident` ← `Elab.step: Lean.Parser.Tactic.simpaUsingBang` ← `Elab.step: Lean.Parser.Tactic.tacticSeq1Indented` ← `Elab.step: Lean.Parser.Tactic.tacticSeq` ← `Elab.definition.value` ← `Elab.async` |
| removed | -158.87ms | 0.4% → 0.0% |     158.9ms → 0ms | `Elab.step: Lean.Parser.Term.app` ← `Elab.step: Lean.Parser.Term.anonymousCtor` ← `Elab.step: Lean.Parser.Term.match` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                                                                             |
| removed | -154.15ms | 0.4% → 0.0% |     154.1ms → 0ms | `Elab.step: Lean.Parser.Term.app` ← `Elab.step: Lean.Parser.Term.anonymousCtor` ← `Elab.step: Lean.Parser.Term.match` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                |
| removed | -146.83ms | 0.4% → 0.0% |     146.8ms → 0ms | `Meta.Match.match` ← `Elab.step: Lean.Parser.Term.match` ← `Elab.step: Lean.Parser.Term.clear` ← `Elab.step: Lean.Parser.Term.clear` ← `Elab.step: Lean.Parser.Term.match` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.step: Lean.Parser.Term.fun` ← `Elab.step: Lean.Parser.Term.explicit` ← `Elab.definition.value` ← `Elab.async`                                                                                                                                                                                                                                        |
