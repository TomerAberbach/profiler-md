# Trace diff

Recorded 49,478 → 46,891 events (-2,587, -5.2%) over 676.8ms → 756.6ms (+79.80ms, +11.8%).

| Category                 | Change |     Delta |               % |              Time |           Count |
| ------------------------ | -----: | --------: | --------------: | ----------------: | --------------: |
| Compilation              | +13.4% | +103.06ms | 113.9% → 115.5% | 771.0ms → 874.1ms | 33,214 → 31,072 |
| Script                   |  +6.1% |  +25.56ms |   61.8% → 58.7% | 418.5ms → 444.1ms |   6,777 → 6,273 |
| Garbage collection       | +78.5% | +132.66ms |   25.0% → 39.9% | 169.0ms → 301.7ms |       186 → 131 |
| Parsing                  | +12.9% |  +15.38ms |   17.6% → 17.8% | 119.1ms → 134.5ms |           8,881 |
| Garbage collection pause | +60.6% |  +21.57ms |     5.3% → 7.6% |   35.6ms → 57.2ms |       415 → 529 |
| Other                    |  -2.8% |  -17.00µs |            0.1% |             0.6ms |               5 |

Threads run concurrently, so percentages can sum to more than 100%.

## Threads

Threads with the largest change in time in spans.

| Change |     Delta |               % |          Time |           Count | Thread      |
| -----: | --------: | --------------: | ------------: | --------------: | ----------- |
| +19.7% | +298.21ms | 223.7% → 239.5% | 1.51s → 1.81s | 49,478 → 46,891 | `(unnamed)` |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

#### Regressions

Thread spans with the largest increase in time, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |    Delta |             % |              Time |         Count |              Mean |               Max | Span                                           |
| ------: | -------: | ------------: | ----------------: | ------------: | ----------------: | ----------------: | ---------------------------------------------- |
| +168.7% | +53.59ms |  4.7% → 11.3% |   31.8ms → 85.3ms |       10 → 11 |     3.2ms → 7.8ms |    8.1ms → 18.0ms | `V8.GC_BACKGROUND_SAFEPOINT`                   |
|  +56.7% | +40.66ms | 10.6% → 14.8% |  71.7ms → 112.3ms |       41 → 33 |     1.7ms → 3.4ms |    5.5ms → 12.3ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
| +121.2% | +23.94ms |   2.9% → 5.8% |   19.7ms → 43.7ms | 1,315 → 1,296 |   15.0µs → 33.7µs |     1.9ms → 8.0ms | `V8.MaglevBackground`                          |
|   +5.6% | +22.13ms | 58.3% → 55.0% | 394.2ms → 416.4ms |             2 | 197.1ms → 208.2ms | 381.9ms → 403.7ms | `V8.Execute`                                   |
|  +73.5% | +20.62ms |   4.1% → 6.4% |   28.0ms → 48.7ms |             6 |     4.7ms → 8.1ms |    6.3ms → 15.8ms | `V8.GC_BACKGROUND_UNPARK`                      |
|  +58.4% | +18.25ms |   4.6% → 6.5% |   31.3ms → 49.5ms |       13 → 18 |     2.4ms → 2.8ms |     6.8ms → 9.4ms | `V8.GC_MC_BACKGROUND_MARKING`                  |
|   +8.1% | +17.76ms | 32.2% → 31.2% | 218.2ms → 236.0ms |     123 → 115 |     1.8ms → 2.1ms |   22.6ms → 19.8ms | `V8.OptimizeBackground`                        |
|  +73.0% | +17.29ms |   3.5% → 5.4% |   23.7ms → 41.0ms |            10 |     2.4ms → 4.1ms |    6.1ms → 12.7ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`            |
|  +10.2% | +16.17ms | 23.4% → 23.1% | 158.4ms → 174.6ms | 1,315 → 1,296 |             0.1ms |     4.8ms → 7.7ms | `V8.Maglev.GraphBuilding`                      |
|  +51.1% | +14.15ms |   4.1% → 5.5% |   27.7ms → 41.9ms | 1,315 → 1,296 |   21.1µs → 32.3µs |    5.2ms → 12.9ms | `V8.MaglevDestructBackground`                  |
|   +8.2% |  +8.60ms | 15.5% → 15.0% | 105.0ms → 113.6ms | 1,315 → 1,296 |             0.1ms |     3.5ms → 2.8ms | `V8.Maglev.CodeAssembly`                       |
| +280.4% |  +7.71ms |   0.4% → 1.4% |    2.7ms → 10.5ms | 1,173 → 1,006 |    2.3µs → 10.4µs |     0.2ms → 4.5ms | `V8.FinalizeMaglevConcurrentCompilation`       |
|  +24.0% |  +7.69ms |   4.7% → 5.2% |   32.0ms → 39.7ms |         2,671 |   12.0µs → 14.9µs |     1.4ms → 7.5ms | `V8.ParseFunction`                             |
|  +74.5% |  +6.91ms |   1.4% → 2.1% |    9.3ms → 16.2ms | 1,315 → 1,296 |    7.1µs → 12.5µs |     2.3ms → 4.7ms | `V8.Maglev.DeadCodeMarking`                    |
|  +22.3% |  +6.46ms |   4.3% → 4.7% |   29.0ms → 35.4ms |      100 → 88 |     0.3ms → 0.4ms |   10.2ms → 16.7ms | `V8.TurbofanTask`                              |
|   +7.6% |  +5.03ms |   9.8% → 9.5% |   66.5ms → 71.5ms |         6,208 |   10.7µs → 11.5µs |   20.7ms → 18.0ms | `V8.PreParse`                                  |
|  +22.0% |  +4.74ms |   3.2% → 3.5% |   21.6ms → 26.3ms |     676 → 406 |    31.9µs → 0.1ms |     7.0ms → 7.4ms | `V8.MaglevTask`                                |
| +111.1% |  +2.97ms |   0.4% → 0.7% |     2.7ms → 5.6ms |        10 → 3 |     0.3ms → 1.9ms |     1.5ms → 2.8ms | `V8.GC_MC_BACKGROUND_SWEEPING`                 |
|  +75.2% |  +2.76ms |   0.5% → 0.9% |     3.7ms → 6.4ms | 1,315 → 1,296 |     2.8µs → 5.0µs |     2.0ms → 2.9ms | `V8.Maglev.CodeGeneration`                     |
|  +12.9% |  +2.66ms |   3.0% → 3.1% |   20.6ms → 23.3ms |             2 |   10.3ms → 11.6ms |   20.6ms → 23.2ms | `V8.ParseProgram`                              |

##### Compilation

|  Change |    Delta |             % |              Time |         Count |            Mean |             Max | Span                                       |
| ------: | -------: | ------------: | ----------------: | ------------: | --------------: | --------------: | ------------------------------------------ |
| +121.2% | +23.94ms |   2.9% → 5.8% |   19.7ms → 43.7ms | 1,315 → 1,296 | 15.0µs → 33.7µs |   1.9ms → 8.0ms | `V8.MaglevBackground`                      |
|   +8.1% | +17.76ms | 32.2% → 31.2% | 218.2ms → 236.0ms |     123 → 115 |   1.8ms → 2.1ms | 22.6ms → 19.8ms | `V8.OptimizeBackground`                    |
|  +10.2% | +16.17ms | 23.4% → 23.1% | 158.4ms → 174.6ms | 1,315 → 1,296 |           0.1ms |   4.8ms → 7.7ms | `V8.Maglev.GraphBuilding`                  |
|  +51.1% | +14.15ms |   4.1% → 5.5% |   27.7ms → 41.9ms | 1,315 → 1,296 | 21.1µs → 32.3µs |  5.2ms → 12.9ms | `V8.MaglevDestructBackground`              |
|   +8.2% |  +8.60ms | 15.5% → 15.0% | 105.0ms → 113.6ms | 1,315 → 1,296 |           0.1ms |   3.5ms → 2.8ms | `V8.Maglev.CodeAssembly`                   |
| +280.4% |  +7.71ms |   0.4% → 1.4% |    2.7ms → 10.5ms | 1,173 → 1,006 |  2.3µs → 10.4µs |   0.2ms → 4.5ms | `V8.FinalizeMaglevConcurrentCompilation`   |
|  +74.5% |  +6.91ms |   1.4% → 2.1% |    9.3ms → 16.2ms | 1,315 → 1,296 |  7.1µs → 12.5µs |   2.3ms → 4.7ms | `V8.Maglev.DeadCodeMarking`                |
|  +22.3% |  +6.46ms |   4.3% → 4.7% |   29.0ms → 35.4ms |      100 → 88 |   0.3ms → 0.4ms | 10.2ms → 16.7ms | `V8.TurbofanTask`                          |
|  +22.0% |  +4.74ms |   3.2% → 3.5% |   21.6ms → 26.3ms |     676 → 406 |  31.9µs → 0.1ms |   7.0ms → 7.4ms | `V8.MaglevTask`                            |
|  +75.2% |  +2.76ms |   0.5% → 0.9% |     3.7ms → 6.4ms | 1,315 → 1,296 |   2.8µs → 5.0µs |   2.0ms → 2.9ms | `V8.Maglev.CodeGeneration`                 |
|  +13.3% |  +2.39ms |          2.7% |   18.0ms → 20.4ms |         2,673 |   6.7µs → 7.6µs |   1.2ms → 0.9ms | `V8.CompileCode`                           |
|  +10.3% |  +2.19ms |          3.1% |   21.1ms → 23.3ms | 3,806 → 3,780 |   5.6µs → 6.2µs |   2.6ms → 4.4ms | `FlushInstructionCache`                    |
| +132.3% |  +1.32ms |   0.1% → 0.3% |     1.0ms → 2.3ms |     124 → 116 |  8.0µs → 19.9µs |   0.1ms → 1.2ms | `V8.OptimizeCode`                          |
|  +66.9% |  +1.19ms |   0.3% → 0.4% |     1.8ms → 3.0ms |     114 → 108 | 15.6µs → 27.4µs |   0.5ms → 1.0ms | `V8.InstallOptimizedFunctions`             |
|   +7.2% |  +1.06ms |   2.2% → 2.1% |   14.8ms → 15.8ms | 1,315 → 1,296 | 11.2µs → 12.2µs |           0.5ms | `V8.Maglev.NodeProcessing`                 |
|   +9.8% |  +0.95ms |          1.4% |    9.7ms → 10.7ms | 1,315 → 1,296 |   7.4µs → 8.2µs |   0.9ms → 1.5ms | `V8.MaglevConcurrentFinalize`              |
|  +71.5% |  +0.58ms |   0.1% → 0.2% |     0.8ms → 1.4ms |     172 → 128 |  4.7µs → 10.8µs |   0.1ms → 0.7ms | `V8.FinalizeBaselineConcurrentCompilation` |
|  +23.4% |  +0.27ms |          0.2% |     1.2ms → 1.4ms |     124 → 116 |  9.3µs → 12.2µs |  48.0µs → 0.3ms | `V8.OptimizeConcurrentPrepare`             |
|  +12.5% |  +0.16ms |          0.2% |     1.3ms → 1.4ms |             2 |   0.6ms → 0.7ms |   1.3ms → 1.4ms | `V8.Compile`                               |
|   +3.1% |  +0.15ms |          0.7% |     4.8ms → 4.9ms | 1,315 → 1,296 |   3.6µs → 3.8µs |           0.1ms | `V8.Maglev.CommittingDependencies`         |

##### Script

| Change |    Delta |             % |              Time |         Count |              Mean |               Max | Span                         |
| -----: | -------: | ------------: | ----------------: | ------------: | ----------------: | ----------------: | ---------------------------- |
|  +5.6% | +22.13ms | 58.3% → 55.0% | 394.2ms → 416.4ms |             2 | 197.1ms → 208.2ms | 381.9ms → 403.7ms | `V8.Execute`                 |
| +18.6% |  +2.42ms |   1.9% → 2.0% |   13.0ms → 15.4ms | 3,697 → 3,630 |     3.5µs → 4.2µs |     2.7ms → 3.6ms | `V8.BytecodeBudgetInterrupt` |
| +61.6% |  +1.64ms |   0.4% → 0.6% |     2.7ms → 4.3ms | 1,417 → 1,202 |     1.9µs → 3.6µs |    44.0µs → 0.8ms | `V8.StackGuard`              |

##### Garbage collection

|  Change |    Delta |             % |             Time |   Count |            Mean |             Max | Span                                            |
| ------: | -------: | ------------: | ---------------: | ------: | --------------: | --------------: | ----------------------------------------------- |
| +168.7% | +53.59ms |  4.7% → 11.3% |  31.8ms → 85.3ms | 10 → 11 |   3.2ms → 7.8ms |  8.1ms → 18.0ms | `V8.GC_BACKGROUND_SAFEPOINT`                    |
|  +56.7% | +40.66ms | 10.6% → 14.8% | 71.7ms → 112.3ms | 41 → 33 |   1.7ms → 3.4ms |  5.5ms → 12.3ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL`  |
|  +73.5% | +20.62ms |   4.1% → 6.4% |  28.0ms → 48.7ms |       6 |   4.7ms → 8.1ms |  6.3ms → 15.8ms | `V8.GC_BACKGROUND_UNPARK`                       |
|  +58.4% | +18.25ms |   4.6% → 6.5% |  31.3ms → 49.5ms | 13 → 18 |   2.4ms → 2.8ms |   6.8ms → 9.4ms | `V8.GC_MC_BACKGROUND_MARKING`                   |
| +111.1% |  +2.97ms |   0.4% → 0.7% |    2.7ms → 5.6ms |  10 → 3 |   0.3ms → 1.9ms |   1.5ms → 2.8ms | `V8.GC_MC_BACKGROUND_SWEEPING`                  |
| +500.0% | +30.00µs |         <0.1% |   6.0µs → 36.0µs |  6 → 26 |   1.0µs → 1.4µs |  1.0µs → 21.0µs | `Major concurrent marking rescheduled`          |
| +750.0% | +30.00µs |         <0.1% |   4.0µs → 34.0µs |   2 → 4 |   2.0µs → 8.5µs |  3.0µs → 20.0µs | `LiveObjectVisitor::VisitMarkedObjects`         |
|  +23.0% | +17.00µs |         <0.1% |            0.1ms |       3 | 24.7µs → 30.3µs | 28.0µs → 48.0µs | `V8.GCDeoptMarkedAllocationSites`               |
|  +21.4% |  +6.00µs |         <0.1% |  28.0µs → 34.0µs | 13 → 18 |   2.2µs → 1.9µs |  11.0µs → 7.0µs | `ConcurrentMarking::RunMajor Finished`          |
|  +27.3% |  +6.00µs |         <0.1% |  22.0µs → 28.0µs |      15 |   1.5µs → 1.9µs |  8.0µs → 14.0µs | `Sweeper::ConcurrentMajorSweeper Finished`      |
| +250.0% |  +5.00µs |         <0.1% |    2.0µs → 7.0µs |       9 |   0.2µs → 0.8µs |           1.0µs | `Parallel scavenge started`                     |
|   +3.2% |  +1.00µs |         <0.1% |  31.0µs → 32.0µs |       1 | 31.0µs → 32.0µs | 31.0µs → 32.0µs | `MarkCompactCollector::EvacuatePagesInParallel` |
|   +2.0% |  +1.00µs |         <0.1% |   49.0µs → 0.1ms | 38 → 32 |   1.3µs → 1.6µs |  6.0µs → 16.0µs | `FullEvacuator::RawEvacuatePage`                |

##### Parsing

| Change |   Delta |           % |            Time | Count |            Mean |             Max | Span               |
| -----: | ------: | ----------: | --------------: | ----: | --------------: | --------------: | ------------------ |
| +24.0% | +7.69ms | 4.7% → 5.2% | 32.0ms → 39.7ms | 2,671 | 12.0µs → 14.9µs |   1.4ms → 7.5ms | `V8.ParseFunction` |
|  +7.6% | +5.03ms | 9.8% → 9.5% | 66.5ms → 71.5ms | 6,208 | 10.7µs → 11.5µs | 20.7ms → 18.0ms | `V8.PreParse`      |
| +12.9% | +2.66ms | 3.0% → 3.1% | 20.6ms → 23.3ms |     2 | 10.3ms → 11.6ms | 20.6ms → 23.2ms | `V8.ParseProgram`  |

##### Garbage collection pause

|    Change |    Delta |            % |            Time |  Count |            Mean |             Max | Span                                                     |
| --------: | -------: | -----------: | --------------: | -----: | --------------: | --------------: | -------------------------------------------------------- |
|    +73.0% | +17.29ms |  3.5% → 5.4% | 23.7ms → 41.0ms |     10 |   2.4ms → 4.1ms |  6.1ms → 12.7ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`                      |
| +12543.8% |  +2.01ms | <0.1% → 0.3% |  16.0µs → 2.0ms |      1 |  16.0µs → 2.0ms |  16.0µs → 2.0ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`                    |
|   +258.3% |  +1.24ms |  0.1% → 0.2% |   0.5ms → 1.7ms |     11 |  43.6µs → 0.2ms |   0.1ms → 0.7ms | `V8.GC_TIME_TO_SAFEPOINT`                                |
|   +957.7% |  +0.75ms | <0.1% → 0.1% |   0.1ms → 0.8ms | 5 → 25 | 15.6µs → 33.0µs |  44.0µs → 0.1ms | `V8.GC_MC_INCREMENTAL`                                   |
|    +74.1% |  +0.48ms |         0.1% |   0.6ms → 1.1ms |      9 |           0.1ms |   0.2ms → 0.4ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`                         |
|    +18.6% |  +0.08ms |         0.1% |   0.4ms → 0.5ms |      9 |  49.0µs → 0.1ms |           0.1ms | `V8.GC_SCAVENGER_SCAVENGE`                               |
|   +525.0% |  +0.06ms |        <0.1% |  12.0µs → 0.1ms | 5 → 25 |   2.4µs → 3.0µs |   5.0µs → 7.0µs | `V8.GCIncrementalMarking`                                |
|   +231.8% |  +0.05ms |        <0.1% |  22.0µs → 0.1ms | 5 → 25 |   4.4µs → 2.9µs |   8.0µs → 7.0µs | `V8.GC_MC_INCREMENTAL_EMBEDDER_TRACING`                  |
|   +427.3% | +47.00µs |        <0.1% |  11.0µs → 0.1ms |      1 |  11.0µs → 0.1ms |  11.0µs → 0.1ms | `V8.GC_MC_EVACUATE_EPILOGUE`                             |
|    +35.2% | +32.00µs |        <0.1% |           0.1ms |      9 | 10.1µs → 13.7µs | 16.0µs → 21.0µs | `V8.GC_SCAVENGER_SCAVENGE_COLLECT_OLD_TO_NEW_PAGES`      |
|    +58.3% | +28.00µs |        <0.1% |  48.0µs → 0.1ms |      1 |  48.0µs → 0.1ms |  48.0µs → 0.1ms | `V8.GC_MC_MARK`                                          |
|     +6.6% | +22.00µs |        <0.1% |   0.3ms → 0.4ms |      9 | 37.2µs → 39.7µs |           0.1ms | `V8.GCScavenger`                                         |
|     +5.7% | +14.00µs |        <0.1% |   0.2ms → 0.3ms |      1 |   0.2ms → 0.3ms |   0.2ms → 0.3ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_TO_NEW_ROOTS`         |
|    +29.5% | +13.00µs |        <0.1% |  44.0µs → 0.1ms |      9 |   4.9µs → 6.3µs | 14.0µs → 19.0µs | `V8.GC_SCAVENGER_SCAVENGE_RESTORE_AND_QUARANTINE_PINNED` |
|   +122.2% | +11.00µs |        <0.1% |  9.0µs → 20.0µs |      1 |  9.0µs → 20.0µs |  9.0µs → 20.0µs | `V8.GC_MC_SWEEP_START_JOBS`                              |
|    +10.6% | +10.00µs |        <0.1% |           0.1ms |      9 | 10.4µs → 11.6µs | 23.0µs → 31.0µs | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`                    |
|    +25.0% |  +8.00µs |        <0.1% | 32.0µs → 40.0µs |     10 |   3.2µs → 4.0µs |   5.0µs → 8.0µs | `V8.GC_HEAP_EPILOGUE_SAFEPOINT`                          |
|    +70.0% |  +7.00µs |        <0.1% | 10.0µs → 17.0µs |      1 | 10.0µs → 17.0µs | 10.0µs → 17.0µs | `V8.GC_MC_CLEAR_SWEEP_EXTERNAL_POINTER_TABLE`            |
|   +120.0% |  +6.00µs |        <0.1% |  5.0µs → 11.0µs |      1 |  5.0µs → 11.0µs |  5.0µs → 11.0µs | `V8.GC_MC_EVACUATE_COPY`                                 |
|   +120.0% |  +6.00µs |        <0.1% |  5.0µs → 11.0µs |      1 |  5.0µs → 11.0µs |  5.0µs → 11.0µs | `V8.GC_MC_EVACUATE_UPDATE_POINTERS`                      |

#### Improvements

Thread spans with the largest decrease in time, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |    Delta |            % |            Time |         Count |            Mean |             Max | Span                                           |
| ------: | -------: | -----------: | --------------: | ------------: | --------------: | --------------: | ---------------------------------------------- |
| removed | -10.32ms |  1.5% → 0.0% |    10.3ms → 0ms |     1,315 → 0 |     7.9µs → 0ms |     0.4ms → 0ms | `V8.Maglev.PhiUntagging`                       |
|  -24.2% |  -4.64ms |  2.8% → 1.9% | 19.2ms → 14.5ms |         2,869 |   6.7µs → 5.1µs |   9.7ms → 6.2ms | `V8.CompileIgnitionFinalization`               |
|  -49.5% |  -2.39ms |  0.7% → 0.3% |   4.8ms → 2.4ms |       35 → 29 |           0.1ms |   0.9ms → 0.2ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail`  |
|   -7.5% |  -0.60ms |  1.2% → 1.0% |   8.0ms → 7.4ms | 1,431 → 1,210 |   5.6µs → 6.1µs |   2.3ms → 3.8ms | `V8.HandleInterrupts`                          |
|   -9.6% |  -0.54ms |  0.8% → 0.7% |   5.6ms → 5.1ms |     559 → 578 |  10.1µs → 8.8µs |           0.7ms | `V8.DeoptimizeCode`                            |
|  -15.0% |  -0.48ms |  0.5% → 0.4% |   3.2ms → 2.7ms |             9 |   0.4ms → 0.3ms |   1.5ms → 1.2ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`      |
|  -11.5% |  -0.46ms |  0.6% → 0.5% |   4.0ms → 3.5ms |     351 → 342 | 11.4µs → 10.4µs |   0.5ms → 0.1ms | `V8.Maglev.Truncation`                         |
|  -60.4% |  -0.30ms | 0.1% → <0.1% |   0.5ms → 0.2ms |             1 |   0.5ms → 0.2ms |   0.5ms → 0.2ms | `V8.GC_MC_INCREMENTAL_START`                   |
|  -92.1% |  -0.29ms |        <0.1% |  0.3ms → 25.0µs |             3 |   0.1ms → 8.3µs |  0.3ms → 22.0µs | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING` |
|  -17.8% |  -0.21ms |  0.2% → 0.1% |   1.2ms → 1.0ms | 1,570 → 1,502 |   0.7µs → 0.6µs |  0.1ms → 27.0µs | `V8.MarkCandidatesForOptimization`             |
|  -33.5% |  -0.18ms | 0.1% → <0.1% |   0.5ms → 0.4ms |       37 → 40 |  14.6µs → 9.0µs |  0.1ms → 48.0µs | `RememberedSetUpdatingItem::Process`           |
|   -6.1% |  -0.17ms |  0.4% → 0.3% |   2.7ms → 2.6ms |     121 → 114 |          22.6µs |   0.6ms → 0.3ms | `V8.OptimizeConcurrentFinalize`                |
|   -0.5% |  -0.15ms |  4.4% → 3.9% | 30.0ms → 29.8ms | 1,315 → 1,296 | 22.8µs → 23.0µs |   2.2ms → 1.8ms | `V8.Maglev.RegisterAllocation`                 |
|  -16.4% |  -0.09ms |         0.1% |   0.5ms → 0.4ms |             9 |  0.1ms → 48.0µs |   0.2ms → 0.1ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`            |
|  -32.0% |  -0.07ms |        <0.1% |           0.2ms |             3 |           0.1ms |   0.2ms → 0.1ms | `V8.GC_MC_MARK_ROOTS`                          |
|  -46.4% |  -0.06ms |        <0.1% |           0.1ms |             1 |           0.1ms |           0.1ms | `V8.GC_MC_CLEAR_JOIN_JOB`                      |
|  -30.6% |  -0.06ms |        <0.1% |   0.2ms → 0.1ms |             1 |   0.2ms → 0.1ms |   0.2ms → 0.1ms | `V8.GC_MC_CLEAR_WEAK_REFERENCES_TRIVIAL`       |
|  -39.7% | -48.00µs |        <0.1% |           0.1ms |             1 |           0.1ms |           0.1ms | `MajorGC`                                      |
|  -77.4% | -41.00µs |        <0.1% |  0.1ms → 12.0µs |             1 |  0.1ms → 12.0µs |  0.1ms → 12.0µs | `V8.GC_MC_PROLOGUE`                            |
|   -4.3% | -28.00µs |         0.1% |   0.7ms → 0.6ms |     230 → 229 |   2.8µs → 2.7µs | 47.0µs → 27.0µs | `V8.BytecodeBudgetInterruptWithStackCheck`     |

##### Compilation

|  Change |    Delta |           % |            Time |         Count |            Mean |            Max | Span                               |
| ------: | -------: | ----------: | --------------: | ------------: | --------------: | -------------: | ---------------------------------- |
| removed | -10.32ms | 1.5% → 0.0% |    10.3ms → 0ms |     1,315 → 0 |     7.9µs → 0ms |    0.4ms → 0ms | `V8.Maglev.PhiUntagging`           |
|  -24.2% |  -4.64ms | 2.8% → 1.9% | 19.2ms → 14.5ms |         2,869 |   6.7µs → 5.1µs |  9.7ms → 6.2ms | `V8.CompileIgnitionFinalization`   |
|   -9.6% |  -0.54ms | 0.8% → 0.7% |   5.6ms → 5.1ms |     559 → 578 |  10.1µs → 8.8µs |          0.7ms | `V8.DeoptimizeCode`                |
|  -11.5% |  -0.46ms | 0.6% → 0.5% |   4.0ms → 3.5ms |     351 → 342 | 11.4µs → 10.4µs |  0.5ms → 0.1ms | `V8.Maglev.Truncation`             |
|  -17.8% |  -0.21ms | 0.2% → 0.1% |   1.2ms → 1.0ms | 1,570 → 1,502 |   0.7µs → 0.6µs | 0.1ms → 27.0µs | `V8.MarkCandidatesForOptimization` |
|   -6.1% |  -0.17ms | 0.4% → 0.3% |   2.7ms → 2.6ms |     121 → 114 |          22.6µs |  0.6ms → 0.3ms | `V8.OptimizeConcurrentFinalize`    |
|   -0.5% |  -0.15ms | 4.4% → 3.9% | 30.0ms → 29.8ms | 1,315 → 1,296 | 22.8µs → 23.0µs |  2.2ms → 1.8ms | `V8.Maglev.RegisterAllocation`     |
|   -0.8% | -18.00µs |        0.3% |           2.3ms | 1,318 → 1,296 |           1.7µs |  0.5ms → 0.9ms | `V8.MaglevConcurrentPrepare`       |
|  -14.3% |  -1.00µs |       <0.1% |   7.0µs → 6.0µs |         3 → 2 |   2.3µs → 3.0µs |          5.0µs | `V8.OptimizeConcurrentDispose`     |

##### Script

| Change |    Delta |           % |          Time |         Count |          Mean |             Max | Span                                       |
| -----: | -------: | ----------: | ------------: | ------------: | ------------: | --------------: | ------------------------------------------ |
|  -7.5% |  -0.60ms | 1.2% → 1.0% | 8.0ms → 7.4ms | 1,431 → 1,210 | 5.6µs → 6.1µs |   2.3ms → 3.8ms | `V8.HandleInterrupts`                      |
|  -4.3% | -28.00µs |        0.1% | 0.7ms → 0.6ms |     230 → 229 | 2.8µs → 2.7µs | 47.0µs → 27.0µs | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### Garbage collection

|  Change |    Delta |            % |            Time |   Count |           Mean |            Max | Span                                           |
| ------: | -------: | -----------: | --------------: | ------: | -------------: | -------------: | ---------------------------------------------- |
|  -49.5% |  -2.39ms |  0.7% → 0.3% |   4.8ms → 2.4ms | 35 → 29 |          0.1ms |  0.9ms → 0.2ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail`  |
|  -33.5% |  -0.18ms | 0.1% → <0.1% |   0.5ms → 0.4ms | 37 → 40 | 14.6µs → 9.0µs | 0.1ms → 48.0µs | `RememberedSetUpdatingItem::Process`           |
|  -42.9% | -21.00µs |        <0.1% | 49.0µs → 28.0µs | 38 → 32 |  1.3µs → 0.9µs | 12.0µs → 2.0µs | `Evacuator::EvacuatePage`                      |
| removed | -10.00µs | <0.1% → 0.0% |    10.0µs → 0ms |   3 → 0 |    3.3µs → 0ms |    4.0µs → 0ms | `V8.GC_MC_BACKGROUND_EVACUATE_COPY`            |
| removed |  -6.00µs | <0.1% → 0.0% |     6.0µs → 0ms |   1 → 0 |    6.0µs → 0ms |    6.0µs → 0ms | `V8.GC_MC_BACKGROUND_EVACUATE_UPDATE_POINTERS` |
|  -37.5% |  -3.00µs |        <0.1% |   8.0µs → 5.0µs |       1 |  8.0µs → 5.0µs |  8.0µs → 5.0µs | `V8.GCHandleGCRequest`                         |
|  -25.0% |  -2.00µs |        <0.1% |   8.0µs → 6.0µs |       8 |  1.0µs → 0.8µs |          1.0µs | `ClearStringTableJob started`                  |
| removed |  -1.00µs | <0.1% → 0.0% |     1.0µs → 0ms |       1 |    1.0µs → 0ms |    1.0µs → 0ms | `ClearTrivialWeakRefJob started`               |
| removed |  -1.00µs | <0.1% → 0.0% |     1.0µs → 0ms |       1 |    1.0µs → 0ms |    1.0µs → 0ms | `ClearTrustedWeakRefJob started`               |
| removed |  -1.00µs | <0.1% → 0.0% |     1.0µs → 0ms |       1 |    1.0µs → 0ms |    1.0µs → 0ms | `ClearNonTrivialWeakRefs started`              |

##### Garbage collection pause

| Change |    Delta |            % |            Time | Count |            Mean |             Max | Span                                                    |
| -----: | -------: | -----------: | --------------: | ----: | --------------: | --------------: | ------------------------------------------------------- |
| -15.0% |  -0.48ms |  0.5% → 0.4% |   3.2ms → 2.7ms |     9 |   0.4ms → 0.3ms |   1.5ms → 1.2ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`               |
| -60.4% |  -0.30ms | 0.1% → <0.1% |   0.5ms → 0.2ms |     1 |   0.5ms → 0.2ms |   0.5ms → 0.2ms | `V8.GC_MC_INCREMENTAL_START`                            |
| -92.1% |  -0.29ms |        <0.1% |  0.3ms → 25.0µs |     3 |   0.1ms → 8.3µs |  0.3ms → 22.0µs | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING`          |
| -16.4% |  -0.09ms |         0.1% |   0.5ms → 0.4ms |     9 |  0.1ms → 48.0µs |   0.2ms → 0.1ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`                     |
| -32.0% |  -0.07ms |        <0.1% |           0.2ms |     3 |           0.1ms |   0.2ms → 0.1ms | `V8.GC_MC_MARK_ROOTS`                                   |
| -46.4% |  -0.06ms |        <0.1% |           0.1ms |     1 |           0.1ms |           0.1ms | `V8.GC_MC_CLEAR_JOIN_JOB`                               |
| -30.6% |  -0.06ms |        <0.1% |   0.2ms → 0.1ms |     1 |   0.2ms → 0.1ms |   0.2ms → 0.1ms | `V8.GC_MC_CLEAR_WEAK_REFERENCES_TRIVIAL`                |
| -39.7% | -48.00µs |        <0.1% |           0.1ms |     1 |           0.1ms |           0.1ms | `MajorGC`                                               |
| -77.4% | -41.00µs |        <0.1% |  0.1ms → 12.0µs |     1 |  0.1ms → 12.0µs |  0.1ms → 12.0µs | `V8.GC_MC_PROLOGUE`                                     |
|  -6.1% | -15.00µs |        <0.1% |           0.2ms |     1 |           0.2ms |           0.2ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_POINTER_TABLES`      |
|  -3.2% | -14.00µs |         0.1% |           0.4ms |     8 |           0.1ms |           0.1ms | `V8.GC_MC_CLEAR_STRING_TABLE`                           |
|  -1.7% | -12.00µs |         0.1% |           0.7ms |     9 |           0.1ms |           0.1ms | `MinorGC`                                               |
| -11.2% | -12.00µs |        <0.1% |           0.1ms | 7 → 8 | 15.3µs → 11.9µs |           0.1ms | `V8.GC_MC_SWEEP`                                        |
| -27.3% |  -9.00µs |        <0.1% | 33.0µs → 24.0µs |     1 | 33.0µs → 24.0µs | 33.0µs → 24.0µs | `V8.GC_MC_CLEAR`                                        |
| -40.9% |  -9.00µs |        <0.1% | 22.0µs → 13.0µs |     2 |  11.0µs → 6.5µs | 16.0µs → 10.0µs | `V8.GC_MC_MARK_EMBEDDER_PROLOGUE`                       |
| -33.3% |  -5.00µs |        <0.1% | 15.0µs → 10.0µs |     9 |   1.7µs → 1.1µs |   4.0µs → 2.0µs | `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_IDENTIFY` |
| -40.0% |  -4.00µs |        <0.1% |  10.0µs → 6.0µs |     1 |  10.0µs → 6.0µs |  10.0µs → 6.0µs | `V8.GC_MC_MARK_RETAIN_MAPS`                             |
|  -8.0% |  -2.00µs |        <0.1% | 25.0µs → 23.0µs |     1 | 25.0µs → 23.0µs | 25.0µs → 23.0µs | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_SLOTS_MAIN`          |
|  -3.8% |  -2.00µs |        <0.1% |           0.1ms |     1 |           0.1ms |           0.1ms | `V8.GC_MC_FINISH`                                       |
| -25.0% |  -2.00µs |        <0.1% |   8.0µs → 6.0µs |     1 |   8.0µs → 6.0µs |   8.0µs → 6.0µs | `V8.GC_MC_CLEAR_SWEEP_CODE_POINTER_TABLE`               |

#### Parents

Parent spans with the largest change in contribution to each span's self time.

##### `V8.GC_BACKGROUND_SAFEPOINT`

|  Change |    Delta |             % |            Time | Count |          Mean |            Max | Parent                    |
| ------: | -------: | ------------: | --------------: | ----: | ------------: | -------------: | ------------------------- |
| +195.5% | +32.93ms | 53.0% → 58.3% | 16.8ms → 49.8ms | 3 → 6 | 5.6ms → 8.3ms | 8.1ms → 17.8ms | `V8.Maglev.GraphBuilding` |
|     new | +20.10ms |  0.0% → 23.5% |    0ms → 20.1ms | 0 → 2 |  0ms → 10.0ms |   0ms → 18.0ms | `V8.OptimizeBackground`   |
|   -5.1% |  -0.42ms |  26.0% → 9.2% |   8.3ms → 7.8ms | 4 → 2 | 2.1ms → 3.9ms |  2.6ms → 5.8ms | `V8.Maglev.CodeAssembly`  |

##### `V8.MaglevBackground`

|  Change |    Delta |      % |            Time |         Count |            Mean |           Max | Parent          |
| ------: | -------: | -----: | --------------: | ------------: | --------------: | ------------: | --------------- |
| +121.2% | +23.94ms | 100.0% | 19.7ms → 43.7ms | 1,315 → 1,296 | 15.0µs → 33.7µs | 1.9ms → 8.0ms | `V8.MaglevTask` |

##### `V8.Execute`

| Change |   Delta |           % |            Time | Count |            Mean |             Max | Parent       |
| -----: | ------: | ----------: | --------------: | ----: | --------------: | --------------: | ------------ |
|  +3.1% | +0.38ms | 3.1% → 3.0% | 12.3ms → 12.7ms |     1 | 12.3ms → 12.7ms | 12.3ms → 12.7ms | `V8.Execute` |

##### `V8.GC_BACKGROUND_UNPARK`

|  Change |    Delta |             % |            Time | Count |           Mean |            Max | Parent                     |
| ------: | -------: | ------------: | --------------: | ----: | -------------: | -------------: | -------------------------- |
| +246.6% | +11.22ms | 16.2% → 32.4% |  4.6ms → 15.8ms |     1 | 4.6ms → 15.8ms | 4.6ms → 15.8ms | `V8.Maglev.NodeProcessing` |
| +303.0% | +10.73ms | 12.6% → 29.3% |  3.5ms → 14.3ms |     1 | 3.5ms → 14.3ms | 3.5ms → 14.3ms | `V8.MaglevBackground`      |
|  -22.4% |  -1.80ms | 28.7% → 12.8% |   8.1ms → 6.3ms | 2 → 1 |  4.0ms → 6.3ms |  5.3ms → 6.3ms | `V8.Maglev.CodeAssembly`   |
|   +3.9% |  +0.47ms | 42.4% → 25.4% | 11.9ms → 12.4ms | 2 → 3 |  6.0ms → 4.1ms |  6.3ms → 5.7ms | `V8.OptimizeBackground`    |

##### `V8.OptimizeBackground`

| Change |    Delta |      % |              Time |     Count |          Mean |             Max | Parent            |
| -----: | -------: | -----: | ----------------: | --------: | ------------: | --------------: | ----------------- |
|  +8.1% | +17.76ms | 100.0% | 218.2ms → 236.0ms | 123 → 115 | 1.8ms → 2.1ms | 22.6ms → 19.8ms | `V8.TurbofanTask` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`

| Change |    Delta |      % |            Time | Count |          Mean |            Max | Parent                                    |
| -----: | -------: | -----: | --------------: | ----: | ------------: | -------------: | ----------------------------------------- |
| +73.0% | +17.29ms | 100.0% | 23.7ms → 41.0ms |    10 | 2.4ms → 4.1ms | 6.1ms → 12.7ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |

