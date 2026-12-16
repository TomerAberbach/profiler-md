# Trace diff

Recorded 8,011 → 7,992 events (-19, -0.2%) over 8.35s → 8.25s (-102.89ms, -1.2%).

| Category                 | Change |     Delta |               % |              Time |         Count |
| ------------------------ | -----: | --------: | --------------: | ----------------: | ------------: |
| Script                   |  -3.0% | -626.36ms | 248.5% → 244.0% |   20.75s → 20.12s |       31 → 30 |
| Compilation              |  +9.3% | +888.51ms | 114.9% → 127.1% |    9.59s → 10.48s | 6,711 → 6,673 |
| Garbage collection       |  -8.1% |  -86.85ms |   12.8% → 11.9% |   1.07s → 980.3ms |     205 → 227 |
| Other                    | -35.3% | -297.63ms |    10.1% → 6.6% | 842.4ms → 544.8ms |     775 → 777 |
| Garbage collection pause | +16.3% |  +82.30ms |     6.1% → 7.1% | 505.9ms → 588.2ms |     289 → 285 |

Threads run concurrently, so percentages can sum to more than 100%.

## Threads

Threads with the largest change in time in spans.

| Change |     Delta |               % |              Time |         Count | Thread            |
| -----: | --------: | --------------: | ----------------: | ------------: | ----------------- |
| -55.7% | -372.95ms |     8.0% → 3.6% | 669.8ms → 296.9ms |           376 | `Dart_Initialize` |
|  +1.0% | +332.92ms | 384.3% → 393.2% |   32.09s → 32.42s | 7,635 → 7,616 | `DartWorker`      |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

#### Regressions

Thread spans with the largest increase in time, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |             % |              Time |         Count |           Mean |               Max | Span                                 |
| ------: | --------: | ------------: | ----------------: | ------------: | -------------: | ----------------: | ------------------------------------ |
|  +14.4% | +517.27ms | 42.9% → 49.7% |     3.58s → 4.10s | 4,584 → 4,561 |  0.8ms → 0.9ms | 140.7ms → 264.8ms | `CompileFunction`                    |
|   +6.7% | +393.91ms | 70.7% → 76.4% |     5.90s → 6.30s |     924 → 927 |  6.4ms → 6.8ms | 624.1ms → 270.8ms | `CompileFunctionOptimizedBackground` |
|  +69.9% |  +41.52ms |   0.7% → 1.2% |  59.4ms → 100.9ms |         6 → 8 | 9.9ms → 12.6ms |   22.1ms → 44.9ms | `ParallelMark`                       |
|  +23.1% |  +35.15ms |   1.8% → 2.3% | 152.5ms → 187.6ms |           644 |  0.2ms → 0.3ms |   11.6ms → 43.9ms | `FinishClassLoading`                 |
| +101.5% |  +34.44ms |   0.4% → 0.8% |   33.9ms → 68.4ms |       10 → 18 |  3.4ms → 3.8ms |   12.0ms → 20.4ms | `Sweep`                              |
| +184.6% |  +34.44ms |   0.2% → 0.6% |   18.7ms → 53.1ms |            21 |  0.9ms → 2.5ms |    6.0ms → 24.4ms | `CollectNewGeneration`               |
| +206.8% |  +20.17ms |   0.1% → 0.4% |    9.8ms → 29.9ms |             2 | 4.9ms → 15.0ms |    7.6ms → 15.5ms | `CompileFunctionOptimizedOSR`        |
|  +44.6% |  +12.74ms |   0.3% → 0.5% |   28.5ms → 41.3ms |       56 → 58 |  0.5ms → 0.7ms |     7.0ms → 9.8ms | `IterateStoreBuffers`                |
| +431.2% |   +9.55ms |  <0.1% → 0.1% |    2.2ms → 11.8ms |         8 → 5 |  0.3ms → 2.4ms |     1.0ms → 5.3ms | `ForwardNewSpace`                    |
|  +94.1% |   +7.92ms |   0.1% → 0.2% |    8.4ms → 16.3ms |       61 → 43 |  0.1ms → 0.4ms |     3.4ms → 3.3ms | `Deoptimize`                         |
| +252.6% |   +7.82ms |  <0.1% → 0.1% |    3.1ms → 10.9ms |            21 |  0.1ms → 0.5ms |     1.5ms → 7.4ms | `Epilogue`                           |
| +884.1% |   +6.91ms |  <0.1% → 0.1% |     0.8ms → 7.7ms |         4 → 5 |  0.2ms → 1.5ms |     0.5ms → 7.4ms | `StartConcurrentMarking`             |
| +154.6% |   +3.67ms |  <0.1% → 0.1% |     2.4ms → 6.0ms |        9 → 12 |  0.3ms → 0.5ms |     0.9ms → 4.3ms | `SweepExecutable`                    |
|  +14.0% |   +2.60ms |   0.2% → 0.3% |   18.6ms → 21.2ms |         4 → 5 |  4.6ms → 4.2ms |   12.9ms → 20.0ms | `FinishIncrementalCompact`           |
|  +17.1% |   +1.96ms |   0.1% → 0.2% |   11.5ms → 13.4ms |             7 |  1.6ms → 1.9ms |     2.2ms → 6.8ms | `PruneFreeLists`                     |
|  +76.9% |   +1.74ms |         <0.1% |     2.3ms → 4.0ms |        8 → 10 |  0.3ms → 0.4ms |     0.6ms → 1.6ms | `ProcessIsolateGroupRoots`           |
|   +5.0% |   +1.40ms |   0.3% → 0.4% |   28.1ms → 29.5ms |            21 |  1.3ms → 1.4ms |    9.5ms → 10.8ms | `IterateIsolateRoots`                |
|  +82.3% |   +1.12ms |         <0.1% |     1.4ms → 2.5ms |         4 → 5 |  0.3ms → 0.5ms |     0.6ms → 1.1ms | `SweepLarge`                         |
|  +31.4% |   +0.78ms |         <0.1% |     2.5ms → 3.3ms |         8 → 5 |  0.3ms → 0.7ms |     1.1ms → 1.3ms | `Evacuate`                           |
| +948.7% |   +0.72ms |         <0.1% |     0.1ms → 0.8ms |         8 → 9 |  9.5µs → 0.1ms |    30.0µs → 0.7ms | `UpdateGrowthLimit`                  |

##### Compilation

|  Change |     Delta |             % |           Time |         Count |           Mean |               Max | Span                                 |
| ------: | --------: | ------------: | -------------: | ------------: | -------------: | ----------------: | ------------------------------------ |
|  +14.4% | +517.27ms | 42.9% → 49.7% |  3.58s → 4.10s | 4,584 → 4,561 |  0.8ms → 0.9ms | 140.7ms → 264.8ms | `CompileFunction`                    |
|   +6.7% | +393.91ms | 70.7% → 76.4% |  5.90s → 6.30s |     924 → 927 |  6.4ms → 6.8ms | 624.1ms → 270.8ms | `CompileFunctionOptimizedBackground` |
| +206.8% |  +20.17ms |   0.1% → 0.4% | 9.8ms → 29.9ms |             2 | 4.9ms → 15.0ms |    7.6ms → 15.5ms | `CompileFunctionOptimizedOSR`        |
|  +94.1% |   +7.92ms |   0.1% → 0.2% | 8.4ms → 16.3ms |       61 → 43 |  0.1ms → 0.4ms |     3.4ms → 3.3ms | `Deoptimize`                         |

##### Garbage collection

|  Change |    Delta |            % |             Time |   Count |           Mean |             Max | Span                         |
| ------: | -------: | -----------: | ---------------: | ------: | -------------: | --------------: | ---------------------------- |
|  +69.9% | +41.52ms |  0.7% → 1.2% | 59.4ms → 100.9ms |   6 → 8 | 9.9ms → 12.6ms | 22.1ms → 44.9ms | `ParallelMark`               |
| +101.5% | +34.44ms |  0.4% → 0.8% |  33.9ms → 68.4ms | 10 → 18 |  3.4ms → 3.8ms | 12.0ms → 20.4ms | `Sweep`                      |
|  +44.6% | +12.74ms |  0.3% → 0.5% |  28.5ms → 41.3ms | 56 → 58 |  0.5ms → 0.7ms |   7.0ms → 9.8ms | `IterateStoreBuffers`        |
| +431.2% |  +9.55ms | <0.1% → 0.1% |   2.2ms → 11.8ms |   8 → 5 |  0.3ms → 2.4ms |   1.0ms → 5.3ms | `ForwardNewSpace`            |
| +252.6% |  +7.82ms | <0.1% → 0.1% |   3.1ms → 10.9ms |      21 |  0.1ms → 0.5ms |   1.5ms → 7.4ms | `Epilogue`                   |
| +154.6% |  +3.67ms | <0.1% → 0.1% |    2.4ms → 6.0ms |  9 → 12 |  0.3ms → 0.5ms |   0.9ms → 4.3ms | `SweepExecutable`            |
|  +14.0% |  +2.60ms |  0.2% → 0.3% |  18.6ms → 21.2ms |   4 → 5 |  4.6ms → 4.2ms | 12.9ms → 20.0ms | `FinishIncrementalCompact`   |
|  +17.1% |  +1.96ms |  0.1% → 0.2% |  11.5ms → 13.4ms |       7 |  1.6ms → 1.9ms |   2.2ms → 6.8ms | `PruneFreeLists`             |
|  +76.9% |  +1.74ms |        <0.1% |    2.3ms → 4.0ms |  8 → 10 |  0.3ms → 0.4ms |   0.6ms → 1.6ms | `ProcessIsolateGroupRoots`   |
|   +5.0% |  +1.40ms |  0.3% → 0.4% |  28.1ms → 29.5ms |      21 |  1.3ms → 1.4ms |  9.5ms → 10.8ms | `IterateIsolateRoots`        |
|  +82.3% |  +1.12ms |        <0.1% |    1.4ms → 2.5ms |   4 → 5 |  0.3ms → 0.5ms |   0.6ms → 1.1ms | `SweepLarge`                 |
|  +31.4% |  +0.78ms |        <0.1% |    2.5ms → 3.3ms |   8 → 5 |  0.3ms → 0.7ms |   1.1ms → 1.3ms | `Evacuate`                   |
| +948.7% |  +0.72ms |        <0.1% |    0.1ms → 0.8ms |   8 → 9 |  9.5µs → 0.1ms |  30.0µs → 0.7ms | `UpdateGrowthLimit`          |
| +200.0% |  +0.62ms |        <0.1% |    0.3ms → 0.9ms |       7 | 44.6µs → 0.1ms |   0.2ms → 0.7ms | `MarkEvacuationCandidates`   |
| +261.0% |  +0.52ms |        <0.1% |    0.2ms → 0.7ms |   4 → 5 |          0.1ms |   0.1ms → 0.5ms | `SelectEvacuationCandidates` |
|  +68.3% |  +0.42ms |        <0.1% |    0.6ms → 1.0ms |   4 → 5 |          0.2ms |   0.4ms → 0.6ms | `ProcessRememberedSet`       |
|  +50.8% |  +0.28ms |        <0.1% |    0.5ms → 0.8ms |       3 |  0.2ms → 0.3ms |   0.3ms → 0.6ms | `Roots`                      |
|  +28.9% |  +0.12ms |        <0.1% |    0.4ms → 0.5ms | 56 → 58 |  7.3µs → 9.1µs |  36.0µs → 0.1ms | `IterateRememberedCards`     |
|  +16.7% | +21.00µs |        <0.1% |            0.1ms |      21 |  6.0µs → 7.0µs |  23.0µs → 0.1ms | `Prologue`                   |
|  +12.9% |  +9.00µs |        <0.1% |            0.1ms |      21 |  3.3µs → 3.8µs | 25.0µs → 24.0µs | `MournWeakHandles`           |

##### Other

| Change |    Delta |           % |              Time | Count |          Mean |             Max | Span                    |
| -----: | -------: | ----------: | ----------------: | ----: | ------------: | --------------: | ----------------------- |
| +23.1% | +35.15ms | 1.8% → 2.3% | 152.5ms → 187.6ms |   644 | 0.2ms → 0.3ms | 11.6ms → 43.9ms | `FinishClassLoading`    |
| +14.7% | +37.00µs |       <0.1% |             0.3ms |     1 |         0.3ms |           0.3ms | `Dart::Init`            |
| +25.0% |  +1.00µs |       <0.1% |     4.0µs → 5.0µs |     4 | 1.0µs → 1.3µs |   1.0µs → 2.0µs | `ValidateMessageObject` |

#### Improvements

Thread spans with the largest decrease in time, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

| Change |     Delta |               % |              Time |   Count |              Mean |               Max | Span                               |
| -----: | --------: | --------------: | ----------------: | ------: | ----------------: | ----------------: | ---------------------------------- |
|  -3.0% | -626.36ms | 248.5% → 244.0% |   20.75s → 20.12s | 31 → 30 | 669.4ms → 670.8ms |     6.10s → 6.48s | `HandleMessage`                    |
| -55.8% | -159.15ms |     3.4% → 1.5% | 285.1ms → 126.0ms |       2 |  142.5ms → 63.0ms |  259.4ms → 78.7ms | `ReadFill`                         |
|  -8.6% |  -97.00ms |   13.4% → 12.4% |     1.12s → 1.03s | 56 → 58 |   20.1ms → 17.7ms |   63.6ms → 58.3ms | `Scavenge`                         |
| -41.6% |  -77.04ms |     2.2% → 1.3% | 185.1ms → 108.0ms |       1 | 185.1ms → 108.0ms | 185.1ms → 108.0ms | `LoadKernel`                       |
| -26.8% |  -52.23ms |     2.3% → 1.7% | 194.9ms → 142.6ms | 12 → 15 |    16.2ms → 9.5ms |   30.8ms → 18.5ms | `ConcurrentMark`                   |
| -51.4% |  -37.48ms |     0.9% → 0.4% |   72.9ms → 35.4ms |     715 |    0.1ms → 49.5µs |    12.0ms → 2.2ms | `FinalizeClass`                    |
| -38.4% |  -19.86ms |     0.6% → 0.4% |   51.7ms → 31.9ms |       1 |   51.7ms → 31.9ms |   51.7ms → 31.9ms | `DFE::ReadScript`                  |
| -91.0% |  -19.83ms |    0.3% → <0.1% |    21.8ms → 2.0ms |       1 |    21.8ms → 2.0ms |    21.8ms → 2.0ms | `ServiceIsolateStartup`            |
| -78.3% |  -16.06ms |     0.2% → 0.1% |    20.5ms → 4.4ms |       2 |    10.2ms → 2.2ms |    14.8ms → 2.9ms | `ReadProgramSnapshot`              |
| -56.2% |  -15.32ms |     0.3% → 0.1% |   27.3ms → 11.9ms |       2 |    13.6ms → 6.0ms |    26.6ms → 9.9ms | `ReadAlloc`                        |
| -78.6% |  -13.30ms |    0.2% → <0.1% |    16.9ms → 3.6ms |     425 |    39.8µs → 8.5µs |     7.4ms → 1.9ms | `AllocateFinalizeClass`            |
| -78.7% |  -11.64ms |    0.2% → <0.1% |    14.8ms → 3.2ms |       3 |     4.9ms → 1.1ms |    11.5ms → 1.5ms | `WeakTables`                       |
| -19.8% |   -9.49ms |     0.6% → 0.5% |   48.0ms → 38.5ms |       6 |     8.0ms → 6.4ms |   44.9ms → 29.4ms | `InitializeIsolate`                |
| -73.6% |   -6.20ms |    0.1% → <0.1% |     8.4ms → 2.2ms |       1 |     8.4ms → 2.2ms |     8.4ms → 2.2ms | `CreateIsolateGroupAndSetupHelper` |
| -48.2% |   -3.26ms |    0.1% → <0.1% |     6.8ms → 3.5ms |  8 → 10 |     0.8ms → 0.3ms |     6.0ms → 3.1ms | `HandleOOBMessage`                 |
| -77.1% |   -3.20ms |           <0.1% |     4.1ms → 0.9ms |       2 |     2.1ms → 0.5ms |     2.9ms → 0.7ms | `PostLoad`                         |
|  -5.9% |   -1.69ms |            0.3% |   28.5ms → 26.8ms |      71 |             0.4ms |    9.0ms → 13.1ms | `FinishTopLevelClassLoading`       |
| -88.1% |   -1.43ms |           <0.1% |     1.6ms → 0.2ms |      14 |    0.1ms → 13.8µs |    1.1ms → 47.0µs | `CopyMutableObjectGraph`           |
| -68.3% |   -1.34ms |           <0.1% |     2.0ms → 0.6ms |   4 → 5 |     0.5ms → 0.1ms |     1.4ms → 0.6ms | `StartIncrementalCompact`          |
| -19.5% |   -1.31ms |            0.1% |     6.7ms → 5.4ms |   8 → 5 |     0.8ms → 1.1ms |     4.0ms → 2.2ms | `ForwardStoreBuffer`               |

##### Script

| Change |     Delta |               % |            Time |   Count |              Mean |           Max | Span            |
| -----: | --------: | --------------: | --------------: | ------: | ----------------: | ------------: | --------------- |
|  -3.0% | -626.36ms | 248.5% → 244.0% | 20.75s → 20.12s | 31 → 30 | 669.4ms → 670.8ms | 6.10s → 6.48s | `HandleMessage` |

##### Compilation

| Change |    Delta |            % |            Time | Count |           Mean |            Max | Span                    |
| -----: | -------: | -----------: | --------------: | ----: | -------------: | -------------: | ----------------------- |
| -51.4% | -37.48ms |  0.9% → 0.4% | 72.9ms → 35.4ms |   715 | 0.1ms → 49.5µs | 12.0ms → 2.2ms | `FinalizeClass`         |
| -78.6% | -13.30ms | 0.2% → <0.1% |  16.9ms → 3.6ms |   425 | 39.8µs → 8.5µs |  7.4ms → 1.9ms | `AllocateFinalizeClass` |

##### Garbage collection

| Change |    Delta |             % |              Time |   Count |            Mean |             Max | Span                      |
| -----: | -------: | ------------: | ----------------: | ------: | --------------: | --------------: | ------------------------- |
|  -8.6% | -97.00ms | 13.4% → 12.4% |     1.12s → 1.03s | 56 → 58 | 20.1ms → 17.7ms | 63.6ms → 58.3ms | `Scavenge`                |
| -26.8% | -52.23ms |   2.3% → 1.7% | 194.9ms → 142.6ms | 12 → 15 |  16.2ms → 9.5ms | 30.8ms → 18.5ms | `ConcurrentMark`          |
| -78.7% | -11.64ms |  0.2% → <0.1% |    14.8ms → 3.2ms |       3 |   4.9ms → 1.1ms |  11.5ms → 1.5ms | `WeakTables`              |
| -68.3% |  -1.34ms |         <0.1% |     2.0ms → 0.6ms |   4 → 5 |   0.5ms → 0.1ms |   1.4ms → 0.6ms | `StartIncrementalCompact` |
| -19.5% |  -1.31ms |          0.1% |     6.7ms → 5.4ms |   8 → 5 |   0.8ms → 1.1ms |   4.0ms → 2.2ms | `ForwardStoreBuffer`      |
| -45.5% |  -0.91ms |         <0.1% |     2.0ms → 1.1ms |   2 → 5 |   1.0ms → 0.2ms |   1.4ms → 0.8ms | `SweepNew`                |
| -20.7% |  -0.65ms |         <0.1% |     3.2ms → 2.5ms | 12 → 16 |   0.3ms → 0.2ms |           0.8ms | `ProcessDeferredMarking`  |
| -22.7% |  -0.39ms |         <0.1% |     1.7ms → 1.3ms |   4 → 5 |   0.4ms → 0.3ms |           0.5ms | `ProcessWeakTables`       |
| -31.2% |  -0.15ms |         <0.1% |     0.5ms → 0.3ms |      21 | 22.1µs → 15.2µs |           0.1ms | `MournWeakTables`         |
| -35.7% | -20.00µs |         <0.1% |    0.1ms → 36.0µs |   8 → 5 |   7.0µs → 7.2µs | 14.0µs → 13.0µs | `ForwardRememberedCards`  |
| -25.9% |  -7.00µs |         <0.1% |   27.0µs → 20.0µs |   4 → 5 |   6.8µs → 4.0µs |  14.0µs → 8.0µs | `ProcessWeakHandles`      |
| -75.0% |  -3.00µs |         <0.1% |     4.0µs → 1.0µs |   8 → 5 |   0.5µs → 0.2µs |           1.0µs | `Views`                   |
| -25.0% |  -1.00µs |         <0.1% |     4.0µs → 3.0µs |   8 → 5 |   0.5µs → 0.6µs |   3.0µs → 2.0µs | `SuspendStates`           |

##### Other

