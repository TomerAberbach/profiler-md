# Trace

Recorded 8,011 events over 8.35s.

| Category                 |      % |    Time | Count |
| ------------------------ | -----: | ------: | ----: |
| Script                   | 248.5% |  20.75s |    31 |
| Compilation              | 114.9% |   9.59s | 6,711 |
| Garbage collection       |  12.8% |   1.07s |   205 |
| Other                    |  10.1% | 842.4ms |   775 |
| Garbage collection pause |   6.1% | 505.9ms |   289 |

Threads run concurrently, so percentages can sum to more than 100%.

## Threads

Threads with the most time in spans.

|      % |    Time | Count | Thread            |
| -----: | ------: | ----: | ----------------- |
| 384.3% |  32.09s | 7,635 | `DartWorker`      |
|   8.0% | 669.8ms |   376 | `Dart_Initialize` |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|      % |    Time | Count |    Mean |     Max | Span                                 |
| -----: | ------: | ----: | ------: | ------: | ------------------------------------ |
| 248.5% |  20.75s |    31 | 669.4ms |   6.10s | `HandleMessage`                      |
|  70.7% |   5.90s |   924 |   6.4ms | 624.1ms | `CompileFunctionOptimizedBackground` |
|  42.9% |   3.58s | 4,584 |   0.8ms | 140.7ms | `CompileFunction`                    |
|  13.4% |   1.12s |    56 |  20.1ms |  63.6ms | `Scavenge`                           |
|   3.4% | 285.1ms |     2 | 142.5ms | 259.4ms | `ReadFill`                           |
|   2.3% | 194.9ms |    12 |  16.2ms |  30.8ms | `ConcurrentMark`                     |
|   2.2% | 185.1ms |     1 | 185.1ms | 185.1ms | `LoadKernel`                         |
|   1.8% | 152.5ms |   644 |   0.2ms |  11.6ms | `FinishClassLoading`                 |
|   0.9% |  72.9ms |   715 |   0.1ms |  12.0ms | `FinalizeClass`                      |
|   0.7% |  59.4ms |     6 |   9.9ms |  22.1ms | `ParallelMark`                       |
|   0.6% |  51.7ms |     1 |  51.7ms |  51.7ms | `DFE::ReadScript`                    |
|   0.6% |  48.0ms |     6 |   8.0ms |  44.9ms | `InitializeIsolate`                  |
|   0.4% |  33.9ms |    10 |   3.4ms |  12.0ms | `Sweep`                              |
|   0.3% |  28.5ms |    71 |   0.4ms |   9.0ms | `FinishTopLevelClassLoading`         |
|   0.3% |  28.5ms |    56 |   0.5ms |   7.0ms | `IterateStoreBuffers`                |
|   0.3% |  28.1ms |    21 |   1.3ms |   9.5ms | `IterateIsolateRoots`                |
|   0.3% |  27.3ms |     2 |  13.6ms |  26.6ms | `ReadAlloc`                          |
|   0.3% |  21.8ms |     1 |  21.8ms |  21.8ms | `ServiceIsolateStartup`              |
|   0.2% |  20.5ms |     2 |  10.2ms |  14.8ms | `ReadProgramSnapshot`                |
|   0.2% |  18.7ms |    21 |   0.9ms |   6.0ms | `CollectNewGeneration`               |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Script

|      % |   Time | Count |    Mean |   Max | Span            |
| -----: | -----: | ----: | ------: | ----: | --------------- |
| 248.5% | 20.75s |    31 | 669.4ms | 6.10s | `HandleMessage` |

##### Compilation

|     % |   Time | Count |   Mean |     Max | Span                                 |
| ----: | -----: | ----: | -----: | ------: | ------------------------------------ |
| 70.7% |  5.90s |   924 |  6.4ms | 624.1ms | `CompileFunctionOptimizedBackground` |
| 42.9% |  3.58s | 4,584 |  0.8ms | 140.7ms | `CompileFunction`                    |
|  0.9% | 72.9ms |   715 |  0.1ms |  12.0ms | `FinalizeClass`                      |
|  0.2% | 16.9ms |   425 | 39.8µs |   7.4ms | `AllocateFinalizeClass`              |
|  0.1% |  9.8ms |     2 |  4.9ms |   7.6ms | `CompileFunctionOptimizedOSR`        |
|  0.1% |  8.4ms |    61 |  0.1ms |   3.4ms | `Deoptimize`                         |

##### Garbage collection

|     % |    Time | Count |   Mean |    Max | Span                       |
| ----: | ------: | ----: | -----: | -----: | -------------------------- |
| 13.4% |   1.12s |    56 | 20.1ms | 63.6ms | `Scavenge`                 |
|  2.3% | 194.9ms |    12 | 16.2ms | 30.8ms | `ConcurrentMark`           |
|  0.7% |  59.4ms |     6 |  9.9ms | 22.1ms | `ParallelMark`             |
|  0.4% |  33.9ms |    10 |  3.4ms | 12.0ms | `Sweep`                    |
|  0.3% |  28.5ms |    56 |  0.5ms |  7.0ms | `IterateStoreBuffers`      |
|  0.3% |  28.1ms |    21 |  1.3ms |  9.5ms | `IterateIsolateRoots`      |
|  0.2% |  18.6ms |     4 |  4.6ms | 12.9ms | `FinishIncrementalCompact` |
|  0.2% |  14.8ms |     3 |  4.9ms | 11.5ms | `WeakTables`               |
|  0.1% |  11.5ms |     7 |  1.6ms |  2.2ms | `PruneFreeLists`           |
|  0.1% |   6.7ms |     8 |  0.8ms |  4.0ms | `ForwardStoreBuffer`       |
| <0.1% |   3.2ms |    12 |  0.3ms |  0.8ms | `ProcessDeferredMarking`   |
| <0.1% |   3.1ms |    21 |  0.1ms |  1.5ms | `Epilogue`                 |
| <0.1% |   2.5ms |     8 |  0.3ms |  1.1ms | `Evacuate`                 |
| <0.1% |   2.4ms |     9 |  0.3ms |  0.9ms | `SweepExecutable`          |
| <0.1% |   2.3ms |     8 |  0.3ms |  0.6ms | `ProcessIsolateGroupRoots` |
| <0.1% |   2.2ms |     8 |  0.3ms |  1.0ms | `ForwardNewSpace`          |
| <0.1% |   2.0ms |     2 |  1.0ms |  1.4ms | `SweepNew`                 |
| <0.1% |   2.0ms |     4 |  0.5ms |  1.4ms | `StartIncrementalCompact`  |
| <0.1% |   1.7ms |     4 |  0.4ms |  0.5ms | `ProcessWeakTables`        |
| <0.1% |   1.4ms |     4 |  0.3ms |  0.6ms | `SweepLarge`               |

##### Other

|     % |    Time | Count |    Mean |     Max | Span                               |
| ----: | ------: | ----: | ------: | ------: | ---------------------------------- |
|  3.4% | 285.1ms |     2 | 142.5ms | 259.4ms | `ReadFill`                         |
|  2.2% | 185.1ms |     1 | 185.1ms | 185.1ms | `LoadKernel`                       |
|  1.8% | 152.5ms |   644 |   0.2ms |  11.6ms | `FinishClassLoading`               |
|  0.6% |  51.7ms |     1 |  51.7ms |  51.7ms | `DFE::ReadScript`                  |
|  0.6% |  48.0ms |     6 |   8.0ms |  44.9ms | `InitializeIsolate`                |
|  0.3% |  28.5ms |    71 |   0.4ms |   9.0ms | `FinishTopLevelClassLoading`       |
|  0.3% |  27.3ms |     2 |  13.6ms |  26.6ms | `ReadAlloc`                        |
|  0.3% |  21.8ms |     1 |  21.8ms |  21.8ms | `ServiceIsolateStartup`            |
|  0.2% |  20.5ms |     2 |  10.2ms |  14.8ms | `ReadProgramSnapshot`              |
|  0.1% |   8.4ms |     1 |   8.4ms |   8.4ms | `CreateIsolateGroupAndSetupHelper` |
|  0.1% |   6.8ms |     8 |   0.8ms |   6.0ms | `HandleOOBMessage`                 |
| <0.1% |   4.1ms |     2 |   2.1ms |   2.9ms | `PostLoad`                         |
| <0.1% |   1.6ms |    14 |   0.1ms |   1.1ms | `CopyMutableObjectGraph`           |
| <0.1% |   0.8ms |     7 |   0.1ms |   0.8ms | `ProcessPendingClasses`            |
| <0.1% |   0.3ms |     1 |   0.3ms |   0.3ms | `Dart::Init`                       |
| <0.1% |   4.0µs |     4 |   1.0µs |   1.0µs | `ValidateMessageObject`            |
| <0.1% |   3.0µs |     2 |   1.5µs |   2.0µs | `Object::Init`                     |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `CompileFunction`

|     % |   Time | Count |  Mean |     Max | Parent                             |
| ----: | -----: | ----: | ----: | ------: | ---------------------------------- |
| 98.6% |  3.53s | 4,319 | 0.8ms | 140.7ms | `HandleMessage`                    |
|  1.2% | 42.8ms |   194 | 0.2ms |   5.6ms | `CreateIsolateGroupAndSetupHelper` |
|  0.1% |  2.3ms |    20 | 0.1ms |   0.9ms | `ServiceIsolateStartup`            |

##### `Scavenge`

|     % |    Time | Count |   Mean |    Max | Parent                               |
| ----: | ------: | ----: | -----: | -----: | ------------------------------------ |
| 39.5% | 443.9ms |    16 | 27.7ms | 63.6ms | `HandleMessage`                      |
| 31.3% | 350.9ms |    21 | 16.7ms | 63.6ms | `CollectNewGeneration`               |
| 21.3% | 239.1ms |    12 | 19.9ms | 50.3ms | `CompileFunctionOptimizedBackground` |
|  0.5% |   5.3ms |     1 |  5.3ms |  5.3ms | `CompileFunction`                    |

##### `ReadFill`

|      % |    Time | Count |    Mean |     Max | Parent                |
| -----: | ------: | ----: | ------: | ------: | --------------------- |
| 100.0% | 285.1ms |     2 | 142.5ms | 259.4ms | `ReadProgramSnapshot` |

##### `ConcurrentMark`

|     % |  Time | Count |  Mean |   Max | Parent                   |
| ----: | ----: | ----: | ----: | ----: | ------------------------ |
| <0.1% | 8.0µs |     4 | 2.0µs | 6.0µs | `StartConcurrentMarking` |

##### `LoadKernel`

|      % |    Time | Count |    Mean |     Max | Parent                             |
| -----: | ------: | ----: | ------: | ------: | ---------------------------------- |
| 100.0% | 185.1ms |     1 | 185.1ms | 185.1ms | `CreateIsolateGroupAndSetupHelper` |

##### `FinishClassLoading`

|      % |    Time | Count |  Mean |    Max | Parent          |
| -----: | ------: | ----: | ----: | -----: | --------------- |
| 100.0% | 152.5ms |   644 | 0.2ms | 11.6ms | `FinalizeClass` |

##### `FinalizeClass`

|     % |   Time | Count |   Mean |    Max | Parent                             |
| ----: | -----: | ----: | -----: | -----: | ---------------------------------- |
| 92.9% | 67.7ms |   600 |  0.1ms | 12.0ms | `CompileFunction`                  |
|  6.3% |  4.6ms |   103 | 44.9µs |  0.5ms | `FinalizeClass`                    |
|  0.7% |  0.5ms |     9 |  0.1ms |  0.2ms | `CreateIsolateGroupAndSetupHelper` |
|  0.1% | 43.0µs |     2 | 21.5µs | 35.0µs | `HandleMessage`                    |

##### `ParallelMark`

|     % |   Time | Count |   Mean |    Max | Parent                               |
| ----: | -----: | ----: | -----: | -----: | ------------------------------------ |
| 51.3% | 30.5ms |     4 |  7.6ms | 22.1ms | `CollectOldGeneration`               |
| 36.4% | 21.6ms |     1 | 21.6ms | 21.6ms | `CompileFunctionOptimizedBackground` |
| 12.2% |  7.3ms |     1 |  7.3ms |  7.3ms | `HandleMessage`                      |

##### `DFE::ReadScript`

|      % |   Time | Count |   Mean |    Max | Parent                             |
| -----: | -----: | ----: | -----: | -----: | ---------------------------------- |
| 100.0% | 51.7ms |     1 | 51.7ms | 51.7ms | `CreateIsolateGroupAndSetupHelper` |

##### `InitializeIsolate`

|     % |   Time | Count |   Mean |    Max | Parent                             |
| ----: | -----: | ----: | -----: | -----: | ---------------------------------- |
| 93.6% | 44.9ms |     1 | 44.9ms | 44.9ms | `CreateIsolateGroupAndSetupHelper` |
|  6.0% |  2.9ms |     1 |  2.9ms |  2.9ms | `ServiceIsolateStartup`            |

##### `Sweep`

|     % |   Time | Count |   Mean |    Max | Parent                               |
| ----: | -----: | ----: | -----: | -----: | ------------------------------------ |
| 62.9% | 21.3ms |     4 |  5.3ms | 10.3ms | `ConcurrentSweep`                    |
| 36.8% | 12.5ms |     3 |  4.2ms | 12.0ms | `HandleMessage`                      |
|  0.3% |  0.1ms |     3 | 35.3µs | 37.0µs | `CompileFunctionOptimizedBackground` |