##### `V8.Maglev.GraphBuilding`

| Change |    Delta |      % |              Time |         Count |  Mean |           Max | Parent                |
| -----: | -------: | -----: | ----------------: | ------------: | ----: | ------------: | --------------------- |
| +10.2% | +16.17ms | 100.0% | 158.4ms → 174.6ms | 1,315 → 1,296 | 0.1ms | 4.8ms → 7.7ms | `V8.MaglevBackground` |

##### `V8.MaglevDestructBackground`

| Change |    Delta |      % |            Time |         Count |            Mean |            Max | Parent          |
| -----: | -------: | -----: | --------------: | ------------: | --------------: | -------------: | --------------- |
| +51.1% | +14.15ms | 100.0% | 27.7ms → 41.9ms | 1,315 → 1,296 | 21.1µs → 32.3µs | 5.2ms → 12.9ms | `V8.MaglevTask` |

##### `V8.Maglev.CodeAssembly`

| Change |   Delta |      % |              Time |         Count |  Mean |           Max | Parent                |
| -----: | ------: | -----: | ----------------: | ------------: | ----: | ------------: | --------------------- |
|  +8.2% | +8.60ms | 100.0% | 105.0ms → 113.6ms | 1,315 → 1,296 | 0.1ms | 3.5ms → 2.8ms | `V8.MaglevBackground` |

##### `V8.FinalizeMaglevConcurrentCompilation`

|  Change |   Delta |      % |           Time |         Count |           Mean |           Max | Parent                |
| ------: | ------: | -----: | -------------: | ------------: | -------------: | ------------: | --------------------- |
| +280.4% | +7.71ms | 100.0% | 2.7ms → 10.5ms | 1,173 → 1,006 | 2.3µs → 10.4µs | 0.2ms → 4.5ms | `V8.HandleInterrupts` |

##### `V8.ParseFunction`

| Change |   Delta |      % |            Time | Count |            Mean |           Max | Parent           |
| -----: | ------: | -----: | --------------: | ----: | --------------: | ------------: | ---------------- |
| +24.0% | +7.69ms | 100.0% | 32.0ms → 39.7ms | 2,671 | 12.0µs → 14.9µs | 1.4ms → 7.5ms | `V8.CompileCode` |

##### `V8.Maglev.DeadCodeMarking`

| Change |   Delta |      % |           Time |         Count |           Mean |           Max | Parent                |
| -----: | ------: | -----: | -------------: | ------------: | -------------: | ------------: | --------------------- |
| +74.5% | +6.91ms | 100.0% | 9.3ms → 16.2ms | 1,315 → 1,296 | 7.1µs → 12.5µs | 2.3ms → 4.7ms | `V8.MaglevBackground` |

##### `V8.PreParse`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Parent            |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ----------------- |
|  +7.6% | +5.03ms | 100.0% | 66.5ms → 71.5ms | 6,208 | 10.7µs → 11.5µs | 20.7ms → 18.0ms | `V8.ParseProgram` |

##### `V8.GC_MC_BACKGROUND_SWEEPING`

|  Change |    Delta |           % |         Time | Count |        Mean |         Max | Parent                                        |
| ------: | -------: | ----------: | -----------: | ----: | ----------: | ----------: | --------------------------------------------- |
| removed | -29.00µs | 1.1% → 0.0% | 29.0µs → 0ms | 7 → 0 | 4.1µs → 0ms | 5.0µs → 0ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail` |

##### `V8.Maglev.CodeGeneration`

| Change |   Delta |      % |          Time |         Count |          Mean |           Max | Parent                        |
| -----: | ------: | -----: | ------------: | ------------: | ------------: | ------------: | ----------------------------- |
| +75.2% | +2.76ms | 100.0% | 3.7ms → 6.4ms | 1,212 → 1,198 | 3.0µs → 5.4µs | 2.0ms → 2.9ms | `V8.MaglevConcurrentFinalize` |

##### `V8.ParseProgram`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Parent           |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ---------------- |
| +12.9% | +2.66ms | 100.0% | 20.6ms → 23.3ms |     2 | 10.3ms → 11.6ms | 20.6ms → 23.2ms | `V8.CompileCode` |

##### `V8.CompileCode`

| Change |    Delta |             % |            Time | Count |            Mean |            Max | Parent             |
| -----: | -------: | ------------: | --------------: | ----: | --------------: | -------------: | ------------------ |
| +13.1% |  +2.36ms | 99.7% → 99.6% | 18.0ms → 20.4ms | 2,671 |   6.7µs → 7.6µs |  1.2ms → 0.9ms | `V8.Execute`       |
| +60.9% | +28.00µs |   0.3% → 0.4% |  46.0µs → 0.1ms |     2 | 23.0µs → 37.0µs | 28.0µs → 0.1ms | `V8.CompileScript` |

##### `FlushInstructionCache`

| Change |    Delta |             % |           Time |         Count |          Mean |            Max | Parent                          |
| -----: | -------: | ------------: | -------------: | ------------: | ------------: | -------------: | ------------------------------- |
| -22.3% |  -2.26ms | 48.0% → 33.8% | 10.1ms → 7.9ms | 1,315 → 1,296 | 7.7µs → 6.1µs |  2.4ms → 3.9ms | `V8.Maglev.CodeAssembly`        |
| -17.3% | -37.00µs |   1.0% → 0.8% |          0.2ms |     121 → 114 | 1.8µs → 1.6µs | 28.0µs → 9.0µs | `V8.OptimizeConcurrentFinalize` |
| -31.9% | -22.00µs |   0.3% → 0.2% | 0.1ms → 47.0µs |            24 | 2.9µs → 2.0µs | 31.0µs → 3.0µs | `V8.Execute`                    |

##### `V8.OptimizeCode`

|  Change |   Delta |      % |          Time |     Count |           Mean |           Max | Parent       |
| ------: | ------: | -----: | ------------: | --------: | -------------: | ------------: | ------------ |
| +132.3% | +1.32ms | 100.0% | 1.0ms → 2.3ms | 124 → 116 | 8.0µs → 19.9µs | 0.1ms → 1.2ms | `V8.Execute` |

##### `V8.InstallOptimizedFunctions`

| Change |   Delta |      % |          Time |     Count |            Mean |           Max | Parent                |
| -----: | ------: | -----: | ------------: | --------: | --------------: | ------------: | --------------------- |
| +66.9% | +1.19ms | 100.0% | 1.8ms → 3.0ms | 114 → 108 | 15.6µs → 27.4µs | 0.5ms → 1.0ms | `V8.HandleInterrupts` |

##### `V8.Maglev.NodeProcessing`

| Change |   Delta |      % |            Time |         Count |            Mean |   Max | Parent                |
| -----: | ------: | -----: | --------------: | ------------: | --------------: | ----: | --------------------- |
|  +7.2% | +1.06ms | 100.0% | 14.8ms → 15.8ms | 1,315 → 1,296 | 11.2µs → 12.2µs | 0.5ms | `V8.MaglevBackground` |

##### `V8.MaglevConcurrentFinalize`

| Change |   Delta |      % |           Time |         Count |          Mean |           Max | Parent                                   |
| -----: | ------: | -----: | -------------: | ------------: | ------------: | ------------: | ---------------------------------------- |
|  +9.8% | +0.95ms | 100.0% | 9.7ms → 10.7ms | 1,315 → 1,296 | 7.4µs → 8.2µs | 0.9ms → 1.5ms | `V8.FinalizeMaglevConcurrentCompilation` |

##### `V8.FinalizeBaselineConcurrentCompilation`

| Change |   Delta |      % |          Time |     Count |           Mean |           Max | Parent                |
| -----: | ------: | -----: | ------------: | --------: | -------------: | ------------: | --------------------- |
| +71.5% | +0.58ms | 100.0% | 0.8ms → 1.4ms | 172 → 128 | 4.7µs → 10.8µs | 0.1ms → 0.7ms | `V8.HandleInterrupts` |

##### `V8.OptimizeConcurrentPrepare`

| Change |   Delta |      % |          Time |     Count |           Mean |            Max | Parent            |
| -----: | ------: | -----: | ------------: | --------: | -------------: | -------------: | ----------------- |
| +23.4% | +0.27ms | 100.0% | 1.2ms → 1.4ms | 124 → 116 | 9.3µs → 12.2µs | 48.0µs → 0.3ms | `V8.OptimizeCode` |

##### `V8.Compile`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent           |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------------- |
| +12.5% | +0.16ms | 100.0% | 1.3ms → 1.4ms |     2 | 0.6ms → 0.7ms | 1.3ms → 1.4ms | `V8.CompileCode` |

##### `V8.Maglev.CommittingDependencies`

| Change |   Delta |      % |          Time |         Count |          Mean |   Max | Parent                        |
| -----: | ------: | -----: | ------------: | ------------: | ------------: | ----: | ----------------------------- |
|  +3.1% | +0.15ms | 100.0% | 4.8ms → 4.9ms | 1,311 → 1,294 | 3.6µs → 3.8µs | 0.1ms | `V8.MaglevConcurrentFinalize` |

##### `V8.BytecodeBudgetInterrupt`

| Change |   Delta |      % |            Time |         Count |          Mean |           Max | Parent       |
| -----: | ------: | -----: | --------------: | ------------: | ------------: | ------------: | ------------ |
| +18.6% | +2.42ms | 100.0% | 13.0ms → 15.4ms | 3,694 → 3,630 | 3.5µs → 4.2µs | 2.7ms → 3.6ms | `V8.Execute` |

##### `V8.StackGuard`

| Change |   Delta |      % |          Time |         Count |          Mean |            Max | Parent       |
| -----: | ------: | -----: | ------------: | ------------: | ------------: | -------------: | ------------ |
| +61.6% | +1.64ms | 100.0% | 2.7ms → 4.3ms | 1,417 → 1,202 | 1.9µs → 3.6µs | 44.0µs → 0.8ms | `V8.Execute` |

##### `Major concurrent marking rescheduled`

|  Change |    Delta |             % |           Time |  Count |          Mean |            Max | Parent                 |
| ------: | -------: | ------------: | -------------: | -----: | ------------: | -------------: | ---------------------- |
| +750.0% | +30.00µs | 66.7% → 94.4% | 4.0µs → 34.0µs | 4 → 24 | 1.0µs → 1.4µs | 1.0µs → 21.0µs | `V8.GC_MC_INCREMENTAL` |

##### `LiveObjectVisitor::VisitMarkedObjects`

|  Change |    Delta |      % |           Time | Count |          Mean |            Max | Parent                           |
| ------: | -------: | -----: | -------------: | ----: | ------------: | -------------: | -------------------------------- |
| +750.0% | +30.00µs | 100.0% | 4.0µs → 34.0µs | 2 → 4 | 2.0µs → 8.5µs | 3.0µs → 20.0µs | `FullEvacuator::RawEvacuatePage` |

##### `V8.GCDeoptMarkedAllocationSites`

| Change |    Delta |      % |  Time | Count |            Mean |             Max | Parent                |
| -----: | -------: | -----: | ----: | ----: | --------------: | --------------: | --------------------- |
| +23.0% | +17.00µs | 100.0% | 0.1ms |     3 | 24.7µs → 30.3µs | 28.0µs → 48.0µs | `V8.HandleInterrupts` |

##### `ConcurrentMarking::RunMajor Finished`

| Change |   Delta |      % |            Time |   Count |          Mean |            Max | Parent                        |
| -----: | ------: | -----: | --------------: | ------: | ------------: | -------------: | ----------------------------- |
| +21.4% | +6.00µs | 100.0% | 28.0µs → 34.0µs | 13 → 18 | 2.2µs → 1.9µs | 11.0µs → 7.0µs | `V8.GC_MC_BACKGROUND_MARKING` |

##### `Sweeper::ConcurrentMajorSweeper Finished`

| Change |   Delta |      % |            Time |   Count |          Mean |            Max | Parent                         |
| -----: | ------: | -----: | --------------: | ------: | ------------: | -------------: | ------------------------------ |
| +27.3% | +6.00µs | 100.0% | 22.0µs → 28.0µs | 14 → 15 | 1.6µs → 1.9µs | 8.0µs → 14.0µs | `V8.GC_MC_BACKGROUND_SWEEPING` |

##### `Parallel scavenge started`

|  Change |   Delta |      % |          Time | Count |          Mean |   Max | Parent                                    |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ----: | ----------------------------------------- |
| +250.0% | +5.00µs | 100.0% | 2.0µs → 7.0µs |     9 | 0.2µs → 0.8µs | 1.0µs | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |

##### `MarkCompactCollector::EvacuatePagesInParallel`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Parent                   |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ------------------------ |
|  +3.2% | +1.00µs | 100.0% | 31.0µs → 32.0µs |     1 | 31.0µs → 32.0µs | 31.0µs → 32.0µs | `V8.GC_MC_EVACUATE_COPY` |

##### `FullEvacuator::RawEvacuatePage`

| Change |   Delta |      % |           Time |   Count |          Mean |            Max | Parent                    |
| -----: | ------: | -----: | -------------: | ------: | ------------: | -------------: | ------------------------- |
|  +2.0% | +1.00µs | 100.0% | 49.0µs → 0.1ms | 38 → 32 | 1.3µs → 1.6µs | 6.0µs → 16.0µs | `Evacuator::EvacuatePage` |

##### `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`

|    Change |   Delta |      % |           Time | Count |           Mean |            Max | Parent          |
| --------: | ------: | -----: | -------------: | ----: | -------------: | -------------: | --------------- |
| +12543.8% | +2.01ms | 100.0% | 16.0µs → 2.0ms |     1 | 16.0µs → 2.0ms | 16.0µs → 2.0ms | `V8.GC_MC_MARK` |

##### `V8.GC_TIME_TO_SAFEPOINT`

|  Change |    Delta |             % |           Time | Count |           Mean |            Max | Parent                |
| ------: | -------: | ------------: | -------------: | ----: | -------------: | -------------: | --------------------- |
| +256.2% |  +1.14ms | 92.3% → 91.7% |  0.4ms → 1.6ms |     9 | 49.2µs → 0.2ms |  0.1ms → 0.7ms | `V8.GCScavenger`      |
| +446.2% |  +0.12ms |   5.4% → 8.3% | 26.0µs → 0.1ms |     1 | 26.0µs → 0.1ms | 26.0µs → 0.1ms | `V8.HandleInterrupts` |
| removed | -11.00µs |   2.3% → 0.0% |   11.0µs → 0ms |     1 |   11.0µs → 0ms |   11.0µs → 0ms | `V8.GCFinalizeMC`     |

##### `V8.GC_MC_INCREMENTAL`

|  Change |   Delta |      % |          Time |  Count |            Mean |            Max | Parent                    |
| ------: | ------: | -----: | ------------: | -----: | --------------: | -------------: | ------------------------- |
| +957.7% | +0.75ms | 100.0% | 0.1ms → 0.8ms | 5 → 25 | 15.6µs → 33.0µs | 44.0µs → 0.1ms | `V8.GCIncrementalMarking` |

##### `V8.GC_SCAVENGER_SCAVENGE_ROOTS`

| Change |   Delta |      % |          Time | Count |  Mean |           Max | Parent                                    |
| -----: | ------: | -----: | ------------: | ----: | ----: | ------------: | ----------------------------------------- |
| +74.1% | +0.48ms | 100.0% | 0.6ms → 1.1ms |     9 | 0.1ms | 0.2ms → 0.4ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |

##### `V8.GC_SCAVENGER_SCAVENGE`

| Change |   Delta |      % |          Time | Count |           Mean |   Max | Parent           |
| -----: | ------: | -----: | ------------: | ----: | -------------: | ----: | ---------------- |
| +18.6% | +0.08ms | 100.0% | 0.4ms → 0.5ms |     9 | 49.0µs → 0.1ms | 0.1ms | `V8.GCScavenger` |

##### `V8.GCIncrementalMarking`

|  Change |   Delta |      % |           Time |  Count |          Mean |           Max | Parent       |
| ------: | ------: | -----: | -------------: | -----: | ------------: | ------------: | ------------ |
| +525.0% | +0.06ms | 100.0% | 12.0µs → 0.1ms | 5 → 25 | 2.4µs → 3.0µs | 5.0µs → 7.0µs | `V8.Execute` |

##### `V8.GC_MC_INCREMENTAL_EMBEDDER_TRACING`

|  Change |   Delta |      % |           Time |  Count |          Mean |           Max | Parent                 |
| ------: | ------: | -----: | -------------: | -----: | ------------: | ------------: | ---------------------- |
| +231.8% | +0.05ms | 100.0% | 22.0µs → 0.1ms | 5 → 25 | 4.4µs → 2.9µs | 8.0µs → 7.0µs | `V8.GC_MC_INCREMENTAL` |

##### `V8.GC_MC_EVACUATE_EPILOGUE`

|  Change |    Delta |      % |           Time | Count |           Mean |            Max | Parent              |
| ------: | -------: | -----: | -------------: | ----: | -------------: | -------------: | ------------------- |
| +427.3% | +47.00µs | 100.0% | 11.0µs → 0.1ms |     1 | 11.0µs → 0.1ms | 11.0µs → 0.1ms | `V8.GC_MC_EVACUATE` |

##### `V8.GC_SCAVENGER_SCAVENGE_COLLECT_OLD_TO_NEW_PAGES`

| Change |    Delta |      % |  Time | Count |            Mean |             Max | Parent                     |
| -----: | -------: | -----: | ----: | ----: | --------------: | --------------: | -------------------------- |
| +35.2% | +32.00µs | 100.0% | 0.1ms |     9 | 10.1µs → 13.7µs | 16.0µs → 21.0µs | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_MC_MARK`

| Change |    Delta |      % |           Time | Count |           Mean |            Max | Parent            |
| -----: | -------: | -----: | -------------: | ----: | -------------: | -------------: | ----------------- |
| +58.3% | +28.00µs | 100.0% | 48.0µs → 0.1ms |     1 | 48.0µs → 0.1ms | 48.0µs → 0.1ms | `V8.GCFinalizeMC` |

##### `V8.GCScavenger`

| Change |    Delta |      % |          Time | Count |            Mean |   Max | Parent    |
| -----: | -------: | -----: | ------------: | ----: | --------------: | ----: | --------- |
|  +6.6% | +22.00µs | 100.0% | 0.3ms → 0.4ms |     9 | 37.2µs → 39.7µs | 0.1ms | `MinorGC` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS_TO_NEW_ROOTS`

| Change |    Delta |      % |          Time | Count |          Mean |           Max | Parent                              |
| -----: | -------: | -----: | ------------: | ----: | ------------: | ------------: | ----------------------------------- |
|  +5.7% | +14.00µs | 100.0% | 0.2ms → 0.3ms |     1 | 0.2ms → 0.3ms | 0.2ms → 0.3ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS` |

##### `V8.GC_SCAVENGER_SCAVENGE_RESTORE_AND_QUARANTINE_PINNED`

| Change |    Delta |      % |           Time | Count |          Mean |             Max | Parent                     |
| -----: | -------: | -----: | -------------: | ----: | ------------: | --------------: | -------------------------- |
| +29.5% | +13.00µs | 100.0% | 44.0µs → 0.1ms |     9 | 4.9µs → 6.3µs | 14.0µs → 19.0µs | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_MC_SWEEP_START_JOBS`

|  Change |    Delta |      % |           Time | Count |           Mean |            Max | Parent            |
| ------: | -------: | -----: | -------------: | ----: | -------------: | -------------: | ----------------- |
| +122.2% | +11.00µs | 100.0% | 9.0µs → 20.0µs |     1 | 9.0µs → 20.0µs | 9.0µs → 20.0µs | `V8.GC_MC_FINISH` |

##### `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`

| Change |    Delta |      % |  Time | Count |            Mean |             Max | Parent                     |
| -----: | -------: | -----: | ----: | ----: | --------------: | --------------: | -------------------------- |
| +10.6% | +10.00µs | 100.0% | 0.1ms |     9 | 10.4µs → 11.6µs | 23.0µs → 31.0µs | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_HEAP_EPILOGUE_SAFEPOINT`

| Change |   Delta |             % |            Time | Count |          Mean |           Max | Parent           |
| -----: | ------: | ------------: | --------------: | ----: | ------------: | ------------: | ---------------- |
| +27.6% | +8.00µs | 90.6% → 92.5% | 29.0µs → 37.0µs |     9 | 3.2µs → 4.1µs | 5.0µs → 8.0µs | `V8.GCScavenger` |

##### `V8.GC_MC_CLEAR_SWEEP_EXTERNAL_POINTER_TABLE`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Parent                    |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ------------------------- |
| +70.0% | +7.00µs | 100.0% | 10.0µs → 17.0µs |     1 | 10.0µs → 17.0µs | 10.0µs → 17.0µs | `V8.GC_MC_CLEAR_JOIN_JOB` |

##### `V8.GC_MC_EVACUATE_COPY`

|  Change |   Delta |      % |           Time | Count |           Mean |            Max | Parent              |
| ------: | ------: | -----: | -------------: | ----: | -------------: | -------------: | ------------------- |
| +120.0% | +6.00µs | 100.0% | 5.0µs → 11.0µs |     1 | 5.0µs → 11.0µs | 5.0µs → 11.0µs | `V8.GC_MC_EVACUATE` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS`

|  Change |   Delta |      % |           Time | Count |           Mean |            Max | Parent              |
| ------: | ------: | -----: | -------------: | ----: | -------------: | -------------: | ------------------- |
| +120.0% | +6.00µs | 100.0% | 5.0µs → 11.0µs |     1 | 5.0µs → 11.0µs | 5.0µs → 11.0µs | `V8.GC_MC_EVACUATE` |

##### `V8.Maglev.PhiUntagging`

|  Change |    Delta |             % |         Time |     Count |        Mean |         Max | Parent                |
| ------: | -------: | ------------: | -----------: | --------: | ----------: | ----------: | --------------------- |
| removed | -10.32ms | 100.0% → 0.0% | 10.3ms → 0ms | 1,315 → 0 | 7.9µs → 0ms | 0.4ms → 0ms | `V8.MaglevBackground` |

##### `V8.CompileIgnitionFinalization`

|  Change |   Delta |             % |           Time |     Count |            Mean |           Max | Parent           |
| ------: | ------: | ------------: | -------------: | --------: | --------------: | ------------: | ---------------- |
|  -50.2% | -8.09ms | 84.1% → 55.2% | 16.1ms → 8.0ms |     2,672 |   6.0µs → 3.0µs | 9.7ms → 2.9ms | `V8.CompileCode` |
| +113.2% | +3.45ms | 15.9% → 44.8% |  3.1ms → 6.5ms | 193 → 191 | 15.8µs → 34.1µs | 2.7ms → 6.2ms | `V8.Compile`     |

##### `LiveObjectVisitor::VisitMarkedObjectsNoFail`

| Change |    Delta |              % |          Time |   Count |        Mean |           Max | Parent                           |
| -----: | -------: | -------------: | ------------: | ------: | ----------: | ------------: | -------------------------------- |
| -49.9% |  -2.41ms | 100.0% → 99.3% | 4.8ms → 2.4ms | 35 → 27 |       0.1ms | 0.9ms → 0.2ms | `FullEvacuator::RawEvacuatePage` |
|    new | +17.00µs |    0.0% → 0.7% |  0ms → 17.0µs |   0 → 2 | 0ms → 8.5µs |  0ms → 12.0µs | `V8.GC_MC_EVACUATE_COPY`         |

##### `V8.HandleInterrupts`

| Change |   Delta |             % |           Time |         Count |          Mean |           Max | Parent          |
| -----: | ------: | ------------: | -------------: | ------------: | ------------: | ------------: | --------------- |
|  -7.4% | -0.59ms | 99.8% → 99.9% |  8.0ms → 7.4ms | 1,417 → 1,202 | 5.6µs → 6.1µs | 2.3ms → 3.8ms | `V8.StackGuard` |
| -50.0% | -8.00µs |   0.2% → 0.1% | 16.0µs → 8.0µs |        12 → 7 | 1.3µs → 1.1µs | 3.0µs → 2.0µs | `V8.Execute`    |

##### `V8.DeoptimizeCode`

| Change |   Delta |      % |          Time |     Count |           Mean |   Max | Parent       |
| -----: | ------: | -----: | ------------: | --------: | -------------: | ----: | ------------ |
|  -9.6% | -0.54ms | 100.0% | 5.6ms → 5.1ms | 559 → 578 | 10.1µs → 8.8µs | 0.7ms | `V8.Execute` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | -------------------------- |
| -15.0% | -0.48ms | 100.0% | 3.2ms → 2.7ms |     9 | 0.4ms → 0.3ms | 1.5ms → 1.2ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.Maglev.Truncation`

| Change |   Delta |      % |          Time |     Count |            Mean |           Max | Parent                |
| -----: | ------: | -----: | ------------: | --------: | --------------: | ------------: | --------------------- |
| -11.5% | -0.46ms | 100.0% | 4.0ms → 3.5ms | 351 → 342 | 11.4µs → 10.4µs | 0.5ms → 0.1ms | `V8.MaglevBackground` |

##### `V8.GC_MC_INCREMENTAL_START`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | --------------------- |
| -60.4% | -0.30ms | 100.0% | 0.5ms → 0.2ms |     1 | 0.5ms → 0.2ms | 0.5ms → 0.2ms | `V8.HandleInterrupts` |

##### `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING`

| Change |   Delta |             % |           Time | Count |           Mean |            Max | Parent                                |
| -----: | ------: | ------------: | -------------: | ----: | -------------: | -------------: | ------------------------------------- |
| -92.7% | -0.29ms | 99.4% → 92.0% | 0.3ms → 23.0µs |     2 | 0.2ms → 11.5µs | 0.3ms → 22.0µs | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL` |

##### `V8.MarkCandidatesForOptimization`

| Change |    Delta |             % |          Time |         Count |          Mean |            Max | Parent                                     |
| -----: | -------: | ------------: | ------------: | ------------: | ------------: | -------------: | ------------------------------------------ |
| -15.7% |  -0.16ms | 88.9% → 91.2% | 1.0ms → 0.9ms | 1,403 → 1,336 |         0.7µs | 0.1ms → 27.0µs | `V8.BytecodeBudgetInterrupt`               |
| -34.9% | -45.00µs |  11.1% → 8.8% |         0.1ms |     167 → 166 | 0.8µs → 0.5µs | 17.0µs → 1.0µs | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### `RememberedSetUpdatingItem::Process`

|  Change |   Delta |              % |          Time |   Count |           Mean |            Max | Parent                                         |
| ------: | ------: | -------------: | ------------: | ------: | -------------: | -------------: | ---------------------------------------------- |
|  -20.2% | -0.09ms | 83.4% → 100.0% | 0.5ms → 0.4ms | 31 → 40 | 14.5µs → 9.0µs | 0.1ms → 48.0µs | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_PARALLEL`   |
| removed | -0.09ms |   16.6% → 0.0% |   0.1ms → 0ms |   6 → 0 |   15.0µs → 0ms |   44.0µs → 0ms | `V8.GC_MC_BACKGROUND_EVACUATE_UPDATE_POINTERS` |

##### `V8.OptimizeConcurrentFinalize`

| Change |   Delta |      % |          Time |     Count |   Mean |           Max | Parent                         |
| -----: | ------: | -----: | ------------: | --------: | -----: | ------------: | ------------------------------ |
|  -6.1% | -0.17ms | 100.0% | 2.7ms → 2.6ms | 121 → 114 | 22.6µs | 0.6ms → 0.3ms | `V8.InstallOptimizedFunctions` |

##### `V8.Maglev.RegisterAllocation`

| Change |   Delta |      % |            Time |         Count |            Mean |           Max | Parent                |
| -----: | ------: | -----: | --------------: | ------------: | --------------: | ------------: | --------------------- |
|  -0.5% | -0.15ms | 100.0% | 30.0ms → 29.8ms | 1,315 → 1,296 | 22.8µs → 23.0µs | 2.2ms → 1.8ms | `V8.MaglevBackground` |

##### `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`

| Change |   Delta |      % |          Time | Count |           Mean |           Max | Parent                     |
| -----: | ------: | -----: | ------------: | ----: | -------------: | ------------: | -------------------------- |
| -16.4% | -0.09ms | 100.0% | 0.5ms → 0.4ms |     9 | 0.1ms → 48.0µs | 0.2ms → 0.1ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_MC_MARK_ROOTS`

| Change |   Delta |             % |          Time | Count |          Mean |           Max | Parent                       |
| -----: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | ---------------------------- |
| -48.7% | -0.07ms | 65.8% → 49.7% | 0.2ms → 0.1ms |     1 | 0.2ms → 0.1ms | 0.2ms → 0.1ms | `V8.GC_MC_INCREMENTAL_START` |

##### `V8.GC_MC_CLEAR_JOIN_JOB`

| Change |   Delta |      % |  Time | Count |  Mean |   Max | Parent           |
| -----: | ------: | -----: | ----: | ----: | ----: | ----: | ---------------- |
| -46.4% | -0.06ms | 100.0% | 0.1ms |     1 | 0.1ms | 0.1ms | `V8.GC_MC_CLEAR` |

##### `V8.GC_MC_CLEAR_WEAK_REFERENCES_TRIVIAL`

| Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent                    |
| -----: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ------------------------- |
|    new | +0.13ms | 0.0% → 100.0% | 0ms → 0.1ms | 0 → 1 | 0ms → 0.1ms | 0ms → 0.1ms | `V8.GC_MC_CLEAR_JOIN_JOB` |

##### `MajorGC`

| Change |    Delta |      % |  Time | Count |  Mean |   Max | Parent                 |
| -----: | -------: | -----: | ----: | ----: | ----: | ----: | ---------------------- |
| -39.7% | -48.00µs | 100.0% | 0.1ms |     1 | 0.1ms | 0.1ms | `V8.GCHandleGCRequest` |

##### `V8.GC_MC_PROLOGUE`

| Change |    Delta |      % |           Time | Count |           Mean |            Max | Parent            |
| -----: | -------: | -----: | -------------: | ----: | -------------: | -------------: | ----------------- |
| -77.4% | -41.00µs | 100.0% | 0.1ms → 12.0µs |     1 | 0.1ms → 12.0µs | 0.1ms → 12.0µs | `V8.GCFinalizeMC` |

##### `V8.BytecodeBudgetInterruptWithStackCheck`

| Change |    Delta |      % |          Time |     Count |          Mean |             Max | Parent       |
| -----: | -------: | -----: | ------------: | --------: | ------------: | --------------: | ------------ |
|  -4.3% | -28.00µs | 100.0% | 0.7ms → 0.6ms | 230 → 229 | 2.8µs → 2.7µs | 47.0µs → 27.0µs | `V8.Execute` |

##### `V8.MaglevConcurrentPrepare`

| Change |    Delta |      % |  Time |         Count |  Mean |           Max | Parent       |
| -----: | -------: | -----: | ----: | ------------: | ----: | ------------: | ------------ |
|  -0.8% | -18.00µs | 100.0% | 2.3ms | 1,318 → 1,296 | 1.7µs | 0.5ms → 0.9ms | `V8.Execute` |

##### `Evacuator::EvacuatePage`

|  Change |    Delta |            % |         Time |  Count |        Mean |         Max | Parent                              |
| ------: | -------: | -----------: | -----------: | -----: | ----------: | ----------: | ----------------------------------- |
| removed | -21.00µs | 42.9% → 0.0% | 21.0µs → 0ms | 14 → 0 | 1.5µs → 0ms | 5.0µs → 0ms | `V8.GC_MC_BACKGROUND_EVACUATE_COPY` |

##### `V8.GCHandleGCRequest`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | --------------------- |
| -37.5% | -3.00µs | 100.0% | 8.0µs → 5.0µs |     1 | 8.0µs → 5.0µs | 8.0µs → 5.0µs | `V8.HandleInterrupts` |

##### `ClearStringTableJob started`

| Change |   Delta |      % |          Time | Count |          Mean |   Max | Parent           |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ----: | ---------------- |
| -25.0% | -2.00µs | 100.0% | 8.0µs → 6.0µs |     8 | 1.0µs → 0.8µs | 1.0µs | `V8.GC_MC_CLEAR` |

##### `ClearTrivialWeakRefJob started`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent           |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ---------------- |
| removed | -1.00µs | 100.0% → 0.0% | 1.0µs → 0ms |     1 | 1.0µs → 0ms | 1.0µs → 0ms | `V8.GC_MC_CLEAR` |

##### `ClearTrustedWeakRefJob started`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent           |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ---------------- |
| removed | -1.00µs | 100.0% → 0.0% | 1.0µs → 0ms |     1 | 1.0µs → 0ms | 1.0µs → 0ms | `V8.GC_MC_CLEAR` |

##### `ClearNonTrivialWeakRefs started`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent           |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ---------------- |
| removed | -1.00µs | 100.0% → 0.0% | 1.0µs → 0ms |     1 | 1.0µs → 0ms | 1.0µs → 0ms | `V8.GC_MC_CLEAR` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS_POINTER_TABLES`

| Change |    Delta |      % |  Time | Count |  Mean |   Max | Parent                              |
| -----: | -------: | -----: | ----: | ----: | ----: | ----: | ----------------------------------- |
|  -6.1% | -15.00µs | 100.0% | 0.2ms |     1 | 0.2ms | 0.2ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS` |

##### `V8.GC_MC_CLEAR_STRING_TABLE`

| Change |   Delta |              % |          Time | Count |  Mean |   Max | Parent                    |
| -----: | ------: | -------------: | ------------: | ----: | ----: | ----: | ------------------------- |
| +87.8% | +0.20ms | 51.5% → 100.0% | 0.2ms → 0.4ms | 4 → 8 | 0.1ms | 0.1ms | `V8.GC_MC_CLEAR_JOIN_JOB` |

##### `MinorGC`

| Change |    Delta |      % |  Time | Count |  Mean |   Max | Parent       |
| -----: | -------: | -----: | ----: | ----: | ----: | ----: | ------------ |
|  -1.7% | -12.00µs | 100.0% | 0.7ms |     9 | 0.1ms | 0.1ms | `V8.Execute` |

##### `V8.GC_MC_SWEEP`

| Change |    Delta |             % |            Time | Count |            Mean |            Max | Parent                                        |
| -----: | -------: | ------------: | --------------: | ----: | --------------: | -------------: | --------------------------------------------- |
|    new | +24.00µs |  0.0% → 25.3% |    0ms → 24.0µs | 0 → 1 |    0ms → 24.0µs |   0ms → 24.0µs | `LiveObjectVisitor::VisitMarkedObjects`       |
| -64.9% | -24.00µs | 34.6% → 13.7% | 37.0µs → 13.0µs |     4 |   9.3µs → 3.3µs | 26.0µs → 4.0µs | `LiveObjectVisitor::VisitMarkedObjectsNoFail` |
| -16.2% | -11.00µs | 63.6% → 60.0% |           0.1ms |     2 | 34.0µs → 28.5µs |          0.1ms | `V8.GCFinalizeMC`                             |
| -50.0% |  -1.00µs |   1.9% → 1.1% |   2.0µs → 1.0µs |     1 |   2.0µs → 1.0µs |  2.0µs → 1.0µs | `V8.GC_MC_COMPLETE_SWEEPING`                  |

##### `V8.GC_MC_CLEAR`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Parent            |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ----------------- |
| -27.3% | -9.00µs | 100.0% | 33.0µs → 24.0µs |     1 | 33.0µs → 24.0µs | 33.0µs → 24.0µs | `V8.GCFinalizeMC` |

##### `V8.GC_MC_MARK_EMBEDDER_PROLOGUE`

| Change |   Delta |      % |            Time | Count |           Mean |             Max | Parent                       |
| -----: | ------: | -----: | --------------: | ----: | -------------: | --------------: | ---------------------------- |
| -40.9% | -9.00µs | 100.0% | 22.0µs → 13.0µs |     2 | 11.0µs → 6.5µs | 16.0µs → 10.0µs | `V8.GC_MC_INCREMENTAL_START` |

##### `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_IDENTIFY`

| Change |   Delta |      % |            Time | Count |          Mean |           Max | Parent                     |
| -----: | ------: | -----: | --------------: | ----: | ------------: | ------------: | -------------------------- |
| -33.3% | -5.00µs | 100.0% | 15.0µs → 10.0µs |     9 | 1.7µs → 1.1µs | 4.0µs → 2.0µs | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_MC_MARK_RETAIN_MAPS`