|  Change |     Delta |            % |              Time |  Count |              Mean |               Max | Span                               |
| ------: | --------: | -----------: | ----------------: | -----: | ----------------: | ----------------: | ---------------------------------- |
|  -55.8% | -159.15ms |  3.4% → 1.5% | 285.1ms → 126.0ms |      2 |  142.5ms → 63.0ms |  259.4ms → 78.7ms | `ReadFill`                         |
|  -41.6% |  -77.04ms |  2.2% → 1.3% | 185.1ms → 108.0ms |      1 | 185.1ms → 108.0ms | 185.1ms → 108.0ms | `LoadKernel`                       |
|  -38.4% |  -19.86ms |  0.6% → 0.4% |   51.7ms → 31.9ms |      1 |   51.7ms → 31.9ms |   51.7ms → 31.9ms | `DFE::ReadScript`                  |
|  -91.0% |  -19.83ms | 0.3% → <0.1% |    21.8ms → 2.0ms |      1 |    21.8ms → 2.0ms |    21.8ms → 2.0ms | `ServiceIsolateStartup`            |
|  -78.3% |  -16.06ms |  0.2% → 0.1% |    20.5ms → 4.4ms |      2 |    10.2ms → 2.2ms |    14.8ms → 2.9ms | `ReadProgramSnapshot`              |
|  -56.2% |  -15.32ms |  0.3% → 0.1% |   27.3ms → 11.9ms |      2 |    13.6ms → 6.0ms |    26.6ms → 9.9ms | `ReadAlloc`                        |
|  -19.8% |   -9.49ms |  0.6% → 0.5% |   48.0ms → 38.5ms |      6 |     8.0ms → 6.4ms |   44.9ms → 29.4ms | `InitializeIsolate`                |
|  -73.6% |   -6.20ms | 0.1% → <0.1% |     8.4ms → 2.2ms |      1 |     8.4ms → 2.2ms |     8.4ms → 2.2ms | `CreateIsolateGroupAndSetupHelper` |
|  -48.2% |   -3.26ms | 0.1% → <0.1% |     6.8ms → 3.5ms | 8 → 10 |     0.8ms → 0.3ms |     6.0ms → 3.1ms | `HandleOOBMessage`                 |
|  -77.1% |   -3.20ms |        <0.1% |     4.1ms → 0.9ms |      2 |     2.1ms → 0.5ms |     2.9ms → 0.7ms | `PostLoad`                         |
|   -5.9% |   -1.69ms |         0.3% |   28.5ms → 26.8ms |     71 |             0.4ms |    9.0ms → 13.1ms | `FinishTopLevelClassLoading`       |
|  -88.1% |   -1.43ms |        <0.1% |     1.6ms → 0.2ms |     14 |    0.1ms → 13.8µs |    1.1ms → 47.0µs | `CopyMutableObjectGraph`           |
|  -38.1% |   -0.30ms |        <0.1% |     0.8ms → 0.5ms |      7 |             0.1ms |     0.8ms → 0.5ms | `ProcessPendingClasses`            |
| removed |   -3.00µs | <0.1% → 0.0% |       3.0µs → 0ms |      2 |       1.5µs → 0ms |       2.0µs → 0ms | `Object::Init`                     |

#### Parents

Parent spans with the largest change in contribution to each span's self time.

##### `CompileFunction`

| Change |     Delta |             % |            Time |         Count |          Mean |               Max | Parent                             |
| -----: | --------: | ------------: | --------------: | ------------: | ------------: | ----------------: | ---------------------------------- |
| +14.9% | +527.23ms | 98.6% → 99.0% |   3.53s → 4.06s | 4,319 → 4,296 | 0.8ms → 0.9ms | 140.7ms → 264.8ms | `HandleMessage`                    |
| -23.3% |   -9.96ms |   1.2% → 0.8% | 42.8ms → 32.9ms |           194 |         0.2ms |     5.6ms → 6.0ms | `CreateIsolateGroupAndSetupHelper` |
| +21.2% |   +0.50ms |          0.1% |   2.3ms → 2.8ms |            20 |         0.1ms |     0.9ms → 0.8ms | `ServiceIsolateStartup`            |

##### `ParallelMark`

|  Change |    Delta |             % |            Time | Count |           Mean |             Max | Parent                               |
| ------: | -------: | ------------: | --------------: | ----: | -------------: | --------------: | ------------------------------------ |
|  +70.9% | +21.60ms | 51.3% → 51.6% | 30.5ms → 52.1ms | 4 → 5 | 7.6ms → 10.4ms | 22.1ms → 44.9ms | `CollectOldGeneration`               |
|  -75.6% | -16.36ms |  36.4% → 5.2% |  21.6ms → 5.3ms | 1 → 2 | 21.6ms → 2.6ms |  21.6ms → 3.7ms | `CompileFunctionOptimizedBackground` |
| removed |  -7.27ms |  12.2% → 0.0% |     7.3ms → 0ms | 1 → 0 |    7.3ms → 0ms |     7.3ms → 0ms | `HandleMessage`                      |

##### `FinishClassLoading`

| Change |    Delta |      % |              Time | Count |          Mean |             Max | Parent          |
| -----: | -------: | -----: | ----------------: | ----: | ------------: | --------------: | --------------- |
| +23.1% | +35.15ms | 100.0% | 152.5ms → 187.6ms |   644 | 0.2ms → 0.3ms | 11.6ms → 43.9ms | `FinalizeClass` |

##### `Sweep`

|  Change |    Delta |             % |            Time |  Count |            Mean |             Max | Parent                               |
| ------: | -------: | ------------: | --------------: | -----: | --------------: | --------------: | ------------------------------------ |
| +193.9% | +41.39ms | 62.9% → 91.8% | 21.3ms → 62.7ms |  4 → 5 |  5.3ms → 12.5ms | 10.3ms → 20.4ms | `ConcurrentSweep`                    |
|  -55.1% |  -6.87ms |  36.8% → 8.2% |  12.5ms → 5.6ms | 3 → 12 |   4.2ms → 0.5ms |  12.0ms → 4.5ms | `HandleMessage`                      |
|  -68.9% |  -0.07ms |  0.3% → <0.1% |  0.1ms → 33.0µs |  3 → 1 | 35.3µs → 33.0µs | 37.0µs → 33.0µs | `CompileFunctionOptimizedBackground` |

##### `CollectNewGeneration`

|  Change |    Delta |              % |            Time |   Count |          Mean |            Max | Parent                               |
| ------: | -------: | -------------: | --------------: | ------: | ------------: | -------------: | ------------------------------------ |
| +183.0% | +34.14ms | 100.0% → 99.4% | 18.7ms → 52.8ms | 21 → 18 | 0.9ms → 2.9ms | 6.0ms → 24.4ms | `HandleMessage`                      |
|     new |  +0.20ms |    0.0% → 0.4% |     0ms → 0.2ms |   0 → 2 |   0ms → 0.1ms |    0ms → 0.1ms | `CompileFunctionOptimizedBackground` |
|     new |  +0.10ms |    0.0% → 0.2% |     0ms → 0.1ms |   0 → 1 |   0ms → 0.1ms |    0ms → 0.1ms | `CompileFunction`                    |

##### `CompileFunctionOptimizedOSR`

|  Change |    Delta |      % |           Time | Count |           Mean |            Max | Parent          |
| ------: | -------: | -----: | -------------: | ----: | -------------: | -------------: | --------------- |
| +206.8% | +20.17ms | 100.0% | 9.8ms → 29.9ms |     2 | 4.9ms → 15.0ms | 7.6ms → 15.5ms | `HandleMessage` |

##### `IterateStoreBuffers`

| Change |    Delta |      % |            Time |   Count |          Mean |           Max | Parent     |
| -----: | -------: | -----: | --------------: | ------: | ------------: | ------------: | ---------- |
| +44.6% | +12.74ms | 100.0% | 28.5ms → 41.3ms | 41 → 40 | 0.7ms → 1.0ms | 7.0ms → 9.8ms | `Scavenge` |

##### `ForwardNewSpace`

|    Change |   Delta |              % |          Time | Count |          Mean |           Max | Parent                     |
| --------: | ------: | -------------: | ------------: | ----: | ------------: | ------------: | -------------------------- |
|   +189.0% | +4.19ms | 100.0% → 54.4% | 2.2ms → 6.4ms | 3 → 2 | 0.7ms → 3.2ms | 1.0ms → 3.4ms | `FinishIncrementalCompact` |
| +10300.0% | +0.10ms |   <0.1% → 0.9% | 1.0µs → 0.1ms |     1 | 1.0µs → 0.1ms | 1.0µs → 0.1ms | `HandleMessage`            |

##### `Deoptimize`

| Change |   Delta |      % |           Time |   Count |          Mean |           Max | Parent          |
| -----: | ------: | -----: | -------------: | ------: | ------------: | ------------: | --------------- |
| +94.1% | +7.92ms | 100.0% | 8.4ms → 16.3ms | 61 → 43 | 0.1ms → 0.4ms | 3.4ms → 3.3ms | `HandleMessage` |

##### `Epilogue`

|  Change |   Delta |      % |           Time | Count |          Mean |           Max | Parent                 |
| ------: | ------: | -----: | -------------: | ----: | ------------: | ------------: | ---------------------- |
| +252.6% | +7.82ms | 100.0% | 3.1ms → 10.9ms |    21 | 0.1ms → 0.5ms | 1.5ms → 7.4ms | `CollectNewGeneration` |

##### `StartConcurrentMarking`

| Change |   Delta |             % |          Time | Count |          Mean |           Max | Parent                               |
| -----: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | ------------------------------------ |
|    new | +7.36ms |  0.0% → 95.7% |   0ms → 7.4ms | 0 → 1 |   0ms → 7.4ms |   0ms → 7.4ms | `CompileFunctionOptimizedBackground` |
| -57.7% | -0.45ms | 100.0% → 4.3% | 0.8ms → 0.3ms |     4 | 0.2ms → 0.1ms | 0.5ms → 0.1ms | `HandleMessage`                      |

##### `SweepExecutable`

|  Change |   Delta |            % |          Time | Count |          Mean |           Max | Parent                 |
| ------: | ------: | -----------: | ------------: | ----: | ------------: | ------------: | ---------------------- |
| +154.6% | +3.66ms |       100.0% | 2.4ms → 6.0ms | 4 → 5 | 0.6ms → 1.2ms | 0.9ms → 4.3ms | `CollectOldGeneration` |
|     new | +1.00µs | 0.0% → <0.1% |   0ms → 1.0µs | 2 → 3 |   0ms → 0.3µs |   0ms → 1.0µs | `HandleMessage`        |

##### `FinishIncrementalCompact`

| Change |   Delta |      % |            Time | Count |          Mean |             Max | Parent                 |
| -----: | ------: | -----: | --------------: | ----: | ------------: | --------------: | ---------------------- |
| +14.0% | +2.60ms | 100.0% | 18.6ms → 21.2ms | 4 → 5 | 4.6ms → 4.2ms | 12.9ms → 20.0ms | `CollectOldGeneration` |

##### `PruneFreeLists`

| Change |   Delta |             % |          Time | Count |          Mean |           Max | Parent                               |
| -----: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | ------------------------------------ |
| +68.1% | +3.77ms | 48.3% → 69.3% | 5.5ms → 9.3ms |     3 | 1.8ms → 3.1ms | 2.2ms → 6.8ms | `StartIncrementalCompact`            |
| -22.1% | -0.95ms | 37.4% → 24.8% | 4.3ms → 3.3ms | 3 → 2 | 1.4ms → 1.7ms | 1.4ms → 3.2ms | `CompileFunctionOptimizedBackground` |
| -52.3% | -0.86ms |  14.3% → 5.8% | 1.6ms → 0.8ms | 1 → 2 | 1.6ms → 0.4ms | 1.6ms → 0.6ms | `HandleMessage`                      |

##### `ProcessIsolateGroupRoots`

|  Change |   Delta |             % |          Time | Count |          Mean |           Max | Parent           |
| ------: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | ---------------- |
| +141.8% | +1.68ms | 52.4% → 71.6% | 1.2ms → 2.9ms | 4 → 5 | 0.3ms → 0.6ms | 0.4ms → 1.6ms | `ConcurrentMark` |
|   +5.4% | +0.06ms | 47.6% → 28.4% |         1.1ms | 4 → 5 | 0.3ms → 0.2ms | 0.6ms → 0.5ms | `ParallelMark`   |

##### `IterateIsolateRoots`

| Change |   Delta |      % |            Time | Count |          Mean |            Max | Parent     |
| -----: | ------: | -----: | --------------: | ----: | ------------: | -------------: | ---------- |
|  +5.0% | +1.40ms | 100.0% | 28.1ms → 29.5ms |    21 | 1.3ms → 1.4ms | 9.5ms → 10.8ms | `Scavenge` |

##### `SweepLarge`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent            |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------------- |
| +82.3% | +1.12ms | 100.0% | 1.4ms → 2.5ms | 4 → 5 | 0.3ms → 0.5ms | 0.6ms → 1.1ms | `ConcurrentSweep` |

##### `Evacuate`

|  Change |   Delta |             % |          Time | Count |          Mean |           Max | Parent                               |
| ------: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | ------------------------------------ |
| removed | -0.47ms |  18.7% → 0.0% |   0.5ms → 0ms | 2 → 0 |   0.2ms → 0ms |   0.5ms → 0ms | `CompileFunctionOptimizedBackground` |
|  +13.0% | +0.21ms | 65.2% → 56.0% | 1.6ms → 1.8ms |     3 | 0.5ms → 0.6ms | 1.1ms → 1.3ms | `FinishIncrementalCompact`           |
|  -46.9% | -0.19ms |  16.1% → 6.5% | 0.4ms → 0.2ms | 3 → 1 | 0.1ms → 0.2ms | 0.4ms → 0.2ms | `HandleMessage`                      |

##### `UpdateGrowthLimit`

|   Change |    Delta |             % |            Time | Count |            Mean |             Max | Parent                  |
| -------: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | ----------------------- |
| +1392.2% |  +0.71ms | 67.1% → 95.5% |   0.1ms → 0.8ms | 4 → 5 |  12.8µs → 0.2ms |  30.0µs → 0.7ms | `CollectOldGeneration`  |
|   +45.5% | +10.00µs |  28.9% → 4.0% | 22.0µs → 32.0µs |     2 | 11.0µs → 16.0µs | 16.0µs → 30.0µs | `ReadProgramSnapshot`   |
|  +100.0% |  +1.00µs |   1.3% → 0.3% |   1.0µs → 2.0µs |     1 |   1.0µs → 2.0µs |   1.0µs → 2.0µs | `ServiceIsolateStartup` |

##### `MarkEvacuationCandidates`

|  Change |   Delta |             % |          Time | Count |          Mean |           Max | Parent                               |
| ------: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | ------------------------------------ |
| +201.6% | +0.63ms | 99.4% → 99.9% | 0.3ms → 0.9ms |     3 | 0.1ms → 0.3ms | 0.2ms → 0.7ms | `StartIncrementalCompact`            |
|  -50.0% | -1.00µs |   0.6% → 0.1% | 2.0µs → 1.0µs | 3 → 1 | 0.7µs → 1.0µs |         1.0µs | `CompileFunctionOptimizedBackground` |

##### `SelectEvacuationCandidates`

|  Change |   Delta |      % |          Time | Count |  Mean |           Max | Parent                    |
| ------: | ------: | -----: | ------------: | ----: | ----: | ------------: | ------------------------- |
| +261.0% | +0.52ms | 100.0% | 0.2ms → 0.7ms | 4 → 5 | 0.1ms | 0.1ms → 0.5ms | `StartIncrementalCompact` |

##### `ProcessRememberedSet`

| Change |   Delta |      % |          Time | Count |  Mean |           Max | Parent         |
| -----: | ------: | -----: | ------------: | ----: | ----: | ------------: | -------------- |
| +68.3% | +0.42ms | 100.0% | 0.6ms → 1.0ms | 4 → 5 | 0.2ms | 0.4ms → 0.6ms | `ParallelMark` |

##### `Roots`

| Change |   Delta |              % |          Time | Count |          Mean |           Max | Parent                     |
| -----: | ------: | -------------: | ------------: | ----: | ------------: | ------------: | -------------------------- |
| +35.4% | +0.19ms | 100.0% → 89.7% | 0.5ms → 0.7ms | 3 → 2 | 0.2ms → 0.4ms | 0.3ms → 0.6ms | `FinishIncrementalCompact` |
|    new | +0.08ms |   0.0% → 10.3% |   0ms → 0.1ms | 0 → 1 |   0ms → 0.1ms |   0ms → 0.1ms | `HandleMessage`            |

##### `IterateRememberedCards`

| Change |   Delta |      % |          Time |   Count |          Mean |            Max | Parent     |
| -----: | ------: | -----: | ------------: | ------: | ------------: | -------------: | ---------- |
| +28.9% | +0.12ms | 100.0% | 0.4ms → 0.5ms | 56 → 58 | 7.3µs → 9.1µs | 36.0µs → 0.1ms | `Scavenge` |

##### `Prologue`

| Change |    Delta |      % |  Time | Count |          Mean |            Max | Parent                 |
| -----: | -------: | -----: | ----: | ----: | ------------: | -------------: | ---------------------- |
| +16.7% | +21.00µs | 100.0% | 0.1ms |    21 | 6.0µs → 7.0µs | 23.0µs → 0.1ms | `CollectNewGeneration` |

##### `MournWeakHandles`

| Change |   Delta |      % |  Time | Count |          Mean |             Max | Parent     |
| -----: | ------: | -----: | ----: | ----: | ------------: | --------------: | ---------- |
| +12.9% | +9.00µs | 100.0% | 0.1ms |    21 | 3.3µs → 3.8µs | 25.0µs → 24.0µs | `Scavenge` |

##### `ValidateMessageObject`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent          |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | --------------- |
| +25.0% | +1.00µs | 100.0% | 4.0µs → 5.0µs |     4 | 1.0µs → 1.3µs | 1.0µs → 2.0µs | `HandleMessage` |

##### `ReadFill`

| Change |     Delta |      % |              Time | Count |             Mean |              Max | Parent                |
| -----: | --------: | -----: | ----------------: | ----: | ---------------: | ---------------: | --------------------- |
| -55.8% | -159.15ms | 100.0% | 285.1ms → 126.0ms |     2 | 142.5ms → 63.0ms | 259.4ms → 78.7ms | `ReadProgramSnapshot` |

##### `Scavenge`

|  Change |    Delta |             % |              Time |   Count |            Mean |             Max | Parent                               |
| ------: | -------: | ------------: | ----------------: | ------: | --------------: | --------------: | ------------------------------------ |
|  -16.0% | -70.92ms | 39.5% → 36.4% | 443.9ms → 372.9ms | 16 → 19 | 27.7ms → 19.6ms | 63.6ms → 46.3ms | `HandleMessage`                      |
| +437.9% | +23.25ms |   0.5% → 2.8% |    5.3ms → 28.6ms |   1 → 2 |  5.3ms → 14.3ms |  5.3ms → 22.9ms | `CompileFunction`                    |
|   +7.4% | +17.80ms | 21.3% → 25.0% | 239.1ms → 256.9ms | 12 → 13 | 19.9ms → 19.8ms | 50.3ms → 58.0ms | `CompileFunctionOptimizedBackground` |
|   -0.5% |  -1.91ms | 31.3% → 34.0% | 350.9ms → 349.0ms |      21 | 16.7ms → 16.6ms | 63.6ms → 58.3ms | `CollectNewGeneration`               |

##### `LoadKernel`

| Change |    Delta |      % |              Time | Count |              Mean |               Max | Parent                             |
| -----: | -------: | -----: | ----------------: | ----: | ----------------: | ----------------: | ---------------------------------- |
| -41.6% | -77.04ms | 100.0% | 185.1ms → 108.0ms |     1 | 185.1ms → 108.0ms | 185.1ms → 108.0ms | `CreateIsolateGroupAndSetupHelper` |

##### `ConcurrentMark`

|  Change |    Delta |     % |           Time | Count |          Mean |            Max | Parent                   |
| ------: | -------: | ----: | -------------: | ----: | ------------: | -------------: | ------------------------ |
| +175.0% | +14.00µs | <0.1% | 8.0µs → 22.0µs | 4 → 5 | 2.0µs → 4.4µs | 6.0µs → 17.0µs | `StartConcurrentMarking` |

##### `FinalizeClass`

| Change |    Delta |             % |            Time | Count |            Mean |             Max | Parent                             |
| -----: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | ---------------------------------- |
| -55.0% | -37.20ms | 92.9% → 86.2% | 67.7ms → 30.5ms |   600 |           0.1ms |  12.0ms → 2.2ms | `CompileFunction`                  |
| -31.8% |  -0.16ms |   0.7% → 0.9% |   0.5ms → 0.3ms |     9 |  0.1ms → 36.9µs |           0.2ms | `CreateIsolateGroupAndSetupHelper` |
|  -2.2% |  -0.10ms |  6.3% → 12.8% |   4.6ms → 4.5ms |   103 | 44.9µs → 43.9µs |   0.5ms → 0.6ms | `FinalizeClass`                    |
| -23.3% | -10.00µs |          0.1% | 43.0µs → 33.0µs |     2 | 21.5µs → 16.5µs | 35.0µs → 29.0µs | `HandleMessage`                    |

##### `DFE::ReadScript`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Parent                             |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | ---------------------------------- |
| -38.4% | -19.86ms | 100.0% | 51.7ms → 31.9ms |     1 | 51.7ms → 31.9ms | 51.7ms → 31.9ms | `CreateIsolateGroupAndSetupHelper` |

##### `ReadProgramSnapshot`

| Change |    Delta |      % |           Time | Count |           Mean |            Max | Parent              |
| -----: | -------: | -----: | -------------: | ----: | -------------: | -------------: | ------------------- |
| -78.3% | -16.06ms | 100.0% | 20.5ms → 4.4ms |     2 | 10.2ms → 2.2ms | 14.8ms → 2.9ms | `InitializeIsolate` |

##### `ReadAlloc`

| Change |    Delta |      % |            Time | Count |           Mean |            Max | Parent                |
| -----: | -------: | -----: | --------------: | ----: | -------------: | -------------: | --------------------- |
| -56.2% | -15.32ms | 100.0% | 27.3ms → 11.9ms |     2 | 13.6ms → 6.0ms | 26.6ms → 9.9ms | `ReadProgramSnapshot` |

##### `AllocateFinalizeClass`

| Change |    Delta |             % |            Time |     Count |           Mean |            Max | Parent                               |
| -----: | -------: | ------------: | --------------: | --------: | -------------: | -------------: | ------------------------------------ |
| -78.7% | -13.29ms | 99.8% → 99.4% |  16.9ms → 3.6ms | 418 → 417 | 40.4µs → 8.6µs |  7.4ms → 1.9ms | `CompileFunction`                    |
| -33.3% |  -3.00µs |   0.1% → 0.2% |   9.0µs → 6.0µs |         3 |  3.0µs → 2.0µs |  4.0µs → 3.0µs | `HandleMessage`                      |
| -20.0% |  -1.00µs |  <0.1% → 0.1% |   5.0µs → 4.0µs |         2 |  2.5µs → 2.0µs |          3.0µs | `CreateIsolateGroupAndSetupHelper`   |
|  -7.1% |  -1.00µs |   0.1% → 0.4% | 14.0µs → 13.0µs |         2 |  7.0µs → 6.5µs | 10.0µs → 9.0µs | `CompileFunctionOptimizedBackground` |

