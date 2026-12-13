# Trace

Recorded 46,891 events over 756.6ms.

| Category                 |      % |    Time |  Count |
| ------------------------ | -----: | ------: | -----: |
| Compilation              | 115.5% | 874.1ms | 31,072 |
| Script                   |  58.7% | 444.1ms |  6,273 |
| Garbage collection       |  39.9% | 301.7ms |    131 |
| Parsing                  |  17.8% | 134.5ms |  8,881 |
| Garbage collection pause |   7.6% |  57.2ms |    529 |
| Other                    |   0.1% |   0.6ms |      5 |

Threads run concurrently, so percentages can sum to more than 100%.

## Threads

Threads with the most time in spans.

|      % |  Time |  Count | Thread      |
| -----: | ----: | -----: | ----------- |
| 239.5% | 1.81s | 46,891 | `(unnamed)` |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|     % |    Time | Count |    Mean |     Max | Span                                           |
| ----: | ------: | ----: | ------: | ------: | ---------------------------------------------- |
| 55.0% | 416.4ms |     2 | 208.2ms | 403.7ms | `V8.Execute`                                   |
| 31.2% | 236.0ms |   115 |   2.1ms |  19.8ms | `V8.OptimizeBackground`                        |
| 23.1% | 174.6ms | 1,296 |   0.1ms |   7.7ms | `V8.Maglev.GraphBuilding`                      |
| 15.0% | 113.6ms | 1,296 |   0.1ms |   2.8ms | `V8.Maglev.CodeAssembly`                       |
| 14.8% | 112.3ms |    33 |   3.4ms |  12.3ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
| 11.3% |  85.3ms |    11 |   7.8ms |  18.0ms | `V8.GC_BACKGROUND_SAFEPOINT`                   |
|  9.5% |  71.5ms | 6,208 |  11.5µs |  18.0ms | `V8.PreParse`                                  |
|  6.5% |  49.5ms |    18 |   2.8ms |   9.4ms | `V8.GC_MC_BACKGROUND_MARKING`                  |
|  6.4% |  48.7ms |     6 |   8.1ms |  15.8ms | `V8.GC_BACKGROUND_UNPARK`                      |
|  5.8% |  43.7ms | 1,296 |  33.7µs |   8.0ms | `V8.MaglevBackground`                          |
|  5.5% |  41.9ms | 1,296 |  32.3µs |  12.9ms | `V8.MaglevDestructBackground`                  |
|  5.4% |  41.0ms |    10 |   4.1ms |  12.7ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`            |
|  5.2% |  39.7ms | 2,671 |  14.9µs |   7.5ms | `V8.ParseFunction`                             |
|  4.7% |  35.4ms |    88 |   0.4ms |  16.7ms | `V8.TurbofanTask`                              |
|  3.9% |  29.8ms | 1,296 |  23.0µs |   1.8ms | `V8.Maglev.RegisterAllocation`                 |
|  3.5% |  26.3ms |   406 |   0.1ms |   7.4ms | `V8.MaglevTask`                                |
|  3.3% |  24.6ms | 2,869 |   8.6µs |   7.0ms | `V8.CompileIgnition`                           |
|  3.1% |  23.3ms | 3,780 |   6.2µs |   4.4ms | `FlushInstructionCache`                        |
|  3.1% |  23.3ms |     2 |  11.6ms |  23.2ms | `V8.ParseProgram`                              |
|  2.7% |  20.4ms | 2,673 |   7.6µs |   0.9ms | `V8.CompileCode`                               |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % |    Time | Count |   Mean |    Max | Span                                     |
| ----: | ------: | ----: | -----: | -----: | ---------------------------------------- |
| 31.2% | 236.0ms |   115 |  2.1ms | 19.8ms | `V8.OptimizeBackground`                  |
| 23.1% | 174.6ms | 1,296 |  0.1ms |  7.7ms | `V8.Maglev.GraphBuilding`                |
| 15.0% | 113.6ms | 1,296 |  0.1ms |  2.8ms | `V8.Maglev.CodeAssembly`                 |
|  5.8% |  43.7ms | 1,296 | 33.7µs |  8.0ms | `V8.MaglevBackground`                    |
|  5.5% |  41.9ms | 1,296 | 32.3µs | 12.9ms | `V8.MaglevDestructBackground`            |
|  4.7% |  35.4ms |    88 |  0.4ms | 16.7ms | `V8.TurbofanTask`                        |
|  3.9% |  29.8ms | 1,296 | 23.0µs |  1.8ms | `V8.Maglev.RegisterAllocation`           |
|  3.5% |  26.3ms |   406 |  0.1ms |  7.4ms | `V8.MaglevTask`                          |
|  3.3% |  24.6ms | 2,869 |  8.6µs |  7.0ms | `V8.CompileIgnition`                     |
|  3.1% |  23.3ms | 3,780 |  6.2µs |  4.4ms | `FlushInstructionCache`                  |
|  2.7% |  20.4ms | 2,673 |  7.6µs |  0.9ms | `V8.CompileCode`                         |
|  2.1% |  16.2ms | 1,296 | 12.5µs |  4.7ms | `V8.Maglev.DeadCodeMarking`              |
|  2.1% |  15.8ms | 1,296 | 12.2µs |  0.5ms | `V8.Maglev.NodeProcessing`               |
|  1.9% |  14.5ms | 2,869 |  5.1µs |  6.2ms | `V8.CompileIgnitionFinalization`         |
|  1.4% |  10.7ms | 1,296 |  8.2µs |  1.5ms | `V8.MaglevConcurrentFinalize`            |
|  1.4% |  10.5ms | 1,006 | 10.4µs |  4.5ms | `V8.FinalizeMaglevConcurrentCompilation` |
|  0.9% |   6.4ms | 1,296 |  5.0µs |  2.9ms | `V8.Maglev.CodeGeneration`               |
|  0.7% |   5.1ms |   578 |  8.8µs |  0.7ms | `V8.DeoptimizeCode`                      |
|  0.7% |   4.9ms | 1,296 |  3.8µs |  0.1ms | `V8.Maglev.CommittingDependencies`       |
|  0.5% |   3.5ms |   342 | 10.4µs |  0.1ms | `V8.Maglev.Truncation`                   |

##### Script

|     % |    Time | Count |    Mean |     Max | Span                                       |
| ----: | ------: | ----: | ------: | ------: | ------------------------------------------ |
| 55.0% | 416.4ms |     2 | 208.2ms | 403.7ms | `V8.Execute`                               |
|  2.0% |  15.4ms | 3,630 |   4.2µs |   3.6ms | `V8.BytecodeBudgetInterrupt`               |
|  1.0% |   7.4ms | 1,210 |   6.1µs |   3.8ms | `V8.HandleInterrupts`                      |
|  0.6% |   4.3ms | 1,202 |   3.6µs |   0.8ms | `V8.StackGuard`                            |
|  0.1% |   0.6ms |   229 |   2.7µs |  27.0µs | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### Garbage collection

|     % |    Time | Count |   Mean |    Max | Span                                            |
| ----: | ------: | ----: | -----: | -----: | ----------------------------------------------- |
| 14.8% | 112.3ms |    33 |  3.4ms | 12.3ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL`  |
| 11.3% |  85.3ms |    11 |  7.8ms | 18.0ms | `V8.GC_BACKGROUND_SAFEPOINT`                    |
|  6.5% |  49.5ms |    18 |  2.8ms |  9.4ms | `V8.GC_MC_BACKGROUND_MARKING`                   |
|  6.4% |  48.7ms |     6 |  8.1ms | 15.8ms | `V8.GC_BACKGROUND_UNPARK`                       |
|  0.7% |   5.6ms |     3 |  1.9ms |  2.8ms | `V8.GC_MC_BACKGROUND_SWEEPING`                  |
|  0.3% |   2.4ms |    29 |  0.1ms |  0.2ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail`   |
| <0.1% |   0.4ms |    40 |  9.0µs | 48.0µs | `RememberedSetUpdatingItem::Process`            |
| <0.1% |   0.1ms |     3 | 30.3µs | 48.0µs | `V8.GCDeoptMarkedAllocationSites`               |
| <0.1% |   0.1ms |    32 |  1.6µs | 16.0µs | `FullEvacuator::RawEvacuatePage`                |
| <0.1% |  36.0µs |    26 |  1.4µs | 21.0µs | `Major concurrent marking rescheduled`          |
| <0.1% |  34.0µs |    18 |  1.9µs |  7.0µs | `ConcurrentMarking::RunMajor Finished`          |
| <0.1% |  34.0µs |     4 |  8.5µs | 20.0µs | `LiveObjectVisitor::VisitMarkedObjects`         |
| <0.1% |  32.0µs |     1 | 32.0µs | 32.0µs | `MarkCompactCollector::EvacuatePagesInParallel` |
| <0.1% |  28.0µs |    32 |  0.9µs |  2.0µs | `Evacuator::EvacuatePage`                       |
| <0.1% |  28.0µs |    15 |  1.9µs | 14.0µs | `Sweeper::ConcurrentMajorSweeper Finished`      |
| <0.1% |   7.0µs |     9 |  0.8µs |  1.0µs | `Parallel scavenge started`                     |
| <0.1% |   6.0µs |     8 |  0.8µs |  1.0µs | `ClearStringTableJob started`                   |
| <0.1% |   5.0µs |     1 |  5.0µs |  5.0µs | `V8.GCHandleGCRequest`                          |
| <0.1% |   1.0µs |     1 |  1.0µs |  1.0µs | `Major concurrent marking started`              |
| <0.1% |   1.0µs |     1 |  1.0µs |  1.0µs | `PointersUpdatingJob started`                   |

##### Parsing

|    % |   Time | Count |   Mean |    Max | Span               |
| ---: | -----: | ----: | -----: | -----: | ------------------ |
| 9.5% | 71.5ms | 6,208 | 11.5µs | 18.0ms | `V8.PreParse`      |
| 5.2% | 39.7ms | 2,671 | 14.9µs |  7.5ms | `V8.ParseFunction` |
| 3.1% | 23.3ms |     2 | 11.6ms | 23.2ms | `V8.ParseProgram`  |

##### Garbage collection pause

|     % |   Time | Count |   Mean |    Max | Span                                                |
| ----: | -----: | ----: | -----: | -----: | --------------------------------------------------- |
|  5.4% | 41.0ms |    10 |  4.1ms | 12.7ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`                 |
|  0.4% |  2.7ms |     9 |  0.3ms |  1.2ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`           |
|  0.3% |  2.0ms |     1 |  2.0ms |  2.0ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`               |
|  0.2% |  1.7ms |    11 |  0.2ms |  0.7ms | `V8.GC_TIME_TO_SAFEPOINT`                           |
|  0.1% |  1.1ms |     9 |  0.1ms |  0.4ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`                    |
|  0.1% |  0.8ms |    25 | 33.0µs |  0.1ms | `V8.GC_MC_INCREMENTAL`                              |
|  0.1% |  0.7ms |     9 |  0.1ms |  0.1ms | `MinorGC`                                           |
|  0.1% |  0.5ms |     9 |  0.1ms |  0.1ms | `V8.GC_SCAVENGER_SCAVENGE`                          |
|  0.1% |  0.4ms |     9 | 48.0µs |  0.1ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`                 |
|  0.1% |  0.4ms |     8 |  0.1ms |  0.1ms | `V8.GC_MC_CLEAR_STRING_TABLE`                       |
| <0.1% |  0.4ms |     9 | 39.7µs |  0.1ms | `V8.GCScavenger`                                    |
| <0.1% |  0.3ms |     1 |  0.3ms |  0.3ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_TO_NEW_ROOTS`    |
| <0.1% |  0.2ms |     1 |  0.2ms |  0.2ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_POINTER_TABLES`  |
| <0.1% |  0.2ms |     1 |  0.2ms |  0.2ms | `V8.GC_MC_INCREMENTAL_START`                        |
| <0.1% |  0.2ms |     3 |  0.1ms |  0.1ms | `V8.GC_MC_MARK_ROOTS`                               |
| <0.1% |  0.1ms |     1 |  0.1ms |  0.1ms | `V8.GC_MC_CLEAR_WEAK_REFERENCES_TRIVIAL`            |
| <0.1% |  0.1ms |     9 | 13.7µs | 21.0µs | `V8.GC_SCAVENGER_SCAVENGE_COLLECT_OLD_TO_NEW_PAGES` |
| <0.1% |  0.1ms |     9 | 11.6µs | 31.0µs | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`               |
| <0.1% |  0.1ms |     8 | 11.9µs |  0.1ms | `V8.GC_MC_SWEEP`                                    |
| <0.1% |  0.1ms |     1 |  0.1ms |  0.1ms | `V8.GC_MC_MARK`                                     |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `V8.Execute`

|    % |   Time | Count |   Mean |    Max | Parent       |
| ---: | -----: | ----: | -----: | -----: | ------------ |
| 3.0% | 12.7ms |     1 | 12.7ms | 12.7ms | `V8.Execute` |

##### `V8.OptimizeBackground`

|      % |    Time | Count |  Mean |    Max | Parent            |
| -----: | ------: | ----: | ----: | -----: | ----------------- |
| 100.0% | 236.0ms |   115 | 2.1ms | 19.8ms | `V8.TurbofanTask` |

##### `V8.Maglev.GraphBuilding`

|      % |    Time | Count |  Mean |   Max | Parent                |
| -----: | ------: | ----: | ----: | ----: | --------------------- |
| 100.0% | 174.6ms | 1,296 | 0.1ms | 7.7ms | `V8.MaglevBackground` |

##### `V8.Maglev.CodeAssembly`

|      % |    Time | Count |  Mean |   Max | Parent                |
| -----: | ------: | ----: | ----: | ----: | --------------------- |
| 100.0% | 113.6ms | 1,296 | 0.1ms | 2.8ms | `V8.MaglevBackground` |

##### `V8.GC_BACKGROUND_SAFEPOINT`

|     % |   Time | Count |   Mean |    Max | Parent                    |
| ----: | -----: | ----: | -----: | -----: | ------------------------- |
| 58.3% | 49.8ms |     6 |  8.3ms | 17.8ms | `V8.Maglev.GraphBuilding` |
| 23.5% | 20.1ms |     2 | 10.0ms | 18.0ms | `V8.OptimizeBackground`   |
|  9.2% |  7.8ms |     2 |  3.9ms |  5.8ms | `V8.Maglev.CodeAssembly`  |

##### `V8.PreParse`

|      % |   Time | Count |   Mean |    Max | Parent            |
| -----: | -----: | ----: | -----: | -----: | ----------------- |
| 100.0% | 71.5ms | 6,208 | 11.5µs | 18.0ms | `V8.ParseProgram` |

##### `V8.GC_BACKGROUND_UNPARK`

|     % |   Time | Count |   Mean |    Max | Parent                     |
| ----: | -----: | ----: | -----: | -----: | -------------------------- |
| 32.4% | 15.8ms |     1 | 15.8ms | 15.8ms | `V8.Maglev.NodeProcessing` |
| 29.3% | 14.3ms |     1 | 14.3ms | 14.3ms | `V8.MaglevBackground`      |
| 25.4% | 12.4ms |     3 |  4.1ms |  5.7ms | `V8.OptimizeBackground`    |
| 12.8% |  6.3ms |     1 |  6.3ms |  6.3ms | `V8.Maglev.CodeAssembly`   |

##### `V8.MaglevBackground`

|      % |   Time | Count |   Mean |   Max | Parent          |
| -----: | -----: | ----: | -----: | ----: | --------------- |
| 100.0% | 43.7ms | 1,296 | 33.7µs | 8.0ms | `V8.MaglevTask` |

##### `V8.MaglevDestructBackground`

|      % |   Time | Count |   Mean |    Max | Parent          |
| -----: | -----: | ----: | -----: | -----: | --------------- |
| 100.0% | 41.9ms | 1,296 | 32.3µs | 12.9ms | `V8.MaglevTask` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`

|      % |   Time | Count |  Mean |    Max | Parent                                    |
| -----: | -----: | ----: | ----: | -----: | ----------------------------------------- |
| 100.0% | 41.0ms |    10 | 4.1ms | 12.7ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |

##### `V8.ParseFunction`

|      % |   Time | Count |   Mean |   Max | Parent           |
| -----: | -----: | ----: | -----: | ----: | ---------------- |
| 100.0% | 39.7ms | 2,671 | 14.9µs | 7.5ms | `V8.CompileCode` |

##### `V8.Maglev.RegisterAllocation`

|      % |   Time | Count |   Mean |   Max | Parent                |
| -----: | -----: | ----: | -----: | ----: | --------------------- |
| 100.0% | 29.8ms | 1,296 | 23.0µs | 1.8ms | `V8.MaglevBackground` |

##### `V8.CompileIgnition`

|     % |   Time | Count |   Mean |   Max | Parent           |
| ----: | -----: | ----: | -----: | ----: | ---------------- |
| 67.0% | 16.5ms | 2,672 |  6.2µs | 0.3ms | `V8.CompileCode` |
| 33.0% |  8.1ms |   197 | 41.3µs | 7.0ms | `V8.Compile`     |

##### `FlushInstructionCache`

|     % |   Time | Count |  Mean |   Max | Parent                          |
| ----: | -----: | ----: | ----: | ----: | ------------------------------- |
| 33.8% |  7.9ms | 1,296 | 6.1µs | 3.9ms | `V8.Maglev.CodeAssembly`        |
|  0.8% |  0.2ms |   114 | 1.6µs | 9.0µs | `V8.OptimizeConcurrentFinalize` |
|  0.2% | 47.0µs |    24 | 2.0µs | 3.0µs | `V8.Execute`                    |

##### `V8.ParseProgram`

|      % |   Time | Count |   Mean |    Max | Parent           |
| -----: | -----: | ----: | -----: | -----: | ---------------- |
| 100.0% | 23.3ms |     2 | 11.6ms | 23.2ms | `V8.CompileCode` |

##### `V8.CompileCode`

|     % |   Time | Count |   Mean |   Max | Parent             |
| ----: | -----: | ----: | -----: | ----: | ------------------ |
| 99.6% | 20.4ms | 2,671 |  7.6µs | 0.9ms | `V8.Execute`       |
|  0.4% |  0.1ms |     2 | 37.0µs | 0.1ms | `V8.CompileScript` |

##### `V8.Maglev.DeadCodeMarking`

|      % |   Time | Count |   Mean |   Max | Parent                |
| -----: | -----: | ----: | -----: | ----: | --------------------- |
| 100.0% | 16.2ms | 1,296 | 12.5µs | 4.7ms | `V8.MaglevBackground` |

##### `V8.Maglev.NodeProcessing`

|      % |   Time | Count |   Mean |   Max | Parent                |
| -----: | -----: | ----: | -----: | ----: | --------------------- |
| 100.0% | 15.8ms | 1,296 | 12.2µs | 0.5ms | `V8.MaglevBackground` |

##### `V8.BytecodeBudgetInterrupt`

|      % |   Time | Count |  Mean |   Max | Parent       |
| -----: | -----: | ----: | ----: | ----: | ------------ |
| 100.0% | 15.4ms | 3,630 | 4.2µs | 3.6ms | `V8.Execute` |

##### `V8.CompileIgnitionFinalization`

|     % |  Time | Count |   Mean |   Max | Parent               |
| ----: | ----: | ----: | -----: | ----: | -------------------- |
| 55.2% | 8.0ms | 2,672 |  3.0µs | 2.9ms | `V8.CompileCode`     |
| 44.8% | 6.5ms |   191 | 34.1µs | 6.2ms | `V8.Compile`         |
|  0.0% |   0ms |     6 |    0ms |   0ms | `V8.CompileIgnition` |

##### `V8.MaglevConcurrentFinalize`

|      % |   Time | Count |  Mean |   Max | Parent                                   |
| -----: | -----: | ----: | ----: | ----: | ---------------------------------------- |
| 100.0% | 10.7ms | 1,296 | 8.2µs | 1.5ms | `V8.FinalizeMaglevConcurrentCompilation` |

##### `V8.FinalizeMaglevConcurrentCompilation`

|      % |   Time | Count |   Mean |   Max | Parent                |
| -----: | -----: | ----: | -----: | ----: | --------------------- |
| 100.0% | 10.5ms | 1,006 | 10.4µs | 4.5ms | `V8.HandleInterrupts` |

##### `V8.HandleInterrupts`

|     % |  Time | Count |  Mean |   Max | Parent                                     |
| ----: | ----: | ----: | ----: | ----: | ------------------------------------------ |
| 99.9% | 7.4ms | 1,202 | 6.1µs | 3.8ms | `V8.StackGuard`                            |
|  0.1% | 8.0µs |     7 | 1.1µs | 2.0µs | `V8.Execute`                               |
| <0.1% | 2.0µs |     1 | 2.0µs | 2.0µs | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### `V8.Maglev.CodeGeneration`

|      % |  Time | Count |  Mean |   Max | Parent                             |
| -----: | ----: | ----: | ----: | ----: | ---------------------------------- |
| 100.0% | 6.4ms | 1,198 | 5.4µs | 2.9ms | `V8.MaglevConcurrentFinalize`      |
|   0.0% |   0ms |    98 |   0ms |   0ms | `V8.Maglev.CommittingDependencies` |

##### `V8.DeoptimizeCode`

|      % |  Time | Count |  Mean |   Max | Parent       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 5.1ms |   578 | 8.8µs | 0.7ms | `V8.Execute` |

