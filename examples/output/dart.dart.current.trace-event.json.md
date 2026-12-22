# Trace

Recorded 7,992 events over 8.25s.

| Category                 |      % |    Time | Count |
| ------------------------ | -----: | ------: | ----: |
| Script                   | 244.0% |  20.12s |    30 |
| Compilation              | 127.1% |  10.48s | 6,673 |
| Garbage collection       |  11.9% | 980.3ms |   227 |
| Garbage collection pause |   7.1% | 588.2ms |   285 |
| Other                    |   6.6% | 544.8ms |   777 |

Threads run concurrently, so percentages can sum to more than 100%.

## Threads

Threads with the most time in spans.

|      % |    Time | Count | Thread            |
| -----: | ------: | ----: | ----------------- |
| 393.2% |  32.42s | 7,616 | `DartWorker`      |
|   3.6% | 296.9ms |   376 | `Dart_Initialize` |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|      % |    Time | Count |    Mean |     Max | Span                                 |
| -----: | ------: | ----: | ------: | ------: | ------------------------------------ |
| 244.0% |  20.12s |    30 | 670.8ms |   6.48s | `HandleMessage`                      |
|  76.4% |   6.30s |   927 |   6.8ms | 270.8ms | `CompileFunctionOptimizedBackground` |
|  49.7% |   4.10s | 4,561 |   0.9ms | 264.8ms | `CompileFunction`                    |
|  12.4% |   1.03s |    58 |  17.7ms |  58.3ms | `Scavenge`                           |
|   2.3% | 187.6ms |   644 |   0.3ms |  43.9ms | `FinishClassLoading`                 |
|   1.7% | 142.6ms |    15 |   9.5ms |  18.5ms | `ConcurrentMark`                     |
|   1.5% | 126.0ms |     2 |  63.0ms |  78.7ms | `ReadFill`                           |
|   1.3% | 108.0ms |     1 | 108.0ms | 108.0ms | `LoadKernel`                         |
|   1.2% | 100.9ms |     8 |  12.6ms |  44.9ms | `ParallelMark`                       |
|   0.8% |  68.4ms |    18 |   3.8ms |  20.4ms | `Sweep`                              |
|   0.6% |  53.1ms |    21 |   2.5ms |  24.4ms | `CollectNewGeneration`               |
|   0.5% |  41.3ms |    58 |   0.7ms |   9.8ms | `IterateStoreBuffers`                |
|   0.5% |  38.5ms |     6 |   6.4ms |  29.4ms | `InitializeIsolate`                  |
|   0.4% |  35.4ms |   715 |  49.5µs |   2.2ms | `FinalizeClass`                      |
|   0.4% |  31.9ms |     1 |  31.9ms |  31.9ms | `DFE::ReadScript`                    |
|   0.4% |  29.9ms |     2 |  15.0ms |  15.5ms | `CompileFunctionOptimizedOSR`        |
|   0.4% |  29.5ms |    21 |   1.4ms |  10.8ms | `IterateIsolateRoots`                |
|   0.3% |  26.8ms |    71 |   0.4ms |  13.1ms | `FinishTopLevelClassLoading`         |
|   0.3% |  21.2ms |     5 |   4.2ms |  20.0ms | `FinishIncrementalCompact`           |
|   0.2% |  16.3ms |    43 |   0.4ms |   3.3ms | `Deoptimize`                         |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Script

|      % |   Time | Count |    Mean |   Max | Span            |
| -----: | -----: | ----: | ------: | ----: | --------------- |
| 244.0% | 20.12s |    30 | 670.8ms | 6.48s | `HandleMessage` |

##### Compilation

|     % |   Time | Count |   Mean |     Max | Span                                 |
| ----: | -----: | ----: | -----: | ------: | ------------------------------------ |
| 76.4% |  6.30s |   927 |  6.8ms | 270.8ms | `CompileFunctionOptimizedBackground` |
| 49.7% |  4.10s | 4,561 |  0.9ms | 264.8ms | `CompileFunction`                    |
|  0.4% | 35.4ms |   715 | 49.5µs |   2.2ms | `FinalizeClass`                      |
|  0.4% | 29.9ms |     2 | 15.0ms |  15.5ms | `CompileFunctionOptimizedOSR`        |
|  0.2% | 16.3ms |    43 |  0.4ms |   3.3ms | `Deoptimize`                         |
| <0.1% |  3.6ms |   425 |  8.5µs |   1.9ms | `AllocateFinalizeClass`              |

##### Garbage collection

|     % |    Time | Count |   Mean |    Max | Span                       |
| ----: | ------: | ----: | -----: | -----: | -------------------------- |
| 12.4% |   1.03s |    58 | 17.7ms | 58.3ms | `Scavenge`                 |
|  1.7% | 142.6ms |    15 |  9.5ms | 18.5ms | `ConcurrentMark`           |
|  1.2% | 100.9ms |     8 | 12.6ms | 44.9ms | `ParallelMark`             |
|  0.8% |  68.4ms |    18 |  3.8ms | 20.4ms | `Sweep`                    |
|  0.5% |  41.3ms |    58 |  0.7ms |  9.8ms | `IterateStoreBuffers`      |
|  0.4% |  29.5ms |    21 |  1.4ms | 10.8ms | `IterateIsolateRoots`      |
|  0.3% |  21.2ms |     5 |  4.2ms | 20.0ms | `FinishIncrementalCompact` |
|  0.2% |  13.4ms |     7 |  1.9ms |  6.8ms | `PruneFreeLists`           |
|  0.1% |  11.8ms |     5 |  2.4ms |  5.3ms | `ForwardNewSpace`          |
|  0.1% |  10.9ms |    21 |  0.5ms |  7.4ms | `Epilogue`                 |
|  0.1% |   6.0ms |    12 |  0.5ms |  4.3ms | `SweepExecutable`          |
|  0.1% |   5.4ms |     5 |  1.1ms |  2.2ms | `ForwardStoreBuffer`       |
| <0.1% |   4.0ms |    10 |  0.4ms |  1.6ms | `ProcessIsolateGroupRoots` |
| <0.1% |   3.3ms |     5 |  0.7ms |  1.3ms | `Evacuate`                 |
| <0.1% |   3.2ms |     3 |  1.1ms |  1.5ms | `WeakTables`               |
| <0.1% |   2.5ms |    16 |  0.2ms |  0.8ms | `ProcessDeferredMarking`   |
| <0.1% |   2.5ms |     5 |  0.5ms |  1.1ms | `SweepLarge`               |
| <0.1% |   1.3ms |     5 |  0.3ms |  0.5ms | `ProcessWeakTables`        |
| <0.1% |   1.1ms |     5 |  0.2ms |  0.8ms | `SweepNew`                 |
| <0.1% |   1.0ms |     5 |  0.2ms |  0.6ms | `ProcessRememberedSet`     |

##### Other

|     % |    Time | Count |    Mean |     Max | Span                               |
| ----: | ------: | ----: | ------: | ------: | ---------------------------------- |
|  2.3% | 187.6ms |   644 |   0.3ms |  43.9ms | `FinishClassLoading`               |
|  1.5% | 126.0ms |     2 |  63.0ms |  78.7ms | `ReadFill`                         |
|  1.3% | 108.0ms |     1 | 108.0ms | 108.0ms | `LoadKernel`                       |
|  0.5% |  38.5ms |     6 |   6.4ms |  29.4ms | `InitializeIsolate`                |
|  0.4% |  31.9ms |     1 |  31.9ms |  31.9ms | `DFE::ReadScript`                  |
|  0.3% |  26.8ms |    71 |   0.4ms |  13.1ms | `FinishTopLevelClassLoading`       |
|  0.1% |  11.9ms |     2 |   6.0ms |   9.9ms | `ReadAlloc`                        |
|  0.1% |   4.4ms |     2 |   2.2ms |   2.9ms | `ReadProgramSnapshot`              |
| <0.1% |   3.5ms |    10 |   0.3ms |   3.1ms | `HandleOOBMessage`                 |
| <0.1% |   2.2ms |     1 |   2.2ms |   2.2ms | `CreateIsolateGroupAndSetupHelper` |
| <0.1% |   2.0ms |     1 |   2.0ms |   2.0ms | `ServiceIsolateStartup`            |
| <0.1% |   0.9ms |     2 |   0.5ms |   0.7ms | `PostLoad`                         |
| <0.1% |   0.5ms |     7 |   0.1ms |   0.5ms | `ProcessPendingClasses`            |
| <0.1% |   0.3ms |     1 |   0.3ms |   0.3ms | `Dart::Init`                       |
| <0.1% |   0.2ms |    14 |  13.8µs |  47.0µs | `CopyMutableObjectGraph`           |
| <0.1% |   5.0µs |     4 |   1.3µs |   2.0µs | `ValidateMessageObject`            |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `CompileFunction`

|     % |   Time | Count |  Mean |     Max | Parent                             |
| ----: | -----: | ----: | ----: | ------: | ---------------------------------- |
| 99.0% |  4.06s | 4,296 | 0.9ms | 264.8ms | `HandleMessage`                    |
|  0.8% | 32.9ms |   194 | 0.2ms |   6.0ms | `CreateIsolateGroupAndSetupHelper` |
|  0.1% |  2.8ms |    20 | 0.1ms |   0.8ms | `ServiceIsolateStartup`            |

##### `Scavenge`

|     % |    Time | Count |   Mean |    Max | Parent                               |
| ----: | ------: | ----: | -----: | -----: | ------------------------------------ |
| 36.4% | 372.9ms |    19 | 19.6ms | 46.3ms | `HandleMessage`                      |
| 34.0% | 349.0ms |    21 | 16.6ms | 58.3ms | `CollectNewGeneration`               |
| 25.0% | 256.9ms |    13 | 19.8ms | 58.0ms | `CompileFunctionOptimizedBackground` |
|  2.8% |  28.6ms |     2 | 14.3ms | 22.9ms | `CompileFunction`                    |

##### `FinishClassLoading`

|      % |    Time | Count |  Mean |    Max | Parent          |
| -----: | ------: | ----: | ----: | -----: | --------------- |
| 100.0% | 187.6ms |   644 | 0.3ms | 43.9ms | `FinalizeClass` |

##### `ConcurrentMark`

|     % |   Time | Count |  Mean |    Max | Parent                   |
| ----: | -----: | ----: | ----: | -----: | ------------------------ |
| <0.1% | 22.0µs |     5 | 4.4µs | 17.0µs | `StartConcurrentMarking` |

##### `ReadFill`

|      % |    Time | Count |   Mean |    Max | Parent                |
| -----: | ------: | ----: | -----: | -----: | --------------------- |
| 100.0% | 126.0ms |     2 | 63.0ms | 78.7ms | `ReadProgramSnapshot` |

##### `LoadKernel`

|      % |    Time | Count |    Mean |     Max | Parent                             |
| -----: | ------: | ----: | ------: | ------: | ---------------------------------- |
| 100.0% | 108.0ms |     1 | 108.0ms | 108.0ms | `CreateIsolateGroupAndSetupHelper` |

##### `ParallelMark`

|     % |   Time | Count |   Mean |    Max | Parent                               |
| ----: | -----: | ----: | -----: | -----: | ------------------------------------ |
| 51.6% | 52.1ms |     5 | 10.4ms | 44.9ms | `CollectOldGeneration`               |
|  5.2% |  5.3ms |     2 |  2.6ms |  3.7ms | `CompileFunctionOptimizedBackground` |

##### `Sweep`

|     % |   Time | Count |   Mean |    Max | Parent                               |
| ----: | -----: | ----: | -----: | -----: | ------------------------------------ |
| 91.8% | 62.7ms |     5 | 12.5ms | 20.4ms | `ConcurrentSweep`                    |
|  8.2% |  5.6ms |    12 |  0.5ms |  4.5ms | `HandleMessage`                      |
| <0.1% | 33.0µs |     1 | 33.0µs | 33.0µs | `CompileFunctionOptimizedBackground` |

##### `CollectNewGeneration`

|     % |   Time | Count |  Mean |    Max | Parent                               |
| ----: | -----: | ----: | ----: | -----: | ------------------------------------ |
| 99.4% | 52.8ms |    18 | 2.9ms | 24.4ms | `HandleMessage`                      |
|  0.4% |  0.2ms |     2 | 0.1ms |  0.1ms | `CompileFunctionOptimizedBackground` |
|  0.2% |  0.1ms |     1 | 0.1ms |  0.1ms | `CompileFunction`                    |

##### `IterateStoreBuffers`

|      % |   Time | Count |  Mean |   Max | Parent                   |
| -----: | -----: | ----: | ----: | ----: | ------------------------ |
| 100.0% | 41.3ms |    40 | 1.0ms | 9.8ms | `Scavenge`               |
|   0.0% |    0ms |    17 |   0ms |   0ms | `IterateRememberedCards` |
|   0.0% |    0ms |     1 |   0ms |   0ms | `IterateIsolateRoots`    |

##### `InitializeIsolate`

|     % |   Time | Count |   Mean |    Max | Parent                             |
| ----: | -----: | ----: | -----: | -----: | ---------------------------------- |
| 76.2% | 29.4ms |     1 | 29.4ms | 29.4ms | `CreateIsolateGroupAndSetupHelper` |
| 10.7% |  4.1ms |     1 |  4.1ms |  4.1ms | `ServiceIsolateStartup`            |

##### `FinalizeClass`