##### `WeakTables`

| Change |    Delta |              % |           Time | Count |          Mean |            Max | Parent                     |
| -----: | -------: | -------------: | -------------: | ----: | ------------: | -------------: | -------------------------- |
| -83.2% | -12.30ms | 100.0% → 79.0% | 14.8ms → 2.5ms | 3 → 2 | 4.9ms → 1.2ms | 11.5ms → 1.5ms | `FinishIncrementalCompact` |
|    new |  +0.66ms |   0.0% → 21.0% |    0ms → 0.7ms | 0 → 1 |   0ms → 0.7ms |    0ms → 0.7ms | `HandleMessage`            |

##### `InitializeIsolate`

| Change |    Delta |             % |            Time | Count |            Mean |             Max | Parent                             |
| -----: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | ---------------------------------- |
| -34.6% | -15.56ms | 93.6% → 76.2% | 44.9ms → 29.4ms |     1 | 44.9ms → 29.4ms | 44.9ms → 29.4ms | `CreateIsolateGroupAndSetupHelper` |
| +42.5% |  +1.23ms |  6.0% → 10.7% |   2.9ms → 4.1ms |     1 |   2.9ms → 4.1ms |   2.9ms → 4.1ms | `ServiceIsolateStartup`            |

##### `PostLoad`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | --------------------- |
| -77.1% | -3.20ms | 100.0% | 4.1ms → 0.9ms |     2 | 2.1ms → 0.5ms | 2.9ms → 0.7ms | `ReadProgramSnapshot` |

##### `FinishTopLevelClassLoading`

| Change |   Delta |      % |            Time | Count |  Mean |            Max | Parent          |
| -----: | ------: | -----: | --------------: | ----: | ----: | -------------: | --------------- |
|  -5.9% | -1.69ms | 100.0% | 28.5ms → 26.8ms |    71 | 0.4ms | 9.0ms → 13.1ms | `FinalizeClass` |

##### `CopyMutableObjectGraph`

| Change |   Delta |             % |          Time | Count |           Mean |            Max | Parent          |
| -----: | ------: | ------------: | ------------: | ----: | -------------: | -------------: | --------------- |
| -91.4% | -1.46ms | 98.4% → 71.5% | 1.6ms → 0.1ms |     8 | 0.2ms → 17.3µs | 1.1ms → 47.0µs | `HandleMessage` |

##### `StartIncrementalCompact`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                   |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------------------------ |
| -68.3% | -1.34ms | 100.0% | 2.0ms → 0.6ms | 4 → 5 | 0.5ms → 0.1ms | 1.4ms → 0.6ms | `StartConcurrentMarking` |

##### `ForwardStoreBuffer`

| Change |   Delta |             % |          Time | Count |          Mean |           Max | Parent                     |
| -----: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | -------------------------- |
| -94.6% | -3.81ms |  59.7% → 4.0% | 4.0ms → 0.2ms | 2 → 1 | 2.0ms → 0.2ms | 4.0ms → 0.2ms | `HandleMessage`            |
| +20.4% | +0.56ms | 40.3% → 60.3% | 2.7ms → 3.3ms | 3 → 2 | 0.9ms → 1.6ms | 1.6ms → 2.2ms | `FinishIncrementalCompact` |

##### `SweepNew`

| Change |   Delta |             % |           Time | Count |           Mean |            Max | Parent                               |
| -----: | ------: | ------------: | -------------: | ----: | -------------: | -------------: | ------------------------------------ |
| -96.5% | -1.31ms |  68.0% → 4.4% | 1.4ms → 48.0µs | 1 → 2 | 1.4ms → 24.0µs | 1.4ms → 48.0µs | `HandleMessage`                      |
|    new | +0.21ms |  0.0% → 19.5% |    0ms → 0.2ms | 0 → 1 |    0ms → 0.2ms |    0ms → 0.2ms | `CompileFunctionOptimizedBackground` |
| +29.4% | +0.19ms | 32.0% → 76.1% |  0.6ms → 0.8ms | 1 → 2 |  0.6ms → 0.4ms |  0.6ms → 0.8ms | `CollectOldGeneration`               |

##### `ProcessDeferredMarking`

| Change |   Delta |      % |          Time |   Count |          Mean |   Max | Parent         |
| -----: | ------: | -----: | ------------: | ------: | ------------: | ----: | -------------- |
| -20.7% | -0.65ms | 100.0% | 3.2ms → 2.5ms | 12 → 16 | 0.3ms → 0.2ms | 0.8ms | `ParallelMark` |

##### `ProcessWeakTables`

| Change |   Delta |      % |          Time | Count |          Mean |   Max | Parent         |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ----: | -------------- |
| -22.7% | -0.39ms | 100.0% | 1.7ms → 1.3ms | 4 → 5 | 0.4ms → 0.3ms | 0.5ms | `ParallelMark` |

##### `MournWeakTables`

| Change |   Delta |      % |          Time | Count |            Mean |   Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | --------------: | ----: | ---------- |
| -31.2% | -0.15ms | 100.0% | 0.5ms → 0.3ms |    21 | 22.1µs → 15.2µs | 0.1ms | `Scavenge` |

##### `ForwardRememberedCards`

|  Change |    Delta |             % |            Time | Count |           Mean |             Max | Parent                               |
| ------: | -------: | ------------: | --------------: | ----: | -------------: | --------------: | ------------------------------------ |
|  -45.8% | -11.00µs | 42.9% → 36.1% | 24.0µs → 13.0µs | 3 → 1 | 8.0µs → 13.0µs | 14.0µs → 13.0µs | `HandleMessage`                      |
|  -37.5% |  -9.00µs | 42.9% → 41.7% | 24.0µs → 15.0µs |     3 |  8.0µs → 5.0µs |   9.0µs → 8.0µs | `FinishIncrementalCompact`           |
| removed |  -8.00µs |  14.3% → 0.0% |     8.0µs → 0ms | 2 → 0 |    4.0µs → 0ms |     5.0µs → 0ms | `CompileFunctionOptimizedBackground` |

##### `ProcessWeakHandles`

| Change |   Delta |      % |            Time | Count |          Mean |            Max | Parent         |
| -----: | ------: | -----: | --------------: | ----: | ------------: | -------------: | -------------- |
| -25.9% | -7.00µs | 100.0% | 27.0µs → 20.0µs | 4 → 5 | 6.8µs → 4.0µs | 14.0µs → 8.0µs | `ParallelMark` |

##### `Views`

|  Change |   Delta |            % |        Time | Count |        Mean |         Max | Parent                     |
| ------: | ------: | -----------: | ----------: | ----: | ----------: | ----------: | -------------------------- |
| removed | -3.00µs | 75.0% → 0.0% | 3.0µs → 0ms | 3 → 0 | 1.0µs → 0ms | 1.0µs → 0ms | `HandleMessage`            |
| removed | -1.00µs | 25.0% → 0.0% | 1.0µs → 0ms |     2 | 0.5µs → 0ms | 1.0µs → 0ms | `FinishIncrementalCompact` |

##### `SuspendStates`

| Change |   Delta |              % |          Time | Count |          Mean |           Max | Parent                     |
| -----: | ------: | -------------: | ------------: | ----: | ------------: | ------------: | -------------------------- |
| -75.0% | -3.00µs | 100.0% → 33.3% | 4.0µs → 1.0µs |     3 | 1.3µs → 0.3µs | 3.0µs → 1.0µs | `FinishIncrementalCompact` |
|    new | +2.00µs |   0.0% → 66.7% |   0ms → 2.0µs | 3 → 1 |   0ms → 2.0µs |   0ms → 2.0µs | `HandleMessage`            |

##### `ProcessPendingClasses`

|  Change |   Delta |             % |          Time | Count |          Mean |           Max | Parent                             |
| ------: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | ---------------------------------- |
|  -37.9% | -0.29ms | 99.2% → 99.6% | 0.8ms → 0.5ms |     1 | 0.8ms → 0.5ms | 0.8ms → 0.5ms | `LoadKernel`                       |
| removed | -1.00µs |   0.1% → 0.0% |   1.0µs → 0ms |     1 |   1.0µs → 0ms |   1.0µs → 0ms | `ServiceIsolateStartup`            |
|     new | +1.00µs |   0.0% → 0.2% |   0ms → 1.0µs |     1 |   0ms → 1.0µs |   0ms → 1.0µs | `CreateIsolateGroupAndSetupHelper` |

##### `Object::Init`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent              |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ------------------- |
| removed | -3.00µs | 100.0% → 0.0% | 3.0µs → 0ms | 2 → 1 | 1.5µs → 0ms | 2.0µs → 0ms | `InitializeIsolate` |

### Total time

#### Regressions

Thread spans with the largest increase in time, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |             % |              Time |         Count |             Mean |               Max | Span                                 |
| ------: | --------: | ------------: | ----------------: | ------------: | ---------------: | ----------------: | ------------------------------------ |
|  +13.8% | +529.33ms | 46.1% → 53.1% |     3.85s → 4.38s | 4,584 → 4,561 |    0.8ms → 1.0ms | 141.0ms → 264.8ms | `CompileFunction`                    |
|   +7.1% | +440.06ms | 74.0% → 80.3% |     6.18s → 6.62s |     924 → 927 |    6.7ms → 7.1ms | 674.4ms → 292.8ms | `CompileFunctionOptimizedBackground` |
|  +13.0% |  +53.07ms |   4.9% → 5.6% | 407.7ms → 460.7ms |            21 |  19.4ms → 21.9ms |   65.0ms → 85.9ms | `CollectNewGeneration`               |
| +187.2% |  +42.51ms |   0.3% → 0.8% |   22.7ms → 65.2ms |         4 → 5 |   5.7ms → 13.0ms |   10.8ms → 20.5ms | `ConcurrentSweep`                    |
|  +62.1% |  +40.95ms |   0.8% → 1.3% |  66.0ms → 106.9ms |         6 → 8 |  11.0ms → 13.4ms |   23.6ms → 45.2ms | `ParallelMark`                       |
|  +62.9% |  +39.07ms |   0.7% → 1.2% |  62.1ms → 101.2ms |             1 | 62.1ms → 101.2ms |  62.1ms → 101.2ms | `ServiceIsolateStartup`              |
|  +23.1% |  +35.15ms |   1.8% → 2.3% | 152.5ms → 187.6ms |           644 |    0.2ms → 0.3ms |   11.6ms → 43.9ms | `FinishClassLoading`                 |
| +101.5% |  +34.44ms |   0.4% → 0.8% |   33.9ms → 68.4ms |       10 → 18 |    3.4ms → 3.8ms |   12.0ms → 20.4ms | `Sweep`                              |
| +206.8% |  +20.17ms |   0.1% → 0.4% |    9.8ms → 29.9ms |             2 |   4.9ms → 15.0ms |    7.6ms → 15.5ms | `CompileFunctionOptimizedOSR`        |
|  +24.3% |  +19.75ms |   1.0% → 1.2% |  81.1ms → 100.9ms |         4 → 5 |  20.3ms → 20.2ms |   51.7ms → 72.6ms | `CollectOldGeneration`               |
|  +44.6% |  +12.74ms |   0.3% → 0.5% |   28.5ms → 41.3ms |       56 → 58 |    0.5ms → 0.7ms |     7.0ms → 9.8ms | `IterateStoreBuffers`                |
| +106.2% |  +10.61ms |   0.1% → 0.2% |   10.0ms → 20.6ms |         4 → 5 |    2.5ms → 4.1ms |     4.1ms → 7.8ms | `StartConcurrentMarking`             |
| +431.2% |   +9.55ms |  <0.1% → 0.1% |    2.2ms → 11.8ms |         8 → 5 |    0.3ms → 2.4ms |     1.0ms → 5.3ms | `ForwardNewSpace`                    |
|  +94.1% |   +7.92ms |   0.1% → 0.2% |    8.4ms → 16.3ms |       61 → 43 |    0.1ms → 0.4ms |     3.4ms → 3.3ms | `Deoptimize`                         |
| +252.6% |   +7.82ms |  <0.1% → 0.1% |    3.1ms → 10.9ms |            21 |    0.1ms → 0.5ms |     1.5ms → 7.4ms | `Epilogue`                           |
| +154.6% |   +3.67ms |  <0.1% → 0.1% |     2.4ms → 6.0ms |        9 → 12 |    0.3ms → 0.5ms |     0.9ms → 4.3ms | `SweepExecutable`                    |
|  +44.6% |   +3.58ms |          0.1% |    8.0ms → 11.6ms |         4 → 5 |    2.0ms → 2.3ms |     3.2ms → 7.5ms | `StartIncrementalCompact`            |
|  +17.1% |   +1.96ms |   0.1% → 0.2% |   11.5ms → 13.4ms |             7 |    1.6ms → 1.9ms |     2.2ms → 6.8ms | `PruneFreeLists`                     |
|  +76.9% |   +1.74ms |         <0.1% |     2.3ms → 4.0ms |        8 → 10 |    0.3ms → 0.4ms |     0.6ms → 1.6ms | `ProcessIsolateGroupRoots`           |
|   +5.0% |   +1.40ms |   0.3% → 0.4% |   28.1ms → 29.5ms |            21 |    1.3ms → 1.4ms |    9.5ms → 10.8ms | `IterateIsolateRoots`                |

##### Compilation

|  Change |     Delta |             % |           Time |         Count |           Mean |               Max | Span                                 |
| ------: | --------: | ------------: | -------------: | ------------: | -------------: | ----------------: | ------------------------------------ |
|  +13.8% | +529.33ms | 46.1% → 53.1% |  3.85s → 4.38s | 4,584 → 4,561 |  0.8ms → 1.0ms | 141.0ms → 264.8ms | `CompileFunction`                    |
|   +7.1% | +440.06ms | 74.0% → 80.3% |  6.18s → 6.62s |     924 → 927 |  6.7ms → 7.1ms | 674.4ms → 292.8ms | `CompileFunctionOptimizedBackground` |
| +206.8% |  +20.17ms |   0.1% → 0.4% | 9.8ms → 29.9ms |             2 | 4.9ms → 15.0ms |    7.6ms → 15.5ms | `CompileFunctionOptimizedOSR`        |
|  +94.1% |   +7.92ms |   0.1% → 0.2% | 8.4ms → 16.3ms |       61 → 43 |  0.1ms → 0.4ms |     3.4ms → 3.3ms | `Deoptimize`                         |

##### Garbage collection

|  Change |    Delta |            % |             Time |   Count |            Mean |             Max | Span                         |
| ------: | -------: | -----------: | ---------------: | ------: | --------------: | --------------: | ---------------------------- |
| +187.2% | +42.51ms |  0.3% → 0.8% |  22.7ms → 65.2ms |   4 → 5 |  5.7ms → 13.0ms | 10.8ms → 20.5ms | `ConcurrentSweep`            |
|  +62.1% | +40.95ms |  0.8% → 1.3% | 66.0ms → 106.9ms |   6 → 8 | 11.0ms → 13.4ms | 23.6ms → 45.2ms | `ParallelMark`               |
| +101.5% | +34.44ms |  0.4% → 0.8% |  33.9ms → 68.4ms | 10 → 18 |   3.4ms → 3.8ms | 12.0ms → 20.4ms | `Sweep`                      |
|  +44.6% | +12.74ms |  0.3% → 0.5% |  28.5ms → 41.3ms | 56 → 58 |   0.5ms → 0.7ms |   7.0ms → 9.8ms | `IterateStoreBuffers`        |
| +431.2% |  +9.55ms | <0.1% → 0.1% |   2.2ms → 11.8ms |   8 → 5 |   0.3ms → 2.4ms |   1.0ms → 5.3ms | `ForwardNewSpace`            |
| +252.6% |  +7.82ms | <0.1% → 0.1% |   3.1ms → 10.9ms |      21 |   0.1ms → 0.5ms |   1.5ms → 7.4ms | `Epilogue`                   |
| +154.6% |  +3.67ms | <0.1% → 0.1% |    2.4ms → 6.0ms |  9 → 12 |   0.3ms → 0.5ms |   0.9ms → 4.3ms | `SweepExecutable`            |
|  +44.6% |  +3.58ms |         0.1% |   8.0ms → 11.6ms |   4 → 5 |   2.0ms → 2.3ms |   3.2ms → 7.5ms | `StartIncrementalCompact`    |
|  +17.1% |  +1.96ms |  0.1% → 0.2% |  11.5ms → 13.4ms |       7 |   1.6ms → 1.9ms |   2.2ms → 6.8ms | `PruneFreeLists`             |
|  +76.9% |  +1.74ms |        <0.1% |    2.3ms → 4.0ms |  8 → 10 |   0.3ms → 0.4ms |   0.6ms → 1.6ms | `ProcessIsolateGroupRoots`   |
|   +5.0% |  +1.40ms |  0.3% → 0.4% |  28.1ms → 29.5ms |      21 |   1.3ms → 1.4ms |  9.5ms → 10.8ms | `IterateIsolateRoots`        |
|  +82.3% |  +1.12ms |        <0.1% |    1.4ms → 2.5ms |   4 → 5 |   0.3ms → 0.5ms |   0.6ms → 1.1ms | `SweepLarge`                 |
|  +31.4% |  +0.78ms |        <0.1% |    2.5ms → 3.3ms |   8 → 5 |   0.3ms → 0.7ms |   1.1ms → 1.3ms | `Evacuate`                   |
| +948.7% |  +0.72ms |        <0.1% |    0.1ms → 0.8ms |   8 → 9 |   9.5µs → 0.1ms |  30.0µs → 0.7ms | `UpdateGrowthLimit`          |
| +200.0% |  +0.62ms |        <0.1% |    0.3ms → 0.9ms |       7 |  44.6µs → 0.1ms |   0.2ms → 0.7ms | `MarkEvacuationCandidates`   |
| +261.0% |  +0.52ms |        <0.1% |    0.2ms → 0.7ms |   4 → 5 |           0.1ms |   0.1ms → 0.5ms | `SelectEvacuationCandidates` |
|  +68.3% |  +0.42ms |        <0.1% |    0.6ms → 1.0ms |   4 → 5 |           0.2ms |   0.4ms → 0.6ms | `ProcessRememberedSet`       |
|  +50.8% |  +0.28ms |        <0.1% |    0.5ms → 0.8ms |       3 |   0.2ms → 0.3ms |   0.3ms → 0.6ms | `Roots`                      |
|  +28.9% |  +0.12ms |        <0.1% |    0.4ms → 0.5ms | 56 → 58 |   7.3µs → 9.1µs |  36.0µs → 0.1ms | `IterateRememberedCards`     |
|  +16.7% | +21.00µs |        <0.1% |            0.1ms |      21 |   6.0µs → 7.0µs |  23.0µs → 0.1ms | `Prologue`                   |

##### Other

| Change |    Delta |           % |              Time | Count |             Mean |              Max | Span                    |
| -----: | -------: | ----------: | ----------------: | ----: | ---------------: | ---------------: | ----------------------- |
| +62.9% | +39.07ms | 0.7% → 1.2% |  62.1ms → 101.2ms |     1 | 62.1ms → 101.2ms | 62.1ms → 101.2ms | `ServiceIsolateStartup` |
| +23.1% | +35.15ms | 1.8% → 2.3% | 152.5ms → 187.6ms |   644 |    0.2ms → 0.3ms |  11.6ms → 43.9ms | `FinishClassLoading`    |
| +14.7% | +37.00µs |       <0.1% |             0.3ms |     1 |            0.3ms |            0.3ms | `Dart::Init`            |
| +25.0% |  +1.00µs |       <0.1% |     4.0µs → 5.0µs |     4 |    1.0µs → 1.3µs |    1.0µs → 2.0µs | `ValidateMessageObject` |

#### Improvements

Thread spans with the largest decrease in time, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