##### `V8.Maglev.CommittingDependencies`

|      % |  Time | Count |  Mean |   Max | Parent                        |
| -----: | ----: | ----: | ----: | ----: | ----------------------------- |
| 100.0% | 4.9ms | 1,294 | 3.8µs | 0.1ms | `V8.MaglevConcurrentFinalize` |
|   0.0% |   0ms |     2 |   0ms |   0ms | `V8.Maglev.CodeGeneration`    |

##### `V8.StackGuard`

|      % |  Time | Count |  Mean |   Max | Parent       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 4.3ms | 1,202 | 3.6µs | 0.8ms | `V8.Execute` |

##### `V8.Maglev.Truncation`

|      % |  Time | Count |   Mean |   Max | Parent                |
| -----: | ----: | ----: | -----: | ----: | --------------------- |
| 100.0% | 3.5ms |   342 | 10.4µs | 0.1ms | `V8.MaglevBackground` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`

|      % |  Time | Count |  Mean |   Max | Parent                     |
| -----: | ----: | ----: | ----: | ----: | -------------------------- |
| 100.0% | 2.7ms |     9 | 0.3ms | 1.2ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `LiveObjectVisitor::VisitMarkedObjectsNoFail`

|     % |   Time | Count |  Mean |    Max | Parent                           |
| ----: | -----: | ----: | ----: | -----: | -------------------------------- |
| 99.3% |  2.4ms |    27 | 0.1ms |  0.2ms | `FullEvacuator::RawEvacuatePage` |
|  0.7% | 17.0µs |     2 | 8.5µs | 12.0µs | `V8.GC_MC_EVACUATE_COPY`         |

##### `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`

|      % |  Time | Count |  Mean |   Max | Parent          |
| -----: | ----: | ----: | ----: | ----: | --------------- |
| 100.0% | 2.0ms |     1 | 2.0ms | 2.0ms | `V8.GC_MC_MARK` |

##### `V8.GC_TIME_TO_SAFEPOINT`

|     % |  Time | Count |  Mean |   Max | Parent                |
| ----: | ----: | ----: | ----: | ----: | --------------------- |
| 91.7% | 1.6ms |     9 | 0.2ms | 0.7ms | `V8.GCScavenger`      |
|  8.3% | 0.1ms |     1 | 0.1ms | 0.1ms | `V8.HandleInterrupts` |
|  0.0% |   0ms |     1 |   0ms |   0ms | `V8.GCFinalizeMC`     |

##### `V8.GC_SCAVENGER_SCAVENGE_ROOTS`

|      % |  Time | Count |  Mean |   Max | Parent                                    |
| -----: | ----: | ----: | ----: | ----: | ----------------------------------------- |
| 100.0% | 1.1ms |     9 | 0.1ms | 0.4ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |

##### `V8.GC_MC_INCREMENTAL`

|      % |  Time | Count |   Mean |   Max | Parent                    |
| -----: | ----: | ----: | -----: | ----: | ------------------------- |
| 100.0% | 0.8ms |    25 | 33.0µs | 0.1ms | `V8.GCIncrementalMarking` |

##### `MinorGC`

|      % |  Time | Count |  Mean |   Max | Parent       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 0.7ms |     9 | 0.1ms | 0.1ms | `V8.Execute` |

##### `V8.BytecodeBudgetInterruptWithStackCheck`

|      % |  Time | Count |  Mean |    Max | Parent       |
| -----: | ----: | ----: | ----: | -----: | ------------ |
| 100.0% | 0.6ms |   229 | 2.7µs | 27.0µs | `V8.Execute` |

##### `V8.GC_SCAVENGER_SCAVENGE`

|      % |  Time | Count |  Mean |   Max | Parent           |
| -----: | ----: | ----: | ----: | ----: | ---------------- |
| 100.0% | 0.5ms |     9 | 0.1ms | 0.1ms | `V8.GCScavenger` |

##### `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`

|      % |  Time | Count |   Mean |   Max | Parent                     |
| -----: | ----: | ----: | -----: | ----: | -------------------------- |
| 100.0% | 0.4ms |     9 | 48.0µs | 0.1ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_MC_CLEAR_STRING_TABLE`

|      % |  Time | Count |  Mean |   Max | Parent                    |
| -----: | ----: | ----: | ----: | ----: | ------------------------- |
| 100.0% | 0.4ms |     8 | 0.1ms | 0.1ms | `V8.GC_MC_CLEAR_JOIN_JOB` |

##### `RememberedSetUpdatingItem::Process`

|      % |  Time | Count |  Mean |    Max | Parent                                       |
| -----: | ----: | ----: | ----: | -----: | -------------------------------------------- |
| 100.0% | 0.4ms |    40 | 9.0µs | 48.0µs | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_PARALLEL` |

##### `V8.GCScavenger`

|      % |  Time | Count |   Mean |   Max | Parent    |
| -----: | ----: | ----: | -----: | ----: | --------- |
| 100.0% | 0.4ms |     9 | 39.7µs | 0.1ms | `MinorGC` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS_TO_NEW_ROOTS`

|      % |  Time | Count |  Mean |   Max | Parent                              |
| -----: | ----: | ----: | ----: | ----: | ----------------------------------- |
| 100.0% | 0.3ms |     1 | 0.3ms | 0.3ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS_POINTER_TABLES`

|      % |  Time | Count |  Mean |   Max | Parent                              |
| -----: | ----: | ----: | ----: | ----: | ----------------------------------- |
| 100.0% | 0.2ms |     1 | 0.2ms | 0.2ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS` |

##### `V8.GC_MC_INCREMENTAL_START`

|      % |  Time | Count |  Mean |   Max | Parent                |
| -----: | ----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 0.2ms |     1 | 0.2ms | 0.2ms | `V8.HandleInterrupts` |

##### `V8.GC_MC_MARK_ROOTS`

|     % |  Time | Count |   Mean |   Max | Parent                       |
| ----: | ----: | ----: | -----: | ----: | ---------------------------- |
| 50.3% | 0.1ms |     2 | 39.0µs | 0.1ms | `V8.GC_MC_MARK`              |
| 49.7% | 0.1ms |     1 |  0.1ms | 0.1ms | `V8.GC_MC_INCREMENTAL_START` |

##### `V8.GC_MC_CLEAR_WEAK_REFERENCES_TRIVIAL`

|      % |  Time | Count |  Mean |   Max | Parent                    |
| -----: | ----: | ----: | ----: | ----: | ------------------------- |
| 100.0% | 0.1ms |     1 | 0.1ms | 0.1ms | `V8.GC_MC_CLEAR_JOIN_JOB` |

##### `V8.GC_SCAVENGER_SCAVENGE_COLLECT_OLD_TO_NEW_PAGES`

|      % |  Time | Count |   Mean |    Max | Parent                     |
| -----: | ----: | ----: | -----: | -----: | -------------------------- |
| 100.0% | 0.1ms |     9 | 13.7µs | 21.0µs | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`

|      % |  Time | Count |   Mean |    Max | Parent                     |
| -----: | ----: | ----: | -----: | -----: | -------------------------- |
| 100.0% | 0.1ms |     9 | 11.6µs | 31.0µs | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_MC_SWEEP`

|     % |   Time | Count |   Mean |    Max | Parent                                        |
| ----: | -----: | ----: | -----: | -----: | --------------------------------------------- |
| 60.0% |  0.1ms |     2 | 28.5µs |  0.1ms | `V8.GCFinalizeMC`                             |
| 25.3% | 24.0µs |     1 | 24.0µs | 24.0µs | `LiveObjectVisitor::VisitMarkedObjects`       |
| 13.7% | 13.0µs |     4 |  3.3µs |  4.0µs | `LiveObjectVisitor::VisitMarkedObjectsNoFail` |
|  1.1% |  1.0µs |     1 |  1.0µs |  1.0µs | `V8.GC_MC_COMPLETE_SWEEPING`                  |

##### `V8.GCDeoptMarkedAllocationSites`

|      % |  Time | Count |   Mean |    Max | Parent                |
| -----: | ----: | ----: | -----: | -----: | --------------------- |
| 100.0% | 0.1ms |     3 | 30.3µs | 48.0µs | `V8.HandleInterrupts` |

##### `V8.GC_MC_MARK`

|      % |  Time | Count |  Mean |   Max | Parent            |
| -----: | ----: | ----: | ----: | ----: | ----------------- |
| 100.0% | 0.1ms |     1 | 0.1ms | 0.1ms | `V8.GCFinalizeMC` |

##### `FullEvacuator::RawEvacuatePage`

|      % |  Time | Count |  Mean |    Max | Parent                    |
| -----: | ----: | ----: | ----: | -----: | ------------------------- |
| 100.0% | 0.1ms |    32 | 1.6µs | 16.0µs | `Evacuator::EvacuatePage` |

##### `Major concurrent marking rescheduled`

|     % |   Time | Count |  Mean |    Max | Parent                                         |
| ----: | -----: | ----: | ----: | -----: | ---------------------------------------------- |
| 94.4% | 34.0µs |    24 | 1.4µs | 21.0µs | `V8.GC_MC_INCREMENTAL`                         |
|  2.8% |  1.0µs |     1 | 1.0µs |  1.0µs | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`          |
|  2.8% |  1.0µs |     1 | 1.0µs |  1.0µs | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING` |

##### `ConcurrentMarking::RunMajor Finished`

|      % |   Time | Count |  Mean |   Max | Parent                        |
| -----: | -----: | ----: | ----: | ----: | ----------------------------- |
| 100.0% | 34.0µs |    18 | 1.9µs | 7.0µs | `V8.GC_MC_BACKGROUND_MARKING` |

##### `LiveObjectVisitor::VisitMarkedObjects`

|      % |   Time | Count |  Mean |    Max | Parent                           |
| -----: | -----: | ----: | ----: | -----: | -------------------------------- |
| 100.0% | 34.0µs |     4 | 8.5µs | 20.0µs | `FullEvacuator::RawEvacuatePage` |

##### `MarkCompactCollector::EvacuatePagesInParallel`

|      % |   Time | Count |   Mean |    Max | Parent                   |
| -----: | -----: | ----: | -----: | -----: | ------------------------ |
| 100.0% | 32.0µs |     1 | 32.0µs | 32.0µs | `V8.GC_MC_EVACUATE_COPY` |

##### `Evacuator::EvacuatePage`

|      % |   Time | Count |  Mean |   Max | Parent                            |
| -----: | -----: | ----: | ----: | ----: | --------------------------------- |
| 100.0% | 28.0µs |    32 | 0.9µs | 2.0µs | `V8.GC_MC_EVACUATE_COPY_PARALLEL` |

##### `Sweeper::ConcurrentMajorSweeper Finished`

|      % |   Time | Count |  Mean |    Max | Parent                         |
| -----: | -----: | ----: | ----: | -----: | ------------------------------ |
| 100.0% | 28.0µs |    15 | 1.9µs | 14.0µs | `V8.GC_MC_BACKGROUND_SWEEPING` |

##### `Parallel scavenge started`

|      % |  Time | Count |  Mean |   Max | Parent                                    |
| -----: | ----: | ----: | ----: | ----: | ----------------------------------------- |
| 100.0% | 7.0µs |     9 | 0.8µs | 1.0µs | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |

##### `ClearStringTableJob started`

|      % |  Time | Count |  Mean |   Max | Parent           |
| -----: | ----: | ----: | ----: | ----: | ---------------- |
| 100.0% | 6.0µs |     8 | 0.8µs | 1.0µs | `V8.GC_MC_CLEAR` |

##### `V8.GCHandleGCRequest`

|      % |  Time | Count |  Mean |   Max | Parent                |
| -----: | ----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 5.0µs |     1 | 5.0µs | 5.0µs | `V8.HandleInterrupts` |

##### `Major concurrent marking started`

|      % |  Time | Count |  Mean |   Max | Parent                       |
| -----: | ----: | ----: | ----: | ----: | ---------------------------- |
| 100.0% | 1.0µs |     1 | 1.0µs | 1.0µs | `V8.GC_MC_INCREMENTAL_START` |

##### `PointersUpdatingJob started`

|      % |  Time | Count |  Mean |   Max | Parent                                         |
| -----: | ----: | ----: | ----: | ----: | ---------------------------------------------- |
| 100.0% | 1.0µs |     1 | 1.0µs | 1.0µs | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_SLOTS_MAIN` |

### Total time

Thread spans with the most time, including child spans.

|     % |    Time | Count |    Mean |     Max | Span                                           |
| ----: | ------: | ----: | ------: | ------: | ---------------------------------------------- |
| 99.1% | 749.8ms |     2 | 374.9ms | 749.8ms | `V8.Execute`                                   |
| 75.0% | 567.3ms |   406 |   1.4ms |  37.5ms | `V8.MaglevTask`                                |
| 66.0% | 499.1ms | 1,296 |   0.4ms |  18.4ms | `V8.MaglevBackground`                          |
| 40.2% | 303.9ms |    88 |   3.5ms |  37.8ms | `V8.TurbofanTask`                              |
| 35.5% | 268.4ms |   115 |   2.3ms |  37.8ms | `V8.OptimizeBackground`                        |
| 29.7% | 224.4ms | 1,296 |   0.2ms |  18.2ms | `V8.Maglev.GraphBuilding`                      |
| 25.8% | 195.6ms | 2,673 |   0.1ms | 110.6ms | `V8.CompileCode`                               |
| 17.9% | 135.6ms | 1,296 |   0.1ms |   6.5ms | `V8.Maglev.CodeAssembly`                       |
| 14.9% | 112.6ms |     2 |  56.3ms | 112.2ms | `V8.ScriptCompiler`                            |
| 14.9% | 112.4ms |     2 |  56.2ms | 112.0ms | `V8.CompileScript`                             |
| 14.8% | 112.3ms |    33 |   3.4ms |  12.3ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
| 12.5% |  94.8ms |     2 |  47.4ms |  94.7ms | `V8.ParseProgram`                              |
| 11.3% |  85.3ms |    11 |   7.8ms |  18.0ms | `V8.GC_BACKGROUND_SAFEPOINT`                   |
|  9.5% |  71.5ms | 6,208 |  11.5µs |  18.0ms | `V8.PreParse`                                  |
|  7.7% |  58.6ms | 1,202 |  48.8µs |   6.9ms | `V8.StackGuard`                                |
|  7.2% |  54.4ms | 1,210 |  45.0µs |   6.9ms | `V8.HandleInterrupts`                          |
|  6.5% |  49.6ms |    18 |   2.8ms |   9.4ms | `V8.GC_MC_BACKGROUND_MARKING`                  |
|  6.5% |  48.8ms |     9 |   5.4ms |  14.8ms | `MinorGC`                                      |
|  6.4% |  48.7ms |     6 |   8.1ms |  15.8ms | `V8.GC_BACKGROUND_UNPARK`                      |
|  6.4% |  48.1ms |     9 |   5.3ms |  14.8ms | `V8.GCScavenger`                               |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % |    Time | Count |   Mean |     Max | Span                                     |
| ----: | ------: | ----: | -----: | ------: | ---------------------------------------- |
| 75.0% | 567.3ms |   406 |  1.4ms |  37.5ms | `V8.MaglevTask`                          |
| 66.0% | 499.1ms | 1,296 |  0.4ms |  18.4ms | `V8.MaglevBackground`                    |
| 40.2% | 303.9ms |    88 |  3.5ms |  37.8ms | `V8.TurbofanTask`                        |
| 35.5% | 268.4ms |   115 |  2.3ms |  37.8ms | `V8.OptimizeBackground`                  |
| 29.7% | 224.4ms | 1,296 |  0.2ms |  18.2ms | `V8.Maglev.GraphBuilding`                |
| 25.8% | 195.6ms | 2,673 |  0.1ms | 110.6ms | `V8.CompileCode`                         |
| 17.9% | 135.6ms | 1,296 |  0.1ms |   6.5ms | `V8.Maglev.CodeAssembly`                 |
| 14.9% | 112.4ms |     2 | 56.2ms | 112.0ms | `V8.CompileScript`                       |
|  5.5% |  41.9ms | 1,296 | 32.3µs |  12.9ms | `V8.MaglevDestructBackground`            |
|  4.3% |  32.5ms | 1,006 | 32.3µs |   4.6ms | `V8.FinalizeMaglevConcurrentCompilation` |
|  4.2% |  31.6ms | 1,296 | 24.4µs |  15.8ms | `V8.Maglev.NodeProcessing`               |
|  3.9% |  29.8ms | 1,296 | 23.0µs |   1.8ms | `V8.Maglev.RegisterAllocation`           |
|  3.3% |  24.6ms | 2,869 |  8.6µs |   7.0ms | `V8.CompileIgnition`                     |
|  3.1% |  23.3ms | 3,780 |  6.2µs |   4.4ms | `FlushInstructionCache`                  |
|  2.9% |  22.0ms | 1,296 | 17.0µs |   2.9ms | `V8.MaglevConcurrentFinalize`            |
|  2.1% |  16.2ms | 1,296 | 12.5µs |   4.7ms | `V8.Maglev.DeadCodeMarking`              |
|  2.1% |  16.1ms |     2 |  8.0ms |  15.9ms | `V8.Compile`                             |
|  1.9% |  14.5ms | 2,869 |  5.1µs |   6.2ms | `V8.CompileIgnitionFinalization`         |
|  0.9% |   6.4ms | 1,296 |  5.0µs |   2.9ms | `V8.Maglev.CodeGeneration`               |
|  0.8% |   5.7ms |   108 |  0.1ms |   1.0ms | `V8.InstallOptimizedFunctions`           |

##### Script

|     % |    Time | Count |    Mean |     Max | Span                                       |
| ----: | ------: | ----: | ------: | ------: | ------------------------------------------ |
| 99.1% | 749.8ms |     2 | 374.9ms | 749.8ms | `V8.Execute`                               |
|  7.7% |  58.6ms | 1,202 |  48.8µs |   6.9ms | `V8.StackGuard`                            |
|  7.2% |  54.4ms | 1,210 |  45.0µs |   6.9ms | `V8.HandleInterrupts`                      |
|  2.2% |  16.3ms | 3,630 |   4.5µs |   3.6ms | `V8.BytecodeBudgetInterrupt`               |
|  0.1% |   0.7ms |   229 |   3.2µs |  27.0µs | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### Garbage collection

|     % |    Time | Count |   Mean |    Max | Span                                            |
| ----: | ------: | ----: | -----: | -----: | ----------------------------------------------- |
| 14.8% | 112.3ms |    33 |  3.4ms | 12.3ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL`  |
| 11.3% |  85.3ms |    11 |  7.8ms | 18.0ms | `V8.GC_BACKGROUND_SAFEPOINT`                    |
|  6.5% |  49.6ms |    18 |  2.8ms |  9.4ms | `V8.GC_MC_BACKGROUND_MARKING`                   |
|  6.4% |  48.7ms |     6 |  8.1ms | 15.8ms | `V8.GC_BACKGROUND_UNPARK`                       |
|  0.9% |   6.9ms |     1 |  6.9ms |  6.9ms | `V8.GCHandleGCRequest`                          |
|  0.8% |   5.7ms |     3 |  1.9ms |  2.8ms | `V8.GC_MC_BACKGROUND_SWEEPING`                  |
|  0.3% |   2.6ms |     1 |  2.6ms |  2.6ms | `MarkCompactCollector::EvacuatePagesInParallel` |
|  0.3% |   2.6ms |    32 |  0.1ms |  0.2ms | `Evacuator::EvacuatePage`                       |
|  0.3% |   2.5ms |    32 |  0.1ms |  0.2ms | `FullEvacuator::RawEvacuatePage`                |
|  0.3% |   2.5ms |    29 |  0.1ms |  0.2ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail`   |
| <0.1% |   0.4ms |    40 |  9.0µs | 48.0µs | `RememberedSetUpdatingItem::Process`            |
| <0.1% |   0.1ms |     3 | 30.3µs | 48.0µs | `V8.GCDeoptMarkedAllocationSites`               |
| <0.1% |   0.1ms |     4 | 14.5µs | 35.0µs | `LiveObjectVisitor::VisitMarkedObjects`         |
| <0.1% |  36.0µs |    26 |  1.4µs | 21.0µs | `Major concurrent marking rescheduled`          |
| <0.1% |  34.0µs |    18 |  1.9µs |  7.0µs | `ConcurrentMarking::RunMajor Finished`          |
| <0.1% |  28.0µs |    15 |  1.9µs | 14.0µs | `Sweeper::ConcurrentMajorSweeper Finished`      |
| <0.1% |   7.0µs |     9 |  0.8µs |  1.0µs | `Parallel scavenge started`                     |
| <0.1% |   6.0µs |     8 |  0.8µs |  1.0µs | `ClearStringTableJob started`                   |
| <0.1% |   1.0µs |     1 |  1.0µs |  1.0µs | `Major concurrent marking started`              |
| <0.1% |   1.0µs |     1 |  1.0µs |  1.0µs | `PointersUpdatingJob started`                   |

##### Parsing

|     % |   Time | Count |   Mean |    Max | Span               |
| ----: | -----: | ----: | -----: | -----: | ------------------ |
| 12.5% | 94.8ms |     2 | 47.4ms | 94.7ms | `V8.ParseProgram`  |
|  9.5% | 71.5ms | 6,208 | 11.5µs | 18.0ms | `V8.PreParse`      |
|  5.2% | 39.7ms | 2,671 | 14.9µs |  7.5ms | `V8.ParseFunction` |

##### Garbage collection pause

|    % |   Time | Count |   Mean |    Max | Span                                      |
| ---: | -----: | ----: | -----: | -----: | ----------------------------------------- |
| 6.5% | 48.8ms |     9 |  5.4ms | 14.8ms | `MinorGC`                                 |
| 6.4% | 48.1ms |     9 |  5.3ms | 14.8ms | `V8.GCScavenger`                          |
| 6.1% | 46.1ms |     9 |  5.1ms | 14.2ms | `V8.GC_SCAVENGER_SCAVENGE`                |
| 5.9% | 44.8ms |     9 |  5.0ms | 14.1ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |
| 5.4% | 41.0ms |    10 |  4.1ms | 12.7ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`       |
| 0.9% |  6.9ms |     1 |  6.9ms |  6.9ms | `MajorGC`                                 |
| 0.9% |  6.8ms |     1 |  6.8ms |  6.8ms | `V8.GCFinalizeMC`                         |
| 0.5% |  3.6ms |     2 |  1.8ms |  3.6ms | `V8.GC_MC_EVACUATE`                       |
| 0.3% |  2.6ms |     1 |  2.6ms |  2.6ms | `V8.GC_MC_EVACUATE_COPY`                  |
| 0.3% |  2.6ms |     1 |  2.6ms |  2.6ms | `V8.GC_MC_EVACUATE_COPY_PARALLEL`         |
| 0.3% |  2.2ms |     1 |  2.2ms |  2.2ms | `V8.GC_MC_MARK`                           |
| 0.3% |  2.1ms |     1 |  2.1ms |  2.1ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`     |
| 0.2% |  1.7ms |    11 |  0.2ms |  0.7ms | `V8.GC_TIME_TO_SAFEPOINT`                 |
| 0.1% |  1.1ms |     9 |  0.1ms |  0.4ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`          |
| 0.1% |  1.0ms |    25 | 40.3µs |  0.1ms | `V8.GCIncrementalMarking`                 |
| 0.1% |  0.9ms |    25 | 37.3µs |  0.1ms | `V8.GC_MC_INCREMENTAL`                    |
| 0.1% |  0.9ms |     1 |  0.9ms |  0.9ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS`       |
| 0.1% |  0.8ms |     1 |  0.8ms |  0.8ms | `V8.GC_MC_CLEAR`                          |
| 0.1% |  0.8ms |     1 |  0.8ms |  0.8ms | `V8.GC_MC_CLEAR_JOIN_JOB`                 |
| 0.1% |  0.4ms |     9 | 48.0µs |  0.1ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`       |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `MinorGC`