| Change |   Delta |      % |           Time | Count |           Mean |            Max | Parent          |
| -----: | ------: | -----: | -------------: | ----: | -------------: | -------------: | --------------- |
| -40.0% | -4.00µs | 100.0% | 10.0µs → 6.0µs |     1 | 10.0µs → 6.0µs | 10.0µs → 6.0µs | `V8.GC_MC_MARK` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS_SLOTS_MAIN`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Parent                              |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ----------------------------------- |
|  -8.0% | -2.00µs | 100.0% | 25.0µs → 23.0µs |     1 | 25.0µs → 23.0µs | 25.0µs → 23.0µs | `V8.GC_MC_EVACUATE_UPDATE_POINTERS` |

##### `V8.GC_MC_FINISH`

| Change |   Delta |      % |  Time | Count |  Mean |   Max | Parent            |
| -----: | ------: | -----: | ----: | ----: | ----: | ----: | ----------------- |
|  -3.8% | -2.00µs | 100.0% | 0.1ms |     1 | 0.1ms | 0.1ms | `V8.GCFinalizeMC` |

##### `V8.GC_MC_CLEAR_SWEEP_CODE_POINTER_TABLE`

| Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent                    |
| -----: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ------------------------- |
|    new | +6.00µs | 0.0% → 100.0% | 0ms → 6.0µs | 0 → 1 | 0ms → 6.0µs | 0ms → 6.0µs | `V8.GC_MC_CLEAR_JOIN_JOB` |

### Total time

#### Regressions

Thread spans with the largest increase in time, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |             % |              Time |         Count |              Mean |               Max | Span                                           |
| ------: | --------: | ------------: | ----------------: | ------------: | ----------------: | ----------------: | ---------------------------------------------- |
|  +25.4% | +115.05ms | 66.8% → 75.0% | 452.2ms → 567.3ms |     676 → 406 |     0.7ms → 1.4ms |   58.5ms → 37.5ms | `V8.MaglevTask`                                |
|  +23.9% |  +96.16ms | 59.5% → 66.0% | 403.0ms → 499.1ms | 1,315 → 1,296 |     0.3ms → 0.4ms |   10.9ms → 18.4ms | `V8.MaglevBackground`                          |
|  +11.1% |  +74.70ms | 99.7% → 99.1% | 675.1ms → 749.8ms |             2 | 337.5ms → 374.9ms | 675.1ms → 749.8ms | `V8.Execute`                                   |
| +168.7% |  +53.59ms |  4.7% → 11.3% |   31.8ms → 85.3ms |       10 → 11 |     3.2ms → 7.8ms |    8.1ms → 18.0ms | `V8.GC_BACKGROUND_SAFEPOINT`                   |
|  +28.0% |  +49.10ms | 25.9% → 29.7% | 175.3ms → 224.4ms | 1,315 → 1,296 |     0.1ms → 0.2ms |    9.7ms → 18.2ms | `V8.Maglev.GraphBuilding`                      |
|  +17.3% |  +44.79ms | 38.3% → 40.2% | 259.1ms → 303.9ms |      100 → 88 |     2.6ms → 3.5ms |   28.2ms → 37.8ms | `V8.TurbofanTask`                              |
|  +56.7% |  +40.66ms | 10.6% → 14.8% |  71.7ms → 112.3ms |       41 → 33 |     1.7ms → 3.4ms |    5.5ms → 12.3ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
|  +16.7% |  +38.32ms | 34.0% → 35.5% | 230.1ms → 268.4ms |     123 → 115 |     1.9ms → 2.3ms |   28.2ms → 37.8ms | `V8.OptimizeBackground`                        |
|  +73.5% |  +20.62ms |   4.1% → 6.4% |   28.0ms → 48.7ms |             6 |     4.7ms → 8.1ms |    6.3ms → 15.8ms | `V8.GC_BACKGROUND_UNPARK`                      |
|  +62.6% |  +18.51ms |   4.4% → 6.4% |   29.6ms → 48.1ms |             9 |     3.3ms → 5.3ms |    6.7ms → 14.8ms | `V8.GCScavenger`                               |
|  +61.1% |  +18.51ms |   4.5% → 6.5% |   30.3ms → 48.8ms |             9 |     3.4ms → 5.4ms |    6.8ms → 14.8ms | `MinorGC`                                      |
|  +58.3% |  +18.26ms |   4.6% → 6.5% |   31.3ms → 49.6ms |       13 → 18 |     2.4ms → 2.8ms |     6.8ms → 9.4ms | `V8.GC_MC_BACKGROUND_MARKING`                  |
|  +60.3% |  +17.34ms |   4.2% → 6.1% |   28.8ms → 46.1ms |             9 |     3.2ms → 5.1ms |    6.7ms → 14.2ms | `V8.GC_SCAVENGER_SCAVENGE`                     |
|  +62.8% |  +17.29ms |   4.1% → 5.9% |   27.5ms → 44.8ms |             9 |     3.1ms → 5.0ms |    6.5ms → 14.1ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`      |
|  +73.0% |  +17.29ms |   3.5% → 5.4% |   23.7ms → 41.0ms |            10 |     2.4ms → 4.1ms |    6.1ms → 12.7ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`            |
|  +40.4% |  +16.86ms |   6.2% → 7.7% |   41.8ms → 58.6ms | 1,417 → 1,202 |   29.5µs → 48.8µs |     4.0ms → 6.9ms | `V8.StackGuard`                                |
|  +15.9% |  +15.45ms | 14.3% → 14.9% |  96.9ms → 112.4ms |             2 |   48.5ms → 56.2ms |  96.7ms → 112.0ms | `V8.CompileScript`                             |
|  +15.9% |  +15.45ms | 14.4% → 14.9% |  97.2ms → 112.6ms |             2 |   48.6ms → 56.3ms |  97.0ms → 112.2ms | `V8.ScriptCompiler`                            |
|  +38.7% |  +15.18ms |   5.8% → 7.2% |   39.2ms → 54.4ms | 1,431 → 1,210 |   27.4µs → 45.0µs |     4.0ms → 6.9ms | `V8.HandleInterrupts`                          |
|  +51.1% |  +14.15ms |   4.1% → 5.5% |   27.7ms → 41.9ms | 1,315 → 1,296 |   21.1µs → 32.3µs |    5.2ms → 12.9ms | `V8.MaglevDestructBackground`                  |

##### Compilation

| Change |     Delta |             % |              Time |         Count |            Mean |              Max | Span                                       |
| -----: | --------: | ------------: | ----------------: | ------------: | --------------: | ---------------: | ------------------------------------------ |
| +25.4% | +115.05ms | 66.8% → 75.0% | 452.2ms → 567.3ms |     676 → 406 |   0.7ms → 1.4ms |  58.5ms → 37.5ms | `V8.MaglevTask`                            |
| +23.9% |  +96.16ms | 59.5% → 66.0% | 403.0ms → 499.1ms | 1,315 → 1,296 |   0.3ms → 0.4ms |  10.9ms → 18.4ms | `V8.MaglevBackground`                      |
| +28.0% |  +49.10ms | 25.9% → 29.7% | 175.3ms → 224.4ms | 1,315 → 1,296 |   0.1ms → 0.2ms |   9.7ms → 18.2ms | `V8.Maglev.GraphBuilding`                  |
| +17.3% |  +44.79ms | 38.3% → 40.2% | 259.1ms → 303.9ms |      100 → 88 |   2.6ms → 3.5ms |  28.2ms → 37.8ms | `V8.TurbofanTask`                          |
| +16.7% |  +38.32ms | 34.0% → 35.5% | 230.1ms → 268.4ms |     123 → 115 |   1.9ms → 2.3ms |  28.2ms → 37.8ms | `V8.OptimizeBackground`                    |
| +15.9% |  +15.45ms | 14.3% → 14.9% |  96.9ms → 112.4ms |             2 | 48.5ms → 56.2ms | 96.7ms → 112.0ms | `V8.CompileScript`                         |
| +51.1% |  +14.15ms |   4.1% → 5.5% |   27.7ms → 41.9ms | 1,315 → 1,296 | 21.1µs → 32.3µs |   5.2ms → 12.9ms | `V8.MaglevDestructBackground`              |
|  +7.3% |  +13.37ms | 26.9% → 25.8% | 182.2ms → 195.6ms |         2,673 |           0.1ms | 95.4ms → 110.6ms | `V8.CompileCode`                           |
| +63.5% |  +12.29ms |   2.9% → 4.2% |   19.3ms → 31.6ms | 1,315 → 1,296 | 14.7µs → 24.4µs |   4.6ms → 15.8ms | `V8.Maglev.NodeProcessing`                 |
| +55.4% |  +11.58ms |   3.1% → 4.3% |   20.9ms → 32.5ms | 1,173 → 1,006 | 17.8µs → 32.3µs |    2.0ms → 4.6ms | `V8.FinalizeMaglevConcurrentCompilation`   |
| +92.0% |   +7.71ms |   1.2% → 2.1% |    8.4ms → 16.1ms |             2 |   4.2ms → 8.0ms |   8.3ms → 15.9ms | `V8.Compile`                               |
| +74.5% |   +6.91ms |   1.4% → 2.1% |    9.3ms → 16.2ms | 1,315 → 1,296 |  7.1µs → 12.5µs |    2.3ms → 4.7ms | `V8.Maglev.DeadCodeMarking`                |
|  +3.1% |   +4.12ms | 19.4% → 17.9% | 131.5ms → 135.6ms | 1,315 → 1,296 |           0.1ms |    5.5ms → 6.5ms | `V8.Maglev.CodeAssembly`                   |
| +21.3% |   +3.87ms |   2.7% → 2.9% |   18.2ms → 22.0ms | 1,315 → 1,296 | 13.8µs → 17.0µs |    2.0ms → 2.9ms | `V8.MaglevConcurrentFinalize`              |
| +75.2% |   +2.76ms |   0.5% → 0.9% |     3.7ms → 6.4ms | 1,315 → 1,296 |   2.8µs → 5.0µs |    2.0ms → 2.9ms | `V8.Maglev.CodeGeneration`                 |
| +10.3% |   +2.19ms |          3.1% |   21.1ms → 23.3ms | 3,806 → 3,780 |   5.6µs → 6.2µs |    2.6ms → 4.4ms | `FlushInstructionCache`                    |
| +73.9% |   +1.59ms |   0.3% → 0.5% |     2.1ms → 3.7ms |     124 → 116 | 17.3µs → 32.2µs |    0.1ms → 1.2ms | `V8.OptimizeCode`                          |
| +20.8% |   +0.98ms |   0.7% → 0.8% |     4.7ms → 5.7ms |     114 → 108 |  41.5µs → 0.1ms |    0.6ms → 1.0ms | `V8.InstallOptimizedFunctions`             |
| +71.5% |   +0.58ms |   0.1% → 0.2% |     0.8ms → 1.4ms |     172 → 128 |  4.7µs → 10.8µs |    0.1ms → 0.7ms | `V8.FinalizeBaselineConcurrentCompilation` |
| +23.4% |   +0.27ms |          0.2% |     1.2ms → 1.4ms |     124 → 116 |  9.3µs → 12.2µs |   48.0µs → 0.3ms | `V8.OptimizeConcurrentPrepare`             |

##### Script

| Change |    Delta |             % |              Time |         Count |              Mean |               Max | Span                         |
| -----: | -------: | ------------: | ----------------: | ------------: | ----------------: | ----------------: | ---------------------------- |
| +11.1% | +74.70ms | 99.7% → 99.1% | 675.1ms → 749.8ms |             2 | 337.5ms → 374.9ms | 675.1ms → 749.8ms | `V8.Execute`                 |
| +40.4% | +16.86ms |   6.2% → 7.7% |   41.8ms → 58.6ms | 1,417 → 1,202 |   29.5µs → 48.8µs |     4.0ms → 6.9ms | `V8.StackGuard`              |
| +38.7% | +15.18ms |   5.8% → 7.2% |   39.2ms → 54.4ms | 1,431 → 1,210 |   27.4µs → 45.0µs |     4.0ms → 6.9ms | `V8.HandleInterrupts`        |
| +16.1% |  +2.26ms |   2.1% → 2.2% |   14.0ms → 16.3ms | 3,697 → 3,630 |     3.8µs → 4.5µs |     2.7ms → 3.6ms | `V8.BytecodeBudgetInterrupt` |

##### Garbage collection

|   Change |    Delta |             % |             Time |   Count |            Mean |             Max | Span                                            |
| -------: | -------: | ------------: | ---------------: | ------: | --------------: | --------------: | ----------------------------------------------- |
|  +168.7% | +53.59ms |  4.7% → 11.3% |  31.8ms → 85.3ms | 10 → 11 |   3.2ms → 7.8ms |  8.1ms → 18.0ms | `V8.GC_BACKGROUND_SAFEPOINT`                    |
|   +56.7% | +40.66ms | 10.6% → 14.8% | 71.7ms → 112.3ms | 41 → 33 |   1.7ms → 3.4ms |  5.5ms → 12.3ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL`  |
|   +73.5% | +20.62ms |   4.1% → 6.4% |  28.0ms → 48.7ms |       6 |   4.7ms → 8.1ms |  6.3ms → 15.8ms | `V8.GC_BACKGROUND_UNPARK`                       |
|   +58.3% | +18.26ms |   4.6% → 6.5% |  31.3ms → 49.6ms | 13 → 18 |   2.4ms → 2.8ms |   6.8ms → 9.4ms | `V8.GC_MC_BACKGROUND_MARKING`                   |
|  +110.5% |  +2.98ms |   0.4% → 0.8% |    2.7ms → 5.7ms |  10 → 3 |   0.3ms → 1.9ms |   1.5ms → 2.8ms | `V8.GC_MC_BACKGROUND_SWEEPING`                  |
|   +71.7% |  +2.89ms |   0.6% → 0.9% |    4.0ms → 6.9ms |       1 |   4.0ms → 6.9ms |   4.0ms → 6.9ms | `V8.GCHandleGCRequest`                          |
|   +57.3% |  +0.95ms |   0.2% → 0.3% |    1.7ms → 2.6ms |       1 |   1.7ms → 2.6ms |   1.7ms → 2.6ms | `MarkCompactCollector::EvacuatePagesInParallel` |
| +1350.0% |  +0.05ms |         <0.1% |    4.0µs → 0.1ms |   2 → 4 |  2.0µs → 14.5µs |  3.0µs → 35.0µs | `LiveObjectVisitor::VisitMarkedObjects`         |
|  +500.0% | +30.00µs |         <0.1% |   6.0µs → 36.0µs |  6 → 26 |   1.0µs → 1.4µs |  1.0µs → 21.0µs | `Major concurrent marking rescheduled`          |
|   +23.0% | +17.00µs |         <0.1% |            0.1ms |       3 | 24.7µs → 30.3µs | 28.0µs → 48.0µs | `V8.GCDeoptMarkedAllocationSites`               |
|   +21.4% |  +6.00µs |         <0.1% |  28.0µs → 34.0µs | 13 → 18 |   2.2µs → 1.9µs |  11.0µs → 7.0µs | `ConcurrentMarking::RunMajor Finished`          |
|   +27.3% |  +6.00µs |         <0.1% |  22.0µs → 28.0µs |      15 |   1.5µs → 1.9µs |  8.0µs → 14.0µs | `Sweeper::ConcurrentMajorSweeper Finished`      |
|  +250.0% |  +5.00µs |         <0.1% |    2.0µs → 7.0µs |       9 |   0.2µs → 0.8µs |           1.0µs | `Parallel scavenge started`                     |

##### Parsing

| Change |   Delta |             % |            Time | Count |            Mean |             Max | Span               |
| -----: | ------: | ------------: | --------------: | ----: | --------------: | --------------: | ------------------ |
|  +8.8% | +7.69ms | 12.9% → 12.5% | 87.1ms → 94.8ms |     2 | 43.6ms → 47.4ms | 87.1ms → 94.7ms | `V8.ParseProgram`  |
| +24.0% | +7.69ms |   4.7% → 5.2% | 32.0ms → 39.7ms | 2,671 | 12.0µs → 14.9µs |   1.4ms → 7.5ms | `V8.ParseFunction` |
|  +7.6% | +5.03ms |   9.8% → 9.5% | 66.5ms → 71.5ms | 6,208 | 10.7µs → 11.5µs | 20.7ms → 18.0ms | `V8.PreParse`      |

##### Garbage collection pause

|  Change |    Delta |            % |            Time |  Count |            Mean |            Max | Span                                      |
| ------: | -------: | -----------: | --------------: | -----: | --------------: | -------------: | ----------------------------------------- |
|  +62.6% | +18.51ms |  4.4% → 6.4% | 29.6ms → 48.1ms |      9 |   3.3ms → 5.3ms | 6.7ms → 14.8ms | `V8.GCScavenger`                          |
|  +61.1% | +18.51ms |  4.5% → 6.5% | 30.3ms → 48.8ms |      9 |   3.4ms → 5.4ms | 6.8ms → 14.8ms | `MinorGC`                                 |
|  +60.3% | +17.34ms |  4.2% → 6.1% | 28.8ms → 46.1ms |      9 |   3.2ms → 5.1ms | 6.7ms → 14.2ms | `V8.GC_SCAVENGER_SCAVENGE`                |
|  +62.8% | +17.29ms |  4.1% → 5.9% | 27.5ms → 44.8ms |      9 |   3.1ms → 5.0ms | 6.5ms → 14.1ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |
|  +73.0% | +17.29ms |  3.5% → 5.4% | 23.7ms → 41.0ms |     10 |   2.4ms → 4.1ms | 6.1ms → 12.7ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`       |
|  +75.6% |  +2.94ms |  0.6% → 0.9% |   3.9ms → 6.8ms |      1 |   3.9ms → 6.8ms |  3.9ms → 6.8ms | `V8.GCFinalizeMC`                         |
|  +72.0% |  +2.89ms |  0.6% → 0.9% |   4.0ms → 6.9ms |      1 |   4.0ms → 6.9ms |  4.0ms → 6.9ms | `MajorGC`                                 |
| +364.2% |  +1.74ms |  0.1% → 0.3% |   0.5ms → 2.2ms |      1 |   0.5ms → 2.2ms |  0.5ms → 2.2ms | `V8.GC_MC_MARK`                           |
| +510.1% |  +1.71ms | <0.1% → 0.3% |   0.3ms → 2.1ms |      1 |   0.3ms → 2.1ms |  0.3ms → 2.1ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`     |
| +258.3% |  +1.24ms |  0.1% → 0.2% |   0.5ms → 1.7ms |     11 |  43.6µs → 0.2ms |  0.1ms → 0.7ms | `V8.GC_TIME_TO_SAFEPOINT`                 |
|  +58.5% |  +0.98ms |  0.2% → 0.3% |   1.7ms → 2.6ms |      1 |   1.7ms → 2.6ms |  1.7ms → 2.6ms | `V8.GC_MC_EVACUATE_COPY`                  |
|  +58.3% |  +0.95ms |  0.2% → 0.3% |   1.6ms → 2.6ms |      1 |   1.6ms → 2.6ms |  1.6ms → 2.6ms | `V8.GC_MC_EVACUATE_COPY_PARALLEL`         |
|  +34.8% |  +0.94ms |  0.4% → 0.5% |   2.7ms → 3.6ms |      2 |   1.3ms → 1.8ms |  2.7ms → 3.6ms | `V8.GC_MC_EVACUATE`                       |
| +768.1% |  +0.89ms | <0.1% → 0.1% |   0.1ms → 1.0ms | 5 → 25 | 23.2µs → 40.3µs | 49.0µs → 0.1ms | `V8.GCIncrementalMarking`                 |
| +796.2% |  +0.83ms | <0.1% → 0.1% |   0.1ms → 0.9ms | 5 → 25 | 20.8µs → 37.3µs | 48.0µs → 0.1ms | `V8.GC_MC_INCREMENTAL`                    |
|  +74.1% |  +0.48ms |         0.1% |   0.6ms → 1.1ms |      9 |           0.1ms |  0.2ms → 0.4ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`          |
|  +76.4% |  +0.33ms |         0.1% |   0.4ms → 0.8ms |      1 |   0.4ms → 0.8ms |  0.4ms → 0.8ms | `V8.GC_MC_CLEAR_JOIN_JOB`                 |
|  +66.2% |  +0.32ms |         0.1% |   0.5ms → 0.8ms |      1 |   0.5ms → 0.8ms |  0.5ms → 0.8ms | `V8.GC_MC_CLEAR`                          |
| +231.8% |  +0.05ms |        <0.1% |  22.0µs → 0.1ms | 5 → 25 |   4.4µs → 2.9µs |  8.0µs → 7.0µs | `V8.GC_MC_INCREMENTAL_EMBEDDER_TRACING`   |
| +427.3% | +47.00µs |        <0.1% |  11.0µs → 0.1ms |      1 |  11.0µs → 0.1ms | 11.0µs → 0.1ms | `V8.GC_MC_EVACUATE_EPILOGUE`              |

#### Improvements

Thread spans with the largest decrease in time, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |    Delta |            % |            Time |         Count |            Mean |             Max | Span                                           |
| ------: | -------: | -----------: | --------------: | ------------: | --------------: | --------------: | ---------------------------------------------- |
| removed | -10.32ms |  1.5% → 0.0% |    10.3ms → 0ms |     1,315 → 0 |     7.9µs → 0ms |     0.4ms → 0ms | `V8.Maglev.PhiUntagging`                       |
|  -24.2% |  -4.64ms |  2.8% → 1.9% | 19.2ms → 14.5ms |         2,869 |   6.7µs → 5.1µs |   9.7ms → 6.2ms | `V8.CompileIgnitionFinalization`               |
| removed |  -3.39ms |  0.5% → 0.0% |     3.4ms → 0ms |         3 → 0 |     1.1ms → 0ms |     1.3ms → 0ms | `V8.GC_MC_BACKGROUND_EVACUATE_COPY`            |
|  -49.9% |  -2.45ms |  0.7% → 0.3% |   4.9ms → 2.5ms |       35 → 29 |           0.1ms |   0.9ms → 0.2ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail`  |
|  -48.6% |  -2.43ms |  0.7% → 0.3% |   5.0ms → 2.6ms |       38 → 32 |           0.1ms |   0.9ms → 0.2ms | `Evacuator::EvacuatePage`                      |
|  -48.6% |  -2.41ms |  0.7% → 0.3% |   5.0ms → 2.5ms |       38 → 32 |           0.1ms |   0.9ms → 0.2ms | `FullEvacuator::RawEvacuatePage`               |
|   -9.6% |  -0.54ms |  0.8% → 0.7% |   5.6ms → 5.1ms |     559 → 578 |  10.1µs → 8.8µs |           0.7ms | `V8.DeoptimizeCode`                            |
|  -11.5% |  -0.46ms |  0.6% → 0.5% |   4.0ms → 3.5ms |     351 → 342 | 11.4µs → 10.4µs |   0.5ms → 0.1ms | `V8.Maglev.Truncation`                         |
|  -57.1% |  -0.39ms | 0.1% → <0.1% |   0.7ms → 0.3ms |             1 |   0.7ms → 0.3ms |   0.7ms → 0.3ms | `V8.GC_MC_INCREMENTAL_START`                   |
|  -90.7% |  -0.29ms |        <0.1% |  0.3ms → 30.0µs |             3 |  0.1ms → 10.0µs |  0.3ms → 24.0µs | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING` |
|  -17.8% |  -0.21ms |  0.2% → 0.1% |   1.2ms → 1.0ms | 1,570 → 1,502 |   0.7µs → 0.6µs |  0.1ms → 27.0µs | `V8.MarkCandidatesForOptimization`             |
|   -6.9% |  -0.20ms |         0.4% |   3.0ms → 2.8ms |     121 → 114 | 24.4µs → 24.1µs |   0.6ms → 0.3ms | `V8.OptimizeConcurrentFinalize`                |
|  -33.5% |  -0.18ms | 0.1% → <0.1% |   0.5ms → 0.4ms |       37 → 40 |  14.6µs → 9.0µs |  0.1ms → 48.0µs | `RememberedSetUpdatingItem::Process`           |
|   -0.5% |  -0.15ms |  4.4% → 3.9% | 30.0ms → 29.8ms | 1,315 → 1,296 | 22.8µs → 23.0µs |   2.2ms → 1.8ms | `V8.Maglev.RegisterAllocation`                 |
| removed |  -0.10ms | <0.1% → 0.0% |     0.1ms → 0ms |         1 → 0 |     0.1ms → 0ms |     0.1ms → 0ms | `V8.GC_MC_BACKGROUND_EVACUATE_UPDATE_POINTERS` |
|  -18.5% |  -0.09ms |         0.1% |   0.5ms → 0.4ms |             1 |   0.5ms → 0.4ms |   0.5ms → 0.4ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_SLOTS_MAIN` |
|  -19.1% |  -0.09ms | 0.1% → <0.1% |   0.5ms → 0.4ms |             1 |   0.5ms → 0.4ms |   0.5ms → 0.4ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_PARALLEL`   |
|   -8.8% |  -0.09ms |         0.1% |   1.0ms → 0.9ms |             1 |   1.0ms → 0.9ms |   1.0ms → 0.9ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS`            |
|  -16.4% |  -0.09ms |         0.1% |   0.5ms → 0.4ms |             9 |  0.1ms → 48.0µs |   0.2ms → 0.1ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`            |
|   -9.4% |  -0.08ms |         0.1% |   0.8ms → 0.7ms |     230 → 229 |   3.5µs → 3.2µs | 47.0µs → 27.0µs | `V8.BytecodeBudgetInterruptWithStackCheck`     |

##### Compilation

|  Change |    Delta |           % |            Time |         Count |            Mean |            Max | Span                               |
| ------: | -------: | ----------: | --------------: | ------------: | --------------: | -------------: | ---------------------------------- |
| removed | -10.32ms | 1.5% → 0.0% |    10.3ms → 0ms |     1,315 → 0 |     7.9µs → 0ms |    0.4ms → 0ms | `V8.Maglev.PhiUntagging`           |
|  -24.2% |  -4.64ms | 2.8% → 1.9% | 19.2ms → 14.5ms |         2,869 |   6.7µs → 5.1µs |  9.7ms → 6.2ms | `V8.CompileIgnitionFinalization`   |
|   -9.6% |  -0.54ms | 0.8% → 0.7% |   5.6ms → 5.1ms |     559 → 578 |  10.1µs → 8.8µs |          0.7ms | `V8.DeoptimizeCode`                |
|  -11.5% |  -0.46ms | 0.6% → 0.5% |   4.0ms → 3.5ms |     351 → 342 | 11.4µs → 10.4µs |  0.5ms → 0.1ms | `V8.Maglev.Truncation`             |
|  -17.8% |  -0.21ms | 0.2% → 0.1% |   1.2ms → 1.0ms | 1,570 → 1,502 |   0.7µs → 0.6µs | 0.1ms → 27.0µs | `V8.MarkCandidatesForOptimization` |
|   -6.9% |  -0.20ms |        0.4% |   3.0ms → 2.8ms |     121 → 114 | 24.4µs → 24.1µs |  0.6ms → 0.3ms | `V8.OptimizeConcurrentFinalize`    |
|   -0.5% |  -0.15ms | 4.4% → 3.9% | 30.0ms → 29.8ms | 1,315 → 1,296 | 22.8µs → 23.0µs |  2.2ms → 1.8ms | `V8.Maglev.RegisterAllocation`     |
|   -0.8% | -18.00µs |        0.3% |           2.3ms | 1,318 → 1,296 |           1.7µs |  0.5ms → 0.9ms | `V8.MaglevConcurrentPrepare`       |
|  -14.3% |  -1.00µs |       <0.1% |   7.0µs → 6.0µs |         3 → 2 |   2.3µs → 3.0µs |          5.0µs | `V8.OptimizeConcurrentDispose`     |

##### Script

| Change |   Delta |    % |          Time |     Count |          Mean |             Max | Span                                       |
| -----: | ------: | ---: | ------------: | --------: | ------------: | --------------: | ------------------------------------------ |
|  -9.4% | -0.08ms | 0.1% | 0.8ms → 0.7ms | 230 → 229 | 3.5µs → 3.2µs | 47.0µs → 27.0µs | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### Garbage collection

|  Change |   Delta |            % |          Time |   Count |           Mean |            Max | Span                                           |
| ------: | ------: | -----------: | ------------: | ------: | -------------: | -------------: | ---------------------------------------------- |
| removed | -3.39ms |  0.5% → 0.0% |   3.4ms → 0ms |   3 → 0 |    1.1ms → 0ms |    1.3ms → 0ms | `V8.GC_MC_BACKGROUND_EVACUATE_COPY`            |
|  -49.9% | -2.45ms |  0.7% → 0.3% | 4.9ms → 2.5ms | 35 → 29 |          0.1ms |  0.9ms → 0.2ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail`  |
|  -48.6% | -2.43ms |  0.7% → 0.3% | 5.0ms → 2.6ms | 38 → 32 |          0.1ms |  0.9ms → 0.2ms | `Evacuator::EvacuatePage`                      |
|  -48.6% | -2.41ms |  0.7% → 0.3% | 5.0ms → 2.5ms | 38 → 32 |          0.1ms |  0.9ms → 0.2ms | `FullEvacuator::RawEvacuatePage`               |
|  -33.5% | -0.18ms | 0.1% → <0.1% | 0.5ms → 0.4ms | 37 → 40 | 14.6µs → 9.0µs | 0.1ms → 48.0µs | `RememberedSetUpdatingItem::Process`           |
| removed | -0.10ms | <0.1% → 0.0% |   0.1ms → 0ms |   1 → 0 |    0.1ms → 0ms |    0.1ms → 0ms | `V8.GC_MC_BACKGROUND_EVACUATE_UPDATE_POINTERS` |
|  -25.0% | -2.00µs |        <0.1% | 8.0µs → 6.0µs |       8 |  1.0µs → 0.8µs |          1.0µs | `ClearStringTableJob started`                  |
| removed | -1.00µs | <0.1% → 0.0% |   1.0µs → 0ms |       1 |    1.0µs → 0ms |    1.0µs → 0ms | `ClearTrivialWeakRefJob started`               |
| removed | -1.00µs | <0.1% → 0.0% |   1.0µs → 0ms |       1 |    1.0µs → 0ms |    1.0µs → 0ms | `ClearTrustedWeakRefJob started`               |
| removed | -1.00µs | <0.1% → 0.0% |   1.0µs → 0ms |       1 |    1.0µs → 0ms |    1.0µs → 0ms | `ClearNonTrivialWeakRefs started`              |

##### Garbage collection pause

|  Change |    Delta |            % |            Time | Count |            Mean |             Max | Span                                                    |
| ------: | -------: | -----------: | --------------: | ----: | --------------: | --------------: | ------------------------------------------------------- |
|  -57.1% |  -0.39ms | 0.1% → <0.1% |   0.7ms → 0.3ms |     1 |   0.7ms → 0.3ms |   0.7ms → 0.3ms | `V8.GC_MC_INCREMENTAL_START`                            |
|  -90.7% |  -0.29ms |        <0.1% |  0.3ms → 30.0µs |     3 |  0.1ms → 10.0µs |  0.3ms → 24.0µs | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING`          |
|  -18.5% |  -0.09ms |         0.1% |   0.5ms → 0.4ms |     1 |   0.5ms → 0.4ms |   0.5ms → 0.4ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_SLOTS_MAIN`          |
|  -19.1% |  -0.09ms | 0.1% → <0.1% |   0.5ms → 0.4ms |     1 |   0.5ms → 0.4ms |   0.5ms → 0.4ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_PARALLEL`            |
|   -8.8% |  -0.09ms |         0.1% |   1.0ms → 0.9ms |     1 |   1.0ms → 0.9ms |   1.0ms → 0.9ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS`                     |
|  -16.4% |  -0.09ms |         0.1% |   0.5ms → 0.4ms |     9 |  0.1ms → 48.0µs |   0.2ms → 0.1ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`                     |
|  -31.6% |  -0.07ms |        <0.1% |           0.2ms |     3 |           0.1ms |   0.2ms → 0.1ms | `V8.GC_MC_MARK_ROOTS`                                   |
|  -30.6% |  -0.06ms |        <0.1% |   0.2ms → 0.1ms |     1 |   0.2ms → 0.1ms |   0.2ms → 0.1ms | `V8.GC_MC_CLEAR_WEAK_REFERENCES_TRIVIAL`                |
|  -77.4% | -41.00µs |        <0.1% |  0.1ms → 12.0µs |     1 |  0.1ms → 12.0µs |  0.1ms → 12.0µs | `V8.GC_MC_PROLOGUE`                                     |
|   -6.1% | -15.00µs |        <0.1% |           0.2ms |     1 |           0.2ms |           0.2ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_POINTER_TABLES`      |
|   -3.2% | -14.00µs |         0.1% |           0.4ms |     8 |           0.1ms |           0.1ms | `V8.GC_MC_CLEAR_STRING_TABLE`                           |
|  -11.2% | -12.00µs |        <0.1% |           0.1ms | 7 → 8 | 15.3µs → 11.9µs |           0.1ms | `V8.GC_MC_SWEEP`                                        |
|  -40.9% |  -9.00µs |        <0.1% | 22.0µs → 13.0µs |     2 |  11.0µs → 6.5µs | 16.0µs → 10.0µs | `V8.GC_MC_MARK_EMBEDDER_PROLOGUE`                       |
|  -33.3% |  -5.00µs |        <0.1% | 15.0µs → 10.0µs |     9 |   1.7µs → 1.1µs |   4.0µs → 2.0µs | `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_IDENTIFY` |
|  -40.0% |  -4.00µs |        <0.1% |  10.0µs → 6.0µs |     1 |  10.0µs → 6.0µs |  10.0µs → 6.0µs | `V8.GC_MC_MARK_RETAIN_MAPS`                             |
|  -25.0% |  -2.00µs |        <0.1% |   8.0µs → 6.0µs |     1 |   8.0µs → 6.0µs |   8.0µs → 6.0µs | `V8.GC_MC_CLEAR_SWEEP_CODE_POINTER_TABLE`               |
|   -4.5% |  -2.00µs |        <0.1% | 44.0µs → 42.0µs |     1 | 44.0µs → 42.0µs | 44.0µs → 42.0µs | `V8.GC_MC_CLEAR_SWEEP_JS_DISPATCH_TABLE`                |
|   -5.6% |  -1.00µs |        <0.1% | 18.0µs → 17.0µs |     1 | 18.0µs → 17.0µs | 18.0µs → 17.0µs | `V8.GC_MC_EVACUATE_PROLOGUE`                            |
| removed |  -1.00µs | <0.1% → 0.0% |     1.0µs → 0ms |     1 |     1.0µs → 0ms |     1.0µs → 0ms | `V8.GC_MC_INCREMENTAL_EXTERNAL_EPILOGUE`                |
|  -33.3% |  -1.00µs |        <0.1% |   3.0µs → 2.0µs |     1 |   3.0µs → 2.0µs |   3.0µs → 2.0µs | `V8.GC_MC_MARK_FINISH_INCREMENTAL`                      |

#### Attribute values

Attribute values with the largest change in contribution to each span's total time.

##### `MinorGC`

| Change |    Delta |      % |            Time | Count |          Mean |            Max | Attribute | Value                |
| -----: | -------: | -----: | --------------: | ----: | ------------: | -------------: | --------- | -------------------- |
| +61.1% | +18.51ms | 100.0% | 30.3ms → 48.8ms |     9 | 3.4ms → 5.4ms | 6.8ms → 14.8ms | `cause`   | `allocation failure` |

##### `MajorGC`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Attribute | Value                                          |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | --------- | ---------------------------------------------- |
| +72.0% | +2.89ms | 100.0% | 4.0ms → 6.9ms |     1 | 4.0ms → 6.9ms | 4.0ms → 6.9ms | `cause`   | `finalize incremental marking via stack guard` |

##### `FullEvacuator::RawEvacuatePage`

|  Change |   Delta |             % |          Time |   Count |           Mean |            Max | Attribute         | Value                |
| ------: | ------: | ------------: | ------------: | ------: | -------------: | -------------: | ----------------- | -------------------- |
|  -74.8% | -3.53ms | 95.5% → 46.9% | 4.7ms → 1.2ms | 34 → 21 |          0.1ms |  0.9ms → 0.2ms | `evacuation_mode` | `objects-new-to-old` |
| +489.9% | +1.07ms |  4.4% → 50.6% | 0.2ms → 1.3ms |   2 → 7 |  0.1ms → 0.2ms |          0.2ms | `evacuation_mode` | `page-new-to-old`    |
| +950.0% | +0.06ms |   0.1% → 2.5% | 6.0µs → 0.1ms |   2 → 4 | 3.0µs → 15.8µs | 4.0µs → 36.0µs | `evacuation_mode` | `objects-old-to-old` |

#### Attribute amounts

Attribute amounts of each span with the largest relative change.

##### `MinorGC`

|      % |            Time | Count | Attribute   | Change |        Delta |               Total |               Mean |                 Max |
| -----: | --------------: | ----: | ----------- | -----: | -----------: | ------------------: | -----------------: | ------------------: |
| 100.0% | 30.3ms → 48.8ms |     9 | `reclaimed` |  -2.0% | -656.816 KiB | 32.4 MiB → 31.7 MiB | 3.6 MiB → 3.53 MiB | 8.15 MiB → 8.89 MiB |

##### `MajorGC`

|      % |          Time | Count | Attribute   | Change |      Delta |               Total |                Mean |                 Max |
| -----: | ------------: | ----: | ----------- | -----: | ---------: | ------------------: | ------------------: | ------------------: |
| 100.0% | 4.0ms → 6.9ms |     1 | `reclaimed` | -12.5% | -3.418 MiB | 27.3 MiB → 23.9 MiB | 27.3 MiB → 23.9 MiB | 27.3 MiB → 23.9 MiB |

#### Threads

Threads with the largest change in contribution to each span's total time.

##### `V8.MaglevTask`

| Change |     Delta |      % |              Time |     Count |          Mean |             Max | Thread      |
| -----: | --------: | -----: | ----------------: | --------: | ------------: | --------------: | ----------- |
| +25.4% | +115.05ms | 100.0% | 452.2ms → 567.3ms | 676 → 406 | 0.7ms → 1.4ms | 58.5ms → 37.5ms | `(unnamed)` |

##### `V8.MaglevBackground`

| Change |    Delta |      % |              Time |         Count |          Mean |             Max | Thread      |
| -----: | -------: | -----: | ----------------: | ------------: | ------------: | --------------: | ----------- |
| +23.9% | +96.16ms | 100.0% | 403.0ms → 499.1ms | 1,315 → 1,296 | 0.3ms → 0.4ms | 10.9ms → 18.4ms | `(unnamed)` |

##### `V8.Execute`

| Change |    Delta |      % |              Time | Count |              Mean |               Max | Thread      |
| -----: | -------: | -----: | ----------------: | ----: | ----------------: | ----------------: | ----------- |
| +11.1% | +74.70ms | 100.0% | 675.1ms → 749.8ms |     2 | 337.5ms → 374.9ms | 675.1ms → 749.8ms | `(unnamed)` |

##### `V8.GC_BACKGROUND_SAFEPOINT`

|  Change |    Delta |      % |            Time |   Count |          Mean |            Max | Thread      |
| ------: | -------: | -----: | --------------: | ------: | ------------: | -------------: | ----------- |
| +168.7% | +53.59ms | 100.0% | 31.8ms → 85.3ms | 10 → 11 | 3.2ms → 7.8ms | 8.1ms → 18.0ms | `(unnamed)` |

##### `V8.Maglev.GraphBuilding`

| Change |    Delta |      % |              Time |         Count |          Mean |            Max | Thread      |
| -----: | -------: | -----: | ----------------: | ------------: | ------------: | -------------: | ----------- |
| +28.0% | +49.10ms | 100.0% | 175.3ms → 224.4ms | 1,315 → 1,296 | 0.1ms → 0.2ms | 9.7ms → 18.2ms | `(unnamed)` |

##### `V8.TurbofanTask`

| Change |    Delta |      % |              Time |    Count |          Mean |             Max | Thread      |
| -----: | -------: | -----: | ----------------: | -------: | ------------: | --------------: | ----------- |
| +17.3% | +44.79ms | 100.0% | 259.1ms → 303.9ms | 100 → 88 | 2.6ms → 3.5ms | 28.2ms → 37.8ms | `(unnamed)` |

##### `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL`

| Change |    Delta |      % |             Time |   Count |          Mean |            Max | Thread      |
| -----: | -------: | -----: | ---------------: | ------: | ------------: | -------------: | ----------- |
| +56.7% | +40.66ms | 100.0% | 71.7ms → 112.3ms | 41 → 33 | 1.7ms → 3.4ms | 5.5ms → 12.3ms | `(unnamed)` |