| Change |     Delta |               % |              Time |   Count |              Mean |               Max | Span                               |
| -----: | --------: | --------------: | ----------------: | ------: | ----------------: | ----------------: | ---------------------------------- |
| -57.0% | -379.00ms |     8.0% → 3.5% | 664.3ms → 285.3ms |       1 | 664.3ms → 285.3ms | 664.3ms → 285.3ms | `CreateIsolateGroupAndSetupHelper` |
| -52.8% | -203.20ms |     4.6% → 2.2% | 385.0ms → 181.8ms |       6 |   64.2ms → 30.3ms |  347.0ms → 96.3ms | `InitializeIsolate`                |
| -57.5% | -193.71ms |     4.0% → 1.7% | 337.0ms → 143.3ms |       2 |  168.5ms → 71.7ms |  302.1ms → 92.1ms | `ReadProgramSnapshot`              |
| -55.8% | -159.15ms |     3.4% → 1.5% | 285.1ms → 126.0ms |       2 |  142.5ms → 63.0ms |  259.4ms → 78.7ms | `ReadFill`                         |
|  -0.4% | -103.44ms | 305.2% → 307.7% |   25.48s → 25.38s | 31 → 30 | 821.9ms → 845.9ms |     7.36s → 7.65s | `HandleMessage`                    |
|  -7.0% |  -82.88ms |   14.1% → 13.3% |     1.18s → 1.10s | 56 → 58 |   21.1ms → 18.9ms |   64.6ms → 69.3ms | `Scavenge`                         |
| -41.6% |  -77.33ms |     2.2% → 1.3% | 185.8ms → 108.5ms |       1 | 185.8ms → 108.5ms | 185.8ms → 108.5ms | `LoadKernel`                       |
| -25.8% |  -50.54ms |     2.3% → 1.8% | 196.0ms → 145.5ms | 12 → 15 |    16.3ms → 9.7ms |   30.8ms → 19.1ms | `ConcurrentMark`                   |
| -56.6% |  -34.91ms |     0.7% → 0.3% |   61.7ms → 26.7ms |  8 → 10 |     7.7ms → 2.7ms |   57.7ms → 17.5ms | `HandleOOBMessage`                 |
| -38.4% |  -19.86ms |     0.6% → 0.4% |   51.7ms → 31.9ms |       1 |   51.7ms → 31.9ms |   51.7ms → 31.9ms | `DFE::ReadScript`                  |
| -56.2% |  -15.32ms |     0.3% → 0.1% |   27.3ms → 11.9ms |       2 |    13.6ms → 6.0ms |    26.6ms → 9.9ms | `ReadAlloc`                        |
| -78.6% |  -13.30ms |    0.2% → <0.1% |    16.9ms → 3.6ms |     425 |    39.8µs → 8.5µs |     7.4ms → 1.9ms | `AllocateFinalizeClass`            |
| -78.7% |  -11.64ms |    0.2% → <0.1% |    14.8ms → 3.2ms |       3 |     4.9ms → 1.1ms |    11.5ms → 1.5ms | `WeakTables`                       |
| -11.3% |   -4.57ms |     0.5% → 0.4% |   40.5ms → 35.9ms |   4 → 5 |    10.1ms → 7.2ms |   26.8ms → 25.8ms | `FinishIncrementalCompact`         |
|  -1.6% |   -4.02ms |            3.0% | 253.9ms → 249.8ms |     715 |     0.4ms → 0.3ms |   12.7ms → 43.9ms | `FinalizeClass`                    |
| -77.1% |   -3.20ms |           <0.1% |     4.1ms → 0.9ms |       2 |     2.1ms → 0.5ms |     2.9ms → 0.7ms | `PostLoad`                         |
|  -5.9% |   -1.69ms |            0.3% |   28.5ms → 26.8ms |      71 |             0.4ms |    9.0ms → 13.1ms | `FinishTopLevelClassLoading`       |
| -88.1% |   -1.43ms |           <0.1% |     1.6ms → 0.2ms |      14 |    0.1ms → 13.8µs |    1.1ms → 47.0µs | `CopyMutableObjectGraph`           |
| -19.5% |   -1.31ms |            0.1% |     6.7ms → 5.4ms |   8 → 5 |     0.8ms → 1.1ms |     4.0ms → 2.2ms | `ForwardStoreBuffer`               |
| -15.8% |   -1.13ms |            0.1% |     7.1ms → 6.0ms | 22 → 16 |     0.3ms → 0.4ms |     2.4ms → 5.2ms | `IncrementalMarkWithSizeBudget`    |

##### Script

| Change |     Delta |               % |            Time |   Count |              Mean |           Max | Span            |
| -----: | --------: | --------------: | --------------: | ------: | ----------------: | ------------: | --------------- |
|  -0.4% | -103.44ms | 305.2% → 307.7% | 25.48s → 25.38s | 31 → 30 | 821.9ms → 845.9ms | 7.36s → 7.65s | `HandleMessage` |

##### Compilation

| Change |    Delta |            % |              Time | Count |           Mean |             Max | Span                    |
| -----: | -------: | -----------: | ----------------: | ----: | -------------: | --------------: | ----------------------- |
| -78.6% | -13.30ms | 0.2% → <0.1% |    16.9ms → 3.6ms |   425 | 39.8µs → 8.5µs |   7.4ms → 1.9ms | `AllocateFinalizeClass` |
|  -1.6% |  -4.02ms |         3.0% | 253.9ms → 249.8ms |   715 |  0.4ms → 0.3ms | 12.7ms → 43.9ms | `FinalizeClass`         |

##### Garbage collection

| Change |    Delta |             % |              Time |   Count |            Mean |             Max | Span                       |
| -----: | -------: | ------------: | ----------------: | ------: | --------------: | --------------: | -------------------------- |
|  -7.0% | -82.88ms | 14.1% → 13.3% |     1.18s → 1.10s | 56 → 58 | 21.1ms → 18.9ms | 64.6ms → 69.3ms | `Scavenge`                 |
| -25.8% | -50.54ms |   2.3% → 1.8% | 196.0ms → 145.5ms | 12 → 15 |  16.3ms → 9.7ms | 30.8ms → 19.1ms | `ConcurrentMark`           |
| -78.7% | -11.64ms |  0.2% → <0.1% |    14.8ms → 3.2ms |       3 |   4.9ms → 1.1ms |  11.5ms → 1.5ms | `WeakTables`               |
| -11.3% |  -4.57ms |   0.5% → 0.4% |   40.5ms → 35.9ms |   4 → 5 |  10.1ms → 7.2ms | 26.8ms → 25.8ms | `FinishIncrementalCompact` |
| -19.5% |  -1.31ms |          0.1% |     6.7ms → 5.4ms |   8 → 5 |   0.8ms → 1.1ms |   4.0ms → 2.2ms | `ForwardStoreBuffer`       |
| -45.5% |  -0.91ms |         <0.1% |     2.0ms → 1.1ms |   2 → 5 |   1.0ms → 0.2ms |   1.4ms → 0.8ms | `SweepNew`                 |
| -20.7% |  -0.65ms |         <0.1% |     3.2ms → 2.5ms | 12 → 16 |   0.3ms → 0.2ms |           0.8ms | `ProcessDeferredMarking`   |
| -22.7% |  -0.39ms |         <0.1% |     1.7ms → 1.3ms |   4 → 5 |   0.4ms → 0.3ms |           0.5ms | `ProcessWeakTables`        |
| -31.2% |  -0.15ms |         <0.1% |     0.5ms → 0.3ms |      21 | 22.1µs → 15.2µs |           0.1ms | `MournWeakTables`          |
| -35.7% | -20.00µs |         <0.1% |    0.1ms → 36.0µs |   8 → 5 |   7.0µs → 7.2µs | 14.0µs → 13.0µs | `ForwardRememberedCards`   |
| -25.9% |  -7.00µs |         <0.1% |   27.0µs → 20.0µs |   4 → 5 |   6.8µs → 4.0µs |  14.0µs → 8.0µs | `ProcessWeakHandles`       |
| -75.0% |  -3.00µs |         <0.1% |     4.0µs → 1.0µs |   8 → 5 |   0.5µs → 0.2µs |           1.0µs | `Views`                    |
| -25.0% |  -1.00µs |         <0.1% |     4.0µs → 3.0µs |   8 → 5 |   0.5µs → 0.6µs |   3.0µs → 2.0µs | `SuspendStates`            |

##### Other

|  Change |     Delta |            % |              Time |  Count |              Mean |               Max | Span                               |
| ------: | --------: | -----------: | ----------------: | -----: | ----------------: | ----------------: | ---------------------------------- |
|  -57.0% | -379.00ms |  8.0% → 3.5% | 664.3ms → 285.3ms |      1 | 664.3ms → 285.3ms | 664.3ms → 285.3ms | `CreateIsolateGroupAndSetupHelper` |
|  -52.8% | -203.20ms |  4.6% → 2.2% | 385.0ms → 181.8ms |      6 |   64.2ms → 30.3ms |  347.0ms → 96.3ms | `InitializeIsolate`                |
|  -57.5% | -193.71ms |  4.0% → 1.7% | 337.0ms → 143.3ms |      2 |  168.5ms → 71.7ms |  302.1ms → 92.1ms | `ReadProgramSnapshot`              |
|  -55.8% | -159.15ms |  3.4% → 1.5% | 285.1ms → 126.0ms |      2 |  142.5ms → 63.0ms |  259.4ms → 78.7ms | `ReadFill`                         |
|  -41.6% |  -77.33ms |  2.2% → 1.3% | 185.8ms → 108.5ms |      1 | 185.8ms → 108.5ms | 185.8ms → 108.5ms | `LoadKernel`                       |
|  -56.6% |  -34.91ms |  0.7% → 0.3% |   61.7ms → 26.7ms | 8 → 10 |     7.7ms → 2.7ms |   57.7ms → 17.5ms | `HandleOOBMessage`                 |
|  -38.4% |  -19.86ms |  0.6% → 0.4% |   51.7ms → 31.9ms |      1 |   51.7ms → 31.9ms |   51.7ms → 31.9ms | `DFE::ReadScript`                  |
|  -56.2% |  -15.32ms |  0.3% → 0.1% |   27.3ms → 11.9ms |      2 |    13.6ms → 6.0ms |    26.6ms → 9.9ms | `ReadAlloc`                        |
|  -77.1% |   -3.20ms |        <0.1% |     4.1ms → 0.9ms |      2 |     2.1ms → 0.5ms |     2.9ms → 0.7ms | `PostLoad`                         |
|   -5.9% |   -1.69ms |         0.3% |   28.5ms → 26.8ms |     71 |             0.4ms |    9.0ms → 13.1ms | `FinishTopLevelClassLoading`       |
|  -88.1% |   -1.43ms |        <0.1% |     1.6ms → 0.2ms |     14 |    0.1ms → 13.8µs |    1.1ms → 47.0µs | `CopyMutableObjectGraph`           |
|  -38.1% |   -0.30ms |        <0.1% |     0.8ms → 0.5ms |      7 |             0.1ms |     0.8ms → 0.5ms | `ProcessPendingClasses`            |
| removed |   -3.00µs | <0.1% → 0.0% |       3.0µs → 0ms |      2 |       1.5µs → 0ms |       2.0µs → 0ms | `Object::Init`                     |

#### Attribute values

Attribute values with the largest change in contribution to each span's total time.

##### `CompileFunction`

|    Change |     Delta |            % |              Time | Count |             Mean |               Max | Attribute  | Value                                           |
| --------: | --------: | -----------: | ----------------: | ----: | ---------------: | ----------------: | ---------- | ----------------------------------------------- |
|   +122.2% | +413.16ms | 8.8% → 17.2% | 338.1ms → 751.2ms |     4 | 84.5ms → 187.8ms | 141.0ms → 264.8ms | `function` | `StylesheetParser._expression`                  |
| +30493.4% | +195.46ms | <0.1% → 4.5% |   0.6ms → 196.1ms | 1 → 4 |   0.6ms → 49.0ms |    0.6ms → 87.8ms | `function` | `_EvaluateVisitor._execute_<anonymous closure>` |
|  +6231.5% | +159.28ms |  0.1% → 3.7% |   2.6ms → 161.8ms | 1 → 2 |   2.6ms → 80.9ms |   2.6ms → 147.3ms | `function` | `::.init_colorsByName`                          |
|    -98.6% | -124.25ms | 3.3% → <0.1% |   126.1ms → 1.8ms | 3 → 1 |   42.0ms → 1.8ms |    44.4ms → 1.8ms | `function` | `StylesheetParser.almostAnyValue`               |
| +46495.9% | +103.22ms | <0.1% → 2.4% |   0.2ms → 103.4ms | 1 → 2 |   0.2ms → 51.7ms |    0.2ms → 53.7ms | `function` | `SassColor.channel`                             |

##### `CompileFunctionOptimizedBackground`

|  Change |     Delta |            % |              Time | Count |             Mean |               Max | Attribute  | Value                                                                 |
| ------: | --------: | -----------: | ----------------: | ----: | ---------------: | ----------------: | ---------- | --------------------------------------------------------------------- |
|  -55.6% | -439.81ms | 12.8% → 5.3% | 790.5ms → 350.7ms | 5 → 4 | 158.1ms → 87.7ms | 674.4ms → 200.3ms | `function` | `_EvaluateVisitor.visitBinaryOperationExpression_<anonymous closure>` |
| +236.5% | +247.44ms |  1.7% → 5.3% | 104.6ms → 352.0ms |     2 | 52.3ms → 176.0ms |  54.0ms → 178.1ms | `function` | `_EvaluateVisitor._evaluateArguments`                                 |
|  -89.5% | -212.24ms |  3.8% → 0.4% |  237.2ms → 25.0ms |     1 | 237.2ms → 25.0ms |  237.2ms → 25.0ms | `function` | `_EvaluateVisitor.visitFunctionExpression`                            |
| +146.0% | +204.50ms |  2.3% → 5.2% | 140.1ms → 344.6ms |     3 | 46.7ms → 114.9ms | 112.1ms → 255.8ms | `function` | `Parser._identifierBody`                                              |
| +513.3% | +131.11ms |  0.4% → 2.4% |  25.5ms → 156.7ms |     1 | 25.5ms → 156.7ms |  25.5ms → 156.7ms | `function` | `ScssParser.statements`                                               |

##### `CollectNewGeneration`

| Change |    Delta |      % |              Time | Count |            Mean |             Max | Attribute | Value       |
| -----: | -------: | -----: | ----------------: | ----: | --------------: | --------------: | --------- | ----------- |
| +13.0% | +53.07ms | 100.0% | 407.7ms → 460.7ms |    21 | 19.4ms → 21.9ms | 65.0ms → 85.9ms | `cause`   | `new space` |

##### `CompileFunctionOptimizedOSR`

|  Change |    Delta |             % |           Time | Count |           Mean |            Max | Attribute  | Value                      |
| ------: | -------: | ------------: | -------------: | ----: | -------------: | -------------: | ---------- | -------------------------- |
| +630.5% | +13.40ms | 21.8% → 51.9% | 2.1ms → 15.5ms |     1 | 2.1ms → 15.5ms | 2.1ms → 15.5ms | `function` | `ListBase.any`             |
|  +88.8% |  +6.77ms | 78.2% → 48.1% | 7.6ms → 14.4ms |     1 | 7.6ms → 14.4ms | 7.6ms → 14.4ms | `function` | `_Utf8Encoder._fillBuffer` |

##### `CollectOldGeneration`

| Change |    Delta |      % |             Time | Count |            Mean |             Max | Attribute | Value      |
| -----: | -------: | -----: | ---------------: | ----: | --------------: | --------------: | --------- | ---------- |
| +24.3% | +19.75ms | 100.0% | 81.1ms → 100.9ms | 4 → 5 | 20.3ms → 20.2ms | 51.7ms → 72.6ms | `cause`   | `finalize` |

##### `StartConcurrentMarking`

| Change |   Delta |              % |            Time | Count |          Mean |           Max | Attribute | Value       |
| -----: | ------: | -------------: | --------------: | ----: | ------------: | ------------: | --------- | ----------- |
|    new | +7.84ms |   0.0% → 38.1% |     0ms → 7.8ms | 0 → 1 |   0ms → 7.8ms |   0ms → 7.8ms | `cause`   | `old space` |
| +27.7% | +2.77ms | 100.0% → 61.9% | 10.0ms → 12.8ms |     4 | 2.5ms → 3.2ms | 4.1ms → 7.4ms | `cause`   | `promotion` |

##### `Deoptimize`

|    Change |   Delta |             % |           Time |   Count |           Mean |            Max | Attribute  | Value                                           |
| --------: | ------: | ------------: | -------------: | ------: | -------------: | -------------: | ---------- | ----------------------------------------------- |
|  +1365.8% | +9.23ms |  8.0% → 60.6% |  0.7ms → 9.9ms | 33 → 24 | 20.5µs → 0.4ms |  0.1ms → 3.3ms | `reason`   | `CheckClass`                                    |
|   removed | -1.76ms |  20.9% → 0.0% |    1.8ms → 0ms |   1 → 0 |    1.8ms → 0ms |    1.8ms → 0ms | `reason`   | `BinaryDoubleOp`                                |
|   +918.9% | +1.61ms |  2.1% → 10.9% |  0.2ms → 1.8ms |       2 |  0.1ms → 0.9ms |  0.2ms → 1.0ms | `reason`   | `CheckArrayBound`                               |
|    -92.7% | -0.98ms |  12.6% → 0.5% |  1.1ms → 0.1ms |   6 → 4 | 0.2ms → 19.5µs | 1.0ms → 31.0µs | `reason`   | `TestCids`                                      |
|     -9.9% | -0.37ms | 44.7% → 20.7% |  3.8ms → 3.4ms |  11 → 5 |  0.3ms → 0.7ms |  3.4ms → 3.3ms | `reason`   | `AtCall`                                        |
|  +4723.2% | +3.26ms |  0.8% → 20.4% |  0.1ms → 3.3ms |       1 |  0.1ms → 3.3ms |  0.1ms → 3.3ms | `function` | `_GrowableList.join`                            |
|  +8803.1% | +2.82ms |  0.4% → 17.4% | 32.0µs → 2.8ms |       1 | 32.0µs → 2.8ms | 32.0µs → 2.8ms | `function` | `_EvaluateVisitor.visitParenthesizedExpression` |
| +13515.8% | +2.57ms |  0.2% → 15.8% | 19.0µs → 2.6ms |       1 | 19.0µs → 2.6ms | 19.0µs → 2.6ms | `function` | `_EvaluateVisitor._performInterpolationHelper`  |
|   removed | -1.76ms |  20.9% → 0.0% |    1.8ms → 0ms |   1 → 0 |    1.8ms → 0ms |    1.8ms → 0ms | `function` | `fuzzyEquals`                                   |
|  +4326.1% | +1.00ms |   0.3% → 6.2% | 23.0µs → 1.0ms |       2 | 11.5µs → 0.5ms | 18.0µs → 1.0ms | `function` | `_StringBase._interpolate`                      |

##### `UpdateGrowthLimit`

|   Change |    Delta |             % |            Time | Count |           Mean |             Max | Attribute | Value    |
| -------: | -------: | ------------: | --------------: | ----: | -------------: | --------------: | --------- | -------- |
| +1392.2% |  +0.71ms | 67.1% → 95.5% |   0.1ms → 0.8ms | 4 → 5 | 12.8µs → 0.2ms |  30.0µs → 0.7ms | `Reason`  | `gc`     |
|   +44.0% | +11.00µs |  32.9% → 4.5% | 25.0µs → 36.0µs |     4 |  6.3µs → 9.0µs | 16.0µs → 30.0µs | `Reason`  | `loaded` |

##### `InitializeIsolate`

|   Change |     Delta |             % |             Time | Count |             Mean |              Max | Attribute     | Value                          |
| -------: | --------: | ------------: | ---------------: | ----: | ---------------: | ---------------: | ------------- | ------------------------------ |
|   -76.8% | -266.45ms | 90.1% → 44.3% | 347.0ms → 80.6ms |     1 | 347.0ms → 80.6ms | 347.0ms → 80.6ms | `isolateName` | `main`                         |
|  +154.3% |  +58.41ms |  9.8% → 52.9% |  37.8ms → 96.3ms |     1 |  37.8ms → 96.3ms |  37.8ms → 96.3ms | `isolateName` | `vm-service`                   |
| +2642.6% |   +4.84ms |  <0.1% → 2.8% |    0.2ms → 5.0ms |     4 |   45.8µs → 1.3ms |    0.1ms → 3.3ms | `isolateName` | `_RemoteRunner._remoteExecute` |

##### `HandleMessage`

| Change |    Delta |             % |              Time |   Count |            Mean |               Max | Attribute     | Value                          |
| -----: | -------: | ------------: | ----------------: | ------: | --------------: | ----------------: | ------------- | ------------------------------ |
| -25.9% | -84.68ms |   1.3% → 1.0% | 327.3ms → 242.6ms |      13 | 25.2ms → 18.7ms | 253.7ms → 170.8ms | `isolateName` | `main`                         |
| -28.3% | -78.19ms |   1.1% → 0.8% | 276.6ms → 198.4ms | 14 → 13 | 19.8ms → 15.3ms |  208.2ms → 96.0ms | `isolateName` | `vm-service`                   |
|  +0.2% | +59.43ms | 97.6% → 98.3% |   24.88s → 24.93s |       4 |   6.22s → 6.23s |     7.36s → 7.65s | `isolateName` | `_RemoteRunner._remoteExecute` |

##### `HandleOOBMessage`

| Change |    Delta |      % |            Time |  Count |          Mean |             Max | Attribute     | Value  |
| -----: | -------: | -----: | --------------: | -----: | ------------: | --------------: | ------------- | ------ |
| -56.6% | -34.91ms | 100.0% | 61.7ms → 26.7ms | 8 → 10 | 7.7ms → 2.7ms | 57.7ms → 17.5ms | `isolateName` | `main` |

##### `AllocateFinalizeClass`

|   Change |   Delta |            % |           Time | Count |           Mean |            Max | Attribute | Value                                                                                        |
| -------: | ------: | -----------: | -------------: | ----: | -------------: | -------------: | --------- | -------------------------------------------------------------------------------------------- |
|   -99.4% | -7.36ms | 43.8% → 1.3% | 7.4ms → 47.0µs |     1 | 7.4ms → 47.0µs | 7.4ms → 47.0µs | `class`   | `Library:'package:sass/src/ast/sass/expression/selector.dart' Class: SelectorExpression`     |
|   -99.7% | -6.86ms | 40.7% → 0.6% | 6.9ms → 22.0µs |     1 | 6.9ms → 22.0µs | 6.9ms → 22.0µs | `class`   | `Library:'package:sass/src/ast/css/modifiable/at_rule.dart' Class: ModifiableCssAtRule`      |
| +3917.0% | +1.84ms | 0.3% → 52.2% | 47.0µs → 1.9ms |     1 | 47.0µs → 1.9ms | 47.0µs → 1.9ms | `class`   | `Library:'package:sass/src/value/number/complex.dart' Class: ComplexSassNumber`              |
|   -99.3% | -0.30ms |  1.8% → 0.1% |  0.3ms → 2.0µs |     1 |  0.3ms → 2.0µs |  0.3ms → 2.0µs | `class`   | `Library:'package:sass/src/ast/css/media_query.dart' Class: MediaQuerySuccessfulMergeResult` |
|   -93.0% | -0.08ms |  0.5% → 0.2% |  0.1ms → 6.0µs |     1 |  0.1ms → 6.0µs |  0.1ms → 6.0µs | `class`   | `Library:'package:source_span/src/file.dart' Class: _FileSpan`                               |

##### `FinalizeClass`