|      % |   Time | Count |  Mean |    Max | Attribute | Value                |
| -----: | -----: | ----: | ----: | -----: | --------- | -------------------- |
| 100.0% | 48.8ms |     9 | 5.4ms | 14.8ms | `cause`   | `allocation failure` |

##### `MajorGC`

|      % |  Time | Count |  Mean |   Max | Attribute | Value                                          |
| -----: | ----: | ----: | ----: | ----: | --------- | ---------------------------------------------- |
| 100.0% | 6.9ms |     1 | 6.9ms | 6.9ms | `cause`   | `finalize incremental marking via stack guard` |

##### `FullEvacuator::RawEvacuatePage`

|     % |  Time | Count |   Mean |    Max | Attribute         | Value                |
| ----: | ----: | ----: | -----: | -----: | ----------------- | -------------------- |
| 50.6% | 1.3ms |     7 |  0.2ms |  0.2ms | `evacuation_mode` | `page-new-to-old`    |
| 46.9% | 1.2ms |    21 |  0.1ms |  0.2ms | `evacuation_mode` | `objects-new-to-old` |
|  2.5% | 0.1ms |     4 | 15.8µs | 36.0µs | `evacuation_mode` | `objects-old-to-old` |

#### Attribute amounts

Attribute amounts with the largest contribution to each span's total time.

##### `MinorGC`

|      % |   Time | Count | Attribute   |    Total |     Mean |      Max |
| -----: | -----: | ----: | ----------- | -------: | -------: | -------: |
| 100.0% | 48.8ms |     9 | `reclaimed` | 31.7 MiB | 3.53 MiB | 8.89 MiB |

##### `MajorGC`

|      % |  Time | Count | Attribute   |    Total |     Mean |      Max |
| -----: | ----: | ----: | ----------- | -------: | -------: | -------: |
| 100.0% | 6.9ms |     1 | `reclaimed` | 23.9 MiB | 23.9 MiB | 23.9 MiB |

#### Threads

Threads with the largest contribution to each span's total time.

##### `V8.Execute`

|      % |    Time | Count |    Mean |     Max | Thread      |
| -----: | ------: | ----: | ------: | ------: | ----------- |
| 100.0% | 749.8ms |     2 | 374.9ms | 749.8ms | `(unnamed)` |

##### `V8.MaglevTask`

|      % |    Time | Count |  Mean |    Max | Thread      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 567.3ms |   406 | 1.4ms | 37.5ms | `(unnamed)` |

##### `V8.MaglevBackground`

|      % |    Time | Count |  Mean |    Max | Thread      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 499.1ms | 1,296 | 0.4ms | 18.4ms | `(unnamed)` |

##### `V8.TurbofanTask`

|      % |    Time | Count |  Mean |    Max | Thread      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 303.9ms |    88 | 3.5ms | 37.8ms | `(unnamed)` |

##### `V8.OptimizeBackground`

|      % |    Time | Count |  Mean |    Max | Thread      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 268.4ms |   115 | 2.3ms | 37.8ms | `(unnamed)` |

##### `V8.Maglev.GraphBuilding`

|      % |    Time | Count |  Mean |    Max | Thread      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 224.4ms | 1,296 | 0.2ms | 18.2ms | `(unnamed)` |

##### `V8.CompileCode`

|      % |    Time | Count |  Mean |     Max | Thread      |
| -----: | ------: | ----: | ----: | ------: | ----------- |
| 100.0% | 195.6ms | 2,673 | 0.1ms | 110.6ms | `(unnamed)` |

##### `V8.Maglev.CodeAssembly`

|      % |    Time | Count |  Mean |   Max | Thread      |
| -----: | ------: | ----: | ----: | ----: | ----------- |
| 100.0% | 135.6ms | 1,296 | 0.1ms | 6.5ms | `(unnamed)` |

##### `V8.ScriptCompiler`

|      % |    Time | Count |   Mean |     Max | Thread      |
| -----: | ------: | ----: | -----: | ------: | ----------- |
| 100.0% | 112.6ms |     2 | 56.3ms | 112.2ms | `(unnamed)` |

##### `V8.CompileScript`

|      % |    Time | Count |   Mean |     Max | Thread      |
| -----: | ------: | ----: | -----: | ------: | ----------- |
| 100.0% | 112.4ms |     2 | 56.2ms | 112.0ms | `(unnamed)` |

##### `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL`

|      % |    Time | Count |  Mean |    Max | Thread      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 112.3ms |    33 | 3.4ms | 12.3ms | `(unnamed)` |

##### `V8.ParseProgram`

|      % |   Time | Count |   Mean |    Max | Thread      |
| -----: | -----: | ----: | -----: | -----: | ----------- |
| 100.0% | 94.8ms |     2 | 47.4ms | 94.7ms | `(unnamed)` |

##### `V8.GC_BACKGROUND_SAFEPOINT`

|      % |   Time | Count |  Mean |    Max | Thread      |
| -----: | -----: | ----: | ----: | -----: | ----------- |
| 100.0% | 85.3ms |    11 | 7.8ms | 18.0ms | `(unnamed)` |

##### `V8.PreParse`

|      % |   Time | Count |   Mean |    Max | Thread      |
| -----: | -----: | ----: | -----: | -----: | ----------- |
| 100.0% | 71.5ms | 6,208 | 11.5µs | 18.0ms | `(unnamed)` |

##### `V8.StackGuard`

|      % |   Time | Count |   Mean |   Max | Thread      |
| -----: | -----: | ----: | -----: | ----: | ----------- |
| 100.0% | 58.6ms | 1,202 | 48.8µs | 6.9ms | `(unnamed)` |

##### `V8.HandleInterrupts`

|      % |   Time | Count |   Mean |   Max | Thread      |
| -----: | -----: | ----: | -----: | ----: | ----------- |
| 100.0% | 54.4ms | 1,210 | 45.0µs | 6.9ms | `(unnamed)` |

##### `V8.GC_MC_BACKGROUND_MARKING`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 49.6ms |    18 | 2.8ms | 9.4ms | `(unnamed)` |

##### `MinorGC`

|      % |   Time | Count |  Mean |    Max | Thread      |
| -----: | -----: | ----: | ----: | -----: | ----------- |
| 100.0% | 48.8ms |     9 | 5.4ms | 14.8ms | `(unnamed)` |

##### `V8.GC_BACKGROUND_UNPARK`

|      % |   Time | Count |  Mean |    Max | Thread      |
| -----: | -----: | ----: | ----: | -----: | ----------- |
| 100.0% | 48.7ms |     6 | 8.1ms | 15.8ms | `(unnamed)` |

##### `V8.GCScavenger`

|      % |   Time | Count |  Mean |    Max | Thread      |
| -----: | -----: | ----: | ----: | -----: | ----------- |
| 100.0% | 48.1ms |     9 | 5.3ms | 14.8ms | `(unnamed)` |

##### `V8.GC_SCAVENGER_SCAVENGE`

|      % |   Time | Count |  Mean |    Max | Thread      |
| -----: | -----: | ----: | ----: | -----: | ----------- |
| 100.0% | 46.1ms |     9 | 5.1ms | 14.2ms | `(unnamed)` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`

|      % |   Time | Count |  Mean |    Max | Thread      |
| -----: | -----: | ----: | ----: | -----: | ----------- |
| 100.0% | 44.8ms |     9 | 5.0ms | 14.1ms | `(unnamed)` |

##### `V8.MaglevDestructBackground`

|      % |   Time | Count |   Mean |    Max | Thread      |
| -----: | -----: | ----: | -----: | -----: | ----------- |
| 100.0% | 41.9ms | 1,296 | 32.3µs | 12.9ms | `(unnamed)` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`

|      % |   Time | Count |  Mean |    Max | Thread      |
| -----: | -----: | ----: | ----: | -----: | ----------- |
| 100.0% | 41.0ms |    10 | 4.1ms | 12.7ms | `(unnamed)` |

##### `V8.ParseFunction`

|      % |   Time | Count |   Mean |   Max | Thread      |
| -----: | -----: | ----: | -----: | ----: | ----------- |
| 100.0% | 39.7ms | 2,671 | 14.9µs | 7.5ms | `(unnamed)` |

##### `V8.FinalizeMaglevConcurrentCompilation`

|      % |   Time | Count |   Mean |   Max | Thread      |
| -----: | -----: | ----: | -----: | ----: | ----------- |
| 100.0% | 32.5ms | 1,006 | 32.3µs | 4.6ms | `(unnamed)` |

##### `V8.Maglev.NodeProcessing`

|      % |   Time | Count |   Mean |    Max | Thread      |
| -----: | -----: | ----: | -----: | -----: | ----------- |
| 100.0% | 31.6ms | 1,296 | 24.4µs | 15.8ms | `(unnamed)` |

##### `V8.Maglev.RegisterAllocation`

|      % |   Time | Count |   Mean |   Max | Thread      |
| -----: | -----: | ----: | -----: | ----: | ----------- |
| 100.0% | 29.8ms | 1,296 | 23.0µs | 1.8ms | `(unnamed)` |

##### `V8.CompileIgnition`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 24.6ms | 2,869 | 8.6µs | 7.0ms | `(unnamed)` |

##### `FlushInstructionCache`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 23.3ms | 3,780 | 6.2µs | 4.4ms | `(unnamed)` |

##### `V8.MaglevConcurrentFinalize`

|      % |   Time | Count |   Mean |   Max | Thread      |
| -----: | -----: | ----: | -----: | ----: | ----------- |
| 100.0% | 22.0ms | 1,296 | 17.0µs | 2.9ms | `(unnamed)` |

##### `V8.BytecodeBudgetInterrupt`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 16.3ms | 3,630 | 4.5µs | 3.6ms | `(unnamed)` |

##### `V8.Maglev.DeadCodeMarking`

|      % |   Time | Count |   Mean |   Max | Thread      |
| -----: | -----: | ----: | -----: | ----: | ----------- |
| 100.0% | 16.2ms | 1,296 | 12.5µs | 4.7ms | `(unnamed)` |

##### `V8.Compile`

|      % |   Time | Count |  Mean |    Max | Thread      |
| -----: | -----: | ----: | ----: | -----: | ----------- |
| 100.0% | 16.1ms |     2 | 8.0ms | 15.9ms | `(unnamed)` |

##### `V8.CompileIgnitionFinalization`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 14.5ms | 2,869 | 5.1µs | 6.2ms | `(unnamed)` |

##### `V8.GCHandleGCRequest`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 6.9ms |     1 | 6.9ms | 6.9ms | `(unnamed)` |

##### `MajorGC`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 6.9ms |     1 | 6.9ms | 6.9ms | `(unnamed)` |

##### `V8.GCFinalizeMC`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 6.8ms |     1 | 6.8ms | 6.8ms | `(unnamed)` |

##### `V8.Maglev.CodeGeneration`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 6.4ms | 1,296 | 5.0µs | 2.9ms | `(unnamed)` |

##### `V8.InstallOptimizedFunctions`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 5.7ms |   108 | 0.1ms | 1.0ms | `(unnamed)` |

##### `V8.GC_MC_BACKGROUND_SWEEPING`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 5.7ms |     3 | 1.9ms | 2.8ms | `(unnamed)` |

##### `V8.GC_MC_EVACUATE`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 3.6ms |     2 | 1.8ms | 3.6ms | `(unnamed)` |

##### `V8.GC_MC_EVACUATE_COPY`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 2.6ms |     1 | 2.6ms | 2.6ms | `(unnamed)` |

##### `MarkCompactCollector::EvacuatePagesInParallel`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 2.6ms |     1 | 2.6ms | 2.6ms | `(unnamed)` |

##### `V8.GC_MC_EVACUATE_COPY_PARALLEL`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 2.6ms |     1 | 2.6ms | 2.6ms | `(unnamed)` |

##### `Evacuator::EvacuatePage`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 2.6ms |    32 | 0.1ms | 0.2ms | `(unnamed)` |

##### `FullEvacuator::RawEvacuatePage`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 2.5ms |    32 | 0.1ms | 0.2ms | `(unnamed)` |

##### `LiveObjectVisitor::VisitMarkedObjectsNoFail`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 2.5ms |    29 | 0.1ms | 0.2ms | `(unnamed)` |

##### `V8.GC_MC_MARK`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 2.2ms |     1 | 2.2ms | 2.2ms | `(unnamed)` |

##### `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 2.1ms |     1 | 2.1ms | 2.1ms | `(unnamed)` |

##### `V8.GC_TIME_TO_SAFEPOINT`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 1.7ms |    11 | 0.2ms | 0.7ms | `(unnamed)` |

##### `V8.GC_SCAVENGER_SCAVENGE_ROOTS`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 1.1ms |     9 | 0.1ms | 0.4ms | `(unnamed)` |

##### `V8.GCIncrementalMarking`

|      % |  Time | Count |   Mean |   Max | Thread      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 1.0ms |    25 | 40.3µs | 0.1ms | `(unnamed)` |

##### `V8.GC_MC_INCREMENTAL`

|      % |  Time | Count |   Mean |   Max | Thread      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 0.9ms |    25 | 37.3µs | 0.1ms | `(unnamed)` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.9ms |     1 | 0.9ms | 0.9ms | `(unnamed)` |

##### `V8.GC_MC_CLEAR`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.8ms |     1 | 0.8ms | 0.8ms | `(unnamed)` |

##### `V8.GC_MC_CLEAR_JOIN_JOB`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.8ms |     1 | 0.8ms | 0.8ms | `(unnamed)` |

##### `V8.BytecodeBudgetInterruptWithStackCheck`

|      % |  Time | Count |  Mean |    Max | Thread      |
| -----: | ----: | ----: | ----: | -----: | ----------- |
| 100.0% | 0.7ms |   229 | 3.2µs | 27.0µs | `(unnamed)` |

##### `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`

|      % |  Time | Count |   Mean |   Max | Thread      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 0.4ms |     9 | 48.0µs | 0.1ms | `(unnamed)` |

##### `RememberedSetUpdatingItem::Process`

|      % |  Time | Count |  Mean |    Max | Thread      |
| -----: | ----: | ----: | ----: | -----: | ----------- |
| 100.0% | 0.4ms |    40 | 9.0µs | 48.0µs | `(unnamed)` |

##### `V8.GCDeoptMarkedAllocationSites`

|      % |  Time | Count |   Mean |    Max | Thread      |
| -----: | ----: | ----: | -----: | -----: | ----------- |
| 100.0% | 0.1ms |     3 | 30.3µs | 48.0µs | `(unnamed)` |

##### `LiveObjectVisitor::VisitMarkedObjects`

|      % |  Time | Count |   Mean |    Max | Thread      |
| -----: | ----: | ----: | -----: | -----: | ----------- |
| 100.0% | 0.1ms |     4 | 14.5µs | 35.0µs | `(unnamed)` |

##### `Major concurrent marking rescheduled`

|      % |   Time | Count |  Mean |    Max | Thread      |
| -----: | -----: | ----: | ----: | -----: | ----------- |
| 100.0% | 36.0µs |    26 | 1.4µs | 21.0µs | `(unnamed)` |

##### `ConcurrentMarking::RunMajor Finished`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 34.0µs |    18 | 1.9µs | 7.0µs | `(unnamed)` |

##### `Sweeper::ConcurrentMajorSweeper Finished`

|      % |   Time | Count |  Mean |    Max | Thread      |
| -----: | -----: | ----: | ----: | -----: | ----------- |
| 100.0% | 28.0µs |    15 | 1.9µs | 14.0µs | `(unnamed)` |

##### `Parallel scavenge started`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 7.0µs |     9 | 0.8µs | 1.0µs | `(unnamed)` |

##### `ClearStringTableJob started`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 6.0µs |     8 | 0.8µs | 1.0µs | `(unnamed)` |

##### `Major concurrent marking started`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 1.0µs |     1 | 1.0µs | 1.0µs | `(unnamed)` |

##### `PointersUpdatingJob started`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 1.0µs |     1 | 1.0µs | 1.0µs | `(unnamed)` |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `V8.Execute`

|    % |   Time | Count |   Mean |    Max | Parent       |
| ---: | -----: | ----: | -----: | -----: | ------------ |
| 2.3% | 17.4ms |     1 | 17.4ms | 17.4ms | `V8.Execute` |

##### `V8.MaglevBackground`

|      % |    Time | Count |  Mean |    Max | Parent          |
| -----: | ------: | ----: | ----: | -----: | --------------- |
| 100.0% | 499.1ms | 1,296 | 0.4ms | 18.4ms | `V8.MaglevTask` |

##### `V8.OptimizeBackground`

|      % |    Time | Count |  Mean |    Max | Parent            |
| -----: | ------: | ----: | ----: | -----: | ----------------- |
| 100.0% | 268.4ms |   115 | 2.3ms | 37.8ms | `V8.TurbofanTask` |

##### `V8.Maglev.GraphBuilding`

|      % |    Time | Count |  Mean |    Max | Parent                |
| -----: | ------: | ----: | ----: | -----: | --------------------- |
| 100.0% | 224.4ms | 1,296 | 0.2ms | 18.2ms | `V8.MaglevBackground` |

##### `V8.CompileCode`

|     % |    Time | Count |   Mean |     Max | Parent             |
| ----: | ------: | ----: | -----: | ------: | ------------------ |
| 56.7% | 111.0ms |     2 | 55.5ms | 110.6ms | `V8.CompileScript` |
| 43.3% |  84.6ms | 2,671 | 31.7µs |   7.7ms | `V8.Execute`       |

##### `V8.Maglev.CodeAssembly`

|      % |    Time | Count |  Mean |   Max | Parent                |
| -----: | ------: | ----: | ----: | ----: | --------------------- |
| 100.0% | 135.6ms | 1,296 | 0.1ms | 6.5ms | `V8.MaglevBackground` |

##### `V8.ScriptCompiler`

|     % |    Time | Count |    Mean |     Max | Parent       |
| ----: | ------: | ----: | ------: | ------: | ------------ |
| 99.6% | 112.2ms |     1 | 112.2ms | 112.2ms | `V8.Execute` |

##### `V8.CompileScript`

|      % |    Time | Count |   Mean |     Max | Parent              |
| -----: | ------: | ----: | -----: | ------: | ------------------- |
| 100.0% | 112.4ms |     2 | 56.2ms | 112.0ms | `V8.ScriptCompiler` |

##### `V8.ParseProgram`

|      % |   Time | Count |   Mean |    Max | Parent           |
| -----: | -----: | ----: | -----: | -----: | ---------------- |
| 100.0% | 94.8ms |     2 | 47.4ms | 94.7ms | `V8.CompileCode` |

##### `V8.GC_BACKGROUND_SAFEPOINT`

