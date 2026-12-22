# Trace diff

Recorded 46,569 → 45,578 events (-991, -2.1%) over 13.29s → 7.31s (-5.982s, -45.0%).

| Category                 | Change |     Delta |             % |              Time |           Count |
| ------------------------ | -----: | --------: | ------------: | ----------------: | --------------: |
| Garbage collection       | -67.3% |   -6.020s | 67.3% → 40.0% |     8.94s → 2.92s |   1,741 → 2,051 |
| Garbage collection pause | -69.4% |   -2.921s | 31.7% → 17.6% |     4.21s → 1.29s |  12,076 → 9,418 |
| Script                   | -54.7% | -234.30ms |   3.2% → 2.7% | 428.1ms → 193.8ms | 12,664 → 12,932 |
| I/O                      | -42.3% |  -95.04ms |   1.7% → 1.8% | 224.7ms → 129.6ms | 18,562 → 19,552 |
| Compilation              |  -7.2% |   -1.01ms |   0.1% → 0.2% |   14.0ms → 13.0ms |   1,442 → 1,541 |
| Other                    |  -2.9% |   -0.10ms |         <0.1% |     3.5ms → 3.4ms |              84 |

Threads run concurrently, so percentages can sum to more than 100%.

## Threads

Threads with the largest change in time in spans.

| Change |   Delta |             % |          Time |           Count | Thread                 |
| -----: | ------: | ------------: | ------------: | --------------: | ---------------------- |
| -67.3% | -6.019s | 67.2% → 39.9% | 8.94s → 2.92s |   1,349 → 1,661 | `PlatformWorkerThread` |
| -66.6% | -3.252s | 36.7% → 22.3% | 4.88s → 1.63s | 45,093 → 43,790 | `JavaScriptMainThread` |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

#### Regressions

Thread spans with the largest increase in time, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

|   Change |    Delta |            % |              Time |       Count |            Mean |             Max | Span                                           |
| -------: | -------: | -----------: | ----------------: | ----------: | --------------: | --------------: | ---------------------------------------------- |
|   +12.5% | +87.63ms | 5.3% → 10.8% | 700.5ms → 788.1ms | 799 → 1,106 |   0.9ms → 0.7ms |   9.8ms → 6.6ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
|  +133.9% |  +6.51ms | <0.1% → 0.2% |    4.9ms → 11.4ms |           2 |   2.4ms → 5.7ms |  4.8ms → 10.7ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL_JOIN`     |
|  +174.9% |  +5.88ms | <0.1% → 0.1% |     3.4ms → 9.2ms |         360 |  9.3µs → 25.7µs |   1.5ms → 6.7ms | `V8.GC_HEAP_PROLOGUE_SAFEPOINT`                |
|  +893.7% |  +5.41ms | <0.1% → 0.1% |     0.6ms → 6.0ms |           2 |   0.3ms → 3.0ms |   0.6ms → 4.5ms | `V8.GC_HEAP_EMBEDDER_TRACING_EPILOGUE`         |
|  +667.7% |  +2.46ms |        <0.1% |     0.4ms → 2.8ms |           6 |   0.1ms → 0.5ms |   0.1ms → 2.4ms | `V8.GC_MC_MARK_ROOTS`                          |
|    +2.3% |  +0.95ms |  0.3% → 0.6% |   41.3ms → 42.3ms |      7 → 11 |   5.9ms → 3.8ms |  9.4ms → 10.1ms | `V8.GC_MC_BACKGROUND_SWEEPING`                 |
| +1943.8% |  +0.62ms |        <0.1% |    32.0µs → 0.7ms |           2 |  16.0µs → 0.3ms |  17.0µs → 0.6ms | `V8.GC_MC_PROLOGUE`                            |
|  +190.2% |  +0.62ms |        <0.1% |     0.3ms → 0.9ms |     53 → 55 |  6.2µs → 17.2µs |  25.0µs → 0.6ms | `V8.GC_MINOR_MS_FINISH_SWEEP_ARRAY_BUFFERS`    |
|   +79.5% |  +0.34ms |        <0.1% |     0.4ms → 0.8ms |           2 |   0.2ms → 0.4ms |   0.3ms → 0.6ms | `V8.GC_MC_MARK`                                |
|      new |  +0.07ms | 0.0% → <0.1% |       0ms → 0.1ms |       0 → 4 |    0ms → 17.3µs |    0ms → 31.0µs | `V8.GC_MC_BACKGROUND_EVACUATE_COPY`            |
|   +88.1% |  +0.06ms |        <0.1% |             0.1ms |           6 | 11.2µs → 21.0µs |  32.0µs → 0.1ms | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING` |
|    +1.9% | +35.00µs |        <0.1% |     1.8ms → 1.9ms |     26 → 25 |           0.1ms |   0.2ms → 0.6ms | `V8.GCDeoptMarkedAllocationSites`              |
|   +44.8% | +13.00µs |        <0.1% |   29.0µs → 42.0µs |           2 | 14.5µs → 21.0µs | 15.0µs → 28.0µs | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`          |
|   +84.6% | +11.00µs |        <0.1% |   13.0µs → 24.0µs |           2 |  6.5µs → 12.0µs | 11.0µs → 22.0µs | `V8.GC_MC_MARK_RETAIN_MAPS`                    |
|   +14.3% | +10.00µs |        <0.1% |             0.1ms |          18 |   3.9µs → 4.4µs |  9.0µs → 10.0µs | `fs.sync.lstat`                                |
|    +6.9% |  +9.00µs |        <0.1% |             0.1ms |           2 |           0.1ms |           0.1ms | `MajorGC`                                      |
|   +53.3% |  +8.00µs |        <0.1% |   15.0µs → 23.0µs |           6 |   2.5µs → 3.8µs |   6.0µs → 9.0µs | `V8.GC_MC_MARK_EMBEDDER_TRACING`               |
|  +100.0% |  +6.00µs |        <0.1% |    6.0µs → 12.0µs |           2 |   3.0µs → 6.0µs |  4.0µs → 10.0µs | `V8.GC_MC_CLEAR_WEAK_COLLECTIONS`              |
|   +26.1% |  +6.00µs |        <0.1% |   23.0µs → 29.0µs |           4 |   5.8µs → 7.3µs |   7.0µs → 8.0µs | `V8.GC_MC_MARK_EMBEDDER_PROLOGUE`              |
|   +57.1% |  +4.00µs |        <0.1% |    7.0µs → 11.0µs |           2 |   3.5µs → 5.5µs |   5.0µs → 7.0µs | `V8.GC_MC_FINISH_SWEEP_ARRAY_BUFFERS`          |

##### Garbage collection

| Change |    Delta |            % |              Time |       Count |          Mean |            Max | Span                                           |
| -----: | -------: | -----------: | ----------------: | ----------: | ------------: | -------------: | ---------------------------------------------- |
| +12.5% | +87.63ms | 5.3% → 10.8% | 700.5ms → 788.1ms | 799 → 1,106 | 0.9ms → 0.7ms |  9.8ms → 6.6ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
|  +2.3% |  +0.95ms |  0.3% → 0.6% |   41.3ms → 42.3ms |      7 → 11 | 5.9ms → 3.8ms | 9.4ms → 10.1ms | `V8.GC_MC_BACKGROUND_SWEEPING`                 |
|    new |  +0.07ms | 0.0% → <0.1% |       0ms → 0.1ms |       0 → 4 |  0ms → 17.3µs |   0ms → 31.0µs | `V8.GC_MC_BACKGROUND_EVACUATE_COPY`            |
|  +1.9% | +35.00µs |        <0.1% |     1.8ms → 1.9ms |     26 → 25 |         0.1ms |  0.2ms → 0.6ms | `V8.GCDeoptMarkedAllocationSites`              |
| +23.1% |  +3.00µs |        <0.1% |   13.0µs → 16.0µs |           2 | 6.5µs → 8.0µs |  8.0µs → 9.0µs | `V8.GCHandleGCRequest`                         |
|  +0.8% |  +3.00µs |        <0.1% |             0.4ms |         358 |         1.0µs |         12.0µs | `Parallel scavenge started`                    |

##### Garbage collection pause

|   Change |    Delta |            % |            Time |   Count |            Mean |             Max | Span                                           |
| -------: | -------: | -----------: | --------------: | ------: | --------------: | --------------: | ---------------------------------------------- |
|  +133.9% |  +6.51ms | <0.1% → 0.2% |  4.9ms → 11.4ms |       2 |   2.4ms → 5.7ms |  4.8ms → 10.7ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL_JOIN`     |
|  +174.9% |  +5.88ms | <0.1% → 0.1% |   3.4ms → 9.2ms |     360 |  9.3µs → 25.7µs |   1.5ms → 6.7ms | `V8.GC_HEAP_PROLOGUE_SAFEPOINT`                |
|  +893.7% |  +5.41ms | <0.1% → 0.1% |   0.6ms → 6.0ms |       2 |   0.3ms → 3.0ms |   0.6ms → 4.5ms | `V8.GC_HEAP_EMBEDDER_TRACING_EPILOGUE`         |
|  +667.7% |  +2.46ms |        <0.1% |   0.4ms → 2.8ms |       6 |   0.1ms → 0.5ms |   0.1ms → 2.4ms | `V8.GC_MC_MARK_ROOTS`                          |
| +1943.8% |  +0.62ms |        <0.1% |  32.0µs → 0.7ms |       2 |  16.0µs → 0.3ms |  17.0µs → 0.6ms | `V8.GC_MC_PROLOGUE`                            |
|  +190.2% |  +0.62ms |        <0.1% |   0.3ms → 0.9ms | 53 → 55 |  6.2µs → 17.2µs |  25.0µs → 0.6ms | `V8.GC_MINOR_MS_FINISH_SWEEP_ARRAY_BUFFERS`    |
|   +79.5% |  +0.34ms |        <0.1% |   0.4ms → 0.8ms |       2 |   0.2ms → 0.4ms |   0.3ms → 0.6ms | `V8.GC_MC_MARK`                                |
|   +88.1% |  +0.06ms |        <0.1% |           0.1ms |       6 | 11.2µs → 21.0µs |  32.0µs → 0.1ms | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING` |
|   +44.8% | +13.00µs |        <0.1% | 29.0µs → 42.0µs |       2 | 14.5µs → 21.0µs | 15.0µs → 28.0µs | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`          |
|   +84.6% | +11.00µs |        <0.1% | 13.0µs → 24.0µs |       2 |  6.5µs → 12.0µs | 11.0µs → 22.0µs | `V8.GC_MC_MARK_RETAIN_MAPS`                    |
|    +6.9% |  +9.00µs |        <0.1% |           0.1ms |       2 |           0.1ms |           0.1ms | `MajorGC`                                      |
|   +53.3% |  +8.00µs |        <0.1% | 15.0µs → 23.0µs |       6 |   2.5µs → 3.8µs |   6.0µs → 9.0µs | `V8.GC_MC_MARK_EMBEDDER_TRACING`               |
|  +100.0% |  +6.00µs |        <0.1% |  6.0µs → 12.0µs |       2 |   3.0µs → 6.0µs |  4.0µs → 10.0µs | `V8.GC_MC_CLEAR_WEAK_COLLECTIONS`              |
|   +26.1% |  +6.00µs |        <0.1% | 23.0µs → 29.0µs |       4 |   5.8µs → 7.3µs |   7.0µs → 8.0µs | `V8.GC_MC_MARK_EMBEDDER_PROLOGUE`              |
|   +57.1% |  +4.00µs |        <0.1% |  7.0µs → 11.0µs |       2 |   3.5µs → 5.5µs |   5.0µs → 7.0µs | `V8.GC_MC_FINISH_SWEEP_ARRAY_BUFFERS`          |
|  +200.0% |  +2.00µs |        <0.1% |   1.0µs → 3.0µs |       2 |   0.5µs → 1.5µs |   1.0µs → 2.0µs | `V8.GC_MC_MARK_CLIENT_HEAPS`                   |
|   +28.6% |  +2.00µs |        <0.1% |   7.0µs → 9.0µs |       2 |   3.5µs → 4.5µs |   4.0µs → 5.0µs | `V8.GC_MC_SWEEP_START_JOBS`                    |
|   +40.0% |  +2.00µs |        <0.1% |   5.0µs → 7.0µs |       2 |   2.5µs → 3.5µs |   3.0µs → 5.0µs | `V8.GC_MC_MARK_FINISH_INCREMENTAL`             |
|  +100.0% |  +1.00µs |        <0.1% |   1.0µs → 2.0µs |       2 |   0.5µs → 1.0µs |           1.0µs | `V8.GC_MINOR_MS_SWEEP`                         |
|   +10.0% |  +1.00µs |        <0.1% | 10.0µs → 11.0µs |       2 |   5.0µs → 5.5µs |   6.0µs → 7.0µs | `V8.GC_MC_MARK_FULL_CLOSURE`                   |

##### I/O

| Change |    Delta |     % |  Time | Count |          Mean |            Max | Span            |
| -----: | -------: | ----: | ----: | ----: | ------------: | -------------: | --------------- |
| +14.3% | +10.00µs | <0.1% | 0.1ms |    18 | 3.9µs → 4.4µs | 9.0µs → 10.0µs | `fs.sync.lstat` |

#### Improvements

Thread spans with the largest decrease in time, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

| Change |     Delta |             % |              Time |         Count |            Mean |              Max | Span                                                   |
| -----: | --------: | ------------: | ----------------: | ------------: | --------------: | ---------------: | ------------------------------------------------------ |
| -76.9% |   -3.154s | 30.9% → 13.0% |   4.10s → 947.3ms |     236 → 209 |  17.4ms → 4.5ms | 166.8ms → 24.1ms | `V8.GC_BACKGROUND_UNPARK`                              |
| -79.4% |   -2.882s | 27.3% → 10.2% |   3.63s → 748.9ms |     165 → 126 |  22.0ms → 5.9ms | 166.8ms → 28.7ms | `V8.GC_BACKGROUND_SAFEPOINT`                           |
| -82.6% | -943.66ms |   8.6% → 2.7% |   1.14s → 198.9ms |           358 |   3.2ms → 0.6ms |  46.3ms → 13.9ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`              |
| -55.5% | -724.84ms |   9.8% → 7.9% |   1.31s → 580.8ms |     373 → 389 |   3.5ms → 1.5ms |  73.1ms → 18.6ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`                    |
| -91.6% | -634.64ms |   5.2% → 0.8% |  692.8ms → 58.2ms |           363 |   1.9ms → 0.2ms |   46.1ms → 9.4ms | `V8.GC_TIME_TO_SAFEPOINT`                              |
| -51.6% | -270.66ms |   3.9% → 3.5% | 524.1ms → 253.4ms |           358 |   1.5ms → 0.7ms |   32.4ms → 5.2ms | `V8.GC_SCAVENGER_SCAVENGE`                             |
| -57.2% | -133.98ms |   1.8% → 1.4% | 234.1ms → 100.1ms | 2,122 → 2,524 |  0.1ms → 39.7µs |   18.7ms → 5.8ms | `V8.HandleInterrupts`                                  |
| -16.2% |  -74.73ms |   3.5% → 5.3% | 462.1ms → 387.4ms |       26 → 15 | 17.8ms → 25.8ms |  56.5ms → 82.0ms | `V8.GC_MC_BACKGROUND_MARKING`                          |
| -56.4% |  -72.24ms |   1.0% → 0.8% |  128.0ms → 55.8ms |           358 |   0.4ms → 0.2ms |  63.3ms → 16.3ms | `MinorGC`                                              |
| -78.3% |  -62.94ms |   0.6% → 0.2% |   80.4ms → 17.4ms | 2,110 → 2,506 |  38.1µs → 7.0µs |   13.2ms → 3.3ms | `V8.StackGuard`                                        |
| -68.4% |  -57.39ms |   0.6% → 0.4% |   83.9ms → 26.5ms |           358 |   0.2ms → 0.1ms |  27.3ms → 18.0ms | `V8.GCScavenger`                                       |
| -71.4% |  -51.14ms |   0.5% → 0.3% |   71.6ms → 20.5ms | 1,415 → 1,487 |  0.1ms → 13.8µs |    5.1ms → 6.7ms | `fs.sync.read`                                         |
| -82.6% |  -47.77ms |   0.4% → 0.1% |   57.8ms → 10.0ms |           358 |  0.2ms → 28.0µs |   21.7ms → 0.1ms | `V8.GC_SCAVENGER`                                      |
| -86.1% |  -42.04ms |   0.4% → 0.1% |    48.8ms → 6.8ms |           358 |  0.1ms → 19.0µs |   33.0ms → 0.2ms | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`                  |
| -43.7% |  -38.93ms |          0.7% |   89.1ms → 50.2ms | 1,415 → 1,488 |  0.1ms → 33.7µs |   11.9ms → 0.2ms | `fs.sync.open`                                         |
| -99.2% |  -31.70ms |  0.2% → <0.1% |    32.0ms → 0.3ms |     922 → 301 |  34.7µs → 0.9µs |   31.2ms → 5.0µs | `Major concurrent marking rescheduled`                 |
| -61.1% |  -19.42ms |          0.2% |   31.8ms → 12.4ms |     525 → 535 |  0.1ms → 23.1µs |   24.2ms → 2.9ms | `V8.BytecodeBudgetInterruptWithStackCheck`             |
| -95.8% |  -19.39ms |  0.2% → <0.1% |    20.2ms → 0.8ms |           358 |   0.1ms → 2.4µs |  18.5ms → 12.0µs | `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_PROCESS` |
| -22.0% |  -17.96ms |   0.6% → 0.9% |   81.8ms → 63.8ms | 7,859 → 7,319 |  10.4µs → 8.7µs |    5.6ms → 3.7ms | `V8.BytecodeBudgetInterrupt`                           |
| -88.0% |  -17.16ms |  0.1% → <0.1% |    19.5ms → 2.3ms |           360 |   0.1ms → 6.5µs |   16.1ms → 0.1ms | `V8.GC_HEAP_EPILOGUE_SAFEPOINT`                        |

##### Garbage collection

|  Change |    Delta |             % |              Time |     Count |            Mean |              Max | Span                                            |
| ------: | -------: | ------------: | ----------------: | --------: | --------------: | ---------------: | ----------------------------------------------- |
|  -76.9% |  -3.154s | 30.9% → 13.0% |   4.10s → 947.3ms | 236 → 209 |  17.4ms → 4.5ms | 166.8ms → 24.1ms | `V8.GC_BACKGROUND_UNPARK`                       |
|  -79.4% |  -2.882s | 27.3% → 10.2% |   3.63s → 748.9ms | 165 → 126 |  22.0ms → 5.9ms | 166.8ms → 28.7ms | `V8.GC_BACKGROUND_SAFEPOINT`                    |
|  -16.2% | -74.73ms |   3.5% → 5.3% | 462.1ms → 387.4ms |   26 → 15 | 17.8ms → 25.8ms |  56.5ms → 82.0ms | `V8.GC_MC_BACKGROUND_MARKING`                   |
|  -99.2% | -31.70ms |  0.2% → <0.1% |    32.0ms → 0.3ms | 922 → 301 |  34.7µs → 0.9µs |   31.2ms → 5.0µs | `Major concurrent marking rescheduled`          |
|  -44.7% |  -3.60ms |          0.1% |     8.0ms → 4.4ms |   56 → 31 |           0.1ms |    0.5ms → 0.8ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail`   |
|  -95.9% |  -0.71ms |         <0.1% |    0.7ms → 30.0µs |         2 |  0.4ms → 15.0µs |   0.7ms → 24.0µs | `V8.GC_BACKGROUND_FULL_ARRAY_BUFFER_SWEEP`      |
|  -47.9% |  -0.67ms |         <0.1% |     1.4ms → 0.7ms |         2 |   0.7ms → 0.4ms |    1.3ms → 0.4ms | `MarkCompactCollector::EvacuatePagesInParallel` |
|  -59.5% |  -0.20ms |         <0.1% |     0.3ms → 0.1ms |   86 → 66 |   3.9µs → 2.1µs |  32.0µs → 13.0µs | `RememberedSetUpdatingItem::Process`            |
| removed |  -0.15ms |  <0.1% → 0.0% |       0.2ms → 0ms |    12 → 0 |    12.5µs → 0ms |     28.0µs → 0ms | `ConcurrentMarking::RunMajor Preempted`         |
|  -22.1% |  -0.14ms |         <0.1% |     0.6ms → 0.5ms |   51 → 53 |  12.7µs → 9.5µs |   0.1ms → 26.0µs | `V8.GC_BACKGROUND_YOUNG_ARRAY_BUFFER_SWEEP`     |
|  -46.4% |  -0.08ms |         <0.1% |     0.2ms → 0.1ms |   56 → 31 |   3.2µs → 3.1µs |   23.0µs → 9.0µs | `FullEvacuator::RawEvacuatePage`                |
|  -20.2% |  -0.08ms |         <0.1% |     0.4ms → 0.3ms |   51 → 53 |   8.0µs → 6.1µs |  24.0µs → 33.0µs | `V8.GC_MINOR_MS_BACKGROUND_SWEEPING`            |
|  -46.5% |  -0.07ms |         <0.1% |             0.1ms |   56 → 31 |           2.5µs |    7.0µs → 5.0µs | `Evacuator::EvacuatePage`                       |
|  -69.4% | -34.00µs |         <0.1% |   49.0µs → 15.0µs |     4 → 1 | 12.3µs → 15.0µs |  26.0µs → 15.0µs | `Major concurrent marking paused`               |
|  -88.5% | -23.00µs |         <0.1% |    26.0µs → 3.0µs |     4 → 1 |   6.5µs → 3.0µs |   24.0µs → 3.0µs | `Major concurrent marking resumed`              |
|  -66.7% |  -4.00µs |         <0.1% |     6.0µs → 2.0µs |         2 |   3.0µs → 1.0µs |    4.0µs → 1.0µs | `PointersUpdatingJob started`                   |
| removed |  -3.00µs |  <0.1% → 0.0% |       3.0µs → 0ms |         2 |     1.5µs → 0ms |      2.0µs → 0ms | `EphemeronTableUpdatingItem::Process`           |
|  -16.7% |  -1.00µs |         <0.1% |     6.0µs → 5.0µs |     6 → 3 |   1.0µs → 1.7µs |    3.0µs → 2.0µs | `Major concurrent marking started`              |
|  -25.0% |  -1.00µs |         <0.1% |     4.0µs → 3.0µs |         2 |   2.0µs → 1.5µs |            3.0µs | `PageEvacuationJob started`                     |
|  -50.0% |  -1.00µs |         <0.1% |     2.0µs → 1.0µs |         2 |   1.0µs → 0.5µs |    2.0µs → 1.0µs | `ClearStringTableJob started`                   |

##### Garbage collection pause

| Change |     Delta |            % |              Time |     Count |            Mean |             Max | Span                                                    |
| -----: | --------: | -----------: | ----------------: | --------: | --------------: | --------------: | ------------------------------------------------------- |
| -82.6% | -943.66ms |  8.6% → 2.7% |   1.14s → 198.9ms |       358 |   3.2ms → 0.6ms | 46.3ms → 13.9ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`               |
| -55.5% | -724.84ms |  9.8% → 7.9% |   1.31s → 580.8ms | 373 → 389 |   3.5ms → 1.5ms | 73.1ms → 18.6ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`                     |
| -91.6% | -634.64ms |  5.2% → 0.8% |  692.8ms → 58.2ms |       363 |   1.9ms → 0.2ms |  46.1ms → 9.4ms | `V8.GC_TIME_TO_SAFEPOINT`                               |
| -51.6% | -270.66ms |  3.9% → 3.5% | 524.1ms → 253.4ms |       358 |   1.5ms → 0.7ms |  32.4ms → 5.2ms | `V8.GC_SCAVENGER_SCAVENGE`                              |
| -56.4% |  -72.24ms |  1.0% → 0.8% |  128.0ms → 55.8ms |       358 |   0.4ms → 0.2ms | 63.3ms → 16.3ms | `MinorGC`                                               |
| -68.4% |  -57.39ms |  0.6% → 0.4% |   83.9ms → 26.5ms |       358 |   0.2ms → 0.1ms | 27.3ms → 18.0ms | `V8.GCScavenger`                                        |
| -82.6% |  -47.77ms |  0.4% → 0.1% |   57.8ms → 10.0ms |       358 |  0.2ms → 28.0µs |  21.7ms → 0.1ms | `V8.GC_SCAVENGER`                                       |
| -86.1% |  -42.04ms |  0.4% → 0.1% |    48.8ms → 6.8ms |       358 |  0.1ms → 19.0µs |  33.0ms → 0.2ms | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`                   |
| -95.8% |  -19.39ms | 0.2% → <0.1% |    20.2ms → 0.8ms |       358 |   0.1ms → 2.4µs | 18.5ms → 12.0µs | `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_PROCESS`  |
| -88.0% |  -17.16ms | 0.1% → <0.1% |    19.5ms → 2.3ms |       360 |   0.1ms → 6.5µs |  16.1ms → 0.1ms | `V8.GC_HEAP_EPILOGUE_SAFEPOINT`                         |
| -63.7% |  -15.36ms |  0.2% → 0.1% |    24.1ms → 8.8ms | 920 → 299 | 26.2µs → 29.3µs |   1.9ms → 2.9ms | `V8.GC_MC_INCREMENTAL`                                  |
| -94.5% |  -13.06ms | 0.1% → <0.1% |    13.8ms → 0.8ms |         2 |   6.9ms → 0.4ms |  13.7ms → 0.5ms | `V8.GC_MC_CLEAR_JOIN_JOB`                               |
| -95.4% |  -12.12ms | 0.1% → <0.1% |    12.7ms → 0.6ms |         2 |   6.4ms → 0.3ms |  11.9ms → 0.3ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_TO_NEW_ROOTS`        |
| -95.3% |   -9.79ms | 0.1% → <0.1% |    10.3ms → 0.5ms |         4 |   2.6ms → 0.1ms |   9.2ms → 0.3ms | `V8.GC_MC_COMPLETE_SWEEPING`                            |
| -90.9% |   -7.65ms | 0.1% → <0.1% |     8.4ms → 0.8ms |       360 |  23.4µs → 2.1µs |  7.5ms → 29.0µs | `V8.GC_HEAP_EPILOGUE`                                   |
| -28.5% |   -4.09ms |         0.1% |   14.3ms → 10.2ms |       358 | 40.0µs → 28.6µs |   1.6ms → 1.9ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`                     |
| -11.6% |   -3.60ms |  0.2% → 0.4% |   31.1ms → 27.5ms |       358 |           0.1ms |   2.1ms → 0.6ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`                        |
| -73.4% |   -2.57ms |        <0.1% |     3.5ms → 0.9ms |       358 |   9.8µs → 2.6µs |  2.4ms → 29.0µs | `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_IDENTIFY` |
| -59.3% |   -1.49ms |        <0.1% |     2.5ms → 1.0ms |       358 |   7.0µs → 2.9µs |   1.0ms → 0.4ms | `V8.GC_SCAVENGER_SCAVENGE_UPDATE_REFS`                  |
| -53.6% |   -1.11ms |        <0.1% |     2.1ms → 1.0ms | 920 → 299 |   2.2µs → 3.2µs | 25.0µs → 34.0µs | `V8.GCIncrementalMarking`                               |

##### Script

| Change |     Delta |           % |              Time |         Count |           Mean |            Max | Span                                       |
| -----: | --------: | ----------: | ----------------: | ------------: | -------------: | -------------: | ------------------------------------------ |
| -57.2% | -133.98ms | 1.8% → 1.4% | 234.1ms → 100.1ms | 2,122 → 2,524 | 0.1ms → 39.7µs | 18.7ms → 5.8ms | `V8.HandleInterrupts`                      |
| -78.3% |  -62.94ms | 0.6% → 0.2% |   80.4ms → 17.4ms | 2,110 → 2,506 | 38.1µs → 7.0µs | 13.2ms → 3.3ms | `V8.StackGuard`                            |
| -61.1% |  -19.42ms |        0.2% |   31.8ms → 12.4ms |     525 → 535 | 0.1ms → 23.1µs | 24.2ms → 2.9ms | `V8.BytecodeBudgetInterruptWithStackCheck` |
| -22.0% |  -17.96ms | 0.6% → 0.9% |   81.8ms → 63.8ms | 7,859 → 7,319 | 10.4µs → 8.7µs |  5.6ms → 3.7ms | `V8.BytecodeBudgetInterrupt`               |

##### I/O

| Change |    Delta |           % |            Time |           Count |            Mean |             Max | Span               |
| -----: | -------: | ----------: | --------------: | --------------: | --------------: | --------------: | ------------------ |
| -71.4% | -51.14ms | 0.5% → 0.3% | 71.6ms → 20.5ms |   1,415 → 1,487 |  0.1ms → 13.8µs |   5.1ms → 6.7ms | `fs.sync.read`     |
| -43.7% | -38.93ms |        0.7% | 89.1ms → 50.2ms |   1,415 → 1,488 |  0.1ms → 33.7µs |  11.9ms → 0.2ms | `fs.sync.open`     |
|  -8.7% |  -4.28ms | 0.4% → 0.6% | 49.0ms → 44.7ms | 12,577 → 13,276 |   3.9µs → 3.4µs |   5.3ms → 3.2ms | `fs.sync.stat`     |
|  -9.7% |  -0.37ms |       <0.1% |   3.8ms → 3.5ms |   1,415 → 1,487 |   2.7µs → 2.3µs | 37.0µs → 24.0µs | `fs.sync.close`    |
|  -3.5% |  -0.24ms |        0.1% |   6.8ms → 6.5ms |       279 → 280 | 24.2µs → 23.3µs |           0.1ms | `fs.sync.realpath` |
|  -3.4% |  -0.06ms |       <0.1% |   1.7ms → 1.6ms |              28 |           0.1ms |           0.1ms | `fs.sync.readdir`  |
|  -1.0% | -25.00µs |       <0.1% |           2.6ms |   1,414 → 1,487 |   1.9µs → 1.8µs | 31.0µs → 13.0µs | `fs.sync.fstat`    |
| -16.7% |  -1.00µs |       <0.1% |   6.0µs → 5.0µs |               1 |   6.0µs → 5.0µs |   6.0µs → 5.0µs | `fs.sync.readlink` |