|     Change |    Delta |             % |            Time | Count |            Mean |             Max | Attribute | Value                                                                                    |
| ---------: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | --------- | ---------------------------------------------------------------------------------------- |
| +104495.2% | +43.89ms | <0.1% → 17.6% | 42.0µs → 43.9ms |     1 | 42.0µs → 43.9ms | 42.0µs → 43.9ms | `class`   | `Library:'dart:io' Class: _RandomAccessFileOps`                                          |
|   +6785.8% | +18.12ms |   0.1% → 7.4% |  0.3ms → 18.4ms |     1 |  0.3ms → 18.4ms |  0.3ms → 18.4ms | `class`   | `Library:'dart:async' Class: _SyncBroadcastStreamController`                             |
|   +7365.0% | +18.12ms |   0.1% → 7.4% |  0.2ms → 18.4ms |     1 |  0.2ms → 18.4ms |  0.2ms → 18.4ms | `class`   | `Library:'dart:async' Class: _BroadcastStreamController`                                 |
|  +74285.0% | +14.86ms |  <0.1% → 6.0% | 20.0µs → 14.9ms |     1 | 20.0µs → 14.9ms | 20.0µs → 14.9ms | `class`   | `Library:'package:sass/src/parse/keyframe_selector.dart' Class: KeyframeSelectorParser`  |
|  +10171.4% | +14.24ms |   0.1% → 5.8% |  0.1ms → 14.4ms |     1 |  0.1ms → 14.4ms |  0.1ms → 14.4ms | `class`   | `Library:'package:sass/src/ast/css/modifiable/node.dart' Class: ModifiableCssParentNode` |

#### Attribute amounts

Attribute amounts of each span with the largest relative change.

##### `CollectNewGeneration`

|      % |              Time | Count | Attribute   | Change |      Delta |             Total |                Mean |                 Max |
| -----: | ----------------: | ----: | ----------- | -----: | ---------: | ----------------: | ------------------: | ------------------: |
| 100.0% | 407.7ms → 460.7ms |    21 | `reclaimed` |  +0.2% | +1.067 MiB | 513 MiB → 514 MiB | 24.4 MiB → 24.5 MiB | 30.4 MiB → 31.1 MiB |

##### `CollectOldGeneration`

|      % |             Time | Count | Attribute   | Change |       Delta |               Total |                Mean |                 Max |
| -----: | ---------------: | ----: | ----------- | -----: | ----------: | ------------------: | ------------------: | ------------------: |
| 100.0% | 81.1ms → 100.9ms | 4 → 5 | `reclaimed` | +75.2% | +29.111 MiB | 38.7 MiB → 67.8 MiB | 9.68 MiB → 13.6 MiB | 18.5 MiB → 30.6 MiB |

##### `StartConcurrentMarking`

|      % |            Time | Count | Attribute   | Change | Delta | Total | Mean | Max |
| -----: | --------------: | ----: | ----------- | -----: | ----: | ----: | ---: | --: |
| 100.0% | 10.0ms → 20.6ms | 4 → 5 | `reclaimed` |      — |   0 B |   0 B |  0 B | 0 B |

##### `Evacuate`

|      % |          Time | Count | Attribute   |  Change |      Delta |               Total |              Mean |                Max |
| -----: | ------------: | ----: | ----------- | ------: | ---------: | ------------------: | ----------------: | -----------------: |
| 100.0% | 2.5ms → 3.3ms | 8 → 5 | `evacuated` | +263.2% | +2.796 MiB | 1.06 MiB → 3.86 MiB | 136 KiB → 790 KiB | 548 KiB → 1.74 MiB |

##### `CopyMutableObjectGraph`

|      % |          Time | Count | Attribute   | Change | Delta |    Total |     Mean |      Max |
| -----: | ------------: | ----: | ----------- | -----: | ----: | -------: | -------: | -------: |
| 100.0% | 1.6ms → 0.2ms |    14 | `allocated` |   0.0% |   0 B | 33.3 KiB | 2.38 KiB | 8.31 KiB |

#### Threads

Threads with the largest change in contribution to each span's total time.

##### `CompileFunction`

| Change |     Delta |             % |            Time |         Count |          Mean |               Max | Thread            |
| -----: | --------: | ------------: | --------------: | ------------: | ------------: | ----------------: | ----------------- |
| +14.2% | +537.21ms | 98.3% → 98.6% |   3.78s → 4.32s | 4,340 → 4,317 | 0.9ms → 1.0ms | 141.0ms → 264.8ms | `DartWorker`      |
| -11.8% |   -7.88ms |   1.7% → 1.4% | 67.0ms → 59.1ms |           244 | 0.3ms → 0.2ms |    7.4ms → 11.6ms | `Dart_Initialize` |

##### `CompileFunctionOptimizedBackground`

| Change |     Delta |      % |          Time |     Count |          Mean |               Max | Thread       |
| -----: | --------: | -----: | ------------: | --------: | ------------: | ----------------: | ------------ |
|  +7.1% | +440.06ms | 100.0% | 6.18s → 6.62s | 924 → 927 | 6.7ms → 7.1ms | 674.4ms → 292.8ms | `DartWorker` |

##### `CollectNewGeneration`

| Change |    Delta |      % |              Time | Count |            Mean |             Max | Thread       |
| -----: | -------: | -----: | ----------------: | ----: | --------------: | --------------: | ------------ |
| +13.0% | +53.07ms | 100.0% | 407.7ms → 460.7ms |    21 | 19.4ms → 21.9ms | 65.0ms → 85.9ms | `DartWorker` |

##### `ConcurrentSweep`

|  Change |    Delta |      % |            Time | Count |           Mean |             Max | Thread       |
| ------: | -------: | -----: | --------------: | ----: | -------------: | --------------: | ------------ |
| +187.2% | +42.51ms | 100.0% | 22.7ms → 65.2ms | 4 → 5 | 5.7ms → 13.0ms | 10.8ms → 20.5ms | `DartWorker` |

##### `ParallelMark`

| Change |    Delta |      % |             Time | Count |            Mean |             Max | Thread       |
| -----: | -------: | -----: | ---------------: | ----: | --------------: | --------------: | ------------ |
| +62.1% | +40.95ms | 100.0% | 66.0ms → 106.9ms | 6 → 8 | 11.0ms → 13.4ms | 23.6ms → 45.2ms | `DartWorker` |

##### `ServiceIsolateStartup`

| Change |    Delta |      % |             Time | Count |             Mean |              Max | Thread       |
| -----: | -------: | -----: | ---------------: | ----: | ---------------: | ---------------: | ------------ |
| +62.9% | +39.07ms | 100.0% | 62.1ms → 101.2ms |     1 | 62.1ms → 101.2ms | 62.1ms → 101.2ms | `DartWorker` |

##### `FinishClassLoading`

| Change |    Delta |             % |              Time | Count |          Mean |             Max | Thread            |
| -----: | -------: | ------------: | ----------------: | ----: | ------------: | --------------: | ----------------- |
| +24.2% | +32.36ms | 87.8% → 88.6% | 133.9ms → 166.3ms |   600 | 0.2ms → 0.3ms | 11.6ms → 43.9ms | `DartWorker`      |
| +15.0% |  +2.79ms | 12.2% → 11.4% |   18.6ms → 21.3ms |    44 | 0.4ms → 0.5ms |  6.7ms → 11.3ms | `Dart_Initialize` |

##### `Sweep`

|  Change |    Delta |      % |            Time |   Count |          Mean |             Max | Thread       |
| ------: | -------: | -----: | --------------: | ------: | ------------: | --------------: | ------------ |
| +101.5% | +34.44ms | 100.0% | 33.9ms → 68.4ms | 10 → 18 | 3.4ms → 3.8ms | 12.0ms → 20.4ms | `DartWorker` |

##### `CompileFunctionOptimizedOSR`

|  Change |    Delta |      % |           Time | Count |           Mean |            Max | Thread       |
| ------: | -------: | -----: | -------------: | ----: | -------------: | -------------: | ------------ |
| +206.8% | +20.17ms | 100.0% | 9.8ms → 29.9ms |     2 | 4.9ms → 15.0ms | 7.6ms → 15.5ms | `DartWorker` |

##### `CollectOldGeneration`

| Change |    Delta |      % |             Time | Count |            Mean |             Max | Thread       |
| -----: | -------: | -----: | ---------------: | ----: | --------------: | --------------: | ------------ |
| +24.3% | +19.75ms | 100.0% | 81.1ms → 100.9ms | 4 → 5 | 20.3ms → 20.2ms | 51.7ms → 72.6ms | `DartWorker` |

##### `IterateStoreBuffers`

| Change |    Delta |      % |            Time |   Count |          Mean |           Max | Thread       |
| -----: | -------: | -----: | --------------: | ------: | ------------: | ------------: | ------------ |
| +44.6% | +12.74ms | 100.0% | 28.5ms → 41.3ms | 56 → 58 | 0.5ms → 0.7ms | 7.0ms → 9.8ms | `DartWorker` |

##### `StartConcurrentMarking`

|  Change |    Delta |      % |            Time | Count |          Mean |           Max | Thread       |
| ------: | -------: | -----: | --------------: | ----: | ------------: | ------------: | ------------ |
| +106.2% | +10.61ms | 100.0% | 10.0ms → 20.6ms | 4 → 5 | 2.5ms → 4.1ms | 4.1ms → 7.8ms | `DartWorker` |

##### `ForwardNewSpace`

|  Change |   Delta |      % |           Time | Count |          Mean |           Max | Thread       |
| ------: | ------: | -----: | -------------: | ----: | ------------: | ------------: | ------------ |
| +431.2% | +9.55ms | 100.0% | 2.2ms → 11.8ms | 8 → 5 | 0.3ms → 2.4ms | 1.0ms → 5.3ms | `DartWorker` |

##### `Deoptimize`

| Change |   Delta |      % |           Time |   Count |          Mean |           Max | Thread       |
| -----: | ------: | -----: | -------------: | ------: | ------------: | ------------: | ------------ |
| +94.1% | +7.92ms | 100.0% | 8.4ms → 16.3ms | 61 → 43 | 0.1ms → 0.4ms | 3.4ms → 3.3ms | `DartWorker` |

##### `Epilogue`

|  Change |   Delta |      % |           Time | Count |          Mean |           Max | Thread       |
| ------: | ------: | -----: | -------------: | ----: | ------------: | ------------: | ------------ |
| +252.6% | +7.82ms | 100.0% | 3.1ms → 10.9ms |    21 | 0.1ms → 0.5ms | 1.5ms → 7.4ms | `DartWorker` |

##### `SweepExecutable`

|  Change |   Delta |      % |          Time |  Count |          Mean |           Max | Thread       |
| ------: | ------: | -----: | ------------: | -----: | ------------: | ------------: | ------------ |
| +154.6% | +3.67ms | 100.0% | 2.4ms → 6.0ms | 9 → 12 | 0.3ms → 0.5ms | 0.9ms → 4.3ms | `DartWorker` |

##### `StartIncrementalCompact`

| Change |   Delta |      % |           Time | Count |          Mean |           Max | Thread       |
| -----: | ------: | -----: | -------------: | ----: | ------------: | ------------: | ------------ |
| +44.6% | +3.58ms | 100.0% | 8.0ms → 11.6ms | 4 → 5 | 2.0ms → 2.3ms | 3.2ms → 7.5ms | `DartWorker` |

##### `PruneFreeLists`

| Change |   Delta |      % |            Time | Count |          Mean |           Max | Thread       |
| -----: | ------: | -----: | --------------: | ----: | ------------: | ------------: | ------------ |
| +17.1% | +1.96ms | 100.0% | 11.5ms → 13.4ms |     7 | 1.6ms → 1.9ms | 2.2ms → 6.8ms | `DartWorker` |

##### `ProcessIsolateGroupRoots`

| Change |   Delta |      % |          Time |  Count |          Mean |           Max | Thread       |
| -----: | ------: | -----: | ------------: | -----: | ------------: | ------------: | ------------ |
| +76.9% | +1.74ms | 100.0% | 2.3ms → 4.0ms | 8 → 10 | 0.3ms → 0.4ms | 0.6ms → 1.6ms | `DartWorker` |

##### `IterateIsolateRoots`

| Change |   Delta |      % |            Time | Count |          Mean |            Max | Thread       |
| -----: | ------: | -----: | --------------: | ----: | ------------: | -------------: | ------------ |
|  +5.0% | +1.40ms | 100.0% | 28.1ms → 29.5ms |    21 | 1.3ms → 1.4ms | 9.5ms → 10.8ms | `DartWorker` |

##### `SweepLarge`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread       |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------------ |
| +82.3% | +1.12ms | 100.0% | 1.4ms → 2.5ms | 4 → 5 | 0.3ms → 0.5ms | 0.6ms → 1.1ms | `DartWorker` |

##### `Evacuate`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread       |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------------ |
| +31.4% | +0.78ms | 100.0% | 2.5ms → 3.3ms | 8 → 5 | 0.3ms → 0.7ms | 1.1ms → 1.3ms | `DartWorker` |

##### `UpdateGrowthLimit`

|   Change |   Delta |             % |          Time | Count |           Mean |            Max | Thread            |
| -------: | ------: | ------------: | ------------: | ----: | -------------: | -------------: | ----------------- |
| +1066.2% | +0.73ms | 89.5% → 99.5% | 0.1ms → 0.8ms | 6 → 7 | 11.3µs → 0.1ms | 30.0µs → 0.7ms | `DartWorker`      |
|   -50.0% | -4.00µs |  10.5% → 0.5% | 8.0µs → 4.0µs |     2 |  4.0µs → 2.0µs |  6.0µs → 2.0µs | `Dart_Initialize` |

##### `MarkEvacuationCandidates`

|  Change |   Delta |      % |          Time | Count |           Mean |           Max | Thread       |
| ------: | ------: | -----: | ------------: | ----: | -------------: | ------------: | ------------ |
| +200.0% | +0.62ms | 100.0% | 0.3ms → 0.9ms |     7 | 44.6µs → 0.1ms | 0.2ms → 0.7ms | `DartWorker` |

##### `SelectEvacuationCandidates`

|  Change |   Delta |      % |          Time | Count |  Mean |           Max | Thread       |
| ------: | ------: | -----: | ------------: | ----: | ----: | ------------: | ------------ |
| +261.0% | +0.52ms | 100.0% | 0.2ms → 0.7ms | 4 → 5 | 0.1ms | 0.1ms → 0.5ms | `DartWorker` |

##### `ProcessRememberedSet`

| Change |   Delta |      % |          Time | Count |  Mean |           Max | Thread       |
| -----: | ------: | -----: | ------------: | ----: | ----: | ------------: | ------------ |
| +68.3% | +0.42ms | 100.0% | 0.6ms → 1.0ms | 4 → 5 | 0.2ms | 0.4ms → 0.6ms | `DartWorker` |

##### `Roots`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread       |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------------ |
| +50.8% | +0.28ms | 100.0% | 0.5ms → 0.8ms |     3 | 0.2ms → 0.3ms | 0.3ms → 0.6ms | `DartWorker` |

##### `IterateRememberedCards`

| Change |   Delta |      % |          Time |   Count |          Mean |            Max | Thread       |
| -----: | ------: | -----: | ------------: | ------: | ------------: | -------------: | ------------ |
| +28.9% | +0.12ms | 100.0% | 0.4ms → 0.5ms | 56 → 58 | 7.3µs → 9.1µs | 36.0µs → 0.1ms | `DartWorker` |

##### `Prologue`

| Change |    Delta |      % |  Time | Count |          Mean |            Max | Thread       |
| -----: | -------: | -----: | ----: | ----: | ------------: | -------------: | ------------ |
| +16.7% | +21.00µs | 100.0% | 0.1ms |    21 | 6.0µs → 7.0µs | 23.0µs → 0.1ms | `DartWorker` |

##### `Dart::Init`

| Change |    Delta |      % |  Time | Count |  Mean |   Max | Thread            |
| -----: | -------: | -----: | ----: | ----: | ----: | ----: | ----------------- |
| +14.7% | +37.00µs | 100.0% | 0.3ms |     1 | 0.3ms | 0.3ms | `Dart_Initialize` |

##### `ValidateMessageObject`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread       |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------------ |
| +25.0% | +1.00µs | 100.0% | 4.0µs → 5.0µs |     4 | 1.0µs → 1.3µs | 1.0µs → 2.0µs | `DartWorker` |

##### `CreateIsolateGroupAndSetupHelper`

| Change |     Delta |      % |              Time | Count |              Mean |               Max | Thread            |
| -----: | --------: | -----: | ----------------: | ----: | ----------------: | ----------------: | ----------------- |
| -57.0% | -379.00ms | 100.0% | 664.3ms → 285.3ms |     1 | 664.3ms → 285.3ms | 664.3ms → 285.3ms | `Dart_Initialize` |

##### `InitializeIsolate`

|  Change |     Delta |             % |             Time | Count |             Mean |              Max | Thread            |
| ------: | --------: | ------------: | ---------------: | ----: | ---------------: | ---------------: | ----------------- |
|  -76.8% | -266.45ms | 90.1% → 44.3% | 347.0ms → 80.6ms |     1 | 347.0ms → 80.6ms | 347.0ms → 80.6ms | `Dart_Initialize` |
| +166.3% |  +63.24ms |  9.9% → 55.7% | 38.0ms → 101.3ms |     5 |   7.6ms → 20.3ms |  37.8ms → 96.3ms | `DartWorker`      |

##### `ReadProgramSnapshot`

|  Change |     Delta |             % |             Time | Count |             Mean |              Max | Thread            |
| ------: | --------: | ------------: | ---------------: | ----: | ---------------: | ---------------: | ----------------- |
|  -83.1% | -250.89ms | 89.6% → 35.7% | 302.1ms → 51.2ms |     1 | 302.1ms → 51.2ms | 302.1ms → 51.2ms | `Dart_Initialize` |
| +163.6% |  +57.18ms | 10.4% → 64.3% |  34.9ms → 92.1ms |     1 |  34.9ms → 92.1ms |  34.9ms → 92.1ms | `DartWorker`      |

##### `ReadFill`

|  Change |     Delta |             % |             Time | Count |             Mean |              Max | Thread            |
| ------: | --------: | ------------: | ---------------: | ----: | ---------------: | ---------------: | ----------------- |
|  -81.8% | -212.10ms | 91.0% → 37.6% | 259.4ms → 47.3ms |     1 | 259.4ms → 47.3ms | 259.4ms → 47.3ms | `Dart_Initialize` |
| +206.1% |  +52.96ms |  9.0% → 62.4% |  25.7ms → 78.7ms |     1 |  25.7ms → 78.7ms |  25.7ms → 78.7ms | `DartWorker`      |

##### `HandleMessage`

| Change |     Delta |      % |            Time |   Count |              Mean |           Max | Thread       |
| -----: | --------: | -----: | --------------: | ------: | ----------------: | ------------: | ------------ |
|  -0.4% | -103.44ms | 100.0% | 25.48s → 25.38s | 31 → 30 | 821.9ms → 845.9ms | 7.36s → 7.65s | `DartWorker` |

##### `Scavenge`

| Change |    Delta |      % |          Time |   Count |            Mean |             Max | Thread       |
| -----: | -------: | -----: | ------------: | ------: | --------------: | --------------: | ------------ |
|  -7.0% | -82.88ms | 100.0% | 1.18s → 1.10s | 56 → 58 | 21.1ms → 18.9ms | 64.6ms → 69.3ms | `DartWorker` |

##### `LoadKernel`

| Change |    Delta |      % |              Time | Count |              Mean |               Max | Thread            |
| -----: | -------: | -----: | ----------------: | ----: | ----------------: | ----------------: | ----------------- |
| -41.6% | -77.33ms | 100.0% | 185.8ms → 108.5ms |     1 | 185.8ms → 108.5ms | 185.8ms → 108.5ms | `Dart_Initialize` |

##### `ConcurrentMark`

| Change |    Delta |      % |              Time |   Count |           Mean |             Max | Thread       |
| -----: | -------: | -----: | ----------------: | ------: | -------------: | --------------: | ------------ |
| -25.8% | -50.54ms | 100.0% | 196.0ms → 145.5ms | 12 → 15 | 16.3ms → 9.7ms | 30.8ms → 19.1ms | `DartWorker` |

##### `HandleOOBMessage`

| Change |    Delta |      % |            Time |  Count |          Mean |             Max | Thread       |
| -----: | -------: | -----: | --------------: | -----: | ------------: | --------------: | ------------ |
| -56.6% | -34.91ms | 100.0% | 61.7ms → 26.7ms | 8 → 10 | 7.7ms → 2.7ms | 57.7ms → 17.5ms | `DartWorker` |

##### `DFE::ReadScript`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Thread            |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | ----------------- |
| -38.4% | -19.86ms | 100.0% | 51.7ms → 31.9ms |     1 | 51.7ms → 31.9ms | 51.7ms → 31.9ms | `Dart_Initialize` |

##### `ReadAlloc`

|   Change |    Delta |             % |           Time | Count |           Mean |            Max | Thread            |
| -------: | -------: | ------------: | -------------: | ----: | -------------: | -------------: | ----------------- |
|   -92.2% | -24.54ms | 97.6% → 17.4% | 26.6ms → 2.1ms |     1 | 26.6ms → 2.1ms | 26.6ms → 2.1ms | `Dart_Initialize` |
| +1429.3% |  +9.22ms |  2.4% → 82.6% |  0.6ms → 9.9ms |     1 |  0.6ms → 9.9ms |  0.6ms → 9.9ms | `DartWorker`      |

##### `AllocateFinalizeClass`

| Change |    Delta |             % |           Time | Count |           Mean |            Max | Thread            |
| -----: | -------: | ------------: | -------------: | ----: | -------------: | -------------: | ----------------- |
| -78.8% | -13.27ms | 99.6% → 98.8% | 16.8ms → 3.6ms |   409 | 41.2µs → 8.7µs |  7.4ms → 1.9ms | `DartWorker`      |
| -39.4% | -28.00µs |   0.4% → 1.2% | 0.1ms → 43.0µs |    16 |  4.4µs → 2.7µs | 11.0µs → 6.0µs | `Dart_Initialize` |