|     % |   Time | Count |   Mean |    Max | Parent                    |
| ----: | -----: | ----: | -----: | -----: | ------------------------- |
| 58.3% | 49.8ms |     6 |  8.3ms | 17.8ms | `V8.Maglev.GraphBuilding` |
| 23.5% | 20.1ms |     2 | 10.0ms | 18.0ms | `V8.OptimizeBackground`   |
|  9.2% |  7.8ms |     2 |  3.9ms |  5.8ms | `V8.Maglev.CodeAssembly`  |

##### `V8.PreParse`

|      % |   Time | Count |   Mean |    Max | Parent            |
| -----: | -----: | ----: | -----: | -----: | ----------------- |
| 100.0% | 71.5ms | 6,208 | 11.5µs | 18.0ms | `V8.ParseProgram` |

##### `V8.StackGuard`

|      % |   Time | Count |   Mean |   Max | Parent       |
| -----: | -----: | ----: | -----: | ----: | ------------ |
| 100.0% | 58.6ms | 1,202 | 48.8µs | 6.9ms | `V8.Execute` |

##### `V8.HandleInterrupts`

|     % |   Time | Count |   Mean |    Max | Parent                                     |
| ----: | -----: | ----: | -----: | -----: | ------------------------------------------ |
| 99.9% | 54.3ms | 1,202 | 45.2µs |  6.9ms | `V8.StackGuard`                            |
|  0.1% |  0.1ms |     7 |  8.0µs | 20.0µs | `V8.Execute`                               |
| <0.1% | 17.0µs |     1 | 17.0µs | 17.0µs | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### `MinorGC`

|      % |   Time | Count |  Mean |    Max | Parent       |
| -----: | -----: | ----: | ----: | -----: | ------------ |
| 100.0% | 48.8ms |     9 | 5.4ms | 14.8ms | `V8.Execute` |

##### `V8.GC_BACKGROUND_UNPARK`

|     % |   Time | Count |   Mean |    Max | Parent                     |
| ----: | -----: | ----: | -----: | -----: | -------------------------- |
| 32.4% | 15.8ms |     1 | 15.8ms | 15.8ms | `V8.Maglev.NodeProcessing` |
| 29.3% | 14.3ms |     1 | 14.3ms | 14.3ms | `V8.MaglevBackground`      |
| 25.4% | 12.4ms |     3 |  4.1ms |  5.7ms | `V8.OptimizeBackground`    |
| 12.8% |  6.3ms |     1 |  6.3ms |  6.3ms | `V8.Maglev.CodeAssembly`   |

##### `V8.GCScavenger`

|      % |   Time | Count |  Mean |    Max | Parent    |
| -----: | -----: | ----: | ----: | -----: | --------- |
| 100.0% | 48.1ms |     9 | 5.3ms | 14.8ms | `MinorGC` |

##### `V8.GC_SCAVENGER_SCAVENGE`

|      % |   Time | Count |  Mean |    Max | Parent           |
| -----: | -----: | ----: | ----: | -----: | ---------------- |
| 100.0% | 46.1ms |     9 | 5.1ms | 14.2ms | `V8.GCScavenger` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`

|      % |   Time | Count |  Mean |    Max | Parent                     |
| -----: | -----: | ----: | ----: | -----: | -------------------------- |
| 100.0% | 44.8ms |     9 | 5.0ms | 14.1ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.MaglevDestructBackground`

|      % |   Time | Count |   Mean |    Max | Parent          |
| -----: | -----: | ----: | -----: | -----: | --------------- |
| 100.0% | 41.9ms | 1,296 | 32.3µs | 12.9ms | `V8.MaglevTask` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`

|      % |   Time | Count |  Mean |    Max | Parent                                    |
| -----: | -----: | ----: | ----: | -----: | ----------------------------------------- |
| 100.0% | 41.0ms |    10 | 4.1ms | 12.7ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |

##### `V8.ParseFunction`

|      % |   Time | Count |   Mean |   Max | Parent           |
| -----: | -----: | ----: | -----: | ----: | ---------------- |
| 100.0% | 39.7ms | 2,671 | 14.9µs | 7.5ms | `V8.CompileCode` |

##### `V8.FinalizeMaglevConcurrentCompilation`

|      % |   Time | Count |   Mean |   Max | Parent                |
| -----: | -----: | ----: | -----: | ----: | --------------------- |
| 100.0% | 32.5ms | 1,006 | 32.3µs | 4.6ms | `V8.HandleInterrupts` |

##### `V8.Maglev.NodeProcessing`

|      % |   Time | Count |   Mean |    Max | Parent                |
| -----: | -----: | ----: | -----: | -----: | --------------------- |
| 100.0% | 31.6ms | 1,296 | 24.4µs | 15.8ms | `V8.MaglevBackground` |

##### `V8.Maglev.RegisterAllocation`

|      % |   Time | Count |   Mean |   Max | Parent                |
| -----: | -----: | ----: | -----: | ----: | --------------------- |
| 100.0% | 29.8ms | 1,296 | 23.0µs | 1.8ms | `V8.MaglevBackground` |

##### `V8.CompileIgnition`

|     % |   Time | Count |   Mean |   Max | Parent           |
| ----: | -----: | ----: | -----: | ----: | ---------------- |
| 67.0% | 16.5ms | 2,672 |  6.2µs | 0.3ms | `V8.CompileCode` |
| 33.0% |  8.1ms |   197 | 41.3µs | 7.0ms | `V8.Compile`     |

##### `FlushInstructionCache`

|     % |   Time | Count |  Mean |   Max | Parent                          |
| ----: | -----: | ----: | ----: | ----: | ------------------------------- |
| 33.8% |  7.9ms | 1,296 | 6.1µs | 3.9ms | `V8.Maglev.CodeAssembly`        |
|  0.8% |  0.2ms |   114 | 1.6µs | 9.0µs | `V8.OptimizeConcurrentFinalize` |
|  0.2% | 47.0µs |    24 | 2.0µs | 3.0µs | `V8.Execute`                    |

##### `V8.MaglevConcurrentFinalize`

|      % |   Time | Count |   Mean |   Max | Parent                                   |
| -----: | -----: | ----: | -----: | ----: | ---------------------------------------- |
| 100.0% | 22.0ms | 1,296 | 17.0µs | 2.9ms | `V8.FinalizeMaglevConcurrentCompilation` |

##### `V8.BytecodeBudgetInterrupt`

|      % |   Time | Count |  Mean |   Max | Parent       |
| -----: | -----: | ----: | ----: | ----: | ------------ |
| 100.0% | 16.3ms | 3,630 | 4.5µs | 3.6ms | `V8.Execute` |

##### `V8.Maglev.DeadCodeMarking`

|      % |   Time | Count |   Mean |   Max | Parent                |
| -----: | -----: | ----: | -----: | ----: | --------------------- |
| 100.0% | 16.2ms | 1,296 | 12.5µs | 4.7ms | `V8.MaglevBackground` |

##### `V8.Compile`

|      % |   Time | Count |  Mean |    Max | Parent           |
| -----: | -----: | ----: | ----: | -----: | ---------------- |
| 100.0% | 16.1ms |     2 | 8.0ms | 15.9ms | `V8.CompileCode` |

##### `V8.CompileIgnitionFinalization`

|     % |  Time | Count |   Mean |   Max | Parent               |
| ----: | ----: | ----: | -----: | ----: | -------------------- |
| 55.2% | 8.0ms | 2,672 |  3.0µs | 2.9ms | `V8.CompileCode`     |
| 44.8% | 6.5ms |   191 | 34.1µs | 6.2ms | `V8.Compile`         |
|  0.0% |   0ms |     6 |    0ms |   0ms | `V8.CompileIgnition` |

##### `V8.GCHandleGCRequest`

|      % |  Time | Count |  Mean |   Max | Parent                |
| -----: | ----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 6.9ms |     1 | 6.9ms | 6.9ms | `V8.HandleInterrupts` |

##### `MajorGC`

|      % |  Time | Count |  Mean |   Max | Parent                 |
| -----: | ----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 6.9ms |     1 | 6.9ms | 6.9ms | `V8.GCHandleGCRequest` |

##### `V8.GCFinalizeMC`

|      % |  Time | Count |  Mean |   Max | Parent    |
| -----: | ----: | ----: | ----: | ----: | --------- |
| 100.0% | 6.8ms |     1 | 6.8ms | 6.8ms | `MajorGC` |

##### `V8.Maglev.CodeGeneration`

|      % |  Time | Count |  Mean |   Max | Parent                             |
| -----: | ----: | ----: | ----: | ----: | ---------------------------------- |
| 100.0% | 6.4ms | 1,198 | 5.4µs | 2.9ms | `V8.MaglevConcurrentFinalize`      |
|   0.0% |   0ms |    98 |   0ms |   0ms | `V8.Maglev.CommittingDependencies` |

##### `V8.InstallOptimizedFunctions`

|      % |  Time | Count |  Mean |   Max | Parent                |
| -----: | ----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 5.7ms |   108 | 0.1ms | 1.0ms | `V8.HandleInterrupts` |

##### `V8.GC_MC_EVACUATE`

|      % |  Time | Count |  Mean |   Max | Parent            |
| -----: | ----: | ----: | ----: | ----: | ----------------- |
| 100.0% | 3.6ms |     2 | 1.8ms | 3.6ms | `V8.GCFinalizeMC` |

##### `V8.GC_MC_EVACUATE_COPY`

|      % |  Time | Count |  Mean |   Max | Parent              |
| -----: | ----: | ----: | ----: | ----: | ------------------- |
| 100.0% | 2.6ms |     1 | 2.6ms | 2.6ms | `V8.GC_MC_EVACUATE` |

##### `MarkCompactCollector::EvacuatePagesInParallel`

|      % |  Time | Count |  Mean |   Max | Parent                   |
| -----: | ----: | ----: | ----: | ----: | ------------------------ |
| 100.0% | 2.6ms |     1 | 2.6ms | 2.6ms | `V8.GC_MC_EVACUATE_COPY` |

##### `V8.GC_MC_EVACUATE_COPY_PARALLEL`

|      % |  Time | Count |  Mean |   Max | Parent                                          |
| -----: | ----: | ----: | ----: | ----: | ----------------------------------------------- |
| 100.0% | 2.6ms |     1 | 2.6ms | 2.6ms | `MarkCompactCollector::EvacuatePagesInParallel` |

##### `Evacuator::EvacuatePage`

|      % |  Time | Count |  Mean |   Max | Parent                            |
| -----: | ----: | ----: | ----: | ----: | --------------------------------- |
| 100.0% | 2.6ms |    32 | 0.1ms | 0.2ms | `V8.GC_MC_EVACUATE_COPY_PARALLEL` |

##### `FullEvacuator::RawEvacuatePage`

|      % |  Time | Count |  Mean |   Max | Parent                    |
| -----: | ----: | ----: | ----: | ----: | ------------------------- |
| 100.0% | 2.5ms |    32 | 0.1ms | 0.2ms | `Evacuator::EvacuatePage` |

##### `LiveObjectVisitor::VisitMarkedObjectsNoFail`

|     % |   Time | Count |  Mean |    Max | Parent                           |
| ----: | -----: | ----: | ----: | -----: | -------------------------------- |
| 99.3% |  2.4ms |    27 | 0.1ms |  0.2ms | `FullEvacuator::RawEvacuatePage` |
|  0.7% | 17.0µs |     2 | 8.5µs | 12.0µs | `V8.GC_MC_EVACUATE_COPY`         |

##### `V8.GC_MC_MARK`

|      % |  Time | Count |  Mean |   Max | Parent            |
| -----: | ----: | ----: | ----: | ----: | ----------------- |
| 100.0% | 2.2ms |     1 | 2.2ms | 2.2ms | `V8.GCFinalizeMC` |

##### `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`

|      % |  Time | Count |  Mean |   Max | Parent          |
| -----: | ----: | ----: | ----: | ----: | --------------- |
| 100.0% | 2.1ms |     1 | 2.1ms | 2.1ms | `V8.GC_MC_MARK` |

##### `V8.GC_TIME_TO_SAFEPOINT`

|     % |  Time | Count |  Mean |   Max | Parent                |
| ----: | ----: | ----: | ----: | ----: | --------------------- |
| 91.7% | 1.6ms |     9 | 0.2ms | 0.7ms | `V8.GCScavenger`      |
|  8.3% | 0.1ms |     1 | 0.1ms | 0.1ms | `V8.HandleInterrupts` |
|  0.0% |   0ms |     1 |   0ms |   0ms | `V8.GCFinalizeMC`     |

##### `V8.GC_SCAVENGER_SCAVENGE_ROOTS`

|      % |  Time | Count |  Mean |   Max | Parent                                    |
| -----: | ----: | ----: | ----: | ----: | ----------------------------------------- |
| 100.0% | 1.1ms |     9 | 0.1ms | 0.4ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |

##### `V8.GCIncrementalMarking`

|      % |  Time | Count |   Mean |   Max | Parent       |
| -----: | ----: | ----: | -----: | ----: | ------------ |
| 100.0% | 1.0ms |    25 | 40.3µs | 0.1ms | `V8.Execute` |

##### `V8.GC_MC_INCREMENTAL`

|      % |  Time | Count |   Mean |   Max | Parent                    |
| -----: | ----: | ----: | -----: | ----: | ------------------------- |
| 100.0% | 0.9ms |    25 | 37.3µs | 0.1ms | `V8.GCIncrementalMarking` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS`

|      % |  Time | Count |  Mean |   Max | Parent              |
| -----: | ----: | ----: | ----: | ----: | ------------------- |
| 100.0% | 0.9ms |     1 | 0.9ms | 0.9ms | `V8.GC_MC_EVACUATE` |

##### `V8.GC_MC_CLEAR`

|      % |  Time | Count |  Mean |   Max | Parent            |
| -----: | ----: | ----: | ----: | ----: | ----------------- |
| 100.0% | 0.8ms |     1 | 0.8ms | 0.8ms | `V8.GCFinalizeMC` |

##### `V8.GC_MC_CLEAR_JOIN_JOB`

|      % |  Time | Count |  Mean |   Max | Parent           |
| -----: | ----: | ----: | ----: | ----: | ---------------- |
| 100.0% | 0.8ms |     1 | 0.8ms | 0.8ms | `V8.GC_MC_CLEAR` |

##### `V8.BytecodeBudgetInterruptWithStackCheck`

|      % |  Time | Count |  Mean |    Max | Parent       |
| -----: | ----: | ----: | ----: | -----: | ------------ |
| 100.0% | 0.7ms |   229 | 3.2µs | 27.0µs | `V8.Execute` |

##### `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`

|      % |  Time | Count |   Mean |   Max | Parent                     |
| -----: | ----: | ----: | -----: | ----: | -------------------------- |
| 100.0% | 0.4ms |     9 | 48.0µs | 0.1ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `RememberedSetUpdatingItem::Process`

|      % |  Time | Count |  Mean |    Max | Parent                                       |
| -----: | ----: | ----: | ----: | -----: | -------------------------------------------- |
| 100.0% | 0.4ms |    40 | 9.0µs | 48.0µs | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_PARALLEL` |

##### `V8.GCDeoptMarkedAllocationSites`

|      % |  Time | Count |   Mean |    Max | Parent                |
| -----: | ----: | ----: | -----: | -----: | --------------------- |
| 100.0% | 0.1ms |     3 | 30.3µs | 48.0µs | `V8.HandleInterrupts` |

##### `LiveObjectVisitor::VisitMarkedObjects`

|      % |  Time | Count |   Mean |    Max | Parent                           |
| -----: | ----: | ----: | -----: | -----: | -------------------------------- |
| 100.0% | 0.1ms |     4 | 14.5µs | 35.0µs | `FullEvacuator::RawEvacuatePage` |

##### `Major concurrent marking rescheduled`

|     % |   Time | Count |  Mean |    Max | Parent                                         |
| ----: | -----: | ----: | ----: | -----: | ---------------------------------------------- |
| 94.4% | 34.0µs |    24 | 1.4µs | 21.0µs | `V8.GC_MC_INCREMENTAL`                         |
|  2.8% |  1.0µs |     1 | 1.0µs |  1.0µs | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`          |
|  2.8% |  1.0µs |     1 | 1.0µs |  1.0µs | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING` |

##### `ConcurrentMarking::RunMajor Finished`

|      % |   Time | Count |  Mean |   Max | Parent                        |
| -----: | -----: | ----: | ----: | ----: | ----------------------------- |
| 100.0% | 34.0µs |    18 | 1.9µs | 7.0µs | `V8.GC_MC_BACKGROUND_MARKING` |

##### `Sweeper::ConcurrentMajorSweeper Finished`

|      % |   Time | Count |  Mean |    Max | Parent                         |
| -----: | -----: | ----: | ----: | -----: | ------------------------------ |
| 100.0% | 28.0µs |    15 | 1.9µs | 14.0µs | `V8.GC_MC_BACKGROUND_SWEEPING` |

##### `Parallel scavenge started`

|      % |  Time | Count |  Mean |   Max | Parent                                    |
| -----: | ----: | ----: | ----: | ----: | ----------------------------------------- |
| 100.0% | 7.0µs |     9 | 0.8µs | 1.0µs | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |

##### `ClearStringTableJob started`

|      % |  Time | Count |  Mean |   Max | Parent           |
| -----: | ----: | ----: | ----: | ----: | ---------------- |
| 100.0% | 6.0µs |     8 | 0.8µs | 1.0µs | `V8.GC_MC_CLEAR` |

##### `Major concurrent marking started`

|      % |  Time | Count |  Mean |   Max | Parent                       |
| -----: | ----: | ----: | ----: | ----: | ---------------------------- |
| 100.0% | 1.0µs |     1 | 1.0µs | 1.0µs | `V8.GC_MC_INCREMENTAL_START` |

##### `PointersUpdatingJob started`

|      % |  Time | Count |  Mean |   Max | Parent                                         |
| -----: | ----: | ----: | ----: | ----: | ---------------------------------------------- |
| 100.0% | 1.0µs |     1 | 1.0µs | 1.0µs | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_SLOTS_MAIN` |

#### Children

Child spans with the largest contribution to each span's total time.

##### `V8.Execute`

|     % |    Time | Count |    Mean |     Max | Child               |
| ----: | ------: | ----: | ------: | ------: | ------------------- |
| 15.0% | 112.2ms |     1 | 112.2ms | 112.2ms | `V8.ScriptCompiler` |
| 11.3% |  84.6ms | 2,671 |  31.7µs |   7.7ms | `V8.CompileCode`    |
|  7.8% |  58.6ms | 1,202 |  48.8µs |   6.9ms | `V8.StackGuard`     |
|  6.5% |  48.8ms |     9 |   5.4ms |  14.8ms | `MinorGC`           |
|  2.3% |  17.4ms |     1 |  17.4ms |  17.4ms | `V8.Execute`        |

##### `V8.MaglevTask`

|     % |    Time | Count |   Mean |    Max | Child                         |
| ----: | ------: | ----: | -----: | -----: | ----------------------------- |
| 88.0% | 499.1ms | 1,296 |  0.4ms | 18.4ms | `V8.MaglevBackground`         |
|  7.4% |  41.9ms | 1,296 | 32.3µs | 12.9ms | `V8.MaglevDestructBackground` |

##### `V8.MaglevBackground`

|     % |    Time | Count |   Mean |    Max | Child                          |
| ----: | ------: | ----: | -----: | -----: | ------------------------------ |
| 45.0% | 224.4ms | 1,296 |  0.2ms | 18.2ms | `V8.Maglev.GraphBuilding`      |
| 27.2% | 135.6ms | 1,296 |  0.1ms |  6.5ms | `V8.Maglev.CodeAssembly`       |
|  6.3% |  31.6ms | 1,296 | 24.4µs | 15.8ms | `V8.Maglev.NodeProcessing`     |
|  6.0% |  29.8ms | 1,296 | 23.0µs |  1.8ms | `V8.Maglev.RegisterAllocation` |
|  3.2% |  16.2ms | 1,296 | 12.5µs |  4.7ms | `V8.Maglev.DeadCodeMarking`    |

##### `V8.TurbofanTask`

|     % |    Time | Count |  Mean |    Max | Child                   |
| ----: | ------: | ----: | ----: | -----: | ----------------------- |
| 88.3% | 268.4ms |   115 | 2.3ms | 37.8ms | `V8.OptimizeBackground` |

##### `V8.OptimizeBackground`

|    % |   Time | Count |   Mean |    Max | Child                        |
| ---: | -----: | ----: | -----: | -----: | ---------------------------- |
| 7.5% | 20.1ms |     2 | 10.0ms | 18.0ms | `V8.GC_BACKGROUND_SAFEPOINT` |
| 4.6% | 12.4ms |     3 |  4.1ms |  5.7ms | `V8.GC_BACKGROUND_UNPARK`    |

##### `V8.Maglev.GraphBuilding`

|     % |   Time | Count |  Mean |    Max | Child                        |
| ----: | -----: | ----: | ----: | -----: | ---------------------------- |
| 22.2% | 49.8ms |     6 | 8.3ms | 17.8ms | `V8.GC_BACKGROUND_SAFEPOINT` |

##### `V8.CompileCode`

|     % |   Time | Count |   Mean |    Max | Child                            |
| ----: | -----: | ----: | -----: | -----: | -------------------------------- |
| 48.5% | 94.8ms |     2 | 47.4ms | 94.7ms | `V8.ParseProgram`                |
| 20.3% | 39.7ms | 2,671 | 14.9µs |  7.5ms | `V8.ParseFunction`               |
|  8.4% | 16.5ms | 2,672 |  6.2µs |  0.3ms | `V8.CompileIgnition`             |
|  8.2% | 16.1ms |     2 |  8.0ms | 15.9ms | `V8.Compile`                     |
|  4.1% |  8.0ms | 2,672 |  3.0µs |  2.9ms | `V8.CompileIgnitionFinalization` |