##### `FinishTopLevelClassLoading`

|      % |   Time | Count |  Mean |   Max | Parent          |
| -----: | -----: | ----: | ----: | ----: | --------------- |
| 100.0% | 28.5ms |    71 | 0.4ms | 9.0ms | `FinalizeClass` |

##### `IterateStoreBuffers`

|      % |   Time | Count |  Mean |   Max | Parent                   |
| -----: | -----: | ----: | ----: | ----: | ------------------------ |
| 100.0% | 28.5ms |    41 | 0.7ms | 7.0ms | `Scavenge`               |
|   0.0% |    0ms |    15 |   0ms |   0ms | `IterateRememberedCards` |

##### `IterateIsolateRoots`

|      % |   Time | Count |  Mean |   Max | Parent     |
| -----: | -----: | ----: | ----: | ----: | ---------- |
| 100.0% | 28.1ms |    21 | 1.3ms | 9.5ms | `Scavenge` |

##### `ReadAlloc`

|      % |   Time | Count |   Mean |    Max | Parent                |
| -----: | -----: | ----: | -----: | -----: | --------------------- |
| 100.0% | 27.3ms |     2 | 13.6ms | 26.6ms | `ReadProgramSnapshot` |

##### `ReadProgramSnapshot`

|      % |   Time | Count |   Mean |    Max | Parent              |
| -----: | -----: | ----: | -----: | -----: | ------------------- |
| 100.0% | 20.5ms |     2 | 10.2ms | 14.8ms | `InitializeIsolate` |

##### `CollectNewGeneration`

|      % |   Time | Count |  Mean |   Max | Parent          |
| -----: | -----: | ----: | ----: | ----: | --------------- |
| 100.0% | 18.7ms |    21 | 0.9ms | 6.0ms | `HandleMessage` |

##### `FinishIncrementalCompact`

|      % |   Time | Count |  Mean |    Max | Parent                 |
| -----: | -----: | ----: | ----: | -----: | ---------------------- |
| 100.0% | 18.6ms |     4 | 4.6ms | 12.9ms | `CollectOldGeneration` |

##### `AllocateFinalizeClass`

|     % |   Time | Count |   Mean |    Max | Parent                               |
| ----: | -----: | ----: | -----: | -----: | ------------------------------------ |
| 99.8% | 16.9ms |   418 | 40.4µs |  7.4ms | `CompileFunction`                    |
|  0.1% | 14.0µs |     2 |  7.0µs | 10.0µs | `CompileFunctionOptimizedBackground` |
|  0.1% |  9.0µs |     3 |  3.0µs |  4.0µs | `HandleMessage`                      |
| <0.1% |  5.0µs |     2 |  2.5µs |  3.0µs | `CreateIsolateGroupAndSetupHelper`   |

##### `WeakTables`

|      % |   Time | Count |  Mean |    Max | Parent                     |
| -----: | -----: | ----: | ----: | -----: | -------------------------- |
| 100.0% | 14.8ms |     3 | 4.9ms | 11.5ms | `FinishIncrementalCompact` |

##### `PruneFreeLists`

|     % |  Time | Count |  Mean |   Max | Parent                               |
| ----: | ----: | ----: | ----: | ----: | ------------------------------------ |
| 48.3% | 5.5ms |     3 | 1.8ms | 2.2ms | `StartIncrementalCompact`            |
| 37.4% | 4.3ms |     3 | 1.4ms | 1.4ms | `CompileFunctionOptimizedBackground` |
| 14.3% | 1.6ms |     1 | 1.6ms | 1.6ms | `HandleMessage`                      |

##### `CompileFunctionOptimizedOSR`

|      % |  Time | Count |  Mean |   Max | Parent          |
| -----: | ----: | ----: | ----: | ----: | --------------- |
| 100.0% | 9.8ms |     2 | 4.9ms | 7.6ms | `HandleMessage` |

##### `Deoptimize`

|      % |  Time | Count |  Mean |   Max | Parent          |
| -----: | ----: | ----: | ----: | ----: | --------------- |
| 100.0% | 8.4ms |    61 | 0.1ms | 3.4ms | `HandleMessage` |

##### `HandleOOBMessage`

|    % | Time | Count | Mean | Max | Parent             |
| ---: | ---: | ----: | ---: | --: | ------------------ |
| 0.0% |  0ms |     1 |  0ms | 0ms | `HandleOOBMessage` |

##### `ForwardStoreBuffer`

|     % |  Time | Count |  Mean |   Max | Parent                               |
| ----: | ----: | ----: | ----: | ----: | ------------------------------------ |
| 59.7% | 4.0ms |     2 | 2.0ms | 4.0ms | `HandleMessage`                      |
| 40.3% | 2.7ms |     3 | 0.9ms | 1.6ms | `FinishIncrementalCompact`           |
|  0.0% |   0ms |     2 |   0ms |   0ms | `ForwardRememberedCards`             |
|  0.0% |   0ms |     1 |   0ms |   0ms | `CompileFunctionOptimizedBackground` |

##### `PostLoad`

|      % |  Time | Count |  Mean |   Max | Parent                |
| -----: | ----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 4.1ms |     2 | 2.1ms | 2.9ms | `ReadProgramSnapshot` |

##### `ProcessDeferredMarking`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 3.2ms |    12 | 0.3ms | 0.8ms | `ParallelMark` |

##### `Epilogue`

|      % |  Time | Count |  Mean |   Max | Parent                 |
| -----: | ----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 3.1ms |    21 | 0.1ms | 1.5ms | `CollectNewGeneration` |

##### `Evacuate`

|     % |  Time | Count |  Mean |   Max | Parent                               |
| ----: | ----: | ----: | ----: | ----: | ------------------------------------ |
| 65.2% | 1.6ms |     3 | 0.5ms | 1.1ms | `FinishIncrementalCompact`           |
| 18.7% | 0.5ms |     2 | 0.2ms | 0.5ms | `CompileFunctionOptimizedBackground` |
| 16.1% | 0.4ms |     3 | 0.1ms | 0.4ms | `HandleMessage`                      |

##### `SweepExecutable`

|      % |  Time | Count |  Mean |   Max | Parent                               |
| -----: | ----: | ----: | ----: | ----: | ------------------------------------ |
| 100.0% | 2.4ms |     4 | 0.6ms | 0.9ms | `CollectOldGeneration`               |
|  <0.1% | 1.0µs |     2 | 0.5µs | 1.0µs | `CompileFunctionOptimizedBackground` |
|   0.0% |   0ms |     2 |   0ms |   0ms | `HandleMessage`                      |
|   0.0% |   0ms |     1 |   0ms |   0ms | `SweepNew`                           |

##### `ProcessIsolateGroupRoots`

|     % |  Time | Count |  Mean |   Max | Parent           |
| ----: | ----: | ----: | ----: | ----: | ---------------- |
| 52.4% | 1.2ms |     4 | 0.3ms | 0.4ms | `ConcurrentMark` |
| 47.6% | 1.1ms |     4 | 0.3ms | 0.6ms | `ParallelMark`   |

##### `ForwardNewSpace`

|      % |  Time | Count |  Mean |   Max | Parent                     |
| -----: | ----: | ----: | ----: | ----: | -------------------------- |
| 100.0% | 2.2ms |     3 | 0.7ms | 1.0ms | `FinishIncrementalCompact` |
|  <0.1% | 1.0µs |     1 | 1.0µs | 1.0µs | `HandleMessage`            |
|   0.0% |   0ms |     4 |   0ms |   0ms | `ForwardRememberedCards`   |

##### `SweepNew`

|     % |  Time | Count |  Mean |   Max | Parent                 |
| ----: | ----: | ----: | ----: | ----: | ---------------------- |
| 68.0% | 1.4ms |     1 | 1.4ms | 1.4ms | `HandleMessage`        |
| 32.0% | 0.6ms |     1 | 0.6ms | 0.6ms | `CollectOldGeneration` |

##### `StartIncrementalCompact`

|      % |  Time | Count |  Mean |   Max | Parent                   |
| -----: | ----: | ----: | ----: | ----: | ------------------------ |
| 100.0% | 2.0ms |     4 | 0.5ms | 1.4ms | `StartConcurrentMarking` |

##### `ProcessWeakTables`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 1.7ms |     4 | 0.4ms | 0.5ms | `ParallelMark` |

##### `CopyMutableObjectGraph`

|     % |  Time | Count |  Mean |   Max | Parent                  |
| ----: | ----: | ----: | ----: | ----: | ----------------------- |
| 98.4% | 1.6ms |     8 | 0.2ms | 1.1ms | `HandleMessage`         |
|  0.2% | 3.0µs |     1 | 3.0µs | 3.0µs | `ServiceIsolateStartup` |

##### `SweepLarge`

|      % |  Time | Count |  Mean |   Max | Parent            |
| -----: | ----: | ----: | ----: | ----: | ----------------- |
| 100.0% | 1.4ms |     4 | 0.3ms | 0.6ms | `ConcurrentSweep` |

##### `ProcessPendingClasses`

|     % |  Time | Count |  Mean |   Max | Parent                             |
| ----: | ----: | ----: | ----: | ----: | ---------------------------------- |
| 99.2% | 0.8ms |     1 | 0.8ms | 0.8ms | `LoadKernel`                       |
|  0.1% | 1.0µs |     1 | 1.0µs | 1.0µs | `ServiceIsolateStartup`            |
|  0.0% |   0ms |     1 |   0ms |   0ms | `CreateIsolateGroupAndSetupHelper` |

##### `ValidateMessageObject`

|      % |  Time | Count |  Mean |   Max | Parent          |
| -----: | ----: | ----: | ----: | ----: | --------------- |
| 100.0% | 4.0µs |     4 | 1.0µs | 1.0µs | `HandleMessage` |

##### `Object::Init`

|      % |  Time | Count |  Mean |   Max | Parent              |
| -----: | ----: | ----: | ----: | ----: | ------------------- |
| 100.0% | 3.0µs |     2 | 1.5µs | 2.0µs | `InitializeIsolate` |

### Total time

Thread spans with the most time, including child spans.

|      % |    Time | Count |    Mean |     Max | Span                                 |
| -----: | ------: | ----: | ------: | ------: | ------------------------------------ |
| 305.2% |  25.48s |    31 | 821.9ms |   7.36s | `HandleMessage`                      |
|  74.0% |   6.18s |   924 |   6.7ms | 674.4ms | `CompileFunctionOptimizedBackground` |
|  46.1% |   3.85s | 4,584 |   0.8ms | 141.0ms | `CompileFunction`                    |
|  14.1% |   1.18s |    56 |  21.1ms |  64.6ms | `Scavenge`                           |
|   8.0% | 664.3ms |     1 | 664.3ms | 664.3ms | `CreateIsolateGroupAndSetupHelper`   |
|   4.9% | 407.7ms |    21 |  19.4ms |  65.0ms | `CollectNewGeneration`               |
|   4.6% | 385.0ms |     6 |  64.2ms | 347.0ms | `InitializeIsolate`                  |
|   4.0% | 337.0ms |     2 | 168.5ms | 302.1ms | `ReadProgramSnapshot`                |
|   3.4% | 285.1ms |     2 | 142.5ms | 259.4ms | `ReadFill`                           |
|   3.0% | 253.9ms |   715 |   0.4ms |  12.7ms | `FinalizeClass`                      |
|   2.3% | 196.0ms |    12 |  16.3ms |  30.8ms | `ConcurrentMark`                     |
|   2.2% | 185.8ms |     1 | 185.8ms | 185.8ms | `LoadKernel`                         |
|   1.8% | 152.5ms |   644 |   0.2ms |  11.6ms | `FinishClassLoading`                 |
|   1.0% |  81.1ms |     4 |  20.3ms |  51.7ms | `CollectOldGeneration`               |
|   0.8% |  66.0ms |     6 |  11.0ms |  23.6ms | `ParallelMark`                       |
|   0.7% |  62.1ms |     1 |  62.1ms |  62.1ms | `ServiceIsolateStartup`              |
|   0.7% |  61.7ms |     8 |   7.7ms |  57.7ms | `HandleOOBMessage`                   |
|   0.6% |  51.7ms |     1 |  51.7ms |  51.7ms | `DFE::ReadScript`                    |
|   0.5% |  40.5ms |     4 |  10.1ms |  26.8ms | `FinishIncrementalCompact`           |
|   0.4% |  33.9ms |    10 |   3.4ms |  12.0ms | `Sweep`                              |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Script

|      % |   Time | Count |    Mean |   Max | Span            |
| -----: | -----: | ----: | ------: | ----: | --------------- |
| 305.2% | 25.48s |    31 | 821.9ms | 7.36s | `HandleMessage` |

##### Compilation

|     % |    Time | Count |   Mean |     Max | Span                                 |
| ----: | ------: | ----: | -----: | ------: | ------------------------------------ |
| 74.0% |   6.18s |   924 |  6.7ms | 674.4ms | `CompileFunctionOptimizedBackground` |
| 46.1% |   3.85s | 4,584 |  0.8ms | 141.0ms | `CompileFunction`                    |
|  3.0% | 253.9ms |   715 |  0.4ms |  12.7ms | `FinalizeClass`                      |
|  0.2% |  16.9ms |   425 | 39.8µs |   7.4ms | `AllocateFinalizeClass`              |
|  0.1% |   9.8ms |     2 |  4.9ms |   7.6ms | `CompileFunctionOptimizedOSR`        |
|  0.1% |   8.4ms |    61 |  0.1ms |   3.4ms | `Deoptimize`                         |