#### Parents

Parent spans with the largest change in contribution to each span's self time.

##### `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL_JOIN`

|  Change |   Delta |      % |           Time | Count |          Mean |            Max | Parent                                |
| ------: | ------: | -----: | -------------: | ----: | ------------: | -------------: | ------------------------------------- |
| +133.9% | +6.51ms | 100.0% | 4.9ms → 11.4ms |     2 | 2.4ms → 5.7ms | 4.8ms → 10.7ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL` |

##### `V8.GC_HEAP_PROLOGUE_SAFEPOINT`

|  Change |   Delta |              % |          Time | Count |           Mean |           Max | Parent            |
| ------: | ------: | -------------: | ------------: | ----: | -------------: | ------------: | ----------------- |
| +175.0% | +5.88ms | 99.9% → 100.0% | 3.4ms → 9.2ms |   358 | 9.4µs → 25.8µs | 1.5ms → 6.7ms | `V8.GC_SCAVENGER` |

##### `V8.GC_HEAP_EMBEDDER_TRACING_EPILOGUE`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                 |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------------------- |
| +893.7% | +5.41ms | 100.0% | 0.6ms → 6.0ms |     2 | 0.3ms → 3.0ms | 0.6ms → 4.5ms | `V8.GC_MARK_COMPACTOR` |

##### `V8.GC_MC_MARK_ROOTS`

|   Change |   Delta |             % |          Time | Count |           Mean |           Max | Parent                       |
| -------: | ------: | ------------: | ------------: | ----: | -------------: | ------------: | ---------------------------- |
| +1217.3% | +2.33ms | 51.9% → 89.1% | 0.2ms → 2.5ms |     2 |  0.1ms → 1.3ms | 0.1ms → 2.4ms | `V8.GC_MC_INCREMENTAL_START` |
|   +74.6% | +0.13ms | 48.1% → 10.9% | 0.2ms → 0.3ms |     4 | 44.3µs → 0.1ms | 0.1ms → 0.2ms | `V8.GC_MC_MARK`              |

##### `V8.GC_MC_BACKGROUND_SWEEPING`

| Change |   Delta |           % |        Time | Count |         Mean |          Max | Parent                                        |
| -----: | ------: | ----------: | ----------: | ----: | -----------: | -----------: | --------------------------------------------- |
|    new | +0.06ms | 0.0% → 0.2% | 0ms → 0.1ms | 0 → 3 | 0ms → 21.3µs | 0ms → 32.0µs | `LiveObjectVisitor::VisitMarkedObjectsNoFail` |

##### `V8.GC_MC_PROLOGUE`

|   Change |   Delta |      % |           Time | Count |           Mean |            Max | Parent                 |
| -------: | ------: | -----: | -------------: | ----: | -------------: | -------------: | ---------------------- |
| +1943.8% | +0.62ms | 100.0% | 32.0µs → 0.7ms |     2 | 16.0µs → 0.3ms | 17.0µs → 0.6ms | `V8.GC_MARK_COMPACTOR` |

##### `V8.GC_MINOR_MS_FINISH_SWEEP_ARRAY_BUFFERS`

|  Change |   Delta |      % |          Time |   Count |           Mean |            Max | Parent                                |
| ------: | ------: | -----: | ------------: | ------: | -------------: | -------------: | ------------------------------------- |
| +190.2% | +0.62ms | 100.0% | 0.3ms → 0.9ms | 53 → 55 | 6.2µs → 17.2µs | 25.0µs → 0.6ms | `V8.GC_SCAVENGER_SWEEP_ARRAY_BUFFERS` |

##### `V8.GC_MC_MARK`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                 |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------------------- |
| +79.5% | +0.34ms | 100.0% | 0.4ms → 0.8ms |     2 | 0.2ms → 0.4ms | 0.3ms → 0.6ms | `V8.GC_MARK_COMPACTOR` |

##### `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING`

|  Change |   Delta |             % |          Time | Count |            Mean |            Max | Parent                                |
| ------: | ------: | ------------: | ------------: | ----: | --------------: | -------------: | ------------------------------------- |
| +101.6% | +0.06ms | 91.0% → 97.6% |         0.1ms |     4 | 15.3µs → 30.8µs | 32.0µs → 0.1ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL` |
|  -50.0% | -3.00µs |   9.0% → 2.4% | 6.0µs → 3.0µs |     2 |   3.0µs → 1.5µs |  3.0µs → 2.0µs | `V8.GC_MC_MARK_FULL_CLOSURE`          |

##### `V8.GCDeoptMarkedAllocationSites`

| Change |    Delta |      % |          Time |   Count |  Mean |           Max | Parent                |
| -----: | -------: | -----: | ------------: | ------: | ----: | ------------: | --------------------- |
|  +1.9% | +35.00µs | 100.0% | 1.8ms → 1.9ms | 26 → 25 | 0.1ms | 0.2ms → 0.6ms | `V8.HandleInterrupts` |

##### `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Parent          |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | --------------- |
| +44.8% | +13.00µs | 100.0% | 29.0µs → 42.0µs |     2 | 14.5µs → 21.0µs | 15.0µs → 28.0µs | `V8.GC_MC_MARK` |

##### `V8.GC_MC_MARK_RETAIN_MAPS`

| Change |    Delta |      % |            Time | Count |           Mean |             Max | Parent          |
| -----: | -------: | -----: | --------------: | ----: | -------------: | --------------: | --------------- |
| +84.6% | +11.00µs | 100.0% | 13.0µs → 24.0µs |     2 | 6.5µs → 12.0µs | 11.0µs → 22.0µs | `V8.GC_MC_MARK` |

##### `MajorGC`

| Change |   Delta |      % |  Time | Count |  Mean |   Max | Parent                 |
| -----: | ------: | -----: | ----: | ----: | ----: | ----: | ---------------------- |
|  +6.9% | +9.00µs | 100.0% | 0.1ms |     2 | 0.1ms | 0.1ms | `V8.GCHandleGCRequest` |

##### `V8.GC_MC_MARK_EMBEDDER_TRACING`

| Change |   Delta |             % |           Time | Count |          Mean |           Max | Parent                                |
| -----: | ------: | ------------: | -------------: | ----: | ------------: | ------------: | ------------------------------------- |
| +44.4% | +4.00µs | 60.0% → 56.5% | 9.0µs → 13.0µs |     2 | 4.5µs → 6.5µs | 6.0µs → 9.0µs | `V8.GC_MC_MARK_FULL_CLOSURE`          |
| +66.7% | +4.00µs | 40.0% → 43.5% | 6.0µs → 10.0µs |     4 | 1.5µs → 2.5µs | 2.0µs → 4.0µs | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL` |

##### `V8.GC_MC_CLEAR_WEAK_COLLECTIONS`

|  Change |   Delta |      % |           Time | Count |          Mean |            Max | Parent                           |
| ------: | ------: | -----: | -------------: | ----: | ------------: | -------------: | -------------------------------- |
| +100.0% | +6.00µs | 100.0% | 6.0µs → 12.0µs |     2 | 3.0µs → 6.0µs | 4.0µs → 10.0µs | `V8.GC_MC_CLEAR_WEAK_REFERENCES` |

##### `V8.GC_MC_MARK_EMBEDDER_PROLOGUE`

| Change |   Delta |      % |            Time | Count |          Mean |           Max | Parent                       |
| -----: | ------: | -----: | --------------: | ----: | ------------: | ------------: | ---------------------------- |
| +26.1% | +6.00µs | 100.0% | 23.0µs → 29.0µs |     4 | 5.8µs → 7.3µs | 7.0µs → 8.0µs | `V8.GC_MC_INCREMENTAL_START` |

##### `V8.GC_MC_FINISH_SWEEP_ARRAY_BUFFERS`

| Change |   Delta |      % |           Time | Count |          Mean |           Max | Parent            |
| -----: | ------: | -----: | -------------: | ----: | ------------: | ------------: | ----------------- |
| +57.1% | +4.00µs | 100.0% | 7.0µs → 11.0µs |     2 | 3.5µs → 5.5µs | 5.0µs → 7.0µs | `V8.GC_MC_FINISH` |

##### `V8.GCHandleGCRequest`

| Change |   Delta |      % |            Time | Count |          Mean |           Max | Parent                |
| -----: | ------: | -----: | --------------: | ----: | ------------: | ------------: | --------------------- |
| +23.1% | +3.00µs | 100.0% | 13.0µs → 16.0µs |     2 | 6.5µs → 8.0µs | 8.0µs → 9.0µs | `V8.HandleInterrupts` |

##### `Parallel scavenge started`

| Change |   Delta |      % |  Time | Count |  Mean |    Max | Parent                                    |
| -----: | ------: | -----: | ----: | ----: | ----: | -----: | ----------------------------------------- |
|  +0.8% | +3.00µs | 100.0% | 0.4ms |   358 | 1.0µs | 12.0µs | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |

##### `V8.GC_MC_MARK_CLIENT_HEAPS`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent          |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | --------------- |
| +200.0% | +2.00µs | 100.0% | 1.0µs → 3.0µs |     2 | 0.5µs → 1.5µs | 1.0µs → 2.0µs | `V8.GC_MC_MARK` |

##### `V8.GC_MC_SWEEP_START_JOBS`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent            |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------------- |
| +28.6% | +2.00µs | 100.0% | 7.0µs → 9.0µs |     2 | 3.5µs → 4.5µs | 4.0µs → 5.0µs | `V8.GC_MC_FINISH` |

##### `V8.GC_MC_MARK_FINISH_INCREMENTAL`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent          |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | --------------- |
| +40.0% | +2.00µs | 100.0% | 5.0µs → 7.0µs |     2 | 2.5µs → 3.5µs | 3.0µs → 5.0µs | `V8.GC_MC_MARK` |

##### `V8.GC_MINOR_MS_SWEEP`

|  Change |   Delta |      % |          Time | Count |          Mean |   Max | Parent                                         |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ----: | ---------------------------------------------- |
| +100.0% | +1.00µs | 100.0% | 1.0µs → 2.0µs |     2 | 0.5µs → 1.0µs | 1.0µs | `V8.GC_SCAVENGER_COMPLETE_SWEEP_ARRAY_BUFFERS` |

##### `V8.GC_MC_MARK_FULL_CLOSURE`

| Change |   Delta |      % |            Time | Count |          Mean |           Max | Parent          |
| -----: | ------: | -----: | --------------: | ----: | ------------: | ------------: | --------------- |
| +10.0% | +1.00µs | 100.0% | 10.0µs → 11.0µs |     2 | 5.0µs → 5.5µs | 6.0µs → 7.0µs | `V8.GC_MC_MARK` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`

| Change |     Delta |      % |            Time | Count |          Mean |             Max | Parent                     |
| -----: | --------: | -----: | --------------: | ----: | ------------: | --------------: | -------------------------- |
| -82.6% | -943.66ms | 100.0% | 1.14s → 198.9ms |   358 | 3.2ms → 0.6ms | 46.3ms → 13.9ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`

| Change |     Delta |      % |            Time |     Count |          Mean |             Max | Parent                                    |
| -----: | --------: | -----: | --------------: | --------: | ------------: | --------------: | ----------------------------------------- |
| -55.5% | -724.84ms | 100.0% | 1.31s → 580.8ms | 373 → 389 | 3.5ms → 1.5ms | 73.1ms → 18.6ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |

##### `V8.GC_TIME_TO_SAFEPOINT`

|  Change |     Delta |            % |             Time | Count |          Mean |            Max | Parent                |
| ------: | --------: | -----------: | ---------------: | ----: | ------------: | -------------: | --------------------- |
|  -91.6% | -634.51ms |       100.0% | 692.7ms → 58.1ms |   358 | 1.9ms → 0.2ms | 46.1ms → 9.4ms | `V8.GCScavenger`      |
|  -98.5% |   -0.13ms |        <0.1% |    0.1ms → 2.0µs |     2 | 0.1ms → 1.0µs |  0.1ms → 2.0µs | `V8.GCFinalizeMC`     |
| removed |   -2.00µs | <0.1% → 0.0% |      2.0µs → 0ms | 1 → 0 |   2.0µs → 0ms |    2.0µs → 0ms | `V8.HandleInterrupts` |

##### `V8.GC_SCAVENGER_SCAVENGE`

| Change |     Delta |      % |              Time | Count |          Mean |            Max | Parent            |
| -----: | --------: | -----: | ----------------: | ----: | ------------: | -------------: | ----------------- |
| -51.6% | -270.66ms | 100.0% | 524.1ms → 253.4ms |   358 | 1.5ms → 0.7ms | 32.4ms → 5.2ms | `V8.GC_SCAVENGER` |

##### `V8.HandleInterrupts`

|  Change |     Delta |             % |             Time |         Count |            Mean |            Max | Parent                                     |
| ------: | --------: | ------------: | ---------------: | ------------: | --------------: | -------------: | ------------------------------------------ |
|  -57.5% | -134.38ms | 99.9% → 99.3% | 233.8ms → 99.4ms | 2,110 → 2,506 |  0.1ms → 39.7µs | 18.7ms → 5.8ms | `V8.StackGuard`                            |
| +145.7% |   +0.05ms |  <0.1% → 0.1% |   35.0µs → 0.1ms |             2 | 17.5µs → 43.0µs | 24.0µs → 0.1ms | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### `V8.GCScavenger`

| Change |    Delta |      % |            Time | Count |          Mean |             Max | Parent    |
| -----: | -------: | -----: | --------------: | ----: | ------------: | --------------: | --------- |
| -68.4% | -57.39ms | 100.0% | 83.9ms → 26.5ms |   358 | 0.2ms → 0.1ms | 27.3ms → 18.0ms | `MinorGC` |

##### `V8.GC_SCAVENGER`

| Change |    Delta |      % |            Time | Count |           Mean |            Max | Parent           |
| -----: | -------: | -----: | --------------: | ----: | -------------: | -------------: | ---------------- |
| -82.6% | -47.77ms | 100.0% | 57.8ms → 10.0ms |   358 | 0.2ms → 28.0µs | 21.7ms → 0.1ms | `V8.GCScavenger` |

##### `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`

| Change |    Delta |      % |           Time | Count |           Mean |            Max | Parent                     |
| -----: | -------: | -----: | -------------: | ----: | -------------: | -------------: | -------------------------- |
| -86.1% | -42.04ms | 100.0% | 48.8ms → 6.8ms |   358 | 0.1ms → 19.0µs | 33.0ms → 0.2ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `Major concurrent marking rescheduled`

| Change |    Delta |              % |           Time |     Count |           Mean |            Max | Parent                                         |
| -----: | -------: | -------------: | -------------: | --------: | -------------: | -------------: | ---------------------------------------------- |
| -99.2% | -31.69ms | 100.0% → 97.7% | 31.9ms → 0.3ms | 918 → 297 | 34.8µs → 0.9µs | 31.2ms → 5.0µs | `V8.GC_MC_INCREMENTAL`                         |
| -72.7% |  -8.00µs |   <0.1% → 1.1% | 11.0µs → 3.0µs |         2 |  5.5µs → 1.5µs |  7.0µs → 2.0µs | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`          |
| +50.0% |  +1.00µs |   <0.1% → 1.1% |  2.0µs → 3.0µs |         2 |  1.0µs → 1.5µs |  1.0µs → 2.0µs | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING` |

##### `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_PROCESS`

| Change |    Delta |      % |           Time | Count |          Mean |             Max | Parent                     |
| -----: | -------: | -----: | -------------: | ----: | ------------: | --------------: | -------------------------- |
| -95.8% | -19.39ms | 100.0% | 20.2ms → 0.8ms |   358 | 0.1ms → 2.4µs | 18.5ms → 12.0µs | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_HEAP_EPILOGUE_SAFEPOINT`

|  Change |    Delta |             % |           Time | Count |            Mean |             Max | Parent                 |
| ------: | -------: | ------------: | -------------: | ----: | --------------: | --------------: | ---------------------- |
|  -88.3% | -17.19ms | 99.9% → 97.5% | 19.5ms → 2.3ms |   358 |   0.1ms → 6.4µs |  16.1ms → 0.1ms | `V8.GC_SCAVENGER`      |
| +103.4% | +30.00µs |   0.1% → 2.5% | 29.0µs → 0.1ms |     2 | 14.5µs → 29.5µs | 15.0µs → 30.0µs | `V8.GC_MARK_COMPACTOR` |

##### `LiveObjectVisitor::VisitMarkedObjectsNoFail`

| Change |   Delta |      % |          Time |   Count |  Mean |           Max | Parent                           |
| -----: | ------: | -----: | ------------: | ------: | ----: | ------------: | -------------------------------- |
| -44.7% | -3.60ms | 100.0% | 8.0ms → 4.4ms | 56 → 31 | 0.1ms | 0.5ms → 0.8ms | `FullEvacuator::RawEvacuatePage` |

##### `MarkCompactCollector::EvacuatePagesInParallel`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                   |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------------------------ |
| -47.9% | -0.67ms | 100.0% | 1.4ms → 0.7ms |     2 | 0.7ms → 0.4ms | 1.3ms → 0.4ms | `V8.GC_MC_EVACUATE_COPY` |

##### `RememberedSetUpdatingItem::Process`

| Change |   Delta |      % |          Time |   Count |          Mean |             Max | Parent                                       |
| -----: | ------: | -----: | ------------: | ------: | ------------: | --------------: | -------------------------------------------- |
| -59.5% | -0.20ms | 100.0% | 0.3ms → 0.1ms | 86 → 66 | 3.9µs → 2.1µs | 32.0µs → 13.0µs | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_PARALLEL` |

##### `ConcurrentMarking::RunMajor Preempted`

|  Change |   Delta |             % |        Time |  Count |         Mean |          Max | Parent                        |
| ------: | ------: | ------------: | ----------: | -----: | -----------: | -----------: | ----------------------------- |
| removed | -0.15ms | 100.0% → 0.0% | 0.2ms → 0ms | 12 → 0 | 12.5µs → 0ms | 28.0µs → 0ms | `V8.GC_MC_BACKGROUND_MARKING` |

##### `FullEvacuator::RawEvacuatePage`

| Change |   Delta |      % |          Time |   Count |          Mean |            Max | Parent                    |
| -----: | ------: | -----: | ------------: | ------: | ------------: | -------------: | ------------------------- |
| -46.4% | -0.08ms | 100.0% | 0.2ms → 0.1ms | 56 → 31 | 3.2µs → 3.1µs | 23.0µs → 9.0µs | `Evacuator::EvacuatePage` |

##### `Evacuator::EvacuatePage`

| Change |   Delta |              % |          Time |  Count |          Mean |           Max | Parent                              |
| -----: | ------: | -------------: | ------------: | -----: | ------------: | ------------: | ----------------------------------- |
| -93.7% | -0.13ms | 100.0% → 11.8% | 0.1ms → 9.0µs | 56 → 4 | 2.5µs → 2.3µs | 7.0µs → 4.0µs | `V8.GC_MC_EVACUATE_COPY_PARALLEL`   |
|    new | +0.07ms |   0.0% → 88.2% |   0ms → 0.1ms | 0 → 27 |   0ms → 2.5µs |   0ms → 5.0µs | `V8.GC_MC_BACKGROUND_EVACUATE_COPY` |

##### `Major concurrent marking paused`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Parent                     |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | -------------------------- |
| -69.4% | -34.00µs | 100.0% | 49.0µs → 15.0µs | 4 → 1 | 12.3µs → 15.0µs | 26.0µs → 15.0µs | `V8.GC_SCAVENGER_SCAVENGE` |

##### `Major concurrent marking resumed`

| Change |    Delta |      % |           Time | Count |          Mean |            Max | Parent                     |
| -----: | -------: | -----: | -------------: | ----: | ------------: | -------------: | -------------------------- |
| -88.5% | -23.00µs | 100.0% | 26.0µs → 3.0µs | 4 → 1 | 6.5µs → 3.0µs | 24.0µs → 3.0µs | `V8.GC_SCAVENGER_SCAVENGE` |

##### `PointersUpdatingJob started`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                                         |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------------------------------------------- |
| -66.7% | -4.00µs | 100.0% | 6.0µs → 2.0µs |     2 | 3.0µs → 1.0µs | 4.0µs → 1.0µs | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_SLOTS_MAIN` |

##### `EphemeronTableUpdatingItem::Process`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent                                       |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | -------------------------------------------- |
| removed | -3.00µs | 100.0% → 0.0% | 3.0µs → 0ms |     2 | 1.5µs → 0ms | 2.0µs → 0ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_PARALLEL` |

##### `Major concurrent marking started`

| Change |   Delta |             % |          Time | Count |          Mean |           Max | Parent                       |
| -----: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | ---------------------------- |
| -50.0% | -2.00µs | 66.7% → 40.0% | 4.0µs → 2.0µs | 4 → 1 | 1.0µs → 2.0µs | 3.0µs → 2.0µs | `V8.GC_SCAVENGER_SCAVENGE`   |
| +50.0% | +1.00µs | 33.3% → 60.0% | 2.0µs → 3.0µs |     2 | 1.0µs → 1.5µs | 1.0µs → 2.0µs | `V8.GC_MC_INCREMENTAL_START` |

##### `PageEvacuationJob started`

| Change |   Delta |      % |          Time | Count |          Mean |   Max | Parent                                          |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ----: | ----------------------------------------------- |
| -25.0% | -1.00µs | 100.0% | 4.0µs → 3.0µs |     2 | 2.0µs → 1.5µs | 3.0µs | `MarkCompactCollector::EvacuatePagesInParallel` |

##### `ClearStringTableJob started`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent           |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------------- |
| -50.0% | -1.00µs | 100.0% | 2.0µs → 1.0µs |     2 | 1.0µs → 0.5µs | 2.0µs → 1.0µs | `V8.GC_MC_CLEAR` |

##### `V8.GC_MC_INCREMENTAL`

| Change |    Delta |      % |           Time |     Count |            Mean |           Max | Parent                    |
| -----: | -------: | -----: | -------------: | --------: | --------------: | ------------: | ------------------------- |
| -63.7% | -15.36ms | 100.0% | 24.1ms → 8.8ms | 920 → 299 | 26.2µs → 29.3µs | 1.9ms → 2.9ms | `V8.GCIncrementalMarking` |

##### `V8.GC_MC_CLEAR_JOIN_JOB`

| Change |    Delta |      % |           Time | Count |          Mean |            Max | Parent           |
| -----: | -------: | -----: | -------------: | ----: | ------------: | -------------: | ---------------- |
| -94.5% | -13.06ms | 100.0% | 13.8ms → 0.8ms |     2 | 6.9ms → 0.4ms | 13.7ms → 0.5ms | `V8.GC_MC_CLEAR` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS_TO_NEW_ROOTS`

| Change |    Delta |      % |           Time | Count |          Mean |            Max | Parent                              |
| -----: | -------: | -----: | -------------: | ----: | ------------: | -------------: | ----------------------------------- |
| -95.4% | -12.12ms | 100.0% | 12.7ms → 0.6ms |     2 | 6.4ms → 0.3ms | 11.9ms → 0.3ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS` |

##### `V8.GC_MC_COMPLETE_SWEEPING`

| Change |   Delta |      % |           Time | Count |          Mean |           Max | Parent           |
| -----: | ------: | -----: | -------------: | ----: | ------------: | ------------: | ---------------- |
| -95.3% | -9.79ms | 100.0% | 10.3ms → 0.5ms |     4 | 2.6ms → 0.1ms | 9.2ms → 0.3ms | `V8.GCScavenger` |

##### `V8.GC_HEAP_EPILOGUE`

| Change |   Delta |             % |          Time | Count |           Mean |            Max | Parent    |
| -----: | ------: | ------------: | ------------: | ----: | -------------: | -------------: | --------- |
| -90.9% | -7.65ms | 99.9% → 99.1% | 8.4ms → 0.8ms |   358 | 23.5µs → 2.1µs | 7.5ms → 29.0µs | `MinorGC` |
| +16.7% | +1.00µs |   0.1% → 0.9% | 6.0µs → 7.0µs |     2 |  3.0µs → 3.5µs |          4.0µs | `MajorGC` |

##### `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`

| Change |   Delta |      % |            Time | Count |            Mean |           Max | Parent                     |
| -----: | ------: | -----: | --------------: | ----: | --------------: | ------------: | -------------------------- |
| -28.5% | -4.09ms | 100.0% | 14.3ms → 10.2ms |   358 | 40.0µs → 28.6µs | 1.6ms → 1.9ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_SCAVENGER_SCAVENGE_ROOTS`

| Change |   Delta |      % |            Time | Count |  Mean |           Max | Parent                     |
| -----: | ------: | -----: | --------------: | ----: | ----: | ------------: | -------------------------- |
| -11.6% | -3.60ms | 100.0% | 31.1ms → 27.5ms |   358 | 0.1ms | 2.1ms → 0.6ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_IDENTIFY`

| Change |   Delta |      % |          Time | Count |          Mean |            Max | Parent                     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | -------------: | -------------------------- |
| -73.4% | -2.57ms | 100.0% | 3.5ms → 0.9ms |   358 | 9.8µs → 2.6µs | 2.4ms → 29.0µs | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_SCAVENGER_SCAVENGE_UPDATE_REFS`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | -------------------------- |
| -59.3% | -1.49ms | 100.0% | 2.5ms → 1.0ms |   358 | 7.0µs → 2.9µs | 1.0ms → 0.4ms | `V8.GC_SCAVENGER_SCAVENGE` |

### Total time

#### Regressions

Thread spans with the largest increase in time, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