##### `V8.Maglev.CodeAssembly`

|    % |  Time | Count |  Mean |   Max | Child                        |
| ---: | ----: | ----: | ----: | ----: | ---------------------------- |
| 5.8% | 7.9ms | 1,296 | 6.1µs | 3.9ms | `FlushInstructionCache`      |
| 5.8% | 7.8ms |     2 | 3.9ms | 5.8ms | `V8.GC_BACKGROUND_SAFEPOINT` |
| 4.6% | 6.3ms |     1 | 6.3ms | 6.3ms | `V8.GC_BACKGROUND_UNPARK`    |

##### `V8.ScriptCompiler`

|     % |    Time | Count |   Mean |     Max | Child              |
| ----: | ------: | ----: | -----: | ------: | ------------------ |
| 99.8% | 112.4ms |     2 | 56.2ms | 112.0ms | `V8.CompileScript` |

##### `V8.CompileScript`

|     % |    Time | Count |   Mean |     Max | Child            |
| ----: | ------: | ----: | -----: | ------: | ---------------- |
| 98.7% | 111.0ms |     2 | 55.5ms | 110.6ms | `V8.CompileCode` |

##### `V8.ParseProgram`

|     % |   Time | Count |   Mean |    Max | Child         |
| ----: | -----: | ----: | -----: | -----: | ------------- |
| 75.4% | 71.5ms | 6,208 | 11.5µs | 18.0ms | `V8.PreParse` |

##### `V8.StackGuard`

|     % |   Time | Count |   Mean |   Max | Child                 |
| ----: | -----: | ----: | -----: | ----: | --------------------- |
| 92.7% | 54.3ms | 1,202 | 45.2µs | 6.9ms | `V8.HandleInterrupts` |

##### `V8.HandleInterrupts`

|     % |   Time | Count |   Mean |   Max | Child                                      |
| ----: | -----: | ----: | -----: | ----: | ------------------------------------------ |
| 59.7% | 32.5ms | 1,006 | 32.3µs | 4.6ms | `V8.FinalizeMaglevConcurrentCompilation`   |
| 12.7% |  6.9ms |     1 |  6.9ms | 6.9ms | `V8.GCHandleGCRequest`                     |
| 10.5% |  5.7ms |   108 |  0.1ms | 1.0ms | `V8.InstallOptimizedFunctions`             |
|  2.5% |  1.4ms |   128 | 10.8µs | 0.7ms | `V8.FinalizeBaselineConcurrentCompilation` |
|  0.5% |  0.3ms |     1 |  0.3ms | 0.3ms | `V8.GC_MC_INCREMENTAL_START`               |

##### `V8.GC_MC_BACKGROUND_MARKING`

|    % |   Time | Count |  Mean |   Max | Child                                  |
| ---: | -----: | ----: | ----: | ----: | -------------------------------------- |
| 0.1% | 34.0µs |    18 | 1.9µs | 7.0µs | `ConcurrentMarking::RunMajor Finished` |

##### `MinorGC`

|     % |   Time | Count |  Mean |    Max | Child                        |
| ----: | -----: | ----: | ----: | -----: | ---------------------------- |
| 98.5% | 48.1ms |     9 | 5.3ms | 14.8ms | `V8.GCScavenger`             |
| <0.1% | 21.0µs |     9 | 2.3µs |  4.0µs | `V8.GC_HEAP_PROLOGUE`        |
| <0.1% | 15.0µs |     9 | 1.7µs |  3.0µs | `V8.GC_HEAP_EPILOGUE`        |
| <0.1% |  6.0µs |     9 | 0.7µs |  1.0µs | `V8.GC_HEAP_DUMP_STATISTICS` |

##### `V8.GCScavenger`

|     % |   Time | Count |  Mean |    Max | Child                           |
| ----: | -----: | ----: | ----: | -----: | ------------------------------- |
| 95.9% | 46.1ms |     9 | 5.1ms | 14.2ms | `V8.GC_SCAVENGER_SCAVENGE`      |
|  3.3% |  1.6ms |     9 | 0.2ms |  0.7ms | `V8.GC_TIME_TO_SAFEPOINT`       |
|  0.1% | 37.0µs |     9 | 4.1µs |  8.0µs | `V8.GC_HEAP_EPILOGUE_SAFEPOINT` |
| <0.1% |  6.0µs |     9 | 0.7µs |  2.0µs | `V8.GC_HEAP_PROLOGUE_SAFEPOINT` |

##### `V8.GC_SCAVENGER_SCAVENGE`

|     % |   Time | Count |   Mean |    Max | Child                                                    |
| ----: | -----: | ----: | -----: | -----: | -------------------------------------------------------- |
| 97.2% | 44.8ms |     9 |  5.0ms | 14.1ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`                |
|  0.9% |  0.4ms |     9 | 48.0µs |  0.1ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`                      |
|  0.3% |  0.1ms |     9 | 13.7µs | 21.0µs | `V8.GC_SCAVENGER_SCAVENGE_COLLECT_OLD_TO_NEW_PAGES`      |
|  0.2% |  0.1ms |     9 | 11.6µs | 31.0µs | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`                    |
|  0.1% |  0.1ms |     9 |  6.3µs | 19.0µs | `V8.GC_SCAVENGER_SCAVENGE_RESTORE_AND_QUARANTINE_PINNED` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`

|     % |   Time | Count |  Mean |    Max | Child                               |
| ----: | -----: | ----: | ----: | -----: | ----------------------------------- |
| 91.4% | 41.0ms |    10 | 4.1ms | 12.7ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL` |
|  2.5% |  1.1ms |     9 | 0.1ms |  0.4ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`    |
| <0.1% |  7.0µs |     9 | 0.8µs |  1.0µs | `Parallel scavenge started`         |

##### `V8.FinalizeMaglevConcurrentCompilation`

|     % |   Time | Count |   Mean |   Max | Child                         |
| ----: | -----: | ----: | -----: | ----: | ----------------------------- |
| 67.8% | 22.0ms | 1,296 | 17.0µs | 2.9ms | `V8.MaglevConcurrentFinalize` |

##### `V8.Maglev.NodeProcessing`

|     % |   Time | Count |   Mean |    Max | Child                     |
| ----: | -----: | ----: | -----: | -----: | ------------------------- |
| 49.9% | 15.8ms |     1 | 15.8ms | 15.8ms | `V8.GC_BACKGROUND_UNPARK` |

##### `V8.CompileIgnition`

|    % | Time | Count | Mean | Max | Child                            |
| ---: | ---: | ----: | ---: | --: | -------------------------------- |
| 0.0% |  0ms |     6 |  0ms | 0ms | `V8.CompileIgnitionFinalization` |

##### `V8.MaglevConcurrentFinalize`

|     % |  Time | Count |  Mean |   Max | Child                              |
| ----: | ----: | ----: | ----: | ----: | ---------------------------------- |
| 29.2% | 6.4ms | 1,198 | 5.4µs | 2.9ms | `V8.Maglev.CodeGeneration`         |
| 22.4% | 4.9ms | 1,294 | 3.8µs | 0.1ms | `V8.Maglev.CommittingDependencies` |

##### `V8.BytecodeBudgetInterrupt`

|    % |  Time | Count |  Mean |    Max | Child                              |
| ---: | ----: | ----: | ----: | -----: | ---------------------------------- |
| 5.3% | 0.9ms | 1,336 | 0.7µs | 27.0µs | `V8.MarkCandidatesForOptimization` |

##### `V8.Compile`

|     % |  Time | Count |   Mean |   Max | Child                            |
| ----: | ----: | ----: | -----: | ----: | -------------------------------- |
| 50.6% | 8.1ms |   197 | 41.3µs | 7.0ms | `V8.CompileIgnition`             |
| 40.4% | 6.5ms |   191 | 34.1µs | 6.2ms | `V8.CompileIgnitionFinalization` |

##### `V8.GCHandleGCRequest`

|     % |  Time | Count |  Mean |   Max | Child                          |
| ----: | ----: | ----: | ----: | ----: | ------------------------------ |
| 99.9% | 6.9ms |     1 | 6.9ms | 6.9ms | `MajorGC`                      |
| <0.1% | 1.0µs |     1 | 1.0µs | 1.0µs | `V8.GC_HEAP_EXTERNAL_EPILOGUE` |

##### `MajorGC`

|     % |  Time | Count |  Mean |   Max | Child                        |
| ----: | ----: | ----: | ----: | ----: | ---------------------------- |
| 98.9% | 6.8ms |     1 | 6.8ms | 6.8ms | `V8.GCFinalizeMC`            |
| <0.1% | 1.0µs |     1 | 1.0µs | 1.0µs | `V8.GC_HEAP_DUMP_STATISTICS` |
| <0.1% | 1.0µs |     1 | 1.0µs | 1.0µs | `V8.GC_HEAP_EPILOGUE`        |
| <0.1% | 1.0µs |     1 | 1.0µs | 1.0µs | `V8.GC_HEAP_PROLOGUE`        |

##### `V8.GCFinalizeMC`

|     % |  Time | Count |   Mean |   Max | Child               |
| ----: | ----: | ----: | -----: | ----: | ------------------- |
| 53.0% | 3.6ms |     2 |  1.8ms | 3.6ms | `V8.GC_MC_EVACUATE` |
| 32.5% | 2.2ms |     1 |  2.2ms | 2.2ms | `V8.GC_MC_MARK`     |
| 11.7% | 0.8ms |     1 |  0.8ms | 0.8ms | `V8.GC_MC_CLEAR`    |
|  1.0% | 0.1ms |     1 |  0.1ms | 0.1ms | `V8.GC_MC_FINISH`   |
|  0.8% | 0.1ms |     2 | 28.5µs | 0.1ms | `V8.GC_MC_SWEEP`    |

##### `V8.Maglev.CodeGeneration`

|    % | Time | Count | Mean | Max | Child                              |
| ---: | ---: | ----: | ---: | --: | ---------------------------------- |
| 0.0% |  0ms |     2 |  0ms | 0ms | `V8.Maglev.CommittingDependencies` |

##### `V8.InstallOptimizedFunctions`

|     % |  Time | Count |   Mean |   Max | Child                           |
| ----: | ----: | ----: | -----: | ----: | ------------------------------- |
| 48.1% | 2.8ms |   114 | 24.1µs | 0.3ms | `V8.OptimizeConcurrentFinalize` |

##### `V8.GC_MC_BACKGROUND_SWEEPING`

|    % |   Time | Count |  Mean |    Max | Child                                      |
| ---: | -----: | ----: | ----: | -----: | ------------------------------------------ |
| 0.5% | 28.0µs |    15 | 1.9µs | 14.0µs | `Sweeper::ConcurrentMajorSweeper Finished` |

##### `V8.GC_MC_EVACUATE`

|     % |   Time | Count |   Mean |    Max | Child                               |
| ----: | -----: | ----: | -----: | -----: | ----------------------------------- |
| 72.9% |  2.6ms |     1 |  2.6ms |  2.6ms | `V8.GC_MC_EVACUATE_COPY`            |
| 24.8% |  0.9ms |     1 |  0.9ms |  0.9ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS` |
|  1.6% |  0.1ms |     1 |  0.1ms |  0.1ms | `V8.GC_MC_EVACUATE_EPILOGUE`        |
|  0.5% | 17.0µs |     1 | 17.0µs | 17.0µs | `V8.GC_MC_EVACUATE_PROLOGUE`        |
|  0.1% |  3.0µs |     1 |  3.0µs |  3.0µs | `V8.GC_MC_EVACUATE_CLEAN_UP`        |

##### `V8.GC_MC_EVACUATE_COPY`

|     % |   Time | Count |  Mean |    Max | Child                                           |
| ----: | -----: | ----: | ----: | -----: | ----------------------------------------------- |
| 98.9% |  2.6ms |     1 | 2.6ms |  2.6ms | `MarkCompactCollector::EvacuatePagesInParallel` |
|  0.6% | 17.0µs |     2 | 8.5µs | 12.0µs | `LiveObjectVisitor::VisitMarkedObjectsNoFail`   |

##### `MarkCompactCollector::EvacuatePagesInParallel`

|     % |  Time | Count |  Mean |   Max | Child                             |
| ----: | ----: | ----: | ----: | ----: | --------------------------------- |
| 98.8% | 2.6ms |     1 | 2.6ms | 2.6ms | `V8.GC_MC_EVACUATE_COPY_PARALLEL` |
|  0.0% |   0ms |     1 |   0ms |   0ms | `PageEvacuationJob started`       |

##### `V8.GC_MC_EVACUATE_COPY_PARALLEL`

|     % |  Time | Count |  Mean |   Max | Child                     |
| ----: | ----: | ----: | ----: | ----: | ------------------------- |
| 99.6% | 2.6ms |    32 | 0.1ms | 0.2ms | `Evacuator::EvacuatePage` |

##### `Evacuator::EvacuatePage`

|     % |  Time | Count |  Mean |   Max | Child                            |
| ----: | ----: | ----: | ----: | ----: | -------------------------------- |
| 98.9% | 2.5ms |    32 | 0.1ms | 0.2ms | `FullEvacuator::RawEvacuatePage` |

##### `FullEvacuator::RawEvacuatePage`

|     % |  Time | Count |   Mean |    Max | Child                                         |
| ----: | ----: | ----: | -----: | -----: | --------------------------------------------- |
| 95.8% | 2.4ms |    27 |  0.1ms |  0.2ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail` |
|  2.3% | 0.1ms |     4 | 14.5µs | 35.0µs | `LiveObjectVisitor::VisitMarkedObjects`       |

##### `LiveObjectVisitor::VisitMarkedObjectsNoFail`

|    % |   Time | Count |  Mean |   Max | Child            |
| ---: | -----: | ----: | ----: | ----: | ---------------- |
| 0.5% | 13.0µs |     4 | 3.3µs | 4.0µs | `V8.GC_MC_SWEEP` |

##### `V8.GC_MC_MARK`

|     % |  Time | Count |   Mean |   Max | Child                                 |
| ----: | ----: | ----: | -----: | ----: | ------------------------------------- |
| 92.4% | 2.1ms |     1 |  2.1ms | 2.1ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL` |
|  3.6% | 0.1ms |     2 | 39.5µs | 0.1ms | `V8.GC_MC_MARK_ROOTS`                 |
|  0.3% | 6.0µs |     1 |  6.0µs | 6.0µs | `V8.GC_MC_MARK_RETAIN_MAPS`           |
|  0.2% | 5.0µs |     1 |  5.0µs | 5.0µs | `V8.GC_MC_MARK_FULL_CLOSURE_SERIAL`   |
|  0.1% | 2.0µs |     1 |  2.0µs | 2.0µs | `V8.GC_MC_MARK_FINISH_INCREMENTAL`    |

##### `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`

|     % |   Time | Count |   Mean |    Max | Child                                          |
| ----: | -----: | ----: | -----: | -----: | ---------------------------------------------- |
|  1.3% | 26.0µs |     2 | 13.0µs | 24.0µs | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING` |
| <0.1% |  1.0µs |     1 |  1.0µs |  1.0µs | `Major concurrent marking rescheduled`         |

##### `V8.GCIncrementalMarking`

|     % |  Time | Count |   Mean |   Max | Child                  |
| ----: | ----: | ----: | -----: | ----: | ---------------------- |
| 92.6% | 0.9ms |    25 | 37.3µs | 0.1ms | `V8.GC_MC_INCREMENTAL` |

##### `V8.GC_MC_INCREMENTAL`

|    % |   Time | Count |  Mean |    Max | Child                                   |
| ---: | -----: | ----: | ----: | -----: | --------------------------------------- |
| 7.8% |  0.1ms |    25 | 2.9µs |  7.0µs | `V8.GC_MC_INCREMENTAL_EMBEDDER_TRACING` |
| 3.6% | 34.0µs |    24 | 1.4µs | 21.0µs | `Major concurrent marking rescheduled`  |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS`

|     % |  Time | Count |  Mean |   Max | Child                                              |
| ----: | ----: | ----: | ----: | ----: | -------------------------------------------------- |
| 44.0% | 0.4ms |     1 | 0.4ms | 0.4ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_SLOTS_MAIN`     |
| 28.8% | 0.3ms |     1 | 0.3ms | 0.3ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_TO_NEW_ROOTS`   |
| 25.8% | 0.2ms |     1 | 0.2ms | 0.2ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_POINTER_TABLES` |
|  0.1% | 1.0µs |     1 | 1.0µs | 1.0µs | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_WEAK`           |
|  0.0% |   0ms |     1 |   0ms |   0ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_CLIENT_HEAPS`   |

##### `V8.GC_MC_CLEAR`

|     % |  Time | Count |  Mean |   Max | Child                             |
| ----: | ----: | ----: | ----: | ----: | --------------------------------- |
| 96.3% | 0.8ms |     1 | 0.8ms | 0.8ms | `V8.GC_MC_CLEAR_JOIN_JOB`         |
|  0.7% | 6.0µs |     8 | 0.8µs | 1.0µs | `ClearStringTableJob started`     |
|  0.0% |   0ms |     1 |   0ms |   0ms | `ClearNonTrivialWeakRefs started` |
|  0.0% |   0ms |     1 |   0ms |   0ms | `ClearTrivialWeakRefJob started`  |
|  0.0% |   0ms |     1 |   0ms |   0ms | `ClearTrustedWeakRefJob started`  |

##### `V8.GC_MC_CLEAR_JOIN_JOB`

|     % |   Time | Count |   Mean |    Max | Child                                        |
| ----: | -----: | ----: | -----: | -----: | -------------------------------------------- |
| 54.1% |  0.4ms |     8 |  0.1ms |  0.1ms | `V8.GC_MC_CLEAR_STRING_TABLE`                |
| 16.2% |  0.1ms |     1 |  0.1ms |  0.1ms | `V8.GC_MC_CLEAR_WEAK_REFERENCES_TRIVIAL`     |
|  5.4% | 42.0µs |     1 | 42.0µs | 42.0µs | `V8.GC_MC_CLEAR_SWEEP_JS_DISPATCH_TABLE`     |
|  4.8% | 37.0µs |     1 | 37.0µs | 37.0µs | `V8.GC_MC_CLEAR_MAPS`                        |
|  3.2% | 25.0µs |     1 | 25.0µs | 25.0µs | `V8.GC_MC_CLEAR_SWEEP_TRUSTED_POINTER_TABLE` |

##### `V8.BytecodeBudgetInterruptWithStackCheck`

|     % |   Time | Count |   Mean |    Max | Child                              |
| ----: | -----: | ----: | -----: | -----: | ---------------------------------- |
| 11.6% |  0.1ms |   166 |  0.5µs |  1.0µs | `V8.MarkCandidatesForOptimization` |
|  2.3% | 17.0µs |     1 | 17.0µs | 17.0µs | `V8.HandleInterrupts`              |

##### `LiveObjectVisitor::VisitMarkedObjects`

|     % |   Time | Count |   Mean |    Max | Child            |
| ----: | -----: | ----: | -----: | -----: | ---------------- |
| 41.4% | 24.0µs |     1 | 24.0µs | 24.0µs | `V8.GC_MC_SWEEP` |

#### Longest instances

Instances of each span with the most time.

##### `V8.Execute`

|      % |    Time | CPU time |   Start | Thread      |
| -----: | ------: | -------: | ------: | ----------- |
| 100.0% | 749.8ms |  679.1ms |   6.5ms | `(unnamed)` |
|   2.3% |  17.4ms |   17.4ms | 123.6ms | `(unnamed)` |

##### `V8.MaglevTask`

|    % |   Time | CPU time |   Start | Thread      |
| ---: | -----: | -------: | ------: | ----------- |
| 6.6% | 37.5ms |   10.4ms | 633.9ms | `(unnamed)` |
| 5.6% | 31.9ms |   18.0ms | 271.0ms | `(unnamed)` |
| 4.7% | 26.8ms |   13.6ms | 277.3ms | `(unnamed)` |
| 4.2% | 24.0ms |   16.0ms | 634.6ms | `(unnamed)` |
| 3.8% | 21.4ms |    2.0ms | 535.1ms | `(unnamed)` |

##### `V8.MaglevBackground`

|    % |   Time | CPU time |   Start | Thread      |
| ---: | -----: | -------: | ------: | ----------- |
| 3.7% | 18.4ms |    0.7ms | 535.1ms | `(unnamed)` |
| 3.2% | 16.1ms |    0.3ms | 430.5ms | `(unnamed)` |
| 3.1% | 15.5ms |    0.4ms | 430.6ms | `(unnamed)` |
| 2.9% | 14.5ms |    0.3ms | 535.2ms | `(unnamed)` |
| 2.5% | 12.7ms |    4.8ms | 644.2ms | `(unnamed)` |

##### `V8.TurbofanTask`

|     % |   Time | CPU time |   Start | Thread      |
| ----: | -----: | -------: | ------: | ----------- |
| 12.4% | 37.8ms |   17.3ms | 530.8ms | `(unnamed)` |
|  6.9% | 21.1ms |    4.5ms | 530.9ms | `(unnamed)` |
|  5.1% | 15.5ms |   15.5ms | 485.2ms | `(unnamed)` |
|  4.5% | 13.6ms |    3.9ms | 657.6ms | `(unnamed)` |
|  4.1% | 12.4ms |    8.0ms | 394.2ms | `(unnamed)` |

