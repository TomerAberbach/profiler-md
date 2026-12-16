# Trace

Recorded 49,478 events over 676.8ms.

| Category                 |      % |    Time |  Count |
| ------------------------ | -----: | ------: | -----: |
| Compilation              | 113.9% | 771.0ms | 33,214 |
| Script                   |  61.8% | 418.5ms |  6,777 |
| Garbage collection       |  25.0% | 169.0ms |    186 |
| Parsing                  |  17.6% | 119.1ms |  8,881 |
| Garbage collection pause |   5.3% |  35.6ms |    415 |
| Other                    |   0.1% |   0.6ms |      5 |

Threads run concurrently, so percentages can sum to more than 100%.

## Threads

Threads with the most time in spans.

|      % |  Time |  Count | Thread      |
| -----: | ----: | -----: | ----------- |
| 223.7% | 1.51s | 49,478 | `(unnamed)` |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|     % |    Time | Count |    Mean |     Max | Span                                           |
| ----: | ------: | ----: | ------: | ------: | ---------------------------------------------- |
| 58.3% | 394.2ms |     2 | 197.1ms | 381.9ms | `V8.Execute`                                   |
| 32.2% | 218.2ms |   123 |   1.8ms |  22.6ms | `V8.OptimizeBackground`                        |
| 23.4% | 158.4ms | 1,315 |   0.1ms |   4.8ms | `V8.Maglev.GraphBuilding`                      |
| 15.5% | 105.0ms | 1,315 |   0.1ms |   3.5ms | `V8.Maglev.CodeAssembly`                       |
| 10.6% |  71.7ms |    41 |   1.7ms |   5.5ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
|  9.8% |  66.5ms | 6,208 |  10.7µs |  20.7ms | `V8.PreParse`                                  |
|  4.7% |  32.0ms | 2,671 |  12.0µs |   1.4ms | `V8.ParseFunction`                             |
|  4.7% |  31.8ms |    10 |   3.2ms |   8.1ms | `V8.GC_BACKGROUND_SAFEPOINT`                   |
|  4.6% |  31.3ms |    13 |   2.4ms |   6.8ms | `V8.GC_MC_BACKGROUND_MARKING`                  |
|  4.4% |  30.0ms | 1,315 |  22.8µs |   2.2ms | `V8.Maglev.RegisterAllocation`                 |
|  4.3% |  29.0ms |   100 |   0.3ms |  10.2ms | `V8.TurbofanTask`                              |
|  4.1% |  28.0ms |     6 |   4.7ms |   6.3ms | `V8.GC_BACKGROUND_UNPARK`                      |
|  4.1% |  27.7ms | 1,315 |  21.1µs |   5.2ms | `V8.MaglevDestructBackground`                  |
|  3.6% |  24.6ms | 2,869 |   8.6µs |   3.0ms | `V8.CompileIgnition`                           |
|  3.5% |  23.7ms |    10 |   2.4ms |   6.1ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`            |
|  3.2% |  21.6ms |   676 |  31.9µs |   7.0ms | `V8.MaglevTask`                                |
|  3.1% |  21.1ms | 3,806 |   5.6µs |   2.6ms | `FlushInstructionCache`                        |
|  3.0% |  20.6ms |     2 |  10.3ms |  20.6ms | `V8.ParseProgram`                              |
|  2.9% |  19.7ms | 1,315 |  15.0µs |   1.9ms | `V8.MaglevBackground`                          |
|  2.8% |  19.2ms | 2,869 |   6.7µs |   9.7ms | `V8.CompileIgnitionFinalization`               |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % |    Time | Count |   Mean |    Max | Span                               |
| ----: | ------: | ----: | -----: | -----: | ---------------------------------- |
| 32.2% | 218.2ms |   123 |  1.8ms | 22.6ms | `V8.OptimizeBackground`            |
| 23.4% | 158.4ms | 1,315 |  0.1ms |  4.8ms | `V8.Maglev.GraphBuilding`          |
| 15.5% | 105.0ms | 1,315 |  0.1ms |  3.5ms | `V8.Maglev.CodeAssembly`           |
|  4.4% |  30.0ms | 1,315 | 22.8µs |  2.2ms | `V8.Maglev.RegisterAllocation`     |
|  4.3% |  29.0ms |   100 |  0.3ms | 10.2ms | `V8.TurbofanTask`                  |
|  4.1% |  27.7ms | 1,315 | 21.1µs |  5.2ms | `V8.MaglevDestructBackground`      |
|  3.6% |  24.6ms | 2,869 |  8.6µs |  3.0ms | `V8.CompileIgnition`               |
|  3.2% |  21.6ms |   676 | 31.9µs |  7.0ms | `V8.MaglevTask`                    |
|  3.1% |  21.1ms | 3,806 |  5.6µs |  2.6ms | `FlushInstructionCache`            |
|  2.9% |  19.7ms | 1,315 | 15.0µs |  1.9ms | `V8.MaglevBackground`              |
|  2.8% |  19.2ms | 2,869 |  6.7µs |  9.7ms | `V8.CompileIgnitionFinalization`   |
|  2.7% |  18.0ms | 2,673 |  6.7µs |  1.2ms | `V8.CompileCode`                   |
|  2.2% |  14.8ms | 1,315 | 11.2µs |  0.5ms | `V8.Maglev.NodeProcessing`         |
|  1.5% |  10.3ms | 1,315 |  7.9µs |  0.4ms | `V8.Maglev.PhiUntagging`           |
|  1.4% |   9.7ms | 1,315 |  7.4µs |  0.9ms | `V8.MaglevConcurrentFinalize`      |
|  1.4% |   9.3ms | 1,315 |  7.1µs |  2.3ms | `V8.Maglev.DeadCodeMarking`        |
|  0.8% |   5.6ms |   559 | 10.1µs |  0.7ms | `V8.DeoptimizeCode`                |
|  0.7% |   4.8ms | 1,315 |  3.6µs |  0.1ms | `V8.Maglev.CommittingDependencies` |
|  0.6% |   4.0ms |   351 | 11.4µs |  0.5ms | `V8.Maglev.Truncation`             |
|  0.5% |   3.7ms | 1,315 |  2.8µs |  2.0ms | `V8.Maglev.CodeGeneration`         |

##### Script

|     % |    Time | Count |    Mean |     Max | Span                                       |
| ----: | ------: | ----: | ------: | ------: | ------------------------------------------ |
| 58.3% | 394.2ms |     2 | 197.1ms | 381.9ms | `V8.Execute`                               |
|  1.9% |  13.0ms | 3,697 |   3.5µs |   2.7ms | `V8.BytecodeBudgetInterrupt`               |
|  1.2% |   8.0ms | 1,431 |   5.6µs |   2.3ms | `V8.HandleInterrupts`                      |
|  0.4% |   2.7ms | 1,417 |   1.9µs |  44.0µs | `V8.StackGuard`                            |
|  0.1% |   0.7ms |   230 |   2.8µs |  47.0µs | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### Garbage collection

|     % |   Time | Count |   Mean |    Max | Span                                            |
| ----: | -----: | ----: | -----: | -----: | ----------------------------------------------- |
| 10.6% | 71.7ms |    41 |  1.7ms |  5.5ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL`  |
|  4.7% | 31.8ms |    10 |  3.2ms |  8.1ms | `V8.GC_BACKGROUND_SAFEPOINT`                    |
|  4.6% | 31.3ms |    13 |  2.4ms |  6.8ms | `V8.GC_MC_BACKGROUND_MARKING`                   |
|  4.1% | 28.0ms |     6 |  4.7ms |  6.3ms | `V8.GC_BACKGROUND_UNPARK`                       |
|  0.7% |  4.8ms |    35 |  0.1ms |  0.9ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail`   |
|  0.4% |  2.7ms |    10 |  0.3ms |  1.5ms | `V8.GC_MC_BACKGROUND_SWEEPING`                  |
|  0.1% |  0.5ms |    37 | 14.6µs |  0.1ms | `RememberedSetUpdatingItem::Process`            |
| <0.1% |  0.1ms |     3 | 24.7µs | 28.0µs | `V8.GCDeoptMarkedAllocationSites`               |
| <0.1% | 49.0µs |    38 |  1.3µs | 12.0µs | `Evacuator::EvacuatePage`                       |
| <0.1% | 49.0µs |    38 |  1.3µs |  6.0µs | `FullEvacuator::RawEvacuatePage`                |
| <0.1% | 31.0µs |     1 | 31.0µs | 31.0µs | `MarkCompactCollector::EvacuatePagesInParallel` |
| <0.1% | 28.0µs |    13 |  2.2µs | 11.0µs | `ConcurrentMarking::RunMajor Finished`          |
| <0.1% | 22.0µs |    15 |  1.5µs |  8.0µs | `Sweeper::ConcurrentMajorSweeper Finished`      |
| <0.1% | 10.0µs |     3 |  3.3µs |  4.0µs | `V8.GC_MC_BACKGROUND_EVACUATE_COPY`             |
| <0.1% |  8.0µs |     1 |  8.0µs |  8.0µs | `V8.GCHandleGCRequest`                          |
| <0.1% |  8.0µs |     8 |  1.0µs |  1.0µs | `ClearStringTableJob started`                   |
| <0.1% |  6.0µs |     6 |  1.0µs |  1.0µs | `Major concurrent marking rescheduled`          |
| <0.1% |  6.0µs |     1 |  6.0µs |  6.0µs | `V8.GC_MC_BACKGROUND_EVACUATE_UPDATE_POINTERS`  |
| <0.1% |  4.0µs |     2 |  2.0µs |  3.0µs | `LiveObjectVisitor::VisitMarkedObjects`         |
| <0.1% |  2.0µs |     9 |  0.2µs |  1.0µs | `Parallel scavenge started`                     |

##### Parsing

|    % |   Time | Count |   Mean |    Max | Span               |
| ---: | -----: | ----: | -----: | -----: | ------------------ |
| 9.8% | 66.5ms | 6,208 | 10.7µs | 20.7ms | `V8.PreParse`      |
| 4.7% | 32.0ms | 2,671 | 12.0µs |  1.4ms | `V8.ParseFunction` |
| 3.0% | 20.6ms |     2 | 10.3ms | 20.6ms | `V8.ParseProgram`  |

##### Garbage collection pause

|     % |   Time | Count |   Mean |    Max | Span                                                |
| ----: | -----: | ----: | -----: | -----: | --------------------------------------------------- |
|  3.5% | 23.7ms |    10 |  2.4ms |  6.1ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`                 |
|  0.5% |  3.2ms |     9 |  0.4ms |  1.5ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`           |
|  0.1% |  0.7ms |     9 |  0.1ms |  0.1ms | `MinorGC`                                           |
|  0.1% |  0.6ms |     9 |  0.1ms |  0.2ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`                    |
|  0.1% |  0.5ms |     9 |  0.1ms |  0.2ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`                 |
|  0.1% |  0.5ms |     1 |  0.5ms |  0.5ms | `V8.GC_MC_INCREMENTAL_START`                        |
|  0.1% |  0.5ms |    11 | 43.6µs |  0.1ms | `V8.GC_TIME_TO_SAFEPOINT`                           |
|  0.1% |  0.4ms |     9 | 49.0µs |  0.1ms | `V8.GC_SCAVENGER_SCAVENGE`                          |
|  0.1% |  0.4ms |     8 |  0.1ms |  0.1ms | `V8.GC_MC_CLEAR_STRING_TABLE`                       |
| <0.1% |  0.3ms |     9 | 37.2µs |  0.1ms | `V8.GCScavenger`                                    |
| <0.1% |  0.3ms |     3 |  0.1ms |  0.3ms | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING`      |
| <0.1% |  0.2ms |     1 |  0.2ms |  0.2ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_POINTER_TABLES`  |
| <0.1% |  0.2ms |     1 |  0.2ms |  0.2ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_TO_NEW_ROOTS`    |
| <0.1% |  0.2ms |     3 |  0.1ms |  0.2ms | `V8.GC_MC_MARK_ROOTS`                               |
| <0.1% |  0.2ms |     1 |  0.2ms |  0.2ms | `V8.GC_MC_CLEAR_WEAK_REFERENCES_TRIVIAL`            |
| <0.1% |  0.1ms |     1 |  0.1ms |  0.1ms | `V8.GC_MC_CLEAR_JOIN_JOB`                           |
| <0.1% |  0.1ms |     1 |  0.1ms |  0.1ms | `MajorGC`                                           |
| <0.1% |  0.1ms |     7 | 15.3µs |  0.1ms | `V8.GC_MC_SWEEP`                                    |
| <0.1% |  0.1ms |     9 | 10.4µs | 23.0µs | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`               |
| <0.1% |  0.1ms |     9 | 10.1µs | 16.0µs | `V8.GC_SCAVENGER_SCAVENGE_COLLECT_OLD_TO_NEW_PAGES` |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `V8.Execute`

|    % |   Time | Count |   Mean |    Max | Parent       |
| ---: | -----: | ----: | -----: | -----: | ------------ |
| 3.1% | 12.3ms |     1 | 12.3ms | 12.3ms | `V8.Execute` |

##### `V8.OptimizeBackground`

|      % |    Time | Count |  Mean |    Max | Parent            |
| -----: | ------: | ----: | ----: | -----: | ----------------- |
| 100.0% | 218.2ms |   123 | 1.8ms | 22.6ms | `V8.TurbofanTask` |

##### `V8.Maglev.GraphBuilding`

|      % |    Time | Count |  Mean |   Max | Parent                |
| -----: | ------: | ----: | ----: | ----: | --------------------- |
| 100.0% | 158.4ms | 1,315 | 0.1ms | 4.8ms | `V8.MaglevBackground` |

##### `V8.Maglev.CodeAssembly`

|      % |    Time | Count |  Mean |   Max | Parent                |
| -----: | ------: | ----: | ----: | ----: | --------------------- |
| 100.0% | 105.0ms | 1,315 | 0.1ms | 3.5ms | `V8.MaglevBackground` |

##### `V8.PreParse`

|      % |   Time | Count |   Mean |    Max | Parent            |
| -----: | -----: | ----: | -----: | -----: | ----------------- |
| 100.0% | 66.5ms | 6,208 | 10.7µs | 20.7ms | `V8.ParseProgram` |

##### `V8.ParseFunction`

|      % |   Time | Count |   Mean |   Max | Parent           |
| -----: | -----: | ----: | -----: | ----: | ---------------- |
| 100.0% | 32.0ms | 2,671 | 12.0µs | 1.4ms | `V8.CompileCode` |

##### `V8.GC_BACKGROUND_SAFEPOINT`

|     % |   Time | Count |  Mean |   Max | Parent                    |
| ----: | -----: | ----: | ----: | ----: | ------------------------- |
| 53.0% | 16.8ms |     3 | 5.6ms | 8.1ms | `V8.Maglev.GraphBuilding` |
| 26.0% |  8.3ms |     4 | 2.1ms | 2.6ms | `V8.Maglev.CodeAssembly`  |

##### `V8.Maglev.RegisterAllocation`

|      % |   Time | Count |   Mean |   Max | Parent                |
| -----: | -----: | ----: | -----: | ----: | --------------------- |
| 100.0% | 30.0ms | 1,315 | 22.8µs | 2.2ms | `V8.MaglevBackground` |

##### `V8.GC_BACKGROUND_UNPARK`

|     % |   Time | Count |  Mean |   Max | Parent                     |
| ----: | -----: | ----: | ----: | ----: | -------------------------- |
| 42.4% | 11.9ms |     2 | 6.0ms | 6.3ms | `V8.OptimizeBackground`    |
| 28.7% |  8.1ms |     2 | 4.0ms | 5.3ms | `V8.Maglev.CodeAssembly`   |
| 16.2% |  4.6ms |     1 | 4.6ms | 4.6ms | `V8.Maglev.NodeProcessing` |
| 12.6% |  3.5ms |     1 | 3.5ms | 3.5ms | `V8.MaglevBackground`      |

##### `V8.MaglevDestructBackground`

|      % |   Time | Count |   Mean |   Max | Parent          |
| -----: | -----: | ----: | -----: | ----: | --------------- |
| 100.0% | 27.7ms | 1,315 | 21.1µs | 5.2ms | `V8.MaglevTask` |

##### `V8.CompileIgnition`

|     % |   Time | Count |   Mean |   Max | Parent           |
| ----: | -----: | ----: | -----: | ----: | ---------------- |
| 83.5% | 20.5ms | 2,672 |  7.7µs | 2.7ms | `V8.CompileCode` |
| 16.5% |  4.0ms |   197 | 20.5µs | 3.0ms | `V8.Compile`     |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`

|      % |   Time | Count |  Mean |   Max | Parent                                    |
| -----: | -----: | ----: | ----: | ----: | ----------------------------------------- |
| 100.0% | 23.7ms |    10 | 2.4ms | 6.1ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |

##### `FlushInstructionCache`

|     % |   Time | Count |  Mean |    Max | Parent                          |
| ----: | -----: | ----: | ----: | -----: | ------------------------------- |
| 48.0% | 10.1ms | 1,315 | 7.7µs |  2.4ms | `V8.Maglev.CodeAssembly`        |
|  1.0% |  0.2ms |   121 | 1.8µs | 28.0µs | `V8.OptimizeConcurrentFinalize` |
|  0.3% |  0.1ms |    24 | 2.9µs | 31.0µs | `V8.Execute`                    |

##### `V8.ParseProgram`

|      % |   Time | Count |   Mean |    Max | Parent           |
| -----: | -----: | ----: | -----: | -----: | ---------------- |
| 100.0% | 20.6ms |     2 | 10.3ms | 20.6ms | `V8.CompileCode` |

##### `V8.MaglevBackground`

|      % |   Time | Count |   Mean |   Max | Parent          |
| -----: | -----: | ----: | -----: | ----: | --------------- |
| 100.0% | 19.7ms | 1,315 | 15.0µs | 1.9ms | `V8.MaglevTask` |

##### `V8.CompileIgnitionFinalization`

|     % |   Time | Count |   Mean |   Max | Parent               |
| ----: | -----: | ----: | -----: | ----: | -------------------- |
| 84.1% | 16.1ms | 2,672 |  6.0µs | 9.7ms | `V8.CompileCode`     |
| 15.9% |  3.1ms |   193 | 15.8µs | 2.7ms | `V8.Compile`         |
|  0.0% |    0ms |     4 |    0ms |   0ms | `V8.CompileIgnition` |

##### `V8.CompileCode`

|     % |   Time | Count |   Mean |    Max | Parent             |
| ----: | -----: | ----: | -----: | -----: | ------------------ |
| 99.7% | 18.0ms | 2,671 |  6.7µs |  1.2ms | `V8.Execute`       |
|  0.3% | 46.0µs |     2 | 23.0µs | 28.0µs | `V8.CompileScript` |

##### `V8.Maglev.NodeProcessing`

|      % |   Time | Count |   Mean |   Max | Parent                |
| -----: | -----: | ----: | -----: | ----: | --------------------- |
| 100.0% | 14.8ms | 1,315 | 11.2µs | 0.5ms | `V8.MaglevBackground` |

##### `V8.BytecodeBudgetInterrupt`

|      % |   Time | Count |  Mean |   Max | Parent                       |
| -----: | -----: | ----: | ----: | ----: | ---------------------------- |
| 100.0% | 13.0ms | 3,694 | 3.5µs | 2.7ms | `V8.Execute`                 |
|   0.0% |    0ms |     3 |   0ms |   0ms | `V8.BytecodeBudgetInterrupt` |

##### `V8.Maglev.PhiUntagging`

|      % |   Time | Count |  Mean |   Max | Parent                |
| -----: | -----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 10.3ms | 1,315 | 7.9µs | 0.4ms | `V8.MaglevBackground` |

##### `V8.MaglevConcurrentFinalize`

|      % |  Time | Count |  Mean |   Max | Parent                                   |
| -----: | ----: | ----: | ----: | ----: | ---------------------------------------- |
| 100.0% | 9.7ms | 1,315 | 7.4µs | 0.9ms | `V8.FinalizeMaglevConcurrentCompilation` |

##### `V8.Maglev.DeadCodeMarking`

|      % |  Time | Count |  Mean |   Max | Parent                |
| -----: | ----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 9.3ms | 1,315 | 7.1µs | 2.3ms | `V8.MaglevBackground` |

##### `V8.HandleInterrupts`

|     % |   Time | Count |  Mean |   Max | Parent                                     |
| ----: | -----: | ----: | ----: | ----: | ------------------------------------------ |
| 99.8% |  8.0ms | 1,417 | 5.6µs | 2.3ms | `V8.StackGuard`                            |
|  0.2% | 16.0µs |    12 | 1.3µs | 3.0µs | `V8.Execute`                               |
| <0.1% |  2.0µs |     2 | 1.0µs | 2.0µs | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### `V8.DeoptimizeCode`

|      % |  Time | Count |   Mean |   Max | Parent       |
| -----: | ----: | ----: | -----: | ----: | ------------ |
| 100.0% | 5.6ms |   559 | 10.1µs | 0.7ms | `V8.Execute` |

##### `LiveObjectVisitor::VisitMarkedObjectsNoFail`

|      % |  Time | Count |  Mean |   Max | Parent                           |
| -----: | ----: | ----: | ----: | ----: | -------------------------------- |
| 100.0% | 4.8ms |    35 | 0.1ms | 0.9ms | `FullEvacuator::RawEvacuatePage` |