##### Garbage collection

|     % |    Time | Count |   Mean |    Max | Span                       |
| ----: | ------: | ----: | -----: | -----: | -------------------------- |
| 14.1% |   1.18s |    56 | 21.1ms | 64.6ms | `Scavenge`                 |
|  2.3% | 196.0ms |    12 | 16.3ms | 30.8ms | `ConcurrentMark`           |
|  0.8% |  66.0ms |     6 | 11.0ms | 23.6ms | `ParallelMark`             |
|  0.5% |  40.5ms |     4 | 10.1ms | 26.8ms | `FinishIncrementalCompact` |
|  0.4% |  33.9ms |    10 |  3.4ms | 12.0ms | `Sweep`                    |
|  0.3% |  28.5ms |    56 |  0.5ms |  7.0ms | `IterateStoreBuffers`      |
|  0.3% |  28.1ms |    21 |  1.3ms |  9.5ms | `IterateIsolateRoots`      |
|  0.3% |  22.7ms |     4 |  5.7ms | 10.8ms | `ConcurrentSweep`          |
|  0.2% |  14.8ms |     3 |  4.9ms | 11.5ms | `WeakTables`               |
|  0.1% |  11.5ms |     7 |  1.6ms |  2.2ms | `PruneFreeLists`           |
|  0.1% |   8.0ms |     4 |  2.0ms |  3.2ms | `StartIncrementalCompact`  |
|  0.1% |   6.7ms |     8 |  0.8ms |  4.0ms | `ForwardStoreBuffer`       |
| <0.1% |   3.2ms |    12 |  0.3ms |  0.8ms | `ProcessDeferredMarking`   |
| <0.1% |   3.1ms |    21 |  0.1ms |  1.5ms | `Epilogue`                 |
| <0.1% |   2.5ms |     8 |  0.3ms |  1.1ms | `Evacuate`                 |
| <0.1% |   2.4ms |     9 |  0.3ms |  0.9ms | `SweepExecutable`          |
| <0.1% |   2.3ms |     8 |  0.3ms |  0.6ms | `ProcessIsolateGroupRoots` |
| <0.1% |   2.2ms |     8 |  0.3ms |  1.0ms | `ForwardNewSpace`          |
| <0.1% |   2.0ms |     2 |  1.0ms |  1.4ms | `SweepNew`                 |
| <0.1% |   1.7ms |     4 |  0.4ms |  0.5ms | `ProcessWeakTables`        |

##### Other

|     % |    Time | Count |    Mean |     Max | Span                               |
| ----: | ------: | ----: | ------: | ------: | ---------------------------------- |
|  8.0% | 664.3ms |     1 | 664.3ms | 664.3ms | `CreateIsolateGroupAndSetupHelper` |
|  4.6% | 385.0ms |     6 |  64.2ms | 347.0ms | `InitializeIsolate`                |
|  4.0% | 337.0ms |     2 | 168.5ms | 302.1ms | `ReadProgramSnapshot`              |
|  3.4% | 285.1ms |     2 | 142.5ms | 259.4ms | `ReadFill`                         |
|  2.2% | 185.8ms |     1 | 185.8ms | 185.8ms | `LoadKernel`                       |
|  1.8% | 152.5ms |   644 |   0.2ms |  11.6ms | `FinishClassLoading`               |
|  0.7% |  62.1ms |     1 |  62.1ms |  62.1ms | `ServiceIsolateStartup`            |
|  0.7% |  61.7ms |     8 |   7.7ms |  57.7ms | `HandleOOBMessage`                 |
|  0.6% |  51.7ms |     1 |  51.7ms |  51.7ms | `DFE::ReadScript`                  |
|  0.3% |  28.5ms |    71 |   0.4ms |   9.0ms | `FinishTopLevelClassLoading`       |
|  0.3% |  27.3ms |     2 |  13.6ms |  26.6ms | `ReadAlloc`                        |
| <0.1% |   4.1ms |     2 |   2.1ms |   2.9ms | `PostLoad`                         |
| <0.1% |   1.6ms |    14 |   0.1ms |   1.1ms | `CopyMutableObjectGraph`           |
| <0.1% |   0.8ms |     7 |   0.1ms |   0.8ms | `ProcessPendingClasses`            |
| <0.1% |   0.3ms |     1 |   0.3ms |   0.3ms | `Dart::Init`                       |
| <0.1% |   4.0µs |     4 |   1.0µs |   1.0µs | `ValidateMessageObject`            |
| <0.1% |   3.0µs |     2 |   1.5µs |   2.0µs | `Object::Init`                     |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `HandleMessage`

|     % |    Time | Count |   Mean |     Max | Attribute     | Value                          |
| ----: | ------: | ----: | -----: | ------: | ------------- | ------------------------------ |
| 97.6% |  24.88s |     4 |  6.22s |   7.36s | `isolateName` | `_RemoteRunner._remoteExecute` |
|  1.3% | 327.3ms |    13 | 25.2ms | 253.7ms | `isolateName` | `main`                         |
|  1.1% | 276.6ms |    14 | 19.8ms | 208.2ms | `isolateName` | `vm-service`                   |

##### `CompileFunctionOptimizedBackground`

|     % |    Time | Count |    Mean |     Max | Attribute  | Value                                                                 |
| ----: | ------: | ----: | ------: | ------: | ---------- | --------------------------------------------------------------------- |
| 12.8% | 790.5ms |     5 | 158.1ms | 674.4ms | `function` | `_EvaluateVisitor.visitBinaryOperationExpression_<anonymous closure>` |
|  6.1% | 376.9ms |     2 | 188.4ms | 253.3ms | `function` | `StylesheetParser._expression`                                        |
|  3.8% | 237.2ms |     1 | 237.2ms | 237.2ms | `function` | `_EvaluateVisitor.visitFunctionExpression`                            |
|  2.4% | 145.4ms |     2 |  72.7ms |  89.1ms | `function` | `StylesheetParser._argumentInvocation`                                |
|  2.3% | 140.1ms |     3 |  46.7ms | 112.1ms | `function` | `Parser._identifierBody`                                              |

##### `CompileFunction`

|    % |    Time | Count |   Mean |     Max | Attribute  | Value                                            |
| ---: | ------: | ----: | -----: | ------: | ---------- | ------------------------------------------------ |
| 8.8% | 338.1ms |     4 | 84.5ms | 141.0ms | `function` | `StylesheetParser._expression`                   |
| 3.4% | 129.2ms |     4 | 32.3ms |  54.4ms | `function` | `Object.hash`                                    |
| 3.3% | 126.1ms |     3 | 42.0ms |  44.4ms | `function` | `StylesheetParser.almostAnyValue`                |
| 2.4% |  93.8ms |    10 |  9.4ms |  24.6ms | `function` | `::.init_module`                                 |
| 2.3% |  86.9ms |     1 | 86.9ms |  86.9ms | `function` | `StylesheetParser._interpolatedDeclarationValue` |

##### `CollectNewGeneration`

|      % |    Time | Count |   Mean |    Max | Attribute | Value       |
| -----: | ------: | ----: | -----: | -----: | --------- | ----------- |
| 100.0% | 407.7ms |    21 | 19.4ms | 65.0ms | `cause`   | `new space` |

##### `InitializeIsolate`

|     % |    Time | Count |    Mean |     Max | Attribute     | Value                          |
| ----: | ------: | ----: | ------: | ------: | ------------- | ------------------------------ |
| 90.1% | 347.0ms |     1 | 347.0ms | 347.0ms | `isolateName` | `main`                         |
|  9.8% |  37.8ms |     1 |  37.8ms |  37.8ms | `isolateName` | `vm-service`                   |
| <0.1% |   0.2ms |     4 |  45.8µs |   0.1ms | `isolateName` | `_RemoteRunner._remoteExecute` |

##### `FinalizeClass`

|    % |   Time | Count |   Mean |    Max | Attribute | Value                                                                                 |
| ---: | -----: | ----: | -----: | -----: | --------- | ------------------------------------------------------------------------------------- |
| 5.0% | 12.7ms |     1 | 12.7ms | 12.7ms | `class`   | `Library:'package:collection/src/iterable_extensions.dart' Class: ::`                 |
| 4.7% | 11.8ms |     1 | 11.8ms | 11.8ms | `class`   | `Library:'package:stream_channel/src/guarantee_channel.dart' Class: GuaranteeChannel` |
| 4.6% | 11.7ms |     1 | 11.7ms | 11.7ms | `class`   | `Library:'package:stream_channel/stream_channel.dart' Class: StreamChannelMixin`      |
| 4.0% | 10.1ms |     1 | 10.1ms | 10.1ms | `class`   | `Library:'dart:io' Class: _NativeSocket`                                              |
| 3.9% | 10.0ms |     1 | 10.0ms | 10.0ms | `class`   | `Library:'package:sass/src/async_import_cache.dart' Class: AsyncImportCache`          |

##### `CollectOldGeneration`

|      % |   Time | Count |   Mean |    Max | Attribute | Value      |
| -----: | -----: | ----: | -----: | -----: | --------- | ---------- |
| 100.0% | 81.1ms |     4 | 20.3ms | 51.7ms | `cause`   | `finalize` |

##### `HandleOOBMessage`

|      % |   Time | Count |  Mean |    Max | Attribute     | Value  |
| -----: | -----: | ----: | ----: | -----: | ------------- | ------ |
| 100.0% | 61.7ms |     8 | 7.7ms | 57.7ms | `isolateName` | `main` |

##### `AllocateFinalizeClass`

|     % |  Time | Count |  Mean |   Max | Attribute | Value                                                                                        |
| ----: | ----: | ----: | ----: | ----: | --------- | -------------------------------------------------------------------------------------------- |
| 43.8% | 7.4ms |     1 | 7.4ms | 7.4ms | `class`   | `Library:'package:sass/src/ast/sass/expression/selector.dart' Class: SelectorExpression`     |
| 40.7% | 6.9ms |     1 | 6.9ms | 6.9ms | `class`   | `Library:'package:sass/src/ast/css/modifiable/at_rule.dart' Class: ModifiableCssAtRule`      |
|  1.8% | 0.3ms |     1 | 0.3ms | 0.3ms | `class`   | `Library:'package:sass/src/ast/css/media_query.dart' Class: MediaQuerySuccessfulMergeResult` |
|  0.5% | 0.1ms |     1 | 0.1ms | 0.1ms | `class`   | `Library:'package:source_span/src/file.dart' Class: _FileSpan`                               |
|  0.4% | 0.1ms |     1 | 0.1ms | 0.1ms | `class`   | `Library:'package:sass/src/logger/stderr.dart' Class: StderrLogger`                          |

##### `CompileFunctionOptimizedOSR`

|     % |  Time | Count |  Mean |   Max | Attribute  | Value                      |
| ----: | ----: | ----: | ----: | ----: | ---------- | -------------------------- |
| 78.2% | 7.6ms |     1 | 7.6ms | 7.6ms | `function` | `_Utf8Encoder._fillBuffer` |
| 21.8% | 2.1ms |     1 | 2.1ms | 2.1ms | `function` | `ListBase.any`             |

##### `Deoptimize`

|     % |  Time | Count |   Mean |   Max | Attribute  | Value                                                                           |
| ----: | ----: | ----: | -----: | ----: | ---------- | ------------------------------------------------------------------------------- |
| 44.7% | 3.8ms |    11 |  0.3ms | 3.4ms | `reason`   | `AtCall`                                                                        |
| 20.9% | 1.8ms |     1 |  1.8ms | 1.8ms | `reason`   | `BinaryDoubleOp`                                                                |
| 12.6% | 1.1ms |     6 |  0.2ms | 1.0ms | `reason`   | `TestCids`                                                                      |
| 11.3% | 1.0ms |     6 |  0.2ms | 0.6ms | `reason`   | `PolymorphicInstanceCallTestFail`                                               |
|  8.0% | 0.7ms |    33 | 20.5µs | 0.1ms | `reason`   | `CheckClass`                                                                    |
| 41.3% | 3.5ms |     3 |  1.2ms | 3.4ms | `function` | `StylesheetParser._expression`                                                  |
| 20.9% | 1.8ms |     1 |  1.8ms | 1.8ms | `function` | `fuzzyEquals`                                                                   |
| 11.8% | 1.0ms |     2 |  0.5ms | 1.0ms | `function` | `_EvaluateVisitor.visitStringExpression`                                        |
|  6.6% | 0.6ms |     1 |  0.6ms | 0.6ms | `function` | `__Set&_LinkedHashBase&SetMixin&_HashBase&_OperatorEqualsAndHashCode._hashCode` |
|  4.4% | 0.4ms |     2 |  0.2ms | 0.4ms | `function` | `ListIterator.moveNext`                                                         |

#### Attribute amounts

Attribute amounts with the largest contribution to each span's total time.

##### `CollectNewGeneration`

|      % |    Time | Count | Attribute   |   Total |     Mean |      Max |
| -----: | ------: | ----: | ----------- | ------: | -------: | -------: |
| 100.0% | 407.7ms |    21 | `reclaimed` | 513 MiB | 24.4 MiB | 30.4 MiB |