|   Change |    Delta |            % |              Time |       Count |            Mean |             Max | Span                                           |
| -------: | -------: | -----------: | ----------------: | ----------: | --------------: | --------------: | ---------------------------------------------- |
|   +12.5% | +87.63ms | 5.3% → 10.8% | 700.5ms → 788.1ms | 799 → 1,106 |   0.9ms → 0.7ms |   9.8ms → 6.6ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
|  +125.8% |  +7.07ms | <0.1% → 0.2% |    5.6ms → 12.7ms |           2 |   2.8ms → 6.3ms |  5.2ms → 11.0ms | `V8.GC_MC_MARK`                                |
|  +132.4% |  +6.59ms | <0.1% → 0.2% |    5.0ms → 11.6ms |           2 |   2.5ms → 5.8ms |  4.9ms → 10.7ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`          |
|  +133.9% |  +6.51ms | <0.1% → 0.2% |    4.9ms → 11.4ms |           2 |   2.4ms → 5.7ms |  4.8ms → 10.7ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL_JOIN`     |
|  +174.9% |  +5.88ms | <0.1% → 0.1% |     3.4ms → 9.2ms |         360 |  9.3µs → 25.7µs |   1.5ms → 6.7ms | `V8.GC_HEAP_PROLOGUE_SAFEPOINT`                |
|  +893.7% |  +5.41ms | <0.1% → 0.1% |     0.6ms → 6.0ms |           2 |   0.3ms → 3.0ms |   0.6ms → 4.5ms | `V8.GC_HEAP_EMBEDDER_TRACING_EPILOGUE`         |
|      new |  +3.70ms |  0.0% → 0.1% |       0ms → 3.7ms |       0 → 4 |     0ms → 0.9ms |     0ms → 1.0ms | `V8.GC_MC_BACKGROUND_EVACUATE_COPY`            |
|  +662.3% |  +2.46ms |        <0.1% |     0.4ms → 2.8ms |           6 |   0.1ms → 0.5ms |   0.1ms → 2.4ms | `V8.GC_MC_MARK_ROOTS`                          |
|  +279.9% |  +2.23ms |        <0.1% |     0.8ms → 3.0ms |           2 |   0.4ms → 1.5ms |   0.6ms → 2.8ms | `V8.GC_MC_INCREMENTAL_START`                   |
|  +278.1% |  +2.23ms |        <0.1% |     0.8ms → 3.0ms |           2 |   0.4ms → 1.5ms |   0.6ms → 2.8ms | `V8.GCIncrementalMarkingStart`                 |
|    +2.3% |  +0.95ms |  0.3% → 0.6% |   41.3ms → 42.3ms |      7 → 11 |   5.9ms → 3.8ms |  9.4ms → 10.1ms | `V8.GC_MC_BACKGROUND_SWEEPING`                 |
| +1943.8% |  +0.62ms |        <0.1% |    32.0µs → 0.7ms |           2 |  16.0µs → 0.3ms |  17.0µs → 0.6ms | `V8.GC_MC_PROLOGUE`                            |
|  +190.2% |  +0.62ms |        <0.1% |     0.3ms → 0.9ms |     53 → 55 |  6.2µs → 17.2µs |  25.0µs → 0.6ms | `V8.GC_MINOR_MS_FINISH_SWEEP_ARRAY_BUFFERS`    |
|   +51.0% |  +0.52ms |        <0.1% |     1.0ms → 1.5ms |         358 |   2.8µs → 4.3µs |  48.0µs → 0.6ms | `V8.GC_SCAVENGER_SWEEP_ARRAY_BUFFERS`          |
|   +87.0% |  +0.06ms |        <0.1% |             0.1ms |           6 | 11.5µs → 21.5µs |  33.0µs → 0.1ms | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING` |
|    +1.9% | +35.00µs |        <0.1% |     1.8ms → 1.9ms |     26 → 25 |           0.1ms |   0.2ms → 0.6ms | `V8.GCDeoptMarkedAllocationSites`              |
|   +84.6% | +11.00µs |        <0.1% |   13.0µs → 24.0µs |           2 |  6.5µs → 12.0µs | 11.0µs → 22.0µs | `V8.GC_MC_MARK_RETAIN_MAPS`                    |
|   +14.3% | +10.00µs |        <0.1% |             0.1ms |          18 |   3.9µs → 4.4µs |  9.0µs → 10.0µs | `fs.sync.lstat`                                |
|   +53.3% |  +8.00µs |        <0.1% |   15.0µs → 23.0µs |           6 |   2.5µs → 3.8µs |   6.0µs → 9.0µs | `V8.GC_MC_MARK_EMBEDDER_TRACING`               |
|  +100.0% |  +6.00µs |        <0.1% |    6.0µs → 12.0µs |           2 |   3.0µs → 6.0µs |  4.0µs → 10.0µs | `V8.GC_MC_CLEAR_WEAK_COLLECTIONS`              |

##### Garbage collection

| Change |    Delta |            % |              Time |       Count |          Mean |            Max | Span                                           |
| -----: | -------: | -----------: | ----------------: | ----------: | ------------: | -------------: | ---------------------------------------------- |
| +12.5% | +87.63ms | 5.3% → 10.8% | 700.5ms → 788.1ms | 799 → 1,106 | 0.9ms → 0.7ms |  9.8ms → 6.6ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
|    new |  +3.70ms |  0.0% → 0.1% |       0ms → 3.7ms |       0 → 4 |   0ms → 0.9ms |    0ms → 1.0ms | `V8.GC_MC_BACKGROUND_EVACUATE_COPY`            |
|  +2.3% |  +0.95ms |  0.3% → 0.6% |   41.3ms → 42.3ms |      7 → 11 | 5.9ms → 3.8ms | 9.4ms → 10.1ms | `V8.GC_MC_BACKGROUND_SWEEPING`                 |
|  +1.9% | +35.00µs |        <0.1% |     1.8ms → 1.9ms |     26 → 25 |         0.1ms |  0.2ms → 0.6ms | `V8.GCDeoptMarkedAllocationSites`              |
|  +0.8% |  +3.00µs |        <0.1% |             0.4ms |         358 |         1.0µs |         12.0µs | `Parallel scavenge started`                    |

##### Garbage collection pause

|   Change |    Delta |            % |            Time |   Count |            Mean |             Max | Span                                           |
| -------: | -------: | -----------: | --------------: | ------: | --------------: | --------------: | ---------------------------------------------- |
|  +125.8% |  +7.07ms | <0.1% → 0.2% |  5.6ms → 12.7ms |       2 |   2.8ms → 6.3ms |  5.2ms → 11.0ms | `V8.GC_MC_MARK`                                |
|  +132.4% |  +6.59ms | <0.1% → 0.2% |  5.0ms → 11.6ms |       2 |   2.5ms → 5.8ms |  4.9ms → 10.7ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`          |
|  +133.9% |  +6.51ms | <0.1% → 0.2% |  4.9ms → 11.4ms |       2 |   2.4ms → 5.7ms |  4.8ms → 10.7ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL_JOIN`     |
|  +174.9% |  +5.88ms | <0.1% → 0.1% |   3.4ms → 9.2ms |     360 |  9.3µs → 25.7µs |   1.5ms → 6.7ms | `V8.GC_HEAP_PROLOGUE_SAFEPOINT`                |
|  +893.7% |  +5.41ms | <0.1% → 0.1% |   0.6ms → 6.0ms |       2 |   0.3ms → 3.0ms |   0.6ms → 4.5ms | `V8.GC_HEAP_EMBEDDER_TRACING_EPILOGUE`         |
|  +662.3% |  +2.46ms |        <0.1% |   0.4ms → 2.8ms |       6 |   0.1ms → 0.5ms |   0.1ms → 2.4ms | `V8.GC_MC_MARK_ROOTS`                          |
|  +279.9% |  +2.23ms |        <0.1% |   0.8ms → 3.0ms |       2 |   0.4ms → 1.5ms |   0.6ms → 2.8ms | `V8.GC_MC_INCREMENTAL_START`                   |
| +1943.8% |  +0.62ms |        <0.1% |  32.0µs → 0.7ms |       2 |  16.0µs → 0.3ms |  17.0µs → 0.6ms | `V8.GC_MC_PROLOGUE`                            |
|  +190.2% |  +0.62ms |        <0.1% |   0.3ms → 0.9ms | 53 → 55 |  6.2µs → 17.2µs |  25.0µs → 0.6ms | `V8.GC_MINOR_MS_FINISH_SWEEP_ARRAY_BUFFERS`    |
|   +51.0% |  +0.52ms |        <0.1% |   1.0ms → 1.5ms |     358 |   2.8µs → 4.3µs |  48.0µs → 0.6ms | `V8.GC_SCAVENGER_SWEEP_ARRAY_BUFFERS`          |
|   +87.0% |  +0.06ms |        <0.1% |           0.1ms |       6 | 11.5µs → 21.5µs |  33.0µs → 0.1ms | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING` |
|   +84.6% | +11.00µs |        <0.1% | 13.0µs → 24.0µs |       2 |  6.5µs → 12.0µs | 11.0µs → 22.0µs | `V8.GC_MC_MARK_RETAIN_MAPS`                    |
|   +53.3% |  +8.00µs |        <0.1% | 15.0µs → 23.0µs |       6 |   2.5µs → 3.8µs |   6.0µs → 9.0µs | `V8.GC_MC_MARK_EMBEDDER_TRACING`               |
|  +100.0% |  +6.00µs |        <0.1% |  6.0µs → 12.0µs |       2 |   3.0µs → 6.0µs |  4.0µs → 10.0µs | `V8.GC_MC_CLEAR_WEAK_COLLECTIONS`              |
|   +26.1% |  +6.00µs |        <0.1% | 23.0µs → 29.0µs |       4 |   5.8µs → 7.3µs |   7.0µs → 8.0µs | `V8.GC_MC_MARK_EMBEDDER_PROLOGUE`              |
|   +57.1% |  +4.00µs |        <0.1% |  7.0µs → 11.0µs |       2 |   3.5µs → 5.5µs |   5.0µs → 7.0µs | `V8.GC_MC_FINISH_SWEEP_ARRAY_BUFFERS`          |
|  +200.0% |  +2.00µs |        <0.1% |   1.0µs → 3.0µs |       2 |   0.5µs → 1.5µs |   1.0µs → 2.0µs | `V8.GC_MC_MARK_CLIENT_HEAPS`                   |
|   +28.6% |  +2.00µs |        <0.1% |   7.0µs → 9.0µs |       2 |   3.5µs → 4.5µs |   4.0µs → 5.0µs | `V8.GC_MC_SWEEP_START_JOBS`                    |
|   +40.0% |  +2.00µs |        <0.1% |   5.0µs → 7.0µs |       2 |   2.5µs → 3.5µs |   3.0µs → 5.0µs | `V8.GC_MC_MARK_FINISH_INCREMENTAL`             |
|    +8.0% |  +2.00µs |        <0.1% | 25.0µs → 27.0µs |       2 | 12.5µs → 13.5µs | 15.0µs → 14.0µs | `V8.GC_MC_MARK_FULL_CLOSURE`                   |

##### I/O

| Change |    Delta |     % |  Time | Count |          Mean |            Max | Span            |
| -----: | -------: | ----: | ----: | ----: | ------------: | -------------: | --------------- |
| +14.3% | +10.00µs | <0.1% | 0.1ms |    18 | 3.9µs → 4.4µs | 9.0µs → 10.0µs | `fs.sync.lstat` |

#### Improvements

Thread spans with the largest decrease in time, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

| Change |     Delta |             % |              Time |         Count |            Mean |              Max | Span                                      |
| -----: | --------: | ------------: | ----------------: | ------------: | --------------: | ---------------: | ----------------------------------------- |
| -76.9% |   -3.154s | 30.9% → 13.0% |   4.10s → 947.3ms |     236 → 209 |  17.4ms → 4.5ms | 166.8ms → 24.1ms | `V8.GC_BACKGROUND_UNPARK`                 |
| -79.4% |   -2.882s | 27.3% → 10.2% |   3.63s → 748.9ms |     165 → 126 |  22.0ms → 5.9ms | 166.8ms → 28.7ms | `V8.GC_BACKGROUND_SAFEPOINT`              |
| -69.6% |   -2.853s | 30.8% → 17.1% |     4.10s → 1.25s |           358 |  11.5ms → 3.5ms | 164.5ms → 25.7ms | `MinorGC`                                 |
| -70.0% |   -2.773s | 29.8% → 16.3% |     3.96s → 1.19s |           358 |  11.1ms → 3.3ms | 164.5ms → 25.1ms | `V8.GCScavenger`                          |
| -65.2% |   -2.071s | 23.9% → 15.1% |     3.18s → 1.10s |           358 |   8.9ms → 3.1ms | 147.9ms → 20.4ms | `V8.GC_SCAVENGER`                         |
| -65.0% |   -2.012s | 23.3% → 14.8% |     3.09s → 1.08s |           358 |   8.6ms → 3.0ms | 131.8ms → 20.4ms | `V8.GC_SCAVENGER_SCAVENGE`                |
| -68.1% |   -1.668s | 18.4% → 10.7% |   2.45s → 780.1ms |           358 |   6.8ms → 2.2ms |  98.1ms → 19.8ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |
| -55.5% | -724.84ms |   9.8% → 7.9% |   1.31s → 580.8ms |     373 → 389 |   3.5ms → 1.5ms |  73.1ms → 18.6ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`       |
| -91.6% | -634.64ms |   5.2% → 0.8% |  692.8ms → 58.2ms |           363 |   1.9ms → 0.2ms |   46.1ms → 9.4ms | `V8.GC_TIME_TO_SAFEPOINT`                 |
| -60.5% | -220.63ms |   2.7% → 2.0% | 364.6ms → 144.0ms | 2,110 → 2,506 |   0.2ms → 0.1ms |  38.2ms → 15.9ms | `V8.StackGuard`                           |
| -55.3% | -157.29ms |   2.1% → 1.7% | 284.5ms → 127.2ms | 2,122 → 2,524 |           0.1ms |  38.2ms → 15.9ms | `V8.HandleInterrupts`                     |
| -16.2% |  -74.88ms |   3.5% → 5.3% | 462.3ms → 387.4ms |       26 → 15 | 17.8ms → 25.8ms |  56.5ms → 82.0ms | `V8.GC_MC_BACKGROUND_MARKING`             |
| -71.4% |  -51.14ms |   0.5% → 0.3% |   71.6ms → 20.5ms | 1,415 → 1,487 |  0.1ms → 13.8µs |    5.1ms → 6.7ms | `fs.sync.read`                            |
| -82.3% |  -48.77ms |   0.4% → 0.1% |   59.3ms → 10.5ms |     920 → 299 |  0.1ms → 35.1µs |   31.3ms → 2.9ms | `V8.GCIncrementalMarking`                 |
| -83.3% |  -47.67ms |   0.4% → 0.1% |    57.2ms → 9.5ms |     920 → 299 |  0.1ms → 31.9µs |   31.3ms → 2.9ms | `V8.GC_MC_INCREMENTAL`                    |
| -86.1% |  -42.04ms |   0.4% → 0.1% |    48.8ms → 6.8ms |           358 |  0.1ms → 19.0µs |   33.0ms → 0.2ms | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`     |
| -43.7% |  -38.93ms |          0.7% |   89.1ms → 50.2ms | 1,415 → 1,488 |  0.1ms → 33.7µs |   11.9ms → 0.2ms | `fs.sync.open`                            |
| -99.2% |  -31.70ms |  0.2% → <0.1% |    32.0ms → 0.3ms |     922 → 301 |  34.7µs → 0.9µs |   31.2ms → 5.0µs | `Major concurrent marking rescheduled`    |
| -47.6% |  -22.74ms |   0.4% → 0.3% |   47.8ms → 25.0ms |             2 | 23.9ms → 12.5ms |  38.2ms → 15.8ms | `V8.GCFinalizeMC`                         |
| -47.4% |  -22.73ms |   0.4% → 0.3% |   47.9ms → 25.2ms |             2 | 24.0ms → 12.6ms |  38.2ms → 15.8ms | `MajorGC`                                 |

##### Garbage collection

|  Change |    Delta |             % |              Time |     Count |            Mean |              Max | Span                                            |
| ------: | -------: | ------------: | ----------------: | --------: | --------------: | ---------------: | ----------------------------------------------- |
|  -76.9% |  -3.154s | 30.9% → 13.0% |   4.10s → 947.3ms | 236 → 209 |  17.4ms → 4.5ms | 166.8ms → 24.1ms | `V8.GC_BACKGROUND_UNPARK`                       |
|  -79.4% |  -2.882s | 27.3% → 10.2% |   3.63s → 748.9ms | 165 → 126 |  22.0ms → 5.9ms | 166.8ms → 28.7ms | `V8.GC_BACKGROUND_SAFEPOINT`                    |
|  -16.2% | -74.88ms |   3.5% → 5.3% | 462.3ms → 387.4ms |   26 → 15 | 17.8ms → 25.8ms |  56.5ms → 82.0ms | `V8.GC_MC_BACKGROUND_MARKING`                   |
|  -99.2% | -31.70ms |  0.2% → <0.1% |    32.0ms → 0.3ms | 922 → 301 |  34.7µs → 0.9µs |   31.2ms → 5.0µs | `Major concurrent marking rescheduled`          |
|  -47.4% | -22.73ms |   0.4% → 0.3% |   47.9ms → 25.2ms |         2 | 24.0ms → 12.6ms |  38.2ms → 15.9ms | `V8.GCHandleGCRequest`                          |
|  -82.1% |  -8.18ms |  0.1% → <0.1% |    10.0ms → 1.8ms |         2 |   5.0ms → 0.9ms |    5.8ms → 1.4ms | `MarkCompactCollector::EvacuatePagesInParallel` |
|  -44.9% |  -3.82ms |          0.1% |     8.5ms → 4.7ms |   56 → 31 |           0.2ms |    0.5ms → 0.8ms | `Evacuator::EvacuatePage`                       |
|  -44.9% |  -3.76ms |          0.1% |     8.4ms → 4.6ms |   56 → 31 |           0.1ms |    0.5ms → 0.8ms | `FullEvacuator::RawEvacuatePage`                |
|  -44.9% |  -3.67ms |          0.1% |     8.2ms → 4.5ms |   56 → 31 |           0.1ms |    0.5ms → 0.8ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail`   |
|  -95.9% |  -0.71ms |         <0.1% |    0.7ms → 30.0µs |         2 |  0.4ms → 15.0µs |   0.7ms → 24.0µs | `V8.GC_BACKGROUND_FULL_ARRAY_BUFFER_SWEEP`      |
|  -59.5% |  -0.20ms |         <0.1% |     0.3ms → 0.1ms |   86 → 66 |   3.9µs → 2.1µs |  32.0µs → 13.0µs | `RememberedSetUpdatingItem::Process`            |
| removed |  -0.15ms |  <0.1% → 0.0% |       0.2ms → 0ms |    12 → 0 |    12.5µs → 0ms |     28.0µs → 0ms | `ConcurrentMarking::RunMajor Preempted`         |
|  -22.1% |  -0.14ms |         <0.1% |     0.6ms → 0.5ms |   51 → 53 |  12.7µs → 9.5µs |   0.1ms → 26.0µs | `V8.GC_BACKGROUND_YOUNG_ARRAY_BUFFER_SWEEP`     |
|  -20.2% |  -0.08ms |         <0.1% |     0.4ms → 0.3ms |   51 → 53 |   8.0µs → 6.1µs |  24.0µs → 33.0µs | `V8.GC_MINOR_MS_BACKGROUND_SWEEPING`            |
|  -69.4% | -34.00µs |         <0.1% |   49.0µs → 15.0µs |     4 → 1 | 12.3µs → 15.0µs |  26.0µs → 15.0µs | `Major concurrent marking paused`               |
|  -88.5% | -23.00µs |         <0.1% |    26.0µs → 3.0µs |     4 → 1 |   6.5µs → 3.0µs |   24.0µs → 3.0µs | `Major concurrent marking resumed`              |
|  -66.7% |  -4.00µs |         <0.1% |     6.0µs → 2.0µs |         2 |   3.0µs → 1.0µs |    4.0µs → 1.0µs | `PointersUpdatingJob started`                   |
| removed |  -3.00µs |  <0.1% → 0.0% |       3.0µs → 0ms |         2 |     1.5µs → 0ms |      2.0µs → 0ms | `EphemeronTableUpdatingItem::Process`           |
|  -16.7% |  -1.00µs |         <0.1% |     6.0µs → 5.0µs |     6 → 3 |   1.0µs → 1.7µs |    3.0µs → 2.0µs | `Major concurrent marking started`              |
|  -25.0% |  -1.00µs |         <0.1% |     4.0µs → 3.0µs |         2 |   2.0µs → 1.5µs |            3.0µs | `PageEvacuationJob started`                     |

##### Garbage collection pause

| Change |     Delta |             % |             Time |     Count |            Mean |              Max | Span                                                   |
| -----: | --------: | ------------: | ---------------: | --------: | --------------: | ---------------: | ------------------------------------------------------ |
| -69.6% |   -2.853s | 30.8% → 17.1% |    4.10s → 1.25s |       358 |  11.5ms → 3.5ms | 164.5ms → 25.7ms | `MinorGC`                                              |
| -70.0% |   -2.773s | 29.8% → 16.3% |    3.96s → 1.19s |       358 |  11.1ms → 3.3ms | 164.5ms → 25.1ms | `V8.GCScavenger`                                       |
| -65.2% |   -2.071s | 23.9% → 15.1% |    3.18s → 1.10s |       358 |   8.9ms → 3.1ms | 147.9ms → 20.4ms | `V8.GC_SCAVENGER`                                      |
| -65.0% |   -2.012s | 23.3% → 14.8% |    3.09s → 1.08s |       358 |   8.6ms → 3.0ms | 131.8ms → 20.4ms | `V8.GC_SCAVENGER_SCAVENGE`                             |
| -68.1% |   -1.668s | 18.4% → 10.7% |  2.45s → 780.1ms |       358 |   6.8ms → 2.2ms |  98.1ms → 19.8ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`              |
| -55.5% | -724.84ms |   9.8% → 7.9% |  1.31s → 580.8ms | 373 → 389 |   3.5ms → 1.5ms |  73.1ms → 18.6ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`                    |
| -91.6% | -634.64ms |   5.2% → 0.8% | 692.8ms → 58.2ms |       363 |   1.9ms → 0.2ms |   46.1ms → 9.4ms | `V8.GC_TIME_TO_SAFEPOINT`                              |
| -82.3% |  -48.77ms |   0.4% → 0.1% |  59.3ms → 10.5ms | 920 → 299 |  0.1ms → 35.1µs |   31.3ms → 2.9ms | `V8.GCIncrementalMarking`                              |
| -83.3% |  -47.67ms |   0.4% → 0.1% |   57.2ms → 9.5ms | 920 → 299 |  0.1ms → 31.9µs |   31.3ms → 2.9ms | `V8.GC_MC_INCREMENTAL`                                 |
| -86.1% |  -42.04ms |   0.4% → 0.1% |   48.8ms → 6.8ms |       358 |  0.1ms → 19.0µs |   33.0ms → 0.2ms | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`                  |
| -47.6% |  -22.74ms |   0.4% → 0.3% |  47.8ms → 25.0ms |         2 | 23.9ms → 12.5ms |  38.2ms → 15.8ms | `V8.GCFinalizeMC`                                      |
| -47.4% |  -22.73ms |   0.4% → 0.3% |  47.9ms → 25.2ms |         2 | 24.0ms → 12.6ms |  38.2ms → 15.8ms | `MajorGC`                                              |
| -47.5% |  -22.60ms |   0.4% → 0.3% |  47.6ms → 25.0ms |         2 | 23.8ms → 12.5ms |  38.0ms → 15.7ms | `V8.GC_MARK_COMPACTOR`                                 |
| -86.1% |  -21.27ms |  0.2% → <0.1% |   24.7ms → 3.4ms |         4 |   6.2ms → 0.9ms |   16.8ms → 2.0ms | `V8.GC_MC_EVACUATE`                                    |
| -95.8% |  -19.39ms |  0.2% → <0.1% |   20.2ms → 0.8ms |       358 |   0.1ms → 2.4µs |  18.5ms → 12.0µs | `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_PROCESS` |
| -86.4% |  -17.23ms |  0.2% → <0.1% |   19.9ms → 2.7ms |       360 |   0.1ms → 7.5µs |   16.1ms → 0.1ms | `V8.GC_HEAP_EPILOGUE_SAFEPOINT`                        |
| -89.0% |  -14.02ms |  0.1% → <0.1% |   15.8ms → 1.7ms |         2 |   7.9ms → 0.9ms |   14.4ms → 0.9ms | `V8.GC_MC_CLEAR`                                       |
| -92.3% |  -13.59ms |  0.1% → <0.1% |   14.7ms → 1.1ms |         2 |   7.4ms → 0.6ms |   14.0ms → 0.7ms | `V8.GC_MC_CLEAR_JOIN_JOB`                              |
| -91.9% |  -12.63ms |  0.1% → <0.1% |   13.7ms → 1.1ms |         2 |   6.9ms → 0.6ms |   12.5ms → 0.6ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS`                    |
| -95.4% |  -12.12ms |  0.1% → <0.1% |   12.7ms → 0.6ms |         2 |   6.4ms → 0.3ms |   11.9ms → 0.3ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_TO_NEW_ROOTS`       |

##### Script

| Change |     Delta |           % |              Time |         Count |           Mean |             Max | Span                                       |
| -----: | --------: | ----------: | ----------------: | ------------: | -------------: | --------------: | ------------------------------------------ |
| -60.5% | -220.63ms | 2.7% → 2.0% | 364.6ms → 144.0ms | 2,110 → 2,506 |  0.2ms → 0.1ms | 38.2ms → 15.9ms | `V8.StackGuard`                            |
| -55.3% | -157.29ms | 2.1% → 1.7% | 284.5ms → 127.2ms | 2,122 → 2,524 |          0.1ms | 38.2ms → 15.9ms | `V8.HandleInterrupts`                      |
| -60.8% |  -19.37ms |        0.2% |   31.8ms → 12.5ms |     525 → 535 | 0.1ms → 23.3µs |  24.2ms → 3.0ms | `V8.BytecodeBudgetInterruptWithStackCheck` |
| -22.0% |  -18.01ms | 0.6% → 0.9% |   81.8ms → 63.8ms | 7,859 → 7,319 | 10.4µs → 8.7µs |   5.6ms → 3.7ms | `V8.BytecodeBudgetInterrupt`               |

##### I/O

| Change |    Delta |           % |            Time |           Count |            Mean |             Max | Span               |
| -----: | -------: | ----------: | --------------: | --------------: | --------------: | --------------: | ------------------ |
| -71.4% | -51.14ms | 0.5% → 0.3% | 71.6ms → 20.5ms |   1,415 → 1,487 |  0.1ms → 13.8µs |   5.1ms → 6.7ms | `fs.sync.read`     |
| -43.7% | -38.93ms |        0.7% | 89.1ms → 50.2ms |   1,415 → 1,488 |  0.1ms → 33.7µs |  11.9ms → 0.2ms | `fs.sync.open`     |
|  -8.7% |  -4.28ms | 0.4% → 0.6% | 49.0ms → 44.7ms | 12,577 → 13,276 |   3.9µs → 3.4µs |   5.3ms → 3.2ms | `fs.sync.stat`     |
|  -9.7% |  -0.37ms |       <0.1% |   3.8ms → 3.5ms |   1,415 → 1,487 |   2.7µs → 2.3µs | 37.0µs → 24.0µs | `fs.sync.close`    |
|  -3.5% |  -0.24ms |        0.1% |   6.8ms → 6.5ms |       279 → 280 | 24.2µs → 23.3µs |           0.1ms | `fs.sync.realpath` |
|  -3.4% |  -0.06ms |       <0.1% |   1.7ms → 1.6ms |              28 |           0.1ms |           0.1ms | `fs.sync.readdir`  |
|  -1.0% | -25.00µs |       <0.1% |           2.6ms |   1,414 → 1,487 |   1.9µs → 1.8µs | 31.0µs → 13.0µs | `fs.sync.fstat`    |
| -16.7% |  -1.00µs |       <0.1% |   6.0µs → 5.0µs |               1 |   6.0µs → 5.0µs |   6.0µs → 5.0µs | `fs.sync.readlink` |

#### Attribute values

Attribute values with the largest change in contribution to each span's total time.

##### `V8.GCIncrementalMarkingStart`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Attribute | Value              |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | --------- | ------------------ |
| +278.1% | +2.23ms | 100.0% | 0.8ms → 3.0ms |     2 | 0.4ms → 1.5ms | 0.6ms → 2.8ms | `reason`  | `allocation limit` |

##### `MinorGC`

| Change |   Delta |      % |          Time | Count |           Mean |              Max | Attribute | Value                |
| -----: | ------: | -----: | ------------: | ----: | -------------: | ---------------: | --------- | -------------------- |
| -69.6% | -2.853s | 100.0% | 4.10s → 1.25s |   358 | 11.5ms → 3.5ms | 164.5ms → 25.7ms | `cause`   | `allocation failure` |

##### `MajorGC`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Attribute | Value                                          |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | --------- | ---------------------------------------------- |
| -47.4% | -22.73ms | 100.0% | 47.9ms → 25.2ms |     2 | 24.0ms → 12.6ms | 38.2ms → 15.8ms | `cause`   | `finalize incremental marking via stack guard` |

##### `FullEvacuator::RawEvacuatePage`

| Change |   Delta |             % |          Time |   Count |          Mean |           Max | Attribute         | Value                |
| -----: | ------: | ------------: | ------------: | ------: | ------------: | ------------: | ----------------- | -------------------- |
| -44.1% | -3.42ms | 92.9% → 94.4% | 7.8ms → 4.3ms | 51 → 29 | 0.2ms → 0.1ms | 0.5ms → 0.8ms | `evacuation_mode` | `page-new-to-old`    |
| -56.2% | -0.33ms |   7.1% → 5.6% | 0.6ms → 0.3ms |   5 → 2 |         0.1ms |         0.2ms | `evacuation_mode` | `objects-new-to-old` |

#### Attribute amounts

Attribute amounts of each span with the largest relative change.

##### `MinorGC`

|      % |          Time | Count | Attribute   | Change |      Delta |               Total |     Mean |      Max |
| -----: | ------------: | ----: | ----------- | -----: | ---------: | ------------------: | -------: | -------: |
| 100.0% | 4.10s → 1.25s |   358 | `reclaimed` |  -0.2% | -6.894 MiB | 4.12 GiB → 4.11 GiB | 11.8 MiB | 15.6 MiB |

##### `MajorGC`

|      % |            Time | Count | Attribute   | Change |      Delta |               Total |                Mean |               Max |
| -----: | --------------: | ----: | ----------- | -----: | ---------: | ------------------: | ------------------: | ----------------: |
| 100.0% | 47.9ms → 25.2ms |     2 | `reclaimed` | +11.0% | +1.427 MiB | 12.9 MiB → 14.3 MiB | 6.46 MiB → 7.17 MiB | 10.9 MiB → 12 MiB |

#### Threads

Threads with the largest change in contribution to each span's total time.

##### `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL`

| Change |    Delta |      % |              Time |       Count |          Mean |           Max | Thread                 |
| -----: | -------: | -----: | ----------------: | ----------: | ------------: | ------------: | ---------------------- |
| +12.5% | +87.63ms | 100.0% | 700.5ms → 788.1ms | 799 → 1,106 | 0.9ms → 0.7ms | 9.8ms → 6.6ms | `PlatformWorkerThread` |

##### `V8.GC_MC_MARK`

|  Change |   Delta |      % |           Time | Count |          Mean |            Max | Thread                 |
| ------: | ------: | -----: | -------------: | ----: | ------------: | -------------: | ---------------------- |
| +125.8% | +7.07ms | 100.0% | 5.6ms → 12.7ms |     2 | 2.8ms → 6.3ms | 5.2ms → 11.0ms | `JavaScriptMainThread` |

##### `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`

|  Change |   Delta |      % |           Time | Count |          Mean |            Max | Thread                 |
| ------: | ------: | -----: | -------------: | ----: | ------------: | -------------: | ---------------------- |
| +132.4% | +6.59ms | 100.0% | 5.0ms → 11.6ms |     2 | 2.5ms → 5.8ms | 4.9ms → 10.7ms | `JavaScriptMainThread` |

##### `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL_JOIN`

|  Change |   Delta |      % |           Time | Count |          Mean |            Max | Thread                 |
| ------: | ------: | -----: | -------------: | ----: | ------------: | -------------: | ---------------------- |
| +133.9% | +6.51ms | 100.0% | 4.9ms → 11.4ms |     2 | 2.4ms → 5.7ms | 4.8ms → 10.7ms | `JavaScriptMainThread` |

##### `V8.GC_HEAP_PROLOGUE_SAFEPOINT`

|  Change |   Delta |      % |          Time | Count |           Mean |           Max | Thread                 |
| ------: | ------: | -----: | ------------: | ----: | -------------: | ------------: | ---------------------- |
| +174.9% | +5.88ms | 100.0% | 3.4ms → 9.2ms |   360 | 9.3µs → 25.7µs | 1.5ms → 6.7ms | `JavaScriptMainThread` |