##### `V8.Maglev.CommittingDependencies`

|      % |  Time | Count |  Mean |   Max | Parent                        |
| -----: | ----: | ----: | ----: | ----: | ----------------------------- |
| 100.0% | 4.8ms | 1,311 | 3.6µs | 0.1ms | `V8.MaglevConcurrentFinalize` |
|   0.0% |   0ms |     4 |   0ms |   0ms | `V8.Maglev.CodeGeneration`    |

##### `V8.Maglev.Truncation`

|      % |  Time | Count |   Mean |   Max | Parent                |
| -----: | ----: | ----: | -----: | ----: | --------------------- |
| 100.0% | 4.0ms |   351 | 11.4µs | 0.5ms | `V8.MaglevBackground` |

##### `V8.Maglev.CodeGeneration`

|      % |  Time | Count |  Mean |   Max | Parent                             |
| -----: | ----: | ----: | ----: | ----: | ---------------------------------- |
| 100.0% | 3.7ms | 1,212 | 3.0µs | 2.0ms | `V8.MaglevConcurrentFinalize`      |
|   0.0% |   0ms |   103 |   0ms |   0ms | `V8.Maglev.CommittingDependencies` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`

|      % |  Time | Count |  Mean |   Max | Parent                     |
| -----: | ----: | ----: | ----: | ----: | -------------------------- |
| 100.0% | 3.2ms |     9 | 0.4ms | 1.5ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_MC_BACKGROUND_SWEEPING`

|    % |   Time | Count |  Mean |   Max | Parent                                        |
| ---: | -----: | ----: | ----: | ----: | --------------------------------------------- |
| 1.1% | 29.0µs |     7 | 4.1µs | 5.0µs | `LiveObjectVisitor::VisitMarkedObjectsNoFail` |

##### `V8.StackGuard`

|      % |  Time | Count |  Mean |    Max | Parent       |
| -----: | ----: | ----: | ----: | -----: | ------------ |
| 100.0% | 2.7ms | 1,417 | 1.9µs | 44.0µs | `V8.Execute` |

##### `MinorGC`

|      % |  Time | Count |  Mean |   Max | Parent       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 0.7ms |     9 | 0.1ms | 0.1ms | `V8.Execute` |

##### `V8.BytecodeBudgetInterruptWithStackCheck`

|      % |  Time | Count |  Mean |    Max | Parent       |
| -----: | ----: | ----: | ----: | -----: | ------------ |
| 100.0% | 0.7ms |   230 | 2.8µs | 47.0µs | `V8.Execute` |

##### `V8.GC_SCAVENGER_SCAVENGE_ROOTS`

|      % |  Time | Count |  Mean |   Max | Parent                                    |
| -----: | ----: | ----: | ----: | ----: | ----------------------------------------- |
| 100.0% | 0.6ms |     9 | 0.1ms | 0.2ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |

##### `RememberedSetUpdatingItem::Process`

|     % |  Time | Count |   Mean |    Max | Parent                                         |
| ----: | ----: | ----: | -----: | -----: | ---------------------------------------------- |
| 83.4% | 0.5ms |    31 | 14.5µs |  0.1ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_PARALLEL`   |
| 16.6% | 0.1ms |     6 | 15.0µs | 44.0µs | `V8.GC_MC_BACKGROUND_EVACUATE_UPDATE_POINTERS` |

##### `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`

|      % |  Time | Count |  Mean |   Max | Parent                     |
| -----: | ----: | ----: | ----: | ----: | -------------------------- |
| 100.0% | 0.5ms |     9 | 0.1ms | 0.2ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_MC_INCREMENTAL_START`

|      % |  Time | Count |  Mean |   Max | Parent                |
| -----: | ----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 0.5ms |     1 | 0.5ms | 0.5ms | `V8.HandleInterrupts` |

##### `V8.GC_TIME_TO_SAFEPOINT`

|     % |   Time | Count |   Mean |    Max | Parent                |
| ----: | -----: | ----: | -----: | -----: | --------------------- |
| 92.3% |  0.4ms |     9 | 49.2µs |  0.1ms | `V8.GCScavenger`      |
|  5.4% | 26.0µs |     1 | 26.0µs | 26.0µs | `V8.HandleInterrupts` |
|  2.3% | 11.0µs |     1 | 11.0µs | 11.0µs | `V8.GCFinalizeMC`     |

##### `V8.GC_SCAVENGER_SCAVENGE`

|      % |  Time | Count |   Mean |   Max | Parent           |
| -----: | ----: | ----: | -----: | ----: | ---------------- |
| 100.0% | 0.4ms |     9 | 49.0µs | 0.1ms | `V8.GCScavenger` |

##### `V8.GC_MC_CLEAR_STRING_TABLE`

|     % |  Time | Count |  Mean |   Max | Parent                    |
| ----: | ----: | ----: | ----: | ----: | ------------------------- |
| 51.5% | 0.2ms |     4 | 0.1ms | 0.1ms | `V8.GC_MC_CLEAR_JOIN_JOB` |

##### `V8.GCScavenger`

|      % |  Time | Count |   Mean |   Max | Parent    |
| -----: | ----: | ----: | -----: | ----: | --------- |
| 100.0% | 0.3ms |     9 | 37.2µs | 0.1ms | `MinorGC` |

##### `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING`

|     % |  Time | Count |  Mean |   Max | Parent                                |
| ----: | ----: | ----: | ----: | ----: | ------------------------------------- |
| 99.4% | 0.3ms |     2 | 0.2ms | 0.3ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL` |
|  0.6% | 2.0µs |     1 | 2.0µs | 2.0µs | `V8.GC_MC_MARK_FULL_CLOSURE_SERIAL`   |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS_POINTER_TABLES`

|      % |  Time | Count |  Mean |   Max | Parent                              |
| -----: | ----: | ----: | ----: | ----: | ----------------------------------- |
| 100.0% | 0.2ms |     1 | 0.2ms | 0.2ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS_TO_NEW_ROOTS`

|      % |  Time | Count |  Mean |   Max | Parent                              |
| -----: | ----: | ----: | ----: | ----: | ----------------------------------- |
| 100.0% | 0.2ms |     1 | 0.2ms | 0.2ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS` |

##### `V8.GC_MC_MARK_ROOTS`

|     % |  Time | Count |   Mean |   Max | Parent                       |
| ----: | ----: | ----: | -----: | ----: | ---------------------------- |
| 65.8% | 0.2ms |     1 |  0.2ms | 0.2ms | `V8.GC_MC_INCREMENTAL_START` |
| 34.2% | 0.1ms |     2 | 39.0µs | 0.1ms | `V8.GC_MC_MARK`              |

##### `V8.GC_MC_CLEAR_JOIN_JOB`

|      % |  Time | Count |  Mean |   Max | Parent           |
| -----: | ----: | ----: | ----: | ----: | ---------------- |
| 100.0% | 0.1ms |     1 | 0.1ms | 0.1ms | `V8.GC_MC_CLEAR` |

##### `MajorGC`

|      % |  Time | Count |  Mean |   Max | Parent                 |
| -----: | ----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 0.1ms |     1 | 0.1ms | 0.1ms | `V8.GCHandleGCRequest` |

##### `V8.GC_MC_SWEEP`

|     % |   Time | Count |   Mean |    Max | Parent                                        |
| ----: | -----: | ----: | -----: | -----: | --------------------------------------------- |
| 63.6% |  0.1ms |     2 | 34.0µs |  0.1ms | `V8.GCFinalizeMC`                             |
| 34.6% | 37.0µs |     4 |  9.3µs | 26.0µs | `LiveObjectVisitor::VisitMarkedObjectsNoFail` |
|  1.9% |  2.0µs |     1 |  2.0µs |  2.0µs | `V8.GC_MC_COMPLETE_SWEEPING`                  |

##### `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`

|      % |  Time | Count |   Mean |    Max | Parent                     |
| -----: | ----: | ----: | -----: | -----: | -------------------------- |
| 100.0% | 0.1ms |     9 | 10.4µs | 23.0µs | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_SCAVENGER_SCAVENGE_COLLECT_OLD_TO_NEW_PAGES`

|      % |  Time | Count |   Mean |    Max | Parent                     |
| -----: | ----: | ----: | -----: | -----: | -------------------------- |
| 100.0% | 0.1ms |     9 | 10.1µs | 16.0µs | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GCDeoptMarkedAllocationSites`

|      % |  Time | Count |   Mean |    Max | Parent                |
| -----: | ----: | ----: | -----: | -----: | --------------------- |
| 100.0% | 0.1ms |     3 | 24.7µs | 28.0µs | `V8.HandleInterrupts` |

##### `Evacuator::EvacuatePage`

|     % |   Time | Count |  Mean |    Max | Parent                              |
| ----: | -----: | ----: | ----: | -----: | ----------------------------------- |
| 57.1% | 28.0µs |    24 | 1.2µs | 12.0µs | `V8.GC_MC_EVACUATE_COPY_PARALLEL`   |
| 42.9% | 21.0µs |    14 | 1.5µs |  5.0µs | `V8.GC_MC_BACKGROUND_EVACUATE_COPY` |

##### `FullEvacuator::RawEvacuatePage`

|      % |   Time | Count |  Mean |   Max | Parent                    |
| -----: | -----: | ----: | ----: | ----: | ------------------------- |
| 100.0% | 49.0µs |    38 | 1.3µs | 6.0µs | `Evacuator::EvacuatePage` |

##### `MarkCompactCollector::EvacuatePagesInParallel`

|      % |   Time | Count |   Mean |    Max | Parent                   |
| -----: | -----: | ----: | -----: | -----: | ------------------------ |
| 100.0% | 31.0µs |     1 | 31.0µs | 31.0µs | `V8.GC_MC_EVACUATE_COPY` |

##### `ConcurrentMarking::RunMajor Finished`

|      % |   Time | Count |  Mean |    Max | Parent                        |
| -----: | -----: | ----: | ----: | -----: | ----------------------------- |
| 100.0% | 28.0µs |    13 | 2.2µs | 11.0µs | `V8.GC_MC_BACKGROUND_MARKING` |

##### `Sweeper::ConcurrentMajorSweeper Finished`

|      % |   Time | Count |  Mean |   Max | Parent                                     |
| -----: | -----: | ----: | ----: | ----: | ------------------------------------------ |
| 100.0% | 22.0µs |    14 | 1.6µs | 8.0µs | `V8.GC_MC_BACKGROUND_SWEEPING`             |
|   0.0% |    0ms |     1 |   0ms |   0ms | `Sweeper::ConcurrentMajorSweeper Finished` |

##### `V8.GCHandleGCRequest`

|      % |  Time | Count |  Mean |   Max | Parent                |
| -----: | ----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 8.0µs |     1 | 8.0µs | 8.0µs | `V8.HandleInterrupts` |

##### `ClearStringTableJob started`

|      % |  Time | Count |  Mean |   Max | Parent           |
| -----: | ----: | ----: | ----: | ----: | ---------------- |
| 100.0% | 8.0µs |     8 | 1.0µs | 1.0µs | `V8.GC_MC_CLEAR` |

##### `Major concurrent marking rescheduled`

|     % |  Time | Count |  Mean |   Max | Parent                                         |
| ----: | ----: | ----: | ----: | ----: | ---------------------------------------------- |
| 66.7% | 4.0µs |     4 | 1.0µs | 1.0µs | `V8.GC_MC_INCREMENTAL`                         |
| 16.7% | 1.0µs |     1 | 1.0µs | 1.0µs | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`          |
| 16.7% | 1.0µs |     1 | 1.0µs | 1.0µs | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING` |

##### `LiveObjectVisitor::VisitMarkedObjects`

|      % |  Time | Count |  Mean |   Max | Parent                           |
| -----: | ----: | ----: | ----: | ----: | -------------------------------- |
| 100.0% | 4.0µs |     2 | 2.0µs | 3.0µs | `FullEvacuator::RawEvacuatePage` |

##### `Parallel scavenge started`

|      % |  Time | Count |  Mean |   Max | Parent                                    |
| -----: | ----: | ----: | ----: | ----: | ----------------------------------------- |
| 100.0% | 2.0µs |     9 | 0.2µs | 1.0µs | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |

### Total time

Thread spans with the most time, including child spans.

|     % |    Time | Count |    Mean |     Max | Span                                           |
| ----: | ------: | ----: | ------: | ------: | ---------------------------------------------- |
| 99.7% | 675.1ms |     2 | 337.5ms | 675.1ms | `V8.Execute`                                   |
| 66.8% | 452.2ms |   676 |   0.7ms |  58.5ms | `V8.MaglevTask`                                |
| 59.5% | 403.0ms | 1,315 |   0.3ms |  10.9ms | `V8.MaglevBackground`                          |
| 38.3% | 259.1ms |   100 |   2.6ms |  28.2ms | `V8.TurbofanTask`                              |
| 34.0% | 230.1ms |   123 |   1.9ms |  28.2ms | `V8.OptimizeBackground`                        |
| 26.9% | 182.2ms | 2,673 |   0.1ms |  95.4ms | `V8.CompileCode`                               |
| 25.9% | 175.3ms | 1,315 |   0.1ms |   9.7ms | `V8.Maglev.GraphBuilding`                      |
| 19.4% | 131.5ms | 1,315 |   0.1ms |   5.5ms | `V8.Maglev.CodeAssembly`                       |
| 14.4% |  97.2ms |     2 |  48.6ms |  97.0ms | `V8.ScriptCompiler`                            |
| 14.3% |  96.9ms |     2 |  48.5ms |  96.7ms | `V8.CompileScript`                             |
| 12.9% |  87.1ms |     2 |  43.6ms |  87.1ms | `V8.ParseProgram`                              |
| 10.6% |  71.7ms |    41 |   1.7ms |   5.5ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
|  9.8% |  66.5ms | 6,208 |  10.7µs |  20.7ms | `V8.PreParse`                                  |
|  6.2% |  41.8ms | 1,417 |  29.5µs |   4.0ms | `V8.StackGuard`                                |
|  5.8% |  39.2ms | 1,431 |  27.4µs |   4.0ms | `V8.HandleInterrupts`                          |
|  4.7% |  32.0ms | 2,671 |  12.0µs |   1.4ms | `V8.ParseFunction`                             |
|  4.7% |  31.8ms |    10 |   3.2ms |   8.1ms | `V8.GC_BACKGROUND_SAFEPOINT`                   |
|  4.6% |  31.3ms |    13 |   2.4ms |   6.8ms | `V8.GC_MC_BACKGROUND_MARKING`                  |
|  4.5% |  30.3ms |     9 |   3.4ms |   6.8ms | `MinorGC`                                      |
|  4.4% |  30.0ms | 1,315 |  22.8µs |   2.2ms | `V8.Maglev.RegisterAllocation`                 |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % |    Time | Count |   Mean |    Max | Span                                     |
| ----: | ------: | ----: | -----: | -----: | ---------------------------------------- |
| 66.8% | 452.2ms |   676 |  0.7ms | 58.5ms | `V8.MaglevTask`                          |
| 59.5% | 403.0ms | 1,315 |  0.3ms | 10.9ms | `V8.MaglevBackground`                    |
| 38.3% | 259.1ms |   100 |  2.6ms | 28.2ms | `V8.TurbofanTask`                        |
| 34.0% | 230.1ms |   123 |  1.9ms | 28.2ms | `V8.OptimizeBackground`                  |
| 26.9% | 182.2ms | 2,673 |  0.1ms | 95.4ms | `V8.CompileCode`                         |
| 25.9% | 175.3ms | 1,315 |  0.1ms |  9.7ms | `V8.Maglev.GraphBuilding`                |
| 19.4% | 131.5ms | 1,315 |  0.1ms |  5.5ms | `V8.Maglev.CodeAssembly`                 |
| 14.3% |  96.9ms |     2 | 48.5ms | 96.7ms | `V8.CompileScript`                       |
|  4.4% |  30.0ms | 1,315 | 22.8µs |  2.2ms | `V8.Maglev.RegisterAllocation`           |
|  4.1% |  27.7ms | 1,315 | 21.1µs |  5.2ms | `V8.MaglevDestructBackground`            |
|  3.6% |  24.6ms | 2,869 |  8.6µs |  3.0ms | `V8.CompileIgnition`                     |
|  3.1% |  21.1ms | 3,806 |  5.6µs |  2.6ms | `FlushInstructionCache`                  |
|  3.1% |  20.9ms | 1,173 | 17.8µs |  2.0ms | `V8.FinalizeMaglevConcurrentCompilation` |
|  2.9% |  19.3ms | 1,315 | 14.7µs |  4.6ms | `V8.Maglev.NodeProcessing`               |
|  2.8% |  19.2ms | 2,869 |  6.7µs |  9.7ms | `V8.CompileIgnitionFinalization`         |
|  2.7% |  18.2ms | 1,315 | 13.8µs |  2.0ms | `V8.MaglevConcurrentFinalize`            |
|  1.5% |  10.3ms | 1,315 |  7.9µs |  0.4ms | `V8.Maglev.PhiUntagging`                 |
|  1.4% |   9.3ms | 1,315 |  7.1µs |  2.3ms | `V8.Maglev.DeadCodeMarking`              |
|  1.2% |   8.4ms |     2 |  4.2ms |  8.3ms | `V8.Compile`                             |
|  0.8% |   5.6ms |   559 | 10.1µs |  0.7ms | `V8.DeoptimizeCode`                      |

##### Script

|     % |    Time | Count |    Mean |     Max | Span                                       |
| ----: | ------: | ----: | ------: | ------: | ------------------------------------------ |
| 99.7% | 675.1ms |     2 | 337.5ms | 675.1ms | `V8.Execute`                               |
|  6.2% |  41.8ms | 1,417 |  29.5µs |   4.0ms | `V8.StackGuard`                            |
|  5.8% |  39.2ms | 1,431 |  27.4µs |   4.0ms | `V8.HandleInterrupts`                      |
|  2.1% |  14.0ms | 3,697 |   3.8µs |   2.7ms | `V8.BytecodeBudgetInterrupt`               |
|  0.1% |   0.8ms |   230 |   3.5µs |  47.0µs | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### Garbage collection

|     % |   Time | Count |   Mean |    Max | Span                                            |
| ----: | -----: | ----: | -----: | -----: | ----------------------------------------------- |
| 10.6% | 71.7ms |    41 |  1.7ms |  5.5ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL`  |
|  4.7% | 31.8ms |    10 |  3.2ms |  8.1ms | `V8.GC_BACKGROUND_SAFEPOINT`                    |
|  4.6% | 31.3ms |    13 |  2.4ms |  6.8ms | `V8.GC_MC_BACKGROUND_MARKING`                   |
|  4.1% | 28.0ms |     6 |  4.7ms |  6.3ms | `V8.GC_BACKGROUND_UNPARK`                       |
|  0.7% |  5.0ms |    38 |  0.1ms |  0.9ms | `Evacuator::EvacuatePage`                       |
|  0.7% |  5.0ms |    38 |  0.1ms |  0.9ms | `FullEvacuator::RawEvacuatePage`                |
|  0.7% |  4.9ms |    35 |  0.1ms |  0.9ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail`   |
|  0.6% |  4.0ms |     1 |  4.0ms |  4.0ms | `V8.GCHandleGCRequest`                          |
|  0.5% |  3.4ms |     3 |  1.1ms |  1.3ms | `V8.GC_MC_BACKGROUND_EVACUATE_COPY`             |
|  0.4% |  2.7ms |    10 |  0.3ms |  1.5ms | `V8.GC_MC_BACKGROUND_SWEEPING`                  |
|  0.2% |  1.7ms |     1 |  1.7ms |  1.7ms | `MarkCompactCollector::EvacuatePagesInParallel` |
|  0.1% |  0.5ms |    37 | 14.6µs |  0.1ms | `RememberedSetUpdatingItem::Process`            |
| <0.1% |  0.1ms |     1 |  0.1ms |  0.1ms | `V8.GC_MC_BACKGROUND_EVACUATE_UPDATE_POINTERS`  |
| <0.1% |  0.1ms |     3 | 24.7µs | 28.0µs | `V8.GCDeoptMarkedAllocationSites`               |
| <0.1% | 28.0µs |    13 |  2.2µs | 11.0µs | `ConcurrentMarking::RunMajor Finished`          |
| <0.1% | 22.0µs |    15 |  1.5µs |  8.0µs | `Sweeper::ConcurrentMajorSweeper Finished`      |
| <0.1% |  8.0µs |     8 |  1.0µs |  1.0µs | `ClearStringTableJob started`                   |
| <0.1% |  6.0µs |     6 |  1.0µs |  1.0µs | `Major concurrent marking rescheduled`          |
| <0.1% |  4.0µs |     2 |  2.0µs |  3.0µs | `LiveObjectVisitor::VisitMarkedObjects`         |
| <0.1% |  2.0µs |     9 |  0.2µs |  1.0µs | `Parallel scavenge started`                     |

##### Parsing

|     % |   Time | Count |   Mean |    Max | Span               |
| ----: | -----: | ----: | -----: | -----: | ------------------ |
| 12.9% | 87.1ms |     2 | 43.6ms | 87.1ms | `V8.ParseProgram`  |
|  9.8% | 66.5ms | 6,208 | 10.7µs | 20.7ms | `V8.PreParse`      |
|  4.7% | 32.0ms | 2,671 | 12.0µs |  1.4ms | `V8.ParseFunction` |