##### `CollectOldGeneration`

|      % |   Time | Count | Attribute   |    Total |     Mean |      Max |
| -----: | -----: | ----: | ----------- | -------: | -------: | -------: |
| 100.0% | 81.1ms |     4 | `reclaimed` | 38.7 MiB | 9.68 MiB | 18.5 MiB |

##### `Evacuate`

|      % |  Time | Count | Attribute   |    Total |    Mean |     Max |
| -----: | ----: | ----: | ----------- | -------: | ------: | ------: |
| 100.0% | 2.5ms |     8 | `evacuated` | 1.06 MiB | 136 KiB | 548 KiB |

##### `CopyMutableObjectGraph`

|      % |  Time | Count | Attribute   |    Total |     Mean |      Max |
| -----: | ----: | ----: | ----------- | -------: | -------: | -------: |
| 100.0% | 1.6ms |    14 | `allocated` | 33.3 KiB | 2.38 KiB | 8.31 KiB |

#### Threads

Threads with the largest contribution to each span's total time.

##### `HandleMessage`

|      % |   Time | Count |    Mean |   Max | Thread       |
| -----: | -----: | ----: | ------: | ----: | ------------ |
| 100.0% | 25.48s |    31 | 821.9ms | 7.36s | `DartWorker` |

##### `CompileFunctionOptimizedBackground`

|      % |  Time | Count |  Mean |     Max | Thread       |
| -----: | ----: | ----: | ----: | ------: | ------------ |
| 100.0% | 6.18s |   924 | 6.7ms | 674.4ms | `DartWorker` |

##### `CompileFunction`

|     % |   Time | Count |  Mean |     Max | Thread            |
| ----: | -----: | ----: | ----: | ------: | ----------------- |
| 98.3% |  3.78s | 4,340 | 0.9ms | 141.0ms | `DartWorker`      |
|  1.7% | 67.0ms |   244 | 0.3ms |   7.4ms | `Dart_Initialize` |

##### `Scavenge`

|      % |  Time | Count |   Mean |    Max | Thread       |
| -----: | ----: | ----: | -----: | -----: | ------------ |
| 100.0% | 1.18s |    56 | 21.1ms | 64.6ms | `DartWorker` |

##### `CreateIsolateGroupAndSetupHelper`

|      % |    Time | Count |    Mean |     Max | Thread            |
| -----: | ------: | ----: | ------: | ------: | ----------------- |
| 100.0% | 664.3ms |     1 | 664.3ms | 664.3ms | `Dart_Initialize` |

##### `CollectNewGeneration`

|      % |    Time | Count |   Mean |    Max | Thread       |
| -----: | ------: | ----: | -----: | -----: | ------------ |
| 100.0% | 407.7ms |    21 | 19.4ms | 65.0ms | `DartWorker` |

##### `InitializeIsolate`

|     % |    Time | Count |    Mean |     Max | Thread            |
| ----: | ------: | ----: | ------: | ------: | ----------------- |
| 90.1% | 347.0ms |     1 | 347.0ms | 347.0ms | `Dart_Initialize` |
|  9.9% |  38.0ms |     5 |   7.6ms |  37.8ms | `DartWorker`      |

##### `ReadProgramSnapshot`

|     % |    Time | Count |    Mean |     Max | Thread            |
| ----: | ------: | ----: | ------: | ------: | ----------------- |
| 89.6% | 302.1ms |     1 | 302.1ms | 302.1ms | `Dart_Initialize` |
| 10.4% |  34.9ms |     1 |  34.9ms |  34.9ms | `DartWorker`      |

##### `ReadFill`

|     % |    Time | Count |    Mean |     Max | Thread            |
| ----: | ------: | ----: | ------: | ------: | ----------------- |
| 91.0% | 259.4ms |     1 | 259.4ms | 259.4ms | `Dart_Initialize` |
|  9.0% |  25.7ms |     1 |  25.7ms |  25.7ms | `DartWorker`      |

##### `FinalizeClass`

|     % |    Time | Count |  Mean |    Max | Thread            |
| ----: | ------: | ----: | ----: | -----: | ----------------- |
| 88.3% | 224.1ms |   665 | 0.3ms | 12.7ms | `DartWorker`      |
| 11.7% |  29.8ms |    50 | 0.6ms |  6.7ms | `Dart_Initialize` |

##### `ConcurrentMark`

|      % |    Time | Count |   Mean |    Max | Thread       |
| -----: | ------: | ----: | -----: | -----: | ------------ |
| 100.0% | 196.0ms |    12 | 16.3ms | 30.8ms | `DartWorker` |

##### `LoadKernel`

|      % |    Time | Count |    Mean |     Max | Thread            |
| -----: | ------: | ----: | ------: | ------: | ----------------- |
| 100.0% | 185.8ms |     1 | 185.8ms | 185.8ms | `Dart_Initialize` |

##### `FinishClassLoading`

|     % |    Time | Count |  Mean |    Max | Thread            |
| ----: | ------: | ----: | ----: | -----: | ----------------- |
| 87.8% | 133.9ms |   600 | 0.2ms | 11.6ms | `DartWorker`      |
| 12.2% |  18.6ms |    44 | 0.4ms |  6.7ms | `Dart_Initialize` |

##### `CollectOldGeneration`

|      % |   Time | Count |   Mean |    Max | Thread       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 81.1ms |     4 | 20.3ms | 51.7ms | `DartWorker` |

##### `ParallelMark`

|      % |   Time | Count |   Mean |    Max | Thread       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 66.0ms |     6 | 11.0ms | 23.6ms | `DartWorker` |

##### `ServiceIsolateStartup`

|      % |   Time | Count |   Mean |    Max | Thread       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 62.1ms |     1 | 62.1ms | 62.1ms | `DartWorker` |

##### `HandleOOBMessage`

|      % |   Time | Count |  Mean |    Max | Thread       |
| -----: | -----: | ----: | ----: | -----: | ------------ |
| 100.0% | 61.7ms |     8 | 7.7ms | 57.7ms | `DartWorker` |

##### `DFE::ReadScript`

|      % |   Time | Count |   Mean |    Max | Thread            |
| -----: | -----: | ----: | -----: | -----: | ----------------- |
| 100.0% | 51.7ms |     1 | 51.7ms | 51.7ms | `Dart_Initialize` |

##### `FinishIncrementalCompact`

|      % |   Time | Count |   Mean |    Max | Thread       |
| -----: | -----: | ----: | -----: | -----: | ------------ |
| 100.0% | 40.5ms |     4 | 10.1ms | 26.8ms | `DartWorker` |

##### `Sweep`

|      % |   Time | Count |  Mean |    Max | Thread       |
| -----: | -----: | ----: | ----: | -----: | ------------ |
| 100.0% | 33.9ms |    10 | 3.4ms | 12.0ms | `DartWorker` |

##### `FinishTopLevelClassLoading`

|     % |   Time | Count |  Mean |   Max | Thread            |
| ----: | -----: | ----: | ----: | ----: | ----------------- |
| 69.5% | 19.8ms |    65 | 0.3ms | 9.0ms | `DartWorker`      |
| 30.5% |  8.7ms |     6 | 1.4ms | 4.0ms | `Dart_Initialize` |

##### `IterateStoreBuffers`

|      % |   Time | Count |  Mean |   Max | Thread       |
| -----: | -----: | ----: | ----: | ----: | ------------ |
| 100.0% | 28.5ms |    56 | 0.5ms | 7.0ms | `DartWorker` |

##### `IterateIsolateRoots`

|      % |   Time | Count |  Mean |   Max | Thread       |
| -----: | -----: | ----: | ----: | ----: | ------------ |
| 100.0% | 28.1ms |    21 | 1.3ms | 9.5ms | `DartWorker` |

##### `ReadAlloc`

|     % |   Time | Count |   Mean |    Max | Thread            |
| ----: | -----: | ----: | -----: | -----: | ----------------- |
| 97.6% | 26.6ms |     1 | 26.6ms | 26.6ms | `Dart_Initialize` |
|  2.4% |  0.6ms |     1 |  0.6ms |  0.6ms | `DartWorker`      |

##### `ConcurrentSweep`

|      % |   Time | Count |  Mean |    Max | Thread       |
| -----: | -----: | ----: | ----: | -----: | ------------ |
| 100.0% | 22.7ms |     4 | 5.7ms | 10.8ms | `DartWorker` |

##### `AllocateFinalizeClass`

|     % |   Time | Count |   Mean |    Max | Thread            |
| ----: | -----: | ----: | -----: | -----: | ----------------- |
| 99.6% | 16.8ms |   409 | 41.2µs |  7.4ms | `DartWorker`      |
|  0.4% |  0.1ms |    16 |  4.4µs | 11.0µs | `Dart_Initialize` |

##### `WeakTables`

|      % |   Time | Count |  Mean |    Max | Thread       |
| -----: | -----: | ----: | ----: | -----: | ------------ |
| 100.0% | 14.8ms |     3 | 4.9ms | 11.5ms | `DartWorker` |

##### `PruneFreeLists`

|      % |   Time | Count |  Mean |   Max | Thread       |
| -----: | -----: | ----: | ----: | ----: | ------------ |
| 100.0% | 11.5ms |     7 | 1.6ms | 2.2ms | `DartWorker` |

##### `CompileFunctionOptimizedOSR`

|      % |  Time | Count |  Mean |   Max | Thread       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 9.8ms |     2 | 4.9ms | 7.6ms | `DartWorker` |

##### `Deoptimize`

|      % |  Time | Count |  Mean |   Max | Thread       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 8.4ms |    61 | 0.1ms | 3.4ms | `DartWorker` |

##### `StartIncrementalCompact`

|      % |  Time | Count |  Mean |   Max | Thread       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 8.0ms |     4 | 2.0ms | 3.2ms | `DartWorker` |

##### `ForwardStoreBuffer`

|      % |  Time | Count |  Mean |   Max | Thread       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 6.7ms |     8 | 0.8ms | 4.0ms | `DartWorker` |

##### `PostLoad`

|     % |  Time | Count |  Mean |   Max | Thread            |
| ----: | ----: | ----: | ----: | ----: | ----------------- |
| 69.1% | 2.9ms |     1 | 2.9ms | 2.9ms | `DartWorker`      |
| 30.9% | 1.3ms |     1 | 1.3ms | 1.3ms | `Dart_Initialize` |

##### `ProcessDeferredMarking`

|      % |  Time | Count |  Mean |   Max | Thread       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 3.2ms |    12 | 0.3ms | 0.8ms | `DartWorker` |

##### `Epilogue`

|      % |  Time | Count |  Mean |   Max | Thread       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 3.1ms |    21 | 0.1ms | 1.5ms | `DartWorker` |

##### `Evacuate`

|      % |  Time | Count |  Mean |   Max | Thread       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 2.5ms |     8 | 0.3ms | 1.1ms | `DartWorker` |

##### `SweepExecutable`

|      % |  Time | Count |  Mean |   Max | Thread       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 2.4ms |     9 | 0.3ms | 0.9ms | `DartWorker` |

##### `ProcessIsolateGroupRoots`

|      % |  Time | Count |  Mean |   Max | Thread       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 2.3ms |     8 | 0.3ms | 0.6ms | `DartWorker` |

##### `ForwardNewSpace`

|      % |  Time | Count |  Mean |   Max | Thread       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 2.2ms |     8 | 0.3ms | 1.0ms | `DartWorker` |

##### `SweepNew`

|      % |  Time | Count |  Mean |   Max | Thread       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 2.0ms |     2 | 1.0ms | 1.4ms | `DartWorker` |

##### `ProcessWeakTables`

|      % |  Time | Count |  Mean |   Max | Thread       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 1.7ms |     4 | 0.4ms | 0.5ms | `DartWorker` |

##### `CopyMutableObjectGraph`

|     % |  Time | Count |  Mean |   Max | Thread            |
| ----: | ----: | ----: | ----: | ----: | ----------------- |
| 99.9% | 1.6ms |    13 | 0.1ms | 1.1ms | `DartWorker`      |
|  0.1% | 2.0µs |     1 | 2.0µs | 2.0µs | `Dart_Initialize` |

##### `ProcessPendingClasses`

|     % |  Time | Count |  Mean |   Max | Thread            |
| ----: | ----: | ----: | ----: | ----: | ----------------- |
| 99.2% | 0.8ms |     2 | 0.4ms | 0.8ms | `Dart_Initialize` |
|  0.8% | 6.0µs |     5 | 1.2µs | 4.0µs | `DartWorker`      |

##### `Dart::Init`

|      % |  Time | Count |  Mean |   Max | Thread            |
| -----: | ----: | ----: | ----: | ----: | ----------------- |
| 100.0% | 0.3ms |     1 | 0.3ms | 0.3ms | `Dart_Initialize` |

##### `ValidateMessageObject`

|      % |  Time | Count |  Mean |   Max | Thread       |
| -----: | ----: | ----: | ----: | ----: | ------------ |
| 100.0% | 4.0µs |     4 | 1.0µs | 1.0µs | `DartWorker` |

##### `Object::Init`

|     % |  Time | Count |  Mean |   Max | Thread            |
| ----: | ----: | ----: | ----: | ----: | ----------------- |
| 66.7% | 2.0µs |     1 | 2.0µs | 2.0µs | `Dart_Initialize` |
| 33.3% | 1.0µs |     1 | 1.0µs | 1.0µs | `DartWorker`      |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `CompileFunction`