##### `V8.GC_HEAP_EMBEDDER_TRACING_EPILOGUE`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread                 |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------------------- |
| +893.7% | +5.41ms | 100.0% | 0.6ms → 6.0ms |     2 | 0.3ms → 3.0ms | 0.6ms → 4.5ms | `JavaScriptMainThread` |

##### `V8.GC_MC_BACKGROUND_EVACUATE_COPY`

| Change |   Delta |             % |        Time | Count |        Mean |         Max | Thread                 |
| -----: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ---------------------- |
|    new | +3.70ms | 0.0% → 100.0% | 0ms → 3.7ms | 0 → 4 | 0ms → 0.9ms | 0ms → 1.0ms | `PlatformWorkerThread` |

##### `V8.GC_MC_MARK_ROOTS`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread                 |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------------------- |
| +662.3% | +2.46ms | 100.0% | 0.4ms → 2.8ms |     6 | 0.1ms → 0.5ms | 0.1ms → 2.4ms | `JavaScriptMainThread` |

##### `V8.GC_MC_INCREMENTAL_START`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread                 |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------------------- |
| +279.9% | +2.23ms | 100.0% | 0.8ms → 3.0ms |     2 | 0.4ms → 1.5ms | 0.6ms → 2.8ms | `JavaScriptMainThread` |

##### `V8.GCIncrementalMarkingStart`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread                 |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------------------- |
| +278.1% | +2.23ms | 100.0% | 0.8ms → 3.0ms |     2 | 0.4ms → 1.5ms | 0.6ms → 2.8ms | `JavaScriptMainThread` |

##### `V8.GC_MC_BACKGROUND_SWEEPING`

| Change |   Delta |      % |            Time |  Count |          Mean |            Max | Thread                 |
| -----: | ------: | -----: | --------------: | -----: | ------------: | -------------: | ---------------------- |
|  +2.3% | +0.95ms | 100.0% | 41.3ms → 42.3ms | 7 → 11 | 5.9ms → 3.8ms | 9.4ms → 10.1ms | `PlatformWorkerThread` |

##### `V8.GC_MC_PROLOGUE`

|   Change |   Delta |      % |           Time | Count |           Mean |            Max | Thread                 |
| -------: | ------: | -----: | -------------: | ----: | -------------: | -------------: | ---------------------- |
| +1943.8% | +0.62ms | 100.0% | 32.0µs → 0.7ms |     2 | 16.0µs → 0.3ms | 17.0µs → 0.6ms | `JavaScriptMainThread` |

##### `V8.GC_MINOR_MS_FINISH_SWEEP_ARRAY_BUFFERS`

|  Change |   Delta |      % |          Time |   Count |           Mean |            Max | Thread                 |
| ------: | ------: | -----: | ------------: | ------: | -------------: | -------------: | ---------------------- |
| +190.2% | +0.62ms | 100.0% | 0.3ms → 0.9ms | 53 → 55 | 6.2µs → 17.2µs | 25.0µs → 0.6ms | `JavaScriptMainThread` |

##### `V8.GC_SCAVENGER_SWEEP_ARRAY_BUFFERS`

| Change |   Delta |      % |          Time | Count |          Mean |            Max | Thread                 |
| -----: | ------: | -----: | ------------: | ----: | ------------: | -------------: | ---------------------- |
| +51.0% | +0.52ms | 100.0% | 1.0ms → 1.5ms |   358 | 2.8µs → 4.3µs | 48.0µs → 0.6ms | `JavaScriptMainThread` |

##### `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING`

| Change |   Delta |      % |  Time | Count |            Mean |            Max | Thread                 |
| -----: | ------: | -----: | ----: | ----: | --------------: | -------------: | ---------------------- |
| +87.0% | +0.06ms | 100.0% | 0.1ms |     6 | 11.5µs → 21.5µs | 33.0µs → 0.1ms | `JavaScriptMainThread` |

##### `V8.GCDeoptMarkedAllocationSites`

| Change |    Delta |      % |          Time |   Count |  Mean |           Max | Thread                 |
| -----: | -------: | -----: | ------------: | ------: | ----: | ------------: | ---------------------- |
|  +1.9% | +35.00µs | 100.0% | 1.8ms → 1.9ms | 26 → 25 | 0.1ms | 0.2ms → 0.6ms | `JavaScriptMainThread` |

##### `V8.GC_MC_MARK_RETAIN_MAPS`

| Change |    Delta |      % |            Time | Count |           Mean |             Max | Thread                 |
| -----: | -------: | -----: | --------------: | ----: | -------------: | --------------: | ---------------------- |
| +84.6% | +11.00µs | 100.0% | 13.0µs → 24.0µs |     2 | 6.5µs → 12.0µs | 11.0µs → 22.0µs | `JavaScriptMainThread` |

##### `fs.sync.lstat`

| Change |    Delta |      % |  Time | Count |          Mean |            Max | Thread                 |
| -----: | -------: | -----: | ----: | ----: | ------------: | -------------: | ---------------------- |
| +14.3% | +10.00µs | 100.0% | 0.1ms |    18 | 3.9µs → 4.4µs | 9.0µs → 10.0µs | `JavaScriptMainThread` |

##### `V8.GC_MC_MARK_EMBEDDER_TRACING`

| Change |   Delta |      % |            Time | Count |          Mean |           Max | Thread                 |
| -----: | ------: | -----: | --------------: | ----: | ------------: | ------------: | ---------------------- |
| +53.3% | +8.00µs | 100.0% | 15.0µs → 23.0µs |     6 | 2.5µs → 3.8µs | 6.0µs → 9.0µs | `JavaScriptMainThread` |

##### `V8.GC_MC_CLEAR_WEAK_COLLECTIONS`

|  Change |   Delta |      % |           Time | Count |          Mean |            Max | Thread                 |
| ------: | ------: | -----: | -------------: | ----: | ------------: | -------------: | ---------------------- |
| +100.0% | +6.00µs | 100.0% | 6.0µs → 12.0µs |     2 | 3.0µs → 6.0µs | 4.0µs → 10.0µs | `JavaScriptMainThread` |

##### `Parallel scavenge started`

| Change |   Delta |      % |  Time | Count |  Mean |    Max | Thread                 |
| -----: | ------: | -----: | ----: | ----: | ----: | -----: | ---------------------- |
|  +0.8% | +3.00µs | 100.0% | 0.4ms |   358 | 1.0µs | 12.0µs | `JavaScriptMainThread` |

##### `V8.GC_MC_MARK_EMBEDDER_PROLOGUE`

| Change |   Delta |      % |            Time | Count |          Mean |           Max | Thread                 |
| -----: | ------: | -----: | --------------: | ----: | ------------: | ------------: | ---------------------- |
| +26.1% | +6.00µs | 100.0% | 23.0µs → 29.0µs |     4 | 5.8µs → 7.3µs | 7.0µs → 8.0µs | `JavaScriptMainThread` |

##### `V8.GC_MC_FINISH_SWEEP_ARRAY_BUFFERS`

| Change |   Delta |      % |           Time | Count |          Mean |           Max | Thread                 |
| -----: | ------: | -----: | -------------: | ----: | ------------: | ------------: | ---------------------- |
| +57.1% | +4.00µs | 100.0% | 7.0µs → 11.0µs |     2 | 3.5µs → 5.5µs | 5.0µs → 7.0µs | `JavaScriptMainThread` |

##### `V8.GC_MC_MARK_CLIENT_HEAPS`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread                 |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------------------- |
| +200.0% | +2.00µs | 100.0% | 1.0µs → 3.0µs |     2 | 0.5µs → 1.5µs | 1.0µs → 2.0µs | `JavaScriptMainThread` |

##### `V8.GC_MC_SWEEP_START_JOBS`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread                 |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------------------- |
| +28.6% | +2.00µs | 100.0% | 7.0µs → 9.0µs |     2 | 3.5µs → 4.5µs | 4.0µs → 5.0µs | `JavaScriptMainThread` |

##### `V8.GC_MC_MARK_FINISH_INCREMENTAL`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread                 |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------------------- |
| +40.0% | +2.00µs | 100.0% | 5.0µs → 7.0µs |     2 | 2.5µs → 3.5µs | 3.0µs → 5.0µs | `JavaScriptMainThread` |

##### `V8.GC_MC_MARK_FULL_CLOSURE`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Thread                 |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ---------------------- |
|  +8.0% | +2.00µs | 100.0% | 25.0µs → 27.0µs |     2 | 12.5µs → 13.5µs | 15.0µs → 14.0µs | `JavaScriptMainThread` |

##### `V8.GC_BACKGROUND_UNPARK`

| Change |   Delta |      % |            Time |     Count |           Mean |              Max | Thread                 |
| -----: | ------: | -----: | --------------: | --------: | -------------: | ---------------: | ---------------------- |
| -76.9% | -3.154s | 100.0% | 4.10s → 947.3ms | 236 → 209 | 17.4ms → 4.5ms | 166.8ms → 24.1ms | `PlatformWorkerThread` |

##### `V8.GC_BACKGROUND_SAFEPOINT`

| Change |   Delta |      % |            Time |     Count |           Mean |              Max | Thread                 |
| -----: | ------: | -----: | --------------: | --------: | -------------: | ---------------: | ---------------------- |
| -79.4% | -2.882s | 100.0% | 3.63s → 748.9ms | 165 → 126 | 22.0ms → 5.9ms | 166.8ms → 28.7ms | `PlatformWorkerThread` |

##### `MinorGC`

| Change |   Delta |      % |          Time | Count |           Mean |              Max | Thread                 |
| -----: | ------: | -----: | ------------: | ----: | -------------: | ---------------: | ---------------------- |
| -69.6% | -2.853s | 100.0% | 4.10s → 1.25s |   358 | 11.5ms → 3.5ms | 164.5ms → 25.7ms | `JavaScriptMainThread` |

##### `V8.GCScavenger`

| Change |   Delta |      % |          Time | Count |           Mean |              Max | Thread                 |
| -----: | ------: | -----: | ------------: | ----: | -------------: | ---------------: | ---------------------- |
| -70.0% | -2.773s | 100.0% | 3.96s → 1.19s |   358 | 11.1ms → 3.3ms | 164.5ms → 25.1ms | `JavaScriptMainThread` |

##### `V8.GC_SCAVENGER`

| Change |   Delta |      % |          Time | Count |          Mean |              Max | Thread                 |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ---------------: | ---------------------- |
| -65.2% | -2.071s | 100.0% | 3.18s → 1.10s |   358 | 8.9ms → 3.1ms | 147.9ms → 20.4ms | `JavaScriptMainThread` |

##### `V8.GC_SCAVENGER_SCAVENGE`

| Change |   Delta |      % |          Time | Count |          Mean |              Max | Thread                 |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ---------------: | ---------------------- |
| -65.0% | -2.012s | 100.0% | 3.09s → 1.08s |   358 | 8.6ms → 3.0ms | 131.8ms → 20.4ms | `JavaScriptMainThread` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`

| Change |   Delta |      % |            Time | Count |          Mean |             Max | Thread                 |
| -----: | ------: | -----: | --------------: | ----: | ------------: | --------------: | ---------------------- |
| -68.1% | -1.668s | 100.0% | 2.45s → 780.1ms |   358 | 6.8ms → 2.2ms | 98.1ms → 19.8ms | `JavaScriptMainThread` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`

| Change |     Delta |      % |            Time |     Count |          Mean |             Max | Thread                 |
| -----: | --------: | -----: | --------------: | --------: | ------------: | --------------: | ---------------------- |
| -55.5% | -724.84ms | 100.0% | 1.31s → 580.8ms | 373 → 389 | 3.5ms → 1.5ms | 73.1ms → 18.6ms | `JavaScriptMainThread` |

##### `V8.GC_TIME_TO_SAFEPOINT`

| Change |     Delta |      % |             Time | Count |          Mean |            Max | Thread                 |
| -----: | --------: | -----: | ---------------: | ----: | ------------: | -------------: | ---------------------- |
| -91.6% | -634.64ms | 100.0% | 692.8ms → 58.2ms |   363 | 1.9ms → 0.2ms | 46.1ms → 9.4ms | `JavaScriptMainThread` |

##### `V8.StackGuard`

| Change |     Delta |      % |              Time |         Count |          Mean |             Max | Thread                 |
| -----: | --------: | -----: | ----------------: | ------------: | ------------: | --------------: | ---------------------- |
| -60.5% | -220.63ms | 100.0% | 364.6ms → 144.0ms | 2,110 → 2,506 | 0.2ms → 0.1ms | 38.2ms → 15.9ms | `JavaScriptMainThread` |

##### `V8.HandleInterrupts`

| Change |     Delta |      % |              Time |         Count |  Mean |             Max | Thread                 |
| -----: | --------: | -----: | ----------------: | ------------: | ----: | --------------: | ---------------------- |
| -55.3% | -157.29ms | 100.0% | 284.5ms → 127.2ms | 2,122 → 2,524 | 0.1ms | 38.2ms → 15.9ms | `JavaScriptMainThread` |

##### `V8.GC_MC_BACKGROUND_MARKING`

| Change |    Delta |      % |              Time |   Count |            Mean |             Max | Thread                 |
| -----: | -------: | -----: | ----------------: | ------: | --------------: | --------------: | ---------------------- |
| -16.2% | -74.88ms | 100.0% | 462.3ms → 387.4ms | 26 → 15 | 17.8ms → 25.8ms | 56.5ms → 82.0ms | `PlatformWorkerThread` |

##### `fs.sync.read`

| Change |    Delta |      % |            Time |         Count |           Mean |           Max | Thread                 |
| -----: | -------: | -----: | --------------: | ------------: | -------------: | ------------: | ---------------------- |
| -71.4% | -51.14ms | 100.0% | 71.6ms → 20.5ms | 1,415 → 1,487 | 0.1ms → 13.8µs | 5.1ms → 6.7ms | `JavaScriptMainThread` |

##### `V8.GCIncrementalMarking`

| Change |    Delta |      % |            Time |     Count |           Mean |            Max | Thread                 |
| -----: | -------: | -----: | --------------: | --------: | -------------: | -------------: | ---------------------- |
| -82.3% | -48.77ms | 100.0% | 59.3ms → 10.5ms | 920 → 299 | 0.1ms → 35.1µs | 31.3ms → 2.9ms | `JavaScriptMainThread` |

##### `V8.GC_MC_INCREMENTAL`

| Change |    Delta |      % |           Time |     Count |           Mean |            Max | Thread                 |
| -----: | -------: | -----: | -------------: | --------: | -------------: | -------------: | ---------------------- |
| -83.3% | -47.67ms | 100.0% | 57.2ms → 9.5ms | 920 → 299 | 0.1ms → 31.9µs | 31.3ms → 2.9ms | `JavaScriptMainThread` |

##### `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`

| Change |    Delta |      % |           Time | Count |           Mean |            Max | Thread                 |
| -----: | -------: | -----: | -------------: | ----: | -------------: | -------------: | ---------------------- |
| -86.1% | -42.04ms | 100.0% | 48.8ms → 6.8ms |   358 | 0.1ms → 19.0µs | 33.0ms → 0.2ms | `JavaScriptMainThread` |

##### `fs.sync.open`

| Change |    Delta |      % |            Time |         Count |           Mean |            Max | Thread                 |
| -----: | -------: | -----: | --------------: | ------------: | -------------: | -------------: | ---------------------- |
| -43.7% | -38.93ms | 100.0% | 89.1ms → 50.2ms | 1,415 → 1,488 | 0.1ms → 33.7µs | 11.9ms → 0.2ms | `JavaScriptMainThread` |

##### `Major concurrent marking rescheduled`

| Change |    Delta |      % |           Time |     Count |           Mean |            Max | Thread                 |
| -----: | -------: | -----: | -------------: | --------: | -------------: | -------------: | ---------------------- |
| -99.2% | -31.70ms | 100.0% | 32.0ms → 0.3ms | 922 → 301 | 34.7µs → 0.9µs | 31.2ms → 5.0µs | `JavaScriptMainThread` |

##### `V8.GCFinalizeMC`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Thread                 |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | ---------------------- |
| -47.6% | -22.74ms | 100.0% | 47.8ms → 25.0ms |     2 | 23.9ms → 12.5ms | 38.2ms → 15.8ms | `JavaScriptMainThread` |

##### `MajorGC`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Thread                 |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | ---------------------- |
| -47.4% | -22.73ms | 100.0% | 47.9ms → 25.2ms |     2 | 24.0ms → 12.6ms | 38.2ms → 15.8ms | `JavaScriptMainThread` |

##### `V8.GCHandleGCRequest`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Thread                 |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | ---------------------- |
| -47.4% | -22.73ms | 100.0% | 47.9ms → 25.2ms |     2 | 24.0ms → 12.6ms | 38.2ms → 15.9ms | `JavaScriptMainThread` |

##### `MarkCompactCollector::EvacuatePagesInParallel`

| Change |   Delta |      % |           Time | Count |          Mean |           Max | Thread                 |
| -----: | ------: | -----: | -------------: | ----: | ------------: | ------------: | ---------------------- |
| -82.1% | -8.18ms | 100.0% | 10.0ms → 1.8ms |     2 | 5.0ms → 0.9ms | 5.8ms → 1.4ms | `JavaScriptMainThread` |

##### `Evacuator::EvacuatePage`

| Change |   Delta |              % |          Time |  Count |          Mean |           Max | Thread                 |
| -----: | ------: | -------------: | ------------: | -----: | ------------: | ------------: | ---------------------- |
| -87.6% | -7.45ms | 100.0% → 22.5% | 8.5ms → 1.1ms | 56 → 4 | 0.2ms → 0.3ms | 0.5ms → 0.8ms | `JavaScriptMainThread` |
|    new | +3.63ms |   0.0% → 77.5% |   0ms → 3.6ms | 0 → 27 |   0ms → 0.1ms |   0ms → 0.3ms | `PlatformWorkerThread` |

##### `FullEvacuator::RawEvacuatePage`

| Change |   Delta |              % |          Time |  Count |          Mean |           Max | Thread                 |
| -----: | ------: | -------------: | ------------: | -----: | ------------: | ------------: | ---------------------- |
| -87.5% | -7.32ms | 100.0% → 22.7% | 8.4ms → 1.0ms | 56 → 4 | 0.1ms → 0.3ms | 0.5ms → 0.8ms | `JavaScriptMainThread` |
|    new | +3.56ms |   0.0% → 77.3% |   0ms → 3.6ms | 0 → 27 |   0ms → 0.1ms |   0ms → 0.3ms | `PlatformWorkerThread` |

##### `LiveObjectVisitor::VisitMarkedObjectsNoFail`

| Change |   Delta |              % |          Time |  Count |          Mean |           Max | Thread                 |
| -----: | ------: | -------------: | ------------: | -----: | ------------: | ------------: | ---------------------- |
| -87.4% | -7.15ms | 100.0% → 22.9% | 8.2ms → 1.0ms | 56 → 4 | 0.1ms → 0.3ms | 0.5ms → 0.8ms | `JavaScriptMainThread` |
|    new | +3.48ms |   0.0% → 77.1% |   0ms → 3.5ms | 0 → 27 |   0ms → 0.1ms |   0ms → 0.3ms | `PlatformWorkerThread` |

##### `V8.GC_BACKGROUND_FULL_ARRAY_BUFFER_SWEEP`

| Change |   Delta |      % |           Time | Count |           Mean |            Max | Thread                 |
| -----: | ------: | -----: | -------------: | ----: | -------------: | -------------: | ---------------------- |
| -95.9% | -0.71ms | 100.0% | 0.7ms → 30.0µs |     2 | 0.4ms → 15.0µs | 0.7ms → 24.0µs | `PlatformWorkerThread` |

##### `RememberedSetUpdatingItem::Process`

| Change |   Delta |      % |          Time |   Count |          Mean |             Max | Thread                 |
| -----: | ------: | -----: | ------------: | ------: | ------------: | --------------: | ---------------------- |
| -59.5% | -0.20ms | 100.0% | 0.3ms → 0.1ms | 86 → 66 | 3.9µs → 2.1µs | 32.0µs → 13.0µs | `JavaScriptMainThread` |

##### `ConcurrentMarking::RunMajor Preempted`

|  Change |   Delta |             % |        Time |  Count |         Mean |          Max | Thread                 |
| ------: | ------: | ------------: | ----------: | -----: | -----------: | -----------: | ---------------------- |
| removed | -0.15ms | 100.0% → 0.0% | 0.2ms → 0ms | 12 → 0 | 12.5µs → 0ms | 28.0µs → 0ms | `PlatformWorkerThread` |

##### `V8.GC_BACKGROUND_YOUNG_ARRAY_BUFFER_SWEEP`

| Change |   Delta |      % |          Time |   Count |           Mean |            Max | Thread                 |
| -----: | ------: | -----: | ------------: | ------: | -------------: | -------------: | ---------------------- |
| -22.1% | -0.14ms | 100.0% | 0.6ms → 0.5ms | 51 → 53 | 12.7µs → 9.5µs | 0.1ms → 26.0µs | `PlatformWorkerThread` |

##### `V8.GC_MINOR_MS_BACKGROUND_SWEEPING`

| Change |   Delta |      % |          Time |   Count |          Mean |             Max | Thread                 |
| -----: | ------: | -----: | ------------: | ------: | ------------: | --------------: | ---------------------- |
| -20.2% | -0.08ms | 100.0% | 0.4ms → 0.3ms | 51 → 53 | 8.0µs → 6.1µs | 24.0µs → 33.0µs | `PlatformWorkerThread` |

##### `Major concurrent marking paused`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Thread                 |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | ---------------------- |
| -69.4% | -34.00µs | 100.0% | 49.0µs → 15.0µs | 4 → 1 | 12.3µs → 15.0µs | 26.0µs → 15.0µs | `JavaScriptMainThread` |

##### `Major concurrent marking resumed`

| Change |    Delta |      % |           Time | Count |          Mean |            Max | Thread                 |
| -----: | -------: | -----: | -------------: | ----: | ------------: | -------------: | ---------------------- |
| -88.5% | -23.00µs | 100.0% | 26.0µs → 3.0µs | 4 → 1 | 6.5µs → 3.0µs | 24.0µs → 3.0µs | `JavaScriptMainThread` |

##### `PointersUpdatingJob started`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread                 |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------------------- |
| -66.7% | -4.00µs | 100.0% | 6.0µs → 2.0µs |     2 | 3.0µs → 1.0µs | 4.0µs → 1.0µs | `JavaScriptMainThread` |

##### `EphemeronTableUpdatingItem::Process`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Thread                 |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ---------------------- |
| removed | -3.00µs | 100.0% → 0.0% | 3.0µs → 0ms |     2 | 1.5µs → 0ms | 2.0µs → 0ms | `JavaScriptMainThread` |

##### `Major concurrent marking started`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread                 |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------------------- |
| -16.7% | -1.00µs | 100.0% | 6.0µs → 5.0µs | 6 → 3 | 1.0µs → 1.7µs | 3.0µs → 2.0µs | `JavaScriptMainThread` |

##### `PageEvacuationJob started`

| Change |   Delta |      % |          Time | Count |          Mean |   Max | Thread                 |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ----: | ---------------------- |
| -25.0% | -1.00µs | 100.0% | 4.0µs → 3.0µs |     2 | 2.0µs → 1.5µs | 3.0µs | `JavaScriptMainThread` |

##### `V8.GC_MARK_COMPACTOR`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Thread                 |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | ---------------------- |
| -47.5% | -22.60ms | 100.0% | 47.6ms → 25.0ms |     2 | 23.8ms → 12.5ms | 38.0ms → 15.7ms | `JavaScriptMainThread` |

##### `V8.GC_MC_EVACUATE`

| Change |    Delta |      % |           Time | Count |          Mean |            Max | Thread                 |
| -----: | -------: | -----: | -------------: | ----: | ------------: | -------------: | ---------------------- |
| -86.1% | -21.27ms | 100.0% | 24.7ms → 3.4ms |     4 | 6.2ms → 0.9ms | 16.8ms → 2.0ms | `JavaScriptMainThread` |

##### `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_PROCESS`

| Change |    Delta |      % |           Time | Count |          Mean |             Max | Thread                 |
| -----: | -------: | -----: | -------------: | ----: | ------------: | --------------: | ---------------------- |
| -95.8% | -19.39ms | 100.0% | 20.2ms → 0.8ms |   358 | 0.1ms → 2.4µs | 18.5ms → 12.0µs | `JavaScriptMainThread` |

##### `V8.GC_HEAP_EPILOGUE_SAFEPOINT`

| Change |    Delta |      % |           Time | Count |          Mean |            Max | Thread                 |
| -----: | -------: | -----: | -------------: | ----: | ------------: | -------------: | ---------------------- |
| -86.4% | -17.23ms | 100.0% | 19.9ms → 2.7ms |   360 | 0.1ms → 7.5µs | 16.1ms → 0.1ms | `JavaScriptMainThread` |

##### `V8.GC_MC_CLEAR`

| Change |    Delta |      % |           Time | Count |          Mean |            Max | Thread                 |
| -----: | -------: | -----: | -------------: | ----: | ------------: | -------------: | ---------------------- |
| -89.0% | -14.02ms | 100.0% | 15.8ms → 1.7ms |     2 | 7.9ms → 0.9ms | 14.4ms → 0.9ms | `JavaScriptMainThread` |

##### `V8.GC_MC_CLEAR_JOIN_JOB`

| Change |    Delta |      % |           Time | Count |          Mean |            Max | Thread                 |
| -----: | -------: | -----: | -------------: | ----: | ------------: | -------------: | ---------------------- |
| -92.3% | -13.59ms | 100.0% | 14.7ms → 1.1ms |     2 | 7.4ms → 0.6ms | 14.0ms → 0.7ms | `JavaScriptMainThread` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS`

| Change |    Delta |      % |           Time | Count |          Mean |            Max | Thread                 |
| -----: | -------: | -----: | -------------: | ----: | ------------: | -------------: | ---------------------- |
| -91.9% | -12.63ms | 100.0% | 13.7ms → 1.1ms |     2 | 6.9ms → 0.6ms | 12.5ms → 0.6ms | `JavaScriptMainThread` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS_TO_NEW_ROOTS`

| Change |    Delta |      % |           Time | Count |          Mean |            Max | Thread                 |
| -----: | -------: | -----: | -------------: | ----: | ------------: | -------------: | ---------------------- |
| -95.4% | -12.12ms | 100.0% | 12.7ms → 0.6ms |     2 | 6.4ms → 0.3ms | 11.9ms → 0.3ms | `JavaScriptMainThread` |

##### `V8.BytecodeBudgetInterruptWithStackCheck`

| Change |    Delta |      % |            Time |     Count |           Mean |            Max | Thread                 |
| -----: | -------: | -----: | --------------: | --------: | -------------: | -------------: | ---------------------- |
| -60.8% | -19.37ms | 100.0% | 31.8ms → 12.5ms | 525 → 535 | 0.1ms → 23.3µs | 24.2ms → 3.0ms | `JavaScriptMainThread` |

##### `V8.BytecodeBudgetInterrupt`

| Change |    Delta |      % |            Time |         Count |           Mean |           Max | Thread                 |
| -----: | -------: | -----: | --------------: | ------------: | -------------: | ------------: | ---------------------- |
| -22.0% | -18.01ms | 100.0% | 81.8ms → 63.8ms | 7,859 → 7,319 | 10.4µs → 8.7µs | 5.6ms → 3.7ms | `JavaScriptMainThread` |

##### `fs.sync.stat`

| Change |   Delta |      % |            Time |           Count |          Mean |           Max | Thread                 |
| -----: | ------: | -----: | --------------: | --------------: | ------------: | ------------: | ---------------------- |
|  -8.7% | -4.28ms | 100.0% | 49.0ms → 44.7ms | 12,577 → 13,276 | 3.9µs → 3.4µs | 5.3ms → 3.2ms | `JavaScriptMainThread` |

##### `fs.sync.close`

| Change |   Delta |      % |          Time |         Count |          Mean |             Max | Thread                 |
| -----: | ------: | -----: | ------------: | ------------: | ------------: | --------------: | ---------------------- |
|  -9.7% | -0.37ms | 100.0% | 3.8ms → 3.5ms | 1,415 → 1,487 | 2.7µs → 2.3µs | 37.0µs → 24.0µs | `JavaScriptMainThread` |

##### `fs.sync.realpath`

| Change |   Delta |      % |          Time |     Count |            Mean |   Max | Thread                 |
| -----: | ------: | -----: | ------------: | --------: | --------------: | ----: | ---------------------- |
|  -3.5% | -0.24ms | 100.0% | 6.8ms → 6.5ms | 279 → 280 | 24.2µs → 23.3µs | 0.1ms | `JavaScriptMainThread` |

##### `fs.sync.readdir`

| Change |   Delta |      % |          Time | Count |  Mean |   Max | Thread                 |
| -----: | ------: | -----: | ------------: | ----: | ----: | ----: | ---------------------- |
|  -3.4% | -0.06ms | 100.0% | 1.7ms → 1.6ms |    28 | 0.1ms | 0.1ms | `JavaScriptMainThread` |

##### `fs.sync.fstat`

| Change |    Delta |      % |  Time |         Count |          Mean |             Max | Thread                 |
| -----: | -------: | -----: | ----: | ------------: | ------------: | --------------: | ---------------------- |
|  -1.0% | -25.00µs | 100.0% | 2.6ms | 1,414 → 1,487 | 1.9µs → 1.8µs | 31.0µs → 13.0µs | `JavaScriptMainThread` |

##### `fs.sync.readlink`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread                 |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------------------- |
| -16.7% | -1.00µs | 100.0% | 6.0µs → 5.0µs |     1 | 6.0µs → 5.0µs | 6.0µs → 5.0µs | `JavaScriptMainThread` |