##### `V8.OptimizeBackground`

| Change |    Delta |      % |              Time |     Count |          Mean |             Max | Thread      |
| -----: | -------: | -----: | ----------------: | --------: | ------------: | --------------: | ----------- |
| +16.7% | +38.32ms | 100.0% | 230.1ms → 268.4ms | 123 → 115 | 1.9ms → 2.3ms | 28.2ms → 37.8ms | `(unnamed)` |

##### `V8.GC_BACKGROUND_UNPARK`

| Change |    Delta |      % |            Time | Count |          Mean |            Max | Thread      |
| -----: | -------: | -----: | --------------: | ----: | ------------: | -------------: | ----------- |
| +73.5% | +20.62ms | 100.0% | 28.0ms → 48.7ms |     6 | 4.7ms → 8.1ms | 6.3ms → 15.8ms | `(unnamed)` |

##### `V8.GCScavenger`

| Change |    Delta |      % |            Time | Count |          Mean |            Max | Thread      |
| -----: | -------: | -----: | --------------: | ----: | ------------: | -------------: | ----------- |
| +62.6% | +18.51ms | 100.0% | 29.6ms → 48.1ms |     9 | 3.3ms → 5.3ms | 6.7ms → 14.8ms | `(unnamed)` |

##### `MinorGC`

| Change |    Delta |      % |            Time | Count |          Mean |            Max | Thread      |
| -----: | -------: | -----: | --------------: | ----: | ------------: | -------------: | ----------- |
| +61.1% | +18.51ms | 100.0% | 30.3ms → 48.8ms |     9 | 3.4ms → 5.4ms | 6.8ms → 14.8ms | `(unnamed)` |

##### `V8.GC_MC_BACKGROUND_MARKING`

| Change |    Delta |      % |            Time |   Count |          Mean |           Max | Thread      |
| -----: | -------: | -----: | --------------: | ------: | ------------: | ------------: | ----------- |
| +58.3% | +18.26ms | 100.0% | 31.3ms → 49.6ms | 13 → 18 | 2.4ms → 2.8ms | 6.8ms → 9.4ms | `(unnamed)` |

##### `V8.GC_SCAVENGER_SCAVENGE`

| Change |    Delta |      % |            Time | Count |          Mean |            Max | Thread      |
| -----: | -------: | -----: | --------------: | ----: | ------------: | -------------: | ----------- |
| +60.3% | +17.34ms | 100.0% | 28.8ms → 46.1ms |     9 | 3.2ms → 5.1ms | 6.7ms → 14.2ms | `(unnamed)` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`

| Change |    Delta |      % |            Time | Count |          Mean |            Max | Thread      |
| -----: | -------: | -----: | --------------: | ----: | ------------: | -------------: | ----------- |
| +62.8% | +17.29ms | 100.0% | 27.5ms → 44.8ms |     9 | 3.1ms → 5.0ms | 6.5ms → 14.1ms | `(unnamed)` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`

| Change |    Delta |      % |            Time | Count |          Mean |            Max | Thread      |
| -----: | -------: | -----: | --------------: | ----: | ------------: | -------------: | ----------- |
| +73.0% | +17.29ms | 100.0% | 23.7ms → 41.0ms |    10 | 2.4ms → 4.1ms | 6.1ms → 12.7ms | `(unnamed)` |

##### `V8.StackGuard`

| Change |    Delta |      % |            Time |         Count |            Mean |           Max | Thread      |
| -----: | -------: | -----: | --------------: | ------------: | --------------: | ------------: | ----------- |
| +40.4% | +16.86ms | 100.0% | 41.8ms → 58.6ms | 1,417 → 1,202 | 29.5µs → 48.8µs | 4.0ms → 6.9ms | `(unnamed)` |

##### `V8.CompileScript`

| Change |    Delta |      % |             Time | Count |            Mean |              Max | Thread      |
| -----: | -------: | -----: | ---------------: | ----: | --------------: | ---------------: | ----------- |
| +15.9% | +15.45ms | 100.0% | 96.9ms → 112.4ms |     2 | 48.5ms → 56.2ms | 96.7ms → 112.0ms | `(unnamed)` |

##### `V8.ScriptCompiler`

| Change |    Delta |      % |             Time | Count |            Mean |              Max | Thread      |
| -----: | -------: | -----: | ---------------: | ----: | --------------: | ---------------: | ----------- |
| +15.9% | +15.45ms | 100.0% | 97.2ms → 112.6ms |     2 | 48.6ms → 56.3ms | 97.0ms → 112.2ms | `(unnamed)` |

##### `V8.HandleInterrupts`

| Change |    Delta |      % |            Time |         Count |            Mean |           Max | Thread      |
| -----: | -------: | -----: | --------------: | ------------: | --------------: | ------------: | ----------- |
| +38.7% | +15.18ms | 100.0% | 39.2ms → 54.4ms | 1,431 → 1,210 | 27.4µs → 45.0µs | 4.0ms → 6.9ms | `(unnamed)` |

##### `V8.MaglevDestructBackground`

| Change |    Delta |      % |            Time |         Count |            Mean |            Max | Thread      |
| -----: | -------: | -----: | --------------: | ------------: | --------------: | -------------: | ----------- |
| +51.1% | +14.15ms | 100.0% | 27.7ms → 41.9ms | 1,315 → 1,296 | 21.1µs → 32.3µs | 5.2ms → 12.9ms | `(unnamed)` |

##### `V8.CompileCode`

| Change |    Delta |      % |              Time | Count |  Mean |              Max | Thread      |
| -----: | -------: | -----: | ----------------: | ----: | ----: | ---------------: | ----------- |
|  +7.3% | +13.37ms | 100.0% | 182.2ms → 195.6ms | 2,673 | 0.1ms | 95.4ms → 110.6ms | `(unnamed)` |

##### `V8.Maglev.NodeProcessing`

| Change |    Delta |      % |            Time |         Count |            Mean |            Max | Thread      |
| -----: | -------: | -----: | --------------: | ------------: | --------------: | -------------: | ----------- |
| +63.5% | +12.29ms | 100.0% | 19.3ms → 31.6ms | 1,315 → 1,296 | 14.7µs → 24.4µs | 4.6ms → 15.8ms | `(unnamed)` |

##### `V8.FinalizeMaglevConcurrentCompilation`

| Change |    Delta |      % |            Time |         Count |            Mean |           Max | Thread      |
| -----: | -------: | -----: | --------------: | ------------: | --------------: | ------------: | ----------- |
| +55.4% | +11.58ms | 100.0% | 20.9ms → 32.5ms | 1,173 → 1,006 | 17.8µs → 32.3µs | 2.0ms → 4.6ms | `(unnamed)` |

##### `V8.Compile`

| Change |   Delta |      % |           Time | Count |          Mean |            Max | Thread      |
| -----: | ------: | -----: | -------------: | ----: | ------------: | -------------: | ----------- |
| +92.0% | +7.71ms | 100.0% | 8.4ms → 16.1ms |     2 | 4.2ms → 8.0ms | 8.3ms → 15.9ms | `(unnamed)` |

##### `V8.Maglev.DeadCodeMarking`

| Change |   Delta |      % |           Time |         Count |           Mean |           Max | Thread      |
| -----: | ------: | -----: | -------------: | ------------: | -------------: | ------------: | ----------- |
| +74.5% | +6.91ms | 100.0% | 9.3ms → 16.2ms | 1,315 → 1,296 | 7.1µs → 12.5µs | 2.3ms → 4.7ms | `(unnamed)` |

##### `V8.Maglev.CodeAssembly`

| Change |   Delta |      % |              Time |         Count |  Mean |           Max | Thread      |
| -----: | ------: | -----: | ----------------: | ------------: | ----: | ------------: | ----------- |
|  +3.1% | +4.12ms | 100.0% | 131.5ms → 135.6ms | 1,315 → 1,296 | 0.1ms | 5.5ms → 6.5ms | `(unnamed)` |

##### `V8.MaglevConcurrentFinalize`

| Change |   Delta |      % |            Time |         Count |            Mean |           Max | Thread      |
| -----: | ------: | -----: | --------------: | ------------: | --------------: | ------------: | ----------- |
| +21.3% | +3.87ms | 100.0% | 18.2ms → 22.0ms | 1,315 → 1,296 | 13.8µs → 17.0µs | 2.0ms → 2.9ms | `(unnamed)` |

##### `V8.Maglev.CodeGeneration`

| Change |   Delta |      % |          Time |         Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ------------: | ------------: | ------------: | ----------- |
| +75.2% | +2.76ms | 100.0% | 3.7ms → 6.4ms | 1,315 → 1,296 | 2.8µs → 5.0µs | 2.0ms → 2.9ms | `(unnamed)` |

##### `FlushInstructionCache`

| Change |   Delta |      % |            Time |         Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | --------------: | ------------: | ------------: | ------------: | ----------- |
| +10.3% | +2.19ms | 100.0% | 21.1ms → 23.3ms | 3,806 → 3,780 | 5.6µs → 6.2µs | 2.6ms → 4.4ms | `(unnamed)` |

##### `V8.OptimizeCode`

| Change |   Delta |      % |          Time |     Count |            Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | --------: | --------------: | ------------: | ----------- |
| +73.9% | +1.59ms | 100.0% | 2.1ms → 3.7ms | 124 → 116 | 17.3µs → 32.2µs | 0.1ms → 1.2ms | `(unnamed)` |

##### `V8.InstallOptimizedFunctions`

| Change |   Delta |      % |          Time |     Count |           Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | --------: | -------------: | ------------: | ----------- |
| +20.8% | +0.98ms | 100.0% | 4.7ms → 5.7ms | 114 → 108 | 41.5µs → 0.1ms | 0.6ms → 1.0ms | `(unnamed)` |

##### `V8.FinalizeBaselineConcurrentCompilation`

| Change |   Delta |      % |          Time |     Count |           Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | --------: | -------------: | ------------: | ----------- |
| +71.5% | +0.58ms | 100.0% | 0.8ms → 1.4ms | 172 → 128 | 4.7µs → 10.8µs | 0.1ms → 0.7ms | `(unnamed)` |

##### `V8.OptimizeConcurrentPrepare`

| Change |   Delta |      % |          Time |     Count |           Mean |            Max | Thread      |
| -----: | ------: | -----: | ------------: | --------: | -------------: | -------------: | ----------- |
| +23.4% | +0.27ms | 100.0% | 1.2ms → 1.4ms | 124 → 116 | 9.3µs → 12.2µs | 48.0µs → 0.3ms | `(unnamed)` |

##### `V8.BytecodeBudgetInterrupt`

| Change |   Delta |      % |            Time |         Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | --------------: | ------------: | ------------: | ------------: | ----------- |
| +16.1% | +2.26ms | 100.0% | 14.0ms → 16.3ms | 3,697 → 3,630 | 3.8µs → 4.5µs | 2.7ms → 3.6ms | `(unnamed)` |

##### `V8.GC_MC_BACKGROUND_SWEEPING`

|  Change |   Delta |      % |          Time |  Count |          Mean |           Max | Thread      |
| ------: | ------: | -----: | ------------: | -----: | ------------: | ------------: | ----------- |
| +110.5% | +2.98ms | 100.0% | 2.7ms → 5.7ms | 10 → 3 | 0.3ms → 1.9ms | 1.5ms → 2.8ms | `(unnamed)` |

##### `V8.GCHandleGCRequest`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| +71.7% | +2.89ms | 100.0% | 4.0ms → 6.9ms |     1 | 4.0ms → 6.9ms | 4.0ms → 6.9ms | `(unnamed)` |

##### `MarkCompactCollector::EvacuatePagesInParallel`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| +57.3% | +0.95ms | 100.0% | 1.7ms → 2.6ms |     1 | 1.7ms → 2.6ms | 1.7ms → 2.6ms | `(unnamed)` |

##### `LiveObjectVisitor::VisitMarkedObjects`

|   Change |   Delta |      % |          Time | Count |           Mean |            Max | Thread      |
| -------: | ------: | -----: | ------------: | ----: | -------------: | -------------: | ----------- |
| +1350.0% | +0.05ms | 100.0% | 4.0µs → 0.1ms | 2 → 4 | 2.0µs → 14.5µs | 3.0µs → 35.0µs | `(unnamed)` |

##### `Major concurrent marking rescheduled`

|  Change |    Delta |      % |           Time |  Count |          Mean |            Max | Thread      |
| ------: | -------: | -----: | -------------: | -----: | ------------: | -------------: | ----------- |
| +500.0% | +30.00µs | 100.0% | 6.0µs → 36.0µs | 6 → 26 | 1.0µs → 1.4µs | 1.0µs → 21.0µs | `(unnamed)` |

##### `V8.GCDeoptMarkedAllocationSites`

| Change |    Delta |      % |  Time | Count |            Mean |             Max | Thread      |
| -----: | -------: | -----: | ----: | ----: | --------------: | --------------: | ----------- |
| +23.0% | +17.00µs | 100.0% | 0.1ms |     3 | 24.7µs → 30.3µs | 28.0µs → 48.0µs | `(unnamed)` |

##### `ConcurrentMarking::RunMajor Finished`

| Change |   Delta |      % |            Time |   Count |          Mean |            Max | Thread      |
| -----: | ------: | -----: | --------------: | ------: | ------------: | -------------: | ----------- |
| +21.4% | +6.00µs | 100.0% | 28.0µs → 34.0µs | 13 → 18 | 2.2µs → 1.9µs | 11.0µs → 7.0µs | `(unnamed)` |

##### `Sweeper::ConcurrentMajorSweeper Finished`

| Change |   Delta |      % |            Time | Count |          Mean |            Max | Thread      |
| -----: | ------: | -----: | --------------: | ----: | ------------: | -------------: | ----------- |
| +27.3% | +6.00µs | 100.0% | 22.0µs → 28.0µs |    15 | 1.5µs → 1.9µs | 8.0µs → 14.0µs | `(unnamed)` |

##### `Parallel scavenge started`

|  Change |   Delta |      % |          Time | Count |          Mean |   Max | Thread      |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ----: | ----------- |
| +250.0% | +5.00µs | 100.0% | 2.0µs → 7.0µs |     9 | 0.2µs → 0.8µs | 1.0µs | `(unnamed)` |

##### `V8.ParseProgram`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Thread      |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ----------- |
|  +8.8% | +7.69ms | 100.0% | 87.1ms → 94.8ms |     2 | 43.6ms → 47.4ms | 87.1ms → 94.7ms | `(unnamed)` |

##### `V8.ParseFunction`

| Change |   Delta |      % |            Time | Count |            Mean |           Max | Thread      |
| -----: | ------: | -----: | --------------: | ----: | --------------: | ------------: | ----------- |
| +24.0% | +7.69ms | 100.0% | 32.0ms → 39.7ms | 2,671 | 12.0µs → 14.9µs | 1.4ms → 7.5ms | `(unnamed)` |

##### `V8.PreParse`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Thread      |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ----------- |
|  +7.6% | +5.03ms | 100.0% | 66.5ms → 71.5ms | 6,208 | 10.7µs → 11.5µs | 20.7ms → 18.0ms | `(unnamed)` |

##### `V8.GCFinalizeMC`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| +75.6% | +2.94ms | 100.0% | 3.9ms → 6.8ms |     1 | 3.9ms → 6.8ms | 3.9ms → 6.8ms | `(unnamed)` |

##### `MajorGC`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| +72.0% | +2.89ms | 100.0% | 4.0ms → 6.9ms |     1 | 4.0ms → 6.9ms | 4.0ms → 6.9ms | `(unnamed)` |

##### `V8.GC_MC_MARK`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| +364.2% | +1.74ms | 100.0% | 0.5ms → 2.2ms |     1 | 0.5ms → 2.2ms | 0.5ms → 2.2ms | `(unnamed)` |

##### `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| +510.1% | +1.71ms | 100.0% | 0.3ms → 2.1ms |     1 | 0.3ms → 2.1ms | 0.3ms → 2.1ms | `(unnamed)` |

##### `V8.GC_TIME_TO_SAFEPOINT`

|  Change |   Delta |      % |          Time | Count |           Mean |           Max | Thread      |
| ------: | ------: | -----: | ------------: | ----: | -------------: | ------------: | ----------- |
| +258.3% | +1.24ms | 100.0% | 0.5ms → 1.7ms |    11 | 43.6µs → 0.2ms | 0.1ms → 0.7ms | `(unnamed)` |

##### `V8.GC_MC_EVACUATE_COPY`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| +58.5% | +0.98ms | 100.0% | 1.7ms → 2.6ms |     1 | 1.7ms → 2.6ms | 1.7ms → 2.6ms | `(unnamed)` |

##### `V8.GC_MC_EVACUATE_COPY_PARALLEL`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| +58.3% | +0.95ms | 100.0% | 1.6ms → 2.6ms |     1 | 1.6ms → 2.6ms | 1.6ms → 2.6ms | `(unnamed)` |

##### `V8.GC_MC_EVACUATE`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| +34.8% | +0.94ms | 100.0% | 2.7ms → 3.6ms |     2 | 1.3ms → 1.8ms | 2.7ms → 3.6ms | `(unnamed)` |

##### `V8.GCIncrementalMarking`

|  Change |   Delta |      % |          Time |  Count |            Mean |            Max | Thread      |
| ------: | ------: | -----: | ------------: | -----: | --------------: | -------------: | ----------- |
| +768.1% | +0.89ms | 100.0% | 0.1ms → 1.0ms | 5 → 25 | 23.2µs → 40.3µs | 49.0µs → 0.1ms | `(unnamed)` |

##### `V8.GC_MC_INCREMENTAL`

|  Change |   Delta |      % |          Time |  Count |            Mean |            Max | Thread      |
| ------: | ------: | -----: | ------------: | -----: | --------------: | -------------: | ----------- |
| +796.2% | +0.83ms | 100.0% | 0.1ms → 0.9ms | 5 → 25 | 20.8µs → 37.3µs | 48.0µs → 0.1ms | `(unnamed)` |

##### `V8.GC_SCAVENGER_SCAVENGE_ROOTS`

| Change |   Delta |      % |          Time | Count |  Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ----: | ------------: | ----------- |
| +74.1% | +0.48ms | 100.0% | 0.6ms → 1.1ms |     9 | 0.1ms | 0.2ms → 0.4ms | `(unnamed)` |

##### `V8.GC_MC_CLEAR_JOIN_JOB`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| +76.4% | +0.33ms | 100.0% | 0.4ms → 0.8ms |     1 | 0.4ms → 0.8ms | 0.4ms → 0.8ms | `(unnamed)` |

##### `V8.GC_MC_CLEAR`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| +66.2% | +0.32ms | 100.0% | 0.5ms → 0.8ms |     1 | 0.5ms → 0.8ms | 0.5ms → 0.8ms | `(unnamed)` |

##### `V8.GC_MC_INCREMENTAL_EMBEDDER_TRACING`

|  Change |   Delta |      % |           Time |  Count |          Mean |           Max | Thread      |
| ------: | ------: | -----: | -------------: | -----: | ------------: | ------------: | ----------- |
| +231.8% | +0.05ms | 100.0% | 22.0µs → 0.1ms | 5 → 25 | 4.4µs → 2.9µs | 8.0µs → 7.0µs | `(unnamed)` |

##### `V8.GC_MC_EVACUATE_EPILOGUE`

|  Change |    Delta |      % |           Time | Count |           Mean |            Max | Thread      |
| ------: | -------: | -----: | -------------: | ----: | -------------: | -------------: | ----------- |
| +427.3% | +47.00µs | 100.0% | 11.0µs → 0.1ms |     1 | 11.0µs → 0.1ms | 11.0µs → 0.1ms | `(unnamed)` |

##### `V8.Maglev.PhiUntagging`

|  Change |    Delta |             % |         Time |     Count |        Mean |         Max | Thread      |
| ------: | -------: | ------------: | -----------: | --------: | ----------: | ----------: | ----------- |
| removed | -10.32ms | 100.0% → 0.0% | 10.3ms → 0ms | 1,315 → 0 | 7.9µs → 0ms | 0.4ms → 0ms | `(unnamed)` |

##### `V8.CompileIgnitionFinalization`

| Change |   Delta |      % |            Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | --------------: | ----: | ------------: | ------------: | ----------- |
| -24.2% | -4.64ms | 100.0% | 19.2ms → 14.5ms | 2,869 | 6.7µs → 5.1µs | 9.7ms → 6.2ms | `(unnamed)` |

##### `V8.GC_MC_BACKGROUND_EVACUATE_COPY`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Thread      |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ----------- |
| removed | -3.39ms | 100.0% → 0.0% | 3.4ms → 0ms | 3 → 0 | 1.1ms → 0ms | 1.3ms → 0ms | `(unnamed)` |

##### `LiveObjectVisitor::VisitMarkedObjectsNoFail`

| Change |   Delta |      % |          Time |   Count |  Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ------: | ----: | ------------: | ----------- |
| -49.9% | -2.45ms | 100.0% | 4.9ms → 2.5ms | 35 → 29 | 0.1ms | 0.9ms → 0.2ms | `(unnamed)` |

##### `Evacuator::EvacuatePage`

| Change |   Delta |      % |          Time |   Count |  Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ------: | ----: | ------------: | ----------- |
| -48.6% | -2.43ms | 100.0% | 5.0ms → 2.6ms | 38 → 32 | 0.1ms | 0.9ms → 0.2ms | `(unnamed)` |

##### `FullEvacuator::RawEvacuatePage`

| Change |   Delta |      % |          Time |   Count |  Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ------: | ----: | ------------: | ----------- |
| -48.6% | -2.41ms | 100.0% | 5.0ms → 2.5ms | 38 → 32 | 0.1ms | 0.9ms → 0.2ms | `(unnamed)` |

##### `V8.DeoptimizeCode`

| Change |   Delta |      % |          Time |     Count |           Mean |   Max | Thread      |
| -----: | ------: | -----: | ------------: | --------: | -------------: | ----: | ----------- |
|  -9.6% | -0.54ms | 100.0% | 5.6ms → 5.1ms | 559 → 578 | 10.1µs → 8.8µs | 0.7ms | `(unnamed)` |

##### `V8.Maglev.Truncation`

| Change |   Delta |      % |          Time |     Count |            Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | --------: | --------------: | ------------: | ----------- |
| -11.5% | -0.46ms | 100.0% | 4.0ms → 3.5ms | 351 → 342 | 11.4µs → 10.4µs | 0.5ms → 0.1ms | `(unnamed)` |

##### `V8.GC_MC_INCREMENTAL_START`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -57.1% | -0.39ms | 100.0% | 0.7ms → 0.3ms |     1 | 0.7ms → 0.3ms | 0.7ms → 0.3ms | `(unnamed)` |

##### `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING`

| Change |   Delta |      % |           Time | Count |           Mean |            Max | Thread      |
| -----: | ------: | -----: | -------------: | ----: | -------------: | -------------: | ----------- |
| -90.7% | -0.29ms | 100.0% | 0.3ms → 30.0µs |     3 | 0.1ms → 10.0µs | 0.3ms → 24.0µs | `(unnamed)` |

##### `V8.MarkCandidatesForOptimization`

| Change |   Delta |      % |          Time |         Count |          Mean |            Max | Thread      |
| -----: | ------: | -----: | ------------: | ------------: | ------------: | -------------: | ----------- |
| -17.8% | -0.21ms | 100.0% | 1.2ms → 1.0ms | 1,570 → 1,502 | 0.7µs → 0.6µs | 0.1ms → 27.0µs | `(unnamed)` |

##### `V8.OptimizeConcurrentFinalize`

| Change |   Delta |      % |          Time |     Count |            Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | --------: | --------------: | ------------: | ----------- |
|  -6.9% | -0.20ms | 100.0% | 3.0ms → 2.8ms | 121 → 114 | 24.4µs → 24.1µs | 0.6ms → 0.3ms | `(unnamed)` |

##### `RememberedSetUpdatingItem::Process`

| Change |   Delta |      % |          Time |   Count |           Mean |            Max | Thread      |
| -----: | ------: | -----: | ------------: | ------: | -------------: | -------------: | ----------- |
| -33.5% | -0.18ms | 100.0% | 0.5ms → 0.4ms | 37 → 40 | 14.6µs → 9.0µs | 0.1ms → 48.0µs | `(unnamed)` |

##### `V8.Maglev.RegisterAllocation`

| Change |   Delta |      % |            Time |         Count |            Mean |           Max | Thread      |
| -----: | ------: | -----: | --------------: | ------------: | --------------: | ------------: | ----------- |
|  -0.5% | -0.15ms | 100.0% | 30.0ms → 29.8ms | 1,315 → 1,296 | 22.8µs → 23.0µs | 2.2ms → 1.8ms | `(unnamed)` |

##### `V8.GC_MC_BACKGROUND_EVACUATE_UPDATE_POINTERS`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Thread      |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ----------- |
| removed | -0.10ms | 100.0% → 0.0% | 0.1ms → 0ms | 1 → 0 | 0.1ms → 0ms | 0.1ms → 0ms | `(unnamed)` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS_SLOTS_MAIN`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -18.5% | -0.09ms | 100.0% | 0.5ms → 0.4ms |     1 | 0.5ms → 0.4ms | 0.5ms → 0.4ms | `(unnamed)` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS_PARALLEL`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -19.1% | -0.09ms | 100.0% | 0.5ms → 0.4ms |     1 | 0.5ms → 0.4ms | 0.5ms → 0.4ms | `(unnamed)` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
|  -8.8% | -0.09ms | 100.0% | 1.0ms → 0.9ms |     1 | 1.0ms → 0.9ms | 1.0ms → 0.9ms | `(unnamed)` |

##### `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`

| Change |   Delta |      % |          Time | Count |           Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | -------------: | ------------: | ----------- |
| -16.4% | -0.09ms | 100.0% | 0.5ms → 0.4ms |     9 | 0.1ms → 48.0µs | 0.2ms → 0.1ms | `(unnamed)` |

##### `V8.BytecodeBudgetInterruptWithStackCheck`

| Change |   Delta |      % |          Time |     Count |          Mean |             Max | Thread      |
| -----: | ------: | -----: | ------------: | --------: | ------------: | --------------: | ----------- |
|  -9.4% | -0.08ms | 100.0% | 0.8ms → 0.7ms | 230 → 229 | 3.5µs → 3.2µs | 47.0µs → 27.0µs | `(unnamed)` |

##### `V8.MaglevConcurrentPrepare`

| Change |    Delta |      % |  Time |         Count |  Mean |           Max | Thread      |
| -----: | -------: | -----: | ----: | ------------: | ----: | ------------: | ----------- |
|  -0.8% | -18.00µs | 100.0% | 2.3ms | 1,318 → 1,296 | 1.7µs | 0.5ms → 0.9ms | `(unnamed)` |

##### `V8.OptimizeConcurrentDispose`

| Change |   Delta |      % |          Time | Count |          Mean |   Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ----: | ----------- |
| -14.3% | -1.00µs | 100.0% | 7.0µs → 6.0µs | 3 → 2 | 2.3µs → 3.0µs | 5.0µs | `(unnamed)` |

##### `ClearStringTableJob started`

| Change |   Delta |      % |          Time | Count |          Mean |   Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ----: | ----------- |
| -25.0% | -2.00µs | 100.0% | 8.0µs → 6.0µs |     8 | 1.0µs → 0.8µs | 1.0µs | `(unnamed)` |

##### `ClearTrivialWeakRefJob started`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Thread      |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ----------- |
| removed | -1.00µs | 100.0% → 0.0% | 1.0µs → 0ms |     1 | 1.0µs → 0ms | 1.0µs → 0ms | `(unnamed)` |

##### `ClearTrustedWeakRefJob started`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Thread      |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ----------- |
| removed | -1.00µs | 100.0% → 0.0% | 1.0µs → 0ms |     1 | 1.0µs → 0ms | 1.0µs → 0ms | `(unnamed)` |

##### `ClearNonTrivialWeakRefs started`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Thread      |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ----------- |
| removed | -1.00µs | 100.0% → 0.0% | 1.0µs → 0ms |     1 | 1.0µs → 0ms | 1.0µs → 0ms | `(unnamed)` |

##### `V8.GC_MC_MARK_ROOTS`

| Change |   Delta |      % |  Time | Count |  Mean |           Max | Thread      |
| -----: | ------: | -----: | ----: | ----: | ----: | ------------: | ----------- |
| -31.6% | -0.07ms | 100.0% | 0.2ms |     3 | 0.1ms | 0.2ms → 0.1ms | `(unnamed)` |

##### `V8.GC_MC_CLEAR_WEAK_REFERENCES_TRIVIAL`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -30.6% | -0.06ms | 100.0% | 0.2ms → 0.1ms |     1 | 0.2ms → 0.1ms | 0.2ms → 0.1ms | `(unnamed)` |

##### `V8.GC_MC_PROLOGUE`

| Change |    Delta |      % |           Time | Count |           Mean |            Max | Thread      |
| -----: | -------: | -----: | -------------: | ----: | -------------: | -------------: | ----------- |
| -77.4% | -41.00µs | 100.0% | 0.1ms → 12.0µs |     1 | 0.1ms → 12.0µs | 0.1ms → 12.0µs | `(unnamed)` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS_POINTER_TABLES`

| Change |    Delta |      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | -------: | -----: | ----: | ----: | ----: | ----: | ----------- |
|  -6.1% | -15.00µs | 100.0% | 0.2ms |     1 | 0.2ms | 0.2ms | `(unnamed)` |

##### `V8.GC_MC_CLEAR_STRING_TABLE`

| Change |    Delta |      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | -------: | -----: | ----: | ----: | ----: | ----: | ----------- |
|  -3.2% | -14.00µs | 100.0% | 0.4ms |     8 | 0.1ms | 0.1ms | `(unnamed)` |

##### `V8.GC_MC_SWEEP`

| Change |    Delta |      % |  Time | Count |            Mean |   Max | Thread      |
| -----: | -------: | -----: | ----: | ----: | --------------: | ----: | ----------- |
| -11.2% | -12.00µs | 100.0% | 0.1ms | 7 → 8 | 15.3µs → 11.9µs | 0.1ms | `(unnamed)` |

##### `V8.GC_MC_MARK_EMBEDDER_PROLOGUE`

| Change |   Delta |      % |            Time | Count |           Mean |             Max | Thread      |
| -----: | ------: | -----: | --------------: | ----: | -------------: | --------------: | ----------- |
| -40.9% | -9.00µs | 100.0% | 22.0µs → 13.0µs |     2 | 11.0µs → 6.5µs | 16.0µs → 10.0µs | `(unnamed)` |

##### `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_IDENTIFY`

| Change |   Delta |      % |            Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | --------------: | ----: | ------------: | ------------: | ----------- |
| -33.3% | -5.00µs | 100.0% | 15.0µs → 10.0µs |     9 | 1.7µs → 1.1µs | 4.0µs → 2.0µs | `(unnamed)` |

##### `V8.GC_MC_MARK_RETAIN_MAPS`

| Change |   Delta |      % |           Time | Count |           Mean |            Max | Thread      |
| -----: | ------: | -----: | -------------: | ----: | -------------: | -------------: | ----------- |
| -40.0% | -4.00µs | 100.0% | 10.0µs → 6.0µs |     1 | 10.0µs → 6.0µs | 10.0µs → 6.0µs | `(unnamed)` |

##### `V8.GC_MC_CLEAR_SWEEP_CODE_POINTER_TABLE`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -25.0% | -2.00µs | 100.0% | 8.0µs → 6.0µs |     1 | 8.0µs → 6.0µs | 8.0µs → 6.0µs | `(unnamed)` |

##### `V8.GC_MC_CLEAR_SWEEP_JS_DISPATCH_TABLE`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Thread      |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ----------- |
|  -4.5% | -2.00µs | 100.0% | 44.0µs → 42.0µs |     1 | 44.0µs → 42.0µs | 44.0µs → 42.0µs | `(unnamed)` |

##### `V8.GC_MC_EVACUATE_PROLOGUE`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Thread      |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ----------- |
|  -5.6% | -1.00µs | 100.0% | 18.0µs → 17.0µs |     1 | 18.0µs → 17.0µs | 18.0µs → 17.0µs | `(unnamed)` |

##### `V8.GC_MC_INCREMENTAL_EXTERNAL_EPILOGUE`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Thread      |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ----------- |
| removed | -1.00µs | 100.0% → 0.0% | 1.0µs → 0ms |     1 | 1.0µs → 0ms | 1.0µs → 0ms | `(unnamed)` |

##### `V8.GC_MC_MARK_FINISH_INCREMENTAL`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -33.3% | -1.00µs | 100.0% | 3.0µs → 2.0µs |     1 | 3.0µs → 2.0µs | 3.0µs → 2.0µs | `(unnamed)` |

#### Parents

Parent spans with the largest change in contribution to each span's total time.

##### `V8.MaglevBackground`

| Change |    Delta |      % |              Time |         Count |          Mean |             Max | Parent          |
| -----: | -------: | -----: | ----------------: | ------------: | ------------: | --------------: | --------------- |
| +23.9% | +96.16ms | 100.0% | 403.0ms → 499.1ms | 1,315 → 1,296 | 0.3ms → 0.4ms | 10.9ms → 18.4ms | `V8.MaglevTask` |

##### `V8.Execute`

| Change |   Delta |           % |            Time | Count |            Mean |             Max | Parent       |
| -----: | ------: | ----------: | --------------: | ----: | --------------: | --------------: | ------------ |
|  +2.8% | +0.48ms | 2.5% → 2.3% | 16.9ms → 17.4ms |     1 | 16.9ms → 17.4ms | 16.9ms → 17.4ms | `V8.Execute` |

##### `V8.GC_BACKGROUND_SAFEPOINT`

|  Change |    Delta |             % |            Time | Count |          Mean |            Max | Parent                    |
| ------: | -------: | ------------: | --------------: | ----: | ------------: | -------------: | ------------------------- |
| +195.5% | +32.93ms | 53.0% → 58.3% | 16.8ms → 49.8ms | 3 → 6 | 5.6ms → 8.3ms | 8.1ms → 17.8ms | `V8.Maglev.GraphBuilding` |
|     new | +20.10ms |  0.0% → 23.5% |    0ms → 20.1ms | 0 → 2 |  0ms → 10.0ms |   0ms → 18.0ms | `V8.OptimizeBackground`   |
|   -5.1% |  -0.42ms |  26.0% → 9.2% |   8.3ms → 7.8ms | 4 → 2 | 2.1ms → 3.9ms |  2.6ms → 5.8ms | `V8.Maglev.CodeAssembly`  |

##### `V8.Maglev.GraphBuilding`

| Change |    Delta |      % |              Time |         Count |          Mean |            Max | Parent                |
| -----: | -------: | -----: | ----------------: | ------------: | ------------: | -------------: | --------------------- |
| +28.0% | +49.10ms | 100.0% | 175.3ms → 224.4ms | 1,315 → 1,296 | 0.1ms → 0.2ms | 9.7ms → 18.2ms | `V8.MaglevBackground` |

##### `V8.OptimizeBackground`

| Change |    Delta |      % |              Time |     Count |          Mean |             Max | Parent            |
| -----: | -------: | -----: | ----------------: | --------: | ------------: | --------------: | ----------------- |
| +16.7% | +38.32ms | 100.0% | 230.1ms → 268.4ms | 123 → 115 | 1.9ms → 2.3ms | 28.2ms → 37.8ms | `V8.TurbofanTask` |

##### `V8.GC_BACKGROUND_UNPARK`

|  Change |    Delta |             % |            Time | Count |           Mean |            Max | Parent                     |
| ------: | -------: | ------------: | --------------: | ----: | -------------: | -------------: | -------------------------- |
| +246.6% | +11.22ms | 16.2% → 32.4% |  4.6ms → 15.8ms |     1 | 4.6ms → 15.8ms | 4.6ms → 15.8ms | `V8.Maglev.NodeProcessing` |
| +303.0% | +10.73ms | 12.6% → 29.3% |  3.5ms → 14.3ms |     1 | 3.5ms → 14.3ms | 3.5ms → 14.3ms | `V8.MaglevBackground`      |
|  -22.4% |  -1.80ms | 28.7% → 12.8% |   8.1ms → 6.3ms | 2 → 1 |  4.0ms → 6.3ms |  5.3ms → 6.3ms | `V8.Maglev.CodeAssembly`   |
|   +3.9% |  +0.47ms | 42.4% → 25.4% | 11.9ms → 12.4ms | 2 → 3 |  6.0ms → 4.1ms |  6.3ms → 5.7ms | `V8.OptimizeBackground`    |

##### `V8.GCScavenger`

| Change |    Delta |      % |            Time | Count |          Mean |            Max | Parent    |
| -----: | -------: | -----: | --------------: | ----: | ------------: | -------------: | --------- |
| +62.6% | +18.51ms | 100.0% | 29.6ms → 48.1ms |     9 | 3.3ms → 5.3ms | 6.7ms → 14.8ms | `MinorGC` |

##### `MinorGC`

| Change |    Delta |      % |            Time | Count |          Mean |            Max | Parent       |
| -----: | -------: | -----: | --------------: | ----: | ------------: | -------------: | ------------ |
| +61.1% | +18.51ms | 100.0% | 30.3ms → 48.8ms |     9 | 3.4ms → 5.4ms | 6.8ms → 14.8ms | `V8.Execute` |

##### `V8.GC_SCAVENGER_SCAVENGE`

| Change |    Delta |      % |            Time | Count |          Mean |            Max | Parent           |
| -----: | -------: | -----: | --------------: | ----: | ------------: | -------------: | ---------------- |
| +60.3% | +17.34ms | 100.0% | 28.8ms → 46.1ms |     9 | 3.2ms → 5.1ms | 6.7ms → 14.2ms | `V8.GCScavenger` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`

