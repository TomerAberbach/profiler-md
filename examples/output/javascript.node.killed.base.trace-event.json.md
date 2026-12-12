# Trace

Recorded 46,569 events over 13.29s.

| Category                 |     % |    Time |  Count |
| ------------------------ | ----: | ------: | -----: |
| Garbage collection       | 67.3% |   8.94s |  1,741 |
| Garbage collection pause | 31.7% |   4.21s | 12,076 |
| Script                   |  3.2% | 428.1ms | 12,664 |
| I/O                      |  1.7% | 224.7ms | 18,562 |
| Compilation              |  0.1% |  14.0ms |  1,442 |
| Other                    | <0.1% |   3.5ms |     84 |

Threads run concurrently, so percentages can sum to more than 100%.

## Threads

Threads with the most time in spans.

|     % |  Time |  Count | Thread                 |
| ----: | ----: | -----: | ---------------------- |
| 67.2% | 8.94s |  1,349 | `PlatformWorkerThread` |
| 36.7% | 4.88s | 45,093 | `JavaScriptMainThread` |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|     % |    Time |  Count |   Mean |     Max | Span                                           |
| ----: | ------: | -----: | -----: | ------: | ---------------------------------------------- |
| 30.9% |   4.10s |    236 | 17.4ms | 166.8ms | `V8.GC_BACKGROUND_UNPARK`                      |
| 27.3% |   3.63s |    165 | 22.0ms | 166.8ms | `V8.GC_BACKGROUND_SAFEPOINT`                   |
|  9.8% |   1.31s |    373 |  3.5ms |  73.1ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`            |
|  8.6% |   1.14s |    358 |  3.2ms |  46.3ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`      |
|  5.3% | 700.5ms |    799 |  0.9ms |   9.8ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
|  5.2% | 692.8ms |    363 |  1.9ms |  46.1ms | `V8.GC_TIME_TO_SAFEPOINT`                      |
|  3.9% | 524.1ms |    358 |  1.5ms |  32.4ms | `V8.GC_SCAVENGER_SCAVENGE`                     |
|  3.5% | 462.1ms |     26 | 17.8ms |  56.5ms | `V8.GC_MC_BACKGROUND_MARKING`                  |
|  1.8% | 234.1ms |  2,122 |  0.1ms |  18.7ms | `V8.HandleInterrupts`                          |
|  1.0% | 128.0ms |    358 |  0.4ms |  63.3ms | `MinorGC`                                      |
|  0.7% |  89.1ms |  1,415 |  0.1ms |  11.9ms | `fs.sync.open`                                 |
|  0.6% |  83.9ms |    358 |  0.2ms |  27.3ms | `V8.GCScavenger`                               |
|  0.6% |  81.8ms |  7,859 | 10.4µs |   5.6ms | `V8.BytecodeBudgetInterrupt`                   |
|  0.6% |  80.4ms |  2,110 | 38.1µs |  13.2ms | `V8.StackGuard`                                |
|  0.5% |  71.6ms |  1,415 |  0.1ms |   5.1ms | `fs.sync.read`                                 |
|  0.4% |  57.8ms |    358 |  0.2ms |  21.7ms | `V8.GC_SCAVENGER`                              |
|  0.4% |  49.0ms | 12,577 |  3.9µs |   5.3ms | `fs.sync.stat`                                 |
|  0.4% |  48.8ms |    358 |  0.1ms |  33.0ms | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`          |
|  0.3% |  41.3ms |      7 |  5.9ms |   9.4ms | `V8.GC_MC_BACKGROUND_SWEEPING`                 |
|  0.2% |  32.0ms |    922 | 34.7µs |  31.2ms | `Major concurrent marking rescheduled`         |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection

|     % |    Time | Count |   Mean |     Max | Span                                            |
| ----: | ------: | ----: | -----: | ------: | ----------------------------------------------- |
| 30.9% |   4.10s |   236 | 17.4ms | 166.8ms | `V8.GC_BACKGROUND_UNPARK`                       |
| 27.3% |   3.63s |   165 | 22.0ms | 166.8ms | `V8.GC_BACKGROUND_SAFEPOINT`                    |
|  5.3% | 700.5ms |   799 |  0.9ms |   9.8ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL`  |
|  3.5% | 462.1ms |    26 | 17.8ms |  56.5ms | `V8.GC_MC_BACKGROUND_MARKING`                   |
|  0.3% |  41.3ms |     7 |  5.9ms |   9.4ms | `V8.GC_MC_BACKGROUND_SWEEPING`                  |
|  0.2% |  32.0ms |   922 | 34.7µs |  31.2ms | `Major concurrent marking rescheduled`          |
|  0.1% |   8.0ms |    56 |  0.1ms |   0.5ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail`   |
| <0.1% |   1.8ms |    26 |  0.1ms |   0.2ms | `V8.GCDeoptMarkedAllocationSites`               |
| <0.1% |   1.4ms |     2 |  0.7ms |   1.3ms | `MarkCompactCollector::EvacuatePagesInParallel` |
| <0.1% |   0.7ms |     2 |  0.4ms |   0.7ms | `V8.GC_BACKGROUND_FULL_ARRAY_BUFFER_SWEEP`      |
| <0.1% |   0.6ms |    51 | 12.7µs |   0.1ms | `V8.GC_BACKGROUND_YOUNG_ARRAY_BUFFER_SWEEP`     |
| <0.1% |   0.4ms |    51 |  8.0µs |  24.0µs | `V8.GC_MINOR_MS_BACKGROUND_SWEEPING`            |
| <0.1% |   0.4ms |   358 |  1.0µs |  12.0µs | `Parallel scavenge started`                     |
| <0.1% |   0.3ms |    86 |  3.9µs |  32.0µs | `RememberedSetUpdatingItem::Process`            |
| <0.1% |   0.2ms |    56 |  3.2µs |  23.0µs | `FullEvacuator::RawEvacuatePage`                |
| <0.1% |   0.2ms |    12 | 12.5µs |  28.0µs | `ConcurrentMarking::RunMajor Preempted`         |
| <0.1% |   0.1ms |    56 |  2.5µs |   7.0µs | `Evacuator::EvacuatePage`                       |
| <0.1% |  49.0µs |     4 | 12.3µs |  26.0µs | `Major concurrent marking paused`               |
| <0.1% |  26.0µs |     4 |  6.5µs |  24.0µs | `Major concurrent marking resumed`              |
| <0.1% |  13.0µs |     2 |  6.5µs |   8.0µs | `V8.GCHandleGCRequest`                          |

##### Garbage collection pause

|     % |    Time | Count |   Mean |    Max | Span                                                    |
| ----: | ------: | ----: | -----: | -----: | ------------------------------------------------------- |
|  9.8% |   1.31s |   373 |  3.5ms | 73.1ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`                     |
|  8.6% |   1.14s |   358 |  3.2ms | 46.3ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`               |
|  5.2% | 692.8ms |   363 |  1.9ms | 46.1ms | `V8.GC_TIME_TO_SAFEPOINT`                               |
|  3.9% | 524.1ms |   358 |  1.5ms | 32.4ms | `V8.GC_SCAVENGER_SCAVENGE`                              |
|  1.0% | 128.0ms |   358 |  0.4ms | 63.3ms | `MinorGC`                                               |
|  0.6% |  83.9ms |   358 |  0.2ms | 27.3ms | `V8.GCScavenger`                                        |
|  0.4% |  57.8ms |   358 |  0.2ms | 21.7ms | `V8.GC_SCAVENGER`                                       |
|  0.4% |  48.8ms |   358 |  0.1ms | 33.0ms | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`                   |
|  0.2% |  31.1ms |   358 |  0.1ms |  2.1ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`                        |
|  0.2% |  24.1ms |   920 | 26.2µs |  1.9ms | `V8.GC_MC_INCREMENTAL`                                  |
|  0.2% |  20.2ms |   358 |  0.1ms | 18.5ms | `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_PROCESS`  |
|  0.1% |  19.5ms |   360 |  0.1ms | 16.1ms | `V8.GC_HEAP_EPILOGUE_SAFEPOINT`                         |
|  0.1% |  14.3ms |   358 | 40.0µs |  1.6ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`                     |
|  0.1% |  13.8ms |     2 |  6.9ms | 13.7ms | `V8.GC_MC_CLEAR_JOIN_JOB`                               |
|  0.1% |  12.7ms |     2 |  6.4ms | 11.9ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_TO_NEW_ROOTS`        |
|  0.1% |  10.3ms |     4 |  2.6ms |  9.2ms | `V8.GC_MC_COMPLETE_SWEEPING`                            |
|  0.1% |   8.4ms |   360 | 23.4µs |  7.5ms | `V8.GC_HEAP_EPILOGUE`                                   |
| <0.1% |   4.9ms |     2 |  2.4ms |  4.8ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL_JOIN`              |
| <0.1% |   3.5ms |   358 |  9.8µs |  2.4ms | `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_IDENTIFY` |
| <0.1% |   3.4ms |   360 |  9.3µs |  1.5ms | `V8.GC_HEAP_PROLOGUE_SAFEPOINT`                         |

##### Script

|    % |    Time | Count |   Mean |    Max | Span                                       |
| ---: | ------: | ----: | -----: | -----: | ------------------------------------------ |
| 1.8% | 234.1ms | 2,122 |  0.1ms | 18.7ms | `V8.HandleInterrupts`                      |
| 0.6% |  81.8ms | 7,859 | 10.4µs |  5.6ms | `V8.BytecodeBudgetInterrupt`               |
| 0.6% |  80.4ms | 2,110 | 38.1µs | 13.2ms | `V8.StackGuard`                            |
| 0.2% |  31.8ms |   525 |  0.1ms | 24.2ms | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### I/O

|     % |   Time |  Count |   Mean |    Max | Span               |
| ----: | -----: | -----: | -----: | -----: | ------------------ |
|  0.7% | 89.1ms |  1,415 |  0.1ms | 11.9ms | `fs.sync.open`     |
|  0.5% | 71.6ms |  1,415 |  0.1ms |  5.1ms | `fs.sync.read`     |
|  0.4% | 49.0ms | 12,577 |  3.9µs |  5.3ms | `fs.sync.stat`     |
|  0.1% |  6.8ms |    279 | 24.2µs |  0.1ms | `fs.sync.realpath` |
| <0.1% |  3.8ms |  1,415 |  2.7µs | 37.0µs | `fs.sync.close`    |
| <0.1% |  2.6ms |  1,414 |  1.9µs | 31.0µs | `fs.sync.fstat`    |
| <0.1% |  1.7ms |     28 |  0.1ms |  0.1ms | `fs.sync.readdir`  |
| <0.1% |  0.1ms |     18 |  3.9µs |  9.0µs | `fs.sync.lstat`    |
| <0.1% |  6.0µs |      1 |  6.0µs |  6.0µs | `fs.sync.readlink` |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`

|      % |  Time | Count |  Mean |    Max | Parent                                    |
| -----: | ----: | ----: | ----: | -----: | ----------------------------------------- |
| 100.0% | 1.31s |   373 | 3.5ms | 73.1ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`

|      % |  Time | Count |  Mean |    Max | Parent                     |
| -----: | ----: | ----: | ----: | -----: | -------------------------- |
| 100.0% | 1.14s |   358 | 3.2ms | 46.3ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_TIME_TO_SAFEPOINT`

|      % |    Time | Count |  Mean |    Max | Parent                |
| -----: | ------: | ----: | ----: | -----: | --------------------- |
| 100.0% | 692.6ms |   358 | 1.9ms | 46.1ms | `V8.GCScavenger`      |
|  <0.1% |   0.1ms |     2 | 0.1ms |  0.1ms | `V8.GCFinalizeMC`     |
|  <0.1% |   2.0µs |     1 | 2.0µs |  2.0µs | `V8.HandleInterrupts` |

##### `V8.GC_SCAVENGER_SCAVENGE`

|      % |    Time | Count |  Mean |    Max | Parent            |
| -----: | ------: | ----: | ----: | -----: | ----------------- |
| 100.0% | 524.1ms |   358 | 1.5ms | 32.4ms | `V8.GC_SCAVENGER` |

##### `V8.HandleInterrupts`

|     % |    Time | Count |   Mean |    Max | Parent                                     |
| ----: | ------: | ----: | -----: | -----: | ------------------------------------------ |
| 99.9% | 233.8ms | 2,110 |  0.1ms | 18.7ms | `V8.StackGuard`                            |
| <0.1% |  35.0µs |     2 | 17.5µs | 24.0µs | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### `V8.GCScavenger`

|      % |   Time | Count |  Mean |    Max | Parent    |
| -----: | -----: | ----: | ----: | -----: | --------- |
| 100.0% | 83.9ms |   358 | 0.2ms | 27.3ms | `MinorGC` |

##### `V8.GC_SCAVENGER`

|      % |   Time | Count |  Mean |    Max | Parent           |
| -----: | -----: | ----: | ----: | -----: | ---------------- |
| 100.0% | 57.8ms |   358 | 0.2ms | 21.7ms | `V8.GCScavenger` |

##### `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`

|      % |   Time | Count |  Mean |    Max | Parent                     |
| -----: | -----: | ----: | ----: | -----: | -------------------------- |
| 100.0% | 48.8ms |   358 | 0.1ms | 33.0ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `Major concurrent marking rescheduled`

|      % |   Time | Count |   Mean |    Max | Parent                                         |
| -----: | -----: | ----: | -----: | -----: | ---------------------------------------------- |
| 100.0% | 31.9ms |   918 | 34.8µs | 31.2ms | `V8.GC_MC_INCREMENTAL`                         |
|  <0.1% | 11.0µs |     2 |  5.5µs |  7.0µs | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`          |
|  <0.1% |  2.0µs |     2 |  1.0µs |  1.0µs | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING` |

##### `V8.GC_SCAVENGER_SCAVENGE_ROOTS`

|      % |   Time | Count |  Mean |   Max | Parent                     |
| -----: | -----: | ----: | ----: | ----: | -------------------------- |
| 100.0% | 31.1ms |   358 | 0.1ms | 2.1ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_MC_INCREMENTAL`

|      % |   Time | Count |   Mean |   Max | Parent                    |
| -----: | -----: | ----: | -----: | ----: | ------------------------- |
| 100.0% | 24.1ms |   920 | 26.2µs | 1.9ms | `V8.GCIncrementalMarking` |

##### `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_PROCESS`

|      % |   Time | Count |  Mean |    Max | Parent                     |
| -----: | -----: | ----: | ----: | -----: | -------------------------- |
| 100.0% | 20.2ms |   358 | 0.1ms | 18.5ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_HEAP_EPILOGUE_SAFEPOINT`

|     % |   Time | Count |   Mean |    Max | Parent                 |
| ----: | -----: | ----: | -----: | -----: | ---------------------- |
| 99.9% | 19.5ms |   358 |  0.1ms | 16.1ms | `V8.GC_SCAVENGER`      |
|  0.1% | 29.0µs |     2 | 14.5µs | 15.0µs | `V8.GC_MARK_COMPACTOR` |

##### `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`

|      % |   Time | Count |   Mean |   Max | Parent                     |
| -----: | -----: | ----: | -----: | ----: | -------------------------- |
| 100.0% | 14.3ms |   358 | 40.0µs | 1.6ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_MC_CLEAR_JOIN_JOB`

|      % |   Time | Count |  Mean |    Max | Parent           |
| -----: | -----: | ----: | ----: | -----: | ---------------- |
| 100.0% | 13.8ms |     2 | 6.9ms | 13.7ms | `V8.GC_MC_CLEAR` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS_TO_NEW_ROOTS`

|      % |   Time | Count |  Mean |    Max | Parent                              |
| -----: | -----: | ----: | ----: | -----: | ----------------------------------- |
| 100.0% | 12.7ms |     2 | 6.4ms | 11.9ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS` |

##### `V8.GC_MC_COMPLETE_SWEEPING`

|      % |   Time | Count |  Mean |   Max | Parent           |
| -----: | -----: | ----: | ----: | ----: | ---------------- |
| 100.0% | 10.3ms |     4 | 2.6ms | 9.2ms | `V8.GCScavenger` |

