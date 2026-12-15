# Trace

Recorded 45,578 events over 7.31s.

| Category                 |     % |    Time |  Count |
| ------------------------ | ----: | ------: | -----: |
| Garbage collection       | 40.0% |   2.92s |  2,051 |
| Garbage collection pause | 17.6% |   1.29s |  9,418 |
| Script                   |  2.7% | 193.8ms | 12,932 |
| I/O                      |  1.8% | 129.6ms | 19,552 |
| Compilation              |  0.2% |  13.0ms |  1,541 |
| Other                    | <0.1% |   3.4ms |     84 |

## Threads

Threads with the most time in spans.

|     % |  Time |  Count | Thread                 |
| ----: | ----: | -----: | ---------------------- |
| 39.9% | 2.92s |  1,661 | `PlatformWorkerThread` |
| 22.3% | 1.63s | 43,790 | `JavaScriptMainThread` |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|     % |    Time |  Count |   Mean |    Max | Span                                           |
| ----: | ------: | -----: | -----: | -----: | ---------------------------------------------- |
| 13.0% | 947.3ms |    209 |  4.5ms | 24.1ms | `V8.GC_BACKGROUND_UNPARK`                      |
| 10.8% | 788.1ms |  1,106 |  0.7ms |  6.6ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
| 10.2% | 748.9ms |    126 |  5.9ms | 28.7ms | `V8.GC_BACKGROUND_SAFEPOINT`                   |
|  7.9% | 580.8ms |    389 |  1.5ms | 18.6ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`            |
|  5.3% | 387.4ms |     15 | 25.8ms | 82.0ms | `V8.GC_MC_BACKGROUND_MARKING`                  |
|  3.5% | 253.4ms |    358 |  0.7ms |  5.2ms | `V8.GC_SCAVENGER_SCAVENGE`                     |
|  2.7% | 198.9ms |    358 |  0.6ms | 13.9ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`      |
|  1.4% | 100.1ms |  2,524 | 39.7µs |  5.8ms | `V8.HandleInterrupts`                          |
|  0.9% |  63.8ms |  7,319 |  8.7µs |  3.7ms | `V8.BytecodeBudgetInterrupt`                   |
|  0.8% |  58.2ms |    363 |  0.2ms |  9.4ms | `V8.GC_TIME_TO_SAFEPOINT`                      |
|  0.8% |  55.8ms |    358 |  0.2ms | 16.3ms | `MinorGC`                                      |
|  0.7% |  50.2ms |  1,488 | 33.7µs |  0.2ms | `fs.sync.open`                                 |
|  0.6% |  44.7ms | 13,276 |  3.4µs |  3.2ms | `fs.sync.stat`                                 |
|  0.6% |  42.3ms |     11 |  3.8ms | 10.1ms | `V8.GC_MC_BACKGROUND_SWEEPING`                 |
|  0.4% |  27.5ms |    358 |  0.1ms |  0.6ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`               |
|  0.4% |  26.5ms |    358 |  0.1ms | 18.0ms | `V8.GCScavenger`                               |
|  0.3% |  20.5ms |  1,487 | 13.8µs |  6.7ms | `fs.sync.read`                                 |
|  0.2% |  17.4ms |  2,506 |  7.0µs |  3.3ms | `V8.StackGuard`                                |
|  0.2% |  13.0ms |  1,541 |  8.4µs |  0.1ms | `V8.DeoptimizeCode`                            |
|  0.2% |  12.4ms |    535 | 23.1µs |  2.9ms | `V8.BytecodeBudgetInterruptWithStackCheck`     |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection

|     % |    Time | Count |   Mean |    Max | Span                                            |
| ----: | ------: | ----: | -----: | -----: | ----------------------------------------------- |
| 13.0% | 947.3ms |   209 |  4.5ms | 24.1ms | `V8.GC_BACKGROUND_UNPARK`                       |
| 10.8% | 788.1ms | 1,106 |  0.7ms |  6.6ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL`  |
| 10.2% | 748.9ms |   126 |  5.9ms | 28.7ms | `V8.GC_BACKGROUND_SAFEPOINT`                    |
|  5.3% | 387.4ms |    15 | 25.8ms | 82.0ms | `V8.GC_MC_BACKGROUND_MARKING`                   |
|  0.6% |  42.3ms |    11 |  3.8ms | 10.1ms | `V8.GC_MC_BACKGROUND_SWEEPING`                  |
|  0.1% |   4.4ms |    31 |  0.1ms |  0.8ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail`   |
| <0.1% |   1.9ms |    25 |  0.1ms |  0.6ms | `V8.GCDeoptMarkedAllocationSites`               |
| <0.1% |   0.7ms |     2 |  0.4ms |  0.4ms | `MarkCompactCollector::EvacuatePagesInParallel` |
| <0.1% |   0.5ms |    53 |  9.5µs | 26.0µs | `V8.GC_BACKGROUND_YOUNG_ARRAY_BUFFER_SWEEP`     |
| <0.1% |   0.4ms |   358 |  1.0µs | 12.0µs | `Parallel scavenge started`                     |
| <0.1% |   0.3ms |    53 |  6.1µs | 33.0µs | `V8.GC_MINOR_MS_BACKGROUND_SWEEPING`            |
| <0.1% |   0.3ms |   301 |  0.9µs |  5.0µs | `Major concurrent marking rescheduled`          |
| <0.1% |   0.1ms |    66 |  2.1µs | 13.0µs | `RememberedSetUpdatingItem::Process`            |
| <0.1% |   0.1ms |    31 |  3.1µs |  9.0µs | `FullEvacuator::RawEvacuatePage`                |
| <0.1% |   0.1ms |    31 |  2.5µs |  5.0µs | `Evacuator::EvacuatePage`                       |
| <0.1% |   0.1ms |     4 | 17.3µs | 31.0µs | `V8.GC_MC_BACKGROUND_EVACUATE_COPY`             |
| <0.1% |  30.0µs |     2 | 15.0µs | 24.0µs | `V8.GC_BACKGROUND_FULL_ARRAY_BUFFER_SWEEP`      |
| <0.1% |  16.0µs |     2 |  8.0µs |  9.0µs | `V8.GCHandleGCRequest`                          |
| <0.1% |  15.0µs |     1 | 15.0µs | 15.0µs | `Major concurrent marking paused`               |
| <0.1% |   5.0µs |     3 |  1.7µs |  2.0µs | `Major concurrent marking started`              |

##### Garbage collection pause

|     % |    Time | Count |   Mean |    Max | Span                                                    |
| ----: | ------: | ----: | -----: | -----: | ------------------------------------------------------- |
|  7.9% | 580.8ms |   389 |  1.5ms | 18.6ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`                     |
|  3.5% | 253.4ms |   358 |  0.7ms |  5.2ms | `V8.GC_SCAVENGER_SCAVENGE`                              |
|  2.7% | 198.9ms |   358 |  0.6ms | 13.9ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`               |
|  0.8% |  58.2ms |   363 |  0.2ms |  9.4ms | `V8.GC_TIME_TO_SAFEPOINT`                               |
|  0.8% |  55.8ms |   358 |  0.2ms | 16.3ms | `MinorGC`                                               |
|  0.4% |  27.5ms |   358 |  0.1ms |  0.6ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`                        |
|  0.4% |  26.5ms |   358 |  0.1ms | 18.0ms | `V8.GCScavenger`                                        |
|  0.2% |  11.4ms |     2 |  5.7ms | 10.7ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL_JOIN`              |
|  0.1% |  10.2ms |   358 | 28.6µs |  1.9ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`                     |
|  0.1% |  10.0ms |   358 | 28.0µs |  0.1ms | `V8.GC_SCAVENGER`                                       |
|  0.1% |   9.2ms |   360 | 25.7µs |  6.7ms | `V8.GC_HEAP_PROLOGUE_SAFEPOINT`                         |
|  0.1% |   8.8ms |   299 | 29.3µs |  2.9ms | `V8.GC_MC_INCREMENTAL`                                  |
|  0.1% |   6.8ms |   358 | 19.0µs |  0.2ms | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`                   |
|  0.1% |   6.0ms |     2 |  3.0ms |  4.5ms | `V8.GC_HEAP_EMBEDDER_TRACING_EPILOGUE`                  |
| <0.1% |   2.8ms |     6 |  0.5ms |  2.4ms | `V8.GC_MC_MARK_ROOTS`                                   |
| <0.1% |   2.3ms |   360 |  6.5µs |  0.1ms | `V8.GC_HEAP_EPILOGUE_SAFEPOINT`                         |
| <0.1% |   1.0ms |   358 |  2.9µs |  0.4ms | `V8.GC_SCAVENGER_SCAVENGE_UPDATE_REFS`                  |
| <0.1% |   1.0ms |   299 |  3.2µs | 34.0µs | `V8.GCIncrementalMarking`                               |
| <0.1% |   0.9ms |    55 | 17.2µs |  0.6ms | `V8.GC_MINOR_MS_FINISH_SWEEP_ARRAY_BUFFERS`             |
| <0.1% |   0.9ms |   358 |  2.6µs | 29.0µs | `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_IDENTIFY` |

##### Script

|    % |    Time | Count |   Mean |   Max | Span                                       |
| ---: | ------: | ----: | -----: | ----: | ------------------------------------------ |
| 1.4% | 100.1ms | 2,524 | 39.7µs | 5.8ms | `V8.HandleInterrupts`                      |
| 0.9% |  63.8ms | 7,319 |  8.7µs | 3.7ms | `V8.BytecodeBudgetInterrupt`               |
| 0.2% |  17.4ms | 2,506 |  7.0µs | 3.3ms | `V8.StackGuard`                            |
| 0.2% |  12.4ms |   535 | 23.1µs | 2.9ms | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### I/O

|     % |   Time |  Count |   Mean |    Max | Span               |
| ----: | -----: | -----: | -----: | -----: | ------------------ |
|  0.7% | 50.2ms |  1,488 | 33.7µs |  0.2ms | `fs.sync.open`     |
|  0.6% | 44.7ms | 13,276 |  3.4µs |  3.2ms | `fs.sync.stat`     |
|  0.3% | 20.5ms |  1,487 | 13.8µs |  6.7ms | `fs.sync.read`     |
|  0.1% |  6.5ms |    280 | 23.3µs |  0.1ms | `fs.sync.realpath` |
| <0.1% |  3.5ms |  1,487 |  2.3µs | 24.0µs | `fs.sync.close`    |
| <0.1% |  2.6ms |  1,487 |  1.8µs | 13.0µs | `fs.sync.fstat`    |
| <0.1% |  1.6ms |     28 |  0.1ms |  0.1ms | `fs.sync.readdir`  |
| <0.1% |  0.1ms |     18 |  4.4µs | 10.0µs | `fs.sync.lstat`    |
| <0.1% |  5.0µs |      1 |  5.0µs |  5.0µs | `fs.sync.readlink` |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`

|      % |    Time | Count |  Mean |    Max | Parent                                    |
| -----: | ------: | ----: | ----: | -----: | ----------------------------------------- |
| 100.0% | 580.8ms |   389 | 1.5ms | 18.6ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |

##### `V8.GC_SCAVENGER_SCAVENGE`

|      % |    Time | Count |  Mean |   Max | Parent            |
| -----: | ------: | ----: | ----: | ----: | ----------------- |
| 100.0% | 253.4ms |   358 | 0.7ms | 5.2ms | `V8.GC_SCAVENGER` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`

|      % |    Time | Count |  Mean |    Max | Parent                     |
| -----: | ------: | ----: | ----: | -----: | -------------------------- |
| 100.0% | 198.9ms |   358 | 0.6ms | 13.9ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.HandleInterrupts`

|     % |   Time | Count |   Mean |   Max | Parent                                     |
| ----: | -----: | ----: | -----: | ----: | ------------------------------------------ |
| 99.3% | 99.4ms | 2,506 | 39.7µs | 5.8ms | `V8.StackGuard`                            |
|  0.1% |  0.1ms |     2 | 43.0µs | 0.1ms | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### `V8.GC_TIME_TO_SAFEPOINT`

|      % |   Time | Count |  Mean |   Max | Parent            |
| -----: | -----: | ----: | ----: | ----: | ----------------- |
| 100.0% | 58.1ms |   358 | 0.2ms | 9.4ms | `V8.GCScavenger`  |
|  <0.1% |  2.0µs |     2 | 1.0µs | 2.0µs | `V8.GCFinalizeMC` |

##### `V8.GC_MC_BACKGROUND_SWEEPING`

|    % |  Time | Count |   Mean |    Max | Parent                                        |
| ---: | ----: | ----: | -----: | -----: | --------------------------------------------- |
| 0.2% | 0.1ms |     3 | 21.3µs | 32.0µs | `LiveObjectVisitor::VisitMarkedObjectsNoFail` |

##### `V8.GC_SCAVENGER_SCAVENGE_ROOTS`

|      % |   Time | Count |  Mean |   Max | Parent                     |
| -----: | -----: | ----: | ----: | ----: | -------------------------- |
| 100.0% | 27.5ms |   358 | 0.1ms | 0.6ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GCScavenger`

|      % |   Time | Count |  Mean |    Max | Parent    |
| -----: | -----: | ----: | ----: | -----: | --------- |
| 100.0% | 26.5ms |   358 | 0.1ms | 18.0ms | `MinorGC` |

##### `V8.DeoptimizeCode`

|     % |  Time | Count |   Mean |   Max | Parent              |
| ----: | ----: | ----: | -----: | ----: | ------------------- |
| 55.3% | 7.2ms |   670 | 10.7µs | 0.1ms | `V8.DeoptimizeCode` |

##### `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL_JOIN`

|      % |   Time | Count |  Mean |    Max | Parent                                |
| -----: | -----: | ----: | ----: | -----: | ------------------------------------- |
| 100.0% | 11.4ms |     2 | 5.7ms | 10.7ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL` |

##### `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`

|      % |   Time | Count |   Mean |   Max | Parent                     |
| -----: | -----: | ----: | -----: | ----: | -------------------------- |
| 100.0% | 10.2ms |   358 | 28.6µs | 1.9ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_SCAVENGER`

|      % |   Time | Count |   Mean |   Max | Parent           |
| -----: | -----: | ----: | -----: | ----: | ---------------- |
| 100.0% | 10.0ms |   358 | 28.0µs | 0.1ms | `V8.GCScavenger` |

##### `V8.GC_HEAP_PROLOGUE_SAFEPOINT`

|      % |  Time | Count |   Mean |   Max | Parent                 |
| -----: | ----: | ----: | -----: | ----: | ---------------------- |
| 100.0% | 9.2ms |   358 | 25.8µs | 6.7ms | `V8.GC_SCAVENGER`      |
|  <0.1% | 3.0µs |     2 |  1.5µs | 2.0µs | `V8.GC_MARK_COMPACTOR` |

##### `V8.GC_MC_INCREMENTAL`

|      % |  Time | Count |   Mean |   Max | Parent                    |
| -----: | ----: | ----: | -----: | ----: | ------------------------- |
| 100.0% | 8.8ms |   299 | 29.3µs | 2.9ms | `V8.GCIncrementalMarking` |

##### `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`

|      % |  Time | Count |   Mean |   Max | Parent                     |
| -----: | ----: | ----: | -----: | ----: | -------------------------- |
| 100.0% | 6.8ms |   358 | 19.0µs | 0.2ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_HEAP_EMBEDDER_TRACING_EPILOGUE`

|      % |  Time | Count |  Mean |   Max | Parent                 |
| -----: | ----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 6.0ms |     2 | 3.0ms | 4.5ms | `V8.GC_MARK_COMPACTOR` |

##### `LiveObjectVisitor::VisitMarkedObjectsNoFail`

|      % |  Time | Count |  Mean |   Max | Parent                           |
| -----: | ----: | ----: | ----: | ----: | -------------------------------- |
| 100.0% | 4.4ms |    31 | 0.1ms | 0.8ms | `FullEvacuator::RawEvacuatePage` |

##### `V8.GC_MC_MARK_ROOTS`