##### `WeakTables`

| Change |    Delta |      % |           Time | Count |          Mean |            Max | Thread       |
| -----: | -------: | -----: | -------------: | ----: | ------------: | -------------: | ------------ |
| -78.7% | -11.64ms | 100.0% | 14.8ms → 3.2ms |     3 | 4.9ms → 1.1ms | 11.5ms → 1.5ms | `DartWorker` |

##### `FinishIncrementalCompact`

| Change |   Delta |      % |            Time | Count |           Mean |             Max | Thread       |
| -----: | ------: | -----: | --------------: | ----: | -------------: | --------------: | ------------ |
| -11.3% | -4.57ms | 100.0% | 40.5ms → 35.9ms | 4 → 5 | 10.1ms → 7.2ms | 26.8ms → 25.8ms | `DartWorker` |

##### `FinalizeClass`

| Change |    Delta |             % |              Time | Count |          Mean |             Max | Thread            |
| -----: | -------: | ------------: | ----------------: | ----: | ------------: | --------------: | ----------------- |
|  -4.9% | -10.91ms | 88.3% → 85.3% | 224.1ms → 213.2ms |   665 |         0.3ms | 12.7ms → 43.9ms | `DartWorker`      |
| +23.1% |  +6.89ms | 11.7% → 14.7% |   29.8ms → 36.7ms |    50 | 0.6ms → 0.7ms |  6.7ms → 13.2ms | `Dart_Initialize` |

##### `PostLoad`

| Change |   Delta |             % |          Time | Count |          Mean |           Max | Thread            |
| -----: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | ----------------- |
| -76.2% | -2.18ms | 69.1% → 71.9% | 2.9ms → 0.7ms |     1 | 2.9ms → 0.7ms | 2.9ms → 0.7ms | `DartWorker`      |
| -79.2% | -1.02ms | 30.9% → 28.1% | 1.3ms → 0.3ms |     1 | 1.3ms → 0.3ms | 1.3ms → 0.3ms | `Dart_Initialize` |

##### `FinishTopLevelClassLoading`

| Change |   Delta |             % |            Time | Count |          Mean |            Max | Thread            |
| -----: | ------: | ------------: | --------------: | ----: | ------------: | -------------: | ----------------- |
| -34.3% | -6.80ms | 69.5% → 48.6% | 19.8ms → 13.0ms |    65 | 0.3ms → 0.2ms |  9.0ms → 8.4ms | `DartWorker`      |
| +58.7% | +5.11ms | 30.5% → 51.4% |  8.7ms → 13.8ms |     6 | 1.4ms → 2.3ms | 4.0ms → 13.1ms | `Dart_Initialize` |

##### `CopyMutableObjectGraph`

|  Change |   Delta |             % |          Time | Count |           Mean |            Max | Thread            |
| ------: | ------: | ------------: | ------------: | ----: | -------------: | -------------: | ----------------- |
|  -88.5% | -1.44ms | 99.9% → 96.9% | 1.6ms → 0.2ms |    13 | 0.1ms → 14.4µs | 1.1ms → 47.0µs | `DartWorker`      |
| +200.0% | +4.00µs |   0.1% → 3.1% | 2.0µs → 6.0µs |     1 |  2.0µs → 6.0µs |  2.0µs → 6.0µs | `Dart_Initialize` |

##### `ForwardStoreBuffer`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread       |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------------ |
| -19.5% | -1.31ms | 100.0% | 6.7ms → 5.4ms | 8 → 5 | 0.8ms → 1.1ms | 4.0ms → 2.2ms | `DartWorker` |

##### `IncrementalMarkWithSizeBudget`

| Change |   Delta |      % |          Time |   Count |          Mean |           Max | Thread       |
| -----: | ------: | -----: | ------------: | ------: | ------------: | ------------: | ------------ |
| -15.8% | -1.13ms | 100.0% | 7.1ms → 6.0ms | 22 → 16 | 0.3ms → 0.4ms | 2.4ms → 5.2ms | `DartWorker` |

##### `SweepNew`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread       |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------------ |
| -45.5% | -0.91ms | 100.0% | 2.0ms → 1.1ms | 2 → 5 | 1.0ms → 0.2ms | 1.4ms → 0.8ms | `DartWorker` |

##### `ProcessDeferredMarking`

| Change |   Delta |      % |          Time |   Count |          Mean |   Max | Thread       |
| -----: | ------: | -----: | ------------: | ------: | ------------: | ----: | ------------ |
| -20.7% | -0.65ms | 100.0% | 3.2ms → 2.5ms | 12 → 16 | 0.3ms → 0.2ms | 0.8ms | `DartWorker` |

##### `ProcessWeakTables`

| Change |   Delta |      % |          Time | Count |          Mean |   Max | Thread       |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ----: | ------------ |
| -22.7% | -0.39ms | 100.0% | 1.7ms → 1.3ms | 4 → 5 | 0.4ms → 0.3ms | 0.5ms | `DartWorker` |

##### `MournWeakTables`

| Change |   Delta |      % |          Time | Count |            Mean |   Max | Thread       |
| -----: | ------: | -----: | ------------: | ----: | --------------: | ----: | ------------ |
| -31.2% | -0.15ms | 100.0% | 0.5ms → 0.3ms |    21 | 22.1µs → 15.2µs | 0.1ms | `DartWorker` |

##### `ForwardRememberedCards`

| Change |    Delta |      % |           Time | Count |          Mean |             Max | Thread       |
| -----: | -------: | -----: | -------------: | ----: | ------------: | --------------: | ------------ |
| -35.7% | -20.00µs | 100.0% | 0.1ms → 36.0µs | 8 → 5 | 7.0µs → 7.2µs | 14.0µs → 13.0µs | `DartWorker` |

##### `ProcessWeakHandles`

| Change |   Delta |      % |            Time | Count |          Mean |            Max | Thread       |
| -----: | ------: | -----: | --------------: | ----: | ------------: | -------------: | ------------ |
| -25.9% | -7.00µs | 100.0% | 27.0µs → 20.0µs | 4 → 5 | 6.8µs → 4.0µs | 14.0µs → 8.0µs | `DartWorker` |

##### `Views`

| Change |   Delta |      % |          Time | Count |          Mean |   Max | Thread       |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ----: | ------------ |
| -75.0% | -3.00µs | 100.0% | 4.0µs → 1.0µs | 8 → 5 | 0.5µs → 0.2µs | 1.0µs | `DartWorker` |

##### `SuspendStates`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread       |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------------ |
| -25.0% | -1.00µs | 100.0% | 4.0µs → 3.0µs | 8 → 5 | 0.5µs → 0.6µs | 3.0µs → 2.0µs | `DartWorker` |

##### `ProcessPendingClasses`

| Change |   Delta |             % |          Time | Count |          Mean |           Max | Thread            |
| -----: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | ----------------- |
| -37.8% | -0.29ms | 99.2% → 99.8% | 0.8ms → 0.5ms |     2 | 0.4ms → 0.2ms | 0.8ms → 0.5ms | `Dart_Initialize` |
| -83.3% | -5.00µs |   0.8% → 0.2% | 6.0µs → 1.0µs |     5 | 1.2µs → 0.2µs | 4.0µs → 1.0µs | `DartWorker`      |

##### `Object::Init`

|  Change |   Delta |            % |        Time | Count |        Mean |         Max | Thread            |
| ------: | ------: | -----------: | ----------: | ----: | ----------: | ----------: | ----------------- |
| removed | -2.00µs | 66.7% → 0.0% | 2.0µs → 0ms |     1 | 2.0µs → 0ms | 2.0µs → 0ms | `Dart_Initialize` |
| removed | -1.00µs | 33.3% → 0.0% | 1.0µs → 0ms |     1 | 1.0µs → 0ms | 1.0µs → 0ms | `DartWorker`      |

#### Parents

Parent spans with the largest change in contribution to each span's total time.

##### `CompileFunction`

| Change |     Delta |             % |            Time |         Count |          Mean |               Max | Parent                             |
| -----: | --------: | ------------: | --------------: | ------------: | ------------: | ----------------: | ---------------------------------- |
| +14.2% | +537.15ms | 98.2% → 98.6% |   3.78s → 4.31s | 4,319 → 4,296 | 0.9ms → 1.0ms | 141.0ms → 264.8ms | `HandleMessage`                    |
| -22.5% |  -13.91ms |   1.6% → 1.1% | 61.8ms → 47.9ms |           194 | 0.3ms → 0.2ms |    7.4ms → 11.6ms | `CreateIsolateGroupAndSetupHelper` |
| +20.2% |   +0.49ms |          0.1% |   2.4ms → 2.9ms |            20 |         0.1ms |     0.9ms → 0.8ms | `ServiceIsolateStartup`            |

##### `CollectNewGeneration`

| Change |    Delta |              % |              Time |   Count |            Mean |             Max | Parent                               |
| -----: | -------: | -------------: | ----------------: | ------: | --------------: | --------------: | ------------------------------------ |
|    new | +43.28ms |    0.0% → 9.4% |      0ms → 43.3ms |   0 → 2 |    0ms → 21.6ms |    0ms → 27.3ms | `CompileFunctionOptimizedBackground` |
|    new | +10.52ms |    0.0% → 2.3% |      0ms → 10.5ms |   0 → 1 |    0ms → 10.5ms |    0ms → 10.5ms | `CompileFunction`                    |
|  -0.2% |  -0.72ms | 100.0% → 88.3% | 407.7ms → 406.9ms | 21 → 18 | 19.4ms → 22.6ms | 65.0ms → 85.9ms | `HandleMessage`                      |

##### `ParallelMark`

|  Change |    Delta |             % |            Time | Count |           Mean |             Max | Parent                               |
| ------: | -------: | ------------: | --------------: | ----: | -------------: | --------------: | ------------------------------------ |
|  +58.5% | +20.93ms | 54.2% → 53.0% | 35.8ms → 56.7ms | 4 → 5 | 8.9ms → 11.3ms | 23.6ms → 45.2ms | `CollectOldGeneration`               |
|  -74.5% | -16.60ms |  33.8% → 5.3% |  22.3ms → 5.7ms | 1 → 2 | 22.3ms → 2.8ms |  22.3ms → 3.7ms | `CompileFunctionOptimizedBackground` |
| removed |  -7.93ms |  12.0% → 0.0% |     7.9ms → 0ms | 1 → 0 |    7.9ms → 0ms |     7.9ms → 0ms | `HandleMessage`                      |

##### `FinishClassLoading`

| Change |    Delta |      % |              Time | Count |          Mean |             Max | Parent          |
| -----: | -------: | -----: | ----------------: | ----: | ------------: | --------------: | --------------- |
| +23.1% | +35.15ms | 100.0% | 152.5ms → 187.6ms |   644 | 0.2ms → 0.3ms | 11.6ms → 43.9ms | `FinalizeClass` |

##### `Sweep`

|  Change |    Delta |             % |            Time |  Count |            Mean |             Max | Parent                               |
| ------: | -------: | ------------: | --------------: | -----: | --------------: | --------------: | ------------------------------------ |
| +193.9% | +41.39ms | 62.9% → 91.8% | 21.3ms → 62.7ms |  4 → 5 |  5.3ms → 12.5ms | 10.3ms → 20.4ms | `ConcurrentSweep`                    |
|  -55.1% |  -6.87ms |  36.8% → 8.2% |  12.5ms → 5.6ms | 3 → 12 |   4.2ms → 0.5ms |  12.0ms → 4.5ms | `HandleMessage`                      |
|  -68.9% |  -0.07ms |  0.3% → <0.1% |  0.1ms → 33.0µs |  3 → 1 | 35.3µs → 33.0µs | 37.0µs → 33.0µs | `CompileFunctionOptimizedBackground` |

##### `CompileFunctionOptimizedOSR`

|  Change |    Delta |      % |           Time | Count |           Mean |            Max | Parent          |
| ------: | -------: | -----: | -------------: | ----: | -------------: | -------------: | --------------- |
| +206.8% | +20.17ms | 100.0% | 9.8ms → 29.9ms |     2 | 4.9ms → 15.0ms | 7.6ms → 15.5ms | `HandleMessage` |

##### `CollectOldGeneration`

|  Change |    Delta |             % |            Time | Count |            Mean |             Max | Parent                               |
| ------: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | ------------------------------------ |
| +301.6% | +58.28ms | 23.8% → 76.9% | 19.3ms → 77.6ms | 1 → 2 | 19.3ms → 38.8ms | 19.3ms → 72.6ms | `HandleMessage`                      |
|  -57.7% | -31.66ms | 67.7% → 23.1% | 54.9ms → 23.3ms | 2 → 3 |  27.5ms → 7.8ms | 51.7ms → 14.4ms | `HandleOOBMessage`                   |
| removed |  -6.88ms |   8.5% → 0.0% |     6.9ms → 0ms | 1 → 0 |     6.9ms → 0ms |     6.9ms → 0ms | `CompileFunctionOptimizedBackground` |

##### `IterateStoreBuffers`

| Change |    Delta |      % |            Time |   Count |          Mean |           Max | Parent     |
| -----: | -------: | -----: | --------------: | ------: | ------------: | ------------: | ---------- |
| +44.6% | +12.74ms | 100.0% | 28.5ms → 41.3ms | 41 → 40 | 0.7ms → 1.0ms | 7.0ms → 9.8ms | `Scavenge` |

##### `StartConcurrentMarking`

| Change |   Delta |              % |            Time | Count |          Mean |           Max | Parent                               |
| -----: | ------: | -------------: | --------------: | ----: | ------------: | ------------: | ------------------------------------ |
|    new | +7.44ms |   0.0% → 36.1% |     0ms → 7.4ms | 0 → 1 |   0ms → 7.4ms |   0ms → 7.4ms | `CompileFunctionOptimizedBackground` |
| +31.7% | +3.17ms | 100.0% → 63.9% | 10.0ms → 13.2ms |     4 | 2.5ms → 3.3ms | 4.1ms → 7.8ms | `HandleMessage`                      |

##### `ForwardNewSpace`

|    Change |   Delta |              % |          Time | Count |          Mean |           Max | Parent                     |
| --------: | ------: | -------------: | ------------: | ----: | ------------: | ------------: | -------------------------- |
|   +189.0% | +4.19ms | 100.0% → 54.4% | 2.2ms → 6.4ms | 3 → 2 | 0.7ms → 3.2ms | 1.0ms → 3.4ms | `FinishIncrementalCompact` |
| +10300.0% | +0.10ms |   <0.1% → 0.9% | 1.0µs → 0.1ms |     1 | 1.0µs → 0.1ms | 1.0µs → 0.1ms | `HandleMessage`            |

##### `Deoptimize`

| Change |   Delta |      % |           Time |   Count |          Mean |           Max | Parent          |
| -----: | ------: | -----: | -------------: | ------: | ------------: | ------------: | --------------- |
| +94.1% | +7.92ms | 100.0% | 8.4ms → 16.3ms | 61 → 43 | 0.1ms → 0.4ms | 3.4ms → 3.3ms | `HandleMessage` |

##### `Epilogue`

|  Change |   Delta |      % |           Time | Count |          Mean |           Max | Parent                 |
| ------: | ------: | -----: | -------------: | ----: | ------------: | ------------: | ---------------------- |
| +252.6% | +7.82ms | 100.0% | 3.1ms → 10.9ms |    21 | 0.1ms → 0.5ms | 1.5ms → 7.4ms | `CollectNewGeneration` |

##### `SweepExecutable`

|  Change |   Delta |            % |          Time | Count |          Mean |           Max | Parent                 |
| ------: | ------: | -----------: | ------------: | ----: | ------------: | ------------: | ---------------------- |
| +154.6% | +3.66ms |       100.0% | 2.4ms → 6.0ms | 4 → 5 | 0.6ms → 1.2ms | 0.9ms → 4.3ms | `CollectOldGeneration` |
|     new | +1.00µs | 0.0% → <0.1% |   0ms → 1.0µs | 2 → 3 |   0ms → 0.3µs |   0ms → 1.0µs | `HandleMessage`        |

##### `StartIncrementalCompact`

| Change |   Delta |      % |           Time | Count |          Mean |           Max | Parent                   |
| -----: | ------: | -----: | -------------: | ----: | ------------: | ------------: | ------------------------ |
| +44.6% | +3.58ms | 100.0% | 8.0ms → 11.6ms | 4 → 5 | 2.0ms → 2.3ms | 3.2ms → 7.5ms | `StartConcurrentMarking` |

##### `PruneFreeLists`

| Change |   Delta |             % |          Time | Count |          Mean |           Max | Parent                               |
| -----: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | ------------------------------------ |
| +68.1% | +3.77ms | 48.3% → 69.3% | 5.5ms → 9.3ms |     3 | 1.8ms → 3.1ms | 2.2ms → 6.8ms | `StartIncrementalCompact`            |
| -22.1% | -0.95ms | 37.4% → 24.8% | 4.3ms → 3.3ms | 3 → 2 | 1.4ms → 1.7ms | 1.4ms → 3.2ms | `CompileFunctionOptimizedBackground` |
| -52.3% | -0.86ms |  14.3% → 5.8% | 1.6ms → 0.8ms | 1 → 2 | 1.6ms → 0.4ms | 1.6ms → 0.6ms | `HandleMessage`                      |

##### `ProcessIsolateGroupRoots`

|  Change |   Delta |             % |          Time | Count |          Mean |           Max | Parent           |
| ------: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | ---------------- |
| +141.8% | +1.68ms | 52.4% → 71.6% | 1.2ms → 2.9ms | 4 → 5 | 0.3ms → 0.6ms | 0.4ms → 1.6ms | `ConcurrentMark` |
|   +5.4% | +0.06ms | 47.6% → 28.4% |         1.1ms | 4 → 5 | 0.3ms → 0.2ms | 0.6ms → 0.5ms | `ParallelMark`   |

##### `IterateIsolateRoots`

| Change |   Delta |      % |            Time | Count |          Mean |            Max | Parent     |
| -----: | ------: | -----: | --------------: | ----: | ------------: | -------------: | ---------- |
|  +5.0% | +1.40ms | 100.0% | 28.1ms → 29.5ms |    21 | 1.3ms → 1.4ms | 9.5ms → 10.8ms | `Scavenge` |

##### `SweepLarge`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent            |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------------- |
| +82.3% | +1.12ms | 100.0% | 1.4ms → 2.5ms | 4 → 5 | 0.3ms → 0.5ms | 0.6ms → 1.1ms | `ConcurrentSweep` |

##### `Evacuate`

|  Change |   Delta |             % |          Time | Count |          Mean |           Max | Parent                               |
| ------: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | ------------------------------------ |
| removed | -0.47ms |  18.7% → 0.0% |   0.5ms → 0ms | 2 → 0 |   0.2ms → 0ms |   0.5ms → 0ms | `CompileFunctionOptimizedBackground` |
|  +13.0% | +0.21ms | 65.2% → 56.0% | 1.6ms → 1.8ms |     3 | 0.5ms → 0.6ms | 1.1ms → 1.3ms | `FinishIncrementalCompact`           |
|  -46.9% | -0.19ms |  16.1% → 6.5% | 0.4ms → 0.2ms | 3 → 1 | 0.1ms → 0.2ms | 0.4ms → 0.2ms | `HandleMessage`                      |

##### `UpdateGrowthLimit`

|   Change |    Delta |             % |            Time | Count |            Mean |             Max | Parent                  |
| -------: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | ----------------------- |
| +1392.2% |  +0.71ms | 67.1% → 95.5% |   0.1ms → 0.8ms | 4 → 5 |  12.8µs → 0.2ms |  30.0µs → 0.7ms | `CollectOldGeneration`  |
|   +45.5% | +10.00µs |  28.9% → 4.0% | 22.0µs → 32.0µs |     2 | 11.0µs → 16.0µs | 16.0µs → 30.0µs | `ReadProgramSnapshot`   |
|  +100.0% |  +1.00µs |   1.3% → 0.3% |   1.0µs → 2.0µs |     1 |   1.0µs → 2.0µs |   1.0µs → 2.0µs | `ServiceIsolateStartup` |

##### `MarkEvacuationCandidates`

|  Change |   Delta |             % |          Time | Count |          Mean |           Max | Parent                               |
| ------: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | ------------------------------------ |
| +201.6% | +0.63ms | 99.4% → 99.9% | 0.3ms → 0.9ms |     3 | 0.1ms → 0.3ms | 0.2ms → 0.7ms | `StartIncrementalCompact`            |
|  -50.0% | -1.00µs |   0.6% → 0.1% | 2.0µs → 1.0µs | 3 → 1 | 0.7µs → 1.0µs |         1.0µs | `CompileFunctionOptimizedBackground` |

##### `SelectEvacuationCandidates`

|  Change |   Delta |      % |          Time | Count |  Mean |           Max | Parent                    |
| ------: | ------: | -----: | ------------: | ----: | ----: | ------------: | ------------------------- |
| +261.0% | +0.52ms | 100.0% | 0.2ms → 0.7ms | 4 → 5 | 0.1ms | 0.1ms → 0.5ms | `StartIncrementalCompact` |

##### `ProcessRememberedSet`

| Change |   Delta |      % |          Time | Count |  Mean |           Max | Parent         |
| -----: | ------: | -----: | ------------: | ----: | ----: | ------------: | -------------- |
| +68.3% | +0.42ms | 100.0% | 0.6ms → 1.0ms | 4 → 5 | 0.2ms | 0.4ms → 0.6ms | `ParallelMark` |

##### `Roots`

| Change |   Delta |              % |          Time | Count |          Mean |           Max | Parent                     |
| -----: | ------: | -------------: | ------------: | ----: | ------------: | ------------: | -------------------------- |
| +35.4% | +0.19ms | 100.0% → 89.7% | 0.5ms → 0.7ms | 3 → 2 | 0.2ms → 0.4ms | 0.3ms → 0.6ms | `FinishIncrementalCompact` |
|    new | +0.08ms |   0.0% → 10.3% |   0ms → 0.1ms | 0 → 1 |   0ms → 0.1ms |   0ms → 0.1ms | `HandleMessage`            |

