# Sampling profile diff

Collected 1,686 → 2,779 samples (+1,093 samples, +64.8%).

| Category          |  Change | Delta |             % |     Samples |
| ----------------- | ------: | ----: | ------------: | ----------: |
| Ours              |  +31.7% |  +260 | 48.6% → 38.8% | 819 → 1,079 |
| Native            | +123.2% |  +638 | 30.7% → 41.6% | 518 → 1,156 |
| Standard library  |  +78.7% |  +148 | 11.2% → 12.1% |   188 → 336 |
| Garbage collector |   -1.1% |    -1 |   5.6% → 3.3% |     94 → 93 |
| Compiler          | +128.1% |   +41 |   1.9% → 2.6% |     32 → 73 |
| JIT               |  +20.6% |    +7 |   2.0% → 1.5% |     34 → 41 |
| Unknown           |    0.0% |     0 |  0.1% → <0.1% |           1 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
├── 1,449 → 2,363 samples (85.9% → 85.0%) run at java.util.concurrent.ForkJoinWorkerThread
│   └── 1,449 → 2,363 samples (85.9% → 85.0%) runWorker at java.util.concurrent.ForkJoinPool
│       ├── … 1,234 → 1,776 samples (73.2% → 63.9%) doExec at java.util.concurrent.ForkJoinTask
│       │   ├── … 1,225 → 1,757 samples (72.7% → 63.2%) exec at java.util.concurrent.RecursiveTask
│       │   │   └── 1,224 → 1,757 samples (72.6% → 63.2%) compute at org.renaissance.jdk.concurrent.JavaKMeans$RangedTask
│       │   │       ├── 573 → 670 samples (34.0% → 24.1%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │       │   ├── … 408 → 484 samples (24.2% → 17.4%, self 10.5% → 8.5%) findNearestCentroid at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │       │   │   ├── 206 → 224 samples (12.2% → 8.1%, self 11.6% → 7.8%) distance
│       │   │       │   │   │   └── 8 → 0 samples (0.5% → 0.0%) zero_blocks
│       │   │       │   │   └── 25 samples (1.5% → 0.9%) 4 more callees, led by (1.0% → 0.6%) get at java.util.ArrayList
│       │   │       │   └── … 165 → 186 samples (9.8% → 6.7%, self 2.7% → 1.8%) collectClusters at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │       │       └── 119 → 135 samples (7.1% → 4.9%) 5 more callees, led by (3.6% → 2.1%) computeIfAbsent at java.util.HashMap
│       │   │       ├── 416 → 679 samples (24.7% → 24.4%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask
│       │   │       │   └── … 416 → 679 samples (24.7% → 24.4%, self 5.2% → 8.1%) vectorSum at org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask
│       │   │       │       ├── 307 → 382 samples (18.2% → 13.7%, self 18.2% → 11.8%) accumulate
│       │   │       │       │   └── 0 → 54 samples (0.0% → 1.9%) doubleValue at java.lang.Double
│       │   │       │       └── 21 → 69 samples (1.2% → 2.5%) get at java.util.ArrayList
│       │   │       │           └── 21 → 69 samples (1.2% → 2.5%, self 2.8% → 3.3% globally) elementData
│       │   │       ├── … 87 → 114 samples (5.2% → 4.1%) merge at java.util.HashMap
│       │   │       │   ├── 66 → 85 samples (3.9% → 3.1%) apply at org.renaissance.jdk.concurrent.JavaKMeans$$Lambda
│       │   │       │   │   └── 66 → 85 samples (3.9% → 3.1%) lambda$merge$6 at org.renaissance.jdk.concurrent.JavaKMeans
│       │   │       │   │       ├── 41 → 50 samples (2.4% → 1.8%) addAll at java.util.ArrayList …
│       │   │       │   │       └── … 20 → 30 samples (1.2% → 1.1%, self 3.4% → 2.6% globally) forward_copy_longs
│       │   │       │   └── 19 → 24 samples (1.1% → 0.9%, self 2.0% → 1.4% globally) zero_blocks
│       │   │       └── 143 → 287 samples (8.5% → 10.3%) 11 more callees, led by (8.2% → 9.5%) join at java.util.concurrent.ForkJoinTask
│       │   └── … 8 → 13 samples (0.5%) __psynch_cvsignal
│       └── 209 → 579 samples (12.4% → 20.8%) awaitWork
│           ├── … 194 → 504 samples (11.5% → 18.1%, self 20.1% → 31.3% globally) __psynch_cvwait
│           └── 14 → 70 samples (0.8% → 2.5%) 2 more callees, led by (0.8% → 2.5%) parkUntil at java.util.concurrent.locks.LockSupport
├── … 189 → 303 samples (11.2% → 10.9%) Thread::call_run
│   ├── 108 → 150 samples (6.4% → 5.4%) WorkerThread::run
│   │   ├── 51 → 75 samples (3.0% → 2.7%) ScavengeRootsTask::work
│   │   │   ├── 51 → 43 samples (3.0% → 1.5%) steal_work …
│   │   │   └── 0 → 32 samples (0.0% → 1.2%) PSCardTable::scavenge_contents_parallel
│   │   │       └── 0 → 32 samples (0.0% → 1.2%) swtch_pri
│   │   └── 57 → 75 samples (3.4% → 2.7%) 4 more callees, led by (2.7% → 1.9%) MarkFromRootsTask::work
│   └── 81 → 153 samples (4.8% → 5.5%) 3 more callees, led by (4.6% → 5.3%) JavaThread::thread_main_inner
└── … 41 → 101 samples (2.4% → 3.6%) loadAndInvokeHarnessClass at org.renaissance.core.Launcher
    ├── 36 → 89 samples (2.1% → 3.2%) invoke at java.lang.reflect.Method …
    └── … 1 → 6 samples (0.1% → 0.2%) inflate_fast
```

## Hottest functions

### Self samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|   Change | Delta |             % |   Samples | Function                                    | Location                                                   |
| -------: | ----: | ------------: | --------: | ------------------------------------------- | ---------------------------------------------------------- |
|  +156.3% |  +530 | 20.1% → 31.3% | 339 → 869 | `__psynch_cvwait`                           | `<unknown>`                                                |
|  +156.8% |  +138 |   5.2% → 8.1% |  88 → 226 | `vectorSum`                                 | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| +2950.0% |   +59 |   0.1% → 2.2% |    2 → 61 | `doubleValue`                               | `java.lang.Double`                                         |
|   +32.8% |   +58 |  10.5% → 8.5% | 177 → 235 | `findNearestCentroid`                       | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|   +97.9% |   +46 |   2.8% → 3.3% |   47 → 93 | `elementData`                               | `java.util.ArrayList`                                      |
|      new |   +40 |   0.0% → 1.4% |    0 → 40 | `swtch_pri`                                 | `<unknown>`                                                |
|    +6.8% |   +21 | 18.2% → 11.8% | 307 → 328 | `accumulate`                                | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|   +10.7% |   +21 |  11.6% → 7.8% | 196 → 217 | `distance`                                  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|   +24.1% |   +14 |   3.4% → 2.6% |   58 → 72 | `forward_copy_longs`                        | `<unknown>`                                                |
| +1000.0% |   +10 |   0.1% → 0.4% |    1 → 11 | `inflate_fast`                              | `<unknown>`                                                |
|   +57.1% |    +8 |          0.8% |   14 → 22 | `__psynch_cvsignal`                         | `<unknown>`                                                |
|  +233.3% |    +7 |   0.2% → 0.4% |    3 → 10 | `ParMarkBitMap::live_words_in_range_helper` | `<unknown>`                                                |
|   +26.9% |    +7 |   1.5% → 1.2% |   26 → 33 | `add`                                       | `java.util.ArrayList`                                      |
|      new |    +5 |   0.0% → 0.2% |     0 → 5 | `MoveAndUpdateClosure::do_addr`             | `<unknown>`                                                |
|   +35.7% |    +5 |   0.8% → 0.7% |   14 → 19 | `__psynch_mutexwait`                        | `<unknown>`                                                |
|   +10.9% |    +5 |   2.7% → 1.8% |   46 → 51 | `collectClusters`                           | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  +250.0% |    +5 |   0.1% → 0.3% |     2 → 7 | `lambda$generateData$3`                     | `org.renaissance.jdk.concurrent.JavaKMeans`                |
|   +14.7% |    +5 |   2.0% → 1.4% |   34 → 39 | `zero_blocks`                               | `<unknown>`                                                |
|   +11.8% |    +4 |   2.0% → 1.4% |   34 → 38 | `ParallelCompactData::add_obj`              | `<unknown>`                                                |
|  +133.3% |    +4 |   0.2% → 0.3% |     3 → 7 | `copyOf`                                    | `java.util.Arrays`                                         |

##### Ours

|  Change | Delta |             % |   Samples | Function                | Location                                                   |
| ------: | ----: | ------------: | --------: | ----------------------- | ---------------------------------------------------------- |
| +156.8% |  +138 |   5.2% → 8.1% |  88 → 226 | `vectorSum`             | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  +32.8% |   +58 |  10.5% → 8.5% | 177 → 235 | `findNearestCentroid`   | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|   +6.8% |   +21 | 18.2% → 11.8% | 307 → 328 | `accumulate`            | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  +10.7% |   +21 |  11.6% → 7.8% | 196 → 217 | `distance`              | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  +10.9% |    +5 |   2.7% → 1.8% |   46 → 51 | `collectClusters`       | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| +250.0% |    +5 |   0.1% → 0.3% |     2 → 7 | `lambda$generateData$3` | `org.renaissance.jdk.concurrent.JavaKMeans`                |
|     new |    +2 |   0.0% → 0.1% |     0 → 2 | `computeDirectly`       | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |
|     new |    +2 |   0.0% → 0.1% |     0 → 2 | `forkThreshold`         | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `<init>`                | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `<init>`                | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `<init>`                | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `<init>`                | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `add`                   | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `combineResults`        | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `createSubtask`         | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `createSubtask`         | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `div`                   | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `lambda$generateData$5` | `org.renaissance.jdk.concurrent.JavaKMeans`                |

##### Native

|   Change | Delta |             % |   Samples | Function                                                                                                    | Location    |
| -------: | ----: | ------------: | --------: | ----------------------------------------------------------------------------------------------------------- | ----------- |
|  +156.3% |  +530 | 20.1% → 31.3% | 339 → 869 | `__psynch_cvwait`                                                                                           | `<unknown>` |
|      new |   +40 |   0.0% → 1.4% |    0 → 40 | `swtch_pri`                                                                                                 | `<unknown>` |
|   +24.1% |   +14 |   3.4% → 2.6% |   58 → 72 | `forward_copy_longs`                                                                                        | `<unknown>` |
| +1000.0% |   +10 |   0.1% → 0.4% |    1 → 11 | `inflate_fast`                                                                                              | `<unknown>` |
|   +57.1% |    +8 |          0.8% |   14 → 22 | `__psynch_cvsignal`                                                                                         | `<unknown>` |
|      new |    +5 |   0.0% → 0.2% |     0 → 5 | `MoveAndUpdateClosure::do_addr`                                                                             | `<unknown>` |
|   +35.7% |    +5 |   0.8% → 0.7% |   14 → 19 | `__psynch_mutexwait`                                                                                        | `<unknown>` |
|  +400.0% |    +4 |   0.1% → 0.2% |     1 → 5 | `klassVtable::get_mirandas`                                                                                 | `<unknown>` |
|      new |    +4 |   0.0% → 0.1% |     0 → 4 | `semaphore_wait_trap`                                                                                       | `<unknown>` |
|      new |    +3 |   0.0% → 0.1% |     0 → 3 | `ObjArrayAllocator::initialize`                                                                             | `<unknown>` |
|      new |    +3 |   0.0% → 0.1% |     0 → 3 | `SymbolTable::do_lookup`                                                                                    | `<unknown>` |
|      new |    +3 |   0.0% → 0.1% |     0 → 3 | `arrayof_oop_disjoint_arraycopy`                                                                            | `<unknown>` |
|      new |    +2 |   0.0% → 0.1% |     0 → 2 | `ClassFileParser::parse_method`                                                                             | `<unknown>` |
|  +200.0% |    +2 |          0.1% |     1 → 3 | `__psynch_mutexdrop`                                                                                        | `<unknown>` |
|      new |    +2 |   0.0% → 0.1% |     0 → 2 | `_platform_memchr`                                                                                          | `<unknown>` |
|  +200.0% |    +2 |          0.1% |     1 → 3 | `_platform_memset`                                                                                          | `<unknown>` |
|   +28.6% |    +2 |   0.4% → 0.3% |     7 → 9 | `pthread_jit_write_protect_np`                                                                              | `<unknown>` |
|      new |    +2 |   0.0% → 0.1% |     0 → 2 | `vmSymbols::find_sid`                                                                                       | `<unknown>` |
|      new |    +2 |   0.0% → 0.1% |     0 → 2 | `void OopOopIterateDispatch<PCIterateMarkAndPushClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |
|      new |    +1 |  0.0% → <0.1% |     0 → 1 | `Arena::Arealloc`                                                                                           | `<unknown>` |

##### Standard library

|   Change | Delta |            % | Samples | Function        | Location                                  |
| -------: | ----: | -----------: | ------: | --------------- | ----------------------------------------- |
| +2950.0% |   +59 |  0.1% → 2.2% |  2 → 61 | `doubleValue`   | `java.lang.Double`                        |
|   +97.9% |   +46 |  2.8% → 3.3% | 47 → 93 | `elementData`   | `java.util.ArrayList`                     |
|   +26.9% |    +7 |  1.5% → 1.2% | 26 → 33 | `add`           | `java.util.ArrayList`                     |
|  +133.3% |    +4 |  0.2% → 0.3% |   3 → 7 | `copyOf`        | `java.util.Arrays`                        |
|   +30.0% |    +3 |  0.6% → 0.5% | 10 → 13 | `checkIndex`    | `java.util.Objects`                       |
|  +300.0% |    +3 |         0.1% |   1 → 4 | `newLength`     | `jdk.internal.util.ArraysSupport`         |
|      new |    +3 |  0.0% → 0.1% |   0 → 3 | `wrapSink`      | `java.util.stream.AbstractPipeline`       |
|      new |    +2 |  0.0% → 0.1% |   0 → 2 | `compareAndSet` | `java.util.concurrent.atomic.AtomicLong`  |
|      new |    +2 |  0.0% → 0.1% |   0 → 2 | `join`          | `java.util.concurrent.ForkJoinTask`       |
|  +100.0% |    +2 |         0.1% |   2 → 4 | `merge`         | `java.util.HashMap`                       |
|      new |    +2 |  0.0% → 0.1% |   0 → 2 | `nextNode`      | `java.util.HashMap$HashIterator`          |
|      new |    +2 |  0.0% → 0.1% |   0 → 2 | `putVal`        | `java.util.HashMap`                       |
|  +200.0% |    +2 |         0.1% |   1 → 3 | `runWorker`     | `java.util.concurrent.ForkJoinPool`       |
|      new |    +2 |  0.0% → 0.1% |   0 → 2 | `signalWaiters` | `java.util.concurrent.ForkJoinTask`       |
|      new |    +2 |  0.0% → 0.1% |   0 → 2 | `transfer`      | `java.util.concurrent.ConcurrentHashMap`  |
|      new |    +1 | 0.0% → <0.1% |   0 → 1 | `<init>`        | `java.util.stream.AbstractPipeline`       |
|      new |    +1 | 0.0% → <0.1% |   0 → 1 | `<init>`        | `java.util.zip.ZipFile$Source`            |
|      new |    +1 | 0.0% → <0.1% |   0 → 1 | `accept`        | `java.util.stream.Nodes$FixedNodeBuilder` |
|      new |    +1 | 0.0% → <0.1% |   0 → 1 | `addAll`        | `java.util.ArrayList`                     |
|      new |    +1 | 0.0% → <0.1% |   0 → 1 | `asType`        | `java.lang.invoke.MethodHandle`           |

##### Garbage collector

|  Change | Delta |            % | Samples | Function                                                       | Location    |
| ------: | ----: | -----------: | ------: | -------------------------------------------------------------- | ----------- |
| +233.3% |    +7 |  0.2% → 0.4% |  3 → 10 | `ParMarkBitMap::live_words_in_range_helper`                    | `<unknown>` |
|  +11.8% |    +4 |  2.0% → 1.4% | 34 → 38 | `ParallelCompactData::add_obj`                                 | `<unknown>` |
|  +23.1% |    +3 |  0.8% → 0.6% | 13 → 16 | `PSPromotionManager::drain_stacks_depth`                       | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `void PSPromotionManager::process_array_chunk_work<narrowOop>` | `<unknown>` |

##### Compiler

| Change | Delta |            % | Samples | Function                                    | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------------- | ----------- |
|    new |    +3 |  0.0% → 0.1% |   0 → 3 | `PhaseOutput::BuildOopMaps`                 | `<unknown>` |
|    new |    +2 |  0.0% → 0.1% |   0 → 2 | `CastPPNode::Opcode`                        | `<unknown>` |
|    new |    +2 |  0.0% → 0.1% |   0 → 2 | `LinearScanWalker::split_before_usage`      | `<unknown>` |
|    new |    +2 |  0.0% → 0.1% |   0 → 2 | `Node_Backward_Iterator::next`              | `<unknown>` |
|    new |    +2 |  0.0% → 0.1% |   0 → 2 | `PhaseCFG::schedule_local`                  | `<unknown>` |
|    new |    +2 |  0.0% → 0.1% |   0 → 2 | `PhaseIdealLoop::build_loop_early`          | `<unknown>` |
|    new |    +2 |  0.0% → 0.1% |   0 → 2 | `PhaseLive::compute`                        | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `AddPNode::bottom_type`                     | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `CallNode::bottom_type`                     | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `Compile::Init`                             | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `Compile::disconnect_useless_nodes`         | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `Compile::final_graph_reshaping_walk`       | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `Conv2BNode::Ideal`                         | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `DebugInformationRecorder::describe_scope`  | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `GraphBuilder::access_field`                | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `GraphKit::GraphKit`                        | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `GraphKit::add_safepoint_edges`             | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `GraphKit::push`                            | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `IfFalseNode::Opcode`                       | `<unknown>` |

##### JIT

| Change | Delta |           % | Samples | Function           | Location    |
| -----: | ----: | ----------: | ------: | ------------------ | ----------- |
| +14.7% |    +5 | 2.0% → 1.4% | 34 → 39 | `zero_blocks`      | `<unknown>` |
|    new |    +2 | 0.0% → 0.1% |   0 → 2 | `I2C/C2I adapters` | `<unknown>` |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % | Samples | Function                                                                                                                                                                 | Location                                                 |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------- |
| removed |    -6 | 0.4% → 0.0% |   6 → 0 | `GenericTaskQueueSet<OverflowTaskQueue<ScannerTask, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>::steal_best_of_2`                                                                | `<unknown>`                                              |
|  -26.1% |    -6 | 1.4% → 0.6% | 23 → 17 | `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>`                                                                                                    | `<unknown>`                                              |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `PSParallelCompact::fill_blocks`                                                                                                                                         | `<unknown>`                                              |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `putMapEntries`                                                                                                                                                          | `java.util.HashMap`                                      |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `PSParallelCompact::skip_live_words`                                                                                                                                     | `<unknown>`                                              |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `_platform_memmove`                                                                                                                                                      | `<unknown>`                                              |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `accept`                                                                                                                                                                 | `java.util.stream.Collectors$$Lambda.0x000000780106fdf8` |
|  -40.0% |    -2 | 0.3% → 0.1% |   5 → 3 | `arrayof_jint_disjoint_arraycopy`                                                                                                                                        | `<unknown>`                                              |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `tryRemoveAndExec`                                                                                                                                                       | `java.util.concurrent.ForkJoinPool$WorkQueue`            |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `void OopOopIterateBackwardsDispatch<PSPushContentsClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>`                                                 | `<unknown>`                                              |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                                                                                                                                                                 | `java.util.ArrayList`                                    |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                                                                                                                                                                 | `jdk.internal.org.objectweb.asm.ClassWriter`             |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `AccessInternal::PostRuntimeDispatch<CardTableBarrierSet::AccessBarrier<548964ull, CardTableBarrierSet>, (AccessInternal::BarrierType)2, 548964ull>::oop_access_barrier` | `<unknown>`                                              |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `Arena::Arena`                                                                                                                                                           | `<unknown>`                                              |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `BarrierSetC2::has_load_barrier_nodes`                                                                                                                                   | `<unknown>`                                              |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `BitMap::at_put`                                                                                                                                                         | `<unknown>`                                              |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `BlockListBuilder::mark_loops`                                                                                                                                           | `<unknown>`                                              |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `BytecodeStream::next`                                                                                                                                                   | `<unknown>`                                              |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ClassFileParser::verify_legal_method_name`                                                                                                                              | `<unknown>`                                              |
|  -33.3% |    -1 | 0.2% → 0.1% |   3 → 2 | `ClassLoaderData::oops_do`                                                                                                                                               | `<unknown>`                                              |

##### Ours

|  Change | Delta |           % | Samples | Function                   | Location                                                   |
| ------: | ----: | ----------: | ------: | -------------------------- | ---------------------------------------------------------- |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `forkThreshold`            | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `lambda$collectClusters$0` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### Native

|  Change | Delta |           % | Samples | Function                                                                                                                                                                 | Location    |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| removed |    -6 | 0.4% → 0.0% |   6 → 0 | `GenericTaskQueueSet<OverflowTaskQueue<ScannerTask, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>::steal_best_of_2`                                                                | `<unknown>` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `_platform_memmove`                                                                                                                                                      | `<unknown>` |
|  -40.0% |    -2 | 0.3% → 0.1% |   5 → 3 | `arrayof_jint_disjoint_arraycopy`                                                                                                                                        | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `AccessInternal::PostRuntimeDispatch<CardTableBarrierSet::AccessBarrier<548964ull, CardTableBarrierSet>, (AccessInternal::BarrierType)2, 548964ull>::oop_access_barrier` | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `Arena::Arena`                                                                                                                                                           | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `BarrierSetC2::has_load_barrier_nodes`                                                                                                                                   | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `BitMap::at_put`                                                                                                                                                         | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `BytecodeStream::next`                                                                                                                                                   | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ClassFileParser::verify_legal_method_name`                                                                                                                              | `<unknown>` |
|  -33.3% |    -1 | 0.2% → 0.1% |   3 → 2 | `ClassLoaderData::oops_do`                                                                                                                                               | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ClassVerifier::verify_invoke_instructions`                                                                                                                              | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ConstantPool::constant_tag_at`                                                                                                                                          | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `HandleMark::~HandleMark`                                                                                                                                                | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ImmutableOopMap::update_register_map`                                                                                                                                   | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `InstanceKlass::uncached_lookup_method`                                                                                                                                  | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `Instruction::as_Constant`                                                                                                                                               | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `JNIHandleBlock::allocate_handle`                                                                                                                                        | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `JavaFrameAnchor::make_walkable`                                                                                                                                         | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `LinkResolver::check_method_loader_constraints`                                                                                                                          | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `LoopPredicate::apply`                                                                                                                                                   | `<unknown>` |

##### Standard library

|  Change | Delta |           % | Samples | Function               | Location                                                 |
| ------: | ----: | ----------: | ------: | ---------------------- | -------------------------------------------------------- |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `putMapEntries`        | `java.util.HashMap`                                      |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `accept`               | `java.util.stream.Collectors$$Lambda.0x000000780106fdf8` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `tryRemoveAndExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue`            |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`               | `java.util.ArrayList`                                    |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`               | `jdk.internal.org.objectweb.asm.ClassWriter`             |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `appendParameterTypes` | `java.lang.invoke.MethodType`                            |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `awaitWork`            | `java.util.concurrent.ForkJoinPool`                      |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `build`                | `java.util.stream.Nodes$FixedNodeBuilder`                |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `checkAccess`          | `java.lang.invoke.MethodHandles$Lookup`                  |
|   -2.0% |    -1 | 2.9% → 1.7% | 49 → 48 | `computeIfAbsent`      | `java.util.HashMap`                                      |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `currentTimeMillis`    | `java.lang.System`                                       |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ensureCapacity`       | `java.io.ByteArrayOutputStream`                          |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `exec`                 | `java.util.concurrent.RecursiveTask`                     |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `getInternalName`      | `java.lang.invoke.InvokerBytecodeGenerator`              |
|  -11.1% |    -1 | 0.5% → 0.3% |   9 → 8 | `hash`                 | `java.util.HashMap`                                      |
|  -11.1% |    -1 | 0.5% → 0.3% |   9 → 8 | `helpJoin`             | `java.util.concurrent.ForkJoinPool`                      |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `match`                | `java.util.jar.JarFile`                                  |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `onSpinWait`           | `java.lang.Thread`                                       |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `opWrapSink`           | `java.util.stream.IntPipeline$1`                         |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `rangeCheck`           | `java.lang.String`                                       |

##### Garbage collector

|  Change | Delta |           % | Samples | Function                                                                                                                 | Location    |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------------------------------------------------ | ----------- |
|  -26.1% |    -6 | 1.4% → 0.6% | 23 → 17 | `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>`                                                    | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `PSParallelCompact::fill_blocks`                                                                                         | `<unknown>` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `PSParallelCompact::skip_live_words`                                                                                     | `<unknown>` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `void OopOopIterateBackwardsDispatch<PSPushContentsClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` | `<unknown>` |
|  -20.0% |    -1 | 0.3% → 0.1% |   5 → 4 | `PSParallelCompact::mark_obj`                                                                                            | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ParMarkBitMap::live_words_in_range`                                                                                     | `<unknown>` |
|  -33.3% |    -1 | 0.2% → 0.1% |   3 → 2 | `void OopOopIterateBackwardsDispatch<PSPushContentsClosure>::Table::oop_oop_iterate_backwards<ObjArrayKlass, narrowOop>` | `<unknown>` |

##### Compiler

|  Change | Delta |           % | Samples | Function                                                           | Location    |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------ | ----------- |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `BlockListBuilder::mark_loops`                                     | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ConPNode::Opcode`                                                 | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `IndexSetIterator::advance_and_next`                               | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `LinearScanWalker::free_collect_inactive_fixed`                    | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `LinearScanWalker::spill_collect_inactive_any`                     | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `MacroAssembler::set_narrow_klass`                                 | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `MacroAssembler::wrap_add_sub_imm_insn`                            | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `Matcher::match_tree`                                              | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `NodeHash::hash_delete`                                            | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `PhaseAggressiveCoalesce::insert_copies`                           | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `PhaseCFG::implicit_null_check`                                    | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `PhaseCFG::sched_call`                                             | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `PhaseChaitin::merge_multidefs`                                    | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `PhaseChaitin::remove_bound_register_from_interfering_live_ranges` | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `PhaseIterGVN::subsume_node`                                       | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `PhiNode::in_RegMask`                                              | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `RegMask::num_registers`                                           | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `TypeInstPtr::hash`                                                | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `TypeLong::eq`                                                     | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `TypeNode::hash`                                                   | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `__psynch_cvwait` (`<unknown>`)

|  Change | Delta |             % |   Samples | Caller                  | Location    |
| ------: | ----: | ------------: | --------: | ----------------------- | ----------- |
| +153.7% |  +495 | 95.0% → 94.0% | 322 → 817 | `Parker::park`          | `<unknown>` |
| +194.1% |   +33 |   5.0% → 5.8% |   17 → 50 | `PlatformMonitor::wait` | `<unknown>` |
|     new |    +2 |   0.0% → 0.2% |     0 → 2 | `PlatformEvent::park`   | `<unknown>` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|  Change | Delta |      % |  Samples | Caller            | Location                                                  |
| ------: | ----: | -----: | -------: | ----------------- | --------------------------------------------------------- |
| +156.8% |  +138 | 100.0% | 88 → 226 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `doubleValue` (`java.lang.Double`)

|  Change | Delta |              % | Samples | Caller       | Location                                                   |
| ------: | ----: | -------------: | ------: | ------------ | ---------------------------------------------------------- |
|     new |   +54 |   0.0% → 88.5% |  0 → 54 | `accumulate` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| +250.0% |    +5 | 100.0% → 11.5% |   2 → 7 | `distance`   | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |      % |   Samples | Caller            | Location                                                   |
| -----: | ----: | -----: | --------: | ----------------- | ---------------------------------------------------------- |
| +32.8% |   +58 | 100.0% | 177 → 235 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `elementData` (`java.util.ArrayList`)

| Change | Delta |      % | Samples | Caller | Location              |
| -----: | ----: | -----: | ------: | ------ | --------------------- |
| +97.9% |   +46 | 100.0% | 47 → 93 | `get`  | `java.util.ArrayList` |

##### `swtch_pri` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                    | Location    |
| -----: | ----: | -----------: | ------: | ----------------------------------------- | ----------- |
|    new |   +32 | 0.0% → 80.0% |  0 → 32 | `PSCardTable::scavenge_contents_parallel` | `<unknown>` |
|    new |    +5 | 0.0% → 12.5% |   0 → 5 | `TaskTerminator::offer_termination`       | `<unknown>` |
|    new |    +3 |  0.0% → 7.5% |   0 → 3 | `CompileBroker::make_thread`              | `<unknown>` |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % |   Samples | Caller      | Location                                                  |
| -----: | ----: | -----: | --------: | ----------- | --------------------------------------------------------- |
|  +6.8% |   +21 | 100.0% | 307 → 328 | `vectorSum` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |      % |   Samples | Caller                | Location                                                   |
| -----: | ----: | -----: | --------: | --------------------- | ---------------------------------------------------------- |
| +10.7% |   +21 | 100.0% | 196 → 217 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `forward_copy_longs` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                            | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| +20.0% |   +10 | 86.2% → 83.3% | 50 → 60 | `arrayof_jint_disjoint_arraycopy` | `<unknown>` |
| +50.0% |    +4 | 13.8% → 16.7% |  8 → 12 | `arrayof_oop_disjoint_arraycopy`  | `<unknown>` |

##### `inflate_fast` (`<unknown>`)

|   Change | Delta |      % | Samples | Caller                                          | Location    |
| -------: | ----: | -----: | ------: | ----------------------------------------------- | ----------- |
| +1000.0% |   +10 | 100.0% |  1 → 11 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `__psynch_cvsignal` (`<unknown>`)

| Change | Delta |      % | Samples | Caller          | Location    |
| -----: | ----: | -----: | ------: | --------------- | ----------- |
| +57.1% |    +8 | 100.0% | 14 → 22 | `Unsafe_Unpark` | `<unknown>` |

##### `ParMarkBitMap::live_words_in_range_helper` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                               | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| +233.3% |    +7 | 100.0% |  3 → 10 | `ParMarkBitMap::live_words_in_range` | `<unknown>` |

##### `add` (`java.util.ArrayList`)

| Change | Delta |      % | Samples | Caller | Location              |
| -----: | ----: | -----: | ------: | ------ | --------------------- |
| +26.9% |    +7 | 100.0% | 26 → 33 | `add`  | `java.util.ArrayList` |

##### `MoveAndUpdateClosure::do_addr` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                   | Location    |
| -----: | ----: | ------------: | ------: | ------------------------ | ----------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `ParMarkBitMap::iterate` | `<unknown>` |

##### `__psynch_mutexwait` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                              | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------- | ----------- |
| +35.7% |    +5 | 100.0% | 14 → 19 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |      % | Samples | Caller            | Location                                                   |
| -----: | ----: | -----: | ------: | ----------------- | ---------------------------------------------------------- |
| +10.9% |    +5 | 100.0% | 46 → 51 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `lambda$generateData$3` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|  Change | Delta |      % | Samples | Caller  | Location                                            |
| ------: | ----: | -----: | ------: | ------- | --------------------------------------------------- |
| +250.0% |    +5 | 100.0% |   2 → 7 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda` |

##### `zero_blocks` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                | Location                                                   |
| ------: | ----: | ------------: | ------: | --------------------- | ---------------------------------------------------------- |
|     new |    +9 |  0.0% → 23.1% |   0 → 9 | `copyOf`              | `java.util.Arrays`                                         |
| removed |    -8 |  23.5% → 0.0% |   8 → 0 | `distance`            | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  +26.3% |    +5 | 55.9% → 61.5% | 19 → 24 | `merge`               | `java.util.HashMap`                                        |
|  -28.6% |    -2 | 20.6% → 12.8% |   7 → 5 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|     new |    +1 |   0.0% → 2.6% |   0 → 1 | `resize`              | `java.util.HashMap`                                        |

##### `ParallelCompactData::add_obj` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                        | Location    |
| -----: | ----: | -----: | ------: | ----------------------------- | ----------- |
| +11.8% |    +4 | 100.0% | 34 → 38 | `PSParallelCompact::mark_obj` | `<unknown>` |

##### `copyOf` (`java.util.Arrays`)

|  Change | Delta |      % | Samples | Caller | Location              |
| ------: | ----: | -----: | ------: | ------ | --------------------- |
| +133.3% |    +4 | 100.0% |   3 → 7 | `grow` | `java.util.ArrayList` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |             % | Samples | Caller    | Location                                               |
| -----: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `forkThreshold` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |             % | Samples | Caller    | Location                                               |
| -----: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |             % | Samples | Caller          | Location                                                   |
| -----: | ----: | ------------: | ------: | --------------- | ---------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `createSubtask` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

| Change | Delta |             % | Samples | Caller   | Location                                                  |
| -----: | ----: | ------------: | ------: | -------- | --------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |             % | Samples | Caller          | Location                                               |
| -----: | ----: | ------------: | ------: | --------------- | ------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `createSubtask` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |             % | Samples | Caller    | Location                                               |
| -----: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `average` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `add` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |             % | Samples | Caller           | Location                                                  |
| -----: | ----: | ------------: | ------: | ---------------- | --------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |             % | Samples | Caller    | Location                                               |
| -----: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `createSubtask` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |             % | Samples | Caller    | Location                                               |
| -----: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `createSubtask` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |             % | Samples | Caller    | Location                                               |
| -----: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `div` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |             % | Samples | Caller    | Location                                               |
| -----: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `average` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `lambda$generateData$5` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |             % | Samples | Caller  | Location                                            |
| -----: | ----: | ------------: | ------: | ------- | --------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda` |

##### `klassVtable::get_mirandas` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                              | Location    |
| ------: | ----: | -------------: | ------: | --------------------------------------------------- | ----------- |
| +300.0% |    +3 | 100.0% → 80.0% |   1 → 4 | `klassVtable::compute_vtable_size_and_num_mirandas` | `<unknown>` |
|     new |    +1 |   0.0% → 20.0% |   0 → 1 | `klassVtable::fill_in_mirandas`                     | `<unknown>` |

##### `semaphore_wait_trap` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                           | Location    |
| -----: | ----: | -----------: | ------: | -------------------------------- | ----------- |
|    new |    +3 | 0.0% → 75.0% |   0 → 3 | `GenericWaitBarrier::Cell::wait` | `<unknown>` |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `WorkerThread::run`              | `<unknown>` |

##### `ObjArrayAllocator::initialize` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                   | Location    |
| -----: | ----: | ------------: | ------: | ------------------------ | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `MemAllocator::allocate` | `<unknown>` |

##### `SymbolTable::do_lookup` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                     | Location    |
| -----: | ----: | -----------: | ------: | -------------------------- | ----------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `SymbolTable::lookup_only` | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `SymbolTable::new_symbol`  | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy` (`<unknown>`)

| Change | Delta |             % | Samples | Caller   | Location              |
| -----: | ----: | ------------: | ------: | -------- | --------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `addAll` | `java.util.ArrayList` |

##### `ClassFileParser::parse_method` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                           | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `ClassFileParser::parse_methods` | `<unknown>` |

##### `__psynch_mutexdrop` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------- | ----------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `_pthread_mutex_firstfit_unlock_slow` | `<unknown>` |

##### `_platform_memchr` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                           | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------------------ | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `ClassFileParser::verify_legal_method_signature` | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `SignatureStream::SignatureStream`               | `<unknown>` |

##### `_platform_memset` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
|     new |    +1 |  0.0% → 33.3% |   0 → 1 | `ClassVerifier::verify_method`   | `<unknown>` |
|     new |    +1 |  0.0% → 33.3% |   0 → 1 | `CodeBuffer::copy_code_to`       | `<unknown>` |
|     new |    +1 |  0.0% → 33.3% |   0 → 1 | `Compilation::compile_method`    | `<unknown>` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |

##### `pthread_jit_write_protect_np` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                 | Location    |
| ------: | ----: | -----------: | ------: | -------------------------------------- | ----------- |
| removed |    -2 | 28.6% → 0.0% |   2 → 0 | `JVM_IHashCode`                        | `<unknown>` |
|     new |    +2 | 0.0% → 22.2% |   0 → 2 | `Unsafe_Unpark`                        | `<unknown>` |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `JVM_ArrayCopy`                        | `<unknown>` |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `JVM_Clone`                            | `<unknown>` |
|     new |    +1 | 0.0% → 11.1% |   0 → 1 | `SharedRuntime::resolve_static_call_C` | `<unknown>` |

##### `vmSymbols::find_sid` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                        | Location    |
| -----: | ----: | -----------: | ------: | ----------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `JavaClasses::get_injected`   | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `ciObjectFactory::get_symbol` | `<unknown>` |

##### `void OopOopIterateDispatch<PCIterateMarkAndPushClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                              | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `ParCompactionManager::publish_and_drain_oop_tasks` | `<unknown>` |

##### `Arena::Arealloc` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                | Location    |
| -----: | ----: | ------------: | ------: | --------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Node::add_req_batch` | `<unknown>` |

##### `checkIndex` (`java.util.Objects`)

| Change | Delta |      % | Samples | Caller | Location              |
| -----: | ----: | -----: | ------: | ------ | --------------------- |
| +30.0% |    +3 | 100.0% | 10 → 13 | `get`  | `java.util.ArrayList` |

##### `newLength` (`jdk.internal.util.ArraysSupport`)

|  Change | Delta |      % | Samples | Caller | Location              |
| ------: | ----: | -----: | ------: | ------ | --------------------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `grow` | `java.util.ArrayList` |

##### `wrapSink` (`java.util.stream.AbstractPipeline`)

| Change | Delta |             % | Samples | Caller            | Location                            |
| -----: | ----: | ------------: | ------: | ----------------- | ----------------------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `wrapAndCopyInto` | `java.util.stream.AbstractPipeline` |

##### `compareAndSet` (`java.util.concurrent.atomic.AtomicLong`)

| Change | Delta |             % | Samples | Caller | Location           |
| -----: | ----: | ------------: | ------: | ------ | ------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `next` | `java.util.Random` |

##### `join` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |             % | Samples | Caller    | Location                                               |
| -----: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `merge` (`java.util.HashMap`)

|  Change | Delta |      % | Samples | Caller           | Location                                    |
| ------: | ----: | -----: | ------: | ---------------- | ------------------------------------------- |
| +100.0% |    +2 | 100.0% |   2 → 4 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `nextNode` (`java.util.HashMap$HashIterator`)

| Change | Delta |             % | Samples | Caller | Location                          |
| -----: | ----: | ------------: | ------: | ------ | --------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `next` | `java.util.HashMap$EntryIterator` |

##### `putVal` (`java.util.HashMap`)

| Change | Delta |             % | Samples | Caller          | Location            |
| -----: | ----: | ------------: | ------: | --------------- | ------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `putMapEntries` | `java.util.HashMap` |

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

|  Change | Delta |      % | Samples | Caller | Location                                    |
| ------: | ----: | -----: | ------: | ------ | ------------------------------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `run`  | `java.util.concurrent.ForkJoinWorkerThread` |

##### `signalWaiters` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |            % | Samples | Caller      | Location                            |
| -----: | ----: | -----------: | ------: | ----------- | ----------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `setDone`   | `java.util.concurrent.ForkJoinTask` |

##### `transfer` (`java.util.concurrent.ConcurrentHashMap`)

| Change | Delta |             % | Samples | Caller     | Location                                 |
| -----: | ----: | ------------: | ------: | ---------- | ---------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `addCount` | `java.util.concurrent.ConcurrentHashMap` |

##### `<init>` (`java.util.stream.AbstractPipeline`)

| Change | Delta |             % | Samples | Caller   | Location                             |
| -----: | ----: | ------------: | ------: | -------- | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>` | `java.util.stream.ReferencePipeline` |

##### `<init>` (`java.util.zip.ZipFile$Source`)

| Change | Delta |             % | Samples | Caller | Location                       |
| -----: | ----: | ------------: | ------: | ------ | ------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `get`  | `java.util.zip.ZipFile$Source` |

##### `accept` (`java.util.stream.Nodes$FixedNodeBuilder`)

| Change | Delta |             % | Samples | Caller   | Location                           |
| -----: | ----: | ------------: | ------: | -------- | ---------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `accept` | `java.util.stream.IntPipeline$1$1` |

##### `addAll` (`java.util.ArrayList`)

| Change | Delta |             % | Samples | Caller           | Location                                    |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `lambda$merge$6` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `asType` (`java.lang.invoke.MethodHandle`)

| Change | Delta |             % | Samples | Caller                   | Location                                           |
| -----: | ----: | ------------: | ------: | ------------------------ | -------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `newConstructorAccessor` | `jdk.internal.reflect.MethodHandleAccessorFactory` |

##### `PSPromotionManager::drain_stacks_depth` (`<unknown>`)

| Change | Delta |      % | Samples | Caller       | Location    |
| -----: | ----: | -----: | ------: | ------------ | ----------- |
| +23.1% |    +3 | 100.0% | 13 → 16 | `steal_work` | `<unknown>` |

##### `void PSPromotionManager::process_array_chunk_work<narrowOop>` (`<unknown>`)

| Change | Delta |             % | Samples | Caller       | Location    |
| -----: | ----: | ------------: | ------: | ------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `steal_work` | `<unknown>` |

##### `PhaseOutput::BuildOopMaps` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                | Location    |
| -----: | ----: | ------------: | ------: | --------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `PhaseOutput::Output` | `<unknown>` |

##### `CastPPNode::Opcode` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                     | Location    |
| -----: | ----: | -----------: | ------: | -------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `ConstraintCastNode::hash` | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `PhaseCCP::push_more_uses` | `<unknown>` |

##### `LinearScanWalker::split_before_usage` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                       | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `LinearScanWalker::split_and_spill_interval` | `<unknown>` |

##### `Node_Backward_Iterator::next` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                         | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------ | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `PhaseCFG::global_code_motion` | `<unknown>` |

##### `PhaseCFG::schedule_local` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                         | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------ | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `PhaseCFG::global_code_motion` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_early` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                               | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseLive::compute` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                            | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `AddPNode::bottom_type` (`<unknown>`)

| Change | Delta |             % | Samples | Caller              | Location    |
| -----: | ----: | ------------: | ------: | ------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PhaseCCP::analyze` | `<unknown>` |

##### `CallNode::bottom_type` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                | Location    |
| -----: | ----: | ------------: | ------: | --------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Matcher::Label_Root` | `<unknown>` |

##### `Compile::Init` (`<unknown>`)

| Change | Delta |             % | Samples | Caller             | Location    |
| -----: | ----: | ------------: | ------: | ------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Compile::Compile` | `<unknown>` |

##### `Compile::disconnect_useless_nodes` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                   | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PhaseRemoveUseless::PhaseRemoveUseless` | `<unknown>` |

##### `Compile::final_graph_reshaping_walk` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                           | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Compile::final_graph_reshaping` | `<unknown>` |

##### `Conv2BNode::Ideal` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                   | Location    |
| -----: | ----: | ------------: | ------: | ------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PhaseIterGVN::optimize` | `<unknown>` |

##### `DebugInformationRecorder::describe_scope` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `IRScopeDebugInfo::record_debug_info` | `<unknown>` |

##### `GraphBuilder::access_field` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                      | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `GraphBuilder::iterate_all_blocks` | `<unknown>` |

##### `GraphKit::GraphKit` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                     | Location    |
| -----: | ----: | ------------: | ------: | -------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ParseGenerator::generate` | `<unknown>` |

##### `GraphKit::add_safepoint_edges` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                        | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `GraphKit::make_runtime_call` | `<unknown>` |

##### `GraphKit::push` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                | Location    |
| -----: | ----: | ------------: | ------: | --------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Parse::do_one_block` | `<unknown>` |

##### `IfFalseNode::Opcode` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                    | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PhaseIterGVN::remove_globally_dead_node` | `<unknown>` |

##### `I2C/C2I adapters` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                | Location                            |
| -----: | ----: | -----------: | ------: | --------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `<init>`              | `java.util.jar.Manifest`            |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `evaluateToArrayNode` | `java.util.stream.AbstractPipeline` |

##### `GenericTaskQueueSet<OverflowTaskQueue<ScannerTask, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>::steal_best_of_2` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller       | Location    |
| ------: | ----: | ------------: | ------: | ------------ | ----------- |
| removed |    -6 | 100.0% → 0.0% |   6 → 0 | `steal_work` | `<unknown>` |

##### `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                              | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------------- | ----------- |
|  -20.0% |    -4 | 87.0% → 94.1% | 20 → 16 | `PSPromotionManager::drain_stacks_depth`            | `<unknown>` |
| removed |    -3 |  13.0% → 0.0% |   3 → 0 | `steal_work`                                        | `<unknown>` |
|     new |    +1 |   0.0% → 5.9% |   0 → 1 | `PSPromotionManager::process_popped_location_depth` | `<unknown>` |

##### `PSParallelCompact::fill_blocks` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                  | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------- | ----------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `ParallelCompactData::calc_new_pointer` | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `PCAdjustPointerClosure::do_oop`        | `<unknown>` |

##### `putMapEntries` (`java.util.HashMap`)

|  Change | Delta |             % | Samples | Caller   | Location            |
| ------: | ----: | ------------: | ------: | -------- | ------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `<init>` | `java.util.HashMap` |

##### `PSParallelCompact::skip_live_words` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `PSParallelCompact::fill_region` | `<unknown>` |

##### `_platform_memmove` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                    | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `Java_java_lang_ClassLoader_defineClass1` | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `PhaseGVN::transform_no_reclaim`          | `<unknown>` |

##### `accept` (`java.util.stream.Collectors$$Lambda.0x000000780106fdf8`)

|  Change | Delta |             % | Samples | Caller   | Location                                   |
| ------: | ----: | ------------: | ------: | -------- | ------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `accept` | `java.util.stream.ReduceOps$3ReducingSink` |

##### `arrayof_jint_disjoint_arraycopy` (`<unknown>`)

| Change | Delta |      % | Samples | Caller   | Location           |
| -----: | ----: | -----: | ------: | -------- | ------------------ |
| -40.0% |    -2 | 100.0% |   5 → 3 | `copyOf` | `java.util.Arrays` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|  Change | Delta |             % | Samples | Caller      | Location                            |
| ------: | ----: | ------------: | ------: | ----------- | ----------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `void OopOopIterateBackwardsDispatch<PSPushContentsClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                                                | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------------------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `PSPromotionManager::drain_stacks_depth`                              | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>` | `<unknown>` |

##### `<init>` (`java.util.ArrayList`)

|  Change | Delta |             % | Samples | Caller           | Location                                    |
| ------: | ----: | ------------: | ------: | ---------------- | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `lambda$merge$6` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `<init>` (`jdk.internal.org.objectweb.asm.ClassWriter`)

|  Change | Delta |             % | Samples | Caller   | Location                                     |
| ------: | ----: | ------------: | ------: | -------- | -------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `jdk.internal.org.objectweb.asm.ClassWriter` |

##### `AccessInternal::PostRuntimeDispatch<CardTableBarrierSet::AccessBarrier<548964ull, CardTableBarrierSet>, (AccessInternal::BarrierType)2, 548964ull>::oop_access_barrier` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller | Location                   |
| ------: | ----: | ------------: | ------: | ------ | -------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `park` | `jdk.internal.misc.Unsafe` |

##### `Arena::Arena` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseCFG::do_global_code_motion` | `<unknown>` |

##### `BarrierSetC2::has_load_barrier_nodes` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseIterGVN::add_users_to_worklist` | `<unknown>` |

##### `BitMap::at_put` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                               | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `MethodLiveness::BasicBlock::compute_gen_kill_range` | `<unknown>` |

##### `BlockListBuilder::mark_loops` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                               | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `BlockListBuilder::BlockListBuilder` | `<unknown>` |

##### `BytecodeStream::next` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                 | Location    |
| ------: | ----: | ------------: | ------: | ---------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `MethodData::allocate` | `<unknown>` |

##### `ClassFileParser::verify_legal_method_name` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                          | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ClassFileParser::parse_method` | `<unknown>` |

##### `ClassLoaderData::oops_do` (`<unknown>`)

| Change | Delta |              % | Samples | Caller                                                                                                      | Location    |
| -----: | ----: | -------------: | ------: | ----------------------------------------------------------------------------------------------------------- | ----------- |
| -66.7% |    -2 | 100.0% → 50.0% |   3 → 1 | `ParCompactionManager::publish_and_drain_oop_tasks`                                                         | `<unknown>` |
|    new |    +1 |   0.0% → 50.0% |   0 → 1 | `void OopOopIterateDispatch<PCIterateMarkAndPushClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |

##### `forkThreshold` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |             % | Samples | Caller    | Location                                               |
| ------: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `lambda$collectClusters$0` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |             % | Samples | Caller  | Location                                                                              |
| ------: | ----: | ------------: | ------: | ------- | ------------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask$$Lambda.0x0000007801186b38` |

##### `ClassVerifier::verify_invoke_instructions` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ClassVerifier::verify_method` | `<unknown>` |

##### `ConstantPool::constant_tag_at` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                    | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ciBytecodeStream::get_constant_pool_tag` | `<unknown>` |

##### `HandleMark::~HandleMark` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                             | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ThreadLocalAllocBuffer::retire_before_allocation` | `<unknown>` |

##### `ImmutableOopMap::update_register_map` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `frame::sender_for_compiled_frame` | `<unknown>` |

##### `InstanceKlass::uncached_lookup_method` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                            | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `LinkResolver::lookup_instance_method_in_klasses` | `<unknown>` |

##### `Instruction::as_Constant` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                          | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `GraphBuilder::try_inline_full` | `<unknown>` |

##### `JNIHandleBlock::allocate_handle` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller             | Location                   |
| ------: | ----: | ------------: | ------: | ------------------ | -------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `allocateInstance` | `jdk.internal.misc.Unsafe` |

##### `JavaFrameAnchor::make_walkable` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                   | Location                   |
| ------: | ----: | ------------: | ------: | ------------------------ | -------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `compareAndSetReference` | `jdk.internal.misc.Unsafe` |

##### `LinkResolver::check_method_loader_constraints` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                   | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `LinkResolver::resolve_interface_method` | `<unknown>` |

##### `LoopPredicate::apply` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                               | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `CompLevel CompilationPolicy::common<LoopPredicate>` | `<unknown>` |

##### `appendParameterTypes` (`java.lang.invoke.MethodType`)

|  Change | Delta |             % | Samples | Caller                   | Location                              |
| ------: | ----: | ------------: | ------: | ------------------------ | ------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `makePreparedLambdaForm` | `java.lang.invoke.DirectMethodHandle` |

##### `awaitWork` (`java.util.concurrent.ForkJoinPool`)

|  Change | Delta |             % | Samples | Caller      | Location                            |
| ------: | ----: | ------------: | ------: | ----------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `build` (`java.util.stream.Nodes$FixedNodeBuilder`)

|  Change | Delta |             % | Samples | Caller     | Location                            |
| ------: | ----: | ------------: | ------: | ---------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `evaluate` | `java.util.stream.AbstractPipeline` |

##### `checkAccess` (`java.lang.invoke.MethodHandles$Lookup`)

|  Change | Delta |             % | Samples | Caller                       | Location                                |
| ------: | ----: | ------------: | ------: | ---------------------------- | --------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getDirectConstructorCommon` | `java.lang.invoke.MethodHandles$Lookup` |

##### `computeIfAbsent` (`java.util.HashMap`)

| Change | Delta |      % | Samples | Caller            | Location                                                   |
| -----: | ----: | -----: | ------: | ----------------- | ---------------------------------------------------------- |
|  -2.0% |    -1 | 100.0% | 49 → 48 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `currentTimeMillis` (`java.lang.System`)

|  Change | Delta |             % | Samples | Caller            | Location                                    |
| ------: | ----: | ------------: | ------: | ----------------- | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getVmStartNanos` | `org.renaissance.harness.RenaissanceSuite$` |

##### `ensureCapacity` (`java.io.ByteArrayOutputStream`)

|  Change | Delta |             % | Samples | Caller  | Location                        |
| ------: | ----: | ------------: | ------: | ------- | ------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `write` | `java.io.ByteArrayOutputStream` |

##### `exec` (`java.util.concurrent.RecursiveTask`)

|  Change | Delta |             % | Samples | Caller   | Location                            |
| ------: | ----: | ------------: | ------: | -------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `getInternalName` (`java.lang.invoke.InvokerBytecodeGenerator`)

|  Change | Delta |             % | Samples | Caller             | Location                                    |
| ------: | ----: | ------------: | ------: | ------------------ | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `emitStaticInvoke` | `java.lang.invoke.InvokerBytecodeGenerator` |

##### `hash` (`java.util.HashMap`)

|  Change | Delta |             % | Samples | Caller            | Location            |
| ------: | ----: | ------------: | ------: | ----------------- | ------------------- |
|  -12.5% |    -1 | 88.9% → 87.5% |   8 → 7 | `computeIfAbsent` | `java.util.HashMap` |
|     new |    +1 |  0.0% → 12.5% |   0 → 1 | `merge`           | `java.util.HashMap` |
| removed |    -1 |  11.1% → 0.0% |   1 → 0 | `putMapEntries`   | `java.util.HashMap` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |      % | Samples | Caller      | Location                            |
| -----: | ----: | -----: | ------: | ----------- | ----------------------------------- |
| -11.1% |    -1 | 100.0% |   9 → 8 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `match` (`java.util.jar.JarFile`)

|  Change | Delta |             % | Samples | Caller                      | Location                |
| ------: | ----: | ------------: | ------: | --------------------------- | ----------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `checkForSpecialAttributes` | `java.util.jar.JarFile` |

##### `onSpinWait` (`java.lang.Thread`)

|  Change | Delta |             % | Samples | Caller      | Location                            |
| ------: | ----: | ------------: | ------: | ----------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |

##### `opWrapSink` (`java.util.stream.IntPipeline$1`)

|  Change | Delta |             % | Samples | Caller     | Location                            |
| ------: | ----: | ------------: | ------: | ---------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `wrapSink` | `java.util.stream.AbstractPipeline` |

##### `rangeCheck` (`java.lang.String`)

|  Change | Delta |             % | Samples | Caller   | Location           |
| ------: | ----: | ------------: | ------: | -------- | ------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `java.lang.String` |

##### `PSParallelCompact::mark_obj` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------------------- | ----------- |
| -20.0% |    -1 | 100.0% |   5 → 4 | `void ParCompactionManager::mark_and_push<narrowOop>` | `<unknown>` |

##### `ParMarkBitMap::live_words_in_range` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                  | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ParallelCompactData::calc_new_pointer` | `<unknown>` |

##### `void OopOopIterateBackwardsDispatch<PSPushContentsClosure>::Table::oop_oop_iterate_backwards<ObjArrayKlass, narrowOop>` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                | Location    |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------------- | ----------- |
| -33.3% |    -1 | 100.0% |   3 → 2 | `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>` | `<unknown>` |

##### `ConPNode::Opcode` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                          | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseValues::uncached_makecon` | `<unknown>` |

##### `IndexSetIterator::advance_and_next` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseChaitin::Simplify` | `<unknown>` |

##### `LinearScanWalker::free_collect_inactive_fixed` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `LinearScanWalker::alloc_free_reg` | `<unknown>` |

##### `LinearScanWalker::spill_collect_inactive_any` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                               | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `LinearScanWalker::activate_current` | `<unknown>` |

##### `MacroAssembler::set_narrow_klass` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                    | Location    |
| ------: | ----: | ------------: | ------: | ------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `loadConNKlassNode::emit` | `<unknown>` |

##### `MacroAssembler::wrap_add_sub_imm_insn` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                             | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `AbstractAssembler::generate_stack_overflow_check` | `<unknown>` |

##### `Matcher::match_tree` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller           | Location    |
| ------: | ----: | ------------: | ------: | ---------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Matcher::xform` | `<unknown>` |

##### `NodeHash::hash_delete` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `IfNode::fold_compares_helper` | `<unknown>` |

##### `PhaseAggressiveCoalesce::insert_copies` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseCFG::implicit_null_check` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseCFG::global_code_motion` | `<unknown>` |

##### `PhaseCFG::sched_call` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                     | Location    |
| ------: | ----: | ------------: | ------: | -------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseCFG::schedule_local` | `<unknown>` |

##### `PhaseChaitin::merge_multidefs` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseChaitin::remove_bound_register_from_interfering_live_ranges` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseChaitin::build_ifg_physical` | `<unknown>` |

##### `PhaseIterGVN::subsume_node` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                        | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseIterGVN::transform_old` | `<unknown>` |

##### `PhiNode::in_RegMask` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `RegMask::num_registers` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `TypeInstPtr::hash` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller           | Location    |
| ------: | ----: | ------------: | ------: | ---------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Type::hashcons` | `<unknown>` |

##### `TypeLong::eq` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller      | Location    |
| ------: | ----: | ------------: | ------: | ----------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Type::cmp` | `<unknown>` |

##### `TypeNode::hash` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                        | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseIterGVN::transform_old` | `<unknown>` |

### Total samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |       Samples | Function           | Location                                                  |
| ------: | ----: | ------------: | ------------: | ------------------ | --------------------------------------------------------- |
|  +63.1% |  +914 | 85.9% → 85.0% | 1,449 → 2,363 | `run`              | `java.util.concurrent.ForkJoinWorkerThread`               |
|  +63.1% |  +914 | 85.9% → 85.0% | 1,449 → 2,363 | `runWorker`        | `java.util.concurrent.ForkJoinPool`                       |
|  +43.9% |  +542 | 73.2% → 63.9% | 1,234 → 1,776 | `doExec`           | `java.util.concurrent.ForkJoinTask`                       |
|  +43.7% |  +542 | 73.5% → 64.1% | 1,239 → 1,781 | `scan`             | `java.util.concurrent.ForkJoinPool`                       |
|  +43.9% |  +542 | 73.2% → 63.9% | 1,234 → 1,776 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue`             |
|  +43.5% |  +536 | 73.0% → 63.6% | 1,231 → 1,767 | `compute`          | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`    |
|  +43.5% |  +536 | 73.0% → 63.6% | 1,231 → 1,767 | `exec`             | `java.util.concurrent.RecursiveTask`                      |
| +156.3% |  +530 | 20.1% → 31.3% |     339 → 869 | `__psynch_cvwait`  | `<unknown>`                                               |
|  +43.8% |  +523 | 70.8% → 61.7% | 1,193 → 1,716 | `awaitDone`        | `java.util.concurrent.ForkJoinTask`                       |
|  +43.8% |  +523 | 70.8% → 61.7% | 1,193 → 1,716 | `join`             | `java.util.concurrent.ForkJoinTask`                       |
| +153.2% |  +498 | 19.3% → 29.6% |     325 → 823 | `Unsafe_Park`      | `<unknown>`                                               |
| +152.3% |  +498 | 19.4% → 29.7% |     327 → 825 | `park`             | `jdk.internal.misc.Unsafe`                                |
| +153.6% |  +496 | 19.2% → 29.5% |     323 → 819 | `Parker::park`     | `<unknown>`                                               |
|  +41.3% |  +470 | 67.4% → 57.8% | 1,137 → 1,607 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue`             |
| +140.4% |  +441 | 18.6% → 27.2% |     314 → 755 | `park`             | `java.util.concurrent.locks.LockSupport`                  |
| +177.0% |  +370 | 12.4% → 20.8% |     209 → 579 | `awaitWork`        | `java.util.concurrent.ForkJoinPool`                       |
|  +63.2% |  +263 | 24.7% → 24.4% |     416 → 679 | `computeDirectly`  | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|  +63.2% |  +263 | 24.7% → 24.4% |     416 → 679 | `vectorSum`        | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|  +80.6% |  +262 | 19.3% → 21.1% |     325 → 587 | `invoke`           | `java.util.concurrent.ForkJoinTask`                       |
|  +87.4% |  +195 | 13.2% → 15.0% |     223 → 418 | `computeDirectly`  | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`    |

##### Ours

|  Change | Delta |             % |       Samples | Function                    | Location                                                               |
| ------: | ----: | ------------: | ------------: | --------------------------- | ---------------------------------------------------------------------- |
|  +43.5% |  +536 | 73.0% → 63.6% | 1,231 → 1,767 | `compute`                   | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`                 |
|  +63.2% |  +263 | 24.7% → 24.4% |     416 → 679 | `computeDirectly`           | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|  +63.2% |  +263 | 24.7% → 24.4% |     416 → 679 | `vectorSum`                 | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|  +87.4% |  +195 | 13.2% → 15.0% |     223 → 418 | `computeDirectly`           | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
|  +86.5% |  +193 | 13.2% → 15.0% |     223 → 416 | `computeClusterAverages`    | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
|  +84.8% |  +189 | 13.2% → 14.8% |     223 → 412 | `average`                   | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
|  +89.9% |  +142 |  9.4% → 10.8% |     158 → 300 | `call`                      | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d0011a21c8` |
|  +89.9% |  +142 |  9.4% → 10.8% |     158 → 300 | `lambda$run$0`              | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
|  +16.9% |   +97 | 34.0% → 24.1% |     573 → 670 | `computeDirectly`           | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  +18.6% |   +76 | 24.2% → 17.4% |     408 → 484 | `findNearestCentroid`       | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  +24.4% |   +75 | 18.2% → 13.7% |     307 → 382 | `accumulate`                | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| +141.9% |   +61 |   2.6% → 3.7% |      43 → 104 | `launchHarnessClass`        | `org.renaissance.core.Launcher`                                        |
| +141.9% |   +61 |   2.6% → 3.7% |      43 → 104 | `main`                      | `org.renaissance.core.Launcher`                                        |
| +146.3% |   +60 |   2.4% → 3.6% |      41 → 101 | `loadAndInvokeHarnessClass` | `org.renaissance.core.Launcher`                                        |
| +147.2% |   +53 |   2.1% → 3.2% |       36 → 89 | `main`                      | `org.renaissance.harness.RenaissanceSuite`                             |
| +135.3% |   +46 |   2.0% → 2.9% |       34 → 80 | `main`                      | `org.renaissance.harness.RenaissanceSuite$`                            |
|  +41.7% |   +30 |   4.3% → 3.7% |      72 → 102 | `apply`                     | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`                    |
| +161.1% |   +29 |   1.1% → 1.7% |       18 → 47 | `applyVoid`                 | `org.renaissance.harness.RenaissanceSuite$$$Lambda.0x000000d00111ebb8` |
|  +31.5% |   +29 |   5.5% → 4.4% |      92 → 121 | `combineResults`            | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| +145.0% |   +29 |   1.2% → 1.8% |       20 → 49 | `runBenchmarks`             | `org.renaissance.harness.RenaissanceSuite$`                            |

##### Native

|  Change | Delta |             % |   Samples | Function                                        | Location    |
| ------: | ----: | ------------: | --------: | ----------------------------------------------- | ----------- |
| +156.3% |  +530 | 20.1% → 31.3% | 339 → 869 | `__psynch_cvwait`                               | `<unknown>` |
| +153.2% |  +498 | 19.3% → 29.6% | 325 → 823 | `Unsafe_Park`                                   | `<unknown>` |
| +153.6% |  +496 | 19.2% → 29.5% | 323 → 819 | `Parker::park`                                  | `<unknown>` |
|  +60.8% |  +115 | 11.2% → 10.9% | 189 → 304 | `_pthread_start`                                | `<unknown>` |
|  +60.8% |  +115 | 11.2% → 10.9% | 189 → 304 | `thread_native_entry`                           | `<unknown>` |
|  +60.8% |  +115 | 11.2% → 10.9% | 189 → 304 | `thread_start`                                  | `<unknown>` |
|  +60.3% |  +114 | 11.2% → 10.9% | 189 → 303 | `Thread::call_run`                              | `<unknown>` |
|  +89.6% |   +69 |   4.6% → 5.3% |  77 → 146 | `JavaThread::thread_main_inner`                 | `<unknown>` |
|  +38.9% |   +42 |   6.4% → 5.4% | 108 → 150 | `WorkerThread::run`                             | `<unknown>` |
|     new |   +40 |   0.0% → 1.4% |    0 → 40 | `swtch_pri`                                     | `<unknown>` |
| +205.9% |   +35 |   1.0% → 1.9% |   17 → 52 | `PlatformMonitor::wait`                         | `<unknown>` |
| +184.6% |   +24 |   0.8% → 1.3% |   13 → 37 | `Monitor::wait`                                 | `<unknown>` |
|  +47.1% |   +24 |   3.0% → 2.7% |   51 → 75 | `ScavengeRootsTask::work`                       | `<unknown>` |
|  +73.7% |   +14 |   1.1% → 1.2% |   19 → 33 | `Compiler::compile_method`                      | `<unknown>` |
|  +24.1% |   +14 |   3.4% → 2.6% |   58 → 72 | `forward_copy_longs`                            | `<unknown>` |
| +325.0% |   +13 |   0.2% → 0.6% |    4 → 17 | `Monitor::wait_without_safepoint_check`         | `<unknown>` |
| +133.3% |   +12 |   0.5% → 0.8% |    9 → 21 | `JVM_DefineClassWithSource`                     | `<unknown>` |
| +400.0% |   +12 |   0.2% → 0.5% |    3 → 15 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |
| +133.3% |   +12 |   0.5% → 0.8% |    9 → 21 | `SystemDictionary::resolve_class_from_stream`   | `<unknown>` |
| +133.3% |   +12 |   0.5% → 0.8% |    9 → 21 | `jvm_define_class_common`                       | `<unknown>` |

##### Standard library

|   Change | Delta |             % |       Samples | Function           | Location                                            |
| -------: | ----: | ------------: | ------------: | ------------------ | --------------------------------------------------- |
|   +63.1% |  +914 | 85.9% → 85.0% | 1,449 → 2,363 | `run`              | `java.util.concurrent.ForkJoinWorkerThread`         |
|   +63.1% |  +914 | 85.9% → 85.0% | 1,449 → 2,363 | `runWorker`        | `java.util.concurrent.ForkJoinPool`                 |
|   +43.9% |  +542 | 73.2% → 63.9% | 1,234 → 1,776 | `doExec`           | `java.util.concurrent.ForkJoinTask`                 |
|   +43.7% |  +542 | 73.5% → 64.1% | 1,239 → 1,781 | `scan`             | `java.util.concurrent.ForkJoinPool`                 |
|   +43.9% |  +542 | 73.2% → 63.9% | 1,234 → 1,776 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue`       |
|   +43.5% |  +536 | 73.0% → 63.6% | 1,231 → 1,767 | `exec`             | `java.util.concurrent.RecursiveTask`                |
|   +43.8% |  +523 | 70.8% → 61.7% | 1,193 → 1,716 | `awaitDone`        | `java.util.concurrent.ForkJoinTask`                 |
|   +43.8% |  +523 | 70.8% → 61.7% | 1,193 → 1,716 | `join`             | `java.util.concurrent.ForkJoinTask`                 |
|  +152.3% |  +498 | 19.4% → 29.7% |     327 → 825 | `park`             | `jdk.internal.misc.Unsafe`                          |
|   +41.3% |  +470 | 67.4% → 57.8% | 1,137 → 1,607 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue`       |
|  +140.4% |  +441 | 18.6% → 27.2% |     314 → 755 | `park`             | `java.util.concurrent.locks.LockSupport`            |
|  +177.0% |  +370 | 12.4% → 20.8% |     209 → 579 | `awaitWork`        | `java.util.concurrent.ForkJoinPool`                 |
|   +80.6% |  +262 | 19.3% → 21.1% |     325 → 587 | `invoke`           | `java.util.concurrent.ForkJoinTask`                 |
|   +89.9% |  +142 |  9.4% → 10.8% |     158 → 300 | `exec`             | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |
|   +30.5% |   +87 | 16.9% → 13.4% |     285 → 372 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`                 |
| +2950.0% |   +59 |   0.1% → 2.2% |        2 → 61 | `doubleValue`      | `java.lang.Double`                                  |
|  +438.5% |   +57 |   0.8% → 2.5% |       13 → 70 | `parkUntil`        | `java.util.concurrent.locks.LockSupport`            |
|  +142.1% |   +54 |   2.3% → 3.3% |       38 → 92 | `invokeExact_MT`   | `java.lang.invoke.Invokers$Holder`                  |
|  +147.2% |   +53 |   2.1% → 3.2% |       36 → 89 | `invoke`           | `java.lang.invoke.LambdaForm$MH.0x000000d001009800` |
|  +147.2% |   +53 |   2.1% → 3.2% |       36 → 89 | `invoke`           | `java.lang.reflect.Method`                          |

##### Garbage collector

|  Change | Delta |            % | Samples | Function                                                       | Location    |
| ------: | ----: | -----------: | ------: | -------------------------------------------------------------- | ----------- |
|     new |   +32 |  0.0% → 1.2% |  0 → 32 | `PSCardTable::scavenge_contents_parallel`                      | `<unknown>` |
| +125.0% |   +10 |  0.5% → 0.6% |  8 → 18 | `PSParallelCompact::fill_region`                               | `<unknown>` |
| +150.0% |    +9 |  0.4% → 0.5% |  6 → 15 | `ParMarkBitMap::iterate`                                       | `<unknown>` |
| +233.3% |    +7 |  0.2% → 0.4% |  3 → 10 | `ParMarkBitMap::live_words_in_range_helper`                    | `<unknown>` |
| +300.0% |    +6 |  0.1% → 0.3% |   2 → 8 | `PSParallelCompact::fill_and_update_region`                    | `<unknown>` |
| +300.0% |    +6 |  0.1% → 0.3% |   2 → 8 | `ParCompactionManager::drain_region_stacks`                    | `<unknown>` |
| +150.0% |    +6 |  0.2% → 0.4% |  4 → 10 | `ParMarkBitMap::live_words_in_range`                           | `<unknown>` |
|  +11.8% |    +4 |  2.0% → 1.4% | 34 → 38 | `ParallelCompactData::add_obj`                                 | `<unknown>` |
|   +7.7% |    +3 |  2.3% → 1.5% | 39 → 42 | `PSParallelCompact::mark_obj`                                  | `<unknown>` |
|   +7.5% |    +3 |  2.4% → 1.5% | 40 → 43 | `ParCompactionManager::follow_array`                           | `<unknown>` |
|  +42.9% |    +3 |         0.4% |  7 → 10 | `ParallelCompactData::calc_new_pointer`                        | `<unknown>` |
|   +7.7% |    +3 |  2.3% → 1.5% | 39 → 42 | `void ParCompactionManager::mark_and_push<narrowOop>`          | `<unknown>` |
|     new |    +2 |  0.0% → 0.1% |   0 → 2 | `PSPromotionManager::process_popped_location_depth`            | `<unknown>` |
|     new |    +2 |  0.0% → 0.1% |   0 → 2 | `ParallelScavengeHeap::mem_allocate`                           | `<unknown>` |
|  +50.0% |    +1 |         0.1% |   2 → 3 | `PSParallelCompact::update_deferred_object`                    | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `PSScavenge::invoke`                                           | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `PSScavenge::invoke_no_policy`                                 | `<unknown>` |
|  +50.0% |    +1 |         0.1% |   2 → 3 | `ParCompactionManager::drain_deferred_objects`                 | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `ParallelScavengeHeap::failed_mem_allocate`                    | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `void PSPromotionManager::process_array_chunk_work<narrowOop>` | `<unknown>` |

##### Compiler

|   Change | Delta |           % |  Samples | Function                                    | Location    |
| -------: | ----: | ----------: | -------: | ------------------------------------------- | ----------- |
|   +85.7% |   +66 | 4.6% → 5.1% | 77 → 143 | `CompileBroker::compiler_thread_loop`       | `<unknown>` |
|   +60.9% |   +39 | 3.8% → 3.7% | 64 → 103 | `CompileBroker::invoke_compiler_on_method`  | `<unknown>` |
|   +58.1% |   +25 | 2.6% → 2.4% |  43 → 68 | `C2Compiler::compile_method`                | `<unknown>` |
|   +58.1% |   +25 | 2.6% → 2.4% |  43 → 68 | `Compile::Compile`                          | `<unknown>` |
|  +176.9% |   +23 | 0.8% → 1.3% |  13 → 36 | `CompileQueue::get`                         | `<unknown>` |
|  +300.0% |   +21 | 0.4% → 1.0% |   7 → 28 | `Compile::Optimize`                         | `<unknown>` |
|   +73.7% |   +14 | 1.1% → 1.2% |  19 → 33 | `Compilation::Compilation`                  | `<unknown>` |
|   +82.4% |   +14 | 1.0% → 1.1% |  17 → 31 | `Compilation::compile_java_method`          | `<unknown>` |
|   +73.7% |   +14 | 1.1% → 1.2% |  19 → 33 | `Compilation::compile_method`               | `<unknown>` |
|  +600.0% |   +12 | 0.1% → 0.5% |   2 → 14 | `PhaseIdealLoop::optimize`                  | `<unknown>` |
|  +166.7% |   +10 | 0.4% → 0.6% |   6 → 16 | `Compilation::build_hir`                    | `<unknown>` |
| +1000.0% |   +10 | 0.1% → 0.4% |   1 → 11 | `PhaseIdealLoop::build_and_optimize`        | `<unknown>` |
|  +225.0% |    +9 | 0.2% → 0.5% |   4 → 13 | `GraphBuilder::GraphBuilder`                | `<unknown>` |
|  +300.0% |    +9 | 0.2% → 0.4% |   3 → 12 | `GraphBuilder::iterate_all_blocks`          | `<unknown>` |
|  +450.0% |    +9 | 0.1% → 0.4% |   2 → 11 | `PhaseIdealLoop::PhaseIdealLoop`            | `<unknown>` |
|  +266.7% |    +8 | 0.2% → 0.4% |   3 → 11 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |
|      new |    +7 | 0.0% → 0.3% |    0 → 7 | `CompileBroker::compile_method_base`        | `<unknown>` |
|  +233.3% |    +7 | 0.2% → 0.4% |   3 → 10 | `PhaseIterGVN::optimize`                    | `<unknown>` |
|  +120.0% |    +6 | 0.3% → 0.4% |   5 → 11 | `Compilation::emit_lir`                     | `<unknown>` |
|  +200.0% |    +6 | 0.2% → 0.3% |    3 → 9 | `GraphBuilder::invoke`                      | `<unknown>` |

##### JIT

| Change | Delta |           % | Samples | Function           | Location    |
| -----: | ----: | ----------: | ------: | ------------------ | ----------- |
| +14.7% |    +5 | 2.0% → 1.4% | 34 → 39 | `zero_blocks`      | `<unknown>` |
|    new |    +2 | 0.0% → 0.1% |   0 → 2 | `I2C/C2I adapters` | `<unknown>` |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |            % | Samples | Function                                                                                                  | Location                                  |
| ------: | ----: | -----------: | ------: | --------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
|  -32.1% |    -9 |  1.7% → 0.7% | 28 → 19 | `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>`                                     | `<unknown>`                               |
|  -19.5% |    -8 |  2.4% → 1.2% | 41 → 33 | `PSPromotionManager::drain_stacks_depth`                                                                  | `<unknown>`                               |
|  -15.7% |    -8 |  3.0% → 1.5% | 51 → 43 | `steal_work`                                                                                              | `<unknown>`                               |
|  -63.6% |    -7 |  0.7% → 0.1% |  11 → 4 | `Mutex::lock_without_safepoint_check`                                                                     | `<unknown>`                               |
| removed |    -6 |  0.4% → 0.0% |   6 → 0 | `GenericTaskQueueSet<OverflowTaskQueue<ScannerTask, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>::steal_best_of_2` | `<unknown>`                               |
| removed |    -6 |  0.4% → 0.0% |   6 → 0 | `run`                                                                                                     | `org.renaissance.jdk.concurrent.FjKmeans` |
| removed |    -5 |  0.3% → 0.0% |   5 → 0 | `DirectivesStack::getMatchingDirective`                                                                   | `<unknown>`                               |
|  -57.1% |    -4 |  0.4% → 0.1% |   7 → 3 | `Runtime1::counter_overflow`                                                                              | `<unknown>`                               |
|  -80.0% |    -4 | 0.3% → <0.1% |   5 → 1 | `SharedRuntime::resolve_helper`                                                                           | `<unknown>`                               |
|  -80.0% |    -4 | 0.3% → <0.1% |   5 → 1 | `SharedRuntime::resolve_sub_helper`                                                                       | `<unknown>`                               |
| removed |    -4 |  0.2% → 0.0% |   4 → 0 | `ciMethod::get_flow_analysis`                                                                             | `<unknown>`                               |
| removed |    -4 |  0.2% → 0.0% |   4 → 0 | `ciTypeFlow::StateVector::apply_one_bytecode`                                                             | `<unknown>`                               |
| removed |    -4 |  0.2% → 0.0% |   4 → 0 | `ciTypeFlow::StateVector::do_invoke`                                                                      | `<unknown>`                               |
| removed |    -4 |  0.2% → 0.0% |   4 → 0 | `ciTypeFlow::df_flow_types`                                                                               | `<unknown>`                               |
| removed |    -4 |  0.2% → 0.0% |   4 → 0 | `ciTypeFlow::do_flow`                                                                                     | `<unknown>`                               |
| removed |    -4 |  0.2% → 0.0% |   4 → 0 | `ciTypeFlow::flow_block`                                                                                  | `<unknown>`                               |
| removed |    -4 |  0.2% → 0.0% |   4 → 0 | `ciTypeFlow::flow_types`                                                                                  | `<unknown>`                               |
|  -57.1% |    -4 |  0.4% → 0.1% |   7 → 3 | `counter_overflow Runtime1 stub`                                                                          | `<unknown>`                               |
| removed |    -4 |  0.2% → 0.0% |   4 → 0 | `findConstructor`                                                                                         | `java.lang.invoke.MethodHandles$Lookup`   |
| removed |    -4 |  0.2% → 0.0% |   4 → 0 | `getDirectConstructor`                                                                                    | `java.lang.invoke.MethodHandles$Lookup`   |

##### Ours

|  Change | Delta |           % | Samples | Function                   | Location                                                                              |
| ------: | ----: | ----------: | ------: | -------------------------- | ------------------------------------------------------------------------------------- |
| removed |    -6 | 0.4% → 0.0% |   6 → 0 | `run`                      | `org.renaissance.jdk.concurrent.FjKmeans`                                             |
|  -50.0% |    -3 | 0.4% → 0.1% |   6 → 3 | `executeOperation`         | `org.renaissance.harness.ExecutionDriver`                                             |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `apply`                    | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask$$Lambda.0x0000007801186b38` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `apply`                    | `scopt.OptionDef`                                                                     |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `apply$$anonfun$1`         | `scopt.OptionDef`                                                                     |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `combineResults`           | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                                |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `forkThreshold`            | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`                            |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `hasConfiguration`         | `org.renaissance.core.BenchmarkDescriptor`                                            |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `lambda$collectClusters$0` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`                            |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `loadPropertiesAsMap`      | `org.renaissance.core.ResourceUtils`                                                  |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `toStringMap`              | `org.renaissance.core.ResourceUtils`                                                  |

##### Native

|  Change | Delta |            % | Samples | Function                                                                                                  | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------------------------------------------------------------------------- | ----------- |
|  -15.7% |    -8 |  3.0% → 1.5% | 51 → 43 | `steal_work`                                                                                              | `<unknown>` |
|  -63.6% |    -7 |  0.7% → 0.1% |  11 → 4 | `Mutex::lock_without_safepoint_check`                                                                     | `<unknown>` |
| removed |    -6 |  0.4% → 0.0% |   6 → 0 | `GenericTaskQueueSet<OverflowTaskQueue<ScannerTask, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>::steal_best_of_2` | `<unknown>` |
| removed |    -5 |  0.3% → 0.0% |   5 → 0 | `DirectivesStack::getMatchingDirective`                                                                   | `<unknown>` |
|  -57.1% |    -4 |  0.4% → 0.1% |   7 → 3 | `Runtime1::counter_overflow`                                                                              | `<unknown>` |
|  -80.0% |    -4 | 0.3% → <0.1% |   5 → 1 | `SharedRuntime::resolve_helper`                                                                           | `<unknown>` |
|  -80.0% |    -4 | 0.3% → <0.1% |   5 → 1 | `SharedRuntime::resolve_sub_helper`                                                                       | `<unknown>` |
|  -57.1% |    -4 |  0.4% → 0.1% |   7 → 3 | `counter_overflow Runtime1 stub`                                                                          | `<unknown>` |
| removed |    -3 |  0.2% → 0.0% |   3 → 0 | `InlineTree::ok_to_inline`                                                                                | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |   2 → 0 | `CallGenerator::for_inline`                                                                               | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |   2 → 0 | `InlineTree::check_can_parse`                                                                             | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |   2 → 0 | `InstanceKlass::uncached_lookup_method`                                                                   | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |   2 → 0 | `JVM_IHashCode`                                                                                           | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |   2 → 0 | `Method::build_profiling_method_data`                                                                     | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |   2 → 0 | `MethodData::allocate`                                                                                    | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |   2 → 0 | `PSAdjustTask::work`                                                                                      | `<unknown>` |
|  -66.7% |    -2 | 0.2% → <0.1% |   3 → 1 | `SharedRuntime::resolve_opt_virtual_call_C`                                                               | `<unknown>` |
|  -66.7% |    -2 | 0.2% → <0.1% |   3 → 1 | `SharedRuntime::resolve_sub_helper_internal`                                                              | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |   2 → 0 | `SharedRuntime::resolve_virtual_call_C`                                                                   | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |   2 → 0 | `_platform_memmove`                                                                                       | `<unknown>` |

##### Standard library

|  Change | Delta |            % | Samples | Function                     | Location                                                     |
| ------: | ----: | -----------: | ------: | ---------------------------- | ------------------------------------------------------------ |
| removed |    -4 |  0.2% → 0.0% |   4 → 0 | `findConstructor`            | `java.lang.invoke.MethodHandles$Lookup`                      |
| removed |    -4 |  0.2% → 0.0% |   4 → 0 | `getDirectConstructor`       | `java.lang.invoke.MethodHandles$Lookup`                      |
| removed |    -4 |  0.2% → 0.0% |   4 → 0 | `getDirectConstructorCommon` | `java.lang.invoke.MethodHandles$Lookup`                      |
|   -5.0% |    -3 |  3.6% → 2.1% | 60 → 57 | `computeIfAbsent`            | `java.util.HashMap`                                          |
|  -27.3% |    -3 |  0.7% → 0.3% |  11 → 8 | `hash`                       | `java.util.HashMap`                                          |
|  -60.0% |    -3 |  0.3% → 0.1% |   5 → 2 | `make`                       | `java.lang.invoke.DirectMethodHandle`                        |
| removed |    -3 |  0.2% → 0.0% |   3 → 0 | `makeAllocator`              | `java.lang.invoke.DirectMethodHandle`                        |
|  -75.0% |    -3 | 0.2% → <0.1% |   4 → 1 | `makePreparedLambdaForm`     | `java.lang.invoke.DirectMethodHandle`                        |
|  -75.0% |    -3 | 0.2% → <0.1% |   4 → 1 | `preparedLambdaForm`         | `java.lang.invoke.DirectMethodHandle`                        |
|  -60.0% |    -3 |  0.3% → 0.1% |   5 → 2 | `tryCompensate`              | `java.util.concurrent.ForkJoinPool`                          |
| removed |    -2 |  0.1% → 0.0% |   2 → 0 | `accept`                     | `java.util.stream.Collectors$$Lambda.0x000000780106fdf8`     |
| removed |    -2 |  0.1% → 0.0% |   2 → 0 | `accept`                     | `java.util.stream.ReduceOps$3ReducingSink`                   |
| removed |    -2 |  0.1% → 0.0% |   2 → 0 | `compileToBytecode`          | `java.lang.invoke.LambdaForm`                                |
| removed |    -2 |  0.1% → 0.0% |   2 → 0 | `generateCustomizedCode`     | `java.lang.invoke.InvokerBytecodeGenerator`                  |
| removed |    -2 |  0.1% → 0.0% |   2 → 0 | `hashCode`                   | `java.lang.Object`                                           |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `<clinit>`                   | `java.lang.management.ManagementFactory$PlatformMBeanFinder` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `<clinit>`                   | `scala.collection.immutable.LazyList$`                       |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `<clinit>`                   | `sun.management.ManagementFactoryHelper`                     |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `<clinit>`                   | `sun.management.VMManagementImpl`                            |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `<clinit>`                   | `sun.security.util.KnownOIDs`                                |

##### Garbage collector

|  Change | Delta |           % | Samples | Function                                                                                                                 | Location    |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------------------------------------------------ | ----------- |
|  -32.1% |    -9 | 1.7% → 0.7% | 28 → 19 | `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>`                                                    | `<unknown>` |
|  -19.5% |    -8 | 2.4% → 1.2% | 41 → 33 | `PSPromotionManager::drain_stacks_depth`                                                                                 | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `PSParallelCompact::fill_blocks`                                                                                         | `<unknown>` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `PSParallelCompact::skip_live_words`                                                                                     | `<unknown>` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `void OopOopIterateBackwardsDispatch<PSPushContentsClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` | `<unknown>` |
|  -33.3% |    -1 | 0.2% → 0.1% |   3 → 2 | `void OopOopIterateBackwardsDispatch<PSPushContentsClosure>::Table::oop_oop_iterate_backwards<ObjArrayKlass, narrowOop>` | `<unknown>` |

##### Compiler

|  Change | Delta |            % | Samples | Function                                           | Location    |
| ------: | ----: | -----------: | ------: | -------------------------------------------------- | ----------- |
| removed |    -4 |  0.2% → 0.0% |   4 → 0 | `ciMethod::get_flow_analysis`                      | `<unknown>` |
| removed |    -4 |  0.2% → 0.0% |   4 → 0 | `ciTypeFlow::StateVector::apply_one_bytecode`      | `<unknown>` |
| removed |    -4 |  0.2% → 0.0% |   4 → 0 | `ciTypeFlow::StateVector::do_invoke`               | `<unknown>` |
| removed |    -4 |  0.2% → 0.0% |   4 → 0 | `ciTypeFlow::df_flow_types`                        | `<unknown>` |
| removed |    -4 |  0.2% → 0.0% |   4 → 0 | `ciTypeFlow::do_flow`                              | `<unknown>` |
| removed |    -4 |  0.2% → 0.0% |   4 → 0 | `ciTypeFlow::flow_block`                           | `<unknown>` |
| removed |    -4 |  0.2% → 0.0% |   4 → 0 | `ciTypeFlow::flow_types`                           | `<unknown>` |
| removed |    -3 |  0.2% → 0.0% |   3 → 0 | `Compile::call_generator`                          | `<unknown>` |
|  -50.0% |    -3 |  0.4% → 0.1% |   6 → 3 | `Matcher::match`                                   | `<unknown>` |
|  -60.0% |    -3 |  0.3% → 0.1% |   5 → 2 | `Matcher::xform`                                   | `<unknown>` |
|  -40.0% |    -2 |  0.3% → 0.1% |   5 → 3 | `CompilationPolicy::method_back_branch_event`      | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |   2 → 0 | `GraphKit::subtype_check_receiver`                 | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |   2 → 0 | `ciSignature::ciSignature`                         | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `AbstractAssembler::generate_stack_overflow_check` | `<unknown>` |
|  -50.0% |    -1 | 0.1% → <0.1% |   2 → 1 | `BlockListBuilder::BlockListBuilder`               | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `BlockListBuilder::mark_loops`                     | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `C1_MacroAssembler::build_frame`                   | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `CompilationLog::log_compile`                      | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `CompileTask::print`                               | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `CompileTask::print_impl`                          | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |      % |       Samples | Caller | Location                                    |
| -----: | ----: | -----: | ------------: | ------ | ------------------------------------------- |
| +63.1% |  +914 | 100.0% | 1,449 → 2,363 | `run`  | `java.util.concurrent.ForkJoinWorkerThread` |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |             % |       Samples | Caller             | Location                                      |
| -----: | ----: | ------------: | ------------: | ------------------ | --------------------------------------------- |
| +43.9% |  +542 |        100.0% | 1,234 → 1,776 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| +41.3% |  +470 | 92.1% → 90.5% | 1,137 → 1,607 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| +80.3% |  +261 | 26.3% → 33.0% |     325 → 586 | `invoke`           | `java.util.concurrent.ForkJoinTask`           |
| +34.2% |   +93 | 22.0% → 20.6% |     272 → 365 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |      % |       Samples | Caller      | Location                            |
| -----: | ----: | -----: | ------------: | ----------- | ----------------------------------- |
| +43.7% |  +542 | 100.0% | 1,239 → 1,781 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

| Change | Delta |      % |       Samples | Caller | Location                            |
| -----: | ----: | -----: | ------------: | ------ | ----------------------------------- |
| +43.9% |  +542 | 100.0% | 1,234 → 1,776 | `scan` | `java.util.concurrent.ForkJoinPool` |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

| Change | Delta |      % |       Samples | Caller | Location                             |
| -----: | ----: | -----: | ------------: | ------ | ------------------------------------ |
| +43.5% |  +536 | 100.0% | 1,231 → 1,767 | `exec` | `java.util.concurrent.RecursiveTask` |

##### `exec` (`java.util.concurrent.RecursiveTask`)

| Change | Delta |      % |       Samples | Caller   | Location                            |
| -----: | ----: | -----: | ------------: | -------- | ----------------------------------- |
| +43.5% |  +536 | 100.0% | 1,231 → 1,767 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `__psynch_cvwait` (`<unknown>`)

|  Change | Delta |             % |   Samples | Caller                  | Location    |
| ------: | ----: | ------------: | --------: | ----------------------- | ----------- |
| +153.7% |  +495 | 95.0% → 94.0% | 322 → 817 | `Parker::park`          | `<unknown>` |
| +194.1% |   +33 |   5.0% → 5.8% |   17 → 50 | `PlatformMonitor::wait` | `<unknown>` |
|     new |    +2 |   0.0% → 0.2% |     0 → 2 | `PlatformEvent::park`   | `<unknown>` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |      % |       Samples | Caller | Location                            |
| -----: | ----: | -----: | ------------: | ------ | ----------------------------------- |
| +43.8% |  +523 | 100.0% | 1,193 → 1,716 | `join` | `java.util.concurrent.ForkJoinTask` |

##### `join` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |      % |       Samples | Caller    | Location                                               |
| -----: | ----: | -----: | ------------: | --------- | ------------------------------------------------------ |
| +43.8% |  +523 | 100.0% | 1,193 → 1,716 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `Unsafe_Park` (`<unknown>`)

|  Change | Delta |      % |   Samples | Caller | Location                   |
| ------: | ----: | -----: | --------: | ------ | -------------------------- |
| +153.2% |  +498 | 100.0% | 325 → 823 | `park` | `jdk.internal.misc.Unsafe` |

##### `park` (`jdk.internal.misc.Unsafe`)

|  Change | Delta |             % |   Samples | Caller      | Location                                 |
| ------: | ----: | ------------: | --------: | ----------- | ---------------------------------------- |
| +140.4% |  +441 | 96.0% → 91.5% | 314 → 755 | `park`      | `java.util.concurrent.locks.LockSupport` |
| +438.5% |   +57 |   4.0% → 8.5% |   13 → 70 | `parkUntil` | `java.util.concurrent.locks.LockSupport` |

##### `Parker::park` (`<unknown>`)

|  Change | Delta |      % |   Samples | Caller        | Location    |
| ------: | ----: | -----: | --------: | ------------- | ----------- |
| +153.6% |  +496 | 100.0% | 323 → 819 | `Unsafe_Park` | `<unknown>` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

| Change | Delta |      % |       Samples | Caller      | Location                            |
| -----: | ----: | -----: | ------------: | ----------- | ----------------------------------- |
| +41.3% |  +470 | 100.0% | 1,137 → 1,607 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `park` (`java.util.concurrent.locks.LockSupport`)

|  Change | Delta |             % |   Samples | Caller      | Location                            |
| ------: | ----: | ------------: | --------: | ----------- | ----------------------------------- |
| +162.4% |  +315 | 61.8% → 67.4% | 194 → 509 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |
| +105.0% |  +126 | 38.2% → 32.6% | 120 → 246 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `awaitWork` (`java.util.concurrent.ForkJoinPool`)

|  Change | Delta |      % |   Samples | Caller      | Location                            |
| ------: | ----: | -----: | --------: | ----------- | ----------------------------------- |
| +177.0% |  +370 | 100.0% | 209 → 579 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % |   Samples | Caller            | Location                                                  |
| -----: | ----: | -----: | --------: | ----------------- | --------------------------------------------------------- |
| +63.2% |  +263 | 100.0% | 416 → 679 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`    |
| +63.2% |  +263 | 100.0% | 416 → 679 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % |   Samples | Caller            | Location                                                  |
| -----: | ----: | -----: | --------: | ----------------- | --------------------------------------------------------- |
| +63.2% |  +263 | 100.0% | 416 → 679 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `invoke` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |             % |   Samples | Caller         | Location                                               |
| -----: | ----: | ------------: | --------: | -------------- | ------------------------------------------------------ |
| +83.8% |  +186 | 68.3% → 69.5% | 222 → 408 | `average`      | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| +89.2% |  +141 | 48.6% → 50.9% | 158 → 299 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans`            |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |              % |   Samples | Caller            | Location                                               |
| -----: | ----: | -------------: | --------: | ----------------- | ------------------------------------------------------ |
| +87.4% |  +195 |         100.0% | 223 → 418 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |
| +86.5% |  +193 | 100.0% → 99.5% | 223 → 416 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |      % |   Samples | Caller            | Location                                               |
| -----: | ----: | -----: | --------: | ----------------- | ------------------------------------------------------ |
| +86.5% |  +193 | 100.0% | 223 → 416 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |      % |   Samples | Caller                   | Location                                               |
| -----: | ----: | -----: | --------: | ------------------------ | ------------------------------------------------------ |
| +84.8% |  +189 | 100.0% | 223 → 412 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d0011a21c8`)

| Change | Delta |      % |   Samples | Caller | Location                                            |
| -----: | ----: | -----: | --------: | ------ | --------------------------------------------------- |
| +89.9% |  +142 | 100.0% | 158 → 300 | `exec` | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |      % |   Samples | Caller | Location                                                               |
| -----: | ----: | -----: | --------: | ------ | ---------------------------------------------------------------------- |
| +89.9% |  +142 | 100.0% | 158 → 300 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d0011a21c8` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |      % |   Samples | Caller            | Location                                                   |
| -----: | ----: | -----: | --------: | ----------------- | ---------------------------------------------------------- |
| +16.9% |   +97 | 100.0% | 573 → 670 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |
| +16.9% |   +97 | 100.0% | 573 → 670 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |      % |   Samples | Caller            | Location                                                   |
| -----: | ----: | -----: | --------: | ----------------- | ---------------------------------------------------------- |
| +18.6% |   +76 | 100.0% | 408 → 484 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % |   Samples | Caller      | Location                                                  |
| -----: | ----: | -----: | --------: | ----------- | --------------------------------------------------------- |
| +24.4% |   +75 | 100.0% | 307 → 382 | `vectorSum` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `launchHarnessClass` (`org.renaissance.core.Launcher`)

|  Change | Delta |      % |  Samples | Caller | Location                        |
| ------: | ----: | -----: | -------: | ------ | ------------------------------- |
| +141.9% |   +61 | 100.0% | 43 → 104 | `main` | `org.renaissance.core.Launcher` |

##### `loadAndInvokeHarnessClass` (`org.renaissance.core.Launcher`)

|  Change | Delta |      % |  Samples | Caller               | Location                        |
| ------: | ----: | -----: | -------: | -------------------- | ------------------------------- |
| +146.3% |   +60 | 100.0% | 41 → 101 | `launchHarnessClass` | `org.renaissance.core.Launcher` |

##### `main` (`org.renaissance.harness.RenaissanceSuite`)

|  Change | Delta |      % | Samples | Caller         | Location                                             |
| ------: | ----: | -----: | ------: | -------------- | ---------------------------------------------------- |
| +147.2% |   +53 | 100.0% | 36 → 89 | `invokeStatic` | `java.lang.invoke.LambdaForm$DMH.0x000000d001004800` |

##### `main` (`org.renaissance.harness.RenaissanceSuite$`)

|  Change | Delta |      % | Samples | Caller | Location                                   |
| ------: | ----: | -----: | ------: | ------ | ------------------------------------------ |
| +135.3% |   +46 | 100.0% | 34 → 80 | `main` | `org.renaissance.harness.RenaissanceSuite` |

##### `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`)

|  Change | Delta |             % | Samples | Caller   | Location                           |
| ------: | ----: | ------------: | ------: | -------- | ---------------------------------- |
|  +28.8% |   +19 | 91.7% → 83.3% | 66 → 85 | `merge`  | `java.util.HashMap`                |
| +183.3% |   +11 |  8.3% → 16.7% |  6 → 17 | `accept` | `java.util.stream.IntPipeline$1$1` |

##### `applyVoid` (`org.renaissance.harness.RenaissanceSuite$$$Lambda.0x000000d00111ebb8`)

|  Change | Delta |      % | Samples | Caller  | Location                             |
| ------: | ----: | -----: | ------: | ------- | ------------------------------------ |
| +161.1% |   +29 | 100.0% | 18 → 47 | `apply` | `scala.runtime.function.JProcedure1` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |              % |  Samples | Caller           | Location                                                   |
| -----: | ----: | -------------: | -------: | ---------------- | ---------------------------------------------------------- |
| +31.5% |   +29 |         100.0% | 92 → 121 | `compute`        | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |
| +30.4% |   +28 | 100.0% → 99.2% | 92 → 120 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `runBenchmarks` (`org.renaissance.harness.RenaissanceSuite$`)

|  Change | Delta |      % | Samples | Caller | Location                                    |
| ------: | ----: | -----: | ------: | ------ | ------------------------------------------- |
| +145.0% |   +29 | 100.0% | 20 → 49 | `main` | `org.renaissance.harness.RenaissanceSuite$` |

##### `_pthread_start` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller         | Location    |
| -----: | ----: | -----: | --------: | -------------- | ----------- |
| +60.8% |  +115 | 100.0% | 189 → 304 | `thread_start` | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller           | Location    |
| -----: | ----: | -----: | --------: | ---------------- | ----------- |
| +60.8% |  +115 | 100.0% | 189 → 304 | `_pthread_start` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller                | Location    |
| -----: | ----: | -----: | --------: | --------------------- | ----------- |
| +60.3% |  +114 | 100.0% | 189 → 303 | `thread_native_entry` | `<unknown>` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

| Change | Delta |      % |  Samples | Caller             | Location    |
| -----: | ----: | -----: | -------: | ------------------ | ----------- |
| +89.6% |   +69 | 100.0% | 77 → 146 | `Thread::call_run` | `<unknown>` |

##### `WorkerThread::run` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller             | Location    |
| -----: | ----: | -----: | --------: | ------------------ | ----------- |
| +38.9% |   +42 | 100.0% | 108 → 150 | `Thread::call_run` | `<unknown>` |

##### `swtch_pri` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                    | Location    |
| -----: | ----: | -----------: | ------: | ----------------------------------------- | ----------- |
|    new |   +32 | 0.0% → 80.0% |  0 → 32 | `PSCardTable::scavenge_contents_parallel` | `<unknown>` |
|    new |    +5 | 0.0% → 12.5% |   0 → 5 | `TaskTerminator::offer_termination`       | `<unknown>` |
|    new |    +3 |  0.0% → 7.5% |   0 → 3 | `CompileBroker::make_thread`              | `<unknown>` |

##### `PlatformMonitor::wait` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                  | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------- | ----------- |
| +169.2% |   +22 | 76.5% → 67.3% | 13 → 35 | `Monitor::wait`                         | `<unknown>` |
| +325.0% |   +13 | 23.5% → 32.7% |  4 → 17 | `Monitor::wait_without_safepoint_check` | `<unknown>` |

##### `Monitor::wait` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                          | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------- | ----------- |
| +169.2% |   +22 | 100.0% → 94.6% | 13 → 35 | `CompileQueue::get`             | `<unknown>` |
|     new |    +2 |    0.0% → 5.4% |   0 → 2 | `VMThread::wait_until_executed` | `<unknown>` |

##### `ScavengeRootsTask::work` (`<unknown>`)

| Change | Delta |      % | Samples | Caller              | Location    |
| -----: | ----: | -----: | ------: | ------------------- | ----------- |
| +47.1% |   +24 | 100.0% | 51 → 75 | `WorkerThread::run` | `<unknown>` |

##### `Compiler::compile_method` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                     | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------ | ----------- |
| +73.7% |   +14 | 100.0% | 19 → 33 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `forward_copy_longs` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                            | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| +20.0% |   +10 | 86.2% → 83.3% | 50 → 60 | `arrayof_jint_disjoint_arraycopy` | `<unknown>` |
| +50.0% |    +4 | 13.8% → 16.7% |  8 → 12 | `arrayof_oop_disjoint_arraycopy`  | `<unknown>` |

##### `Monitor::wait_without_safepoint_check` (`<unknown>`)

| Change | Delta |              % | Samples | Caller                                                   | Location    |
| -----: | ----: | -------------: | ------: | -------------------------------------------------------- | ----------- |
|    new |    +6 |   0.0% → 35.3% |   0 → 6 | `TaskTerminator::offer_termination`                      | `<unknown>` |
|    new |    +2 |   0.0% → 11.8% |   0 → 2 | `MonitorDeflationThread::monitor_deflation_thread_entry` | `<unknown>` |
| +50.0% |    +2 | 100.0% → 35.3% |   4 → 6 | `WatcherThread::sleep`                                   | `<unknown>` |
|    new |    +1 |    0.0% → 5.9% |   0 → 1 | `ServiceThread::service_thread_entry`                    | `<unknown>` |
|    new |    +1 |    0.0% → 5.9% |   0 → 1 | `os::create_thread`                                      | `<unknown>` |

##### `JVM_DefineClassWithSource` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                    | Location    |
| ------: | ----: | -----: | ------: | ----------------------------------------- | ----------- |
| +133.3% |   +12 | 100.0% |  9 → 21 | `Java_java_lang_ClassLoader_defineClass1` | `<unknown>` |

##### `Java_java_util_zip_Inflater_inflateBytesBytes` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller              | Location                 |
| ------: | ----: | -----: | ------: | ------------------- | ------------------------ |
| +400.0% |   +12 | 100.0% |  3 → 15 | `inflateBytesBytes` | `java.util.zip.Inflater` |

##### `SystemDictionary::resolve_class_from_stream` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                    | Location    |
| ------: | ----: | -----: | ------: | ------------------------- | ----------- |
| +133.3% |   +12 | 100.0% |  9 → 21 | `jvm_define_class_common` | `<unknown>` |

##### `jvm_define_class_common` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                      | Location    |
| ------: | ----: | -----: | ------: | --------------------------- | ----------- |
| +133.3% |   +12 | 100.0% |  9 → 21 | `JVM_DefineClassWithSource` | `<unknown>` |

##### `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`)

| Change | Delta |      % |   Samples | Caller   | Location                            |
| -----: | ----: | -----: | --------: | -------- | ----------------------------------- |
| +89.9% |  +142 | 100.0% | 158 → 300 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |      % |   Samples | Caller      | Location                            |
| -----: | ----: | -----: | --------: | ----------- | ----------------------------------- |
| +30.5% |   +87 | 100.0% | 285 → 372 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `doubleValue` (`java.lang.Double`)

|  Change | Delta |              % | Samples | Caller       | Location                                                   |
| ------: | ----: | -------------: | ------: | ------------ | ---------------------------------------------------------- |
|     new |   +54 |   0.0% → 88.5% |  0 → 54 | `accumulate` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| +250.0% |    +5 | 100.0% → 11.5% |   2 → 7 | `distance`   | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `parkUntil` (`java.util.concurrent.locks.LockSupport`)

|  Change | Delta |      % | Samples | Caller      | Location                            |
| ------: | ----: | -----: | ------: | ----------- | ----------------------------------- |
| +438.5% |   +57 | 100.0% | 13 → 70 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |

##### `invokeExact_MT` (`java.lang.invoke.Invokers$Holder`)

|  Change | Delta |             % | Samples | Caller       | Location                                          |
| ------: | ----: | ------------: | ------: | ------------ | ------------------------------------------------- |
| +147.2% |   +53 | 94.7% → 96.7% | 36 → 89 | `invokeImpl` | `jdk.internal.reflect.DirectMethodHandleAccessor` |
|  +33.3% |    +1 |   7.9% → 4.3% |   3 → 4 | `invoke`     | `java.lang.invoke.BootstrapMethodInvoker`         |

##### `invoke` (`java.lang.invoke.LambdaForm$MH.0x000000d001009800`)

|  Change | Delta |      % | Samples | Caller           | Location                           |
| ------: | ----: | -----: | ------: | ---------------- | ---------------------------------- |
| +147.2% |   +53 | 100.0% | 36 → 89 | `invokeExact_MT` | `java.lang.invoke.Invokers$Holder` |

##### `invoke` (`java.lang.reflect.Method`)

|  Change | Delta |      % | Samples | Caller                      | Location                        |
| ------: | ----: | -----: | ------: | --------------------------- | ------------------------------- |
| +147.2% |   +53 | 100.0% | 36 → 89 | `loadAndInvokeHarnessClass` | `org.renaissance.core.Launcher` |

##### `PSCardTable::scavenge_contents_parallel` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                    | Location    |
| -----: | ----: | ------------: | ------: | ------------------------- | ----------- |
|    new |   +32 | 0.0% → 100.0% |  0 → 32 | `ScavengeRootsTask::work` | `<unknown>` |

##### `PSParallelCompact::fill_region` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                      | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------- | ----------- |
| +300.0% |    +6 | 25.0% → 44.4% |   2 → 8 | `PSParallelCompact::fill_and_update_region` | `<unknown>` |
|     new |    +4 |  0.0% → 22.2% |   0 → 4 | `UpdateDensePrefixAndCompactionTask::work`  | `<unknown>` |

##### `ParMarkBitMap::iterate` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                           | Location    |
| ------: | ----: | -----: | ------: | -------------------------------- | ----------- |
| +150.0% |    +9 | 100.0% |  6 → 15 | `PSParallelCompact::fill_region` | `<unknown>` |

##### `ParMarkBitMap::live_words_in_range_helper` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                               | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| +233.3% |    +7 | 100.0% |  3 → 10 | `ParMarkBitMap::live_words_in_range` | `<unknown>` |

##### `PSParallelCompact::fill_and_update_region` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                      | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------------- | ----------- |
| +300.0% |    +6 | 100.0% |   2 → 8 | `ParCompactionManager::drain_region_stacks` | `<unknown>` |

##### `ParCompactionManager::drain_region_stacks` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                     | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------------ | ----------- |
| +300.0% |    +6 | 100.0% |   2 → 8 | `UpdateDensePrefixAndCompactionTask::work` | `<unknown>` |

##### `ParMarkBitMap::live_words_in_range` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                                                                                 | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
| +125.0% |    +5 | 100.0% → 90.0% |   4 → 9 | `ParallelCompactData::calc_new_pointer`                                                                | `<unknown>` |
|     new |    +1 |   0.0% → 10.0% |   0 → 1 | `void OopOopIterateDispatch<PCAdjustPointerClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |

##### `ParallelCompactData::add_obj` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                        | Location    |
| -----: | ----: | -----: | ------: | ----------------------------- | ----------- |
| +11.8% |    +4 | 100.0% | 34 → 38 | `PSParallelCompact::mark_obj` | `<unknown>` |

##### `PSParallelCompact::mark_obj` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------------------- | ----------- |
|  +7.7% |    +3 | 100.0% | 39 → 42 | `void ParCompactionManager::mark_and_push<narrowOop>` | `<unknown>` |

##### `ParCompactionManager::follow_array` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                              | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------------------- | ----------- |
| +44.4% |    +4 | 22.5% → 30.2% |  9 → 13 | `steal_marking_work`                                | `<unknown>` |
|  -3.2% |    -1 | 77.5% → 69.8% | 31 → 30 | `ParCompactionManager::publish_and_drain_oop_tasks` | `<unknown>` |

##### `ParallelCompactData::calc_new_pointer` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                                                 | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
| +50.0% |    +3 | 85.7% → 90.0% |   6 → 9 | `void OopOopIterateDispatch<PCAdjustPointerClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>` |

##### `void ParCompactionManager::mark_and_push<narrowOop>` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                               | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------ | ----------- |
|  +7.7% |    +3 | 100.0% | 39 → 42 | `ParCompactionManager::follow_array` | `<unknown>` |

##### `PSPromotionManager::process_popped_location_depth` (`<unknown>`)

| Change | Delta |             % | Samples | Caller       | Location    |
| -----: | ----: | ------------: | ------: | ------------ | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `steal_work` | `<unknown>` |

##### `ParallelScavengeHeap::mem_allocate` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                   | Location    |
| -----: | ----: | ------------: | ------: | ------------------------ | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `MemAllocator::allocate` | `<unknown>` |

##### `PSParallelCompact::update_deferred_object` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                         | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------------------- | ----------- |
| +50.0% |    +1 | 100.0% |   2 → 3 | `ParCompactionManager::drain_deferred_objects` | `<unknown>` |

##### `PSScavenge::invoke` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                      | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ParallelScavengeHeap::failed_mem_allocate` | `<unknown>` |

##### `PSScavenge::invoke_no_policy` (`<unknown>`)

| Change | Delta |             % | Samples | Caller               | Location    |
| -----: | ----: | ------------: | ------: | -------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PSScavenge::invoke` | `<unknown>` |

##### `ParCompactionManager::drain_deferred_objects` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                     | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------ | ----------- |
| +50.0% |    +1 | 100.0% |   2 → 3 | `UpdateDensePrefixAndCompactionTask::work` | `<unknown>` |

##### `ParallelScavengeHeap::failed_mem_allocate` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `VM_ParallelGCFailedAllocation::doit` | `<unknown>` |

##### `void PSPromotionManager::process_array_chunk_work<narrowOop>` (`<unknown>`)

| Change | Delta |             % | Samples | Caller       | Location    |
| -----: | ----: | ------------: | ------: | ------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `steal_work` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

| Change | Delta |      % |  Samples | Caller                          | Location    |
| -----: | ----: | -----: | -------: | ------------------------------- | ----------- |
| +85.7% |   +66 | 100.0% | 77 → 143 | `JavaThread::thread_main_inner` | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

| Change | Delta |      % |  Samples | Caller                                | Location    |
| -----: | ----: | -----: | -------: | ------------------------------------- | ----------- |
| +60.9% |   +39 | 100.0% | 64 → 103 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                     | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------ | ----------- |
| +58.1% |   +25 | 100.0% | 43 → 68 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                       | Location    |
| -----: | ----: | -----: | ------: | ---------------------------- | ----------- |
| +58.1% |   +25 | 100.0% | 43 → 68 | `C2Compiler::compile_method` | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------- | ----------- |
| +176.9% |   +23 | 100.0% | 13 → 36 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `Compile::Optimize` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller             | Location    |
| ------: | ----: | -----: | ------: | ------------------ | ----------- |
| +300.0% |   +21 | 100.0% |  7 → 28 | `Compile::Compile` | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| +73.7% |   +14 | 100.0% | 19 → 33 | `Compiler::compile_method` | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                        | Location    |
| -----: | ----: | -----: | ------: | ----------------------------- | ----------- |
| +82.4% |   +14 | 100.0% | 17 → 31 | `Compilation::compile_method` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| +73.7% |   +14 | 100.0% | 19 → 33 | `Compilation::Compilation` | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

|   Change | Delta |             % | Samples | Caller                    | Location    |
| -------: | ----: | ------------: | ------: | ------------------------- | ----------- |
| +1000.0% |   +10 | 50.0% → 78.6% |  1 → 11 | `Compile::Optimize`       | `<unknown>` |
|  +200.0% |    +2 | 50.0% → 21.4% |   1 → 3 | `Compile::optimize_loops` | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                             | Location    |
| ------: | ----: | -----: | ------: | ---------------------------------- | ----------- |
| +166.7% |   +10 | 100.0% |  6 → 16 | `Compilation::compile_java_method` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|   Change | Delta |      % | Samples | Caller                           | Location    |
| -------: | ----: | -----: | ------: | -------------------------------- | ----------- |
| +1000.0% |   +10 | 100.0% |  1 → 11 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |

##### `GraphBuilder::GraphBuilder` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller             | Location    |
| ------: | ----: | -----: | ------: | ------------------ | ----------- |
| +225.0% |    +9 | 100.0% |  4 → 13 | `IRScope::IRScope` | `<unknown>` |

##### `GraphBuilder::iterate_all_blocks` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                          | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------- | ----------- |
| +300.0% |    +9 |        100.0% |  3 → 12 | `GraphBuilder::GraphBuilder`    | `<unknown>` |
| +200.0% |    +4 | 66.7% → 50.0% |   2 → 6 | `GraphBuilder::try_inline_full` | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                     | Location    |
| ------: | ----: | -----: | ------: | -------------------------- | ----------- |
| +450.0% |    +9 | 100.0% |  2 → 11 | `PhaseIdealLoop::optimize` | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                             | Location    |
| ------: | ----: | -----: | ------: | ---------------------------------- | ----------- |
| +266.7% |    +8 | 100.0% |  3 → 11 | `GraphBuilder::iterate_all_blocks` | `<unknown>` |

##### `CompileBroker::compile_method_base` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                          | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------- | ----------- |
|    new |    +7 | 0.0% → 100.0% |   0 → 7 | `CompileBroker::compile_method` | `<unknown>` |

##### `PhaseIterGVN::optimize` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                     | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | ----------- |
| +400.0% |    +4 | 33.3% → 50.0% |   1 → 5 | `Compile::Optimize`                        | `<unknown>` |
|     new |    +3 |  0.0% → 30.0% |   0 → 3 | `PhaseIdealLoop::optimize`                 | `<unknown>` |
|     new |    +1 |  0.0% → 10.0% |   0 → 1 | `Compile::process_for_post_loop_opts_igvn` | `<unknown>` |
|  -50.0% |    -1 | 66.7% → 10.0% |   2 → 1 | `PhaseMacroExpand::expand_macro_nodes`     | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                             | Location    |
| ------: | ----: | -----: | ------: | ---------------------------------- | ----------- |
| +120.0% |    +6 | 100.0% |  5 → 11 | `Compilation::compile_java_method` | `<unknown>` |

##### `GraphBuilder::invoke` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                      | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------------- | ----------- |
| +200.0% |    +6 | 100.0% |   3 → 9 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |

##### `zero_blocks` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                | Location                                                   |
| ------: | ----: | ------------: | ------: | --------------------- | ---------------------------------------------------------- |
|     new |    +9 |  0.0% → 23.1% |   0 → 9 | `copyOf`              | `java.util.Arrays`                                         |
| removed |    -8 |  23.5% → 0.0% |   8 → 0 | `distance`            | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  +26.3% |    +5 | 55.9% → 61.5% | 19 → 24 | `merge`               | `java.util.HashMap`                                        |
|  -28.6% |    -2 | 20.6% → 12.8% |   7 → 5 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|     new |    +1 |   0.0% → 2.6% |   0 → 1 | `resize`              | `java.util.HashMap`                                        |

##### `I2C/C2I adapters` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                | Location                            |
| -----: | ----: | -----------: | ------: | --------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `<init>`              | `java.util.jar.Manifest`            |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `evaluateToArrayNode` | `java.util.stream.AbstractPipeline` |

##### `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                              | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------------- | ----------- |
|  -32.0% |    -8 | 89.3% → 89.5% | 25 → 17 | `PSPromotionManager::drain_stacks_depth`            | `<unknown>` |
| removed |    -3 |  10.7% → 0.0% |   3 → 0 | `steal_work`                                        | `<unknown>` |
|     new |    +2 |  0.0% → 10.5% |   0 → 2 | `PSPromotionManager::process_popped_location_depth` | `<unknown>` |

##### `PSPromotionManager::drain_stacks_depth` (`<unknown>`)

| Change | Delta |      % | Samples | Caller       | Location    |
| -----: | ----: | -----: | ------: | ------------ | ----------- |
| -19.5% |    -8 | 100.0% | 41 → 33 | `steal_work` | `<unknown>` |

##### `steal_work` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                    | Location    |
| -----: | ----: | -----: | ------: | ------------------------- | ----------- |
| -15.7% |    -8 | 100.0% | 51 → 43 | `ScavengeRootsTask::work` | `<unknown>` |

##### `Mutex::lock_without_safepoint_check` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                  | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------- | ----------- |
| removed |    -5 | 45.5% → 0.0% |   5 → 0 | `DirectivesStack::getMatchingDirective` | `<unknown>` |
| removed |    -1 |  9.1% → 0.0% |   1 → 0 | `BufferBlob::create`                    | `<unknown>` |
| removed |    -1 |  9.1% → 0.0% |   1 → 0 | `Events::log_deopt_message`             | `<unknown>` |
|     new |    +1 | 0.0% → 25.0% |   0 → 1 | `InstanceKlass::lookup_osr_nmethod`     | `<unknown>` |
| removed |    -1 |  9.1% → 0.0% |   1 → 0 | `TaskTerminator::offer_termination`     | `<unknown>` |

##### `GenericTaskQueueSet<OverflowTaskQueue<ScannerTask, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>::steal_best_of_2` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller       | Location    |
| ------: | ----: | ------------: | ------: | ------------ | ----------- |
| removed |    -6 | 100.0% → 0.0% |   6 → 0 | `steal_work` | `<unknown>` |

##### `run` (`org.renaissance.jdk.concurrent.FjKmeans`)

|  Change | Delta |             % | Samples | Caller             | Location                                  |
| ------: | ----: | ------------: | ------: | ------------------ | ----------------------------------------- |
| removed |    -6 | 100.0% → 0.0% |   6 → 0 | `executeOperation` | `org.renaissance.harness.ExecutionDriver` |

##### `DirectivesStack::getMatchingDirective` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                          | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------- | ----------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `CompileBroker::compile_method` | `<unknown>` |

##### `Runtime1::counter_overflow` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                           | Location    |
| -----: | ----: | -----: | ------: | -------------------------------- | ----------- |
| -57.1% |    -4 | 100.0% |   7 → 3 | `counter_overflow Runtime1 stub` | `<unknown>` |

##### `SharedRuntime::resolve_helper` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                      | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------------------- | ----------- |
|  -66.7% |    -2 | 60.0% → 100.0% |   3 → 1 | `SharedRuntime::resolve_opt_virtual_call_C` | `<unknown>` |
| removed |    -2 |   40.0% → 0.0% |   2 → 0 | `SharedRuntime::resolve_virtual_call_C`     | `<unknown>` |

##### `SharedRuntime::resolve_sub_helper` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                          | Location    |
| -----: | ----: | -----: | ------: | ------------------------------- | ----------- |
| -80.0% |    -4 | 100.0% |   5 → 1 | `SharedRuntime::resolve_helper` | `<unknown>` |

##### `ciMethod::get_flow_analysis` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                        | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------- | ----------- |
| removed |    -2 | 50.0% → 0.0% |   2 → 0 | `InlineTree::check_can_parse` | `<unknown>` |
| removed |    -2 | 50.0% → 0.0% |   2 → 0 | `InlineTree::ok_to_inline`    | `<unknown>` |

##### `ciTypeFlow::StateVector::apply_one_bytecode` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `ciTypeFlow::flow_block` | `<unknown>` |

##### `ciTypeFlow::StateVector::do_invoke` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                        | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------- | ----------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `ciTypeFlow::StateVector::apply_one_bytecode` | `<unknown>` |

##### `ciTypeFlow::df_flow_types` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `ciTypeFlow::flow_types` | `<unknown>` |

##### `ciTypeFlow::do_flow` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                        | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `ciMethod::get_flow_analysis` | `<unknown>` |

##### `ciTypeFlow::flow_block` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                      | Location    |
| ------: | ----: | ------------: | ------: | --------------------------- | ----------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `ciTypeFlow::df_flow_types` | `<unknown>` |

##### `ciTypeFlow::flow_types` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                | Location    |
| ------: | ----: | ------------: | ------: | --------------------- | ----------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `ciTypeFlow::do_flow` | `<unknown>` |

##### `counter_overflow Runtime1 stub` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller            | Location                                                   |
| ------: | ----: | -----------: | ------: | ----------------- | ---------------------------------------------------------- |
| removed |    -5 | 71.4% → 0.0% |   5 → 0 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|     new |    +2 | 0.0% → 66.7% |   0 → 2 | `vectorSum`       | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `requireNonNull`  | `java.util.Objects`                                        |

##### `findConstructor` (`java.lang.invoke.MethodHandles$Lookup`)

|  Change | Delta |             % | Samples | Caller          | Location                                       |
| ------: | ----: | ------------: | ------: | --------------- | ---------------------------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `buildCallSite` | `java.lang.invoke.InnerClassLambdaMetafactory` |

##### `getDirectConstructor` (`java.lang.invoke.MethodHandles$Lookup`)

|  Change | Delta |             % | Samples | Caller            | Location                                |
| ------: | ----: | ------------: | ------: | ----------------- | --------------------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `findConstructor` | `java.lang.invoke.MethodHandles$Lookup` |

##### `executeOperation` (`org.renaissance.harness.ExecutionDriver`)

| Change | Delta |      % | Samples | Caller             | Location                                  |
| -----: | ----: | -----: | ------: | ------------------ | ----------------------------------------- |
| -50.0% |    -3 | 100.0% |   6 → 3 | `executeBenchmark` | `org.renaissance.harness.ExecutionDriver` |

##### `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask$$Lambda.0x0000007801186b38`)

|  Change | Delta |             % | Samples | Caller            | Location            |
| ------: | ----: | ------------: | ------: | ----------------- | ------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `computeIfAbsent` | `java.util.HashMap` |

##### `apply` (`scopt.OptionDef`)

|  Change | Delta |             % | Samples | Caller      | Location         |
| ------: | ----: | ------------: | ------: | ----------- | ---------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `runParser` | `scopt.ORunner$` |

##### `apply$$anonfun$1` (`scopt.OptionDef`)

|  Change | Delta |             % | Samples | Caller  | Location                                     |
| ------: | ----: | ------------: | ------: | ------- | -------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `apply` | `scopt.OptionDef$$Lambda.0x00000078010fa790` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|  Change | Delta |             % | Samples | Caller           | Location                                               |
| ------: | ----: | ------------: | ------: | ---------------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `compute`        | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `forkThreshold` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |             % | Samples | Caller    | Location                                               |
| ------: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `hasConfiguration` (`org.renaissance.core.BenchmarkDescriptor`)

|  Change | Delta |             % | Samples | Caller             | Location                                   |
| ------: | ----: | ------------: | ------: | ------------------ | ------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getConfiguration` | `org.renaissance.core.BenchmarkDescriptor` |

##### `lambda$collectClusters$0` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |             % | Samples | Caller  | Location                                                                              |
| ------: | ----: | ------------: | ------: | ------- | ------------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask$$Lambda.0x0000007801186b38` |

##### `loadPropertiesAsMap` (`org.renaissance.core.ResourceUtils`)

|  Change | Delta |             % | Samples | Caller   | Location                            |
| ------: | ----: | ------------: | ------: | -------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `create` | `org.renaissance.core.ModuleLoader` |

##### `toStringMap` (`org.renaissance.core.ResourceUtils`)

|  Change | Delta |             % | Samples | Caller                | Location                             |
| ------: | ----: | ------------: | ------: | --------------------- | ------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `loadPropertiesAsMap` | `org.renaissance.core.ResourceUtils` |

##### `InlineTree::ok_to_inline` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                    | Location    |
| ------: | ----: | ------------: | ------: | ------------------------- | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `Compile::call_generator` | `<unknown>` |

##### `CallGenerator::for_inline` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller             | Location    |
| ------: | ----: | ------------: | ------: | ------------------ | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `Compile::Compile` | `<unknown>` |

##### `InlineTree::check_can_parse` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                      | Location    |
| ------: | ----: | ------------: | ------: | --------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `CallGenerator::for_inline` | `<unknown>` |

##### `InstanceKlass::uncached_lookup_method` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                            | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `LinkResolver::lookup_instance_method_in_klasses` | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `LinkResolver::resolve_method`                    | `<unknown>` |

##### `JVM_IHashCode` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller     | Location           |
| ------: | ----: | ------------: | ------: | ---------- | ------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `hashCode` | `java.lang.Object` |

##### `Method::build_profiling_method_data` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `ciMethod::ensure_method_data` | `<unknown>` |

##### `MethodData::allocate` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `Method::build_profiling_method_data` | `<unknown>` |

##### `PSAdjustTask::work` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller              | Location    |
| ------: | ----: | ------------: | ------: | ------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `WorkerThread::run` | `<unknown>` |

##### `SharedRuntime::resolve_opt_virtual_call_C` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `resolve_opt_virtual_call` | `<unknown>` |

##### `SharedRuntime::resolve_sub_helper_internal` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                              | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------- | ----------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `SharedRuntime::resolve_sub_helper` | `<unknown>` |

##### `SharedRuntime::resolve_virtual_call_C` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                 | Location    |
| ------: | ----: | ------------: | ------: | ---------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `resolve_virtual_call` | `<unknown>` |

##### `_platform_memmove` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                    | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `Java_java_lang_ClassLoader_defineClass1` | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `PhaseGVN::transform_no_reclaim`          | `<unknown>` |

##### `getDirectConstructorCommon` (`java.lang.invoke.MethodHandles$Lookup`)

|  Change | Delta |             % | Samples | Caller                 | Location                                |
| ------: | ----: | ------------: | ------: | ---------------------- | --------------------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `getDirectConstructor` | `java.lang.invoke.MethodHandles$Lookup` |

##### `computeIfAbsent` (`java.util.HashMap`)

| Change | Delta |      % | Samples | Caller            | Location                                                   |
| -----: | ----: | -----: | ------: | ----------------- | ---------------------------------------------------------- |
|  -5.0% |    -3 | 100.0% | 60 → 57 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `hash` (`java.util.HashMap`)

|  Change | Delta |             % | Samples | Caller            | Location            |
| ------: | ----: | ------------: | ------: | ----------------- | ------------------- |
|  -30.0% |    -3 | 90.9% → 87.5% |  10 → 7 | `computeIfAbsent` | `java.util.HashMap` |
|     new |    +1 |  0.0% → 12.5% |   0 → 1 | `merge`           | `java.util.HashMap` |
| removed |    -1 |   9.1% → 0.0% |   1 → 0 | `putMapEntries`   | `java.util.HashMap` |

##### `make` (`java.lang.invoke.DirectMethodHandle`)

|  Change | Delta |             % | Samples | Caller                       | Location                                |
| ------: | ----: | ------------: | ------: | ---------------------------- | --------------------------------------- |
| removed |    -3 |  60.0% → 0.0% |   3 → 0 | `getDirectConstructorCommon` | `java.lang.invoke.MethodHandles$Lookup` |
|     new |    +1 |  0.0% → 50.0% |   0 → 1 | `basicInvoker`               | `java.lang.invoke.Invokers`             |
|  -50.0% |    -1 | 40.0% → 50.0% |   2 → 1 | `getDirectMethodCommon`      | `java.lang.invoke.MethodHandles$Lookup` |
|     new |    +1 |  0.0% → 50.0% |   0 → 1 | `make`                       | `java.lang.invoke.DirectMethodHandle`   |

##### `makeAllocator` (`java.lang.invoke.DirectMethodHandle`)

|  Change | Delta |             % | Samples | Caller | Location                              |
| ------: | ----: | ------------: | ------: | ------ | ------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `make` | `java.lang.invoke.DirectMethodHandle` |

##### `makePreparedLambdaForm` (`java.lang.invoke.DirectMethodHandle`)

| Change | Delta |      % | Samples | Caller               | Location                              |
| -----: | ----: | -----: | ------: | -------------------- | ------------------------------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `preparedLambdaForm` | `java.lang.invoke.DirectMethodHandle` |

##### `preparedLambdaForm` (`java.lang.invoke.DirectMethodHandle`)

|  Change | Delta |              % | Samples | Caller               | Location                              |
| ------: | ----: | -------------: | ------: | -------------------- | ------------------------------------- |
|  -75.0% |    -3 |         100.0% |   4 → 1 | `preparedLambdaForm` | `java.lang.invoke.DirectMethodHandle` |
| removed |    -2 |   50.0% → 0.0% |   2 → 0 | `makeAllocator`      | `java.lang.invoke.DirectMethodHandle` |
|  -50.0% |    -1 | 50.0% → 100.0% |   2 → 1 | `make`               | `java.lang.invoke.DirectMethodHandle` |

##### `tryCompensate` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |      % | Samples | Caller     | Location                            |
| -----: | ----: | -----: | ------: | ---------- | ----------------------------------- |
| -60.0% |    -3 | 100.0% |   5 → 2 | `helpJoin` | `java.util.concurrent.ForkJoinPool` |

##### `accept` (`java.util.stream.Collectors$$Lambda.0x000000780106fdf8`)

|  Change | Delta |             % | Samples | Caller   | Location                                   |
| ------: | ----: | ------------: | ------: | -------- | ------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `accept` | `java.util.stream.ReduceOps$3ReducingSink` |

##### `accept` (`java.util.stream.ReduceOps$3ReducingSink`)

|  Change | Delta |             % | Samples | Caller   | Location                           |
| ------: | ----: | ------------: | ------: | -------- | ---------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `accept` | `java.util.stream.IntPipeline$1$1` |

##### `compileToBytecode` (`java.lang.invoke.LambdaForm`)

|  Change | Delta |             % | Samples | Caller                   | Location                              |
| ------: | ----: | ------------: | ------: | ------------------------ | ------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `makePreparedLambdaForm` | `java.lang.invoke.DirectMethodHandle` |

##### `generateCustomizedCode` (`java.lang.invoke.InvokerBytecodeGenerator`)

|  Change | Delta |             % | Samples | Caller              | Location                      |
| ------: | ----: | ------------: | ------: | ------------------- | ----------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `compileToBytecode` | `java.lang.invoke.LambdaForm` |

##### `hashCode` (`java.lang.Object`)

|  Change | Delta |             % | Samples | Caller | Location            |
| ------: | ----: | ------------: | ------: | ------ | ------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `hash` | `java.util.HashMap` |

##### `<clinit>` (`java.lang.management.ManagementFactory$PlatformMBeanFinder`)

|  Change | Delta |             % | Samples | Caller              | Location                                 |
| ------: | ----: | ------------: | ------: | ------------------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getPlatformMXBean` | `java.lang.management.ManagementFactory` |

##### `<clinit>` (`scala.collection.immutable.LazyList$`)

|  Change | Delta |             % | Samples | Caller     | Location         |
| ------: | ----: | ------------: | ------: | ---------- | ---------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<clinit>` | `scala.package$` |

##### `<clinit>` (`sun.management.ManagementFactoryHelper`)

|  Change | Delta |             % | Samples | Caller                      | Location                                            |
| ------: | ----: | ------------: | ------: | --------------------------- | --------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getDiagnosticCommandMBean` | `com.sun.management.internal.DiagnosticCommandImpl` |

##### `<clinit>` (`sun.management.VMManagementImpl`)

|  Change | Delta |             % | Samples | Caller     | Location                                 |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<clinit>` | `sun.management.ManagementFactoryHelper` |

##### `<clinit>` (`sun.security.util.KnownOIDs`)

|  Change | Delta |             % | Samples | Caller     | Location                                      |
| ------: | ----: | ------------: | ------: | ---------- | --------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<clinit>` | `sun.security.util.SecurityProviderConstants` |

##### `PSParallelCompact::fill_blocks` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                  | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------- | ----------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `ParallelCompactData::calc_new_pointer` | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `PCAdjustPointerClosure::do_oop`        | `<unknown>` |

##### `PSParallelCompact::skip_live_words` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `PSParallelCompact::fill_region` | `<unknown>` |

##### `void OopOopIterateBackwardsDispatch<PSPushContentsClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                                                | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------------------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `PSPromotionManager::drain_stacks_depth`                              | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>` | `<unknown>` |

##### `void OopOopIterateBackwardsDispatch<PSPushContentsClosure>::Table::oop_oop_iterate_backwards<ObjArrayKlass, narrowOop>` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                | Location    |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------------- | ----------- |
| -33.3% |    -1 | 100.0% |   3 → 2 | `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>` | `<unknown>` |

##### `Compile::call_generator` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller           | Location    |
| ------: | ----: | ------------: | ------: | ---------------- | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `Parse::do_call` | `<unknown>` |

##### `Matcher::match` (`<unknown>`)

| Change | Delta |      % | Samples | Caller              | Location    |
| -----: | ----: | -----: | ------: | ------------------- | ----------- |
| -50.0% |    -3 | 100.0% |   6 → 3 | `Compile::Code_Gen` | `<unknown>` |

##### `Matcher::xform` (`<unknown>`)

| Change | Delta |      % | Samples | Caller           | Location    |
| -----: | ----: | -----: | ------: | ---------------- | ----------- |
| -60.0% |    -3 | 100.0% |   5 → 2 | `Matcher::match` | `<unknown>` |

##### `CompilationPolicy::method_back_branch_event` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| -40.0% |    -2 | 100.0% |   5 → 3 | `CompilationPolicy::event` | `<unknown>` |

##### `GraphKit::subtype_check_receiver` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `PredictedCallGenerator::generate` | `<unknown>` |

##### `ciSignature::ciSignature` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller               | Location    |
| ------: | ----: | ------------: | ------: | -------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `ciMethod::ciMethod` | `<unknown>` |

##### `AbstractAssembler::generate_stack_overflow_check` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `C1_MacroAssembler::build_frame` | `<unknown>` |

##### `BlockListBuilder::BlockListBuilder` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                       | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `GraphBuilder::GraphBuilder` | `<unknown>` |

##### `BlockListBuilder::mark_loops` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                               | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `BlockListBuilder::BlockListBuilder` | `<unknown>` |

##### `C1_MacroAssembler::build_frame` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                    | Location    |
| ------: | ----: | ------------: | ------: | ------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `LIR_Assembler::emit_op0` | `<unknown>` |

##### `CompilationLog::log_compile` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                     | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `CompileTask::print` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                        | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `CompilationLog::log_compile` | `<unknown>` |

##### `CompileTask::print_impl` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller               | Location    |
| ------: | ----: | ------------: | ------: | -------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `CompileTask::print` | `<unknown>` |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `run` (`java.util.concurrent.ForkJoinWorkerThread`)

| Change | Delta |      % |       Samples | Callee      | Location                            |
| -----: | ----: | -----: | ------------: | ----------- | ----------------------------------- |
| +63.1% |  +914 | 100.0% | 1,449 → 2,363 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

|  Change | Delta |             % |       Samples | Callee      | Location                            |
| ------: | ----: | ------------: | ------------: | ----------- | ----------------------------------- |
|  +43.7% |  +542 | 85.5% → 75.4% | 1,239 → 1,781 | `scan`      | `java.util.concurrent.ForkJoinPool` |
| +177.0% |  +370 | 14.4% → 24.5% |     209 → 579 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

|  Change | Delta |             % |       Samples | Callee                 | Location                                            |
| ------: | ----: | ------------: | ------------: | ---------------------- | --------------------------------------------------- |
|  +43.5% |  +536 | 99.8% → 99.5% | 1,231 → 1,767 | `exec`                 | `java.util.concurrent.RecursiveTask`                |
|  +89.9% |  +142 | 12.8% → 16.9% |     158 → 300 | `exec`                 | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |
| +112.5% |    +9 |   0.6% → 1.0% |        8 → 17 | `setDone`              | `java.util.concurrent.ForkJoinTask`                 |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `resolve_virtual_call` | `<unknown>`                                         |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

|  Change | Delta |             % |       Samples | Callee                | Location                                      |
| ------: | ----: | ------------: | ------------: | --------------------- | --------------------------------------------- |
|  +43.9% |  +542 | 99.6% → 99.7% | 1,234 → 1,776 | `topLevelExec`        | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `casSlotToNull`       | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `resolve_static_call` | `<unknown>`                                   |
|  +33.3% |    +1 |          0.2% |         3 → 4 | `signalWork`          | `java.util.concurrent.ForkJoinPool`           |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

| Change | Delta |      % |       Samples | Callee   | Location                            |
| -----: | ----: | -----: | ------------: | -------- | ----------------------------------- |
| +43.9% |  +542 | 100.0% | 1,234 → 1,776 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

| Change | Delta |             % |       Samples | Callee            | Location                                                   |
| -----: | ----: | ------------: | ------------: | ----------------- | ---------------------------------------------------------- |
| +43.8% |  +523 | 96.9% → 97.1% | 1,193 → 1,716 | `join`            | `java.util.concurrent.ForkJoinTask`                        |
| +63.2% |  +263 | 33.8% → 38.4% |     416 → 679 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| +87.4% |  +195 | 18.1% → 23.7% |     223 → 418 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |
| +16.9% |   +97 | 46.5% → 37.9% |     573 → 670 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| +31.5% |   +29 |   7.5% → 6.8% |      92 → 121 | `combineResults`  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `exec` (`java.util.concurrent.RecursiveTask`)

| Change | Delta |      % |       Samples | Callee    | Location                                               |
| -----: | ----: | -----: | ------------: | --------- | ------------------------------------------------------ |
| +43.5% |  +536 | 100.0% | 1,231 → 1,767 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

|  Change | Delta |             % |       Samples | Callee             | Location                                      |
| ------: | ----: | ------------: | ------------: | ------------------ | --------------------------------------------- |
|  +41.3% |  +470 | 95.3% → 93.6% | 1,137 → 1,607 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| +105.0% |  +126 | 10.1% → 14.3% |     120 → 246 | `park`             | `java.util.concurrent.locks.LockSupport`      |
|  +30.5% |   +87 | 23.9% → 21.7% |     285 → 372 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `signalWaiters`    | `java.util.concurrent.ForkJoinTask`           |

##### `join` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |           % |       Samples | Callee              | Location                            |
| -----: | ----: | ----------: | ------------: | ------------------- | ----------------------------------- |
| +43.8% |  +523 |      100.0% | 1,193 → 1,716 | `awaitDone`         | `java.util.concurrent.ForkJoinTask` |
|    new |    +2 | 0.0% → 0.1% |         0 → 2 | `wrong_method_stub` | `<unknown>`                         |

##### `Unsafe_Park` (`<unknown>`)

|  Change | Delta |             % |   Samples | Callee                         | Location    |
| ------: | ----: | ------------: | --------: | ------------------------------ | ----------- |
| +153.6% |  +496 | 99.4% → 99.5% | 323 → 819 | `Parker::park`                 | `<unknown>` |
|  +50.0% |    +1 |   0.6% → 0.4% |     2 → 3 | `pthread_jit_write_protect_np` | `<unknown>` |

##### `park` (`jdk.internal.misc.Unsafe`)

|  Change | Delta |             % |   Samples | Callee                                                                                                                                                                   | Location    |
| ------: | ----: | ------------: | --------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| +153.2% |  +498 | 99.4% → 99.8% | 325 → 823 | `Unsafe_Park`                                                                                                                                                            | `<unknown>` |
| removed |    -1 |   0.3% → 0.0% |     1 → 0 | `AccessInternal::PostRuntimeDispatch<CardTableBarrierSet::AccessBarrier<548964ull, CardTableBarrierSet>, (AccessInternal::BarrierType)2, 548964ull>::oop_access_barrier` | `<unknown>` |
|     new |    +1 |   0.0% → 0.1% |     0 → 1 | `java_lang_Thread::set_thread_status`                                                                                                                                    | `<unknown>` |
|     new |    +1 |   0.0% → 0.1% |     0 → 1 | `os::current_thread_enable_wx`                                                                                                                                           | `<unknown>` |
| removed |    -1 |   0.3% → 0.0% |     1 → 0 | `pthread_jit_write_protect_np`                                                                                                                                           | `<unknown>` |

##### `Parker::park` (`<unknown>`)

|  Change | Delta |             % |   Samples | Callee                  | Location    |
| ------: | ----: | ------------: | --------: | ----------------------- | ----------- |
| +153.7% |  +495 | 99.7% → 99.8% | 322 → 817 | `__psynch_cvwait`       | `<unknown>` |
|     new |    +1 |   0.0% → 0.1% |     0 → 1 | `__psynch_cvclrprepost` | `<unknown>` |
| removed |    -1 |   0.3% → 0.0% |     1 → 0 | `pthread_testcancel`    | `<unknown>` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

| Change | Delta |           % |       Samples | Callee            | Location                                      |
| -----: | ----: | ----------: | ------------: | ----------------- | --------------------------------------------- |
| +41.3% |  +470 |      100.0% | 1,137 → 1,607 | `doExec`          | `java.util.concurrent.ForkJoinTask`           |
|    new |    +1 | 0.0% → 0.1% |         0 → 1 | `getAndClearSlot` | `java.util.concurrent.ForkJoinPool$WorkQueue` |

##### `park` (`java.util.concurrent.locks.LockSupport`)

|  Change | Delta |      % |   Samples | Callee | Location                   |
| ------: | ----: | -----: | --------: | ------ | -------------------------- |
| +140.4% |  +441 | 100.0% | 314 → 755 | `park` | `jdk.internal.misc.Unsafe` |

##### `awaitWork` (`java.util.concurrent.ForkJoinPool`)

|  Change | Delta |             % |   Samples | Callee       | Location                                 |
| ------: | ----: | ------------: | --------: | ------------ | ---------------------------------------- |
| +162.4% |  +315 | 92.8% → 87.9% | 194 → 509 | `park`       | `java.util.concurrent.locks.LockSupport` |
| +438.5% |   +57 |  6.2% → 12.1% |   13 → 70 | `parkUntil`  | `java.util.concurrent.locks.LockSupport` |
| removed |    -1 |   0.5% → 0.0% |     1 → 0 | `onSpinWait` | `java.lang.Thread`                       |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % |   Samples | Callee            | Location                                                  |
| -----: | ----: | -----: | --------: | ----------------- | --------------------------------------------------------- |
| +63.2% |  +263 | 100.0% | 416 → 679 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
| +63.2% |  +263 | 100.0% | 416 → 679 | `vectorSum`       | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|  Change | Delta |             % |   Samples | Callee                           | Location                                                  |
| ------: | ----: | ------------: | --------: | -------------------------------- | --------------------------------------------------------- |
|  +24.4% |   +75 | 73.8% → 56.3% | 307 → 382 | `accumulate`                     | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
| +228.6% |   +48 |  5.0% → 10.2% |   21 → 69 | `get`                            | `java.util.ArrayList`                                     |
|     new |    +2 |   0.0% → 0.3% |     0 → 2 | `counter_overflow Runtime1 stub` | `<unknown>`                                               |

##### `invoke` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |              % |   Samples | Callee   | Location                            |
| -----: | ----: | -------------: | --------: | -------- | ----------------------------------- |
| +80.3% |  +261 | 100.0% → 99.8% | 325 → 586 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |              % |   Samples | Callee                   | Location                                               |
| -----: | ----: | -------------: | --------: | ------------------------ | ------------------------------------------------------ |
| +86.5% |  +193 | 100.0% → 99.5% | 223 → 416 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| +86.5% |  +193 | 100.0% → 99.5% | 223 → 416 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |              % |   Samples | Callee    | Location                                               |
| -----: | ----: | -------------: | --------: | --------- | ------------------------------------------------------ |
| +84.8% |  +189 | 100.0% → 99.0% | 223 → 412 | `average` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
|    new |    +4 |    0.0% → 1.0% |     0 → 4 | `boxed`   | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |             % |   Samples | Callee      | Location                                                  |
| -----: | ----: | ------------: | --------: | ----------- | --------------------------------------------------------- |
| +83.8% |  +186 | 99.6% → 99.0% | 222 → 408 | `invoke`    | `java.util.concurrent.ForkJoinTask`                       |
|    new |    +1 |   0.0% → 0.2% |     0 → 1 | `<init>`    | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|    new |    +1 |   0.0% → 0.2% |     0 → 1 | `div`       | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`    |
|    new |    +1 |   0.0% → 0.2% |     0 → 1 | `loadClass` | `java.lang.ClassLoader`                                   |

##### `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d0011a21c8`)

| Change | Delta |      % |   Samples | Callee         | Location                                    |
| -----: | ----: | -----: | --------: | -------------- | ------------------------------------------- |
| +89.9% |  +142 | 100.0% | 158 → 300 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |              % |   Samples | Callee      | Location                            |
| -----: | ----: | -------------: | --------: | ----------- | ----------------------------------- |
| +89.2% |  +141 | 100.0% → 99.7% | 158 → 299 | `invoke`    | `java.util.concurrent.ForkJoinTask` |
|    new |    +1 |    0.0% → 0.3% |     0 → 1 | `loadClass` | `java.lang.ClassLoader`             |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |             % |   Samples | Callee                | Location                                                   |
| -----: | ----: | ------------: | --------: | --------------------- | ---------------------------------------------------------- |
| +16.9% |   +97 |        100.0% | 573 → 670 | `computeDirectly`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| +18.6% |   +76 | 71.2% → 72.2% | 408 → 484 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| +12.7% |   +21 | 28.8% → 27.8% | 165 → 186 | `collectClusters`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |             % |   Samples | Callee        | Location                                                   |
| -----: | ----: | ------------: | --------: | ------------- | ---------------------------------------------------------- |
|  +8.7% |   +18 | 50.5% → 46.3% | 206 → 224 | `distance`    | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| -28.6% |    -2 |   1.7% → 1.0% |     7 → 5 | `zero_blocks` | `<unknown>`                                                |
|  +5.9% |    +1 |   4.2% → 3.7% |   17 → 18 | `get`         | `java.util.ArrayList`                                      |
|    new |    +1 |   0.0% → 0.2% |     0 → 1 | `size`        | `java.util.ArrayList`                                      |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |            % | Samples | Callee        | Location           |
| -----: | ----: | -----------: | ------: | ------------- | ------------------ |
|    new |   +54 | 0.0% → 14.1% |  0 → 54 | `doubleValue` | `java.lang.Double` |

##### `launchHarnessClass` (`org.renaissance.core.Launcher`)

|  Change | Delta |             % |  Samples | Callee                      | Location                        |
| ------: | ----: | ------------: | -------: | --------------------------- | ------------------------------- |
| +146.3% |   +60 | 95.3% → 97.1% | 41 → 101 | `loadAndInvokeHarnessClass` | `org.renaissance.core.Launcher` |
| +100.0% |    +1 |   2.3% → 1.9% |    1 → 2 | `createScratchRoot`         | `org.renaissance.core.Launcher` |

##### `main` (`org.renaissance.core.Launcher`)

|  Change | Delta |      % |  Samples | Callee               | Location                        |
| ------: | ----: | -----: | -------: | -------------------- | ------------------------------- |
| +141.9% |   +61 | 100.0% | 43 → 104 | `launchHarnessClass` | `org.renaissance.core.Launcher` |

##### `loadAndInvokeHarnessClass` (`org.renaissance.core.Launcher`)

|  Change | Delta |             % | Samples | Callee                       | Location                            |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------------------------------- |
| +147.2% |   +53 | 87.8% → 88.1% | 36 → 89 | `invoke`                     | `java.lang.reflect.Method`          |
| +140.0% |    +7 | 12.2% → 11.9% |  5 → 12 | `createClassLoaderForModule` | `org.renaissance.core.ModuleLoader` |

##### `main` (`org.renaissance.harness.RenaissanceSuite`)

|  Change | Delta |             % | Samples | Callee                                   | Location                                    |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ------------------------------------------- |
| +135.3% |   +46 | 94.4% → 89.9% | 34 → 80 | `main`                                   | `org.renaissance.harness.RenaissanceSuite$` |
| +300.0% |    +6 |   5.6% → 9.0% |   2 → 8 | `loadClass`                              | `java.lang.ClassLoader`                     |
|     new |    +1 |   0.0% → 1.1% |   0 → 1 | `InterpreterRuntime::resolve_from_cache` | `<unknown>`                                 |

##### `main` (`org.renaissance.harness.RenaissanceSuite$`)

|  Change | Delta |             % | Samples | Callee          | Location                                    |
| ------: | ----: | ------------: | ------: | --------------- | ------------------------------------------- |
| +145.0% |   +29 | 58.8% → 61.3% | 20 → 49 | `runBenchmarks` | `org.renaissance.harness.RenaissanceSuite$` |
| +200.0% |    +6 |  8.8% → 11.3% |   3 → 9 | `<init>`        | `org.renaissance.harness.ConfigParser`      |
| +100.0% |    +4 | 11.8% → 10.0% |   4 → 8 | `<clinit>`      | `scala.Predef$`                             |
|     new |    +4 |   0.0% → 5.0% |   0 → 4 | `apply`         | `scala.util.Try$`                           |
| +200.0% |    +2 |   2.9% → 3.8% |   1 → 3 | `apply`         | `scala.collection.immutable.Map$`           |

##### `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`)

|  Change | Delta |             % | Samples | Callee                  | Location                                    |
| ------: | ----: | ------------: | ------: | ----------------------- | ------------------------------------------- |
|  +28.8% |   +19 | 91.7% → 83.3% | 66 → 85 | `lambda$merge$6`        | `org.renaissance.jdk.concurrent.JavaKMeans` |
| +183.3% |   +11 |  8.3% → 16.7% |  6 → 17 | `lambda$generateData$5` | `org.renaissance.jdk.concurrent.JavaKMeans` |
| +233.3% |    +7 |   4.2% → 9.8% |  3 → 10 | `lambda$generateData$3` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `applyVoid` (`org.renaissance.harness.RenaissanceSuite$$$Lambda.0x000000d00111ebb8`)

|  Change | Delta |      % | Samples | Callee                     | Location                                    |
| ------: | ----: | -----: | ------: | -------------------------- | ------------------------------------------- |
| +161.1% |   +29 | 100.0% | 18 → 47 | `runBenchmarks$$anonfun$1` | `org.renaissance.harness.RenaissanceSuite$` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |              % |  Samples | Callee           | Location                                                   |
| -----: | ----: | -------------: | -------: | ---------------- | ---------------------------------------------------------- |
| +30.4% |   +28 | 100.0% → 99.2% | 92 → 120 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| +30.4% |   +28 | 100.0% → 99.2% | 92 → 120 | `merge`          | `org.renaissance.jdk.concurrent.JavaKMeans`                |

##### `runBenchmarks` (`org.renaissance.harness.RenaissanceSuite$`)

|  Change | Delta |             % | Samples | Callee    | Location                          |
| ------: | ----: | ------------: | ------: | --------- | --------------------------------- |
| +161.1% |   +29 | 90.0% → 95.9% | 18 → 47 | `foreach` | `scala.collection.immutable.List` |

##### `_pthread_start` (`<unknown>`)

| Change | Delta |      % |   Samples | Callee                | Location    |
| -----: | ----: | -----: | --------: | --------------------- | ----------- |
| +60.8% |  +115 | 100.0% | 189 → 304 | `thread_native_entry` | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

| Change | Delta |              % |   Samples | Callee                                  | Location    |
| -----: | ----: | -------------: | --------: | --------------------------------------- | ----------- |
| +60.3% |  +114 | 100.0% → 99.7% | 189 → 303 | `Thread::call_run`                      | `<unknown>` |
|    new |    +1 |    0.0% → 0.3% |     0 → 1 | `Monitor::wait_without_safepoint_check` | `<unknown>` |

##### `thread_start` (`<unknown>`)

| Change | Delta |      % |   Samples | Callee           | Location    |
| -----: | ----: | -----: | --------: | ---------------- | ----------- |
| +60.8% |  +115 | 100.0% | 189 → 304 | `_pthread_start` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

| Change | Delta |             % |   Samples | Callee                          | Location    |
| -----: | ----: | ------------: | --------: | ------------------------------- | ----------- |
| +89.6% |   +69 | 40.7% → 48.2% |  77 → 146 | `JavaThread::thread_main_inner` | `<unknown>` |
| +38.9% |   +42 | 57.1% → 49.5% | 108 → 150 | `WorkerThread::run`             | `<unknown>` |
| +50.0% |    +2 |   2.1% → 2.0% |     4 → 6 | `WatcherThread::run`            | `<unknown>` |
|    new |    +1 |   0.0% → 0.3% |     0 → 1 | `VMThread::run`                 | `<unknown>` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

| Change | Delta |              % |  Samples | Callee                                                   | Location    |
| -----: | ----: | -------------: | -------: | -------------------------------------------------------- | ----------- |
| +85.7% |   +66 | 100.0% → 97.9% | 77 → 143 | `CompileBroker::compiler_thread_loop`                    | `<unknown>` |
|    new |    +2 |    0.0% → 1.4% |    0 → 2 | `MonitorDeflationThread::monitor_deflation_thread_entry` | `<unknown>` |
|    new |    +1 |    0.0% → 0.7% |    0 → 1 | `ServiceThread::service_thread_entry`                    | `<unknown>` |

##### `WorkerThread::run` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                     | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | ----------- |
|  +47.1% |   +24 | 47.2% → 50.0% | 51 → 75 | `ScavengeRootsTask::work`                  | `<unknown>` |
| +110.0% |   +11 |  9.3% → 14.0% | 10 → 21 | `UpdateDensePrefixAndCompactionTask::work` | `<unknown>` |
|  +17.8% |    +8 | 41.7% → 35.3% | 45 → 53 | `MarkFromRootsTask::work`                  | `<unknown>` |
| removed |    -2 |   1.9% → 0.0% |   2 → 0 | `PSAdjustTask::work`                       | `<unknown>` |
|     new |    +1 |   0.0% → 0.7% |   0 → 1 | `semaphore_wait_trap`                      | `<unknown>` |

##### `PlatformMonitor::wait` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee               | Location    |
| ------: | ----: | -------------: | ------: | -------------------- | ----------- |
| +194.1% |   +33 | 100.0% → 96.2% | 17 → 50 | `__psynch_cvwait`    | `<unknown>` |
|     new |    +2 |    0.0% → 3.8% |   0 → 2 | `_pthread_cond_wait` | `<unknown>` |

##### `Monitor::wait` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                                                                        | Location    |
| ------: | ----: | -------------: | ------: | ----------------------------------------------------------------------------- | ----------- |
| +169.2% |   +22 | 100.0% → 94.6% | 13 → 35 | `PlatformMonitor::wait`                                                       | `<unknown>` |
|     new |    +2 |    0.0% → 5.4% |   0 → 2 | `ThreadBlockInVMPreprocess<InFlightMutexRelease>::~ThreadBlockInVMPreprocess` | `<unknown>` |

##### `ScavengeRootsTask::work` (`<unknown>`)

| Change | Delta |              % | Samples | Callee                                    | Location    |
| -----: | ----: | -------------: | ------: | ----------------------------------------- | ----------- |
|    new |   +32 |   0.0% → 42.7% |  0 → 32 | `PSCardTable::scavenge_contents_parallel` | `<unknown>` |
| -15.7% |    -8 | 100.0% → 57.3% | 51 → 43 | `steal_work`                              | `<unknown>` |

##### `Compiler::compile_method` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| +73.7% |   +14 | 100.0% | 19 → 33 | `Compilation::Compilation` | `<unknown>` |

##### `Monitor::wait_without_safepoint_check` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                  | Location    |
| ------: | ----: | -----: | ------: | ----------------------- | ----------- |
| +325.0% |   +13 | 100.0% |  4 → 17 | `PlatformMonitor::wait` | `<unknown>` |

##### `JVM_DefineClassWithSource` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                    | Location    |
| ------: | ----: | -----: | ------: | ------------------------- | ----------- |
| +133.3% |   +12 | 100.0% |  9 → 21 | `jvm_define_class_common` | `<unknown>` |

##### `Java_java_util_zip_Inflater_inflateBytesBytes` (`<unknown>`)

|   Change | Delta |             % | Samples | Callee                          | Location    |
| -------: | ----: | ------------: | ------: | ------------------------------- | ----------- |
| +1000.0% |   +10 | 33.3% → 73.3% |  1 → 11 | `inflate_fast`                  | `<unknown>` |
|   +50.0% |    +1 | 66.7% → 20.0% |   2 → 3 | `inflate`                       | `<unknown>` |
|      new |    +1 |   0.0% → 6.7% |   0 → 1 | `jni_GetPrimitiveArrayCritical` | `<unknown>` |

##### `SystemDictionary::resolve_class_from_stream` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                                    | Location    |
| ------: | ----: | -------------: | ------: | ----------------------------------------- | ----------- |
| +122.2% |   +11 | 100.0% → 95.2% |  9 → 20 | `KlassFactory::create_from_stream`        | `<unknown>` |
|     new |    +1 |    0.0% → 4.8% |   0 → 1 | `SystemDictionary::find_or_define_helper` | `<unknown>` |

##### `jvm_define_class_common` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                                        | Location    |
| ------: | ----: | -----: | ------: | --------------------------------------------- | ----------- |
| +133.3% |   +12 | 100.0% |  9 → 21 | `SystemDictionary::resolve_class_from_stream` | `<unknown>` |

##### `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`)

| Change | Delta |      % |   Samples | Callee | Location                                                               |
| -----: | ----: | -----: | --------: | ------ | ---------------------------------------------------------------------- |
| +89.9% |  +142 | 100.0% | 158 → 300 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d0011a21c8` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

|  Change | Delta |             % |   Samples | Callee                     | Location                            |
| ------: | ----: | ------------: | --------: | -------------------------- | ----------------------------------- |
|  +34.2% |   +93 | 95.4% → 98.1% | 272 → 365 | `doExec`                   | `java.util.concurrent.ForkJoinTask` |
|  -60.0% |    -3 |   1.8% → 0.5% |     5 → 2 | `tryCompensate`            | `java.util.concurrent.ForkJoinPool` |
| removed |    -2 |   0.7% → 0.0% |     2 → 0 | `resolve_opt_virtual_call` | `<unknown>`                         |

##### `parkUntil` (`java.util.concurrent.locks.LockSupport`)

|  Change | Delta |      % | Samples | Callee | Location                   |
| ------: | ----: | -----: | ------: | ------ | -------------------------- |
| +438.5% |   +57 | 100.0% | 13 → 70 | `park` | `jdk.internal.misc.Unsafe` |

##### `invokeExact_MT` (`java.lang.invoke.Invokers$Holder`)

|  Change | Delta |             % | Samples | Callee         | Location                                            |
| ------: | ----: | ------------: | ------: | -------------- | --------------------------------------------------- |
| +147.2% |   +53 | 94.7% → 96.7% | 36 → 89 | `invoke`       | `java.lang.invoke.LambdaForm$MH.0x000000d001009800` |
|  +33.3% |    +1 |   7.9% → 4.3% |   3 → 4 | `invokeStatic` | `java.lang.invoke.DirectMethodHandle$Holder`        |

##### `invoke` (`java.lang.invoke.LambdaForm$MH.0x000000d001009800`)

|  Change | Delta |      % | Samples | Callee         | Location                                             |
| ------: | ----: | -----: | ------: | -------------- | ---------------------------------------------------- |
| +147.2% |   +53 | 100.0% | 36 → 89 | `invokeStatic` | `java.lang.invoke.LambdaForm$DMH.0x000000d001004800` |

##### `invoke` (`java.lang.reflect.Method`)

|  Change | Delta |      % | Samples | Callee   | Location                                          |
| ------: | ----: | -----: | ------: | -------- | ------------------------------------------------- |
| +147.2% |   +53 | 100.0% | 36 → 89 | `invoke` | `jdk.internal.reflect.DirectMethodHandleAccessor` |

##### `PSCardTable::scavenge_contents_parallel` (`<unknown>`)

| Change | Delta |             % | Samples | Callee      | Location    |
| -----: | ----: | ------------: | ------: | ----------- | ----------- |
|    new |   +32 | 0.0% → 100.0% |  0 → 32 | `swtch_pri` | `<unknown>` |

##### `PSParallelCompact::fill_region` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                   | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ----------- |
| +150.0% |    +9 | 75.0% → 83.3% |  6 → 15 | `ParMarkBitMap::iterate`                 | `<unknown>` |
| removed |    -2 |  25.0% → 0.0% |   2 → 0 | `PSParallelCompact::skip_live_words`     | `<unknown>` |
|     new |    +1 |   0.0% → 5.6% |   0 → 1 | `MoveAndUpdateClosure::copy_partial_obj` | `<unknown>` |
|     new |    +1 |   0.0% → 5.6% |   0 → 1 | `_Copy_disjoint_words`                   | `<unknown>` |
|     new |    +1 |   0.0% → 5.6% |   0 → 1 | `fwd_copy_again`                         | `<unknown>` |

##### `ParMarkBitMap::iterate` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                                                 | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
| +160.0% |    +8 | 83.3% → 86.7% |  5 → 13 | `MoveAndUpdateClosure::do_addr`                                                                        | `<unknown>` |
|     new |    +1 |   0.0% → 6.7% |   0 → 1 | `void OopOopIterateDispatch<PCAdjustPointerClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |

##### `PSParallelCompact::fill_and_update_region` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                           | Location    |
| ------: | ----: | -----: | ------: | -------------------------------- | ----------- |
| +300.0% |    +6 | 100.0% |   2 → 8 | `PSParallelCompact::fill_region` | `<unknown>` |

##### `ParCompactionManager::drain_region_stacks` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                                      | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------------- | ----------- |
| +300.0% |    +6 | 100.0% |   2 → 8 | `PSParallelCompact::fill_and_update_region` | `<unknown>` |

##### `ParMarkBitMap::live_words_in_range` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                                      | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------------------- | ----------- |
| +233.3% |    +7 | 75.0% → 100.0% |  3 → 10 | `ParMarkBitMap::live_words_in_range_helper` | `<unknown>` |

##### `PSParallelCompact::mark_obj` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                         | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------ | ----------- |
| +11.8% |    +4 | 87.2% → 90.5% | 34 → 38 | `ParallelCompactData::add_obj` | `<unknown>` |

##### `ParCompactionManager::follow_array` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                                | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------- | ----------- |
|  +7.7% |    +3 | 97.5% → 97.7% | 39 → 42 | `void ParCompactionManager::mark_and_push<narrowOop>` | `<unknown>` |

##### `ParallelCompactData::calc_new_pointer` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                               | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
| +125.0% |    +5 | 57.1% → 90.0% |   4 → 9 | `ParMarkBitMap::live_words_in_range` | `<unknown>` |
| removed |    -2 |  28.6% → 0.0% |   2 → 0 | `PSParallelCompact::fill_blocks`     | `<unknown>` |

##### `void ParCompactionManager::mark_and_push<narrowOop>` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                        | Location    |
| -----: | ----: | -----: | ------: | ----------------------------- | ----------- |
|  +7.7% |    +3 | 100.0% | 39 → 42 | `PSParallelCompact::mark_obj` | `<unknown>` |

##### `PSPromotionManager::process_popped_location_depth` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                                                | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>` | `<unknown>` |

##### `ParallelScavengeHeap::mem_allocate` (`<unknown>`)

| Change | Delta |            % | Samples | Callee              | Location    |
| -----: | ----: | -----------: | ------: | ------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `Mutex::lock`       | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `VMThread::execute` | `<unknown>` |

##### `PSParallelCompact::update_deferred_object` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                                                                                 | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
| +50.0% |    +1 | 100.0% |   2 → 3 | `void OopOopIterateDispatch<PCAdjustPointerClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>` |

##### `PSScavenge::invoke` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                         | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PSScavenge::invoke_no_policy` | `<unknown>` |

##### `PSScavenge::invoke_no_policy` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                              | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `WorkerThreads::set_active_workers` | `<unknown>` |

##### `ParCompactionManager::drain_deferred_objects` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                      | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------- | ----------- |
| +50.0% |    +1 | 100.0% |   2 → 3 | `PSParallelCompact::update_deferred_object` | `<unknown>` |

##### `ParallelScavengeHeap::failed_mem_allocate` (`<unknown>`)

| Change | Delta |             % | Samples | Callee               | Location    |
| -----: | ----: | ------------: | ------: | -------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PSScavenge::invoke` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|  Change | Delta |             % |  Samples | Callee                                         | Location    |
| ------: | ----: | ------------: | -------: | ---------------------------------------------- | ----------- |
|  +60.9% |   +39 | 83.1% → 72.0% | 64 → 103 | `CompileBroker::invoke_compiler_on_method`     | `<unknown>` |
| +176.9% |   +23 | 16.9% → 25.2% |  13 → 36 | `CompileQueue::get`                            | `<unknown>` |
|     new |    +4 |   0.0% → 2.8% |    0 → 4 | `CompileBroker::possibly_add_compiler_threads` | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                        | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------- |
|  +58.1% |   +25 | 67.2% → 66.0% | 43 → 68 | `C2Compiler::compile_method`  | `<unknown>` |
|  +73.7% |   +14 | 29.7% → 32.0% | 19 → 33 | `Compiler::compile_method`    | `<unknown>` |
| removed |    -1 |   1.6% → 0.0% |   1 → 0 | `CompilationLog::log_compile` | `<unknown>` |
| +100.0% |    +1 |   1.6% → 1.9% |   1 → 2 | `ciEnv::ciEnv`                | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

| Change | Delta |      % | Samples | Callee             | Location    |
| -----: | ----: | -----: | ------: | ------------------ | ----------- |
| +58.1% |   +25 | 100.0% | 43 → 68 | `Compile::Compile` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                      | Location    |
| ------: | ----: | ------------: | ------: | --------------------------- | ----------- |
| +300.0% |   +21 | 16.3% → 41.2% |  7 → 28 | `Compile::Optimize`         | `<unknown>` |
| removed |    -2 |   4.7% → 0.0% |   2 → 0 | `CallGenerator::for_inline` | `<unknown>` |
|   +8.0% |    +2 | 58.1% → 39.7% | 25 → 27 | `Compile::Code_Gen`         | `<unknown>` |
|     new |    +1 |   0.0% → 1.5% |   0 → 1 | `Compile::Init`             | `<unknown>` |
|  +12.5% |    +1 | 18.6% → 13.2% |   8 → 9 | `ParseGenerator::generate`  | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee          | Location    |
| ------: | ----: | -------------: | ------: | --------------- | ----------- |
| +169.2% |   +22 | 100.0% → 97.2% | 13 → 35 | `Monitor::wait` | `<unknown>` |
|     new |    +1 |    0.0% → 2.8% |   0 → 1 | `Mutex::lock`   | `<unknown>` |

##### `Compile::Optimize` (`<unknown>`)

|   Change | Delta |             % | Samples | Callee                           | Location    |
| -------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| +1000.0% |   +10 | 14.3% → 39.3% |  1 → 11 | `PhaseIdealLoop::optimize`       | `<unknown>` |
|  +400.0% |    +4 | 14.3% → 17.9% |   1 → 5 | `PhaseIterGVN::optimize`         | `<unknown>` |
|      new |    +3 |  0.0% → 10.7% |   0 → 3 | `PhaseCCP::PhaseCCP`             | `<unknown>` |
|  +200.0% |    +2 | 14.3% → 10.7% |   1 → 3 | `Compile::optimize_loops`        | `<unknown>` |
|      new |    +1 |   0.0% → 3.6% |   0 → 1 | `Compile::final_graph_reshaping` | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                        | Location    |
| -----: | ----: | -----: | ------: | ----------------------------- | ----------- |
| +73.7% |   +14 | 100.0% | 19 → 33 | `Compilation::compile_method` | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------- |
| +166.7% |   +10 | 35.3% → 51.6% |  6 → 16 | `Compilation::build_hir`       | `<unknown>` |
| +120.0% |    +6 | 29.4% → 35.5% |  5 → 11 | `Compilation::emit_lir`        | `<unknown>` |
| removed |    -2 |  11.8% → 0.0% |   2 → 0 | `ciMethod::ensure_method_data` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| +82.4% |   +14 | 89.5% → 93.9% | 17 → 31 | `Compilation::compile_java_method` | `<unknown>` |
|    new |    +1 |   0.0% → 3.0% |   0 → 1 | `_platform_memset`                 | `<unknown>` |
| -50.0% |    -1 |  10.5% → 3.0% |   2 → 1 | `ciEnv::register_method`           | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                           | Location    |
| ------: | ----: | -------------: | ------: | -------------------------------- | ----------- |
| +450.0% |    +9 | 100.0% → 78.6% |  2 → 11 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |
|     new |    +3 |   0.0% → 21.4% |   0 → 3 | `PhaseIterGVN::optimize`         | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                      | Location    |
| ------: | ----: | ------------: | ------: | --------------------------- | ----------- |
| +225.0% |    +9 | 66.7% → 81.3% |  4 → 13 | `IR::IR`                    | `<unknown>` |
| removed |    -1 |  16.7% → 0.0% |   1 → 0 | `IR::compute_code`          | `<unknown>` |
|     new |    +1 |   0.0% → 6.3% |   0 → 1 | `IR::compute_use_counts`    | `<unknown>` |
| +100.0% |    +1 | 16.7% → 12.5% |   1 → 2 | `IR::eliminate_null_checks` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                 | Location    |
| -----: | ----: | -----------: | ------: | -------------------------------------- | ----------- |
|    new |    +3 | 0.0% → 27.3% |   0 → 3 | `PhaseIdealLoop::build_loop_early`     | `<unknown>` |
|    new |    +3 | 0.0% → 27.3% |   0 → 3 | `PhaseIdealLoop::build_loop_late`      | `<unknown>` |
|    new |    +2 | 0.0% → 18.2% |   0 → 2 | `PhaseIdealLoop::split_if_with_blocks` | `<unknown>` |
|    new |    +1 |  0.0% → 9.1% |   0 → 1 | `PhaseIdealLoop::build_loop_tree`      | `<unknown>` |
|    new |    +1 |  0.0% → 9.1% |   0 → 1 | `ProjNode::is_CFG`                     | `<unknown>` |

##### `GraphBuilder::GraphBuilder` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                               | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
| +300.0% |    +9 | 75.0% → 92.3% |  3 → 12 | `GraphBuilder::iterate_all_blocks`   | `<unknown>` |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `BlockListBuilder::BlockListBuilder` | `<unknown>` |
|     new |    +1 |   0.0% → 7.7% |   0 → 1 | `GraphBuilder::setup_start_block`    | `<unknown>` |

##### `GraphBuilder::iterate_all_blocks` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                                      | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------------------- | ----------- |
| +266.7% |    +8 | 100.0% → 91.7% |  3 → 11 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |
|     new |    +1 |    0.0% → 8.3% |   0 → 1 | `ValueStack::ValueStack`                    | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

|   Change | Delta |              % | Samples | Callee                               | Location    |
| -------: | ----: | -------------: | ------: | ------------------------------------ | ----------- |
| +1000.0% |   +10 | 50.0% → 100.0% |  1 → 11 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |
|  removed |    -1 |   50.0% → 0.0% |   1 → 0 | `_platform_memset`                   | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                       | Location    |
| ------: | ----: | -------------: | ------: | ---------------------------- | ----------- |
| +200.0% |    +6 | 100.0% → 81.8% |   3 → 9 | `GraphBuilder::invoke`       | `<unknown>` |
|     new |    +1 |    0.0% → 9.1% |   0 → 1 | `GraphBuilder::access_field` | `<unknown>` |
|     new |    +1 |    0.0% → 9.1% |   0 → 1 | `GraphBuilder::load_indexed` | `<unknown>` |
| removed |    -1 |   33.3% → 0.0% |   1 → 0 | `GraphBuilder::new_instance` | `<unknown>` |
|     new |    +1 |    0.0% → 9.1% |   0 → 1 | `_tlv_get_addr`              | `<unknown>` |

##### `CompileBroker::compile_method_base` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------- | ----------- |
|    new |    +3 | 0.0% → 42.9% |   0 → 3 | `Mutex::lock`                         | `<unknown>` |
|    new |    +2 | 0.0% → 28.6% |   0 → 2 | `InstanceKlass::lookup_osr_nmethod`   | `<unknown>` |
|    new |    +1 | 0.0% → 14.3% |   0 → 1 | `CompileBroker::create_compile_task`  | `<unknown>` |
|    new |    +1 | 0.0% → 14.3% |   0 → 1 | `_pthread_mutex_firstfit_unlock_slow` | `<unknown>` |

##### `PhaseIterGVN::optimize` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                        | Location    |
| ------: | ----: | -------------: | ------: | ----------------------------- | ----------- |
| +166.7% |    +5 | 100.0% → 80.0% |   3 → 8 | `PhaseIterGVN::transform_old` | `<unknown>` |
|     new |    +1 |   0.0% → 10.0% |   0 → 1 | `Conv2BNode::Ideal`           | `<unknown>` |
|     new |    +1 |   0.0% → 10.0% |   0 → 1 | `PhiNode::Value`              | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                       | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------- |
| +125.0% |    +5 | 80.0% → 81.8% |   4 → 9 | `LinearScan::do_linear_scan` | `<unknown>` |
| +100.0% |    +1 | 20.0% → 18.2% |   1 → 2 | `BlockList::iterate_forward` | `<unknown>` |

##### `GraphBuilder::invoke` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                         | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------ | ----------- |
| +133.3% |    +4 | 100.0% → 77.8% |   3 → 7 | `GraphBuilder::try_inline`     | `<unknown>` |
|     new |    +4 |   0.0% → 44.4% |   0 → 4 | `ciBytecodeStream::get_method` | `<unknown>` |

##### `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                                                                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------------------ | ----------- |
| removed |    -1 |   3.6% → 0.0% |   1 → 0 | `YoungGCTracer::should_send_promotion_in_new_plab_event`                                                                 | `<unknown>` |
| removed |    -1 |   3.6% → 0.0% |   1 → 0 | `void OopOopIterateBackwardsDispatch<PSPushContentsClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` | `<unknown>` |
|  -33.3% |    -1 | 10.7% → 10.5% |   3 → 2 | `void OopOopIterateBackwardsDispatch<PSPushContentsClosure>::Table::oop_oop_iterate_backwards<ObjArrayKlass, narrowOop>` | `<unknown>` |

##### `PSPromotionManager::drain_stacks_depth` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                                                                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------------------ | ----------- |
|  -32.0% |    -8 | 61.0% → 51.5% | 25 → 17 | `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>`                                                    | `<unknown>` |
| removed |    -2 |   4.9% → 0.0% |   2 → 0 | `fwd_copy_again`                                                                                                         | `<unknown>` |
| removed |    -1 |   2.4% → 0.0% |   1 → 0 | `void OopOopIterateBackwardsDispatch<PSPushContentsClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` | `<unknown>` |

##### `steal_work` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                                                    | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------- | ----------- |
|  -19.5% |    -8 | 80.4% → 76.7% | 41 → 33 | `PSPromotionManager::drain_stacks_depth`                                                                  | `<unknown>` |
| removed |    -6 |  11.8% → 0.0% |   6 → 0 | `GenericTaskQueueSet<OverflowTaskQueue<ScannerTask, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>::steal_best_of_2` | `<unknown>` |
| +600.0% |    +6 |  2.0% → 16.3% |   1 → 7 | `TaskTerminator::offer_termination`                                                                       | `<unknown>` |
| removed |    -3 |   5.9% → 0.0% |   3 → 0 | `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>`                                     | `<unknown>` |
|     new |    +2 |   0.0% → 4.7% |   0 → 2 | `PSPromotionManager::process_popped_location_depth`                                                       | `<unknown>` |

##### `Mutex::lock_without_safepoint_check` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                              | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------- | ----------- |
| -63.6% |    -7 | 100.0% |  11 → 4 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `run` (`org.renaissance.jdk.concurrent.FjKmeans`)

|  Change | Delta |            % | Samples | Callee      | Location                           |
| ------: | ----: | -----------: | ------: | ----------- | ---------------------------------- |
| removed |    -3 | 50.0% → 0.0% |   3 → 0 | `<clinit>`  | `scala.Predef$`                    |
| removed |    -2 | 33.3% → 0.0% |   2 → 0 | `loadClass` | `java.lang.ClassLoader`            |
| removed |    -1 | 16.7% → 0.0% |   1 → 0 | `map`       | `scala.collection.immutable.Range` |

##### `DirectivesStack::getMatchingDirective` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `Mutex::lock_without_safepoint_check` | `<unknown>` |

##### `Runtime1::counter_overflow` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| -57.1% |    -4 | 100.0% |   7 → 3 | `CompilationPolicy::event` | `<unknown>` |

##### `SharedRuntime::resolve_helper` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                              | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------- | ----------- |
| -80.0% |    -4 | 100.0% |   5 → 1 | `SharedRuntime::resolve_sub_helper` | `<unknown>` |

##### `SharedRuntime::resolve_sub_helper` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                                       | Location    |
| ------: | ----: | -------------: | ------: | -------------------------------------------- | ----------- |
|  -66.7% |    -2 | 60.0% → 100.0% |   3 → 1 | `SharedRuntime::resolve_sub_helper_internal` | `<unknown>` |
| removed |    -1 |   20.0% → 0.0% |   1 → 0 | `SharedRuntime::find_callee_info_helper`     | `<unknown>` |
| removed |    -1 |   20.0% → 0.0% |   1 → 0 | `vframeStream::vframeStream`                 | `<unknown>` |

##### `ciMethod::get_flow_analysis` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                | Location    |
| ------: | ----: | ------------: | ------: | --------------------- | ----------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `ciTypeFlow::do_flow` | `<unknown>` |

##### `ciTypeFlow::StateVector::apply_one_bytecode` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                               | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `ciTypeFlow::StateVector::do_invoke` | `<unknown>` |

##### `ciTypeFlow::StateVector::do_invoke` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `ciBytecodeStream::get_method` | `<unknown>` |

##### `ciTypeFlow::df_flow_types` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `ciTypeFlow::flow_block` | `<unknown>` |

##### `ciTypeFlow::do_flow` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `ciTypeFlow::flow_types` | `<unknown>` |

##### `ciTypeFlow::flow_block` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                        | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------- | ----------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `ciTypeFlow::StateVector::apply_one_bytecode` | `<unknown>` |

##### `ciTypeFlow::flow_types` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                      | Location    |
| ------: | ----: | ------------: | ------: | --------------------------- | ----------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `ciTypeFlow::df_flow_types` | `<unknown>` |

##### `counter_overflow Runtime1 stub` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                       | Location    |
| -----: | ----: | -----: | ------: | ---------------------------- | ----------- |
| -57.1% |    -4 | 100.0% |   7 → 3 | `Runtime1::counter_overflow` | `<unknown>` |

##### `findConstructor` (`java.lang.invoke.MethodHandles$Lookup`)

|  Change | Delta |             % | Samples | Callee                 | Location                                |
| ------: | ----: | ------------: | ------: | ---------------------- | --------------------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `getDirectConstructor` | `java.lang.invoke.MethodHandles$Lookup` |

##### `getDirectConstructor` (`java.lang.invoke.MethodHandles$Lookup`)

|  Change | Delta |             % | Samples | Callee                       | Location                                |
| ------: | ----: | ------------: | ------: | ---------------------------- | --------------------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `getDirectConstructorCommon` | `java.lang.invoke.MethodHandles$Lookup` |

##### `executeOperation` (`org.renaissance.harness.ExecutionDriver`)

|  Change | Delta |             % | Samples | Callee                      | Location                                                             |
| ------: | ----: | ------------: | ------: | --------------------------- | -------------------------------------------------------------------- |
| removed |    -6 | 100.0% → 0.0% |   6 → 0 | `run`                       | `org.renaissance.jdk.concurrent.FjKmeans`                            |
|     new |    +2 |  0.0% → 66.7% |   0 → 2 | `validate`                  | `org.renaissance.jdk.concurrent.FjKmeans$$Lambda.0x000000d0011a3b40` |
|     new |    +1 |  0.0% → 33.3% |   0 → 1 | `notifyAfterOperationSetUp` | `org.renaissance.harness.EventDispatcher`                            |

##### `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask$$Lambda.0x0000007801186b38`)

|  Change | Delta |             % | Samples | Callee                     | Location                                                   |
| ------: | ----: | ------------: | ------: | -------------------------- | ---------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `lambda$collectClusters$0` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `apply` (`scopt.OptionDef`)

|  Change | Delta |             % | Samples | Callee | Location       |
| ------: | ----: | ------------: | ------: | ------ | -------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `map`  | `scala.Option` |

##### `apply$$anonfun$1` (`scopt.OptionDef`)

|  Change | Delta |             % | Samples | Callee  | Location            |
| ------: | ----: | ------------: | ------: | ------- | ------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `apply` | `scala.util.Right$` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|  Change | Delta |             % | Samples | Callee           | Location                                               |
| ------: | ----: | ------------: | ------: | ---------------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `merge`          | `org.renaissance.jdk.concurrent.JavaKMeans`            |

##### `hasConfiguration` (`org.renaissance.core.BenchmarkDescriptor`)

|  Change | Delta |             % | Samples | Callee         | Location                               |
| ------: | ----: | ------------: | ------: | -------------- | -------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `linkCallSite` | `java.lang.invoke.MethodHandleNatives` |

##### `loadPropertiesAsMap` (`org.renaissance.core.ResourceUtils`)

|  Change | Delta |             % | Samples | Callee        | Location                             |
| ------: | ----: | ------------: | ------: | ------------- | ------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `toStringMap` | `org.renaissance.core.ResourceUtils` |

##### `toStringMap` (`org.renaissance.core.ResourceUtils`)

|  Change | Delta |             % | Samples | Callee  | Location                      |
| ------: | ----: | ------------: | ------: | ------- | ----------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `toMap` | `java.util.stream.Collectors` |

##### `InlineTree::ok_to_inline` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                        | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------- | ----------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `ciMethod::get_flow_analysis` | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `InlineTree::try_to_inline`   | `<unknown>` |

##### `CallGenerator::for_inline` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                        | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `InlineTree::check_can_parse` | `<unknown>` |

##### `InlineTree::check_can_parse` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                        | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `ciMethod::get_flow_analysis` | `<unknown>` |

##### `InstanceKlass::uncached_lookup_method` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                             | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `InstanceKlass::find_method_index` | `<unknown>` |

##### `JVM_IHashCode` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `pthread_jit_write_protect_np` | `<unknown>` |

##### `Method::build_profiling_method_data` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                 | Location    |
| ------: | ----: | ------------: | ------: | ---------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `MethodData::allocate` | `<unknown>` |

##### `MethodData::allocate` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                   | Location    |
| ------: | ----: | -----------: | ------: | ------------------------ | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `BytecodeStream::next`   | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `MethodData::initialize` | `<unknown>` |

##### `PSAdjustTask::work` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                                                      | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------------------------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `CodeCache::blobs_do`                                                       | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `void WeakProcessor::Task::work<AlwaysTrueClosure, PCAdjustPointerClosure>` | `<unknown>` |

##### `SharedRuntime::resolve_opt_virtual_call_C` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                          | Location    |
| -----: | ----: | -----: | ------: | ------------------------------- | ----------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `SharedRuntime::resolve_helper` | `<unknown>` |

##### `SharedRuntime::resolve_sub_helper_internal` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                               | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------------ | ----------- |
|  -50.0% |    -1 | 66.7% → 100.0% |   2 → 1 | `CompiledICLocker::CompiledICLocker` | `<unknown>` |
| removed |    -1 |   33.3% → 0.0% |   1 → 0 | `nmethod::is_unloading`              | `<unknown>` |

##### `SharedRuntime::resolve_virtual_call_C` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                          | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `SharedRuntime::resolve_helper` | `<unknown>` |

##### `getDirectConstructorCommon` (`java.lang.invoke.MethodHandles$Lookup`)

|  Change | Delta |            % | Samples | Callee        | Location                                |
| ------: | ----: | -----------: | ------: | ------------- | --------------------------------------- |
| removed |    -3 | 75.0% → 0.0% |   3 → 0 | `make`        | `java.lang.invoke.DirectMethodHandle`   |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `checkAccess` | `java.lang.invoke.MethodHandles$Lookup` |

##### `computeIfAbsent` (`java.util.HashMap`)

|  Change | Delta |             % | Samples | Callee          | Location                                                                              |
| ------: | ----: | ------------: | ------: | --------------- | ------------------------------------------------------------------------------------- |
|  -30.0% |    -3 | 16.7% → 12.3% |  10 → 7 | `hash`          | `java.util.HashMap`                                                                   |
|     new |    +1 |   0.0% → 1.8% |   0 → 1 | `SafepointBlob` | `<unknown>`                                                                           |
| removed |    -1 |   1.7% → 0.0% |   1 → 0 | `apply`         | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask$$Lambda.0x0000007801186b38` |
|     new |    +1 |   0.0% → 1.8% |   0 → 1 | `resize`        | `java.util.HashMap`                                                                   |

##### `hash` (`java.util.HashMap`)

|  Change | Delta |            % | Samples | Callee     | Location           |
| ------: | ----: | -----------: | ------: | ---------- | ------------------ |
| removed |    -2 | 18.2% → 0.0% |   2 → 0 | `hashCode` | `java.lang.Object` |

##### `make` (`java.lang.invoke.DirectMethodHandle`)

|  Change | Delta |             % | Samples | Callee                          | Location                              |
| ------: | ----: | ------------: | ------: | ------------------------------- | ------------------------------------- |
| removed |    -3 |  60.0% → 0.0% |   3 → 0 | `makeAllocator`                 | `java.lang.invoke.DirectMethodHandle` |
|     new |    +1 |  0.0% → 50.0% |   0 → 1 | `InterpreterRuntime::anewarray` | `<unknown>`                           |
|     new |    +1 |  0.0% → 50.0% |   0 → 1 | `make`                          | `java.lang.invoke.DirectMethodHandle` |
|  -50.0% |    -1 | 40.0% → 50.0% |   2 → 1 | `preparedLambdaForm`            | `java.lang.invoke.DirectMethodHandle` |

##### `makeAllocator` (`java.lang.invoke.DirectMethodHandle`)

|  Change | Delta |            % | Samples | Callee               | Location                              |
| ------: | ----: | -----------: | ------: | -------------------- | ------------------------------------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `preparedLambdaForm` | `java.lang.invoke.DirectMethodHandle` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `asConstructor`      | `java.lang.invoke.MemberName`         |

##### `makePreparedLambdaForm` (`java.lang.invoke.DirectMethodHandle`)

|  Change | Delta |             % | Samples | Callee                 | Location                      |
| ------: | ----: | ------------: | ------: | ---------------------- | ----------------------------- |
| removed |    -2 |  50.0% → 0.0% |   2 → 0 | `compileToBytecode`    | `java.lang.invoke.LambdaForm` |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `appendParameterTypes` | `java.lang.invoke.MethodType` |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `copyOfRange`          | `java.util.Arrays`            |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `create`               | `java.lang.invoke.LambdaForm` |

##### `preparedLambdaForm` (`java.lang.invoke.DirectMethodHandle`)

| Change | Delta |      % | Samples | Callee                   | Location                              |
| -----: | ----: | -----: | ------: | ------------------------ | ------------------------------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `makePreparedLambdaForm` | `java.lang.invoke.DirectMethodHandle` |
| -75.0% |    -3 | 100.0% |   4 → 1 | `preparedLambdaForm`     | `java.lang.invoke.DirectMethodHandle` |

##### `tryCompensate` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |      % | Samples | Callee   | Location                                 |
| -----: | ----: | -----: | ------: | -------- | ---------------------------------------- |
| -60.0% |    -3 | 100.0% |   5 → 2 | `unpark` | `java.util.concurrent.locks.LockSupport` |

##### `accept` (`java.util.stream.ReduceOps$3ReducingSink`)

|  Change | Delta |             % | Samples | Callee   | Location                                                 |
| ------: | ----: | ------------: | ------: | -------- | -------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `accept` | `java.util.stream.Collectors$$Lambda.0x000000780106fdf8` |

##### `compileToBytecode` (`java.lang.invoke.LambdaForm`)

|  Change | Delta |             % | Samples | Callee                   | Location                                    |
| ------: | ----: | ------------: | ------: | ------------------------ | ------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `generateCustomizedCode` | `java.lang.invoke.InvokerBytecodeGenerator` |

##### `generateCustomizedCode` (`java.lang.invoke.InvokerBytecodeGenerator`)

|  Change | Delta |            % | Samples | Callee                        | Location                                    |
| ------: | ----: | -----------: | ------: | ----------------------------- | ------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `generateCustomizedCodeBytes` | `java.lang.invoke.InvokerBytecodeGenerator` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `loadMethod`                  | `java.lang.invoke.InvokerBytecodeGenerator` |

##### `hashCode` (`java.lang.Object`)

|  Change | Delta |             % | Samples | Callee          | Location    |
| ------: | ----: | ------------: | ------: | --------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `JVM_IHashCode` | `<unknown>` |

##### `<clinit>` (`java.lang.management.ManagementFactory$PlatformMBeanFinder`)

|  Change | Delta |             % | Samples | Callee         | Location                         |
| ------: | ----: | ------------: | ------: | -------------- | -------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `doPrivileged` | `java.security.AccessController` |

##### `<clinit>` (`scala.collection.immutable.LazyList$`)

|  Change | Delta |             % | Samples | Callee                     | Location                               |
| ------: | ----: | ------------: | ------: | -------------------------- | -------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `linkMethodHandleConstant` | `java.lang.invoke.MethodHandleNatives` |

##### `<clinit>` (`sun.management.ManagementFactoryHelper`)

|  Change | Delta |             % | Samples | Callee     | Location                          |
| ------: | ----: | ------------: | ------: | ---------- | --------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<clinit>` | `sun.management.VMManagementImpl` |

##### `<clinit>` (`sun.management.VMManagementImpl`)

|  Change | Delta |             % | Samples | Callee                      | Location                          |
| ------: | ----: | ------------: | ------: | --------------------------- | --------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `initOptionalSupportFields` | `sun.management.VMManagementImpl` |

##### `<clinit>` (`sun.security.util.KnownOIDs`)

|  Change | Delta |             % | Samples | Callee     | Location                      |
| ------: | ----: | ------------: | ------: | ---------- | ----------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `register` | `sun.security.util.KnownOIDs` |

##### `Compile::call_generator` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                     | Location    |
| ------: | ----: | ------------: | ------: | -------------------------- | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `InlineTree::ok_to_inline` | `<unknown>` |

##### `Matcher::match` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                | Location    |
| ------: | ----: | ------------: | ------: | --------------------- | ----------- |
|  -60.0% |    -3 | 83.3% → 66.7% |   5 → 2 | `Matcher::xform`      | `<unknown>` |
|     new |    +1 |  0.0% → 33.3% |   0 → 1 | `Matcher::match_tree` | `<unknown>` |
| removed |    -1 |  16.7% → 0.0% |   1 → 0 | `Node::jvms`          | `<unknown>` |

##### `Matcher::xform` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                | Location    |
| ------: | ----: | -------------: | ------: | --------------------- | ----------- |
|  -50.0% |    -2 | 80.0% → 100.0% |   4 → 2 | `Matcher::match_tree` | `<unknown>` |
| removed |    -1 |   20.0% → 0.0% |   1 → 0 | `Arena::grow`         | `<unknown>` |

##### `CompilationPolicy::method_back_branch_event` (`<unknown>`)

| Change | Delta |              % | Samples | Callee                          | Location    |
| -----: | ----: | -------------: | ------: | ------------------------------- | ----------- |
| -60.0% |    -3 | 100.0% → 66.7% |   5 → 2 | `CompileBroker::compile_method` | `<unknown>` |
|    new |    +1 |   0.0% → 33.3% |   0 → 1 | `CompilationPolicy::call_event` | `<unknown>` |

##### `GraphKit::subtype_check_receiver` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                          | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `GraphKit::gen_subtype_check`   | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `PhaseValues::uncached_makecon` | `<unknown>` |

##### `ciSignature::ciSignature` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                             | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `SignatureStream::SignatureStream` | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `ciEnv::get_klass_by_name_impl`    | `<unknown>` |

##### `AbstractAssembler::generate_stack_overflow_check` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                  | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `MacroAssembler::wrap_add_sub_imm_insn` | `<unknown>` |

##### `BlockListBuilder::BlockListBuilder` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                         | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------ | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `BlockListBuilder::mark_loops` | `<unknown>` |

##### `C1_MacroAssembler::build_frame` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                             | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `AbstractAssembler::generate_stack_overflow_check` | `<unknown>` |

##### `CompilationLog::log_compile` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee               | Location    |
| ------: | ----: | ------------: | ------: | -------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `CompileTask::print` | `<unknown>` |

##### `CompileTask::print` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                    | Location    |
| ------: | ----: | ------------: | ------: | ------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `CompileTask::print_impl` | `<unknown>` |

##### `CompileTask::print_impl` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                | Location    |
| ------: | ----: | ------------: | ------: | --------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `outputStream::print` | `<unknown>` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

|   Change | Delta |             % |   Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| -------: | ----: | ------------: | --------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  +159.8% |  +310 | 11.5% → 18.1% | 194 → 504 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitWork` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  +430.8% |   +56 |   0.8% → 2.5% |   13 → 69 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `parkUntil` (`java.util.concurrent.locks.LockSupport`) ← `awaitWork` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  +137.9% |   +40 |   1.7% → 2.5% |   29 → 69 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|      new |   +32 |   0.0% → 1.2% |    0 → 32 | `swtch_pri` ← `PSCardTable::scavenge_contents_parallel` ← `ScavengeRootsTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  +146.2% |   +19 |   0.8% → 1.2% |   13 → 32 | `__psynch_cvwait` ← `PlatformMonitor::wait` ← `Monitor::wait` ← `CompileQueue::get` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  +126.7% |   +19 |   0.9% → 1.2% |   15 → 34 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d0011a21c8`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                      |
| +1800.0% |   +18 |   0.1% → 0.7% |    1 → 19 | `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|   +65.4% |   +17 |          1.5% |   26 → 43 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d0011a21c8`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)         |
|  +800.0% |   +16 |   0.1% → 0.6% |    2 → 18 | `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  +166.7% |   +15 |   0.5% → 0.9% |    9 → 24 | `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  +116.7% |   +14 |   0.7% → 0.9% |   12 → 26 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  +108.3% |   +13 |   0.7% → 0.9% |   12 → 25 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d0011a21c8`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`) |
|   +52.0% |   +13 |   1.5% → 1.4% |   25 → 38 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  +325.0% |   +13 |   0.2% → 0.6% |    4 → 17 | `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  +110.0% |   +11 |   0.6% → 0.8% |   10 → 21 | `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  +333.3% |   +10 |   0.2% → 0.5% |    3 → 13 | `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  +300.0% |    +9 |   0.2% → 0.4% |    3 → 12 | `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  +800.0% |    +8 |   0.1% → 0.3% |     1 → 9 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d0011a21c8`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|   +88.9% |    +8 |   0.5% → 0.6% |    9 → 17 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|      new |    +8 |   0.0% → 0.3% |     0 → 8 | `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |

### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

|  Change | Delta |            % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ------: | ----: | -----------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -41.7% |   -10 |  1.4% → 0.5% | 24 → 14 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  -20.9% |    -9 |  2.6% → 1.2% | 43 → 34 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| removed |    -6 |  0.4% → 0.0% |   6 → 0 | `GenericTaskQueueSet<OverflowTaskQueue<ScannerTask, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>::steal_best_of_2` ← `steal_work` ← `ScavengeRootsTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| removed |    -6 |  0.4% → 0.0% |   6 → 0 | `computeIfAbsent` (`java.util.HashMap`) ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  -45.5% |    -5 |  0.7% → 0.2% |  11 → 6 | `computeIfAbsent` (`java.util.HashMap`) ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  -66.7% |    -4 |  0.4% → 0.1% |   6 → 2 | `add` (`java.util.ArrayList`) ← `add` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  -30.8% |    -4 |  0.8% → 0.3% |  13 → 9 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  -25.0% |    -4 |  0.9% → 0.4% | 16 → 12 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  -20.0% |    -4 |  1.2% → 0.6% | 20 → 16 | `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>` ← `PSPromotionManager::drain_stacks_depth` ← `steal_work` ← `ScavengeRootsTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  -10.3% |    -3 |  1.7% → 0.9% | 29 → 26 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  -10.7% |    -3 |  1.7% → 0.9% | 28 → 25 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  -42.9% |    -3 |  0.4% → 0.1% |   7 → 4 | `computeIfAbsent` (`java.util.HashMap`) ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d0011a21c8`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`) |
|  -75.0% |    -3 | 0.2% → <0.1% |   4 → 1 | `elementData` (`java.util.ArrayList`) ← `get` ← `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  -75.0% |    -3 | 0.2% → <0.1% |   4 → 1 | `forward_copy_longs` ← `arrayof_jint_disjoint_arraycopy` ← `copyOf` (`java.util.Arrays`) ← `grow` (`java.util.ArrayList`) ← `addAll` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d0011a3188`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  -60.0% |    -3 |  0.3% → 0.1% |   5 → 2 | `forward_copy_longs` ← `arrayof_jint_disjoint_arraycopy` ← `copyOf` (`java.util.Arrays`) ← `toArray` (`java.util.ArrayList`) ← `<init>` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d0011a3188`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  -75.0% |    -3 | 0.2% → <0.1% |   4 → 1 | `forward_copy_longs` ← `arrayof_jint_disjoint_arraycopy` ← `copyOf` (`java.util.Arrays`) ← `toArray` (`java.util.ArrayList`) ← `addAll` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d0011a3188`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| removed |    -3 |  0.2% → 0.0% |   3 → 0 | `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>` ← `steal_work` ← `ScavengeRootsTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  -11.5% |    -3 |  1.5% → 0.8% | 26 → 23 | `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| removed |    -3 |  0.2% → 0.0% |   3 → 0 | `zero_blocks` ← `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  -66.7% |    -2 | 0.2% → <0.1% |   3 → 1 | `ClassLoaderData::oops_do` ← `ParCompactionManager::publish_and_drain_oop_tasks` ← `ParCompactionManager::follow_marking_stacks` ← `steal_marking_work` ← `MarkFromRootsTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