##### Garbage collection pause

|    % |   Time | Count |   Mean |   Max | Span                                           |
| ---: | -----: | ----: | -----: | ----: | ---------------------------------------------- |
| 4.5% | 30.3ms |     9 |  3.4ms | 6.8ms | `MinorGC`                                      |
| 4.4% | 29.6ms |     9 |  3.3ms | 6.7ms | `V8.GCScavenger`                               |
| 4.2% | 28.8ms |     9 |  3.2ms | 6.7ms | `V8.GC_SCAVENGER_SCAVENGE`                     |
| 4.1% | 27.5ms |     9 |  3.1ms | 6.5ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`      |
| 3.5% | 23.7ms |    10 |  2.4ms | 6.1ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`            |
| 0.6% |  4.0ms |     1 |  4.0ms | 4.0ms | `MajorGC`                                      |
| 0.6% |  3.9ms |     1 |  3.9ms | 3.9ms | `V8.GCFinalizeMC`                              |
| 0.4% |  2.7ms |     2 |  1.3ms | 2.7ms | `V8.GC_MC_EVACUATE`                            |
| 0.2% |  1.7ms |     1 |  1.7ms | 1.7ms | `V8.GC_MC_EVACUATE_COPY`                       |
| 0.2% |  1.6ms |     1 |  1.6ms | 1.6ms | `V8.GC_MC_EVACUATE_COPY_PARALLEL`              |
| 0.1% |  1.0ms |     1 |  1.0ms | 1.0ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS`            |
| 0.1% |  0.7ms |     1 |  0.7ms | 0.7ms | `V8.GC_MC_INCREMENTAL_START`                   |
| 0.1% |  0.6ms |     9 |  0.1ms | 0.2ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`               |
| 0.1% |  0.5ms |     9 |  0.1ms | 0.2ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`            |
| 0.1% |  0.5ms |     1 |  0.5ms | 0.5ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_SLOTS_MAIN` |
| 0.1% |  0.5ms |     1 |  0.5ms | 0.5ms | `V8.GC_MC_CLEAR`                               |
| 0.1% |  0.5ms |    11 | 43.6µs | 0.1ms | `V8.GC_TIME_TO_SAFEPOINT`                      |
| 0.1% |  0.5ms |     1 |  0.5ms | 0.5ms | `V8.GC_MC_MARK`                                |
| 0.1% |  0.5ms |     1 |  0.5ms | 0.5ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_PARALLEL`   |
| 0.1% |  0.4ms |     1 |  0.4ms | 0.4ms | `V8.GC_MC_CLEAR_JOIN_JOB`                      |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `MinorGC`

|      % |   Time | Count |  Mean |   Max | Attribute | Value                |
| -----: | -----: | ----: | ----: | ----: | --------- | -------------------- |
| 100.0% | 30.3ms |     9 | 3.4ms | 6.8ms | `cause`   | `allocation failure` |

##### `FullEvacuator::RawEvacuatePage`

|     % |  Time | Count |  Mean |   Max | Attribute         | Value                |
| ----: | ----: | ----: | ----: | ----: | ----------------- | -------------------- |
| 95.5% | 4.7ms |    34 | 0.1ms | 0.9ms | `evacuation_mode` | `objects-new-to-old` |
|  4.4% | 0.2ms |     2 | 0.1ms | 0.2ms | `evacuation_mode` | `page-new-to-old`    |
|  0.1% | 6.0µs |     2 | 3.0µs | 4.0µs | `evacuation_mode` | `objects-old-to-old` |

##### `MajorGC`

|      % |  Time | Count |  Mean |   Max | Attribute | Value                                          |
| -----: | ----: | ----: | ----: | ----: | --------- | ---------------------------------------------- |
| 100.0% | 4.0ms |     1 | 4.0ms | 4.0ms | `cause`   | `finalize incremental marking via stack guard` |

#### Attribute amounts

Attribute amounts with the largest contribution to each span's total time.

##### `MinorGC`

|      % |   Time | Count | Attribute   |    Total |    Mean |      Max |
| -----: | -----: | ----: | ----------- | -------: | ------: | -------: |
| 100.0% | 30.3ms |     9 | `reclaimed` | 32.4 MiB | 3.6 MiB | 8.15 MiB |

##### `MajorGC`

|      % |  Time | Count | Attribute   |    Total |     Mean |      Max |
| -----: | ----: | ----: | ----------- | -------: | -------: | -------: |
| 100.0% | 4.0ms |     1 | `reclaimed` | 27.3 MiB | 27.3 MiB | 27.3 MiB |

#### Threads

Threads with the largest contribution to each span's total time.

##### `V8.Execute`

|      % |    Time | Count |    Mean |     Max | Thread      |
| -----: | ------: | ----: | ------: | ------: | ----------- |
| 100.0% | 675.1ms |     2 | 337.5ms | 675.1ms | `(unnamed)` |

##### `V8.MaglevTask`

|      % |    Time | Count |  Mean |    Max | Thread      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 452.2ms |   676 | 0.7ms | 58.5ms | `(unnamed)` |

##### `V8.MaglevBackground`

|      % |    Time | Count |  Mean |    Max | Thread      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 403.0ms | 1,315 | 0.3ms | 10.9ms | `(unnamed)` |

##### `V8.TurbofanTask`

|      % |    Time | Count |  Mean |    Max | Thread      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 259.1ms |   100 | 2.6ms | 28.2ms | `(unnamed)` |

##### `V8.OptimizeBackground`

|      % |    Time | Count |  Mean |    Max | Thread      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 230.1ms |   123 | 1.9ms | 28.2ms | `(unnamed)` |

##### `V8.CompileCode`

|      % |    Time | Count |  Mean |    Max | Thread      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 182.2ms | 2,673 | 0.1ms | 95.4ms | `(unnamed)` |

##### `V8.Maglev.GraphBuilding`

|      % |    Time | Count |  Mean |   Max | Thread      |
| -----: | ------: | ----: | ----: | ----: | ----------- |
| 100.0% | 175.3ms | 1,315 | 0.1ms | 9.7ms | `(unnamed)` |

##### `V8.Maglev.CodeAssembly`

|      % |    Time | Count |  Mean |   Max | Thread      |
| -----: | ------: | ----: | ----: | ----: | ----------- |
| 100.0% | 131.5ms | 1,315 | 0.1ms | 5.5ms | `(unnamed)` |

##### `V8.ScriptCompiler`

|      % |   Time | Count |   Mean |    Max | Thread      |
| -----: | -----: | ----: | -----: | -----: | ----------- |
| 100.0% | 97.2ms |     2 | 48.6ms | 97.0ms | `(unnamed)` |

##### `V8.CompileScript`

|      % |   Time | Count |   Mean |    Max | Thread      |
| -----: | -----: | ----: | -----: | -----: | ----------- |
| 100.0% | 96.9ms |     2 | 48.5ms | 96.7ms | `(unnamed)` |

##### `V8.ParseProgram`

|      % |   Time | Count |   Mean |    Max | Thread      |
| -----: | -----: | ----: | -----: | -----: | ----------- |
| 100.0% | 87.1ms |     2 | 43.6ms | 87.1ms | `(unnamed)` |

##### `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 71.7ms |    41 | 1.7ms | 5.5ms | `(unnamed)` |

##### `V8.PreParse`

|      % |   Time | Count |   Mean |    Max | Thread      |
| -----: | -----: | ----: | -----: | -----: | ----------- |
| 100.0% | 66.5ms | 6,208 | 10.7µs | 20.7ms | `(unnamed)` |

##### `V8.StackGuard`

|      % |   Time | Count |   Mean |   Max | Thread      |
| -----: | -----: | ----: | -----: | ----: | ----------- |
| 100.0% | 41.8ms | 1,417 | 29.5µs | 4.0ms | `(unnamed)` |

##### `V8.HandleInterrupts`

|      % |   Time | Count |   Mean |   Max | Thread      |
| -----: | -----: | ----: | -----: | ----: | ----------- |
| 100.0% | 39.2ms | 1,431 | 27.4µs | 4.0ms | `(unnamed)` |

##### `V8.ParseFunction`

|      % |   Time | Count |   Mean |   Max | Thread      |
| -----: | -----: | ----: | -----: | ----: | ----------- |
| 100.0% | 32.0ms | 2,671 | 12.0µs | 1.4ms | `(unnamed)` |

##### `V8.GC_BACKGROUND_SAFEPOINT`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 31.8ms |    10 | 3.2ms | 8.1ms | `(unnamed)` |

##### `V8.GC_MC_BACKGROUND_MARKING`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 31.3ms |    13 | 2.4ms | 6.8ms | `(unnamed)` |

##### `MinorGC`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 30.3ms |     9 | 3.4ms | 6.8ms | `(unnamed)` |

##### `V8.Maglev.RegisterAllocation`

|      % |   Time | Count |   Mean |   Max | Thread      |
| -----: | -----: | ----: | -----: | ----: | ----------- |
| 100.0% | 30.0ms | 1,315 | 22.8µs | 2.2ms | `(unnamed)` |

##### `V8.GCScavenger`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 29.6ms |     9 | 3.3ms | 6.7ms | `(unnamed)` |

##### `V8.GC_SCAVENGER_SCAVENGE`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 28.8ms |     9 | 3.2ms | 6.7ms | `(unnamed)` |

##### `V8.GC_BACKGROUND_UNPARK`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 28.0ms |     6 | 4.7ms | 6.3ms | `(unnamed)` |

##### `V8.MaglevDestructBackground`

|      % |   Time | Count |   Mean |   Max | Thread      |
| -----: | -----: | ----: | -----: | ----: | ----------- |
| 100.0% | 27.7ms | 1,315 | 21.1µs | 5.2ms | `(unnamed)` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 27.5ms |     9 | 3.1ms | 6.5ms | `(unnamed)` |

##### `V8.CompileIgnition`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 24.6ms | 2,869 | 8.6µs | 3.0ms | `(unnamed)` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 23.7ms |    10 | 2.4ms | 6.1ms | `(unnamed)` |

##### `FlushInstructionCache`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 21.1ms | 3,806 | 5.6µs | 2.6ms | `(unnamed)` |

##### `V8.FinalizeMaglevConcurrentCompilation`

|      % |   Time | Count |   Mean |   Max | Thread      |
| -----: | -----: | ----: | -----: | ----: | ----------- |
| 100.0% | 20.9ms | 1,173 | 17.8µs | 2.0ms | `(unnamed)` |

##### `V8.Maglev.NodeProcessing`

|      % |   Time | Count |   Mean |   Max | Thread      |
| -----: | -----: | ----: | -----: | ----: | ----------- |
| 100.0% | 19.3ms | 1,315 | 14.7µs | 4.6ms | `(unnamed)` |

##### `V8.CompileIgnitionFinalization`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 19.2ms | 2,869 | 6.7µs | 9.7ms | `(unnamed)` |

##### `V8.MaglevConcurrentFinalize`

|      % |   Time | Count |   Mean |   Max | Thread      |
| -----: | -----: | ----: | -----: | ----: | ----------- |
| 100.0% | 18.2ms | 1,315 | 13.8µs | 2.0ms | `(unnamed)` |

##### `V8.BytecodeBudgetInterrupt`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 14.0ms | 3,697 | 3.8µs | 2.7ms | `(unnamed)` |

##### `V8.Maglev.PhiUntagging`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 10.3ms | 1,315 | 7.9µs | 0.4ms | `(unnamed)` |

##### `V8.Maglev.DeadCodeMarking`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 9.3ms | 1,315 | 7.1µs | 2.3ms | `(unnamed)` |

##### `V8.Compile`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 8.4ms |     2 | 4.2ms | 8.3ms | `(unnamed)` |

##### `V8.DeoptimizeCode`

|      % |  Time | Count |   Mean |   Max | Thread      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 5.6ms |   559 | 10.1µs | 0.7ms | `(unnamed)` |

##### `Evacuator::EvacuatePage`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 5.0ms |    38 | 0.1ms | 0.9ms | `(unnamed)` |

##### `FullEvacuator::RawEvacuatePage`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 5.0ms |    38 | 0.1ms | 0.9ms | `(unnamed)` |

##### `LiveObjectVisitor::VisitMarkedObjectsNoFail`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 4.9ms |    35 | 0.1ms | 0.9ms | `(unnamed)` |

##### `V8.GCHandleGCRequest`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 4.0ms |     1 | 4.0ms | 4.0ms | `(unnamed)` |

##### `MajorGC`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 4.0ms |     1 | 4.0ms | 4.0ms | `(unnamed)` |

##### `V8.GCFinalizeMC`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 3.9ms |     1 | 3.9ms | 3.9ms | `(unnamed)` |

##### `V8.GC_MC_BACKGROUND_EVACUATE_COPY`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 3.4ms |     3 | 1.1ms | 1.3ms | `(unnamed)` |

##### `V8.GC_MC_BACKGROUND_SWEEPING`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 2.7ms |    10 | 0.3ms | 1.5ms | `(unnamed)` |

##### `V8.GC_MC_EVACUATE`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 2.7ms |     2 | 1.3ms | 2.7ms | `(unnamed)` |

##### `V8.GC_MC_EVACUATE_COPY`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 1.7ms |     1 | 1.7ms | 1.7ms | `(unnamed)` |

##### `MarkCompactCollector::EvacuatePagesInParallel`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 1.7ms |     1 | 1.7ms | 1.7ms | `(unnamed)` |

##### `V8.GC_MC_EVACUATE_COPY_PARALLEL`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 1.6ms |     1 | 1.6ms | 1.6ms | `(unnamed)` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 1.0ms |     1 | 1.0ms | 1.0ms | `(unnamed)` |

##### `V8.BytecodeBudgetInterruptWithStackCheck`

|      % |  Time | Count |  Mean |    Max | Thread      |
| -----: | ----: | ----: | ----: | -----: | ----------- |
| 100.0% | 0.8ms |   230 | 3.5µs | 47.0µs | `(unnamed)` |

##### `V8.GC_MC_INCREMENTAL_START`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.7ms |     1 | 0.7ms | 0.7ms | `(unnamed)` |

##### `V8.GC_SCAVENGER_SCAVENGE_ROOTS`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.6ms |     9 | 0.1ms | 0.2ms | `(unnamed)` |

##### `RememberedSetUpdatingItem::Process`

|      % |  Time | Count |   Mean |   Max | Thread      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 0.5ms |    37 | 14.6µs | 0.1ms | `(unnamed)` |

##### `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.5ms |     9 | 0.1ms | 0.2ms | `(unnamed)` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS_SLOTS_MAIN`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.5ms |     1 | 0.5ms | 0.5ms | `(unnamed)` |

##### `V8.GC_MC_CLEAR`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.5ms |     1 | 0.5ms | 0.5ms | `(unnamed)` |

##### `V8.GC_TIME_TO_SAFEPOINT`

|      % |  Time | Count |   Mean |   Max | Thread      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 0.5ms |    11 | 43.6µs | 0.1ms | `(unnamed)` |

##### `V8.GC_MC_MARK`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.5ms |     1 | 0.5ms | 0.5ms | `(unnamed)` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS_PARALLEL`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.5ms |     1 | 0.5ms | 0.5ms | `(unnamed)` |

##### `V8.GC_MC_CLEAR_JOIN_JOB`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.4ms |     1 | 0.4ms | 0.4ms | `(unnamed)` |

##### `V8.GC_MC_BACKGROUND_EVACUATE_UPDATE_POINTERS`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.1ms |     1 | 0.1ms | 0.1ms | `(unnamed)` |

##### `V8.GCDeoptMarkedAllocationSites`

|      % |  Time | Count |   Mean |    Max | Thread      |
| -----: | ----: | ----: | -----: | -----: | ----------- |
| 100.0% | 0.1ms |     3 | 24.7µs | 28.0µs | `(unnamed)` |

##### `ConcurrentMarking::RunMajor Finished`

|      % |   Time | Count |  Mean |    Max | Thread      |
| -----: | -----: | ----: | ----: | -----: | ----------- |
| 100.0% | 28.0µs |    13 | 2.2µs | 11.0µs | `(unnamed)` |

##### `Sweeper::ConcurrentMajorSweeper Finished`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 22.0µs |    15 | 1.5µs | 8.0µs | `(unnamed)` |

##### `ClearStringTableJob started`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 8.0µs |     8 | 1.0µs | 1.0µs | `(unnamed)` |

##### `Major concurrent marking rescheduled`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 6.0µs |     6 | 1.0µs | 1.0µs | `(unnamed)` |

##### `LiveObjectVisitor::VisitMarkedObjects`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 4.0µs |     2 | 2.0µs | 3.0µs | `(unnamed)` |

##### `Parallel scavenge started`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 2.0µs |     9 | 0.2µs | 1.0µs | `(unnamed)` |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `V8.Execute`

|    % |   Time | Count |   Mean |    Max | Parent       |
| ---: | -----: | ----: | -----: | -----: | ------------ |
| 2.5% | 16.9ms |     1 | 16.9ms | 16.9ms | `V8.Execute` |

##### `V8.MaglevBackground`

|      % |    Time | Count |  Mean |    Max | Parent          |
| -----: | ------: | ----: | ----: | -----: | --------------- |
| 100.0% | 403.0ms | 1,315 | 0.3ms | 10.9ms | `V8.MaglevTask` |

##### `V8.OptimizeBackground`

|      % |    Time | Count |  Mean |    Max | Parent            |
| -----: | ------: | ----: | ----: | -----: | ----------------- |
| 100.0% | 230.1ms |   123 | 1.9ms | 28.2ms | `V8.TurbofanTask` |

##### `V8.CompileCode`

|     % |   Time | Count |   Mean |    Max | Parent             |
| ----: | -----: | ----: | -----: | -----: | ------------------ |
| 52.4% | 95.5ms |     2 | 47.8ms | 95.4ms | `V8.CompileScript` |
| 47.6% | 86.7ms | 2,671 | 32.4µs |  9.8ms | `V8.Execute`       |

##### `V8.Maglev.GraphBuilding`

|      % |    Time | Count |  Mean |   Max | Parent                |
| -----: | ------: | ----: | ----: | ----: | --------------------- |
| 100.0% | 175.3ms | 1,315 | 0.1ms | 9.7ms | `V8.MaglevBackground` |

##### `V8.Maglev.CodeAssembly`

|      % |    Time | Count |  Mean |   Max | Parent                |
| -----: | ------: | ----: | ----: | ----: | --------------------- |
| 100.0% | 131.5ms | 1,315 | 0.1ms | 5.5ms | `V8.MaglevBackground` |

##### `V8.ScriptCompiler`

|     % |   Time | Count |   Mean |    Max | Parent       |
| ----: | -----: | ----: | -----: | -----: | ------------ |
| 99.8% | 97.0ms |     1 | 97.0ms | 97.0ms | `V8.Execute` |

##### `V8.CompileScript`

|      % |   Time | Count |   Mean |    Max | Parent              |
| -----: | -----: | ----: | -----: | -----: | ------------------- |
| 100.0% | 96.9ms |     2 | 48.5ms | 96.7ms | `V8.ScriptCompiler` |

##### `V8.ParseProgram`

|      % |   Time | Count |   Mean |    Max | Parent           |
| -----: | -----: | ----: | -----: | -----: | ---------------- |
| 100.0% | 87.1ms |     2 | 43.6ms | 87.1ms | `V8.CompileCode` |

##### `V8.PreParse`

|      % |   Time | Count |   Mean |    Max | Parent            |
| -----: | -----: | ----: | -----: | -----: | ----------------- |
| 100.0% | 66.5ms | 6,208 | 10.7µs | 20.7ms | `V8.ParseProgram` |

##### `V8.StackGuard`

|      % |   Time | Count |   Mean |   Max | Parent       |
| -----: | -----: | ----: | -----: | ----: | ------------ |
| 100.0% | 41.8ms | 1,417 | 29.5µs | 4.0ms | `V8.Execute` |

##### `V8.HandleInterrupts`

|     % |   Time | Count |   Mean |    Max | Parent                                     |
| ----: | -----: | ----: | -----: | -----: | ------------------------------------------ |
| 99.7% | 39.1ms | 1,417 | 27.6µs |  4.0ms | `V8.StackGuard`                            |
|  0.2% |  0.1ms |    12 |  8.1µs | 16.0µs | `V8.Execute`                               |
| <0.1% | 19.0µs |     2 |  9.5µs | 17.0µs | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### `V8.ParseFunction`

|      % |   Time | Count |   Mean |   Max | Parent           |
| -----: | -----: | ----: | -----: | ----: | ---------------- |
| 100.0% | 32.0ms | 2,671 | 12.0µs | 1.4ms | `V8.CompileCode` |

##### `V8.GC_BACKGROUND_SAFEPOINT`

|     % |   Time | Count |  Mean |   Max | Parent                    |
| ----: | -----: | ----: | ----: | ----: | ------------------------- |
| 53.0% | 16.8ms |     3 | 5.6ms | 8.1ms | `V8.Maglev.GraphBuilding` |
| 26.0% |  8.3ms |     4 | 2.1ms | 2.6ms | `V8.Maglev.CodeAssembly`  |