##### `V8.OptimizeBackground`

|     % |   Time | CPU time |   Start | Thread      |
| ----: | -----: | -------: | ------: | ----------- |
| 14.1% | 37.8ms |   17.3ms | 530.8ms | `(unnamed)` |
|  5.5% | 14.9ms |   14.9ms | 485.8ms | `(unnamed)` |
|  5.1% | 13.6ms |    3.9ms | 657.6ms | `(unnamed)` |
|  3.3% |  8.9ms |    4.5ms | 394.2ms | `(unnamed)` |
|  3.3% |  8.8ms |    8.7ms | 747.2ms | `(unnamed)` |

##### `V8.Maglev.GraphBuilding`

|    % |   Time | CPU time |   Start | Thread      |
| ---: | -----: | -------: | ------: | ----------- |
| 8.1% | 18.2ms |    0.5ms | 535.1ms | `(unnamed)` |
| 6.9% | 15.4ms |    0.2ms | 430.6ms | `(unnamed)` |
| 4.5% | 10.1ms |    2.2ms | 644.2ms | `(unnamed)` |
| 4.3% |  9.6ms |    2.0ms | 644.4ms | `(unnamed)` |
| 2.3% |  5.1ms |    0.6ms | 387.9ms | `(unnamed)` |

##### `V8.CompileCode`

|     % |    Time | CPU time |   Start | Thread      |
| ----: | ------: | -------: | ------: | ----------- |
| 56.6% | 110.6ms |  110.3ms |  11.4ms | `(unnamed)` |
|  3.9% |   7.7ms |    7.7ms | 142.4ms | `(unnamed)` |
|  1.5% |   3.0ms |    3.0ms | 196.0ms | `(unnamed)` |
|  0.9% |   1.8ms |    1.8ms | 183.1ms | `(unnamed)` |
|  0.5% |   0.9ms |    0.1ms | 166.7ms | `(unnamed)` |

##### `V8.Maglev.CodeAssembly`

|    % |  Time | CPU time |   Start | Thread      |
| ---: | ----: | -------: | ------: | ----------- |
| 4.8% | 6.5ms |    0.2ms | 309.9ms | `(unnamed)` |
| 4.4% | 6.0ms |    0.3ms | 309.7ms | `(unnamed)` |
| 2.9% | 4.0ms |    0.1ms | 195.8ms | `(unnamed)` |
| 2.1% | 2.9ms |    2.9ms | 396.4ms | `(unnamed)` |
| 2.0% | 2.8ms |    0.1ms | 388.1ms | `(unnamed)` |

##### `V8.ScriptCompiler`

|     % |    Time | CPU time |  Start | Thread      |
| ----: | ------: | -------: | -----: | ----------- |
| 99.6% | 112.2ms |  111.9ms | 11.3ms | `(unnamed)` |
|  0.4% |   0.4ms |    0.4ms |  6.1ms | `(unnamed)` |

##### `V8.CompileScript`

|     % |    Time | CPU time |  Start | Thread      |
| ----: | ------: | -------: | -----: | ----------- |
| 99.6% | 112.0ms |  111.7ms | 11.3ms | `(unnamed)` |
|  0.4% |   0.4ms |    0.4ms |  6.1ms | `(unnamed)` |

##### `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL`

|     % |   Time | CPU time |   Start | Thread      |
| ----: | -----: | -------: | ------: | ----------- |
| 10.9% | 12.3ms |    4.5ms | 433.0ms | `(unnamed)` |
| 10.0% | 11.2ms |    0.6ms | 432.6ms | `(unnamed)` |
|  9.5% | 10.6ms |    0.8ms | 432.5ms | `(unnamed)` |
|  7.4% |  8.4ms |    7.6ms | 602.1ms | `(unnamed)` |
|  7.2% |  8.0ms |    2.1ms | 432.2ms | `(unnamed)` |

##### `V8.ParseProgram`

|     % |   Time | CPU time |  Start | Thread      |
| ----: | -----: | -------: | -----: | ----------- |
| 99.9% | 94.7ms |   94.4ms | 11.4ms | `(unnamed)` |
|  0.1% |  0.1ms |    0.1ms |  6.2ms | `(unnamed)` |

##### `V8.GC_BACKGROUND_SAFEPOINT`

|     % |   Time | CPU time |   Start | Thread      |
| ----: | -----: | -------: | ------: | ----------- |
| 21.1% | 18.0ms |   10.0µs | 535.2ms | `(unnamed)` |
| 20.8% | 17.8ms |   47.0µs | 535.2ms | `(unnamed)` |
| 17.8% | 15.2ms |   25.0µs | 430.6ms | `(unnamed)` |
|  8.9% |  7.6ms |   34.0µs | 645.9ms | `(unnamed)` |
|  8.9% |  7.6ms |   18.0µs | 645.9ms | `(unnamed)` |

##### `V8.PreParse`

|     % |   Time | CPU time |  Start | Thread      |
| ----: | -----: | -------: | -----: | ----------- |
| 25.1% | 18.0ms |   18.0ms | 35.6ms | `(unnamed)` |
|  3.2% |  2.3ms |    2.3ms | 25.6ms | `(unnamed)` |
|  3.0% |  2.1ms |    2.1ms | 60.1ms | `(unnamed)` |
|  2.2% |  1.6ms |    1.6ms | 57.3ms | `(unnamed)` |
|  1.5% |  1.1ms |    1.1ms | 64.5ms | `(unnamed)` |

##### `V8.StackGuard`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 11.8% | 6.9ms |    5.0ms | 674.0ms | `(unnamed)` |
|  7.9% | 4.6ms |    0.1ms | 396.6ms | `(unnamed)` |
|  7.0% | 4.1ms |    0.3ms | 290.0ms | `(unnamed)` |
|  5.0% | 2.9ms |    0.1ms | 294.6ms | `(unnamed)` |
|  4.5% | 2.6ms |    0.3ms | 731.0ms | `(unnamed)` |

##### `V8.HandleInterrupts`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 12.7% | 6.9ms |    5.0ms | 674.0ms | `(unnamed)` |
|  8.5% | 4.6ms |    0.1ms | 396.6ms | `(unnamed)` |
|  7.6% | 4.1ms |    0.3ms | 290.0ms | `(unnamed)` |
|  5.4% | 2.9ms |    0.1ms | 294.6ms | `(unnamed)` |
|  4.8% | 2.6ms |    0.3ms | 731.0ms | `(unnamed)` |

##### `V8.GC_MC_BACKGROUND_MARKING`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 19.0% | 9.4ms |    0.3ms | 646.8ms | `(unnamed)` |
| 18.9% | 9.4ms |    5.6ms | 646.9ms | `(unnamed)` |
| 16.0% | 7.9ms |    2.4ms | 647.7ms | `(unnamed)` |
| 15.3% | 7.6ms |    1.1ms | 657.5ms | `(unnamed)` |
|  9.0% | 4.4ms |    0.2ms | 653.2ms | `(unnamed)` |

##### `MinorGC`

|     % |   Time | CPU time |   Start | Thread      | Attributes                                     |
| ----: | -----: | -------: | ------: | ----------- | ---------------------------------------------- |
| 30.4% | 14.8ms |    7.0ms | 430.6ms | `(unnamed)` | `cause=allocation failure, reclaimed=4.02 MiB` |
| 22.2% | 10.8ms |    9.2ms | 601.4ms | `(unnamed)` | `cause=allocation failure, reclaimed=6.28 MiB` |
| 18.0% |  8.8ms |    4.7ms | 535.2ms | `(unnamed)` | `cause=allocation failure, reclaimed=8.89 MiB` |
| 10.8% |  5.3ms |    4.6ms | 309.8ms | `(unnamed)` | `cause=allocation failure, reclaimed=3.33 MiB` |
|  5.9% |  2.9ms |    2.2ms | 344.0ms | `(unnamed)` | `cause=allocation failure, reclaimed=1.69 MiB` |

##### `V8.GC_BACKGROUND_UNPARK`

|     % |   Time | CPU time |   Start | Thread      |
| ----: | -----: | -------: | ------: | ----------- |
| 32.4% | 15.8ms |   30.0µs | 430.7ms | `(unnamed)` |
| 29.3% | 14.3ms |   32.0µs | 535.2ms | `(unnamed)` |
| 12.8% |  6.3ms |   10.0µs | 309.9ms | `(unnamed)` |
| 11.7% |  5.7ms |   26.0µs | 139.9ms | `(unnamed)` |
|  7.7% |  3.7ms |   11.0µs | 388.8ms | `(unnamed)` |

##### `V8.GCScavenger`

|     % |   Time | CPU time |   Start | Thread      |
| ----: | -----: | -------: | ------: | ----------- |
| 30.7% | 14.8ms |    6.9ms | 430.6ms | `(unnamed)` |
| 22.4% | 10.8ms |    9.1ms | 601.5ms | `(unnamed)` |
| 18.0% |  8.7ms |    4.6ms | 535.2ms | `(unnamed)` |
| 10.8% |  5.2ms |    4.6ms | 309.8ms | `(unnamed)` |
|  5.9% |  2.8ms |    2.1ms | 344.0ms | `(unnamed)` |

##### `V8.GC_SCAVENGER_SCAVENGE`

|     % |   Time | CPU time |   Start | Thread      |
| ----: | -----: | -------: | ------: | ----------- |
| 30.9% | 14.2ms |    6.9ms | 431.1ms | `(unnamed)` |
| 23.3% | 10.7ms |    9.1ms | 601.5ms | `(unnamed)` |
| 18.3% |  8.4ms |    4.5ms | 535.4ms | `(unnamed)` |
|  9.7% |  4.5ms |    4.5ms | 310.5ms | `(unnamed)` |
|  5.8% |  2.7ms |    2.1ms | 344.2ms | `(unnamed)` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`

|     % |   Time | CPU time |   Start | Thread      |
| ----: | -----: | -------: | ------: | ----------- |
| 31.4% | 14.1ms |    6.7ms | 431.2ms | `(unnamed)` |
| 23.5% | 10.5ms |    8.8ms | 601.6ms | `(unnamed)` |
| 18.1% |  8.1ms |    4.3ms | 535.5ms | `(unnamed)` |
|  9.7% |  4.4ms |    4.4ms | 310.6ms | `(unnamed)` |
|  5.7% |  2.6ms |    2.0ms | 344.2ms | `(unnamed)` |

##### `V8.MaglevDestructBackground`

|     % |   Time | CPU time |   Start | Thread      |
| ----: | -----: | -------: | ------: | ----------- |
| 30.9% | 12.9ms |    1.5ms | 657.5ms | `(unnamed)` |
| 11.0% |  4.6ms |   24.0µs | 196.1ms | `(unnamed)` |
|  7.2% |  3.0ms |   31.0µs | 700.5ms | `(unnamed)` |
|  4.1% |  1.7ms |    0.2ms | 717.7ms | `(unnamed)` |
|  3.8% |  1.6ms |   33.0µs | 301.4ms | `(unnamed)` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`

|     % |   Time | CPU time |   Start | Thread      |
| ----: | -----: | -------: | ------: | ----------- |
| 31.0% | 12.7ms |    6.5ms | 431.4ms | `(unnamed)` |
| 21.6% |  8.8ms |    7.7ms | 601.8ms | `(unnamed)` |
| 18.0% |  7.4ms |    4.2ms | 535.6ms | `(unnamed)` |
| 10.0% |  4.1ms |    4.1ms | 310.9ms | `(unnamed)` |
|  5.2% |  2.1ms |    1.5ms | 344.6ms | `(unnamed)` |

##### `V8.ParseFunction`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 19.0% | 7.5ms |    7.5ms | 142.4ms | `(unnamed)` |
|  3.4% | 1.3ms |    1.3ms | 183.1ms | `(unnamed)` |
|  1.4% | 0.6ms |    0.6ms | 185.2ms | `(unnamed)` |
|  1.2% | 0.5ms |    0.5ms | 161.1ms | `(unnamed)` |
|  0.9% | 0.4ms |    0.4ms | 133.0ms | `(unnamed)` |

##### `V8.FinalizeMaglevConcurrentCompilation`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 14.3% | 4.6ms |    0.1ms | 396.6ms | `(unnamed)` |
|  9.0% | 2.9ms |    0.1ms | 294.6ms | `(unnamed)` |
|  8.1% | 2.6ms |    0.3ms | 731.0ms | `(unnamed)` |
|  6.5% | 2.1ms |    0.2ms | 352.4ms | `(unnamed)` |
|  5.6% | 1.8ms |    0.2ms | 698.7ms | `(unnamed)` |

##### `V8.Maglev.NodeProcessing`

|     % |   Time | CPU time |   Start | Thread      |
| ----: | -----: | -------: | ------: | ----------- |
| 49.9% | 15.8ms |   46.0µs | 430.7ms | `(unnamed)` |
|  1.4% |  0.5ms |    0.5ms | 636.4ms | `(unnamed)` |
|  1.4% |  0.4ms |    0.4ms | 274.9ms | `(unnamed)` |
|  0.8% |  0.3ms |    0.3ms | 711.1ms | `(unnamed)` |
|  0.6% |  0.2ms |   42.0µs | 656.8ms | `(unnamed)` |

##### `V8.Maglev.RegisterAllocation`

|    % |  Time | CPU time |   Start | Thread      |
| ---: | ----: | -------: | ------: | ----------- |
| 6.1% | 1.8ms |    0.2ms | 376.2ms | `(unnamed)` |
| 3.5% | 1.0ms |    0.1ms | 308.9ms | `(unnamed)` |
| 2.6% | 0.8ms |   38.0µs | 328.2ms | `(unnamed)` |
| 1.8% | 0.5ms |    0.5ms | 711.3ms | `(unnamed)` |
| 1.4% | 0.4ms |    0.4ms | 636.9ms | `(unnamed)` |

##### `V8.CompileIgnition`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 28.4% | 7.0ms |    7.0ms | 107.1ms | `(unnamed)` |
|  1.0% | 0.3ms |    0.3ms | 151.7ms | `(unnamed)` |
|  1.0% | 0.2ms |    0.3ms | 121.6ms | `(unnamed)` |
|  0.7% | 0.2ms |    0.2ms | 184.5ms | `(unnamed)` |
|  0.5% | 0.1ms |    0.1ms | 190.6ms | `(unnamed)` |

##### `FlushInstructionCache`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 18.7% | 4.4ms |   29.0µs | 196.1ms | `(unnamed)` |
| 16.8% | 3.9ms |   16.0µs | 195.8ms | `(unnamed)` |
|  9.4% | 2.2ms |   49.0µs | 277.3ms | `(unnamed)` |
|  7.1% | 1.7ms |   30.0µs | 273.1ms | `(unnamed)` |
|  4.9% | 1.1ms |   17.0µs | 243.9ms | `(unnamed)` |

##### `V8.MaglevConcurrentFinalize`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 13.3% | 2.9ms |    0.1ms | 294.6ms | `(unnamed)` |
| 10.2% | 2.3ms |   42.0µs | 731.0ms | `(unnamed)` |
|  7.0% | 1.5ms |    0.1ms | 448.1ms | `(unnamed)` |
|  6.0% | 1.3ms |   36.0µs | 698.7ms | `(unnamed)` |
|  4.1% | 0.9ms |   24.0µs | 475.0ms | `(unnamed)` |

##### `V8.BytecodeBudgetInterrupt`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 22.3% | 3.6ms |   24.0µs | 247.7ms | `(unnamed)` |
| 10.5% | 1.7ms |   27.0µs | 322.2ms | `(unnamed)` |
|  3.9% | 0.6ms |   19.0µs | 169.1ms | `(unnamed)` |
|  3.5% | 0.6ms |    8.0µs | 245.0ms | `(unnamed)` |
|  2.8% | 0.4ms |   24.0µs | 684.5ms | `(unnamed)` |

##### `V8.Maglev.DeadCodeMarking`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 29.3% | 4.7ms |    4.7ms | 746.4ms | `(unnamed)` |
| 21.9% | 3.5ms |   28.0µs | 215.2ms | `(unnamed)` |
|  9.2% | 1.5ms |    1.5ms | 745.2ms | `(unnamed)` |
|  1.8% | 0.3ms |   14.0µs | 732.6ms | `(unnamed)` |
|  0.9% | 0.1ms |    0.1ms | 220.7ms | `(unnamed)` |

##### `V8.Compile`

|     % |   Time | CPU time |   Start | Thread      |
| ----: | -----: | -------: | ------: | ----------- |
| 99.0% | 15.9ms |   15.9ms | 106.0ms | `(unnamed)` |
|  1.0% |  0.2ms |    0.2ms |   6.3ms | `(unnamed)` |

##### `V8.CompileIgnitionFinalization`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 42.9% | 6.2ms |    6.2ms | 114.1ms | `(unnamed)` |
| 20.2% | 2.9ms |    2.9ms | 196.1ms | `(unnamed)` |
|  5.4% | 0.8ms |    0.8ms | 158.5ms | `(unnamed)` |
|  1.4% | 0.2ms |    0.2ms | 184.7ms | `(unnamed)` |
|  0.5% | 0.1ms |    0.1ms | 153.2ms | `(unnamed)` |

##### `V8.GCHandleGCRequest`

|      % |  Time | CPU time |   Start | Thread      |
| -----: | ----: | -------: | ------: | ----------- |
| 100.0% | 6.9ms |    5.0ms | 674.0ms | `(unnamed)` |

##### `MajorGC`

|      % |  Time | CPU time |   Start | Thread      | Attributes                                                               |
| -----: | ----: | -------: | ------: | ----------- | ------------------------------------------------------------------------ |
| 100.0% | 6.9ms |    4.9ms | 674.0ms | `(unnamed)` | `cause=finalize incremental marking via stack guard, reclaimed=23.9 MiB` |

##### `V8.GCFinalizeMC`

|      % |  Time | CPU time |   Start | Thread      |
| -----: | ----: | -------: | ------: | ----------- |
| 100.0% | 6.8ms |    4.9ms | 674.0ms | `(unnamed)` |

##### `V8.Maglev.CodeGeneration`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 44.8% | 2.9ms |    0.1ms | 294.6ms | `(unnamed)` |
| 34.6% | 2.2ms |   17.0µs | 731.0ms | `(unnamed)` |
|  1.3% | 0.1ms |    6.0µs | 733.9ms | `(unnamed)` |
|  0.9% | 0.1ms |    0.1ms | 754.3ms | `(unnamed)` |
|  0.8% | 0.1ms |    0.1ms | 259.6ms | `(unnamed)` |

##### `V8.InstallOptimizedFunctions`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 18.2% | 1.0ms |    1.0ms | 590.6ms | `(unnamed)` |
| 15.9% | 0.9ms |    0.9ms | 501.8ms | `(unnamed)` |
|  6.3% | 0.4ms |    0.4ms | 627.3ms | `(unnamed)` |
|  6.0% | 0.3ms |    0.3ms | 558.5ms | `(unnamed)` |
|  3.0% | 0.2ms |    0.2ms | 222.3ms | `(unnamed)` |

##### `V8.GC_MC_BACKGROUND_SWEEPING`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 48.9% | 2.8ms |   36.0µs | 682.1ms | `(unnamed)` |
| 47.9% | 2.7ms |    2.7ms | 682.1ms | `(unnamed)` |
|  3.2% | 0.2ms |    0.2ms | 684.7ms | `(unnamed)` |

##### `V8.GC_MC_EVACUATE`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 99.9% | 3.6ms |    3.6ms | 677.1ms | `(unnamed)` |
|  0.1% | 4.0µs |    4.0µs | 680.8ms | `(unnamed)` |

##### `V8.GC_MC_EVACUATE_COPY`

|      % |  Time | CPU time |   Start | Thread      |
| -----: | ----: | -------: | ------: | ----------- |
| 100.0% | 2.6ms |    2.6ms | 677.2ms | `(unnamed)` |

##### `MarkCompactCollector::EvacuatePagesInParallel`

|      % |  Time | CPU time |   Start | Thread      |
| -----: | ----: | -------: | ------: | ----------- |
| 100.0% | 2.6ms |    2.6ms | 677.2ms | `(unnamed)` |

##### `V8.GC_MC_EVACUATE_COPY_PARALLEL`

|      % |  Time | CPU time |   Start | Thread      |
| -----: | ----: | -------: | ------: | ----------- |
| 100.0% | 2.6ms |    2.6ms | 677.2ms | `(unnamed)` |

##### `Evacuator::EvacuatePage`

|    % |  Time | CPU time |   Start | Thread      |
| ---: | ----: | -------: | ------: | ----------- |
| 8.6% | 0.2ms |    0.2ms | 679.1ms | `(unnamed)` |
| 8.4% | 0.2ms |    0.2ms | 678.7ms | `(unnamed)` |
| 8.4% | 0.2ms |    0.2ms | 678.5ms | `(unnamed)` |
| 8.4% | 0.2ms |    0.2ms | 679.4ms | `(unnamed)` |
| 8.2% | 0.2ms |    0.2ms | 678.3ms | `(unnamed)` |

##### `FullEvacuator::RawEvacuatePage`