|     % |   Time | Count |   Mean |    Max | Parent                             |
| ----: | -----: | ----: | -----: | -----: | ---------------------------------- |
| 86.2% | 30.5ms |   600 |  0.1ms |  2.2ms | `CompileFunction`                  |
| 12.8% |  4.5ms |   103 | 43.9µs |  0.6ms | `FinalizeClass`                    |
|  0.9% |  0.3ms |     9 | 36.9µs |  0.2ms | `CreateIsolateGroupAndSetupHelper` |
|  0.1% | 33.0µs |     2 | 16.5µs | 29.0µs | `HandleMessage`                    |

##### `DFE::ReadScript`

|      % |   Time | Count |   Mean |    Max | Parent                             |
| -----: | -----: | ----: | -----: | -----: | ---------------------------------- |
| 100.0% | 31.9ms |     1 | 31.9ms | 31.9ms | `CreateIsolateGroupAndSetupHelper` |

##### `CompileFunctionOptimizedOSR`

|      % |   Time | Count |   Mean |    Max | Parent          |
| -----: | -----: | ----: | -----: | -----: | --------------- |
| 100.0% | 29.9ms |     2 | 15.0ms | 15.5ms | `HandleMessage` |

##### `IterateIsolateRoots`

|      % |   Time | Count |  Mean |    Max | Parent     |
| -----: | -----: | ----: | ----: | -----: | ---------- |
| 100.0% | 29.5ms |    21 | 1.4ms | 10.8ms | `Scavenge` |

##### `FinishTopLevelClassLoading`

|      % |   Time | Count |  Mean |    Max | Parent          |
| -----: | -----: | ----: | ----: | -----: | --------------- |
| 100.0% | 26.8ms |    71 | 0.4ms | 13.1ms | `FinalizeClass` |

##### `FinishIncrementalCompact`

|      % |   Time | Count |  Mean |    Max | Parent                 |
| -----: | -----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 21.2ms |     5 | 4.2ms | 20.0ms | `CollectOldGeneration` |

##### `Deoptimize`

|      % |   Time | Count |  Mean |   Max | Parent          |
| -----: | -----: | ----: | ----: | ----: | --------------- |
| 100.0% | 16.3ms |    43 | 0.4ms | 3.3ms | `HandleMessage` |

##### `PruneFreeLists`

|     % |  Time | Count |  Mean |   Max | Parent                               |
| ----: | ----: | ----: | ----: | ----: | ------------------------------------ |
| 69.3% | 9.3ms |     3 | 3.1ms | 6.8ms | `StartIncrementalCompact`            |
| 24.8% | 3.3ms |     2 | 1.7ms | 3.2ms | `CompileFunctionOptimizedBackground` |
|  5.8% | 0.8ms |     2 | 0.4ms | 0.6ms | `HandleMessage`                      |

##### `ReadAlloc`

|      % |   Time | Count |  Mean |   Max | Parent                |
| -----: | -----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 11.9ms |     2 | 6.0ms | 9.9ms | `ReadProgramSnapshot` |

##### `ForwardNewSpace`

|     % |  Time | Count |  Mean |   Max | Parent                     |
| ----: | ----: | ----: | ----: | ----: | -------------------------- |
| 54.4% | 6.4ms |     2 | 3.2ms | 3.4ms | `FinishIncrementalCompact` |
|  0.9% | 0.1ms |     1 | 0.1ms | 0.1ms | `HandleMessage`            |
|  0.0% |   0ms |     1 |   0ms |   0ms | `ForwardRememberedCards`   |

##### `Epilogue`

|      % |   Time | Count |  Mean |   Max | Parent                 |
| -----: | -----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 10.9ms |    21 | 0.5ms | 7.4ms | `CollectNewGeneration` |

##### `SweepExecutable`

|      % |  Time | Count |  Mean |   Max | Parent                               |
| -----: | ----: | ----: | ----: | ----: | ------------------------------------ |
| 100.0% | 6.0ms |     5 | 1.2ms | 4.3ms | `CollectOldGeneration`               |
|  <0.1% | 1.0µs |     1 | 1.0µs | 1.0µs | `CompileFunctionOptimizedBackground` |
|  <0.1% | 1.0µs |     3 | 0.3µs | 1.0µs | `HandleMessage`                      |
|   0.0% |   0ms |     2 |   0ms |   0ms | `SweepNew`                           |

##### `ForwardStoreBuffer`

|     % |  Time | Count |  Mean |   Max | Parent                     |
| ----: | ----: | ----: | ----: | ----: | -------------------------- |
| 60.3% | 3.3ms |     2 | 1.6ms | 2.2ms | `FinishIncrementalCompact` |
|  4.0% | 0.2ms |     1 | 0.2ms | 0.2ms | `HandleMessage`            |
|  0.0% |   0ms |     1 |   0ms |   0ms | `ForwardRememberedCards`   |

##### `ReadProgramSnapshot`

|      % |  Time | Count |  Mean |   Max | Parent              |
| -----: | ----: | ----: | ----: | ----: | ------------------- |
| 100.0% | 4.4ms |     2 | 2.2ms | 2.9ms | `InitializeIsolate` |

##### `ProcessIsolateGroupRoots`

|     % |  Time | Count |  Mean |   Max | Parent           |
| ----: | ----: | ----: | ----: | ----: | ---------------- |
| 71.6% | 2.9ms |     5 | 0.6ms | 1.6ms | `ConcurrentMark` |
| 28.4% | 1.1ms |     5 | 0.2ms | 0.5ms | `ParallelMark`   |

##### `AllocateFinalizeClass`

|     % |   Time | Count |  Mean |   Max | Parent                               |
| ----: | -----: | ----: | ----: | ----: | ------------------------------------ |
| 99.4% |  3.6ms |   417 | 8.6µs | 1.9ms | `CompileFunction`                    |
|  0.4% | 13.0µs |     2 | 6.5µs | 9.0µs | `CompileFunctionOptimizedBackground` |
|  0.2% |  6.0µs |     3 | 2.0µs | 3.0µs | `HandleMessage`                      |
|  0.1% |  4.0µs |     2 | 2.0µs | 3.0µs | `CreateIsolateGroupAndSetupHelper`   |
|  0.0% |    0ms |     1 |   0ms |   0ms | `FinalizeClass`                      |

##### `Evacuate`

|     % |  Time | Count |  Mean |   Max | Parent                     |
| ----: | ----: | ----: | ----: | ----: | -------------------------- |
| 56.0% | 1.8ms |     3 | 0.6ms | 1.3ms | `FinishIncrementalCompact` |
|  6.5% | 0.2ms |     1 | 0.2ms | 0.2ms | `HandleMessage`            |

##### `WeakTables`

|     % |  Time | Count |  Mean |   Max | Parent                     |
| ----: | ----: | ----: | ----: | ----: | -------------------------- |
| 79.0% | 2.5ms |     2 | 1.2ms | 1.5ms | `FinishIncrementalCompact` |
| 21.0% | 0.7ms |     1 | 0.7ms | 0.7ms | `HandleMessage`            |

##### `ProcessDeferredMarking`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 2.5ms |    16 | 0.2ms | 0.8ms | `ParallelMark` |

##### `SweepLarge`

|      % |  Time | Count |  Mean |   Max | Parent            |
| -----: | ----: | ----: | ----: | ----: | ----------------- |
| 100.0% | 2.5ms |     5 | 0.5ms | 1.1ms | `ConcurrentSweep` |

##### `ProcessWeakTables`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 1.3ms |     5 | 0.3ms | 0.5ms | `ParallelMark` |

##### `SweepNew`

|     % |   Time | Count |   Mean |    Max | Parent                               |
| ----: | -----: | ----: | -----: | -----: | ------------------------------------ |
| 76.1% |  0.8ms |     2 |  0.4ms |  0.8ms | `CollectOldGeneration`               |
| 19.5% |  0.2ms |     1 |  0.2ms |  0.2ms | `CompileFunctionOptimizedBackground` |
|  4.4% | 48.0µs |     2 | 24.0µs | 48.0µs | `HandleMessage`                      |

##### `ProcessRememberedSet`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 1.0ms |     5 | 0.2ms | 0.6ms | `ParallelMark` |

##### `PostLoad`

|      % |  Time | Count |  Mean |   Max | Parent                |
| -----: | ----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 0.9ms |     2 | 0.5ms | 0.7ms | `ReadProgramSnapshot` |

##### `ProcessPendingClasses`

|     % |  Time | Count |  Mean |   Max | Parent                             |
| ----: | ----: | ----: | ----: | ----: | ---------------------------------- |
| 99.6% | 0.5ms |     1 | 0.5ms | 0.5ms | `LoadKernel`                       |
|  0.2% | 1.0µs |     1 | 1.0µs | 1.0µs | `CreateIsolateGroupAndSetupHelper` |
|  0.0% |   0ms |     1 |   0ms |   0ms | `ServiceIsolateStartup`            |

##### `CopyMutableObjectGraph`

|     % |  Time | Count |   Mean |    Max | Parent                  |
| ----: | ----: | ----: | -----: | -----: | ----------------------- |
| 71.5% | 0.1ms |     8 | 17.3µs | 47.0µs | `HandleMessage`         |
|  1.6% | 3.0µs |     1 |  3.0µs |  3.0µs | `ServiceIsolateStartup` |

##### `ValidateMessageObject`

|      % |  Time | Count |  Mean |   Max | Parent          |
| -----: | ----: | ----: | ----: | ----: | --------------- |
| 100.0% | 5.0µs |     4 | 1.3µs | 2.0µs | `HandleMessage` |

### Total time

Thread spans with the most time, including child spans.

|      % |    Time | Count |    Mean |     Max | Span                                 |
| -----: | ------: | ----: | ------: | ------: | ------------------------------------ |
| 307.7% |  25.38s |    30 | 845.9ms |   7.65s | `HandleMessage`                      |
|  80.3% |   6.62s |   927 |   7.1ms | 292.8ms | `CompileFunctionOptimizedBackground` |
|  53.1% |   4.38s | 4,561 |   1.0ms | 264.8ms | `CompileFunction`                    |
|  13.3% |   1.10s |    58 |  18.9ms |  69.3ms | `Scavenge`                           |
|   5.6% | 460.7ms |    21 |  21.9ms |  85.9ms | `CollectNewGeneration`               |
|   3.5% | 285.3ms |     1 | 285.3ms | 285.3ms | `CreateIsolateGroupAndSetupHelper`   |
|   3.0% | 249.8ms |   715 |   0.3ms |  43.9ms | `FinalizeClass`                      |
|   2.3% | 187.6ms |   644 |   0.3ms |  43.9ms | `FinishClassLoading`                 |
|   2.2% | 181.8ms |     6 |  30.3ms |  96.3ms | `InitializeIsolate`                  |
|   1.8% | 145.5ms |    15 |   9.7ms |  19.1ms | `ConcurrentMark`                     |
|   1.7% | 143.3ms |     2 |  71.7ms |  92.1ms | `ReadProgramSnapshot`                |
|   1.5% | 126.0ms |     2 |  63.0ms |  78.7ms | `ReadFill`                           |
|   1.3% | 108.5ms |     1 | 108.5ms | 108.5ms | `LoadKernel`                         |
|   1.3% | 106.9ms |     8 |  13.4ms |  45.2ms | `ParallelMark`                       |
|   1.2% | 101.2ms |     1 | 101.2ms | 101.2ms | `ServiceIsolateStartup`              |
|   1.2% | 100.9ms |     5 |  20.2ms |  72.6ms | `CollectOldGeneration`               |
|   0.8% |  68.4ms |    18 |   3.8ms |  20.4ms | `Sweep`                              |
|   0.8% |  65.2ms |     5 |  13.0ms |  20.5ms | `ConcurrentSweep`                    |
|   0.5% |  41.3ms |    58 |   0.7ms |   9.8ms | `IterateStoreBuffers`                |
|   0.4% |  35.9ms |     5 |   7.2ms |  25.8ms | `FinishIncrementalCompact`           |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Script

|      % |   Time | Count |    Mean |   Max | Span            |
| -----: | -----: | ----: | ------: | ----: | --------------- |
| 307.7% | 25.38s |    30 | 845.9ms | 7.65s | `HandleMessage` |

##### Compilation

|     % |    Time | Count |   Mean |     Max | Span                                 |
| ----: | ------: | ----: | -----: | ------: | ------------------------------------ |
| 80.3% |   6.62s |   927 |  7.1ms | 292.8ms | `CompileFunctionOptimizedBackground` |
| 53.1% |   4.38s | 4,561 |  1.0ms | 264.8ms | `CompileFunction`                    |
|  3.0% | 249.8ms |   715 |  0.3ms |  43.9ms | `FinalizeClass`                      |
|  0.4% |  29.9ms |     2 | 15.0ms |  15.5ms | `CompileFunctionOptimizedOSR`        |
|  0.2% |  16.3ms |    43 |  0.4ms |   3.3ms | `Deoptimize`                         |
| <0.1% |   3.6ms |   425 |  8.5µs |   1.9ms | `AllocateFinalizeClass`              |

##### Garbage collection