| Change |    Delta |      % |            Time | Count |          Mean |            Max | Parent                     |
| -----: | -------: | -----: | --------------: | ----: | ------------: | -------------: | -------------------------- |
| +62.8% | +17.29ms | 100.0% | 27.5ms → 44.8ms |     9 | 3.1ms → 5.0ms | 6.5ms → 14.1ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`

| Change |    Delta |      % |            Time | Count |          Mean |            Max | Parent                                    |
| -----: | -------: | -----: | --------------: | ----: | ------------: | -------------: | ----------------------------------------- |
| +73.0% | +17.29ms | 100.0% | 23.7ms → 41.0ms |    10 | 2.4ms → 4.1ms | 6.1ms → 12.7ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |

##### `V8.StackGuard`

| Change |    Delta |      % |            Time |         Count |            Mean |           Max | Parent       |
| -----: | -------: | -----: | --------------: | ------------: | --------------: | ------------: | ------------ |
| +40.4% | +16.86ms | 100.0% | 41.8ms → 58.6ms | 1,417 → 1,202 | 29.5µs → 48.8µs | 4.0ms → 6.9ms | `V8.Execute` |

##### `V8.CompileScript`

| Change |    Delta |      % |             Time | Count |            Mean |              Max | Parent              |
| -----: | -------: | -----: | ---------------: | ----: | --------------: | ---------------: | ------------------- |
| +15.9% | +15.45ms | 100.0% | 96.9ms → 112.4ms |     2 | 48.5ms → 56.2ms | 96.7ms → 112.0ms | `V8.ScriptCompiler` |

##### `V8.ScriptCompiler`

| Change |    Delta |             % |             Time | Count |             Mean |              Max | Parent       |
| -----: | -------: | ------------: | ---------------: | ----: | ---------------: | ---------------: | ------------ |
| +15.7% | +15.23ms | 99.8% → 99.6% | 97.0ms → 112.2ms |     1 | 97.0ms → 112.2ms | 97.0ms → 112.2ms | `V8.Execute` |

##### `V8.HandleInterrupts`

| Change |    Delta |             % |            Time |         Count |            Mean |             Max | Parent                                     |
| -----: | -------: | ------------: | --------------: | ------------: | --------------: | --------------: | ------------------------------------------ |
| +38.9% | +15.22ms | 99.7% → 99.9% | 39.1ms → 54.3ms | 1,417 → 1,202 | 27.6µs → 45.2µs |   4.0ms → 6.9ms | `V8.StackGuard`                            |
| -42.3% | -41.00µs |   0.2% → 0.1% |           0.1ms |        12 → 7 |   8.1µs → 8.0µs | 16.0µs → 20.0µs | `V8.Execute`                               |
| -10.5% |  -2.00µs |         <0.1% | 19.0µs → 17.0µs |         2 → 1 |  9.5µs → 17.0µs |          17.0µs | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### `V8.MaglevDestructBackground`

| Change |    Delta |      % |            Time |         Count |            Mean |            Max | Parent          |
| -----: | -------: | -----: | --------------: | ------------: | --------------: | -------------: | --------------- |
| +51.1% | +14.15ms | 100.0% | 27.7ms → 41.9ms | 1,315 → 1,296 | 21.1µs → 32.3µs | 5.2ms → 12.9ms | `V8.MaglevTask` |

##### `V8.CompileCode`

| Change |    Delta |             % |             Time | Count |            Mean |              Max | Parent             |
| -----: | -------: | ------------: | ---------------: | ----: | --------------: | ---------------: | ------------------ |
| +16.2% | +15.43ms | 52.4% → 56.7% | 95.5ms → 111.0ms |     2 | 47.8ms → 55.5ms | 95.4ms → 110.6ms | `V8.CompileScript` |
|  -2.4% |  -2.06ms | 47.6% → 43.3% |  86.7ms → 84.6ms | 2,671 | 32.4µs → 31.7µs |    9.8ms → 7.7ms | `V8.Execute`       |

##### `V8.Maglev.NodeProcessing`

| Change |    Delta |      % |            Time |         Count |            Mean |            Max | Parent                |
| -----: | -------: | -----: | --------------: | ------------: | --------------: | -------------: | --------------------- |
| +63.5% | +12.29ms | 100.0% | 19.3ms → 31.6ms | 1,315 → 1,296 | 14.7µs → 24.4µs | 4.6ms → 15.8ms | `V8.MaglevBackground` |

##### `V8.FinalizeMaglevConcurrentCompilation`

| Change |    Delta |      % |            Time |         Count |            Mean |           Max | Parent                |
| -----: | -------: | -----: | --------------: | ------------: | --------------: | ------------: | --------------------- |
| +55.4% | +11.58ms | 100.0% | 20.9ms → 32.5ms | 1,173 → 1,006 | 17.8µs → 32.3µs | 2.0ms → 4.6ms | `V8.HandleInterrupts` |

##### `V8.Compile`

| Change |   Delta |      % |           Time | Count |          Mean |            Max | Parent           |
| -----: | ------: | -----: | -------------: | ----: | ------------: | -------------: | ---------------- |
| +92.0% | +7.71ms | 100.0% | 8.4ms → 16.1ms |     2 | 4.2ms → 8.0ms | 8.3ms → 15.9ms | `V8.CompileCode` |

##### `V8.Maglev.DeadCodeMarking`

| Change |   Delta |      % |           Time |         Count |           Mean |           Max | Parent                |
| -----: | ------: | -----: | -------------: | ------------: | -------------: | ------------: | --------------------- |
| +74.5% | +6.91ms | 100.0% | 9.3ms → 16.2ms | 1,315 → 1,296 | 7.1µs → 12.5µs | 2.3ms → 4.7ms | `V8.MaglevBackground` |

##### `V8.Maglev.CodeAssembly`

| Change |   Delta |      % |              Time |         Count |  Mean |           Max | Parent                |
| -----: | ------: | -----: | ----------------: | ------------: | ----: | ------------: | --------------------- |
|  +3.1% | +4.12ms | 100.0% | 131.5ms → 135.6ms | 1,315 → 1,296 | 0.1ms | 5.5ms → 6.5ms | `V8.MaglevBackground` |

##### `V8.MaglevConcurrentFinalize`

| Change |   Delta |      % |            Time |         Count |            Mean |           Max | Parent                                   |
| -----: | ------: | -----: | --------------: | ------------: | --------------: | ------------: | ---------------------------------------- |
| +21.3% | +3.87ms | 100.0% | 18.2ms → 22.0ms | 1,315 → 1,296 | 13.8µs → 17.0µs | 2.0ms → 2.9ms | `V8.FinalizeMaglevConcurrentCompilation` |

##### `V8.Maglev.CodeGeneration`

| Change |   Delta |      % |          Time |         Count |          Mean |           Max | Parent                        |
| -----: | ------: | -----: | ------------: | ------------: | ------------: | ------------: | ----------------------------- |
| +75.2% | +2.76ms | 100.0% | 3.7ms → 6.4ms | 1,212 → 1,198 | 3.0µs → 5.4µs | 2.0ms → 2.9ms | `V8.MaglevConcurrentFinalize` |

##### `FlushInstructionCache`

| Change |    Delta |             % |           Time |         Count |          Mean |            Max | Parent                          |
| -----: | -------: | ------------: | -------------: | ------------: | ------------: | -------------: | ------------------------------- |
| -22.3% |  -2.26ms | 48.0% → 33.8% | 10.1ms → 7.9ms | 1,315 → 1,296 | 7.7µs → 6.1µs |  2.4ms → 3.9ms | `V8.Maglev.CodeAssembly`        |
| -17.3% | -37.00µs |   1.0% → 0.8% |          0.2ms |     121 → 114 | 1.8µs → 1.6µs | 28.0µs → 9.0µs | `V8.OptimizeConcurrentFinalize` |
| -31.9% | -22.00µs |   0.3% → 0.2% | 0.1ms → 47.0µs |            24 | 2.9µs → 2.0µs | 31.0µs → 3.0µs | `V8.Execute`                    |

##### `V8.OptimizeCode`

| Change |   Delta |      % |          Time |     Count |            Mean |           Max | Parent       |
| -----: | ------: | -----: | ------------: | --------: | --------------: | ------------: | ------------ |
| +73.9% | +1.59ms | 100.0% | 2.1ms → 3.7ms | 124 → 116 | 17.3µs → 32.2µs | 0.1ms → 1.2ms | `V8.Execute` |

##### `V8.InstallOptimizedFunctions`

| Change |   Delta |      % |          Time |     Count |           Mean |           Max | Parent                |
| -----: | ------: | -----: | ------------: | --------: | -------------: | ------------: | --------------------- |
| +20.8% | +0.98ms | 100.0% | 4.7ms → 5.7ms | 114 → 108 | 41.5µs → 0.1ms | 0.6ms → 1.0ms | `V8.HandleInterrupts` |

##### `V8.FinalizeBaselineConcurrentCompilation`

| Change |   Delta |      % |          Time |     Count |           Mean |           Max | Parent                |
| -----: | ------: | -----: | ------------: | --------: | -------------: | ------------: | --------------------- |
| +71.5% | +0.58ms | 100.0% | 0.8ms → 1.4ms | 172 → 128 | 4.7µs → 10.8µs | 0.1ms → 0.7ms | `V8.HandleInterrupts` |

##### `V8.OptimizeConcurrentPrepare`

| Change |   Delta |      % |          Time |     Count |           Mean |            Max | Parent            |
| -----: | ------: | -----: | ------------: | --------: | -------------: | -------------: | ----------------- |
| +23.4% | +0.27ms | 100.0% | 1.2ms → 1.4ms | 124 → 116 | 9.3µs → 12.2µs | 48.0µs → 0.3ms | `V8.OptimizeCode` |

##### `V8.BytecodeBudgetInterrupt`

| Change |   Delta |      % |            Time |         Count |          Mean |           Max | Parent       |
| -----: | ------: | -----: | --------------: | ------------: | ------------: | ------------: | ------------ |
| +16.1% | +2.26ms | 100.0% | 14.0ms → 16.3ms | 3,694 → 3,630 | 3.8µs → 4.5µs | 2.7ms → 3.6ms | `V8.Execute` |

##### `V8.GC_MC_BACKGROUND_SWEEPING`

|  Change |    Delta |           % |         Time | Count |        Mean |         Max | Parent                                        |
| ------: | -------: | ----------: | -----------: | ----: | ----------: | ----------: | --------------------------------------------- |
| removed | -29.00µs | 1.1% → 0.0% | 29.0µs → 0ms | 7 → 0 | 4.1µs → 0ms | 5.0µs → 0ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail` |

##### `V8.GCHandleGCRequest`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | --------------------- |
| +71.7% | +2.89ms | 100.0% | 4.0ms → 6.9ms |     1 | 4.0ms → 6.9ms | 4.0ms → 6.9ms | `V8.HandleInterrupts` |

##### `MarkCompactCollector::EvacuatePagesInParallel`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                   |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------------------------ |
| +57.3% | +0.95ms | 100.0% | 1.7ms → 2.6ms |     1 | 1.7ms → 2.6ms | 1.7ms → 2.6ms | `V8.GC_MC_EVACUATE_COPY` |

##### `LiveObjectVisitor::VisitMarkedObjects`

|   Change |   Delta |      % |          Time | Count |           Mean |            Max | Parent                           |
| -------: | ------: | -----: | ------------: | ----: | -------------: | -------------: | -------------------------------- |
| +1350.0% | +0.05ms | 100.0% | 4.0µs → 0.1ms | 2 → 4 | 2.0µs → 14.5µs | 3.0µs → 35.0µs | `FullEvacuator::RawEvacuatePage` |

##### `Major concurrent marking rescheduled`

|  Change |    Delta |             % |           Time |  Count |          Mean |            Max | Parent                 |
| ------: | -------: | ------------: | -------------: | -----: | ------------: | -------------: | ---------------------- |
| +750.0% | +30.00µs | 66.7% → 94.4% | 4.0µs → 34.0µs | 4 → 24 | 1.0µs → 1.4µs | 1.0µs → 21.0µs | `V8.GC_MC_INCREMENTAL` |

##### `V8.GCDeoptMarkedAllocationSites`

| Change |    Delta |      % |  Time | Count |            Mean |             Max | Parent                |
| -----: | -------: | -----: | ----: | ----: | --------------: | --------------: | --------------------- |
| +23.0% | +17.00µs | 100.0% | 0.1ms |     3 | 24.7µs → 30.3µs | 28.0µs → 48.0µs | `V8.HandleInterrupts` |

##### `ConcurrentMarking::RunMajor Finished`

| Change |   Delta |      % |            Time |   Count |          Mean |            Max | Parent                        |
| -----: | ------: | -----: | --------------: | ------: | ------------: | -------------: | ----------------------------- |
| +21.4% | +6.00µs | 100.0% | 28.0µs → 34.0µs | 13 → 18 | 2.2µs → 1.9µs | 11.0µs → 7.0µs | `V8.GC_MC_BACKGROUND_MARKING` |

##### `Sweeper::ConcurrentMajorSweeper Finished`

| Change |   Delta |      % |            Time |   Count |          Mean |            Max | Parent                         |
| -----: | ------: | -----: | --------------: | ------: | ------------: | -------------: | ------------------------------ |
| +27.3% | +6.00µs | 100.0% | 22.0µs → 28.0µs | 14 → 15 | 1.6µs → 1.9µs | 8.0µs → 14.0µs | `V8.GC_MC_BACKGROUND_SWEEPING` |

##### `Parallel scavenge started`

|  Change |   Delta |      % |          Time | Count |          Mean |   Max | Parent                                    |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ----: | ----------------------------------------- |
| +250.0% | +5.00µs | 100.0% | 2.0µs → 7.0µs |     9 | 0.2µs → 0.8µs | 1.0µs | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |

##### `V8.ParseProgram`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Parent           |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ---------------- |
|  +8.8% | +7.69ms | 100.0% | 87.1ms → 94.8ms |     2 | 43.6ms → 47.4ms | 87.1ms → 94.7ms | `V8.CompileCode` |

##### `V8.ParseFunction`

| Change |   Delta |      % |            Time | Count |            Mean |           Max | Parent           |
| -----: | ------: | -----: | --------------: | ----: | --------------: | ------------: | ---------------- |
| +24.0% | +7.69ms | 100.0% | 32.0ms → 39.7ms | 2,671 | 12.0µs → 14.9µs | 1.4ms → 7.5ms | `V8.CompileCode` |

##### `V8.PreParse`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Parent            |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ----------------- |
|  +7.6% | +5.03ms | 100.0% | 66.5ms → 71.5ms | 6,208 | 10.7µs → 11.5µs | 20.7ms → 18.0ms | `V8.ParseProgram` |

##### `V8.GCFinalizeMC`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent    |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | --------- |
| +75.6% | +2.94ms | 100.0% | 3.9ms → 6.8ms |     1 | 3.9ms → 6.8ms | 3.9ms → 6.8ms | `MajorGC` |

##### `MajorGC`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                 |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------------------- |
| +72.0% | +2.89ms | 100.0% | 4.0ms → 6.9ms |     1 | 4.0ms → 6.9ms | 4.0ms → 6.9ms | `V8.GCHandleGCRequest` |

##### `V8.GC_MC_MARK`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent            |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------------- |
| +364.2% | +1.74ms | 100.0% | 0.5ms → 2.2ms |     1 | 0.5ms → 2.2ms | 0.5ms → 2.2ms | `V8.GCFinalizeMC` |

##### `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent          |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | --------------- |
| +510.1% | +1.71ms | 100.0% | 0.3ms → 2.1ms |     1 | 0.3ms → 2.1ms | 0.3ms → 2.1ms | `V8.GC_MC_MARK` |

##### `V8.GC_TIME_TO_SAFEPOINT`

|  Change |    Delta |             % |           Time | Count |           Mean |            Max | Parent                |
| ------: | -------: | ------------: | -------------: | ----: | -------------: | -------------: | --------------------- |
| +256.2% |  +1.14ms | 92.3% → 91.7% |  0.4ms → 1.6ms |     9 | 49.2µs → 0.2ms |  0.1ms → 0.7ms | `V8.GCScavenger`      |
| +446.2% |  +0.12ms |   5.4% → 8.3% | 26.0µs → 0.1ms |     1 | 26.0µs → 0.1ms | 26.0µs → 0.1ms | `V8.HandleInterrupts` |
| removed | -11.00µs |   2.3% → 0.0% |   11.0µs → 0ms |     1 |   11.0µs → 0ms |   11.0µs → 0ms | `V8.GCFinalizeMC`     |

##### `V8.GC_MC_EVACUATE_COPY`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent              |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------------------- |
| +58.5% | +0.98ms | 100.0% | 1.7ms → 2.6ms |     1 | 1.7ms → 2.6ms | 1.7ms → 2.6ms | `V8.GC_MC_EVACUATE` |

##### `V8.GC_MC_EVACUATE_COPY_PARALLEL`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                                          |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------------------------------------------- |
| +58.3% | +0.95ms | 100.0% | 1.6ms → 2.6ms |     1 | 1.6ms → 2.6ms | 1.6ms → 2.6ms | `MarkCompactCollector::EvacuatePagesInParallel` |

##### `V8.GC_MC_EVACUATE`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent            |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------------- |
| +34.8% | +0.94ms | 100.0% | 2.7ms → 3.6ms |     2 | 1.3ms → 1.8ms | 2.7ms → 3.6ms | `V8.GCFinalizeMC` |

##### `V8.GCIncrementalMarking`

|  Change |   Delta |      % |          Time |  Count |            Mean |            Max | Parent       |
| ------: | ------: | -----: | ------------: | -----: | --------------: | -------------: | ------------ |
| +768.1% | +0.89ms | 100.0% | 0.1ms → 1.0ms | 5 → 25 | 23.2µs → 40.3µs | 49.0µs → 0.1ms | `V8.Execute` |

##### `V8.GC_MC_INCREMENTAL`

|  Change |   Delta |      % |          Time |  Count |            Mean |            Max | Parent                    |
| ------: | ------: | -----: | ------------: | -----: | --------------: | -------------: | ------------------------- |
| +796.2% | +0.83ms | 100.0% | 0.1ms → 0.9ms | 5 → 25 | 20.8µs → 37.3µs | 48.0µs → 0.1ms | `V8.GCIncrementalMarking` |

##### `V8.GC_SCAVENGER_SCAVENGE_ROOTS`

| Change |   Delta |      % |          Time | Count |  Mean |           Max | Parent                                    |
| -----: | ------: | -----: | ------------: | ----: | ----: | ------------: | ----------------------------------------- |
| +74.1% | +0.48ms | 100.0% | 0.6ms → 1.1ms |     9 | 0.1ms | 0.2ms → 0.4ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |

##### `V8.GC_MC_CLEAR_JOIN_JOB`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent           |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------------- |
| +76.4% | +0.33ms | 100.0% | 0.4ms → 0.8ms |     1 | 0.4ms → 0.8ms | 0.4ms → 0.8ms | `V8.GC_MC_CLEAR` |

##### `V8.GC_MC_CLEAR`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent            |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------------- |
| +66.2% | +0.32ms | 100.0% | 0.5ms → 0.8ms |     1 | 0.5ms → 0.8ms | 0.5ms → 0.8ms | `V8.GCFinalizeMC` |

##### `V8.GC_MC_INCREMENTAL_EMBEDDER_TRACING`

|  Change |   Delta |      % |           Time |  Count |          Mean |           Max | Parent                 |
| ------: | ------: | -----: | -------------: | -----: | ------------: | ------------: | ---------------------- |
| +231.8% | +0.05ms | 100.0% | 22.0µs → 0.1ms | 5 → 25 | 4.4µs → 2.9µs | 8.0µs → 7.0µs | `V8.GC_MC_INCREMENTAL` |

##### `V8.GC_MC_EVACUATE_EPILOGUE`

|  Change |    Delta |      % |           Time | Count |           Mean |            Max | Parent              |
| ------: | -------: | -----: | -------------: | ----: | -------------: | -------------: | ------------------- |
| +427.3% | +47.00µs | 100.0% | 11.0µs → 0.1ms |     1 | 11.0µs → 0.1ms | 11.0µs → 0.1ms | `V8.GC_MC_EVACUATE` |

##### `V8.Maglev.PhiUntagging`

|  Change |    Delta |             % |         Time |     Count |        Mean |         Max | Parent                |
| ------: | -------: | ------------: | -----------: | --------: | ----------: | ----------: | --------------------- |
| removed | -10.32ms | 100.0% → 0.0% | 10.3ms → 0ms | 1,315 → 0 | 7.9µs → 0ms | 0.4ms → 0ms | `V8.MaglevBackground` |

##### `V8.CompileIgnitionFinalization`

|  Change |   Delta |             % |           Time |     Count |            Mean |           Max | Parent           |
| ------: | ------: | ------------: | -------------: | --------: | --------------: | ------------: | ---------------- |
|  -50.2% | -8.09ms | 84.1% → 55.2% | 16.1ms → 8.0ms |     2,672 |   6.0µs → 3.0µs | 9.7ms → 2.9ms | `V8.CompileCode` |
| +113.2% | +3.45ms | 15.9% → 44.8% |  3.1ms → 6.5ms | 193 → 191 | 15.8µs → 34.1µs | 2.7ms → 6.2ms | `V8.Compile`     |

##### `LiveObjectVisitor::VisitMarkedObjectsNoFail`

| Change |    Delta |              % |          Time |   Count |        Mean |           Max | Parent                           |
| -----: | -------: | -------------: | ------------: | ------: | ----------: | ------------: | -------------------------------- |
| -50.3% |  -2.46ms | 100.0% → 99.3% | 4.9ms → 2.4ms | 35 → 27 |       0.1ms | 0.9ms → 0.2ms | `FullEvacuator::RawEvacuatePage` |
|    new | +17.00µs |    0.0% → 0.7% |  0ms → 17.0µs |   0 → 2 | 0ms → 8.5µs |  0ms → 12.0µs | `V8.GC_MC_EVACUATE_COPY`         |

##### `Evacuator::EvacuatePage`

|  Change |   Delta |              % |          Time |   Count |        Mean |           Max | Parent                              |
| ------: | ------: | -------------: | ------------: | ------: | ----------: | ------------: | ----------------------------------- |
| removed | -3.38ms |   67.6% → 0.0% |   3.4ms → 0ms |  14 → 0 | 0.2ms → 0ms |   0.9ms → 0ms | `V8.GC_MC_BACKGROUND_EVACUATE_COPY` |
|  +58.7% | +0.95ms | 32.4% → 100.0% | 1.6ms → 2.6ms | 24 → 32 |       0.1ms | 0.4ms → 0.2ms | `V8.GC_MC_EVACUATE_COPY_PARALLEL`   |

##### `FullEvacuator::RawEvacuatePage`

| Change |   Delta |      % |          Time |   Count |  Mean |           Max | Parent                    |
| -----: | ------: | -----: | ------------: | ------: | ----: | ------------: | ------------------------- |
| -48.6% | -2.41ms | 100.0% | 5.0ms → 2.5ms | 38 → 32 | 0.1ms | 0.9ms → 0.2ms | `Evacuator::EvacuatePage` |

##### `V8.DeoptimizeCode`

| Change |   Delta |      % |          Time |     Count |           Mean |   Max | Parent       |
| -----: | ------: | -----: | ------------: | --------: | -------------: | ----: | ------------ |
|  -9.6% | -0.54ms | 100.0% | 5.6ms → 5.1ms | 559 → 578 | 10.1µs → 8.8µs | 0.7ms | `V8.Execute` |

##### `V8.Maglev.Truncation`

| Change |   Delta |      % |          Time |     Count |            Mean |           Max | Parent                |
| -----: | ------: | -----: | ------------: | --------: | --------------: | ------------: | --------------------- |
| -11.5% | -0.46ms | 100.0% | 4.0ms → 3.5ms | 351 → 342 | 11.4µs → 10.4µs | 0.5ms → 0.1ms | `V8.MaglevBackground` |

##### `V8.GC_MC_INCREMENTAL_START`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | --------------------- |
| -57.1% | -0.39ms | 100.0% | 0.7ms → 0.3ms |     1 | 0.7ms → 0.3ms | 0.7ms → 0.3ms | `V8.HandleInterrupts` |

##### `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING`

|  Change |   Delta |             % |           Time | Count |           Mean |            Max | Parent                                |
| ------: | ------: | ------------: | -------------: | ----: | -------------: | -------------: | ------------------------------------- |
|  -91.8% | -0.29ms | 99.4% → 86.7% | 0.3ms → 26.0µs |     2 | 0.2ms → 13.0µs | 0.3ms → 24.0µs | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL` |
| +100.0% | +2.00µs |  0.6% → 13.3% |  2.0µs → 4.0µs |     1 |  2.0µs → 4.0µs |  2.0µs → 4.0µs | `V8.GC_MC_MARK_FULL_CLOSURE_SERIAL`   |

##### `V8.MarkCandidatesForOptimization`

| Change |    Delta |             % |          Time |         Count |          Mean |            Max | Parent                                     |
| -----: | -------: | ------------: | ------------: | ------------: | ------------: | -------------: | ------------------------------------------ |
| -15.7% |  -0.16ms | 88.9% → 91.2% | 1.0ms → 0.9ms | 1,403 → 1,336 |         0.7µs | 0.1ms → 27.0µs | `V8.BytecodeBudgetInterrupt`               |
| -34.9% | -45.00µs |  11.1% → 8.8% |         0.1ms |     167 → 166 | 0.8µs → 0.5µs | 17.0µs → 1.0µs | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### `V8.OptimizeConcurrentFinalize`

| Change |   Delta |      % |          Time |     Count |            Mean |           Max | Parent                         |
| -----: | ------: | -----: | ------------: | --------: | --------------: | ------------: | ------------------------------ |
|  -6.9% | -0.20ms | 100.0% | 3.0ms → 2.8ms | 121 → 114 | 24.4µs → 24.1µs | 0.6ms → 0.3ms | `V8.InstallOptimizedFunctions` |

##### `RememberedSetUpdatingItem::Process`

|  Change |   Delta |              % |          Time |   Count |           Mean |            Max | Parent                                         |
| ------: | ------: | -------------: | ------------: | ------: | -------------: | -------------: | ---------------------------------------------- |
|  -20.2% | -0.09ms | 83.4% → 100.0% | 0.5ms → 0.4ms | 31 → 40 | 14.5µs → 9.0µs | 0.1ms → 48.0µs | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_PARALLEL`   |
| removed | -0.09ms |   16.6% → 0.0% |   0.1ms → 0ms |   6 → 0 |   15.0µs → 0ms |   44.0µs → 0ms | `V8.GC_MC_BACKGROUND_EVACUATE_UPDATE_POINTERS` |

##### `V8.Maglev.RegisterAllocation`

| Change |   Delta |      % |            Time |         Count |            Mean |           Max | Parent                |
| -----: | ------: | -----: | --------------: | ------------: | --------------: | ------------: | --------------------- |
|  -0.5% | -0.15ms | 100.0% | 30.0ms → 29.8ms | 1,315 → 1,296 | 22.8µs → 23.0µs | 2.2ms → 1.8ms | `V8.MaglevBackground` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS_SLOTS_MAIN`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                              |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------------------------------- |
| -18.5% | -0.09ms | 100.0% | 0.5ms → 0.4ms |     1 | 0.5ms → 0.4ms | 0.5ms → 0.4ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS_PARALLEL`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                                         |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------------------------------------------- |
| -19.1% | -0.09ms | 100.0% | 0.5ms → 0.4ms |     1 | 0.5ms → 0.4ms | 0.5ms → 0.4ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_SLOTS_MAIN` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent              |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------------------- |
|  -8.8% | -0.09ms | 100.0% | 1.0ms → 0.9ms |     1 | 1.0ms → 0.9ms | 1.0ms → 0.9ms | `V8.GC_MC_EVACUATE` |

##### `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`

| Change |   Delta |      % |          Time | Count |           Mean |           Max | Parent                     |
| -----: | ------: | -----: | ------------: | ----: | -------------: | ------------: | -------------------------- |
| -16.4% | -0.09ms | 100.0% | 0.5ms → 0.4ms |     9 | 0.1ms → 48.0µs | 0.2ms → 0.1ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.BytecodeBudgetInterruptWithStackCheck`

| Change |   Delta |      % |          Time |     Count |          Mean |             Max | Parent       |
| -----: | ------: | -----: | ------------: | --------: | ------------: | --------------: | ------------ |
|  -9.4% | -0.08ms | 100.0% | 0.8ms → 0.7ms | 230 → 229 | 3.5µs → 3.2µs | 47.0µs → 27.0µs | `V8.Execute` |

##### `V8.MaglevConcurrentPrepare`

| Change |    Delta |      % |  Time |         Count |  Mean |           Max | Parent       |
| -----: | -------: | -----: | ----: | ------------: | ----: | ------------: | ------------ |
|  -0.8% | -18.00µs | 100.0% | 2.3ms | 1,318 → 1,296 | 1.7µs | 0.5ms → 0.9ms | `V8.Execute` |

##### `ClearStringTableJob started`

| Change |   Delta |      % |          Time | Count |          Mean |   Max | Parent           |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ----: | ---------------- |
| -25.0% | -2.00µs | 100.0% | 8.0µs → 6.0µs |     8 | 1.0µs → 0.8µs | 1.0µs | `V8.GC_MC_CLEAR` |

##### `ClearTrivialWeakRefJob started`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent           |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ---------------- |
| removed | -1.00µs | 100.0% → 0.0% | 1.0µs → 0ms |     1 | 1.0µs → 0ms | 1.0µs → 0ms | `V8.GC_MC_CLEAR` |

##### `ClearTrustedWeakRefJob started`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent           |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ---------------- |
| removed | -1.00µs | 100.0% → 0.0% | 1.0µs → 0ms |     1 | 1.0µs → 0ms | 1.0µs → 0ms | `V8.GC_MC_CLEAR` |

##### `ClearNonTrivialWeakRefs started`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent           |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ---------------- |
| removed | -1.00µs | 100.0% → 0.0% | 1.0µs → 0ms |     1 | 1.0µs → 0ms | 1.0µs → 0ms | `V8.GC_MC_CLEAR` |

##### `V8.GC_MC_MARK_ROOTS`

| Change |   Delta |             % |          Time | Count |            Mean |           Max | Parent                       |
| -----: | ------: | ------------: | ------------: | ----: | --------------: | ------------: | ---------------------------- |
| -48.7% | -0.07ms | 65.8% → 49.4% | 0.2ms → 0.1ms |     1 |   0.2ms → 0.1ms | 0.2ms → 0.1ms | `V8.GC_MC_INCREMENTAL_START` |
|  +1.3% | +1.00µs | 34.2% → 50.6% |         0.1ms |     2 | 39.0µs → 39.5µs |         0.1ms | `V8.GC_MC_MARK`              |

##### `V8.GC_MC_CLEAR_WEAK_REFERENCES_TRIVIAL`

| Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent                    |
| -----: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ------------------------- |
|    new | +0.13ms | 0.0% → 100.0% | 0ms → 0.1ms | 0 → 1 | 0ms → 0.1ms | 0ms → 0.1ms | `V8.GC_MC_CLEAR_JOIN_JOB` |

##### `V8.GC_MC_PROLOGUE`

| Change |    Delta |      % |           Time | Count |           Mean |            Max | Parent            |
| -----: | -------: | -----: | -------------: | ----: | -------------: | -------------: | ----------------- |
| -77.4% | -41.00µs | 100.0% | 0.1ms → 12.0µs |     1 | 0.1ms → 12.0µs | 0.1ms → 12.0µs | `V8.GCFinalizeMC` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS_POINTER_TABLES`

| Change |    Delta |      % |  Time | Count |  Mean |   Max | Parent                              |
| -----: | -------: | -----: | ----: | ----: | ----: | ----: | ----------------------------------- |
|  -6.1% | -15.00µs | 100.0% | 0.2ms |     1 | 0.2ms | 0.2ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS` |

##### `V8.GC_MC_CLEAR_STRING_TABLE`

| Change |   Delta |              % |          Time | Count |  Mean |   Max | Parent                    |
| -----: | ------: | -------------: | ------------: | ----: | ----: | ----: | ------------------------- |
| +87.8% | +0.20ms | 51.5% → 100.0% | 0.2ms → 0.4ms | 4 → 8 | 0.1ms | 0.1ms | `V8.GC_MC_CLEAR_JOIN_JOB` |

##### `V8.GC_MC_SWEEP`

| Change |    Delta |             % |            Time | Count |            Mean |            Max | Parent                                        |
| -----: | -------: | ------------: | --------------: | ----: | --------------: | -------------: | --------------------------------------------- |
|    new | +24.00µs |  0.0% → 25.3% |    0ms → 24.0µs | 0 → 1 |    0ms → 24.0µs |   0ms → 24.0µs | `LiveObjectVisitor::VisitMarkedObjects`       |
| -64.9% | -24.00µs | 34.6% → 13.7% | 37.0µs → 13.0µs |     4 |   9.3µs → 3.3µs | 26.0µs → 4.0µs | `LiveObjectVisitor::VisitMarkedObjectsNoFail` |
| -16.2% | -11.00µs | 63.6% → 60.0% |           0.1ms |     2 | 34.0µs → 28.5µs |          0.1ms | `V8.GCFinalizeMC`                             |
| -50.0% |  -1.00µs |   1.9% → 1.1% |   2.0µs → 1.0µs |     1 |   2.0µs → 1.0µs |  2.0µs → 1.0µs | `V8.GC_MC_COMPLETE_SWEEPING`                  |

##### `V8.GC_MC_MARK_EMBEDDER_PROLOGUE`

| Change |   Delta |      % |            Time | Count |           Mean |             Max | Parent                       |
| -----: | ------: | -----: | --------------: | ----: | -------------: | --------------: | ---------------------------- |
| -40.9% | -9.00µs | 100.0% | 22.0µs → 13.0µs |     2 | 11.0µs → 6.5µs | 16.0µs → 10.0µs | `V8.GC_MC_INCREMENTAL_START` |

##### `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_IDENTIFY`