|     % |   Time | Count |  Mean |     Max | Parent                             |
| ----: | -----: | ----: | ----: | ------: | ---------------------------------- |
| 98.2% |  3.78s | 4,319 | 0.9ms | 141.0ms | `HandleMessage`                    |
|  1.6% | 61.8ms |   194 | 0.3ms |   7.4ms | `CreateIsolateGroupAndSetupHelper` |
|  0.1% |  2.4ms |    20 | 0.1ms |   0.9ms | `ServiceIsolateStartup`            |

##### `Scavenge`

|     % |    Time | Count |   Mean |    Max | Parent                               |
| ----: | ------: | ----: | -----: | -----: | ------------------------------------ |
| 38.9% | 459.3ms |    16 | 28.7ms | 63.9ms | `HandleMessage`                      |
| 32.7% | 385.8ms |    21 | 18.4ms | 64.6ms | `CollectNewGeneration`               |
| 20.3% | 239.9ms |    12 | 20.0ms | 50.3ms | `CompileFunctionOptimizedBackground` |
|  0.5% |   5.3ms |     1 |  5.3ms |  5.3ms | `CompileFunction`                    |

##### `CollectNewGeneration`

|      % |    Time | Count |   Mean |    Max | Parent          |
| -----: | ------: | ----: | -----: | -----: | --------------- |
| 100.0% | 407.7ms |    21 | 19.4ms | 65.0ms | `HandleMessage` |

##### `InitializeIsolate`

|     % |    Time | Count |    Mean |     Max | Parent                             |
| ----: | ------: | ----: | ------: | ------: | ---------------------------------- |
| 90.1% | 347.0ms |     1 | 347.0ms | 347.0ms | `CreateIsolateGroupAndSetupHelper` |
|  9.8% |  37.8ms |     1 |  37.8ms |  37.8ms | `ServiceIsolateStartup`            |

##### `ReadProgramSnapshot`

|      % |    Time | Count |    Mean |     Max | Parent              |
| -----: | ------: | ----: | ------: | ------: | ------------------- |
| 100.0% | 337.0ms |     2 | 168.5ms | 302.1ms | `InitializeIsolate` |

##### `ReadFill`

|      % |    Time | Count |    Mean |     Max | Parent                |
| -----: | ------: | ----: | ------: | ------: | --------------------- |
| 100.0% | 285.1ms |     2 | 142.5ms | 259.4ms | `ReadProgramSnapshot` |

##### `FinalizeClass`

|     % |    Time | Count |  Mean |    Max | Parent                             |
| ----: | ------: | ----: | ----: | -----: | ---------------------------------- |
| 96.1% | 244.0ms |   600 | 0.4ms | 12.7ms | `CompileFunction`                  |
| 15.9% |  40.3ms |   103 | 0.4ms | 11.7ms | `FinalizeClass`                    |
|  3.8% |   9.6ms |     9 | 1.1ms |  4.0ms | `CreateIsolateGroupAndSetupHelper` |
|  0.1% |   0.2ms |     2 | 0.1ms |  0.2ms | `HandleMessage`                    |

##### `ConcurrentMark`

|    % |  Time | Count |  Mean |   Max | Parent                   |
| ---: | ----: | ----: | ----: | ----: | ------------------------ |
| 0.6% | 1.2ms |     4 | 0.3ms | 0.4ms | `StartConcurrentMarking` |

##### `LoadKernel`

|      % |    Time | Count |    Mean |     Max | Parent                             |
| -----: | ------: | ----: | ------: | ------: | ---------------------------------- |
| 100.0% | 185.8ms |     1 | 185.8ms | 185.8ms | `CreateIsolateGroupAndSetupHelper` |

##### `FinishClassLoading`

|      % |    Time | Count |  Mean |    Max | Parent          |
| -----: | ------: | ----: | ----: | -----: | --------------- |
| 100.0% | 152.5ms |   644 | 0.2ms | 11.6ms | `FinalizeClass` |

##### `CollectOldGeneration`

|     % |   Time | Count |   Mean |    Max | Parent                               |
| ----: | -----: | ----: | -----: | -----: | ------------------------------------ |
| 67.7% | 54.9ms |     2 | 27.5ms | 51.7ms | `HandleOOBMessage`                   |
| 23.8% | 19.3ms |     1 | 19.3ms | 19.3ms | `HandleMessage`                      |
|  8.5% |  6.9ms |     1 |  6.9ms |  6.9ms | `CompileFunctionOptimizedBackground` |

##### `ParallelMark`

|     % |   Time | Count |   Mean |    Max | Parent                               |
| ----: | -----: | ----: | -----: | -----: | ------------------------------------ |
| 54.2% | 35.8ms |     4 |  8.9ms | 23.6ms | `CollectOldGeneration`               |
| 33.8% | 22.3ms |     1 | 22.3ms | 22.3ms | `CompileFunctionOptimizedBackground` |
| 12.0% |  7.9ms |     1 |  7.9ms |  7.9ms | `HandleMessage`                      |

##### `HandleOOBMessage`

|    % | Time | Count | Mean | Max | Parent             |
| ---: | ---: | ----: | ---: | --: | ------------------ |
| 0.0% |  0ms |     1 |  0ms | 0ms | `HandleOOBMessage` |

##### `DFE::ReadScript`

|      % |   Time | Count |   Mean |    Max | Parent                             |
| -----: | -----: | ----: | -----: | -----: | ---------------------------------- |
| 100.0% | 51.7ms |     1 | 51.7ms | 51.7ms | `CreateIsolateGroupAndSetupHelper` |

##### `FinishIncrementalCompact`

|      % |   Time | Count |   Mean |    Max | Parent                 |
| -----: | -----: | ----: | -----: | -----: | ---------------------- |
| 100.0% | 40.5ms |     4 | 10.1ms | 26.8ms | `CollectOldGeneration` |

##### `Sweep`

|     % |   Time | Count |   Mean |    Max | Parent                               |
| ----: | -----: | ----: | -----: | -----: | ------------------------------------ |
| 62.9% | 21.3ms |     4 |  5.3ms | 10.3ms | `ConcurrentSweep`                    |
| 36.8% | 12.5ms |     3 |  4.2ms | 12.0ms | `HandleMessage`                      |
|  0.3% |  0.1ms |     3 | 35.3µs | 37.0µs | `CompileFunctionOptimizedBackground` |

##### `FinishTopLevelClassLoading`

|      % |   Time | Count |  Mean |   Max | Parent          |
| -----: | -----: | ----: | ----: | ----: | --------------- |
| 100.0% | 28.5ms |    71 | 0.4ms | 9.0ms | `FinalizeClass` |

##### `IterateStoreBuffers`

|      % |   Time | Count |  Mean |   Max | Parent                   |
| -----: | -----: | ----: | ----: | ----: | ------------------------ |
| 100.0% | 28.5ms |    41 | 0.7ms | 7.0ms | `Scavenge`               |
|   0.0% |    0ms |    15 |   0ms |   0ms | `IterateRememberedCards` |

##### `IterateIsolateRoots`

|      % |   Time | Count |  Mean |   Max | Parent     |
| -----: | -----: | ----: | ----: | ----: | ---------- |
| 100.0% | 28.1ms |    21 | 1.3ms | 9.5ms | `Scavenge` |

##### `ReadAlloc`

|      % |   Time | Count |   Mean |    Max | Parent                |
| -----: | -----: | ----: | -----: | -----: | --------------------- |
| 100.0% | 27.3ms |     2 | 13.6ms | 26.6ms | `ReadProgramSnapshot` |

##### `AllocateFinalizeClass`

|     % |   Time | Count |   Mean |    Max | Parent                               |
| ----: | -----: | ----: | -----: | -----: | ------------------------------------ |
| 99.8% | 16.9ms |   418 | 40.4µs |  7.4ms | `CompileFunction`                    |
|  0.1% | 14.0µs |     2 |  7.0µs | 10.0µs | `CompileFunctionOptimizedBackground` |
|  0.1% |  9.0µs |     3 |  3.0µs |  4.0µs | `HandleMessage`                      |
| <0.1% |  5.0µs |     2 |  2.5µs |  3.0µs | `CreateIsolateGroupAndSetupHelper`   |

##### `WeakTables`

|      % |   Time | Count |  Mean |    Max | Parent                     |
| -----: | -----: | ----: | ----: | -----: | -------------------------- |
| 100.0% | 14.8ms |     3 | 4.9ms | 11.5ms | `FinishIncrementalCompact` |

##### `PruneFreeLists`

|     % |  Time | Count |  Mean |   Max | Parent                               |
| ----: | ----: | ----: | ----: | ----: | ------------------------------------ |
| 48.3% | 5.5ms |     3 | 1.8ms | 2.2ms | `StartIncrementalCompact`            |
| 37.4% | 4.3ms |     3 | 1.4ms | 1.4ms | `CompileFunctionOptimizedBackground` |
| 14.3% | 1.6ms |     1 | 1.6ms | 1.6ms | `HandleMessage`                      |

##### `CompileFunctionOptimizedOSR`

|      % |  Time | Count |  Mean |   Max | Parent          |
| -----: | ----: | ----: | ----: | ----: | --------------- |
| 100.0% | 9.8ms |     2 | 4.9ms | 7.6ms | `HandleMessage` |

##### `Deoptimize`

|      % |  Time | Count |  Mean |   Max | Parent          |
| -----: | ----: | ----: | ----: | ----: | --------------- |
| 100.0% | 8.4ms |    61 | 0.1ms | 3.4ms | `HandleMessage` |

##### `StartIncrementalCompact`

|      % |  Time | Count |  Mean |   Max | Parent                   |
| -----: | ----: | ----: | ----: | ----: | ------------------------ |
| 100.0% | 8.0ms |     4 | 2.0ms | 3.2ms | `StartConcurrentMarking` |

##### `ForwardStoreBuffer`

|     % |  Time | Count |  Mean |   Max | Parent                               |
| ----: | ----: | ----: | ----: | ----: | ------------------------------------ |
| 59.7% | 4.0ms |     2 | 2.0ms | 4.0ms | `HandleMessage`                      |
| 40.3% | 2.7ms |     3 | 0.9ms | 1.6ms | `FinishIncrementalCompact`           |
|  0.0% |   0ms |     2 |   0ms |   0ms | `ForwardRememberedCards`             |
|  0.0% |   0ms |     1 |   0ms |   0ms | `CompileFunctionOptimizedBackground` |

##### `PostLoad`

|      % |  Time | Count |  Mean |   Max | Parent                |
| -----: | ----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 4.1ms |     2 | 2.1ms | 2.9ms | `ReadProgramSnapshot` |

##### `ProcessDeferredMarking`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 3.2ms |    12 | 0.3ms | 0.8ms | `ParallelMark` |

##### `Epilogue`

|      % |  Time | Count |  Mean |   Max | Parent                 |
| -----: | ----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 3.1ms |    21 | 0.1ms | 1.5ms | `CollectNewGeneration` |

##### `Evacuate`

|     % |  Time | Count |  Mean |   Max | Parent                               |
| ----: | ----: | ----: | ----: | ----: | ------------------------------------ |
| 65.2% | 1.6ms |     3 | 0.5ms | 1.1ms | `FinishIncrementalCompact`           |
| 18.7% | 0.5ms |     2 | 0.2ms | 0.5ms | `CompileFunctionOptimizedBackground` |
| 16.1% | 0.4ms |     3 | 0.1ms | 0.4ms | `HandleMessage`                      |

##### `SweepExecutable`

|      % |  Time | Count |  Mean |   Max | Parent                               |
| -----: | ----: | ----: | ----: | ----: | ------------------------------------ |
| 100.0% | 2.4ms |     4 | 0.6ms | 0.9ms | `CollectOldGeneration`               |
|  <0.1% | 1.0µs |     2 | 0.5µs | 1.0µs | `CompileFunctionOptimizedBackground` |
|   0.0% |   0ms |     2 |   0ms |   0ms | `HandleMessage`                      |
|   0.0% |   0ms |     1 |   0ms |   0ms | `SweepNew`                           |

##### `ProcessIsolateGroupRoots`

|     % |  Time | Count |  Mean |   Max | Parent           |
| ----: | ----: | ----: | ----: | ----: | ---------------- |
| 52.4% | 1.2ms |     4 | 0.3ms | 0.4ms | `ConcurrentMark` |
| 47.6% | 1.1ms |     4 | 0.3ms | 0.6ms | `ParallelMark`   |

##### `ForwardNewSpace`

|      % |  Time | Count |  Mean |   Max | Parent                     |
| -----: | ----: | ----: | ----: | ----: | -------------------------- |
| 100.0% | 2.2ms |     3 | 0.7ms | 1.0ms | `FinishIncrementalCompact` |
|  <0.1% | 1.0µs |     1 | 1.0µs | 1.0µs | `HandleMessage`            |
|   0.0% |   0ms |     4 |   0ms |   0ms | `ForwardRememberedCards`   |

##### `SweepNew`

|     % |  Time | Count |  Mean |   Max | Parent                 |
| ----: | ----: | ----: | ----: | ----: | ---------------------- |
| 68.0% | 1.4ms |     1 | 1.4ms | 1.4ms | `HandleMessage`        |
| 32.0% | 0.6ms |     1 | 0.6ms | 0.6ms | `CollectOldGeneration` |