|    % |  Time | CPU time |   Start | Thread      | Attributes                        |
| ---: | ----: | -------: | ------: | ----------- | --------------------------------- |
| 8.7% | 0.2ms |    0.2ms | 679.2ms | `(unnamed)` | `evacuation_mode=page-new-to-old` |
| 8.5% | 0.2ms |    0.2ms | 678.5ms | `(unnamed)` | `evacuation_mode=page-new-to-old` |
| 8.5% | 0.2ms |    0.2ms | 678.7ms | `(unnamed)` | `evacuation_mode=page-new-to-old` |
| 8.5% | 0.2ms |    0.2ms | 679.4ms | `(unnamed)` | `evacuation_mode=page-new-to-old` |
| 8.3% | 0.2ms |    0.2ms | 678.3ms | `(unnamed)` | `evacuation_mode=page-new-to-old` |

##### `LiveObjectVisitor::VisitMarkedObjectsNoFail`

|    % |  Time | CPU time |   Start | Thread      |
| ---: | ----: | -------: | ------: | ----------- |
| 8.9% | 0.2ms |    0.2ms | 679.2ms | `(unnamed)` |
| 8.7% | 0.2ms |    0.2ms | 678.5ms | `(unnamed)` |
| 8.7% | 0.2ms |    0.2ms | 678.7ms | `(unnamed)` |
| 8.7% | 0.2ms |    0.2ms | 679.4ms | `(unnamed)` |
| 8.5% | 0.2ms |    0.2ms | 678.3ms | `(unnamed)` |

##### `V8.GC_MC_MARK`

|      % |  Time | CPU time |   Start | Thread      |
| -----: | ----: | -------: | ------: | ----------- |
| 100.0% | 2.2ms |    0.3ms | 674.1ms | `(unnamed)` |

##### `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`

|      % |  Time | CPU time |   Start | Thread      |
| -----: | ----: | -------: | ------: | ----------- |
| 100.0% | 2.1ms |    0.1ms | 674.2ms | `(unnamed)` |

##### `V8.GC_TIME_TO_SAFEPOINT`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 38.7% | 0.7ms |   18.0µs | 309.8ms | `(unnamed)` |
| 27.4% | 0.5ms |   11.0µs | 430.6ms | `(unnamed)` |
| 10.4% | 0.2ms |   14.0µs | 535.2ms | `(unnamed)` |
|  9.3% | 0.2ms |   11.0µs | 388.2ms | `(unnamed)` |
|  8.3% | 0.1ms |    8.0µs | 645.9ms | `(unnamed)` |

##### `V8.GC_SCAVENGER_SCAVENGE_ROOTS`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 33.9% | 0.4ms |    0.4ms | 344.3ms | `(unnamed)` |
| 20.6% | 0.2ms |    0.2ms | 310.6ms | `(unnamed)` |
| 15.6% | 0.2ms |    0.2ms | 601.6ms | `(unnamed)` |
| 10.8% | 0.1ms |    0.1ms | 431.2ms | `(unnamed)` |
|  4.7% | 0.1ms |    0.1ms | 535.5ms | `(unnamed)` |

##### `V8.GCIncrementalMarking`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 12.6% | 0.1ms |    0.1ms | 663.9ms | `(unnamed)` |
| 11.6% | 0.1ms |    0.1ms | 660.9ms | `(unnamed)` |
| 11.5% | 0.1ms |    0.1ms | 671.3ms | `(unnamed)` |
| 10.8% | 0.1ms |    0.1ms | 662.6ms | `(unnamed)` |
|  5.6% | 0.1ms |    0.1ms | 674.0ms | `(unnamed)` |

##### `V8.GC_MC_INCREMENTAL`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 13.3% | 0.1ms |    0.1ms | 663.9ms | `(unnamed)` |
| 12.3% | 0.1ms |    0.1ms | 660.9ms | `(unnamed)` |
| 12.1% | 0.1ms |    0.1ms | 671.3ms | `(unnamed)` |
| 11.4% | 0.1ms |    0.1ms | 662.7ms | `(unnamed)` |
|  5.4% | 0.1ms |    0.1ms | 669.0ms | `(unnamed)` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS`

|      % |  Time | CPU time |   Start | Thread      |
| -----: | ----: | -------: | ------: | ----------- |
| 100.0% | 0.9ms |    0.9ms | 679.8ms | `(unnamed)` |

##### `V8.GC_MC_CLEAR`

|      % |  Time | CPU time |   Start | Thread      |
| -----: | ----: | -------: | ------: | ----------- |
| 100.0% | 0.8ms |    0.8ms | 676.3ms | `(unnamed)` |

##### `V8.GC_MC_CLEAR_JOIN_JOB`

|      % |  Time | CPU time |   Start | Thread      |
| -----: | ----: | -------: | ------: | ----------- |
| 100.0% | 0.8ms |    0.8ms | 676.3ms | `(unnamed)` |

##### `V8.BytecodeBudgetInterruptWithStackCheck`

|    % |   Time | CPU time |   Start | Thread      |
| ---: | -----: | -------: | ------: | ----------- |
| 3.7% | 27.0µs |   26.0µs | 162.0ms | `(unnamed)` |
| 3.7% | 27.0µs |   27.0µs | 164.1ms | `(unnamed)` |
| 3.6% | 26.0µs |   27.0µs | 237.7ms | `(unnamed)` |
| 2.8% | 20.0µs |   20.0µs | 150.9ms | `(unnamed)` |
| 2.6% | 19.0µs |   19.0µs | 339.2ms | `(unnamed)` |

##### `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`

|     % |   Time | CPU time |   Start | Thread      |
| ----: | -----: | -------: | ------: | ----------- |
| 32.2% |  0.1ms |    0.1ms | 543.6ms | `(unnamed)` |
| 13.7% |  0.1ms |    0.1ms | 140.7ms | `(unnamed)` |
| 13.0% |  0.1ms |    0.1ms | 445.3ms | `(unnamed)` |
| 11.3% | 49.0µs |   49.0µs | 612.1ms | `(unnamed)` |
|  7.6% | 33.0µs |   33.0µs | 390.2ms | `(unnamed)` |

##### `RememberedSetUpdatingItem::Process`

|     % |   Time | CPU time |   Start | Thread      |
| ----: | -----: | -------: | ------: | ----------- |
| 13.3% | 48.0µs |   47.0µs | 680.3ms | `(unnamed)` |
| 11.9% | 43.0µs |   43.0µs | 680.3ms | `(unnamed)` |
| 11.1% | 40.0µs |   40.0µs | 680.4ms | `(unnamed)` |
|  5.8% | 21.0µs |   21.0µs | 680.2ms | `(unnamed)` |
|  5.6% | 20.0µs |   20.0µs | 680.4ms | `(unnamed)` |

##### `V8.GCDeoptMarkedAllocationSites`

|     % |   Time | CPU time |   Start | Thread      |
| ----: | -----: | -------: | ------: | ----------- |
| 52.7% | 48.0µs |   47.0µs | 544.0ms | `(unnamed)` |
| 25.3% | 23.0µs |   23.0µs | 346.9ms | `(unnamed)` |
| 22.0% | 20.0µs |   20.0µs | 390.3ms | `(unnamed)` |

##### `LiveObjectVisitor::VisitMarkedObjects`

|     % |   Time | CPU time |   Start | Thread      |
| ----: | -----: | -------: | ------: | ----------- |
| 60.3% | 35.0µs |   35.0µs | 679.7ms | `(unnamed)` |
| 34.5% | 20.0µs |   19.0µs | 679.7ms | `(unnamed)` |
|  3.4% |  2.0µs |    2.0µs | 679.7ms | `(unnamed)` |
|  1.7% |  1.0µs |    1.0µs | 679.7ms | `(unnamed)` |

##### `Major concurrent marking rescheduled`

|     % |   Time | CPU time |   Start | Thread      |
| ----: | -----: | -------: | ------: | ----------- |
| 58.3% | 21.0µs |   21.0µs | 653.1ms | `(unnamed)` |
|  5.6% |  2.0µs |    1.0µs | 664.0ms | `(unnamed)` |
|  2.8% |  1.0µs |    1.0µs | 647.8ms | `(unnamed)` |
|  2.8% |  1.0µs |      0ms | 648.2ms | `(unnamed)` |
|  2.8% |  1.0µs |    1.0µs | 654.4ms | `(unnamed)` |

##### `ConcurrentMarking::RunMajor Finished`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 20.6% | 7.0µs |    2.0µs | 656.2ms | `(unnamed)` |
| 14.7% | 5.0µs |    2.0µs | 665.1ms | `(unnamed)` |
|  8.8% | 3.0µs |    2.0µs | 655.6ms | `(unnamed)` |
|  8.8% | 3.0µs |    2.0µs | 667.7ms | `(unnamed)` |
|  8.8% | 3.0µs |    2.0µs | 675.6ms | `(unnamed)` |

##### `Sweeper::ConcurrentMajorSweeper Finished`

|     % |   Time | CPU time |   Start | Thread      |
| ----: | -----: | -------: | ------: | ----------- |
| 50.0% | 14.0µs |   14.0µs | 684.5ms | `(unnamed)` |
|  7.1% |  2.0µs |    1.0µs | 684.2ms | `(unnamed)` |
|  7.1% |  2.0µs |    2.0µs | 684.9ms | `(unnamed)` |
|  7.1% |  2.0µs |    2.0µs | 684.9ms | `(unnamed)` |
|  3.6% |  1.0µs |    1.0µs | 684.5ms | `(unnamed)` |

##### `Parallel scavenge started`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 14.3% | 1.0µs |    1.0µs | 139.6ms | `(unnamed)` |
| 14.3% | 1.0µs |    1.0µs | 253.7ms | `(unnamed)` |
| 14.3% | 1.0µs |    1.0µs | 310.6ms | `(unnamed)` |
| 14.3% | 1.0µs |    1.0µs | 344.2ms | `(unnamed)` |
| 14.3% | 1.0µs |      0ms | 388.4ms | `(unnamed)` |

##### `ClearStringTableJob started`

|     % |  Time | CPU time |   Start | Thread      |
| ----: | ----: | -------: | ------: | ----------- |
| 16.7% | 1.0µs |      0ms | 676.3ms | `(unnamed)` |
| 16.7% | 1.0µs |      0ms | 676.3ms | `(unnamed)` |
| 16.7% | 1.0µs |    1.0µs | 676.3ms | `(unnamed)` |
| 16.7% | 1.0µs |    1.0µs | 676.3ms | `(unnamed)` |
| 16.7% | 1.0µs |      0ms | 676.3ms | `(unnamed)` |

##### `Major concurrent marking started`

|      % |  Time | CPU time |   Start | Thread      |
| -----: | ----: | -------: | ------: | ----------- |
| 100.0% | 1.0µs |    1.0µs | 646.3ms | `(unnamed)` |

##### `PointersUpdatingJob started`

|      % |  Time | CPU time |   Start | Thread      |
| -----: | ----: | -------: | ------: | ----------- |
| 100.0% | 1.0µs |    2.0µs | 680.1ms | `(unnamed)` |

### Self CPU time

Thread spans with the most time on a CPU, excluding child spans.

|     % | CPU time | Count |    Mean |     Max | Span                                           |
| ----: | -------: | ----: | ------: | ------: | ---------------------------------------------- |
| 53.5% |  404.4ms |     2 | 202.2ms | 391.8ms | `V8.Execute`                                   |
| 28.0% |  212.2ms |   115 |   1.8ms |  17.3ms | `V8.OptimizeBackground`                        |
| 19.3% |  146.0ms | 1,296 |   0.1ms |   3.7ms | `V8.Maglev.GraphBuilding`                      |
| 13.7% |  103.8ms | 1,296 |   0.1ms |   2.9ms | `V8.Maglev.CodeAssembly`                       |
|  9.4% |   71.5ms | 6,208 |  11.5µs |  18.0ms | `V8.PreParse`                                  |
|  5.2% |   39.5ms | 2,671 |  14.8µs |   7.5ms | `V8.ParseFunction`                             |
|  5.2% |   39.5ms |    33 |   1.2ms |   7.6ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
|  3.9% |   29.4ms |    10 |   2.9ms |   7.7ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`            |
|  3.5% |   26.2ms | 1,296 |  20.2µs |   0.5ms | `V8.Maglev.RegisterAllocation`                 |
|  3.2% |   24.6ms | 2,869 |   8.6µs |   7.0ms | `V8.CompileIgnition`                           |
|  3.0% |   23.1ms |     2 |  11.5ms |  22.9ms | `V8.ParseProgram`                              |
|  2.3% |   17.4ms |    18 |   1.0ms |   5.6ms | `V8.GC_MC_BACKGROUND_MARKING`                  |
|  2.1% |   16.2ms | 1,296 |  12.5µs |   1.5ms | `V8.MaglevDestructBackground`                  |
|  2.1% |   16.1ms | 2,673 |   6.0µs |   0.1ms | `V8.CompileCode`                               |
|  2.1% |   15.8ms | 1,296 |  12.2µs |   0.5ms | `V8.Maglev.NodeProcessing`                     |
|  1.9% |   14.5ms | 2,869 |   5.1µs |   6.2ms | `V8.CompileIgnitionFinalization`               |
|  1.6% |   12.4ms | 1,296 |   9.6µs |   4.7ms | `V8.Maglev.DeadCodeMarking`                    |
|  1.1% |    8.3ms |   406 |  20.5µs |   1.2ms | `V8.MaglevTask`                                |
|  1.0% |    7.6ms | 3,630 |   2.1µs |   0.1ms | `V8.BytecodeBudgetInterrupt`                   |
|  0.9% |    6.6ms | 3,780 |   1.7µs |   0.1ms | `FlushInstructionCache`                        |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % | CPU time | Count |   Mean |    Max | Span                               |
| ----: | -------: | ----: | -----: | -----: | ---------------------------------- |
| 28.0% |  212.2ms |   115 |  1.8ms | 17.3ms | `V8.OptimizeBackground`            |
| 19.3% |  146.0ms | 1,296 |  0.1ms |  3.7ms | `V8.Maglev.GraphBuilding`          |
| 13.7% |  103.8ms | 1,296 |  0.1ms |  2.9ms | `V8.Maglev.CodeAssembly`           |
|  3.5% |   26.2ms | 1,296 | 20.2µs |  0.5ms | `V8.Maglev.RegisterAllocation`     |
|  3.2% |   24.6ms | 2,869 |  8.6µs |  7.0ms | `V8.CompileIgnition`               |
|  2.1% |   16.2ms | 1,296 | 12.5µs |  1.5ms | `V8.MaglevDestructBackground`      |
|  2.1% |   16.1ms | 2,673 |  6.0µs |  0.1ms | `V8.CompileCode`                   |
|  2.1% |   15.8ms | 1,296 | 12.2µs |  0.5ms | `V8.Maglev.NodeProcessing`         |
|  1.9% |   14.5ms | 2,869 |  5.1µs |  6.2ms | `V8.CompileIgnitionFinalization`   |
|  1.6% |   12.4ms | 1,296 |  9.6µs |  4.7ms | `V8.Maglev.DeadCodeMarking`        |
|  1.1% |    8.3ms |   406 | 20.5µs |  1.2ms | `V8.MaglevTask`                    |
|  0.9% |    6.6ms | 3,780 |  1.7µs |  0.1ms | `FlushInstructionCache`            |
|  0.9% |    6.6ms | 1,296 |  5.1µs |  0.1ms | `V8.MaglevBackground`              |
|  0.8% |    6.3ms | 1,296 |  4.9µs |  0.3ms | `V8.MaglevConcurrentFinalize`      |
|  0.6% |    4.8ms | 1,296 |  3.7µs |  0.1ms | `V8.Maglev.CommittingDependencies` |
|  0.6% |    4.4ms |   578 |  7.6µs |  0.1ms | `V8.DeoptimizeCode`                |
|  0.5% |    3.6ms |   342 | 10.4µs |  0.1ms | `V8.Maglev.Truncation`             |
|  0.4% |    3.0ms |   108 | 27.4µs |  1.0ms | `V8.InstallOptimizedFunctions`     |
|  0.3% |    2.6ms |   114 | 22.6µs |  0.3ms | `V8.OptimizeConcurrentFinalize`    |
|  0.3% |    2.4ms |    88 | 27.8µs |  1.4ms | `V8.TurbofanTask`                  |

##### Script

|     % | CPU time | Count |    Mean |     Max | Span                                       |
| ----: | -------: | ----: | ------: | ------: | ------------------------------------------ |
| 53.5% |  404.4ms |     2 | 202.2ms | 391.8ms | `V8.Execute`                               |
|  1.0% |    7.6ms | 3,630 |   2.1µs |   0.1ms | `V8.BytecodeBudgetInterrupt`               |
|  0.3% |    2.1ms | 1,202 |   1.8µs |   0.1ms | `V8.StackGuard`                            |
|  0.3% |    2.0ms | 1,210 |   1.6µs |  28.0µs | `V8.HandleInterrupts`                      |
|  0.1% |    0.6ms |   229 |   2.7µs |  27.0µs | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### Garbage collection

|     % | CPU time | Count |   Mean |    Max | Span                                            |
| ----: | -------: | ----: | -----: | -----: | ----------------------------------------------- |
|  5.2% |   39.5ms |    33 |  1.2ms |  7.6ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL`  |
|  2.3% |   17.4ms |    18 |  1.0ms |  5.6ms | `V8.GC_MC_BACKGROUND_MARKING`                   |
|  0.4% |    2.9ms |     3 |  1.0ms |  2.7ms | `V8.GC_MC_BACKGROUND_SWEEPING`                  |
|  0.3% |    2.4ms |    29 |  0.1ms |  0.2ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail`   |
| <0.1% |    0.4ms |    40 |  8.8µs | 47.0µs | `RememberedSetUpdatingItem::Process`            |
| <0.1% |    0.3ms |    11 | 30.0µs | 47.0µs | `V8.GC_BACKGROUND_SAFEPOINT`                    |
| <0.1% |    0.1ms |     6 | 20.5µs | 32.0µs | `V8.GC_BACKGROUND_UNPARK`                       |
| <0.1% |    0.1ms |     3 | 30.0µs | 47.0µs | `V8.GCDeoptMarkedAllocationSites`               |
| <0.1% |    0.1ms |    32 |  1.6µs | 16.0µs | `FullEvacuator::RawEvacuatePage`                |
| <0.1% |   40.0µs |    26 |  1.5µs | 21.0µs | `Major concurrent marking rescheduled`          |
| <0.1% |   33.0µs |     4 |  8.3µs | 19.0µs | `LiveObjectVisitor::VisitMarkedObjects`         |
| <0.1% |   31.0µs |    32 |  1.0µs |  5.0µs | `Evacuator::EvacuatePage`                       |
| <0.1% |   30.0µs |     1 | 30.0µs | 30.0µs | `MarkCompactCollector::EvacuatePagesInParallel` |
| <0.1% |   26.0µs |    15 |  1.7µs | 14.0µs | `Sweeper::ConcurrentMajorSweeper Finished`      |
| <0.1% |   20.0µs |    18 |  1.1µs |  2.0µs | `ConcurrentMarking::RunMajor Finished`          |
| <0.1% |    7.0µs |     9 |  0.8µs |  1.0µs | `Parallel scavenge started`                     |
| <0.1% |    7.0µs |     1 |  7.0µs |  7.0µs | `V8.GCHandleGCRequest`                          |
| <0.1% |    3.0µs |     8 |  0.4µs |  1.0µs | `ClearStringTableJob started`                   |
| <0.1% |    2.0µs |     1 |  2.0µs |  2.0µs | `PointersUpdatingJob started`                   |
| <0.1% |    1.0µs |     1 |  1.0µs |  1.0µs | `ClearNonTrivialWeakRefs started`               |

##### Parsing

|    % | CPU time | Count |   Mean |    Max | Span               |
| ---: | -------: | ----: | -----: | -----: | ------------------ |
| 9.4% |   71.5ms | 6,208 | 11.5µs | 18.0ms | `V8.PreParse`      |
| 5.2% |   39.5ms | 2,671 | 14.8µs |  7.5ms | `V8.ParseFunction` |
| 3.0% |   23.1ms |     2 | 11.5ms | 22.9ms | `V8.ParseProgram`  |

##### Garbage collection pause