##### `MinorGC`

|      % |   Time | Count |  Mean |   Max | Parent       |
| -----: | -----: | ----: | ----: | ----: | ------------ |
| 100.0% | 30.3ms |     9 | 3.4ms | 6.8ms | `V8.Execute` |

##### `V8.Maglev.RegisterAllocation`

|      % |   Time | Count |   Mean |   Max | Parent                |
| -----: | -----: | ----: | -----: | ----: | --------------------- |
| 100.0% | 30.0ms | 1,315 | 22.8µs | 2.2ms | `V8.MaglevBackground` |

##### `V8.GCScavenger`

|      % |   Time | Count |  Mean |   Max | Parent    |
| -----: | -----: | ----: | ----: | ----: | --------- |
| 100.0% | 29.6ms |     9 | 3.3ms | 6.7ms | `MinorGC` |

##### `V8.GC_SCAVENGER_SCAVENGE`

|      % |   Time | Count |  Mean |   Max | Parent           |
| -----: | -----: | ----: | ----: | ----: | ---------------- |
| 100.0% | 28.8ms |     9 | 3.2ms | 6.7ms | `V8.GCScavenger` |

##### `V8.GC_BACKGROUND_UNPARK`

|     % |   Time | Count |  Mean |   Max | Parent                     |
| ----: | -----: | ----: | ----: | ----: | -------------------------- |
| 42.4% | 11.9ms |     2 | 6.0ms | 6.3ms | `V8.OptimizeBackground`    |
| 28.7% |  8.1ms |     2 | 4.0ms | 5.3ms | `V8.Maglev.CodeAssembly`   |
| 16.2% |  4.6ms |     1 | 4.6ms | 4.6ms | `V8.Maglev.NodeProcessing` |
| 12.6% |  3.5ms |     1 | 3.5ms | 3.5ms | `V8.MaglevBackground`      |

##### `V8.MaglevDestructBackground`

|      % |   Time | Count |   Mean |   Max | Parent          |
| -----: | -----: | ----: | -----: | ----: | --------------- |
| 100.0% | 27.7ms | 1,315 | 21.1µs | 5.2ms | `V8.MaglevTask` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`

|      % |   Time | Count |  Mean |   Max | Parent                     |
| -----: | -----: | ----: | ----: | ----: | -------------------------- |
| 100.0% | 27.5ms |     9 | 3.1ms | 6.5ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.CompileIgnition`

|     % |   Time | Count |   Mean |   Max | Parent           |
| ----: | -----: | ----: | -----: | ----: | ---------------- |
| 83.5% | 20.5ms | 2,672 |  7.7µs | 2.7ms | `V8.CompileCode` |
| 16.5% |  4.0ms |   197 | 20.5µs | 3.0ms | `V8.Compile`     |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`

|      % |   Time | Count |  Mean |   Max | Parent                                    |
| -----: | -----: | ----: | ----: | ----: | ----------------------------------------- |
| 100.0% | 23.7ms |    10 | 2.4ms | 6.1ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |

##### `FlushInstructionCache`

|     % |   Time | Count |  Mean |    Max | Parent                          |
| ----: | -----: | ----: | ----: | -----: | ------------------------------- |
| 48.0% | 10.1ms | 1,315 | 7.7µs |  2.4ms | `V8.Maglev.CodeAssembly`        |
|  1.0% |  0.2ms |   121 | 1.8µs | 28.0µs | `V8.OptimizeConcurrentFinalize` |
|  0.3% |  0.1ms |    24 | 2.9µs | 31.0µs | `V8.Execute`                    |

##### `V8.FinalizeMaglevConcurrentCompilation`

|      % |   Time | Count |   Mean |   Max | Parent                |
| -----: | -----: | ----: | -----: | ----: | --------------------- |
| 100.0% | 20.9ms | 1,173 | 17.8µs | 2.0ms | `V8.HandleInterrupts` |

##### `V8.Maglev.NodeProcessing`

|      % |   Time | Count |   Mean |   Max | Parent                |
| -----: | -----: | ----: | -----: | ----: | --------------------- |
| 100.0% | 19.3ms | 1,315 | 14.7µs | 4.6ms | `V8.MaglevBackground` |

##### `V8.CompileIgnitionFinalization`

|     % |   Time | Count |   Mean |   Max | Parent               |
| ----: | -----: | ----: | -----: | ----: | -------------------- |
| 84.1% | 16.1ms | 2,672 |  6.0µs | 9.7ms | `V8.CompileCode`     |
| 15.9% |  3.1ms |   193 | 15.8µs | 2.7ms | `V8.Compile`         |
|  0.0% |    0ms |     4 |    0ms |   0ms | `V8.CompileIgnition` |

##### `V8.MaglevConcurrentFinalize`

|      % |   Time | Count |   Mean |   Max | Parent                                   |
| -----: | -----: | ----: | -----: | ----: | ---------------------------------------- |
| 100.0% | 18.2ms | 1,315 | 13.8µs | 2.0ms | `V8.FinalizeMaglevConcurrentCompilation` |

##### `V8.BytecodeBudgetInterrupt`

|      % |   Time | Count |  Mean |   Max | Parent                       |
| -----: | -----: | ----: | ----: | ----: | ---------------------------- |
| 100.0% | 14.0ms | 3,694 | 3.8µs | 2.7ms | `V8.Execute`                 |
|   0.0% |    0ms |     3 |   0ms |   0ms | `V8.BytecodeBudgetInterrupt` |

##### `V8.Maglev.PhiUntagging`

|      % |   Time | Count |  Mean |   Max | Parent                |
| -----: | -----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 10.3ms | 1,315 | 7.9µs | 0.4ms | `V8.MaglevBackground` |

##### `V8.Maglev.DeadCodeMarking`

|      % |  Time | Count |  Mean |   Max | Parent                |
| -----: | ----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 9.3ms | 1,315 | 7.1µs | 2.3ms | `V8.MaglevBackground` |

##### `V8.Compile`

|      % |  Time | Count |  Mean |   Max | Parent           |
| -----: | ----: | ----: | ----: | ----: | ---------------- |
| 100.0% | 8.4ms |     2 | 4.2ms | 8.3ms | `V8.CompileCode` |

##### `V8.DeoptimizeCode`

|      % |  Time | Count |   Mean |   Max | Parent       |
| -----: | ----: | ----: | -----: | ----: | ------------ |
| 100.0% | 5.6ms |   559 | 10.1µs | 0.7ms | `V8.Execute` |

##### `Evacuator::EvacuatePage`

|     % |  Time | Count |  Mean |   Max | Parent                              |
| ----: | ----: | ----: | ----: | ----: | ----------------------------------- |
| 67.6% | 3.4ms |    14 | 0.2ms | 0.9ms | `V8.GC_MC_BACKGROUND_EVACUATE_COPY` |
| 32.4% | 1.6ms |    24 | 0.1ms | 0.4ms | `V8.GC_MC_EVACUATE_COPY_PARALLEL`   |

##### `FullEvacuator::RawEvacuatePage`

|      % |  Time | Count |  Mean |   Max | Parent                    |
| -----: | ----: | ----: | ----: | ----: | ------------------------- |
| 100.0% | 5.0ms |    38 | 0.1ms | 0.9ms | `Evacuator::EvacuatePage` |

##### `LiveObjectVisitor::VisitMarkedObjectsNoFail`

|      % |  Time | Count |  Mean |   Max | Parent                           |
| -----: | ----: | ----: | ----: | ----: | -------------------------------- |
| 100.0% | 4.9ms |    35 | 0.1ms | 0.9ms | `FullEvacuator::RawEvacuatePage` |

##### `V8.GCHandleGCRequest`

|      % |  Time | Count |  Mean |   Max | Parent                |
| -----: | ----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 4.0ms |     1 | 4.0ms | 4.0ms | `V8.HandleInterrupts` |

##### `MajorGC`

|      % |  Time | Count |  Mean |   Max | Parent                 |
| -----: | ----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 4.0ms |     1 | 4.0ms | 4.0ms | `V8.GCHandleGCRequest` |

##### `V8.GCFinalizeMC`

|      % |  Time | Count |  Mean |   Max | Parent    |
| -----: | ----: | ----: | ----: | ----: | --------- |
| 100.0% | 3.9ms |     1 | 3.9ms | 3.9ms | `MajorGC` |

##### `V8.GC_MC_BACKGROUND_SWEEPING`

|    % |   Time | Count |  Mean |   Max | Parent                                        |
| ---: | -----: | ----: | ----: | ----: | --------------------------------------------- |
| 1.1% | 29.0µs |     7 | 4.1µs | 5.0µs | `LiveObjectVisitor::VisitMarkedObjectsNoFail` |

##### `V8.GC_MC_EVACUATE`

|      % |  Time | Count |  Mean |   Max | Parent            |
| -----: | ----: | ----: | ----: | ----: | ----------------- |
| 100.0% | 2.7ms |     2 | 1.3ms | 2.7ms | `V8.GCFinalizeMC` |

##### `V8.GC_MC_EVACUATE_COPY`

|      % |  Time | Count |  Mean |   Max | Parent              |
| -----: | ----: | ----: | ----: | ----: | ------------------- |
| 100.0% | 1.7ms |     1 | 1.7ms | 1.7ms | `V8.GC_MC_EVACUATE` |

##### `MarkCompactCollector::EvacuatePagesInParallel`

|      % |  Time | Count |  Mean |   Max | Parent                   |
| -----: | ----: | ----: | ----: | ----: | ------------------------ |
| 100.0% | 1.7ms |     1 | 1.7ms | 1.7ms | `V8.GC_MC_EVACUATE_COPY` |

##### `V8.GC_MC_EVACUATE_COPY_PARALLEL`

|      % |  Time | Count |  Mean |   Max | Parent                                          |
| -----: | ----: | ----: | ----: | ----: | ----------------------------------------------- |
| 100.0% | 1.6ms |     1 | 1.6ms | 1.6ms | `MarkCompactCollector::EvacuatePagesInParallel` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS`

|      % |  Time | Count |  Mean |   Max | Parent              |
| -----: | ----: | ----: | ----: | ----: | ------------------- |
| 100.0% | 1.0ms |     1 | 1.0ms | 1.0ms | `V8.GC_MC_EVACUATE` |

##### `V8.BytecodeBudgetInterruptWithStackCheck`

|      % |  Time | Count |  Mean |    Max | Parent       |
| -----: | ----: | ----: | ----: | -----: | ------------ |
| 100.0% | 0.8ms |   230 | 3.5µs | 47.0µs | `V8.Execute` |

##### `V8.GC_MC_INCREMENTAL_START`

|      % |  Time | Count |  Mean |   Max | Parent                |
| -----: | ----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 0.7ms |     1 | 0.7ms | 0.7ms | `V8.HandleInterrupts` |

##### `V8.GC_SCAVENGER_SCAVENGE_ROOTS`

|      % |  Time | Count |  Mean |   Max | Parent                                    |
| -----: | ----: | ----: | ----: | ----: | ----------------------------------------- |
| 100.0% | 0.6ms |     9 | 0.1ms | 0.2ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |

##### `RememberedSetUpdatingItem::Process`

|     % |  Time | Count |   Mean |    Max | Parent                                         |
| ----: | ----: | ----: | -----: | -----: | ---------------------------------------------- |
| 83.4% | 0.5ms |    31 | 14.5µs |  0.1ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_PARALLEL`   |
| 16.6% | 0.1ms |     6 | 15.0µs | 44.0µs | `V8.GC_MC_BACKGROUND_EVACUATE_UPDATE_POINTERS` |

##### `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`

|      % |  Time | Count |  Mean |   Max | Parent                     |
| -----: | ----: | ----: | ----: | ----: | -------------------------- |
| 100.0% | 0.5ms |     9 | 0.1ms | 0.2ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS_SLOTS_MAIN`

|      % |  Time | Count |  Mean |   Max | Parent                              |
| -----: | ----: | ----: | ----: | ----: | ----------------------------------- |
| 100.0% | 0.5ms |     1 | 0.5ms | 0.5ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS` |

##### `V8.GC_MC_CLEAR`

|      % |  Time | Count |  Mean |   Max | Parent            |
| -----: | ----: | ----: | ----: | ----: | ----------------- |
| 100.0% | 0.5ms |     1 | 0.5ms | 0.5ms | `V8.GCFinalizeMC` |

##### `V8.GC_TIME_TO_SAFEPOINT`

|     % |   Time | Count |   Mean |    Max | Parent                |
| ----: | -----: | ----: | -----: | -----: | --------------------- |
| 92.3% |  0.4ms |     9 | 49.2µs |  0.1ms | `V8.GCScavenger`      |
|  5.4% | 26.0µs |     1 | 26.0µs | 26.0µs | `V8.HandleInterrupts` |
|  2.3% | 11.0µs |     1 | 11.0µs | 11.0µs | `V8.GCFinalizeMC`     |

##### `V8.GC_MC_MARK`

|      % |  Time | Count |  Mean |   Max | Parent            |
| -----: | ----: | ----: | ----: | ----: | ----------------- |
| 100.0% | 0.5ms |     1 | 0.5ms | 0.5ms | `V8.GCFinalizeMC` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS_PARALLEL`

|      % |  Time | Count |  Mean |   Max | Parent                                         |
| -----: | ----: | ----: | ----: | ----: | ---------------------------------------------- |
| 100.0% | 0.5ms |     1 | 0.5ms | 0.5ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_SLOTS_MAIN` |

##### `V8.GC_MC_CLEAR_JOIN_JOB`

|      % |  Time | Count |  Mean |   Max | Parent           |
| -----: | ----: | ----: | ----: | ----: | ---------------- |
| 100.0% | 0.4ms |     1 | 0.4ms | 0.4ms | `V8.GC_MC_CLEAR` |

##### `V8.GCDeoptMarkedAllocationSites`

|      % |  Time | Count |   Mean |    Max | Parent                |
| -----: | ----: | ----: | -----: | -----: | --------------------- |
| 100.0% | 0.1ms |     3 | 24.7µs | 28.0µs | `V8.HandleInterrupts` |

##### `ConcurrentMarking::RunMajor Finished`

|      % |   Time | Count |  Mean |    Max | Parent                        |
| -----: | -----: | ----: | ----: | -----: | ----------------------------- |
| 100.0% | 28.0µs |    13 | 2.2µs | 11.0µs | `V8.GC_MC_BACKGROUND_MARKING` |

##### `Sweeper::ConcurrentMajorSweeper Finished`

|      % |   Time | Count |  Mean |   Max | Parent                                     |
| -----: | -----: | ----: | ----: | ----: | ------------------------------------------ |
| 100.0% | 22.0µs |    14 | 1.6µs | 8.0µs | `V8.GC_MC_BACKGROUND_SWEEPING`             |
|   0.0% |    0ms |     1 |   0ms |   0ms | `Sweeper::ConcurrentMajorSweeper Finished` |

##### `ClearStringTableJob started`

|      % |  Time | Count |  Mean |   Max | Parent           |
| -----: | ----: | ----: | ----: | ----: | ---------------- |
| 100.0% | 8.0µs |     8 | 1.0µs | 1.0µs | `V8.GC_MC_CLEAR` |

##### `Major concurrent marking rescheduled`

|     % |  Time | Count |  Mean |   Max | Parent                                         |
| ----: | ----: | ----: | ----: | ----: | ---------------------------------------------- |
| 66.7% | 4.0µs |     4 | 1.0µs | 1.0µs | `V8.GC_MC_INCREMENTAL`                         |
| 16.7% | 1.0µs |     1 | 1.0µs | 1.0µs | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`          |
| 16.7% | 1.0µs |     1 | 1.0µs | 1.0µs | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING` |

##### `LiveObjectVisitor::VisitMarkedObjects`

|      % |  Time | Count |  Mean |   Max | Parent                           |
| -----: | ----: | ----: | ----: | ----: | -------------------------------- |
| 100.0% | 4.0µs |     2 | 2.0µs | 3.0µs | `FullEvacuator::RawEvacuatePage` |

##### `Parallel scavenge started`

|      % |  Time | Count |  Mean |   Max | Parent                                    |
| -----: | ----: | ----: | ----: | ----: | ----------------------------------------- |
| 100.0% | 2.0µs |     9 | 0.2µs | 1.0µs | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |

#### Children

Child spans with the largest contribution to each span's total time.

##### `V8.Execute`

|     % |   Time | Count |   Mean |    Max | Child               |
| ----: | -----: | ----: | -----: | -----: | ------------------- |
| 14.4% | 97.0ms |     1 | 97.0ms | 97.0ms | `V8.ScriptCompiler` |
| 12.8% | 86.7ms | 2,671 | 32.4µs |  9.8ms | `V8.CompileCode`    |
|  6.2% | 41.8ms | 1,417 | 29.5µs |  4.0ms | `V8.StackGuard`     |
|  4.5% | 30.3ms |     9 |  3.4ms |  6.8ms | `MinorGC`           |
|  2.5% | 16.9ms |     1 | 16.9ms | 16.9ms | `V8.Execute`        |

##### `V8.MaglevTask`

|     % |    Time | Count |   Mean |    Max | Child                         |
| ----: | ------: | ----: | -----: | -----: | ----------------------------- |
| 89.1% | 403.0ms | 1,315 |  0.3ms | 10.9ms | `V8.MaglevBackground`         |
|  6.1% |  27.7ms | 1,315 | 21.1µs |  5.2ms | `V8.MaglevDestructBackground` |

##### `V8.MaglevBackground`

|     % |    Time | Count |   Mean |   Max | Child                          |
| ----: | ------: | ----: | -----: | ----: | ------------------------------ |
| 43.5% | 175.3ms | 1,315 |  0.1ms | 9.7ms | `V8.Maglev.GraphBuilding`      |
| 32.6% | 131.5ms | 1,315 |  0.1ms | 5.5ms | `V8.Maglev.CodeAssembly`       |
|  7.4% |  30.0ms | 1,315 | 22.8µs | 2.2ms | `V8.Maglev.RegisterAllocation` |
|  4.8% |  19.3ms | 1,315 | 14.7µs | 4.6ms | `V8.Maglev.NodeProcessing`     |
|  2.6% |  10.3ms | 1,315 |  7.9µs | 0.4ms | `V8.Maglev.PhiUntagging`       |

##### `V8.TurbofanTask`

|     % |    Time | Count |  Mean |    Max | Child                   |
| ----: | ------: | ----: | ----: | -----: | ----------------------- |
| 88.8% | 230.1ms |   123 | 1.9ms | 28.2ms | `V8.OptimizeBackground` |

##### `V8.OptimizeBackground`

|    % |   Time | Count |  Mean |   Max | Child                     |
| ---: | -----: | ----: | ----: | ----: | ------------------------- |
| 5.2% | 11.9ms |     2 | 6.0ms | 6.3ms | `V8.GC_BACKGROUND_UNPARK` |

##### `V8.CompileCode`

|     % |   Time | Count |   Mean |    Max | Child                            |
| ----: | -----: | ----: | -----: | -----: | -------------------------------- |
| 47.8% | 87.1ms |     2 | 43.6ms | 87.1ms | `V8.ParseProgram`                |
| 17.6% | 32.0ms | 2,671 | 12.0µs |  1.4ms | `V8.ParseFunction`               |
| 11.3% | 20.5ms | 2,672 |  7.7µs |  2.7ms | `V8.CompileIgnition`             |
|  8.8% | 16.1ms | 2,672 |  6.0µs |  9.7ms | `V8.CompileIgnitionFinalization` |
|  4.6% |  8.4ms |     2 |  4.2ms |  8.3ms | `V8.Compile`                     |

##### `V8.Maglev.GraphBuilding`

|    % |   Time | Count |  Mean |   Max | Child                        |
| ---: | -----: | ----: | ----: | ----: | ---------------------------- |
| 9.6% | 16.8ms |     3 | 5.6ms | 8.1ms | `V8.GC_BACKGROUND_SAFEPOINT` |

##### `V8.Maglev.CodeAssembly`

|    % |   Time | Count |  Mean |   Max | Child                        |
| ---: | -----: | ----: | ----: | ----: | ---------------------------- |
| 7.7% | 10.1ms | 1,315 | 7.7µs | 2.4ms | `FlushInstructionCache`      |
| 6.3% |  8.3ms |     4 | 2.1ms | 2.6ms | `V8.GC_BACKGROUND_SAFEPOINT` |
| 6.1% |  8.1ms |     2 | 4.0ms | 5.3ms | `V8.GC_BACKGROUND_UNPARK`    |

##### `V8.ScriptCompiler`

|     % |   Time | Count |   Mean |    Max | Child              |
| ----: | -----: | ----: | -----: | -----: | ------------------ |
| 99.8% | 96.9ms |     2 | 48.5ms | 96.7ms | `V8.CompileScript` |

##### `V8.CompileScript`

|     % |   Time | Count |   Mean |    Max | Child            |
| ----: | -----: | ----: | -----: | -----: | ---------------- |
| 98.6% | 95.5ms |     2 | 47.8ms | 95.4ms | `V8.CompileCode` |

##### `V8.ParseProgram`

|     % |   Time | Count |   Mean |    Max | Child         |
| ----: | -----: | ----: | -----: | -----: | ------------- |
| 76.3% | 66.5ms | 6,208 | 10.7µs | 20.7ms | `V8.PreParse` |

##### `V8.StackGuard`

|     % |   Time | Count |   Mean |   Max | Child                 |
| ----: | -----: | ----: | -----: | ----: | --------------------- |
| 93.6% | 39.1ms | 1,417 | 27.6µs | 4.0ms | `V8.HandleInterrupts` |

##### `V8.HandleInterrupts`

|     % |   Time | Count |   Mean |   Max | Child                                      |
| ----: | -----: | ----: | -----: | ----: | ------------------------------------------ |
| 53.3% | 20.9ms | 1,173 | 17.8µs | 2.0ms | `V8.FinalizeMaglevConcurrentCompilation`   |
| 12.1% |  4.7ms |   114 | 41.5µs | 0.6ms | `V8.InstallOptimizedFunctions`             |
| 10.3% |  4.0ms |     1 |  4.0ms | 4.0ms | `V8.GCHandleGCRequest`                     |
|  2.1% |  0.8ms |   172 |  4.7µs | 0.1ms | `V8.FinalizeBaselineConcurrentCompilation` |
|  1.7% |  0.7ms |     1 |  0.7ms | 0.7ms | `V8.GC_MC_INCREMENTAL_START`               |

##### `V8.GC_MC_BACKGROUND_MARKING`

|    % |   Time | Count |  Mean |    Max | Child                                  |
| ---: | -----: | ----: | ----: | -----: | -------------------------------------- |
| 0.1% | 28.0µs |    13 | 2.2µs | 11.0µs | `ConcurrentMarking::RunMajor Finished` |

##### `MinorGC`

|     % |   Time | Count |  Mean |   Max | Child                        |
| ----: | -----: | ----: | ----: | ----: | ---------------------------- |
| 97.6% | 29.6ms |     9 | 3.3ms | 6.7ms | `V8.GCScavenger`             |
|  0.1% | 18.0µs |     9 | 2.0µs | 3.0µs | `V8.GC_HEAP_PROLOGUE`        |
| <0.1% | 12.0µs |     9 | 1.3µs | 2.0µs | `V8.GC_HEAP_EPILOGUE`        |
| <0.1% |  6.0µs |     9 | 0.7µs | 1.0µs | `V8.GC_HEAP_DUMP_STATISTICS` |

##### `V8.GCScavenger`

|     % |   Time | Count |   Mean |   Max | Child                           |
| ----: | -----: | ----: | -----: | ----: | ------------------------------- |
| 97.3% | 28.8ms |     9 |  3.2ms | 6.7ms | `V8.GC_SCAVENGER_SCAVENGE`      |
|  1.5% |  0.4ms |     9 | 49.2µs | 0.1ms | `V8.GC_TIME_TO_SAFEPOINT`       |
|  0.1% | 29.0µs |     9 |  3.2µs | 5.0µs | `V8.GC_HEAP_EPILOGUE_SAFEPOINT` |
| <0.1% |  4.0µs |     9 |  0.4µs | 1.0µs | `V8.GC_HEAP_PROLOGUE_SAFEPOINT` |

##### `V8.GC_SCAVENGER_SCAVENGE`

|     % |   Time | Count |   Mean |    Max | Child                                                    |
| ----: | -----: | ----: | -----: | -----: | -------------------------------------------------------- |
| 95.7% | 27.5ms |     9 |  3.1ms |  6.5ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`                |
|  1.8% |  0.5ms |     9 |  0.1ms |  0.2ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`                      |
|  0.3% |  0.1ms |     9 | 10.4µs | 23.0µs | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`                    |
|  0.3% |  0.1ms |     9 | 10.1µs | 16.0µs | `V8.GC_SCAVENGER_SCAVENGE_COLLECT_OLD_TO_NEW_PAGES`      |
|  0.2% | 44.0µs |     9 |  4.9µs | 14.0µs | `V8.GC_SCAVENGER_SCAVENGE_RESTORE_AND_QUARANTINE_PINNED` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`

|     % |   Time | Count |  Mean |   Max | Child                               |
| ----: | -----: | ----: | ----: | ----: | ----------------------------------- |
| 86.1% | 23.7ms |    10 | 2.4ms | 6.1ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL` |
|  2.3% |  0.6ms |     9 | 0.1ms | 0.2ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`    |
| <0.1% |  2.0µs |     9 | 0.2µs | 1.0µs | `Parallel scavenge started`         |

##### `V8.CompileIgnition`

|    % | Time | Count | Mean | Max | Child                            |
| ---: | ---: | ----: | ---: | --: | -------------------------------- |
| 0.0% |  0ms |     4 |  0ms | 0ms | `V8.CompileIgnitionFinalization` |

##### `V8.FinalizeMaglevConcurrentCompilation`

|     % |   Time | Count |   Mean |   Max | Child                         |
| ----: | -----: | ----: | -----: | ----: | ----------------------------- |
| 86.9% | 18.2ms | 1,315 | 13.8µs | 2.0ms | `V8.MaglevConcurrentFinalize` |

##### `V8.Maglev.NodeProcessing`

|     % |  Time | Count |  Mean |   Max | Child                     |
| ----: | ----: | ----: | ----: | ----: | ------------------------- |
| 23.5% | 4.6ms |     1 | 4.6ms | 4.6ms | `V8.GC_BACKGROUND_UNPARK` |

##### `V8.MaglevConcurrentFinalize`

|     % |  Time | Count |  Mean |   Max | Child                              |
| ----: | ----: | ----: | ----: | ----: | ---------------------------------- |
| 26.3% | 4.8ms | 1,311 | 3.6µs | 0.1ms | `V8.Maglev.CommittingDependencies` |
| 20.2% | 3.7ms | 1,212 | 3.0µs | 2.0ms | `V8.Maglev.CodeGeneration`         |

##### `V8.BytecodeBudgetInterrupt`

|    % |  Time | Count |  Mean |   Max | Child                              |
| ---: | ----: | ----: | ----: | ----: | ---------------------------------- |
| 7.4% | 1.0ms | 1,403 | 0.7µs | 0.1ms | `V8.MarkCandidatesForOptimization` |
| 0.0% |   0ms |     3 |   0ms |   0ms | `V8.BytecodeBudgetInterrupt`       |

##### `V8.Compile`

|     % |  Time | Count |   Mean |   Max | Child                            |
| ----: | ----: | ----: | -----: | ----: | -------------------------------- |
| 48.2% | 4.0ms |   197 | 20.5µs | 3.0ms | `V8.CompileIgnition`             |
| 36.4% | 3.1ms |   193 | 15.8µs | 2.7ms | `V8.CompileIgnitionFinalization` |

##### `Evacuator::EvacuatePage`

|     % |  Time | Count |  Mean |   Max | Child                            |
| ----: | ----: | ----: | ----: | ----: | -------------------------------- |
| 99.0% | 5.0ms |    38 | 0.1ms | 0.9ms | `FullEvacuator::RawEvacuatePage` |

##### `FullEvacuator::RawEvacuatePage`

|     % |  Time | Count |  Mean |   Max | Child                                         |
| ----: | ----: | ----: | ----: | ----: | --------------------------------------------- |
| 98.9% | 4.9ms |    35 | 0.1ms | 0.9ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail` |
|  0.1% | 4.0µs |     2 | 2.0µs | 3.0µs | `LiveObjectVisitor::VisitMarkedObjects`       |