| Change |   Delta |      % |            Time | Count |          Mean |           Max | Parent                     |
| -----: | ------: | -----: | --------------: | ----: | ------------: | ------------: | -------------------------- |
| -33.3% | -5.00µs | 100.0% | 15.0µs → 10.0µs |     9 | 1.7µs → 1.1µs | 4.0µs → 2.0µs | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_MC_MARK_RETAIN_MAPS`

| Change |   Delta |      % |           Time | Count |           Mean |            Max | Parent          |
| -----: | ------: | -----: | -------------: | ----: | -------------: | -------------: | --------------- |
| -40.0% | -4.00µs | 100.0% | 10.0µs → 6.0µs |     1 | 10.0µs → 6.0µs | 10.0µs → 6.0µs | `V8.GC_MC_MARK` |

##### `V8.GC_MC_CLEAR_SWEEP_CODE_POINTER_TABLE`

| Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent                    |
| -----: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ------------------------- |
|    new | +6.00µs | 0.0% → 100.0% | 0ms → 6.0µs | 0 → 1 | 0ms → 6.0µs | 0ms → 6.0µs | `V8.GC_MC_CLEAR_JOIN_JOB` |

##### `V8.GC_MC_CLEAR_SWEEP_JS_DISPATCH_TABLE`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Parent                    |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ------------------------- |
|  -4.5% | -2.00µs | 100.0% | 44.0µs → 42.0µs |     1 | 44.0µs → 42.0µs | 44.0µs → 42.0µs | `V8.GC_MC_CLEAR_JOIN_JOB` |

##### `V8.GC_MC_EVACUATE_PROLOGUE`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Parent              |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ------------------- |
|  -5.6% | -1.00µs | 100.0% | 18.0µs → 17.0µs |     1 | 18.0µs → 17.0µs | 18.0µs → 17.0µs | `V8.GC_MC_EVACUATE` |

##### `V8.GC_MC_INCREMENTAL_EXTERNAL_EPILOGUE`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent                       |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ---------------------------- |
| removed | -1.00µs | 100.0% → 0.0% | 1.0µs → 0ms |     1 | 1.0µs → 0ms | 1.0µs → 0ms | `V8.GC_MC_INCREMENTAL_START` |

##### `V8.GC_MC_MARK_FINISH_INCREMENTAL`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent          |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | --------------- |
| -33.3% | -1.00µs | 100.0% | 3.0µs → 2.0µs |     1 | 3.0µs → 2.0µs | 3.0µs → 2.0µs | `V8.GC_MC_MARK` |

#### Children

Child spans with the largest change in contribution to each span's total time.

##### `V8.MaglevTask`

| Change |    Delta |             % |              Time |         Count |            Mean |             Max | Child                         |
| -----: | -------: | ------------: | ----------------: | ------------: | --------------: | --------------: | ----------------------------- |
| +23.9% | +96.16ms | 89.1% → 88.0% | 403.0ms → 499.1ms | 1,315 → 1,296 |   0.3ms → 0.4ms | 10.9ms → 18.4ms | `V8.MaglevBackground`         |
| +51.1% | +14.15ms |   6.1% → 7.4% |   27.7ms → 41.9ms | 1,315 → 1,296 | 21.1µs → 32.3µs |  5.2ms → 12.9ms | `V8.MaglevDestructBackground` |

##### `V8.MaglevBackground`

|  Change |    Delta |             % |              Time |         Count |            Mean |            Max | Child                       |
| ------: | -------: | ------------: | ----------------: | ------------: | --------------: | -------------: | --------------------------- |
|  +28.0% | +49.10ms | 43.5% → 45.0% | 175.3ms → 224.4ms | 1,315 → 1,296 |   0.1ms → 0.2ms | 9.7ms → 18.2ms | `V8.Maglev.GraphBuilding`   |
|  +63.5% | +12.29ms |   4.8% → 6.3% |   19.3ms → 31.6ms | 1,315 → 1,296 | 14.7µs → 24.4µs | 4.6ms → 15.8ms | `V8.Maglev.NodeProcessing`  |
| +303.0% | +10.73ms |   0.9% → 2.9% |    3.5ms → 14.3ms |             1 |  3.5ms → 14.3ms | 3.5ms → 14.3ms | `V8.GC_BACKGROUND_UNPARK`   |
| removed | -10.32ms |   2.6% → 0.0% |      10.3ms → 0ms |     1,315 → 0 |     7.9µs → 0ms |    0.4ms → 0ms | `V8.Maglev.PhiUntagging`    |
|  +74.5% |  +6.91ms |   2.3% → 3.2% |    9.3ms → 16.2ms | 1,315 → 1,296 |  7.1µs → 12.5µs |  2.3ms → 4.7ms | `V8.Maglev.DeadCodeMarking` |

##### `V8.Execute`

| Change |    Delta |             % |             Time |         Count |             Mean |              Max | Child                        |
| -----: | -------: | ------------: | ---------------: | ------------: | ---------------: | ---------------: | ---------------------------- |
| +61.1% | +18.51ms |   4.5% → 6.5% |  30.3ms → 48.8ms |             9 |    3.4ms → 5.4ms |   6.8ms → 14.8ms | `MinorGC`                    |
| +40.4% | +16.86ms |   6.2% → 7.8% |  41.8ms → 58.6ms | 1,417 → 1,202 |  29.5µs → 48.8µs |    4.0ms → 6.9ms | `V8.StackGuard`              |
| +15.7% | +15.23ms | 14.4% → 15.0% | 97.0ms → 112.2ms |             1 | 97.0ms → 112.2ms | 97.0ms → 112.2ms | `V8.ScriptCompiler`          |
| +16.1% |  +2.26ms |   2.1% → 2.2% |  14.0ms → 16.3ms | 3,694 → 3,630 |    3.8µs → 4.5µs |    2.7ms → 3.6ms | `V8.BytecodeBudgetInterrupt` |
|  -2.4% |  -2.06ms | 12.8% → 11.3% |  86.7ms → 84.6ms |         2,671 |  32.4µs → 31.7µs |    9.8ms → 7.7ms | `V8.CompileCode`             |

##### `V8.Maglev.GraphBuilding`

|  Change |    Delta |            % |            Time | Count |          Mean |            Max | Child                        |
| ------: | -------: | -----------: | --------------: | ----: | ------------: | -------------: | ---------------------------- |
| +195.5% | +32.93ms | 9.6% → 22.2% | 16.8ms → 49.8ms | 3 → 6 | 5.6ms → 8.3ms | 8.1ms → 17.8ms | `V8.GC_BACKGROUND_SAFEPOINT` |

##### `V8.TurbofanTask`

| Change |    Delta |             % |              Time |     Count |          Mean |             Max | Child                   |
| -----: | -------: | ------------: | ----------------: | --------: | ------------: | --------------: | ----------------------- |
| +16.7% | +38.32ms | 88.8% → 88.3% | 230.1ms → 268.4ms | 123 → 115 | 1.9ms → 2.3ms | 28.2ms → 37.8ms | `V8.OptimizeBackground` |

##### `V8.OptimizeBackground`

| Change |    Delta |           % |            Time | Count |          Mean |           Max | Child                        |
| -----: | -------: | ----------: | --------------: | ----: | ------------: | ------------: | ---------------------------- |
|    new | +20.10ms | 0.0% → 7.5% |    0ms → 20.1ms | 0 → 2 |  0ms → 10.0ms |  0ms → 18.0ms | `V8.GC_BACKGROUND_SAFEPOINT` |
|  +3.9% |  +0.47ms | 5.2% → 4.6% | 11.9ms → 12.4ms | 2 → 3 | 6.0ms → 4.1ms | 6.3ms → 5.7ms | `V8.GC_BACKGROUND_UNPARK`    |

##### `V8.GCScavenger`

|  Change |    Delta |             % |            Time | Count |           Mean |            Max | Child                           |
| ------: | -------: | ------------: | --------------: | ----: | -------------: | -------------: | ------------------------------- |
|  +60.3% | +17.34ms | 97.3% → 95.9% | 28.8ms → 46.1ms |     9 |  3.2ms → 5.1ms | 6.7ms → 14.2ms | `V8.GC_SCAVENGER_SCAVENGE`      |
| +256.2% |  +1.14ms |   1.5% → 3.3% |   0.4ms → 1.6ms |     9 | 49.2µs → 0.2ms |  0.1ms → 0.7ms | `V8.GC_TIME_TO_SAFEPOINT`       |
|  +27.6% |  +8.00µs |          0.1% | 29.0µs → 37.0µs |     9 |  3.2µs → 4.1µs |  5.0µs → 8.0µs | `V8.GC_HEAP_EPILOGUE_SAFEPOINT` |
|  +50.0% |  +2.00µs |         <0.1% |   4.0µs → 6.0µs |     9 |  0.4µs → 0.7µs |  1.0µs → 2.0µs | `V8.GC_HEAP_PROLOGUE_SAFEPOINT` |

##### `MinorGC`

| Change |    Delta |             % |            Time | Count |          Mean |            Max | Child                 |
| -----: | -------: | ------------: | --------------: | ----: | ------------: | -------------: | --------------------- |
| +62.6% | +18.51ms | 97.6% → 98.5% | 29.6ms → 48.1ms |     9 | 3.3ms → 5.3ms | 6.7ms → 14.8ms | `V8.GCScavenger`      |
| +16.7% |  +3.00µs |  0.1% → <0.1% | 18.0µs → 21.0µs |     9 | 2.0µs → 2.3µs |  3.0µs → 4.0µs | `V8.GC_HEAP_PROLOGUE` |
| +25.0% |  +3.00µs |         <0.1% | 12.0µs → 15.0µs |     9 | 1.3µs → 1.7µs |  2.0µs → 3.0µs | `V8.GC_HEAP_EPILOGUE` |

##### `V8.GC_MC_BACKGROUND_MARKING`

| Change |   Delta |    % |            Time |   Count |          Mean |            Max | Child                                  |
| -----: | ------: | ---: | --------------: | ------: | ------------: | -------------: | -------------------------------------- |
| +21.4% | +6.00µs | 0.1% | 28.0µs → 34.0µs | 13 → 18 | 2.2µs → 1.9µs | 11.0µs → 7.0µs | `ConcurrentMarking::RunMajor Finished` |

##### `V8.GC_SCAVENGER_SCAVENGE`

| Change |    Delta |             % |            Time | Count |            Mean |             Max | Child                                                    |
| -----: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------------------------------------------------- |
| +62.8% | +17.29ms | 95.7% → 97.2% | 27.5ms → 44.8ms |     9 |   3.1ms → 5.0ms |  6.5ms → 14.1ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`                |
| -16.4% |  -0.09ms |   1.8% → 0.9% |   0.5ms → 0.4ms |     9 |  0.1ms → 48.0µs |   0.2ms → 0.1ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`                      |
| +35.2% | +32.00µs |          0.3% |           0.1ms |     9 | 10.1µs → 13.7µs | 16.0µs → 21.0µs | `V8.GC_SCAVENGER_SCAVENGE_COLLECT_OLD_TO_NEW_PAGES`      |
| +29.5% | +13.00µs |   0.2% → 0.1% |  44.0µs → 0.1ms |     9 |   4.9µs → 6.3µs | 14.0µs → 19.0µs | `V8.GC_SCAVENGER_SCAVENGE_RESTORE_AND_QUARANTINE_PINNED` |
| +10.6% | +10.00µs |   0.3% → 0.2% |           0.1ms |     9 | 10.4µs → 11.6µs | 23.0µs → 31.0µs | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`                    |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`

|  Change |    Delta |             % |            Time | Count |          Mean |            Max | Child                               |
| ------: | -------: | ------------: | --------------: | ----: | ------------: | -------------: | ----------------------------------- |
|  +73.0% | +17.29ms | 86.1% → 91.4% | 23.7ms → 41.0ms |    10 | 2.4ms → 4.1ms | 6.1ms → 12.7ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL` |
|  +74.1% |  +0.48ms |   2.3% → 2.5% |   0.6ms → 1.1ms |     9 |         0.1ms |  0.2ms → 0.4ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`    |
| +250.0% |  +5.00µs |         <0.1% |   2.0µs → 7.0µs |     9 | 0.2µs → 0.8µs |          1.0µs | `Parallel scavenge started`         |

##### `V8.StackGuard`

| Change |    Delta |             % |            Time |         Count |            Mean |           Max | Child                 |
| -----: | -------: | ------------: | --------------: | ------------: | --------------: | ------------: | --------------------- |
| +38.9% | +15.22ms | 93.6% → 92.7% | 39.1ms → 54.3ms | 1,417 → 1,202 | 27.6µs → 45.2µs | 4.0ms → 6.9ms | `V8.HandleInterrupts` |

##### `V8.CompileScript`

| Change |    Delta |             % |             Time | Count |            Mean |              Max | Child            |
| -----: | -------: | ------------: | ---------------: | ----: | --------------: | ---------------: | ---------------- |
| +16.2% | +15.43ms | 98.6% → 98.7% | 95.5ms → 111.0ms |     2 | 47.8ms → 55.5ms | 95.4ms → 110.6ms | `V8.CompileCode` |

##### `V8.ScriptCompiler`

| Change |    Delta |     % |             Time | Count |            Mean |              Max | Child              |
| -----: | -------: | ----: | ---------------: | ----: | --------------: | ---------------: | ------------------ |
| +15.9% | +15.45ms | 99.8% | 96.9ms → 112.4ms |     2 | 48.5ms → 56.2ms | 96.7ms → 112.0ms | `V8.CompileScript` |

##### `V8.HandleInterrupts`

| Change |    Delta |             % |            Time |         Count |            Mean |           Max | Child                                      |
| -----: | -------: | ------------: | --------------: | ------------: | --------------: | ------------: | ------------------------------------------ |
| +55.4% | +11.58ms | 53.3% → 59.7% | 20.9ms → 32.5ms | 1,173 → 1,006 | 17.8µs → 32.3µs | 2.0ms → 4.6ms | `V8.FinalizeMaglevConcurrentCompilation`   |
| +71.7% |  +2.89ms | 10.3% → 12.7% |   4.0ms → 6.9ms |             1 |   4.0ms → 6.9ms | 4.0ms → 6.9ms | `V8.GCHandleGCRequest`                     |
| +20.8% |  +0.98ms | 12.1% → 10.5% |   4.7ms → 5.7ms |     114 → 108 |  41.5µs → 0.1ms | 0.6ms → 1.0ms | `V8.InstallOptimizedFunctions`             |
| +71.5% |  +0.58ms |   2.1% → 2.5% |   0.8ms → 1.4ms |     172 → 128 |  4.7µs → 10.8µs | 0.1ms → 0.7ms | `V8.FinalizeBaselineConcurrentCompilation` |
| -57.1% |  -0.39ms |   1.7% → 0.5% |   0.7ms → 0.3ms |             1 |   0.7ms → 0.3ms | 0.7ms → 0.3ms | `V8.GC_MC_INCREMENTAL_START`               |

##### `V8.CompileCode`

| Change |   Delta |             % |            Time | Count |            Mean |             Max | Child                            |
| -----: | ------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------------------------- |
| -50.2% | -8.09ms |   8.8% → 4.1% |  16.1ms → 8.0ms | 2,672 |   6.0µs → 3.0µs |   9.7ms → 2.9ms | `V8.CompileIgnitionFinalization` |
| +92.0% | +7.71ms |   4.6% → 8.2% |  8.4ms → 16.1ms |     2 |   4.2ms → 8.0ms |  8.3ms → 15.9ms | `V8.Compile`                     |
|  +8.8% | +7.69ms | 47.8% → 48.5% | 87.1ms → 94.8ms |     2 | 43.6ms → 47.4ms | 87.1ms → 94.7ms | `V8.ParseProgram`                |
| +24.0% | +7.69ms | 17.6% → 20.3% | 32.0ms → 39.7ms | 2,671 | 12.0µs → 14.9µs |   1.4ms → 7.5ms | `V8.ParseFunction`               |
| -19.6% | -4.03ms |  11.3% → 8.4% | 20.5ms → 16.5ms | 2,672 |   7.7µs → 6.2µs |   2.7ms → 0.3ms | `V8.CompileIgnition`             |

##### `V8.Maglev.NodeProcessing`

|  Change |    Delta |             % |           Time | Count |           Mean |            Max | Child                     |
| ------: | -------: | ------------: | -------------: | ----: | -------------: | -------------: | ------------------------- |
| +246.6% | +11.22ms | 23.5% → 49.9% | 4.6ms → 15.8ms |     1 | 4.6ms → 15.8ms | 4.6ms → 15.8ms | `V8.GC_BACKGROUND_UNPARK` |

##### `V8.FinalizeMaglevConcurrentCompilation`

| Change |   Delta |             % |            Time |         Count |            Mean |           Max | Child                         |
| -----: | ------: | ------------: | --------------: | ------------: | --------------: | ------------: | ----------------------------- |
| +21.3% | +3.87ms | 86.9% → 67.8% | 18.2ms → 22.0ms | 1,315 → 1,296 | 13.8µs → 17.0µs | 2.0ms → 2.9ms | `V8.MaglevConcurrentFinalize` |

##### `V8.Compile`

|  Change |   Delta |             % |          Time |     Count |            Mean |           Max | Child                            |
| ------: | ------: | ------------: | ------------: | --------: | --------------: | ------------: | -------------------------------- |
| +101.4% | +4.10ms | 48.2% → 50.6% | 4.0ms → 8.1ms |       197 | 20.5µs → 41.3µs | 3.0ms → 7.0ms | `V8.CompileIgnition`             |
| +113.2% | +3.45ms | 36.4% → 40.4% | 3.1ms → 6.5ms | 193 → 191 | 15.8µs → 34.1µs | 2.7ms → 6.2ms | `V8.CompileIgnitionFinalization` |

##### `V8.Maglev.CodeAssembly`

| Change |   Delta |           % |           Time |         Count |          Mean |           Max | Child                        |
| -----: | ------: | ----------: | -------------: | ------------: | ------------: | ------------: | ---------------------------- |
| -22.3% | -2.26ms | 7.7% → 5.8% | 10.1ms → 7.9ms | 1,315 → 1,296 | 7.7µs → 6.1µs | 2.4ms → 3.9ms | `FlushInstructionCache`      |
| -22.4% | -1.80ms | 6.1% → 4.6% |  8.1ms → 6.3ms |         2 → 1 | 4.0ms → 6.3ms | 5.3ms → 6.3ms | `V8.GC_BACKGROUND_UNPARK`    |
|  -5.1% | -0.42ms | 6.3% → 5.8% |  8.3ms → 7.8ms |         4 → 2 | 2.1ms → 3.9ms | 2.6ms → 5.8ms | `V8.GC_BACKGROUND_SAFEPOINT` |

##### `V8.MaglevConcurrentFinalize`

| Change |   Delta |             % |          Time |         Count |          Mean |           Max | Child                              |
| -----: | ------: | ------------: | ------------: | ------------: | ------------: | ------------: | ---------------------------------- |
| +75.2% | +2.76ms | 20.2% → 29.2% | 3.7ms → 6.4ms | 1,212 → 1,198 | 3.0µs → 5.4µs | 2.0ms → 2.9ms | `V8.Maglev.CodeGeneration`         |
|  +3.1% | +0.15ms | 26.3% → 22.4% | 4.8ms → 4.9ms | 1,311 → 1,294 | 3.6µs → 3.8µs |         0.1ms | `V8.Maglev.CommittingDependencies` |

##### `V8.OptimizeCode`

| Change |   Delta |             % |          Time |     Count |           Mean |            Max | Child                          |
| -----: | ------: | ------------: | ------------: | --------: | -------------: | -------------: | ------------------------------ |
| +23.4% | +0.27ms | 53.6% → 38.0% | 1.2ms → 1.4ms | 124 → 116 | 9.3µs → 12.2µs | 48.0µs → 0.3ms | `V8.OptimizeConcurrentPrepare` |

##### `V8.InstallOptimizedFunctions`

| Change |   Delta |             % |          Time |     Count |            Mean |           Max | Child                           |
| -----: | ------: | ------------: | ------------: | --------: | --------------: | ------------: | ------------------------------- |
|  -6.9% | -0.20ms | 62.5% → 48.1% | 3.0ms → 2.8ms | 121 → 114 | 24.4µs → 24.1µs | 0.6ms → 0.3ms | `V8.OptimizeConcurrentFinalize` |

##### `V8.BytecodeBudgetInterrupt`

| Change |   Delta |           % |          Time |         Count |  Mean |            Max | Child                              |
| -----: | ------: | ----------: | ------------: | ------------: | ----: | -------------: | ---------------------------------- |
| -15.7% | -0.16ms | 7.4% → 5.3% | 1.0ms → 0.9ms | 1,403 → 1,336 | 0.7µs | 0.1ms → 27.0µs | `V8.MarkCandidatesForOptimization` |

##### `V8.GC_MC_BACKGROUND_SWEEPING`

| Change |   Delta |           % |            Time |   Count |          Mean |            Max | Child                                      |
| -----: | ------: | ----------: | --------------: | ------: | ------------: | -------------: | ------------------------------------------ |
| +27.3% | +6.00µs | 0.8% → 0.5% | 22.0µs → 28.0µs | 14 → 15 | 1.6µs → 1.9µs | 8.0µs → 14.0µs | `Sweeper::ConcurrentMajorSweeper Finished` |

##### `V8.GCHandleGCRequest`

| Change |   Delta |             % |          Time | Count |          Mean |           Max | Child                          |
| -----: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | ------------------------------ |
| +72.0% | +2.89ms | 99.8% → 99.9% | 4.0ms → 6.9ms |     1 | 4.0ms → 6.9ms | 4.0ms → 6.9ms | `MajorGC`                      |
| -50.0% | -1.00µs |         <0.1% | 2.0µs → 1.0µs |     1 | 2.0µs → 1.0µs | 2.0µs → 1.0µs | `V8.GC_HEAP_EXTERNAL_EPILOGUE` |

##### `MarkCompactCollector::EvacuatePagesInParallel`

| Change |   Delta |             % |          Time | Count |          Mean |           Max | Child                             |
| -----: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | --------------------------------- |
| +58.3% | +0.95ms | 98.1% → 98.8% | 1.6ms → 2.6ms |     1 | 1.6ms → 2.6ms | 1.6ms → 2.6ms | `V8.GC_MC_EVACUATE_COPY_PARALLEL` |

##### `LiveObjectVisitor::VisitMarkedObjects`

| Change |    Delta |            % |         Time | Count |         Mean |          Max | Child            |
| -----: | -------: | -----------: | -----------: | ----: | -----------: | -----------: | ---------------- |
|    new | +24.00µs | 0.0% → 41.4% | 0ms → 24.0µs | 0 → 1 | 0ms → 24.0µs | 0ms → 24.0µs | `V8.GC_MC_SWEEP` |

##### `V8.ParseProgram`

| Change |   Delta |             % |            Time | Count |            Mean |             Max | Child         |
| -----: | ------: | ------------: | --------------: | ----: | --------------: | --------------: | ------------- |
|  +7.6% | +5.03ms | 76.3% → 75.4% | 66.5ms → 71.5ms | 6,208 | 10.7µs → 11.5µs | 20.7ms → 18.0ms | `V8.PreParse` |

##### `V8.GCFinalizeMC`

|  Change |    Delta |             % |           Time | Count |            Mean |            Max | Child               |
| ------: | -------: | ------------: | -------------: | ----: | --------------: | -------------: | ------------------- |
| +364.2% |  +1.74ms | 12.3% → 32.5% |  0.5ms → 2.2ms |     1 |   0.5ms → 2.2ms |  0.5ms → 2.2ms | `V8.GC_MC_MARK`     |
|  +34.8% |  +0.94ms | 69.1% → 53.0% |  2.7ms → 3.6ms |     2 |   1.3ms → 1.8ms |  2.7ms → 3.6ms | `V8.GC_MC_EVACUATE` |
|  +66.2% |  +0.32ms | 12.4% → 11.7% |  0.5ms → 0.8ms |     1 |   0.5ms → 0.8ms |  0.5ms → 0.8ms | `V8.GC_MC_CLEAR`    |
|  -77.4% | -41.00µs |   1.4% → 0.2% | 0.1ms → 12.0µs |     1 |  0.1ms → 12.0µs | 0.1ms → 12.0µs | `V8.GC_MC_PROLOGUE` |
|  -16.2% | -11.00µs |   1.7% → 0.8% |          0.1ms |     2 | 34.0µs → 28.5µs |          0.1ms | `V8.GC_MC_SWEEP`    |

##### `MajorGC`

| Change |   Delta |             % |          Time | Count |          Mean |           Max | Child                 |
| -----: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | --------------------- |
| +75.6% | +2.94ms | 96.9% → 98.9% | 3.9ms → 6.8ms |     1 | 3.9ms → 6.8ms | 3.9ms → 6.8ms | `V8.GCFinalizeMC`     |
|    new | +1.00µs |  0.0% → <0.1% |   0ms → 1.0µs |     1 |   0ms → 1.0µs |   0ms → 1.0µs | `V8.GC_HEAP_PROLOGUE` |
| -50.0% | -1.00µs |         <0.1% | 2.0µs → 1.0µs |     1 | 2.0µs → 1.0µs | 2.0µs → 1.0µs | `V8.GC_HEAP_EPILOGUE` |

##### `V8.GC_MC_MARK`

|  Change |   Delta |             % |           Time | Count |            Mean |            Max | Child                                 |
| ------: | ------: | ------------: | -------------: | ----: | --------------: | -------------: | ------------------------------------- |
| +510.1% | +1.71ms | 70.3% → 92.4% |  0.3ms → 2.1ms |     1 |   0.3ms → 2.1ms |  0.3ms → 2.1ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL` |
|  -40.0% | -4.00µs |   2.1% → 0.3% | 10.0µs → 6.0µs |     1 |  10.0µs → 6.0µs | 10.0µs → 6.0µs | `V8.GC_MC_MARK_RETAIN_MAPS`           |
|  +66.7% | +2.00µs |   0.6% → 0.2% |  3.0µs → 5.0µs |     1 |   3.0µs → 5.0µs |  3.0µs → 5.0µs | `V8.GC_MC_MARK_FULL_CLOSURE_SERIAL`   |
|   +1.3% | +1.00µs |  16.3% → 3.6% |          0.1ms |     2 | 39.0µs → 39.5µs |          0.1ms | `V8.GC_MC_MARK_ROOTS`                 |
|  -33.3% | -1.00µs |   0.6% → 0.1% |  3.0µs → 2.0µs |     1 |   3.0µs → 2.0µs |  3.0µs → 2.0µs | `V8.GC_MC_MARK_FINISH_INCREMENTAL`    |

##### `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`

| Change |   Delta |            % |           Time | Count |           Mean |            Max | Child                                          |
| -----: | ------: | -----------: | -------------: | ----: | -------------: | -------------: | ---------------------------------------------- |
| -91.8% | -0.29ms | 94.9% → 1.3% | 0.3ms → 26.0µs |     2 | 0.2ms → 13.0µs | 0.3ms → 24.0µs | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING` |

##### `V8.GC_MC_EVACUATE_COPY`

| Change |    Delta |             % |          Time | Count |          Mean |           Max | Child                                           |
| -----: | -------: | ------------: | ------------: | ----: | ------------: | ------------: | ----------------------------------------------- |
| +57.3% |  +0.95ms | 99.7% → 98.9% | 1.7ms → 2.6ms |     1 | 1.7ms → 2.6ms | 1.7ms → 2.6ms | `MarkCompactCollector::EvacuatePagesInParallel` |
|    new | +17.00µs |   0.0% → 0.6% |  0ms → 17.0µs | 0 → 2 |   0ms → 8.5µs |  0ms → 12.0µs | `LiveObjectVisitor::VisitMarkedObjectsNoFail`   |

##### `V8.GC_MC_EVACUATE_COPY_PARALLEL`

| Change |   Delta |             % |          Time |   Count |  Mean |           Max | Child                     |
| -----: | ------: | ------------: | ------------: | ------: | ----: | ------------: | ------------------------- |
| +58.7% | +0.95ms | 99.3% → 99.6% | 1.6ms → 2.6ms | 24 → 32 | 0.1ms | 0.4ms → 0.2ms | `Evacuator::EvacuatePage` |

##### `V8.GC_MC_EVACUATE`

|  Change |    Delta |             % |            Time | Count |            Mean |             Max | Child                               |
| ------: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | ----------------------------------- |
|  +58.5% |  +0.98ms | 61.9% → 72.9% |   1.7ms → 2.6ms |     1 |   1.7ms → 2.6ms |   1.7ms → 2.6ms | `V8.GC_MC_EVACUATE_COPY`            |
|   -8.8% |  -0.09ms | 36.7% → 24.8% |   1.0ms → 0.9ms |     1 |   1.0ms → 0.9ms |   1.0ms → 0.9ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS` |
| +427.3% | +47.00µs |   0.4% → 1.6% |  11.0µs → 0.1ms |     1 |  11.0µs → 0.1ms |  11.0µs → 0.1ms | `V8.GC_MC_EVACUATE_EPILOGUE`        |
| +200.0% |  +2.00µs |  <0.1% → 0.1% |   1.0µs → 3.0µs |     1 |   1.0µs → 3.0µs |   1.0µs → 3.0µs | `V8.GC_MC_EVACUATE_REBALANCE`       |
|   -5.6% |  -1.00µs |   0.7% → 0.5% | 18.0µs → 17.0µs |     1 | 18.0µs → 17.0µs | 18.0µs → 17.0µs | `V8.GC_MC_EVACUATE_PROLOGUE`        |

##### `V8.GCIncrementalMarking`

|  Change |   Delta |             % |          Time |  Count |            Mean |            Max | Child                  |
| ------: | ------: | ------------: | ------------: | -----: | --------------: | -------------: | ---------------------- |
| +796.2% | +0.83ms | 89.7% → 92.6% | 0.1ms → 0.9ms | 5 → 25 | 20.8µs → 37.3µs | 48.0µs → 0.1ms | `V8.GC_MC_INCREMENTAL` |

##### `V8.GC_MC_INCREMENTAL`

|  Change |    Delta |            % |           Time |  Count |          Mean |            Max | Child                                   |
| ------: | -------: | -----------: | -------------: | -----: | ------------: | -------------: | --------------------------------------- |
| +231.8% |  +0.05ms | 21.2% → 7.8% | 22.0µs → 0.1ms | 5 → 25 | 4.4µs → 2.9µs |  8.0µs → 7.0µs | `V8.GC_MC_INCREMENTAL_EMBEDDER_TRACING` |
| +750.0% | +30.00µs |  3.8% → 3.6% | 4.0µs → 34.0µs | 4 → 24 | 1.0µs → 1.4µs | 1.0µs → 21.0µs | `Major concurrent marking rescheduled`  |

##### `V8.GC_MC_CLEAR_JOIN_JOB`

| Change |    Delta |             % |          Time | Count |         Mean |          Max | Child                                        |
| -----: | -------: | ------------: | ------------: | ----: | -----------: | -----------: | -------------------------------------------- |
| +87.8% |  +0.20ms | 50.8% → 54.1% | 0.2ms → 0.4ms | 4 → 8 |        0.1ms |        0.1ms | `V8.GC_MC_CLEAR_STRING_TABLE`                |
|    new |  +0.13ms |  0.0% → 16.2% |   0ms → 0.1ms | 0 → 1 |  0ms → 0.1ms |  0ms → 0.1ms | `V8.GC_MC_CLEAR_WEAK_REFERENCES_TRIVIAL`     |
|    new | +25.00µs |   0.0% → 3.2% |  0ms → 25.0µs | 0 → 1 | 0ms → 25.0µs | 0ms → 25.0µs | `V8.GC_MC_CLEAR_SWEEP_TRUSTED_POINTER_TABLE` |
|    new | +17.00µs |   0.0% → 2.2% |  0ms → 17.0µs | 0 → 1 | 0ms → 17.0µs | 0ms → 17.0µs | `V8.GC_MC_CLEAR_WEAK_LISTS`                  |
|    new |  +9.00µs |   0.0% → 1.2% |   0ms → 9.0µs | 0 → 1 |  0ms → 9.0µs |  0ms → 9.0µs | `V8.GC_MC_CLEAR_WEAK_REFERENCES_NON_TRIVIAL` |

##### `V8.GC_MC_CLEAR`

|  Change |   Delta |             % |          Time | Count |          Mean |           Max | Child                                    |
| ------: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | ---------------------------------------- |
|  +76.4% | +0.33ms | 90.7% → 96.3% | 0.4ms → 0.8ms |     1 | 0.4ms → 0.8ms | 0.4ms → 0.8ms | `V8.GC_MC_CLEAR_JOIN_JOB`                |
|  -25.0% | -2.00µs |   1.7% → 0.7% | 8.0µs → 6.0µs |     8 | 1.0µs → 0.8µs |         1.0µs | `ClearStringTableJob started`            |
| removed | -1.00µs |   0.2% → 0.0% |   1.0µs → 0ms | 1 → 0 |   1.0µs → 0ms |   1.0µs → 0ms | `V8.GC_MC_CLEAR_STRING_FORWARDING_TABLE` |
| removed | -1.00µs |   0.2% → 0.0% |   1.0µs → 0ms |     1 |   1.0µs → 0ms |   1.0µs → 0ms | `ClearTrivialWeakRefJob started`         |
| removed | -1.00µs |   0.2% → 0.0% |   1.0µs → 0ms |     1 |   1.0µs → 0ms |   1.0µs → 0ms | `ClearTrustedWeakRefJob started`         |

##### `V8.GC_MC_BACKGROUND_EVACUATE_COPY`

|  Change |   Delta |            % |        Time |  Count |        Mean |         Max | Child                     |
| ------: | ------: | -----------: | ----------: | -----: | ----------: | ----------: | ------------------------- |
| removed | -3.38ms | 99.7% → 0.0% | 3.4ms → 0ms | 14 → 0 | 0.2ms → 0ms | 0.9ms → 0ms | `Evacuator::EvacuatePage` |

##### `LiveObjectVisitor::VisitMarkedObjectsNoFail`

|  Change |    Delta |           % |            Time | Count |          Mean |            Max | Child                          |
| ------: | -------: | ----------: | --------------: | ----: | ------------: | -------------: | ------------------------------ |
| removed | -29.00µs | 0.6% → 0.0% |    29.0µs → 0ms | 7 → 0 |   4.1µs → 0ms |    5.0µs → 0ms | `V8.GC_MC_BACKGROUND_SWEEPING` |
|  -64.9% | -24.00µs | 0.8% → 0.5% | 37.0µs → 13.0µs |     4 | 9.3µs → 3.3µs | 26.0µs → 4.0µs | `V8.GC_MC_SWEEP`               |

##### `Evacuator::EvacuatePage`

| Change |   Delta |             % |          Time |   Count |  Mean |           Max | Child                            |
| -----: | ------: | ------------: | ------------: | ------: | ----: | ------------: | -------------------------------- |
| -48.6% | -2.41ms | 99.0% → 98.9% | 5.0ms → 2.5ms | 38 → 32 | 0.1ms | 0.9ms → 0.2ms | `FullEvacuator::RawEvacuatePage` |

##### `FullEvacuator::RawEvacuatePage`

|   Change |   Delta |             % |          Time |   Count |           Mean |            Max | Child                                         |
| -------: | ------: | ------------: | ------------: | ------: | -------------: | -------------: | --------------------------------------------- |
|   -50.3% | -2.46ms | 98.9% → 95.8% | 4.9ms → 2.4ms | 35 → 27 |          0.1ms |  0.9ms → 0.2ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail` |
| +1350.0% | +0.05ms |   0.1% → 2.3% | 4.0µs → 0.1ms |   2 → 4 | 2.0µs → 14.5µs | 3.0µs → 35.0µs | `LiveObjectVisitor::VisitMarkedObjects`       |

##### `V8.GC_MC_INCREMENTAL_START`

|  Change |   Delta |             % |            Time | Count |           Mean |             Max | Child                                    |
| ------: | ------: | ------------: | --------------: | ----: | -------------: | --------------: | ---------------------------------------- |
|  -48.7% | -0.07ms | 22.2% → 26.6% |   0.2ms → 0.1ms |     1 |  0.2ms → 0.1ms |   0.2ms → 0.1ms | `V8.GC_MC_MARK_ROOTS`                    |
|  -40.9% | -9.00µs |   3.3% → 4.5% | 22.0µs → 13.0µs |     2 | 11.0µs → 6.5µs | 16.0µs → 10.0µs | `V8.GC_MC_MARK_EMBEDDER_PROLOGUE`        |
| removed | -1.00µs |   0.1% → 0.0% |     1.0µs → 0ms |     1 |    1.0µs → 0ms |     1.0µs → 0ms | `V8.GC_MC_INCREMENTAL_EXTERNAL_EPILOGUE` |

##### `V8.OptimizeConcurrentFinalize`

| Change |    Delta |           % |  Time |     Count |          Mean |            Max | Child                   |
| -----: | -------: | ----------: | ----: | --------: | ------------: | -------------: | ----------------------- |
| -17.3% | -37.00µs | 7.2% → 6.4% | 0.2ms | 121 → 114 | 1.8µs → 1.6µs | 28.0µs → 9.0µs | `FlushInstructionCache` |

##### `V8.GC_MC_BACKGROUND_EVACUATE_UPDATE_POINTERS`

|  Change |   Delta |            % |        Time | Count |         Mean |          Max | Child                                |
| ------: | ------: | -----------: | ----------: | ----: | -----------: | -----------: | ------------------------------------ |
| removed | -0.09ms | 93.8% → 0.0% | 0.1ms → 0ms | 6 → 0 | 15.0µs → 0ms | 44.0µs → 0ms | `RememberedSetUpdatingItem::Process` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS_SLOTS_MAIN`

| Change |   Delta |             % |          Time | Count |          Mean |           Max | Child                                        |
| -----: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | -------------------------------------------- |
| -19.1% | -0.09ms | 94.7% → 93.9% | 0.5ms → 0.4ms |     1 | 0.5ms → 0.4ms | 0.5ms → 0.4ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_PARALLEL` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS_PARALLEL`

| Change |   Delta |             % |          Time |   Count |           Mean |            Max | Child                                |
| -----: | ------: | ------------: | ------------: | ------: | -------------: | -------------: | ------------------------------------ |
| -20.2% | -0.09ms | 98.0% → 96.8% | 0.5ms → 0.4ms | 31 → 40 | 14.5µs → 9.0µs | 0.1ms → 48.0µs | `RememberedSetUpdatingItem::Process` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS`

|  Change |    Delta |             % |          Time | Count |          Mean |           Max | Child                                              |
| ------: | -------: | ------------: | ------------: | ----: | ------------: | ------------: | -------------------------------------------------- |
|  -18.5% |  -0.09ms | 49.3% → 44.0% | 0.5ms → 0.4ms |     1 | 0.5ms → 0.4ms | 0.5ms → 0.4ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_SLOTS_MAIN`     |
|   -6.1% | -15.00µs | 25.1% → 25.8% |         0.2ms |     1 |         0.2ms |         0.2ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_POINTER_TABLES` |
|   +5.7% | +14.00µs | 24.8% → 28.8% | 0.2ms → 0.3ms |     1 | 0.2ms → 0.3ms | 0.2ms → 0.3ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_TO_NEW_ROOTS`   |
| removed |  -1.00µs |   0.1% → 0.0% |   1.0µs → 0ms |     1 |   1.0µs → 0ms |   1.0µs → 0ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_CLIENT_HEAPS`   |
|  -50.0% |  -1.00µs |   0.2% → 0.1% | 2.0µs → 1.0µs |     1 | 2.0µs → 1.0µs | 2.0µs → 1.0µs | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_WEAK`           |

##### `V8.BytecodeBudgetInterruptWithStackCheck`

| Change |    Delta |             % |            Time |     Count |           Mean |            Max | Child                              |
| -----: | -------: | ------------: | --------------: | --------: | -------------: | -------------: | ---------------------------------- |
| -34.9% | -45.00µs | 16.1% → 11.6% |           0.1ms | 167 → 166 |  0.8µs → 0.5µs | 17.0µs → 1.0µs | `V8.MarkCandidatesForOptimization` |
| -10.5% |  -2.00µs |   2.4% → 2.3% | 19.0µs → 17.0µs |     2 → 1 | 9.5µs → 17.0µs |         17.0µs | `V8.HandleInterrupts`              |

##### `V8.GC_MC_MARK_ROOTS`

| Change |   Delta |           % |        Time | Count |        Mean |         Max | Child                               |
| -----: | ------: | ----------: | ----------: | ----: | ----------: | ----------: | ----------------------------------- |
|    new | +1.00µs | 0.0% → 0.6% | 0ms → 1.0µs |     1 | 0ms → 1.0µs | 0ms → 1.0µs | `V8.GC_CONSERVATIVE_STACK_SCANNING` |

### Self CPU time

#### Regressions