##### `V8.GC_HEAP_EPILOGUE`

|     % |  Time | Count |   Mean |   Max | Parent    |
| ----: | ----: | ----: | -----: | ----: | --------- |
| 99.9% | 8.4ms |   358 | 23.5µs | 7.5ms | `MinorGC` |
|  0.1% | 6.0µs |     2 |  3.0µs | 4.0µs | `MajorGC` |

##### `LiveObjectVisitor::VisitMarkedObjectsNoFail`

|      % |  Time | Count |  Mean |   Max | Parent                           |
| -----: | ----: | ----: | ----: | ----: | -------------------------------- |
| 100.0% | 8.0ms |    56 | 0.1ms | 0.5ms | `FullEvacuator::RawEvacuatePage` |

##### `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL_JOIN`

|      % |  Time | Count |  Mean |   Max | Parent                                |
| -----: | ----: | ----: | ----: | ----: | ------------------------------------- |
| 100.0% | 4.9ms |     2 | 2.4ms | 4.8ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL` |

##### `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_IDENTIFY`

|      % |  Time | Count |  Mean |   Max | Parent                     |
| -----: | ----: | ----: | ----: | ----: | -------------------------- |
| 100.0% | 3.5ms |   358 | 9.8µs | 2.4ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_HEAP_PROLOGUE_SAFEPOINT`

|     % |  Time | Count |  Mean |   Max | Parent                 |
| ----: | ----: | ----: | ----: | ----: | ---------------------- |
| 99.9% | 3.4ms |   358 | 9.4µs | 1.5ms | `V8.GC_SCAVENGER`      |
|  0.1% | 3.0µs |     2 | 1.5µs | 2.0µs | `V8.GC_MARK_COMPACTOR` |

##### `V8.GCDeoptMarkedAllocationSites`

|      % |  Time | Count |  Mean |   Max | Parent                |
| -----: | ----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 1.8ms |    26 | 0.1ms | 0.2ms | `V8.HandleInterrupts` |

##### `MarkCompactCollector::EvacuatePagesInParallel`

|      % |  Time | Count |  Mean |   Max | Parent                   |
| -----: | ----: | ----: | ----: | ----: | ------------------------ |
| 100.0% | 1.4ms |     2 | 0.7ms | 1.3ms | `V8.GC_MC_EVACUATE_COPY` |

##### `Parallel scavenge started`

|      % |  Time | Count |  Mean |    Max | Parent                                    |
| -----: | ----: | ----: | ----: | -----: | ----------------------------------------- |
| 100.0% | 0.4ms |   358 | 1.0µs | 12.0µs | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |

##### `RememberedSetUpdatingItem::Process`

|      % |  Time | Count |  Mean |    Max | Parent                                       |
| -----: | ----: | ----: | ----: | -----: | -------------------------------------------- |
| 100.0% | 0.3ms |    86 | 3.9µs | 32.0µs | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_PARALLEL` |

##### `FullEvacuator::RawEvacuatePage`

|      % |  Time | Count |  Mean |    Max | Parent                    |
| -----: | ----: | ----: | ----: | -----: | ------------------------- |
| 100.0% | 0.2ms |    56 | 3.2µs | 23.0µs | `Evacuator::EvacuatePage` |

##### `ConcurrentMarking::RunMajor Preempted`

|      % |  Time | Count |   Mean |    Max | Parent                        |
| -----: | ----: | ----: | -----: | -----: | ----------------------------- |
| 100.0% | 0.2ms |    12 | 12.5µs | 28.0µs | `V8.GC_MC_BACKGROUND_MARKING` |

##### `Evacuator::EvacuatePage`

|      % |  Time | Count |  Mean |   Max | Parent                            |
| -----: | ----: | ----: | ----: | ----: | --------------------------------- |
| 100.0% | 0.1ms |    56 | 2.5µs | 7.0µs | `V8.GC_MC_EVACUATE_COPY_PARALLEL` |

##### `Major concurrent marking paused`

|      % |   Time | Count |   Mean |    Max | Parent                     |
| -----: | -----: | ----: | -----: | -----: | -------------------------- |
| 100.0% | 49.0µs |     4 | 12.3µs | 26.0µs | `V8.GC_SCAVENGER_SCAVENGE` |

##### `Major concurrent marking resumed`

|      % |   Time | Count |  Mean |    Max | Parent                     |
| -----: | -----: | ----: | ----: | -----: | -------------------------- |
| 100.0% | 26.0µs |     4 | 6.5µs | 24.0µs | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GCHandleGCRequest`

|      % |   Time | Count |  Mean |   Max | Parent                |
| -----: | -----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 13.0µs |     2 | 6.5µs | 8.0µs | `V8.HandleInterrupts` |

### Total time

Thread spans with the most time, including child spans.

|     % |    Time |  Count |   Mean |     Max | Span                                           |
| ----: | ------: | -----: | -----: | ------: | ---------------------------------------------- |
| 30.9% |   4.10s |    236 | 17.4ms | 166.8ms | `V8.GC_BACKGROUND_UNPARK`                      |
| 30.8% |   4.10s |    358 | 11.5ms | 164.5ms | `MinorGC`                                      |
| 29.8% |   3.96s |    358 | 11.1ms | 164.5ms | `V8.GCScavenger`                               |
| 27.3% |   3.63s |    165 | 22.0ms | 166.8ms | `V8.GC_BACKGROUND_SAFEPOINT`                   |
| 23.9% |   3.18s |    358 |  8.9ms | 147.9ms | `V8.GC_SCAVENGER`                              |
| 23.3% |   3.09s |    358 |  8.6ms | 131.8ms | `V8.GC_SCAVENGER_SCAVENGE`                     |
| 18.4% |   2.45s |    358 |  6.8ms |  98.1ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`      |
|  9.8% |   1.31s |    373 |  3.5ms |  73.1ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`            |
|  5.3% | 700.5ms |    799 |  0.9ms |   9.8ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
|  5.2% | 692.8ms |    363 |  1.9ms |  46.1ms | `V8.GC_TIME_TO_SAFEPOINT`                      |
|  3.5% | 462.3ms |     26 | 17.8ms |  56.5ms | `V8.GC_MC_BACKGROUND_MARKING`                  |
|  2.7% | 364.6ms |  2,110 |  0.2ms |  38.2ms | `V8.StackGuard`                                |
|  2.1% | 284.5ms |  2,122 |  0.1ms |  38.2ms | `V8.HandleInterrupts`                          |
|  0.7% |  89.1ms |  1,415 |  0.1ms |  11.9ms | `fs.sync.open`                                 |
|  0.6% |  81.8ms |  7,859 | 10.4µs |   5.6ms | `V8.BytecodeBudgetInterrupt`                   |
|  0.5% |  71.6ms |  1,415 |  0.1ms |   5.1ms | `fs.sync.read`                                 |
|  0.4% |  59.3ms |    920 |  0.1ms |  31.3ms | `V8.GCIncrementalMarking`                      |
|  0.4% |  57.2ms |    920 |  0.1ms |  31.3ms | `V8.GC_MC_INCREMENTAL`                         |
|  0.4% |  49.0ms | 12,577 |  3.9µs |   5.3ms | `fs.sync.stat`                                 |
|  0.4% |  48.8ms |    358 |  0.1ms |  33.0ms | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`          |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection

|     % |    Time | Count |   Mean |     Max | Span                                            |
| ----: | ------: | ----: | -----: | ------: | ----------------------------------------------- |
| 30.9% |   4.10s |   236 | 17.4ms | 166.8ms | `V8.GC_BACKGROUND_UNPARK`                       |
| 27.3% |   3.63s |   165 | 22.0ms | 166.8ms | `V8.GC_BACKGROUND_SAFEPOINT`                    |
|  5.3% | 700.5ms |   799 |  0.9ms |   9.8ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL`  |
|  3.5% | 462.3ms |    26 | 17.8ms |  56.5ms | `V8.GC_MC_BACKGROUND_MARKING`                   |
|  0.4% |  47.9ms |     2 | 24.0ms |  38.2ms | `V8.GCHandleGCRequest`                          |
|  0.3% |  41.3ms |     7 |  5.9ms |   9.4ms | `V8.GC_MC_BACKGROUND_SWEEPING`                  |
|  0.2% |  32.0ms |   922 | 34.7µs |  31.2ms | `Major concurrent marking rescheduled`          |
|  0.1% |  10.0ms |     2 |  5.0ms |   5.8ms | `MarkCompactCollector::EvacuatePagesInParallel` |
|  0.1% |   8.5ms |    56 |  0.2ms |   0.5ms | `Evacuator::EvacuatePage`                       |
|  0.1% |   8.4ms |    56 |  0.1ms |   0.5ms | `FullEvacuator::RawEvacuatePage`                |
|  0.1% |   8.2ms |    56 |  0.1ms |   0.5ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail`   |
| <0.1% |   1.8ms |    26 |  0.1ms |   0.2ms | `V8.GCDeoptMarkedAllocationSites`               |
| <0.1% |   0.7ms |     2 |  0.4ms |   0.7ms | `V8.GC_BACKGROUND_FULL_ARRAY_BUFFER_SWEEP`      |
| <0.1% |   0.6ms |    51 | 12.7µs |   0.1ms | `V8.GC_BACKGROUND_YOUNG_ARRAY_BUFFER_SWEEP`     |
| <0.1% |   0.4ms |    51 |  8.0µs |  24.0µs | `V8.GC_MINOR_MS_BACKGROUND_SWEEPING`            |
| <0.1% |   0.4ms |   358 |  1.0µs |  12.0µs | `Parallel scavenge started`                     |
| <0.1% |   0.3ms |    86 |  3.9µs |  32.0µs | `RememberedSetUpdatingItem::Process`            |
| <0.1% |   0.2ms |    12 | 12.5µs |  28.0µs | `ConcurrentMarking::RunMajor Preempted`         |
| <0.1% |  49.0µs |     4 | 12.3µs |  26.0µs | `Major concurrent marking paused`               |
| <0.1% |  26.0µs |     4 |  6.5µs |  24.0µs | `Major concurrent marking resumed`              |

##### Garbage collection pause

|     % |    Time | Count |   Mean |     Max | Span                                                   |
| ----: | ------: | ----: | -----: | ------: | ------------------------------------------------------ |
| 30.8% |   4.10s |   358 | 11.5ms | 164.5ms | `MinorGC`                                              |
| 29.8% |   3.96s |   358 | 11.1ms | 164.5ms | `V8.GCScavenger`                                       |
| 23.9% |   3.18s |   358 |  8.9ms | 147.9ms | `V8.GC_SCAVENGER`                                      |
| 23.3% |   3.09s |   358 |  8.6ms | 131.8ms | `V8.GC_SCAVENGER_SCAVENGE`                             |
| 18.4% |   2.45s |   358 |  6.8ms |  98.1ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`              |
|  9.8% |   1.31s |   373 |  3.5ms |  73.1ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`                    |
|  5.2% | 692.8ms |   363 |  1.9ms |  46.1ms | `V8.GC_TIME_TO_SAFEPOINT`                              |
|  0.4% |  59.3ms |   920 |  0.1ms |  31.3ms | `V8.GCIncrementalMarking`                              |
|  0.4% |  57.2ms |   920 |  0.1ms |  31.3ms | `V8.GC_MC_INCREMENTAL`                                 |
|  0.4% |  48.8ms |   358 |  0.1ms |  33.0ms | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`                  |
|  0.4% |  47.9ms |     2 | 24.0ms |  38.2ms | `MajorGC`                                              |
|  0.4% |  47.8ms |     2 | 23.9ms |  38.2ms | `V8.GCFinalizeMC`                                      |
|  0.4% |  47.6ms |     2 | 23.8ms |  38.0ms | `V8.GC_MARK_COMPACTOR`                                 |
|  0.2% |  31.1ms |   358 |  0.1ms |   2.1ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`                       |
|  0.2% |  24.7ms |     4 |  6.2ms |  16.8ms | `V8.GC_MC_EVACUATE`                                    |
|  0.2% |  20.2ms |   358 |  0.1ms |  18.5ms | `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_PROCESS` |
|  0.2% |  19.9ms |   360 |  0.1ms |  16.1ms | `V8.GC_HEAP_EPILOGUE_SAFEPOINT`                        |
|  0.1% |  15.8ms |     2 |  7.9ms |  14.4ms | `V8.GC_MC_CLEAR`                                       |
|  0.1% |  14.7ms |     2 |  7.4ms |  14.0ms | `V8.GC_MC_CLEAR_JOIN_JOB`                              |
|  0.1% |  14.3ms |   358 | 40.0µs |   1.6ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`                    |

##### Script

|    % |    Time | Count |   Mean |    Max | Span                                       |
| ---: | ------: | ----: | -----: | -----: | ------------------------------------------ |
| 2.7% | 364.6ms | 2,110 |  0.2ms | 38.2ms | `V8.StackGuard`                            |
| 2.1% | 284.5ms | 2,122 |  0.1ms | 38.2ms | `V8.HandleInterrupts`                      |
| 0.6% |  81.8ms | 7,859 | 10.4µs |  5.6ms | `V8.BytecodeBudgetInterrupt`               |
| 0.2% |  31.8ms |   525 |  0.1ms | 24.2ms | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### I/O

|     % |   Time |  Count |   Mean |    Max | Span               |
| ----: | -----: | -----: | -----: | -----: | ------------------ |
|  0.7% | 89.1ms |  1,415 |  0.1ms | 11.9ms | `fs.sync.open`     |
|  0.5% | 71.6ms |  1,415 |  0.1ms |  5.1ms | `fs.sync.read`     |
|  0.4% | 49.0ms | 12,577 |  3.9µs |  5.3ms | `fs.sync.stat`     |
|  0.1% |  6.8ms |    279 | 24.2µs |  0.1ms | `fs.sync.realpath` |
| <0.1% |  3.8ms |  1,415 |  2.7µs | 37.0µs | `fs.sync.close`    |
| <0.1% |  2.6ms |  1,414 |  1.9µs | 31.0µs | `fs.sync.fstat`    |
| <0.1% |  1.7ms |     28 |  0.1ms |  0.1ms | `fs.sync.readdir`  |
| <0.1% |  0.1ms |     18 |  3.9µs |  9.0µs | `fs.sync.lstat`    |
| <0.1% |  6.0µs |      1 |  6.0µs |  6.0µs | `fs.sync.readlink` |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `MinorGC`

|      % |  Time | Count |   Mean |     Max | Attribute | Value                |
| -----: | ----: | ----: | -----: | ------: | --------- | -------------------- |
| 100.0% | 4.10s |   358 | 11.5ms | 164.5ms | `cause`   | `allocation failure` |

##### `MajorGC`

|      % |   Time | Count |   Mean |    Max | Attribute | Value                                          |
| -----: | -----: | ----: | -----: | -----: | --------- | ---------------------------------------------- |
| 100.0% | 47.9ms |     2 | 24.0ms | 38.2ms | `cause`   | `finalize incremental marking via stack guard` |

##### `FullEvacuator::RawEvacuatePage`

|     % |  Time | Count |  Mean |   Max | Attribute         | Value                |
| ----: | ----: | ----: | ----: | ----: | ----------------- | -------------------- |
| 92.9% | 7.8ms |    51 | 0.2ms | 0.5ms | `evacuation_mode` | `page-new-to-old`    |
|  7.1% | 0.6ms |     5 | 0.1ms | 0.2ms | `evacuation_mode` | `objects-new-to-old` |

#### Attribute amounts

Attribute amounts with the largest contribution to each span's total time.

##### `MinorGC`

|      % |  Time | Count | Attribute   |    Total |     Mean |      Max |
| -----: | ----: | ----: | ----------- | -------: | -------: | -------: |
| 100.0% | 4.10s |   358 | `reclaimed` | 4.12 GiB | 11.8 MiB | 15.6 MiB |

##### `MajorGC`