|     % | CPU time | Count |   Mean |    Max | Span                                                |
| ----: | -------: | ----: | -----: | -----: | --------------------------------------------------- |
|  3.9% |   29.4ms |    10 |  2.9ms |  7.7ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`                 |
|  0.1% |    1.1ms |     9 |  0.1ms |  0.4ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`                    |
|  0.1% |    0.8ms |    25 | 33.2µs |  0.1ms | `V8.GC_MC_INCREMENTAL`                              |
|  0.1% |    0.7ms |     9 |  0.1ms |  0.1ms | `MinorGC`                                           |
|  0.1% |    0.5ms |     9 |  0.1ms |  0.1ms | `V8.GC_SCAVENGER_SCAVENGE`                          |
|  0.1% |    0.4ms |     9 | 48.2µs |  0.1ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`                 |
|  0.1% |    0.4ms |     8 |  0.1ms |  0.1ms | `V8.GC_MC_CLEAR_STRING_TABLE`                       |
| <0.1% |    0.3ms |     9 | 38.8µs |  0.1ms | `V8.GCScavenger`                                    |
| <0.1% |    0.3ms |     9 | 33.8µs | 46.0µs | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`           |
| <0.1% |    0.3ms |     1 |  0.3ms |  0.3ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_TO_NEW_ROOTS`    |
| <0.1% |    0.2ms |     1 |  0.2ms |  0.2ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_POINTER_TABLES`  |
| <0.1% |    0.2ms |     1 |  0.2ms |  0.2ms | `V8.GC_MC_INCREMENTAL_START`                        |
| <0.1% |    0.2ms |     3 |  0.1ms |  0.1ms | `V8.GC_MC_MARK_ROOTS`                               |
| <0.1% |    0.1ms |     1 |  0.1ms |  0.1ms | `V8.GC_MC_CLEAR_WEAK_REFERENCES_TRIVIAL`            |
| <0.1% |    0.1ms |     9 | 13.6µs | 21.0µs | `V8.GC_SCAVENGER_SCAVENGE_COLLECT_OLD_TO_NEW_PAGES` |
| <0.1% |    0.1ms |     9 | 11.3µs | 30.0µs | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`               |
| <0.1% |    0.1ms |     8 | 11.5µs |  0.1ms | `V8.GC_MC_SWEEP`                                    |
| <0.1% |    0.1ms |    11 |  7.1µs | 18.0µs | `V8.GC_TIME_TO_SAFEPOINT`                           |
| <0.1% |    0.1ms |    25 |  3.0µs | 32.0µs | `V8.GCIncrementalMarking`                           |
| <0.1% |    0.1ms |     1 |  0.1ms |  0.1ms | `V8.GC_MC_MARK`                                     |

### Total CPU time

Thread spans with the most time on a CPU, including child spans.

|     % | CPU time | Count |    Mean |     Max | Span                                           |
| ----: | -------: | ----: | ------: | ------: | ---------------------------------------------- |
| 89.8% |  679.1ms |     2 | 339.6ms | 679.1ms | `V8.Execute`                                   |
| 45.1% |  341.2ms |   406 |   0.8ms |  18.0ms | `V8.MaglevTask`                                |
| 41.9% |  316.7ms | 1,296 |   0.2ms |   5.0ms | `V8.MaglevBackground`                          |
| 28.4% |  214.7ms |    88 |   2.4ms |  17.3ms | `V8.TurbofanTask`                              |
| 28.1% |  212.3ms |   115 |   1.8ms |  17.3ms | `V8.OptimizeBackground`                        |
| 25.2% |  190.6ms | 2,673 |   0.1ms | 110.3ms | `V8.CompileCode`                               |
| 19.3% |  146.1ms | 1,296 |   0.1ms |   3.7ms | `V8.Maglev.GraphBuilding`                      |
| 14.8% |  112.3ms |     2 |  56.2ms | 111.9ms | `V8.ScriptCompiler`                            |
| 14.8% |  112.1ms |     2 |  56.0ms | 111.7ms | `V8.CompileScript`                             |
| 14.0% |  106.1ms | 1,296 |   0.1ms |   2.9ms | `V8.Maglev.CodeAssembly`                       |
| 12.5% |   94.5ms |     2 |  47.3ms |  94.4ms | `V8.ParseProgram`                              |
|  9.4% |   71.5ms | 6,208 |  11.5µs |  18.0ms | `V8.PreParse`                                  |
|  5.2% |   39.5ms | 2,671 |  14.8µs |   7.5ms | `V8.ParseFunction`                             |
|  5.2% |   39.5ms |    33 |   1.2ms |   7.6ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
|  4.4% |   33.3ms |     9 |   3.7ms |   9.2ms | `MinorGC`                                      |
|  4.3% |   32.6ms |     9 |   3.6ms |   9.1ms | `V8.GCScavenger`                               |
|  4.2% |   32.1ms |     9 |   3.6ms |   9.1ms | `V8.GC_SCAVENGER_SCAVENGE`                     |
|  4.1% |   31.3ms | 1,202 |  26.1µs |   5.0ms | `V8.StackGuard`                                |
|  4.1% |   30.9ms |     9 |   3.4ms |   8.8ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`      |
|  3.9% |   29.4ms |    10 |   2.9ms |   7.7ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`            |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % | CPU time | Count |   Mean |     Max | Span                                     |
| ----: | -------: | ----: | -----: | ------: | ---------------------------------------- |
| 45.1% |  341.2ms |   406 |  0.8ms |  18.0ms | `V8.MaglevTask`                          |
| 41.9% |  316.7ms | 1,296 |  0.2ms |   5.0ms | `V8.MaglevBackground`                    |
| 28.4% |  214.7ms |    88 |  2.4ms |  17.3ms | `V8.TurbofanTask`                        |
| 28.1% |  212.3ms |   115 |  1.8ms |  17.3ms | `V8.OptimizeBackground`                  |
| 25.2% |  190.6ms | 2,673 |  0.1ms | 110.3ms | `V8.CompileCode`                         |
| 19.3% |  146.1ms | 1,296 |  0.1ms |   3.7ms | `V8.Maglev.GraphBuilding`                |
| 14.8% |  112.1ms |     2 | 56.0ms | 111.7ms | `V8.CompileScript`                       |
| 14.0% |  106.1ms | 1,296 |  0.1ms |   2.9ms | `V8.Maglev.CodeAssembly`                 |
|  3.5% |   26.2ms | 1,296 | 20.2µs |   0.5ms | `V8.Maglev.RegisterAllocation`           |
|  3.2% |   24.6ms | 2,869 |  8.6µs |   7.0ms | `V8.CompileIgnition`                     |
|  2.1% |   16.2ms | 1,296 | 12.5µs |   1.5ms | `V8.MaglevDestructBackground`            |
|  2.1% |   16.1ms |     2 |  8.0ms |  15.9ms | `V8.Compile`                             |
|  2.1% |   15.8ms | 1,296 | 12.2µs |   0.5ms | `V8.Maglev.NodeProcessing`               |
|  2.0% |   14.9ms | 1,006 | 14.8µs |   0.6ms | `V8.FinalizeMaglevConcurrentCompilation` |
|  1.9% |   14.5ms | 2,869 |  5.1µs |   6.2ms | `V8.CompileIgnitionFinalization`         |
|  1.6% |   12.5ms | 1,296 |  9.6µs |   0.3ms | `V8.MaglevConcurrentFinalize`            |
|  1.6% |   12.4ms | 1,296 |  9.6µs |   4.7ms | `V8.Maglev.DeadCodeMarking`              |
|  0.9% |    6.6ms | 3,780 |  1.7µs |   0.1ms | `FlushInstructionCache`                  |
|  0.8% |    5.7ms |   108 |  0.1ms |   1.0ms | `V8.InstallOptimizedFunctions`           |
|  0.6% |    4.9ms | 1,296 |  3.8µs |   0.1ms | `V8.Maglev.CommittingDependencies`       |

##### Script

|     % | CPU time | Count |    Mean |     Max | Span                                       |
| ----: | -------: | ----: | ------: | ------: | ------------------------------------------ |
| 89.8% |  679.1ms |     2 | 339.6ms | 679.1ms | `V8.Execute`                               |
|  4.1% |   31.3ms | 1,202 |  26.1µs |   5.0ms | `V8.StackGuard`                            |
|  3.9% |   29.3ms | 1,210 |  24.2µs |   5.0ms | `V8.HandleInterrupts`                      |
|  1.1% |    8.4ms | 3,630 |   2.3µs |   0.1ms | `V8.BytecodeBudgetInterrupt`               |
|  0.1% |    0.7ms |   229 |   3.1µs |  27.0µs | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### Garbage collection

|     % | CPU time | Count |   Mean |    Max | Span                                            |
| ----: | -------: | ----: | -----: | -----: | ----------------------------------------------- |
|  5.2% |   39.5ms |    33 |  1.2ms |  7.6ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL`  |
|  2.3% |   17.4ms |    18 |  1.0ms |  5.6ms | `V8.GC_MC_BACKGROUND_MARKING`                   |
|  0.7% |    5.0ms |     1 |  5.0ms |  5.0ms | `V8.GCHandleGCRequest`                          |
|  0.4% |    2.9ms |     3 |  1.0ms |  2.7ms | `V8.GC_MC_BACKGROUND_SWEEPING`                  |
|  0.3% |    2.6ms |     1 |  2.6ms |  2.6ms | `MarkCompactCollector::EvacuatePagesInParallel` |
|  0.3% |    2.6ms |    32 |  0.1ms |  0.2ms | `Evacuator::EvacuatePage`                       |
|  0.3% |    2.5ms |    32 |  0.1ms |  0.2ms | `FullEvacuator::RawEvacuatePage`                |
|  0.3% |    2.5ms |    29 |  0.1ms |  0.2ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail`   |
| <0.1% |    0.4ms |    40 |  8.8µs | 47.0µs | `RememberedSetUpdatingItem::Process`            |
| <0.1% |    0.3ms |    11 | 30.0µs | 47.0µs | `V8.GC_BACKGROUND_SAFEPOINT`                    |
| <0.1% |    0.1ms |     6 | 20.5µs | 32.0µs | `V8.GC_BACKGROUND_UNPARK`                       |
| <0.1% |    0.1ms |     3 | 30.0µs | 47.0µs | `V8.GCDeoptMarkedAllocationSites`               |
| <0.1% |    0.1ms |     4 | 14.3µs | 35.0µs | `LiveObjectVisitor::VisitMarkedObjects`         |
| <0.1% |   40.0µs |    26 |  1.5µs | 21.0µs | `Major concurrent marking rescheduled`          |
| <0.1% |   26.0µs |    15 |  1.7µs | 14.0µs | `Sweeper::ConcurrentMajorSweeper Finished`      |
| <0.1% |   20.0µs |    18 |  1.1µs |  2.0µs | `ConcurrentMarking::RunMajor Finished`          |
| <0.1% |    7.0µs |     9 |  0.8µs |  1.0µs | `Parallel scavenge started`                     |
| <0.1% |    3.0µs |     8 |  0.4µs |  1.0µs | `ClearStringTableJob started`                   |
| <0.1% |    2.0µs |     1 |  2.0µs |  2.0µs | `PointersUpdatingJob started`                   |
| <0.1% |    1.0µs |     1 |  1.0µs |  1.0µs | `ClearNonTrivialWeakRefs started`               |

##### Parsing

|     % | CPU time | Count |   Mean |    Max | Span               |
| ----: | -------: | ----: | -----: | -----: | ------------------ |
| 12.5% |   94.5ms |     2 | 47.3ms | 94.4ms | `V8.ParseProgram`  |
|  9.4% |   71.5ms | 6,208 | 11.5µs | 18.0ms | `V8.PreParse`      |
|  5.2% |   39.5ms | 2,671 | 14.8µs |  7.5ms | `V8.ParseFunction` |

##### Garbage collection pause

|     % | CPU time | Count |   Mean |   Max | Span                                           |
| ----: | -------: | ----: | -----: | ----: | ---------------------------------------------- |
|  4.4% |   33.3ms |     9 |  3.7ms | 9.2ms | `MinorGC`                                      |
|  4.3% |   32.6ms |     9 |  3.6ms | 9.1ms | `V8.GCScavenger`                               |
|  4.2% |   32.1ms |     9 |  3.6ms | 9.1ms | `V8.GC_SCAVENGER_SCAVENGE`                     |
|  4.1% |   30.9ms |     9 |  3.4ms | 8.8ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`      |
|  3.9% |   29.4ms |    10 |  2.9ms | 7.7ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`            |
|  0.7% |    4.9ms |     1 |  4.9ms | 4.9ms | `MajorGC`                                      |
|  0.6% |    4.9ms |     1 |  4.9ms | 4.9ms | `V8.GCFinalizeMC`                              |
|  0.5% |    3.6ms |     2 |  1.8ms | 3.6ms | `V8.GC_MC_EVACUATE`                            |
|  0.3% |    2.6ms |     1 |  2.6ms | 2.6ms | `V8.GC_MC_EVACUATE_COPY`                       |
|  0.3% |    2.6ms |     1 |  2.6ms | 2.6ms | `V8.GC_MC_EVACUATE_COPY_PARALLEL`              |
|  0.1% |    1.1ms |     9 |  0.1ms | 0.4ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`               |
|  0.1% |    1.0ms |    25 | 40.5µs | 0.1ms | `V8.GCIncrementalMarking`                      |
|  0.1% |    0.9ms |    25 | 37.5µs | 0.1ms | `V8.GC_MC_INCREMENTAL`                         |
|  0.1% |    0.9ms |     1 |  0.9ms | 0.9ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS`            |
|  0.1% |    0.8ms |     1 |  0.8ms | 0.8ms | `V8.GC_MC_CLEAR`                               |
|  0.1% |    0.8ms |     1 |  0.8ms | 0.8ms | `V8.GC_MC_CLEAR_JOIN_JOB`                      |
|  0.1% |    0.4ms |     9 | 48.2µs | 0.1ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`            |
|  0.1% |    0.4ms |     8 |  0.1ms | 0.1ms | `V8.GC_MC_CLEAR_STRING_TABLE`                  |
|  0.1% |    0.4ms |     1 |  0.4ms | 0.4ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_SLOTS_MAIN` |
| <0.1% |    0.4ms |     1 |  0.4ms | 0.4ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_PARALLEL`   |

### Count

Thread spans with the most occurrences recorded.

|     % | Count | Span                               |
| ----: | ----: | ---------------------------------- |
| 13.2% | 6,208 | `V8.PreParse`                      |
|  8.1% | 3,780 | `FlushInstructionCache`            |
|  7.7% | 3,630 | `V8.BytecodeBudgetInterrupt`       |
|  6.1% | 2,869 | `V8.CompileIgnition`               |
|  6.1% | 2,869 | `V8.CompileIgnitionFinalization`   |
|  5.7% | 2,673 | `V8.CompileCode`                   |
|  5.7% | 2,671 | `V8.ParseFunction`                 |
|  3.2% | 1,502 | `V8.MarkCandidatesForOptimization` |
|  2.8% | 1,296 | `V8.Maglev.CodeAssembly`           |
|  2.8% | 1,296 | `V8.Maglev.CodeGeneration`         |
|  2.8% | 1,296 | `V8.Maglev.CommittingDependencies` |
|  2.8% | 1,296 | `V8.Maglev.DeadCodeMarking`        |
|  2.8% | 1,296 | `V8.Maglev.GraphBuilding`          |
|  2.8% | 1,296 | `V8.Maglev.NodeProcessing`         |
|  2.8% | 1,296 | `V8.Maglev.RegisterAllocation`     |
|  2.8% | 1,296 | `V8.MaglevBackground`              |
|  2.8% | 1,296 | `V8.MaglevConcurrentFinalize`      |
|  2.8% | 1,296 | `V8.MaglevConcurrentPrepare`       |
|  2.8% | 1,296 | `V8.MaglevDestructBackground`      |
|  2.6% | 1,210 | `V8.HandleInterrupts`              |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|    % | Count | Span                                     |
| ---: | ----: | ---------------------------------------- |
| 8.1% | 3,780 | `FlushInstructionCache`                  |
| 6.1% | 2,869 | `V8.CompileIgnition`                     |
| 6.1% | 2,869 | `V8.CompileIgnitionFinalization`         |
| 5.7% | 2,673 | `V8.CompileCode`                         |
| 3.2% | 1,502 | `V8.MarkCandidatesForOptimization`       |
| 2.8% | 1,296 | `V8.Maglev.CodeAssembly`                 |
| 2.8% | 1,296 | `V8.Maglev.CodeGeneration`               |
| 2.8% | 1,296 | `V8.Maglev.CommittingDependencies`       |
| 2.8% | 1,296 | `V8.Maglev.DeadCodeMarking`              |
| 2.8% | 1,296 | `V8.Maglev.GraphBuilding`                |
| 2.8% | 1,296 | `V8.Maglev.NodeProcessing`               |
| 2.8% | 1,296 | `V8.Maglev.RegisterAllocation`           |
| 2.8% | 1,296 | `V8.MaglevBackground`                    |
| 2.8% | 1,296 | `V8.MaglevConcurrentFinalize`            |
| 2.8% | 1,296 | `V8.MaglevConcurrentPrepare`             |
| 2.8% | 1,296 | `V8.MaglevDestructBackground`            |
| 2.1% | 1,006 | `V8.FinalizeMaglevConcurrentCompilation` |
| 1.2% |   578 | `V8.DeoptimizeCode`                      |
| 0.9% |   406 | `V8.MaglevTask`                          |
| 0.7% |   342 | `V8.Maglev.Truncation`                   |

##### Script

|     % | Count | Span                                       |
| ----: | ----: | ------------------------------------------ |
|  7.7% | 3,630 | `V8.BytecodeBudgetInterrupt`               |
|  2.6% | 1,210 | `V8.HandleInterrupts`                      |
|  2.6% | 1,202 | `V8.StackGuard`                            |
|  0.5% |   229 | `V8.BytecodeBudgetInterruptWithStackCheck` |
| <0.1% |     2 | `V8.Execute`                               |

##### Garbage collection

|     % | Count | Span                                           |
| ----: | ----: | ---------------------------------------------- |
|  0.1% |    40 | `RememberedSetUpdatingItem::Process`           |
|  0.1% |    33 | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
|  0.1% |    32 | `Evacuator::EvacuatePage`                      |
|  0.1% |    32 | `FullEvacuator::RawEvacuatePage`               |
|  0.1% |    29 | `LiveObjectVisitor::VisitMarkedObjectsNoFail`  |
|  0.1% |    26 | `Major concurrent marking rescheduled`         |
| <0.1% |    18 | `ConcurrentMarking::RunMajor Finished`         |
| <0.1% |    18 | `V8.GC_MC_BACKGROUND_MARKING`                  |
| <0.1% |    15 | `Sweeper::ConcurrentMajorSweeper Finished`     |
| <0.1% |    11 | `V8.GC_BACKGROUND_SAFEPOINT`                   |
| <0.1% |     9 | `Parallel scavenge started`                    |
| <0.1% |     8 | `ClearStringTableJob started`                  |
| <0.1% |     6 | `V8.GC_BACKGROUND_UNPARK`                      |
| <0.1% |     4 | `LiveObjectVisitor::VisitMarkedObjects`        |
| <0.1% |     3 | `V8.GCDeoptMarkedAllocationSites`              |
| <0.1% |     3 | `V8.GC_MC_BACKGROUND_SWEEPING`                 |
| <0.1% |     1 | `ClearNonTrivialWeakRefs started`              |
| <0.1% |     1 | `ClearTrivialWeakRefJob started`               |
| <0.1% |     1 | `ClearTrustedWeakRefJob started`               |
| <0.1% |     1 | `Major concurrent marking started`             |

##### Parsing

|     % | Count | Span               |
| ----: | ----: | ------------------ |
| 13.2% | 6,208 | `V8.PreParse`      |
|  5.7% | 2,671 | `V8.ParseFunction` |
| <0.1% |     2 | `V8.ParseProgram`  |

##### Garbage collection pause

|     % | Count | Span                                                     |
| ----: | ----: | -------------------------------------------------------- |
|  0.1% |    25 | `V8.GCIncrementalMarking`                                |
|  0.1% |    25 | `V8.GC_MC_INCREMENTAL`                                   |
|  0.1% |    25 | `V8.GC_MC_INCREMENTAL_EMBEDDER_TRACING`                  |
| <0.1% |    11 | `V8.GC_TIME_TO_SAFEPOINT`                                |
| <0.1% |    10 | `V8.GC_HEAP_DUMP_STATISTICS`                             |
| <0.1% |    10 | `V8.GC_HEAP_EPILOGUE`                                    |
| <0.1% |    10 | `V8.GC_HEAP_EPILOGUE_SAFEPOINT`                          |
| <0.1% |    10 | `V8.GC_HEAP_EXTERNAL_EPILOGUE`                           |
| <0.1% |    10 | `V8.GC_HEAP_PROLOGUE`                                    |
| <0.1% |    10 | `V8.GC_HEAP_PROLOGUE_SAFEPOINT`                          |
| <0.1% |    10 | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`                      |
| <0.1% |     9 | `MinorGC`                                                |
| <0.1% |     9 | `V8.GCScavenger`                                         |
| <0.1% |     9 | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`                    |
| <0.1% |     9 | `V8.GC_SCAVENGER_RESIZE_NEW_SPACE`                       |
| <0.1% |     9 | `V8.GC_SCAVENGER_SCAVENGE`                               |
| <0.1% |     9 | `V8.GC_SCAVENGER_SCAVENGE_COLLECT_OLD_TO_NEW_PAGES`      |
| <0.1% |     9 | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`                      |
| <0.1% |     9 | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`                |
| <0.1% |     9 | `V8.GC_SCAVENGER_SCAVENGE_RESTORE_AND_QUARANTINE_PINNED` |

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
|  4.3% |     1 | `V8.GCMarkCompactorMarkingSummary` |
|  4.3% |     1 | `V8.GCMarkCompactorSummary`        |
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

##### `V8.GCMarkCompactorMarkingSummary`

|      % | Count | Thread      |
| -----: | ----: | ----------- |
| 100.0% |     1 | `(unnamed)` |

##### `V8.GCMarkCompactorSummary`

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
| `Heap used after collection`  |       10 | 12.5 MiB at 130.2ms | 24.1 MiB | 38.6 MiB at 612.3ms | 12.5 MiB | 22.7 MiB | `···▁▁▁▂▂▃▃▄▅▅▅▇▇██▄▄` |
| `Heap used before collection` |       10 | 13.2 MiB at 129.5ms |   28 MiB | 46.6 MiB at 674.0ms | 13.2 MiB | 46.6 MiB | `···▁▁▁▂▂▃▃▅▅▅▅▇█████` |