|     % |  Time | Count |  Mean |   Max | Parent                       |
| ----: | ----: | ----: | ----: | ----: | ---------------------------- |
| 89.1% | 2.5ms |     2 | 1.3ms | 2.4ms | `V8.GC_MC_INCREMENTAL_START` |
| 10.9% | 0.3ms |     4 | 0.1ms | 0.2ms | `V8.GC_MC_MARK`              |

##### `V8.GC_HEAP_EPILOGUE_SAFEPOINT`

|     % |  Time | Count |   Mean |    Max | Parent                 |
| ----: | ----: | ----: | -----: | -----: | ---------------------- |
| 97.5% | 2.3ms |   358 |  6.4µs |  0.1ms | `V8.GC_SCAVENGER`      |
|  2.5% | 0.1ms |     2 | 29.5µs | 30.0µs | `V8.GC_MARK_COMPACTOR` |

##### `V8.GCDeoptMarkedAllocationSites`

|      % |  Time | Count |  Mean |   Max | Parent                |
| -----: | ----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 1.9ms |    25 | 0.1ms | 0.6ms | `V8.HandleInterrupts` |

##### `V8.GC_SCAVENGER_SCAVENGE_UPDATE_REFS`

|      % |  Time | Count |  Mean |   Max | Parent                     |
| -----: | ----: | ----: | ----: | ----: | -------------------------- |
| 100.0% | 1.0ms |   358 | 2.9µs | 0.4ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_MINOR_MS_FINISH_SWEEP_ARRAY_BUFFERS`

|      % |  Time | Count |   Mean |   Max | Parent                                |
| -----: | ----: | ----: | -----: | ----: | ------------------------------------- |
| 100.0% | 0.9ms |    55 | 17.2µs | 0.6ms | `V8.GC_SCAVENGER_SWEEP_ARRAY_BUFFERS` |

##### `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_IDENTIFY`

|      % |  Time | Count |  Mean |    Max | Parent                     |
| -----: | ----: | ----: | ----: | -----: | -------------------------- |
| 100.0% | 0.9ms |   358 | 2.6µs | 29.0µs | `V8.GC_SCAVENGER_SCAVENGE` |

##### `MarkCompactCollector::EvacuatePagesInParallel`

|      % |  Time | Count |  Mean |   Max | Parent                   |
| -----: | ----: | ----: | ----: | ----: | ------------------------ |
| 100.0% | 0.7ms |     2 | 0.4ms | 0.4ms | `V8.GC_MC_EVACUATE_COPY` |

##### `Parallel scavenge started`

|      % |  Time | Count |  Mean |    Max | Parent                                    |
| -----: | ----: | ----: | ----: | -----: | ----------------------------------------- |
| 100.0% | 0.4ms |   358 | 1.0µs | 12.0µs | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |

##### `Major concurrent marking rescheduled`

|     % |  Time | Count |  Mean |   Max | Parent                                         |
| ----: | ----: | ----: | ----: | ----: | ---------------------------------------------- |
| 97.7% | 0.3ms |   297 | 0.9µs | 5.0µs | `V8.GC_MC_INCREMENTAL`                         |
|  1.1% | 3.0µs |     2 | 1.5µs | 2.0µs | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`          |
|  1.1% | 3.0µs |     2 | 1.5µs | 2.0µs | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING` |

##### `RememberedSetUpdatingItem::Process`

|      % |  Time | Count |  Mean |    Max | Parent                                       |
| -----: | ----: | ----: | ----: | -----: | -------------------------------------------- |
| 100.0% | 0.1ms |    66 | 2.1µs | 13.0µs | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_PARALLEL` |

##### `FullEvacuator::RawEvacuatePage`

|      % |  Time | Count |  Mean |   Max | Parent                    |
| -----: | ----: | ----: | ----: | ----: | ------------------------- |
| 100.0% | 0.1ms |    31 | 3.1µs | 9.0µs | `Evacuator::EvacuatePage` |

##### `Evacuator::EvacuatePage`

|     % |  Time | Count |  Mean |   Max | Parent                              |
| ----: | ----: | ----: | ----: | ----: | ----------------------------------- |
| 88.2% | 0.1ms |    27 | 2.5µs | 5.0µs | `V8.GC_MC_BACKGROUND_EVACUATE_COPY` |
| 11.8% | 9.0µs |     4 | 2.3µs | 4.0µs | `V8.GC_MC_EVACUATE_COPY_PARALLEL`   |

##### `V8.GCHandleGCRequest`

|      % |   Time | Count |  Mean |   Max | Parent                |
| -----: | -----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 16.0µs |     2 | 8.0µs | 9.0µs | `V8.HandleInterrupts` |

##### `Major concurrent marking paused`

|      % |   Time | Count |   Mean |    Max | Parent                     |
| -----: | -----: | ----: | -----: | -----: | -------------------------- |
| 100.0% | 15.0µs |     1 | 15.0µs | 15.0µs | `V8.GC_SCAVENGER_SCAVENGE` |

##### `Major concurrent marking started`

|     % |  Time | Count |  Mean |   Max | Parent                       |
| ----: | ----: | ----: | ----: | ----: | ---------------------------- |
| 60.0% | 3.0µs |     2 | 1.5µs | 2.0µs | `V8.GC_MC_INCREMENTAL_START` |
| 40.0% | 2.0µs |     1 | 2.0µs | 2.0µs | `V8.GC_SCAVENGER_SCAVENGE`   |

### Total time

Thread spans with the most time, including child spans.

|     % |    Time |  Count |   Mean |    Max | Span                                           |
| ----: | ------: | -----: | -----: | -----: | ---------------------------------------------- |
| 17.1% |   1.25s |    358 |  3.5ms | 25.7ms | `MinorGC`                                      |
| 16.3% |   1.19s |    358 |  3.3ms | 25.1ms | `V8.GCScavenger`                               |
| 15.1% |   1.10s |    358 |  3.1ms | 20.4ms | `V8.GC_SCAVENGER`                              |
| 14.8% |   1.08s |    358 |  3.0ms | 20.4ms | `V8.GC_SCAVENGER_SCAVENGE`                     |
| 13.0% | 947.3ms |    209 |  4.5ms | 24.1ms | `V8.GC_BACKGROUND_UNPARK`                      |
| 10.8% | 788.1ms |  1,106 |  0.7ms |  6.6ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
| 10.7% | 780.1ms |    358 |  2.2ms | 19.8ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`      |
| 10.2% | 748.9ms |    126 |  5.9ms | 28.7ms | `V8.GC_BACKGROUND_SAFEPOINT`                   |
|  7.9% | 580.8ms |    389 |  1.5ms | 18.6ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`            |
|  5.3% | 387.4ms |     15 | 25.8ms | 82.0ms | `V8.GC_MC_BACKGROUND_MARKING`                  |
|  2.0% | 144.0ms |  2,506 |  0.1ms | 15.9ms | `V8.StackGuard`                                |
|  1.7% | 127.2ms |  2,524 |  0.1ms | 15.9ms | `V8.HandleInterrupts`                          |
|  0.9% |  63.8ms |  7,319 |  8.7µs |  3.7ms | `V8.BytecodeBudgetInterrupt`                   |
|  0.8% |  58.2ms |    363 |  0.2ms |  9.4ms | `V8.GC_TIME_TO_SAFEPOINT`                      |
|  0.7% |  50.2ms |  1,488 | 33.7µs |  0.2ms | `fs.sync.open`                                 |
|  0.6% |  44.7ms | 13,276 |  3.4µs |  3.2ms | `fs.sync.stat`                                 |
|  0.6% |  42.3ms |     11 |  3.8ms | 10.1ms | `V8.GC_MC_BACKGROUND_SWEEPING`                 |
|  0.4% |  27.5ms |    358 |  0.1ms |  0.6ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`               |
|  0.3% |  25.2ms |      2 | 12.6ms | 15.9ms | `V8.GCHandleGCRequest`                         |
|  0.3% |  25.2ms |      2 | 12.6ms | 15.8ms | `MajorGC`                                      |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection

|     % |    Time | Count |   Mean |    Max | Span                                            |
| ----: | ------: | ----: | -----: | -----: | ----------------------------------------------- |
| 13.0% | 947.3ms |   209 |  4.5ms | 24.1ms | `V8.GC_BACKGROUND_UNPARK`                       |
| 10.8% | 788.1ms | 1,106 |  0.7ms |  6.6ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL`  |
| 10.2% | 748.9ms |   126 |  5.9ms | 28.7ms | `V8.GC_BACKGROUND_SAFEPOINT`                    |
|  5.3% | 387.4ms |    15 | 25.8ms | 82.0ms | `V8.GC_MC_BACKGROUND_MARKING`                   |
|  0.6% |  42.3ms |    11 |  3.8ms | 10.1ms | `V8.GC_MC_BACKGROUND_SWEEPING`                  |
|  0.3% |  25.2ms |     2 | 12.6ms | 15.9ms | `V8.GCHandleGCRequest`                          |
|  0.1% |   4.7ms |    31 |  0.2ms |  0.8ms | `Evacuator::EvacuatePage`                       |
|  0.1% |   4.6ms |    31 |  0.1ms |  0.8ms | `FullEvacuator::RawEvacuatePage`                |
|  0.1% |   4.5ms |    31 |  0.1ms |  0.8ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail`   |
|  0.1% |   3.7ms |     4 |  0.9ms |  1.0ms | `V8.GC_MC_BACKGROUND_EVACUATE_COPY`             |
| <0.1% |   1.9ms |    25 |  0.1ms |  0.6ms | `V8.GCDeoptMarkedAllocationSites`               |
| <0.1% |   1.8ms |     2 |  0.9ms |  1.4ms | `MarkCompactCollector::EvacuatePagesInParallel` |
| <0.1% |   0.5ms |    53 |  9.5µs | 26.0µs | `V8.GC_BACKGROUND_YOUNG_ARRAY_BUFFER_SWEEP`     |
| <0.1% |   0.4ms |   358 |  1.0µs | 12.0µs | `Parallel scavenge started`                     |
| <0.1% |   0.3ms |    53 |  6.1µs | 33.0µs | `V8.GC_MINOR_MS_BACKGROUND_SWEEPING`            |
| <0.1% |   0.3ms |   301 |  0.9µs |  5.0µs | `Major concurrent marking rescheduled`          |
| <0.1% |   0.1ms |    66 |  2.1µs | 13.0µs | `RememberedSetUpdatingItem::Process`            |
| <0.1% |  30.0µs |     2 | 15.0µs | 24.0µs | `V8.GC_BACKGROUND_FULL_ARRAY_BUFFER_SWEEP`      |
| <0.1% |  15.0µs |     1 | 15.0µs | 15.0µs | `Major concurrent marking paused`               |
| <0.1% |   5.0µs |     3 |  1.7µs |  2.0µs | `Major concurrent marking started`              |

##### Garbage collection pause

|     % |    Time | Count |   Mean |    Max | Span                                       |
| ----: | ------: | ----: | -----: | -----: | ------------------------------------------ |
| 17.1% |   1.25s |   358 |  3.5ms | 25.7ms | `MinorGC`                                  |
| 16.3% |   1.19s |   358 |  3.3ms | 25.1ms | `V8.GCScavenger`                           |
| 15.1% |   1.10s |   358 |  3.1ms | 20.4ms | `V8.GC_SCAVENGER`                          |
| 14.8% |   1.08s |   358 |  3.0ms | 20.4ms | `V8.GC_SCAVENGER_SCAVENGE`                 |
| 10.7% | 780.1ms |   358 |  2.2ms | 19.8ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`  |
|  7.9% | 580.8ms |   389 |  1.5ms | 18.6ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`        |
|  0.8% |  58.2ms |   363 |  0.2ms |  9.4ms | `V8.GC_TIME_TO_SAFEPOINT`                  |
|  0.4% |  27.5ms |   358 |  0.1ms |  0.6ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`           |
|  0.3% |  25.2ms |     2 | 12.6ms | 15.8ms | `MajorGC`                                  |
|  0.3% |  25.0ms |     2 | 12.5ms | 15.8ms | `V8.GCFinalizeMC`                          |
|  0.3% |  25.0ms |     2 | 12.5ms | 15.7ms | `V8.GC_MARK_COMPACTOR`                     |
|  0.2% |  12.7ms |     2 |  6.3ms | 11.0ms | `V8.GC_MC_MARK`                            |
|  0.2% |  11.6ms |     2 |  5.8ms | 10.7ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`      |
|  0.2% |  11.4ms |     2 |  5.7ms | 10.7ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL_JOIN` |
|  0.1% |  10.5ms |   299 | 35.1µs |  2.9ms | `V8.GCIncrementalMarking`                  |
|  0.1% |  10.2ms |   358 | 28.6µs |  1.9ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`        |
|  0.1% |   9.5ms |   299 | 31.9µs |  2.9ms | `V8.GC_MC_INCREMENTAL`                     |
|  0.1% |   9.2ms |   360 | 25.7µs |  6.7ms | `V8.GC_HEAP_PROLOGUE_SAFEPOINT`            |
|  0.1% |   6.8ms |   358 | 19.0µs |  0.2ms | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`      |
|  0.1% |   6.0ms |     2 |  3.0ms |  4.5ms | `V8.GC_HEAP_EMBEDDER_TRACING_EPILOGUE`     |

##### Script

|    % |    Time | Count |   Mean |    Max | Span                                       |
| ---: | ------: | ----: | -----: | -----: | ------------------------------------------ |
| 2.0% | 144.0ms | 2,506 |  0.1ms | 15.9ms | `V8.StackGuard`                            |
| 1.7% | 127.2ms | 2,524 |  0.1ms | 15.9ms | `V8.HandleInterrupts`                      |
| 0.9% |  63.8ms | 7,319 |  8.7µs |  3.7ms | `V8.BytecodeBudgetInterrupt`               |
| 0.2% |  12.5ms |   535 | 23.3µs |  3.0ms | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### I/O

|     % |   Time |  Count |   Mean |    Max | Span               |
| ----: | -----: | -----: | -----: | -----: | ------------------ |
|  0.7% | 50.2ms |  1,488 | 33.7µs |  0.2ms | `fs.sync.open`     |
|  0.6% | 44.7ms | 13,276 |  3.4µs |  3.2ms | `fs.sync.stat`     |
|  0.3% | 20.5ms |  1,487 | 13.8µs |  6.7ms | `fs.sync.read`     |
|  0.1% |  6.5ms |    280 | 23.3µs |  0.1ms | `fs.sync.realpath` |
| <0.1% |  3.5ms |  1,487 |  2.3µs | 24.0µs | `fs.sync.close`    |
| <0.1% |  2.6ms |  1,487 |  1.8µs | 13.0µs | `fs.sync.fstat`    |
| <0.1% |  1.6ms |     28 |  0.1ms |  0.1ms | `fs.sync.readdir`  |
| <0.1% |  0.1ms |     18 |  4.4µs | 10.0µs | `fs.sync.lstat`    |
| <0.1% |  5.0µs |      1 |  5.0µs |  5.0µs | `fs.sync.readlink` |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `MinorGC`

|      % |  Time | Count |  Mean |    Max | Attribute | Value                |
| -----: | ----: | ----: | ----: | -----: | --------- | -------------------- |
| 100.0% | 1.25s |   358 | 3.5ms | 25.7ms | `cause`   | `allocation failure` |

##### `MajorGC`

|      % |   Time | Count |   Mean |    Max | Attribute | Value                                          |
| -----: | -----: | ----: | -----: | -----: | --------- | ---------------------------------------------- |
| 100.0% | 25.2ms |     2 | 12.6ms | 15.8ms | `cause`   | `finalize incremental marking via stack guard` |

##### `FullEvacuator::RawEvacuatePage`

|     % |  Time | Count |  Mean |   Max | Attribute         | Value                |
| ----: | ----: | ----: | ----: | ----: | ----------------- | -------------------- |
| 94.4% | 4.3ms |    29 | 0.1ms | 0.8ms | `evacuation_mode` | `page-new-to-old`    |
|  5.6% | 0.3ms |     2 | 0.1ms | 0.2ms | `evacuation_mode` | `objects-new-to-old` |

#### Attribute amounts

Attribute amounts with the largest contribution to each span's total time.

##### `MinorGC`