|      % |   Time | Count | Attribute   |    Total |     Mean |      Max |
| -----: | -----: | ----: | ----------- | -------: | -------: | -------: |
| 100.0% | 47.9ms |     2 | `reclaimed` | 12.9 MiB | 6.46 MiB | 10.9 MiB |

#### Threads

Threads with the largest contribution to each span's total time.

##### `V8.GC_BACKGROUND_UNPARK`

|      % |  Time | Count |   Mean |     Max | Thread                 |
| -----: | ----: | ----: | -----: | ------: | ---------------------- |
| 100.0% | 4.10s |   236 | 17.4ms | 166.8ms | `PlatformWorkerThread` |

##### `MinorGC`

|      % |  Time | Count |   Mean |     Max | Thread                 |
| -----: | ----: | ----: | -----: | ------: | ---------------------- |
| 100.0% | 4.10s |   358 | 11.5ms | 164.5ms | `JavaScriptMainThread` |

##### `V8.GCScavenger`

|      % |  Time | Count |   Mean |     Max | Thread                 |
| -----: | ----: | ----: | -----: | ------: | ---------------------- |
| 100.0% | 3.96s |   358 | 11.1ms | 164.5ms | `JavaScriptMainThread` |

##### `V8.GC_BACKGROUND_SAFEPOINT`

|      % |  Time | Count |   Mean |     Max | Thread                 |
| -----: | ----: | ----: | -----: | ------: | ---------------------- |
| 100.0% | 3.63s |   165 | 22.0ms | 166.8ms | `PlatformWorkerThread` |

##### `V8.GC_SCAVENGER`

|      % |  Time | Count |  Mean |     Max | Thread                 |
| -----: | ----: | ----: | ----: | ------: | ---------------------- |
| 100.0% | 3.18s |   358 | 8.9ms | 147.9ms | `JavaScriptMainThread` |

##### `V8.GC_SCAVENGER_SCAVENGE`

|      % |  Time | Count |  Mean |     Max | Thread                 |
| -----: | ----: | ----: | ----: | ------: | ---------------------- |
| 100.0% | 3.09s |   358 | 8.6ms | 131.8ms | `JavaScriptMainThread` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`

|      % |  Time | Count |  Mean |    Max | Thread                 |
| -----: | ----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 2.45s |   358 | 6.8ms | 98.1ms | `JavaScriptMainThread` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`

|      % |  Time | Count |  Mean |    Max | Thread                 |
| -----: | ----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 1.31s |   373 | 3.5ms | 73.1ms | `JavaScriptMainThread` |

##### `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL`

|      % |    Time | Count |  Mean |   Max | Thread                 |
| -----: | ------: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 700.5ms |   799 | 0.9ms | 9.8ms | `PlatformWorkerThread` |

##### `V8.GC_TIME_TO_SAFEPOINT`

|      % |    Time | Count |  Mean |    Max | Thread                 |
| -----: | ------: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 692.8ms |   363 | 1.9ms | 46.1ms | `JavaScriptMainThread` |

##### `V8.GC_MC_BACKGROUND_MARKING`

|      % |    Time | Count |   Mean |    Max | Thread                 |
| -----: | ------: | ----: | -----: | -----: | ---------------------- |
| 100.0% | 462.3ms |    26 | 17.8ms | 56.5ms | `PlatformWorkerThread` |

##### `V8.StackGuard`

|      % |    Time | Count |  Mean |    Max | Thread                 |
| -----: | ------: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 364.6ms | 2,110 | 0.2ms | 38.2ms | `JavaScriptMainThread` |

##### `V8.HandleInterrupts`

|      % |    Time | Count |  Mean |    Max | Thread                 |
| -----: | ------: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 284.5ms | 2,122 | 0.1ms | 38.2ms | `JavaScriptMainThread` |

##### `fs.sync.open`

|      % |   Time | Count |  Mean |    Max | Thread                 |
| -----: | -----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 89.1ms | 1,415 | 0.1ms | 11.9ms | `JavaScriptMainThread` |

##### `V8.BytecodeBudgetInterrupt`

|      % |   Time | Count |   Mean |   Max | Thread                 |
| -----: | -----: | ----: | -----: | ----: | ---------------------- |
| 100.0% | 81.8ms | 7,859 | 10.4µs | 5.6ms | `JavaScriptMainThread` |

##### `fs.sync.read`

|      % |   Time | Count |  Mean |   Max | Thread                 |
| -----: | -----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 71.6ms | 1,415 | 0.1ms | 5.1ms | `JavaScriptMainThread` |

##### `V8.GCIncrementalMarking`

|      % |   Time | Count |  Mean |    Max | Thread                 |
| -----: | -----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 59.3ms |   920 | 0.1ms | 31.3ms | `JavaScriptMainThread` |

##### `V8.GC_MC_INCREMENTAL`

|      % |   Time | Count |  Mean |    Max | Thread                 |
| -----: | -----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 57.2ms |   920 | 0.1ms | 31.3ms | `JavaScriptMainThread` |

##### `fs.sync.stat`

|      % |   Time |  Count |  Mean |   Max | Thread                 |
| -----: | -----: | -----: | ----: | ----: | ---------------------- |
| 100.0% | 49.0ms | 12,577 | 3.9µs | 5.3ms | `JavaScriptMainThread` |

##### `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`

|      % |   Time | Count |  Mean |    Max | Thread                 |
| -----: | -----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 48.8ms |   358 | 0.1ms | 33.0ms | `JavaScriptMainThread` |

##### `V8.GCHandleGCRequest`

|      % |   Time | Count |   Mean |    Max | Thread                 |
| -----: | -----: | ----: | -----: | -----: | ---------------------- |
| 100.0% | 47.9ms |     2 | 24.0ms | 38.2ms | `JavaScriptMainThread` |

##### `MajorGC`

|      % |   Time | Count |   Mean |    Max | Thread                 |
| -----: | -----: | ----: | -----: | -----: | ---------------------- |
| 100.0% | 47.9ms |     2 | 24.0ms | 38.2ms | `JavaScriptMainThread` |

##### `V8.GCFinalizeMC`

|      % |   Time | Count |   Mean |    Max | Thread                 |
| -----: | -----: | ----: | -----: | -----: | ---------------------- |
| 100.0% | 47.8ms |     2 | 23.9ms | 38.2ms | `JavaScriptMainThread` |

##### `V8.GC_MARK_COMPACTOR`

|      % |   Time | Count |   Mean |    Max | Thread                 |
| -----: | -----: | ----: | -----: | -----: | ---------------------- |
| 100.0% | 47.6ms |     2 | 23.8ms | 38.0ms | `JavaScriptMainThread` |

##### `V8.GC_MC_BACKGROUND_SWEEPING`

|      % |   Time | Count |  Mean |   Max | Thread                 |
| -----: | -----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 41.3ms |     7 | 5.9ms | 9.4ms | `PlatformWorkerThread` |

##### `Major concurrent marking rescheduled`

|      % |   Time | Count |   Mean |    Max | Thread                 |
| -----: | -----: | ----: | -----: | -----: | ---------------------- |
| 100.0% | 32.0ms |   922 | 34.7µs | 31.2ms | `JavaScriptMainThread` |

##### `V8.BytecodeBudgetInterruptWithStackCheck`

|      % |   Time | Count |  Mean |    Max | Thread                 |
| -----: | -----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 31.8ms |   525 | 0.1ms | 24.2ms | `JavaScriptMainThread` |

##### `V8.GC_SCAVENGER_SCAVENGE_ROOTS`

|      % |   Time | Count |  Mean |   Max | Thread                 |
| -----: | -----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 31.1ms |   358 | 0.1ms | 2.1ms | `JavaScriptMainThread` |

##### `V8.GC_MC_EVACUATE`

|      % |   Time | Count |  Mean |    Max | Thread                 |
| -----: | -----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 24.7ms |     4 | 6.2ms | 16.8ms | `JavaScriptMainThread` |

##### `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_PROCESS`

|      % |   Time | Count |  Mean |    Max | Thread                 |
| -----: | -----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 20.2ms |   358 | 0.1ms | 18.5ms | `JavaScriptMainThread` |

##### `V8.GC_HEAP_EPILOGUE_SAFEPOINT`

|      % |   Time | Count |  Mean |    Max | Thread                 |
| -----: | -----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 19.9ms |   360 | 0.1ms | 16.1ms | `JavaScriptMainThread` |

##### `V8.GC_MC_CLEAR`

|      % |   Time | Count |  Mean |    Max | Thread                 |
| -----: | -----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 15.8ms |     2 | 7.9ms | 14.4ms | `JavaScriptMainThread` |

##### `V8.GC_MC_CLEAR_JOIN_JOB`

|      % |   Time | Count |  Mean |    Max | Thread                 |
| -----: | -----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 14.7ms |     2 | 7.4ms | 14.0ms | `JavaScriptMainThread` |

##### `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`

|      % |   Time | Count |   Mean |   Max | Thread                 |
| -----: | -----: | ----: | -----: | ----: | ---------------------- |
| 100.0% | 14.3ms |   358 | 40.0µs | 1.6ms | `JavaScriptMainThread` |

##### `MarkCompactCollector::EvacuatePagesInParallel`

|      % |   Time | Count |  Mean |   Max | Thread                 |
| -----: | -----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 10.0ms |     2 | 5.0ms | 5.8ms | `JavaScriptMainThread` |

##### `Evacuator::EvacuatePage`

|      % |  Time | Count |  Mean |   Max | Thread                 |
| -----: | ----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 8.5ms |    56 | 0.2ms | 0.5ms | `JavaScriptMainThread` |

##### `FullEvacuator::RawEvacuatePage`

|      % |  Time | Count |  Mean |   Max | Thread                 |
| -----: | ----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 8.4ms |    56 | 0.1ms | 0.5ms | `JavaScriptMainThread` |

##### `LiveObjectVisitor::VisitMarkedObjectsNoFail`

|      % |  Time | Count |  Mean |   Max | Thread                 |
| -----: | ----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 8.2ms |    56 | 0.1ms | 0.5ms | `JavaScriptMainThread` |

##### `fs.sync.realpath`

|      % |  Time | Count |   Mean |   Max | Thread                 |
| -----: | ----: | ----: | -----: | ----: | ---------------------- |
| 100.0% | 6.8ms |   279 | 24.2µs | 0.1ms | `JavaScriptMainThread` |

##### `fs.sync.close`

|      % |  Time | Count |  Mean |    Max | Thread                 |
| -----: | ----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 3.8ms | 1,415 | 2.7µs | 37.0µs | `JavaScriptMainThread` |

##### `fs.sync.fstat`

|      % |  Time | Count |  Mean |    Max | Thread                 |
| -----: | ----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 2.6ms | 1,414 | 1.9µs | 31.0µs | `JavaScriptMainThread` |

##### `V8.GCDeoptMarkedAllocationSites`

|      % |  Time | Count |  Mean |   Max | Thread                 |
| -----: | ----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 1.8ms |    26 | 0.1ms | 0.2ms | `JavaScriptMainThread` |

##### `fs.sync.readdir`

|      % |  Time | Count |  Mean |   Max | Thread                 |
| -----: | ----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 1.7ms |    28 | 0.1ms | 0.1ms | `JavaScriptMainThread` |

##### `V8.GC_BACKGROUND_FULL_ARRAY_BUFFER_SWEEP`

|      % |  Time | Count |  Mean |   Max | Thread                 |
| -----: | ----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 0.7ms |     2 | 0.4ms | 0.7ms | `PlatformWorkerThread` |

##### `V8.GC_BACKGROUND_YOUNG_ARRAY_BUFFER_SWEEP`

|      % |  Time | Count |   Mean |   Max | Thread                 |
| -----: | ----: | ----: | -----: | ----: | ---------------------- |
| 100.0% | 0.6ms |    51 | 12.7µs | 0.1ms | `PlatformWorkerThread` |

##### `V8.GC_MINOR_MS_BACKGROUND_SWEEPING`

|      % |  Time | Count |  Mean |    Max | Thread                 |
| -----: | ----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 0.4ms |    51 | 8.0µs | 24.0µs | `PlatformWorkerThread` |

##### `Parallel scavenge started`

|      % |  Time | Count |  Mean |    Max | Thread                 |
| -----: | ----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 0.4ms |   358 | 1.0µs | 12.0µs | `JavaScriptMainThread` |

##### `RememberedSetUpdatingItem::Process`

|      % |  Time | Count |  Mean |    Max | Thread                 |
| -----: | ----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 0.3ms |    86 | 3.9µs | 32.0µs | `JavaScriptMainThread` |

##### `ConcurrentMarking::RunMajor Preempted`

|      % |  Time | Count |   Mean |    Max | Thread                 |
| -----: | ----: | ----: | -----: | -----: | ---------------------- |
| 100.0% | 0.2ms |    12 | 12.5µs | 28.0µs | `PlatformWorkerThread` |

##### `fs.sync.lstat`

|      % |  Time | Count |  Mean |   Max | Thread                 |
| -----: | ----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 0.1ms |    18 | 3.9µs | 9.0µs | `JavaScriptMainThread` |

##### `Major concurrent marking paused`

|      % |   Time | Count |   Mean |    Max | Thread                 |
| -----: | -----: | ----: | -----: | -----: | ---------------------- |
| 100.0% | 49.0µs |     4 | 12.3µs | 26.0µs | `JavaScriptMainThread` |

##### `Major concurrent marking resumed`

|      % |   Time | Count |  Mean |    Max | Thread                 |
| -----: | -----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 26.0µs |     4 | 6.5µs | 24.0µs | `JavaScriptMainThread` |

##### `fs.sync.readlink`

|      % |  Time | Count |  Mean |   Max | Thread                 |
| -----: | ----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 6.0µs |     1 | 6.0µs | 6.0µs | `JavaScriptMainThread` |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `V8.GCScavenger`

|      % |  Time | Count |   Mean |     Max | Parent    |
| -----: | ----: | ----: | -----: | ------: | --------- |
| 100.0% | 3.96s |   358 | 11.1ms | 164.5ms | `MinorGC` |

##### `V8.GC_SCAVENGER`

|      % |  Time | Count |  Mean |     Max | Parent           |
| -----: | ----: | ----: | ----: | ------: | ---------------- |
| 100.0% | 3.18s |   358 | 8.9ms | 147.9ms | `V8.GCScavenger` |

##### `V8.GC_SCAVENGER_SCAVENGE`

|      % |  Time | Count |  Mean |     Max | Parent            |
| -----: | ----: | ----: | ----: | ------: | ----------------- |
| 100.0% | 3.09s |   358 | 8.6ms | 131.8ms | `V8.GC_SCAVENGER` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`

|      % |  Time | Count |  Mean |    Max | Parent                     |
| -----: | ----: | ----: | ----: | -----: | -------------------------- |
| 100.0% | 2.45s |   358 | 6.8ms | 98.1ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`

|      % |  Time | Count |  Mean |    Max | Parent                                    |
| -----: | ----: | ----: | ----: | -----: | ----------------------------------------- |
| 100.0% | 1.31s |   373 | 3.5ms | 73.1ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |

##### `V8.GC_TIME_TO_SAFEPOINT`

|      % |    Time | Count |  Mean |    Max | Parent                |
| -----: | ------: | ----: | ----: | -----: | --------------------- |
| 100.0% | 692.6ms |   358 | 1.9ms | 46.1ms | `V8.GCScavenger`      |
|  <0.1% |   0.1ms |     2 | 0.1ms |  0.1ms | `V8.GCFinalizeMC`     |
|  <0.1% |   2.0µs |     1 | 2.0µs |  2.0µs | `V8.HandleInterrupts` |

##### `V8.HandleInterrupts`

|     % |    Time | Count |   Mean |    Max | Parent                                     |
| ----: | ------: | ----: | -----: | -----: | ------------------------------------------ |
| 99.9% | 284.2ms | 2,110 |  0.1ms | 38.2ms | `V8.StackGuard`                            |
| <0.1% |  35.0µs |     2 | 17.5µs | 24.0µs | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### `V8.GC_MC_INCREMENTAL`