|     % |    Time | Count |   Mean |    Max | Span                       |
| ----: | ------: | ----: | -----: | -----: | -------------------------- |
| 13.3% |   1.10s |    58 | 18.9ms | 69.3ms | `Scavenge`                 |
|  1.8% | 145.5ms |    15 |  9.7ms | 19.1ms | `ConcurrentMark`           |
|  1.3% | 106.9ms |     8 | 13.4ms | 45.2ms | `ParallelMark`             |
|  0.8% |  68.4ms |    18 |  3.8ms | 20.4ms | `Sweep`                    |
|  0.8% |  65.2ms |     5 | 13.0ms | 20.5ms | `ConcurrentSweep`          |
|  0.5% |  41.3ms |    58 |  0.7ms |  9.8ms | `IterateStoreBuffers`      |
|  0.4% |  35.9ms |     5 |  7.2ms | 25.8ms | `FinishIncrementalCompact` |
|  0.4% |  29.5ms |    21 |  1.4ms | 10.8ms | `IterateIsolateRoots`      |
|  0.2% |  13.4ms |     7 |  1.9ms |  6.8ms | `PruneFreeLists`           |
|  0.1% |  11.8ms |     5 |  2.4ms |  5.3ms | `ForwardNewSpace`          |
|  0.1% |  11.6ms |     5 |  2.3ms |  7.5ms | `StartIncrementalCompact`  |
|  0.1% |  10.9ms |    21 |  0.5ms |  7.4ms | `Epilogue`                 |
|  0.1% |   6.0ms |    12 |  0.5ms |  4.3ms | `SweepExecutable`          |
|  0.1% |   5.4ms |     5 |  1.1ms |  2.2ms | `ForwardStoreBuffer`       |
| <0.1% |   4.0ms |    10 |  0.4ms |  1.6ms | `ProcessIsolateGroupRoots` |
| <0.1% |   3.3ms |     5 |  0.7ms |  1.3ms | `Evacuate`                 |
| <0.1% |   3.2ms |     3 |  1.1ms |  1.5ms | `WeakTables`               |
| <0.1% |   2.5ms |    16 |  0.2ms |  0.8ms | `ProcessDeferredMarking`   |
| <0.1% |   2.5ms |     5 |  0.5ms |  1.1ms | `SweepLarge`               |
| <0.1% |   1.3ms |     5 |  0.3ms |  0.5ms | `ProcessWeakTables`        |

##### Other

|     % |    Time | Count |    Mean |     Max | Span                               |
| ----: | ------: | ----: | ------: | ------: | ---------------------------------- |
|  3.5% | 285.3ms |     1 | 285.3ms | 285.3ms | `CreateIsolateGroupAndSetupHelper` |
|  2.3% | 187.6ms |   644 |   0.3ms |  43.9ms | `FinishClassLoading`               |
|  2.2% | 181.8ms |     6 |  30.3ms |  96.3ms | `InitializeIsolate`                |
|  1.7% | 143.3ms |     2 |  71.7ms |  92.1ms | `ReadProgramSnapshot`              |
|  1.5% | 126.0ms |     2 |  63.0ms |  78.7ms | `ReadFill`                         |
|  1.3% | 108.5ms |     1 | 108.5ms | 108.5ms | `LoadKernel`                       |
|  1.2% | 101.2ms |     1 | 101.2ms | 101.2ms | `ServiceIsolateStartup`            |
|  0.4% |  31.9ms |     1 |  31.9ms |  31.9ms | `DFE::ReadScript`                  |
|  0.3% |  26.8ms |    71 |   0.4ms |  13.1ms | `FinishTopLevelClassLoading`       |
|  0.3% |  26.7ms |    10 |   2.7ms |  17.5ms | `HandleOOBMessage`                 |
|  0.1% |  11.9ms |     2 |   6.0ms |   9.9ms | `ReadAlloc`                        |
| <0.1% |   0.9ms |     2 |   0.5ms |   0.7ms | `PostLoad`                         |
| <0.1% |   0.5ms |     7 |   0.1ms |   0.5ms | `ProcessPendingClasses`            |
| <0.1% |   0.3ms |     1 |   0.3ms |   0.3ms | `Dart::Init`                       |
| <0.1% |   0.2ms |    14 |  13.8µs |  47.0µs | `CopyMutableObjectGraph`           |
| <0.1% |   5.0µs |     4 |   1.3µs |   2.0µs | `ValidateMessageObject`            |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `HandleMessage`

|     % |    Time | Count |   Mean |     Max | Attribute     | Value                          |
| ----: | ------: | ----: | -----: | ------: | ------------- | ------------------------------ |
| 98.3% |  24.93s |     4 |  6.23s |   7.65s | `isolateName` | `_RemoteRunner._remoteExecute` |
|  1.0% | 242.6ms |    13 | 18.7ms | 170.8ms | `isolateName` | `main`                         |
|  0.8% | 198.4ms |    13 | 15.3ms |  96.0ms | `isolateName` | `vm-service`                   |

##### `CompileFunctionOptimizedBackground`

|    % |    Time | Count |    Mean |     Max | Attribute  | Value                                                                 |
| ---: | ------: | ----: | ------: | ------: | ---------- | --------------------------------------------------------------------- |
| 5.3% | 352.0ms |     2 | 176.0ms | 178.1ms | `function` | `_EvaluateVisitor._evaluateArguments`                                 |
| 5.3% | 350.7ms |     4 |  87.7ms | 200.3ms | `function` | `_EvaluateVisitor.visitBinaryOperationExpression_<anonymous closure>` |
| 5.2% | 346.3ms |     2 | 173.2ms | 292.8ms | `function` | `StylesheetParser._expression`                                        |
| 5.2% | 344.6ms |     3 | 114.9ms | 255.8ms | `function` | `Parser._identifierBody`                                              |
| 2.4% | 156.7ms |     1 | 156.7ms | 156.7ms | `function` | `ScssParser.statements`                                               |

##### `CompileFunction`

|     % |    Time | Count |    Mean |     Max | Attribute  | Value                                           |
| ----: | ------: | ----: | ------: | ------: | ---------- | ----------------------------------------------- |
| 17.2% | 751.2ms |     4 | 187.8ms | 264.8ms | `function` | `StylesheetParser._expression`                  |
|  4.5% | 196.1ms |     4 |  49.0ms |  87.8ms | `function` | `_EvaluateVisitor._execute_<anonymous closure>` |
|  3.7% | 161.8ms |     2 |  80.9ms | 147.3ms | `function` | `::.init_colorsByName`                          |
|  3.3% | 144.9ms |     9 |  16.1ms |  96.7ms | `function` | `::.init_global`                                |
|  2.4% | 103.4ms |     2 |  51.7ms |  53.7ms | `function` | `SassColor.channel`                             |

##### `CollectNewGeneration`

|      % |    Time | Count |   Mean |    Max | Attribute | Value       |
| -----: | ------: | ----: | -----: | -----: | --------- | ----------- |
| 100.0% | 460.7ms |    21 | 21.9ms | 85.9ms | `cause`   | `new space` |

##### `FinalizeClass`

|     % |   Time | Count |   Mean |    Max | Attribute | Value                                                                                                             |
| ----: | -----: | ----: | -----: | -----: | --------- | ----------------------------------------------------------------------------------------------------------------- |
| 17.6% | 43.9ms |     1 | 43.9ms | 43.9ms | `class`   | `Library:'dart:io' Class: _RandomAccessFileOps`                                                                   |
|  7.4% | 18.4ms |     1 | 18.4ms | 18.4ms | `class`   | `Library:'dart:async' Class: _SyncBroadcastStreamController`                                                      |
|  7.4% | 18.4ms |     1 | 18.4ms | 18.4ms | `class`   | `Library:'dart:async' Class: _BroadcastStreamController`                                                          |
|  6.0% | 14.9ms |     1 | 14.9ms | 14.9ms | `class`   | `Library:'package:sass/src/parse/keyframe_selector.dart' Class: KeyframeSelectorParser`                           |
|  5.8% | 14.5ms |     1 | 14.5ms | 14.5ms | `class`   | `Library:'package:dart_runtime_service_vm/src/dart_runtime_service_vm_rpcs.dart' Class: DartRuntimeServiceVmRpcs` |

##### `InitializeIsolate`

|     % |   Time | Count |   Mean |    Max | Attribute     | Value                          |
| ----: | -----: | ----: | -----: | -----: | ------------- | ------------------------------ |
| 52.9% | 96.3ms |     1 | 96.3ms | 96.3ms | `isolateName` | `vm-service`                   |
| 44.3% | 80.6ms |     1 | 80.6ms | 80.6ms | `isolateName` | `main`                         |
|  2.8% |  5.0ms |     4 |  1.3ms |  3.3ms | `isolateName` | `_RemoteRunner._remoteExecute` |

##### `CollectOldGeneration`

|      % |    Time | Count |   Mean |    Max | Attribute | Value      |
| -----: | ------: | ----: | -----: | -----: | --------- | ---------- |
| 100.0% | 100.9ms |     5 | 20.2ms | 72.6ms | `cause`   | `finalize` |

##### `CompileFunctionOptimizedOSR`

|     % |   Time | Count |   Mean |    Max | Attribute  | Value                      |
| ----: | -----: | ----: | -----: | -----: | ---------- | -------------------------- |
| 51.9% | 15.5ms |     1 | 15.5ms | 15.5ms | `function` | `ListBase.any`             |
| 48.1% | 14.4ms |     1 | 14.4ms | 14.4ms | `function` | `_Utf8Encoder._fillBuffer` |

##### `HandleOOBMessage`

|      % |   Time | Count |  Mean |    Max | Attribute     | Value  |
| -----: | -----: | ----: | ----: | -----: | ------------- | ------ |
| 100.0% | 26.7ms |    10 | 2.7ms | 17.5ms | `isolateName` | `main` |

##### `Deoptimize`

|     % |  Time | Count |   Mean |    Max | Attribute  | Value                                           |
| ----: | ----: | ----: | -----: | -----: | ---------- | ----------------------------------------------- |
| 60.6% | 9.9ms |    24 |  0.4ms |  3.3ms | `reason`   | `CheckClass`                                    |
| 20.7% | 3.4ms |     5 |  0.7ms |  3.3ms | `reason`   | `AtCall`                                        |
| 10.9% | 1.8ms |     2 |  0.9ms |  1.0ms | `reason`   | `CheckArrayBound`                               |
|  6.6% | 1.1ms |     6 |  0.2ms |  1.0ms | `reason`   | `PolymorphicInstanceCallTestFail`               |
|  0.5% | 0.1ms |     4 | 19.5µs | 31.0µs | `reason`   | `TestCids`                                      |
| 20.6% | 3.4ms |     3 |  1.1ms |  3.3ms | `function` | `StylesheetParser._expression`                  |
| 20.4% | 3.3ms |     1 |  3.3ms |  3.3ms | `function` | `_GrowableList.join`                            |
| 17.4% | 2.8ms |     1 |  2.8ms |  2.8ms | `function` | `_EvaluateVisitor.visitParenthesizedExpression` |
| 15.8% | 2.6ms |     1 |  2.6ms |  2.6ms | `function` | `_EvaluateVisitor._performInterpolationHelper`  |
|  6.2% | 1.0ms |     2 |  0.5ms |  1.0ms | `function` | `_StringBase._interpolate`                      |

##### `AllocateFinalizeClass`

|     % |   Time | Count |   Mean |    Max | Attribute | Value                                                                                    |
| ----: | -----: | ----: | -----: | -----: | --------- | ---------------------------------------------------------------------------------------- |
| 52.2% |  1.9ms |     1 |  1.9ms |  1.9ms | `class`   | `Library:'package:sass/src/value/number/complex.dart' Class: ComplexSassNumber`          |
|  2.6% |  0.1ms |     1 |  0.1ms |  0.1ms | `class`   | `Library:'package:string_scanner/src/line_scanner.dart' Class: LineScanner`              |
|  1.6% |  0.1ms |     2 | 29.5µs |  0.1ms | `class`   | `Library:'dart:async' Class: _AsyncCallbackEntry`                                        |
|  1.5% |  0.1ms |     1 |  0.1ms |  0.1ms | `class`   | `Library:'package:sass/src/parse/keyframe_selector.dart' Class: KeyframeSelectorParser`  |
|  1.3% | 47.0µs |     1 | 47.0µs | 47.0µs | `class`   | `Library:'package:sass/src/ast/sass/expression/selector.dart' Class: SelectorExpression` |

#### Attribute amounts

Attribute amounts with the largest contribution to each span's total time.

##### `CollectNewGeneration`

|      % |    Time | Count | Attribute   |   Total |     Mean |      Max |
| -----: | ------: | ----: | ----------- | ------: | -------: | -------: |
| 100.0% | 460.7ms |    21 | `reclaimed` | 514 MiB | 24.5 MiB | 31.1 MiB |

##### `CollectOldGeneration`

|      % |    Time | Count | Attribute   |    Total |     Mean |      Max |
| -----: | ------: | ----: | ----------- | -------: | -------: | -------: |
| 100.0% | 100.9ms |     5 | `reclaimed` | 67.8 MiB | 13.6 MiB | 30.6 MiB |

##### `Evacuate`

|      % |  Time | Count | Attribute   |    Total |    Mean |      Max |
| -----: | ----: | ----: | ----------- | -------: | ------: | -------: |
| 100.0% | 3.3ms |     5 | `evacuated` | 3.86 MiB | 790 KiB | 1.74 MiB |

##### `CopyMutableObjectGraph`

|      % |  Time | Count | Attribute   |    Total |     Mean |      Max |
| -----: | ----: | ----: | ----------- | -------: | -------: | -------: |
| 100.0% | 0.2ms |    14 | `allocated` | 33.3 KiB | 2.38 KiB | 8.31 KiB |