##### `ProcessWeakTables`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 1.7ms |     4 | 0.4ms | 0.5ms | `ParallelMark` |

##### `CopyMutableObjectGraph`

|     % |  Time | Count |  Mean |   Max | Parent                  |
| ----: | ----: | ----: | ----: | ----: | ----------------------- |
| 98.4% | 1.6ms |     8 | 0.2ms | 1.1ms | `HandleMessage`         |
|  0.2% | 3.0µs |     1 | 3.0µs | 3.0µs | `ServiceIsolateStartup` |

##### `ProcessPendingClasses`

|     % |  Time | Count |  Mean |   Max | Parent                             |
| ----: | ----: | ----: | ----: | ----: | ---------------------------------- |
| 99.2% | 0.8ms |     1 | 0.8ms | 0.8ms | `LoadKernel`                       |
|  0.1% | 1.0µs |     1 | 1.0µs | 1.0µs | `ServiceIsolateStartup`            |
|  0.0% |   0ms |     1 |   0ms |   0ms | `CreateIsolateGroupAndSetupHelper` |

##### `ValidateMessageObject`

|      % |  Time | Count |  Mean |   Max | Parent          |
| -----: | ----: | ----: | ----: | ----: | --------------- |
| 100.0% | 4.0µs |     4 | 1.0µs | 1.0µs | `HandleMessage` |

##### `Object::Init`

|      % |  Time | Count |  Mean |   Max | Parent              |
| -----: | ----: | ----: | ----: | ----: | ------------------- |
| 100.0% | 3.0µs |     2 | 1.5µs | 2.0µs | `InitializeIsolate` |

#### Children

Child spans with the largest contribution to each span's total time.

##### `HandleMessage`

|     % |    Time | Count |   Mean |     Max | Child                  |
| ----: | ------: | ----: | -----: | ------: | ---------------------- |
| 14.8% |   3.78s | 4,319 |  0.9ms | 141.0ms | `CompileFunction`      |
|  1.8% | 459.3ms |    16 | 28.7ms |  63.9ms | `Scavenge`             |
|  1.6% | 407.7ms |    21 | 19.4ms |  65.0ms | `CollectNewGeneration` |
|  0.1% |  19.3ms |     1 | 19.3ms |  19.3ms | `CollectOldGeneration` |
| <0.1% |  12.5ms |     3 |  4.2ms |  12.0ms | `Sweep`                |

##### `CompileFunctionOptimizedBackground`

|     % |    Time | Count |   Mean |    Max | Child                  |
| ----: | ------: | ----: | -----: | -----: | ---------------------- |
|  3.9% | 239.9ms |    12 | 20.0ms | 50.3ms | `Scavenge`             |
|  0.4% |  22.3ms |     1 | 22.3ms | 22.3ms | `ParallelMark`         |
|  0.1% |   6.9ms |     1 |  6.9ms |  6.9ms | `CollectOldGeneration` |
|  0.1% |   4.3ms |     3 |  1.4ms |  1.4ms | `PruneFreeLists`       |
| <0.1% |   0.5ms |     2 |  0.2ms |  0.5ms | `Evacuate`             |

##### `CompileFunction`

|    % |    Time | Count |   Mean |    Max | Child                   |
| ---: | ------: | ----: | -----: | -----: | ----------------------- |
| 6.3% | 244.0ms |   600 |  0.4ms | 12.7ms | `FinalizeClass`         |
| 0.4% |  16.9ms |   418 | 40.4µs |  7.4ms | `AllocateFinalizeClass` |
| 0.1% |   5.3ms |     1 |  5.3ms |  5.3ms | `Scavenge`              |

##### `Scavenge`

|     % |   Time | Count |   Mean |    Max | Child                    |
| ----: | -----: | ----: | -----: | -----: | ------------------------ |
|  2.4% | 28.5ms |    41 |  0.7ms |  7.0ms | `IterateStoreBuffers`    |
|  2.4% | 28.1ms |    21 |  1.3ms |  9.5ms | `IterateIsolateRoots`    |
| <0.1% |  0.5ms |    21 | 22.1µs |  0.1ms | `MournWeakTables`        |
| <0.1% |  0.4ms |    56 |  7.3µs | 36.0µs | `IterateRememberedCards` |
| <0.1% |  0.1ms |    21 |  3.3µs | 25.0µs | `MournWeakHandles`       |

##### `CreateIsolateGroupAndSetupHelper`

|     % |    Time | Count |    Mean |     Max | Child               |
| ----: | ------: | ----: | ------: | ------: | ------------------- |
| 52.2% | 347.0ms |     1 | 347.0ms | 347.0ms | `InitializeIsolate` |
| 28.0% | 185.8ms |     1 | 185.8ms | 185.8ms | `LoadKernel`        |
|  9.3% |  61.8ms |   194 |   0.3ms |   7.4ms | `CompileFunction`   |
|  7.8% |  51.7ms |     1 |  51.7ms |  51.7ms | `DFE::ReadScript`   |
|  1.4% |   9.6ms |     9 |   1.1ms |   4.0ms | `FinalizeClass`     |

##### `CollectNewGeneration`

|     % |    Time | Count |   Mean |    Max | Child      |
| ----: | ------: | ----: | -----: | -----: | ---------- |
| 94.6% | 385.8ms |    21 | 18.4ms | 64.6ms | `Scavenge` |
|  0.8% |   3.1ms |    21 |  0.1ms |  1.5ms | `Epilogue` |
| <0.1% |   0.1ms |    21 |  6.0µs | 23.0µs | `Prologue` |

##### `InitializeIsolate`

|     % |    Time | Count |    Mean |     Max | Child                 |
| ----: | ------: | ----: | ------: | ------: | --------------------- |
| 87.5% | 337.0ms |     2 | 168.5ms | 302.1ms | `ReadProgramSnapshot` |
| <0.1% |   3.0µs |     2 |   1.5µs |   2.0µs | `Object::Init`        |

##### `ReadProgramSnapshot`

|     % |    Time | Count |    Mean |     Max | Child               |
| ----: | ------: | ----: | ------: | ------: | ------------------- |
| 84.6% | 285.1ms |     2 | 142.5ms | 259.4ms | `ReadFill`          |
|  8.1% |  27.3ms |     2 |  13.6ms |  26.6ms | `ReadAlloc`         |
|  1.2% |   4.1ms |     2 |   2.1ms |   2.9ms | `PostLoad`          |
| <0.1% |  22.0µs |     2 |  11.0µs |  16.0µs | `UpdateGrowthLimit` |

##### `FinalizeClass`

|     % |    Time | Count |  Mean |    Max | Child                        |
| ----: | ------: | ----: | ----: | -----: | ---------------------------- |
| 60.1% | 152.5ms |   644 | 0.2ms | 11.6ms | `FinishClassLoading`         |
| 15.9% |  40.3ms |   103 | 0.4ms | 11.7ms | `FinalizeClass`              |
| 11.2% |  28.5ms |    71 | 0.4ms |  9.0ms | `FinishTopLevelClassLoading` |

##### `ConcurrentMark`

|    % |  Time | Count |  Mean |   Max | Child                      |
| ---: | ----: | ----: | ----: | ----: | -------------------------- |
| 0.6% | 1.2ms |     4 | 0.3ms | 0.4ms | `ProcessIsolateGroupRoots` |

##### `LoadKernel`

|    % |  Time | Count |  Mean |   Max | Child                   |
| ---: | ----: | ----: | ----: | ----: | ----------------------- |
| 0.4% | 0.8ms |     1 | 0.8ms | 0.8ms | `ProcessPendingClasses` |

##### `CollectOldGeneration`

|     % |   Time | Count |   Mean |    Max | Child                      |
| ----: | -----: | ----: | -----: | -----: | -------------------------- |
| 49.9% | 40.5ms |     4 | 10.1ms | 26.8ms | `FinishIncrementalCompact` |
| 44.1% | 35.8ms |     4 |  8.9ms | 23.6ms | `ParallelMark`             |
|  2.9% |  2.4ms |     4 |  0.6ms |  0.9ms | `SweepExecutable`          |
|  0.8% |  0.6ms |     1 |  0.6ms |  0.6ms | `SweepNew`                 |
|  0.1% |  0.1ms |     4 | 12.8µs | 30.0µs | `UpdateGrowthLimit`        |

##### `ParallelMark`

|     % |   Time | Count |  Mean |    Max | Child                      |
| ----: | -----: | ----: | ----: | -----: | -------------------------- |
|  4.8% |  3.2ms |    12 | 0.3ms |  0.8ms | `ProcessDeferredMarking`   |
|  2.6% |  1.7ms |     4 | 0.4ms |  0.5ms | `ProcessWeakTables`        |
|  1.6% |  1.1ms |     4 | 0.3ms |  0.6ms | `ProcessIsolateGroupRoots` |
|  0.9% |  0.6ms |     4 | 0.2ms |  0.4ms | `ProcessRememberedSet`     |
| <0.1% | 27.0µs |     4 | 6.8µs | 14.0µs | `ProcessWeakHandles`       |

##### `ServiceIsolateStartup`

|     % |   Time | Count |   Mean |    Max | Child                    |
| ----: | -----: | ----: | -----: | -----: | ------------------------ |
| 61.0% | 37.8ms |     1 | 37.8ms | 37.8ms | `InitializeIsolate`      |
|  3.9% |  2.4ms |    20 |  0.1ms |  0.9ms | `CompileFunction`        |
| <0.1% |  3.0µs |     1 |  3.0µs |  3.0µs | `CopyMutableObjectGraph` |
| <0.1% |  1.0µs |     1 |  1.0µs |  1.0µs | `ProcessPendingClasses`  |
| <0.1% |  1.0µs |     1 |  1.0µs |  1.0µs | `UpdateGrowthLimit`      |

##### `HandleOOBMessage`

|     % |   Time | Count |   Mean |    Max | Child                  |
| ----: | -----: | ----: | -----: | -----: | ---------------------- |
| 89.0% | 54.9ms |     2 | 27.5ms | 51.7ms | `CollectOldGeneration` |
|  0.0% |    0ms |     1 |    0ms |    0ms | `HandleOOBMessage`     |

##### `FinishIncrementalCompact`

|     % |   Time | Count |  Mean |    Max | Child                |
| ----: | -----: | ----: | ----: | -----: | -------------------- |
| 36.5% | 14.8ms |     3 | 4.9ms | 11.5ms | `WeakTables`         |
|  6.7% |  2.7ms |     3 | 0.9ms |  1.6ms | `ForwardStoreBuffer` |
|  5.5% |  2.2ms |     3 | 0.7ms |  1.0ms | `ForwardNewSpace`    |
|  4.0% |  1.6ms |     3 | 0.5ms |  1.1ms | `Evacuate`           |
|  1.3% |  0.5ms |     3 | 0.2ms |  0.3ms | `Roots`              |

##### `ConcurrentSweep`

|     % |   Time | Count |  Mean |    Max | Child        |
| ----: | -----: | ----: | ----: | -----: | ------------ |
| 94.0% | 21.3ms |     4 | 5.3ms | 10.3ms | `Sweep`      |
|  6.0% |  1.4ms |     4 | 0.3ms |  0.6ms | `SweepLarge` |

##### `PruneFreeLists`

|    % | Time | Count | Mean | Max | Child                      |
| ---: | ---: | ----: | ---: | --: | -------------------------- |
| 0.0% |  0ms |     1 |  0ms | 0ms | `MarkEvacuationCandidates` |

##### `StartIncrementalCompact`

|     % |  Time | Count |  Mean |   Max | Child                        |
| ----: | ----: | ----: | ----: | ----: | ---------------------------- |
| 69.1% | 5.5ms |     3 | 1.8ms | 2.2ms | `PruneFreeLists`             |
|  3.9% | 0.3ms |     3 | 0.1ms | 0.2ms | `MarkEvacuationCandidates`   |
|  2.5% | 0.2ms |     4 | 0.1ms | 0.1ms | `SelectEvacuationCandidates` |

##### `SweepNew`

|    % | Time | Count | Mean | Max | Child             |
| ---: | ---: | ----: | ---: | --: | ----------------- |
| 0.0% |  0ms |     1 |  0ms | 0ms | `SweepExecutable` |

#### Longest instances

Instances of each span with the most time.

##### `HandleMessage`

|     % |    Time |   Start | Thread       | Attributes                                 |
| ----: | ------: | ------: | ------------ | ------------------------------------------ |
| 28.9% |   7.36s | 861.3ms | `DartWorker` | `isolateName=_RemoteRunner._remoteExecute` |
| 26.3% |   6.70s | 855.9ms | `DartWorker` | `isolateName=_RemoteRunner._remoteExecute` |
| 24.4% |   6.21s | 860.6ms | `DartWorker` | `isolateName=_RemoteRunner._remoteExecute` |
| 18.0% |   4.60s | 854.6ms | `DartWorker` | `isolateName=_RemoteRunner._remoteExecute` |
|  1.0% | 253.7ms | 670.5ms | `DartWorker` | `isolateName=main`                         |

##### `CompileFunctionOptimizedBackground`