|      % |   Time | Count |  Mean |    Max | Parent                    |
| -----: | -----: | ----: | ----: | -----: | ------------------------- |
| 100.0% | 57.2ms |   920 | 0.1ms | 31.3ms | `V8.GCIncrementalMarking` |

##### `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`

|      % |   Time | Count |  Mean |    Max | Parent                     |
| -----: | -----: | ----: | ----: | -----: | -------------------------- |
| 100.0% | 48.8ms |   358 | 0.1ms | 33.0ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GCHandleGCRequest`

|      % |   Time | Count |   Mean |    Max | Parent                |
| -----: | -----: | ----: | -----: | -----: | --------------------- |
| 100.0% | 47.9ms |     2 | 24.0ms | 38.2ms | `V8.HandleInterrupts` |

##### `MajorGC`

|      % |   Time | Count |   Mean |    Max | Parent                 |
| -----: | -----: | ----: | -----: | -----: | ---------------------- |
| 100.0% | 47.9ms |     2 | 24.0ms | 38.2ms | `V8.GCHandleGCRequest` |

##### `V8.GCFinalizeMC`

|      % |   Time | Count |   Mean |    Max | Parent    |
| -----: | -----: | ----: | -----: | -----: | --------- |
| 100.0% | 47.8ms |     2 | 23.9ms | 38.2ms | `MajorGC` |

##### `V8.GC_MARK_COMPACTOR`

|      % |   Time | Count |   Mean |    Max | Parent            |
| -----: | -----: | ----: | -----: | -----: | ----------------- |
| 100.0% | 47.6ms |     2 | 23.8ms | 38.0ms | `V8.GCFinalizeMC` |

##### `Major concurrent marking rescheduled`

|      % |   Time | Count |   Mean |    Max | Parent                                         |
| -----: | -----: | ----: | -----: | -----: | ---------------------------------------------- |
| 100.0% | 31.9ms |   918 | 34.8µs | 31.2ms | `V8.GC_MC_INCREMENTAL`                         |
|  <0.1% | 11.0µs |     2 |  5.5µs |  7.0µs | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`          |
|  <0.1% |  2.0µs |     2 |  1.0µs |  1.0µs | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING` |

##### `V8.GC_SCAVENGER_SCAVENGE_ROOTS`

|      % |   Time | Count |  Mean |   Max | Parent                     |
| -----: | -----: | ----: | ----: | ----: | -------------------------- |
| 100.0% | 31.1ms |   358 | 0.1ms | 2.1ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_MC_EVACUATE`

|      % |   Time | Count |  Mean |    Max | Parent                 |
| -----: | -----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 24.7ms |     4 | 6.2ms | 16.8ms | `V8.GC_MARK_COMPACTOR` |

##### `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_PROCESS`

|      % |   Time | Count |  Mean |    Max | Parent                     |
| -----: | -----: | ----: | ----: | -----: | -------------------------- |
| 100.0% | 20.2ms |   358 | 0.1ms | 18.5ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_HEAP_EPILOGUE_SAFEPOINT`

|     % |   Time | Count |   Mean |    Max | Parent                 |
| ----: | -----: | ----: | -----: | -----: | ---------------------- |
| 99.8% | 19.9ms |   358 |  0.1ms | 16.1ms | `V8.GC_SCAVENGER`      |
|  0.2% | 32.0µs |     2 | 16.0µs | 17.0µs | `V8.GC_MARK_COMPACTOR` |

##### `V8.GC_MC_CLEAR`

|      % |   Time | Count |  Mean |    Max | Parent                 |
| -----: | -----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 15.8ms |     2 | 7.9ms | 14.4ms | `V8.GC_MARK_COMPACTOR` |

##### `V8.GC_MC_CLEAR_JOIN_JOB`

|      % |   Time | Count |  Mean |    Max | Parent           |
| -----: | -----: | ----: | ----: | -----: | ---------------- |
| 100.0% | 14.7ms |     2 | 7.4ms | 14.0ms | `V8.GC_MC_CLEAR` |

##### `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`

|      % |   Time | Count |   Mean |   Max | Parent                     |
| -----: | -----: | ----: | -----: | ----: | -------------------------- |
| 100.0% | 14.3ms |   358 | 40.0µs | 1.6ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `MarkCompactCollector::EvacuatePagesInParallel`

|      % |   Time | Count |  Mean |   Max | Parent                   |
| -----: | -----: | ----: | ----: | ----: | ------------------------ |
| 100.0% | 10.0ms |     2 | 5.0ms | 5.8ms | `V8.GC_MC_EVACUATE_COPY` |

##### `Evacuator::EvacuatePage`

|      % |  Time | Count |  Mean |   Max | Parent                            |
| -----: | ----: | ----: | ----: | ----: | --------------------------------- |
| 100.0% | 8.5ms |    56 | 0.2ms | 0.5ms | `V8.GC_MC_EVACUATE_COPY_PARALLEL` |

##### `FullEvacuator::RawEvacuatePage`

|      % |  Time | Count |  Mean |   Max | Parent                    |
| -----: | ----: | ----: | ----: | ----: | ------------------------- |
| 100.0% | 8.4ms |    56 | 0.1ms | 0.5ms | `Evacuator::EvacuatePage` |

##### `LiveObjectVisitor::VisitMarkedObjectsNoFail`

|      % |  Time | Count |  Mean |   Max | Parent                           |
| -----: | ----: | ----: | ----: | ----: | -------------------------------- |
| 100.0% | 8.2ms |    56 | 0.1ms | 0.5ms | `FullEvacuator::RawEvacuatePage` |

##### `V8.GCDeoptMarkedAllocationSites`

|      % |  Time | Count |  Mean |   Max | Parent                |
| -----: | ----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 1.8ms |    26 | 0.1ms | 0.2ms | `V8.HandleInterrupts` |

##### `Parallel scavenge started`

|      % |  Time | Count |  Mean |    Max | Parent                                    |
| -----: | ----: | ----: | ----: | -----: | ----------------------------------------- |
| 100.0% | 0.4ms |   358 | 1.0µs | 12.0µs | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |

##### `RememberedSetUpdatingItem::Process`

|      % |  Time | Count |  Mean |    Max | Parent                                       |
| -----: | ----: | ----: | ----: | -----: | -------------------------------------------- |
| 100.0% | 0.3ms |    86 | 3.9µs | 32.0µs | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_PARALLEL` |

##### `ConcurrentMarking::RunMajor Preempted`

|      % |  Time | Count |   Mean |    Max | Parent                        |
| -----: | ----: | ----: | -----: | -----: | ----------------------------- |
| 100.0% | 0.2ms |    12 | 12.5µs | 28.0µs | `V8.GC_MC_BACKGROUND_MARKING` |

##### `Major concurrent marking paused`

|      % |   Time | Count |   Mean |    Max | Parent                     |
| -----: | -----: | ----: | -----: | -----: | -------------------------- |
| 100.0% | 49.0µs |     4 | 12.3µs | 26.0µs | `V8.GC_SCAVENGER_SCAVENGE` |

##### `Major concurrent marking resumed`

|      % |   Time | Count |  Mean |    Max | Parent                     |
| -----: | -----: | ----: | ----: | -----: | -------------------------- |
| 100.0% | 26.0µs |     4 | 6.5µs | 24.0µs | `V8.GC_SCAVENGER_SCAVENGE` |

#### Children

Child spans with the largest contribution to each span's total time.

##### `MinorGC`

|     % |  Time | Count |   Mean |     Max | Child                        |
| ----: | ----: | ----: | -----: | ------: | ---------------------------- |
| 96.6% | 3.96s |   358 | 11.1ms | 164.5ms | `V8.GCScavenger`             |
|  0.2% | 8.4ms |   358 | 23.5µs |   7.5ms | `V8.GC_HEAP_EPILOGUE`        |
| <0.1% | 0.9ms |   358 |  2.5µs |  11.0µs | `V8.GC_HEAP_PROLOGUE`        |
| <0.1% | 0.5ms |   358 |  1.3µs |  27.0µs | `V8.GC_HEAP_DUMP_STATISTICS` |

##### `V8.GCScavenger`

|     % |    Time | Count |  Mean |     Max | Child                                          |
| ----: | ------: | ----: | ----: | ------: | ---------------------------------------------- |
| 80.1% |   3.18s |   358 | 8.9ms | 147.9ms | `V8.GC_SCAVENGER`                              |
| 17.5% | 692.6ms |   358 | 1.9ms |  46.1ms | `V8.GC_TIME_TO_SAFEPOINT`                      |
|  0.3% |  10.3ms |     4 | 2.6ms |   9.2ms | `V8.GC_MC_COMPLETE_SWEEPING`                   |
| <0.1% |  21.0µs |    10 | 2.1µs |   5.0µs | `V8.GC_SCAVENGER_COMPLETE_SWEEP_ARRAY_BUFFERS` |
| <0.1% |   2.0µs |     1 | 2.0µs |   2.0µs | `V8.GC_MC_COMPLETE_SWEEP_ARRAY_BUFFERS`        |

##### `V8.GC_SCAVENGER`

|     % |   Time | Count |  Mean |     Max | Child                                     |
| ----: | -----: | ----: | ----: | ------: | ----------------------------------------- |
| 97.4% |  3.09s |   358 | 8.6ms | 131.8ms | `V8.GC_SCAVENGER_SCAVENGE`                |
|  0.6% | 19.9ms |   358 | 0.1ms |  16.1ms | `V8.GC_HEAP_EPILOGUE_SAFEPOINT`           |
|  0.1% |  3.4ms |   358 | 9.4µs |   1.5ms | `V8.GC_HEAP_PROLOGUE_SAFEPOINT`           |
| <0.1% |  7.0µs |     1 | 7.0µs |   7.0µs | `V8.GC_HEAP_EXTERNAL_WEAK_GLOBAL_HANDLES` |

##### `V8.GC_SCAVENGER_SCAVENGE`

|     % |   Time | Count |   Mean |    Max | Child                                                  |
| ----: | -----: | ----: | -----: | -----: | ------------------------------------------------------ |
| 79.1% |  2.45s |   358 |  6.8ms | 98.1ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`              |
|  1.6% | 48.8ms |   358 |  0.1ms | 33.0ms | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`                  |
|  1.0% | 31.1ms |   358 |  0.1ms |  2.1ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`                       |
|  0.7% | 20.2ms |   358 |  0.1ms | 18.5ms | `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_PROCESS` |
|  0.5% | 14.3ms |   358 | 40.0µs |  1.6ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`                    |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`

|     % |  Time | Count |  Mean |    Max | Child                               |
| ----: | ----: | ----: | ----: | -----: | ----------------------------------- |
| 53.3% | 1.31s |   373 | 3.5ms | 73.1ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL` |
| <0.1% | 0.4ms |   358 | 1.0µs | 12.0µs | `Parallel scavenge started`         |

##### `V8.GC_MC_BACKGROUND_MARKING`

|     % |  Time | Count |   Mean |    Max | Child                                   |
| ----: | ----: | ----: | -----: | -----: | --------------------------------------- |
| <0.1% | 0.2ms |    12 | 12.5µs | 28.0µs | `ConcurrentMarking::RunMajor Preempted` |

##### `V8.StackGuard`

|     % |    Time | Count |  Mean |    Max | Child                 |
| ----: | ------: | ----: | ----: | -----: | --------------------- |
| 78.0% | 284.2ms | 2,110 | 0.1ms | 38.2ms | `V8.HandleInterrupts` |

##### `V8.HandleInterrupts`

|     % |   Time | Count |   Mean |    Max | Child                             |
| ----: | -----: | ----: | -----: | -----: | --------------------------------- |
| 16.8% | 47.9ms |     2 | 24.0ms | 38.2ms | `V8.GCHandleGCRequest`            |
|  0.6% |  1.8ms |    26 |  0.1ms |  0.2ms | `V8.GCDeoptMarkedAllocationSites` |
|  0.2% |  0.6ms |     1 |  0.6ms |  0.6ms | `V8.GCIncrementalMarkingStart`    |
| <0.1% | 25.0µs |     2 | 12.5µs | 15.0µs | `V8.GC_MC_SWEEP`                  |
| <0.1% |  2.0µs |     1 |  2.0µs |  2.0µs | `V8.GC_TIME_TO_SAFEPOINT`         |

##### `V8.BytecodeBudgetInterrupt`

|    % |   Time | Count |   Mean |    Max | Child            |
| ---: | -----: | ----: | -----: | -----: | ---------------- |
| 0.1% | 48.0µs |     2 | 24.0µs | 25.0µs | `V8.GC_MC_SWEEP` |

##### `V8.GCIncrementalMarking`

|     % |   Time | Count |  Mean |    Max | Child                  |
| ----: | -----: | ----: | ----: | -----: | ---------------------- |
| 96.5% | 57.2ms |   920 | 0.1ms | 31.3ms | `V8.GC_MC_INCREMENTAL` |

##### `V8.GC_MC_INCREMENTAL`

|     % |   Time | Count |   Mean |    Max | Child                                   |
| ----: | -----: | ----: | -----: | -----: | --------------------------------------- |
| 55.9% | 31.9ms |   918 | 34.8µs | 31.2ms | `Major concurrent marking rescheduled`  |
|  2.0% |  1.1ms |   920 |  1.2µs | 13.0µs | `V8.GC_MC_INCREMENTAL_EMBEDDER_TRACING` |

##### `V8.GCHandleGCRequest`

|      % |   Time | Count |   Mean |    Max | Child                          |
| -----: | -----: | ----: | -----: | -----: | ------------------------------ |
| 100.0% | 47.9ms |     2 | 24.0ms | 38.2ms | `MajorGC`                      |
|  <0.1% |  4.0µs |     2 |  2.0µs |  3.0µs | `V8.GC_HEAP_EXTERNAL_EPILOGUE` |

##### `MajorGC`

|     % |   Time | Count |   Mean |    Max | Child                        |
| ----: | -----: | ----: | -----: | -----: | ---------------------------- |
| 99.7% | 47.8ms |     2 | 23.9ms | 38.2ms | `V8.GCFinalizeMC`            |
| <0.1% |  6.0µs |     2 |  3.0µs |  4.0µs | `V8.GC_HEAP_EPILOGUE`        |
| <0.1% |  3.0µs |     2 |  1.5µs |  2.0µs | `V8.GC_HEAP_PROLOGUE`        |
| <0.1% |  3.0µs |     2 |  1.5µs |  2.0µs | `V8.GC_HEAP_DUMP_STATISTICS` |

##### `V8.GCFinalizeMC`

|     % |   Time | Count |   Mean |    Max | Child                     |
| ----: | -----: | ----: | -----: | -----: | ------------------------- |
| 99.7% | 47.6ms |     2 | 23.8ms | 38.0ms | `V8.GC_MARK_COMPACTOR`    |
|  0.3% |  0.1ms |     2 |  0.1ms |  0.1ms | `V8.GC_TIME_TO_SAFEPOINT` |

##### `V8.GC_MARK_COMPACTOR`

|     % |   Time | Count |  Mean |    Max | Child                                  |
| ----: | -----: | ----: | ----: | -----: | -------------------------------------- |
| 51.9% | 24.7ms |     4 | 6.2ms | 16.8ms | `V8.GC_MC_EVACUATE`                    |
| 33.1% | 15.8ms |     2 | 7.9ms | 14.4ms | `V8.GC_MC_CLEAR`                       |
| 11.8% |  5.6ms |     2 | 2.8ms |  5.2ms | `V8.GC_MC_MARK`                        |
|  1.3% |  0.6ms |     2 | 0.3ms |  0.6ms | `V8.GC_HEAP_EMBEDDER_TRACING_EPILOGUE` |
|  1.2% |  0.6ms |     4 | 0.1ms |  0.5ms | `V8.GC_MC_SWEEP`                       |

##### `V8.BytecodeBudgetInterruptWithStackCheck`