##### `IterateRememberedCards`

| Change |   Delta |      % |          Time |   Count |          Mean |            Max | Parent     |
| -----: | ------: | -----: | ------------: | ------: | ------------: | -------------: | ---------- |
| +28.9% | +0.12ms | 100.0% | 0.4ms → 0.5ms | 56 → 58 | 7.3µs → 9.1µs | 36.0µs → 0.1ms | `Scavenge` |

##### `Prologue`

| Change |    Delta |      % |  Time | Count |          Mean |            Max | Parent                 |
| -----: | -------: | -----: | ----: | ----: | ------------: | -------------: | ---------------------- |
| +16.7% | +21.00µs | 100.0% | 0.1ms |    21 | 6.0µs → 7.0µs | 23.0µs → 0.1ms | `CollectNewGeneration` |

##### `ValidateMessageObject`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent          |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | --------------- |
| +25.0% | +1.00µs | 100.0% | 4.0µs → 5.0µs |     4 | 1.0µs → 1.3µs | 1.0µs → 2.0µs | `HandleMessage` |

##### `InitializeIsolate`

|  Change |     Delta |             % |             Time | Count |             Mean |              Max | Parent                             |
| ------: | --------: | ------------: | ---------------: | ----: | ---------------: | ---------------: | ---------------------------------- |
|  -76.8% | -266.45ms | 90.1% → 44.3% | 347.0ms → 80.6ms |     1 | 347.0ms → 80.6ms | 347.0ms → 80.6ms | `CreateIsolateGroupAndSetupHelper` |
| +154.3% |  +58.41ms |  9.8% → 52.9% |  37.8ms → 96.3ms |     1 |  37.8ms → 96.3ms |  37.8ms → 96.3ms | `ServiceIsolateStartup`            |

##### `ReadProgramSnapshot`

| Change |     Delta |      % |              Time | Count |             Mean |              Max | Parent              |
| -----: | --------: | -----: | ----------------: | ----: | ---------------: | ---------------: | ------------------- |
| -57.5% | -193.71ms | 100.0% | 337.0ms → 143.3ms |     2 | 168.5ms → 71.7ms | 302.1ms → 92.1ms | `InitializeIsolate` |

##### `ReadFill`

| Change |     Delta |      % |              Time | Count |             Mean |              Max | Parent                |
| -----: | --------: | -----: | ----------------: | ----: | ---------------: | ---------------: | --------------------- |
| -55.8% | -159.15ms | 100.0% | 285.1ms → 126.0ms |     2 | 142.5ms → 63.0ms | 259.4ms → 78.7ms | `ReadProgramSnapshot` |

##### `Scavenge`

|  Change |    Delta |             % |              Time |   Count |            Mean |             Max | Parent                               |
| ------: | -------: | ------------: | ----------------: | ------: | --------------: | --------------: | ------------------------------------ |
|  -17.5% | -80.28ms | 38.9% → 34.5% | 459.3ms → 379.1ms | 16 → 19 | 28.7ms → 20.0ms | 63.9ms → 46.4ms | `HandleMessage`                      |
| +442.5% | +23.51ms |   0.5% → 2.6% |    5.3ms → 28.8ms |   1 → 2 |  5.3ms → 14.4ms |  5.3ms → 23.2ms | `CompileFunction`                    |
|   +8.4% | +20.20ms | 20.3% → 23.7% | 239.9ms → 260.1ms | 12 → 13 |          20.0ms | 50.3ms → 58.0ms | `CompileFunctionOptimizedBackground` |
|   +2.8% | +10.79ms | 32.7% → 36.1% | 385.8ms → 396.6ms |      21 | 18.4ms → 18.9ms | 64.6ms → 69.3ms | `CollectNewGeneration`               |

##### `LoadKernel`

| Change |    Delta |      % |              Time | Count |              Mean |               Max | Parent                             |
| -----: | -------: | -----: | ----------------: | ----: | ----------------: | ----------------: | ---------------------------------- |
| -41.6% | -77.33ms | 100.0% | 185.8ms → 108.5ms |     1 | 185.8ms → 108.5ms | 185.8ms → 108.5ms | `CreateIsolateGroupAndSetupHelper` |

##### `ConcurrentMark`

| Change |   Delta |           % |          Time | Count |  Mean |   Max | Parent                   |
| -----: | ------: | ----------: | ------------: | ----: | ----: | ----: | ------------------------ |
| +11.1% | +0.13ms | 0.6% → 0.9% | 1.2ms → 1.3ms | 4 → 5 | 0.3ms | 0.4ms | `StartConcurrentMarking` |

##### `DFE::ReadScript`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Parent                             |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | ---------------------------------- |
| -38.4% | -19.86ms | 100.0% | 51.7ms → 31.9ms |     1 | 51.7ms → 31.9ms | 51.7ms → 31.9ms | `CreateIsolateGroupAndSetupHelper` |

##### `ReadAlloc`

| Change |    Delta |      % |            Time | Count |           Mean |            Max | Parent                |
| -----: | -------: | -----: | --------------: | ----: | -------------: | -------------: | --------------------- |
| -56.2% | -15.32ms | 100.0% | 27.3ms → 11.9ms |     2 | 13.6ms → 6.0ms | 26.6ms → 9.9ms | `ReadProgramSnapshot` |

##### `AllocateFinalizeClass`

| Change |    Delta |             % |            Time |     Count |           Mean |            Max | Parent                               |
| -----: | -------: | ------------: | --------------: | --------: | -------------: | -------------: | ------------------------------------ |
| -78.7% | -13.29ms | 99.8% → 99.4% |  16.9ms → 3.6ms | 418 → 417 | 40.4µs → 8.6µs |  7.4ms → 1.9ms | `CompileFunction`                    |
| -33.3% |  -3.00µs |   0.1% → 0.2% |   9.0µs → 6.0µs |         3 |  3.0µs → 2.0µs |  4.0µs → 3.0µs | `HandleMessage`                      |
| -20.0% |  -1.00µs |  <0.1% → 0.1% |   5.0µs → 4.0µs |         2 |  2.5µs → 2.0µs |          3.0µs | `CreateIsolateGroupAndSetupHelper`   |
|  -7.1% |  -1.00µs |   0.1% → 0.4% | 14.0µs → 13.0µs |         2 |  7.0µs → 6.5µs | 10.0µs → 9.0µs | `CompileFunctionOptimizedBackground` |

##### `WeakTables`

| Change |    Delta |              % |           Time | Count |          Mean |            Max | Parent                     |
| -----: | -------: | -------------: | -------------: | ----: | ------------: | -------------: | -------------------------- |
| -83.2% | -12.30ms | 100.0% → 79.0% | 14.8ms → 2.5ms | 3 → 2 | 4.9ms → 1.2ms | 11.5ms → 1.5ms | `FinishIncrementalCompact` |
|    new |  +0.66ms |   0.0% → 21.0% |    0ms → 0.7ms | 0 → 1 |   0ms → 0.7ms |    0ms → 0.7ms | `HandleMessage`            |

##### `FinishIncrementalCompact`

| Change |   Delta |      % |            Time | Count |           Mean |             Max | Parent                 |
| -----: | ------: | -----: | --------------: | ----: | -------------: | --------------: | ---------------------- |
| -11.3% | -4.57ms | 100.0% | 40.5ms → 35.9ms | 4 → 5 | 10.1ms → 7.2ms | 26.8ms → 25.8ms | `CollectOldGeneration` |

##### `FinalizeClass`

| Change |   Delta |             % |              Time | Count |          Mean |             Max | Parent                             |
| -----: | ------: | ------------: | ----------------: | ----: | ------------: | --------------: | ---------------------------------- |
| +22.6% | +9.08ms | 15.9% → 19.7% |   40.3ms → 49.3ms |   103 | 0.4ms → 0.5ms | 11.7ms → 18.4ms | `FinalizeClass`                    |
|  -3.6% | -8.68ms | 96.1% → 94.2% | 244.0ms → 235.4ms |   600 |         0.4ms | 12.7ms → 43.9ms | `CompileFunction`                  |
| +49.6% | +4.75ms |   3.8% → 5.7% |    9.6ms → 14.3ms |     9 | 1.1ms → 1.6ms |  4.0ms → 13.2ms | `CreateIsolateGroupAndSetupHelper` |
| -29.7% | -0.06ms |          0.1% |     0.2ms → 0.1ms |     2 |         0.1ms |   0.2ms → 0.1ms | `HandleMessage`                    |

##### `PostLoad`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | --------------------- |
| -77.1% | -3.20ms | 100.0% | 4.1ms → 0.9ms |     2 | 2.1ms → 0.5ms | 2.9ms → 0.7ms | `ReadProgramSnapshot` |

##### `FinishTopLevelClassLoading`

| Change |   Delta |      % |            Time | Count |  Mean |            Max | Parent          |
| -----: | ------: | -----: | --------------: | ----: | ----: | -------------: | --------------- |
|  -5.9% | -1.69ms | 100.0% | 28.5ms → 26.8ms |    71 | 0.4ms | 9.0ms → 13.1ms | `FinalizeClass` |

##### `CopyMutableObjectGraph`

| Change |   Delta |             % |          Time | Count |           Mean |            Max | Parent          |
| -----: | ------: | ------------: | ------------: | ----: | -------------: | -------------: | --------------- |
| -91.4% | -1.46ms | 98.4% → 71.5% | 1.6ms → 0.1ms |     8 | 0.2ms → 17.3µs | 1.1ms → 47.0µs | `HandleMessage` |

##### `ForwardStoreBuffer`

| Change |   Delta |             % |          Time | Count |          Mean |           Max | Parent                     |
| -----: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | -------------------------- |
| -94.6% | -3.81ms |  59.7% → 4.0% | 4.0ms → 0.2ms | 2 → 1 | 2.0ms → 0.2ms | 4.0ms → 0.2ms | `HandleMessage`            |
| +20.4% | +0.56ms | 40.3% → 60.3% | 2.7ms → 3.3ms | 3 → 2 | 0.9ms → 1.6ms | 1.6ms → 2.2ms | `FinishIncrementalCompact` |

##### `IncrementalMarkWithSizeBudget`

| Change |   Delta |      % |          Time |   Count |          Mean |           Max | Parent          |
| -----: | ------: | -----: | ------------: | ------: | ------------: | ------------: | --------------- |
| -15.8% | -1.13ms | 100.0% | 7.1ms → 6.0ms | 22 → 16 | 0.3ms → 0.4ms | 2.4ms → 5.2ms | `HandleMessage` |

##### `SweepNew`

| Change |   Delta |             % |           Time | Count |           Mean |            Max | Parent                               |
| -----: | ------: | ------------: | -------------: | ----: | -------------: | -------------: | ------------------------------------ |
| -96.5% | -1.31ms |  68.0% → 4.4% | 1.4ms → 48.0µs | 1 → 2 | 1.4ms → 24.0µs | 1.4ms → 48.0µs | `HandleMessage`                      |
|    new | +0.21ms |  0.0% → 19.5% |    0ms → 0.2ms | 0 → 1 |    0ms → 0.2ms |    0ms → 0.2ms | `CompileFunctionOptimizedBackground` |
| +29.4% | +0.19ms | 32.0% → 76.1% |  0.6ms → 0.8ms | 1 → 2 |  0.6ms → 0.4ms |  0.6ms → 0.8ms | `CollectOldGeneration`               |

##### `ProcessDeferredMarking`

| Change |   Delta |      % |          Time |   Count |          Mean |   Max | Parent         |
| -----: | ------: | -----: | ------------: | ------: | ------------: | ----: | -------------- |
| -20.7% | -0.65ms | 100.0% | 3.2ms → 2.5ms | 12 → 16 | 0.3ms → 0.2ms | 0.8ms | `ParallelMark` |

##### `ProcessWeakTables`

| Change |   Delta |      % |          Time | Count |          Mean |   Max | Parent         |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ----: | -------------- |
| -22.7% | -0.39ms | 100.0% | 1.7ms → 1.3ms | 4 → 5 | 0.4ms → 0.3ms | 0.5ms | `ParallelMark` |

##### `MournWeakTables`

| Change |   Delta |      % |          Time | Count |            Mean |   Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | --------------: | ----: | ---------- |
| -31.2% | -0.15ms | 100.0% | 0.5ms → 0.3ms |    21 | 22.1µs → 15.2µs | 0.1ms | `Scavenge` |

##### `ForwardRememberedCards`

|  Change |    Delta |             % |            Time | Count |           Mean |             Max | Parent                               |
| ------: | -------: | ------------: | --------------: | ----: | -------------: | --------------: | ------------------------------------ |
|  -45.8% | -11.00µs | 42.9% → 36.1% | 24.0µs → 13.0µs | 3 → 1 | 8.0µs → 13.0µs | 14.0µs → 13.0µs | `HandleMessage`                      |
|  -37.5% |  -9.00µs | 42.9% → 41.7% | 24.0µs → 15.0µs |     3 |  8.0µs → 5.0µs |   9.0µs → 8.0µs | `FinishIncrementalCompact`           |
| removed |  -8.00µs |  14.3% → 0.0% |     8.0µs → 0ms | 2 → 0 |    4.0µs → 0ms |     5.0µs → 0ms | `CompileFunctionOptimizedBackground` |

##### `ProcessWeakHandles`

| Change |   Delta |      % |            Time | Count |          Mean |            Max | Parent         |
| -----: | ------: | -----: | --------------: | ----: | ------------: | -------------: | -------------- |
| -25.9% | -7.00µs | 100.0% | 27.0µs → 20.0µs | 4 → 5 | 6.8µs → 4.0µs | 14.0µs → 8.0µs | `ParallelMark` |

##### `Views`

|  Change |   Delta |            % |        Time | Count |        Mean |         Max | Parent                     |
| ------: | ------: | -----------: | ----------: | ----: | ----------: | ----------: | -------------------------- |
| removed | -3.00µs | 75.0% → 0.0% | 3.0µs → 0ms | 3 → 0 | 1.0µs → 0ms | 1.0µs → 0ms | `HandleMessage`            |
| removed | -1.00µs | 25.0% → 0.0% | 1.0µs → 0ms |     2 | 0.5µs → 0ms | 1.0µs → 0ms | `FinishIncrementalCompact` |

##### `SuspendStates`

| Change |   Delta |              % |          Time | Count |          Mean |           Max | Parent                     |
| -----: | ------: | -------------: | ------------: | ----: | ------------: | ------------: | -------------------------- |
| -75.0% | -3.00µs | 100.0% → 33.3% | 4.0µs → 1.0µs |     3 | 1.3µs → 0.3µs | 3.0µs → 1.0µs | `FinishIncrementalCompact` |
|    new | +2.00µs |   0.0% → 66.7% |   0ms → 2.0µs | 3 → 1 |   0ms → 2.0µs |   0ms → 2.0µs | `HandleMessage`            |

##### `ProcessPendingClasses`

|  Change |   Delta |             % |          Time | Count |          Mean |           Max | Parent                             |
| ------: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | ---------------------------------- |
|  -37.9% | -0.29ms | 99.2% → 99.6% | 0.8ms → 0.5ms |     1 | 0.8ms → 0.5ms | 0.8ms → 0.5ms | `LoadKernel`                       |
| removed | -1.00µs |   0.1% → 0.0% |   1.0µs → 0ms |     1 |   1.0µs → 0ms |   1.0µs → 0ms | `ServiceIsolateStartup`            |
|     new | +1.00µs |   0.0% → 0.2% |   0ms → 1.0µs |     1 |   0ms → 1.0µs |   0ms → 1.0µs | `CreateIsolateGroupAndSetupHelper` |

##### `Object::Init`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent              |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ------------------- |
| removed | -3.00µs | 100.0% → 0.0% | 3.0µs → 0ms | 2 → 1 | 1.5µs → 0ms | 2.0µs → 0ms | `InitializeIsolate` |

#### Children

Child spans with the largest change in contribution to each span's total time.

##### `CompileFunction`

|  Change |    Delta |           % |              Time |     Count |           Mean |             Max | Child                   |
| ------: | -------: | ----------: | ----------------: | --------: | -------------: | --------------: | ----------------------- |
| +442.5% | +23.51ms | 0.1% → 0.7% |    5.3ms → 28.8ms |     1 → 2 | 5.3ms → 14.4ms |  5.3ms → 23.2ms | `Scavenge`              |
|  -78.7% | -13.29ms | 0.4% → 0.1% |    16.9ms → 3.6ms | 418 → 417 | 40.4µs → 8.6µs |   7.4ms → 1.9ms | `AllocateFinalizeClass` |
|     new | +10.52ms | 0.0% → 0.2% |      0ms → 10.5ms |     0 → 1 |   0ms → 10.5ms |    0ms → 10.5ms | `CollectNewGeneration`  |
|   -3.6% |  -8.68ms | 6.3% → 5.4% | 244.0ms → 235.4ms |       600 |          0.4ms | 12.7ms → 43.9ms | `FinalizeClass`         |

##### `CompileFunctionOptimizedBackground`

|  Change |    Delta |           % |              Time |   Count |           Mean |             Max | Child                    |
| ------: | -------: | ----------: | ----------------: | ------: | -------------: | --------------: | ------------------------ |
|     new | +43.28ms | 0.0% → 0.7% |      0ms → 43.3ms |   0 → 2 |   0ms → 21.6ms |    0ms → 27.3ms | `CollectNewGeneration`   |
|   +8.4% | +20.20ms |        3.9% | 239.9ms → 260.1ms | 12 → 13 |         20.0ms | 50.3ms → 58.0ms | `Scavenge`               |
|  -74.5% | -16.60ms | 0.4% → 0.1% |    22.3ms → 5.7ms |   1 → 2 | 22.3ms → 2.8ms |  22.3ms → 3.7ms | `ParallelMark`           |
|     new |  +7.44ms | 0.0% → 0.1% |       0ms → 7.4ms |   0 → 1 |    0ms → 7.4ms |     0ms → 7.4ms | `StartConcurrentMarking` |
| removed |  -6.88ms | 0.1% → 0.0% |       6.9ms → 0ms |   1 → 0 |    6.9ms → 0ms |     6.9ms → 0ms | `CollectOldGeneration`   |

##### `CollectNewGeneration`

|  Change |    Delta |             % |              Time | Count |            Mean |             Max | Child      |
| ------: | -------: | ------------: | ----------------: | ----: | --------------: | --------------: | ---------- |
|   +2.8% | +10.79ms | 94.6% → 86.1% | 385.8ms → 396.6ms |    21 | 18.4ms → 18.9ms | 64.6ms → 69.3ms | `Scavenge` |
| +252.6% |  +7.82ms |   0.8% → 2.4% |    3.1ms → 10.9ms |    21 |   0.1ms → 0.5ms |   1.5ms → 7.4ms | `Epilogue` |
|  +16.7% | +21.00µs |         <0.1% |             0.1ms |    21 |   6.0µs → 7.0µs |  23.0µs → 0.1ms | `Prologue` |

##### `ConcurrentSweep`

|  Change |    Delta |             % |            Time | Count |           Mean |             Max | Child        |
| ------: | -------: | ------------: | --------------: | ----: | -------------: | --------------: | ------------ |
| +193.9% | +41.39ms | 94.0% → 96.2% | 21.3ms → 62.7ms | 4 → 5 | 5.3ms → 12.5ms | 10.3ms → 20.4ms | `Sweep`      |
|  +82.3% |  +1.12ms |   6.0% → 3.8% |   1.4ms → 2.5ms | 4 → 5 |  0.3ms → 0.5ms |   0.6ms → 1.1ms | `SweepLarge` |

##### `ParallelMark`

| Change |   Delta |           % |            Time |   Count |          Mean |            Max | Child                      |
| -----: | ------: | ----------: | --------------: | ------: | ------------: | -------------: | -------------------------- |
| -20.7% | -0.65ms | 4.8% → 2.3% |   3.2ms → 2.5ms | 12 → 16 | 0.3ms → 0.2ms |          0.8ms | `ProcessDeferredMarking`   |
| +68.3% | +0.42ms | 0.9% → 1.0% |   0.6ms → 1.0ms |   4 → 5 |         0.2ms |  0.4ms → 0.6ms | `ProcessRememberedSet`     |
| -22.7% | -0.39ms | 2.6% → 1.2% |   1.7ms → 1.3ms |   4 → 5 | 0.4ms → 0.3ms |          0.5ms | `ProcessWeakTables`        |
|  +5.4% | +0.06ms | 1.6% → 1.1% |           1.1ms |   4 → 5 | 0.3ms → 0.2ms |  0.6ms → 0.5ms | `ProcessIsolateGroupRoots` |
| -25.9% | -7.00µs |       <0.1% | 27.0µs → 20.0µs |   4 → 5 | 6.8µs → 4.0µs | 14.0µs → 8.0µs | `ProcessWeakHandles`       |

##### `ServiceIsolateStartup`

|  Change |    Delta |             % |            Time | Count |            Mean |             Max | Child                   |
| ------: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | ----------------------- |
| +154.3% | +58.41ms | 61.0% → 95.2% | 37.8ms → 96.3ms |     1 | 37.8ms → 96.3ms | 37.8ms → 96.3ms | `InitializeIsolate`     |
|  +20.2% |  +0.49ms |   3.9% → 2.9% |   2.4ms → 2.9ms |    20 |           0.1ms |   0.9ms → 0.8ms | `CompileFunction`       |
| removed |  -1.00µs |  <0.1% → 0.0% |     1.0µs → 0ms |     1 |     1.0µs → 0ms |     1.0µs → 0ms | `ProcessPendingClasses` |
| +100.0% |  +1.00µs |         <0.1% |   1.0µs → 2.0µs |     1 |   1.0µs → 2.0µs |   1.0µs → 2.0µs | `UpdateGrowthLimit`     |