|      % |  Time | Count | Attribute   |    Total |     Mean |      Max |
| -----: | ----: | ----: | ----------- | -------: | -------: | -------: |
| 100.0% | 1.25s |   358 | `reclaimed` | 4.11 GiB | 11.8 MiB | 15.6 MiB |

##### `MajorGC`

|      % |   Time | Count | Attribute   |    Total |     Mean |    Max |
| -----: | -----: | ----: | ----------- | -------: | -------: | -----: |
| 100.0% | 25.2ms |     2 | `reclaimed` | 14.3 MiB | 7.17 MiB | 12 MiB |

#### Threads

Threads with the largest contribution to each span's total time.

##### `MinorGC`

|      % |  Time | Count |  Mean |    Max | Thread                 |
| -----: | ----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 1.25s |   358 | 3.5ms | 25.7ms | `JavaScriptMainThread` |

##### `V8.GCScavenger`

|      % |  Time | Count |  Mean |    Max | Thread                 |
| -----: | ----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 1.19s |   358 | 3.3ms | 25.1ms | `JavaScriptMainThread` |

##### `V8.GC_SCAVENGER`

|      % |  Time | Count |  Mean |    Max | Thread                 |
| -----: | ----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 1.10s |   358 | 3.1ms | 20.4ms | `JavaScriptMainThread` |

##### `V8.GC_SCAVENGER_SCAVENGE`

|      % |  Time | Count |  Mean |    Max | Thread                 |
| -----: | ----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 1.08s |   358 | 3.0ms | 20.4ms | `JavaScriptMainThread` |

##### `V8.GC_BACKGROUND_UNPARK`

|      % |    Time | Count |  Mean |    Max | Thread                 |
| -----: | ------: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 947.3ms |   209 | 4.5ms | 24.1ms | `PlatformWorkerThread` |

##### `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL`

|      % |    Time | Count |  Mean |   Max | Thread                 |
| -----: | ------: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 788.1ms | 1,106 | 0.7ms | 6.6ms | `PlatformWorkerThread` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`

|      % |    Time | Count |  Mean |    Max | Thread                 |
| -----: | ------: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 780.1ms |   358 | 2.2ms | 19.8ms | `JavaScriptMainThread` |

##### `V8.GC_BACKGROUND_SAFEPOINT`

|      % |    Time | Count |  Mean |    Max | Thread                 |
| -----: | ------: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 748.9ms |   126 | 5.9ms | 28.7ms | `PlatformWorkerThread` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`

|      % |    Time | Count |  Mean |    Max | Thread                 |
| -----: | ------: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 580.8ms |   389 | 1.5ms | 18.6ms | `JavaScriptMainThread` |

##### `V8.GC_MC_BACKGROUND_MARKING`

|      % |    Time | Count |   Mean |    Max | Thread                 |
| -----: | ------: | ----: | -----: | -----: | ---------------------- |
| 100.0% | 387.4ms |    15 | 25.8ms | 82.0ms | `PlatformWorkerThread` |

##### `V8.StackGuard`

|      % |    Time | Count |  Mean |    Max | Thread                 |
| -----: | ------: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 144.0ms | 2,506 | 0.1ms | 15.9ms | `JavaScriptMainThread` |

##### `V8.HandleInterrupts`

|      % |    Time | Count |  Mean |    Max | Thread                 |
| -----: | ------: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 127.2ms | 2,524 | 0.1ms | 15.9ms | `JavaScriptMainThread` |

##### `V8.BytecodeBudgetInterrupt`

|      % |   Time | Count |  Mean |   Max | Thread                 |
| -----: | -----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 63.8ms | 7,319 | 8.7µs | 3.7ms | `JavaScriptMainThread` |

##### `V8.GC_TIME_TO_SAFEPOINT`

|      % |   Time | Count |  Mean |   Max | Thread                 |
| -----: | -----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 58.2ms |   363 | 0.2ms | 9.4ms | `JavaScriptMainThread` |

##### `fs.sync.open`

|      % |   Time | Count |   Mean |   Max | Thread                 |
| -----: | -----: | ----: | -----: | ----: | ---------------------- |
| 100.0% | 50.2ms | 1,488 | 33.7µs | 0.2ms | `JavaScriptMainThread` |

##### `fs.sync.stat`

|      % |   Time |  Count |  Mean |   Max | Thread                 |
| -----: | -----: | -----: | ----: | ----: | ---------------------- |
| 100.0% | 44.7ms | 13,276 | 3.4µs | 3.2ms | `JavaScriptMainThread` |

##### `V8.GC_MC_BACKGROUND_SWEEPING`

|      % |   Time | Count |  Mean |    Max | Thread                 |
| -----: | -----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 42.3ms |    11 | 3.8ms | 10.1ms | `PlatformWorkerThread` |

##### `V8.GC_SCAVENGER_SCAVENGE_ROOTS`

|      % |   Time | Count |  Mean |   Max | Thread                 |
| -----: | -----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 27.5ms |   358 | 0.1ms | 0.6ms | `JavaScriptMainThread` |

##### `V8.GCHandleGCRequest`

|      % |   Time | Count |   Mean |    Max | Thread                 |
| -----: | -----: | ----: | -----: | -----: | ---------------------- |
| 100.0% | 25.2ms |     2 | 12.6ms | 15.9ms | `JavaScriptMainThread` |

##### `MajorGC`

|      % |   Time | Count |   Mean |    Max | Thread                 |
| -----: | -----: | ----: | -----: | -----: | ---------------------- |
| 100.0% | 25.2ms |     2 | 12.6ms | 15.8ms | `JavaScriptMainThread` |

##### `V8.GCFinalizeMC`

|      % |   Time | Count |   Mean |    Max | Thread                 |
| -----: | -----: | ----: | -----: | -----: | ---------------------- |
| 100.0% | 25.0ms |     2 | 12.5ms | 15.8ms | `JavaScriptMainThread` |

##### `V8.GC_MARK_COMPACTOR`

|      % |   Time | Count |   Mean |    Max | Thread                 |
| -----: | -----: | ----: | -----: | -----: | ---------------------- |
| 100.0% | 25.0ms |     2 | 12.5ms | 15.7ms | `JavaScriptMainThread` |

##### `fs.sync.read`

|      % |   Time | Count |   Mean |   Max | Thread                 |
| -----: | -----: | ----: | -----: | ----: | ---------------------- |
| 100.0% | 20.5ms | 1,487 | 13.8µs | 6.7ms | `JavaScriptMainThread` |

##### `V8.GC_MC_MARK`

|      % |   Time | Count |  Mean |    Max | Thread                 |
| -----: | -----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 12.7ms |     2 | 6.3ms | 11.0ms | `JavaScriptMainThread` |

##### `V8.BytecodeBudgetInterruptWithStackCheck`

|      % |   Time | Count |   Mean |   Max | Thread                 |
| -----: | -----: | ----: | -----: | ----: | ---------------------- |
| 100.0% | 12.5ms |   535 | 23.3µs | 3.0ms | `JavaScriptMainThread` |

##### `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`

|      % |   Time | Count |  Mean |    Max | Thread                 |
| -----: | -----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 11.6ms |     2 | 5.8ms | 10.7ms | `JavaScriptMainThread` |

##### `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL_JOIN`

|      % |   Time | Count |  Mean |    Max | Thread                 |
| -----: | -----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 11.4ms |     2 | 5.7ms | 10.7ms | `JavaScriptMainThread` |

##### `V8.GCIncrementalMarking`

|      % |   Time | Count |   Mean |   Max | Thread                 |
| -----: | -----: | ----: | -----: | ----: | ---------------------- |
| 100.0% | 10.5ms |   299 | 35.1µs | 2.9ms | `JavaScriptMainThread` |

##### `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`

|      % |   Time | Count |   Mean |   Max | Thread                 |
| -----: | -----: | ----: | -----: | ----: | ---------------------- |
| 100.0% | 10.2ms |   358 | 28.6µs | 1.9ms | `JavaScriptMainThread` |

##### `V8.GC_MC_INCREMENTAL`

|      % |  Time | Count |   Mean |   Max | Thread                 |
| -----: | ----: | ----: | -----: | ----: | ---------------------- |
| 100.0% | 9.5ms |   299 | 31.9µs | 2.9ms | `JavaScriptMainThread` |

##### `V8.GC_HEAP_PROLOGUE_SAFEPOINT`

|      % |  Time | Count |   Mean |   Max | Thread                 |
| -----: | ----: | ----: | -----: | ----: | ---------------------- |
| 100.0% | 9.2ms |   360 | 25.7µs | 6.7ms | `JavaScriptMainThread` |

##### `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`

|      % |  Time | Count |   Mean |   Max | Thread                 |
| -----: | ----: | ----: | -----: | ----: | ---------------------- |
| 100.0% | 6.8ms |   358 | 19.0µs | 0.2ms | `JavaScriptMainThread` |

##### `fs.sync.realpath`

|      % |  Time | Count |   Mean |   Max | Thread                 |
| -----: | ----: | ----: | -----: | ----: | ---------------------- |
| 100.0% | 6.5ms |   280 | 23.3µs | 0.1ms | `JavaScriptMainThread` |

##### `V8.GC_HEAP_EMBEDDER_TRACING_EPILOGUE`

|      % |  Time | Count |  Mean |   Max | Thread                 |
| -----: | ----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 6.0ms |     2 | 3.0ms | 4.5ms | `JavaScriptMainThread` |

##### `Evacuator::EvacuatePage`

|     % |  Time | Count |  Mean |   Max | Thread                 |
| ----: | ----: | ----: | ----: | ----: | ---------------------- |
| 77.5% | 3.6ms |    27 | 0.1ms | 0.3ms | `PlatformWorkerThread` |
| 22.5% | 1.1ms |     4 | 0.3ms | 0.8ms | `JavaScriptMainThread` |

##### `FullEvacuator::RawEvacuatePage`

|     % |  Time | Count |  Mean |   Max | Thread                 |
| ----: | ----: | ----: | ----: | ----: | ---------------------- |
| 77.3% | 3.6ms |    27 | 0.1ms | 0.3ms | `PlatformWorkerThread` |
| 22.7% | 1.0ms |     4 | 0.3ms | 0.8ms | `JavaScriptMainThread` |

##### `LiveObjectVisitor::VisitMarkedObjectsNoFail`

|     % |  Time | Count |  Mean |   Max | Thread                 |
| ----: | ----: | ----: | ----: | ----: | ---------------------- |
| 77.1% | 3.5ms |    27 | 0.1ms | 0.3ms | `PlatformWorkerThread` |
| 22.9% | 1.0ms |     4 | 0.3ms | 0.8ms | `JavaScriptMainThread` |

##### `V8.GC_MC_BACKGROUND_EVACUATE_COPY`

|      % |  Time | Count |  Mean |   Max | Thread                 |
| -----: | ----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 3.7ms |     4 | 0.9ms | 1.0ms | `PlatformWorkerThread` |

##### `fs.sync.close`

|      % |  Time | Count |  Mean |    Max | Thread                 |
| -----: | ----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 3.5ms | 1,487 | 2.3µs | 24.0µs | `JavaScriptMainThread` |

##### `fs.sync.fstat`

|      % |  Time | Count |  Mean |    Max | Thread                 |
| -----: | ----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 2.6ms | 1,487 | 1.8µs | 13.0µs | `JavaScriptMainThread` |

##### `V8.GCDeoptMarkedAllocationSites`

|      % |  Time | Count |  Mean |   Max | Thread                 |
| -----: | ----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 1.9ms |    25 | 0.1ms | 0.6ms | `JavaScriptMainThread` |

##### `MarkCompactCollector::EvacuatePagesInParallel`

|      % |  Time | Count |  Mean |   Max | Thread                 |
| -----: | ----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 1.8ms |     2 | 0.9ms | 1.4ms | `JavaScriptMainThread` |

##### `fs.sync.readdir`

|      % |  Time | Count |  Mean |   Max | Thread                 |
| -----: | ----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 1.6ms |    28 | 0.1ms | 0.1ms | `JavaScriptMainThread` |

##### `V8.GC_BACKGROUND_YOUNG_ARRAY_BUFFER_SWEEP`

|      % |  Time | Count |  Mean |    Max | Thread                 |
| -----: | ----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 0.5ms |    53 | 9.5µs | 26.0µs | `PlatformWorkerThread` |

##### `Parallel scavenge started`

|      % |  Time | Count |  Mean |    Max | Thread                 |
| -----: | ----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 0.4ms |   358 | 1.0µs | 12.0µs | `JavaScriptMainThread` |

##### `V8.GC_MINOR_MS_BACKGROUND_SWEEPING`

|      % |  Time | Count |  Mean |    Max | Thread                 |
| -----: | ----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 0.3ms |    53 | 6.1µs | 33.0µs | `PlatformWorkerThread` |

##### `Major concurrent marking rescheduled`

|      % |  Time | Count |  Mean |   Max | Thread                 |
| -----: | ----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 0.3ms |   301 | 0.9µs | 5.0µs | `JavaScriptMainThread` |

##### `RememberedSetUpdatingItem::Process`

|      % |  Time | Count |  Mean |    Max | Thread                 |
| -----: | ----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 0.1ms |    66 | 2.1µs | 13.0µs | `JavaScriptMainThread` |

##### `fs.sync.lstat`

|      % |  Time | Count |  Mean |    Max | Thread                 |
| -----: | ----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 0.1ms |    18 | 4.4µs | 10.0µs | `JavaScriptMainThread` |

##### `V8.GC_BACKGROUND_FULL_ARRAY_BUFFER_SWEEP`

|      % |   Time | Count |   Mean |    Max | Thread                 |
| -----: | -----: | ----: | -----: | -----: | ---------------------- |
| 100.0% | 30.0µs |     2 | 15.0µs | 24.0µs | `PlatformWorkerThread` |

##### `Major concurrent marking paused`

|      % |   Time | Count |   Mean |    Max | Thread                 |
| -----: | -----: | ----: | -----: | -----: | ---------------------- |
| 100.0% | 15.0µs |     1 | 15.0µs | 15.0µs | `JavaScriptMainThread` |

##### `Major concurrent marking started`

|      % |  Time | Count |  Mean |   Max | Thread                 |
| -----: | ----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 5.0µs |     3 | 1.7µs | 2.0µs | `JavaScriptMainThread` |

##### `fs.sync.readlink`

|      % |  Time | Count |  Mean |   Max | Thread                 |
| -----: | ----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 5.0µs |     1 | 5.0µs | 5.0µs | `JavaScriptMainThread` |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `V8.GCScavenger`

|      % |  Time | Count |  Mean |    Max | Parent    |
| -----: | ----: | ----: | ----: | -----: | --------- |
| 100.0% | 1.19s |   358 | 3.3ms | 25.1ms | `MinorGC` |

##### `V8.GC_SCAVENGER`

|      % |  Time | Count |  Mean |    Max | Parent           |
| -----: | ----: | ----: | ----: | -----: | ---------------- |
| 100.0% | 1.10s |   358 | 3.1ms | 20.4ms | `V8.GCScavenger` |

##### `V8.GC_SCAVENGER_SCAVENGE`

|      % |  Time | Count |  Mean |    Max | Parent            |
| -----: | ----: | ----: | ----: | -----: | ----------------- |
| 100.0% | 1.08s |   358 | 3.0ms | 20.4ms | `V8.GC_SCAVENGER` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`

|      % |    Time | Count |  Mean |    Max | Parent                     |
| -----: | ------: | ----: | ----: | -----: | -------------------------- |
| 100.0% | 780.1ms |   358 | 2.2ms | 19.8ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`

|      % |    Time | Count |  Mean |    Max | Parent                                    |
| -----: | ------: | ----: | ----: | -----: | ----------------------------------------- |
| 100.0% | 580.8ms |   389 | 1.5ms | 18.6ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |

##### `V8.HandleInterrupts`

|     % |    Time | Count |   Mean |    Max | Parent                                     |
| ----: | ------: | ----: | -----: | -----: | ------------------------------------------ |
| 99.4% | 126.5ms | 2,506 |  0.1ms | 15.9ms | `V8.StackGuard`                            |
|  0.1% |   0.1ms |     2 | 43.0µs |  0.1ms | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### `V8.GC_TIME_TO_SAFEPOINT`