#### Parents

Parent spans with the largest change in contribution to each span's total time.

##### `V8.GC_MC_MARK`

|  Change |   Delta |      % |           Time | Count |          Mean |            Max | Parent                 |
| ------: | ------: | -----: | -------------: | ----: | ------------: | -------------: | ---------------------- |
| +125.8% | +7.07ms | 100.0% | 5.6ms → 12.7ms |     2 | 2.8ms → 6.3ms | 5.2ms → 11.0ms | `V8.GC_MARK_COMPACTOR` |

##### `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`

|  Change |   Delta |      % |           Time | Count |          Mean |            Max | Parent          |
| ------: | ------: | -----: | -------------: | ----: | ------------: | -------------: | --------------- |
| +132.4% | +6.59ms | 100.0% | 5.0ms → 11.6ms |     2 | 2.5ms → 5.8ms | 4.9ms → 10.7ms | `V8.GC_MC_MARK` |

##### `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL_JOIN`

|  Change |   Delta |      % |           Time | Count |          Mean |            Max | Parent                                |
| ------: | ------: | -----: | -------------: | ----: | ------------: | -------------: | ------------------------------------- |
| +133.9% | +6.51ms | 100.0% | 4.9ms → 11.4ms |     2 | 2.4ms → 5.7ms | 4.8ms → 10.7ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL` |

##### `V8.GC_HEAP_PROLOGUE_SAFEPOINT`

|  Change |   Delta |              % |          Time | Count |           Mean |           Max | Parent            |
| ------: | ------: | -------------: | ------------: | ----: | -------------: | ------------: | ----------------- |
| +175.0% | +5.88ms | 99.9% → 100.0% | 3.4ms → 9.2ms |   358 | 9.4µs → 25.8µs | 1.5ms → 6.7ms | `V8.GC_SCAVENGER` |

##### `V8.GC_HEAP_EMBEDDER_TRACING_EPILOGUE`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                 |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------------------- |
| +893.7% | +5.41ms | 100.0% | 0.6ms → 6.0ms |     2 | 0.3ms → 3.0ms | 0.6ms → 4.5ms | `V8.GC_MARK_COMPACTOR` |

##### `V8.GC_MC_MARK_ROOTS`

|   Change |   Delta |             % |          Time | Count |           Mean |           Max | Parent                       |
| -------: | ------: | ------------: | ------------: | ----: | -------------: | ------------: | ---------------------------- |
| +1217.3% | +2.33ms | 51.5% → 89.0% | 0.2ms → 2.5ms |     2 |  0.1ms → 1.3ms | 0.1ms → 2.4ms | `V8.GC_MC_INCREMENTAL_START` |
|   +73.3% | +0.13ms | 48.5% → 11.0% | 0.2ms → 0.3ms |     4 | 45.0µs → 0.1ms | 0.1ms → 0.2ms | `V8.GC_MC_MARK`              |

##### `V8.GC_MC_INCREMENTAL_START`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                         |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------------------------------ |
| +279.9% | +2.23ms | 100.0% | 0.8ms → 3.0ms |     2 | 0.4ms → 1.5ms | 0.6ms → 2.8ms | `V8.GCIncrementalMarkingStart` |

##### `V8.GCIncrementalMarkingStart`

|  Change |   Delta |            % |        Time | Count |        Mean |         Max | Parent                |
| ------: | ------: | -----------: | ----------: | ----: | ----------: | ----------: | --------------------- |
| removed | -0.59ms | 73.3% → 0.0% | 0.6ms → 0ms | 1 → 0 | 0.6ms → 0ms | 0.6ms → 0ms | `V8.HandleInterrupts` |

##### `V8.GC_MC_BACKGROUND_SWEEPING`

| Change |   Delta |           % |        Time | Count |         Mean |          Max | Parent                                        |
| -----: | ------: | ----------: | ----------: | ----: | -----------: | -----------: | --------------------------------------------- |
|    new | +0.06ms | 0.0% → 0.2% | 0ms → 0.1ms | 0 → 3 | 0ms → 21.3µs | 0ms → 32.0µs | `LiveObjectVisitor::VisitMarkedObjectsNoFail` |

##### `V8.GC_MC_PROLOGUE`

|   Change |   Delta |      % |           Time | Count |           Mean |            Max | Parent                 |
| -------: | ------: | -----: | -------------: | ----: | -------------: | -------------: | ---------------------- |
| +1943.8% | +0.62ms | 100.0% | 32.0µs → 0.7ms |     2 | 16.0µs → 0.3ms | 17.0µs → 0.6ms | `V8.GC_MARK_COMPACTOR` |

##### `V8.GC_MINOR_MS_FINISH_SWEEP_ARRAY_BUFFERS`

|  Change |   Delta |      % |          Time |   Count |           Mean |            Max | Parent                                |
| ------: | ------: | -----: | ------------: | ------: | -------------: | -------------: | ------------------------------------- |
| +190.2% | +0.62ms | 100.0% | 0.3ms → 0.9ms | 53 → 55 | 6.2µs → 17.2µs | 25.0µs → 0.6ms | `V8.GC_SCAVENGER_SWEEP_ARRAY_BUFFERS` |

##### `V8.GC_SCAVENGER_SWEEP_ARRAY_BUFFERS`

| Change |   Delta |      % |          Time | Count |          Mean |            Max | Parent                     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | -------------: | -------------------------- |
| +51.0% | +0.52ms | 100.0% | 1.0ms → 1.5ms |   358 | 2.8µs → 4.3µs | 48.0µs → 0.6ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING`

|  Change |   Delta |             % |          Time | Count |            Mean |            Max | Parent                                |
| ------: | ------: | ------------: | ------------: | ----: | --------------: | -------------: | ------------------------------------- |
| +100.0% | +0.06ms | 91.3% → 97.7% |         0.1ms |     4 | 15.8µs → 31.5µs | 33.0µs → 0.1ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL` |
|  -50.0% | -3.00µs |   8.7% → 2.3% | 6.0µs → 3.0µs |     2 |   3.0µs → 1.5µs |  3.0µs → 2.0µs | `V8.GC_MC_MARK_FULL_CLOSURE`          |

##### `V8.GCDeoptMarkedAllocationSites`

| Change |    Delta |      % |          Time |   Count |  Mean |           Max | Parent                |
| -----: | -------: | -----: | ------------: | ------: | ----: | ------------: | --------------------- |
|  +1.9% | +35.00µs | 100.0% | 1.8ms → 1.9ms | 26 → 25 | 0.1ms | 0.2ms → 0.6ms | `V8.HandleInterrupts` |

##### `V8.GC_MC_MARK_RETAIN_MAPS`

| Change |    Delta |      % |            Time | Count |           Mean |             Max | Parent          |
| -----: | -------: | -----: | --------------: | ----: | -------------: | --------------: | --------------- |
| +84.6% | +11.00µs | 100.0% | 13.0µs → 24.0µs |     2 | 6.5µs → 12.0µs | 11.0µs → 22.0µs | `V8.GC_MC_MARK` |

##### `V8.GC_MC_MARK_EMBEDDER_TRACING`

| Change |   Delta |             % |           Time | Count |          Mean |           Max | Parent                                |
| -----: | ------: | ------------: | -------------: | ----: | ------------: | ------------: | ------------------------------------- |
| +44.4% | +4.00µs | 60.0% → 56.5% | 9.0µs → 13.0µs |     2 | 4.5µs → 6.5µs | 6.0µs → 9.0µs | `V8.GC_MC_MARK_FULL_CLOSURE`          |
| +66.7% | +4.00µs | 40.0% → 43.5% | 6.0µs → 10.0µs |     4 | 1.5µs → 2.5µs | 2.0µs → 4.0µs | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL` |

##### `V8.GC_MC_CLEAR_WEAK_COLLECTIONS`

|  Change |   Delta |      % |           Time | Count |          Mean |            Max | Parent                           |
| ------: | ------: | -----: | -------------: | ----: | ------------: | -------------: | -------------------------------- |
| +100.0% | +6.00µs | 100.0% | 6.0µs → 12.0µs |     2 | 3.0µs → 6.0µs | 4.0µs → 10.0µs | `V8.GC_MC_CLEAR_WEAK_REFERENCES` |

##### `Parallel scavenge started`

| Change |   Delta |      % |  Time | Count |  Mean |    Max | Parent                                    |
| -----: | ------: | -----: | ----: | ----: | ----: | -----: | ----------------------------------------- |
|  +0.8% | +3.00µs | 100.0% | 0.4ms |   358 | 1.0µs | 12.0µs | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |

##### `V8.GC_MC_MARK_EMBEDDER_PROLOGUE`

| Change |   Delta |      % |            Time | Count |          Mean |           Max | Parent                       |
| -----: | ------: | -----: | --------------: | ----: | ------------: | ------------: | ---------------------------- |
| +26.1% | +6.00µs | 100.0% | 23.0µs → 29.0µs |     4 | 5.8µs → 7.3µs | 7.0µs → 8.0µs | `V8.GC_MC_INCREMENTAL_START` |

##### `V8.GC_MC_FINISH_SWEEP_ARRAY_BUFFERS`

| Change |   Delta |      % |           Time | Count |          Mean |           Max | Parent            |
| -----: | ------: | -----: | -------------: | ----: | ------------: | ------------: | ----------------- |
| +57.1% | +4.00µs | 100.0% | 7.0µs → 11.0µs |     2 | 3.5µs → 5.5µs | 5.0µs → 7.0µs | `V8.GC_MC_FINISH` |

##### `V8.GC_MC_MARK_CLIENT_HEAPS`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent          |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | --------------- |
| +200.0% | +2.00µs | 100.0% | 1.0µs → 3.0µs |     2 | 0.5µs → 1.5µs | 1.0µs → 2.0µs | `V8.GC_MC_MARK` |

##### `V8.GC_MC_SWEEP_START_JOBS`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent            |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------------- |
| +28.6% | +2.00µs | 100.0% | 7.0µs → 9.0µs |     2 | 3.5µs → 4.5µs | 4.0µs → 5.0µs | `V8.GC_MC_FINISH` |

##### `V8.GC_MC_MARK_FINISH_INCREMENTAL`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent          |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | --------------- |
| +40.0% | +2.00µs | 100.0% | 5.0µs → 7.0µs |     2 | 2.5µs → 3.5µs | 3.0µs → 5.0µs | `V8.GC_MC_MARK` |

##### `V8.GC_MC_MARK_FULL_CLOSURE`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Parent          |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | --------------- |
|  +8.0% | +2.00µs | 100.0% | 25.0µs → 27.0µs |     2 | 12.5µs → 13.5µs | 15.0µs → 14.0µs | `V8.GC_MC_MARK` |

##### `V8.GCScavenger`

| Change |   Delta |      % |          Time | Count |           Mean |              Max | Parent    |
| -----: | ------: | -----: | ------------: | ----: | -------------: | ---------------: | --------- |
| -70.0% | -2.773s | 100.0% | 3.96s → 1.19s |   358 | 11.1ms → 3.3ms | 164.5ms → 25.1ms | `MinorGC` |

##### `V8.GC_SCAVENGER`

| Change |   Delta |      % |          Time | Count |          Mean |              Max | Parent           |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ---------------: | ---------------- |
| -65.2% | -2.071s | 100.0% | 3.18s → 1.10s |   358 | 8.9ms → 3.1ms | 147.9ms → 20.4ms | `V8.GCScavenger` |

##### `V8.GC_SCAVENGER_SCAVENGE`

| Change |   Delta |      % |          Time | Count |          Mean |              Max | Parent            |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ---------------: | ----------------- |
| -65.0% | -2.012s | 100.0% | 3.09s → 1.08s |   358 | 8.6ms → 3.0ms | 131.8ms → 20.4ms | `V8.GC_SCAVENGER` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`

| Change |   Delta |      % |            Time | Count |          Mean |             Max | Parent                     |
| -----: | ------: | -----: | --------------: | ----: | ------------: | --------------: | -------------------------- |
| -68.1% | -1.668s | 100.0% | 2.45s → 780.1ms |   358 | 6.8ms → 2.2ms | 98.1ms → 19.8ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`

| Change |     Delta |      % |            Time |     Count |          Mean |             Max | Parent                                    |
| -----: | --------: | -----: | --------------: | --------: | ------------: | --------------: | ----------------------------------------- |
| -55.5% | -724.84ms | 100.0% | 1.31s → 580.8ms | 373 → 389 | 3.5ms → 1.5ms | 73.1ms → 18.6ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |

##### `V8.GC_TIME_TO_SAFEPOINT`

|  Change |     Delta |            % |             Time | Count |          Mean |            Max | Parent                |
| ------: | --------: | -----------: | ---------------: | ----: | ------------: | -------------: | --------------------- |
|  -91.6% | -634.51ms |       100.0% | 692.7ms → 58.1ms |   358 | 1.9ms → 0.2ms | 46.1ms → 9.4ms | `V8.GCScavenger`      |
|  -98.5% |   -0.13ms |        <0.1% |    0.1ms → 2.0µs |     2 | 0.1ms → 1.0µs |  0.1ms → 2.0µs | `V8.GCFinalizeMC`     |
| removed |   -2.00µs | <0.1% → 0.0% |      2.0µs → 0ms | 1 → 0 |   2.0µs → 0ms |    2.0µs → 0ms | `V8.HandleInterrupts` |

##### `V8.HandleInterrupts`

|  Change |     Delta |             % |              Time |         Count |            Mean |             Max | Parent                                     |
| ------: | --------: | ------------: | ----------------: | ------------: | --------------: | --------------: | ------------------------------------------ |
|  -55.5% | -157.69ms | 99.9% → 99.4% | 284.2ms → 126.5ms | 2,110 → 2,506 |           0.1ms | 38.2ms → 15.9ms | `V8.StackGuard`                            |
| +145.7% |   +0.05ms |  <0.1% → 0.1% |    35.0µs → 0.1ms |             2 | 17.5µs → 43.0µs |  24.0µs → 0.1ms | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### `V8.GC_MC_INCREMENTAL`

| Change |    Delta |      % |           Time |     Count |           Mean |            Max | Parent                    |
| -----: | -------: | -----: | -------------: | --------: | -------------: | -------------: | ------------------------- |
| -83.3% | -47.67ms | 100.0% | 57.2ms → 9.5ms | 920 → 299 | 0.1ms → 31.9µs | 31.3ms → 2.9ms | `V8.GCIncrementalMarking` |

##### `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`

| Change |    Delta |      % |           Time | Count |           Mean |            Max | Parent                     |
| -----: | -------: | -----: | -------------: | ----: | -------------: | -------------: | -------------------------- |
| -86.1% | -42.04ms | 100.0% | 48.8ms → 6.8ms |   358 | 0.1ms → 19.0µs | 33.0ms → 0.2ms | `V8.GC_SCAVENGER_SCAVENGE` |

##### `Major concurrent marking rescheduled`

| Change |    Delta |              % |           Time |     Count |           Mean |            Max | Parent                                         |
| -----: | -------: | -------------: | -------------: | --------: | -------------: | -------------: | ---------------------------------------------- |
| -99.2% | -31.69ms | 100.0% → 97.7% | 31.9ms → 0.3ms | 918 → 297 | 34.8µs → 0.9µs | 31.2ms → 5.0µs | `V8.GC_MC_INCREMENTAL`                         |
| -72.7% |  -8.00µs |   <0.1% → 1.1% | 11.0µs → 3.0µs |         2 |  5.5µs → 1.5µs |  7.0µs → 2.0µs | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`          |
| +50.0% |  +1.00µs |   <0.1% → 1.1% |  2.0µs → 3.0µs |         2 |  1.0µs → 1.5µs |  1.0µs → 2.0µs | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING` |

##### `V8.GCFinalizeMC`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Parent    |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | --------- |
| -47.6% | -22.74ms | 100.0% | 47.8ms → 25.0ms |     2 | 23.9ms → 12.5ms | 38.2ms → 15.8ms | `MajorGC` |

##### `MajorGC`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Parent                 |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | ---------------------- |
| -47.4% | -22.73ms | 100.0% | 47.9ms → 25.2ms |     2 | 24.0ms → 12.6ms | 38.2ms → 15.8ms | `V8.GCHandleGCRequest` |

##### `V8.GCHandleGCRequest`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Parent                |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | --------------------- |
| -47.4% | -22.73ms | 100.0% | 47.9ms → 25.2ms |     2 | 24.0ms → 12.6ms | 38.2ms → 15.9ms | `V8.HandleInterrupts` |

##### `MarkCompactCollector::EvacuatePagesInParallel`

| Change |   Delta |      % |           Time | Count |          Mean |           Max | Parent                   |
| -----: | ------: | -----: | -------------: | ----: | ------------: | ------------: | ------------------------ |
| -82.1% | -8.18ms | 100.0% | 10.0ms → 1.8ms |     2 | 5.0ms → 0.9ms | 5.8ms → 1.4ms | `V8.GC_MC_EVACUATE_COPY` |

##### `Evacuator::EvacuatePage`

| Change |   Delta |              % |          Time |  Count |          Mean |           Max | Parent                              |
| -----: | ------: | -------------: | ------------: | -----: | ------------: | ------------: | ----------------------------------- |
| -87.6% | -7.45ms | 100.0% → 22.5% | 8.5ms → 1.1ms | 56 → 4 | 0.2ms → 0.3ms | 0.5ms → 0.8ms | `V8.GC_MC_EVACUATE_COPY_PARALLEL`   |
|    new | +3.63ms |   0.0% → 77.5% |   0ms → 3.6ms | 0 → 27 |   0ms → 0.1ms |   0ms → 0.3ms | `V8.GC_MC_BACKGROUND_EVACUATE_COPY` |

##### `FullEvacuator::RawEvacuatePage`

| Change |   Delta |      % |          Time |   Count |  Mean |           Max | Parent                    |
| -----: | ------: | -----: | ------------: | ------: | ----: | ------------: | ------------------------- |
| -44.9% | -3.76ms | 100.0% | 8.4ms → 4.6ms | 56 → 31 | 0.1ms | 0.5ms → 0.8ms | `Evacuator::EvacuatePage` |

##### `LiveObjectVisitor::VisitMarkedObjectsNoFail`

| Change |   Delta |      % |          Time |   Count |  Mean |           Max | Parent                           |
| -----: | ------: | -----: | ------------: | ------: | ----: | ------------: | -------------------------------- |
| -44.9% | -3.67ms | 100.0% | 8.2ms → 4.5ms | 56 → 31 | 0.1ms | 0.5ms → 0.8ms | `FullEvacuator::RawEvacuatePage` |

##### `RememberedSetUpdatingItem::Process`

| Change |   Delta |      % |          Time |   Count |          Mean |             Max | Parent                                       |
| -----: | ------: | -----: | ------------: | ------: | ------------: | --------------: | -------------------------------------------- |
| -59.5% | -0.20ms | 100.0% | 0.3ms → 0.1ms | 86 → 66 | 3.9µs → 2.1µs | 32.0µs → 13.0µs | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_PARALLEL` |

##### `ConcurrentMarking::RunMajor Preempted`

|  Change |   Delta |             % |        Time |  Count |         Mean |          Max | Parent                        |
| ------: | ------: | ------------: | ----------: | -----: | -----------: | -----------: | ----------------------------- |
| removed | -0.15ms | 100.0% → 0.0% | 0.2ms → 0ms | 12 → 0 | 12.5µs → 0ms | 28.0µs → 0ms | `V8.GC_MC_BACKGROUND_MARKING` |

##### `Major concurrent marking paused`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Parent                     |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | -------------------------- |
| -69.4% | -34.00µs | 100.0% | 49.0µs → 15.0µs | 4 → 1 | 12.3µs → 15.0µs | 26.0µs → 15.0µs | `V8.GC_SCAVENGER_SCAVENGE` |

##### `Major concurrent marking resumed`

| Change |    Delta |      % |           Time | Count |          Mean |            Max | Parent                     |
| -----: | -------: | -----: | -------------: | ----: | ------------: | -------------: | -------------------------- |
| -88.5% | -23.00µs | 100.0% | 26.0µs → 3.0µs | 4 → 1 | 6.5µs → 3.0µs | 24.0µs → 3.0µs | `V8.GC_SCAVENGER_SCAVENGE` |

##### `PointersUpdatingJob started`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                                         |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------------------------------------------- |
| -66.7% | -4.00µs | 100.0% | 6.0µs → 2.0µs |     2 | 3.0µs → 1.0µs | 4.0µs → 1.0µs | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_SLOTS_MAIN` |

##### `EphemeronTableUpdatingItem::Process`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent                                       |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | -------------------------------------------- |
| removed | -3.00µs | 100.0% → 0.0% | 3.0µs → 0ms |     2 | 1.5µs → 0ms | 2.0µs → 0ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_PARALLEL` |

##### `Major concurrent marking started`

| Change |   Delta |             % |          Time | Count |          Mean |           Max | Parent                       |
| -----: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | ---------------------------- |
| -50.0% | -2.00µs | 66.7% → 40.0% | 4.0µs → 2.0µs | 4 → 1 | 1.0µs → 2.0µs | 3.0µs → 2.0µs | `V8.GC_SCAVENGER_SCAVENGE`   |
| +50.0% | +1.00µs | 33.3% → 60.0% | 2.0µs → 3.0µs |     2 | 1.0µs → 1.5µs | 1.0µs → 2.0µs | `V8.GC_MC_INCREMENTAL_START` |

##### `PageEvacuationJob started`

| Change |   Delta |      % |          Time | Count |          Mean |   Max | Parent                                          |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ----: | ----------------------------------------------- |
| -25.0% | -1.00µs | 100.0% | 4.0µs → 3.0µs |     2 | 2.0µs → 1.5µs | 3.0µs | `MarkCompactCollector::EvacuatePagesInParallel` |

##### `V8.GC_MARK_COMPACTOR`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Parent            |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | ----------------- |
| -47.5% | -22.60ms | 100.0% | 47.6ms → 25.0ms |     2 | 23.8ms → 12.5ms | 38.0ms → 15.7ms | `V8.GCFinalizeMC` |

##### `V8.GC_MC_EVACUATE`

| Change |    Delta |      % |           Time | Count |          Mean |            Max | Parent                 |
| -----: | -------: | -----: | -------------: | ----: | ------------: | -------------: | ---------------------- |
| -86.1% | -21.27ms | 100.0% | 24.7ms → 3.4ms |     4 | 6.2ms → 0.9ms | 16.8ms → 2.0ms | `V8.GC_MARK_COMPACTOR` |

##### `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_PROCESS`

| Change |    Delta |      % |           Time | Count |          Mean |             Max | Parent                     |
| -----: | -------: | -----: | -------------: | ----: | ------------: | --------------: | -------------------------- |
| -95.8% | -19.39ms | 100.0% | 20.2ms → 0.8ms |   358 | 0.1ms → 2.4µs | 18.5ms → 12.0µs | `V8.GC_SCAVENGER_SCAVENGE` |

##### `V8.GC_HEAP_EPILOGUE_SAFEPOINT`

| Change |    Delta |             % |           Time | Count |            Mean |             Max | Parent                 |
| -----: | -------: | ------------: | -------------: | ----: | --------------: | --------------: | ---------------------- |
| -86.7% | -17.26ms | 99.8% → 97.7% | 19.9ms → 2.7ms |   358 |   0.1ms → 7.4µs |  16.1ms → 0.1ms | `V8.GC_SCAVENGER`      |
| +93.8% | +30.00µs |   0.2% → 2.3% | 32.0µs → 0.1ms |     2 | 16.0µs → 31.0µs | 17.0µs → 31.0µs | `V8.GC_MARK_COMPACTOR` |

##### `V8.GC_MC_CLEAR`

| Change |    Delta |      % |           Time | Count |          Mean |            Max | Parent                 |
| -----: | -------: | -----: | -------------: | ----: | ------------: | -------------: | ---------------------- |
| -89.0% | -14.02ms | 100.0% | 15.8ms → 1.7ms |     2 | 7.9ms → 0.9ms | 14.4ms → 0.9ms | `V8.GC_MARK_COMPACTOR` |

##### `V8.GC_MC_CLEAR_JOIN_JOB`

| Change |    Delta |      % |           Time | Count |          Mean |            Max | Parent           |
| -----: | -------: | -----: | -------------: | ----: | ------------: | -------------: | ---------------- |
| -92.3% | -13.59ms | 100.0% | 14.7ms → 1.1ms |     2 | 7.4ms → 0.6ms | 14.0ms → 0.7ms | `V8.GC_MC_CLEAR` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS`

| Change |    Delta |      % |           Time | Count |          Mean |            Max | Parent              |
| -----: | -------: | -----: | -------------: | ----: | ------------: | -------------: | ------------------- |
| -91.9% | -12.63ms | 100.0% | 13.7ms → 1.1ms |     2 | 6.9ms → 0.6ms | 12.5ms → 0.6ms | `V8.GC_MC_EVACUATE` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS_TO_NEW_ROOTS`

| Change |    Delta |      % |           Time | Count |          Mean |            Max | Parent                              |
| -----: | -------: | -----: | -------------: | ----: | ------------: | -------------: | ----------------------------------- |
| -95.4% | -12.12ms | 100.0% | 12.7ms → 0.6ms |     2 | 6.4ms → 0.3ms | 11.9ms → 0.3ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS` |

#### Children

Child spans with the largest change in contribution to each span's total time.

##### `V8.GC_MC_MARK`

|  Change |    Delta |             % |            Time | Count |           Mean |             Max | Child                                 |
| ------: | -------: | ------------: | --------------: | ----: | -------------: | --------------: | ------------------------------------- |
| +132.4% |  +6.59ms | 88.5% → 91.1% |  5.0ms → 11.6ms |     2 |  2.5ms → 5.8ms |  4.9ms → 10.7ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL` |
|  +73.3% |  +0.13ms |   3.2% → 2.5% |   0.2ms → 0.3ms |     4 | 45.0µs → 0.1ms |   0.1ms → 0.2ms | `V8.GC_MC_MARK_ROOTS`                 |
|  +84.6% | +11.00µs |          0.2% | 13.0µs → 24.0µs |     2 | 6.5µs → 12.0µs | 11.0µs → 22.0µs | `V8.GC_MC_MARK_RETAIN_MAPS`           |
| +200.0% |  +2.00µs |         <0.1% |   1.0µs → 3.0µs |     2 |  0.5µs → 1.5µs |   1.0µs → 2.0µs | `V8.GC_MC_MARK_CLIENT_HEAPS`          |
|  +40.0% |  +2.00µs |          0.1% |   5.0µs → 7.0µs |     2 |  2.5µs → 3.5µs |   3.0µs → 5.0µs | `V8.GC_MC_MARK_FINISH_INCREMENTAL`    |

##### `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`

|  Change |   Delta |             % |           Time | Count |            Mean |            Max | Child                                          |
| ------: | ------: | ------------: | -------------: | ----: | --------------: | -------------: | ---------------------------------------------- |
| +133.9% | +6.51ms | 97.8% → 98.4% | 4.9ms → 11.4ms |     2 |   2.4ms → 5.7ms | 4.8ms → 10.7ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL_JOIN`     |
| +100.0% | +0.06ms |   1.3% → 1.1% |          0.1ms |     4 | 15.8µs → 31.5µs | 33.0µs → 0.1ms | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING` |
|  -72.7% | -8.00µs |  0.2% → <0.1% | 11.0µs → 3.0µs |     2 |   5.5µs → 1.5µs |  7.0µs → 2.0µs | `Major concurrent marking rescheduled`         |
|  +66.7% | +4.00µs |          0.1% | 6.0µs → 10.0µs |     4 |   1.5µs → 2.5µs |  2.0µs → 4.0µs | `V8.GC_MC_MARK_EMBEDDER_TRACING`               |

##### `V8.GC_MC_BACKGROUND_EVACUATE_COPY`

| Change |   Delta |            % |        Time |  Count |        Mean |         Max | Child                     |
| -----: | ------: | -----------: | ----------: | -----: | ----------: | ----------: | ------------------------- |
|    new | +3.63ms | 0.0% → 98.1% | 0ms → 3.6ms | 0 → 27 | 0ms → 0.1ms | 0ms → 0.3ms | `Evacuator::EvacuatePage` |

##### `V8.GC_MC_INCREMENTAL_START`

|   Change |   Delta |             % |            Time | Count |          Mean |           Max | Child                              |
| -------: | ------: | ------------: | --------------: | ----: | ------------: | ------------: | ---------------------------------- |
| +1217.3% | +2.33ms | 23.9% → 83.0% |   0.2ms → 2.5ms |     2 | 0.1ms → 1.3ms | 0.1ms → 2.4ms | `V8.GC_MC_MARK_ROOTS`              |
|   +26.1% | +6.00µs |   2.9% → 1.0% | 23.0µs → 29.0µs |     4 | 5.8µs → 7.3µs | 7.0µs → 8.0µs | `V8.GC_MC_MARK_EMBEDDER_PROLOGUE`  |
|   +50.0% | +1.00µs |   0.3% → 0.1% |   2.0µs → 3.0µs |     2 | 1.0µs → 1.5µs | 1.0µs → 2.0µs | `Major concurrent marking started` |

##### `V8.GCIncrementalMarkingStart`

|  Change |   Delta |             % |          Time | Count |          Mean |           Max | Child                        |
| ------: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | ---------------------------- |
| +279.9% | +2.23ms | 99.4% → 99.9% | 0.8ms → 3.0ms |     2 | 0.4ms → 1.5ms | 0.6ms → 2.8ms | `V8.GC_MC_INCREMENTAL_START` |

##### `V8.GC_SCAVENGER_SWEEP_ARRAY_BUFFERS`

|  Change |   Delta |             % |          Time |   Count |           Mean |            Max | Child                                       |
| ------: | ------: | ------------: | ------------: | ------: | -------------: | -------------: | ------------------------------------------- |
| +190.2% | +0.62ms | 32.0% → 61.5% | 0.3ms → 0.9ms | 53 → 55 | 6.2µs → 17.2µs | 25.0µs → 0.6ms | `V8.GC_MINOR_MS_FINISH_SWEEP_ARRAY_BUFFERS` |

##### `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING`

| Change |   Delta |           % |          Time | Count |          Mean |           Max | Child                                  |
| -----: | ------: | ----------: | ------------: | ----: | ------------: | ------------: | -------------------------------------- |
| +50.0% | +1.00µs | 2.9% → 2.3% | 2.0µs → 3.0µs |     2 | 1.0µs → 1.5µs | 1.0µs → 2.0µs | `Major concurrent marking rescheduled` |

##### `V8.GC_MC_MARK_FULL_CLOSURE`

| Change |   Delta |             % |           Time | Count |          Mean |           Max | Child                                          |
| -----: | ------: | ------------: | -------------: | ----: | ------------: | ------------: | ---------------------------------------------- |
| +44.4% | +4.00µs | 36.0% → 48.1% | 9.0µs → 13.0µs |     2 | 4.5µs → 6.5µs | 6.0µs → 9.0µs | `V8.GC_MC_MARK_EMBEDDER_TRACING`               |
| -50.0% | -3.00µs | 24.0% → 11.1% |  6.0µs → 3.0µs |     2 | 3.0µs → 1.5µs | 3.0µs → 2.0µs | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING` |