|    % |   Time | Count |   Mean |    Max | Child                 |
| ---: | -----: | ----: | -----: | -----: | --------------------- |
| 0.1% | 35.0µs |     2 | 17.5µs | 24.0µs | `V8.HandleInterrupts` |

##### `V8.GC_MC_EVACUATE`

|     % |   Time | Count |  Mean |    Max | Child                               |
| ----: | -----: | ----: | ----: | -----: | ----------------------------------- |
| 55.6% | 13.7ms |     2 | 6.9ms | 12.5ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS` |
| 40.7% | 10.0ms |     2 | 5.0ms |  5.9ms | `V8.GC_MC_EVACUATE_COPY`            |
|  2.8% |  0.7ms |     2 | 0.3ms |  0.4ms | `V8.GC_MC_EVACUATE_REBALANCE`       |
|  0.7% |  0.2ms |     2 | 0.1ms |  0.1ms | `V8.GC_MC_EVACUATE_PROLOGUE`        |
| <0.1% |  7.0µs |     2 | 3.5µs |  5.0µs | `V8.GC_MC_EVACUATE_CLEAN_UP`        |

##### `V8.GC_HEAP_EPILOGUE_SAFEPOINT`

|    % |  Time | Count |  Mean |    Max | Child                                  |
| ---: | ----: | ----: | ----: | -----: | -------------------------------------- |
| 2.2% | 0.4ms |   360 | 1.2µs | 12.0µs | `V8.GC_HEAP_EPILOGUE_REDUCE_NEW_SPACE` |

##### `V8.GC_MC_CLEAR`

|     % |   Time | Count |   Mean |    Max | Child                                    |
| ----: | -----: | ----: | -----: | -----: | ---------------------------------------- |
| 93.4% | 14.7ms |     2 |  7.4ms | 14.0ms | `V8.GC_MC_CLEAR_JOIN_JOB`                |
|  4.6% |  0.7ms |     2 |  0.4ms |  0.5ms | `V8.GC_MC_CLEAR_WEAK_REFERENCES`         |
|  0.7% |  0.1ms |     2 |  0.1ms |  0.1ms | `V8.GC_MC_CLEAR_MAPS`                    |
|  0.4% |  0.1ms |     2 | 29.5µs | 43.0µs | `V8.GC_MC_CLEAR_WEAK_LISTS`              |
|  0.1% | 14.0µs |     2 |  7.0µs | 12.0µs | `V8.GC_MC_CLEAR_STRING_FORWARDING_TABLE` |

##### `V8.GC_MC_CLEAR_JOIN_JOB`

|    % |  Time | Count |  Mean |   Max | Child                         |
| ---: | ----: | ----: | ----: | ----: | ----------------------------- |
| 6.1% | 0.9ms |     2 | 0.4ms | 0.6ms | `V8.GC_MC_CLEAR_STRING_TABLE` |

##### `MarkCompactCollector::EvacuatePagesInParallel`

|     % |  Time | Count |  Mean |   Max | Child                             |
| ----: | ----: | ----: | ----: | ----: | --------------------------------- |
| 86.0% | 8.6ms |     2 | 4.3ms | 5.7ms | `V8.GC_MC_EVACUATE_COPY_PARALLEL` |
| <0.1% | 4.0µs |     2 | 2.0µs | 3.0µs | `PageEvacuationJob started`       |

##### `Evacuator::EvacuatePage`

|     % |  Time | Count |  Mean |   Max | Child                            |
| ----: | ----: | ----: | ----: | ----: | -------------------------------- |
| 98.3% | 8.4ms |    56 | 0.1ms | 0.5ms | `FullEvacuator::RawEvacuatePage` |

##### `FullEvacuator::RawEvacuatePage`

|     % |  Time | Count |  Mean |   Max | Child                                         |
| ----: | ----: | ----: | ----: | ----: | --------------------------------------------- |
| 97.9% | 8.2ms |    56 | 0.1ms | 0.5ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail` |

##### `LiveObjectVisitor::VisitMarkedObjectsNoFail`

|    % |  Time | Count |   Mean |   Max | Child            |
| ---: | ----: | ----: | -----: | ----: | ---------------- |
| 1.7% | 0.1ms |     6 | 23.2µs | 0.1ms | `V8.GC_MC_SWEEP` |

#### Longest instances

Instances of each span with the most time.

##### `V8.GC_BACKGROUND_UNPARK`

|    % |    Time | CPU time |   Start | Thread                 |
| ---: | ------: | -------: | ------: | ---------------------- |
| 4.1% | 166.8ms |   14.0µs |   1.10s | `PlatformWorkerThread` |
| 3.6% | 149.2ms |   40.0µs | 677.7ms | `PlatformWorkerThread` |
| 3.5% | 143.6ms |   15.0µs | 683.4ms | `PlatformWorkerThread` |
| 3.5% | 143.3ms |   23.0µs | 683.0ms | `PlatformWorkerThread` |
| 2.8% | 114.7ms |   28.0µs |   2.13s | `PlatformWorkerThread` |

##### `MinorGC`

|    % |    Time | CPU time |   Start | Thread                 | Attributes                                     |
| ---: | ------: | -------: | ------: | ---------------------- | ---------------------------------------------- |
| 4.0% | 164.5ms |    2.0ms |   1.10s | `JavaScriptMainThread` | `cause=allocation failure, reclaimed=3.06 MiB` |
| 3.6% | 149.1ms |    6.2ms |   1.51s | `JavaScriptMainThread` | `cause=allocation failure, reclaimed=7.44 MiB` |
| 3.6% | 148.1ms |    8.7ms | 676.2ms | `JavaScriptMainThread` | `cause=allocation failure, reclaimed=6.13 MiB` |
| 2.7% | 109.6ms |   13.7ms |   2.13s | `JavaScriptMainThread` | `cause=allocation failure, reclaimed=4.94 MiB` |
| 2.6% | 106.6ms |    2.6ms |   5.69s | `JavaScriptMainThread` | `cause=allocation failure, reclaimed=13.7 MiB` |

##### `V8.GCScavenger`

|    % |    Time | CPU time |   Start | Thread                 |
| ---: | ------: | -------: | ------: | ---------------------- |
| 4.2% | 164.5ms |    1.9ms |   1.10s | `JavaScriptMainThread` |
| 3.7% | 147.9ms |    8.6ms | 676.2ms | `JavaScriptMainThread` |
| 2.8% | 109.5ms |   13.7ms |   2.13s | `JavaScriptMainThread` |
| 2.3% |  92.5ms |    2.5ms |   5.69s | `JavaScriptMainThread` |
| 2.2% |  87.4ms |    2.4ms |   9.38s | `JavaScriptMainThread` |

##### `V8.GC_BACKGROUND_SAFEPOINT`

|    % |    Time | CPU time | Start | Thread                 |
| ---: | ------: | -------: | ----: | ---------------------- |
| 4.6% | 166.8ms |   17.0µs | 1.10s | `PlatformWorkerThread` |
| 3.2% | 115.1ms |   22.0µs | 2.13s | `PlatformWorkerThread` |
| 2.6% |  95.8ms |   36.0µs | 5.69s | `PlatformWorkerThread` |
| 2.6% |  92.8ms |   28.0µs | 5.52s | `PlatformWorkerThread` |
| 2.5% |  92.6ms |   18.0µs | 5.69s | `PlatformWorkerThread` |

##### `V8.GC_SCAVENGER`

|    % |    Time | CPU time |   Start | Thread                 |
| ---: | ------: | -------: | ------: | ---------------------- |
| 4.7% | 147.9ms |    8.5ms | 676.2ms | `JavaScriptMainThread` |
| 4.2% | 132.7ms |    1.9ms |   1.13s | `JavaScriptMainThread` |
| 2.8% |  87.4ms |    2.4ms |   9.38s | `JavaScriptMainThread` |
| 2.4% |  76.7ms |   13.6ms |   2.16s | `JavaScriptMainThread` |
| 2.3% |  74.3ms |    6.0ms |   1.51s | `JavaScriptMainThread` |

##### `V8.GC_SCAVENGER_SCAVENGE`

|    % |    Time | CPU time |   Start | Thread                 |
| ---: | ------: | -------: | ------: | ---------------------- |
| 4.3% | 131.8ms |    8.4ms | 676.2ms | `JavaScriptMainThread` |
| 3.6% | 110.9ms |    1.8ms |   1.16s | `JavaScriptMainThread` |
| 2.8% |  87.3ms |    2.3ms |   9.38s | `JavaScriptMainThread` |
| 2.5% |  76.6ms |   13.5ms |   2.16s | `JavaScriptMainThread` |
| 2.4% |  74.3ms |    6.0ms |   1.51s | `JavaScriptMainThread` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`

|    % |   Time | CPU time |   Start | Thread                 |
| ---: | -----: | -------: | ------: | ---------------------- |
| 4.0% | 98.1ms |    6.9ms | 708.6ms | `JavaScriptMainThread` |
| 3.5% | 86.4ms |    1.5ms |   9.38s | `JavaScriptMainThread` |
| 3.4% | 83.0ms |    1.2ms |   1.16s | `JavaScriptMainThread` |
| 2.9% | 70.1ms |   12.9ms |   2.16s | `JavaScriptMainThread` |
| 2.8% | 69.1ms |    3.0ms |   4.27s | `JavaScriptMainThread` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`

|    % |   Time | CPU time |   Start | Thread                 |
| ---: | -----: | -------: | ------: | ---------------------- |
| 5.6% | 73.1ms |    1.4ms |   9.38s | `JavaScriptMainThread` |
| 5.2% | 68.1ms |    3.0ms |   4.27s | `JavaScriptMainThread` |
| 4.8% | 62.9ms |    6.8ms | 708.6ms | `JavaScriptMainThread` |
| 4.1% | 53.6ms |    5.6ms |   1.53s | `JavaScriptMainThread` |
| 3.4% | 44.9ms |   12.8ms |   2.16s | `JavaScriptMainThread` |

##### `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL`

|    % |  Time | CPU time | Start | Thread                 |
| ---: | ----: | -------: | ----: | ---------------------- |
| 1.4% | 9.8ms |    0.6ms | 1.34s | `PlatformWorkerThread` |
| 1.4% | 9.8ms |    0.2ms | 1.34s | `PlatformWorkerThread` |
| 1.1% | 7.6ms |    1.4ms | 6.13s | `PlatformWorkerThread` |
| 1.0% | 7.4ms |    1.6ms | 6.13s | `PlatformWorkerThread` |
| 0.8% | 5.5ms |    5.2ms | 1.85s | `PlatformWorkerThread` |

##### `V8.GC_TIME_TO_SAFEPOINT`

|    % |   Time | CPU time | Start | Thread                 |
| ---: | -----: | -------: | ----: | ---------------------- |
| 6.6% | 46.1ms |   19.0µs | 3.50s | `JavaScriptMainThread` |
| 6.5% | 45.0ms |   26.0µs | 5.69s | `JavaScriptMainThread` |
| 4.8% | 33.6ms |   18.0µs | 5.93s | `JavaScriptMainThread` |
| 4.6% | 31.8ms |   18.0µs | 1.10s | `JavaScriptMainThread` |
| 4.2% | 29.3ms |   22.0µs | 4.43s | `JavaScriptMainThread` |

##### `V8.GC_MC_BACKGROUND_MARKING`

|     % |   Time | CPU time | Start | Thread                 |
| ----: | -----: | -------: | ----: | ---------------------- |
| 12.2% | 56.5ms |   14.2ms | 4.96s | `PlatformWorkerThread` |
| 11.0% | 50.9ms |   12.9ms | 4.96s | `PlatformWorkerThread` |
| 10.9% | 50.3ms |   13.2ms | 4.86s | `PlatformWorkerThread` |
| 10.6% | 49.0ms |   14.3ms | 4.96s | `PlatformWorkerThread` |
|  9.0% | 41.5ms |   19.4ms | 4.96s | `PlatformWorkerThread` |

##### `V8.StackGuard`

|     % |   Time | CPU time |   Start | Thread                 |
| ----: | -----: | -------: | ------: | ---------------------- |
| 10.5% | 38.2ms |    6.3ms |   5.06s | `JavaScriptMainThread` |
|  5.1% | 18.8ms |    0.5ms |   3.83s | `JavaScriptMainThread` |
|  4.5% | 16.4ms |    0.4ms |   8.81s | `JavaScriptMainThread` |
|  4.2% | 15.2ms |    0.4ms | 325.0ms | `JavaScriptMainThread` |
|  3.6% | 13.2ms |    0.1ms |   1.95s | `JavaScriptMainThread` |

##### `V8.HandleInterrupts`

|     % |   Time | CPU time |   Start | Thread                 |
| ----: | -----: | -------: | ------: | ---------------------- |
| 13.4% | 38.2ms |    6.3ms |   5.06s | `JavaScriptMainThread` |
|  6.6% | 18.7ms |    0.5ms |   3.83s | `JavaScriptMainThread` |
|  5.2% | 14.9ms |    0.4ms | 325.3ms | `JavaScriptMainThread` |
|  4.0% | 11.3ms |    0.1ms |   6.58s | `JavaScriptMainThread` |
|  3.9% | 11.1ms |    0.3ms |   7.30s | `JavaScriptMainThread` |

##### `fs.sync.open`

|     % |   Time | CPU time |  Start | Thread                 |
| ----: | -----: | -------: | -----: | ---------------------- |
| 13.4% | 11.9ms |    0.1ms | 11.52s | `JavaScriptMainThread` |
|  9.3% |  8.3ms |    0.2ms |  7.41s | `JavaScriptMainThread` |
|  7.5% |  6.7ms |    0.2ms |  1.42s | `JavaScriptMainThread` |
|  3.6% |  3.2ms |    0.2ms |  7.43s | `JavaScriptMainThread` |
|  0.7% |  0.6ms |    0.1ms |  7.66s | `JavaScriptMainThread` |

##### `V8.BytecodeBudgetInterrupt`

|    % |  Time | CPU time | Start | Thread                 |
| ---: | ----: | -------: | ----: | ---------------------- |
| 6.9% | 5.6ms |   26.0µs | 7.63s | `JavaScriptMainThread` |
| 6.7% | 5.5ms |    0.2ms | 2.82s | `JavaScriptMainThread` |
| 4.9% | 4.0ms |    0.1ms | 2.25s | `JavaScriptMainThread` |
| 2.0% | 1.7ms |    0.1ms | 3.41s | `JavaScriptMainThread` |
| 1.8% | 1.4ms |    0.1ms | 4.72s | `JavaScriptMainThread` |

##### `fs.sync.read`

|    % |  Time | CPU time |   Start | Thread                 |
| ---: | ----: | -------: | ------: | ---------------------- |
| 7.1% | 5.1ms |    4.3ms |  16.4ms | `JavaScriptMainThread` |
| 3.5% | 2.5ms |    0.1ms | 860.6ms | `JavaScriptMainThread` |
| 2.5% | 1.8ms |   48.0µs | 425.5ms | `JavaScriptMainThread` |
| 2.2% | 1.6ms |   25.0µs | 889.9ms | `JavaScriptMainThread` |
| 2.0% | 1.4ms |    0.1ms |   1.09s | `JavaScriptMainThread` |

##### `V8.GCIncrementalMarking`

|     % |   Time | CPU time | Start | Thread                 |
| ----: | -----: | -------: | ----: | ---------------------- |
| 52.7% | 31.3ms |   36.0µs | 5.02s | `JavaScriptMainThread` |
|  3.2% |  1.9ms |    0.1ms | 4.92s | `JavaScriptMainThread` |
|  2.8% |  1.7ms |    0.1ms | 4.87s | `JavaScriptMainThread` |
|  2.6% |  1.6ms |    0.1ms | 4.96s | `JavaScriptMainThread` |
|  1.8% |  1.0ms |    0.1ms | 4.87s | `JavaScriptMainThread` |

##### `V8.GC_MC_INCREMENTAL`