|      % |   Time | Count |  Mean |   Max | Parent            |
| -----: | -----: | ----: | ----: | ----: | ----------------- |
| 100.0% | 58.1ms |   358 | 0.2ms | 9.4ms | `V8.GCScavenger`  |
|  <0.1% |  2.0µs |     2 | 1.0µs | 2.0µs | `V8.GCFinalizeMC` |

##### `V8.GC_MC_BACKGROUND_SWEEPING`

|    % |  Time | Count |   Mean |    Max | Parent                                        |
| ---: | ----: | ----: | -----: | -----: | --------------------------------------------- |
| 0.2% | 0.1ms |     3 | 21.3µs | 32.0µs | `LiveObjectVisitor::VisitMarkedObjectsNoFail` |

##### `V8.GC_SCAVENGER_SCAVENGE_ROOTS`

|      % |   Time | Count |  Mean |   Max | Parent                     |
| -----: | -----: | ----: | ----: | ----: | -------------------------- |
| 100.0% | 27.5ms |   358 | 0.1ms | 0.6ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GCHandleGCRequest`

|      % |   Time | Count |   Mean |    Max | Parent                |
| -----: | -----: | ----: | -----: | -----: | --------------------- |
| 100.0% | 25.2ms |     2 | 12.6ms | 15.9ms | `V8.HandleInterrupts` |

##### `MajorGC`

|      % |   Time | Count |   Mean |    Max | Parent                 |
| -----: | -----: | ----: | -----: | -----: | ---------------------- |
| 100.0% | 25.2ms |     2 | 12.6ms | 15.8ms | `V8.GCHandleGCRequest` |

##### `V8.GCFinalizeMC`

|      % |   Time | Count |   Mean |    Max | Parent    |
| -----: | -----: | ----: | -----: | -----: | --------- |
| 100.0% | 25.0ms |     2 | 12.5ms | 15.8ms | `MajorGC` |

##### `V8.GC_MARK_COMPACTOR`

|      % |   Time | Count |   Mean |    Max | Parent            |
| -----: | -----: | ----: | -----: | -----: | ----------------- |
| 100.0% | 25.0ms |     2 | 12.5ms | 15.7ms | `V8.GCFinalizeMC` |

##### `V8.GC_MC_MARK`

|      % |   Time | Count |  Mean |    Max | Parent                 |
| -----: | -----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 12.7ms |     2 | 6.3ms | 11.0ms | `V8.GC_MARK_COMPACTOR` |

##### `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`

|      % |   Time | Count |  Mean |    Max | Parent          |
| -----: | -----: | ----: | ----: | -----: | --------------- |
| 100.0% | 11.6ms |     2 | 5.8ms | 10.7ms | `V8.GC_MC_MARK` |

##### `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL_JOIN`

|      % |   Time | Count |  Mean |    Max | Parent                                |
| -----: | -----: | ----: | ----: | -----: | ------------------------------------- |
| 100.0% | 11.4ms |     2 | 5.7ms | 10.7ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL` |

##### `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`

|      % |   Time | Count |   Mean |   Max | Parent                     |
| -----: | -----: | ----: | -----: | ----: | -------------------------- |
| 100.0% | 10.2ms |   358 | 28.6µs | 1.9ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_MC_INCREMENTAL`

|      % |  Time | Count |   Mean |   Max | Parent                    |
| -----: | ----: | ----: | -----: | ----: | ------------------------- |
| 100.0% | 9.5ms |   299 | 31.9µs | 2.9ms | `V8.GCIncrementalMarking` |

##### `V8.GC_HEAP_PROLOGUE_SAFEPOINT`

|      % |  Time | Count |   Mean |   Max | Parent                 |
| -----: | ----: | ----: | -----: | ----: | ---------------------- |
| 100.0% | 9.2ms |   358 | 25.8µs | 6.7ms | `V8.GC_SCAVENGER`      |
|  <0.1% | 3.0µs |     2 |  1.5µs | 2.0µs | `V8.GC_MARK_COMPACTOR` |

##### `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`

|      % |  Time | Count |   Mean |   Max | Parent                     |
| -----: | ----: | ----: | -----: | ----: | -------------------------- |
| 100.0% | 6.8ms |   358 | 19.0µs | 0.2ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_HEAP_EMBEDDER_TRACING_EPILOGUE`

|      % |  Time | Count |  Mean |   Max | Parent                 |
| -----: | ----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 6.0ms |     2 | 3.0ms | 4.5ms | `V8.GC_MARK_COMPACTOR` |

##### `Evacuator::EvacuatePage`

|     % |  Time | Count |  Mean |   Max | Parent                              |
| ----: | ----: | ----: | ----: | ----: | ----------------------------------- |
| 77.5% | 3.6ms |    27 | 0.1ms | 0.3ms | `V8.GC_MC_BACKGROUND_EVACUATE_COPY` |
| 22.5% | 1.1ms |     4 | 0.3ms | 0.8ms | `V8.GC_MC_EVACUATE_COPY_PARALLEL`   |

##### `FullEvacuator::RawEvacuatePage`

|      % |  Time | Count |  Mean |   Max | Parent                    |
| -----: | ----: | ----: | ----: | ----: | ------------------------- |
| 100.0% | 4.6ms |    31 | 0.1ms | 0.8ms | `Evacuator::EvacuatePage` |

##### `LiveObjectVisitor::VisitMarkedObjectsNoFail`

|      % |  Time | Count |  Mean |   Max | Parent                           |
| -----: | ----: | ----: | ----: | ----: | -------------------------------- |
| 100.0% | 4.5ms |    31 | 0.1ms | 0.8ms | `FullEvacuator::RawEvacuatePage` |

##### `V8.GCDeoptMarkedAllocationSites`

|      % |  Time | Count |  Mean |   Max | Parent                |
| -----: | ----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 1.9ms |    25 | 0.1ms | 0.6ms | `V8.HandleInterrupts` |

##### `MarkCompactCollector::EvacuatePagesInParallel`

|      % |  Time | Count |  Mean |   Max | Parent                   |
| -----: | ----: | ----: | ----: | ----: | ------------------------ |
| 100.0% | 1.8ms |     2 | 0.9ms | 1.4ms | `V8.GC_MC_EVACUATE_COPY` |

##### `Parallel scavenge started`

|      % |  Time | Count |  Mean |    Max | Parent                                    |
| -----: | ----: | ----: | ----: | -----: | ----------------------------------------- |
| 100.0% | 0.4ms |   358 | 1.0µs | 12.0µs | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |

##### `Major concurrent marking rescheduled`

|     % |  Time | Count |  Mean |   Max | Parent                                         |
| ----: | ----: | ----: | ----: | ----: | ---------------------------------------------- |
| 97.7% | 0.3ms |   297 | 0.9µs | 5.0µs | `V8.GC_MC_INCREMENTAL`                         |
|  1.1% | 3.0µs |     2 | 1.5µs | 2.0µs | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`          |
|  1.1% | 3.0µs |     2 | 1.5µs | 2.0µs | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING` |

##### `RememberedSetUpdatingItem::Process`

|      % |  Time | Count |  Mean |    Max | Parent                                       |
| -----: | ----: | ----: | ----: | -----: | -------------------------------------------- |
| 100.0% | 0.1ms |    66 | 2.1µs | 13.0µs | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_PARALLEL` |

##### `Major concurrent marking paused`

|      % |   Time | Count |   Mean |    Max | Parent                     |
| -----: | -----: | ----: | -----: | -----: | -------------------------- |
| 100.0% | 15.0µs |     1 | 15.0µs | 15.0µs | `V8.GC_SCAVENGER_SCAVENGE` |

##### `Major concurrent marking started`

|     % |  Time | Count |  Mean |   Max | Parent                       |
| ----: | ----: | ----: | ----: | ----: | ---------------------------- |
| 60.0% | 3.0µs |     2 | 1.5µs | 2.0µs | `V8.GC_MC_INCREMENTAL_START` |
| 40.0% | 2.0µs |     1 | 2.0µs | 2.0µs | `V8.GC_SCAVENGER_SCAVENGE`   |

#### Children

Child spans with the largest contribution to each span's total time.

##### `MinorGC`

|     % |  Time | Count |  Mean |    Max | Child                        |
| ----: | ----: | ----: | ----: | -----: | ---------------------------- |
| 95.4% | 1.19s |   358 | 3.3ms | 25.1ms | `V8.GCScavenger`             |
|  0.1% | 0.9ms |   358 | 2.5µs | 18.0µs | `V8.GC_HEAP_PROLOGUE`        |
|  0.1% | 0.8ms |   358 | 2.1µs | 29.0µs | `V8.GC_HEAP_EPILOGUE`        |
| <0.1% | 0.4ms |   358 | 1.2µs | 29.0µs | `V8.GC_HEAP_DUMP_STATISTICS` |

##### `V8.GCScavenger`

|     % |   Time | Count |  Mean |    Max | Child                                          |
| ----: | -----: | ----: | ----: | -----: | ---------------------------------------------- |
| 92.8% |  1.10s |   358 | 3.1ms | 20.4ms | `V8.GC_SCAVENGER`                              |
|  4.9% | 58.1ms |   358 | 0.2ms |  9.4ms | `V8.GC_TIME_TO_SAFEPOINT`                      |
| <0.1% |  0.5ms |     4 | 0.1ms |  0.3ms | `V8.GC_MC_COMPLETE_SWEEPING`                   |
| <0.1% | 22.0µs |    13 | 1.7µs |  8.0µs | `V8.GC_SCAVENGER_COMPLETE_SWEEP_ARRAY_BUFFERS` |
| <0.1% |  1.0µs |     1 | 1.0µs |  1.0µs | `V8.GC_MC_COMPLETE_SWEEP_ARRAY_BUFFERS`        |

##### `V8.GC_SCAVENGER`

|     % |  Time | Count |   Mean |    Max | Child                                     |
| ----: | ----: | ----: | -----: | -----: | ----------------------------------------- |
| 98.0% | 1.08s |   358 |  3.0ms | 20.4ms | `V8.GC_SCAVENGER_SCAVENGE`                |
|  0.8% | 9.2ms |   358 | 25.8µs |  6.7ms | `V8.GC_HEAP_PROLOGUE_SAFEPOINT`           |
|  0.2% | 2.7ms |   358 |  7.4µs |  0.1ms | `V8.GC_HEAP_EPILOGUE_SAFEPOINT`           |
| <0.1% | 6.0µs |     1 |  6.0µs |  6.0µs | `V8.GC_HEAP_EXTERNAL_WEAK_GLOBAL_HANDLES` |

##### `V8.GC_SCAVENGER_SCAVENGE`

|     % |    Time | Count |   Mean |    Max | Child                                     |
| ----: | ------: | ----: | -----: | -----: | ----------------------------------------- |
| 72.1% | 780.1ms |   358 |  2.2ms | 19.8ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |
|  2.5% |  27.5ms |   358 |  0.1ms |  0.6ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`          |
|  0.9% |  10.2ms |   358 | 28.6µs |  1.9ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`       |
|  0.6% |   6.8ms |   358 | 19.0µs |  0.2ms | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`     |
|  0.1% |   1.5ms |   358 |  4.3µs |  0.6ms | `V8.GC_SCAVENGER_SWEEP_ARRAY_BUFFERS`     |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`

|     % |    Time | Count |  Mean |    Max | Child                               |
| ----: | ------: | ----: | ----: | -----: | ----------------------------------- |
| 74.5% | 580.8ms |   389 | 1.5ms | 18.6ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL` |
| <0.1% |   0.4ms |   358 | 1.0µs | 12.0µs | `Parallel scavenge started`         |

##### `V8.StackGuard`

|     % |    Time | Count |  Mean |    Max | Child                 |
| ----: | ------: | ----: | ----: | -----: | --------------------- |
| 87.9% | 126.5ms | 2,506 | 0.1ms | 15.9ms | `V8.HandleInterrupts` |

##### `V8.HandleInterrupts`

|     % |   Time | Count |   Mean |    Max | Child                             |
| ----: | -----: | ----: | -----: | -----: | --------------------------------- |
| 19.8% | 25.2ms |     2 | 12.6ms | 15.9ms | `V8.GCHandleGCRequest`            |
|  1.5% |  1.9ms |    25 |  0.1ms |  0.6ms | `V8.GCDeoptMarkedAllocationSites` |

##### `V8.GCHandleGCRequest`

|     % |   Time | Count |   Mean |    Max | Child                          |
| ----: | -----: | ----: | -----: | -----: | ------------------------------ |
| 99.9% | 25.2ms |     2 | 12.6ms | 15.8ms | `MajorGC`                      |
| <0.1% |  4.0µs |     2 |  2.0µs |  3.0µs | `V8.GC_HEAP_EXTERNAL_EPILOGUE` |

##### `MajorGC`

|     % |   Time | Count |   Mean |    Max | Child                        |
| ----: | -----: | ----: | -----: | -----: | ---------------------------- |
| 99.4% | 25.0ms |     2 | 12.5ms | 15.8ms | `V8.GCFinalizeMC`            |
| <0.1% |  7.0µs |     2 |  3.5µs |  4.0µs | `V8.GC_HEAP_EPILOGUE`        |
| <0.1% |  3.0µs |     2 |  1.5µs |  2.0µs | `V8.GC_HEAP_PROLOGUE`        |
| <0.1% |  3.0µs |     2 |  1.5µs |  2.0µs | `V8.GC_HEAP_DUMP_STATISTICS` |

##### `V8.GCFinalizeMC`

|     % |   Time | Count |   Mean |    Max | Child                     |
| ----: | -----: | ----: | -----: | -----: | ------------------------- |
| 99.9% | 25.0ms |     2 | 12.5ms | 15.7ms | `V8.GC_MARK_COMPACTOR`    |
| <0.1% |  2.0µs |     2 |  1.0µs |  2.0µs | `V8.GC_TIME_TO_SAFEPOINT` |

##### `V8.GC_MARK_COMPACTOR`

|     % |   Time | Count |  Mean |    Max | Child                                  |
| ----: | -----: | ----: | ----: | -----: | -------------------------------------- |
| 50.7% | 12.7ms |     2 | 6.3ms | 11.0ms | `V8.GC_MC_MARK`                        |
| 24.0% |  6.0ms |     2 | 3.0ms |  4.5ms | `V8.GC_HEAP_EMBEDDER_TRACING_EPILOGUE` |
| 13.7% |  3.4ms |     4 | 0.9ms |  2.0ms | `V8.GC_MC_EVACUATE`                    |
|  7.0% |  1.7ms |     2 | 0.9ms |  0.9ms | `V8.GC_MC_CLEAR`                       |
|  2.6% |  0.7ms |     2 | 0.3ms |  0.6ms | `V8.GC_MC_PROLOGUE`                    |

##### `V8.GC_MC_MARK`