|     % |    Time | Start | Thread       | Attributes                                                                     |
| ----: | ------: | ----: | ------------ | ------------------------------------------------------------------------------ |
| 10.9% | 674.4ms | 3.18s | `DartWorker` | `function=_EvaluateVisitor.visitBinaryOperationExpression_<anonymous closure>` |
|  4.1% | 253.3ms | 1.98s | `DartWorker` | `function=StylesheetParser._expression`                                        |
|  3.8% | 237.2ms | 3.92s | `DartWorker` | `function=_EvaluateVisitor.visitFunctionExpression`                            |
|  2.0% | 124.4ms | 4.87s | `DartWorker` | `function=MappedIterator.moveNext`                                             |
|  2.0% | 123.6ms | 5.56s | `DartWorker` | `function=StylesheetParser._expression`                                        |

##### `CompileFunction`

|    % |    Time | Start | Thread       | Attributes                                                |
| ---: | ------: | ----: | ------------ | --------------------------------------------------------- |
| 3.7% | 141.0ms | 1.10s | `DartWorker` | `function=StylesheetParser._expression`                   |
| 2.3% |  87.6ms | 1.13s | `DartWorker` | `function=StylesheetParser._expression`                   |
| 2.3% |  86.9ms | 3.63s | `DartWorker` | `function=StylesheetParser._interpolatedDeclarationValue` |
| 2.2% |  83.4ms | 1.11s | `DartWorker` | `function=StylesheetParser._expression`                   |
| 1.7% |  65.2ms | 3.77s | `DartWorker` | `function=StylesheetParser._importantExpression`          |

##### `Scavenge`

|    % |   Time | Start | Thread       |
| ---: | -----: | ----: | ------------ |
| 5.5% | 64.6ms | 2.90s | `DartWorker` |
| 5.4% | 63.9ms | 2.90s | `DartWorker` |
| 4.9% | 58.0ms | 2.91s | `DartWorker` |
| 4.7% | 55.6ms | 3.78s | `DartWorker` |
| 4.7% | 55.4ms | 3.78s | `DartWorker` |

##### `CreateIsolateGroupAndSetupHelper`

|      % |    Time | Start | Thread            |
| -----: | ------: | ----: | ----------------- |
| 100.0% | 664.3ms | 0.4ms | `Dart_Initialize` |

##### `CollectNewGeneration`

|     % |   Time | Start | Thread       | Attributes                            |
| ----: | -----: | ----: | ------------ | ------------------------------------- |
| 15.9% | 65.0ms | 2.90s | `DartWorker` | `cause=new space, reclaimed=27.4 MiB` |
| 15.1% | 61.5ms | 3.78s | `DartWorker` | `cause=new space, reclaimed=28 MiB`   |
| 11.3% | 46.2ms | 4.55s | `DartWorker` | `cause=new space, reclaimed=26 MiB`   |
|  8.7% | 35.6ms | 6.59s | `DartWorker` | `cause=new space, reclaimed=29.5 MiB` |
|  7.7% | 31.5ms | 5.58s | `DartWorker` | `cause=new space, reclaimed=27.8 MiB` |

##### `InitializeIsolate`

|     % |    Time |   Start | Thread            | Attributes                                 |
| ----: | ------: | ------: | ----------------- | ------------------------------------------ |
| 90.1% | 347.0ms |  55.9ms | `Dart_Initialize` | `isolateName=main`                         |
|  9.8% |  37.8ms |  42.0ms | `DartWorker`      | `isolateName=vm-service`                   |
| <0.1% |   0.1ms | 851.4ms | `DartWorker`      | `isolateName=_RemoteRunner._remoteExecute` |
| <0.1% |   0.1ms | 855.2ms | `DartWorker`      | `isolateName=_RemoteRunner._remoteExecute` |
| <0.1% |  23.0µs | 855.7ms | `DartWorker`      | `isolateName=_RemoteRunner._remoteExecute` |

##### `ReadProgramSnapshot`

|     % |    Time |  Start | Thread            |
| ----: | ------: | -----: | ----------------- |
| 89.6% | 302.1ms | 97.7ms | `Dart_Initialize` |
| 10.4% |  34.9ms | 42.1ms | `DartWorker`      |

##### `ReadFill`

|     % |    Time |   Start | Thread            |
| ----: | ------: | ------: | ----------------- |
| 91.0% | 259.4ms | 138.4ms | `Dart_Initialize` |
|  9.0% |  25.7ms |  43.3ms | `DartWorker`      |

##### `FinalizeClass`

|    % |   Time |   Start | Thread       | Attributes                                                                                  |
| ---: | -----: | ------: | ------------ | ------------------------------------------------------------------------------------------- |
| 5.0% | 12.7ms | 762.8ms | `DartWorker` | `class=Library:'package:collection/src/iterable_extensions.dart' Class: ::`                 |
| 4.7% | 11.8ms | 115.0ms | `DartWorker` | `class=Library:'package:stream_channel/src/guarantee_channel.dart' Class: GuaranteeChannel` |
| 4.6% | 11.7ms | 115.0ms | `DartWorker` | `class=Library:'package:stream_channel/stream_channel.dart' Class: StreamChannelMixin`      |
| 4.0% | 10.1ms | 253.1ms | `DartWorker` | `class=Library:'dart:io' Class: _NativeSocket`                                              |
| 3.9% | 10.0ms | 874.2ms | `DartWorker` | `class=Library:'package:sass/src/async_import_cache.dart' Class: AsyncImportCache`          |

##### `ConcurrentMark`

|     % |   Time | Start | Thread       |
| ----: | -----: | ----: | ------------ |
| 15.7% | 30.8ms | 7.67s | `DartWorker` |
| 14.8% | 29.0ms | 5.62s | `DartWorker` |
| 13.9% | 27.2ms | 5.63s | `DartWorker` |
| 12.8% | 25.0ms | 4.60s | `DartWorker` |
| 11.9% | 23.3ms | 7.68s | `DartWorker` |

##### `LoadKernel`

|      % |    Time |   Start | Thread            |
| -----: | ------: | ------: | ----------------- |
| 100.0% | 185.8ms | 478.2ms | `Dart_Initialize` |

##### `FinishClassLoading`

|    % |   Time |   Start | Thread            |
| ---: | -----: | ------: | ----------------- |
| 7.6% | 11.6ms | 115.0ms | `DartWorker`      |
| 6.5% |  9.9ms | 874.2ms | `DartWorker`      |
| 6.0% |  9.1ms | 996.1ms | `DartWorker`      |
| 5.3% |  8.1ms | 253.1ms | `DartWorker`      |
| 4.4% |  6.7ms | 449.2ms | `Dart_Initialize` |

##### `CollectOldGeneration`

|     % |   Time | Start | Thread       | Attributes                           |
| ----: | -----: | ----: | ------------ | ------------------------------------ |
| 63.7% | 51.7ms | 6.98s | `DartWorker` | `cause=finalize, reclaimed=3.45 MiB` |
| 23.8% | 19.3ms | 5.65s | `DartWorker` | `cause=finalize, reclaimed=6.8 MiB`  |
|  8.5% |  6.9ms | 7.71s | `DartWorker` | `cause=finalize, reclaimed=18.5 MiB` |
|  4.0% |  3.3ms | 4.62s | `DartWorker` | `cause=finalize, reclaimed=9.99 MiB` |

##### `ParallelMark`

|     % |   Time | Start | Thread       |
| ----: | -----: | ----: | ------------ |
| 35.7% | 23.6ms | 6.98s | `DartWorker` |
| 33.8% | 22.3ms | 6.98s | `DartWorker` |
| 12.0% |  7.9ms | 5.65s | `DartWorker` |
| 11.9% |  7.8ms | 5.65s | `DartWorker` |
|  4.4% |  2.9ms | 7.71s | `DartWorker` |

##### `ServiceIsolateStartup`

|      % |   Time |  Start | Thread       |
| -----: | -----: | -----: | ------------ |
| 100.0% | 62.1ms | 20.8ms | `DartWorker` |

##### `HandleOOBMessage`

|     % |   Time | Start | Thread       | Attributes         |
| ----: | -----: | ----: | ------------ | ------------------ |
| 93.5% | 57.7ms | 6.97s | `DartWorker` | `isolateName=main` |
|  6.4% |  4.0ms | 4.62s | `DartWorker` | `isolateName=main` |
| <0.1% |  9.0µs | 4.62s | `DartWorker` | `isolateName=main` |
| <0.1% |  4.0µs | 6.96s | `DartWorker` | `isolateName=main` |
| <0.1% |  4.0µs | 7.71s | `DartWorker` | `isolateName=main` |

##### `DFE::ReadScript`

|      % |   Time | Start | Thread            |
| -----: | -----: | ----: | ----------------- |
| 100.0% | 51.7ms | 0.4ms | `Dart_Initialize` |

##### `FinishIncrementalCompact`

|     % |   Time | Start | Thread       |
| ----: | -----: | ----: | ------------ |
| 66.1% | 26.8ms | 7.00s | `DartWorker` |
| 25.6% | 10.4ms | 5.66s | `DartWorker` |
|  8.3% |  3.3ms | 7.71s | `DartWorker` |
|  0.1% | 23.0µs | 4.62s | `DartWorker` |

##### `Sweep`

|     % |   Time | Start | Thread       |
| ----: | -----: | ----: | ------------ |
| 35.4% | 12.0ms | 4.63s | `DartWorker` |
| 30.2% | 10.3ms | 4.63s | `DartWorker` |
| 15.6% |  5.3ms | 5.67s | `DartWorker` |
|  9.1% |  3.1ms | 7.71s | `DartWorker` |
|  8.0% |  2.7ms | 7.03s | `DartWorker` |

##### `FinishTopLevelClassLoading`

|     % |  Time |   Start | Thread            |
| ----: | ----: | ------: | ----------------- |
| 31.4% | 9.0ms | 211.6ms | `DartWorker`      |
| 14.6% | 4.2ms | 837.7ms | `DartWorker`      |
| 14.0% | 4.0ms | 459.7ms | `Dart_Initialize` |
| 11.1% | 3.2ms | 409.8ms | `Dart_Initialize` |
|  6.1% | 1.7ms | 678.0ms | `DartWorker`      |

##### `IterateStoreBuffers`

|     % |  Time | Start | Thread       |
| ----: | ----: | ----: | ------------ |
| 24.6% | 7.0ms | 4.56s | `DartWorker` |
| 15.2% | 4.3ms | 4.55s | `DartWorker` |
| 13.4% | 3.8ms | 3.78s | `DartWorker` |
|  7.3% | 2.1ms | 1.89s | `DartWorker` |
|  5.8% | 1.7ms | 2.04s | `DartWorker` |

##### `IterateIsolateRoots`

|     % |  Time |   Start | Thread       |
| ----: | ----: | ------: | ------------ |
| 33.9% | 9.5ms |   5.58s | `DartWorker` |
| 19.8% | 5.6ms |   5.10s | `DartWorker` |
| 16.2% | 4.6ms |   3.78s | `DartWorker` |
| 15.3% | 4.3ms | 865.4ms | `DartWorker` |
|  2.0% | 0.6ms |   5.90s | `DartWorker` |

##### `ReadAlloc`

|     % |   Time |   Start | Thread            |
| ----: | -----: | ------: | ----------------- |
| 97.6% | 26.6ms | 111.8ms | `Dart_Initialize` |
|  2.4% |  0.6ms |  42.7ms | `DartWorker`      |

##### `ConcurrentSweep`

|     % |   Time | Start | Thread       |
| ----: | -----: | ----: | ------------ |
| 47.7% | 10.8ms | 4.63s | `DartWorker` |
| 24.7% |  5.6ms | 5.67s | `DartWorker` |
| 15.6% |  3.6ms | 7.71s | `DartWorker` |
| 12.0% |  2.7ms | 7.03s | `DartWorker` |

##### `AllocateFinalizeClass`

|     % |  Time |   Start | Thread       | Attributes                                                                                         |
| ----: | ----: | ------: | ------------ | -------------------------------------------------------------------------------------------------- |
| 43.8% | 7.4ms |   4.36s | `DartWorker` | `class=Library:'package:sass/src/ast/sass/expression/selector.dart' Class: SelectorExpression`     |
| 40.7% | 6.9ms |   7.40s | `DartWorker` | `class=Library:'package:sass/src/ast/css/modifiable/at_rule.dart' Class: ModifiableCssAtRule`      |
|  1.8% | 0.3ms |   7.57s | `DartWorker` | `class=Library:'package:sass/src/ast/css/media_query.dart' Class: MediaQuerySuccessfulMergeResult` |
|  0.5% | 0.1ms |   1.05s | `DartWorker` | `class=Library:'package:source_span/src/file.dart' Class: _FileSpan`                               |
|  0.4% | 0.1ms | 899.3ms | `DartWorker` | `class=Library:'package:sass/src/logger/stderr.dart' Class: StderrLogger`                          |

##### `WeakTables`

|     % |   Time | Start | Thread       |
| ----: | -----: | ----: | ------------ |
| 77.6% | 11.5ms | 7.01s | `DartWorker` |
| 19.8% |  2.9ms | 5.66s | `DartWorker` |
|  2.7% |  0.4ms | 7.71s | `DartWorker` |

##### `PruneFreeLists`

|     % |  Time | Start | Thread       |
| ----: | ----: | ----: | ------------ |
| 19.4% | 2.2ms | 6.94s | `DartWorker` |
| 15.3% | 1.8ms | 7.67s | `DartWorker` |
| 14.3% | 1.6ms | 6.94s | `DartWorker` |
| 13.7% | 1.6ms | 5.61s | `DartWorker` |
| 12.5% | 1.4ms | 6.94s | `DartWorker` |