|     % |   Time | CPU time | Start | Thread                 |
| ----: | -----: | -------: | ----: | ---------------------- |
| 54.6% | 31.3ms |   34.0µs | 5.02s | `JavaScriptMainThread` |
|  3.3% |  1.9ms |    0.1ms | 4.92s | `JavaScriptMainThread` |
|  2.9% |  1.7ms |    0.1ms | 4.87s | `JavaScriptMainThread` |
|  2.7% |  1.6ms |    0.1ms | 4.96s | `JavaScriptMainThread` |
|  1.8% |  1.0ms |    0.1ms | 4.87s | `JavaScriptMainThread` |

##### `fs.sync.stat`

|     % |  Time | CPU time |   Start | Thread                 |
| ----: | ----: | -------: | ------: | ---------------------- |
| 10.9% | 5.3ms |    0.1ms |  11.49s | `JavaScriptMainThread` |
|  3.7% | 1.8ms |    0.1ms |  11.53s | `JavaScriptMainThread` |
|  1.0% | 0.5ms |   33.0µs |   7.43s | `JavaScriptMainThread` |
|  0.4% | 0.2ms |   19.0µs | 910.3ms | `JavaScriptMainThread` |
|  0.2% | 0.1ms |    0.1ms | 560.5ms | `JavaScriptMainThread` |

##### `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`

|     % |   Time | CPU time | Start | Thread                 |
| ----: | -----: | -------: | ----: | ---------------------- |
| 67.6% | 33.0ms |    0.1ms | 5.75s | `JavaScriptMainThread` |
|  8.0% |  3.9ms |    0.1ms | 4.20s | `JavaScriptMainThread` |
|  5.5% |  2.7ms |    0.1ms | 8.97s | `JavaScriptMainThread` |
|  0.5% |  0.2ms |    0.3ms | 2.50s | `JavaScriptMainThread` |
|  0.4% |  0.2ms |    0.2ms | 7.86s | `JavaScriptMainThread` |

##### `V8.GCHandleGCRequest`

|     % |   Time | CPU time |   Start | Thread                 |
| ----: | -----: | -------: | ------: | ---------------------- |
| 79.8% | 38.2ms |    6.3ms |   5.06s | `JavaScriptMainThread` |
| 20.2% |  9.7ms |    9.1ms | 863.9ms | `JavaScriptMainThread` |

##### `MajorGC`

|     % |   Time | CPU time |   Start | Thread                 | Attributes                                                               |
| ----: | -----: | -------: | ------: | ---------------------- | ------------------------------------------------------------------------ |
| 79.8% | 38.2ms |    6.2ms |   5.06s | `JavaScriptMainThread` | `cause=finalize incremental marking via stack guard, reclaimed=10.9 MiB` |
| 20.2% |  9.7ms |    9.1ms | 863.9ms | `JavaScriptMainThread` | `cause=finalize incremental marking via stack guard, reclaimed=2.07 MiB` |

##### `V8.GCFinalizeMC`

|     % |   Time | CPU time |   Start | Thread                 |
| ----: | -----: | -------: | ------: | ---------------------- |
| 79.9% | 38.2ms |    6.2ms |   5.06s | `JavaScriptMainThread` |
| 20.1% |  9.6ms |    9.0ms | 863.9ms | `JavaScriptMainThread` |

##### `V8.GC_MARK_COMPACTOR`

|     % |   Time | CPU time |   Start | Thread                 |
| ----: | -----: | -------: | ------: | ---------------------- |
| 79.9% | 38.0ms |    6.2ms |   5.06s | `JavaScriptMainThread` |
| 20.1% |  9.6ms |    9.0ms | 863.9ms | `JavaScriptMainThread` |

##### `V8.GC_MC_BACKGROUND_SWEEPING`

|     % |  Time | CPU time |   Start | Thread                 |
| ----: | ----: | -------: | ------: | ---------------------- |
| 22.7% | 9.4ms |    9.2ms |   5.10s | `PlatformWorkerThread` |
| 22.7% | 9.4ms |    8.7ms |   5.10s | `PlatformWorkerThread` |
| 16.0% | 6.6ms |    6.6ms |   5.10s | `PlatformWorkerThread` |
| 11.5% | 4.7ms |    4.0ms | 877.0ms | `PlatformWorkerThread` |
| 11.2% | 4.6ms |    0.6ms | 877.1ms | `PlatformWorkerThread` |

##### `Major concurrent marking rescheduled`

|     % |   Time | CPU time |   Start | Thread                 |
| ----: | -----: | -------: | ------: | ---------------------- |
| 97.7% | 31.2ms |   13.0µs |   5.02s | `JavaScriptMainThread` |
|  0.1% | 33.0µs |    8.0µs |   4.87s | `JavaScriptMainThread` |
| <0.1% |  8.0µs |    7.0µs | 664.2ms | `JavaScriptMainThread` |
| <0.1% |  8.0µs |    9.0µs |   4.95s | `JavaScriptMainThread` |
| <0.1% |  7.0µs |    8.0µs |   5.02s | `JavaScriptMainThread` |

##### `V8.BytecodeBudgetInterruptWithStackCheck`

|     % |   Time | CPU time |   Start | Thread                 |
| ----: | -----: | -------: | ------: | ---------------------- |
| 76.1% | 24.2ms |    0.3ms |   2.67s | `JavaScriptMainThread` |
|  0.8% |  0.3ms |    0.3ms |   2.71s | `JavaScriptMainThread` |
|  0.7% |  0.2ms |    0.2ms | 264.2ms | `JavaScriptMainThread` |
|  0.5% |  0.2ms |    0.2ms |   3.47s | `JavaScriptMainThread` |
|  0.5% |  0.2ms |    0.2ms |   2.64s | `JavaScriptMainThread` |

##### `V8.GC_SCAVENGER_SCAVENGE_ROOTS`

|    % |  Time | CPU time | Start | Thread                 |
| ---: | ----: | -------: | ----: | ---------------------- |
| 6.6% | 2.1ms |    0.1ms | 1.07s | `JavaScriptMainThread` |
| 1.3% | 0.4ms |    0.1ms | 3.87s | `JavaScriptMainThread` |
| 1.2% | 0.4ms |    0.1ms | 4.91s | `JavaScriptMainThread` |
| 1.1% | 0.3ms |    0.2ms | 6.72s | `JavaScriptMainThread` |
| 0.9% | 0.3ms |    0.3ms | 8.19s | `JavaScriptMainThread` |

##### `V8.GC_MC_EVACUATE`

|     % |   Time | CPU time |   Start | Thread                 |
| ----: | -----: | -------: | ------: | ---------------------- |
| 68.0% | 16.8ms |    3.9ms |   5.08s | `JavaScriptMainThread` |
| 29.1% |  7.2ms |    6.9ms | 865.7ms | `JavaScriptMainThread` |
|  1.8% |  0.5ms |    0.5ms | 872.9ms | `JavaScriptMainThread` |
|  1.0% |  0.3ms |    0.3ms |   5.10s | `JavaScriptMainThread` |

##### `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_PROCESS`

|     % |   Time | CPU time | Start | Thread                 |
| ----: | -----: | -------: | ----: | ---------------------- |
| 91.4% | 18.5ms |   39.0µs | 1.25s | `JavaScriptMainThread` |
|  2.7% |  0.6ms |   36.0µs | 6.79s | `JavaScriptMainThread` |
|  0.2% | 34.0µs |   13.0µs | 3.88s | `JavaScriptMainThread` |
|  0.2% | 33.0µs |   18.0µs | 6.37s | `JavaScriptMainThread` |
|  0.1% | 20.0µs |   11.0µs | 4.74s | `JavaScriptMainThread` |

##### `V8.GC_HEAP_EPILOGUE_SAFEPOINT`

|     % |   Time | CPU time |   Start | Thread                 |
| ----: | -----: | -------: | ------: | ---------------------- |
| 80.8% | 16.1ms |    0.1ms | 808.0ms | `JavaScriptMainThread` |
|  2.3% |  0.5ms |   46.0µs |   8.21s | `JavaScriptMainThread` |
|  0.8% |  0.2ms |   42.0µs |  10.49s | `JavaScriptMainThread` |
|  0.4% |  0.1ms |   22.0µs |   7.60s | `JavaScriptMainThread` |
|  0.2% | 47.0µs |   46.0µs |   7.40s | `JavaScriptMainThread` |

##### `V8.GC_MC_CLEAR`

|     % |   Time | CPU time |   Start | Thread                 |
| ----: | -----: | -------: | ------: | ---------------------- |
| 91.6% | 14.4ms |    0.7ms |   5.07s | `JavaScriptMainThread` |
|  8.4% |  1.3ms |    1.1ms | 864.4ms | `JavaScriptMainThread` |

##### `V8.GC_MC_CLEAR_JOIN_JOB`

|     % |   Time | CPU time |   Start | Thread                 |
| ----: | -----: | -------: | ------: | ---------------------- |
| 95.2% | 14.0ms |    0.3ms |   5.07s | `JavaScriptMainThread` |
|  4.8% |  0.7ms |    0.6ms | 865.0ms | `JavaScriptMainThread` |

##### `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`

|     % |  Time | CPU time |  Start | Thread                 |
| ----: | ----: | -------: | -----: | ---------------------- |
| 11.2% | 1.6ms |    0.1ms |  7.57s | `JavaScriptMainThread` |
|  6.6% | 0.9ms |    0.1ms | 11.12s | `JavaScriptMainThread` |
|  5.4% | 0.8ms |    0.1ms | 11.67s | `JavaScriptMainThread` |
|  1.5% | 0.2ms |    0.2ms |  1.02s | `JavaScriptMainThread` |
|  1.3% | 0.2ms |    0.2ms |  8.56s | `JavaScriptMainThread` |

##### `MarkCompactCollector::EvacuatePagesInParallel`

|     % |  Time | CPU time |   Start | Thread                 |
| ----: | ----: | -------: | ------: | ---------------------- |
| 58.5% | 5.8ms |    5.5ms | 865.9ms | `JavaScriptMainThread` |
| 41.5% | 4.1ms |    2.9ms |   5.08s | `JavaScriptMainThread` |

##### `Evacuator::EvacuatePage`

|    % |  Time | CPU time |   Start | Thread                 |
| ---: | ----: | -------: | ------: | ---------------------- |
| 6.0% | 0.5ms |    0.3ms | 868.9ms | `JavaScriptMainThread` |
| 2.9% | 0.2ms |    0.2ms | 869.4ms | `JavaScriptMainThread` |
| 2.8% | 0.2ms |    0.2ms | 871.2ms | `JavaScriptMainThread` |
| 2.7% | 0.2ms |    0.2ms | 867.4ms | `JavaScriptMainThread` |
| 2.7% | 0.2ms |    0.2ms | 868.7ms | `JavaScriptMainThread` |

##### `FullEvacuator::RawEvacuatePage`

|    % |  Time | CPU time |   Start | Thread                 | Attributes                        |
| ---: | ----: | -------: | ------: | ---------------------- | --------------------------------- |
| 6.1% | 0.5ms |    0.3ms | 868.9ms | `JavaScriptMainThread` | `evacuation_mode=page-new-to-old` |
| 2.8% | 0.2ms |    0.2ms | 869.5ms | `JavaScriptMainThread` | `evacuation_mode=page-new-to-old` |
| 2.8% | 0.2ms |    0.2ms | 871.2ms | `JavaScriptMainThread` | `evacuation_mode=page-new-to-old` |
| 2.7% | 0.2ms |    0.2ms | 867.4ms | `JavaScriptMainThread` | `evacuation_mode=page-new-to-old` |
| 2.7% | 0.2ms |    0.2ms | 868.7ms | `JavaScriptMainThread` | `evacuation_mode=page-new-to-old` |

##### `LiveObjectVisitor::VisitMarkedObjectsNoFail`

|    % |  Time | CPU time |   Start | Thread                 |
| ---: | ----: | -------: | ------: | ---------------------- |
| 5.9% | 0.5ms |    0.2ms | 868.9ms | `JavaScriptMainThread` |
| 2.8% | 0.2ms |    0.2ms | 869.5ms | `JavaScriptMainThread` |
| 2.8% | 0.2ms |    0.2ms | 871.2ms | `JavaScriptMainThread` |
| 2.7% | 0.2ms |    0.2ms | 868.7ms | `JavaScriptMainThread` |
| 2.7% | 0.2ms |    0.2ms | 866.1ms | `JavaScriptMainThread` |

##### `fs.sync.realpath`

|    % |  Time | CPU time |  Start | Thread                 |
| ---: | ----: | -------: | -----: | ---------------------- |
| 1.2% | 0.1ms |    0.1ms |  7.62s | `JavaScriptMainThread` |
| 1.1% | 0.1ms |    0.1ms |  1.04s | `JavaScriptMainThread` |
| 1.0% | 0.1ms |    0.1ms | 11.53s | `JavaScriptMainThread` |
| 1.0% | 0.1ms |    0.1ms |  1.05s | `JavaScriptMainThread` |
| 0.9% | 0.1ms |    0.1ms |  1.05s | `JavaScriptMainThread` |

##### `fs.sync.close`

|    % |   Time | CPU time |  Start | Thread                 |
| ---: | -----: | -------: | -----: | ---------------------- |
| 1.0% | 37.0µs |   36.0µs |  7.42s | `JavaScriptMainThread` |
| 0.8% | 32.0µs |   32.0µs | 11.57s | `JavaScriptMainThread` |
| 0.4% | 17.0µs |   16.0µs |  7.49s | `JavaScriptMainThread` |
| 0.4% | 15.0µs |   14.0µs |  1.04s | `JavaScriptMainThread` |
| 0.4% | 15.0µs |   13.0µs | 11.53s | `JavaScriptMainThread` |

##### `fs.sync.fstat`

|    % |   Time | CPU time |  Start | Thread                 |
| ---: | -----: | -------: | -----: | ---------------------- |
| 1.2% | 31.0µs |   21.0µs | 13.24s | `JavaScriptMainThread` |
| 0.6% | 16.0µs |   16.0µs | 11.51s | `JavaScriptMainThread` |
| 0.6% | 16.0µs |   15.0µs | 11.53s | `JavaScriptMainThread` |
| 0.6% | 15.0µs |   16.0µs |  7.49s | `JavaScriptMainThread` |
| 0.5% | 14.0µs |   13.0µs | 13.22s | `JavaScriptMainThread` |

##### `V8.GCDeoptMarkedAllocationSites`

|     % |  Time | CPU time |   Start | Thread                 |
| ----: | ----: | -------: | ------: | ---------------------- |
| 10.9% | 0.2ms |   42.0µs | 576.8ms | `JavaScriptMainThread` |
|  7.2% | 0.1ms |    0.1ms |  11.89s | `JavaScriptMainThread` |
|  5.3% | 0.1ms |    0.1ms |   2.86s | `JavaScriptMainThread` |
|  5.0% | 0.1ms |    0.1ms |   8.35s | `JavaScriptMainThread` |
|  4.5% | 0.1ms |    0.1ms |   7.47s | `JavaScriptMainThread` |

##### `fs.sync.readdir`

|    % |  Time | CPU time |   Start | Thread                 |
| ---: | ----: | -------: | ------: | ---------------------- |
| 6.4% | 0.1ms |    0.1ms | 270.0ms | `JavaScriptMainThread` |
| 6.0% | 0.1ms |    0.1ms | 272.2ms | `JavaScriptMainThread` |
| 6.0% | 0.1ms |    0.1ms |   7.21s | `JavaScriptMainThread` |
| 5.7% | 0.1ms |    0.1ms |  11.40s | `JavaScriptMainThread` |
| 5.1% | 0.1ms |    0.1ms |   7.21s | `JavaScriptMainThread` |

##### `V8.GC_BACKGROUND_FULL_ARRAY_BUFFER_SWEEP`

|     % |   Time | CPU time |   Start | Thread                 |
| ----: | -----: | -------: | ------: | ---------------------- |
| 97.2% |  0.7ms |   10.0µs | 876.2ms | `PlatformWorkerThread` |
|  2.8% | 21.0µs |   20.0µs |   5.10s | `PlatformWorkerThread` |