|     % |   Time | Count |   Mean |    Max | Child                                 |
| ----: | -----: | ----: | -----: | -----: | ------------------------------------- |
| 91.1% | 11.6ms |     2 |  5.8ms | 10.7ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL` |
|  2.5% |  0.3ms |     4 |  0.1ms |  0.2ms | `V8.GC_MC_MARK_ROOTS`                 |
|  0.2% | 27.0µs |     2 | 13.5µs | 14.0µs | `V8.GC_MC_MARK_FULL_CLOSURE`          |
|  0.2% | 24.0µs |     2 | 12.0µs | 22.0µs | `V8.GC_MC_MARK_RETAIN_MAPS`           |
|  0.1% |  7.0µs |     2 |  3.5µs |  5.0µs | `V8.GC_MC_MARK_FINISH_INCREMENTAL`    |

##### `V8.BytecodeBudgetInterruptWithStackCheck`

|    % |  Time | Count |   Mean |   Max | Child                 |
| ---: | ----: | ----: | -----: | ----: | --------------------- |
| 0.7% | 0.1ms |     2 | 43.0µs | 0.1ms | `V8.HandleInterrupts` |

##### `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`

|     % |   Time | Count |   Mean |    Max | Child                                          |
| ----: | -----: | ----: | -----: | -----: | ---------------------------------------------- |
| 98.4% | 11.4ms |     2 |  5.7ms | 10.7ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL_JOIN`     |
|  1.1% |  0.1ms |     4 | 31.5µs |  0.1ms | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING` |
|  0.1% | 10.0µs |     4 |  2.5µs |  4.0µs | `V8.GC_MC_MARK_EMBEDDER_TRACING`               |
| <0.1% |  3.0µs |     2 |  1.5µs |  2.0µs | `Major concurrent marking rescheduled`         |

##### `V8.GCIncrementalMarking`

|     % |  Time | Count |   Mean |   Max | Child                  |
| ----: | ----: | ----: | -----: | ----: | ---------------------- |
| 90.9% | 9.5ms |   299 | 31.9µs | 2.9ms | `V8.GC_MC_INCREMENTAL` |

##### `V8.GC_MC_INCREMENTAL`

|    % |  Time | Count |  Mean |    Max | Child                                   |
| ---: | ----: | ----: | ----: | -----: | --------------------------------------- |
| 5.3% | 0.5ms |   299 | 1.7µs | 31.0µs | `V8.GC_MC_INCREMENTAL_EMBEDDER_TRACING` |
| 2.7% | 0.3ms |   297 | 0.9µs |  5.0µs | `Major concurrent marking rescheduled`  |

##### `Evacuator::EvacuatePage`

|     % |  Time | Count |  Mean |   Max | Child                            |
| ----: | ----: | ----: | ----: | ----: | -------------------------------- |
| 98.4% | 4.6ms |    31 | 0.1ms | 0.8ms | `FullEvacuator::RawEvacuatePage` |

##### `FullEvacuator::RawEvacuatePage`

|     % |  Time | Count |  Mean |   Max | Child                                         |
| ----: | ----: | ----: | ----: | ----: | --------------------------------------------- |
| 97.9% | 4.5ms |    31 | 0.1ms | 0.8ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail` |

##### `LiveObjectVisitor::VisitMarkedObjectsNoFail`

|    % |  Time | Count |   Mean |    Max | Child                          |
| ---: | ----: | ----: | -----: | -----: | ------------------------------ |
| 1.4% | 0.1ms |     3 | 21.3µs | 32.0µs | `V8.GC_MC_BACKGROUND_SWEEPING` |

##### `V8.GC_MC_BACKGROUND_EVACUATE_COPY`

|     % |  Time | Count |  Mean |   Max | Child                     |
| ----: | ----: | ----: | ----: | ----: | ------------------------- |
| 98.1% | 3.6ms |    27 | 0.1ms | 0.3ms | `Evacuator::EvacuatePage` |

##### `MarkCompactCollector::EvacuatePagesInParallel`

|     % |  Time | Count |  Mean |   Max | Child                             |
| ----: | ----: | ----: | ----: | ----: | --------------------------------- |
| 59.4% | 1.1ms |     2 | 0.5ms | 1.0ms | `V8.GC_MC_EVACUATE_COPY_PARALLEL` |
|  0.2% | 3.0µs |     2 | 1.5µs | 3.0µs | `PageEvacuationJob started`       |

#### Longest instances

Instances of each span with the most time.

##### `MinorGC`

|    % |   Time | CPU time |   Start | Thread                 | Attributes                                     |
| ---: | -----: | -------: | ------: | ---------------------- | ---------------------------------------------- |
| 2.1% | 25.7ms |    2.7ms |   2.87s | `JavaScriptMainThread` | `cause=allocation failure, reclaimed=13.6 MiB` |
| 2.0% | 25.2ms |    3.5ms |   2.34s | `JavaScriptMainThread` | `cause=allocation failure, reclaimed=13.1 MiB` |
| 1.7% | 20.6ms |   10.9ms | 955.4ms | `JavaScriptMainThread` | `cause=allocation failure, reclaimed=4.59 MiB` |
| 1.5% | 18.2ms |    2.5ms |   2.94s | `JavaScriptMainThread` | `cause=allocation failure, reclaimed=11.2 MiB` |
| 1.4% | 17.5ms |    8.2ms |   1.35s | `JavaScriptMainThread` | `cause=allocation failure, reclaimed=7.68 MiB` |

##### `V8.GCScavenger`

|    % |   Time | CPU time |   Start | Thread                 |
| ---: | -----: | -------: | ------: | ---------------------- |
| 2.1% | 25.1ms |    3.5ms |   2.34s | `JavaScriptMainThread` |
| 1.7% | 20.6ms |   10.9ms | 955.4ms | `JavaScriptMainThread` |
| 1.5% | 17.5ms |    8.1ms |   1.35s | `JavaScriptMainThread` |
| 1.4% | 16.9ms |    3.4ms |   1.99s | `JavaScriptMainThread` |
| 1.4% | 16.8ms |    2.9ms | 701.8ms | `JavaScriptMainThread` |

##### `V8.GC_SCAVENGER`

|    % |   Time | CPU time |   Start | Thread                 |
| ---: | -----: | -------: | ------: | ---------------------- |
| 1.9% | 20.4ms |   10.8ms | 955.5ms | `JavaScriptMainThread` |
| 1.5% | 16.8ms |    2.9ms | 701.8ms | `JavaScriptMainThread` |
| 1.5% | 16.6ms |    8.0ms |   1.35s | `JavaScriptMainThread` |
| 1.5% | 16.4ms |    4.6ms |   1.95s | `JavaScriptMainThread` |
| 1.2% | 13.4ms |    3.5ms |   2.12s | `JavaScriptMainThread` |

##### `V8.GC_SCAVENGER_SCAVENGE`

|    % |   Time | CPU time |   Start | Thread                 |
| ---: | -----: | -------: | ------: | ---------------------- |
| 1.9% | 20.4ms |   10.8ms | 955.5ms | `JavaScriptMainThread` |
| 1.5% | 16.7ms |    2.9ms | 701.9ms | `JavaScriptMainThread` |
| 1.5% | 16.6ms |    8.0ms |   1.35s | `JavaScriptMainThread` |
| 1.5% | 16.3ms |    4.6ms |   1.95s | `JavaScriptMainThread` |
| 1.2% | 13.4ms |    3.5ms |   2.12s | `JavaScriptMainThread` |

##### `V8.GC_BACKGROUND_UNPARK`

|    % |   Time | CPU time |   Start | Thread                 |
| ---: | -----: | -------: | ------: | ---------------------- |
| 2.5% | 24.1ms |   37.0µs | 955.5ms | `PlatformWorkerThread` |
| 2.5% | 24.0ms |   34.0µs | 955.5ms | `PlatformWorkerThread` |
| 2.5% | 23.9ms |   14.0µs |   2.87s | `PlatformWorkerThread` |
| 2.0% | 18.9ms |   41.0µs |   2.15s | `PlatformWorkerThread` |
| 2.0% | 18.5ms |   18.0µs |   1.95s | `PlatformWorkerThread` |

##### `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL`

|    % |  Time | CPU time |   Start | Thread                 |
| ---: | ----: | -------: | ------: | ---------------------- |
| 0.8% | 6.6ms |    3.4ms | 358.2ms | `PlatformWorkerThread` |
| 0.6% | 4.9ms |    1.2ms |   2.92s | `PlatformWorkerThread` |
| 0.5% | 4.2ms |    4.2ms | 627.3ms | `PlatformWorkerThread` |
| 0.5% | 4.1ms |    2.6ms | 487.1ms | `PlatformWorkerThread` |
| 0.5% | 4.1ms |    4.0ms | 868.9ms | `PlatformWorkerThread` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`

|    % |   Time | CPU time |   Start | Thread                 |
| ---: | -----: | -------: | ------: | ---------------------- |
| 2.5% | 19.8ms |   10.2ms | 955.9ms | `JavaScriptMainThread` |
| 2.1% | 16.3ms |    2.5ms | 702.1ms | `JavaScriptMainThread` |
| 2.0% | 15.9ms |    7.4ms |   1.35s | `JavaScriptMainThread` |
| 2.0% | 15.9ms |    4.1ms |   1.95s | `JavaScriptMainThread` |
| 1.7% | 12.9ms |    3.0ms |   2.12s | `JavaScriptMainThread` |

##### `V8.GC_BACKGROUND_SAFEPOINT`

|    % |   Time | CPU time |   Start | Thread                 |
| ---: | -----: | -------: | ------: | ---------------------- |
| 3.8% | 28.7ms |   26.0µs | 955.4ms | `PlatformWorkerThread` |
| 2.4% | 17.7ms |   16.0µs |   1.35s | `PlatformWorkerThread` |
| 2.3% | 17.3ms |   31.0µs |   1.99s | `PlatformWorkerThread` |
| 2.3% | 17.3ms |   42.0µs |   1.99s | `PlatformWorkerThread` |
| 2.3% | 17.2ms |   25.0µs |   2.94s | `PlatformWorkerThread` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`

|    % |   Time | CPU time |   Start | Thread                 |
| ---: | -----: | -------: | ------: | ---------------------- |
| 3.2% | 18.6ms |   10.2ms | 955.9ms | `JavaScriptMainThread` |
| 2.7% | 15.8ms |    7.3ms |   1.35s | `JavaScriptMainThread` |
| 1.8% | 10.4ms |    4.1ms |   1.95s | `JavaScriptMainThread` |
| 1.6% |  9.5ms |    2.8ms | 486.4ms | `JavaScriptMainThread` |
| 1.4% |  8.0ms |    7.5ms | 995.7ms | `JavaScriptMainThread` |

##### `V8.GC_MC_BACKGROUND_MARKING`

|     % |   Time | CPU time |   Start | Thread                 |
| ----: | -----: | -------: | ------: | ---------------------- |
| 21.2% | 82.0ms |   46.2ms |   2.67s | `PlatformWorkerThread` |
| 21.1% | 81.9ms |   34.6ms |   2.67s | `PlatformWorkerThread` |
| 21.0% | 81.5ms |   30.3ms |   2.67s | `PlatformWorkerThread` |
| 20.8% | 80.6ms |   51.4ms |   2.67s | `PlatformWorkerThread` |
|  4.3% | 16.5ms |    9.1ms | 404.6ms | `PlatformWorkerThread` |

##### `V8.StackGuard`

|     % |   Time | CPU time |   Start | Thread                 |
| ----: | -----: | -------: | ------: | ---------------------- |
| 11.0% | 15.9ms |    2.6ms | 428.9ms | `JavaScriptMainThread` |
|  6.5% |  9.4ms |    2.8ms |   2.76s | `JavaScriptMainThread` |
|  4.1% |  5.8ms |    0.1ms |   1.46s | `JavaScriptMainThread` |
|  3.9% |  5.7ms |    0.2ms |   1.88s | `JavaScriptMainThread` |
|  3.8% |  5.5ms |    0.2ms |   1.22s | `JavaScriptMainThread` |

##### `V8.HandleInterrupts`

|     % |   Time | CPU time |   Start | Thread                 |
| ----: | -----: | -------: | ------: | ---------------------- |
| 12.5% | 15.9ms |    2.6ms | 428.9ms | `JavaScriptMainThread` |
|  7.4% |  9.4ms |    2.8ms |   2.76s | `JavaScriptMainThread` |
|  4.6% |  5.8ms |    0.1ms |   1.46s | `JavaScriptMainThread` |
|  4.4% |  5.6ms |    0.2ms |   1.88s | `JavaScriptMainThread` |
|  4.3% |  5.5ms |    0.2ms |   1.22s | `JavaScriptMainThread` |

##### `V8.BytecodeBudgetInterrupt`

|    % |  Time | CPU time |   Start | Thread                 |
| ---: | ----: | -------: | ------: | ---------------------- |
| 5.8% | 3.7ms |    0.3ms | 564.3ms | `JavaScriptMainThread` |
| 2.1% | 1.3ms |    0.2ms |   1.08s | `JavaScriptMainThread` |
| 1.6% | 1.0ms |    0.1ms |   2.03s | `JavaScriptMainThread` |
| 1.3% | 0.8ms |    0.2ms |   1.75s | `JavaScriptMainThread` |
| 1.1% | 0.7ms |    0.3ms | 128.2ms | `JavaScriptMainThread` |

##### `V8.GC_TIME_TO_SAFEPOINT`

|     % |  Time | CPU time | Start | Thread                 |
| ----: | ----: | -------: | ----: | ---------------------- |
| 16.1% | 9.4ms |   19.0µs | 2.15s | `JavaScriptMainThread` |
| 12.4% | 7.2ms |   19.0µs | 1.99s | `JavaScriptMainThread` |
| 11.5% | 6.7ms |   21.0µs | 3.14s | `JavaScriptMainThread` |
|  8.2% | 4.8ms |   12.0µs | 2.20s | `JavaScriptMainThread` |
|  6.9% | 4.0ms |   13.0µs | 1.90s | `JavaScriptMainThread` |

##### `fs.sync.open`

|    % |  Time | CPU time |   Start | Thread                 |
| ---: | ----: | -------: | ------: | ---------------------- |
| 0.4% | 0.2ms |    0.2ms |   5.60s | `JavaScriptMainThread` |
| 0.4% | 0.2ms |    0.2ms | 623.7ms | `JavaScriptMainThread` |
| 0.3% | 0.2ms |    0.2ms | 585.8ms | `JavaScriptMainThread` |
| 0.3% | 0.2ms |    0.1ms |   5.56s | `JavaScriptMainThread` |
| 0.3% | 0.1ms |    0.1ms |  11.6ms | `JavaScriptMainThread` |

##### `fs.sync.stat`

|    % |  Time | CPU time |   Start | Thread                 |
| ---: | ----: | -------: | ------: | ---------------------- |
| 7.2% | 3.2ms |   14.0µs | 290.5ms | `JavaScriptMainThread` |
| 0.3% | 0.2ms |   26.0µs | 456.4ms | `JavaScriptMainThread` |
| 0.3% | 0.1ms |    0.1ms | 112.2ms | `JavaScriptMainThread` |
| 0.2% | 0.1ms |   48.0µs | 498.1ms | `JavaScriptMainThread` |
| 0.2% | 0.1ms |    0.1ms | 623.5ms | `JavaScriptMainThread` |

##### `V8.GC_MC_BACKGROUND_SWEEPING`

|     % |   Time | CPU time |   Start | Thread                 |
| ----: | -----: | -------: | ------: | ---------------------- |
| 24.0% | 10.1ms |    9.7ms |   2.76s | `PlatformWorkerThread` |
| 23.1% |  9.8ms |    9.3ms |   2.76s | `PlatformWorkerThread` |
| 23.1% |  9.8ms |    8.5ms |   2.76s | `PlatformWorkerThread` |
| 13.3% |  5.6ms |    5.5ms |   2.77s | `PlatformWorkerThread` |
|  4.8% |  2.0ms |    2.0ms | 443.1ms | `PlatformWorkerThread` |

##### `V8.GC_SCAVENGER_SCAVENGE_ROOTS`

|    % |  Time | CPU time |   Start | Thread                 |
| ---: | ----: | -------: | ------: | ---------------------- |
| 2.0% | 0.6ms |    0.1ms | 764.9ms | `JavaScriptMainThread` |
| 0.8% | 0.2ms |    0.2ms |   1.35s | `JavaScriptMainThread` |
| 0.8% | 0.2ms |    0.2ms |   2.81s | `JavaScriptMainThread` |
| 0.7% | 0.2ms |    0.2ms |   1.43s | `JavaScriptMainThread` |
| 0.7% | 0.2ms |    0.2ms |   1.40s | `JavaScriptMainThread` |

##### `V8.GCHandleGCRequest`

|     % |   Time | CPU time |   Start | Thread                 |
| ----: | -----: | -------: | ------: | ---------------------- |
| 62.9% | 15.9ms |    2.6ms | 428.9ms | `JavaScriptMainThread` |
| 37.1% |  9.3ms |    2.8ms |   2.76s | `JavaScriptMainThread` |

##### `MajorGC`

|     % |   Time | CPU time |   Start | Thread                 | Attributes                                                               |
| ----: | -----: | -------: | ------: | ---------------------- | ------------------------------------------------------------------------ |
| 62.9% | 15.8ms |    2.6ms | 428.9ms | `JavaScriptMainThread` | `cause=finalize incremental marking via stack guard, reclaimed=2.38 MiB` |
| 37.1% |  9.3ms |    2.8ms |   2.76s | `JavaScriptMainThread` | `cause=finalize incremental marking via stack guard, reclaimed=12 MiB`   |