##### `LiveObjectVisitor::VisitMarkedObjectsNoFail`

|    % |   Time | Count |  Mean |    Max | Child                          |
| ---: | -----: | ----: | ----: | -----: | ------------------------------ |
| 0.8% | 37.0µs |     4 | 9.3µs | 26.0µs | `V8.GC_MC_SWEEP`               |
| 0.6% | 29.0µs |     7 | 4.1µs |  5.0µs | `V8.GC_MC_BACKGROUND_SWEEPING` |

##### `V8.GCHandleGCRequest`

|     % |  Time | Count |  Mean |   Max | Child                          |
| ----: | ----: | ----: | ----: | ----: | ------------------------------ |
| 99.8% | 4.0ms |     1 | 4.0ms | 4.0ms | `MajorGC`                      |
| <0.1% | 2.0µs |     1 | 2.0µs | 2.0µs | `V8.GC_HEAP_EXTERNAL_EPILOGUE` |

##### `MajorGC`

|     % |  Time | Count |  Mean |   Max | Child                        |
| ----: | ----: | ----: | ----: | ----: | ---------------------------- |
| 96.9% | 3.9ms |     1 | 3.9ms | 3.9ms | `V8.GCFinalizeMC`            |
| <0.1% | 2.0µs |     1 | 2.0µs | 2.0µs | `V8.GC_HEAP_EPILOGUE`        |
| <0.1% | 1.0µs |     1 | 1.0µs | 1.0µs | `V8.GC_HEAP_DUMP_STATISTICS` |
|  0.0% |   0ms |     1 |   0ms |   0ms | `V8.GC_HEAP_PROLOGUE`        |

##### `V8.GCFinalizeMC`

|     % |  Time | Count |   Mean |   Max | Child               |
| ----: | ----: | ----: | -----: | ----: | ------------------- |
| 69.1% | 2.7ms |     2 |  1.3ms | 2.7ms | `V8.GC_MC_EVACUATE` |
| 12.4% | 0.5ms |     1 |  0.5ms | 0.5ms | `V8.GC_MC_CLEAR`    |
| 12.3% | 0.5ms |     1 |  0.5ms | 0.5ms | `V8.GC_MC_MARK`     |
|  1.7% | 0.1ms |     2 | 34.0µs | 0.1ms | `V8.GC_MC_SWEEP`    |
|  1.6% | 0.1ms |     1 |  0.1ms | 0.1ms | `V8.GC_MC_FINISH`   |

##### `V8.GC_MC_BACKGROUND_EVACUATE_COPY`

|     % |  Time | Count |  Mean |   Max | Child                     |
| ----: | ----: | ----: | ----: | ----: | ------------------------- |
| 99.7% | 3.4ms |    14 | 0.2ms | 0.9ms | `Evacuator::EvacuatePage` |

##### `V8.GC_MC_BACKGROUND_SWEEPING`

|    % |   Time | Count |  Mean |   Max | Child                                      |
| ---: | -----: | ----: | ----: | ----: | ------------------------------------------ |
| 0.8% | 22.0µs |    14 | 1.6µs | 8.0µs | `Sweeper::ConcurrentMajorSweeper Finished` |

##### `V8.GC_MC_EVACUATE`

|     % |   Time | Count |   Mean |    Max | Child                               |
| ----: | -----: | ----: | -----: | -----: | ----------------------------------- |
| 61.9% |  1.7ms |     1 |  1.7ms |  1.7ms | `V8.GC_MC_EVACUATE_COPY`            |
| 36.7% |  1.0ms |     1 |  1.0ms |  1.0ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS` |
|  0.7% | 18.0µs |     1 | 18.0µs | 18.0µs | `V8.GC_MC_EVACUATE_PROLOGUE`        |
|  0.4% | 11.0µs |     1 | 11.0µs | 11.0µs | `V8.GC_MC_EVACUATE_EPILOGUE`        |
|  0.1% |  3.0µs |     1 |  3.0µs |  3.0µs | `V8.GC_MC_EVACUATE_CLEAN_UP`        |

##### `V8.GC_MC_EVACUATE_COPY`

|     % |  Time | Count |  Mean |   Max | Child                                           |
| ----: | ----: | ----: | ----: | ----: | ----------------------------------------------- |
| 99.7% | 1.7ms |     1 | 1.7ms | 1.7ms | `MarkCompactCollector::EvacuatePagesInParallel` |

##### `MarkCompactCollector::EvacuatePagesInParallel`

|     % |  Time | Count |  Mean |   Max | Child                             |
| ----: | ----: | ----: | ----: | ----: | --------------------------------- |
| 98.1% | 1.6ms |     1 | 1.6ms | 1.6ms | `V8.GC_MC_EVACUATE_COPY_PARALLEL` |
|  0.0% |   0ms |     1 |   0ms |   0ms | `PageEvacuationJob started`       |

##### `V8.GC_MC_EVACUATE_COPY_PARALLEL`

|     % |  Time | Count |  Mean |   Max | Child                     |
| ----: | ----: | ----: | ----: | ----: | ------------------------- |
| 99.3% | 1.6ms |    24 | 0.1ms | 0.4ms | `Evacuator::EvacuatePage` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS`

|     % |  Time | Count |  Mean |   Max | Child                                              |
| ----: | ----: | ----: | ----: | ----: | -------------------------------------------------- |
| 49.3% | 0.5ms |     1 | 0.5ms | 0.5ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_SLOTS_MAIN`     |
| 25.1% | 0.2ms |     1 | 0.2ms | 0.2ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_POINTER_TABLES` |
| 24.8% | 0.2ms |     1 | 0.2ms | 0.2ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_TO_NEW_ROOTS`   |
|  0.2% | 2.0µs |     1 | 2.0µs | 2.0µs | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_WEAK`           |
|  0.1% | 1.0µs |     1 | 1.0µs | 1.0µs | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_CLIENT_HEAPS`   |

##### `V8.BytecodeBudgetInterruptWithStackCheck`

|     % |   Time | Count |  Mean |    Max | Child                              |
| ----: | -----: | ----: | ----: | -----: | ---------------------------------- |
| 16.1% |  0.1ms |   167 | 0.8µs | 17.0µs | `V8.MarkCandidatesForOptimization` |
|  2.4% | 19.0µs |     2 | 9.5µs | 17.0µs | `V8.HandleInterrupts`              |

##### `V8.GC_MC_INCREMENTAL_START`

|     % |   Time | Count |   Mean |    Max | Child                                    |
| ----: | -----: | ----: | -----: | -----: | ---------------------------------------- |
| 22.2% |  0.2ms |     1 |  0.2ms |  0.2ms | `V8.GC_MC_MARK_ROOTS`                    |
|  3.3% | 22.0µs |     2 | 11.0µs | 16.0µs | `V8.GC_MC_MARK_EMBEDDER_PROLOGUE`        |
|  0.1% |  1.0µs |     1 |  1.0µs |  1.0µs | `Major concurrent marking started`       |
|  0.1% |  1.0µs |     1 |  1.0µs |  1.0µs | `V8.GC_MC_INCREMENTAL_EXTERNAL_EPILOGUE` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS_SLOTS_MAIN`