#### Threads

Threads with the largest contribution to each span's total time.

##### `HandleMessage`

|      % |   Time | Count |    Mean |   Max | Thread       |
| -----: | -----: | ----: | ------: | ----: | ------------ |
| 100.0% | 25.38s |    30 | 845.9ms | 7.65s | `DartWorker` |

##### `CompileFunctionOptimizedBackground`

|      % |  Time | Count |  Mean |     Max | Thread       |
| -----: | ----: | ----: | ----: | ------: | ------------ |
| 100.0% | 6.62s |   927 | 7.1ms | 292.8ms | `DartWorker` |

##### `CompileFunction`

|     % |   Time | Count |  Mean |     Max | Thread            |
| ----: | -----: | ----: | ----: | ------: | ----------------- |
| 98.6% |  4.32s | 4,317 | 1.0ms | 264.8ms | `DartWorker`      |
|  1.4% | 59.1ms |   244 | 0.2ms |  11.6ms | `Dart_Initialize` |

##### `Scavenge`

|      % |  Time | Count |   Mean |    Max | Thread       |
| -----: | ----: | ----: | -----: | -----: | ------------ |
| 100.0% | 1.10s |    58 | 18.9ms | 69.3ms | `DartWorker` |

##### `CollectNewGeneration`

|      % |    Time | Count |   Mean |    Max | Thread       |
| -----: | ------: | ----: | -----: | -----: | ------------ |
| 100.0% | 460.7ms |    21 | 21.9ms | 85.9ms | `DartWorker` |

##### `CreateIsolateGroupAndSetupHelper`

|      % |    Time | Count |    Mean |     Max | Thread            |
| -----: | ------: | ----: | ------: | ------: | ----------------- |
| 100.0% | 285.3ms |     1 | 285.3ms | 285.3ms | `Dart_Initialize` |

##### `FinalizeClass`

|     % |    Time | Count |  Mean |    Max | Thread            |
| ----: | ------: | ----: | ----: | -----: | ----------------- |
| 85.3% | 213.2ms |   665 | 0.3ms | 43.9ms | `DartWorker`      |
| 14.7% |  36.7ms |    50 | 0.7ms | 13.2ms | `Dart_Initialize` |

##### `FinishClassLoading`

|     % |    Time | Count |  Mean |    Max | Thread            |
| ----: | ------: | ----: | ----: | -----: | ----------------- |
| 88.6% | 166.3ms |   600 | 0.3ms | 43.9ms | `DartWorker`      |
| 11.4% |  21.3ms |    44 | 0.5ms | 11.3ms | `Dart_Initialize` |

##### `InitializeIsolate`

|     % |    Time | Count |   Mean |    Max | Thread            |
| ----: | ------: | ----: | -----: | -----: | ----------------- |
| 55.7% | 101.3ms |     5 | 20.3ms | 96.3ms | `DartWorker`      |
| 44.3% |  80.6ms |     1 | 80.6ms | 80.6ms | `Dart_Initialize` |

##### `ConcurrentMark`

|      % |    Time | Count |  Mean |    Max | Thread       |
| -----: | ------: | ----: | ----: | -----: | ------------ |
| 100.0% | 145.5ms |    15 | 9.7ms | 19.1ms | `DartWorker` |

##### `ReadProgramSnapshot`

|     % |   Time | Count |   Mean |    Max | Thread            |
| ----: | -----: | ----: | -----: | -----: | ----------------- |
| 64.3% | 92.1ms |     1 | 92.1ms | 92.1ms | `DartWorker`      |
| 35.7% | 51.2ms |     1 | 51.2ms | 51.2ms | `Dart_Initialize` |

##### `ReadFill`

|     % |   Time | Count |   Mean |    Max | Thread            |
| ----: | -----: | ----: | -----: | -----: | ----------------- |
| 62.4% | 78.7ms |     1 | 78.7ms | 78.7ms | `DartWorker`      |
| 37.6% | 47.3ms |     1 | 47.3ms | 47.3ms | `Dart_Initialize` |

##### `LoadKernel`

|      % |    Time | Count |    Mean |     Max | Thread            |
| -----: | ------: | ----: | ------: | ------: | ----------------- |
| 100.0% | 108.5ms |     1 | 108.5ms | 108.5ms | `Dart_Initialize` |

##### `ParallelMark`

|      % |    Time | Count |   Mean |    Max | Thread       |
| -----: | ------: | ----: | -----: | -----: | ------------ |
| 100.0% | 106.9ms |     8 | 13.4ms | 45.2ms | `DartWorker` |

##### `ServiceIsolateStartup`

|      % |    Time | Count |    Mean |     Max | Thread       |
| -----: | ------: | ----: | ------: | ------: | ------------ |
| 100.0% | 101.2ms |     1 | 101.2ms | 101.2ms | `DartWorker` |

##### `CollectOldGeneration`

|      % |    Time | Count |   Mean |    Max | Thread       |
| -----: | ------: | ----: | -----: | -----: | ------------ |
| 100.0% | 100.9ms |     5 | 20.2ms | 72.6ms | `DartWorker` |

##### `Sweep`

|      % |   Time | Count |  Mean |    Max | Thread       |
| -----: | -----: | ----: | ----: | -----: | ------------ |
| 100.0% | 68.4ms |    18 | 3.8ms | 20.4ms | `DartWorker` |

##### `ConcurrentSweep`

|      % |   Time | Count |   Mean |    Max | Thread       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 65.2ms |     5 | 13.0ms | 20.5ms | `DartWorker` |

##### `IterateStoreBuffers`

|      % |   Time | Count |  Mean |   Max | Thread       |
| -----: | -----: | ----: | ----: | ----: | ------------ |
| 100.0% | 41.3ms |    58 | 0.7ms | 9.8ms | `DartWorker` |

##### `FinishIncrementalCompact`

|      % |   Time | Count |  Mean |    Max | Thread       |
| -----: | -----: | ----: | ----: | -----: | ------------ |
| 100.0% | 35.9ms |     5 | 7.2ms | 25.8ms | `DartWorker` |

##### `DFE::ReadScript`

|      % |   Time | Count |   Mean |    Max | Thread            |
| -----: | -----: | ----: | -----: | -----: | ----------------- |
| 100.0% | 31.9ms |     1 | 31.9ms | 31.9ms | `Dart_Initialize` |

##### `CompileFunctionOptimizedOSR`

|      % |   Time | Count |   Mean |    Max | Thread       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 29.9ms |     2 | 15.0ms | 15.5ms | `DartWorker` |

##### `IterateIsolateRoots`

|      % |   Time | Count |  Mean |    Max | Thread       |
| -----: | -----: | ----: | ----: | -----: | ------------ |
| 100.0% | 29.5ms |    21 | 1.4ms | 10.8ms | `DartWorker` |

##### `FinishTopLevelClassLoading`

|     % |   Time | Count |  Mean |    Max | Thread            |
| ----: | -----: | ----: | ----: | -----: | ----------------- |
| 51.4% | 13.8ms |     6 | 2.3ms | 13.1ms | `Dart_Initialize` |
| 48.6% | 13.0ms |    65 | 0.2ms |  8.4ms | `DartWorker`      |

##### `HandleOOBMessage`

|      % |   Time | Count |  Mean |    Max | Thread       |
| -----: | -----: | ----: | ----: | -----: | ------------ |
| 100.0% | 26.7ms |    10 | 2.7ms | 17.5ms | `DartWorker` |

##### `Deoptimize`

|      % |   Time | Count |  Mean |   Max | Thread       |
| -----: | -----: | ----: | ----: | ----: | ------------ |
| 100.0% | 16.3ms |    43 | 0.4ms | 3.3ms | `DartWorker` |

##### `PruneFreeLists`

|      % |   Time | Count |  Mean |   Max | Thread       |
| -----: | -----: | ----: | ----: | ----: | ------------ |
| 100.0% | 13.4ms |     7 | 1.9ms | 6.8ms | `DartWorker` |

##### `ReadAlloc`

|     % |  Time | Count |  Mean |   Max | Thread            |
| ----: | ----: | ----: | ----: | ----: | ----------------- |
| 82.6% | 9.9ms |     1 | 9.9ms | 9.9ms | `DartWorker`      |
| 17.4% | 2.1ms |     1 | 2.1ms | 2.1ms | `Dart_Initialize` |

##### `ForwardNewSpace`

|      % |   Time | Count |  Mean |   Max | Thread       |
| -----: | -----: | ----: | ----: | ----: | ------------ |
| 100.0% | 11.8ms |     5 | 2.4ms | 5.3ms | `DartWorker` |

##### `StartIncrementalCompact`

|      % |   Time | Count |  Mean |   Max | Thread       |
| -----: | -----: | ----: | ----: | ----: | ------------ |
| 100.0% | 11.6ms |     5 | 2.3ms | 7.5ms | `DartWorker` |

##### `Epilogue`

|      % |   Time | Count |  Mean |   Max | Thread       |
| -----: | -----: | ----: | ----: | ----: | ------------ |
| 100.0% | 10.9ms |    21 | 0.5ms | 7.4ms | `DartWorker` |

##### `SweepExecutable`

|      % |  Time | Count |  Mean |   Max | Thread       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 6.0ms |    12 | 0.5ms | 4.3ms | `DartWorker` |

##### `ForwardStoreBuffer`

|      % |  Time | Count |  Mean |   Max | Thread       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 5.4ms |     5 | 1.1ms | 2.2ms | `DartWorker` |

##### `ProcessIsolateGroupRoots`

|      % |  Time | Count |  Mean |   Max | Thread       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 4.0ms |    10 | 0.4ms | 1.6ms | `DartWorker` |

##### `AllocateFinalizeClass`

|     % |   Time | Count |  Mean |   Max | Thread            |
| ----: | -----: | ----: | ----: | ----: | ----------------- |
| 98.8% |  3.6ms |   409 | 8.7µs | 1.9ms | `DartWorker`      |
|  1.2% | 43.0µs |    16 | 2.7µs | 6.0µs | `Dart_Initialize` |

##### `Evacuate`

|      % |  Time | Count |  Mean |   Max | Thread       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 3.3ms |     5 | 0.7ms | 1.3ms | `DartWorker` |

##### `WeakTables`

|      % |  Time | Count |  Mean |   Max | Thread       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 3.2ms |     3 | 1.1ms | 1.5ms | `DartWorker` |

##### `ProcessDeferredMarking`

|      % |  Time | Count |  Mean |   Max | Thread       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 2.5ms |    16 | 0.2ms | 0.8ms | `DartWorker` |

##### `SweepLarge`

|      % |  Time | Count |  Mean |   Max | Thread       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 2.5ms |     5 | 0.5ms | 1.1ms | `DartWorker` |

##### `ProcessWeakTables`

|      % |  Time | Count |  Mean |   Max | Thread       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 1.3ms |     5 | 0.3ms | 0.5ms | `DartWorker` |

##### `PostLoad`

|     % |  Time | Count |  Mean |   Max | Thread            |
| ----: | ----: | ----: | ----: | ----: | ----------------- |
| 71.9% | 0.7ms |     1 | 0.7ms | 0.7ms | `DartWorker`      |
| 28.1% | 0.3ms |     1 | 0.3ms | 0.3ms | `Dart_Initialize` |

##### `ProcessPendingClasses`

|     % |  Time | Count |  Mean |   Max | Thread            |
| ----: | ----: | ----: | ----: | ----: | ----------------- |
| 99.8% | 0.5ms |     2 | 0.2ms | 0.5ms | `Dart_Initialize` |
|  0.2% | 1.0µs |     5 | 0.2µs | 1.0µs | `DartWorker`      |

##### `Dart::Init`

|      % |  Time | Count |  Mean |   Max | Thread            |
| -----: | ----: | ----: | ----: | ----: | ----------------- |
| 100.0% | 0.3ms |     1 | 0.3ms | 0.3ms | `Dart_Initialize` |

##### `CopyMutableObjectGraph`

|     % |  Time | Count |   Mean |    Max | Thread            |
| ----: | ----: | ----: | -----: | -----: | ----------------- |
| 96.9% | 0.2ms |    13 | 14.4µs | 47.0µs | `DartWorker`      |
|  3.1% | 6.0µs |     1 |  6.0µs |  6.0µs | `Dart_Initialize` |

##### `ValidateMessageObject`

|      % |  Time | Count |  Mean |   Max | Thread       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 5.0µs |     4 | 1.3µs | 2.0µs | `DartWorker` |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `CompileFunction`

|     % |   Time | Count |  Mean |     Max | Parent                             |
| ----: | -----: | ----: | ----: | ------: | ---------------------------------- |
| 98.6% |  4.31s | 4,296 | 1.0ms | 264.8ms | `HandleMessage`                    |
|  1.1% | 47.9ms |   194 | 0.2ms |  11.6ms | `CreateIsolateGroupAndSetupHelper` |
|  0.1% |  2.9ms |    20 | 0.1ms |   0.8ms | `ServiceIsolateStartup`            |

##### `Scavenge`

|     % |    Time | Count |   Mean |    Max | Parent                               |
| ----: | ------: | ----: | -----: | -----: | ------------------------------------ |
| 36.1% | 396.6ms |    21 | 18.9ms | 69.3ms | `CollectNewGeneration`               |
| 34.5% | 379.1ms |    19 | 20.0ms | 46.4ms | `HandleMessage`                      |
| 23.7% | 260.1ms |    13 | 20.0ms | 58.0ms | `CompileFunctionOptimizedBackground` |
|  2.6% |  28.8ms |     2 | 14.4ms | 23.2ms | `CompileFunction`                    |