##### `V8.GCFinalizeMC`

|     % |   Time | CPU time |   Start | Thread                 |
| ----: | -----: | -------: | ------: | ---------------------- |
| 62.9% | 15.8ms |    2.5ms | 428.9ms | `JavaScriptMainThread` |
| 37.1% |  9.3ms |    2.8ms |   2.76s | `JavaScriptMainThread` |

##### `V8.GC_MARK_COMPACTOR`

|     % |   Time | CPU time |   Start | Thread                 |
| ----: | -----: | -------: | ------: | ---------------------- |
| 62.9% | 15.7ms |    2.5ms | 428.9ms | `JavaScriptMainThread` |
| 37.1% |  9.3ms |    2.8ms |   2.76s | `JavaScriptMainThread` |

##### `fs.sync.read`

|     % |  Time | CPU time |   Start | Thread                 |
| ----: | ----: | -------: | ------: | ---------------------- |
| 32.8% | 6.7ms |    6.4ms |  15.1ms | `JavaScriptMainThread` |
|  1.5% | 0.3ms |   47.0µs | 174.4ms | `JavaScriptMainThread` |
|  1.1% | 0.2ms |   39.0µs | 546.7ms | `JavaScriptMainThread` |
|  1.1% | 0.2ms |    0.1ms | 148.9ms | `JavaScriptMainThread` |
|  1.1% | 0.2ms |    0.1ms | 501.4ms | `JavaScriptMainThread` |

##### `V8.GC_MC_MARK`

|     % |   Time | CPU time |   Start | Thread                 |
| ----: | -----: | -------: | ------: | ---------------------- |
| 86.4% | 11.0ms |    0.4ms | 428.9ms | `JavaScriptMainThread` |
| 13.6% |  1.7ms |    1.2ms |   2.76s | `JavaScriptMainThread` |

##### `V8.BytecodeBudgetInterruptWithStackCheck`

|     % |  Time | CPU time |   Start | Thread                 |
| ----: | ----: | -------: | ------: | ---------------------- |
| 24.0% | 3.0ms |    0.1ms | 332.7ms | `JavaScriptMainThread` |
| 14.4% | 1.8ms |    0.1ms | 185.6ms | `JavaScriptMainThread` |
|  2.3% | 0.3ms |    0.3ms | 136.8ms | `JavaScriptMainThread` |
|  2.1% | 0.3ms |    0.3ms | 205.3ms | `JavaScriptMainThread` |
|  2.0% | 0.2ms |    0.2ms |   1.07s | `JavaScriptMainThread` |

##### `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`

|     % |   Time | CPU time |   Start | Thread                 |
| ----: | -----: | -------: | ------: | ---------------------- |
| 92.6% | 10.7ms |    0.1ms | 429.1ms | `JavaScriptMainThread` |
|  7.4% |  0.9ms |    0.4ms |   2.76s | `JavaScriptMainThread` |

##### `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL_JOIN`

|     % |   Time | CPU time |   Start | Thread                 |
| ----: | -----: | -------: | ------: | ---------------------- |
| 93.6% | 10.7ms |    0.1ms | 429.1ms | `JavaScriptMainThread` |
|  6.4% |  0.7ms |    0.3ms |   2.76s | `JavaScriptMainThread` |

##### `V8.GCIncrementalMarking`

|     % |  Time | CPU time |   Start | Thread                 |
| ----: | ----: | -------: | ------: | ---------------------- |
| 27.6% | 2.9ms |    0.1ms | 411.7ms | `JavaScriptMainThread` |
| 15.8% | 1.7ms |   20.0µs | 416.8ms | `JavaScriptMainThread` |
|  1.3% | 0.1ms |   48.0µs |   2.75s | `JavaScriptMainThread` |
|  1.2% | 0.1ms |    0.1ms |   2.67s | `JavaScriptMainThread` |
|  0.8% | 0.1ms |    0.1ms | 393.3ms | `JavaScriptMainThread` |

##### `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`

|     % |  Time | CPU time |   Start | Thread                 |
| ----: | ----: | -------: | ------: | ---------------------- |
| 18.2% | 1.9ms |    0.1ms |   2.40s | `JavaScriptMainThread` |
|  1.5% | 0.2ms |    0.2ms | 532.9ms | `JavaScriptMainThread` |
|  1.2% | 0.1ms |    0.1ms |   2.98s | `JavaScriptMainThread` |
|  1.0% | 0.1ms |    0.1ms | 636.7ms | `JavaScriptMainThread` |
|  0.9% | 0.1ms |    0.1ms |   1.30s | `JavaScriptMainThread` |

##### `V8.GC_MC_INCREMENTAL`

|     % |  Time | CPU time |   Start | Thread                 |
| ----: | ----: | -------: | ------: | ---------------------- |
| 30.3% | 2.9ms |    0.1ms | 411.7ms | `JavaScriptMainThread` |
| 17.4% | 1.7ms |   18.0µs | 416.8ms | `JavaScriptMainThread` |
|  1.3% | 0.1ms |    0.1ms |   2.67s | `JavaScriptMainThread` |
|  1.2% | 0.1ms |   27.0µs |   2.75s | `JavaScriptMainThread` |
|  0.8% | 0.1ms |    0.1ms | 393.3ms | `JavaScriptMainThread` |

##### `V8.GC_HEAP_PROLOGUE_SAFEPOINT`

|     % |   Time | CPU time |   Start | Thread                 |
| ----: | -----: | -------: | ------: | ---------------------- |
| 73.0% |  6.7ms |    0.5ms | 218.6ms | `JavaScriptMainThread` |
| 17.0% |  1.6ms |    1.1ms | 323.8ms | `JavaScriptMainThread` |
|  1.6% |  0.1ms |    0.1ms | 132.4ms | `JavaScriptMainThread` |
|  0.7% |  0.1ms |    0.1ms |  99.6ms | `JavaScriptMainThread` |
|  0.2% | 16.0µs |   15.0µs |   5.71s | `JavaScriptMainThread` |

##### `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`

|    % |  Time | CPU time |   Start | Thread                 |
| ---: | ----: | -------: | ------: | ---------------------- |
| 2.7% | 0.2ms |    0.1ms |   1.61s | `JavaScriptMainThread` |
| 1.8% | 0.1ms |    0.1ms | 975.8ms | `JavaScriptMainThread` |
| 1.6% | 0.1ms |    0.1ms |   5.76s | `JavaScriptMainThread` |
| 1.3% | 0.1ms |    0.1ms |   1.20s | `JavaScriptMainThread` |
| 1.3% | 0.1ms |    0.1ms |   5.81s | `JavaScriptMainThread` |

##### `fs.sync.realpath`

|    % |  Time | CPU time |   Start | Thread                 |
| ---: | ----: | -------: | ------: | ---------------------- |
| 2.0% | 0.1ms |    0.1ms |   3.72s | `JavaScriptMainThread` |
| 1.6% | 0.1ms |    0.1ms |   5.55s | `JavaScriptMainThread` |
| 1.2% | 0.1ms |    0.1ms | 562.1ms | `JavaScriptMainThread` |
| 1.1% | 0.1ms |    0.1ms |   5.57s | `JavaScriptMainThread` |
| 1.1% | 0.1ms |    0.1ms |   5.56s | `JavaScriptMainThread` |

##### `V8.GC_HEAP_EMBEDDER_TRACING_EPILOGUE`

|     % |  Time | CPU time |   Start | Thread                 |
| ----: | ----: | -------: | ------: | ---------------------- |
| 75.7% | 4.5ms |   32.0µs |   2.76s | `JavaScriptMainThread` |
| 24.3% | 1.5ms |   34.0µs | 443.1ms | `JavaScriptMainThread` |

##### `Evacuator::EvacuatePage`

|     % |  Time | CPU time |   Start | Thread                 |
| ----: | ----: | -------: | ------: | ---------------------- |
| 16.7% | 0.8ms |    0.1ms | 441.0ms | `JavaScriptMainThread` |
|  6.2% | 0.3ms |    0.2ms | 441.3ms | `PlatformWorkerThread` |
|  5.4% | 0.3ms |    0.2ms | 441.1ms | `PlatformWorkerThread` |
|  4.8% | 0.2ms |    0.2ms | 441.3ms | `PlatformWorkerThread` |
|  4.7% | 0.2ms |    0.2ms | 441.8ms | `PlatformWorkerThread` |

##### `FullEvacuator::RawEvacuatePage`

|     % |  Time | CPU time |   Start | Thread                 | Attributes                        |
| ----: | ----: | -------: | ------: | ---------------------- | --------------------------------- |
| 16.9% | 0.8ms |    0.1ms | 441.0ms | `JavaScriptMainThread` | `evacuation_mode=page-new-to-old` |
|  6.2% | 0.3ms |    0.2ms | 441.3ms | `PlatformWorkerThread` | `evacuation_mode=page-new-to-old` |
|  5.4% | 0.2ms |    0.2ms | 441.1ms | `PlatformWorkerThread` | `evacuation_mode=page-new-to-old` |
|  4.8% | 0.2ms |    0.2ms | 441.3ms | `PlatformWorkerThread` | `evacuation_mode=page-new-to-old` |
|  4.7% | 0.2ms |    0.2ms | 441.8ms | `PlatformWorkerThread` | `evacuation_mode=page-new-to-old` |

##### `LiveObjectVisitor::VisitMarkedObjectsNoFail`

|     % |  Time | CPU time |   Start | Thread                 |
| ----: | ----: | -------: | ------: | ---------------------- |
| 17.1% | 0.8ms |    0.1ms | 441.0ms | `JavaScriptMainThread` |
|  6.2% | 0.3ms |    0.2ms | 441.3ms | `PlatformWorkerThread` |
|  5.3% | 0.2ms |    0.2ms | 441.1ms | `PlatformWorkerThread` |
|  4.8% | 0.2ms |    0.2ms | 441.3ms | `PlatformWorkerThread` |
|  4.7% | 0.2ms |    0.2ms | 441.8ms | `PlatformWorkerThread` |

##### `V8.GC_MC_BACKGROUND_EVACUATE_COPY`

|     % |  Time | CPU time |   Start | Thread                 |
| ----: | ----: | -------: | ------: | ---------------------- |
| 25.9% | 1.0ms |    0.9ms | 441.1ms | `PlatformWorkerThread` |
| 25.6% | 0.9ms |    0.9ms | 441.1ms | `PlatformWorkerThread` |
| 24.4% | 0.9ms |    0.9ms | 441.1ms | `PlatformWorkerThread` |
| 24.0% | 0.9ms |    0.9ms | 441.1ms | `PlatformWorkerThread` |

##### `fs.sync.close`

|    % |   Time | CPU time |   Start | Thread                 |
| ---: | -----: | -------: | ------: | ---------------------- |
| 0.7% | 24.0µs |   23.0µs | 561.7ms | `JavaScriptMainThread` |
| 0.6% | 20.0µs |   20.0µs |  23.1ms | `JavaScriptMainThread` |
| 0.5% | 16.0µs |   17.0µs | 498.6ms | `JavaScriptMainThread` |
| 0.4% | 15.0µs |   15.0µs | 596.5ms | `JavaScriptMainThread` |
| 0.3% | 12.0µs |   11.0µs | 648.3ms | `JavaScriptMainThread` |

##### `fs.sync.fstat`

|    % |   Time | CPU time |   Start | Thread                 |
| ---: | -----: | -------: | ------: | ---------------------- |
| 0.5% | 13.0µs |   13.0µs |   5.55s | `JavaScriptMainThread` |
| 0.4% | 10.0µs |   11.0µs |   3.84s | `JavaScriptMainThread` |
| 0.4% | 10.0µs |    9.0µs |   5.51s | `JavaScriptMainThread` |
| 0.4% | 10.0µs |   10.0µs |   7.30s | `JavaScriptMainThread` |
| 0.3% |  9.0µs |   10.0µs | 550.1ms | `JavaScriptMainThread` |

##### `V8.GCDeoptMarkedAllocationSites`

|     % |  Time | CPU time | Start | Thread                 |
| ----: | ----: | -------: | ----: | ---------------------- |
| 30.0% | 0.6ms |    0.1ms | 2.86s | `JavaScriptMainThread` |
|  6.5% | 0.1ms |    0.1ms | 1.30s | `JavaScriptMainThread` |
|  3.9% | 0.1ms |    0.1ms | 5.86s | `JavaScriptMainThread` |
|  3.8% | 0.1ms |    0.1ms | 5.53s | `JavaScriptMainThread` |
|  3.8% | 0.1ms |    0.1ms | 6.07s | `JavaScriptMainThread` |

##### `MarkCompactCollector::EvacuatePagesInParallel`

|     % |  Time | CPU time |   Start | Thread                 |
| ----: | ----: | -------: | ------: | ---------------------- |
| 76.3% | 1.4ms |    0.4ms | 441.0ms | `JavaScriptMainThread` |
| 23.7% | 0.4ms |    0.1ms |   2.76s | `JavaScriptMainThread` |

##### `fs.sync.readdir`

|    % |  Time | CPU time |   Start | Thread                 |
| ---: | ----: | -------: | ------: | ---------------------- |
| 9.2% | 0.1ms |    0.1ms |   3.72s | `JavaScriptMainThread` |
| 8.1% | 0.1ms |    0.1ms | 142.4ms | `JavaScriptMainThread` |
| 6.0% | 0.1ms |    0.1ms | 144.5ms | `JavaScriptMainThread` |
| 5.6% | 0.1ms |    0.1ms |   3.71s | `JavaScriptMainThread` |
| 5.4% | 0.1ms |    0.1ms |   7.13s | `JavaScriptMainThread` |

##### `V8.GC_BACKGROUND_YOUNG_ARRAY_BUFFER_SWEEP`

|    % |   Time | CPU time |   Start | Thread                 |
| ---: | -----: | -------: | ------: | ---------------------- |
| 5.2% | 26.0µs |   25.0µs | 596.4ms | `PlatformWorkerThread` |
| 4.8% | 24.0µs |   25.0µs |   5.62s | `PlatformWorkerThread` |
| 4.4% | 22.0µs |   22.0µs |   5.53s | `PlatformWorkerThread` |
| 4.4% | 22.0µs |   21.0µs | 498.1ms | `PlatformWorkerThread` |
| 4.2% | 21.0µs |   21.0µs |   5.60s | `PlatformWorkerThread` |

##### `Parallel scavenge started`

|    % |   Time | CPU time | Start | Thread                 |
| ---: | -----: | -------: | ----: | ---------------------- |
| 3.2% | 12.0µs |   11.0µs | 5.07s | `JavaScriptMainThread` |
| 2.4% |  9.0µs |    9.0µs | 5.22s | `JavaScriptMainThread` |
| 2.1% |  8.0µs |    9.0µs | 3.83s | `JavaScriptMainThread` |
| 1.9% |  7.0µs |    7.0µs | 7.19s | `JavaScriptMainThread` |
| 1.1% |  4.0µs |    4.0µs | 5.54s | `JavaScriptMainThread` |

##### `V8.GC_MINOR_MS_BACKGROUND_SWEEPING`

|     % |   Time | CPU time |   Start | Thread                 |
| ----: | -----: | -------: | ------: | ---------------------- |
| 10.2% | 33.0µs |   11.0µs |   3.84s | `PlatformWorkerThread` |
|  6.8% | 22.0µs |   21.0µs |   5.58s | `PlatformWorkerThread` |
|  4.6% | 15.0µs |   15.0µs | 183.5ms | `PlatformWorkerThread` |
|  4.3% | 14.0µs |   12.0µs | 596.4ms | `PlatformWorkerThread` |
|  4.0% | 13.0µs |   12.0µs |   3.77s | `PlatformWorkerThread` |

##### `Major concurrent marking rescheduled`