##### `MinorGC`

| Change |    Delta |             % |          Time | Count |           Mean |              Max | Child                        |
| -----: | -------: | ------------: | ------------: | ----: | -------------: | ---------------: | ---------------------------- |
| -70.0% |  -2.773s | 96.6% → 95.4% | 3.96s → 1.19s |   358 | 11.1ms → 3.3ms | 164.5ms → 25.1ms | `V8.GCScavenger`             |
| -90.9% |  -7.65ms |   0.2% → 0.1% | 8.4ms → 0.8ms |   358 | 23.5µs → 2.1µs |   7.5ms → 29.0µs | `V8.GC_HEAP_EPILOGUE`        |
|  -3.3% | -15.00µs |         <0.1% | 0.5ms → 0.4ms |   358 |  1.3µs → 1.2µs |  27.0µs → 29.0µs | `V8.GC_HEAP_DUMP_STATISTICS` |
|  -0.5% |  -4.00µs |  <0.1% → 0.1% |         0.9ms |   358 |          2.5µs |  11.0µs → 18.0µs | `V8.GC_HEAP_PROLOGUE`        |

##### `V8.GCScavenger`

| Change |     Delta |             % |             Time |   Count |          Mean |              Max | Child                                          |
| -----: | --------: | ------------: | ---------------: | ------: | ------------: | ---------------: | ---------------------------------------------- |
| -65.2% |   -2.071s | 80.1% → 92.8% |    3.18s → 1.10s |     358 | 8.9ms → 3.1ms | 147.9ms → 20.4ms | `V8.GC_SCAVENGER`                              |
| -91.6% | -634.51ms |  17.5% → 4.9% | 692.7ms → 58.1ms |     358 | 1.9ms → 0.2ms |   46.1ms → 9.4ms | `V8.GC_TIME_TO_SAFEPOINT`                      |
| -95.3% |   -9.79ms |  0.3% → <0.1% |   10.3ms → 0.5ms |       4 | 2.6ms → 0.1ms |    9.2ms → 0.3ms | `V8.GC_MC_COMPLETE_SWEEPING`                   |
|  +4.8% |   +1.00µs |         <0.1% |  21.0µs → 22.0µs | 10 → 13 | 2.1µs → 1.7µs |    5.0µs → 8.0µs | `V8.GC_SCAVENGER_COMPLETE_SWEEP_ARRAY_BUFFERS` |
| -50.0% |   -1.00µs |         <0.1% |    2.0µs → 1.0µs |       1 | 2.0µs → 1.0µs |    2.0µs → 1.0µs | `V8.GC_MC_COMPLETE_SWEEP_ARRAY_BUFFERS`        |

##### `V8.GC_SCAVENGER`

|  Change |    Delta |             % |           Time | Count |           Mean |              Max | Child                                     |
| ------: | -------: | ------------: | -------------: | ----: | -------------: | ---------------: | ----------------------------------------- |
|  -65.0% |  -2.012s | 97.4% → 98.0% |  3.09s → 1.08s |   358 |  8.6ms → 3.0ms | 131.8ms → 20.4ms | `V8.GC_SCAVENGER_SCAVENGE`                |
|  -86.7% | -17.26ms |   0.6% → 0.2% | 19.9ms → 2.7ms |   358 |  0.1ms → 7.4µs |   16.1ms → 0.1ms | `V8.GC_HEAP_EPILOGUE_SAFEPOINT`           |
| +175.0% |  +5.88ms |   0.1% → 0.8% |  3.4ms → 9.2ms |   358 | 9.4µs → 25.8µs |    1.5ms → 6.7ms | `V8.GC_HEAP_PROLOGUE_SAFEPOINT`           |
|  -14.3% |  -1.00µs |         <0.1% |  7.0µs → 6.0µs |     1 |  7.0µs → 6.0µs |    7.0µs → 6.0µs | `V8.GC_HEAP_EXTERNAL_WEAK_GLOBAL_HANDLES` |

##### `V8.GC_SCAVENGER_SCAVENGE`

| Change |    Delta |             % |            Time | Count |            Mean |             Max | Child                                                  |
| -----: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | ------------------------------------------------------ |
| -68.1% |  -1.668s | 79.1% → 72.1% | 2.45s → 780.1ms |   358 |   6.8ms → 2.2ms | 98.1ms → 19.8ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`              |
| -86.1% | -42.04ms |   1.6% → 0.6% |  48.8ms → 6.8ms |   358 |  0.1ms → 19.0µs |  33.0ms → 0.2ms | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`                  |
| -95.8% | -19.39ms |   0.7% → 0.1% |  20.2ms → 0.8ms |   358 |   0.1ms → 2.4µs | 18.5ms → 12.0µs | `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_PROCESS` |
| -28.5% |  -4.09ms |   0.5% → 0.9% | 14.3ms → 10.2ms |   358 | 40.0µs → 28.6µs |   1.6ms → 1.9ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`                    |
| -11.6% |  -3.60ms |   1.0% → 2.5% | 31.1ms → 27.5ms |   358 |           0.1ms |   2.1ms → 0.6ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`                       |

##### `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`

| Change |     Delta |             % |            Time |     Count |          Mean |             Max | Child                               |
| -----: | --------: | ------------: | --------------: | --------: | ------------: | --------------: | ----------------------------------- |
| -55.5% | -724.84ms | 53.3% → 74.5% | 1.31s → 580.8ms | 373 → 389 | 3.5ms → 1.5ms | 73.1ms → 18.6ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL` |
|  +0.8% |   +3.00µs |         <0.1% |           0.4ms |       358 |         1.0µs |          12.0µs | `Parallel scavenge started`         |

##### `V8.StackGuard`

| Change |     Delta |             % |              Time |         Count |  Mean |             Max | Child                 |
| -----: | --------: | ------------: | ----------------: | ------------: | ----: | --------------: | --------------------- |
| -55.5% | -157.69ms | 78.0% → 87.9% | 284.2ms → 126.5ms | 2,110 → 2,506 | 0.1ms | 38.2ms → 15.9ms | `V8.HandleInterrupts` |

##### `V8.HandleInterrupts`

|  Change |    Delta |             % |            Time |   Count |            Mean |             Max | Child                             |
| ------: | -------: | ------------: | --------------: | ------: | --------------: | --------------: | --------------------------------- |
|  -47.4% | -22.73ms | 16.8% → 19.8% | 47.9ms → 25.2ms |       2 | 24.0ms → 12.6ms | 38.2ms → 15.9ms | `V8.GCHandleGCRequest`            |
| removed |  -0.59ms |   0.2% → 0.0% |     0.6ms → 0ms |   1 → 0 |     0.6ms → 0ms |     0.6ms → 0ms | `V8.GCIncrementalMarkingStart`    |
|   +1.9% | +35.00µs |   0.6% → 1.5% |   1.8ms → 1.9ms | 26 → 25 |           0.1ms |   0.2ms → 0.6ms | `V8.GCDeoptMarkedAllocationSites` |
| removed | -25.00µs |  <0.1% → 0.0% |    25.0µs → 0ms |   2 → 0 |    12.5µs → 0ms |    15.0µs → 0ms | `V8.GC_MC_SWEEP`                  |
| removed |  -2.00µs |  <0.1% → 0.0% |     2.0µs → 0ms |   1 → 0 |     2.0µs → 0ms |     2.0µs → 0ms | `V8.GC_TIME_TO_SAFEPOINT`         |

##### `V8.GC_MC_BACKGROUND_MARKING`

|  Change |   Delta |            % |        Time |  Count |         Mean |          Max | Child                                   |
| ------: | ------: | -----------: | ----------: | -----: | -----------: | -----------: | --------------------------------------- |
| removed | -0.15ms | <0.1% → 0.0% | 0.2ms → 0ms | 12 → 0 | 12.5µs → 0ms | 28.0µs → 0ms | `ConcurrentMarking::RunMajor Preempted` |

##### `V8.GCIncrementalMarking`

| Change |    Delta |             % |           Time |     Count |           Mean |            Max | Child                  |
| -----: | -------: | ------------: | -------------: | --------: | -------------: | -------------: | ---------------------- |
| -83.3% | -47.67ms | 96.5% → 90.9% | 57.2ms → 9.5ms | 920 → 299 | 0.1ms → 31.9µs | 31.3ms → 2.9ms | `V8.GC_MC_INCREMENTAL` |

##### `V8.GC_MC_INCREMENTAL`

| Change |    Delta |            % |           Time |     Count |           Mean |             Max | Child                                   |
| -----: | -------: | -----------: | -------------: | --------: | -------------: | --------------: | --------------------------------------- |
| -99.2% | -31.69ms | 55.9% → 2.7% | 31.9ms → 0.3ms | 918 → 297 | 34.8µs → 0.9µs |  31.2ms → 5.0µs | `Major concurrent marking rescheduled`  |
| -54.9% |  -0.61ms |  2.0% → 5.3% |  1.1ms → 0.5ms | 920 → 299 |  1.2µs → 1.7µs | 13.0µs → 31.0µs | `V8.GC_MC_INCREMENTAL_EMBEDDER_TRACING` |

##### `V8.GCFinalizeMC`

| Change |    Delta |             % |            Time | Count |            Mean |             Max | Child                     |
| -----: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | ------------------------- |
| -47.5% | -22.60ms | 99.7% → 99.9% | 47.6ms → 25.0ms |     2 | 23.8ms → 12.5ms | 38.0ms → 15.7ms | `V8.GC_MARK_COMPACTOR`    |
| -98.5% |  -0.13ms |  0.3% → <0.1% |   0.1ms → 2.0µs |     2 |   0.1ms → 1.0µs |   0.1ms → 2.0µs | `V8.GC_TIME_TO_SAFEPOINT` |

##### `MajorGC`

| Change |    Delta |             % |            Time | Count |            Mean |             Max | Child                 |
| -----: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | --------------------- |
| -47.6% | -22.74ms | 99.7% → 99.4% | 47.8ms → 25.0ms |     2 | 23.9ms → 12.5ms | 38.2ms → 15.8ms | `V8.GCFinalizeMC`     |
| +16.7% |  +1.00µs |         <0.1% |   6.0µs → 7.0µs |     2 |   3.0µs → 3.5µs |           4.0µs | `V8.GC_HEAP_EPILOGUE` |

##### `V8.GCHandleGCRequest`

| Change |    Delta |              % |            Time | Count |            Mean |             Max | Child     |
| -----: | -------: | -------------: | --------------: | ----: | --------------: | --------------: | --------- |
| -47.4% | -22.73ms | 100.0% → 99.9% | 47.9ms → 25.2ms |     2 | 24.0ms → 12.6ms | 38.2ms → 15.8ms | `MajorGC` |

##### `MarkCompactCollector::EvacuatePagesInParallel`

| Change |   Delta |             % |          Time | Count |          Mean |           Max | Child                             |
| -----: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | --------------------------------- |
| -87.6% | -7.51ms | 86.0% → 59.4% | 8.6ms → 1.1ms |     2 | 4.3ms → 0.5ms | 5.7ms → 1.0ms | `V8.GC_MC_EVACUATE_COPY_PARALLEL` |
| -25.0% | -1.00µs |  <0.1% → 0.2% | 4.0µs → 3.0µs |     2 | 2.0µs → 1.5µs |         3.0µs | `PageEvacuationJob started`       |

##### `Evacuator::EvacuatePage`

| Change |   Delta |             % |          Time |   Count |  Mean |           Max | Child                            |
| -----: | ------: | ------------: | ------------: | ------: | ----: | ------------: | -------------------------------- |
| -44.9% | -3.76ms | 98.3% → 98.4% | 8.4ms → 4.6ms | 56 → 31 | 0.1ms | 0.5ms → 0.8ms | `FullEvacuator::RawEvacuatePage` |

##### `FullEvacuator::RawEvacuatePage`

| Change |   Delta |     % |          Time |   Count |  Mean |           Max | Child                                         |
| -----: | ------: | ----: | ------------: | ------: | ----: | ------------: | --------------------------------------------- |
| -44.9% | -3.67ms | 97.9% | 8.2ms → 4.5ms | 56 → 31 | 0.1ms | 0.5ms → 0.8ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail` |

##### `LiveObjectVisitor::VisitMarkedObjectsNoFail`

|  Change |   Delta |           % |        Time | Count |         Mean |          Max | Child                          |
| ------: | ------: | ----------: | ----------: | ----: | -----------: | -----------: | ------------------------------ |
| removed | -0.14ms | 1.7% → 0.0% | 0.1ms → 0ms | 6 → 0 | 23.2µs → 0ms |  0.1ms → 0ms | `V8.GC_MC_SWEEP`               |
|     new | +0.06ms | 0.0% → 1.4% | 0ms → 0.1ms | 0 → 3 | 0ms → 21.3µs | 0ms → 32.0µs | `V8.GC_MC_BACKGROUND_SWEEPING` |

##### `V8.GC_MARK_COMPACTOR`

|   Change |    Delta |             % |           Time | Count |           Mean |            Max | Child                                  |
| -------: | -------: | ------------: | -------------: | ----: | -------------: | -------------: | -------------------------------------- |
|   -86.1% | -21.27ms | 51.9% → 13.7% | 24.7ms → 3.4ms |     4 |  6.2ms → 0.9ms | 16.8ms → 2.0ms | `V8.GC_MC_EVACUATE`                    |
|   -89.0% | -14.02ms |  33.1% → 7.0% | 15.8ms → 1.7ms |     2 |  7.9ms → 0.9ms | 14.4ms → 0.9ms | `V8.GC_MC_CLEAR`                       |
|  +125.8% |  +7.07ms | 11.8% → 50.7% | 5.6ms → 12.7ms |     2 |  2.8ms → 6.3ms | 5.2ms → 11.0ms | `V8.GC_MC_MARK`                        |
|  +893.7% |  +5.41ms |  1.3% → 24.0% |  0.6ms → 6.0ms |     2 |  0.3ms → 3.0ms |  0.6ms → 4.5ms | `V8.GC_HEAP_EMBEDDER_TRACING_EPILOGUE` |
| +1943.8% |  +0.62ms |   0.1% → 2.6% | 32.0µs → 0.7ms |     2 | 16.0µs → 0.3ms | 17.0µs → 0.6ms | `V8.GC_MC_PROLOGUE`                    |

##### `V8.GC_MC_EVACUATE`

| Change |    Delta |             % |           Time | Count |          Mean |            Max | Child                               |
| -----: | -------: | ------------: | -------------: | ----: | ------------: | -------------: | ----------------------------------- |
| -91.9% | -12.63ms | 55.6% → 32.5% | 13.7ms → 1.1ms |     2 | 6.9ms → 0.6ms | 12.5ms → 0.6ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS` |
| -81.5% |  -8.19ms | 40.7% → 54.4% | 10.0ms → 1.9ms |     2 | 5.0ms → 0.9ms |  5.9ms → 1.4ms | `V8.GC_MC_EVACUATE_COPY`            |
| -58.7% |  -0.41ms |   2.8% → 8.4% |  0.7ms → 0.3ms |     2 | 0.3ms → 0.1ms |  0.4ms → 0.2ms | `V8.GC_MC_EVACUATE_REBALANCE`       |
| -18.3% | -31.00µs |   0.7% → 4.0% |  0.2ms → 0.1ms |     2 |         0.1ms |          0.1ms | `V8.GC_MC_EVACUATE_PROLOGUE`        |
| -71.4% |  -5.00µs |  <0.1% → 0.1% |  7.0µs → 2.0µs |     2 | 3.5µs → 1.0µs |  5.0µs → 2.0µs | `V8.GC_MC_EVACUATE_CLEAN_UP`        |

##### `V8.GC_HEAP_EPILOGUE_SAFEPOINT`

| Change |   Delta |            % |  Time | Count |          Mean |             Max | Child                                  |
| -----: | ------: | -----------: | ----: | ----: | ------------: | --------------: | -------------------------------------- |
| -14.6% | -0.07ms | 2.2% → 14.0% | 0.4ms |   360 | 1.2µs → 1.1µs | 12.0µs → 24.0µs | `V8.GC_HEAP_EPILOGUE_REDUCE_NEW_SPACE` |

##### `V8.GC_MC_CLEAR`

| Change |    Delta |             % |           Time | Count |            Mean |             Max | Child                                    |
| -----: | -------: | ------------: | -------------: | ----: | --------------: | --------------: | ---------------------------------------- |
| -92.3% | -13.59ms | 93.4% → 64.9% | 14.7ms → 1.1ms |     2 |   7.4ms → 0.6ms |  14.0ms → 0.7ms | `V8.GC_MC_CLEAR_JOIN_JOB`                |
| -45.2% |  -0.33ms |  4.6% → 22.7% |  0.7ms → 0.4ms |     2 |   0.4ms → 0.2ms |   0.5ms → 0.3ms | `V8.GC_MC_CLEAR_WEAK_REFERENCES`         |
| -37.6% | -41.00µs |   0.7% → 3.9% |          0.1ms |     2 |  0.1ms → 34.0µs |  0.1ms → 40.0µs | `V8.GC_MC_CLEAR_MAPS`                    |
| -16.9% | -10.00µs |   0.4% → 2.8% | 0.1ms → 49.0µs |     2 | 29.5µs → 24.5µs | 43.0µs → 34.0µs | `V8.GC_MC_CLEAR_WEAK_LISTS`              |
| -35.7% |  -5.00µs |   0.1% → 0.5% | 14.0µs → 9.0µs |     2 |   7.0µs → 4.5µs |  12.0µs → 7.0µs | `V8.GC_MC_CLEAR_STRING_FORWARDING_TABLE` |

##### `V8.GC_MC_CLEAR_JOIN_JOB`

| Change |   Delta |            % |          Time | Count |  Mean |           Max | Child                         |
| -----: | ------: | -----------: | ------------: | ----: | ----: | ------------: | ----------------------------- |
| -59.4% | -0.53ms | 6.1% → 32.3% | 0.9ms → 0.4ms | 2 → 1 | 0.4ms | 0.6ms → 0.4ms | `V8.GC_MC_CLEAR_STRING_TABLE` |

##### `V8.GC_MC_EVACUATE_UPDATE_POINTERS`

| Change |    Delta |             % |           Time | Count |          Mean |            Max | Child                                              |
| -----: | -------: | ------------: | -------------: | ----: | ------------: | -------------: | -------------------------------------------------- |
| -95.4% | -12.12ms | 92.5% → 52.9% | 12.7ms → 0.6ms |     2 | 6.4ms → 0.3ms | 11.9ms → 0.3ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_TO_NEW_ROOTS`   |
| -47.4% |  -0.45ms |  6.9% → 45.1% |  1.0ms → 0.5ms |     2 | 0.5ms → 0.3ms |  0.6ms → 0.3ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_SLOTS_MAIN`     |
| -66.7% |  -8.00µs |   0.1% → 0.4% | 12.0µs → 4.0µs |     2 | 6.0µs → 2.0µs |  9.0µs → 2.0µs | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_WEAK`           |
| -83.3% |  -5.00µs |  <0.1% → 0.1% |  6.0µs → 1.0µs |     2 | 3.0µs → 0.5µs |  3.0µs → 1.0µs | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_CLIENT_HEAPS`   |
| -66.7% |  -2.00µs |  <0.1% → 0.1% |  3.0µs → 1.0µs |     2 | 1.5µs → 0.5µs |  2.0µs → 1.0µs | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_POINTER_TABLES` |

##### `V8.BytecodeBudgetInterruptWithStackCheck`

|  Change |   Delta |           % |           Time | Count |            Mean |            Max | Child                 |
| ------: | ------: | ----------: | -------------: | ----: | --------------: | -------------: | --------------------- |
| +145.7% | +0.05ms | 0.1% → 0.7% | 35.0µs → 0.1ms |     2 | 17.5µs → 43.0µs | 24.0µs → 0.1ms | `V8.HandleInterrupts` |

##### `V8.BytecodeBudgetInterrupt`

|  Change |    Delta |           % |         Time | Count |         Mean |          Max | Child            |
| ------: | -------: | ----------: | -----------: | ----: | -----------: | -----------: | ---------------- |
| removed | -48.00µs | 0.1% → 0.0% | 48.0µs → 0ms | 2 → 0 | 24.0µs → 0ms | 25.0µs → 0ms | `V8.GC_MC_SWEEP` |

### Self CPU time

#### Regressions

Thread spans with the largest increase in time on a CPU, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |            % |          CPU time |       Count |            Mean |             Max | Span                                           |
| ------: | --------: | -----------: | ----------------: | ----------: | --------------: | --------------: | ---------------------------------------------- |
|  +26.3% | +147.19ms |  4.2% → 9.7% | 560.1ms → 707.3ms | 799 → 1,106 |   0.7ms → 0.6ms |   5.2ms → 4.2ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
|  +14.7% |  +24.67ms |  1.3% → 2.6% | 168.1ms → 192.8ms |     26 → 15 |  6.5ms → 12.9ms | 22.0ms → 51.4ms | `V8.GC_MC_BACKGROUND_MARKING`                  |
|  +21.6% |   +6.91ms |  0.2% → 0.5% |   32.0ms → 38.9ms |      7 → 11 |   4.6ms → 3.5ms |   9.2ms → 9.7ms | `V8.GC_MC_BACKGROUND_SWEEPING`                 |
|  +67.3% |   +0.29ms |        <0.1% |     0.4ms → 0.7ms |           2 |   0.2ms → 0.4ms |   0.3ms → 0.5ms | `V8.GC_MC_MARK`                                |
|  +61.6% |   +0.14ms |        <0.1% |     0.2ms → 0.4ms |           2 |   0.1ms → 0.2ms |   0.2ms → 0.3ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL_JOIN`     |
|  +37.7% |   +0.14ms |        <0.1% |     0.4ms → 0.5ms |           6 |           0.1ms |   0.1ms → 0.2ms | `V8.GC_MC_MARK_ROOTS`                          |
| +100.0% |   +0.07ms |        <0.1% |             0.1ms |           6 | 11.2µs → 22.3µs |  32.0µs → 0.1ms | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING` |
|     new |   +0.06ms | 0.0% → <0.1% |       0ms → 0.1ms |       0 → 4 |    0ms → 15.0µs |    0ms → 18.0µs | `V8.GC_MC_BACKGROUND_EVACUATE_COPY`            |
| +103.3% |  +31.00µs |        <0.1% |    30.0µs → 0.1ms |           2 | 15.0µs → 30.5µs | 15.0µs → 45.0µs | `V8.GC_MC_PROLOGUE`                            |
|  +24.5% |  +13.00µs |        <0.1% |             0.1ms |           2 | 26.5µs → 33.0µs | 29.0µs → 34.0µs | `V8.GC_HEAP_EMBEDDER_TRACING_EPILOGUE`         |
|  +16.4% |  +11.00µs |        <0.1% |             0.1ms |          18 |   3.7µs → 4.3µs |           9.0µs | `fs.sync.lstat`                                |
|  +84.6% |  +11.00µs |        <0.1% |   13.0µs → 24.0µs |           2 |  6.5µs → 12.0µs | 12.0µs → 23.0µs | `V8.GC_MC_MARK_RETAIN_MAPS`                    |
|   +8.5% |  +11.00µs |        <0.1% |             0.1ms |           2 |           0.1ms |           0.1ms | `MajorGC`                                      |
|  +60.0% |   +9.00µs |        <0.1% |   15.0µs → 24.0µs |           6 |   2.5µs → 4.0µs |  6.0µs → 10.0µs | `V8.GC_MC_MARK_EMBEDDER_TRACING`               |
|  +32.1% |   +9.00µs |        <0.1% |   28.0µs → 37.0µs |           2 | 14.0µs → 18.5µs | 16.0µs → 25.0µs | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`          |
|  +85.7% |   +6.00µs |        <0.1% |    7.0µs → 13.0µs |           2 |   3.5µs → 6.5µs |  5.0µs → 10.0µs | `V8.GC_MC_CLEAR_WEAK_COLLECTIONS`              |
|  +42.9% |   +3.00µs |        <0.1% |    7.0µs → 10.0µs |           2 |   3.5µs → 5.0µs |   5.0µs → 6.0µs | `V8.GC_MC_FINISH_SWEEP_ARRAY_BUFFERS`          |
|     new |   +3.00µs | 0.0% → <0.1% |       0ms → 3.0µs |           2 |     0ms → 1.5µs |     0ms → 3.0µs | `V8.GC_MC_MARK_CLIENT_HEAPS`                   |
|  +50.0% |   +2.00µs |        <0.1% |     4.0µs → 6.0µs |           2 |   2.0µs → 3.0µs |   2.0µs → 5.0µs | `V8.GC_MC_MARK_FINISH_INCREMENTAL`             |
|   +8.3% |   +2.00µs |        <0.1% |   24.0µs → 26.0µs |           4 |   6.0µs → 6.5µs |   7.0µs → 8.0µs | `V8.GC_MC_MARK_EMBEDDER_PROLOGUE`              |

##### Garbage collection

| Change |     Delta |            % |          CPU time |       Count |           Mean |             Max | Span                                           |
| -----: | --------: | -----------: | ----------------: | ----------: | -------------: | --------------: | ---------------------------------------------- |
| +26.3% | +147.19ms |  4.2% → 9.7% | 560.1ms → 707.3ms | 799 → 1,106 |  0.7ms → 0.6ms |   5.2ms → 4.2ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
| +14.7% |  +24.67ms |  1.3% → 2.6% | 168.1ms → 192.8ms |     26 → 15 | 6.5ms → 12.9ms | 22.0ms → 51.4ms | `V8.GC_MC_BACKGROUND_MARKING`                  |
| +21.6% |   +6.91ms |  0.2% → 0.5% |   32.0ms → 38.9ms |      7 → 11 |  4.6ms → 3.5ms |   9.2ms → 9.7ms | `V8.GC_MC_BACKGROUND_SWEEPING`                 |
|    new |   +0.06ms | 0.0% → <0.1% |       0ms → 0.1ms |       0 → 4 |   0ms → 15.0µs |    0ms → 18.0µs | `V8.GC_MC_BACKGROUND_EVACUATE_COPY`            |
| +25.0% |   +1.00µs |        <0.1% |     4.0µs → 5.0µs |           2 |  2.0µs → 2.5µs |           3.0µs | `PageEvacuationJob started`                    |

##### Garbage collection pause

|  Change |    Delta |            % |        CPU time | Count |            Mean |             Max | Span                                           |
| ------: | -------: | -----------: | --------------: | ----: | --------------: | --------------: | ---------------------------------------------- |
|  +67.3% |  +0.29ms |        <0.1% |   0.4ms → 0.7ms |     2 |   0.2ms → 0.4ms |   0.3ms → 0.5ms | `V8.GC_MC_MARK`                                |
|  +61.6% |  +0.14ms |        <0.1% |   0.2ms → 0.4ms |     2 |   0.1ms → 0.2ms |   0.2ms → 0.3ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL_JOIN`     |
|  +37.7% |  +0.14ms |        <0.1% |   0.4ms → 0.5ms |     6 |           0.1ms |   0.1ms → 0.2ms | `V8.GC_MC_MARK_ROOTS`                          |
| +100.0% |  +0.07ms |        <0.1% |           0.1ms |     6 | 11.2µs → 22.3µs |  32.0µs → 0.1ms | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING` |
| +103.3% | +31.00µs |        <0.1% |  30.0µs → 0.1ms |     2 | 15.0µs → 30.5µs | 15.0µs → 45.0µs | `V8.GC_MC_PROLOGUE`                            |
|  +24.5% | +13.00µs |        <0.1% |           0.1ms |     2 | 26.5µs → 33.0µs | 29.0µs → 34.0µs | `V8.GC_HEAP_EMBEDDER_TRACING_EPILOGUE`         |
|  +84.6% | +11.00µs |        <0.1% | 13.0µs → 24.0µs |     2 |  6.5µs → 12.0µs | 12.0µs → 23.0µs | `V8.GC_MC_MARK_RETAIN_MAPS`                    |
|   +8.5% | +11.00µs |        <0.1% |           0.1ms |     2 |           0.1ms |           0.1ms | `MajorGC`                                      |
|  +60.0% |  +9.00µs |        <0.1% | 15.0µs → 24.0µs |     6 |   2.5µs → 4.0µs |  6.0µs → 10.0µs | `V8.GC_MC_MARK_EMBEDDER_TRACING`               |
|  +32.1% |  +9.00µs |        <0.1% | 28.0µs → 37.0µs |     2 | 14.0µs → 18.5µs | 16.0µs → 25.0µs | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`          |
|  +85.7% |  +6.00µs |        <0.1% |  7.0µs → 13.0µs |     2 |   3.5µs → 6.5µs |  5.0µs → 10.0µs | `V8.GC_MC_CLEAR_WEAK_COLLECTIONS`              |
|  +42.9% |  +3.00µs |        <0.1% |  7.0µs → 10.0µs |     2 |   3.5µs → 5.0µs |   5.0µs → 6.0µs | `V8.GC_MC_FINISH_SWEEP_ARRAY_BUFFERS`          |
|     new |  +3.00µs | 0.0% → <0.1% |     0ms → 3.0µs |     2 |     0ms → 1.5µs |     0ms → 3.0µs | `V8.GC_MC_MARK_CLIENT_HEAPS`                   |
|  +50.0% |  +2.00µs |        <0.1% |   4.0µs → 6.0µs |     2 |   2.0µs → 3.0µs |   2.0µs → 5.0µs | `V8.GC_MC_MARK_FINISH_INCREMENTAL`             |
|   +8.3% |  +2.00µs |        <0.1% | 24.0µs → 26.0µs |     4 |   6.0µs → 6.5µs |   7.0µs → 8.0µs | `V8.GC_MC_MARK_EMBEDDER_PROLOGUE`              |
|  +12.5% |  +1.00µs |        <0.1% |   8.0µs → 9.0µs |     2 |   4.0µs → 4.5µs |   6.0µs → 8.0µs | `V8.GC_MC_MARK_FULL_CLOSURE`                   |
|  +14.3% |  +1.00µs |        <0.1% |   7.0µs → 8.0µs |     2 |   3.5µs → 4.0µs |   5.0µs → 4.0µs | `V8.GC_MC_SWEEP_START_JOBS`                    |