##### `CollectNewGeneration`

|     % |    Time | Count |   Mean |    Max | Parent                               |
| ----: | ------: | ----: | -----: | -----: | ------------------------------------ |
| 88.3% | 406.9ms |    18 | 22.6ms | 85.9ms | `HandleMessage`                      |
|  9.4% |  43.3ms |     2 | 21.6ms | 27.3ms | `CompileFunctionOptimizedBackground` |
|  2.3% |  10.5ms |     1 | 10.5ms | 10.5ms | `CompileFunction`                    |

##### `FinalizeClass`

|     % |    Time | Count |  Mean |    Max | Parent                             |
| ----: | ------: | ----: | ----: | -----: | ---------------------------------- |
| 94.2% | 235.4ms |   600 | 0.4ms | 43.9ms | `CompileFunction`                  |
| 19.7% |  49.3ms |   103 | 0.5ms | 18.4ms | `FinalizeClass`                    |
|  5.7% |  14.3ms |     9 | 1.6ms | 13.2ms | `CreateIsolateGroupAndSetupHelper` |
|  0.1% |   0.1ms |     2 | 0.1ms |  0.1ms | `HandleMessage`                    |

##### `FinishClassLoading`

|      % |    Time | Count |  Mean |    Max | Parent          |
| -----: | ------: | ----: | ----: | -----: | --------------- |
| 100.0% | 187.6ms |   644 | 0.3ms | 43.9ms | `FinalizeClass` |

##### `InitializeIsolate`

|     % |   Time | Count |   Mean |    Max | Parent                             |
| ----: | -----: | ----: | -----: | -----: | ---------------------------------- |
| 52.9% | 96.3ms |     1 | 96.3ms | 96.3ms | `ServiceIsolateStartup`            |
| 44.3% | 80.6ms |     1 | 80.6ms | 80.6ms | `CreateIsolateGroupAndSetupHelper` |

##### `ConcurrentMark`

|    % |  Time | Count |  Mean |   Max | Parent                   |
| ---: | ----: | ----: | ----: | ----: | ------------------------ |
| 0.9% | 1.3ms |     5 | 0.3ms | 0.4ms | `StartConcurrentMarking` |

##### `ReadProgramSnapshot`

|      % |    Time | Count |   Mean |    Max | Parent              |
| -----: | ------: | ----: | -----: | -----: | ------------------- |
| 100.0% | 143.3ms |     2 | 71.7ms | 92.1ms | `InitializeIsolate` |

##### `ReadFill`

|      % |    Time | Count |   Mean |    Max | Parent                |
| -----: | ------: | ----: | -----: | -----: | --------------------- |
| 100.0% | 126.0ms |     2 | 63.0ms | 78.7ms | `ReadProgramSnapshot` |

##### `LoadKernel`

|      % |    Time | Count |    Mean |     Max | Parent                             |
| -----: | ------: | ----: | ------: | ------: | ---------------------------------- |
| 100.0% | 108.5ms |     1 | 108.5ms | 108.5ms | `CreateIsolateGroupAndSetupHelper` |

##### `ParallelMark`

|     % |   Time | Count |   Mean |    Max | Parent                               |
| ----: | -----: | ----: | -----: | -----: | ------------------------------------ |
| 53.0% | 56.7ms |     5 | 11.3ms | 45.2ms | `CollectOldGeneration`               |
|  5.3% |  5.7ms |     2 |  2.8ms |  3.7ms | `CompileFunctionOptimizedBackground` |

##### `CollectOldGeneration`

|     % |   Time | Count |   Mean |    Max | Parent             |
| ----: | -----: | ----: | -----: | -----: | ------------------ |
| 76.9% | 77.6ms |     2 | 38.8ms | 72.6ms | `HandleMessage`    |
| 23.1% | 23.3ms |     3 |  7.8ms | 14.4ms | `HandleOOBMessage` |

##### `Sweep`

|     % |   Time | Count |   Mean |    Max | Parent                               |
| ----: | -----: | ----: | -----: | -----: | ------------------------------------ |
| 91.8% | 62.7ms |     5 | 12.5ms | 20.4ms | `ConcurrentSweep`                    |
|  8.2% |  5.6ms |    12 |  0.5ms |  4.5ms | `HandleMessage`                      |
| <0.1% | 33.0µs |     1 | 33.0µs | 33.0µs | `CompileFunctionOptimizedBackground` |

##### `IterateStoreBuffers`

|      % |   Time | Count |  Mean |   Max | Parent                   |
| -----: | -----: | ----: | ----: | ----: | ------------------------ |
| 100.0% | 41.3ms |    40 | 1.0ms | 9.8ms | `Scavenge`               |
|   0.0% |    0ms |    17 |   0ms |   0ms | `IterateRememberedCards` |
|   0.0% |    0ms |     1 |   0ms |   0ms | `IterateIsolateRoots`    |

##### `FinishIncrementalCompact`

|      % |   Time | Count |  Mean |    Max | Parent                 |
| -----: | -----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 35.9ms |     5 | 7.2ms | 25.8ms | `CollectOldGeneration` |

##### `DFE::ReadScript`

|      % |   Time | Count |   Mean |    Max | Parent                             |
| -----: | -----: | ----: | -----: | -----: | ---------------------------------- |
| 100.0% | 31.9ms |     1 | 31.9ms | 31.9ms | `CreateIsolateGroupAndSetupHelper` |

##### `CompileFunctionOptimizedOSR`

|      % |   Time | Count |   Mean |    Max | Parent          |
| -----: | -----: | ----: | -----: | -----: | --------------- |
| 100.0% | 29.9ms |     2 | 15.0ms | 15.5ms | `HandleMessage` |

##### `IterateIsolateRoots`

|      % |   Time | Count |  Mean |    Max | Parent     |
| -----: | -----: | ----: | ----: | -----: | ---------- |
| 100.0% | 29.5ms |    21 | 1.4ms | 10.8ms | `Scavenge` |

##### `FinishTopLevelClassLoading`

|      % |   Time | Count |  Mean |    Max | Parent          |
| -----: | -----: | ----: | ----: | -----: | --------------- |
| 100.0% | 26.8ms |    71 | 0.4ms | 13.1ms | `FinalizeClass` |

##### `Deoptimize`

|      % |   Time | Count |  Mean |   Max | Parent          |
| -----: | -----: | ----: | ----: | ----: | --------------- |
| 100.0% | 16.3ms |    43 | 0.4ms | 3.3ms | `HandleMessage` |

##### `PruneFreeLists`

|     % |  Time | Count |  Mean |   Max | Parent                               |
| ----: | ----: | ----: | ----: | ----: | ------------------------------------ |
| 69.3% | 9.3ms |     3 | 3.1ms | 6.8ms | `StartIncrementalCompact`            |
| 24.8% | 3.3ms |     2 | 1.7ms | 3.2ms | `CompileFunctionOptimizedBackground` |
|  5.8% | 0.8ms |     2 | 0.4ms | 0.6ms | `HandleMessage`                      |

##### `ReadAlloc`

|      % |   Time | Count |  Mean |   Max | Parent                |
| -----: | -----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 11.9ms |     2 | 6.0ms | 9.9ms | `ReadProgramSnapshot` |

##### `ForwardNewSpace`

|     % |  Time | Count |  Mean |   Max | Parent                     |
| ----: | ----: | ----: | ----: | ----: | -------------------------- |
| 54.4% | 6.4ms |     2 | 3.2ms | 3.4ms | `FinishIncrementalCompact` |
|  0.9% | 0.1ms |     1 | 0.1ms | 0.1ms | `HandleMessage`            |
|  0.0% |   0ms |     1 |   0ms |   0ms | `ForwardRememberedCards`   |

##### `StartIncrementalCompact`

|      % |   Time | Count |  Mean |   Max | Parent                   |
| -----: | -----: | ----: | ----: | ----: | ------------------------ |
| 100.0% | 11.6ms |     5 | 2.3ms | 7.5ms | `StartConcurrentMarking` |

##### `Epilogue`

|      % |   Time | Count |  Mean |   Max | Parent                 |
| -----: | -----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 10.9ms |    21 | 0.5ms | 7.4ms | `CollectNewGeneration` |

##### `SweepExecutable`

|      % |  Time | Count |  Mean |   Max | Parent                               |
| -----: | ----: | ----: | ----: | ----: | ------------------------------------ |
| 100.0% | 6.0ms |     5 | 1.2ms | 4.3ms | `CollectOldGeneration`               |
|  <0.1% | 1.0µs |     1 | 1.0µs | 1.0µs | `CompileFunctionOptimizedBackground` |
|  <0.1% | 1.0µs |     3 | 0.3µs | 1.0µs | `HandleMessage`                      |
|   0.0% |   0ms |     2 |   0ms |   0ms | `SweepNew`                           |

##### `ForwardStoreBuffer`

|     % |  Time | Count |  Mean |   Max | Parent                     |
| ----: | ----: | ----: | ----: | ----: | -------------------------- |
| 60.3% | 3.3ms |     2 | 1.6ms | 2.2ms | `FinishIncrementalCompact` |
|  4.0% | 0.2ms |     1 | 0.2ms | 0.2ms | `HandleMessage`            |
|  0.0% |   0ms |     1 |   0ms |   0ms | `ForwardRememberedCards`   |

##### `ProcessIsolateGroupRoots`

|     % |  Time | Count |  Mean |   Max | Parent           |
| ----: | ----: | ----: | ----: | ----: | ---------------- |
| 71.6% | 2.9ms |     5 | 0.6ms | 1.6ms | `ConcurrentMark` |
| 28.4% | 1.1ms |     5 | 0.2ms | 0.5ms | `ParallelMark`   |

##### `AllocateFinalizeClass`

|     % |   Time | Count |  Mean |   Max | Parent                               |
| ----: | -----: | ----: | ----: | ----: | ------------------------------------ |
| 99.4% |  3.6ms |   417 | 8.6µs | 1.9ms | `CompileFunction`                    |
|  0.4% | 13.0µs |     2 | 6.5µs | 9.0µs | `CompileFunctionOptimizedBackground` |
|  0.2% |  6.0µs |     3 | 2.0µs | 3.0µs | `HandleMessage`                      |
|  0.1% |  4.0µs |     2 | 2.0µs | 3.0µs | `CreateIsolateGroupAndSetupHelper`   |
|  0.0% |    0ms |     1 |   0ms |   0ms | `FinalizeClass`                      |

##### `Evacuate`

|     % |  Time | Count |  Mean |   Max | Parent                     |
| ----: | ----: | ----: | ----: | ----: | -------------------------- |
| 56.0% | 1.8ms |     3 | 0.6ms | 1.3ms | `FinishIncrementalCompact` |
|  6.5% | 0.2ms |     1 | 0.2ms | 0.2ms | `HandleMessage`            |

##### `WeakTables`

|     % |  Time | Count |  Mean |   Max | Parent                     |
| ----: | ----: | ----: | ----: | ----: | -------------------------- |
| 79.0% | 2.5ms |     2 | 1.2ms | 1.5ms | `FinishIncrementalCompact` |
| 21.0% | 0.7ms |     1 | 0.7ms | 0.7ms | `HandleMessage`            |

##### `ProcessDeferredMarking`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 2.5ms |    16 | 0.2ms | 0.8ms | `ParallelMark` |

##### `SweepLarge`

|      % |  Time | Count |  Mean |   Max | Parent            |
| -----: | ----: | ----: | ----: | ----: | ----------------- |
| 100.0% | 2.5ms |     5 | 0.5ms | 1.1ms | `ConcurrentSweep` |

##### `ProcessWeakTables`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 1.3ms |     5 | 0.3ms | 0.5ms | `ParallelMark` |

##### `PostLoad`

|      % |  Time | Count |  Mean |   Max | Parent                |
| -----: | ----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 0.9ms |     2 | 0.5ms | 0.7ms | `ReadProgramSnapshot` |

##### `ProcessPendingClasses`

|     % |  Time | Count |  Mean |   Max | Parent                             |
| ----: | ----: | ----: | ----: | ----: | ---------------------------------- |
| 99.6% | 0.5ms |     1 | 0.5ms | 0.5ms | `LoadKernel`                       |
|  0.2% | 1.0µs |     1 | 1.0µs | 1.0µs | `CreateIsolateGroupAndSetupHelper` |
|  0.0% |   0ms |     1 |   0ms |   0ms | `ServiceIsolateStartup`            |

##### `CopyMutableObjectGraph`

|     % |  Time | Count |   Mean |    Max | Parent                  |
| ----: | ----: | ----: | -----: | -----: | ----------------------- |
| 71.5% | 0.1ms |     8 | 17.3µs | 47.0µs | `HandleMessage`         |
|  1.6% | 3.0µs |     1 |  3.0µs |  3.0µs | `ServiceIsolateStartup` |

##### `ValidateMessageObject`

|      % |  Time | Count |  Mean |   Max | Parent          |
| -----: | ----: | ----: | ----: | ----: | --------------- |
| 100.0% | 5.0µs |     4 | 1.3µs | 2.0µs | `HandleMessage` |

#### Children

Child spans with the largest contribution to each span's total time.

##### `HandleMessage`