|    % |  Time | CPU time |   Start | Thread                 |
| ---: | ----: | -------: | ------: | ---------------------- |
| 1.9% | 5.0µs |    4.0µs | 394.1ms | `JavaScriptMainThread` |
| 1.1% | 3.0µs |    1.0µs |   2.73s | `JavaScriptMainThread` |
| 1.1% | 3.0µs |    3.0µs |   2.73s | `JavaScriptMainThread` |
| 1.1% | 3.0µs |    3.0µs |   2.73s | `JavaScriptMainThread` |
| 1.1% | 3.0µs |    1.0µs |   2.73s | `JavaScriptMainThread` |

##### `RememberedSetUpdatingItem::Process`

|    % |   Time | CPU time |   Start | Thread                 |
| ---: | -----: | -------: | ------: | ---------------------- |
| 9.6% | 13.0µs |   12.0µs | 442.8ms | `JavaScriptMainThread` |
| 5.1% |  7.0µs |    8.0µs | 442.8ms | `JavaScriptMainThread` |
| 4.4% |  6.0µs |    6.0µs | 442.7ms | `JavaScriptMainThread` |
| 4.4% |  6.0µs |    6.0µs | 442.7ms | `JavaScriptMainThread` |
| 4.4% |  6.0µs |    5.0µs | 442.8ms | `JavaScriptMainThread` |

##### `fs.sync.lstat`

|     % |   Time | CPU time |  Start | Thread                 |
| ----: | -----: | -------: | -----: | ---------------------- |
| 12.5% | 10.0µs |    9.0µs | 14.7ms | `JavaScriptMainThread` |
| 10.0% |  8.0µs |    8.0µs |  5.4ms | `JavaScriptMainThread` |
| 10.0% |  8.0µs |    8.0µs | 14.7ms | `JavaScriptMainThread` |
| 10.0% |  8.0µs |    9.0µs | 14.7ms | `JavaScriptMainThread` |
|  8.7% |  7.0µs |    7.0µs | 14.7ms | `JavaScriptMainThread` |

##### `V8.GC_BACKGROUND_FULL_ARRAY_BUFFER_SWEEP`

|     % |   Time | CPU time |   Start | Thread                 |
| ----: | -----: | -------: | ------: | ---------------------- |
| 80.0% | 24.0µs |   24.0µs | 443.1ms | `PlatformWorkerThread` |
| 20.0% |  6.0µs |    5.0µs |   2.76s | `PlatformWorkerThread` |

##### `Major concurrent marking paused`

|      % |   Time | CPU time | Start | Thread                 |
| -----: | -----: | -------: | ----: | ---------------------- |
| 100.0% | 15.0µs |   14.0µs | 2.75s | `JavaScriptMainThread` |

##### `Major concurrent marking started`

|     % |  Time | CPU time |   Start | Thread                 |
| ----: | ----: | -------: | ------: | ---------------------- |
| 40.0% | 2.0µs |    2.0µs |   2.67s | `JavaScriptMainThread` |
| 40.0% | 2.0µs |    2.0µs |   2.76s | `JavaScriptMainThread` |
| 20.0% | 1.0µs |    1.0µs | 392.8ms | `JavaScriptMainThread` |

##### `fs.sync.readlink`

|      % |  Time | CPU time | Start | Thread                 |
| -----: | ----: | -------: | ----: | ---------------------- |
| 100.0% | 5.0µs |    5.0µs | 5.4ms | `JavaScriptMainThread` |

### Self CPU time

Thread spans with the most time on a CPU, excluding child spans.

|    % | CPU time |  Count |   Mean |    Max | Span                                           |
| ---: | -------: | -----: | -----: | -----: | ---------------------------------------------- |
| 9.7% |  707.3ms |  1,106 |  0.6ms |  4.2ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
| 6.3% |  457.6ms |    389 |  1.2ms | 10.2ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`            |
| 3.3% |  243.9ms |    358 |  0.7ms |  1.4ms | `V8.GC_SCAVENGER_SCAVENGE`                     |
| 2.6% |  192.8ms |     15 | 12.9ms | 51.4ms | `V8.GC_MC_BACKGROUND_MARKING`                  |
| 1.0% |   75.1ms |  2,524 | 29.7µs |  0.4ms | `V8.HandleInterrupts`                          |
| 0.8% |   55.3ms |  7,319 |  7.6µs |  0.3ms | `V8.BytecodeBudgetInterrupt`                   |
| 0.7% |   49.9ms |  1,488 | 33.5µs |  0.2ms | `fs.sync.open`                                 |
| 0.6% |   40.9ms | 13,276 |  3.1µs |  0.1ms | `fs.sync.stat`                                 |
| 0.5% |   38.9ms |     11 |  3.5ms |  9.7ms | `V8.GC_MC_BACKGROUND_SWEEPING`                 |
| 0.4% |   27.0ms |    358 |  0.1ms |  0.2ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`               |
| 0.3% |   19.5ms |    358 |  0.1ms |  0.1ms | `MinorGC`                                      |
| 0.2% |   15.7ms |  1,487 | 10.6µs |  6.4ms | `fs.sync.read`                                 |
| 0.2% |   12.8ms |    358 | 35.8µs |  0.1ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`      |
| 0.2% |   12.7ms |  1,541 |  8.2µs |  0.1ms | `V8.DeoptimizeCode`                            |
| 0.2% |   12.4ms |  2,506 |  5.0µs |  0.1ms | `V8.StackGuard`                                |
| 0.1% |    9.8ms |    358 | 27.3µs |  0.1ms | `V8.GC_SCAVENGER`                              |
| 0.1% |    8.4ms |    358 | 23.4µs |  0.2ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`            |
| 0.1% |    7.7ms |    535 | 14.4µs |  0.3ms | `V8.BytecodeBudgetInterruptWithStackCheck`     |
| 0.1% |    6.7ms |    358 | 18.7µs |  0.1ms | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`          |
| 0.1% |    6.5ms |    280 | 23.2µs |  0.1ms | `fs.sync.realpath`                             |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection

|     % | CPU time | Count |   Mean |    Max | Span                                            |
| ----: | -------: | ----: | -----: | -----: | ----------------------------------------------- |
|  9.7% |  707.3ms | 1,106 |  0.6ms |  4.2ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL`  |
|  2.6% |  192.8ms |    15 | 12.9ms | 51.4ms | `V8.GC_MC_BACKGROUND_MARKING`                   |
|  0.5% |   38.9ms |    11 |  3.5ms |  9.7ms | `V8.GC_MC_BACKGROUND_SWEEPING`                  |
|  0.1% |    3.7ms |    31 |  0.1ms |  0.2ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail`   |
| <0.1% |    3.6ms |   209 | 17.4µs |  0.1ms | `V8.GC_BACKGROUND_UNPARK`                       |
| <0.1% |    3.3ms |   126 | 26.1µs |  0.1ms | `V8.GC_BACKGROUND_SAFEPOINT`                    |
| <0.1% |    1.4ms |    25 |  0.1ms |  0.1ms | `V8.GCDeoptMarkedAllocationSites`               |
| <0.1% |    0.5ms |    53 |  9.5µs | 25.0µs | `V8.GC_BACKGROUND_YOUNG_ARRAY_BUFFER_SWEEP`     |
| <0.1% |    0.4ms |   358 |  1.0µs | 11.0µs | `Parallel scavenge started`                     |
| <0.1% |    0.3ms |    53 |  5.3µs | 21.0µs | `V8.GC_MINOR_MS_BACKGROUND_SWEEPING`            |
| <0.1% |    0.2ms |   301 |  0.8µs |  4.0µs | `Major concurrent marking rescheduled`          |
| <0.1% |    0.1ms |    66 |  2.1µs | 12.0µs | `RememberedSetUpdatingItem::Process`            |
| <0.1% |    0.1ms |     2 | 46.0µs |  0.1ms | `MarkCompactCollector::EvacuatePagesInParallel` |
| <0.1% |    0.1ms |    31 |  2.9µs | 10.0µs | `FullEvacuator::RawEvacuatePage`                |
| <0.1% |    0.1ms |    31 |  2.3µs |  5.0µs | `Evacuator::EvacuatePage`                       |
| <0.1% |    0.1ms |     4 | 15.0µs | 18.0µs | `V8.GC_MC_BACKGROUND_EVACUATE_COPY`             |
| <0.1% |   29.0µs |     2 | 14.5µs | 24.0µs | `V8.GC_BACKGROUND_FULL_ARRAY_BUFFER_SWEEP`      |
| <0.1% |   14.0µs |     1 | 14.0µs | 14.0µs | `Major concurrent marking paused`               |
| <0.1% |   13.0µs |     2 |  6.5µs |  9.0µs | `V8.GCHandleGCRequest`                          |
| <0.1% |    5.0µs |     3 |  1.7µs |  2.0µs | `Major concurrent marking started`              |

##### Garbage collection pause

|     % | CPU time | Count |   Mean |    Max | Span                                                    |
| ----: | -------: | ----: | -----: | -----: | ------------------------------------------------------- |
|  6.3% |  457.6ms |   389 |  1.2ms | 10.2ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`                     |
|  3.3% |  243.9ms |   358 |  0.7ms |  1.4ms | `V8.GC_SCAVENGER_SCAVENGE`                              |
|  0.4% |   27.0ms |   358 |  0.1ms |  0.2ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`                        |
|  0.3% |   19.5ms |   358 |  0.1ms |  0.1ms | `MinorGC`                                               |
|  0.2% |   12.8ms |   358 | 35.8µs |  0.1ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`               |
|  0.1% |    9.8ms |   358 | 27.3µs |  0.1ms | `V8.GC_SCAVENGER`                                       |
|  0.1% |    8.4ms |   358 | 23.4µs |  0.2ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`                     |
|  0.1% |    6.7ms |   358 | 18.7µs |  0.1ms | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`                   |
|  0.1% |    4.3ms |   299 | 14.3µs |  0.1ms | `V8.GC_MC_INCREMENTAL`                                  |
|  0.1% |    3.9ms |   358 | 10.9µs | 43.0µs | `V8.GCScavenger`                                        |
| <0.1% |    2.6ms |   360 |  7.2µs |  1.1ms | `V8.GC_HEAP_PROLOGUE_SAFEPOINT`                         |
| <0.1% |    2.3ms |   360 |  6.4µs |  0.1ms | `V8.GC_HEAP_EPILOGUE_SAFEPOINT`                         |
| <0.1% |    1.6ms |   363 |  4.3µs | 25.0µs | `V8.GC_TIME_TO_SAFEPOINT`                               |
| <0.1% |    1.0ms |   358 |  2.9µs |  0.4ms | `V8.GC_SCAVENGER_SCAVENGE_UPDATE_REFS`                  |
| <0.1% |    0.9ms |   299 |  3.1µs | 33.0µs | `V8.GCIncrementalMarking`                               |
| <0.1% |    0.9ms |   358 |  2.5µs | 18.0µs | `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_IDENTIFY` |
| <0.1% |    0.9ms |   360 |  2.5µs | 18.0µs | `V8.GC_HEAP_PROLOGUE`                                   |
| <0.1% |    0.9ms |     2 |  0.4ms |  0.5ms | `V8.GC_MC_CLEAR_STRING_TABLE`                           |
| <0.1% |    0.9ms |   358 |  2.4µs | 11.0µs | `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_PROCESS`  |
| <0.1% |    0.8ms |   360 |  2.1µs | 15.0µs | `V8.GC_HEAP_EPILOGUE`                                   |

##### Script

|    % | CPU time | Count |   Mean |   Max | Span                                       |
| ---: | -------: | ----: | -----: | ----: | ------------------------------------------ |
| 1.0% |   75.1ms | 2,524 | 29.7µs | 0.4ms | `V8.HandleInterrupts`                      |
| 0.8% |   55.3ms | 7,319 |  7.6µs | 0.3ms | `V8.BytecodeBudgetInterrupt`               |
| 0.2% |   12.4ms | 2,506 |  5.0µs | 0.1ms | `V8.StackGuard`                            |
| 0.1% |    7.7ms |   535 | 14.4µs | 0.3ms | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### I/O

|     % | CPU time |  Count |   Mean |    Max | Span               |
| ----: | -------: | -----: | -----: | -----: | ------------------ |
|  0.7% |   49.9ms |  1,488 | 33.5µs |  0.2ms | `fs.sync.open`     |
|  0.6% |   40.9ms | 13,276 |  3.1µs |  0.1ms | `fs.sync.stat`     |
|  0.2% |   15.7ms |  1,487 | 10.6µs |  6.4ms | `fs.sync.read`     |
|  0.1% |    6.5ms |    280 | 23.2µs |  0.1ms | `fs.sync.realpath` |
| <0.1% |    3.4ms |  1,487 |  2.3µs | 23.0µs | `fs.sync.close`    |
| <0.1% |    2.6ms |  1,487 |  1.7µs | 13.0µs | `fs.sync.fstat`    |
| <0.1% |    1.6ms |     28 |  0.1ms |  0.1ms | `fs.sync.readdir`  |
| <0.1% |    0.1ms |     18 |  4.3µs |  9.0µs | `fs.sync.lstat`    |
| <0.1% |    5.0µs |      1 |  5.0µs |  5.0µs | `fs.sync.readlink` |

### Total CPU time

Thread spans with the most time on a CPU, including child spans.