Thread spans with the largest increase in time on a CPU, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |    Delta |             % |          CPU time |         Count |              Mean |               Max | Span                                           |
| ------: | -------: | ------------: | ----------------: | ------------: | ----------------: | ----------------: | ---------------------------------------------- |
|   +5.3% | +20.23ms | 56.8% → 53.5% | 384.2ms → 404.4ms |             2 | 192.1ms → 202.2ms | 371.9ms → 391.8ms | `V8.Execute`                                   |
|  +12.3% | +16.00ms | 19.2% → 19.3% | 130.0ms → 146.0ms | 1,315 → 1,296 |             0.1ms |     2.1ms → 3.7ms | `V8.Maglev.GraphBuilding`                      |
|  +16.3% | +14.54ms | 13.2% → 13.7% |  89.2ms → 103.8ms | 1,315 → 1,296 |             0.1ms |     0.9ms → 2.9ms | `V8.Maglev.CodeAssembly`                       |
|  +64.1% | +11.50ms |   2.6% → 3.9% |   17.9ms → 29.4ms |            10 |     1.8ms → 2.9ms |     4.5ms → 7.7ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`            |
|  +27.2% |  +8.43ms |   4.6% → 5.2% |   31.1ms → 39.5ms |         2,671 |   11.6µs → 14.8µs |     1.4ms → 7.5ms | `V8.ParseFunction`                             |
| +121.4% |  +6.80ms |   0.8% → 1.6% |    5.6ms → 12.4ms | 1,315 → 1,296 |     4.3µs → 9.6µs |     0.4ms → 4.7ms | `V8.Maglev.DeadCodeMarking`                    |
|   +3.0% |  +6.24ms | 30.4% → 28.0% | 205.9ms → 212.2ms |     123 → 115 |     1.7ms → 1.8ms |   22.0ms → 17.3ms | `V8.OptimizeBackground`                        |
|   +7.6% |  +5.02ms |   9.8% → 9.4% |   66.4ms → 71.5ms |         6,208 |   10.7µs → 11.5µs |   20.7ms → 18.0ms | `V8.PreParse`                                  |
|  +11.7% |  +4.14ms |          5.2% |   35.3ms → 39.5ms |       41 → 33 |     0.9ms → 1.2ms |     2.6ms → 7.6ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
|  +17.5% |  +3.66ms |   3.1% → 3.2% |   20.9ms → 24.6ms |         2,869 |     7.3µs → 8.6µs |     3.0ms → 7.0ms | `V8.CompileIgnition`                           |
|  +12.5% |  +2.56ms |          3.0% |   20.5ms → 23.1ms |             2 |   10.2ms → 11.5ms |   20.4ms → 22.9ms | `V8.ParseProgram`                              |
|  +13.1% |  +1.88ms |          2.1% |   14.3ms → 16.2ms | 1,315 → 1,296 |   10.9µs → 12.5µs |     1.6ms → 1.5ms | `V8.MaglevDestructBackground`                  |
| +196.7% |  +1.62ms |   0.1% → 0.3% |     0.8ms → 2.4ms |      100 → 88 |    8.2µs → 27.8µs |    46.0µs → 1.4ms | `V8.TurbofanTask`                              |
|  +10.5% |  +1.50ms |          2.1% |   14.3ms → 15.8ms | 1,315 → 1,296 |   10.8µs → 12.2µs |     0.3ms → 0.5ms | `V8.Maglev.NodeProcessing`                     |
|  +19.1% |  +1.34ms |   1.0% → 1.1% |     7.0ms → 8.3ms |     676 → 406 |   10.3µs → 20.5µs |     0.3ms → 1.2ms | `V8.MaglevTask`                                |
|  +66.7% |  +1.19ms |   0.3% → 0.4% |     1.8ms → 3.0ms |     114 → 108 |   15.6µs → 27.4µs |     0.5ms → 1.0ms | `V8.InstallOptimizedFunctions`                 |
|   +3.9% |  +0.99ms |   3.7% → 3.5% |   25.2ms → 26.2ms | 1,315 → 1,296 |   19.2µs → 20.2µs |     0.8ms → 0.5ms | `V8.Maglev.RegisterAllocation`                 |
| +937.5% |  +0.75ms |  <0.1% → 0.1% |     0.1ms → 0.8ms |        5 → 25 |   16.0µs → 33.2µs |    44.0µs → 0.1ms | `V8.GC_MC_INCREMENTAL`                         |
|   +3.8% |  +0.58ms |   2.3% → 2.1% |   15.5ms → 16.1ms |         2,673 |     5.8µs → 6.0µs |             0.1ms | `V8.CompileCode`                               |
|  +68.8% |  +0.56ms |   0.1% → 0.2% |     0.8ms → 1.4ms |     172 → 128 |    4.8µs → 10.8µs |     0.1ms → 0.7ms | `V8.FinalizeBaselineConcurrentCompilation`     |

##### Compilation

|  Change |    Delta |             % |          CPU time |         Count |            Mean |             Max | Span                                       |
| ------: | -------: | ------------: | ----------------: | ------------: | --------------: | --------------: | ------------------------------------------ |
|  +12.3% | +16.00ms | 19.2% → 19.3% | 130.0ms → 146.0ms | 1,315 → 1,296 |           0.1ms |   2.1ms → 3.7ms | `V8.Maglev.GraphBuilding`                  |
|  +16.3% | +14.54ms | 13.2% → 13.7% |  89.2ms → 103.8ms | 1,315 → 1,296 |           0.1ms |   0.9ms → 2.9ms | `V8.Maglev.CodeAssembly`                   |
| +121.4% |  +6.80ms |   0.8% → 1.6% |    5.6ms → 12.4ms | 1,315 → 1,296 |   4.3µs → 9.6µs |   0.4ms → 4.7ms | `V8.Maglev.DeadCodeMarking`                |
|   +3.0% |  +6.24ms | 30.4% → 28.0% | 205.9ms → 212.2ms |     123 → 115 |   1.7ms → 1.8ms | 22.0ms → 17.3ms | `V8.OptimizeBackground`                    |
|  +17.5% |  +3.66ms |   3.1% → 3.2% |   20.9ms → 24.6ms |         2,869 |   7.3µs → 8.6µs |   3.0ms → 7.0ms | `V8.CompileIgnition`                       |
|  +13.1% |  +1.88ms |          2.1% |   14.3ms → 16.2ms | 1,315 → 1,296 | 10.9µs → 12.5µs |   1.6ms → 1.5ms | `V8.MaglevDestructBackground`              |
| +196.7% |  +1.62ms |   0.1% → 0.3% |     0.8ms → 2.4ms |      100 → 88 |  8.2µs → 27.8µs |  46.0µs → 1.4ms | `V8.TurbofanTask`                          |
|  +10.5% |  +1.50ms |          2.1% |   14.3ms → 15.8ms | 1,315 → 1,296 | 10.8µs → 12.2µs |   0.3ms → 0.5ms | `V8.Maglev.NodeProcessing`                 |
|  +19.1% |  +1.34ms |   1.0% → 1.1% |     7.0ms → 8.3ms |     676 → 406 | 10.3µs → 20.5µs |   0.3ms → 1.2ms | `V8.MaglevTask`                            |
|  +66.7% |  +1.19ms |   0.3% → 0.4% |     1.8ms → 3.0ms |     114 → 108 | 15.6µs → 27.4µs |   0.5ms → 1.0ms | `V8.InstallOptimizedFunctions`             |
|   +3.9% |  +0.99ms |   3.7% → 3.5% |   25.2ms → 26.2ms | 1,315 → 1,296 | 19.2µs → 20.2µs |   0.8ms → 0.5ms | `V8.Maglev.RegisterAllocation`             |
|   +3.8% |  +0.58ms |   2.3% → 2.1% |   15.5ms → 16.1ms |         2,673 |   5.8µs → 6.0µs |           0.1ms | `V8.CompileCode`                           |
|  +68.8% |  +0.56ms |   0.1% → 0.2% |     0.8ms → 1.4ms |     172 → 128 |  4.8µs → 10.8µs |   0.1ms → 0.7ms | `V8.FinalizeBaselineConcurrentCompilation` |
|   +3.0% |  +0.19ms |          0.9% |     6.4ms → 6.6ms | 3,806 → 3,780 |           1.7µs |           0.1ms | `FlushInstructionCache`                    |
|   +2.8% |  +0.13ms |   0.7% → 0.6% |     4.7ms → 4.8ms | 1,315 → 1,296 |   3.6µs → 3.7µs |           0.1ms | `V8.Maglev.CommittingDependencies`         |
|   +8.5% |  +0.11ms |          0.2% |     1.3ms → 1.4ms |             2 |           0.7ms |   1.3ms → 1.4ms | `V8.Compile`                               |
|  +11.1% |  +0.11ms |          0.1% |     1.0ms → 1.1ms |     124 → 116 |   8.0µs → 9.5µs |           0.1ms | `V8.OptimizeCode`                          |
|   +2.8% | +36.00µs |          0.2% |             1.3ms | 1,315 → 1,296 |           1.0µs |           0.1ms | `V8.Maglev.CodeGeneration`                 |
|   +3.0% | +35.00µs |          0.2% |             1.2ms |     124 → 116 |  9.3µs → 10.2µs |  48.0µs → 0.3ms | `V8.OptimizeConcurrentPrepare`             |
|   +0.7% | +16.00µs |   0.4% → 0.3% |             2.4ms | 1,173 → 1,006 |   2.0µs → 2.4µs |   0.1ms → 0.3ms | `V8.FinalizeMaglevConcurrentCompilation`   |

##### Script

| Change |    Delta |             % |          CPU time | Count |              Mean |               Max | Span         |
| -----: | -------: | ------------: | ----------------: | ----: | ----------------: | ----------------: | ------------ |
|  +5.3% | +20.23ms | 56.8% → 53.5% | 384.2ms → 404.4ms |     2 | 192.1ms → 202.2ms | 371.9ms → 391.8ms | `V8.Execute` |

##### Garbage collection

|  Change |    Delta |            % |        CPU time |   Count |            Mean |             Max | Span                                           |
| ------: | -------: | -----------: | --------------: | ------: | --------------: | --------------: | ---------------------------------------------- |
|  +11.7% |  +4.14ms |         5.2% | 35.3ms → 39.5ms | 41 → 33 |   0.9ms → 1.2ms |   2.6ms → 7.6ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
|   +8.6% |  +0.23ms |         0.4% |   2.7ms → 2.9ms |  10 → 3 |   0.3ms → 1.0ms |   1.5ms → 2.7ms | `V8.GC_MC_BACKGROUND_SWEEPING`                 |
|  +37.5% |  +0.09ms |        <0.1% |   0.2ms → 0.3ms | 10 → 11 | 24.0µs → 30.0µs |  0.1ms → 47.0µs | `V8.GC_BACKGROUND_SAFEPOINT`                   |
|  +70.8% |  +0.05ms |        <0.1% |           0.1ms |       6 | 12.0µs → 20.5µs | 21.0µs → 32.0µs | `V8.GC_BACKGROUND_UNPARK`                      |
| +900.0% | +36.00µs |        <0.1% |  4.0µs → 40.0µs |  6 → 26 |   0.7µs → 1.5µs |  1.0µs → 21.0µs | `Major concurrent marking rescheduled`         |
| +725.0% | +29.00µs |        <0.1% |  4.0µs → 33.0µs |   2 → 4 |   2.0µs → 8.3µs |  3.0µs → 19.0µs | `LiveObjectVisitor::VisitMarkedObjects`        |
|  +18.4% | +14.00µs |        <0.1% |           0.1ms |       3 | 25.3µs → 30.0µs | 29.0µs → 47.0µs | `V8.GCDeoptMarkedAllocationSites`              |
|  +52.9% |  +9.00µs |        <0.1% | 17.0µs → 26.0µs |      15 |   1.1µs → 1.7µs |  4.0µs → 14.0µs | `Sweeper::ConcurrentMajorSweeper Finished`     |
|  +42.9% |  +6.00µs |        <0.1% | 14.0µs → 20.0µs | 13 → 18 |           1.1µs |   4.0µs → 2.0µs | `ConcurrentMarking::RunMajor Finished`         |
|     new |  +3.00µs | 0.0% → <0.1% |     0ms → 3.0µs |       8 |     0ms → 0.4µs |     0ms → 1.0µs | `ClearStringTableJob started`                  |
|  +40.0% |  +2.00µs |        <0.1% |   5.0µs → 7.0µs |       9 |   0.6µs → 0.8µs |           1.0µs | `Parallel scavenge started`                    |
|   +4.2% |  +2.00µs |        <0.1% |  48.0µs → 0.1ms | 38 → 32 |   1.3µs → 1.6µs |  5.0µs → 16.0µs | `FullEvacuator::RawEvacuatePage`               |
|     new |  +1.00µs | 0.0% → <0.1% |     0ms → 1.0µs |       1 |     0ms → 1.0µs |     0ms → 1.0µs | `ClearTrivialWeakRefJob started`               |
|     new |  +1.00µs | 0.0% → <0.1% |     0ms → 1.0µs |       1 |     0ms → 1.0µs |     0ms → 1.0µs | `ClearTrustedWeakRefJob started`               |
|     new |  +1.00µs | 0.0% → <0.1% |     0ms → 1.0µs |       1 |     0ms → 1.0µs |     0ms → 1.0µs | `ClearNonTrivialWeakRefs started`              |
|     new |  +1.00µs | 0.0% → <0.1% |     0ms → 1.0µs |       1 |     0ms → 1.0µs |     0ms → 1.0µs | `PageEvacuationJob started`                    |
| +100.0% |  +1.00µs |        <0.1% |   1.0µs → 2.0µs |       1 |   1.0µs → 2.0µs |   1.0µs → 2.0µs | `PointersUpdatingJob started`                  |

##### Parsing

| Change |   Delta |           % |        CPU time | Count |            Mean |             Max | Span               |
| -----: | ------: | ----------: | --------------: | ----: | --------------: | --------------: | ------------------ |
| +27.2% | +8.43ms | 4.6% → 5.2% | 31.1ms → 39.5ms | 2,671 | 11.6µs → 14.8µs |   1.4ms → 7.5ms | `V8.ParseFunction` |
|  +7.6% | +5.02ms | 9.8% → 9.4% | 66.4ms → 71.5ms | 6,208 | 10.7µs → 11.5µs | 20.7ms → 18.0ms | `V8.PreParse`      |
| +12.5% | +2.56ms |        3.0% | 20.5ms → 23.1ms |     2 | 10.2ms → 11.5ms | 20.4ms → 22.9ms | `V8.ParseProgram`  |

##### Garbage collection pause

|  Change |    Delta |            % |        CPU time |  Count |            Mean |             Max | Span                                                     |
| ------: | -------: | -----------: | --------------: | -----: | --------------: | --------------: | -------------------------------------------------------- |
|  +64.1% | +11.50ms |  2.6% → 3.9% | 17.9ms → 29.4ms |     10 |   1.8ms → 2.9ms |   4.5ms → 7.7ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`                      |
| +937.5% |  +0.75ms | <0.1% → 0.1% |   0.1ms → 0.8ms | 5 → 25 | 16.0µs → 33.2µs |  44.0µs → 0.1ms | `V8.GC_MC_INCREMENTAL`                                   |
|  +74.7% |  +0.48ms |         0.1% |   0.6ms → 1.1ms |      9 |           0.1ms |   0.2ms → 0.4ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`                         |
|  +22.2% |  +0.10ms |         0.1% |   0.4ms → 0.5ms |      9 |  48.1µs → 0.1ms |           0.1ms | `V8.GC_SCAVENGER_SCAVENGE`                               |
| +733.3% |  +0.07ms |        <0.1% |   9.0µs → 0.1ms | 5 → 25 |   1.8µs → 3.0µs |  4.0µs → 32.0µs | `V8.GCIncrementalMarking`                                |
|  +24.1% |  +0.06ms |        <0.1% |   0.2ms → 0.3ms |      9 | 27.2µs → 33.8µs | 45.0µs → 46.0µs | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`                |
| +245.0% | +49.00µs |        <0.1% |  20.0µs → 0.1ms | 5 → 25 |   4.0µs → 2.8µs |   8.0µs → 7.0µs | `V8.GC_MC_INCREMENTAL_EMBEDDER_TRACING`                  |
| +436.4% | +48.00µs |        <0.1% |  11.0µs → 0.1ms |      1 |  11.0µs → 0.1ms |  11.0µs → 0.1ms | `V8.GC_MC_EVACUATE_EPILOGUE`                             |
| +276.5% | +47.00µs |        <0.1% |  17.0µs → 0.1ms |      1 |  17.0µs → 0.1ms |  17.0µs → 0.1ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`                    |
|  +29.8% | +28.00µs |        <0.1% |           0.1ms |      9 | 10.4µs → 13.6µs | 16.0µs → 21.0µs | `V8.GC_SCAVENGER_SCAVENGE_COLLECT_OLD_TO_NEW_PAGES`      |
|  +60.9% | +28.00µs |        <0.1% |  46.0µs → 0.1ms |      1 |  46.0µs → 0.1ms |  46.0µs → 0.1ms | `V8.GC_MC_MARK`                                          |
|   +5.4% | +18.00µs |        <0.1% |           0.3ms |      9 | 36.8µs → 38.8µs |           0.1ms | `V8.GCScavenger`                                         |
|   +5.7% | +14.00µs |        <0.1% |   0.2ms → 0.3ms |      1 |   0.2ms → 0.3ms |   0.2ms → 0.3ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_TO_NEW_ROOTS`         |
|  +26.1% | +12.00µs |        <0.1% |  46.0µs → 0.1ms |      9 |   5.1µs → 6.4µs | 14.0µs → 18.0µs | `V8.GC_SCAVENGER_SCAVENGE_RESTORE_AND_QUARANTINE_PINNED` |
| +133.3% | +12.00µs |        <0.1% |  9.0µs → 21.0µs |      1 |  9.0µs → 21.0µs |  9.0µs → 21.0µs | `V8.GC_MC_SWEEP_START_JOBS`                              |
|  +15.0% |  +9.00µs |        <0.1% |           0.1ms |      1 |           0.1ms |           0.1ms | `V8.GC_MC_CLEAR_JOIN_JOB`                                |
|  +81.8% |  +9.00µs |        <0.1% | 11.0µs → 20.0µs |      1 | 11.0µs → 20.0µs | 11.0µs → 20.0µs | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_PARALLEL`             |
|   +8.5% |  +8.00µs |        <0.1% |           0.1ms |      9 | 10.4µs → 11.3µs | 22.0µs → 30.0µs | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`                    |
|  +20.6% |  +7.00µs |        <0.1% | 34.0µs → 41.0µs |     10 |   3.4µs → 4.1µs |   5.0µs → 9.0µs | `V8.GC_HEAP_EPILOGUE_SAFEPOINT`                          |
|  +54.5% |  +6.00µs |        <0.1% | 11.0µs → 17.0µs |      1 | 11.0µs → 17.0µs | 11.0µs → 17.0µs | `V8.GC_MC_CLEAR_SWEEP_EXTERNAL_POINTER_TABLE`            |

#### Improvements

Thread spans with the largest decrease in time on a CPU, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |   Delta |            % |        CPU time |         Count |            Mean |             Max | Span                                           |
| ------: | ------: | -----------: | --------------: | ------------: | --------------: | --------------: | ---------------------------------------------- |
| removed | -9.53ms |  1.4% → 0.0% |     9.5ms → 0ms |     1,315 → 0 |     7.2µs → 0ms |     0.3ms → 0ms | `V8.Maglev.PhiUntagging`                       |
|  -18.1% | -3.22ms |  2.6% → 1.9% | 17.7ms → 14.5ms |         2,869 |   6.2µs → 5.1µs |   9.7ms → 6.2ms | `V8.CompileIgnitionFinalization`               |
|  -15.0% | -3.06ms |  3.0% → 2.3% | 20.4ms → 17.4ms |       13 → 18 |   1.6ms → 1.0ms |   6.8ms → 5.6ms | `V8.GC_MC_BACKGROUND_MARKING`                  |
|  -20.6% | -1.64ms |  1.2% → 0.8% |   8.0ms → 6.3ms | 1,315 → 1,296 |   6.1µs → 4.9µs |   0.7ms → 0.3ms | `V8.MaglevConcurrentFinalize`                  |
|  -21.1% | -1.17ms |  0.8% → 0.6% |   5.5ms → 4.4ms |     559 → 578 |   9.9µs → 7.6µs |   0.7ms → 0.1ms | `V8.DeoptimizeCode`                            |
|  -31.3% | -1.11ms |  0.5% → 0.3% |   3.6ms → 2.4ms |       35 → 29 |           0.1ms |   0.4ms → 0.2ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail`  |
|  -11.4% | -0.98ms |  1.3% → 1.0% |   8.6ms → 7.6ms | 3,697 → 3,630 |   2.3µs → 2.1µs |   0.2ms → 0.1ms | `V8.BytecodeBudgetInterrupt`                   |
|  -11.5% | -0.46ms |  0.6% → 0.5% |   4.0ms → 3.5ms |     351 → 342 | 11.4µs → 10.4µs |   0.5ms → 0.1ms | `V8.Maglev.Truncation`                         |
|  -22.9% | -0.37ms |         0.2% |   1.6ms → 1.3ms | 1,318 → 1,296 |   1.2µs → 1.0µs |  0.2ms → 25.0µs | `V8.MaglevConcurrentPrepare`                   |
|  -15.2% | -0.35ms |         0.3% |   2.3ms → 2.0ms | 1,431 → 1,210 |           1.6µs | 45.0µs → 28.0µs | `V8.HandleInterrupts`                          |
|  -60.7% | -0.31ms | 0.1% → <0.1% |   0.5ms → 0.2ms |             1 |   0.5ms → 0.2ms |   0.5ms → 0.2ms | `V8.GC_MC_INCREMENTAL_START`                   |
|  -92.5% | -0.29ms |        <0.1% |  0.3ms → 24.0µs |             3 |   0.1ms → 8.0µs |  0.3ms → 23.0µs | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING` |
|  -34.7% | -0.19ms | 0.1% → <0.1% |   0.5ms → 0.4ms |       37 → 40 |  14.6µs → 8.8µs |  0.1ms → 47.0µs | `RememberedSetUpdatingItem::Process`           |
|   -6.3% | -0.17ms |  0.4% → 0.3% |   2.8ms → 2.6ms |     121 → 114 | 22.7µs → 22.6µs |   0.6ms → 0.3ms | `V8.OptimizeConcurrentFinalize`                |
|  -15.5% | -0.17ms |  0.2% → 0.1% |   1.1ms → 0.9ms | 1,570 → 1,502 |   0.7µs → 0.6µs |  0.1ms → 27.0µs | `V8.MarkCandidatesForOptimization`             |
|   -5.3% | -0.12ms |         0.3% |   2.2ms → 2.1ms | 1,417 → 1,202 |   1.6µs → 1.8µs |  30.0µs → 0.1ms | `V8.StackGuard`                                |
|   -1.3% | -0.09ms |  1.0% → 0.9% |           6.6ms | 1,315 → 1,296 |           5.1µs |           0.1ms | `V8.MaglevBackground`                          |
|  -16.1% | -0.08ms |         0.1% |   0.5ms → 0.4ms |             9 |  0.1ms → 48.2µs |   0.2ms → 0.1ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`            |
|  -31.1% | -0.07ms |        <0.1% |           0.2ms |             3 |           0.1ms |           0.1ms | `V8.GC_MC_MARK_ROOTS`                          |
|  -30.6% | -0.06ms |        <0.1% |   0.2ms → 0.1ms |             1 |   0.2ms → 0.1ms |   0.2ms → 0.1ms | `V8.GC_MC_CLEAR_WEAK_REFERENCES_TRIVIAL`       |

##### Compilation

|  Change |   Delta |           % |        CPU time |         Count |            Mean |            Max | Span                               |
| ------: | ------: | ----------: | --------------: | ------------: | --------------: | -------------: | ---------------------------------- |
| removed | -9.53ms | 1.4% → 0.0% |     9.5ms → 0ms |     1,315 → 0 |     7.2µs → 0ms |    0.3ms → 0ms | `V8.Maglev.PhiUntagging`           |
|  -18.1% | -3.22ms | 2.6% → 1.9% | 17.7ms → 14.5ms |         2,869 |   6.2µs → 5.1µs |  9.7ms → 6.2ms | `V8.CompileIgnitionFinalization`   |
|  -20.6% | -1.64ms | 1.2% → 0.8% |   8.0ms → 6.3ms | 1,315 → 1,296 |   6.1µs → 4.9µs |  0.7ms → 0.3ms | `V8.MaglevConcurrentFinalize`      |
|  -21.1% | -1.17ms | 0.8% → 0.6% |   5.5ms → 4.4ms |     559 → 578 |   9.9µs → 7.6µs |  0.7ms → 0.1ms | `V8.DeoptimizeCode`                |
|  -11.5% | -0.46ms | 0.6% → 0.5% |   4.0ms → 3.5ms |     351 → 342 | 11.4µs → 10.4µs |  0.5ms → 0.1ms | `V8.Maglev.Truncation`             |
|  -22.9% | -0.37ms |        0.2% |   1.6ms → 1.3ms | 1,318 → 1,296 |   1.2µs → 1.0µs | 0.2ms → 25.0µs | `V8.MaglevConcurrentPrepare`       |
|   -6.3% | -0.17ms | 0.4% → 0.3% |   2.8ms → 2.6ms |     121 → 114 | 22.7µs → 22.6µs |  0.6ms → 0.3ms | `V8.OptimizeConcurrentFinalize`    |
|  -15.5% | -0.17ms | 0.2% → 0.1% |   1.1ms → 0.9ms | 1,570 → 1,502 |   0.7µs → 0.6µs | 0.1ms → 27.0µs | `V8.MarkCandidatesForOptimization` |
|   -1.3% | -0.09ms | 1.0% → 0.9% |           6.6ms | 1,315 → 1,296 |           5.1µs |          0.1ms | `V8.MaglevBackground`              |
|  -16.7% | -1.00µs |       <0.1% |   6.0µs → 5.0µs |         3 → 2 |   2.0µs → 2.5µs |          4.0µs | `V8.OptimizeConcurrentDispose`     |

##### Script

| Change |    Delta |           % |      CPU time |         Count |          Mean |             Max | Span                                       |
| -----: | -------: | ----------: | ------------: | ------------: | ------------: | --------------: | ------------------------------------------ |
| -11.4% |  -0.98ms | 1.3% → 1.0% | 8.6ms → 7.6ms | 3,697 → 3,630 | 2.3µs → 2.1µs |   0.2ms → 0.1ms | `V8.BytecodeBudgetInterrupt`               |
| -15.2% |  -0.35ms |        0.3% | 2.3ms → 2.0ms | 1,431 → 1,210 |         1.6µs | 45.0µs → 28.0µs | `V8.HandleInterrupts`                      |
|  -5.3% |  -0.12ms |        0.3% | 2.2ms → 2.1ms | 1,417 → 1,202 | 1.6µs → 1.8µs |  30.0µs → 0.1ms | `V8.StackGuard`                            |
|  -5.6% | -37.00µs |        0.1% | 0.7ms → 0.6ms |     230 → 229 | 2.8µs → 2.7µs | 47.0µs → 27.0µs | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### Garbage collection

|  Change |    Delta |            % |        CPU time |   Count |            Mean |             Max | Span                                            |
| ------: | -------: | -----------: | --------------: | ------: | --------------: | --------------: | ----------------------------------------------- |
|  -15.0% |  -3.06ms |  3.0% → 2.3% | 20.4ms → 17.4ms | 13 → 18 |   1.6ms → 1.0ms |   6.8ms → 5.6ms | `V8.GC_MC_BACKGROUND_MARKING`                   |
|  -31.3% |  -1.11ms |  0.5% → 0.3% |   3.6ms → 2.4ms | 35 → 29 |           0.1ms |   0.4ms → 0.2ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail`   |
|  -34.7% |  -0.19ms | 0.1% → <0.1% |   0.5ms → 0.4ms | 37 → 40 |  14.6µs → 8.8µs |  0.1ms → 47.0µs | `RememberedSetUpdatingItem::Process`            |
|  -39.2% | -20.00µs |        <0.1% |  0.1ms → 31.0µs | 38 → 32 |   1.3µs → 1.0µs |  13.0µs → 5.0µs | `Evacuator::EvacuatePage`                       |
| removed | -13.00µs | <0.1% → 0.0% |    13.0µs → 0ms |   3 → 0 |     4.3µs → 0ms |     6.0µs → 0ms | `V8.GC_MC_BACKGROUND_EVACUATE_COPY`             |
| removed |  -5.00µs | <0.1% → 0.0% |     5.0µs → 0ms |   1 → 0 |     5.0µs → 0ms |     5.0µs → 0ms | `V8.GC_MC_BACKGROUND_EVACUATE_UPDATE_POINTERS`  |
|   -6.3% |  -2.00µs |        <0.1% | 32.0µs → 30.0µs |       1 | 32.0µs → 30.0µs | 32.0µs → 30.0µs | `MarkCompactCollector::EvacuatePagesInParallel` |

##### Garbage collection pause

| Change |    Delta |            % |        CPU time | Count |            Mean |             Max | Span                                                    |
| -----: | -------: | -----------: | --------------: | ----: | --------------: | --------------: | ------------------------------------------------------- |
| -60.7% |  -0.31ms | 0.1% → <0.1% |   0.5ms → 0.2ms |     1 |   0.5ms → 0.2ms |   0.5ms → 0.2ms | `V8.GC_MC_INCREMENTAL_START`                            |
| -92.5% |  -0.29ms |        <0.1% |  0.3ms → 24.0µs |     3 |   0.1ms → 8.0µs |  0.3ms → 23.0µs | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING`          |
| -16.1% |  -0.08ms |         0.1% |   0.5ms → 0.4ms |     9 |  0.1ms → 48.2µs |   0.2ms → 0.1ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`                     |
| -31.1% |  -0.07ms |        <0.1% |           0.2ms |     3 |           0.1ms |           0.1ms | `V8.GC_MC_MARK_ROOTS`                                   |
| -30.6% |  -0.06ms |        <0.1% |   0.2ms → 0.1ms |     1 |   0.2ms → 0.1ms |   0.2ms → 0.1ms | `V8.GC_MC_CLEAR_WEAK_REFERENCES_TRIVIAL`                |
| -41.8% |  -0.05ms |        <0.1% |           0.1ms |     1 |           0.1ms |           0.1ms | `MajorGC`                                               |
| -36.6% | -45.00µs |        <0.1% |           0.1ms |    11 |  11.2µs → 7.1µs |  0.1ms → 18.0µs | `V8.GC_TIME_TO_SAFEPOINT`                               |
| -77.8% | -42.00µs |        <0.1% |  0.1ms → 12.0µs |     1 |  0.1ms → 12.0µs |  0.1ms → 12.0µs | `V8.GC_MC_PROLOGUE`                                     |
| -44.4% | -20.00µs |        <0.1% | 45.0µs → 25.0µs |     1 | 45.0µs → 25.0µs | 45.0µs → 25.0µs | `V8.GC_MC_CLEAR`                                        |
|  -5.7% | -14.00µs |        <0.1% |           0.2ms |     1 |           0.2ms |           0.2ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_POINTER_TABLES`      |
|  -3.2% | -14.00µs |         0.1% |           0.4ms |     8 |           0.1ms |           0.1ms | `V8.GC_MC_CLEAR_STRING_TABLE`                           |
|  -1.4% | -10.00µs |         0.1% |           0.7ms |     9 |           0.1ms |           0.1ms | `MinorGC`                                               |
| -40.9% |  -9.00µs |        <0.1% | 22.0µs → 13.0µs |     2 |  11.0µs → 6.5µs | 17.0µs → 10.0µs | `V8.GC_MC_MARK_EMBEDDER_PROLOGUE`                       |
| -46.7% |  -7.00µs |        <0.1% |  15.0µs → 8.0µs |     9 |   1.7µs → 0.9µs |   5.0µs → 2.0µs | `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_IDENTIFY` |
| -45.5% |  -5.00µs |        <0.1% |  11.0µs → 6.0µs |     1 |  11.0µs → 6.0µs |  11.0µs → 6.0µs | `V8.GC_MC_MARK_RETAIN_MAPS`                             |
| -12.0% |  -3.00µs |        <0.1% | 25.0µs → 22.0µs |     1 | 25.0µs → 22.0µs | 25.0µs → 22.0µs | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_SLOTS_MAIN`          |
|  -5.8% |  -3.00µs |        <0.1% |  0.1ms → 49.0µs |     1 |  0.1ms → 49.0µs |  0.1ms → 49.0µs | `V8.GC_MC_FINISH`                                       |
| -50.0% |  -3.00µs |        <0.1% |   6.0µs → 3.0µs |    10 |   0.6µs → 0.3µs |           1.0µs | `V8.GC_HEAP_DUMP_STATISTICS`                            |
| -37.5% |  -3.00µs |        <0.1% |   8.0µs → 5.0µs |     1 |   8.0µs → 5.0µs |   8.0µs → 5.0µs | `V8.GC_MC_CLEAR_SWEEP_CODE_POINTER_TABLE`               |
| -25.0% |  -2.00µs |        <0.1% |   8.0µs → 6.0µs |    10 |   0.8µs → 0.6µs |   2.0µs → 1.0µs | `V8.GC_HEAP_EXTERNAL_EPILOGUE`                          |

### Total CPU time

#### Regressions

Thread spans with the largest increase in time on a CPU, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |    Delta |             % |          CPU time |         Count |              Mean |               Max | Span                                      |
| ------: | -------: | ------------: | ----------------: | ------------: | ----------------: | ----------------: | ----------------------------------------- |
|   +7.6% | +47.82ms | 93.3% → 89.8% | 631.3ms → 679.1ms |             2 | 315.7ms → 339.6ms | 631.3ms → 679.1ms | `V8.Execute`                              |
|  +10.6% | +32.79ms | 45.6% → 45.1% | 308.5ms → 341.2ms |     676 → 406 |     0.5ms → 0.8ms |   32.7ms → 18.0ms | `V8.MaglevTask`                           |
|  +10.3% | +29.57ms | 42.4% → 41.9% | 287.2ms → 316.7ms | 1,315 → 1,296 |             0.2ms |     3.3ms → 5.0ms | `V8.MaglevBackground`                     |
|   +9.9% | +17.16ms | 25.6% → 25.2% | 173.5ms → 190.6ms |         2,673 |             0.1ms |  95.2ms → 110.3ms | `V8.CompileCode`                          |
|  +12.4% | +16.08ms | 19.2% → 19.3% | 130.1ms → 146.1ms | 1,315 → 1,296 |             0.1ms |     2.1ms → 3.7ms | `V8.Maglev.GraphBuilding`                 |
|  +15.9% | +15.34ms | 14.3% → 14.8% |  96.8ms → 112.1ms |             2 |   48.4ms → 56.0ms |  96.6ms → 111.7ms | `V8.CompileScript`                        |
|  +15.8% | +15.34ms | 14.3% → 14.8% |  97.0ms → 112.3ms |             2 |   48.5ms → 56.2ms |  96.8ms → 111.9ms | `V8.ScriptCompiler`                       |
|  +15.5% | +14.24ms | 13.6% → 14.0% |  91.9ms → 106.1ms | 1,315 → 1,296 |             0.1ms |     0.9ms → 2.9ms | `V8.Maglev.CodeAssembly`                  |
|  +60.3% | +12.09ms |   3.0% → 4.2% |   20.1ms → 32.1ms |             9 |     2.2ms → 3.6ms |     4.8ms → 9.1ms | `V8.GC_SCAVENGER_SCAVENGE`                |
|  +58.9% | +12.08ms |   3.0% → 4.3% |   20.5ms → 32.6ms |             9 |     2.3ms → 3.6ms |     4.8ms → 9.1ms | `V8.GCScavenger`                          |
|  +56.8% | +12.07ms |   3.1% → 4.4% |   21.3ms → 33.3ms |             9 |     2.4ms → 3.7ms |     4.9ms → 9.2ms | `MinorGC`                                 |
|  +63.9% | +12.04ms |   2.8% → 4.1% |   18.8ms → 30.9ms |             9 |     2.1ms → 3.4ms |     4.6ms → 8.8ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |
|  +64.1% | +11.50ms |   2.6% → 3.9% |   17.9ms → 29.4ms |            10 |     1.8ms → 2.9ms |     4.5ms → 7.7ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`       |
|  +27.2% |  +8.43ms |   4.6% → 5.2% |   31.1ms → 39.5ms |         2,671 |   11.6µs → 14.8µs |     1.4ms → 7.5ms | `V8.ParseFunction`                        |
|   +3.8% |  +7.94ms | 30.6% → 28.4% | 206.8ms → 214.7ms |      100 → 88 |     2.1ms → 2.4ms |   22.0ms → 17.3ms | `V8.TurbofanTask`                         |
|  +92.1% |  +7.72ms |   1.2% → 2.1% |    8.4ms → 16.1ms |             2 |     4.2ms → 8.0ms |    8.3ms → 15.9ms | `V8.Compile`                              |
|   +8.7% |  +7.59ms | 12.8% → 12.5% |   86.9ms → 94.5ms |             2 |   43.5ms → 47.3ms |   86.9ms → 94.4ms | `V8.ParseProgram`                         |
| +121.4% |  +6.80ms |   0.8% → 1.6% |    5.6ms → 12.4ms | 1,315 → 1,296 |     4.3µs → 9.6µs |     0.4ms → 4.7ms | `V8.Maglev.DeadCodeMarking`               |
|   +3.1% |  +6.31ms | 30.4% → 28.1% | 206.0ms → 212.3ms |     123 → 115 |     1.7ms → 1.8ms |   22.0ms → 17.3ms | `V8.OptimizeBackground`                   |
|   +7.6% |  +5.02ms |   9.8% → 9.4% |   66.4ms → 71.5ms |         6,208 |   10.7µs → 11.5µs |   20.7ms → 18.0ms | `V8.PreParse`                             |

##### Compilation

|  Change |    Delta |             % |          CPU time |         Count |            Mean |              Max | Span                                       |
| ------: | -------: | ------------: | ----------------: | ------------: | --------------: | ---------------: | ------------------------------------------ |
|  +10.6% | +32.79ms | 45.6% → 45.1% | 308.5ms → 341.2ms |     676 → 406 |   0.5ms → 0.8ms |  32.7ms → 18.0ms | `V8.MaglevTask`                            |
|  +10.3% | +29.57ms | 42.4% → 41.9% | 287.2ms → 316.7ms | 1,315 → 1,296 |           0.2ms |    3.3ms → 5.0ms | `V8.MaglevBackground`                      |
|   +9.9% | +17.16ms | 25.6% → 25.2% | 173.5ms → 190.6ms |         2,673 |           0.1ms | 95.2ms → 110.3ms | `V8.CompileCode`                           |
|  +12.4% | +16.08ms | 19.2% → 19.3% | 130.1ms → 146.1ms | 1,315 → 1,296 |           0.1ms |    2.1ms → 3.7ms | `V8.Maglev.GraphBuilding`                  |
|  +15.9% | +15.34ms | 14.3% → 14.8% |  96.8ms → 112.1ms |             2 | 48.4ms → 56.0ms | 96.6ms → 111.7ms | `V8.CompileScript`                         |
|  +15.5% | +14.24ms | 13.6% → 14.0% |  91.9ms → 106.1ms | 1,315 → 1,296 |           0.1ms |    0.9ms → 2.9ms | `V8.Maglev.CodeAssembly`                   |
|   +3.8% |  +7.94ms | 30.6% → 28.4% | 206.8ms → 214.7ms |      100 → 88 |   2.1ms → 2.4ms |  22.0ms → 17.3ms | `V8.TurbofanTask`                          |
|  +92.1% |  +7.72ms |   1.2% → 2.1% |    8.4ms → 16.1ms |             2 |   4.2ms → 8.0ms |   8.3ms → 15.9ms | `V8.Compile`                               |
| +121.4% |  +6.80ms |   0.8% → 1.6% |    5.6ms → 12.4ms | 1,315 → 1,296 |   4.3µs → 9.6µs |    0.4ms → 4.7ms | `V8.Maglev.DeadCodeMarking`                |
|   +3.1% |  +6.31ms | 30.4% → 28.1% | 206.0ms → 212.3ms |     123 → 115 |   1.7ms → 1.8ms |  22.0ms → 17.3ms | `V8.OptimizeBackground`                    |
|  +17.5% |  +3.66ms |   3.1% → 3.2% |   20.9ms → 24.6ms |         2,869 |   7.3µs → 8.6µs |    3.0ms → 7.0ms | `V8.CompileIgnition`                       |
|  +13.1% |  +1.88ms |          2.1% |   14.3ms → 16.2ms | 1,315 → 1,296 | 10.9µs → 12.5µs |    1.6ms → 1.5ms | `V8.MaglevDestructBackground`              |
|  +10.6% |  +1.51ms |          2.1% |   14.3ms → 15.8ms | 1,315 → 1,296 | 10.9µs → 12.2µs |    0.3ms → 0.5ms | `V8.Maglev.NodeProcessing`                 |
|   +3.9% |  +0.99ms |   3.7% → 3.5% |   25.2ms → 26.2ms | 1,315 → 1,296 | 19.2µs → 20.2µs |    0.8ms → 0.5ms | `V8.Maglev.RegisterAllocation`             |
|  +20.8% |  +0.98ms |   0.7% → 0.8% |     4.7ms → 5.7ms |     114 → 108 |  41.5µs → 0.1ms |    0.6ms → 1.0ms | `V8.InstallOptimizedFunctions`             |
|  +68.8% |  +0.56ms |   0.1% → 0.2% |     0.8ms → 1.4ms |     172 → 128 |  4.8µs → 10.8µs |    0.1ms → 0.7ms | `V8.FinalizeBaselineConcurrentCompilation` |
|   +3.0% |  +0.19ms |          0.9% |     6.4ms → 6.6ms | 3,806 → 3,780 |           1.7µs |            0.1ms | `FlushInstructionCache`                    |
|   +6.8% |  +0.14ms |          0.3% |     2.1ms → 2.3ms |     124 → 116 | 17.3µs → 19.7µs |    0.1ms → 0.3ms | `V8.OptimizeCode`                          |
|   +2.9% |  +0.14ms |   0.7% → 0.6% |     4.8ms → 4.9ms | 1,315 → 1,296 |   3.6µs → 3.8µs |            0.1ms | `V8.Maglev.CommittingDependencies`         |
|   +3.0% | +35.00µs |          0.2% |             1.2ms |     124 → 116 |  9.3µs → 10.2µs |   48.0µs → 0.3ms | `V8.OptimizeConcurrentPrepare`             |

##### Script

| Change |    Delta |             % |          CPU time |         Count |              Mean |               Max | Span                  |
| -----: | -------: | ------------: | ----------------: | ------------: | ----------------: | ----------------: | --------------------- |
|  +7.6% | +47.82ms | 93.3% → 89.8% | 631.3ms → 679.1ms |             2 | 315.7ms → 339.6ms | 631.3ms → 679.1ms | `V8.Execute`          |
|  +1.2% |  +0.36ms |   4.3% → 3.9% |   28.9ms → 29.3ms | 1,431 → 1,210 |   20.2µs → 24.2µs |     4.0ms → 5.0ms | `V8.HandleInterrupts` |
|  +0.9% |  +0.28ms |   4.6% → 4.1% |   31.0ms → 31.3ms | 1,417 → 1,202 |   21.9µs → 26.1µs |     4.0ms → 5.0ms | `V8.StackGuard`       |

##### Garbage collection

|   Change |    Delta |            % |        CPU time |   Count |            Mean |             Max | Span                                            |
| -------: | -------: | -----------: | --------------: | ------: | --------------: | --------------: | ----------------------------------------------- |
|   +11.7% |  +4.14ms |         5.2% | 35.3ms → 39.5ms | 41 → 33 |   0.9ms → 1.2ms |   2.6ms → 7.6ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL`  |
|   +25.4% |  +1.00ms |  0.6% → 0.7% |   4.0ms → 5.0ms |       1 |   4.0ms → 5.0ms |   4.0ms → 5.0ms | `V8.GCHandleGCRequest`                          |
|   +57.7% |  +0.96ms |  0.2% → 0.3% |   1.7ms → 2.6ms |       1 |   1.7ms → 2.6ms |   1.7ms → 2.6ms | `MarkCompactCollector::EvacuatePagesInParallel` |
|    +8.9% |  +0.24ms |         0.4% |   2.7ms → 2.9ms |  10 → 3 |   0.3ms → 1.0ms |   1.5ms → 2.7ms | `V8.GC_MC_BACKGROUND_SWEEPING`                  |
|   +37.5% |  +0.09ms |        <0.1% |   0.2ms → 0.3ms | 10 → 11 | 24.0µs → 30.0µs |  0.1ms → 47.0µs | `V8.GC_BACKGROUND_SAFEPOINT`                    |
| +1325.0% |  +0.05ms |        <0.1% |   4.0µs → 0.1ms |   2 → 4 |  2.0µs → 14.3µs |  3.0µs → 35.0µs | `LiveObjectVisitor::VisitMarkedObjects`         |
|   +70.8% |  +0.05ms |        <0.1% |           0.1ms |       6 | 12.0µs → 20.5µs | 21.0µs → 32.0µs | `V8.GC_BACKGROUND_UNPARK`                       |
|  +900.0% | +36.00µs |        <0.1% |  4.0µs → 40.0µs |  6 → 26 |   0.7µs → 1.5µs |  1.0µs → 21.0µs | `Major concurrent marking rescheduled`          |
|   +18.4% | +14.00µs |        <0.1% |           0.1ms |       3 | 25.3µs → 30.0µs | 29.0µs → 47.0µs | `V8.GCDeoptMarkedAllocationSites`               |
|   +52.9% |  +9.00µs |        <0.1% | 17.0µs → 26.0µs |      15 |   1.1µs → 1.7µs |  4.0µs → 14.0µs | `Sweeper::ConcurrentMajorSweeper Finished`      |
|   +42.9% |  +6.00µs |        <0.1% | 14.0µs → 20.0µs | 13 → 18 |           1.1µs |   4.0µs → 2.0µs | `ConcurrentMarking::RunMajor Finished`          |
|      new |  +3.00µs | 0.0% → <0.1% |     0ms → 3.0µs |       8 |     0ms → 0.4µs |     0ms → 1.0µs | `ClearStringTableJob started`                   |
|   +40.0% |  +2.00µs |        <0.1% |   5.0µs → 7.0µs |       9 |   0.6µs → 0.8µs |           1.0µs | `Parallel scavenge started`                     |
|      new |  +1.00µs | 0.0% → <0.1% |     0ms → 1.0µs |       1 |     0ms → 1.0µs |     0ms → 1.0µs | `ClearTrivialWeakRefJob started`                |
|      new |  +1.00µs | 0.0% → <0.1% |     0ms → 1.0µs |       1 |     0ms → 1.0µs |     0ms → 1.0µs | `ClearTrustedWeakRefJob started`                |
|      new |  +1.00µs | 0.0% → <0.1% |     0ms → 1.0µs |       1 |     0ms → 1.0µs |     0ms → 1.0µs | `ClearNonTrivialWeakRefs started`               |
|      new |  +1.00µs | 0.0% → <0.1% |     0ms → 1.0µs |       1 |     0ms → 1.0µs |     0ms → 1.0µs | `PageEvacuationJob started`                     |
|  +100.0% |  +1.00µs |        <0.1% |   1.0µs → 2.0µs |       1 |   1.0µs → 2.0µs |   1.0µs → 2.0µs | `PointersUpdatingJob started`                   |