|     % |    Time | Count |   Mean |     Max | Child                         |
| ----: | ------: | ----: | -----: | ------: | ----------------------------- |
| 17.0% |   4.31s | 4,296 |  1.0ms | 264.8ms | `CompileFunction`             |
|  1.6% | 406.9ms |    18 | 22.6ms |  85.9ms | `CollectNewGeneration`        |
|  1.5% | 379.1ms |    19 | 20.0ms |  46.4ms | `Scavenge`                    |
|  0.3% |  77.6ms |     2 | 38.8ms |  72.6ms | `CollectOldGeneration`        |
|  0.1% |  29.9ms |     2 | 15.0ms |  15.5ms | `CompileFunctionOptimizedOSR` |

##### `CompileFunctionOptimizedBackground`

|    % |    Time | Count |   Mean |    Max | Child                    |
| ---: | ------: | ----: | -----: | -----: | ------------------------ |
| 3.9% | 260.1ms |    13 | 20.0ms | 58.0ms | `Scavenge`               |
| 0.7% |  43.3ms |     2 | 21.6ms | 27.3ms | `CollectNewGeneration`   |
| 0.1% |   7.4ms |     1 |  7.4ms |  7.4ms | `StartConcurrentMarking` |
| 0.1% |   5.7ms |     2 |  2.8ms |  3.7ms | `ParallelMark`           |
| 0.1% |   3.3ms |     2 |  1.7ms |  3.2ms | `PruneFreeLists`         |

##### `CompileFunction`

|    % |    Time | Count |   Mean |    Max | Child                   |
| ---: | ------: | ----: | -----: | -----: | ----------------------- |
| 5.4% | 235.4ms |   600 |  0.4ms | 43.9ms | `FinalizeClass`         |
| 0.7% |  28.8ms |     2 | 14.4ms | 23.2ms | `Scavenge`              |
| 0.2% |  10.5ms |     1 | 10.5ms | 10.5ms | `CollectNewGeneration`  |
| 0.1% |   3.6ms |   417 |  8.6µs |  1.9ms | `AllocateFinalizeClass` |

##### `Scavenge`

|     % |   Time | Count |   Mean |    Max | Child                    |
| ----: | -----: | ----: | -----: | -----: | ------------------------ |
|  3.8% | 41.3ms |    40 |  1.0ms |  9.8ms | `IterateStoreBuffers`    |
|  2.7% | 29.5ms |    21 |  1.4ms | 10.8ms | `IterateIsolateRoots`    |
| <0.1% |  0.5ms |    58 |  9.1µs |  0.1ms | `IterateRememberedCards` |
| <0.1% |  0.3ms |    21 | 15.2µs |  0.1ms | `MournWeakTables`        |
| <0.1% |  0.1ms |    21 |  3.8µs | 24.0µs | `MournWeakHandles`       |

##### `CollectNewGeneration`

|     % |    Time | Count |   Mean |    Max | Child      |
| ----: | ------: | ----: | -----: | -----: | ---------- |
| 86.1% | 396.6ms |    21 | 18.9ms | 69.3ms | `Scavenge` |
|  2.4% |  10.9ms |    21 |  0.5ms |  7.4ms | `Epilogue` |
| <0.1% |   0.1ms |    21 |  7.0µs |  0.1ms | `Prologue` |

##### `CreateIsolateGroupAndSetupHelper`

|     % |    Time | Count |    Mean |     Max | Child               |
| ----: | ------: | ----: | ------: | ------: | ------------------- |
| 38.0% | 108.5ms |     1 | 108.5ms | 108.5ms | `LoadKernel`        |
| 28.2% |  80.6ms |     1 |  80.6ms |  80.6ms | `InitializeIsolate` |
| 16.8% |  47.9ms |   194 |   0.2ms |  11.6ms | `CompileFunction`   |
| 11.2% |  31.9ms |     1 |  31.9ms |  31.9ms | `DFE::ReadScript`   |
|  5.0% |  14.3ms |     9 |   1.6ms |  13.2ms | `FinalizeClass`     |

##### `FinalizeClass`

|     % |    Time | Count |  Mean |    Max | Child                        |
| ----: | ------: | ----: | ----: | -----: | ---------------------------- |
| 75.1% | 187.6ms |   644 | 0.3ms | 43.9ms | `FinishClassLoading`         |
| 19.7% |  49.3ms |   103 | 0.5ms | 18.4ms | `FinalizeClass`              |
| 10.7% |  26.8ms |    71 | 0.4ms | 13.1ms | `FinishTopLevelClassLoading` |
|  0.0% |     0ms |     1 |   0ms |    0ms | `AllocateFinalizeClass`      |

##### `InitializeIsolate`

|     % |    Time | Count |   Mean |    Max | Child                 |
| ----: | ------: | ----: | -----: | -----: | --------------------- |
| 78.8% | 143.3ms |     2 | 71.7ms | 92.1ms | `ReadProgramSnapshot` |
|  0.0% |     0ms |     1 |    0ms |    0ms | `Object::Init`        |

##### `ConcurrentMark`

|    % |  Time | Count |  Mean |   Max | Child                      |
| ---: | ----: | ----: | ----: | ----: | -------------------------- |
| 2.0% | 2.9ms |     5 | 0.6ms | 1.6ms | `ProcessIsolateGroupRoots` |

##### `ReadProgramSnapshot`

|     % |    Time | Count |   Mean |    Max | Child               |
| ----: | ------: | ----: | -----: | -----: | ------------------- |
| 87.9% | 126.0ms |     2 | 63.0ms | 78.7ms | `ReadFill`          |
|  8.3% |  11.9ms |     2 |  6.0ms |  9.9ms | `ReadAlloc`         |
|  0.7% |   0.9ms |     2 |  0.5ms |  0.7ms | `PostLoad`          |
| <0.1% |  32.0µs |     2 | 16.0µs | 30.0µs | `UpdateGrowthLimit` |
|  0.0% |     0ms |     1 |    0ms |    0ms | `Object::Init`      |

##### `LoadKernel`

|    % |  Time | Count |  Mean |   Max | Child                   |
| ---: | ----: | ----: | ----: | ----: | ----------------------- |
| 0.4% | 0.5ms |     1 | 0.5ms | 0.5ms | `ProcessPendingClasses` |

##### `ParallelMark`

|     % |   Time | Count |  Mean |   Max | Child                      |
| ----: | -----: | ----: | ----: | ----: | -------------------------- |
|  2.3% |  2.5ms |    16 | 0.2ms | 0.8ms | `ProcessDeferredMarking`   |
|  1.2% |  1.3ms |     5 | 0.3ms | 0.5ms | `ProcessWeakTables`        |
|  1.1% |  1.1ms |     5 | 0.2ms | 0.5ms | `ProcessIsolateGroupRoots` |
|  1.0% |  1.0ms |     5 | 0.2ms | 0.6ms | `ProcessRememberedSet`     |
| <0.1% | 20.0µs |     5 | 4.0µs | 8.0µs | `ProcessWeakHandles`       |

##### `ServiceIsolateStartup`

|     % |   Time | Count |   Mean |    Max | Child                    |
| ----: | -----: | ----: | -----: | -----: | ------------------------ |
| 95.2% | 96.3ms |     1 | 96.3ms | 96.3ms | `InitializeIsolate`      |
|  2.9% |  2.9ms |    20 |  0.1ms |  0.8ms | `CompileFunction`        |
| <0.1% |  3.0µs |     1 |  3.0µs |  3.0µs | `CopyMutableObjectGraph` |
| <0.1% |  2.0µs |     1 |  2.0µs |  2.0µs | `UpdateGrowthLimit`      |
|  0.0% |    0ms |     1 |    0ms |    0ms | `ProcessPendingClasses`  |

##### `CollectOldGeneration`

|     % |   Time | Count |   Mean |    Max | Child                      |
| ----: | -----: | ----: | -----: | -----: | -------------------------- |
| 56.2% | 56.7ms |     5 | 11.3ms | 45.2ms | `ParallelMark`             |
| 35.6% | 35.9ms |     5 |  7.2ms | 25.8ms | `FinishIncrementalCompact` |
|  6.0% |  6.0ms |     5 |  1.2ms |  4.3ms | `SweepExecutable`          |
|  0.8% |  0.8ms |     2 |  0.4ms |  0.8ms | `SweepNew`                 |
|  0.8% |  0.8ms |     5 |  0.2ms |  0.7ms | `UpdateGrowthLimit`        |

##### `ConcurrentSweep`

|     % |   Time | Count |   Mean |    Max | Child        |
| ----: | -----: | ----: | -----: | -----: | ------------ |
| 96.2% | 62.7ms |     5 | 12.5ms | 20.4ms | `Sweep`      |
|  3.8% |  2.5ms |     5 |  0.5ms |  1.1ms | `SweepLarge` |

##### `FinishIncrementalCompact`

|     % |  Time | Count |  Mean |   Max | Child                |
| ----: | ----: | ----: | ----: | ----: | -------------------- |
| 17.8% | 6.4ms |     2 | 3.2ms | 3.4ms | `ForwardNewSpace`    |
|  9.1% | 3.3ms |     2 | 1.6ms | 2.2ms | `ForwardStoreBuffer` |
|  6.9% | 2.5ms |     2 | 1.2ms | 1.5ms | `WeakTables`         |
|  5.1% | 1.8ms |     3 | 0.6ms | 1.3ms | `Evacuate`           |
|  2.0% | 0.7ms |     2 | 0.4ms | 0.6ms | `Roots`              |

##### `IterateIsolateRoots`

|    % | Time | Count | Mean | Max | Child                 |
| ---: | ---: | ----: | ---: | --: | --------------------- |
| 0.0% |  0ms |     1 |  0ms | 0ms | `IterateStoreBuffers` |

##### `HandleOOBMessage`

|     % |   Time | Count |  Mean |    Max | Child                  |
| ----: | -----: | ----: | ----: | -----: | ---------------------- |
| 86.9% | 23.3ms |     3 | 7.8ms | 14.4ms | `CollectOldGeneration` |

##### `PruneFreeLists`

|    % | Time | Count | Mean | Max | Child                      |
| ---: | ---: | ----: | ---: | --: | -------------------------- |
| 0.0% |  0ms |     2 |  0ms | 0ms | `MarkEvacuationCandidates` |

##### `StartIncrementalCompact`

|     % |  Time | Count |  Mean |   Max | Child                        |
| ----: | ----: | ----: | ----: | ----: | ---------------------------- |
| 80.3% | 9.3ms |     3 | 3.1ms | 6.8ms | `PruneFreeLists`             |
|  8.1% | 0.9ms |     3 | 0.3ms | 0.7ms | `MarkEvacuationCandidates`   |
|  6.2% | 0.7ms |     5 | 0.1ms | 0.5ms | `SelectEvacuationCandidates` |

#### Longest instances

Instances of each span with the most time.

##### `HandleMessage`

|     % |    Time |   Start | Thread       | Attributes                                 |
| ----: | ------: | ------: | ------------ | ------------------------------------------ |
| 30.2% |   7.65s | 429.0ms | `DartWorker` | `isolateName=_RemoteRunner._remoteExecute` |
| 25.7% |   6.52s | 517.9ms | `DartWorker` | `isolateName=_RemoteRunner._remoteExecute` |
| 25.4% |   6.45s | 428.3ms | `DartWorker` | `isolateName=_RemoteRunner._remoteExecute` |
| 17.0% |   4.31s | 469.0ms | `DartWorker` | `isolateName=_RemoteRunner._remoteExecute` |
|  0.7% | 170.8ms | 302.3ms | `DartWorker` | `isolateName=main`                         |

##### `CompileFunctionOptimizedBackground`

|    % |    Time | Start | Thread       | Attributes                                                                     |
| ---: | ------: | ----: | ------------ | ------------------------------------------------------------------------------ |
| 4.4% | 292.8ms | 1.80s | `DartWorker` | `function=StylesheetParser._expression`                                        |
| 3.9% | 255.8ms | 2.48s | `DartWorker` | `function=Parser._identifierBody`                                              |
| 3.0% | 200.3ms | 3.47s | `DartWorker` | `function=_EvaluateVisitor.visitBinaryOperationExpression_<anonymous closure>` |
| 2.7% | 178.1ms | 4.23s | `DartWorker` | `function=_EvaluateVisitor._evaluateArguments`                                 |
| 2.6% | 173.9ms | 6.46s | `DartWorker` | `function=_EvaluateVisitor._evaluateArguments`                                 |

##### `CompileFunction`

|    % |    Time |   Start | Thread       | Attributes                              |
| ---: | ------: | ------: | ------------ | --------------------------------------- |
| 6.0% | 264.8ms | 660.8ms | `DartWorker` | `function=StylesheetParser._expression` |
| 6.0% | 261.6ms | 650.6ms | `DartWorker` | `function=StylesheetParser._expression` |
| 3.7% | 161.3ms | 647.1ms | `DartWorker` | `function=StylesheetParser._expression` |
| 3.4% | 147.3ms | 716.9ms | `DartWorker` | `function=::.init_colorsByName`         |
| 2.2% |  96.7ms |   1.11s | `DartWorker` | `function=::.init_global`               |

##### `Scavenge`

|    % |   Time | Start | Thread       |
| ---: | -----: | ----: | ------------ |
| 6.3% | 69.3ms | 6.50s | `DartWorker` |
| 5.3% | 58.0ms | 6.51s | `DartWorker` |
| 4.2% | 46.4ms | 6.52s | `DartWorker` |
| 4.1% | 44.5ms | 7.20s | `DartWorker` |
| 4.0% | 43.4ms | 7.20s | `DartWorker` |