##### `V8.GC_BACKGROUND_YOUNG_ARRAY_BUFFER_SWEEP`

|     % |   Time | CPU time |  Start | Thread                 |
| ----: | -----: | -------: | -----: | ---------------------- |
| 16.4% |  0.1ms |   30.0µs |  7.57s | `PlatformWorkerThread` |
|  5.3% | 34.0µs |   13.0µs |  7.60s | `PlatformWorkerThread` |
|  4.6% | 30.0µs |   31.0µs | 11.67s | `PlatformWorkerThread` |
|  4.0% | 26.0µs |   26.0µs | 11.60s | `PlatformWorkerThread` |
|  3.4% | 22.0µs |   22.0µs | 11.42s | `PlatformWorkerThread` |

##### `V8.GC_MINOR_MS_BACKGROUND_SWEEPING`

|    % |   Time | CPU time |   Start | Thread                 |
| ---: | -----: | -------: | ------: | ---------------------- |
| 5.9% | 24.0µs |   22.0µs |  11.62s | `PlatformWorkerThread` |
| 5.4% | 22.0µs |   20.0µs |  11.60s | `PlatformWorkerThread` |
| 4.7% | 19.0µs |   13.0µs |   7.70s | `PlatformWorkerThread` |
| 4.4% | 18.0µs |   17.0µs | 351.9ms | `PlatformWorkerThread` |
| 3.7% | 15.0µs |   14.0µs | 471.7ms | `PlatformWorkerThread` |

##### `Parallel scavenge started`

|    % |   Time | CPU time |   Start | Thread                 |
| ---: | -----: | -------: | ------: | ---------------------- |
| 3.2% | 12.0µs |   13.0µs |  11.05s | `JavaScriptMainThread` |
| 2.7% | 10.0µs |   10.0µs |  12.48s | `JavaScriptMainThread` |
| 1.6% |  6.0µs |    6.0µs |   9.99s | `JavaScriptMainThread` |
| 1.1% |  4.0µs |    4.0µs | 176.6ms | `JavaScriptMainThread` |
| 0.8% |  3.0µs |    3.0µs | 163.5ms | `JavaScriptMainThread` |

##### `RememberedSetUpdatingItem::Process`

|    % |   Time | CPU time |   Start | Thread                 |
| ---: | -----: | -------: | ------: | ---------------------- |
| 9.5% | 32.0µs |   32.0µs |   5.10s | `JavaScriptMainThread` |
| 7.7% | 26.0µs |   26.0µs |   5.10s | `JavaScriptMainThread` |
| 5.1% | 17.0µs |   18.0µs |   5.10s | `JavaScriptMainThread` |
| 4.8% | 16.0µs |   15.0µs | 872.8ms | `JavaScriptMainThread` |
| 4.5% | 15.0µs |   14.0µs | 872.7ms | `JavaScriptMainThread` |

##### `ConcurrentMarking::RunMajor Preempted`

|     % |   Time | CPU time | Start | Thread                 |
| ----: | -----: | -------: | ----: | ---------------------- |
| 18.7% | 28.0µs |   26.0µs | 5.01s | `PlatformWorkerThread` |
| 16.0% | 24.0µs |   23.0µs | 4.95s | `PlatformWorkerThread` |
| 14.7% | 22.0µs |   22.0µs | 4.88s | `PlatformWorkerThread` |
| 14.0% | 21.0µs |   21.0µs | 4.95s | `PlatformWorkerThread` |
|  8.7% | 13.0µs |   12.0µs | 4.91s | `PlatformWorkerThread` |

##### `fs.sync.lstat`

|     % |  Time | CPU time |  Start | Thread                 |
| ----: | ----: | -------: | -----: | ---------------------- |
| 12.9% | 9.0µs |    9.0µs |  5.9ms | `JavaScriptMainThread` |
| 10.0% | 7.0µs |    5.0µs |  8.8ms | `JavaScriptMainThread` |
|  7.1% | 5.0µs |    5.0µs |  6.0ms | `JavaScriptMainThread` |
|  7.1% | 5.0µs |    6.0µs | 16.3ms | `JavaScriptMainThread` |
|  5.7% | 4.0µs |    3.0µs |  6.0ms | `JavaScriptMainThread` |

##### `Major concurrent marking paused`

|     % |   Time | CPU time |   Start | Thread                 |
| ----: | -----: | -------: | ------: | ---------------------- |
| 53.1% | 26.0µs |   25.0µs | 690.9ms | `JavaScriptMainThread` |
| 20.4% | 10.0µs |   11.0µs |   5.02s | `JavaScriptMainThread` |
| 16.3% |  8.0µs |    7.0µs |   4.95s | `JavaScriptMainThread` |
| 10.2% |  5.0µs |    4.0µs |   4.91s | `JavaScriptMainThread` |

##### `Major concurrent marking resumed`

|     % |   Time | CPU time |   Start | Thread                 |
| ----: | -----: | -------: | ------: | ---------------------- |
| 92.3% | 24.0µs |   25.0µs | 807.9ms | `JavaScriptMainThread` |
|  3.8% |  1.0µs |    1.0µs |   4.95s | `JavaScriptMainThread` |
|  3.8% |  1.0µs |    2.0µs |   5.02s | `JavaScriptMainThread` |
|  0.0% |    0ms |    1.0µs |   4.91s | `JavaScriptMainThread` |

##### `fs.sync.readlink`

|      % |  Time | CPU time | Start | Thread                 |
| -----: | ----: | -------: | ----: | ---------------------- |
| 100.0% | 6.0µs |    7.0µs | 6.0ms | `JavaScriptMainThread` |

### Self CPU time

Thread spans with the most time on a CPU, excluding child spans.

|    % | CPU time |  Count |   Mean |    Max | Span                                           |
| ---: | -------: | -----: | -----: | -----: | ---------------------------------------------- |
| 4.7% |  624.5ms |    373 |  1.7ms | 12.8ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`            |
| 4.2% |  560.1ms |    799 |  0.7ms |  5.2ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
| 1.9% |  256.7ms |    358 |  0.7ms |  1.3ms | `V8.GC_SCAVENGER_SCAVENGE`                     |
| 1.3% |  168.1ms |     26 |  6.5ms | 22.0ms | `V8.GC_MC_BACKGROUND_MARKING`                  |
| 0.7% |   88.5ms |  2,122 | 41.7µs |  0.6ms | `V8.HandleInterrupts`                          |
| 0.5% |   60.4ms |  7,859 |  7.7µs |  0.3ms | `V8.BytecodeBudgetInterrupt`                   |
| 0.4% |   58.8ms |  1,415 | 41.6µs |  0.3ms | `fs.sync.open`                                 |
| 0.3% |   41.3ms | 12,577 |  3.3µs |  0.1ms | `fs.sync.stat`                                 |
| 0.2% |   32.0ms |      7 |  4.6ms |  9.2ms | `V8.GC_MC_BACKGROUND_SWEEPING`                 |
| 0.2% |   28.2ms |    358 |  0.1ms |  0.3ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`               |
| 0.2% |   22.1ms |  1,415 | 15.6µs |  4.3ms | `fs.sync.read`                                 |
| 0.2% |   21.0ms |    358 |  0.1ms |  0.1ms | `MinorGC`                                      |
| 0.1% |   16.3ms |    920 | 17.7µs |  0.1ms | `V8.GC_MC_INCREMENTAL`                         |
| 0.1% |   13.8ms |    358 | 38.6µs |  0.1ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`      |
| 0.1% |   13.7ms |  2,110 |  6.5µs | 49.0µs | `V8.StackGuard`                                |
| 0.1% |   12.9ms |  1,442 |  8.9µs |  0.1ms | `V8.DeoptimizeCode`                            |
| 0.1% |   11.8ms |    358 | 32.9µs |  0.1ms | `V8.GC_SCAVENGER`                              |
| 0.1% |   10.6ms |    358 | 29.5µs |  0.2ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`            |
| 0.1% |    9.0ms |    358 | 25.0µs |  0.3ms | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`          |
| 0.1% |    7.8ms |    525 | 14.9µs |  0.3ms | `V8.BytecodeBudgetInterruptWithStackCheck`     |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection

|     % | CPU time | Count |   Mean |    Max | Span                                            |
| ----: | -------: | ----: | -----: | -----: | ----------------------------------------------- |
|  4.2% |  560.1ms |   799 |  0.7ms |  5.2ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL`  |
|  1.3% |  168.1ms |    26 |  6.5ms | 22.0ms | `V8.GC_MC_BACKGROUND_MARKING`                   |
|  0.2% |   32.0ms |     7 |  4.6ms |  9.2ms | `V8.GC_MC_BACKGROUND_SWEEPING`                  |
|  0.1% |    7.8ms |    56 |  0.1ms |  0.2ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail`   |
| <0.1% |    4.8ms |   236 | 20.4µs |  0.1ms | `V8.GC_BACKGROUND_UNPARK`                       |
| <0.1% |    4.3ms |   165 | 26.1µs |  0.1ms | `V8.GC_BACKGROUND_SAFEPOINT`                    |
| <0.1% |    1.7ms |    26 |  0.1ms |  0.1ms | `V8.GCDeoptMarkedAllocationSites`               |
| <0.1% |    0.8ms |   922 |  0.8µs | 13.0µs | `Major concurrent marking rescheduled`          |
| <0.1% |    0.6ms |    51 | 10.8µs | 31.0µs | `V8.GC_BACKGROUND_YOUNG_ARRAY_BUFFER_SWEEP`     |
| <0.1% |    0.4ms |   358 |  1.1µs | 13.0µs | `Parallel scavenge started`                     |
| <0.1% |    0.4ms |    51 |  7.4µs | 22.0µs | `V8.GC_MINOR_MS_BACKGROUND_SWEEPING`            |
| <0.1% |    0.3ms |    86 |  3.8µs | 32.0µs | `RememberedSetUpdatingItem::Process`            |
| <0.1% |    0.2ms |    56 |  3.1µs | 21.0µs | `FullEvacuator::RawEvacuatePage`                |
| <0.1% |    0.1ms |    56 |  2.6µs |  7.0µs | `Evacuator::EvacuatePage`                       |
| <0.1% |    0.1ms |    12 | 12.3µs | 26.0µs | `ConcurrentMarking::RunMajor Preempted`         |
| <0.1% |    0.1ms |     2 |  0.1ms |  0.1ms | `MarkCompactCollector::EvacuatePagesInParallel` |
| <0.1% |   47.0µs |     4 | 11.8µs | 25.0µs | `Major concurrent marking paused`               |
| <0.1% |   30.0µs |     2 | 15.0µs | 20.0µs | `V8.GC_BACKGROUND_FULL_ARRAY_BUFFER_SWEEP`      |
| <0.1% |   29.0µs |     4 |  7.3µs | 25.0µs | `Major concurrent marking resumed`              |
| <0.1% |   16.0µs |     2 |  8.0µs | 11.0µs | `V8.GCHandleGCRequest`                          |

##### Garbage collection pause

|     % | CPU time | Count |   Mean |    Max | Span                                                    |
| ----: | -------: | ----: | -----: | -----: | ------------------------------------------------------- |
|  4.7% |  624.5ms |   373 |  1.7ms | 12.8ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`                     |
|  1.9% |  256.7ms |   358 |  0.7ms |  1.3ms | `V8.GC_SCAVENGER_SCAVENGE`                              |
|  0.2% |   28.2ms |   358 |  0.1ms |  0.3ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`                        |
|  0.2% |   21.0ms |   358 |  0.1ms |  0.1ms | `MinorGC`                                               |
|  0.1% |   16.3ms |   920 | 17.7µs |  0.1ms | `V8.GC_MC_INCREMENTAL`                                  |
|  0.1% |   13.8ms |   358 | 38.6µs |  0.1ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`               |
|  0.1% |   11.8ms |   358 | 32.9µs |  0.1ms | `V8.GC_SCAVENGER`                                       |
|  0.1% |   10.6ms |   358 | 29.5µs |  0.2ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`                     |
|  0.1% |    9.0ms |   358 | 25.0µs |  0.3ms | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`                   |
| <0.1% |    4.9ms |   358 | 13.6µs |  0.1ms | `V8.GCScavenger`                                        |
| <0.1% |    2.8ms |   360 |  7.9µs |  0.1ms | `V8.GC_HEAP_EPILOGUE_SAFEPOINT`                         |
| <0.1% |    2.7ms |   360 |  7.5µs |  1.4ms | `V8.GC_HEAP_PROLOGUE_SAFEPOINT`                         |
| <0.1% |    2.4ms |   358 |  6.7µs |  0.9ms | `V8.GC_SCAVENGER_SCAVENGE_UPDATE_REFS`                  |
| <0.1% |    2.3ms |   363 |  6.4µs | 33.0µs | `V8.GC_TIME_TO_SAFEPOINT`                               |
| <0.1% |    2.0ms |   920 |  2.2µs | 24.0µs | `V8.GCIncrementalMarking`                               |
| <0.1% |    1.2ms |   358 |  3.4µs | 39.0µs | `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_PROCESS`  |
| <0.1% |    1.1ms |     2 |  0.6ms |  0.8ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_TO_NEW_ROOTS`        |
| <0.1% |    1.1ms |   920 |  1.2µs | 13.0µs | `V8.GC_MC_INCREMENTAL_EMBEDDER_TRACING`                 |
| <0.1% |    1.1ms |   358 |  3.1µs | 31.0µs | `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_IDENTIFY` |
| <0.1% |    0.9ms |     2 |  0.4ms |  0.6ms | `V8.GC_MC_CLEAR_STRING_TABLE`                           |

##### Script

|    % | CPU time | Count |   Mean |    Max | Span                                       |
| ---: | -------: | ----: | -----: | -----: | ------------------------------------------ |
| 0.7% |   88.5ms | 2,122 | 41.7µs |  0.6ms | `V8.HandleInterrupts`                      |
| 0.5% |   60.4ms | 7,859 |  7.7µs |  0.3ms | `V8.BytecodeBudgetInterrupt`               |
| 0.1% |   13.7ms | 2,110 |  6.5µs | 49.0µs | `V8.StackGuard`                            |
| 0.1% |    7.8ms |   525 | 14.9µs |  0.3ms | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### I/O

|     % | CPU time |  Count |   Mean |    Max | Span               |
| ----: | -------: | -----: | -----: | -----: | ------------------ |
|  0.4% |   58.8ms |  1,415 | 41.6µs |  0.3ms | `fs.sync.open`     |
|  0.3% |   41.3ms | 12,577 |  3.3µs |  0.1ms | `fs.sync.stat`     |
|  0.2% |   22.1ms |  1,415 | 15.6µs |  4.3ms | `fs.sync.read`     |
|  0.1% |    6.8ms |    279 | 24.2µs |  0.1ms | `fs.sync.realpath` |
| <0.1% |    3.8ms |  1,415 |  2.7µs | 36.0µs | `fs.sync.close`    |
| <0.1% |    2.6ms |  1,414 |  1.9µs | 21.0µs | `fs.sync.fstat`    |
| <0.1% |    1.7ms |     28 |  0.1ms |  0.1ms | `fs.sync.readdir`  |
| <0.1% |    0.1ms |     18 |  3.7µs |  9.0µs | `fs.sync.lstat`    |
| <0.1% |    7.0µs |      1 |  7.0µs |  7.0µs | `fs.sync.readlink` |

### Total CPU time

Thread spans with the most time on a CPU, including child spans.

|    % | CPU time |  Count |   Mean |    Max | Span                                           |
| ---: | -------: | -----: | -----: | -----: | ---------------------------------------------- |
| 7.5% |  997.6ms |    358 |  2.8ms | 13.7ms | `MinorGC`                                      |
| 7.3% |  974.3ms |    358 |  2.7ms | 13.7ms | `V8.GCScavenger`                               |
| 7.3% |  966.6ms |    358 |  2.7ms | 13.6ms | `V8.GC_SCAVENGER`                              |
| 7.1% |  948.8ms |    358 |  2.7ms | 13.5ms | `V8.GC_SCAVENGER_SCAVENGE`                     |
| 4.8% |  638.7ms |    358 |  1.8ms | 12.9ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`      |
| 4.7% |  624.5ms |    373 |  1.7ms | 12.8ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`            |
| 4.2% |  560.1ms |    799 |  0.7ms |  5.2ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
| 1.3% |  168.3ms |     26 |  6.5ms | 22.1ms | `V8.GC_MC_BACKGROUND_MARKING`                  |
| 0.9% |  119.5ms |  2,110 |  0.1ms |  9.1ms | `V8.StackGuard`                                |
| 0.8% |  106.1ms |  2,122 |  0.1ms |  9.1ms | `V8.HandleInterrupts`                          |
| 0.5% |   60.4ms |  7,859 |  7.7µs |  0.3ms | `V8.BytecodeBudgetInterrupt`                   |
| 0.4% |   58.8ms |  1,415 | 41.6µs |  0.3ms | `fs.sync.open`                                 |
| 0.3% |   41.3ms | 12,577 |  3.3µs |  0.1ms | `fs.sync.stat`                                 |
| 0.2% |   32.0ms |      7 |  4.6ms |  9.2ms | `V8.GC_MC_BACKGROUND_SWEEPING`                 |
| 0.2% |   28.2ms |    358 |  0.1ms |  0.3ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`               |
| 0.2% |   22.1ms |  1,415 | 15.6µs |  4.3ms | `fs.sync.read`                                 |
| 0.2% |   20.1ms |    920 | 21.9µs |  0.1ms | `V8.GCIncrementalMarking`                      |
| 0.1% |   18.1ms |    920 | 19.7µs |  0.1ms | `V8.GC_MC_INCREMENTAL`                         |
| 0.1% |   15.4ms |      2 |  7.7ms |  9.1ms | `V8.GCHandleGCRequest`                         |
| 0.1% |   15.4ms |      2 |  7.7ms |  9.1ms | `MajorGC`                                      |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection

|     % | CPU time | Count |   Mean |    Max | Span                                            |
| ----: | -------: | ----: | -----: | -----: | ----------------------------------------------- |
|  4.2% |  560.1ms |   799 |  0.7ms |  5.2ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL`  |
|  1.3% |  168.3ms |    26 |  6.5ms | 22.1ms | `V8.GC_MC_BACKGROUND_MARKING`                   |
|  0.2% |   32.0ms |     7 |  4.6ms |  9.2ms | `V8.GC_MC_BACKGROUND_SWEEPING`                  |
|  0.1% |   15.4ms |     2 |  7.7ms |  9.1ms | `V8.GCHandleGCRequest`                          |
|  0.1% |    8.4ms |     2 |  4.2ms |  5.5ms | `MarkCompactCollector::EvacuatePagesInParallel` |
|  0.1% |    8.3ms |    56 |  0.1ms |  0.3ms | `Evacuator::EvacuatePage`                       |
|  0.1% |    8.1ms |    56 |  0.1ms |  0.3ms | `FullEvacuator::RawEvacuatePage`                |
|  0.1% |    7.9ms |    56 |  0.1ms |  0.2ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail`   |
| <0.1% |    4.8ms |   236 | 20.4µs |  0.1ms | `V8.GC_BACKGROUND_UNPARK`                       |
| <0.1% |    4.3ms |   165 | 26.1µs |  0.1ms | `V8.GC_BACKGROUND_SAFEPOINT`                    |
| <0.1% |    1.7ms |    26 |  0.1ms |  0.1ms | `V8.GCDeoptMarkedAllocationSites`               |
| <0.1% |    0.8ms |   922 |  0.8µs | 13.0µs | `Major concurrent marking rescheduled`          |
| <0.1% |    0.6ms |    51 | 10.8µs | 31.0µs | `V8.GC_BACKGROUND_YOUNG_ARRAY_BUFFER_SWEEP`     |
| <0.1% |    0.4ms |   358 |  1.1µs | 13.0µs | `Parallel scavenge started`                     |
| <0.1% |    0.4ms |    51 |  7.4µs | 22.0µs | `V8.GC_MINOR_MS_BACKGROUND_SWEEPING`            |
| <0.1% |    0.3ms |    86 |  3.8µs | 32.0µs | `RememberedSetUpdatingItem::Process`            |
| <0.1% |    0.1ms |    12 | 12.3µs | 26.0µs | `ConcurrentMarking::RunMajor Preempted`         |
| <0.1% |   47.0µs |     4 | 11.8µs | 25.0µs | `Major concurrent marking paused`               |
| <0.1% |   30.0µs |     2 | 15.0µs | 20.0µs | `V8.GC_BACKGROUND_FULL_ARRAY_BUFFER_SWEEP`      |
| <0.1% |   29.0µs |     4 |  7.3µs | 25.0µs | `Major concurrent marking resumed`              |

##### Garbage collection pause

|     % | CPU time | Count |   Mean |    Max | Span                                      |
| ----: | -------: | ----: | -----: | -----: | ----------------------------------------- |
|  7.5% |  997.6ms |   358 |  2.8ms | 13.7ms | `MinorGC`                                 |
|  7.3% |  974.3ms |   358 |  2.7ms | 13.7ms | `V8.GCScavenger`                          |
|  7.3% |  966.6ms |   358 |  2.7ms | 13.6ms | `V8.GC_SCAVENGER`                         |
|  7.1% |  948.8ms |   358 |  2.7ms | 13.5ms | `V8.GC_SCAVENGER_SCAVENGE`                |
|  4.8% |  638.7ms |   358 |  1.8ms | 12.9ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |
|  4.7% |  624.5ms |   373 |  1.7ms | 12.8ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`       |
|  0.2% |   28.2ms |   358 |  0.1ms |  0.3ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`          |
|  0.2% |   20.1ms |   920 | 21.9µs |  0.1ms | `V8.GCIncrementalMarking`                 |
|  0.1% |   18.1ms |   920 | 19.7µs |  0.1ms | `V8.GC_MC_INCREMENTAL`                    |
|  0.1% |   15.4ms |     2 |  7.7ms |  9.1ms | `MajorGC`                                 |
|  0.1% |   15.2ms |     2 |  7.6ms |  9.0ms | `V8.GCFinalizeMC`                         |
|  0.1% |   15.2ms |     2 |  7.6ms |  9.0ms | `V8.GC_MARK_COMPACTOR`                    |
|  0.1% |   11.5ms |     4 |  2.9ms |  6.9ms | `V8.GC_MC_EVACUATE`                       |
|  0.1% |   10.6ms |   358 | 29.5µs |  0.2ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`       |
|  0.1% |    9.0ms |   358 | 25.0µs |  0.3ms | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`     |
|  0.1% |    8.5ms |     2 |  4.3ms |  5.6ms | `V8.GC_MC_EVACUATE_COPY`                  |
|  0.1% |    8.3ms |     2 |  4.2ms |  5.5ms | `V8.GC_MC_EVACUATE_COPY_PARALLEL`         |
| <0.1% |    3.3ms |   360 |  9.1µs |  0.1ms | `V8.GC_HEAP_EPILOGUE_SAFEPOINT`           |
| <0.1% |    2.7ms |   360 |  7.5µs |  1.4ms | `V8.GC_HEAP_PROLOGUE_SAFEPOINT`           |
| <0.1% |    2.4ms |   358 |  6.7µs |  0.9ms | `V8.GC_SCAVENGER_SCAVENGE_UPDATE_REFS`    |

##### Script

|    % | CPU time | Count |   Mean |   Max | Span                                       |
| ---: | -------: | ----: | -----: | ----: | ------------------------------------------ |
| 0.9% |  119.5ms | 2,110 |  0.1ms | 9.1ms | `V8.StackGuard`                            |
| 0.8% |  106.1ms | 2,122 |  0.1ms | 9.1ms | `V8.HandleInterrupts`                      |
| 0.5% |   60.4ms | 7,859 |  7.7µs | 0.3ms | `V8.BytecodeBudgetInterrupt`               |
| 0.1% |    7.8ms |   525 | 14.9µs | 0.3ms | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### I/O

|     % | CPU time |  Count |   Mean |    Max | Span               |
| ----: | -------: | -----: | -----: | -----: | ------------------ |
|  0.4% |   58.8ms |  1,415 | 41.6µs |  0.3ms | `fs.sync.open`     |
|  0.3% |   41.3ms | 12,577 |  3.3µs |  0.1ms | `fs.sync.stat`     |
|  0.2% |   22.1ms |  1,415 | 15.6µs |  4.3ms | `fs.sync.read`     |
|  0.1% |    6.8ms |    279 | 24.2µs |  0.1ms | `fs.sync.realpath` |
| <0.1% |    3.8ms |  1,415 |  2.7µs | 36.0µs | `fs.sync.close`    |
| <0.1% |    2.6ms |  1,414 |  1.9µs | 21.0µs | `fs.sync.fstat`    |
| <0.1% |    1.7ms |     28 |  0.1ms |  0.1ms | `fs.sync.readdir`  |
| <0.1% |    0.1ms |     18 |  3.7µs |  9.0µs | `fs.sync.lstat`    |
| <0.1% |    7.0µs |      1 |  7.0µs |  7.0µs | `fs.sync.readlink` |

### Count

Thread spans with the most occurrences recorded.

|     % |  Count | Span                                           |
| ----: | -----: | ---------------------------------------------- |
| 27.3% | 12,577 | `fs.sync.stat`                                 |
| 17.1% |  7,859 | `V8.BytecodeBudgetInterrupt`                   |
|  4.6% |  2,122 | `V8.HandleInterrupts`                          |
|  4.6% |  2,110 | `V8.StackGuard`                                |
|  3.1% |  1,442 | `V8.DeoptimizeCode`                            |
|  3.1% |  1,415 | `fs.sync.open`                                 |
|  3.1% |  1,415 | `fs.sync.read`                                 |
|  3.1% |  1,415 | `fs.sync.close`                                |
|  3.1% |  1,414 | `fs.sync.fstat`                                |
|  2.0% |    922 | `Major concurrent marking rescheduled`         |
|  2.0% |    920 | `V8.GCIncrementalMarking`                      |
|  2.0% |    920 | `V8.GC_MC_INCREMENTAL`                         |
|  2.0% |    920 | `V8.GC_MC_INCREMENTAL_EMBEDDER_TRACING`        |
|  1.7% |    799 | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
|  1.1% |    525 | `V8.BytecodeBudgetInterruptWithStackCheck`     |
|  0.8% |    373 | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`            |
|  0.8% |    363 | `V8.GC_TIME_TO_SAFEPOINT`                      |
|  0.8% |    360 | `V8.GC_HEAP_PROLOGUE`                          |
|  0.8% |    360 | `V8.GC_HEAP_PROLOGUE_SAFEPOINT`                |
|  0.8% |    360 | `V8.GC_HEAP_EPILOGUE_SAFEPOINT`                |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Garbage collection

|     % | Count | Span                                           |
| ----: | ----: | ---------------------------------------------- |
|  2.0% |   922 | `Major concurrent marking rescheduled`         |
|  1.7% |   799 | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
|  0.8% |   358 | `Parallel scavenge started`                    |
|  0.5% |   236 | `V8.GC_BACKGROUND_UNPARK`                      |
|  0.4% |   165 | `V8.GC_BACKGROUND_SAFEPOINT`                   |
|  0.2% |    86 | `RememberedSetUpdatingItem::Process`           |
|  0.1% |    56 | `Evacuator::EvacuatePage`                      |
|  0.1% |    56 | `FullEvacuator::RawEvacuatePage`               |
|  0.1% |    56 | `LiveObjectVisitor::VisitMarkedObjectsNoFail`  |
|  0.1% |    51 | `V8.GC_MINOR_MS_BACKGROUND_SWEEPING`           |
|  0.1% |    51 | `V8.GC_BACKGROUND_YOUNG_ARRAY_BUFFER_SWEEP`    |
|  0.1% |    26 | `V8.GCDeoptMarkedAllocationSites`              |
|  0.1% |    26 | `V8.GC_MC_BACKGROUND_MARKING`                  |
| <0.1% |    12 | `ConcurrentMarking::RunMajor Preempted`        |
| <0.1% |     7 | `V8.GC_MC_BACKGROUND_SWEEPING`                 |
| <0.1% |     6 | `Major concurrent marking started`             |
| <0.1% |     4 | `Major concurrent marking paused`              |
| <0.1% |     4 | `Major concurrent marking resumed`             |
| <0.1% |     2 | `V8.GCHandleGCRequest`                         |
| <0.1% |     2 | `ClearStringTableJob started`                  |

##### Garbage collection pause

|    % | Count | Span                                                    |
| ---: | ----: | ------------------------------------------------------- |
| 2.0% |   920 | `V8.GCIncrementalMarking`                               |
| 2.0% |   920 | `V8.GC_MC_INCREMENTAL`                                  |
| 2.0% |   920 | `V8.GC_MC_INCREMENTAL_EMBEDDER_TRACING`                 |
| 0.8% |   373 | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`                     |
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

##### Script

|     % | Count | Span                                       |
| ----: | ----: | ------------------------------------------ |
| 17.1% | 7,859 | `V8.BytecodeBudgetInterrupt`               |
|  4.6% | 2,122 | `V8.HandleInterrupts`                      |
|  4.6% | 2,110 | `V8.StackGuard`                            |
|  1.1% |   525 | `V8.BytecodeBudgetInterruptWithStackCheck` |
| <0.1% |     1 | `RunMicrotasks`                            |

##### I/O

|     % |  Count | Span               |
| ----: | -----: | ------------------ |
| 27.3% | 12,577 | `fs.sync.stat`     |
|  3.1% |  1,415 | `fs.sync.open`     |
|  3.1% |  1,415 | `fs.sync.read`     |
|  3.1% |  1,415 | `fs.sync.close`    |
|  3.1% |  1,414 | `fs.sync.fstat`    |
|  0.6% |    279 | `fs.sync.realpath` |
|  0.1% |     28 | `fs.sync.readdir`  |
| <0.1% |     18 | `fs.sync.lstat`    |
| <0.1% |      1 | `fs.sync.readlink` |

## Longest async spans

Spans of operations that stay pending while threads do other work. Async spans overlap one another, so their times can sum to more than the trace's duration.

### Elapsed time

Async spans with the most time elapsed from start to end.

|  Time | Count |  Mean |   Max | Span               |
| ----: | ----: | ----: | ----: | ------------------ |
| 7.5ms |    47 | 0.2ms | 4.8ms | `PROMISE_CALLBACK` |

#### Parents

Parent spans with the largest contribution to each span's elapsed time.

##### `PROMISE_CALLBACK`

|      % |  Time | Count |  Mean |   Max | Parent    |
| -----: | ----: | ----: | ----: | ----: | --------- |
| 100.0% | 7.5ms |    47 | 0.2ms | 4.8ms | `PROMISE` |

#### Longest instances

Instances of each span with the most time.

##### `PROMISE_CALLBACK`

|     % |  Time |  Start |
| ----: | ----: | -----: |
| 64.9% | 4.8ms |  9.1ms |
| 14.0% | 1.0ms |  7.5ms |
|  9.6% | 0.7ms | 13.9ms |
|  4.1% | 0.3ms |  8.5ms |
|  2.3% | 0.2ms | 14.9ms |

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

| Gauge                         | Readings |                 Min |    Mean |               Max |    First |    Last | Trend                  |
| ----------------------------- | -------: | ------------------: | ------: | ----------------: | -------: | ------: | ---------------------- |
| `Heap used before collection` |      360 | 17.2 MiB at 170.1ms | 320 MiB | 798 MiB at 13.29s | 17.4 MiB | 798 MiB | `▁▂▂▂▂▂▃▃▃▃▃▄▅▅▅▅▅▇▇█` |
| `Heap used after collection`  |      360 | 16.9 MiB at 169.8ms | 308 MiB | 794 MiB at 13.29s | 16.9 MiB | 794 MiB | `▁▁▂▂▂▂▃▃▃▃▃▄▄▅▅▅▅▇▇█` |