|     % |  Time | Count |  Mean |   Max | Child                                        |
| ----: | ----: | ----: | ----: | ----: | -------------------------------------------- |
| 94.7% | 0.5ms |     1 | 0.5ms | 0.5ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_PARALLEL` |
|  0.2% | 1.0µs |     1 | 1.0µs | 1.0µs | `PointersUpdatingJob started`                |

##### `V8.GC_MC_CLEAR`

|     % |  Time | Count |  Mean |   Max | Child                                    |
| ----: | ----: | ----: | ----: | ----: | ---------------------------------------- |
| 90.7% | 0.4ms |     1 | 0.4ms | 0.4ms | `V8.GC_MC_CLEAR_JOIN_JOB`                |
|  1.7% | 8.0µs |     8 | 1.0µs | 1.0µs | `ClearStringTableJob started`            |
|  0.2% | 1.0µs |     1 | 1.0µs | 1.0µs | `V8.GC_MC_CLEAR_STRING_FORWARDING_TABLE` |
|  0.2% | 1.0µs |     1 | 1.0µs | 1.0µs | `ClearTrivialWeakRefJob started`         |
|  0.2% | 1.0µs |     1 | 1.0µs | 1.0µs | `ClearTrustedWeakRefJob started`         |

##### `V8.GC_MC_MARK`

|     % |   Time | Count |   Mean |    Max | Child                                 |
| ----: | -----: | ----: | -----: | -----: | ------------------------------------- |
| 70.3% |  0.3ms |     1 |  0.3ms |  0.3ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL` |
| 16.3% |  0.1ms |     2 | 39.0µs |  0.1ms | `V8.GC_MC_MARK_ROOTS`                 |
|  2.1% | 10.0µs |     1 | 10.0µs | 10.0µs | `V8.GC_MC_MARK_RETAIN_MAPS`           |
|  0.6% |  3.0µs |     1 |  3.0µs |  3.0µs | `V8.GC_MC_MARK_FINISH_INCREMENTAL`    |
|  0.6% |  3.0µs |     1 |  3.0µs |  3.0µs | `V8.GC_MC_MARK_FULL_CLOSURE_SERIAL`   |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS_PARALLEL`

|     % |  Time | Count |   Mean |   Max | Child                                |
| ----: | ----: | ----: | -----: | ----: | ------------------------------------ |
| 98.0% | 0.5ms |    31 | 14.5µs | 0.1ms | `RememberedSetUpdatingItem::Process` |

##### `V8.GC_MC_CLEAR_JOIN_JOB`

|     % |   Time | Count |   Mean |    Max | Child                                         |
| ----: | -----: | ----: | -----: | -----: | --------------------------------------------- |
| 50.8% |  0.2ms |     4 |  0.1ms |  0.1ms | `V8.GC_MC_CLEAR_STRING_TABLE`                 |
| 10.1% | 44.0µs |     1 | 44.0µs | 44.0µs | `V8.GC_MC_CLEAR_SWEEP_JS_DISPATCH_TABLE`      |
|  7.3% | 32.0µs |     1 | 32.0µs | 32.0µs | `V8.GC_MC_CLEAR_MAPS`                         |
|  2.3% | 10.0µs |     1 | 10.0µs | 10.0µs | `V8.GC_MC_CLEAR_SWEEP_EXTERNAL_POINTER_TABLE` |
|  0.2% |  1.0µs |     1 |  1.0µs |  1.0µs | `V8.GC_MC_CLEAR_WEAK_COLLECTIONS`             |

##### `V8.GC_MC_BACKGROUND_EVACUATE_UPDATE_POINTERS`

|     % |  Time | Count |   Mean |    Max | Child                                |
| ----: | ----: | ----: | -----: | -----: | ------------------------------------ |
| 93.8% | 0.1ms |     6 | 15.0µs | 44.0µs | `RememberedSetUpdatingItem::Process` |

##### `Sweeper::ConcurrentMajorSweeper Finished`

|    % | Time | Count | Mean | Max | Child                                      |
| ---: | ---: | ----: | ---: | --: | ------------------------------------------ |
| 0.0% |  0ms |     1 |  0ms | 0ms | `Sweeper::ConcurrentMajorSweeper Finished` |

#### Longest instances

Instances of each span with the most time.

##### `V8.Execute`

|      % |    Time | CPU time |   Start | Thread      |
| -----: | ------: | -------: | ------: | ----------- |
| 100.0% | 675.1ms |  631.3ms |   1.3ms | `(unnamed)` |
|   2.5% |  16.9ms |   16.8ms | 101.0ms | `(unnamed)` |

##### `V8.MaglevTask`

|     % |   Time | CPU time |   Start | Thread      |
| ----: | -----: | -------: | ------: | ----------- |
| 12.9% | 58.5ms |   32.7ms | 252.8ms | `(unnamed)` |
|  8.8% | 39.6ms |   19.3ms | 271.6ms | `(unnamed)` |
|  4.0% | 18.2ms |   11.4ms | 253.1ms | `(unnamed)` |
|  2.9% | 13.3ms |    7.3ms | 578.5ms | `(unnamed)` |
|  2.3% | 10.6ms |    3.5ms | 136.9ms | `(unnamed)` |

##### `V8.MaglevBackground`

|    % |   Time | CPU time |   Start | Thread      |
| ---: | -----: | -------: | ------: | ----------- |
| 2.7% | 10.9ms |    3.3ms | 272.5ms | `(unnamed)` |
| 2.1% |  8.3ms |    0.3ms | 275.8ms | `(unnamed)` |
| 1.5% |  5.9ms |    0.3ms | 141.5ms | `(unnamed)` |
| 1.5% |  5.9ms |    0.6ms | 595.0ms | `(unnamed)` |
| 1.3% |  5.2ms |    0.3ms | 292.4ms | `(unnamed)` |

##### `V8.TurbofanTask`

|     % |   Time | CPU time |   Start | Thread      |
| ----: | -----: | -------: | ------: | ----------- |
| 10.9% | 28.2ms |   22.0ms | 573.7ms | `(unnamed)` |
|  7.4% | 19.1ms |   12.8ms | 452.0ms | `(unnamed)` |
|  6.6% | 17.1ms |   17.1ms | 419.9ms | `(unnamed)` |
|  5.2% | 13.5ms |    2.9ms | 428.1ms | `(unnamed)` |
|  4.7% | 12.1ms |   12.1ms | 504.4ms | `(unnamed)` |

##### `V8.OptimizeBackground`

|     % |   Time | CPU time |   Start | Thread      |
| ----: | -----: | -------: | ------: | ----------- |
| 12.3% | 28.2ms |   22.0ms | 573.7ms | `(unnamed)` |
|  8.3% | 19.1ms |   12.8ms | 452.0ms | `(unnamed)` |
|  7.1% | 16.4ms |   16.4ms | 420.0ms | `(unnamed)` |
|  5.3% | 12.1ms |   12.1ms | 504.4ms | `(unnamed)` |
|  4.6% | 10.6ms |    2.8ms | 428.1ms | `(unnamed)` |

##### `V8.CompileCode`

|     % |   Time | CPU time |   Start | Thread      |
| ----: | -----: | -------: | ------: | ----------- |
| 52.3% | 95.4ms |   95.2ms |   4.1ms | `(unnamed)` |
|  5.4% |  9.8ms |    9.8ms | 182.2ms | `(unnamed)` |
|  1.5% |  2.7ms |    0.1ms | 236.0ms | `(unnamed)` |
|  1.1% |  1.9ms |    1.9ms | 149.7ms | `(unnamed)` |
|  0.8% |  1.4ms |    0.1ms | 144.0ms | `(unnamed)` |

##### `V8.Maglev.GraphBuilding`

|    % |  Time | CPU time |   Start | Thread      |
| ---: | ----: | -------: | ------: | ----------- |
| 5.5% | 9.7ms |    2.1ms | 272.5ms | `(unnamed)` |
| 4.7% | 8.2ms |    0.2ms | 275.9ms | `(unnamed)` |
| 2.7% | 4.8ms |    0.2ms | 292.4ms | `(unnamed)` |
| 1.9% | 3.4ms |    0.1ms | 587.8ms | `(unnamed)` |
| 1.8% | 3.1ms |    0.1ms | 587.1ms | `(unnamed)` |

##### `V8.Maglev.CodeAssembly`

|    % |  Time | CPU time |   Start | Thread      |
| ---: | ----: | -------: | ------: | ----------- |
| 4.2% | 5.5ms |    0.2ms | 595.4ms | `(unnamed)` |
| 2.7% | 3.6ms |    0.4ms | 299.5ms | `(unnamed)` |
| 2.6% | 3.5ms |    0.2ms | 144.0ms | `(unnamed)` |
| 2.5% | 3.3ms |   35.0µs | 225.6ms | `(unnamed)` |
| 2.3% | 3.1ms |    0.1ms | 299.8ms | `(unnamed)` |

##### `V8.ScriptCompiler`

|     % |   Time | CPU time | Start | Thread      |
| ----: | -----: | -------: | ----: | ----------- |
| 99.8% | 97.0ms |   96.8ms | 4.1ms | `(unnamed)` |
|  0.2% |  0.2ms |    0.2ms | 1.1ms | `(unnamed)` |

##### `V8.CompileScript`

|     % |   Time | CPU time | Start | Thread      |
| ----: | -----: | -------: | ----: | ----------- |
| 99.8% | 96.7ms |   96.6ms | 4.1ms | `(unnamed)` |
|  0.2% |  0.2ms |    0.2ms | 1.1ms | `(unnamed)` |

##### `V8.ParseProgram`

|     % |   Time | CPU time | Start | Thread      |
| ----: | -----: | -------: | ----: | ----------- |
| 99.9% | 87.1ms |   86.9ms | 4.1ms | `(unnamed)` |
|  0.1% |  0.1ms |    0.1ms | 1.2ms | `(unnamed)` |

##### `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL`

|    % |  Time | CPU time |   Start | Thread      |
| ---: | ----: | -------: | ------: | ----------- |
| 7.6% | 5.5ms |    0.6ms | 458.0ms | `(unnamed)` |
| 6.9% | 5.0ms |    1.4ms | 522.4ms | `(unnamed)` |
| 6.0% | 4.3ms |    1.2ms | 524.2ms | `(unnamed)` |
| 5.4% | 3.9ms |    1.3ms | 524.8ms | `(unnamed)` |
| 5.0% | 3.6ms |    2.5ms | 523.3ms | `(unnamed)` |

##### `V8.PreParse`

|     % |   Time | CPU time |  Start | Thread      |
| ----: | -----: | -------: | -----: | ----------- |
| 31.1% | 20.7ms |   20.7ms | 29.1ms | `(unnamed)` |
|  2.8% |  1.9ms |    1.9ms | 17.5ms | `(unnamed)` |
|  2.1% |  1.4ms |    1.4ms | 27.0ms | `(unnamed)` |
|  1.6% |  1.1ms |    1.1ms | 57.0ms | `(unnamed)` |
|  1.5% |  1.0ms |    1.0ms | 58.6ms | `(unnamed)` |

##### `V8.StackGuard`

|    % |  Time | CPU time |   Start | Thread      |
| ---: | ----: | -------: | ------: | ----------- |
| 9.7% | 4.0ms |    4.0ms | 595.3ms | `(unnamed)` |
| 5.7% | 2.4ms |    0.1ms | 475.2ms | `(unnamed)` |
| 4.9% | 2.0ms |   37.0µs | 343.8ms | `(unnamed)` |
| 3.1% | 1.3ms |    0.1ms | 440.4ms | `(unnamed)` |
| 2.8% | 1.1ms |    0.1ms | 471.2ms | `(unnamed)` |

##### `V8.HandleInterrupts`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 10.3% | 4.0ms |    4.0ms | 595.3ms | `(unnamed)` |
|  6.1% | 2.4ms |    0.1ms | 475.2ms | `(unnamed)` |
|  5.2% | 2.0ms |   36.0µs | 343.8ms | `(unnamed)` |
|  3.3% | 1.3ms |    0.1ms | 440.4ms | `(unnamed)` |
|  2.9% | 1.1ms |    0.1ms | 471.2ms | `(unnamed)` |

##### `V8.ParseFunction`

|    % |  Time | CPU time |   Start | Thread      |
| ---: | ----: | -------: | ------: | ----------- |
| 4.5% | 1.4ms |    1.4ms | 149.7ms | `(unnamed)` |
| 2.7% | 0.9ms |   42.0µs | 161.2ms | `(unnamed)` |
| 1.2% | 0.4ms |    0.4ms | 109.9ms | `(unnamed)` |
| 1.1% | 0.4ms |    0.4ms | 230.5ms | `(unnamed)` |
| 1.0% | 0.3ms |    0.3ms | 164.2ms | `(unnamed)` |

##### `V8.GC_BACKGROUND_SAFEPOINT`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 25.5% | 8.1ms |   18.0µs | 275.9ms | `(unnamed)` |
| 19.4% | 6.2ms |    0.1ms | 275.9ms | `(unnamed)` |
| 10.4% | 3.3ms |    8.0µs | 300.5ms | `(unnamed)` |
|  8.2% | 2.6ms |   11.0µs | 300.4ms | `(unnamed)` |
|  8.2% | 2.6ms |   15.0µs | 380.5ms | `(unnamed)` |

##### `V8.GC_MC_BACKGROUND_MARKING`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 21.9% | 6.8ms |    6.8ms | 584.7ms | `(unnamed)` |
| 20.0% | 6.3ms |    2.1ms | 584.9ms | `(unnamed)` |
| 15.8% | 5.0ms |    0.9ms | 586.0ms | `(unnamed)` |
| 15.3% | 4.8ms |    4.8ms | 586.1ms | `(unnamed)` |
| 12.7% | 4.0ms |    4.0ms | 586.9ms | `(unnamed)` |

##### `MinorGC`

|     % |  Time | CPU time |   Start | Thread      | Attributes                                     |
| ----: | ----: | -------: | ------: | ----------- | ---------------------------------------------- |
| 22.4% | 6.8ms |    3.0ms | 522.2ms | `(unnamed)` | `cause=allocation failure, reclaimed=6.09 MiB` |
| 22.3% | 6.8ms |    4.9ms | 457.5ms | `(unnamed)` | `cause=allocation failure, reclaimed=8.15 MiB` |
| 15.9% | 4.8ms |    3.2ms | 275.9ms | `(unnamed)` | `cause=allocation failure, reclaimed=3.7 MiB`  |
| 11.9% | 3.6ms |    3.3ms | 346.6ms | `(unnamed)` | `cause=allocation failure, reclaimed=4.19 MiB` |
|  8.4% | 2.6ms |    2.4ms | 380.4ms | `(unnamed)` | `cause=allocation failure, reclaimed=3.29 MiB` |

##### `V8.Maglev.RegisterAllocation`

|    % |  Time | CPU time |   Start | Thread      |
| ---: | ----: | -------: | ------: | ----------- |
| 7.3% | 2.2ms |   32.0µs | 271.6ms | `(unnamed)` |
| 6.9% | 2.1ms |   34.0µs | 139.4ms | `(unnamed)` |
| 4.8% | 1.4ms |    0.8ms | 553.8ms | `(unnamed)` |
| 1.9% | 0.6ms |    0.6ms | 255.5ms | `(unnamed)` |
| 1.2% | 0.4ms |    0.4ms | 246.9ms | `(unnamed)` |

##### `V8.GCScavenger`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 22.7% | 6.7ms |    2.9ms | 522.3ms | `(unnamed)` |
| 22.6% | 6.7ms |    4.8ms | 457.5ms | `(unnamed)` |
| 16.1% | 4.8ms |    3.2ms | 275.9ms | `(unnamed)` |
| 11.9% | 3.5ms |    3.2ms | 346.6ms | `(unnamed)` |
|  8.4% | 2.5ms |    2.3ms | 380.5ms | `(unnamed)` |

##### `V8.GC_SCAVENGER_SCAVENGE`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 23.2% | 6.7ms |    2.9ms | 522.3ms | `(unnamed)` |
| 23.1% | 6.7ms |    4.8ms | 457.5ms | `(unnamed)` |
| 15.9% | 4.6ms |    3.1ms | 276.1ms | `(unnamed)` |
| 12.2% | 3.5ms |    3.2ms | 346.6ms | `(unnamed)` |
|  8.4% | 2.4ms |    2.3ms | 380.5ms | `(unnamed)` |

##### `V8.GC_BACKGROUND_UNPARK`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 22.4% | 6.3ms |   10.0µs | 457.9ms | `(unnamed)` |
| 20.0% | 5.6ms |   14.0µs | 584.2ms | `(unnamed)` |
| 18.9% | 5.3ms |    7.0µs | 595.4ms | `(unnamed)` |
| 16.2% | 4.6ms |   13.0µs | 595.3ms | `(unnamed)` |
| 12.6% | 3.5ms |    7.0µs | 346.6ms | `(unnamed)` |

##### `V8.MaglevDestructBackground`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 18.6% | 5.2ms |    0.1ms | 142.2ms | `(unnamed)` |
|  9.5% | 2.6ms |   40.0µs | 516.7ms | `(unnamed)` |
|  5.9% | 1.6ms |    1.6ms | 427.9ms | `(unnamed)` |
|  4.5% | 1.2ms |   14.0µs | 408.3ms | `(unnamed)` |
|  3.4% | 1.0ms |    1.0ms | 269.5ms | `(unnamed)` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 23.6% | 6.5ms |    4.6ms | 457.6ms | `(unnamed)` |
| 23.6% | 6.5ms |    2.7ms | 522.3ms | `(unnamed)` |
| 16.3% | 4.5ms |    3.0ms | 276.2ms | `(unnamed)` |
| 12.3% | 3.4ms |    3.1ms | 346.7ms | `(unnamed)` |
|  8.3% | 2.3ms |    2.2ms | 380.6ms | `(unnamed)` |

##### `V8.CompileIgnition`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 12.4% | 3.0ms |    3.0ms |  92.1ms | `(unnamed)` |
| 11.0% | 2.7ms |   26.0µs | 236.0ms | `(unnamed)` |
|  4.0% | 1.0ms |   30.0µs | 231.0ms | `(unnamed)` |
|  3.3% | 0.8ms |    0.8ms | 119.1ms | `(unnamed)` |
|  0.9% | 0.2ms |    0.2ms | 164.5ms | `(unnamed)` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 25.6% | 6.1ms |    2.6ms | 522.4ms | `(unnamed)` |
| 25.0% | 5.9ms |    4.5ms | 457.6ms | `(unnamed)` |
| 14.1% | 3.3ms |    3.0ms | 346.7ms | `(unnamed)` |
| 11.8% | 2.8ms |    2.8ms | 276.4ms | `(unnamed)` |
|  8.9% | 2.1ms |    2.1ms | 380.6ms | `(unnamed)` |

##### `FlushInstructionCache`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 12.2% | 2.6ms |   11.0µs | 144.9ms | `(unnamed)` |
| 11.5% | 2.4ms |   20.0µs | 289.3ms | `(unnamed)` |
|  8.6% | 1.8ms |   11.0µs | 227.1ms | `(unnamed)` |
|  6.2% | 1.3ms |   10.0µs | 367.7ms | `(unnamed)` |
|  6.0% | 1.3ms |   27.0µs | 304.1ms | `(unnamed)` |

##### `V8.FinalizeMaglevConcurrentCompilation`

|    % |  Time | CPU time |   Start | Thread      |
| ---: | ----: | -------: | ------: | ----------- |
| 9.7% | 2.0ms |   35.0µs | 343.8ms | `(unnamed)` |
| 4.3% | 0.9ms |   29.0µs | 304.5ms | `(unnamed)` |
| 3.8% | 0.8ms |    0.8ms | 413.5ms | `(unnamed)` |
| 2.6% | 0.5ms |    0.1ms | 576.2ms | `(unnamed)` |
| 1.9% | 0.4ms |   47.0µs | 233.8ms | `(unnamed)` |

##### `V8.Maglev.NodeProcessing`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 23.6% | 4.6ms |   28.0µs | 595.3ms | `(unnamed)` |
|  2.6% | 0.5ms |   25.0µs | 516.7ms | `(unnamed)` |
|  1.3% | 0.3ms |    0.3ms | 214.8ms | `(unnamed)` |
|  1.0% | 0.2ms |    0.2ms | 236.1ms | `(unnamed)` |
|  1.0% | 0.2ms |    0.2ms | 138.1ms | `(unnamed)` |

##### `V8.CompileIgnitionFinalization`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 50.6% | 9.7ms |    9.7ms | 182.3ms | `(unnamed)` |
| 14.3% | 2.7ms |    2.7ms |  95.2ms | `(unnamed)` |
|  7.1% | 1.4ms |    0.1ms | 144.0ms | `(unnamed)` |
|  3.9% | 0.8ms |    0.8ms | 211.9ms | `(unnamed)` |
|  1.2% | 0.2ms |    0.2ms | 151.4ms | `(unnamed)` |

##### `V8.MaglevConcurrentFinalize`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 11.1% | 2.0ms |   24.0µs | 343.8ms | `(unnamed)` |
|  4.8% | 0.9ms |   20.0µs | 304.5ms | `(unnamed)` |
|  4.1% | 0.7ms |    0.7ms | 413.6ms | `(unnamed)` |
|  3.0% | 0.5ms |    0.1ms | 576.2ms | `(unnamed)` |
|  2.1% | 0.4ms |   34.0µs | 233.8ms | `(unnamed)` |

##### `V8.BytecodeBudgetInterrupt`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 19.2% | 2.7ms |    0.1ms | 585.5ms | `(unnamed)` |
|  6.8% | 1.0ms |   33.0µs | 269.6ms | `(unnamed)` |
|  1.7% | 0.2ms |    0.2ms | 614.0ms | `(unnamed)` |
|  1.3% | 0.2ms |   19.0µs | 283.9ms | `(unnamed)` |
|  0.8% | 0.1ms |   24.0µs | 619.1ms | `(unnamed)` |

##### `V8.Maglev.PhiUntagging`

|    % |  Time | CPU time |   Start | Thread      |
| ---: | ----: | -------: | ------: | ----------- |
| 3.4% | 0.4ms |   10.0µs | 180.1ms | `(unnamed)` |
| 3.2% | 0.3ms |    0.3ms | 365.8ms | `(unnamed)` |
| 3.1% | 0.3ms |   17.0µs | 180.1ms | `(unnamed)` |
| 2.9% | 0.3ms |    0.3ms | 375.7ms | `(unnamed)` |
| 2.1% | 0.2ms |    0.2ms | 297.7ms | `(unnamed)` |

##### `V8.Maglev.DeadCodeMarking`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 25.0% | 2.3ms |   44.0µs | 141.6ms | `(unnamed)` |
| 15.1% | 1.4ms |   44.0µs | 227.0ms | `(unnamed)` |
|  4.4% | 0.4ms |    0.4ms | 555.3ms | `(unnamed)` |
|  0.7% | 0.1ms |    0.1ms | 571.1ms | `(unnamed)` |
|  0.6% | 0.1ms |    0.1ms | 268.2ms | `(unnamed)` |

##### `V8.Compile`

|     % |  Time | CPU time |  Start | Thread      |
| ----: | ----: | -------: | -----: | ----------- |
| 99.0% | 8.3ms |    8.3ms | 91.2ms | `(unnamed)` |
|  1.0% | 0.1ms |    0.1ms |  1.2ms | `(unnamed)` |

##### `V8.DeoptimizeCode`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 12.0% | 0.7ms |    0.7ms | 481.9ms | `(unnamed)` |
|  5.1% | 0.3ms |    0.3ms | 624.0ms | `(unnamed)` |
|  1.4% | 0.1ms |    0.1ms | 630.6ms | `(unnamed)` |
|  1.4% | 0.1ms |   34.0µs | 551.2ms | `(unnamed)` |
|  1.4% | 0.1ms |    0.1ms | 660.2ms | `(unnamed)` |

##### `Evacuator::EvacuatePage`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 18.4% | 0.9ms |    0.2ms | 596.8ms | `(unnamed)` |
| 15.1% | 0.8ms |    0.2ms | 597.3ms | `(unnamed)` |
|  8.5% | 0.4ms |    0.4ms | 597.1ms | `(unnamed)` |
|  7.7% | 0.4ms |    0.4ms | 597.7ms | `(unnamed)` |
|  4.7% | 0.2ms |    0.2ms | 597.5ms | `(unnamed)` |

##### `FullEvacuator::RawEvacuatePage`

|     % |  Time | CPU time |   Start | Thread      | Attributes                           |
| ----: | ----: | -------: | ------: | ----------- | ------------------------------------ |
| 18.6% | 0.9ms |    0.2ms | 596.8ms | `(unnamed)` | `evacuation_mode=objects-new-to-old` |
| 15.3% | 0.8ms |    0.2ms | 597.3ms | `(unnamed)` | `evacuation_mode=objects-new-to-old` |
|  8.5% | 0.4ms |    0.4ms | 597.1ms | `(unnamed)` | `evacuation_mode=objects-new-to-old` |
|  7.7% | 0.4ms |    0.4ms | 597.7ms | `(unnamed)` | `evacuation_mode=objects-new-to-old` |
|  4.7% | 0.2ms |    0.2ms | 597.5ms | `(unnamed)` | `evacuation_mode=objects-new-to-old` |

##### `LiveObjectVisitor::VisitMarkedObjectsNoFail`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 18.8% | 0.9ms |    0.2ms | 596.8ms | `(unnamed)` |
| 15.4% | 0.8ms |    0.2ms | 597.3ms | `(unnamed)` |
|  8.6% | 0.4ms |    0.4ms | 597.1ms | `(unnamed)` |
|  7.8% | 0.4ms |    0.4ms | 597.7ms | `(unnamed)` |
|  4.7% | 0.2ms |    0.2ms | 597.5ms | `(unnamed)` |

##### `V8.GCHandleGCRequest`

|      % |  Time | CPU time |   Start | Thread      |
| -----: | ----: | -------: | ------: | ----------- |
| 100.0% | 4.0ms |    4.0ms | 595.3ms | `(unnamed)` |

##### `MajorGC`

|      % |  Time | CPU time |   Start | Thread      | Attributes                                                               |
| -----: | ----: | -------: | ------: | ----------- | ------------------------------------------------------------------------ |
| 100.0% | 4.0ms |    3.9ms | 595.3ms | `(unnamed)` | `cause=finalize incremental marking via stack guard, reclaimed=27.3 MiB` |

##### `V8.GCFinalizeMC`

|      % |  Time | CPU time |   Start | Thread      |
| -----: | ----: | -------: | ------: | ----------- |
| 100.0% | 3.9ms |    3.8ms | 595.3ms | `(unnamed)` |

##### `V8.GC_MC_BACKGROUND_EVACUATE_COPY`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 39.1% | 1.3ms |    0.6ms | 596.6ms | `(unnamed)` |
| 32.1% | 1.1ms |    1.1ms | 596.9ms | `(unnamed)` |
| 28.8% | 1.0ms |    0.4ms | 597.0ms | `(unnamed)` |

##### `V8.GC_MC_BACKGROUND_SWEEPING`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 56.7% | 1.5ms |    1.5ms | 599.2ms | `(unnamed)` |
| 27.5% | 0.7ms |    0.7ms | 600.0ms | `(unnamed)` |
| 14.8% | 0.4ms |    0.4ms | 600.4ms | `(unnamed)` |
|  0.2% | 5.0µs |    5.0µs | 597.4ms | `(unnamed)` |
|  0.2% | 5.0µs |    4.0µs | 597.7ms | `(unnamed)` |

##### `V8.GC_MC_EVACUATE`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 99.9% | 2.7ms |    2.7ms | 596.4ms | `(unnamed)` |
|  0.1% | 2.0µs |    2.0µs | 599.1ms | `(unnamed)` |

##### `V8.GC_MC_EVACUATE_COPY`

|      % |  Time | CPU time |   Start | Thread      |
| -----: | ----: | -------: | ------: | ----------- |
| 100.0% | 1.7ms |    1.7ms | 596.5ms | `(unnamed)` |

##### `MarkCompactCollector::EvacuatePagesInParallel`

|      % |  Time | CPU time |   Start | Thread      |
| -----: | ----: | -------: | ------: | ----------- |
| 100.0% | 1.7ms |    1.7ms | 596.5ms | `(unnamed)` |

##### `V8.GC_MC_EVACUATE_COPY_PARALLEL`

|      % |  Time | CPU time |   Start | Thread      |
| -----: | ----: | -------: | ------: | ----------- |
| 100.0% | 1.6ms |    1.6ms | 596.5ms | `(unnamed)` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS`