##### `CollectNewGeneration`

|     % |   Time |   Start | Thread       | Attributes                            |
| ----: | -----: | ------: | ------------ | ------------------------------------- |
| 18.6% | 85.9ms |   6.49s | `DartWorker` | `cause=new space, reclaimed=27.3 MiB` |
|  9.7% | 44.7ms |   7.20s | `DartWorker` | `cause=new space, reclaimed=28.7 MiB` |
|  8.1% | 37.3ms | 431.6ms | `DartWorker` | `cause=new space, reclaimed=654 KiB`  |
|  7.8% | 36.0ms |   6.25s | `DartWorker` | `cause=new space, reclaimed=29.6 MiB` |
|  5.9% | 27.3ms |   4.16s | `DartWorker` | `cause=new space, reclaimed=26 MiB`   |

##### `CreateIsolateGroupAndSetupHelper`

|      % |    Time | Start | Thread            |
| -----: | ------: | ----: | ----------------- |
| 100.0% | 285.3ms | 0.4ms | `Dart_Initialize` |

##### `FinalizeClass`

|     % |   Time |   Start | Thread       | Attributes                                                                                                              |
| ----: | -----: | ------: | ------------ | ----------------------------------------------------------------------------------------------------------------------- |
| 17.6% | 43.9ms | 314.5ms | `DartWorker` | `class=Library:'dart:io' Class: _RandomAccessFileOps`                                                                   |
|  7.4% | 18.4ms | 181.4ms | `DartWorker` | `class=Library:'dart:async' Class: _SyncBroadcastStreamController`                                                      |
|  7.4% | 18.4ms | 181.4ms | `DartWorker` | `class=Library:'dart:async' Class: _BroadcastStreamController`                                                          |
|  6.0% | 14.9ms |   3.50s | `DartWorker` | `class=Library:'package:sass/src/parse/keyframe_selector.dart' Class: KeyframeSelectorParser`                           |
|  5.8% | 14.5ms | 145.5ms | `DartWorker` | `class=Library:'package:dart_runtime_service_vm/src/dart_runtime_service_vm_rpcs.dart' Class: DartRuntimeServiceVmRpcs` |

##### `FinishClassLoading`

|     % |   Time |   Start | Thread       |
| ----: | -----: | ------: | ------------ |
| 23.4% | 43.9ms | 314.5ms | `DartWorker` |
|  9.8% | 18.3ms | 181.4ms | `DartWorker` |
|  7.9% | 14.9ms |   3.50s | `DartWorker` |
|  7.7% | 14.5ms | 145.5ms | `DartWorker` |
|  7.3% | 13.7ms |   1.24s | `DartWorker` |

##### `InitializeIsolate`

|     % |   Time |   Start | Thread            | Attributes                                 |
| ----: | -----: | ------: | ----------------- | ------------------------------------------ |
| 52.9% | 96.3ms |  10.7ms | `DartWorker`      | `isolateName=vm-service`                   |
| 44.3% | 80.6ms |  32.5ms | `Dart_Initialize` | `isolateName=main`                         |
|  1.8% |  3.3ms | 425.1ms | `DartWorker`      | `isolateName=_RemoteRunner._remoteExecute` |
|  0.9% |  1.6ms | 416.6ms | `DartWorker`      | `isolateName=_RemoteRunner._remoteExecute` |
| <0.1% | 39.0µs | 427.2ms | `DartWorker`      | `isolateName=_RemoteRunner._remoteExecute` |

##### `ConcurrentMark`

|     % |   Time | Start | Thread       |
| ----: | -----: | ----: | ------------ |
| 13.1% | 19.1ms | 4.19s | `DartWorker` |
| 12.7% | 18.5ms | 4.19s | `DartWorker` |
| 12.6% | 18.4ms | 5.03s | `DartWorker` |
| 11.4% | 16.6ms | 7.99s | `DartWorker` |
| 10.6% | 15.4ms | 7.99s | `DartWorker` |

##### `ReadProgramSnapshot`

|     % |   Time |  Start | Thread            |
| ----: | -----: | -----: | ----------------- |
| 64.3% | 92.1ms | 10.9ms | `DartWorker`      |
| 35.7% | 51.2ms | 61.6ms | `Dart_Initialize` |

##### `ReadFill`

|     % |   Time |  Start | Thread            |
| ----: | -----: | -----: | ----------------- |
| 62.4% | 78.7ms | 23.2ms | `DartWorker`      |
| 37.6% | 47.3ms | 65.1ms | `Dart_Initialize` |

##### `LoadKernel`

|      % |    Time |   Start | Thread            |
| -----: | ------: | ------: | ----------------- |
| 100.0% | 108.5ms | 176.8ms | `Dart_Initialize` |

##### `ParallelMark`

|     % |   Time | Start | Thread       |
| ----: | -----: | ----: | ------------ |
| 42.3% | 45.2ms | 8.01s | `DartWorker` |
| 41.7% | 44.5ms | 8.01s | `DartWorker` |
|  4.6% |  5.0ms | 7.54s | `DartWorker` |
|  3.4% |  3.7ms | 7.54s | `DartWorker` |
|  2.2% |  2.3ms | 6.60s | `DartWorker` |

##### `ServiceIsolateStartup`

|      % |    Time |  Start | Thread       |
| -----: | ------: | -----: | ------------ |
| 100.0% | 101.2ms | 10.4ms | `DartWorker` |

##### `CollectOldGeneration`

|     % |   Time | Start | Thread       | Attributes                           |
| ----: | -----: | ----: | ------------ | ------------------------------------ |
| 72.0% | 72.6ms | 8.01s | `DartWorker` | `cause=finalize, reclaimed=30.6 MiB` |
| 14.3% | 14.4ms | 6.60s | `DartWorker` | `cause=finalize, reclaimed=7.51 MiB` |
|  6.2% |  6.3ms | 7.54s | `DartWorker` | `cause=finalize, reclaimed=15.9 MiB` |
|  4.9% |  5.0ms | 5.05s | `DartWorker` | `cause=finalize, reclaimed=4.49 MiB` |
|  2.5% |  2.6ms | 4.21s | `DartWorker` | `cause=finalize, reclaimed=9.22 MiB` |

##### `Sweep`

|     % |   Time | Start | Thread       |
| ----: | -----: | ----: | ------------ |
| 29.9% | 20.4ms | 8.09s | `DartWorker` |
| 25.5% | 17.5ms | 5.05s | `DartWorker` |
| 21.2% | 14.5ms | 6.62s | `DartWorker` |
| 11.0% |  7.5ms | 7.54s | `DartWorker` |
|  6.6% |  4.5ms | 6.62s | `DartWorker` |

##### `ConcurrentSweep`

|     % |   Time | Start | Thread       |
| ----: | -----: | ----: | ------------ |
| 31.5% | 20.5ms | 8.09s | `DartWorker` |
| 28.0% | 18.3ms | 5.05s | `DartWorker` |
| 22.2% | 14.5ms | 6.62s | `DartWorker` |
| 13.1% |  8.6ms | 7.54s | `DartWorker` |
|  5.2% |  3.4ms | 4.21s | `DartWorker` |

##### `IterateStoreBuffers`

|     % |  Time |   Start | Thread       |
| ----: | ----: | ------: | ------------ |
| 23.7% | 9.8ms |   6.71s | `DartWorker` |
| 23.2% | 9.6ms |   3.45s | `DartWorker` |
| 11.9% | 4.9ms | 432.2ms | `DartWorker` |
|  7.6% | 3.1ms |   1.74s | `DartWorker` |
|  5.0% | 2.1ms |   1.74s | `DartWorker` |

##### `FinishIncrementalCompact`

|     % |   Time | Start | Thread       |
| ----: | -----: | ----: | ------------ |
| 72.0% | 25.8ms | 8.05s | `DartWorker` |
| 21.4% |  7.7ms | 6.60s | `DartWorker` |
|  6.5% |  2.3ms | 5.05s | `DartWorker` |
|  0.1% | 32.0µs | 4.21s | `DartWorker` |
|  0.1% | 23.0µs | 7.54s | `DartWorker` |

##### `DFE::ReadScript`

|      % |   Time | Start | Thread            |
| -----: | -----: | ----: | ----------------- |
| 100.0% | 31.9ms | 0.4ms | `Dart_Initialize` |

##### `CompileFunctionOptimizedOSR`

|     % |   Time | Start | Thread       | Attributes                          |
| ----: | -----: | ----: | ------------ | ----------------------------------- |
| 51.9% | 15.5ms | 7.95s | `DartWorker` | `function=ListBase.any`             |
| 48.1% | 14.4ms | 7.97s | `DartWorker` | `function=_Utf8Encoder._fillBuffer` |

##### `IterateIsolateRoots`

|     % |   Time |   Start | Thread       |
| ----: | -----: | ------: | ------------ |
| 36.5% | 10.8ms |   6.50s | `DartWorker` |
| 28.3% |  8.3ms | 431.8ms | `DartWorker` |
| 18.5% |  5.5ms |   1.74s | `DartWorker` |
|  2.2% |  0.7ms |   5.96s | `DartWorker` |
|  1.6% |  0.5ms |   2.00s | `DartWorker` |

##### `FinishTopLevelClassLoading`

|     % |   Time |   Start | Thread            |
| ----: | -----: | ------: | ----------------- |
| 48.7% | 13.1ms | 143.4ms | `Dart_Initialize` |
| 31.4% |  8.4ms | 165.6ms | `DartWorker`      |
|  2.8% |  0.7ms | 826.9ms | `DartWorker`      |
|  2.4% |  0.6ms | 373.9ms | `DartWorker`      |
|  1.6% |  0.4ms | 123.3ms | `Dart_Initialize` |

##### `HandleOOBMessage`

|     % |   Time | Start | Thread       | Attributes         |
| ----: | -----: | ----: | ------------ | ------------------ |
| 65.4% | 17.5ms | 6.60s | `DartWorker` | `isolateName=main` |
| 24.2% |  6.5ms | 7.54s | `DartWorker` | `isolateName=main` |
| 10.3% |  2.7ms | 4.21s | `DartWorker` | `isolateName=main` |
| <0.1% |  5.0µs | 5.05s | `DartWorker` | `isolateName=main` |
| <0.1% |  2.0µs | 4.21s | `DartWorker` | `isolateName=main` |

##### `Deoptimize`

|     % |  Time | Start | Thread       | Attributes                                                                  |
| ----: | ----: | ----: | ------------ | --------------------------------------------------------------------------- |
| 20.4% | 3.3ms | 5.22s | `DartWorker` | `function=_GrowableList.join, reason=CheckClass`                            |
| 20.3% | 3.3ms | 3.91s | `DartWorker` | `function=StylesheetParser._expression, reason=AtCall`                      |
| 17.4% | 2.8ms | 6.11s | `DartWorker` | `function=_EvaluateVisitor.visitParenthesizedExpression, reason=CheckClass` |
| 15.8% | 2.6ms | 6.35s | `DartWorker` | `function=_EvaluateVisitor._performInterpolationHelper, reason=CheckClass`  |
|  6.2% | 1.0ms | 4.63s | `DartWorker` | `function=_StringBase._interpolate, reason=PolymorphicInstanceCallTestFail` |

##### `PruneFreeLists`

|     % |  Time | Start | Thread       |
| ----: | ----: | ----: | ------------ |
| 50.5% | 6.8ms | 7.98s | `DartWorker` |
| 23.8% | 3.2ms | 7.98s | `DartWorker` |
| 11.7% | 1.6ms | 5.02s | `DartWorker` |
|  7.1% | 1.0ms | 6.58s | `DartWorker` |
|  4.8% | 0.6ms | 6.58s | `DartWorker` |

##### `ReadAlloc`

|     % |  Time |  Start | Thread            |
| ----: | ----: | -----: | ----------------- |
| 82.6% | 9.9ms | 13.4ms | `DartWorker`      |
| 17.4% | 2.1ms | 63.0ms | `Dart_Initialize` |

##### `ForwardNewSpace`

|     % |  Time | Start | Thread       |
| ----: | ----: | ----: | ------------ |
| 44.7% | 5.3ms | 8.06s | `DartWorker` |
| 29.3% | 3.4ms | 8.06s | `DartWorker` |
| 25.1% | 3.0ms | 6.61s | `DartWorker` |
|  0.9% | 0.1ms | 5.05s | `DartWorker` |
|  0.0% |   0ms | 5.05s | `DartWorker` |

##### `StartIncrementalCompact`

|     % |  Time | Start | Thread       |
| ----: | ----: | ----: | ------------ |
| 64.9% | 7.5ms | 7.98s | `DartWorker` |
| 20.4% | 2.4ms | 5.02s | `DartWorker` |
|  9.5% | 1.1ms | 6.58s | `DartWorker` |
|  4.7% | 0.5ms | 7.52s | `DartWorker` |
|  0.6% | 0.1ms | 4.19s | `DartWorker` |

##### `Epilogue`

|     % |   Time | Start | Thread       |
| ----: | -----: | ----: | ------------ |
| 67.9% |  7.4ms | 6.85s | `DartWorker` |
| 14.9% |  1.6ms | 7.69s | `DartWorker` |
| 10.1% |  1.1ms | 6.73s | `DartWorker` |
|  4.5% |  0.5ms | 5.02s | `DartWorker` |
|  0.3% | 28.0µs | 4.19s | `DartWorker` |