##### I/O

| Change |    Delta |     % | CPU time | Count |          Mean |   Max | Span            |
| -----: | -------: | ----: | -------: | ----: | ------------: | ----: | --------------- |
| +16.4% | +11.00µs | <0.1% |    0.1ms |    18 | 3.7µs → 4.3µs | 9.0µs | `fs.sync.lstat` |

#### Improvements

Thread spans with the largest decrease in time on a CPU, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

| Change |     Delta |            % |          CPU time |         Count |            Mean |             Max | Span                                          |
| -----: | --------: | -----------: | ----------------: | ------------: | --------------: | --------------: | --------------------------------------------- |
| -26.7% | -166.94ms |  4.7% → 6.3% | 624.5ms → 457.6ms |     373 → 389 |   1.7ms → 1.2ms | 12.8ms → 10.2ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`           |
| -15.2% |  -13.41ms |  0.7% → 1.0% |   88.5ms → 75.1ms | 2,122 → 2,524 | 41.7µs → 29.7µs |   0.6ms → 0.4ms | `V8.HandleInterrupts`                         |
|  -5.0% |  -12.73ms |  1.9% → 3.3% | 256.7ms → 243.9ms |           358 |           0.7ms |   1.3ms → 1.4ms | `V8.GC_SCAVENGER_SCAVENGE`                    |
| -73.7% |  -11.98ms |         0.1% |    16.3ms → 4.3ms |     920 → 299 | 17.7µs → 14.3µs |           0.1ms | `V8.GC_MC_INCREMENTAL`                        |
| -15.1% |   -8.90ms |  0.4% → 0.7% |   58.8ms → 49.9ms | 1,415 → 1,488 | 41.6µs → 33.5µs |   0.3ms → 0.2ms | `fs.sync.open`                                |
| -28.8% |   -6.38ms |         0.2% |   22.1ms → 15.7ms | 1,415 → 1,487 | 15.6µs → 10.6µs |   4.3ms → 6.4ms | `fs.sync.read`                                |
|  -8.4% |   -5.09ms |  0.5% → 0.8% |   60.4ms → 55.3ms | 7,859 → 7,319 |   7.7µs → 7.6µs |           0.3ms | `V8.BytecodeBudgetInterrupt`                  |
| -52.3% |   -4.08ms |         0.1% |     7.8ms → 3.7ms |       56 → 31 |           0.1ms |           0.2ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail` |
| -25.2% |   -2.25ms |         0.1% |     9.0ms → 6.7ms |           358 | 25.0µs → 18.7µs |   0.3ms → 0.1ms | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`         |
| -20.7% |   -2.18ms |         0.1% |    10.6ms → 8.4ms |           358 | 29.5µs → 23.4µs |           0.2ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`           |
| -17.1% |   -2.01ms |         0.1% |    11.8ms → 9.8ms |           358 | 32.9µs → 27.3µs |           0.1ms | `V8.GC_SCAVENGER`                             |
|  -7.2% |   -1.52ms |  0.2% → 0.3% |   21.0ms → 19.5ms |           358 |           0.1ms |           0.1ms | `MinorGC`                                     |
| -56.6% |   -1.36ms |        <0.1% |     2.4ms → 1.0ms |           358 |   6.7µs → 2.9µs |   0.9ms → 0.4ms | `V8.GC_SCAVENGER_SCAVENGE_UPDATE_REFS`        |
|  -9.3% |   -1.27ms |  0.1% → 0.2% |   13.7ms → 12.4ms | 2,110 → 2,506 |   6.5µs → 5.0µs |  49.0µs → 0.1ms | `V8.StackGuard`                               |
|  -4.4% |   -1.24ms |  0.2% → 0.4% |   28.2ms → 27.0ms |           358 |           0.1ms |   0.3ms → 0.2ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`              |
| -24.7% |   -1.19ms |        <0.1% |     4.8ms → 3.6ms |     236 → 209 | 20.4µs → 17.4µs |           0.1ms | `V8.GC_BACKGROUND_UNPARK`                     |
| -53.3% |   -1.06ms |        <0.1% |     2.0ms → 0.9ms |     920 → 299 |   2.2µs → 3.1µs | 24.0µs → 33.0µs | `V8.GCIncrementalMarking`                     |
| -23.5% |   -1.01ms |        <0.1% |     4.3ms → 3.3ms |     165 → 126 |          26.1µs |           0.1ms | `V8.GC_BACKGROUND_SAFEPOINT`                  |
|  -7.2% |   -1.00ms |  0.1% → 0.2% |   13.8ms → 12.8ms |           358 | 38.6µs → 35.8µs |           0.1ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`     |
| -19.8% |   -0.96ms | <0.1% → 0.1% |     4.9ms → 3.9ms |           358 | 13.6µs → 10.9µs |  0.1ms → 43.0µs | `V8.GCScavenger`                              |

##### Garbage collection

|  Change |    Delta |            % |        CPU time |     Count |            Mean |             Max | Span                                            |
| ------: | -------: | -----------: | --------------: | --------: | --------------: | --------------: | ----------------------------------------------- |
|  -52.3% |  -4.08ms |         0.1% |   7.8ms → 3.7ms |   56 → 31 |           0.1ms |           0.2ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail`   |
|  -24.7% |  -1.19ms |        <0.1% |   4.8ms → 3.6ms | 236 → 209 | 20.4µs → 17.4µs |           0.1ms | `V8.GC_BACKGROUND_UNPARK`                       |
|  -23.5% |  -1.01ms |        <0.1% |   4.3ms → 3.3ms | 165 → 126 |          26.1µs |           0.1ms | `V8.GC_BACKGROUND_SAFEPOINT`                    |
|  -68.2% |  -0.52ms |        <0.1% |   0.8ms → 0.2ms | 922 → 301 |           0.8µs |  13.0µs → 4.0µs | `Major concurrent marking rescheduled`          |
|  -18.3% |  -0.31ms |        <0.1% |   1.7ms → 1.4ms |   26 → 25 |           0.1ms |           0.1ms | `V8.GCDeoptMarkedAllocationSites`               |
|  -57.9% |  -0.19ms |        <0.1% |   0.3ms → 0.1ms |   86 → 66 |   3.8µs → 2.1µs | 32.0µs → 12.0µs | `RememberedSetUpdatingItem::Process`            |
| removed |  -0.15ms | <0.1% → 0.0% |     0.1ms → 0ms |    12 → 0 |    12.3µs → 0ms |    26.0µs → 0ms | `ConcurrentMarking::RunMajor Preempted`         |
|  -24.5% |  -0.09ms |        <0.1% |   0.4ms → 0.3ms |   51 → 53 |   7.4µs → 5.3µs | 22.0µs → 21.0µs | `V8.GC_MINOR_MS_BACKGROUND_SWEEPING`            |
|  -49.4% |  -0.09ms |        <0.1% |   0.2ms → 0.1ms |   56 → 31 |   3.1µs → 2.9µs | 21.0µs → 10.0µs | `FullEvacuator::RawEvacuatePage`                |
|  -52.7% |  -0.08ms |        <0.1% |           0.1ms |   56 → 31 |   2.6µs → 2.3µs |   7.0µs → 5.0µs | `Evacuator::EvacuatePage`                       |
|   -8.5% | -47.00µs |        <0.1% |   0.6ms → 0.5ms |   51 → 53 |  10.8µs → 9.5µs | 31.0µs → 25.0µs | `V8.GC_BACKGROUND_YOUNG_ARRAY_BUFFER_SWEEP`     |
|  -70.2% | -33.00µs |        <0.1% | 47.0µs → 14.0µs |     4 → 1 | 11.8µs → 14.0µs | 25.0µs → 14.0µs | `Major concurrent marking paused`               |
|  -93.1% | -27.00µs |        <0.1% |  29.0µs → 2.0µs |     4 → 1 |   7.3µs → 2.0µs |  25.0µs → 2.0µs | `Major concurrent marking resumed`              |
|  -19.3% | -22.00µs |        <0.1% |           0.1ms |         2 |  0.1ms → 46.0µs |           0.1ms | `MarkCompactCollector::EvacuatePagesInParallel` |
|   -5.4% | -21.00µs |        <0.1% |           0.4ms |       358 |   1.1µs → 1.0µs | 13.0µs → 11.0µs | `Parallel scavenge started`                     |
|  -75.0% |  -3.00µs |        <0.1% |   4.0µs → 1.0µs |         2 |   2.0µs → 0.5µs |   3.0µs → 1.0µs | `ClearStringTableJob started`                   |
|  -60.0% |  -3.00µs |        <0.1% |   5.0µs → 2.0µs |         2 |   2.5µs → 1.0µs |   3.0µs → 1.0µs | `EphemeronTableUpdatingItem::Process`           |
|  -18.8% |  -3.00µs |        <0.1% | 16.0µs → 13.0µs |         2 |   8.0µs → 6.5µs |  11.0µs → 9.0µs | `V8.GCHandleGCRequest`                          |
|  -40.0% |  -2.00µs |        <0.1% |   5.0µs → 3.0µs |         2 |   2.5µs → 1.5µs |   4.0µs → 2.0µs | `PointersUpdatingJob started`                   |
|   -3.3% |  -1.00µs |        <0.1% | 30.0µs → 29.0µs |         2 | 15.0µs → 14.5µs | 20.0µs → 24.0µs | `V8.GC_BACKGROUND_FULL_ARRAY_BUFFER_SWEEP`      |

##### Garbage collection pause

| Change |     Delta |            % |          CPU time |     Count |            Mean |             Max | Span                                                   |
| -----: | --------: | -----------: | ----------------: | --------: | --------------: | --------------: | ------------------------------------------------------ |
| -26.7% | -166.94ms |  4.7% → 6.3% | 624.5ms → 457.6ms | 373 → 389 |   1.7ms → 1.2ms | 12.8ms → 10.2ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`                    |
|  -5.0% |  -12.73ms |  1.9% → 3.3% | 256.7ms → 243.9ms |       358 |           0.7ms |   1.3ms → 1.4ms | `V8.GC_SCAVENGER_SCAVENGE`                             |
| -73.7% |  -11.98ms |         0.1% |    16.3ms → 4.3ms | 920 → 299 | 17.7µs → 14.3µs |           0.1ms | `V8.GC_MC_INCREMENTAL`                                 |
| -25.2% |   -2.25ms |         0.1% |     9.0ms → 6.7ms |       358 | 25.0µs → 18.7µs |   0.3ms → 0.1ms | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`                  |
| -20.7% |   -2.18ms |         0.1% |    10.6ms → 8.4ms |       358 | 29.5µs → 23.4µs |           0.2ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`                    |
| -17.1% |   -2.01ms |         0.1% |    11.8ms → 9.8ms |       358 | 32.9µs → 27.3µs |           0.1ms | `V8.GC_SCAVENGER`                                      |
|  -7.2% |   -1.52ms |  0.2% → 0.3% |   21.0ms → 19.5ms |       358 |           0.1ms |           0.1ms | `MinorGC`                                              |
| -56.6% |   -1.36ms |        <0.1% |     2.4ms → 1.0ms |       358 |   6.7µs → 2.9µs |   0.9ms → 0.4ms | `V8.GC_SCAVENGER_SCAVENGE_UPDATE_REFS`                 |
|  -4.4% |   -1.24ms |  0.2% → 0.4% |   28.2ms → 27.0ms |       358 |           0.1ms |   0.3ms → 0.2ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`                       |
| -53.3% |   -1.06ms |        <0.1% |     2.0ms → 0.9ms | 920 → 299 |   2.2µs → 3.1µs | 24.0µs → 33.0µs | `V8.GCIncrementalMarking`                              |
|  -7.2% |   -1.00ms |  0.1% → 0.2% |   13.8ms → 12.8ms |       358 | 38.6µs → 35.8µs |           0.1ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`              |
| -19.8% |   -0.96ms | <0.1% → 0.1% |     4.9ms → 3.9ms |       358 | 13.6µs → 10.9µs |  0.1ms → 43.0µs | `V8.GCScavenger`                                       |
| -32.3% |   -0.75ms |        <0.1% |     2.3ms → 1.6ms |       363 |   6.4µs → 4.3µs | 33.0µs → 25.0µs | `V8.GC_TIME_TO_SAFEPOINT`                              |
| -57.3% |   -0.64ms |        <0.1% |     1.1ms → 0.5ms | 920 → 299 |   1.2µs → 1.6µs | 13.0µs → 31.0µs | `V8.GC_MC_INCREMENTAL_EMBEDDER_TRACING`                |
| -48.5% |   -0.55ms |        <0.1% |     1.1ms → 0.6ms |         2 |   0.6ms → 0.3ms |   0.8ms → 0.3ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_TO_NEW_ROOTS`       |
| -18.7% |   -0.53ms |        <0.1% |     2.8ms → 2.3ms |       360 |   7.9µs → 6.4µs |           0.1ms | `V8.GC_HEAP_EPILOGUE_SAFEPOINT`                        |
| -67.2% |   -0.46ms |        <0.1% |     0.7ms → 0.2ms |    14 → 4 |  48.9µs → 0.1ms |   0.4ms → 0.2ms | `V8.GC_MC_SWEEP`                                       |
| -59.0% |   -0.41ms |        <0.1% |     0.7ms → 0.3ms |         2 |   0.3ms → 0.1ms |   0.4ms → 0.2ms | `V8.GC_MC_EVACUATE_REBALANCE`                          |
| -29.3% |   -0.35ms |        <0.1% |     1.2ms → 0.9ms |       358 |   3.4µs → 2.4µs | 39.0µs → 11.0µs | `V8.GC_SCAVENGER_SCAVENGE_WEAK_GLOBAL_HANDLES_PROCESS` |
| -68.1% |   -0.30ms |        <0.1% |     0.4ms → 0.1ms |         2 |   0.2ms → 0.1ms |   0.3ms → 0.1ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS_SLOTS_MAIN`         |

##### Script

| Change |    Delta |           % |        CPU time |         Count |            Mean |            Max | Span                                       |
| -----: | -------: | ----------: | --------------: | ------------: | --------------: | -------------: | ------------------------------------------ |
| -15.2% | -13.41ms | 0.7% → 1.0% | 88.5ms → 75.1ms | 2,122 → 2,524 | 41.7µs → 29.7µs |  0.6ms → 0.4ms | `V8.HandleInterrupts`                      |
|  -8.4% |  -5.09ms | 0.5% → 0.8% | 60.4ms → 55.3ms | 7,859 → 7,319 |   7.7µs → 7.6µs |          0.3ms | `V8.BytecodeBudgetInterrupt`               |
|  -9.3% |  -1.27ms | 0.1% → 0.2% | 13.7ms → 12.4ms | 2,110 → 2,506 |   6.5µs → 5.0µs | 49.0µs → 0.1ms | `V8.StackGuard`                            |
|  -1.6% |  -0.13ms |        0.1% |   7.8ms → 7.7ms |     525 → 535 | 14.9µs → 14.4µs |          0.3ms | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### I/O

| Change |    Delta |           % |        CPU time |           Count |            Mean |             Max | Span               |
| -----: | -------: | ----------: | --------------: | --------------: | --------------: | --------------: | ------------------ |
| -15.1% |  -8.90ms | 0.4% → 0.7% | 58.8ms → 49.9ms |   1,415 → 1,488 | 41.6µs → 33.5µs |   0.3ms → 0.2ms | `fs.sync.open`     |
| -28.8% |  -6.38ms |        0.2% | 22.1ms → 15.7ms |   1,415 → 1,487 | 15.6µs → 10.6µs |   4.3ms → 6.4ms | `fs.sync.read`     |
|  -1.0% |  -0.40ms | 0.3% → 0.6% | 41.3ms → 40.9ms | 12,577 → 13,276 |   3.3µs → 3.1µs |           0.1ms | `fs.sync.stat`     |
|  -9.6% |  -0.37ms |       <0.1% |   3.8ms → 3.4ms |   1,415 → 1,487 |   2.7µs → 2.3µs | 36.0µs → 23.0µs | `fs.sync.close`    |
|  -3.8% |  -0.25ms |        0.1% |   6.8ms → 6.5ms |       279 → 280 | 24.2µs → 23.2µs |           0.1ms | `fs.sync.realpath` |
|  -3.8% |  -0.06ms |       <0.1% |   1.7ms → 1.6ms |              28 |           0.1ms |           0.1ms | `fs.sync.readdir`  |
|  -1.4% | -38.00µs |       <0.1% |           2.6ms |   1,414 → 1,487 |   1.9µs → 1.7µs | 21.0µs → 13.0µs | `fs.sync.fstat`    |
| -28.6% |  -2.00µs |       <0.1% |   7.0µs → 5.0µs |               1 |   7.0µs → 5.0µs |   7.0µs → 5.0µs | `fs.sync.readlink` |

### Total CPU time

#### Regressions

Thread spans with the largest increase in time on a CPU, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |            % |          CPU time |       Count |            Mean |             Max | Span                                           |
| ------: | --------: | -----------: | ----------------: | ----------: | --------------: | --------------: | ---------------------------------------------- |
|  +26.3% | +147.19ms |  4.2% → 9.7% | 560.1ms → 707.3ms | 799 → 1,106 |   0.7ms → 0.6ms |   5.2ms → 4.2ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
|  +14.6% |  +24.53ms |  1.3% → 2.6% | 168.3ms → 192.8ms |     26 → 15 |  6.5ms → 12.9ms | 22.1ms → 51.4ms | `V8.GC_MC_BACKGROUND_MARKING`                  |
|  +21.6% |   +6.91ms |  0.2% → 0.5% |   32.0ms → 38.9ms |      7 → 11 |   4.6ms → 3.5ms |   9.2ms → 9.7ms | `V8.GC_MC_BACKGROUND_SWEEPING`                 |
|     new |   +3.61ms | 0.0% → <0.1% |       0ms → 3.6ms |       0 → 4 |     0ms → 0.9ms |     0ms → 0.9ms | `V8.GC_MC_BACKGROUND_EVACUATE_COPY`            |
|  +66.7% |   +0.66ms |        <0.1% |     1.0ms → 1.6ms |           2 |   0.5ms → 0.8ms |   0.6ms → 1.2ms | `V8.GC_MC_MARK`                                |
|  +63.9% |   +0.22ms |        <0.1% |     0.3ms → 0.6ms |           2 |   0.2ms → 0.3ms |   0.2ms → 0.4ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`          |
|  +61.6% |   +0.14ms |        <0.1% |     0.2ms → 0.4ms |           2 |   0.1ms → 0.2ms |   0.2ms → 0.3ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL_JOIN`     |
|  +37.0% |   +0.14ms |        <0.1% |     0.4ms → 0.5ms |           6 |           0.1ms |   0.1ms → 0.2ms | `V8.GC_MC_MARK_ROOTS`                          |
|  +98.5% |   +0.07ms |        <0.1% |             0.1ms |           6 | 11.3µs → 22.5µs |  33.0µs → 0.1ms | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING` |
| +103.3% |  +31.00µs |        <0.1% |    30.0µs → 0.1ms |           2 | 15.0µs → 30.5µs | 15.0µs → 45.0µs | `V8.GC_MC_PROLOGUE`                            |
|  +24.5% |  +13.00µs |        <0.1% |             0.1ms |           2 | 26.5µs → 33.0µs | 29.0µs → 34.0µs | `V8.GC_HEAP_EMBEDDER_TRACING_EPILOGUE`         |
|  +16.4% |  +11.00µs |        <0.1% |             0.1ms |          18 |   3.7µs → 4.3µs |           9.0µs | `fs.sync.lstat`                                |
|  +84.6% |  +11.00µs |        <0.1% |   13.0µs → 24.0µs |           2 |  6.5µs → 12.0µs | 12.0µs → 23.0µs | `V8.GC_MC_MARK_RETAIN_MAPS`                    |
|  +60.0% |   +9.00µs |        <0.1% |   15.0µs → 24.0µs |           6 |   2.5µs → 4.0µs |  6.0µs → 10.0µs | `V8.GC_MC_MARK_EMBEDDER_TRACING`               |
|  +85.7% |   +6.00µs |        <0.1% |    7.0µs → 13.0µs |           2 |   3.5µs → 6.5µs |  5.0µs → 10.0µs | `V8.GC_MC_CLEAR_WEAK_COLLECTIONS`              |
|  +16.7% |   +4.00µs |        <0.1% |   24.0µs → 28.0µs |           2 | 12.0µs → 14.0µs | 15.0µs → 14.0µs | `V8.GC_MC_MARK_FULL_CLOSURE`                   |
|  +42.9% |   +3.00µs |        <0.1% |    7.0µs → 10.0µs |           2 |   3.5µs → 5.0µs |   5.0µs → 6.0µs | `V8.GC_MC_FINISH_SWEEP_ARRAY_BUFFERS`          |
|     new |   +3.00µs | 0.0% → <0.1% |       0ms → 3.0µs |           2 |     0ms → 1.5µs |     0ms → 3.0µs | `V8.GC_MC_MARK_CLIENT_HEAPS`                   |
|  +50.0% |   +2.00µs |        <0.1% |     4.0µs → 6.0µs |           2 |   2.0µs → 3.0µs |   2.0µs → 5.0µs | `V8.GC_MC_MARK_FINISH_INCREMENTAL`             |
|   +8.3% |   +2.00µs |        <0.1% |   24.0µs → 26.0µs |           4 |   6.0µs → 6.5µs |   7.0µs → 8.0µs | `V8.GC_MC_MARK_EMBEDDER_PROLOGUE`              |

##### Garbage collection

| Change |     Delta |            % |          CPU time |       Count |           Mean |             Max | Span                                           |
| -----: | --------: | -----------: | ----------------: | ----------: | -------------: | --------------: | ---------------------------------------------- |
| +26.3% | +147.19ms |  4.2% → 9.7% | 560.1ms → 707.3ms | 799 → 1,106 |  0.7ms → 0.6ms |   5.2ms → 4.2ms | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
| +14.6% |  +24.53ms |  1.3% → 2.6% | 168.3ms → 192.8ms |     26 → 15 | 6.5ms → 12.9ms | 22.1ms → 51.4ms | `V8.GC_MC_BACKGROUND_MARKING`                  |
| +21.6% |   +6.91ms |  0.2% → 0.5% |   32.0ms → 38.9ms |      7 → 11 |  4.6ms → 3.5ms |   9.2ms → 9.7ms | `V8.GC_MC_BACKGROUND_SWEEPING`                 |
|    new |   +3.61ms | 0.0% → <0.1% |       0ms → 3.6ms |       0 → 4 |    0ms → 0.9ms |     0ms → 0.9ms | `V8.GC_MC_BACKGROUND_EVACUATE_COPY`            |
| +25.0% |   +1.00µs |        <0.1% |     4.0µs → 5.0µs |           2 |  2.0µs → 2.5µs |           3.0µs | `PageEvacuationJob started`                    |

##### Garbage collection pause

|  Change |    Delta |            % |        CPU time | Count |            Mean |             Max | Span                                           |
| ------: | -------: | -----------: | --------------: | ----: | --------------: | --------------: | ---------------------------------------------- |
|  +66.7% |  +0.66ms |        <0.1% |   1.0ms → 1.6ms |     2 |   0.5ms → 0.8ms |   0.6ms → 1.2ms | `V8.GC_MC_MARK`                                |
|  +63.9% |  +0.22ms |        <0.1% |   0.3ms → 0.6ms |     2 |   0.2ms → 0.3ms |   0.2ms → 0.4ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL`          |
|  +61.6% |  +0.14ms |        <0.1% |   0.2ms → 0.4ms |     2 |   0.1ms → 0.2ms |   0.2ms → 0.3ms | `V8.GC_MC_MARK_FULL_CLOSURE_PARALLEL_JOIN`     |
|  +37.0% |  +0.14ms |        <0.1% |   0.4ms → 0.5ms |     6 |           0.1ms |   0.1ms → 0.2ms | `V8.GC_MC_MARK_ROOTS`                          |
|  +98.5% |  +0.07ms |        <0.1% |           0.1ms |     6 | 11.3µs → 22.5µs |  33.0µs → 0.1ms | `V8.GC_MC_MARK_WEAK_CLOSURE_EPHEMERON_MARKING` |
| +103.3% | +31.00µs |        <0.1% |  30.0µs → 0.1ms |     2 | 15.0µs → 30.5µs | 15.0µs → 45.0µs | `V8.GC_MC_PROLOGUE`                            |
|  +24.5% | +13.00µs |        <0.1% |           0.1ms |     2 | 26.5µs → 33.0µs | 29.0µs → 34.0µs | `V8.GC_HEAP_EMBEDDER_TRACING_EPILOGUE`         |
|  +84.6% | +11.00µs |        <0.1% | 13.0µs → 24.0µs |     2 |  6.5µs → 12.0µs | 12.0µs → 23.0µs | `V8.GC_MC_MARK_RETAIN_MAPS`                    |
|  +60.0% |  +9.00µs |        <0.1% | 15.0µs → 24.0µs |     6 |   2.5µs → 4.0µs |  6.0µs → 10.0µs | `V8.GC_MC_MARK_EMBEDDER_TRACING`               |
|  +85.7% |  +6.00µs |        <0.1% |  7.0µs → 13.0µs |     2 |   3.5µs → 6.5µs |  5.0µs → 10.0µs | `V8.GC_MC_CLEAR_WEAK_COLLECTIONS`              |
|  +16.7% |  +4.00µs |        <0.1% | 24.0µs → 28.0µs |     2 | 12.0µs → 14.0µs | 15.0µs → 14.0µs | `V8.GC_MC_MARK_FULL_CLOSURE`                   |
|  +42.9% |  +3.00µs |        <0.1% |  7.0µs → 10.0µs |     2 |   3.5µs → 5.0µs |   5.0µs → 6.0µs | `V8.GC_MC_FINISH_SWEEP_ARRAY_BUFFERS`          |
|     new |  +3.00µs | 0.0% → <0.1% |     0ms → 3.0µs |     2 |     0ms → 1.5µs |     0ms → 3.0µs | `V8.GC_MC_MARK_CLIENT_HEAPS`                   |
|  +50.0% |  +2.00µs |        <0.1% |   4.0µs → 6.0µs |     2 |   2.0µs → 3.0µs |   2.0µs → 5.0µs | `V8.GC_MC_MARK_FINISH_INCREMENTAL`             |
|   +8.3% |  +2.00µs |        <0.1% | 24.0µs → 26.0µs |     4 |   6.0µs → 6.5µs |   7.0µs → 8.0µs | `V8.GC_MC_MARK_EMBEDDER_PROLOGUE`              |
|  +14.3% |  +1.00µs |        <0.1% |   7.0µs → 8.0µs |     2 |   3.5µs → 4.0µs |   5.0µs → 4.0µs | `V8.GC_MC_SWEEP_START_JOBS`                    |

##### I/O

| Change |    Delta |     % | CPU time | Count |          Mean |   Max | Span            |
| -----: | -------: | ----: | -------: | ----: | ------------: | ----: | --------------- |
| +16.4% | +11.00µs | <0.1% |    0.1ms |    18 | 3.7µs → 4.3µs | 9.0µs | `fs.sync.lstat` |

#### Improvements

Thread spans with the largest decrease in time on a CPU, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