|      % |  Time | CPU time |   Start | Thread      |
| -----: | ----: | -------: | ------: | ----------- |
| 100.0% | 1.0ms |    1.0ms | 598.1ms | `(unnamed)` |

##### `V8.BytecodeBudgetInterruptWithStackCheck`

|    % |   Time | CPU time |   Start | Thread      |
| ---: | -----: | -------: | ------: | ----------- |
| 5.9% | 47.0µs |   47.0µs | 167.9ms | `(unnamed)` |
| 3.1% | 25.0µs |   25.0µs | 207.2ms | `(unnamed)` |
| 3.0% | 24.0µs |   24.0µs | 105.5ms | `(unnamed)` |
| 2.9% | 23.0µs |   22.0µs | 122.0ms | `(unnamed)` |
| 2.9% | 23.0µs |   23.0µs | 249.8ms | `(unnamed)` |

##### `V8.GC_MC_INCREMENTAL_START`

|      % |  Time | CPU time |   Start | Thread      |
| -----: | ----: | -------: | ------: | ----------- |
| 100.0% | 0.7ms |    0.7ms | 584.1ms | `(unnamed)` |

##### `V8.GC_SCAVENGER_SCAVENGE_ROOTS`

|     % |   Time | CPU time |   Start | Thread      |
| ----: | -----: | -------: | ------: | ----------- |
| 28.4% |  0.2ms |    0.2ms | 300.6ms | `(unnamed)` |
| 27.9% |  0.2ms |    0.2ms | 276.2ms | `(unnamed)` |
|  8.9% |  0.1ms |    0.1ms | 380.6ms | `(unnamed)` |
|  7.8% |  0.1ms |    0.1ms | 220.2ms | `(unnamed)` |
|  7.0% | 45.0µs |   45.0µs | 457.6ms | `(unnamed)` |

##### `RememberedSetUpdatingItem::Process`

|     % |   Time | CPU time |   Start | Thread      |
| ----: | -----: | -------: | ------: | ----------- |
| 10.4% |  0.1ms |    0.1ms | 598.6ms | `(unnamed)` |
|  8.1% | 44.0µs |   44.0µs | 598.7ms | `(unnamed)` |
|  8.1% | 44.0µs |   44.0µs | 598.8ms | `(unnamed)` |
|  7.9% | 43.0µs |   44.0µs | 598.7ms | `(unnamed)` |
|  7.9% | 43.0µs |   42.0µs | 598.8ms | `(unnamed)` |

##### `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`

|     % |   Time | CPU time |   Start | Thread      |
| ----: | -----: | -------: | ------: | ----------- |
| 39.7% |  0.2ms |    0.2ms | 117.3ms | `(unnamed)` |
| 12.6% |  0.1ms |    0.1ms | 528.8ms | `(unnamed)` |
| 11.6% |  0.1ms |    0.1ms | 464.1ms | `(unnamed)` |
|  8.5% | 44.0µs |   44.0µs | 350.1ms | `(unnamed)` |
|  7.9% | 41.0µs |   41.0µs | 382.9ms | `(unnamed)` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS_SLOTS_MAIN`

|      % |  Time | CPU time |   Start | Thread      |
| -----: | ----: | -------: | ------: | ----------- |
| 100.0% | 0.5ms |    0.5ms | 598.4ms | `(unnamed)` |

##### `V8.GC_MC_CLEAR`

|      % |  Time | CPU time |   Start | Thread      |
| -----: | ----: | -------: | ------: | ----------- |
| 100.0% | 0.5ms |    0.4ms | 595.9ms | `(unnamed)` |

##### `V8.GC_TIME_TO_SAFEPOINT`

|     % |   Time | CPU time |   Start | Thread      |
| ----: | -----: | -------: | ------: | ----------- |
| 30.0% |  0.1ms |   27.0µs | 300.4ms | `(unnamed)` |
| 28.7% |  0.1ms |   15.0µs | 275.9ms | `(unnamed)` |
| 25.8% |  0.1ms |    0.1ms | 219.9ms | `(unnamed)` |
|  7.1% | 34.0µs |    7.0µs | 380.5ms | `(unnamed)` |
|  5.4% | 26.0µs |   10.0µs | 584.0ms | `(unnamed)` |

##### `V8.GC_MC_MARK`

|      % |  Time | CPU time |   Start | Thread      |
| -----: | ----: | -------: | ------: | ----------- |
| 100.0% | 0.5ms |    0.5ms | 595.4ms | `(unnamed)` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS_PARALLEL`

|      % |  Time | CPU time |   Start | Thread      |
| -----: | ----: | -------: | ------: | ----------- |
| 100.0% | 0.5ms |    0.5ms | 598.4ms | `(unnamed)` |

##### `V8.GC_MC_CLEAR_JOIN_JOB`

|      % |  Time | CPU time |   Start | Thread      |
| -----: | ----: | -------: | ------: | ----------- |
| 100.0% | 0.4ms |    0.4ms | 595.9ms | `(unnamed)` |

##### `V8.GC_MC_BACKGROUND_EVACUATE_UPDATE_POINTERS`

|      % |  Time | CPU time |   Start | Thread      |
| -----: | ----: | -------: | ------: | ----------- |
| 100.0% | 0.1ms |    0.1ms | 598.8ms | `(unnamed)` |

##### `V8.GCDeoptMarkedAllocationSites`

|     % |   Time | CPU time |   Start | Thread      |
| ----: | -----: | -------: | ------: | ----------- |
| 37.8% | 28.0µs |   29.0µs | 464.3ms | `(unnamed)` |
| 33.8% | 25.0µs |   25.0µs | 302.8ms | `(unnamed)` |
| 28.4% | 21.0µs |   22.0µs | 350.2ms | `(unnamed)` |

##### `ConcurrentMarking::RunMajor Finished`

|     % |   Time | CPU time |   Start | Thread      |
| ----: | -----: | -------: | ------: | ----------- |
| 39.3% | 11.0µs |    4.0µs | 592.3ms | `(unnamed)` |
| 10.7% |  3.0µs |    2.0µs | 591.6ms | `(unnamed)` |
|  7.1% |  2.0µs |    1.0µs | 591.1ms | `(unnamed)` |
|  7.1% |  2.0µs |    1.0µs | 591.2ms | `(unnamed)` |
|  7.1% |  2.0µs |    1.0µs | 590.9ms | `(unnamed)` |

##### `Sweeper::ConcurrentMajorSweeper Finished`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 36.4% | 8.0µs |    4.0µs | 600.7ms | `(unnamed)` |
|  9.1% | 2.0µs |    2.0µs | 600.8ms | `(unnamed)` |
|  9.1% | 2.0µs |    1.0µs | 600.4ms | `(unnamed)` |
|  9.1% | 2.0µs |    1.0µs | 600.6ms | `(unnamed)` |
|  4.5% | 1.0µs |    1.0µs | 600.6ms | `(unnamed)` |

##### `ClearStringTableJob started`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 12.5% | 1.0µs |      0ms | 595.9ms | `(unnamed)` |
| 12.5% | 1.0µs |      0ms | 595.9ms | `(unnamed)` |
| 12.5% | 1.0µs |      0ms | 595.9ms | `(unnamed)` |
| 12.5% | 1.0µs |      0ms | 595.9ms | `(unnamed)` |
| 12.5% | 1.0µs |      0ms | 595.9ms | `(unnamed)` |

##### `Major concurrent marking rescheduled`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 16.7% | 1.0µs |    1.0µs | 589.4ms | `(unnamed)` |
| 16.7% | 1.0µs |    1.0µs | 591.8ms | `(unnamed)` |
| 16.7% | 1.0µs |    1.0µs | 592.3ms | `(unnamed)` |
| 16.7% | 1.0µs |    1.0µs | 592.9ms | `(unnamed)` |
| 16.7% | 1.0µs |      0ms | 595.5ms | `(unnamed)` |

##### `LiveObjectVisitor::VisitMarkedObjects`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 75.0% | 3.0µs |    3.0µs | 597.8ms | `(unnamed)` |
| 25.0% | 1.0µs |    1.0µs | 597.8ms | `(unnamed)` |

##### `Parallel scavenge started`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 50.0% | 1.0µs |    1.0µs | 107.4ms | `(unnamed)` |
| 50.0% | 1.0µs |    1.0µs | 276.2ms | `(unnamed)` |
|  0.0% |   0ms |      0ms | 116.3ms | `(unnamed)` |
|  0.0% |   0ms |    1.0µs | 220.1ms | `(unnamed)` |
|  0.0% |   0ms |      0ms | 300.5ms | `(unnamed)` |

### Self CPU time

Thread spans with the most time on a CPU, excluding child spans.

|     % | CPU time | Count |    Mean |     Max | Span                                           |
| ----: | -------: | ----: | ------: | ------: | ---------------------------------------------- |
| 56.8% |  384.2ms |     2 | 192.1ms | 371.9ms | `V8.Execute`                                   |
| 30.4% |  205.9ms |   123 |   1.7ms |  22.0ms | `V8.OptimizeBackground`                        |
| 19.2% |  130.0ms | 1,315 |   0.1ms |   2.1ms | `V8.Maglev.GraphBuilding`                      |
| 13.2% |   89.2ms | 1,315 |   0.1ms |   0.9ms | `V8.Maglev.CodeAssembly`                       |
|  9.8% |   66.4ms | 6,208 |  10.7µs |  20.7ms | `V8.PreParse`                                  |
|  5.2% |   35.3ms |    41 |   0.9ms |   2.6ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
|  4.6% |   31.1ms | 2,671 |  11.6µs |   1.4ms | `V8.ParseFunction`                             |
|  3.7% |   25.2ms | 1,315 |  19.2µs |   0.8ms | `V8.Maglev.RegisterAllocation`                 |
|  3.1% |   20.9ms | 2,869 |   7.3µs |   3.0ms | `V8.CompileIgnition`                           |
|  3.0% |   20.5ms |     2 |  10.2ms |  20.4ms | `V8.ParseProgram`                              |
|  3.0% |   20.4ms |    13 |   1.6ms |   6.8ms | `V8.GC_MC_BACKGROUND_MARKING`                  |
|  2.6% |   17.9ms |    10 |   1.8ms |   4.5ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`            |
|  2.6% |   17.7ms | 2,869 |   6.2µs |   9.7ms | `V8.CompileIgnitionFinalization`               |
|  2.3% |   15.5ms | 2,673 |   5.8µs |   0.1ms | `V8.CompileCode`                               |
|  2.1% |   14.3ms | 1,315 |  10.9µs |   1.6ms | `V8.MaglevDestructBackground`                  |
|  2.1% |   14.3ms | 1,315 |  10.8µs |   0.3ms | `V8.Maglev.NodeProcessing`                     |
|  1.4% |    9.5ms | 1,315 |   7.2µs |   0.3ms | `V8.Maglev.PhiUntagging`                       |
|  1.3% |    8.6ms | 3,697 |   2.3µs |   0.2ms | `V8.BytecodeBudgetInterrupt`                   |
|  1.2% |    8.0ms | 1,315 |   6.1µs |   0.7ms | `V8.MaglevConcurrentFinalize`                  |
|  1.0% |    7.0ms |   676 |  10.3µs |   0.3ms | `V8.MaglevTask`                                |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % | CPU time | Count |   Mean |    Max | Span                                     |
| ----: | -------: | ----: | -----: | -----: | ---------------------------------------- |
| 30.4% |  205.9ms |   123 |  1.7ms | 22.0ms | `V8.OptimizeBackground`                  |
| 19.2% |  130.0ms | 1,315 |  0.1ms |  2.1ms | `V8.Maglev.GraphBuilding`                |
| 13.2% |   89.2ms | 1,315 |  0.1ms |  0.9ms | `V8.Maglev.CodeAssembly`                 |
|  3.7% |   25.2ms | 1,315 | 19.2µs |  0.8ms | `V8.Maglev.RegisterAllocation`           |
|  3.1% |   20.9ms | 2,869 |  7.3µs |  3.0ms | `V8.CompileIgnition`                     |
|  2.6% |   17.7ms | 2,869 |  6.2µs |  9.7ms | `V8.CompileIgnitionFinalization`         |
|  2.3% |   15.5ms | 2,673 |  5.8µs |  0.1ms | `V8.CompileCode`                         |
|  2.1% |   14.3ms | 1,315 | 10.9µs |  1.6ms | `V8.MaglevDestructBackground`            |
|  2.1% |   14.3ms | 1,315 | 10.8µs |  0.3ms | `V8.Maglev.NodeProcessing`               |
|  1.4% |    9.5ms | 1,315 |  7.2µs |  0.3ms | `V8.Maglev.PhiUntagging`                 |
|  1.2% |    8.0ms | 1,315 |  6.1µs |  0.7ms | `V8.MaglevConcurrentFinalize`            |
|  1.0% |    7.0ms |   676 | 10.3µs |  0.3ms | `V8.MaglevTask`                          |
|  1.0% |    6.6ms | 1,315 |  5.1µs |  0.1ms | `V8.MaglevBackground`                    |
|  0.9% |    6.4ms | 3,806 |  1.7µs |  0.1ms | `FlushInstructionCache`                  |
|  0.8% |    5.6ms | 1,315 |  4.3µs |  0.4ms | `V8.Maglev.DeadCodeMarking`              |
|  0.8% |    5.5ms |   559 |  9.9µs |  0.7ms | `V8.DeoptimizeCode`                      |
|  0.7% |    4.7ms | 1,315 |  3.6µs |  0.1ms | `V8.Maglev.CommittingDependencies`       |
|  0.6% |    4.0ms |   351 | 11.4µs |  0.5ms | `V8.Maglev.Truncation`                   |
|  0.4% |    2.8ms |   121 | 22.7µs |  0.6ms | `V8.OptimizeConcurrentFinalize`          |
|  0.4% |    2.4ms | 1,173 |  2.0µs |  0.1ms | `V8.FinalizeMaglevConcurrentCompilation` |

##### Script

|     % | CPU time | Count |    Mean |     Max | Span                                       |
| ----: | -------: | ----: | ------: | ------: | ------------------------------------------ |
| 56.8% |  384.2ms |     2 | 192.1ms | 371.9ms | `V8.Execute`                               |
|  1.3% |    8.6ms | 3,697 |   2.3µs |   0.2ms | `V8.BytecodeBudgetInterrupt`               |
|  0.3% |    2.3ms | 1,431 |   1.6µs |  45.0µs | `V8.HandleInterrupts`                      |
|  0.3% |    2.2ms | 1,417 |   1.6µs |  30.0µs | `V8.StackGuard`                            |
|  0.1% |    0.7ms |   230 |   2.8µs |  47.0µs | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### Garbage collection

|     % | CPU time | Count |   Mean |    Max | Span                                            |
| ----: | -------: | ----: | -----: | -----: | ----------------------------------------------- |
|  5.2% |   35.3ms |    41 |  0.9ms |  2.6ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL`  |
|  3.0% |   20.4ms |    13 |  1.6ms |  6.8ms | `V8.GC_MC_BACKGROUND_MARKING`                   |
|  0.5% |    3.6ms |    35 |  0.1ms |  0.4ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail`   |
|  0.4% |    2.7ms |    10 |  0.3ms |  1.5ms | `V8.GC_MC_BACKGROUND_SWEEPING`                  |
|  0.1% |    0.5ms |    37 | 14.6µs |  0.1ms | `RememberedSetUpdatingItem::Process`            |
| <0.1% |    0.2ms |    10 | 24.0µs |  0.1ms | `V8.GC_BACKGROUND_SAFEPOINT`                    |
| <0.1% |    0.1ms |     3 | 25.3µs | 29.0µs | `V8.GCDeoptMarkedAllocationSites`               |
| <0.1% |    0.1ms |     6 | 12.0µs | 21.0µs | `V8.GC_BACKGROUND_UNPARK`                       |
| <0.1% |    0.1ms |    38 |  1.3µs | 13.0µs | `Evacuator::EvacuatePage`                       |
| <0.1% |   48.0µs |    38 |  1.3µs |  5.0µs | `FullEvacuator::RawEvacuatePage`                |
| <0.1% |   32.0µs |     1 | 32.0µs | 32.0µs | `MarkCompactCollector::EvacuatePagesInParallel` |
| <0.1% |   17.0µs |    15 |  1.1µs |  4.0µs | `Sweeper::ConcurrentMajorSweeper Finished`      |
| <0.1% |   14.0µs |    13 |  1.1µs |  4.0µs | `ConcurrentMarking::RunMajor Finished`          |
| <0.1% |   13.0µs |     3 |  4.3µs |  6.0µs | `V8.GC_MC_BACKGROUND_EVACUATE_COPY`             |
| <0.1% |    7.0µs |     1 |  7.0µs |  7.0µs | `V8.GCHandleGCRequest`                          |
| <0.1% |    5.0µs |     9 |  0.6µs |  1.0µs | `Parallel scavenge started`                     |
| <0.1% |    5.0µs |     1 |  5.0µs |  5.0µs | `V8.GC_MC_BACKGROUND_EVACUATE_UPDATE_POINTERS`  |
| <0.1% |    4.0µs |     6 |  0.7µs |  1.0µs | `Major concurrent marking rescheduled`          |
| <0.1% |    4.0µs |     2 |  2.0µs |  3.0µs | `LiveObjectVisitor::VisitMarkedObjects`         |
| <0.1% |    1.0µs |     1 |  1.0µs |  1.0µs | `Major concurrent marking started`              |

##### Parsing

|    % | CPU time | Count |   Mean |    Max | Span               |
| ---: | -------: | ----: | -----: | -----: | ------------------ |
| 9.8% |   66.4ms | 6,208 | 10.7µs | 20.7ms | `V8.PreParse`      |
| 4.6% |   31.1ms | 2,671 | 11.6µs |  1.4ms | `V8.ParseFunction` |
| 3.0% |   20.5ms |     2 | 10.2ms | 20.4ms | `V8.ParseProgram`  |

##### Garbage collection pause

|     % | CPU time | Count |   Mean |    Max | Span                                                |
| ----: | -------: | ----: | -----: | -----: | --------------------------------------------------- |
|  2.6% |   17.9ms |    10 |  1.8ms |  4.5ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`                 |
|  0.1% |    0.7ms |     9 |  0.1ms |  0.1ms | `MinorGC`                                           |
|  0.1% |    0.6ms |     9 |  0.1ms |  0.2ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`                    |
|  0.1% |    0.5ms |     9 |  0.1ms |  0.2ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`                 |
|  0.1% |    0.5ms |     1 |  0.5ms |  0.5ms | `V8.GC_MC_INCREMENTAL_START`                        |
|  0.1% |    0.4ms |     9 | 48.1µs |  0.1ms | `V8.GC_SCAVENGER_SCAVENGE`                          |
|  0.1% |    0.4ms |     8 |  0.1ms |  0.1ms | `V8.GC_MC_CLEAR_STRING_TABLE`                       |
| <0.1% |    0.3ms |     9 | 36.8µs |  0.1ms | `V8.GCScavenger`                                    |
| <0.1% |    0.3ms |     3 |  0.1ms |  0.3ms | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING`      |
| <0.1% |    0.2ms |     1 |  0.2ms |  0.2ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_POINTER_TABLES`  |
| <0.1% |    0.2ms |     1 |  0.2ms |  0.2ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_TO_NEW_ROOTS`    |
| <0.1% |    0.2ms |     9 | 27.2µs | 45.0µs | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`           |
| <0.1% |    0.2ms |     3 |  0.1ms |  0.1ms | `V8.GC_MC_MARK_ROOTS`                               |
| <0.1% |    0.2ms |     1 |  0.2ms |  0.2ms | `V8.GC_MC_CLEAR_WEAK_REFERENCES_TRIVIAL`            |
| <0.1% |    0.1ms |    11 | 11.2µs |  0.1ms | `V8.GC_TIME_TO_SAFEPOINT`                           |
| <0.1% |    0.1ms |     1 |  0.1ms |  0.1ms | `MajorGC`                                           |
| <0.1% |    0.1ms |     9 | 10.4µs | 22.0µs | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`               |
| <0.1% |    0.1ms |     9 | 10.4µs | 16.0µs | `V8.GC_SCAVENGER_SCAVENGE_COLLECT_OLD_TO_NEW_PAGES` |
| <0.1% |    0.1ms |     7 | 12.6µs |  0.1ms | `V8.GC_MC_SWEEP`                                    |
| <0.1% |    0.1ms |     5 | 16.0µs | 44.0µs | `V8.GC_MC_INCREMENTAL`                              |

### Total CPU time

Thread spans with the most time on a CPU, including child spans.

|     % | CPU time | Count |    Mean |     Max | Span                                           |
| ----: | -------: | ----: | ------: | ------: | ---------------------------------------------- |
| 93.3% |  631.3ms |     2 | 315.7ms | 631.3ms | `V8.Execute`                                   |
| 45.6% |  308.5ms |   676 |   0.5ms |  32.7ms | `V8.MaglevTask`                                |
| 42.4% |  287.2ms | 1,315 |   0.2ms |   3.3ms | `V8.MaglevBackground`                          |
| 30.6% |  206.8ms |   100 |   2.1ms |  22.0ms | `V8.TurbofanTask`                              |
| 30.4% |  206.0ms |   123 |   1.7ms |  22.0ms | `V8.OptimizeBackground`                        |
| 25.6% |  173.5ms | 2,673 |   0.1ms |  95.2ms | `V8.CompileCode`                               |
| 19.2% |  130.1ms | 1,315 |   0.1ms |   2.1ms | `V8.Maglev.GraphBuilding`                      |
| 14.3% |   97.0ms |     2 |  48.5ms |  96.8ms | `V8.ScriptCompiler`                            |
| 14.3% |   96.8ms |     2 |  48.4ms |  96.6ms | `V8.CompileScript`                             |
| 13.6% |   91.9ms | 1,315 |   0.1ms |   0.9ms | `V8.Maglev.CodeAssembly`                       |
| 12.8% |   86.9ms |     2 |  43.5ms |  86.9ms | `V8.ParseProgram`                              |
|  9.8% |   66.4ms | 6,208 |  10.7µs |  20.7ms | `V8.PreParse`                                  |
|  5.2% |   35.3ms |    41 |   0.9ms |   2.6ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
|  4.6% |   31.1ms | 2,671 |  11.6µs |   1.4ms | `V8.ParseFunction`                             |
|  4.6% |   31.0ms | 1,417 |  21.9µs |   4.0ms | `V8.StackGuard`                                |
|  4.3% |   28.9ms | 1,431 |  20.2µs |   4.0ms | `V8.HandleInterrupts`                          |
|  3.7% |   25.2ms | 1,315 |  19.2µs |   0.8ms | `V8.Maglev.RegisterAllocation`                 |
|  3.1% |   21.3ms |     9 |   2.4ms |   4.9ms | `MinorGC`                                      |
|  3.1% |   20.9ms | 2,869 |   7.3µs |   3.0ms | `V8.CompileIgnition`                           |
|  3.0% |   20.5ms |     9 |   2.3ms |   4.8ms | `V8.GCScavenger`                               |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % | CPU time | Count |   Mean |    Max | Span                                     |
| ----: | -------: | ----: | -----: | -----: | ---------------------------------------- |
| 45.6% |  308.5ms |   676 |  0.5ms | 32.7ms | `V8.MaglevTask`                          |
| 42.4% |  287.2ms | 1,315 |  0.2ms |  3.3ms | `V8.MaglevBackground`                    |
| 30.6% |  206.8ms |   100 |  2.1ms | 22.0ms | `V8.TurbofanTask`                        |
| 30.4% |  206.0ms |   123 |  1.7ms | 22.0ms | `V8.OptimizeBackground`                  |
| 25.6% |  173.5ms | 2,673 |  0.1ms | 95.2ms | `V8.CompileCode`                         |
| 19.2% |  130.1ms | 1,315 |  0.1ms |  2.1ms | `V8.Maglev.GraphBuilding`                |
| 14.3% |   96.8ms |     2 | 48.4ms | 96.6ms | `V8.CompileScript`                       |
| 13.6% |   91.9ms | 1,315 |  0.1ms |  0.9ms | `V8.Maglev.CodeAssembly`                 |
|  3.7% |   25.2ms | 1,315 | 19.2µs |  0.8ms | `V8.Maglev.RegisterAllocation`           |
|  3.1% |   20.9ms | 2,869 |  7.3µs |  3.0ms | `V8.CompileIgnition`                     |
|  2.6% |   17.7ms | 2,869 |  6.2µs |  9.7ms | `V8.CompileIgnitionFinalization`         |
|  2.4% |   16.3ms | 1,173 | 13.9µs |  0.8ms | `V8.FinalizeMaglevConcurrentCompilation` |
|  2.1% |   14.3ms | 1,315 | 10.9µs |  1.6ms | `V8.MaglevDestructBackground`            |
|  2.1% |   14.3ms | 1,315 | 10.9µs |  0.3ms | `V8.Maglev.NodeProcessing`               |
|  2.1% |   14.0ms | 1,315 | 10.6µs |  0.7ms | `V8.MaglevConcurrentFinalize`            |
|  1.4% |    9.5ms | 1,315 |  7.2µs |  0.3ms | `V8.Maglev.PhiUntagging`                 |
|  1.2% |    8.4ms |     2 |  4.2ms |  8.3ms | `V8.Compile`                             |
|  0.9% |    6.4ms | 3,806 |  1.7µs |  0.1ms | `FlushInstructionCache`                  |
|  0.8% |    5.6ms | 1,315 |  4.3µs |  0.4ms | `V8.Maglev.DeadCodeMarking`              |
|  0.8% |    5.5ms |   559 |  9.9µs |  0.7ms | `V8.DeoptimizeCode`                      |

##### Script

|     % | CPU time | Count |    Mean |     Max | Span                                       |
| ----: | -------: | ----: | ------: | ------: | ------------------------------------------ |
| 93.3% |  631.3ms |     2 | 315.7ms | 631.3ms | `V8.Execute`                               |
|  4.6% |   31.0ms | 1,417 |  21.9µs |   4.0ms | `V8.StackGuard`                            |
|  4.3% |   28.9ms | 1,431 |  20.2µs |   4.0ms | `V8.HandleInterrupts`                      |
|  1.4% |    9.5ms | 3,697 |   2.6µs |   0.2ms | `V8.BytecodeBudgetInterrupt`               |
|  0.1% |    0.8ms |   230 |   3.5µs |  47.0µs | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### Garbage collection

|     % | CPU time | Count |   Mean |    Max | Span                                            |
| ----: | -------: | ----: | -----: | -----: | ----------------------------------------------- |
|  5.2% |   35.3ms |    41 |  0.9ms |  2.6ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL`  |
|  3.0% |   20.4ms |    13 |  1.6ms |  6.8ms | `V8.GC_MC_BACKGROUND_MARKING`                   |
|  0.6% |    4.0ms |     1 |  4.0ms |  4.0ms | `V8.GCHandleGCRequest`                          |
|  0.5% |    3.7ms |    38 |  0.1ms |  0.4ms | `Evacuator::EvacuatePage`                       |
|  0.5% |    3.7ms |    38 |  0.1ms |  0.4ms | `FullEvacuator::RawEvacuatePage`                |
|  0.5% |    3.6ms |    35 |  0.1ms |  0.4ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail`   |
|  0.4% |    2.7ms |    10 |  0.3ms |  1.5ms | `V8.GC_MC_BACKGROUND_SWEEPING`                  |
|  0.3% |    2.1ms |     3 |  0.7ms |  1.1ms | `V8.GC_MC_BACKGROUND_EVACUATE_COPY`             |
|  0.2% |    1.7ms |     1 |  1.7ms |  1.7ms | `MarkCompactCollector::EvacuatePagesInParallel` |
|  0.1% |    0.5ms |    37 | 14.6µs |  0.1ms | `RememberedSetUpdatingItem::Process`            |
| <0.1% |    0.2ms |    10 | 24.0µs |  0.1ms | `V8.GC_BACKGROUND_SAFEPOINT`                    |
| <0.1% |    0.1ms |     1 |  0.1ms |  0.1ms | `V8.GC_MC_BACKGROUND_EVACUATE_UPDATE_POINTERS`  |
| <0.1% |    0.1ms |     3 | 25.3µs | 29.0µs | `V8.GCDeoptMarkedAllocationSites`               |
| <0.1% |    0.1ms |     6 | 12.0µs | 21.0µs | `V8.GC_BACKGROUND_UNPARK`                       |
| <0.1% |   17.0µs |    15 |  1.1µs |  4.0µs | `Sweeper::ConcurrentMajorSweeper Finished`      |
| <0.1% |   14.0µs |    13 |  1.1µs |  4.0µs | `ConcurrentMarking::RunMajor Finished`          |
| <0.1% |    5.0µs |     9 |  0.6µs |  1.0µs | `Parallel scavenge started`                     |
| <0.1% |    4.0µs |     6 |  0.7µs |  1.0µs | `Major concurrent marking rescheduled`          |
| <0.1% |    4.0µs |     2 |  2.0µs |  3.0µs | `LiveObjectVisitor::VisitMarkedObjects`         |
| <0.1% |    1.0µs |     1 |  1.0µs |  1.0µs | `Major concurrent marking started`              |

##### Parsing

|     % | CPU time | Count |   Mean |    Max | Span               |
| ----: | -------: | ----: | -----: | -----: | ------------------ |
| 12.8% |   86.9ms |     2 | 43.5ms | 86.9ms | `V8.ParseProgram`  |
|  9.8% |   66.4ms | 6,208 | 10.7µs | 20.7ms | `V8.PreParse`      |
|  4.6% |   31.1ms | 2,671 | 11.6µs |  1.4ms | `V8.ParseFunction` |

##### Garbage collection pause

|    % | CPU time | Count |  Mean |   Max | Span                                           |
| ---: | -------: | ----: | ----: | ----: | ---------------------------------------------- |
| 3.1% |   21.3ms |     9 | 2.4ms | 4.9ms | `MinorGC`                                      |
| 3.0% |   20.5ms |     9 | 2.3ms | 4.8ms | `V8.GCScavenger`                               |
| 3.0% |   20.1ms |     9 | 2.2ms | 4.8ms | `V8.GC_SCAVENGER_SCAVENGE`                     |
| 2.8% |   18.8ms |     9 | 2.1ms | 4.6ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`      |
| 2.6% |   17.9ms |    10 | 1.8ms | 4.5ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`            |
| 0.6% |    3.9ms |     1 | 3.9ms | 3.9ms | `MajorGC`                                      |
| 0.6% |    3.8ms |     1 | 3.8ms | 3.8ms | `V8.GCFinalizeMC`                              |
| 0.4% |    2.7ms |     2 | 1.3ms | 2.7ms | `V8.GC_MC_EVACUATE`                            |
| 0.2% |    1.7ms |     1 | 1.7ms | 1.7ms | `V8.GC_MC_EVACUATE_COPY`                       |
| 0.2% |    1.6ms |     1 | 1.6ms | 1.6ms | `V8.GC_MC_EVACUATE_COPY_PARALLEL`              |
| 0.1% |    1.0ms |     1 | 1.0ms | 1.0ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS`            |
| 0.1% |    0.7ms |     1 | 0.7ms | 0.7ms | `V8.GC_MC_INCREMENTAL_START`                   |
| 0.1% |    0.6ms |     9 | 0.1ms | 0.2ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`               |
| 0.1% |    0.5ms |     9 | 0.1ms | 0.2ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`            |
| 0.1% |    0.5ms |     1 | 0.5ms | 0.5ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_SLOTS_MAIN` |
| 0.1% |    0.5ms |     1 | 0.5ms | 0.5ms | `V8.GC_MC_MARK`                                |
| 0.1% |    0.5ms |     1 | 0.5ms | 0.5ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_PARALLEL`   |
| 0.1% |    0.4ms |     8 | 0.1ms | 0.1ms | `V8.GC_MC_CLEAR_STRING_TABLE`                  |
| 0.1% |    0.4ms |     1 | 0.4ms | 0.4ms | `V8.GC_MC_CLEAR`                               |
| 0.1% |    0.4ms |     1 | 0.4ms | 0.4ms | `V8.GC_MC_CLEAR_JOIN_JOB`                      |