##### `SweepExecutable`

|     % |  Time | Start | Thread       |
| ----: | ----: | ----: | ------------ |
| 70.6% | 4.3ms | 6.61s | `DartWorker` |
| 11.8% | 0.7ms | 8.08s | `DartWorker` |
|  7.1% | 0.4ms | 4.21s | `DartWorker` |
|  6.1% | 0.4ms | 7.54s | `DartWorker` |
|  4.3% | 0.3ms | 5.05s | `DartWorker` |

##### `ForwardStoreBuffer`

|     % |  Time | Start | Thread       |
| ----: | ----: | ----: | ------------ |
| 40.5% | 2.2ms | 6.61s | `DartWorker` |
| 35.7% | 1.9ms | 8.06s | `DartWorker` |
| 19.8% | 1.1ms | 5.05s | `DartWorker` |
|  4.0% | 0.2ms | 5.05s | `DartWorker` |
|  0.0% |   0ms | 8.06s | `DartWorker` |

##### `ProcessIsolateGroupRoots`

|     % |  Time | Start | Thread       |
| ----: | ----: | ----: | ------------ |
| 39.1% | 1.6ms | 4.19s | `DartWorker` |
| 11.3% | 0.5ms | 7.54s | `DartWorker` |
| 10.7% | 0.4ms | 5.03s | `DartWorker` |
|  8.6% | 0.3ms | 6.58s | `DartWorker` |
|  8.2% | 0.3ms | 7.52s | `DartWorker` |

##### `AllocateFinalizeClass`

|     % |   Time | Start | Thread       | Attributes                                                                                     |
| ----: | -----: | ----: | ------------ | ---------------------------------------------------------------------------------------------- |
| 52.2% |  1.9ms | 4.00s | `DartWorker` | `class=Library:'package:sass/src/value/number/complex.dart' Class: ComplexSassNumber`          |
|  2.6% |  0.1ms | 4.50s | `DartWorker` | `class=Library:'package:string_scanner/src/line_scanner.dart' Class: LineScanner`              |
|  1.6% |  0.1ms | 4.77s | `DartWorker` | `class=Library:'dart:async' Class: _AsyncCallbackEntry`                                        |
|  1.5% |  0.1ms | 3.52s | `DartWorker` | `class=Library:'package:sass/src/parse/keyframe_selector.dart' Class: KeyframeSelectorParser`  |
|  1.3% | 47.0µs | 3.87s | `DartWorker` | `class=Library:'package:sass/src/ast/sass/expression/selector.dart' Class: SelectorExpression` |

##### `Evacuate`

|     % |  Time | Start | Thread       | Attributes           |
| ----: | ----: | ----: | ------------ | -------------------- |
| 38.2% | 1.3ms | 8.05s | `DartWorker` | `evacuated=1.74 MiB` |
| 37.4% | 1.2ms | 8.05s | `DartWorker` | `evacuated=719 KiB`  |
| 10.0% | 0.3ms | 6.60s | `DartWorker` | `evacuated=517 KiB`  |
|  7.8% | 0.3ms | 5.05s | `DartWorker` | `evacuated=564 KiB`  |
|  6.5% | 0.2ms | 5.05s | `DartWorker` | `evacuated=367 KiB`  |

##### `WeakTables`

|     % |  Time | Start | Thread       |
| ----: | ----: | ----: | ------------ |
| 46.0% | 1.5ms | 6.61s | `DartWorker` |
| 33.0% | 1.0ms | 8.06s | `DartWorker` |
| 21.0% | 0.7ms | 5.05s | `DartWorker` |

##### `ProcessDeferredMarking`

|     % |  Time | Start | Thread       |
| ----: | ----: | ----: | ------------ |
| 30.3% | 0.8ms | 7.54s | `DartWorker` |
| 25.6% | 0.6ms | 4.21s | `DartWorker` |
| 15.6% | 0.4ms | 5.05s | `DartWorker` |
|  9.7% | 0.2ms | 6.60s | `DartWorker` |
|  9.1% | 0.2ms | 5.05s | `DartWorker` |

##### `SweepLarge`

|     % |   Time | Start | Thread       |
| ----: | -----: | ----: | ------------ |
| 42.4% |  1.1ms | 7.54s | `DartWorker` |
| 33.3% |  0.8ms | 5.05s | `DartWorker` |
| 20.4% |  0.5ms | 4.21s | `DartWorker` |
|  3.3% |  0.1ms | 8.09s | `DartWorker` |
|  0.6% | 14.0µs | 6.62s | `DartWorker` |

##### `ProcessWeakTables`

|     % |  Time | Start | Thread       |
| ----: | ----: | ----: | ------------ |
| 38.9% | 0.5ms | 6.60s | `DartWorker` |
| 29.8% | 0.4ms | 8.05s | `DartWorker` |
| 15.3% | 0.2ms | 4.21s | `DartWorker` |
|  9.2% | 0.1ms | 7.54s | `DartWorker` |
|  6.8% | 0.1ms | 5.05s | `DartWorker` |

##### `PostLoad`

|     % |  Time |   Start | Thread            |
| ----: | ----: | ------: | ----------------- |
| 71.9% | 0.7ms | 102.3ms | `DartWorker`      |
| 28.1% | 0.3ms | 112.5ms | `Dart_Initialize` |

##### `ProcessPendingClasses`

|     % |  Time |   Start | Thread            |
| ----: | ----: | ------: | ----------------- |
| 99.6% | 0.5ms | 284.8ms | `Dart_Initialize` |
|  0.2% | 1.0µs | 123.8ms | `Dart_Initialize` |
|  0.2% | 1.0µs | 427.3ms | `DartWorker`      |
|  0.0% |   0ms | 110.1ms | `DartWorker`      |
|  0.0% |   0ms | 418.3ms | `DartWorker`      |

##### `Dart::Init`

|      % |  Time | Start | Thread            |
| -----: | ----: | ----: | ----------------- |
| 100.0% | 0.3ms |   0ms | `Dart_Initialize` |

##### `CopyMutableObjectGraph`

|     % |   Time |   Start | Thread       | Attributes           |
| ----: | -----: | ------: | ------------ | -------------------- |
| 24.4% | 47.0µs | 425.5ms | `DartWorker` | `allocated=8.31 KiB` |
| 23.3% | 45.0µs | 415.7ms | `DartWorker` | `allocated=8.31 KiB` |
| 13.0% | 25.0µs | 517.9ms | `DartWorker` | `allocated=0 B`      |
|  8.8% | 17.0µs | 425.7ms | `DartWorker` | `allocated=8.31 KiB` |
|  8.3% | 16.0µs | 416.6ms | `DartWorker` | `allocated=8.31 KiB` |

##### `ValidateMessageObject`

|     % |  Time | Start | Thread       |
| ----: | ----: | ----: | ------------ |
| 40.0% | 2.0µs | 6.87s | `DartWorker` |
| 20.0% | 1.0µs | 8.08s | `DartWorker` |
| 20.0% | 1.0µs | 4.78s | `DartWorker` |
| 20.0% | 1.0µs | 7.04s | `DartWorker` |

### Count

Thread spans with the most occurrences recorded.

|     % | Count | Span                                 |
| ----: | ----: | ------------------------------------ |
| 57.1% | 4,561 | `CompileFunction`                    |
| 11.6% |   927 | `CompileFunctionOptimizedBackground` |
|  9.0% |   715 | `FinalizeClass`                      |
|  8.1% |   644 | `FinishClassLoading`                 |
|  5.3% |   425 | `AllocateFinalizeClass`              |
|  0.9% |    71 | `FinishTopLevelClassLoading`         |
|  0.7% |    58 | `Scavenge`                           |
|  0.7% |    58 | `IterateStoreBuffers`                |
|  0.7% |    58 | `IterateRememberedCards`             |
|  0.5% |    43 | `Deoptimize`                         |
|  0.4% |    30 | `HandleMessage`                      |
|  0.3% |    21 | `MournWeakHandles`                   |
|  0.3% |    21 | `CollectNewGeneration`               |
|  0.3% |    21 | `Prologue`                           |
|  0.3% |    21 | `IterateIsolateRoots`                |
|  0.3% |    21 | `Epilogue`                           |
|  0.3% |    21 | `MournWeakTables`                    |
|  0.2% |    18 | `Sweep`                              |
|  0.2% |    16 | `ProcessDeferredMarking`             |
|  0.2% |    16 | `IncrementalMarkWithSizeBudget`      |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Script

|    % | Count | Span            |
| ---: | ----: | --------------- |
| 0.4% |    30 | `HandleMessage` |

##### Compilation

|     % | Count | Span                                 |
| ----: | ----: | ------------------------------------ |
| 57.1% | 4,561 | `CompileFunction`                    |
| 11.6% |   927 | `CompileFunctionOptimizedBackground` |
|  9.0% |   715 | `FinalizeClass`                      |
|  5.3% |   425 | `AllocateFinalizeClass`              |
|  0.5% |    43 | `Deoptimize`                         |
| <0.1% |     2 | `CompileFunctionOptimizedOSR`        |

##### Garbage collection

|    % | Count | Span                         |
| ---: | ----: | ---------------------------- |
| 0.7% |    58 | `Scavenge`                   |
| 0.7% |    58 | `IterateStoreBuffers`        |
| 0.7% |    58 | `IterateRememberedCards`     |
| 0.3% |    21 | `MournWeakHandles`           |
| 0.3% |    21 | `Prologue`                   |
| 0.3% |    21 | `IterateIsolateRoots`        |
| 0.3% |    21 | `Epilogue`                   |
| 0.3% |    21 | `MournWeakTables`            |
| 0.2% |    18 | `Sweep`                      |
| 0.2% |    16 | `ProcessDeferredMarking`     |
| 0.2% |    15 | `ConcurrentMark`             |
| 0.2% |    12 | `SweepExecutable`            |
| 0.1% |    10 | `ProcessIsolateGroupRoots`   |
| 0.1% |     9 | `UpdateGrowthLimit`          |
| 0.1% |     8 | `ParallelMark`               |
| 0.1% |     7 | `MarkEvacuationCandidates`   |
| 0.1% |     7 | `PruneFreeLists`             |
| 0.1% |     5 | `StartIncrementalCompact`    |
| 0.1% |     5 | `SelectEvacuationCandidates` |
| 0.1% |     5 | `SweepNew`                   |

##### Other

|     % | Count | Span                               |
| ----: | ----: | ---------------------------------- |
|  8.1% |   644 | `FinishClassLoading`               |
|  0.9% |    71 | `FinishTopLevelClassLoading`       |
|  0.2% |    14 | `CopyMutableObjectGraph`           |
|  0.1% |    10 | `HandleOOBMessage`                 |
|  0.1% |     7 | `ProcessPendingClasses`            |
|  0.1% |     6 | `InitializeIsolate`                |
|  0.1% |     4 | `ValidateMessageObject`            |
| <0.1% |     2 | `Object::Init`                     |
| <0.1% |     2 | `ReadProgramSnapshot`              |
| <0.1% |     2 | `ReadAlloc`                        |
| <0.1% |     2 | `ReadFill`                         |
| <0.1% |     2 | `PostLoad`                         |
| <0.1% |     1 | `ServiceIsolateStartup`            |
| <0.1% |     1 | `Dart::Init`                       |
| <0.1% |     1 | `CreateIsolateGroupAndSetupHelper` |
| <0.1% |     1 | `DFE::ReadScript`                  |
| <0.1% |     1 | `LoadKernel`                       |

## Most frequent instants

### Count

Instants with the most occurrences recorded.

#### Categories

Categories accounting for at least 1.0% of instants.

##### Other

|      % | Count | Instant    |
| -----: | ----: | ---------- |
| 100.0% |     6 | `Runnable` |

#### Threads

Threads with the largest contribution to each instant's count.

##### `Runnable`

|     % | Count | Thread            |
| ----: | ----: | ----------------- |
| 83.3% |     5 | `DartWorker`      |
| 16.7% |     1 | `Dart_Initialize` |

## Gauges

Gauges with the most readings. Means are weighted by how long each level lasted.

| Gauge                                   | Readings |                 Min |     Mean |               Max |    First |     Last | Trend                  |
| --------------------------------------- | -------: | ------------------: | -------: | ----------------: | -------: | -------: | ---------------------- |
| `RSS`                                   |       62 | 60.5 MiB at 431.4ms |  107 MiB |  143 MiB at 7.54s | 60.5 MiB |  134 MiB | `·▁▁▁▄▄▄▅▆▆▆▆▆▇▆▇▇▇█▇` |
| `main / Heap used before collection`    |       31 |   16 MiB at 431.6ms |   48 MiB | 77.3 MiB at 7.50s |   16 MiB | 70.6 MiB | `·▁▁▁▃▃▃▆▆▆▇▆▇▇▇▇███▇` |
| `main / Heap used after collection`     |       31 | 15.4 MiB at 468.9ms | 31.9 MiB | 70.3 MiB at 7.99s | 15.4 MiB | 39.9 MiB | `·▁▁▁▂▂▂▃▄▄▄▄▄▄▄▅▅▅▅█` |
| `main / Heap capacity after collection` |       31 | 17.2 MiB at 468.9ms |   37 MiB | 82.9 MiB at 7.99s | 17.2 MiB | 74.2 MiB | `·▁▁▁▂▂▂▃▃▃▄▄▄▄▄▄▅▄▅█` |