##### `CollectOldGeneration`

|   Change |    Delta |             % |            Time | Count |           Mean |             Max | Child                      |
| -------: | -------: | ------------: | --------------: | ----: | -------------: | --------------: | -------------------------- |
|   +58.5% | +20.93ms | 44.1% → 56.2% | 35.8ms → 56.7ms | 4 → 5 | 8.9ms → 11.3ms | 23.6ms → 45.2ms | `ParallelMark`             |
|   -11.3% |  -4.57ms | 49.9% → 35.6% | 40.5ms → 35.9ms | 4 → 5 | 10.1ms → 7.2ms | 26.8ms → 25.8ms | `FinishIncrementalCompact` |
|  +154.6% |  +3.66ms |   2.9% → 6.0% |   2.4ms → 6.0ms | 4 → 5 |  0.6ms → 1.2ms |   0.9ms → 4.3ms | `SweepExecutable`          |
| +1392.2% |  +0.71ms |   0.1% → 0.8% |   0.1ms → 0.8ms | 4 → 5 | 12.8µs → 0.2ms |  30.0µs → 0.7ms | `UpdateGrowthLimit`        |
|   +29.4% |  +0.19ms |          0.8% |   0.6ms → 0.8ms | 1 → 2 |  0.6ms → 0.4ms |   0.6ms → 0.8ms | `SweepNew`                 |

##### `StartConcurrentMarking`

| Change |   Delta |             % |           Time | Count |          Mean |           Max | Child                     |
| -----: | ------: | ------------: | -------------: | ----: | ------------: | ------------: | ------------------------- |
| +44.6% | +3.58ms | 80.2% → 56.3% | 8.0ms → 11.6ms | 4 → 5 | 2.0ms → 2.3ms | 3.2ms → 7.5ms | `StartIncrementalCompact` |
| +11.1% | +0.13ms |  11.9% → 6.4% |  1.2ms → 1.3ms | 4 → 5 |         0.3ms |         0.4ms | `ConcurrentMark`          |

##### `StartIncrementalCompact`

|  Change |   Delta |             % |          Time | Count |          Mean |           Max | Child                        |
| ------: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | ---------------------------- |
|  +68.1% | +3.77ms | 69.1% → 80.3% | 5.5ms → 9.3ms |     3 | 1.8ms → 3.1ms | 2.2ms → 6.8ms | `PruneFreeLists`             |
| +201.6% | +0.63ms |   3.9% → 8.1% | 0.3ms → 0.9ms |     3 | 0.1ms → 0.3ms | 0.2ms → 0.7ms | `MarkEvacuationCandidates`   |
| +261.0% | +0.52ms |   2.5% → 6.2% | 0.2ms → 0.7ms | 4 → 5 |         0.1ms | 0.1ms → 0.5ms | `SelectEvacuationCandidates` |

##### `CreateIsolateGroupAndSetupHelper`

| Change |     Delta |             % |              Time | Count |              Mean |               Max | Child               |
| -----: | --------: | ------------: | ----------------: | ----: | ----------------: | ----------------: | ------------------- |
| -76.8% | -266.45ms | 52.2% → 28.2% |  347.0ms → 80.6ms |     1 |  347.0ms → 80.6ms |  347.0ms → 80.6ms | `InitializeIsolate` |
| -41.6% |  -77.33ms | 28.0% → 38.0% | 185.8ms → 108.5ms |     1 | 185.8ms → 108.5ms | 185.8ms → 108.5ms | `LoadKernel`        |
| -38.4% |  -19.86ms |  7.8% → 11.2% |   51.7ms → 31.9ms |     1 |   51.7ms → 31.9ms |   51.7ms → 31.9ms | `DFE::ReadScript`   |
| -22.5% |  -13.91ms |  9.3% → 16.8% |   61.8ms → 47.9ms |   194 |     0.3ms → 0.2ms |    7.4ms → 11.6ms | `CompileFunction`   |
| +49.6% |   +4.75ms |   1.4% → 5.0% |    9.6ms → 14.3ms |     9 |     1.1ms → 1.6ms |    4.0ms → 13.2ms | `FinalizeClass`     |

##### `InitializeIsolate`

|  Change |     Delta |             % |              Time | Count |             Mean |              Max | Child                 |
| ------: | --------: | ------------: | ----------------: | ----: | ---------------: | ---------------: | --------------------- |
|  -57.5% | -193.71ms | 87.5% → 78.8% | 337.0ms → 143.3ms |     2 | 168.5ms → 71.7ms | 302.1ms → 92.1ms | `ReadProgramSnapshot` |
| removed |   -3.00µs |  <0.1% → 0.0% |       3.0µs → 0ms | 2 → 1 |      1.5µs → 0ms |      2.0µs → 0ms | `Object::Init`        |

##### `ReadProgramSnapshot`

| Change |     Delta |             % |              Time | Count |             Mean |              Max | Child               |
| -----: | --------: | ------------: | ----------------: | ----: | ---------------: | ---------------: | ------------------- |
| -55.8% | -159.15ms | 84.6% → 87.9% | 285.1ms → 126.0ms |     2 | 142.5ms → 63.0ms | 259.4ms → 78.7ms | `ReadFill`          |
| -56.2% |  -15.32ms |   8.1% → 8.3% |   27.3ms → 11.9ms |     2 |   13.6ms → 6.0ms |   26.6ms → 9.9ms | `ReadAlloc`         |
| -77.1% |   -3.20ms |   1.2% → 0.7% |     4.1ms → 0.9ms |     2 |    2.1ms → 0.5ms |    2.9ms → 0.7ms | `PostLoad`          |
| +45.5% |  +10.00µs |         <0.1% |   22.0µs → 32.0µs |     2 |  11.0µs → 16.0µs |  16.0µs → 30.0µs | `UpdateGrowthLimit` |

##### `HandleMessage`

|  Change |     Delta |             % |              Time |         Count |            Mean |               Max | Child                         |
| ------: | --------: | ------------: | ----------------: | ------------: | --------------: | ----------------: | ----------------------------- |
|  +14.2% | +537.15ms | 14.8% → 17.0% |     3.78s → 4.31s | 4,319 → 4,296 |   0.9ms → 1.0ms | 141.0ms → 264.8ms | `CompileFunction`             |
|  -17.5% |  -80.28ms |   1.8% → 1.5% | 459.3ms → 379.1ms |       16 → 19 | 28.7ms → 20.0ms |   63.9ms → 46.4ms | `Scavenge`                    |
| +301.6% |  +58.28ms |   0.1% → 0.3% |   19.3ms → 77.6ms |         1 → 2 | 19.3ms → 38.8ms |   19.3ms → 72.6ms | `CollectOldGeneration`        |
| +206.8% |  +20.17ms |  <0.1% → 0.1% |    9.8ms → 29.9ms |             2 |  4.9ms → 15.0ms |    7.6ms → 15.5ms | `CompileFunctionOptimizedOSR` |
| removed |   -7.93ms |  <0.1% → 0.0% |       7.9ms → 0ms |         1 → 0 |     7.9ms → 0ms |       7.9ms → 0ms | `ParallelMark`                |

##### `Scavenge`

| Change |    Delta |           % |            Time |   Count |            Mean |             Max | Child                    |
| -----: | -------: | ----------: | --------------: | ------: | --------------: | --------------: | ------------------------ |
| +44.6% | +12.74ms | 2.4% → 3.8% | 28.5ms → 41.3ms | 41 → 40 |   0.7ms → 1.0ms |   7.0ms → 9.8ms | `IterateStoreBuffers`    |
|  +5.0% |  +1.40ms | 2.4% → 2.7% | 28.1ms → 29.5ms |      21 |   1.3ms → 1.4ms |  9.5ms → 10.8ms | `IterateIsolateRoots`    |
| -31.2% |  -0.15ms |       <0.1% |   0.5ms → 0.3ms |      21 | 22.1µs → 15.2µs |           0.1ms | `MournWeakTables`        |
| +28.9% |  +0.12ms |       <0.1% |   0.4ms → 0.5ms | 56 → 58 |   7.3µs → 9.1µs |  36.0µs → 0.1ms | `IterateRememberedCards` |
| +12.9% |  +9.00µs |       <0.1% |           0.1ms |      21 |   3.3µs → 3.8µs | 25.0µs → 24.0µs | `MournWeakHandles`       |

##### `LoadKernel`

| Change |   Delta |    % |          Time | Count |          Mean |           Max | Child                   |
| -----: | ------: | ---: | ------------: | ----: | ------------: | ------------: | ----------------------- |
| -37.9% | -0.29ms | 0.4% | 0.8ms → 0.5ms |     1 | 0.8ms → 0.5ms | 0.8ms → 0.5ms | `ProcessPendingClasses` |

##### `ConcurrentMark`

|  Change |   Delta |           % |          Time | Count |          Mean |           Max | Child                      |
| ------: | ------: | ----------: | ------------: | ----: | ------------: | ------------: | -------------------------- |
| +141.8% | +1.68ms | 0.6% → 2.0% | 1.2ms → 2.9ms | 4 → 5 | 0.3ms → 0.6ms | 0.4ms → 1.6ms | `ProcessIsolateGroupRoots` |

##### `HandleOOBMessage`

| Change |    Delta |             % |            Time | Count |           Mean |             Max | Child                  |
| -----: | -------: | ------------: | --------------: | ----: | -------------: | --------------: | ---------------------- |
| -57.7% | -31.66ms | 89.0% → 86.9% | 54.9ms → 23.3ms | 2 → 3 | 27.5ms → 7.8ms | 51.7ms → 14.4ms | `CollectOldGeneration` |

##### `FinishIncrementalCompact`

|  Change |    Delta |            % |           Time | Count |          Mean |            Max | Child                |
| ------: | -------: | -----------: | -------------: | ----: | ------------: | -------------: | -------------------- |
|  -83.2% | -12.30ms | 36.5% → 6.9% | 14.8ms → 2.5ms | 3 → 2 | 4.9ms → 1.2ms | 11.5ms → 1.5ms | `WeakTables`         |
| +189.0% |  +4.19ms | 5.5% → 17.8% |  2.2ms → 6.4ms | 3 → 2 | 0.7ms → 3.2ms |  1.0ms → 3.4ms | `ForwardNewSpace`    |
|  +20.4% |  +0.56ms |  6.7% → 9.1% |  2.7ms → 3.3ms | 3 → 2 | 0.9ms → 1.6ms |  1.6ms → 2.2ms | `ForwardStoreBuffer` |
|  +13.0% |  +0.21ms |  4.0% → 5.1% |  1.6ms → 1.8ms |     3 | 0.5ms → 0.6ms |  1.1ms → 1.3ms | `Evacuate`           |
|  +35.4% |  +0.19ms |  1.3% → 2.0% |  0.5ms → 0.7ms | 3 → 2 | 0.2ms → 0.4ms |  0.3ms → 0.6ms | `Roots`              |

##### `FinalizeClass`

| Change |    Delta |             % |              Time | Count |          Mean |             Max | Child                        |
| -----: | -------: | ------------: | ----------------: | ----: | ------------: | --------------: | ---------------------------- |
| +23.1% | +35.15ms | 60.1% → 75.1% | 152.5ms → 187.6ms |   644 | 0.2ms → 0.3ms | 11.6ms → 43.9ms | `FinishClassLoading`         |
| +22.6% |  +9.08ms | 15.9% → 19.7% |   40.3ms → 49.3ms |   103 | 0.4ms → 0.5ms | 11.7ms → 18.4ms | `FinalizeClass`              |
|  -5.9% |  -1.69ms | 11.2% → 10.7% |   28.5ms → 26.8ms |    71 |         0.4ms |  9.0ms → 13.1ms | `FinishTopLevelClassLoading` |

### Count

#### Regressions

Thread spans with the largest increase in occurrences recorded. Categories account for at least 1.0% of self time on the base or the current side.

|  Change | Delta |             % |     Count | Span                                 |
| ------: | ----: | ------------: | --------: | ------------------------------------ |
|  +80.0% |    +8 |   0.1% → 0.2% |   10 → 18 | `Sweep`                              |
|  +33.3% |    +4 |   0.1% → 0.2% |   12 → 16 | `ProcessDeferredMarking`             |
|   +0.3% |    +3 | 11.5% → 11.6% | 924 → 927 | `CompileFunctionOptimizedBackground` |
|  +25.0% |    +3 |   0.1% → 0.2% |   12 → 15 | `ConcurrentMark`                     |
|  +33.3% |    +3 |   0.1% → 0.2% |    9 → 12 | `SweepExecutable`                    |
| +150.0% |    +3 |  <0.1% → 0.1% |     2 → 5 | `SweepNew`                           |
|   +3.6% |    +2 |          0.7% |   56 → 58 | `Scavenge`                           |
|   +3.6% |    +2 |          0.7% |   56 → 58 | `IterateStoreBuffers`                |
|   +3.6% |    +2 |          0.7% |   56 → 58 | `IterateRememberedCards`             |
|  +25.0% |    +2 |          0.1% |    8 → 10 | `HandleOOBMessage`                   |
|  +33.3% |    +2 |          0.1% |     6 → 8 | `ParallelMark`                       |
|  +25.0% |    +2 |          0.1% |    8 → 10 | `ProcessIsolateGroupRoots`           |
|  +12.5% |    +1 |          0.1% |     8 → 9 | `UpdateGrowthLimit`                  |
|  +25.0% |    +1 |  <0.1% → 0.1% |     4 → 5 | `ConcurrentSweep`                    |
|  +25.0% |    +1 |  <0.1% → 0.1% |     4 → 5 | `SweepLarge`                         |
|  +25.0% |    +1 |  <0.1% → 0.1% |     4 → 5 | `CollectOldGeneration`               |
|  +25.0% |    +1 |  <0.1% → 0.1% |     4 → 5 | `ProcessWeakHandles`                 |
|  +25.0% |    +1 |  <0.1% → 0.1% |     4 → 5 | `ProcessWeakTables`                  |
|  +25.0% |    +1 |  <0.1% → 0.1% |     4 → 5 | `ProcessRememberedSet`               |
|  +25.0% |    +1 |  <0.1% → 0.1% |     4 → 5 | `FinishIncrementalCompact`           |

##### Compilation

| Change | Delta |             % |     Count | Span                                 |
| -----: | ----: | ------------: | --------: | ------------------------------------ |
|  +0.3% |    +3 | 11.5% → 11.6% | 924 → 927 | `CompileFunctionOptimizedBackground` |

##### Garbage collection

|  Change | Delta |            % |   Count | Span                         |
| ------: | ----: | -----------: | ------: | ---------------------------- |
|  +80.0% |    +8 |  0.1% → 0.2% | 10 → 18 | `Sweep`                      |
|  +33.3% |    +4 |  0.1% → 0.2% | 12 → 16 | `ProcessDeferredMarking`     |
|  +25.0% |    +3 |  0.1% → 0.2% | 12 → 15 | `ConcurrentMark`             |
|  +33.3% |    +3 |  0.1% → 0.2% |  9 → 12 | `SweepExecutable`            |
| +150.0% |    +3 | <0.1% → 0.1% |   2 → 5 | `SweepNew`                   |
|   +3.6% |    +2 |         0.7% | 56 → 58 | `Scavenge`                   |
|   +3.6% |    +2 |         0.7% | 56 → 58 | `IterateStoreBuffers`        |
|   +3.6% |    +2 |         0.7% | 56 → 58 | `IterateRememberedCards`     |
|  +33.3% |    +2 |         0.1% |   6 → 8 | `ParallelMark`               |
|  +25.0% |    +2 |         0.1% |  8 → 10 | `ProcessIsolateGroupRoots`   |
|  +12.5% |    +1 |         0.1% |   8 → 9 | `UpdateGrowthLimit`          |
|  +25.0% |    +1 | <0.1% → 0.1% |   4 → 5 | `ConcurrentSweep`            |
|  +25.0% |    +1 | <0.1% → 0.1% |   4 → 5 | `SweepLarge`                 |
|  +25.0% |    +1 | <0.1% → 0.1% |   4 → 5 | `ProcessWeakHandles`         |
|  +25.0% |    +1 | <0.1% → 0.1% |   4 → 5 | `ProcessWeakTables`          |
|  +25.0% |    +1 | <0.1% → 0.1% |   4 → 5 | `ProcessRememberedSet`       |
|  +25.0% |    +1 | <0.1% → 0.1% |   4 → 5 | `FinishIncrementalCompact`   |
|  +25.0% |    +1 | <0.1% → 0.1% |   4 → 5 | `StartIncrementalCompact`    |
|  +25.0% |    +1 | <0.1% → 0.1% |   4 → 5 | `SelectEvacuationCandidates` |

##### Other

| Change | Delta |    % |  Count | Span               |
| -----: | ----: | ---: | -----: | ------------------ |
| +25.0% |    +2 | 0.1% | 8 → 10 | `HandleOOBMessage` |

#### Improvements

Thread spans with the largest decrease in occurrences recorded. Categories account for at least 1.0% of self time on the base or the current side.

| Change | Delta |             % |         Count | Span                            |
| -----: | ----: | ------------: | ------------: | ------------------------------- |
|  -0.5% |   -23 | 57.3% → 57.1% | 4,584 → 4,561 | `CompileFunction`               |
| -29.5% |   -18 |   0.8% → 0.5% |       61 → 43 | `Deoptimize`                    |
| -27.3% |    -6 |   0.3% → 0.2% |       22 → 16 | `IncrementalMarkWithSizeBudget` |
| -37.5% |    -3 |          0.1% |         8 → 5 | `Evacuate`                      |
| -37.5% |    -3 |          0.1% |         8 → 5 | `ForwardStoreBuffer`            |
| -37.5% |    -3 |          0.1% |         8 → 5 | `ForwardRememberedCards`        |
| -37.5% |    -3 |          0.1% |         8 → 5 | `ForwardNewSpace`               |
| -37.5% |    -3 |          0.1% |         8 → 5 | `Views`                         |
| -37.5% |    -3 |          0.1% |         8 → 5 | `SuspendStates`                 |
|  -3.2% |    -1 |          0.4% |       31 → 30 | `HandleMessage`                 |

##### Script

| Change | Delta |    % |   Count | Span            |
| -----: | ----: | ---: | ------: | --------------- |
|  -3.2% |    -1 | 0.4% | 31 → 30 | `HandleMessage` |

##### Compilation

| Change | Delta |             % |         Count | Span              |
| -----: | ----: | ------------: | ------------: | ----------------- |
|  -0.5% |   -23 | 57.3% → 57.1% | 4,584 → 4,561 | `CompileFunction` |
| -29.5% |   -18 |   0.8% → 0.5% |       61 → 43 | `Deoptimize`      |

##### Garbage collection

| Change | Delta |    % | Count | Span                     |
| -----: | ----: | ---: | ----: | ------------------------ |
| -37.5% |    -3 | 0.1% | 8 → 5 | `Evacuate`               |
| -37.5% |    -3 | 0.1% | 8 → 5 | `ForwardStoreBuffer`     |
| -37.5% |    -3 | 0.1% | 8 → 5 | `ForwardRememberedCards` |
| -37.5% |    -3 | 0.1% | 8 → 5 | `ForwardNewSpace`        |
| -37.5% |    -3 | 0.1% | 8 → 5 | `Views`                  |
| -37.5% |    -3 | 0.1% | 8 → 5 | `SuspendStates`          |

## Most frequent instants

### Count

No instant differed in occurrences recorded.

## Gauges

Gauges with the largest relative change in their last reading. Means are weighted by how long each level lasted.

| Gauge                                   | Change |      Delta | Readings |                                       Min |                Mean |                                   Max |               First |                Last | Trend                                         |
| --------------------------------------- | -----: | ---------: | -------: | ----------------------------------------: | ------------------: | ------------------------------------: | ------------------: | ------------------: | --------------------------------------------- |
| `main / Heap capacity after collection` | +41.4% | +21.71 MiB |  29 → 31 | 17.2 MiB at 874.0ms → 17.2 MiB at 468.9ms |   37.2 MiB → 37 MiB | 58.7 MiB at 7.71s → 82.9 MiB at 7.99s |            17.2 MiB | 52.5 MiB → 74.2 MiB | `··▁▁▂▂▂▃▃▃▃▄▄▄▄▄▄▄▅▅ → ·▁▁▁▂▂▂▃▃▃▄▄▄▄▄▄▅▄▅█` |
| `main / Heap used after collection`     |  +4.2% | +1.627 MiB |  29 → 31 | 15.5 MiB at 874.0ms → 15.4 MiB at 468.9ms | 31.8 MiB → 31.9 MiB | 49.3 MiB at 7.67s → 70.3 MiB at 7.99s | 15.5 MiB → 15.4 MiB | 38.3 MiB → 39.9 MiB | `··▁▁▂▂▂▃▃▄▄▄▄▄▄▄▅▅▅▄ → ·▁▁▁▂▂▂▃▄▄▄▄▄▄▄▅▅▅▅█` |
| `main / Heap used before collection`    |  +2.7% | +1.858 MiB |  29 → 31 |   16.1 MiB at 864.9ms → 16 MiB at 431.6ms |     49 MiB → 48 MiB | 77.5 MiB at 7.66s → 77.3 MiB at 7.50s |   16.1 MiB → 16 MiB | 68.7 MiB → 70.6 MiB | `··▁▁▃▃▆▆▆▆▇▄▆▇▇▇▇██▇ → ·▁▁▁▃▃▃▆▆▆▇▆▇▇▇▇███▇` |
| `RSS`                                   |  +1.9% | +2.515 MiB |  58 → 62 | 60.4 MiB at 864.3ms → 60.5 MiB at 431.4ms |   112 MiB → 107 MiB |   144 MiB at 7.38s → 143 MiB at 7.54s | 60.4 MiB → 60.5 MiB |   132 MiB → 134 MiB | `··▁▁▃▃▅▆▆▇▆▆▆██▆▇█▇▇ → ·▁▁▁▄▄▄▅▅▅▆▆▆▇▆▇▇▇█▇` |