##### `CompileFunctionOptimizedOSR`

|     % |  Time | Start | Thread       | Attributes                          |
| ----: | ----: | ----: | ------------ | ----------------------------------- |
| 78.2% | 7.6ms | 8.21s | `DartWorker` | `function=_Utf8Encoder._fillBuffer` |
| 21.8% | 2.1ms | 8.20s | `DartWorker` | `function=ListBase.any`             |

##### `Deoptimize`

|     % |  Time | Start | Thread       | Attributes                                                                                                                       |
| ----: | ----: | ----: | ------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| 40.0% | 3.4ms | 4.37s | `DartWorker` | `function=StylesheetParser._expression, reason=AtCall`                                                                           |
| 20.9% | 1.8ms | 4.75s | `DartWorker` | `function=fuzzyEquals, reason=BinaryDoubleOp`                                                                                    |
| 11.4% | 1.0ms | 4.70s | `DartWorker` | `function=_EvaluateVisitor.visitStringExpression, reason=TestCids`                                                               |
|  6.6% | 0.6ms | 4.17s | `DartWorker` | `function=__Set&_LinkedHashBase&SetMixin&_HashBase&_OperatorEqualsAndHashCode._hashCode, reason=PolymorphicInstanceCallTestFail` |
|  4.2% | 0.4ms | 3.63s | `DartWorker` | `function=ListIterator.moveNext, reason=PolymorphicInstanceCallTestFail`                                                         |

##### `StartIncrementalCompact`

|     % |  Time | Start | Thread       |
| ----: | ----: | ----: | ------------ |
| 39.7% | 3.2ms | 7.67s | `DartWorker` |
| 37.1% | 3.0ms | 6.94s | `DartWorker` |
| 22.3% | 1.8ms | 5.61s | `DartWorker` |
|  0.8% | 0.1ms | 4.60s | `DartWorker` |

##### `ForwardStoreBuffer`

|     % |  Time | Start | Thread       |
| ----: | ----: | ----: | ------------ |
| 59.7% | 4.0ms | 5.66s | `DartWorker` |
| 23.5% | 1.6ms | 7.71s | `DartWorker` |
|  9.1% | 0.6ms | 5.66s | `DartWorker` |
|  7.7% | 0.5ms | 7.01s | `DartWorker` |
| <0.1% | 1.0µs | 7.01s | `DartWorker` |

##### `PostLoad`

|     % |  Time |   Start | Thread            |
| ----: | ----: | ------: | ----------------- |
| 69.1% | 2.9ms |  74.1ms | `DartWorker`      |
| 30.9% | 1.3ms | 398.2ms | `Dart_Initialize` |

##### `ProcessDeferredMarking`

|     % |  Time | Start | Thread       |
| ----: | ----: | ----: | ------------ |
| 26.6% | 0.8ms | 6.98s | `DartWorker` |
| 22.3% | 0.7ms | 7.71s | `DartWorker` |
| 21.0% | 0.7ms | 5.65s | `DartWorker` |
| 15.2% | 0.5ms | 5.65s | `DartWorker` |
| 12.1% | 0.4ms | 4.62s | `DartWorker` |

##### `Epilogue`

|     % |  Time | Start | Thread       |
| ----: | ----: | ----: | ------------ |
| 48.5% | 1.5ms | 7.92s | `DartWorker` |
| 13.4% | 0.4ms | 6.31s | `DartWorker` |
| 12.3% | 0.4ms | 5.61s | `DartWorker` |
| 11.7% | 0.4ms | 7.19s | `DartWorker` |
|  4.8% | 0.2ms | 3.84s | `DartWorker` |

##### `Evacuate`

|     % |  Time | Start | Thread       | Attributes           |
| ----: | ----: | ----: | ------------ | -------------------- |
| 45.9% | 1.1ms | 7.00s | `DartWorker` | `evacuated=47.8 KiB` |
| 18.6% | 0.5ms | 7.00s | `DartWorker` | `evacuated=181 KiB`  |
| 15.7% | 0.4ms | 5.66s | `DartWorker` | `evacuated=198 KiB`  |
| 12.4% | 0.3ms | 5.66s | `DartWorker` | `evacuated=548 KiB`  |
|  6.8% | 0.2ms | 7.71s | `DartWorker` | `evacuated=112 KiB`  |

##### `SweepExecutable`

|     % |  Time | Start | Thread       |
| ----: | ----: | ----: | ------------ |
| 38.4% | 0.9ms | 7.03s | `DartWorker` |
| 22.1% | 0.5ms | 4.62s | `DartWorker` |
| 20.1% | 0.5ms | 5.67s | `DartWorker` |
| 19.4% | 0.5ms | 7.71s | `DartWorker` |
| <0.1% | 1.0µs | 7.03s | `DartWorker` |

##### `ProcessIsolateGroupRoots`

|     % |  Time | Start | Thread       |
| ----: | ----: | ----: | ------------ |
| 24.3% | 0.6ms | 6.98s | `DartWorker` |
| 17.1% | 0.4ms | 7.67s | `DartWorker` |
| 14.5% | 0.3ms | 6.94s | `DartWorker` |
| 12.9% | 0.3ms | 5.62s | `DartWorker` |
| 10.2% | 0.2ms | 5.65s | `DartWorker` |

##### `ForwardNewSpace`

|     % |  Time | Start | Thread       |
| ----: | ----: | ----: | ------------ |
| 47.3% | 1.0ms | 7.71s | `DartWorker` |
| 27.8% | 0.6ms | 5.66s | `DartWorker` |
| 24.9% | 0.6ms | 7.01s | `DartWorker` |
| <0.1% | 1.0µs | 7.01s | `DartWorker` |
|  0.0% |   0ms | 5.67s | `DartWorker` |

##### `SweepNew`

|     % |  Time | Start | Thread       |
| ----: | ----: | ----: | ------------ |
| 68.0% | 1.4ms | 4.62s | `DartWorker` |
| 32.0% | 0.6ms | 4.62s | `DartWorker` |

##### `ProcessWeakTables`

|     % |  Time | Start | Thread       |
| ----: | ----: | ----: | ------------ |
| 31.9% | 0.5ms | 7.00s | `DartWorker` |
| 25.2% | 0.4ms | 5.66s | `DartWorker` |
| 21.5% | 0.4ms | 4.62s | `DartWorker` |
| 21.3% | 0.4ms | 7.71s | `DartWorker` |

##### `CopyMutableObjectGraph`

|     % |   Time |   Start | Thread       | Attributes           |
| ----: | -----: | ------: | ------------ | -------------------- |
| 67.3% |  1.1ms | 853.9ms | `DartWorker` | `allocated=8.31 KiB` |
| 25.0% |  0.4ms | 849.8ms | `DartWorker` | `allocated=8.31 KiB` |
|  2.4% | 39.0µs | 853.8ms | `DartWorker` | `allocated=0 B`      |
|  1.6% | 26.0µs | 855.0ms | `DartWorker` | `allocated=8.31 KiB` |
|  1.5% | 25.0µs | 851.3ms | `DartWorker` | `allocated=8.31 KiB` |

##### `ProcessPendingClasses`

|     % |  Time |   Start | Thread            |
| ----: | ----: | ------: | ----------------- |
| 99.2% | 0.8ms | 663.3ms | `Dart_Initialize` |
|  0.5% | 4.0µs | 851.5ms | `DartWorker`      |
|  0.1% | 1.0µs |  82.2ms | `DartWorker`      |
|  0.1% | 1.0µs | 855.3ms | `DartWorker`      |
|  0.0% |   0ms | 413.1ms | `Dart_Initialize` |

##### `Dart::Init`

|      % |  Time | Start | Thread            |
| -----: | ----: | ----: | ----------------- |
| 100.0% | 0.3ms |   0ms | `Dart_Initialize` |

##### `ValidateMessageObject`

|     % |  Time | Start | Thread       |
| ----: | ----: | ----: | ------------ |
| 25.0% | 1.0µs | 5.45s | `DartWorker` |
| 25.0% | 1.0µs | 8.23s | `DartWorker` |
| 25.0% | 1.0µs | 7.56s | `DartWorker` |
| 25.0% | 1.0µs | 7.07s | `DartWorker` |

##### `Object::Init`

|     % |  Time |  Start | Thread            |
| ----: | ----: | -----: | ----------------- |
| 66.7% | 2.0µs | 97.7ms | `Dart_Initialize` |
| 33.3% | 1.0µs | 42.1ms | `DartWorker`      |

### Count

Thread spans with the most occurrences recorded.

|     % | Count | Span                                 |
| ----: | ----: | ------------------------------------ |
| 57.3% | 4,584 | `CompileFunction`                    |
| 11.5% |   924 | `CompileFunctionOptimizedBackground` |
|  8.9% |   715 | `FinalizeClass`                      |
|  8.0% |   644 | `FinishClassLoading`                 |
|  5.3% |   425 | `AllocateFinalizeClass`              |
|  0.9% |    71 | `FinishTopLevelClassLoading`         |
|  0.8% |    61 | `Deoptimize`                         |
|  0.7% |    56 | `Scavenge`                           |
|  0.7% |    56 | `IterateStoreBuffers`                |
|  0.7% |    56 | `IterateRememberedCards`             |
|  0.4% |    31 | `HandleMessage`                      |
|  0.3% |    22 | `IncrementalMarkWithSizeBudget`      |
|  0.3% |    21 | `MournWeakHandles`                   |
|  0.3% |    21 | `CollectNewGeneration`               |
|  0.3% |    21 | `Prologue`                           |
|  0.3% |    21 | `IterateIsolateRoots`                |
|  0.3% |    21 | `Epilogue`                           |
|  0.3% |    21 | `MournWeakTables`                    |
|  0.2% |    14 | `CopyMutableObjectGraph`             |
|  0.1% |    12 | `ConcurrentMark`                     |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Script

|    % | Count | Span            |
| ---: | ----: | --------------- |
| 0.4% |    31 | `HandleMessage` |

##### Compilation

|     % | Count | Span                                 |
| ----: | ----: | ------------------------------------ |
| 57.3% | 4,584 | `CompileFunction`                    |
| 11.5% |   924 | `CompileFunctionOptimizedBackground` |
|  8.9% |   715 | `FinalizeClass`                      |
|  5.3% |   425 | `AllocateFinalizeClass`              |
|  0.8% |    61 | `Deoptimize`                         |
| <0.1% |     2 | `CompileFunctionOptimizedOSR`        |

##### Garbage collection

|    % | Count | Span                       |
| ---: | ----: | -------------------------- |
| 0.7% |    56 | `Scavenge`                 |
| 0.7% |    56 | `IterateStoreBuffers`      |
| 0.7% |    56 | `IterateRememberedCards`   |
| 0.3% |    21 | `MournWeakHandles`         |
| 0.3% |    21 | `Prologue`                 |
| 0.3% |    21 | `IterateIsolateRoots`      |
| 0.3% |    21 | `Epilogue`                 |
| 0.3% |    21 | `MournWeakTables`          |
| 0.1% |    12 | `ConcurrentMark`           |
| 0.1% |    12 | `ProcessDeferredMarking`   |
| 0.1% |    10 | `Sweep`                    |
| 0.1% |     9 | `SweepExecutable`          |
| 0.1% |     8 | `UpdateGrowthLimit`        |
| 0.1% |     8 | `ProcessIsolateGroupRoots` |
| 0.1% |     8 | `Evacuate`                 |
| 0.1% |     8 | `ForwardStoreBuffer`       |
| 0.1% |     8 | `ForwardRememberedCards`   |
| 0.1% |     8 | `ForwardNewSpace`          |
| 0.1% |     8 | `Views`                    |
| 0.1% |     8 | `SuspendStates`            |

##### Other

|     % | Count | Span                               |
| ----: | ----: | ---------------------------------- |
|  8.0% |   644 | `FinishClassLoading`               |
|  0.9% |    71 | `FinishTopLevelClassLoading`       |
|  0.2% |    14 | `CopyMutableObjectGraph`           |
|  0.1% |     8 | `HandleOOBMessage`                 |
|  0.1% |     7 | `ProcessPendingClasses`            |
|  0.1% |     6 | `InitializeIsolate`                |
| <0.1% |     4 | `ValidateMessageObject`            |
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
| `RSS`                                   |       58 | 60.4 MiB at 864.3ms |  112 MiB |  144 MiB at 7.38s | 60.4 MiB |  132 MiB | `··▁▁▃▃▅▆▆▇▆▆▆██▆▇█▇▇` |
| `main / Heap used before collection`    |       29 | 16.1 MiB at 864.9ms |   49 MiB | 77.5 MiB at 7.66s | 16.1 MiB | 68.7 MiB | `··▁▁▃▃▆▆▆▆▇▄▆▇▇▇▇██▇` |
| `main / Heap used after collection`     |       29 | 15.5 MiB at 874.0ms | 31.8 MiB | 49.3 MiB at 7.67s | 15.5 MiB | 38.3 MiB | `··▁▁▃▃▃▄▄▅▅▆▅▆▆▆▇▇█▆` |
| `main / Heap capacity after collection` |       29 | 17.2 MiB at 874.0ms | 37.2 MiB | 58.7 MiB at 7.71s | 17.2 MiB | 52.5 MiB | `··▁▁▃▃▃▄▄▄▄▆▅▆▆▆▆▇█▇` |