| Change |     Delta |            % |          CPU time |         Count |            Mean |             Max | Span                                            |
| -----: | --------: | -----------: | ----------------: | ------------: | --------------: | --------------: | ----------------------------------------------- |
| -19.5% | -194.73ms | 7.5% → 11.0% | 997.6ms → 802.8ms |           358 |   2.8ms → 2.2ms | 13.7ms → 10.9ms | `MinorGC`                                       |
| -19.8% | -193.07ms | 7.3% → 10.7% | 974.3ms → 781.2ms |           358 |   2.7ms → 2.2ms | 13.7ms → 10.9ms | `V8.GCScavenger`                                |
| -19.8% | -191.18ms | 7.3% → 10.6% | 966.6ms → 775.4ms |           358 |   2.7ms → 2.2ms | 13.6ms → 10.8ms | `V8.GC_SCAVENGER`                               |
| -19.9% | -188.43ms | 7.1% → 10.4% | 948.8ms → 760.4ms |           358 |   2.7ms → 2.1ms | 13.5ms → 10.8ms | `V8.GC_SCAVENGER_SCAVENGE`                      |
| -26.3% | -167.96ms |  4.8% → 6.4% | 638.7ms → 470.7ms |           358 |   1.8ms → 1.3ms | 12.9ms → 10.2ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE`       |
| -26.7% | -166.94ms |  4.7% → 6.3% | 624.5ms → 457.6ms |     373 → 389 |   1.7ms → 1.2ms | 12.8ms → 10.2ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`             |
| -21.7% |  -25.92ms |  0.9% → 1.3% |  119.5ms → 93.6ms | 2,110 → 2,506 |  0.1ms → 37.4µs |   9.1ms → 2.8ms | `V8.StackGuard`                                 |
| -22.9% |  -24.28ms |  0.8% → 1.1% |  106.1ms → 81.8ms | 2,122 → 2,524 |  0.1ms → 32.4µs |   9.1ms → 2.8ms | `V8.HandleInterrupts`                           |
| -70.5% |  -14.19ms |  0.2% → 0.1% |    20.1ms → 5.9ms |     920 → 299 | 21.9µs → 19.8µs |           0.1ms | `V8.GCIncrementalMarking`                       |
| -72.4% |  -13.13ms |         0.1% |    18.1ms → 5.0ms |     920 → 299 | 19.7µs → 16.7µs |           0.1ms | `V8.GC_MC_INCREMENTAL`                          |
| -65.5% |   -9.96ms |         0.1% |    15.2ms → 5.2ms |             2 |   7.6ms → 2.6ms |   9.0ms → 2.8ms | `V8.GCFinalizeMC`                               |
| -64.7% |   -9.95ms |         0.1% |    15.4ms → 5.4ms |             2 |   7.7ms → 2.7ms |   9.1ms → 2.8ms | `V8.GCHandleGCRequest`                          |
| -64.8% |   -9.95ms |         0.1% |    15.4ms → 5.4ms |             2 |   7.7ms → 2.7ms |   9.1ms → 2.8ms | `MajorGC`                                       |
| -65.5% |   -9.94ms |         0.1% |    15.2ms → 5.2ms |             2 |   7.6ms → 2.6ms |   9.0ms → 2.8ms | `V8.GC_MARK_COMPACTOR`                          |
| -83.0% |   -9.57ms | 0.1% → <0.1% |    11.5ms → 2.0ms |             4 |   2.9ms → 0.5ms |   6.9ms → 1.0ms | `V8.GC_MC_EVACUATE`                             |
| -15.1% |   -8.90ms |  0.4% → 0.7% |   58.8ms → 49.9ms | 1,415 → 1,488 | 41.6µs → 33.5µs |   0.3ms → 0.2ms | `fs.sync.open`                                  |
| -93.4% |   -7.95ms | 0.1% → <0.1% |     8.5ms → 0.6ms |             2 |   4.3ms → 0.3ms |   5.6ms → 0.4ms | `V8.GC_MC_EVACUATE_COPY`                        |
| -94.2% |   -7.95ms | 0.1% → <0.1% |     8.4ms → 0.5ms |             2 |   4.2ms → 0.2ms |   5.5ms → 0.4ms | `MarkCompactCollector::EvacuatePagesInParallel` |
| -95.3% |   -7.92ms | 0.1% → <0.1% |     8.3ms → 0.4ms |             2 |   4.2ms → 0.2ms |   5.5ms → 0.3ms | `V8.GC_MC_EVACUATE_COPY_PARALLEL`               |
| -28.8% |   -6.38ms |         0.2% |   22.1ms → 15.7ms | 1,415 → 1,487 | 15.6µs → 10.6µs |   4.3ms → 6.4ms | `fs.sync.read`                                  |

##### Garbage collection

|  Change |    Delta |            % |        CPU time |     Count |            Mean |             Max | Span                                            |
| ------: | -------: | -----------: | --------------: | --------: | --------------: | --------------: | ----------------------------------------------- |
|  -64.7% |  -9.95ms |         0.1% |  15.4ms → 5.4ms |         2 |   7.7ms → 2.7ms |   9.1ms → 2.8ms | `V8.GCHandleGCRequest`                          |
|  -94.2% |  -7.95ms | 0.1% → <0.1% |   8.4ms → 0.5ms |         2 |   4.2ms → 0.2ms |   5.5ms → 0.4ms | `MarkCompactCollector::EvacuatePagesInParallel` |
|  -52.3% |  -4.32ms |         0.1% |   8.3ms → 3.9ms |   56 → 31 |           0.1ms |   0.3ms → 0.2ms | `Evacuator::EvacuatePage`                       |
|  -52.3% |  -4.24ms |         0.1% |   8.1ms → 3.9ms |   56 → 31 |           0.1ms |   0.3ms → 0.2ms | `FullEvacuator::RawEvacuatePage`                |
|  -52.4% |  -4.15ms |         0.1% |   7.9ms → 3.8ms |   56 → 31 |           0.1ms |           0.2ms | `LiveObjectVisitor::VisitMarkedObjectsNoFail`   |
|  -24.7% |  -1.19ms |        <0.1% |   4.8ms → 3.6ms | 236 → 209 | 20.4µs → 17.4µs |           0.1ms | `V8.GC_BACKGROUND_UNPARK`                       |
|  -23.5% |  -1.01ms |        <0.1% |   4.3ms → 3.3ms | 165 → 126 |          26.1µs |           0.1ms | `V8.GC_BACKGROUND_SAFEPOINT`                    |
|  -68.2% |  -0.52ms |        <0.1% |   0.8ms → 0.2ms | 922 → 301 |           0.8µs |  13.0µs → 4.0µs | `Major concurrent marking rescheduled`          |
|  -18.3% |  -0.31ms |        <0.1% |   1.7ms → 1.4ms |   26 → 25 |           0.1ms |           0.1ms | `V8.GCDeoptMarkedAllocationSites`               |
|  -57.9% |  -0.19ms |        <0.1% |   0.3ms → 0.1ms |   86 → 66 |   3.8µs → 2.1µs | 32.0µs → 12.0µs | `RememberedSetUpdatingItem::Process`            |
| removed |  -0.15ms | <0.1% → 0.0% |     0.1ms → 0ms |    12 → 0 |    12.3µs → 0ms |    26.0µs → 0ms | `ConcurrentMarking::RunMajor Preempted`         |
|  -24.5% |  -0.09ms |        <0.1% |   0.4ms → 0.3ms |   51 → 53 |   7.4µs → 5.3µs | 22.0µs → 21.0µs | `V8.GC_MINOR_MS_BACKGROUND_SWEEPING`            |
|   -8.5% | -47.00µs |        <0.1% |   0.6ms → 0.5ms |   51 → 53 |  10.8µs → 9.5µs | 31.0µs → 25.0µs | `V8.GC_BACKGROUND_YOUNG_ARRAY_BUFFER_SWEEP`     |
|  -70.2% | -33.00µs |        <0.1% | 47.0µs → 14.0µs |     4 → 1 | 11.8µs → 14.0µs | 25.0µs → 14.0µs | `Major concurrent marking paused`               |
|  -93.1% | -27.00µs |        <0.1% |  29.0µs → 2.0µs |     4 → 1 |   7.3µs → 2.0µs |  25.0µs → 2.0µs | `Major concurrent marking resumed`              |
|   -5.4% | -21.00µs |        <0.1% |           0.4ms |       358 |   1.1µs → 1.0µs | 13.0µs → 11.0µs | `Parallel scavenge started`                     |
|  -75.0% |  -3.00µs |        <0.1% |   4.0µs → 1.0µs |         2 |   2.0µs → 0.5µs |   3.0µs → 1.0µs | `ClearStringTableJob started`                   |
|  -60.0% |  -3.00µs |        <0.1% |   5.0µs → 2.0µs |         2 |   2.5µs → 1.0µs |   3.0µs → 1.0µs | `EphemeronTableUpdatingItem::Process`           |
|  -40.0% |  -2.00µs |        <0.1% |   5.0µs → 3.0µs |         2 |   2.5µs → 1.5µs |   4.0µs → 2.0µs | `PointersUpdatingJob started`                   |
|   -3.3% |  -1.00µs |        <0.1% | 30.0µs → 29.0µs |         2 | 15.0µs → 14.5µs | 20.0µs → 24.0µs | `V8.GC_BACKGROUND_FULL_ARRAY_BUFFER_SWEEP`      |

##### Garbage collection pause

| Change |     Delta |            % |          CPU time |     Count |            Mean |             Max | Span                                      |
| -----: | --------: | -----------: | ----------------: | --------: | --------------: | --------------: | ----------------------------------------- |
| -19.5% | -194.73ms | 7.5% → 11.0% | 997.6ms → 802.8ms |       358 |   2.8ms → 2.2ms | 13.7ms → 10.9ms | `MinorGC`                                 |
| -19.8% | -193.07ms | 7.3% → 10.7% | 974.3ms → 781.2ms |       358 |   2.7ms → 2.2ms | 13.7ms → 10.9ms | `V8.GCScavenger`                          |
| -19.8% | -191.18ms | 7.3% → 10.6% | 966.6ms → 775.4ms |       358 |   2.7ms → 2.2ms | 13.6ms → 10.8ms | `V8.GC_SCAVENGER`                         |
| -19.9% | -188.43ms | 7.1% → 10.4% | 948.8ms → 760.4ms |       358 |   2.7ms → 2.1ms | 13.5ms → 10.8ms | `V8.GC_SCAVENGER_SCAVENGE`                |
| -26.3% | -167.96ms |  4.8% → 6.4% | 638.7ms → 470.7ms |       358 |   1.8ms → 1.3ms | 12.9ms → 10.2ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL_PHASE` |
| -26.7% | -166.94ms |  4.7% → 6.3% | 624.5ms → 457.6ms | 373 → 389 |   1.7ms → 1.2ms | 12.8ms → 10.2ms | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`       |
| -70.5% |  -14.19ms |  0.2% → 0.1% |    20.1ms → 5.9ms | 920 → 299 | 21.9µs → 19.8µs |           0.1ms | `V8.GCIncrementalMarking`                 |
| -72.4% |  -13.13ms |         0.1% |    18.1ms → 5.0ms | 920 → 299 | 19.7µs → 16.7µs |           0.1ms | `V8.GC_MC_INCREMENTAL`                    |
| -65.5% |   -9.96ms |         0.1% |    15.2ms → 5.2ms |         2 |   7.6ms → 2.6ms |   9.0ms → 2.8ms | `V8.GCFinalizeMC`                         |
| -64.8% |   -9.95ms |         0.1% |    15.4ms → 5.4ms |         2 |   7.7ms → 2.7ms |   9.1ms → 2.8ms | `MajorGC`                                 |
| -65.5% |   -9.94ms |         0.1% |    15.2ms → 5.2ms |         2 |   7.6ms → 2.6ms |   9.0ms → 2.8ms | `V8.GC_MARK_COMPACTOR`                    |
| -83.0% |   -9.57ms | 0.1% → <0.1% |    11.5ms → 2.0ms |         4 |   2.9ms → 0.5ms |   6.9ms → 1.0ms | `V8.GC_MC_EVACUATE`                       |
| -93.4% |   -7.95ms | 0.1% → <0.1% |     8.5ms → 0.6ms |         2 |   4.3ms → 0.3ms |   5.6ms → 0.4ms | `V8.GC_MC_EVACUATE_COPY`                  |
| -95.3% |   -7.92ms | 0.1% → <0.1% |     8.3ms → 0.4ms |         2 |   4.2ms → 0.2ms |   5.5ms → 0.3ms | `V8.GC_MC_EVACUATE_COPY_PARALLEL`         |
| -25.2% |   -2.25ms |         0.1% |     9.0ms → 6.7ms |       358 | 25.0µs → 18.7µs |   0.3ms → 0.1ms | `V8.GC_SCAVENGER_FREE_REMEMBERED_SET`     |
| -20.7% |   -2.18ms |         0.1% |    10.6ms → 8.4ms |       358 | 29.5µs → 23.4µs |           0.2ms | `V8.GC_SCAVENGER_SCAVENGE_FINALIZE`       |
| -56.6% |   -1.36ms |        <0.1% |     2.4ms → 1.0ms |       358 |   6.7µs → 2.9µs |   0.9ms → 0.4ms | `V8.GC_SCAVENGER_SCAVENGE_UPDATE_REFS`    |
|  -4.4% |   -1.24ms |  0.2% → 0.4% |   28.2ms → 27.0ms |       358 |           0.1ms |   0.3ms → 0.2ms | `V8.GC_SCAVENGER_SCAVENGE_ROOTS`          |
| -55.4% |   -1.17ms |        <0.1% |     2.1ms → 0.9ms |         2 |   1.1ms → 0.5ms |   1.2ms → 0.5ms | `V8.GC_MC_EVACUATE_UPDATE_POINTERS`       |
| -43.7% |   -0.79ms |        <0.1% |     1.8ms → 1.0ms |         2 |   0.9ms → 0.5ms |   1.1ms → 0.6ms | `V8.GC_MC_CLEAR`                          |

##### Script

| Change |    Delta |           % |         CPU time |         Count |            Mean |           Max | Span                                       |
| -----: | -------: | ----------: | ---------------: | ------------: | --------------: | ------------: | ------------------------------------------ |
| -21.7% | -25.92ms | 0.9% → 1.3% | 119.5ms → 93.6ms | 2,110 → 2,506 |  0.1ms → 37.4µs | 9.1ms → 2.8ms | `V8.StackGuard`                            |
| -22.9% | -24.28ms | 0.8% → 1.1% | 106.1ms → 81.8ms | 2,122 → 2,524 |  0.1ms → 32.4µs | 9.1ms → 2.8ms | `V8.HandleInterrupts`                      |
|  -8.5% |  -5.14ms | 0.5% → 0.8% |  60.4ms → 55.3ms | 7,859 → 7,319 |   7.7µs → 7.6µs |         0.3ms | `V8.BytecodeBudgetInterrupt`               |
|  -1.0% |  -0.08ms |        0.1% |            7.8ms |     525 → 535 | 14.9µs → 14.5µs |         0.3ms | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### I/O

| Change |    Delta |           % |        CPU time |           Count |            Mean |             Max | Span               |
| -----: | -------: | ----------: | --------------: | --------------: | --------------: | --------------: | ------------------ |
| -15.1% |  -8.90ms | 0.4% → 0.7% | 58.8ms → 49.9ms |   1,415 → 1,488 | 41.6µs → 33.5µs |   0.3ms → 0.2ms | `fs.sync.open`     |
| -28.8% |  -6.38ms |        0.2% | 22.1ms → 15.7ms |   1,415 → 1,487 | 15.6µs → 10.6µs |   4.3ms → 6.4ms | `fs.sync.read`     |
|  -1.0% |  -0.40ms | 0.3% → 0.6% | 41.3ms → 40.9ms | 12,577 → 13,276 |   3.3µs → 3.1µs |           0.1ms | `fs.sync.stat`     |
|  -9.6% |  -0.37ms |       <0.1% |   3.8ms → 3.4ms |   1,415 → 1,487 |   2.7µs → 2.3µs | 36.0µs → 23.0µs | `fs.sync.close`    |
|  -3.8% |  -0.25ms |        0.1% |   6.8ms → 6.5ms |       279 → 280 | 24.2µs → 23.2µs |           0.1ms | `fs.sync.realpath` |
|  -3.8% |  -0.06ms |       <0.1% |   1.7ms → 1.6ms |              28 |           0.1ms |           0.1ms | `fs.sync.readdir`  |
|  -1.4% | -38.00µs |       <0.1% |           2.6ms |   1,414 → 1,487 |   1.9µs → 1.7µs | 21.0µs → 13.0µs | `fs.sync.fstat`    |
| -28.6% |  -2.00µs |       <0.1% |   7.0µs → 5.0µs |               1 |   7.0µs → 5.0µs |   7.0µs → 5.0µs | `fs.sync.readlink` |

### Count

#### Regressions

Thread spans with the largest increase in occurrences recorded. Categories account for at least 1.0% of self time on the base or the current side.

| Change | Delta |             % |           Count | Span                                           |
| -----: | ----: | ------------: | --------------: | ---------------------------------------------- |
|  +5.6% |  +699 | 27.3% → 29.4% | 12,577 → 13,276 | `fs.sync.stat`                                 |
| +18.9% |  +402 |   4.6% → 5.6% |   2,122 → 2,524 | `V8.HandleInterrupts`                          |
| +18.8% |  +396 |   4.6% → 5.6% |   2,110 → 2,506 | `V8.StackGuard`                                |
| +38.4% |  +307 |   1.7% → 2.5% |     799 → 1,106 | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
|  +6.9% |   +99 |   3.1% → 3.4% |   1,442 → 1,541 | `V8.DeoptimizeCode`                            |
|  +5.2% |   +73 |   3.1% → 3.3% |   1,414 → 1,487 | `fs.sync.fstat`                                |
|  +5.2% |   +73 |   3.1% → 3.3% |   1,415 → 1,488 | `fs.sync.open`                                 |
|  +5.1% |   +72 |   3.1% → 3.3% |   1,415 → 1,487 | `fs.sync.close`                                |
|  +5.1% |   +72 |   3.1% → 3.3% |   1,415 → 1,487 | `fs.sync.read`                                 |
|  +4.3% |   +16 |   0.8% → 0.9% |       373 → 389 | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`            |
|  +1.9% |   +10 |   1.1% → 1.2% |       525 → 535 | `V8.BytecodeBudgetInterruptWithStackCheck`     |
|    new |    +4 |  0.0% → <0.1% |           0 → 4 | `V8.GC_MC_BACKGROUND_EVACUATE_COPY`            |
| +57.1% |    +4 |         <0.1% |          7 → 11 | `V8.GC_MC_BACKGROUND_SWEEPING`                 |
| +27.3% |    +3 |         <0.1% |         11 → 14 | `V8.GC_SCAVENGER_COMPLETE_SWEEP_ARRAY_BUFFERS` |
|  +3.9% |    +2 |          0.1% |         51 → 53 | `V8.GC_BACKGROUND_YOUNG_ARRAY_BUFFER_SWEEP`    |
|  +3.9% |    +2 |          0.1% |         51 → 53 | `V8.GC_MINOR_MS_BACKGROUND_SWEEPING`           |
|  +3.8% |    +2 |          0.1% |         53 → 55 | `V8.GC_MINOR_MS_FINISH_SWEEP_ARRAY_BUFFERS`    |
|  +0.4% |    +1 |          0.6% |       279 → 280 | `fs.sync.realpath`                             |

##### Garbage collection

| Change | Delta |            % |       Count | Span                                           |
| -----: | ----: | -----------: | ----------: | ---------------------------------------------- |
| +38.4% |  +307 |  1.7% → 2.5% | 799 → 1,106 | `V8.GC_SCAVENGER_BACKGROUND_SCAVENGE_PARALLEL` |
|    new |    +4 | 0.0% → <0.1% |       0 → 4 | `V8.GC_MC_BACKGROUND_EVACUATE_COPY`            |
| +57.1% |    +4 |        <0.1% |      7 → 11 | `V8.GC_MC_BACKGROUND_SWEEPING`                 |
|  +3.9% |    +2 |         0.1% |     51 → 53 | `V8.GC_BACKGROUND_YOUNG_ARRAY_BUFFER_SWEEP`    |
|  +3.9% |    +2 |         0.1% |     51 → 53 | `V8.GC_MINOR_MS_BACKGROUND_SWEEPING`           |

##### Garbage collection pause

| Change | Delta |           % |     Count | Span                                           |
| -----: | ----: | ----------: | --------: | ---------------------------------------------- |
|  +4.3% |   +16 | 0.8% → 0.9% | 373 → 389 | `V8.GC_SCAVENGER_SCAVENGE_PARALLEL`            |
| +27.3% |    +3 |       <0.1% |   11 → 14 | `V8.GC_SCAVENGER_COMPLETE_SWEEP_ARRAY_BUFFERS` |
|  +3.8% |    +2 |        0.1% |   53 → 55 | `V8.GC_MINOR_MS_FINISH_SWEEP_ARRAY_BUFFERS`    |

##### Script

| Change | Delta |           % |         Count | Span                                       |
| -----: | ----: | ----------: | ------------: | ------------------------------------------ |
| +18.9% |  +402 | 4.6% → 5.6% | 2,122 → 2,524 | `V8.HandleInterrupts`                      |
| +18.8% |  +396 | 4.6% → 5.6% | 2,110 → 2,506 | `V8.StackGuard`                            |
|  +1.9% |   +10 | 1.1% → 1.2% |     525 → 535 | `V8.BytecodeBudgetInterruptWithStackCheck` |

##### I/O

| Change | Delta |             % |           Count | Span               |
| -----: | ----: | ------------: | --------------: | ------------------ |
|  +5.6% |  +699 | 27.3% → 29.4% | 12,577 → 13,276 | `fs.sync.stat`     |
|  +5.2% |   +73 |   3.1% → 3.3% |   1,414 → 1,487 | `fs.sync.fstat`    |
|  +5.2% |   +73 |   3.1% → 3.3% |   1,415 → 1,488 | `fs.sync.open`     |
|  +5.1% |   +72 |   3.1% → 3.3% |   1,415 → 1,487 | `fs.sync.close`    |
|  +5.1% |   +72 |   3.1% → 3.3% |   1,415 → 1,487 | `fs.sync.read`     |
|  +0.4% |    +1 |          0.6% |       279 → 280 | `fs.sync.realpath` |

#### Improvements

Thread spans with the largest decrease in occurrences recorded. Categories account for at least 1.0% of self time on the base or the current side.

|  Change | Delta |             % |         Count | Span                                          |
| ------: | ----: | ------------: | ------------: | --------------------------------------------- |
|  -67.4% |  -621 |   2.0% → 0.7% |     922 → 301 | `Major concurrent marking rescheduled`        |
|  -67.5% |  -621 |   2.0% → 0.7% |     920 → 299 | `V8.GCIncrementalMarking`                     |
|  -67.5% |  -621 |   2.0% → 0.7% |     920 → 299 | `V8.GC_MC_INCREMENTAL`                        |
|  -67.5% |  -621 |   2.0% → 0.7% |     920 → 299 | `V8.GC_MC_INCREMENTAL_EMBEDDER_TRACING`       |
|   -6.9% |  -540 | 17.1% → 16.2% | 7,859 → 7,319 | `V8.BytecodeBudgetInterrupt`                  |
|  -23.6% |   -39 |   0.4% → 0.3% |     165 → 126 | `V8.GC_BACKGROUND_SAFEPOINT`                  |
|  -11.4% |   -27 |          0.5% |     236 → 209 | `V8.GC_BACKGROUND_UNPARK`                     |
|  -44.6% |   -25 |          0.1% |       56 → 31 | `Evacuator::EvacuatePage`                     |
|  -44.6% |   -25 |          0.1% |       56 → 31 | `FullEvacuator::RawEvacuatePage`              |
|  -44.6% |   -25 |          0.1% |       56 → 31 | `LiveObjectVisitor::VisitMarkedObjectsNoFail` |
|  -23.3% |   -20 |   0.2% → 0.1% |       86 → 66 | `RememberedSetUpdatingItem::Process`          |
| removed |   -12 |  <0.1% → 0.0% |        12 → 0 | `ConcurrentMarking::RunMajor Preempted`       |
|  -42.3% |   -11 |  0.1% → <0.1% |       26 → 15 | `V8.GC_MC_BACKGROUND_MARKING`                 |
|  -71.4% |   -10 |         <0.1% |        14 → 4 | `V8.GC_MC_SWEEP`                              |
|  -75.0% |    -3 |         <0.1% |         4 → 1 | `Major concurrent marking paused`             |
|  -75.0% |    -3 |         <0.1% |         4 → 1 | `Major concurrent marking resumed`            |
|  -50.0% |    -3 |         <0.1% |         6 → 3 | `Major concurrent marking started`            |
|   -3.8% |    -1 |          0.1% |       26 → 25 | `V8.GCDeoptMarkedAllocationSites`             |

##### Garbage collection

|  Change | Delta |            % |     Count | Span                                          |
| ------: | ----: | -----------: | --------: | --------------------------------------------- |
|  -67.4% |  -621 |  2.0% → 0.7% | 922 → 301 | `Major concurrent marking rescheduled`        |
|  -23.6% |   -39 |  0.4% → 0.3% | 165 → 126 | `V8.GC_BACKGROUND_SAFEPOINT`                  |
|  -11.4% |   -27 |         0.5% | 236 → 209 | `V8.GC_BACKGROUND_UNPARK`                     |
|  -44.6% |   -25 |         0.1% |   56 → 31 | `Evacuator::EvacuatePage`                     |
|  -44.6% |   -25 |         0.1% |   56 → 31 | `FullEvacuator::RawEvacuatePage`              |
|  -44.6% |   -25 |         0.1% |   56 → 31 | `LiveObjectVisitor::VisitMarkedObjectsNoFail` |
|  -23.3% |   -20 |  0.2% → 0.1% |   86 → 66 | `RememberedSetUpdatingItem::Process`          |
| removed |   -12 | <0.1% → 0.0% |    12 → 0 | `ConcurrentMarking::RunMajor Preempted`       |
|  -42.3% |   -11 | 0.1% → <0.1% |   26 → 15 | `V8.GC_MC_BACKGROUND_MARKING`                 |
|  -75.0% |    -3 |        <0.1% |     4 → 1 | `Major concurrent marking paused`             |
|  -75.0% |    -3 |        <0.1% |     4 → 1 | `Major concurrent marking resumed`            |
|  -50.0% |    -3 |        <0.1% |     6 → 3 | `Major concurrent marking started`            |
|   -3.8% |    -1 |         0.1% |   26 → 25 | `V8.GCDeoptMarkedAllocationSites`             |

##### Garbage collection pause

| Change | Delta |           % |     Count | Span                                    |
| -----: | ----: | ----------: | --------: | --------------------------------------- |
| -67.5% |  -621 | 2.0% → 0.7% | 920 → 299 | `V8.GCIncrementalMarking`               |
| -67.5% |  -621 | 2.0% → 0.7% | 920 → 299 | `V8.GC_MC_INCREMENTAL`                  |
| -67.5% |  -621 | 2.0% → 0.7% | 920 → 299 | `V8.GC_MC_INCREMENTAL_EMBEDDER_TRACING` |
| -71.4% |   -10 |       <0.1% |    14 → 4 | `V8.GC_MC_SWEEP`                        |

##### Script

| Change | Delta |             % |         Count | Span                         |
| -----: | ----: | ------------: | ------------: | ---------------------------- |
|  -6.9% |  -540 | 17.1% → 16.2% | 7,859 → 7,319 | `V8.BytecodeBudgetInterrupt` |

## Longest async spans

Spans of operations that stay pending while threads do other work. Async spans overlap one another, so their times can sum to more than the trace's duration.

### Elapsed time

#### Improvements

Async spans with the largest decrease in time elapsed from start to end.

| Change |   Delta |          Time | Count |          Mean |           Max | Span               |
| -----: | ------: | ------------: | ----: | ------------: | ------------: | ------------------ |
| -18.1% | -1.35ms | 7.5ms → 6.1ms |    47 | 0.2ms → 0.1ms | 4.8ms → 3.6ms | `PROMISE_CALLBACK` |

#### Parents

Parent spans with the largest change in contribution to each span's elapsed time.

##### `PROMISE_CALLBACK`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent    |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | --------- |
| -18.1% | -1.35ms | 100.0% | 7.5ms → 6.1ms |    47 | 0.2ms → 0.1ms | 4.8ms → 3.6ms | `PROMISE` |

### Count

No async span differed in occurrences recorded.

## Most frequent instants

### Count

No instant differed in occurrences recorded.

## Gauges

Gauges with the largest relative change in their last reading. Means are weighted by how long each level lasted.

| Gauge                         | Change |      Delta | Readings |                                      Min |              Mean |                                  Max |               First |              Last | Trend                                         |
| ----------------------------- | -----: | ---------: | -------: | ---------------------------------------: | ----------------: | -----------------------------------: | ------------------: | ----------------: | --------------------------------------------- |
| `Heap used after collection`  |  -0.6% |   -5.1 MiB |      360 |   16.9 MiB at 169.8ms → 17 MiB at 99.0ms | 308 MiB → 347 MiB | 794 MiB at 13.29s → 789 MiB at 7.30s |   16.9 MiB → 17 MiB | 794 MiB → 789 MiB | `▁▁▂▂▂▂▃▃▃▃▃▄▄▅▅▅▅▇▇█ → ▁▂▂▂▂▃▃▃▃▃▄▄▅▅▅▆▇▇▇█` |
| `Heap used before collection` |  -0.4% | -3.585 MiB |      360 | 17.2 MiB at 170.1ms → 17.6 MiB at 99.5ms | 320 MiB → 358 MiB | 798 MiB at 13.29s → 795 MiB at 7.30s | 17.4 MiB → 17.8 MiB | 798 MiB → 795 MiB | `▁▂▂▂▂▂▃▃▃▃▃▄▅▅▅▅▅▇▇█ → ▁▂▂▂▂▃▃▃▃▃▄▅▅▅▅▆▇▇▇█` |