##### Parsing

| Change |   Delta |             % |        CPU time | Count |            Mean |             Max | Span               |
| -----: | ------: | ------------: | --------------: | ----: | --------------: | --------------: | ------------------ |
| +27.2% | +8.43ms |   4.6% → 5.2% | 31.1ms → 39.5ms | 2,671 | 11.6µs → 14.8µs |   1.4ms → 7.5ms | `V8.ParseFunction` |
|  +8.7% | +7.59ms | 12.8% → 12.5% | 86.9ms → 94.5ms |     2 | 43.5ms → 47.3ms | 86.9ms → 94.4ms | `V8.ParseProgram`  |
|  +7.6% | +5.02ms |   9.8% → 9.4% | 66.4ms → 71.5ms | 6,208 | 10.7µs → 11.5µs | 20.7ms → 18.0ms | `V8.PreParse`      |

##### Garbage collection pause

|  Change |    Delta |            % |        CPU time |  Count |            Mean |             Max | Span                                                     |
| ------: | -------: | -----------: | --------------: | -----: | --------------: | --------------: | -------------------------------------------------------- |
|  +60.3% | +12.09ms |  3.0% → 4.2% | 20.1ms → 32.1ms |      9 |   2.2ms → 3.6ms |   4.8ms → 9.1ms | `V8.GC_SCAVENGER_SCAVENGE`                               |
|  +58.9% | +12.08ms |  3.0% → 4.3% | 20.5ms → 32.6ms |      9 |   2.3ms → 3.6ms |   4.8ms → 9.1ms | `V8.GCScavenger`                                         |
|  +56.8% | +12.07ms |  3.1% → 4.4% | 21.3ms → 33.3ms |      9 |   2.4ms → 3.7ms |   4.9ms → 9.2ms | `MinorGC`                                                |
|  +63.9% | +12.04ms |  2.8% → 4.1% | 18.8ms → 30.9ms |      9 |   2.1ms → 3.4ms |   4.6ms → 8.8ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`                |
|  +64.1% | +11.50ms |  2.6% → 3.9% | 17.9ms → 29.4ms |     10 |   1.8ms → 2.9ms |   4.5ms → 7.7ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`                      |
|  +27.7% |  +1.06ms |         0.6% |   3.8ms → 4.9ms |      1 |   3.8ms → 4.9ms |   3.8ms → 4.9ms | `V8.GCFinalizeMC`                                        |
|  +25.5% |  +1.00ms |  0.6% → 0.7% |   3.9ms → 4.9ms |      1 |   3.9ms → 4.9ms |   3.9ms → 4.9ms | `MajorGC`                                                |
|  +58.9% |  +0.98ms |  0.2% → 0.3% |   1.7ms → 2.6ms |      1 |   1.7ms → 2.6ms |   1.7ms → 2.6ms | `V8.GC_MC_EVACUATE_COPY`                                 |
|  +58.9% |  +0.96ms |  0.2% → 0.3% |   1.6ms → 2.6ms |      1 |   1.6ms → 2.6ms |   1.6ms → 2.6ms | `V8.GC_MC_EVACUATE_COPY_PARALLEL`                        |
|  +35.1% |  +0.94ms |  0.4% → 0.5% |   2.7ms → 3.6ms |      2 |   1.3ms → 1.8ms |   2.7ms → 3.6ms | `V8.GC_MC_EVACUATE`                                      |
| +796.5% |  +0.90ms | <0.1% → 0.1% |   0.1ms → 1.0ms | 5 → 25 | 22.6µs → 40.5µs |  49.0µs → 0.1ms | `V8.GCIncrementalMarking`                                |
| +801.9% |  +0.83ms | <0.1% → 0.1% |   0.1ms → 0.9ms | 5 → 25 | 20.8µs → 37.5µs |  47.0µs → 0.1ms | `V8.GC_MC_INCREMENTAL`                                   |
|  +74.7% |  +0.48ms |         0.1% |   0.6ms → 1.1ms |      9 |           0.1ms |   0.2ms → 0.4ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`                         |
| +105.6% |  +0.40ms |         0.1% |   0.4ms → 0.8ms |      1 |   0.4ms → 0.8ms |   0.4ms → 0.8ms | `V8.GC_MC_CLEAR_JOIN_JOB`                                |
|  +90.5% |  +0.38ms |         0.1% |   0.4ms → 0.8ms |      1 |   0.4ms → 0.8ms |   0.4ms → 0.8ms | `V8.GC_MC_CLEAR`                                         |
| +245.0% | +49.00µs |        <0.1% |  20.0µs → 0.1ms | 5 → 25 |   4.0µs → 2.8µs |   8.0µs → 7.0µs | `V8.GC_MC_INCREMENTAL_EMBEDDER_TRACING`                  |
| +436.4% | +48.00µs |        <0.1% |  11.0µs → 0.1ms |      1 |  11.0µs → 0.1ms |  11.0µs → 0.1ms | `V8.GC_MC_EVACUATE_EPILOGUE`                             |
|  +29.8% | +28.00µs |        <0.1% |           0.1ms |      9 | 10.4µs → 13.6µs | 16.0µs → 21.0µs | `V8.GC_SCAVENGER_SCAVENGE_COLLECT_OLD_TO_NEW_PAGES`      |
|   +5.7% | +14.00µs |        <0.1% |   0.2ms → 0.3ms |      1 |   0.2ms → 0.3ms |   0.2ms → 0.3ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_TO_NEW_ROOTS`         |
|  +26.1% | +12.00µs |        <0.1% |  46.0µs → 0.1ms |      9 |   5.1µs → 6.4µs | 14.0µs → 18.0µs | `V8.GC_SCAVENGER_SCAVENGE_RESTORE_AND_QUARANTINE_PINNED` |

#### Improvements

Thread spans with the largest decrease in time on a CPU, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |   Delta |            % |        CPU time |         Count |            Mean |            Max | Span                                           |
| ------: | ------: | -----------: | --------------: | ------------: | --------------: | -------------: | ---------------------------------------------- |
| removed | -9.53ms |  1.4% → 0.0% |     9.5ms → 0ms |     1,315 → 0 |     7.2µs → 0ms |    0.3ms → 0ms | `V8.Maglev.PhiUntagging`                       |
|  -18.1% | -3.22ms |  2.6% → 1.9% | 17.7ms → 14.5ms |         2,869 |   6.2µs → 5.1µs |  9.7ms → 6.2ms | `V8.CompileIgnitionFinalization`               |
|  -14.9% | -3.05ms |  3.0% → 2.3% | 20.4ms → 17.4ms |       13 → 18 |   1.6ms → 1.0ms |  6.8ms → 5.6ms | `V8.GC_MC_BACKGROUND_MARKING`                  |
| removed | -2.10ms |  0.3% → 0.0% |     2.1ms → 0ms |         3 → 0 |     0.7ms → 0ms |    1.1ms → 0ms | `V8.GC_MC_BACKGROUND_EVACUATE_COPY`            |
|  -10.6% | -1.48ms |  2.1% → 1.6% | 14.0ms → 12.5ms | 1,315 → 1,296 |  10.6µs → 9.6µs |  0.7ms → 0.3ms | `V8.MaglevConcurrentFinalize`                  |
|   -9.0% | -1.46ms |  2.4% → 2.0% | 16.3ms → 14.9ms | 1,173 → 1,006 | 13.9µs → 14.8µs |  0.8ms → 0.6ms | `V8.FinalizeMaglevConcurrentCompilation`       |
|  -21.1% | -1.17ms |  0.8% → 0.6% |   5.5ms → 4.4ms |     559 → 578 |   9.9µs → 7.6µs |  0.7ms → 0.1ms | `V8.DeoptimizeCode`                            |
|  -31.9% | -1.15ms |  0.5% → 0.3% |   3.6ms → 2.5ms |       35 → 29 |           0.1ms |  0.4ms → 0.2ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail`  |
|  -30.6% | -1.13ms |  0.5% → 0.3% |   3.7ms → 2.6ms |       38 → 32 |           0.1ms |  0.4ms → 0.2ms | `Evacuator::EvacuatePage`                      |
|  -30.5% | -1.11ms |  0.5% → 0.3% |   3.7ms → 2.5ms |       38 → 32 |           0.1ms |  0.4ms → 0.2ms | `FullEvacuator::RawEvacuatePage`               |
|  -11.6% | -1.10ms |  1.4% → 1.1% |   9.5ms → 8.4ms | 3,697 → 3,630 |   2.6µs → 2.3µs |  0.2ms → 0.1ms | `V8.BytecodeBudgetInterrupt`                   |
|  -11.5% | -0.46ms |  0.6% → 0.5% |   4.0ms → 3.5ms |     351 → 342 | 11.4µs → 10.4µs |  0.5ms → 0.1ms | `V8.Maglev.Truncation`                         |
|  -57.3% | -0.39ms | 0.1% → <0.1% |   0.7ms → 0.3ms |             1 |   0.7ms → 0.3ms |  0.7ms → 0.3ms | `V8.GC_MC_INCREMENTAL_START`                   |
|  -22.9% | -0.37ms |         0.2% |   1.6ms → 1.3ms | 1,318 → 1,296 |   1.2µs → 1.0µs | 0.2ms → 25.0µs | `V8.MaglevConcurrentPrepare`                   |
|  -91.3% | -0.29ms |        <0.1% |  0.3ms → 28.0µs |             3 |   0.1ms → 9.3µs | 0.3ms → 24.0µs | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING` |
|  -73.3% | -0.25ms |        <0.1% |   0.3ms → 0.1ms |             1 |   0.3ms → 0.1ms |  0.3ms → 0.1ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`          |
|  -46.2% | -0.22ms | 0.1% → <0.1% |   0.5ms → 0.3ms |             1 |   0.5ms → 0.3ms |  0.5ms → 0.3ms | `V8.GC_MC_MARK`                                |
|   -6.9% | -0.20ms |         0.4% |   3.0ms → 2.8ms |     121 → 114 | 24.4µs → 24.1µs |  0.6ms → 0.3ms | `V8.OptimizeConcurrentFinalize`                |
|  -34.7% | -0.19ms | 0.1% → <0.1% |   0.5ms → 0.4ms |       37 → 40 |  14.6µs → 8.8µs | 0.1ms → 47.0µs | `RememberedSetUpdatingItem::Process`           |
|  -15.5% | -0.17ms |  0.2% → 0.1% |   1.1ms → 0.9ms | 1,570 → 1,502 |   0.7µs → 0.6µs | 0.1ms → 27.0µs | `V8.MarkCandidatesForOptimization`             |

##### Compilation

|  Change |   Delta |           % |        CPU time |         Count |            Mean |            Max | Span                                     |
| ------: | ------: | ----------: | --------------: | ------------: | --------------: | -------------: | ---------------------------------------- |
| removed | -9.53ms | 1.4% → 0.0% |     9.5ms → 0ms |     1,315 → 0 |     7.2µs → 0ms |    0.3ms → 0ms | `V8.Maglev.PhiUntagging`                 |
|  -18.1% | -3.22ms | 2.6% → 1.9% | 17.7ms → 14.5ms |         2,869 |   6.2µs → 5.1µs |  9.7ms → 6.2ms | `V8.CompileIgnitionFinalization`         |
|  -10.6% | -1.48ms | 2.1% → 1.6% | 14.0ms → 12.5ms | 1,315 → 1,296 |  10.6µs → 9.6µs |  0.7ms → 0.3ms | `V8.MaglevConcurrentFinalize`            |
|   -9.0% | -1.46ms | 2.4% → 2.0% | 16.3ms → 14.9ms | 1,173 → 1,006 | 13.9µs → 14.8µs |  0.8ms → 0.6ms | `V8.FinalizeMaglevConcurrentCompilation` |
|  -21.1% | -1.17ms | 0.8% → 0.6% |   5.5ms → 4.4ms |     559 → 578 |   9.9µs → 7.6µs |  0.7ms → 0.1ms | `V8.DeoptimizeCode`                      |
|  -11.5% | -0.46ms | 0.6% → 0.5% |   4.0ms → 3.5ms |     351 → 342 | 11.4µs → 10.4µs |  0.5ms → 0.1ms | `V8.Maglev.Truncation`                   |
|  -22.9% | -0.37ms |        0.2% |   1.6ms → 1.3ms | 1,318 → 1,296 |   1.2µs → 1.0µs | 0.2ms → 25.0µs | `V8.MaglevConcurrentPrepare`             |
|   -6.9% | -0.20ms |        0.4% |   3.0ms → 2.8ms |     121 → 114 | 24.4µs → 24.1µs |  0.6ms → 0.3ms | `V8.OptimizeConcurrentFinalize`          |
|  -15.5% | -0.17ms | 0.2% → 0.1% |   1.1ms → 0.9ms | 1,570 → 1,502 |   0.7µs → 0.6µs | 0.1ms → 27.0µs | `V8.MarkCandidatesForOptimization`       |
|  -16.7% | -1.00µs |       <0.1% |   6.0µs → 5.0µs |         3 → 2 |   2.0µs → 2.5µs |          4.0µs | `V8.OptimizeConcurrentDispose`           |

##### Script

| Change |   Delta |           % |      CPU time |         Count |          Mean |             Max | Span                                       |
| -----: | ------: | ----------: | ------------: | ------------: | ------------: | --------------: | ------------------------------------------ |
| -11.6% | -1.10ms | 1.4% → 1.1% | 9.5ms → 8.4ms | 3,697 → 3,630 | 2.6µs → 2.3µs |   0.2ms → 0.1ms | `V8.BytecodeBudgetInterrupt`               |
| -10.1% | -0.08ms |        0.1% | 0.8ms → 0.7ms |     230 → 229 | 3.5µs → 3.1µs | 47.0µs → 27.0µs | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### Garbage collection

|  Change |   Delta |            % |        CPU time |   Count |           Mean |            Max | Span                                           |
| ------: | ------: | -----------: | --------------: | ------: | -------------: | -------------: | ---------------------------------------------- |
|  -14.9% | -3.05ms |  3.0% → 2.3% | 20.4ms → 17.4ms | 13 → 18 |  1.6ms → 1.0ms |  6.8ms → 5.6ms | `V8.GC_MC_BACKGROUND_MARKING`                  |
| removed | -2.10ms |  0.3% → 0.0% |     2.1ms → 0ms |   3 → 0 |    0.7ms → 0ms |    1.1ms → 0ms | `V8.GC_MC_BACKGROUND_EVACUATE_COPY`            |
|  -31.9% | -1.15ms |  0.5% → 0.3% |   3.6ms → 2.5ms | 35 → 29 |          0.1ms |  0.4ms → 0.2ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail`  |
|  -30.6% | -1.13ms |  0.5% → 0.3% |   3.7ms → 2.6ms | 38 → 32 |          0.1ms |  0.4ms → 0.2ms | `Evacuator::EvacuatePage`                      |
|  -30.5% | -1.11ms |  0.5% → 0.3% |   3.7ms → 2.5ms | 38 → 32 |          0.1ms |  0.4ms → 0.2ms | `FullEvacuator::RawEvacuatePage`               |
|  -34.7% | -0.19ms | 0.1% → <0.1% |   0.5ms → 0.4ms | 37 → 40 | 14.6µs → 8.8µs | 0.1ms → 47.0µs | `RememberedSetUpdatingItem::Process`           |
| removed | -0.10ms | <0.1% → 0.0% |     0.1ms → 0ms |   1 → 0 |    0.1ms → 0ms |    0.1ms → 0ms | `V8.GC_MC_BACKGROUND_EVACUATE_UPDATE_POINTERS` |

##### Garbage collection pause

| Change |    Delta |            % |        CPU time | Count |           Mean |             Max | Span                                                    |
| -----: | -------: | -----------: | --------------: | ----: | -------------: | --------------: | ------------------------------------------------------- |
| -57.3% |  -0.39ms | 0.1% → <0.1% |   0.7ms → 0.3ms |     1 |  0.7ms → 0.3ms |   0.7ms → 0.3ms | `V8.GC_MC_INCREMENTAL_START`                            |
| -91.3% |  -0.29ms |        <0.1% |  0.3ms → 28.0µs |     3 |  0.1ms → 9.3µs |  0.3ms → 24.0µs | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING`          |
| -73.3% |  -0.25ms |        <0.1% |   0.3ms → 0.1ms |     1 |  0.3ms → 0.1ms |   0.3ms → 0.1ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`                   |
| -46.2% |  -0.22ms | 0.1% → <0.1% |   0.5ms → 0.3ms |     1 |  0.5ms → 0.3ms |   0.5ms → 0.3ms | `V8.GC_MC_MARK`                                         |
| -18.5% |  -0.09ms |         0.1% |   0.5ms → 0.4ms |     1 |  0.5ms → 0.4ms |   0.5ms → 0.4ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_SLOTS_MAIN`          |
| -19.1% |  -0.09ms | 0.1% → <0.1% |   0.5ms → 0.4ms |     1 |  0.5ms → 0.4ms |   0.5ms → 0.4ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_PARALLEL`            |
|  -8.9% |  -0.09ms |         0.1% |   1.0ms → 0.9ms |     1 |  1.0ms → 0.9ms |   1.0ms → 0.9ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS`                     |
| -16.1% |  -0.08ms |         0.1% |   0.5ms → 0.4ms |     9 | 0.1ms → 48.2µs |   0.2ms → 0.1ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`                     |
| -31.4% |  -0.07ms |        <0.1% |           0.2ms |     3 |          0.1ms |           0.1ms | `V8.GC_MC_MARK_ROOTS`                                   |
| -30.6% |  -0.06ms |        <0.1% |   0.2ms → 0.1ms |     1 |  0.2ms → 0.1ms |   0.2ms → 0.1ms | `V8.GC_MC_CLEAR_WEAK_REFERENCES_TRIVIAL`                |
| -36.6% | -45.00µs |        <0.1% |           0.1ms |    11 | 11.2µs → 7.1µs |  0.1ms → 18.0µs | `V8.GC_TIME_TO_SAFEPOINT`                               |
| -77.8% | -42.00µs |        <0.1% |  0.1ms → 12.0µs |     1 | 0.1ms → 12.0µs |  0.1ms → 12.0µs | `V8.GC_MC_PROLOGUE`                                     |
|  -5.7% | -14.00µs |        <0.1% |           0.2ms |     1 |          0.2ms |           0.2ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_POINTER_TABLES`      |
|  -3.2% | -14.00µs |         0.1% |           0.4ms |     8 |          0.1ms |           0.1ms | `V8.GC_MC_CLEAR_STRING_TABLE`                           |
| -40.9% |  -9.00µs |        <0.1% | 22.0µs → 13.0µs |     2 | 11.0µs → 6.5µs | 17.0µs → 10.0µs | `V8.GC_MC_MARK_EMBEDDER_PROLOGUE`                       |
| -46.7% |  -7.00µs |        <0.1% |  15.0µs → 8.0µs |     9 |  1.7µs → 0.9µs |   5.0µs → 2.0µs | `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_IDENTIFY` |
| -45.5% |  -5.00µs |        <0.1% |  11.0µs → 6.0µs |     1 | 11.0µs → 6.0µs |  11.0µs → 6.0µs | `V8.GC_MC_MARK_RETAIN_MAPS`                             |
| -50.0% |  -3.00µs |        <0.1% |   6.0µs → 3.0µs |    10 |  0.6µs → 0.3µs |           1.0µs | `V8.GC_HEAP_DUMP_STATISTICS`                            |
| -37.5% |  -3.00µs |        <0.1% |   8.0µs → 5.0µs |     1 |  8.0µs → 5.0µs |   8.0µs → 5.0µs | `V8.GC_MC_CLEAR_SWEEP_CODE_POINTER_TABLE`               |
| -25.0% |  -2.00µs |        <0.1% |   8.0µs → 6.0µs |    10 |  0.8µs → 0.6µs |   2.0µs → 1.0µs | `V8.GC_HEAP_EXTERNAL_EPILOGUE`                          |

### Count

#### Regressions

Thread spans with the largest increase in occurrences recorded. Categories account for at least 1.0% of self time on the base or the current side.

|  Change | Delta |            % |     Count | Span                                    |
| ------: | ----: | -----------: | --------: | --------------------------------------- |
| +400.0% |   +20 | <0.1% → 0.1% |    5 → 25 | `V8.GCIncrementalMarking`               |
| +400.0% |   +20 | <0.1% → 0.1% |    5 → 25 | `V8.GC_MC_INCREMENTAL`                  |
| +400.0% |   +20 | <0.1% → 0.1% |    5 → 25 | `V8.GC_MC_INCREMENTAL_EMBEDDER_TRACING` |
| +333.3% |   +20 | <0.1% → 0.1% |    6 → 26 | `Major concurrent marking rescheduled`  |
|   +3.4% |   +19 |  1.1% → 1.2% | 559 → 578 | `V8.DeoptimizeCode`                     |
|  +38.5% |    +5 |        <0.1% |   13 → 18 | `V8.GC_MC_BACKGROUND_MARKING`           |
|  +38.5% |    +5 |        <0.1% |   13 → 18 | `ConcurrentMarking::RunMajor Finished`  |
|   +8.1% |    +3 |         0.1% |   37 → 40 | `RememberedSetUpdatingItem::Process`    |
| +100.0% |    +2 |        <0.1% |     2 → 4 | `LiveObjectVisitor::VisitMarkedObjects` |
|  +14.3% |    +1 |        <0.1% |     7 → 8 | `V8.GC_MC_SWEEP`                        |
|  +10.0% |    +1 |        <0.1% |   10 → 11 | `V8.GC_BACKGROUND_SAFEPOINT`            |

##### Compilation

| Change | Delta |           % |     Count | Span                |
| -----: | ----: | ----------: | --------: | ------------------- |
|  +3.4% |   +19 | 1.1% → 1.2% | 559 → 578 | `V8.DeoptimizeCode` |

##### Garbage collection

|  Change | Delta |            % |   Count | Span                                    |
| ------: | ----: | -----------: | ------: | --------------------------------------- |
| +333.3% |   +20 | <0.1% → 0.1% |  6 → 26 | `Major concurrent marking rescheduled`  |
|  +38.5% |    +5 |        <0.1% | 13 → 18 | `V8.GC_MC_BACKGROUND_MARKING`           |
|  +38.5% |    +5 |        <0.1% | 13 → 18 | `ConcurrentMarking::RunMajor Finished`  |
|   +8.1% |    +3 |         0.1% | 37 → 40 | `RememberedSetUpdatingItem::Process`    |
| +100.0% |    +2 |        <0.1% |   2 → 4 | `LiveObjectVisitor::VisitMarkedObjects` |
|  +10.0% |    +1 |        <0.1% | 10 → 11 | `V8.GC_BACKGROUND_SAFEPOINT`            |

##### Garbage collection pause

|  Change | Delta |            % |  Count | Span                                    |
| ------: | ----: | -----------: | -----: | --------------------------------------- |
| +400.0% |   +20 | <0.1% → 0.1% | 5 → 25 | `V8.GCIncrementalMarking`               |
| +400.0% |   +20 | <0.1% → 0.1% | 5 → 25 | `V8.GC_MC_INCREMENTAL`                  |
| +400.0% |   +20 | <0.1% → 0.1% | 5 → 25 | `V8.GC_MC_INCREMENTAL_EMBEDDER_TRACING` |
|  +14.3% |    +1 |        <0.1% |  7 → 8 | `V8.GC_MC_SWEEP`                        |

#### Improvements

Thread spans with the largest decrease in occurrences recorded. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |  Delta |           % |         Count | Span                                       |
| ------: | -----: | ----------: | ------------: | ------------------------------------------ |
| removed | -1,315 | 2.7% → 0.0% |     1,315 → 0 | `V8.Maglev.PhiUntagging`                   |
|  -39.9% |   -270 | 1.4% → 0.9% |     676 → 406 | `V8.MaglevTask`                            |
|  -15.4% |   -221 | 2.9% → 2.6% | 1,431 → 1,210 | `V8.HandleInterrupts`                      |
|  -15.2% |   -215 | 2.9% → 2.6% | 1,417 → 1,202 | `V8.StackGuard`                            |
|  -14.2% |   -167 | 2.4% → 2.1% | 1,173 → 1,006 | `V8.FinalizeMaglevConcurrentCompilation`   |
|   -4.3% |    -68 |        3.2% | 1,570 → 1,502 | `V8.MarkCandidatesForOptimization`         |
|   -1.8% |    -67 | 7.5% → 7.7% | 3,697 → 3,630 | `V8.BytecodeBudgetInterrupt`               |
|  -25.6% |    -44 |        0.3% |     172 → 128 | `V8.FinalizeBaselineConcurrentCompilation` |
|   -0.7% |    -26 | 7.7% → 8.1% | 3,806 → 3,780 | `FlushInstructionCache`                    |
|   -1.7% |    -22 | 2.7% → 2.8% | 1,318 → 1,296 | `V8.MaglevConcurrentPrepare`               |
|   -1.4% |    -19 | 2.7% → 2.8% | 1,315 → 1,296 | `V8.MaglevConcurrentFinalize`              |
|   -1.4% |    -19 | 2.7% → 2.8% | 1,315 → 1,296 | `V8.Maglev.CodeGeneration`                 |
|   -1.4% |    -19 | 2.7% → 2.8% | 1,315 → 1,296 | `V8.Maglev.CommittingDependencies`         |
|   -1.4% |    -19 | 2.7% → 2.8% | 1,315 → 1,296 | `V8.MaglevBackground`                      |
|   -1.4% |    -19 | 2.7% → 2.8% | 1,315 → 1,296 | `V8.Maglev.GraphBuilding`                  |
|   -1.4% |    -19 | 2.7% → 2.8% | 1,315 → 1,296 | `V8.Maglev.DeadCodeMarking`                |
|   -1.4% |    -19 | 2.7% → 2.8% | 1,315 → 1,296 | `V8.Maglev.NodeProcessing`                 |
|   -1.4% |    -19 | 2.7% → 2.8% | 1,315 → 1,296 | `V8.Maglev.RegisterAllocation`             |
|   -1.4% |    -19 | 2.7% → 2.8% | 1,315 → 1,296 | `V8.Maglev.CodeAssembly`                   |
|   -1.4% |    -19 | 2.7% → 2.8% | 1,315 → 1,296 | `V8.MaglevDestructBackground`              |

##### Compilation

|  Change |  Delta |           % |         Count | Span                                       |
| ------: | -----: | ----------: | ------------: | ------------------------------------------ |
| removed | -1,315 | 2.7% → 0.0% |     1,315 → 0 | `V8.Maglev.PhiUntagging`                   |
|  -39.9% |   -270 | 1.4% → 0.9% |     676 → 406 | `V8.MaglevTask`                            |
|  -14.2% |   -167 | 2.4% → 2.1% | 1,173 → 1,006 | `V8.FinalizeMaglevConcurrentCompilation`   |
|   -4.3% |    -68 |        3.2% | 1,570 → 1,502 | `V8.MarkCandidatesForOptimization`         |
|  -25.6% |    -44 |        0.3% |     172 → 128 | `V8.FinalizeBaselineConcurrentCompilation` |
|   -0.7% |    -26 | 7.7% → 8.1% | 3,806 → 3,780 | `FlushInstructionCache`                    |
|   -1.7% |    -22 | 2.7% → 2.8% | 1,318 → 1,296 | `V8.MaglevConcurrentPrepare`               |
|   -1.4% |    -19 | 2.7% → 2.8% | 1,315 → 1,296 | `V8.MaglevConcurrentFinalize`              |
|   -1.4% |    -19 | 2.7% → 2.8% | 1,315 → 1,296 | `V8.Maglev.CodeGeneration`                 |
|   -1.4% |    -19 | 2.7% → 2.8% | 1,315 → 1,296 | `V8.Maglev.CommittingDependencies`         |
|   -1.4% |    -19 | 2.7% → 2.8% | 1,315 → 1,296 | `V8.MaglevBackground`                      |
|   -1.4% |    -19 | 2.7% → 2.8% | 1,315 → 1,296 | `V8.Maglev.GraphBuilding`                  |
|   -1.4% |    -19 | 2.7% → 2.8% | 1,315 → 1,296 | `V8.Maglev.DeadCodeMarking`                |
|   -1.4% |    -19 | 2.7% → 2.8% | 1,315 → 1,296 | `V8.Maglev.NodeProcessing`                 |
|   -1.4% |    -19 | 2.7% → 2.8% | 1,315 → 1,296 | `V8.Maglev.RegisterAllocation`             |
|   -1.4% |    -19 | 2.7% → 2.8% | 1,315 → 1,296 | `V8.Maglev.CodeAssembly`                   |
|   -1.4% |    -19 | 2.7% → 2.8% | 1,315 → 1,296 | `V8.MaglevDestructBackground`              |
|  -12.0% |    -12 |        0.2% |      100 → 88 | `V8.TurbofanTask`                          |
|   -2.6% |     -9 |        0.7% |     351 → 342 | `V8.Maglev.Truncation`                     |
|   -6.5% |     -8 | 0.3% → 0.2% |     124 → 116 | `V8.OptimizeCode`                          |

##### Script

| Change | Delta |           % |         Count | Span                                       |
| -----: | ----: | ----------: | ------------: | ------------------------------------------ |
| -15.4% |  -221 | 2.9% → 2.6% | 1,431 → 1,210 | `V8.HandleInterrupts`                      |
| -15.2% |  -215 | 2.9% → 2.6% | 1,417 → 1,202 | `V8.StackGuard`                            |
|  -1.8% |   -67 | 7.5% → 7.7% | 3,697 → 3,630 | `V8.BytecodeBudgetInterrupt`               |
|  -0.4% |    -1 |        0.5% |     230 → 229 | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### Garbage collection

|  Change | Delta |            % |   Count | Span                                           |
| ------: | ----: | -----------: | ------: | ---------------------------------------------- |
|  -19.5% |    -8 |         0.1% | 41 → 33 | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
|  -70.0% |    -7 |        <0.1% |  10 → 3 | `V8.GC_MC_BACKGROUND_SWEEPING`                 |
|  -15.8% |    -6 |         0.1% | 38 → 32 | `Evacuator::EvacuatePage`                      |
|  -15.8% |    -6 |         0.1% | 38 → 32 | `FullEvacuator::RawEvacuatePage`               |
|  -17.1% |    -6 |         0.1% | 35 → 29 | `LiveObjectVisitor::VisitMarkedObjectsNoFail`  |
| removed |    -3 | <0.1% → 0.0% |   3 → 0 | `V8.GC_MC_BACKGROUND_EVACUATE_COPY`            |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `V8.GC_MC_BACKGROUND_EVACUATE_UPDATE_POINTERS` |

##### Garbage collection pause

|  Change | Delta |            % | Count | Span                                     |
| ------: | ----: | -----------: | ----: | ---------------------------------------- |
| removed |    -1 | <0.1% → 0.0% | 1 → 0 | `V8.GC_MC_CLEAR_STRING_FORWARDING_TABLE` |

## Most frequent instants

### Count

No instant differed in occurrences recorded.

## Gauges

Gauges with the largest relative change in their last reading. Means are weighted by how long each level lasted.

| Gauge                         | Change |      Delta | Readings |                                       Min |                Mean |                                       Max |    First |                Last | Trend                                         |
| ----------------------------- | -----: | ---------: | -------: | ----------------------------------------: | ------------------: | ----------------------------------------: | -------: | ------------------: | --------------------------------------------- |
| `Heap used after collection`  |  +6.2% | +1.324 MiB |       10 | 12.5 MiB at 107.9ms → 12.5 MiB at 130.2ms | 24.2 MiB → 24.1 MiB | 38.6 MiB at 529.0ms → 38.6 MiB at 612.3ms | 12.5 MiB | 21.4 MiB → 22.7 MiB | `···▁▁▁▂▂▃▃▄▅▅▇▇██▃▃▃ → ···▁▁▁▂▂▃▃▄▅▅▅▇▇██▄▄` |
| `Heap used before collection` |  -4.3% | -2.094 MiB |       10 | 13.2 MiB at 107.3ms → 13.2 MiB at 129.5ms |   28.1 MiB → 28 MiB | 48.7 MiB at 595.3ms → 46.6 MiB at 674.0ms | 13.2 MiB | 48.7 MiB → 46.6 MiB | `···▁▁▁▂▂▃▃▄▄▄▇▇▇▇███ → ···▁▁▁▂▂▃▃▄▅▅▅▇▇▇███` |