### Count

Thread spans with the most occurrences recorded.

|     % | Count | Span                               |
| ----: | ----: | ---------------------------------- |
| 12.6% | 6,208 | `V8.PreParse`                      |
|  7.7% | 3,806 | `FlushInstructionCache`            |
|  7.5% | 3,697 | `V8.BytecodeBudgetInterrupt`       |
|  5.8% | 2,869 | `V8.CompileIgnition`               |
|  5.8% | 2,869 | `V8.CompileIgnitionFinalization`   |
|  5.4% | 2,673 | `V8.CompileCode`                   |
|  5.4% | 2,671 | `V8.ParseFunction`                 |
|  3.2% | 1,570 | `V8.MarkCandidatesForOptimization` |
|  2.9% | 1,431 | `V8.HandleInterrupts`              |
|  2.9% | 1,417 | `V8.StackGuard`                    |
|  2.7% | 1,318 | `V8.MaglevConcurrentPrepare`       |
|  2.7% | 1,315 | `V8.MaglevConcurrentFinalize`      |
|  2.7% | 1,315 | `V8.Maglev.CodeGeneration`         |
|  2.7% | 1,315 | `V8.Maglev.CommittingDependencies` |
|  2.7% | 1,315 | `V8.MaglevBackground`              |
|  2.7% | 1,315 | `V8.Maglev.GraphBuilding`          |
|  2.7% | 1,315 | `V8.Maglev.PhiUntagging`           |
|  2.7% | 1,315 | `V8.Maglev.DeadCodeMarking`        |
|  2.7% | 1,315 | `V8.Maglev.NodeProcessing`         |
|  2.7% | 1,315 | `V8.Maglev.RegisterAllocation`     |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|    % | Count | Span                                     |
| ---: | ----: | ---------------------------------------- |
| 7.7% | 3,806 | `FlushInstructionCache`                  |
| 5.8% | 2,869 | `V8.CompileIgnition`                     |
| 5.8% | 2,869 | `V8.CompileIgnitionFinalization`         |
| 5.4% | 2,673 | `V8.CompileCode`                         |
| 3.2% | 1,570 | `V8.MarkCandidatesForOptimization`       |
| 2.7% | 1,318 | `V8.MaglevConcurrentPrepare`             |
| 2.7% | 1,315 | `V8.MaglevConcurrentFinalize`            |
| 2.7% | 1,315 | `V8.Maglev.CodeGeneration`               |
| 2.7% | 1,315 | `V8.Maglev.CommittingDependencies`       |
| 2.7% | 1,315 | `V8.MaglevBackground`                    |
| 2.7% | 1,315 | `V8.Maglev.GraphBuilding`                |
| 2.7% | 1,315 | `V8.Maglev.PhiUntagging`                 |
| 2.7% | 1,315 | `V8.Maglev.DeadCodeMarking`              |
| 2.7% | 1,315 | `V8.Maglev.NodeProcessing`               |
| 2.7% | 1,315 | `V8.Maglev.RegisterAllocation`           |
| 2.7% | 1,315 | `V8.Maglev.CodeAssembly`                 |
| 2.7% | 1,315 | `V8.MaglevDestructBackground`            |
| 2.4% | 1,173 | `V8.FinalizeMaglevConcurrentCompilation` |
| 1.4% |   676 | `V8.MaglevTask`                          |
| 1.1% |   559 | `V8.DeoptimizeCode`                      |

##### Script

|     % | Count | Span                                       |
| ----: | ----: | ------------------------------------------ |
|  7.5% | 3,697 | `V8.BytecodeBudgetInterrupt`               |
|  2.9% | 1,431 | `V8.HandleInterrupts`                      |
|  2.9% | 1,417 | `V8.StackGuard`                            |
|  0.5% |   230 | `V8.BytecodeBudgetInterruptWithStackCheck` |
| <0.1% |     2 | `V8.Execute`                               |

##### Garbage collection

|     % | Count | Span                                           |
| ----: | ----: | ---------------------------------------------- |
|  0.1% |    41 | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
|  0.1% |    38 | `Evacuator::EvacuatePage`                      |
|  0.1% |    38 | `FullEvacuator::RawEvacuatePage`               |
|  0.1% |    37 | `RememberedSetUpdatingItem::Process`           |
|  0.1% |    35 | `LiveObjectVisitor::VisitMarkedObjectsNoFail`  |
| <0.1% |    15 | `Sweeper::ConcurrentMajorSweeper Finished`     |
| <0.1% |    13 | `V8.GC_MC_BACKGROUND_MARKING`                  |
| <0.1% |    13 | `ConcurrentMarking::RunMajor Finished`         |
| <0.1% |    10 | `V8.GC_BACKGROUND_SAFEPOINT`                   |
| <0.1% |    10 | `V8.GC_MC_BACKGROUND_SWEEPING`                 |
| <0.1% |     9 | `Parallel scavenge started`                    |
| <0.1% |     8 | `ClearStringTableJob started`                  |
| <0.1% |     6 | `Major concurrent marking rescheduled`         |
| <0.1% |     6 | `V8.GC_BACKGROUND_UNPARK`                      |
| <0.1% |     3 | `V8.GCDeoptMarkedAllocationSites`              |
| <0.1% |     3 | `V8.GC_MC_BACKGROUND_EVACUATE_COPY`            |
| <0.1% |     2 | `LiveObjectVisitor::VisitMarkedObjects`        |
| <0.1% |     1 | `Major concurrent marking started`             |
| <0.1% |     1 | `V8.GCHandleGCRequest`                         |
| <0.1% |     1 | `ClearTrivialWeakRefJob started`               |

##### Parsing

|     % | Count | Span               |
| ----: | ----: | ------------------ |
| 12.6% | 6,208 | `V8.PreParse`      |
|  5.4% | 2,671 | `V8.ParseFunction` |
| <0.1% |     2 | `V8.ParseProgram`  |

##### Garbage collection pause

|     % | Count | Span                                                     |
| ----: | ----: | -------------------------------------------------------- |
| <0.1% |    11 | `V8.GC_TIME_TO_SAFEPOINT`                                |
| <0.1% |    10 | `V8.GC_HEAP_PROLOGUE`                                    |
| <0.1% |    10 | `V8.GC_HEAP_PROLOGUE_SAFEPOINT`                          |
| <0.1% |    10 | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`                      |
| <0.1% |    10 | `V8.GC_HEAP_EPILOGUE_SAFEPOINT`                          |
| <0.1% |    10 | `V8.GC_HEAP_EPILOGUE`                                    |
| <0.1% |    10 | `V8.GC_HEAP_DUMP_STATISTICS`                             |
| <0.1% |    10 | `V8.GC_HEAP_EXTERNAL_EPILOGUE`                           |
| <0.1% |     9 | `MinorGC`                                                |
| <0.1% |     9 | `V8.GCScavenger`                                         |
| <0.1% |     9 | `V8.GC_SCAVENGER_SCAVENGE`                               |
| <0.1% |     9 | `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_IDENTIFY`  |
| <0.1% |     9 | `V8.GC_SCAVENGER_SCAVENGE_COLLECT_OLD_TO_NEW_PAGES`      |
| <0.1% |     9 | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`                |
| <0.1% |     9 | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`                         |
| <0.1% |     9 | `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_PROCESS`   |
| <0.1% |     9 | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`                      |
| <0.1% |     9 | `V8.GC_SCAVENGER_SCAVENGE_RESTORE_AND_QUARANTINE_PINNED` |
| <0.1% |     9 | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`                    |
| <0.1% |     9 | `V8.GC_SCAVENGER_RESIZE_NEW_SPACE`                       |

## Most frequent instants

### Count

Instants with the most occurrences recorded.

#### Categories

Categories accounting for at least 1.0% of instants.

##### Garbage collection

|     % | Count | Instant                            |
| ----: | ----: | ---------------------------------- |
| 43.5% |    10 | `V8.GCTraceGCNVP`                  |
| 43.5% |    10 | `V8.GC_Heap_Stats`                 |
|  4.3% |     1 | `V8.GCMarkCompactorSummary`        |
|  4.3% |     1 | `V8.GCMarkCompactorMarkingSummary` |
|  4.3% |     1 | `V8.GCSpeedSummary`                |

#### Threads

Threads with the largest contribution to each instant's count.

##### `V8.GCTraceGCNVP`

|      % | Count | Thread      |
| -----: | ----: | ----------- |
| 100.0% |    10 | `(unnamed)` |

##### `V8.GC_Heap_Stats`

|      % | Count | Thread      |
| -----: | ----: | ----------- |
| 100.0% |    10 | `(unnamed)` |

##### `V8.GCMarkCompactorSummary`

|      % | Count | Thread      |
| -----: | ----: | ----------- |
| 100.0% |     1 | `(unnamed)` |

##### `V8.GCMarkCompactorMarkingSummary`

|      % | Count | Thread      |
| -----: | ----: | ----------- |
| 100.0% |     1 | `(unnamed)` |

##### `V8.GCSpeedSummary`

|      % | Count | Thread      |
| -----: | ----: | ----------- |
| 100.0% |     1 | `(unnamed)` |

## Gauges

Gauges with the most readings. Means are weighted by how long each level lasted.

| Gauge                         | Readings |                 Min |     Mean |                 Max |    First |     Last | Trend                  |
| ----------------------------- | -------: | ------------------: | -------: | ------------------: | -------: | -------: | ---------------------- |
| `Heap used before collection` |       10 | 13.2 MiB at 107.3ms | 28.1 MiB | 48.7 MiB at 595.3ms | 13.2 MiB | 48.7 MiB | `···▁▁▁▂▂▃▃▄▄▄▇▇▇▇███` |
| `Heap used after collection`  |       10 | 12.5 MiB at 107.9ms | 24.2 MiB | 38.6 MiB at 529.0ms | 12.5 MiB | 21.4 MiB | `···▁▁▁▂▂▃▃▄▅▅▇▇██▃▃▃` |