|     % | CPU time |  Count |   Mean |    Max | Span                                           |
| ----: | -------: | -----: | -----: | -----: | ---------------------------------------------- |
| 11.0% |  802.8ms |    358 |  2.2ms | 10.9ms | `MinorGC`                                      |
| 10.7% |  781.2ms |    358 |  2.2ms | 10.9ms | `V8.GCScavenger`                               |
| 10.6% |  775.4ms |    358 |  2.2ms | 10.8ms | `V8.GC_SCAVENGER`                              |
| 10.4% |  760.4ms |    358 |  2.1ms | 10.8ms | `V8.GC_SCAVENGER_SCAVENGE`                     |
|  9.7% |  707.3ms |  1,106 |  0.6ms |  4.2ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
|  6.4% |  470.7ms |    358 |  1.3ms | 10.2ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`      |
|  6.3% |  457.6ms |    389 |  1.2ms | 10.2ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`            |
|  2.6% |  192.8ms |     15 | 12.9ms | 51.4ms | `V8.GC_MC_BACKGROUND_MARKING`                  |
|  1.3% |   93.6ms |  2,506 | 37.4µs |  2.8ms | `V8.StackGuard`                                |
|  1.1% |   81.8ms |  2,524 | 32.4µs |  2.8ms | `V8.HandleInterrupts`                          |
|  0.8% |   55.3ms |  7,319 |  7.6µs |  0.3ms | `V8.BytecodeBudgetInterrupt`                   |
|  0.7% |   49.9ms |  1,488 | 33.5µs |  0.2ms | `fs.sync.open`                                 |
|  0.6% |   40.9ms | 13,276 |  3.1µs |  0.1ms | `fs.sync.stat`                                 |
|  0.5% |   38.9ms |     11 |  3.5ms |  9.7ms | `V8.GC_MC_BACKGROUND_SWEEPING`                 |
|  0.4% |   27.0ms |    358 |  0.1ms |  0.2ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`               |
|  0.2% |   15.7ms |  1,487 | 10.6µs |  6.4ms | `fs.sync.read`                                 |
|  0.2% |   12.7ms |  1,541 |  8.2µs |  0.1ms | `V8.DeoptimizeCode`                            |
|  0.1% |    8.4ms |    358 | 23.4µs |  0.2ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`            |
|  0.1% |    7.8ms |    535 | 14.5µs |  0.3ms | `V8.BytecodeBudgetInterruptWithStackCheck`     |
|  0.1% |    6.7ms |    358 | 18.7µs |  0.1ms | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`          |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection

|     % | CPU time | Count |   Mean |    Max | Span                                            |
| ----: | -------: | ----: | -----: | -----: | ----------------------------------------------- |
|  9.7% |  707.3ms | 1,106 |  0.6ms |  4.2ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL`  |
|  2.6% |  192.8ms |    15 | 12.9ms | 51.4ms | `V8.GC_MC_BACKGROUND_MARKING`                   |
|  0.5% |   38.9ms |    11 |  3.5ms |  9.7ms | `V8.GC_MC_BACKGROUND_SWEEPING`                  |
|  0.1% |    5.4ms |     2 |  2.7ms |  2.8ms | `V8.GCHandleGCRequest`                          |
|  0.1% |    3.9ms |    31 |  0.1ms |  0.2ms | `Evacuator::EvacuatePage`                       |
|  0.1% |    3.9ms |    31 |  0.1ms |  0.2ms | `FullEvacuator::RawEvacuatePage`                |
|  0.1% |    3.8ms |    31 |  0.1ms |  0.2ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail`   |
| <0.1% |    3.6ms |   209 | 17.4µs |  0.1ms | `V8.GC_BACKGROUND_UNPARK`                       |
| <0.1% |    3.6ms |     4 |  0.9ms |  0.9ms | `V8.GC_MC_BACKGROUND_EVACUATE_COPY`             |
| <0.1% |    3.3ms |   126 | 26.1µs |  0.1ms | `V8.GC_BACKGROUND_SAFEPOINT`                    |
| <0.1% |    1.4ms |    25 |  0.1ms |  0.1ms | `V8.GCDeoptMarkedAllocationSites`               |
| <0.1% |    0.5ms |    53 |  9.5µs | 25.0µs | `V8.GC_BACKGROUND_YOUNG_ARRAY_BUFFER_SWEEP`     |
| <0.1% |    0.5ms |     2 |  0.2ms |  0.4ms | `MarkCompactCollector::EvacuatePagesInParallel` |
| <0.1% |    0.4ms |   358 |  1.0µs | 11.0µs | `Parallel scavenge started`                     |
| <0.1% |    0.3ms |    53 |  5.3µs | 21.0µs | `V8.GC_MINOR_MS_BACKGROUND_SWEEPING`            |
| <0.1% |    0.2ms |   301 |  0.8µs |  4.0µs | `Major concurrent marking rescheduled`          |
| <0.1% |    0.1ms |    66 |  2.1µs | 12.0µs | `RememberedSetUpdatingItem::Process`            |
| <0.1% |   29.0µs |     2 | 14.5µs | 24.0µs | `V8.GC_BACKGROUND_FULL_ARRAY_BUFFER_SWEEP`      |
| <0.1% |   14.0µs |     1 | 14.0µs | 14.0µs | `Major concurrent marking paused`               |
| <0.1% |    5.0µs |     3 |  1.7µs |  2.0µs | `Major concurrent marking started`              |

##### Garbage collection pause

|     % | CPU time | Count |   Mean |    Max | Span                                      |
| ----: | -------: | ----: | -----: | -----: | ----------------------------------------- |
| 11.0% |  802.8ms |   358 |  2.2ms | 10.9ms | `MinorGC`                                 |
| 10.7% |  781.2ms |   358 |  2.2ms | 10.9ms | `V8.GCScavenger`                          |
| 10.6% |  775.4ms |   358 |  2.2ms | 10.8ms | `V8.GC_SCAVENGER`                         |
| 10.4% |  760.4ms |   358 |  2.1ms | 10.8ms | `V8.GC_SCAVENGER_SCAVENGE`                |
|  6.4% |  470.7ms |   358 |  1.3ms | 10.2ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |
|  6.3% |  457.6ms |   389 |  1.2ms | 10.2ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`       |
|  0.4% |   27.0ms |   358 |  0.1ms |  0.2ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`          |
|  0.1% |    8.4ms |   358 | 23.4µs |  0.2ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`       |
|  0.1% |    6.7ms |   358 | 18.7µs |  0.1ms | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`     |
|  0.1% |    5.9ms |   299 | 19.8µs |  0.1ms | `V8.GCIncrementalMarking`                 |
|  0.1% |    5.4ms |     2 |  2.7ms |  2.8ms | `MajorGC`                                 |
|  0.1% |    5.2ms |     2 |  2.6ms |  2.8ms | `V8.GCFinalizeMC`                         |
|  0.1% |    5.2ms |     2 |  2.6ms |  2.8ms | `V8.GC_MARK_COMPACTOR`                    |
|  0.1% |    5.0ms |   299 | 16.7µs |  0.1ms | `V8.GC_MC_INCREMENTAL`                    |
| <0.1% |    2.7ms |   360 |  7.5µs |  0.1ms | `V8.GC_HEAP_EPILOGUE_SAFEPOINT`           |
| <0.1% |    2.6ms |   360 |  7.2µs |  1.1ms | `V8.GC_HEAP_PROLOGUE_SAFEPOINT`           |
| <0.1% |    2.0ms |     4 |  0.5ms |  1.0ms | `V8.GC_MC_EVACUATE`                       |
| <0.1% |    1.6ms |     2 |  0.8ms |  1.2ms | `V8.GC_MC_MARK`                           |
| <0.1% |    1.6ms |   363 |  4.3µs | 25.0µs | `V8.GC_TIME_TO_SAFEPOINT`                 |
| <0.1% |    1.0ms |   358 |  2.9µs |  0.4ms | `V8.GC_SCAVENGER_SCAVENGE_UPDATE_REFS`    |

##### Script

|    % | CPU time | Count |   Mean |   Max | Span                                       |
| ---: | -------: | ----: | -----: | ----: | ------------------------------------------ |
| 1.3% |   93.6ms | 2,506 | 37.4µs | 2.8ms | `V8.StackGuard`                            |
| 1.1% |   81.8ms | 2,524 | 32.4µs | 2.8ms | `V8.HandleInterrupts`                      |
| 0.8% |   55.3ms | 7,319 |  7.6µs | 0.3ms | `V8.BytecodeBudgetInterrupt`               |
| 0.1% |    7.8ms |   535 | 14.5µs | 0.3ms | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### I/O

|     % | CPU time |  Count |   Mean |    Max | Span               |
| ----: | -------: | -----: | -----: | -----: | ------------------ |
|  0.7% |   49.9ms |  1,488 | 33.5µs |  0.2ms | `fs.sync.open`     |
|  0.6% |   40.9ms | 13,276 |  3.1µs |  0.1ms | `fs.sync.stat`     |
|  0.2% |   15.7ms |  1,487 | 10.6µs |  6.4ms | `fs.sync.read`     |
|  0.1% |    6.5ms |    280 | 23.2µs |  0.1ms | `fs.sync.realpath` |
| <0.1% |    3.4ms |  1,487 |  2.3µs | 23.0µs | `fs.sync.close`    |
| <0.1% |    2.6ms |  1,487 |  1.7µs | 13.0µs | `fs.sync.fstat`    |
| <0.1% |    1.6ms |     28 |  0.1ms |  0.1ms | `fs.sync.readdir`  |
| <0.1% |    0.1ms |     18 |  4.3µs |  9.0µs | `fs.sync.lstat`    |
| <0.1% |    5.0µs |      1 |  5.0µs |  5.0µs | `fs.sync.readlink` |

### Count

Thread spans with the most occurrences recorded.

|     % |  Count | Span                                           |
| ----: | -----: | ---------------------------------------------- |
| 29.4% | 13,276 | `fs.sync.stat`                                 |
| 16.2% |  7,319 | `V8.BytecodeBudgetInterrupt`                   |
|  5.6% |  2,524 | `V8.HandleInterrupts`                          |
|  5.6% |  2,506 | `V8.StackGuard`                                |
|  3.4% |  1,541 | `V8.DeoptimizeCode`                            |
|  3.3% |  1,488 | `fs.sync.open`                                 |
|  3.3% |  1,487 | `fs.sync.fstat`                                |
|  3.3% |  1,487 | `fs.sync.read`                                 |
|  3.3% |  1,487 | `fs.sync.close`                                |
|  2.5% |  1,106 | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
|  1.2% |    535 | `V8.BytecodeBudgetInterruptWithStackCheck`     |
|  0.9% |    389 | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`            |
|  0.8% |    363 | `V8.GC_TIME_TO_SAFEPOINT`                      |
|  0.8% |    360 | `V8.GC_HEAP_PROLOGUE`                          |
|  0.8% |    360 | `V8.GC_HEAP_PROLOGUE_SAFEPOINT`                |
|  0.8% |    360 | `V8.GC_HEAP_EPILOGUE_SAFEPOINT`                |
|  0.8% |    360 | `V8.GC_HEAP_EPILOGUE_REDUCE_NEW_SPACE`         |
|  0.8% |    360 | `V8.GC_HEAP_EPILOGUE`                          |
|  0.8% |    360 | `V8.GC_HEAP_DUMP_STATISTICS`                   |
|  0.8% |    360 | `V8.GC_HEAP_EXTERNAL_EPILOGUE`                 |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection

|     % | Count | Span                                            |
| ----: | ----: | ----------------------------------------------- |
|  2.5% | 1,106 | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL`  |
|  0.8% |   358 | `Parallel scavenge started`                     |
|  0.7% |   301 | `Major concurrent marking rescheduled`          |
|  0.5% |   209 | `V8.GC_BACKGROUND_UNPARK`                       |
|  0.3% |   126 | `V8.GC_BACKGROUND_SAFEPOINT`                    |
|  0.1% |    66 | `RememberedSetUpdatingItem::Process`            |
|  0.1% |    53 | `V8.GC_MINOR_MS_BACKGROUND_SWEEPING`            |
|  0.1% |    53 | `V8.GC_BACKGROUND_YOUNG_ARRAY_BUFFER_SWEEP`     |
|  0.1% |    31 | `Evacuator::EvacuatePage`                       |
|  0.1% |    31 | `FullEvacuator::RawEvacuatePage`                |
|  0.1% |    31 | `LiveObjectVisitor::VisitMarkedObjectsNoFail`   |
|  0.1% |    25 | `V8.GCDeoptMarkedAllocationSites`               |
| <0.1% |    15 | `V8.GC_MC_BACKGROUND_MARKING`                   |
| <0.1% |    11 | `V8.GC_MC_BACKGROUND_SWEEPING`                  |
| <0.1% |     4 | `V8.GC_MC_BACKGROUND_EVACUATE_COPY`             |
| <0.1% |     3 | `Major concurrent marking started`              |
| <0.1% |     2 | `V8.GCHandleGCRequest`                          |
| <0.1% |     2 | `ClearStringTableJob started`                   |
| <0.1% |     2 | `MarkCompactCollector::EvacuatePagesInParallel` |
| <0.1% |     2 | `PageEvacuationJob started`                     |

##### Garbage collection pause

|    % | Count | Span                                                    |
| ---: | ----: | ------------------------------------------------------- |
| 0.9% |   389 | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`                     |
| 0.8% |   363 | `V8.GC_TIME_TO_SAFEPOINT`                               |
| 0.8% |   360 | `V8.GC_HEAP_PROLOGUE`                                   |
| 0.8% |   360 | `V8.GC_HEAP_PROLOGUE_SAFEPOINT`                         |
| 0.8% |   360 | `V8.GC_HEAP_EPILOGUE_SAFEPOINT`                         |
| 0.8% |   360 | `V8.GC_HEAP_EPILOGUE_REDUCE_NEW_SPACE`                  |
| 0.8% |   360 | `V8.GC_HEAP_EPILOGUE`                                   |
| 0.8% |   360 | `V8.GC_HEAP_DUMP_STATISTICS`                            |
| 0.8% |   360 | `V8.GC_HEAP_EXTERNAL_EPILOGUE`                          |
| 0.8% |   358 | `MinorGC`                                               |
| 0.8% |   358 | `V8.GCScavenger`                                        |
| 0.8% |   358 | `V8.GC_SCAVENGER`                                       |
| 0.8% |   358 | `V8.GC_SCAVENGER_SCAVENGE`                              |
| 0.8% |   358 | `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_IDENTIFY` |
| 0.8% |   358 | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`                        |
| 0.8% |   358 | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`               |
| 0.8% |   358 | `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_PROCESS`  |
| 0.8% |   358 | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`                     |
| 0.8% |   358 | `V8.GC_SCAVENGER_SCAVENGE_UPDATE_REFS`                  |
| 0.8% |   358 | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`                   |

##### Script

|     % | Count | Span                                       |
| ----: | ----: | ------------------------------------------ |
| 16.2% | 7,319 | `V8.BytecodeBudgetInterrupt`               |
|  5.6% | 2,524 | `V8.HandleInterrupts`                      |
|  5.6% | 2,506 | `V8.StackGuard`                            |
|  1.2% |   535 | `V8.BytecodeBudgetInterruptWithStackCheck` |
| <0.1% |     1 | `RunMicrotasks`                            |

##### I/O

|     % |  Count | Span               |
| ----: | -----: | ------------------ |
| 29.4% | 13,276 | `fs.sync.stat`     |
|  3.3% |  1,488 | `fs.sync.open`     |
|  3.3% |  1,487 | `fs.sync.fstat`    |
|  3.3% |  1,487 | `fs.sync.read`     |
|  3.3% |  1,487 | `fs.sync.close`    |
|  0.6% |    280 | `fs.sync.realpath` |
|  0.1% |     28 | `fs.sync.readdir`  |
| <0.1% |     18 | `fs.sync.lstat`    |
| <0.1% |      1 | `fs.sync.readlink` |

## Longest async spans

Spans of operations that stay pending while threads do other work. Async spans overlap one another, so their times can sum to more than the trace's duration.

### Elapsed time

Async spans with the most time elapsed from start to end.

|  Time | Count |  Mean |   Max | Span               |
| ----: | ----: | ----: | ----: | ------------------ |
| 6.1ms |    47 | 0.1ms | 3.6ms | `PROMISE_CALLBACK` |

#### Parents

Parent spans with the largest contribution to each span's elapsed time.

##### `PROMISE_CALLBACK`

|      % |  Time | Count |  Mean |   Max | Parent    |
| -----: | ----: | ----: | ----: | ----: | --------- |
| 100.0% | 6.1ms |    47 | 0.1ms | 3.6ms | `PROMISE` |

#### Longest instances

Instances of each span with the most time.

##### `PROMISE_CALLBACK`

|     % |  Time |  Start |
| ----: | ----: | -----: |
| 58.2% | 3.6ms |  8.0ms |
| 11.2% | 0.7ms |  6.8ms |
|  8.0% | 0.5ms | 11.6ms |
|  5.9% | 0.4ms | 12.6ms |
|  4.1% | 0.3ms |  7.5ms |

### Count

Async spans with the most occurrences recorded.

|     % | Count | Span               |
| ----: | ----: | ------------------ |
| 62.2% |    79 | `PROMISE`          |
| 37.0% |    47 | `PROMISE_CALLBACK` |
|  0.8% |     1 | `PIPEWRAP`         |

## Most frequent instants

### Count

Instants with the most occurrences recorded.

#### Categories

Categories accounting for at least 1.0% of instants.

##### Garbage collection

|     % | Count | Instant                            |
| ----: | ----: | ---------------------------------- |
| 98.9% |   360 | `V8.GC_Heap_Stats`                 |
|  0.5% |     2 | `V8.GCMarkCompactorSummary`        |
|  0.5% |     2 | `V8.GCMarkCompactorMarkingSummary` |

#### Threads

Threads with the largest contribution to each instant's count.

##### `V8.GC_Heap_Stats`

|      % | Count | Thread                 |
| -----: | ----: | ---------------------- |
| 100.0% |   360 | `JavaScriptMainThread` |

##### `V8.GCMarkCompactorSummary`

|      % | Count | Thread                 |
| -----: | ----: | ---------------------- |
| 100.0% |     2 | `JavaScriptMainThread` |

##### `V8.GCMarkCompactorMarkingSummary`

|      % | Count | Thread                 |
| -----: | ----: | ---------------------- |
| 100.0% |     2 | `JavaScriptMainThread` |

## Gauges

Gauges with the most readings. Means are weighted by how long each level lasted.

| Gauge                         | Readings |                Min |    Mean |              Max |    First |    Last | Trend                  |
| ----------------------------- | -------: | -----------------: | ------: | ---------------: | -------: | ------: | ---------------------- |
| `Heap used before collection` |      360 | 17.6 MiB at 99.5ms | 358 MiB | 795 MiB at 7.30s | 17.8 MiB | 795 MiB | `▁▂▂▂▂▃▃▃▃▃▄▅▅▅▅▆▇▇▇█` |
| `Heap used after collection`  |      360 |   17 MiB at 99.0ms | 347 MiB | 789 MiB at 7.30s |   17 MiB | 789 MiB | `▁▂▂▂▂▃▃▃▃▃▄▅▅▅▅▆▇▇▇█` |
