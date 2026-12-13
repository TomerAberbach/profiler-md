# Sampling profile

Collected 2,779 samples.

| Category          |     % | Samples |
| ----------------- | ----: | ------: |
| Native            | 41.6% |   1,156 |
| Ours              | 38.8% |   1,079 |
| Standard library  | 12.1% |     336 |
| Garbage collector |  3.3% |      93 |
| Compiler          |  2.6% |      73 |
| JIT               |  1.5% |      41 |
| Unknown           | <0.1% |       1 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 2,363 samples (85.0%) run at java.util.concurrent.ForkJoinWorkerThread
│   └── 2,363 samples (85.0%) runWorker at java.util.concurrent.ForkJoinPool
│       ├── … 1,776 samples (63.9%) doExec at java.util.concurrent.ForkJoinTask
│       │   ├── … 1,757 samples (63.2%) exec at java.util.concurrent.RecursiveTask
│       │   │   └── 1,757 samples (63.2%) compute at org.renaissance.jdk.concurrent.JavaKMeans$RangedTask
│       │   │       ├── 679 samples (24.4%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask
│       │   │       │   └── … 679 samples (24.4%, self 8.1%) vectorSum at org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask
│       │   │       │       ├── 382 samples (13.7%, self 11.8%) accumulate
│       │   │       │       │   └── 54 samples (1.9%) doubleValue at java.lang.Double
│       │   │       │       └── 69 samples (2.5%) get at java.util.ArrayList
│       │   │       │           └── 69 samples (2.5%, self 3.3% globally) elementData
│       │   │       ├── 670 samples (24.1%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │       │   ├── … 484 samples (17.4%, self 8.5%) findNearestCentroid at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │       │   │   ├── 224 samples (8.1%, self 7.8%) distance
│       │   │       │   │   └── 25 samples (0.9%) 4 more callees, led by (0.6%) get at java.util.ArrayList
│       │   │       │   └── … 186 samples (6.7%, self 1.8%) collectClusters at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │       │       ├── 58 samples (2.1%, self 1.2%) add at java.util.ArrayList
│       │   │       │       │   └── … 25 samples (0.9%) grow at java.util.ArrayList …
│       │   │       │       ├── 57 samples (2.1%, self 1.7%) computeIfAbsent at java.util.HashMap
│       │   │       │       └── 20 samples (0.7%) get at java.util.ArrayList …
│       │   │       ├── … 114 samples (4.1%) merge at java.util.HashMap
│       │   │       │   ├── 85 samples (3.1%) apply at org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d0011a33d0
│       │   │       │   │   └── 85 samples (3.1%) lambda$merge$6 at org.renaissance.jdk.concurrent.JavaKMeans
│       │   │       │   │       ├── 50 samples (1.8%) addAll at java.util.ArrayList …
│       │   │       │   │       └── … 30 samples (1.1%, self 2.6% globally) forward_copy_longs
│       │   │       │   └── 24 samples (0.9%, self 1.4% globally) zero_blocks
│       │   │       └── 287 samples (10.3%) 8 more callees, led by (9.5%) join at java.util.concurrent.ForkJoinTask
│       │   └── … 13 samples (0.5%) __psynch_cvsignal
│       └── 579 samples (20.8%) awaitWork
│           ├── … 504 samples (18.1%, self 31.3% globally) __psynch_cvwait
│           └── 70 samples (2.5%) parkUntil at java.util.concurrent.locks.LockSupport …
├── … 303 samples (10.9%) Thread::call_run
│   ├── 150 samples (5.4%) WorkerThread::run
│   │   ├── 75 samples (2.7%) ScavengeRootsTask::work
│   │   │   ├── 43 samples (1.5%) steal_work …
│   │   │   └── 32 samples (1.2%) PSCardTable::scavenge_contents_parallel
│   │   │       └── 32 samples (1.2%) swtch_pri
│   │   └── 75 samples (2.7%) 3 more callees, led by (1.9%) MarkFromRootsTask::work
│   └── 153 samples (5.5%) 3 more callees, led by (5.3%) JavaThread::thread_main_inner
└── 112 samples (4.0%) 6 more root frames, led by (3.7%) main at org.renaissance.core.Launcher
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Samples | Function                                                              | Location                                                   |
| ----: | ------: | --------------------------------------------------------------------- | ---------------------------------------------------------- |
| 31.3% |     869 | `__psynch_cvwait`                                                     | `<unknown>`                                                |
| 11.8% |     328 | `accumulate`                                                          | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  8.5% |     235 | `findNearestCentroid`                                                 | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  8.1% |     226 | `vectorSum`                                                           | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  7.8% |     217 | `distance`                                                            | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  3.3% |      93 | `elementData`                                                         | `java.util.ArrayList`                                      |
|  2.6% |      72 | `forward_copy_longs`                                                  | `<unknown>`                                                |
|  2.2% |      61 | `doubleValue`                                                         | `java.lang.Double`                                         |
|  1.8% |      51 | `collectClusters`                                                     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  1.7% |      48 | `computeIfAbsent`                                                     | `java.util.HashMap`                                        |
|  1.4% |      40 | `swtch_pri`                                                           | `<unknown>`                                                |
|  1.4% |      39 | `zero_blocks`                                                         | `<unknown>`                                                |
|  1.4% |      38 | `ParallelCompactData::add_obj`                                        | `<unknown>`                                                |
|  1.2% |      33 | `add`                                                                 | `java.util.ArrayList`                                      |
|  0.8% |      22 | `__psynch_cvsignal`                                                   | `<unknown>`                                                |
|  0.7% |      19 | `__psynch_mutexwait`                                                  | `<unknown>`                                                |
|  0.6% |      17 | `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>` | `<unknown>`                                                |
|  0.6% |      16 | `PSPromotionManager::drain_stacks_depth`                              | `<unknown>`                                                |
|  0.5% |      13 | `checkIndex`                                                          | `java.util.Objects`                                        |
|  0.4% |      11 | `inflate_fast`                                                        | `<unknown>`                                                |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|     % | Samples | Function                           | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 31.3% |     869 | `__psynch_cvwait`                  | `<unknown>` |
|  2.6% |      72 | `forward_copy_longs`               | `<unknown>` |
|  1.4% |      40 | `swtch_pri`                        | `<unknown>` |
|  0.8% |      22 | `__psynch_cvsignal`                | `<unknown>` |
|  0.7% |      19 | `__psynch_mutexwait`               | `<unknown>` |
|  0.4% |      11 | `inflate_fast`                     | `<unknown>` |
|  0.3% |       9 | `pthread_jit_write_protect_np`     | `<unknown>` |
|  0.2% |       5 | `MoveAndUpdateClosure::do_addr`    | `<unknown>` |
|  0.2% |       5 | `klassVtable::get_mirandas`        | `<unknown>` |
|  0.1% |       4 | `semaphore_wait_trap`              | `<unknown>` |
|  0.1% |       3 | `InstanceKlass::find_method_index` | `<unknown>` |
|  0.1% |       3 | `ObjArrayAllocator::initialize`    | `<unknown>` |
|  0.1% |       3 | `SymbolTable::do_lookup`           | `<unknown>` |
|  0.1% |       3 | `__psynch_mutexdrop`               | `<unknown>` |
|  0.1% |       3 | `_platform_memset`                 | `<unknown>` |
|  0.1% |       3 | `arrayof_jint_disjoint_arraycopy`  | `<unknown>` |
|  0.1% |       3 | `arrayof_oop_disjoint_arraycopy`   | `<unknown>` |
|  0.1% |       3 | `write`                            | `<unknown>` |
|  0.1% |       2 | `ClassFileParser::parse_method`    | `<unknown>` |
|  0.1% |       2 | `ClassLoaderData::oops_do`         | `<unknown>` |

##### Ours

|     % | Samples | Function                | Location                                                   |
| ----: | ------: | ----------------------- | ---------------------------------------------------------- |
| 11.8% |     328 | `accumulate`            | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  8.5% |     235 | `findNearestCentroid`   | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  8.1% |     226 | `vectorSum`             | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  7.8% |     217 | `distance`              | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  1.8% |      51 | `collectClusters`       | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  0.3% |       7 | `lambda$generateData$3` | `org.renaissance.jdk.concurrent.JavaKMeans`                |
|  0.1% |       2 | `computeDirectly`       | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |
|  0.1% |       2 | `forkThreshold`         | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| <0.1% |       1 | `<init>`                | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| <0.1% |       1 | `<init>`                | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |
| <0.1% |       1 | `<init>`                | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |
| <0.1% |       1 | `<init>`                | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| <0.1% |       1 | `add`                   | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| <0.1% |       1 | `average`               | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |
| <0.1% |       1 | `combineResults`        | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| <0.1% |       1 | `createSubtask`         | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| <0.1% |       1 | `createSubtask`         | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| <0.1% |       1 | `div`                   | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |
| <0.1% |       1 | `lambda$generateData$5` | `org.renaissance.jdk.concurrent.JavaKMeans`                |

##### Standard library

|    % | Samples | Function          | Location                                 |
| ---: | ------: | ----------------- | ---------------------------------------- |
| 3.3% |      93 | `elementData`     | `java.util.ArrayList`                    |
| 2.2% |      61 | `doubleValue`     | `java.lang.Double`                       |
| 1.7% |      48 | `computeIfAbsent` | `java.util.HashMap`                      |
| 1.2% |      33 | `add`             | `java.util.ArrayList`                    |
| 0.5% |      13 | `checkIndex`      | `java.util.Objects`                      |
| 0.3% |       8 | `hash`            | `java.util.HashMap`                      |
| 0.3% |       8 | `helpJoin`        | `java.util.concurrent.ForkJoinPool`      |
| 0.3% |       7 | `copyOf`          | `java.util.Arrays`                       |
| 0.1% |       4 | `merge`           | `java.util.HashMap`                      |
| 0.1% |       4 | `newLength`       | `jdk.internal.util.ArraysSupport`        |
| 0.1% |       3 | `runWorker`       | `java.util.concurrent.ForkJoinPool`      |
| 0.1% |       3 | `wrapSink`        | `java.util.stream.AbstractPipeline`      |
| 0.1% |       2 | `awaitDone`       | `java.util.concurrent.ForkJoinTask`      |
| 0.1% |       2 | `compareAndSet`   | `java.util.concurrent.atomic.AtomicLong` |
| 0.1% |       2 | `grow`            | `java.util.ArrayList`                    |
| 0.1% |       2 | `join`            | `java.util.concurrent.ForkJoinTask`      |
| 0.1% |       2 | `nextNode`        | `java.util.HashMap$HashIterator`         |
| 0.1% |       2 | `putVal`          | `java.util.HashMap`                      |
| 0.1% |       2 | `signalWaiters`   | `java.util.concurrent.ForkJoinTask`      |
| 0.1% |       2 | `transfer`        | `java.util.concurrent.ConcurrentHashMap` |

##### Garbage collector

|     % | Samples | Function                                                                                                                 | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------ | ----------- |
|  1.4% |      38 | `ParallelCompactData::add_obj`                                                                                           | `<unknown>` |
|  0.6% |      17 | `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>`                                                    | `<unknown>` |
|  0.6% |      16 | `PSPromotionManager::drain_stacks_depth`                                                                                 | `<unknown>` |
|  0.4% |      10 | `ParMarkBitMap::live_words_in_range_helper`                                                                              | `<unknown>` |
|  0.1% |       4 | `PSParallelCompact::mark_obj`                                                                                            | `<unknown>` |
|  0.1% |       2 | `ParCompactionManager::publish_and_drain_oop_tasks`                                                                      | `<unknown>` |
|  0.1% |       2 | `void OopOopIterateBackwardsDispatch<PSPushContentsClosure>::Table::oop_oop_iterate_backwards<ObjArrayKlass, narrowOop>` | `<unknown>` |
| <0.1% |       1 | `ParCompactionManager::follow_array`                                                                                     | `<unknown>` |
| <0.1% |       1 | `ParMarkBitMap::iterate`                                                                                                 | `<unknown>` |
| <0.1% |       1 | `ParallelCompactData::calc_new_pointer`                                                                                  | `<unknown>` |
| <0.1% |       1 | `void PSPromotionManager::process_array_chunk_work<narrowOop>`                                                           | `<unknown>` |

##### Compiler

|     % | Samples | Function                                    | Location    |
| ----: | ------: | ------------------------------------------- | ----------- |
|  0.1% |       3 | `PhaseChaitin::elide_copy`                  | `<unknown>` |
|  0.1% |       3 | `PhaseOutput::BuildOopMaps`                 | `<unknown>` |
|  0.1% |       2 | `CastPPNode::Opcode`                        | `<unknown>` |
|  0.1% |       2 | `LinearScanWalker::split_before_usage`      | `<unknown>` |
|  0.1% |       2 | `Node_Backward_Iterator::next`              | `<unknown>` |
|  0.1% |       2 | `PhaseCCP::transform`                       | `<unknown>` |
|  0.1% |       2 | `PhaseCFG::schedule_local`                  | `<unknown>` |
|  0.1% |       2 | `PhaseIdealLoop::build_loop_early`          | `<unknown>` |
|  0.1% |       2 | `PhaseLive::compute`                        | `<unknown>` |
| <0.1% |       1 | `AddPNode::bottom_type`                     | `<unknown>` |
| <0.1% |       1 | `CallNode::bottom_type`                     | `<unknown>` |
| <0.1% |       1 | `Compile::Init`                             | `<unknown>` |
| <0.1% |       1 | `Compile::disconnect_useless_nodes`         | `<unknown>` |
| <0.1% |       1 | `Compile::final_graph_reshaping_walk`       | `<unknown>` |
| <0.1% |       1 | `Compile::identify_useful_nodes`            | `<unknown>` |
| <0.1% |       1 | `Conv2BNode::Ideal`                         | `<unknown>` |
| <0.1% |       1 | `DebugInformationRecorder::describe_scope`  | `<unknown>` |
| <0.1% |       1 | `GraphBuilder::access_field`                | `<unknown>` |
| <0.1% |       1 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |
| <0.1% |       1 | `GraphKit::GraphKit`                        | `<unknown>` |

##### JIT

|     % | Samples | Function                 | Location    |
| ----: | ------: | ------------------------ | ----------- |
|  1.4% |      39 | `zero_blocks`            | `<unknown>` |
| <0.1% |       1 | `I2C/C2I adapters(0xaa)` | `<unknown>` |
| <0.1% |       1 | `I2C/C2I adapters(0xb)`  | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `__psynch_cvwait` (`<unknown>`)

|     % | Samples | Caller                  | Location    |
| ----: | ------: | ----------------------- | ----------- |
| 94.0% |     817 | `Parker::park`          | `<unknown>` |
|  5.8% |      50 | `PlatformMonitor::wait` | `<unknown>` |
|  0.2% |       2 | `PlatformEvent::park`   | `<unknown>` |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller      | Location                                                  |
| -----: | ------: | ----------- | --------------------------------------------------------- |
| 100.0% |     328 | `vectorSum` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |     235 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller            | Location                                                  |
| -----: | ------: | ----------------- | --------------------------------------------------------- |
| 100.0% |     226 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller                | Location                                                   |
| -----: | ------: | --------------------- | ---------------------------------------------------------- |
| 100.0% |     217 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `elementData` (`java.util.ArrayList`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |      93 | `get`  | `java.util.ArrayList` |

##### `forward_copy_longs` (`<unknown>`)

|     % | Samples | Caller                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 83.3% |      60 | `arrayof_jint_disjoint_arraycopy` | `<unknown>` |
| 16.7% |      12 | `arrayof_oop_disjoint_arraycopy`  | `<unknown>` |

##### `doubleValue` (`java.lang.Double`)

|     % | Samples | Caller       | Location                                                   |
| ----: | ------: | ------------ | ---------------------------------------------------------- |
| 88.5% |      54 | `accumulate` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| 11.5% |       7 | `distance`   | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |      51 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `computeIfAbsent` (`java.util.HashMap`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |      48 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `swtch_pri` (`<unknown>`)

|     % | Samples | Caller                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 80.0% |      32 | `PSCardTable::scavenge_contents_parallel` | `<unknown>` |
| 12.5% |       5 | `TaskTerminator::offer_termination`       | `<unknown>` |
|  7.5% |       3 | `CompileBroker::make_thread`              | `<unknown>` |

##### `zero_blocks` (`<unknown>`)

|     % | Samples | Caller                | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 61.5% |      24 | `merge`               | `java.util.HashMap`                                        |
| 23.1% |       9 | `copyOf`              | `java.util.Arrays`                                         |
| 12.8% |       5 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  2.6% |       1 | `resize`              | `java.util.HashMap`                                        |

##### `ParallelCompactData::add_obj` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |      38 | `PSParallelCompact::mark_obj` | `<unknown>` |

##### `add` (`java.util.ArrayList`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |      33 | `add`  | `java.util.ArrayList` |

##### `__psynch_cvsignal` (`<unknown>`)

|      % | Samples | Caller          | Location    |
| -----: | ------: | --------------- | ----------- |
| 100.0% |      22 | `Unsafe_Unpark` | `<unknown>` |

##### `__psynch_mutexwait` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |      19 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>` (`<unknown>`)

|     % | Samples | Caller                                              | Location    |
| ----: | ------: | --------------------------------------------------- | ----------- |
| 94.1% |      16 | `PSPromotionManager::drain_stacks_depth`            | `<unknown>` |
|  5.9% |       1 | `PSPromotionManager::process_popped_location_depth` | `<unknown>` |

##### `PSPromotionManager::drain_stacks_depth` (`<unknown>`)

|      % | Samples | Caller       | Location    |
| -----: | ------: | ------------ | ----------- |
| 100.0% |      16 | `steal_work` | `<unknown>` |

##### `checkIndex` (`java.util.Objects`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |      13 | `get`  | `java.util.ArrayList` |

##### `inflate_fast` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |      11 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `ParMarkBitMap::live_words_in_range_helper` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |      10 | `ParMarkBitMap::live_words_in_range` | `<unknown>` |

##### `pthread_jit_write_protect_np` (`<unknown>`)

|     % | Samples | Caller                                 | Location    |
| ----: | ------: | -------------------------------------- | ----------- |
| 33.3% |       3 | `Unsafe_Park`                          | `<unknown>` |
| 22.2% |       2 | `Unsafe_Unpark`                        | `<unknown>` |
| 11.1% |       1 | `SharedRuntime::resolve_static_call_C` | `<unknown>` |
| 11.1% |       1 | `Unsafe_CompareAndSetReference`        | `<unknown>` |
| 11.1% |       1 | `_new_array_Java`                      | `<unknown>` |

##### `hash` (`java.util.HashMap`)

|     % | Samples | Caller            | Location            |
| ----: | ------: | ----------------- | ------------------- |
| 87.5% |       7 | `computeIfAbsent` | `java.util.HashMap` |
| 12.5% |       1 | `merge`           | `java.util.HashMap` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |       8 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `lambda$generateData$3` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller  | Location                                                               |
| -----: | ------: | ------- | ---------------------------------------------------------------------- |
| 100.0% |       7 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d0011a1980` |

##### `copyOf` (`java.util.Arrays`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |       7 | `grow` | `java.util.ArrayList` |

##### `MoveAndUpdateClosure::do_addr` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |       5 | `ParMarkBitMap::iterate` | `<unknown>` |

##### `klassVtable::get_mirandas` (`<unknown>`)

|     % | Samples | Caller                                              | Location    |
| ----: | ------: | --------------------------------------------------- | ----------- |
| 80.0% |       4 | `klassVtable::compute_vtable_size_and_num_mirandas` | `<unknown>` |
| 20.0% |       1 | `klassVtable::fill_in_mirandas`                     | `<unknown>` |

##### `semaphore_wait_trap` (`<unknown>`)

|     % | Samples | Caller                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 75.0% |       3 | `GenericWaitBarrier::Cell::wait` | `<unknown>` |
| 25.0% |       1 | `WorkerThread::run`              | `<unknown>` |

##### `merge` (`java.util.HashMap`)

|      % | Samples | Caller           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |       4 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `newLength` (`jdk.internal.util.ArraysSupport`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |       4 | `grow` | `java.util.ArrayList` |

##### `PSParallelCompact::mark_obj` (`<unknown>`)

|      % | Samples | Caller                                                | Location    |
| -----: | ------: | ----------------------------------------------------- | ----------- |
| 100.0% |       4 | `void ParCompactionManager::mark_and_push<narrowOop>` | `<unknown>` |

##### `InstanceKlass::find_method_index` (`<unknown>`)

|     % | Samples | Caller                       | Location    |
| ----: | ------: | ---------------------------- | ----------- |
| 66.7% |       2 | `InstanceKlass::find_method` | `<unknown>` |
| 33.3% |       1 | `klassVtable::is_miranda`    | `<unknown>` |

##### `ObjArrayAllocator::initialize` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |       3 | `MemAllocator::allocate` | `<unknown>` |

##### `SymbolTable::do_lookup` (`<unknown>`)

|     % | Samples | Caller                     | Location    |
| ----: | ------: | -------------------------- | ----------- |
| 66.7% |       2 | `SymbolTable::lookup_only` | `<unknown>` |
| 33.3% |       1 | `SymbolTable::new_symbol`  | `<unknown>` |

##### `__psynch_mutexdrop` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |       3 | `_pthread_mutex_firstfit_unlock_slow` | `<unknown>` |

##### `_platform_memset` (`<unknown>`)

|     % | Samples | Caller                         | Location    |
| ----: | ------: | ------------------------------ | ----------- |
| 33.3% |       1 | `ClassVerifier::verify_method` | `<unknown>` |
| 33.3% |       1 | `CodeBuffer::copy_code_to`     | `<unknown>` |
| 33.3% |       1 | `Compilation::compile_method`  | `<unknown>` |

##### `arrayof_jint_disjoint_arraycopy` (`<unknown>`)

|      % | Samples | Caller   | Location           |
| -----: | ------: | -------- | ------------------ |
| 100.0% |       3 | `copyOf` | `java.util.Arrays` |

##### `arrayof_oop_disjoint_arraycopy` (`<unknown>`)

|      % | Samples | Caller   | Location              |
| -----: | ------: | -------- | --------------------- |
| 100.0% |       3 | `addAll` | `java.util.ArrayList` |

##### `write` (`<unknown>`)

|      % | Samples | Caller   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |       3 | `write0` | `sun.nio.ch.UnixFileDispatcherImpl` |

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |       3 | `run`  | `java.util.concurrent.ForkJoinWorkerThread` |

##### `wrapSink` (`java.util.stream.AbstractPipeline`)

|      % | Samples | Caller            | Location                            |
| -----: | ------: | ----------------- | ----------------------------------- |
| 100.0% |       3 | `wrapAndCopyInto` | `java.util.stream.AbstractPipeline` |

##### `PhaseChaitin::elide_copy` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |       3 | `PhaseChaitin::post_allocate_copy_removal` | `<unknown>` |

##### `PhaseOutput::BuildOopMaps` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |       3 | `PhaseOutput::Output` | `<unknown>` |

##### `ClassFileParser::parse_method` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |       2 | `ClassFileParser::parse_methods` | `<unknown>` |

##### `ClassLoaderData::oops_do` (`<unknown>`)

|     % | Samples | Caller                                                                                                      | Location    |
| ----: | ------: | ----------------------------------------------------------------------------------------------------------- | ----------- |
| 50.0% |       1 | `ParCompactionManager::publish_and_drain_oop_tasks`                                                         | `<unknown>` |
| 50.0% |       1 | `void OopOopIterateDispatch<PCIterateMarkAndPushClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       2 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `forkThreshold` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       2 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller | Location                            |
| -----: | ------: | ------ | ----------------------------------- |
| 100.0% |       2 | `join` | `java.util.concurrent.ForkJoinTask` |

##### `compareAndSet` (`java.util.concurrent.atomic.AtomicLong`)

|      % | Samples | Caller | Location           |
| -----: | ------: | ------ | ------------------ |
| 100.0% |       2 | `next` | `java.util.Random` |

##### `grow` (`java.util.ArrayList`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |       2 | `grow` | `java.util.ArrayList` |

##### `join` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       2 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `nextNode` (`java.util.HashMap$HashIterator`)

|      % | Samples | Caller | Location                          |
| -----: | ------: | ------ | --------------------------------- |
| 100.0% |       2 | `next` | `java.util.HashMap$EntryIterator` |

##### `putVal` (`java.util.HashMap`)

|      % | Samples | Caller          | Location            |
| -----: | ------: | --------------- | ------------------- |
| 100.0% |       2 | `putMapEntries` | `java.util.HashMap` |

##### `signalWaiters` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Caller      | Location                            |
| ----: | ------: | ----------- | ----------------------------------- |
| 50.0% |       1 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |
| 50.0% |       1 | `setDone`   | `java.util.concurrent.ForkJoinTask` |

##### `transfer` (`java.util.concurrent.ConcurrentHashMap`)

|      % | Samples | Caller     | Location                                 |
| -----: | ------: | ---------- | ---------------------------------------- |
| 100.0% |       2 | `addCount` | `java.util.concurrent.ConcurrentHashMap` |

##### `ParCompactionManager::publish_and_drain_oop_tasks` (`<unknown>`)

|      % | Samples | Caller                                        | Location    |
| -----: | ------: | --------------------------------------------- | ----------- |
| 100.0% |       2 | `ParCompactionManager::follow_marking_stacks` | `<unknown>` |

##### `void OopOopIterateBackwardsDispatch<PSPushContentsClosure>::Table::oop_oop_iterate_backwards<ObjArrayKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                                                | Location    |
| -----: | ------: | --------------------------------------------------------------------- | ----------- |
| 100.0% |       2 | `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>` | `<unknown>` |

##### `CastPPNode::Opcode` (`<unknown>`)

|     % | Samples | Caller                     | Location    |
| ----: | ------: | -------------------------- | ----------- |
| 50.0% |       1 | `ConstraintCastNode::hash` | `<unknown>` |
| 50.0% |       1 | `PhaseCCP::push_more_uses` | `<unknown>` |

##### `LinearScanWalker::split_before_usage` (`<unknown>`)

|      % | Samples | Caller                                       | Location    |
| -----: | ------: | -------------------------------------------- | ----------- |
| 100.0% |       2 | `LinearScanWalker::split_and_spill_interval` | `<unknown>` |

##### `Node_Backward_Iterator::next` (`<unknown>`)

|      % | Samples | Caller                         | Location    |
| -----: | ------: | ------------------------------ | ----------- |
| 100.0% |       2 | `PhaseCFG::global_code_motion` | `<unknown>` |

##### `PhaseCCP::transform` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |       2 | `PhaseCCP::do_transform` | `<unknown>` |

##### `PhaseCFG::schedule_local` (`<unknown>`)

|      % | Samples | Caller                         | Location    |
| -----: | ------: | ------------------------------ | ----------- |
| 100.0% |       2 | `PhaseCFG::global_code_motion` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_early` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       2 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseLive::compute` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       2 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller          | Location                                                   |
| -----: | ------: | --------------- | ---------------------------------------------------------- |
| 100.0% |       1 | `createSubtask` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

|      % | Samples | Caller   | Location                                                  |
| -----: | ------: | -------- | --------------------------------------------------------- |
| 100.0% |       1 | `<init>` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller          | Location                                               |
| -----: | ------: | --------------- | ------------------------------------------------------ |
| 100.0% |       1 | `createSubtask` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       1 | `average` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `add` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller           | Location                                                  |
| -----: | ------: | ---------------- | --------------------------------------------------------- |
| 100.0% |       1 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller                   | Location                                               |
| -----: | ------: | ------------------------ | ------------------------------------------------------ |
| 100.0% |       1 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `createSubtask` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `createSubtask` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `div` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       1 | `average` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `lambda$generateData$5` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller  | Location                                                               |
| -----: | ------: | ------- | ---------------------------------------------------------------------- |
| 100.0% |       1 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d0011a1748` |

##### `ParCompactionManager::follow_array` (`<unknown>`)

|      % | Samples | Caller                                              | Location    |
| -----: | ------: | --------------------------------------------------- | ----------- |
| 100.0% |       1 | `ParCompactionManager::publish_and_drain_oop_tasks` | `<unknown>` |

##### `ParMarkBitMap::iterate` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |       1 | `PSParallelCompact::fill_region` | `<unknown>` |

##### `ParallelCompactData::calc_new_pointer` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |       1 | `MoveAndUpdateClosure::do_addr` | `<unknown>` |

##### `void PSPromotionManager::process_array_chunk_work<narrowOop>` (`<unknown>`)

|      % | Samples | Caller       | Location    |
| -----: | ------: | ------------ | ----------- |
| 100.0% |       1 | `steal_work` | `<unknown>` |

##### `AddPNode::bottom_type` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |       1 | `PhaseCCP::analyze` | `<unknown>` |

##### `CallNode::bottom_type` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |       1 | `Matcher::Label_Root` | `<unknown>` |

##### `Compile::Init` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |       1 | `Compile::Compile` | `<unknown>` |

##### `Compile::disconnect_useless_nodes` (`<unknown>`)

|      % | Samples | Caller                                   | Location    |
| -----: | ------: | ---------------------------------------- | ----------- |
| 100.0% |       1 | `PhaseRemoveUseless::PhaseRemoveUseless` | `<unknown>` |

##### `Compile::final_graph_reshaping_walk` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |       1 | `Compile::final_graph_reshaping` | `<unknown>` |

##### `Compile::identify_useful_nodes` (`<unknown>`)

|      % | Samples | Caller                                   | Location    |
| -----: | ------: | ---------------------------------------- | ----------- |
| 100.0% |       1 | `PhaseRemoveUseless::PhaseRemoveUseless` | `<unknown>` |

##### `Conv2BNode::Ideal` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |       1 | `PhaseIterGVN::optimize` | `<unknown>` |

##### `DebugInformationRecorder::describe_scope` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |       1 | `IRScopeDebugInfo::record_debug_info` | `<unknown>` |

##### `GraphBuilder::access_field` (`<unknown>`)

|      % | Samples | Caller                                      | Location    |
| -----: | ------: | ------------------------------------------- | ----------- |
| 100.0% |       1 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |       1 | `GraphBuilder::iterate_all_blocks` | `<unknown>` |

##### `GraphKit::GraphKit` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |       1 | `ParseGenerator::generate` | `<unknown>` |

##### `I2C/C2I adapters(0xaa)` (`<unknown>`)

|      % | Samples | Caller   | Location                 |
| -----: | ------: | -------- | ------------------------ |
| 100.0% |       1 | `<init>` | `java.util.jar.Manifest` |

##### `I2C/C2I adapters(0xb)` (`<unknown>`)

|      % | Samples | Caller                | Location                            |
| -----: | ------: | --------------------- | ----------------------------------- |
| 100.0% |       1 | `evaluateToArrayNode` | `java.util.stream.AbstractPipeline` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function           | Location                                                   |
| ----: | ------: | ------------------ | ---------------------------------------------------------- |
| 85.0% |   2,363 | `run`              | `java.util.concurrent.ForkJoinWorkerThread`                |
| 85.0% |   2,363 | `runWorker`        | `java.util.concurrent.ForkJoinPool`                        |
| 64.1% |   1,781 | `scan`             | `java.util.concurrent.ForkJoinPool`                        |
| 63.9% |   1,776 | `doExec`           | `java.util.concurrent.ForkJoinTask`                        |
| 63.9% |   1,776 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue`              |
| 63.6% |   1,767 | `compute`          | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |
| 63.6% |   1,767 | `exec`             | `java.util.concurrent.RecursiveTask`                       |
| 61.7% |   1,716 | `awaitDone`        | `java.util.concurrent.ForkJoinTask`                        |
| 61.7% |   1,716 | `join`             | `java.util.concurrent.ForkJoinTask`                        |
| 57.8% |   1,607 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue`              |
| 31.3% |     869 | `__psynch_cvwait`  | `<unknown>`                                                |
| 29.7% |     825 | `park`             | `jdk.internal.misc.Unsafe`                                 |
| 29.6% |     823 | `Unsafe_Park`      | `<unknown>`                                                |
| 29.5% |     819 | `Parker::park`     | `<unknown>`                                                |
| 27.2% |     755 | `park`             | `java.util.concurrent.locks.LockSupport`                   |
| 24.4% |     679 | `computeDirectly`  | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| 24.4% |     679 | `vectorSum`        | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| 24.1% |     670 | `computeDirectly`  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 21.1% |     587 | `invoke`           | `java.util.concurrent.ForkJoinTask`                        |
| 20.8% |     579 | `awaitWork`        | `java.util.concurrent.ForkJoinPool`                        |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|     % | Samples | Function                          | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 31.3% |     869 | `__psynch_cvwait`                 | `<unknown>` |
| 29.6% |     823 | `Unsafe_Park`                     | `<unknown>` |
| 29.5% |     819 | `Parker::park`                    | `<unknown>` |
| 10.9% |     304 | `_pthread_start`                  | `<unknown>` |
| 10.9% |     304 | `thread_native_entry`             | `<unknown>` |
| 10.9% |     304 | `thread_start`                    | `<unknown>` |
| 10.9% |     303 | `Thread::call_run`                | `<unknown>` |
|  5.4% |     150 | `WorkerThread::run`               | `<unknown>` |
|  5.3% |     146 | `JavaThread::thread_main_inner`   | `<unknown>` |
|  2.7% |      75 | `ScavengeRootsTask::work`         | `<unknown>` |
|  2.6% |      72 | `forward_copy_longs`              | `<unknown>` |
|  2.3% |      63 | `arrayof_jint_disjoint_arraycopy` | `<unknown>` |
|  1.9% |      53 | `MarkFromRootsTask::work`         | `<unknown>` |
|  1.9% |      53 | `steal_marking_work`              | `<unknown>` |
|  1.9% |      52 | `PlatformMonitor::wait`           | `<unknown>` |
|  1.5% |      43 | `steal_work`                      | `<unknown>` |
|  1.4% |      40 | `swtch_pri`                       | `<unknown>` |
|  1.3% |      37 | `Monitor::wait`                   | `<unknown>` |
|  1.2% |      33 | `Compiler::compile_method`        | `<unknown>` |
|  0.9% |      25 | `Unsafe_Unpark`                   | `<unknown>` |

##### Ours

|     % | Samples | Function                    | Location                                                               |
| ----: | ------: | --------------------------- | ---------------------------------------------------------------------- |
| 63.6% |   1,767 | `compute`                   | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`                 |
| 24.4% |     679 | `computeDirectly`           | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| 24.4% |     679 | `vectorSum`                 | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| 24.1% |     670 | `computeDirectly`           | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 17.4% |     484 | `findNearestCentroid`       | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 15.0% |     418 | `computeDirectly`           | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
| 15.0% |     416 | `computeClusterAverages`    | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
| 14.8% |     412 | `average`                   | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
| 13.7% |     382 | `accumulate`                | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| 10.8% |     300 | `call`                      | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d0011a21c8` |
| 10.8% |     300 | `lambda$run$0`              | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
|  8.1% |     224 | `distance`                  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  6.7% |     186 | `collectClusters`           | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  4.4% |     121 | `combineResults`            | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  4.3% |     120 | `merge`                     | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
|  4.1% |     114 | `accept`                    | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d0011a3188` |
|  4.1% |     114 | `lambda$merge$7`            | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
|  3.7% |     104 | `launchHarnessClass`        | `org.renaissance.core.Launcher`                                        |
|  3.7% |     104 | `main`                      | `org.renaissance.core.Launcher`                                        |
|  3.6% |     101 | `loadAndInvokeHarnessClass` | `org.renaissance.core.Launcher`                                        |

##### Standard library

|     % | Samples | Function           | Location                                            |
| ----: | ------: | ------------------ | --------------------------------------------------- |
| 85.0% |   2,363 | `run`              | `java.util.concurrent.ForkJoinWorkerThread`         |
| 85.0% |   2,363 | `runWorker`        | `java.util.concurrent.ForkJoinPool`                 |
| 64.1% |   1,781 | `scan`             | `java.util.concurrent.ForkJoinPool`                 |
| 63.9% |   1,776 | `doExec`           | `java.util.concurrent.ForkJoinTask`                 |
| 63.9% |   1,776 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue`       |
| 63.6% |   1,767 | `exec`             | `java.util.concurrent.RecursiveTask`                |
| 61.7% |   1,716 | `awaitDone`        | `java.util.concurrent.ForkJoinTask`                 |
| 61.7% |   1,716 | `join`             | `java.util.concurrent.ForkJoinTask`                 |
| 57.8% |   1,607 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue`       |
| 29.7% |     825 | `park`             | `jdk.internal.misc.Unsafe`                          |
| 27.2% |     755 | `park`             | `java.util.concurrent.locks.LockSupport`            |
| 21.1% |     587 | `invoke`           | `java.util.concurrent.ForkJoinTask`                 |
| 20.8% |     579 | `awaitWork`        | `java.util.concurrent.ForkJoinPool`                 |
| 13.4% |     372 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`                 |
| 10.8% |     300 | `exec`             | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |
|  4.1% |     115 | `forEach`          | `java.util.HashMap`                                 |
|  4.1% |     114 | `merge`            | `java.util.HashMap`                                 |
|  3.9% |     107 | `get`              | `java.util.ArrayList`                               |
|  3.3% |      93 | `elementData`      | `java.util.ArrayList`                               |
|  3.3% |      92 | `invokeExact_MT`   | `java.lang.invoke.Invokers$Holder`                  |

##### Garbage collector

|    % | Samples | Function                                                              | Location    |
| ---: | ------: | --------------------------------------------------------------------- | ----------- |
| 1.5% |      43 | `ParCompactionManager::follow_array`                                  | `<unknown>` |
| 1.5% |      42 | `PSParallelCompact::mark_obj`                                         | `<unknown>` |
| 1.5% |      42 | `void ParCompactionManager::mark_and_push<narrowOop>`                 | `<unknown>` |
| 1.4% |      38 | `ParallelCompactData::add_obj`                                        | `<unknown>` |
| 1.3% |      36 | `ParCompactionManager::follow_marking_stacks`                         | `<unknown>` |
| 1.3% |      36 | `ParCompactionManager::publish_and_drain_oop_tasks`                   | `<unknown>` |
| 1.2% |      33 | `PSPromotionManager::drain_stacks_depth`                              | `<unknown>` |
| 1.2% |      32 | `PSCardTable::scavenge_contents_parallel`                             | `<unknown>` |
| 0.7% |      19 | `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>` | `<unknown>` |
| 0.6% |      18 | `PSParallelCompact::fill_region`                                      | `<unknown>` |
| 0.5% |      15 | `ParMarkBitMap::iterate`                                              | `<unknown>` |
| 0.4% |      10 | `ParMarkBitMap::live_words_in_range`                                  | `<unknown>` |
| 0.4% |      10 | `ParMarkBitMap::live_words_in_range_helper`                           | `<unknown>` |
| 0.4% |      10 | `ParallelCompactData::calc_new_pointer`                               | `<unknown>` |
| 0.3% |       8 | `PSParallelCompact::fill_and_update_region`                           | `<unknown>` |
| 0.3% |       8 | `ParCompactionManager::drain_region_stacks`                           | `<unknown>` |
| 0.2% |       6 | `PSParallelCompact::fill_and_update_shadow_region`                    | `<unknown>` |
| 0.1% |       3 | `PSParallelCompact::update_deferred_object`                           | `<unknown>` |
| 0.1% |       3 | `ParCompactionManager::drain_deferred_objects`                        | `<unknown>` |
| 0.1% |       2 | `PSPromotionManager::process_popped_location_depth`                   | `<unknown>` |

##### Compiler

|    % | Samples | Function                                    | Location    |
| ---: | ------: | ------------------------------------------- | ----------- |
| 5.1% |     143 | `CompileBroker::compiler_thread_loop`       | `<unknown>` |
| 3.7% |     103 | `CompileBroker::invoke_compiler_on_method`  | `<unknown>` |
| 2.4% |      68 | `C2Compiler::compile_method`                | `<unknown>` |
| 2.4% |      68 | `Compile::Compile`                          | `<unknown>` |
| 1.3% |      36 | `CompileQueue::get`                         | `<unknown>` |
| 1.2% |      33 | `Compilation::Compilation`                  | `<unknown>` |
| 1.2% |      33 | `Compilation::compile_method`               | `<unknown>` |
| 1.1% |      31 | `Compilation::compile_java_method`          | `<unknown>` |
| 1.0% |      28 | `Compile::Optimize`                         | `<unknown>` |
| 1.0% |      27 | `Compile::Code_Gen`                         | `<unknown>` |
| 0.6% |      16 | `Compilation::build_hir`                    | `<unknown>` |
| 0.5% |      14 | `PhaseIdealLoop::optimize`                  | `<unknown>` |
| 0.5% |      13 | `GraphBuilder::GraphBuilder`                | `<unknown>` |
| 0.4% |      12 | `GraphBuilder::iterate_all_blocks`          | `<unknown>` |
| 0.4% |      11 | `Compilation::emit_lir`                     | `<unknown>` |
| 0.4% |      11 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |
| 0.4% |      11 | `PhaseChaitin::Register_Allocate`           | `<unknown>` |
| 0.4% |      11 | `PhaseIdealLoop::PhaseIdealLoop`            | `<unknown>` |
| 0.4% |      11 | `PhaseIdealLoop::build_and_optimize`        | `<unknown>` |
| 0.4% |      10 | `PhaseIterGVN::optimize`                    | `<unknown>` |

##### JIT

|     % | Samples | Function                 | Location    |
| ----: | ------: | ------------------------ | ----------- |
|  1.4% |      39 | `zero_blocks`            | `<unknown>` |
| <0.1% |       1 | `I2C/C2I adapters(0xaa)` | `<unknown>` |
| <0.1% |       1 | `I2C/C2I adapters(0xb)`  | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |   2,363 | `run`  | `java.util.concurrent.ForkJoinWorkerThread` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |   1,781 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller             | Location                                      |
| -----: | ------: | ------------------ | --------------------------------------------- |
| 100.0% |   1,776 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  90.5% |   1,607 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  33.0% |     586 | `invoke`           | `java.util.concurrent.ForkJoinTask`           |
|  20.6% |     365 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Caller | Location                            |
| -----: | ------: | ------ | ----------------------------------- |
| 100.0% |   1,776 | `scan` | `java.util.concurrent.ForkJoinPool` |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

|      % | Samples | Caller | Location                             |
| -----: | ------: | ------ | ------------------------------------ |
| 100.0% |   1,767 | `exec` | `java.util.concurrent.RecursiveTask` |

##### `exec` (`java.util.concurrent.RecursiveTask`)

|      % | Samples | Caller   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |   1,767 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller | Location                            |
| -----: | ------: | ------ | ----------------------------------- |
| 100.0% |   1,716 | `join` | `java.util.concurrent.ForkJoinTask` |

##### `join` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |   1,716 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |   1,607 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `__psynch_cvwait` (`<unknown>`)

|     % | Samples | Caller                  | Location    |
| ----: | ------: | ----------------------- | ----------- |
| 94.0% |     817 | `Parker::park`          | `<unknown>` |
|  5.8% |      50 | `PlatformMonitor::wait` | `<unknown>` |
|  0.2% |       2 | `PlatformEvent::park`   | `<unknown>` |

##### `park` (`jdk.internal.misc.Unsafe`)

|     % | Samples | Caller      | Location                                 |
| ----: | ------: | ----------- | ---------------------------------------- |
| 91.5% |     755 | `park`      | `java.util.concurrent.locks.LockSupport` |
|  8.5% |      70 | `parkUntil` | `java.util.concurrent.locks.LockSupport` |

##### `Unsafe_Park` (`<unknown>`)

|      % | Samples | Caller | Location                   |
| -----: | ------: | ------ | -------------------------- |
| 100.0% |     823 | `park` | `jdk.internal.misc.Unsafe` |

##### `Parker::park` (`<unknown>`)

|      % | Samples | Caller        | Location    |
| -----: | ------: | ------------- | ----------- |
| 100.0% |     819 | `Unsafe_Park` | `<unknown>` |

##### `park` (`java.util.concurrent.locks.LockSupport`)

|     % | Samples | Caller      | Location                            |
| ----: | ------: | ----------- | ----------------------------------- |
| 67.4% |     509 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |
| 32.6% |     246 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller            | Location                                                  |
| -----: | ------: | ----------------- | --------------------------------------------------------- |
| 100.0% |     679 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`    |
| 100.0% |     679 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller            | Location                                                  |
| -----: | ------: | ----------------- | --------------------------------------------------------- |
| 100.0% |     679 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |     670 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |
| 100.0% |     670 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `invoke` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Caller         | Location                                               |
| ----: | ------: | -------------- | ------------------------------------------------------ |
| 69.5% |     408 | `average`      | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| 50.9% |     299 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans`            |

##### `awaitWork` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |     579 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |     484 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller            | Location                                               |
| -----: | ------: | ----------------- | ------------------------------------------------------ |
| 100.0% |     418 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |
|  99.5% |     416 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller            | Location                                               |
| -----: | ------: | ----------------- | ------------------------------------------------------ |
| 100.0% |     416 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller                   | Location                                               |
| -----: | ------: | ------------------------ | ------------------------------------------------------ |
| 100.0% |     412 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller      | Location                                                  |
| -----: | ------: | ----------- | --------------------------------------------------------- |
| 100.0% |     382 | `vectorSum` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |     372 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `_pthread_start` (`<unknown>`)

|      % | Samples | Caller         | Location    |
| -----: | ------: | -------------- | ----------- |
| 100.0% |     304 | `thread_start` | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

|      % | Samples | Caller           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |     304 | `_pthread_start` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |     303 | `thread_native_entry` | `<unknown>` |

##### `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d0011a21c8`)

|      % | Samples | Caller | Location                                            |
| -----: | ------: | ------ | --------------------------------------------------- |
| 100.0% |     300 | `exec` | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller | Location                                                               |
| -----: | ------: | ------ | ---------------------------------------------------------------------- |
| 100.0% |     300 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d0011a21c8` |

##### `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`)

|      % | Samples | Caller   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |     300 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller                | Location                                                   |
| -----: | ------: | --------------------- | ---------------------------------------------------------- |
| 100.0% |     224 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |     186 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `WorkerThread::run` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |     150 | `Thread::call_run` | `<unknown>` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |     146 | `Thread::call_run` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |     143 | `JavaThread::thread_main_inner` | `<unknown>` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller           | Location                                                   |
| -----: | ------: | ---------------- | ---------------------------------------------------------- |
| 100.0% |     121 | `compute`        | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |
|  99.2% |     120 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller           | Location                                                   |
| -----: | ------: | ---------------- | ---------------------------------------------------------- |
| 100.0% |     120 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `forEach` (`java.util.HashMap`)

|      % | Samples | Caller  | Location                                    |
| -----: | ------: | ------- | ------------------------------------------- |
| 100.0% |     115 | `merge` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d0011a3188`)

|      % | Samples | Caller    | Location            |
| -----: | ------: | --------- | ------------------- |
| 100.0% |     114 | `forEach` | `java.util.HashMap` |

##### `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller   | Location                                                               |
| -----: | ------: | -------- | ---------------------------------------------------------------------- |
| 100.0% |     114 | `accept` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d0011a3188` |

##### `merge` (`java.util.HashMap`)

|      % | Samples | Caller           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |     114 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `get` (`java.util.ArrayList`)

|     % | Samples | Caller                | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 64.5% |      69 | `vectorSum`           | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| 18.7% |      20 | `collectClusters`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 16.8% |      18 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `launchHarnessClass` (`org.renaissance.core.Launcher`)

|      % | Samples | Caller | Location                        |
| -----: | ------: | ------ | ------------------------------- |
| 100.0% |     104 | `main` | `org.renaissance.core.Launcher` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |     103 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `loadAndInvokeHarnessClass` (`org.renaissance.core.Launcher`)

|      % | Samples | Caller               | Location                        |
| -----: | ------: | -------------------- | ------------------------------- |
| 100.0% |     101 | `launchHarnessClass` | `org.renaissance.core.Launcher` |

##### `elementData` (`java.util.ArrayList`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |      93 | `get`  | `java.util.ArrayList` |

##### `invokeExact_MT` (`java.lang.invoke.Invokers$Holder`)

|     % | Samples | Caller       | Location                                               |
| ----: | ------: | ------------ | ------------------------------------------------------ |
| 96.7% |      89 | `invokeImpl` | `jdk.internal.reflect.DirectMethodHandleAccessor`      |
|  4.3% |       4 | `invoke`     | `java.lang.invoke.BootstrapMethodInvoker`              |
|  1.1% |       1 | `invokeImpl` | `jdk.internal.reflect.DirectConstructorHandleAccessor` |

##### `ScavengeRootsTask::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      75 | `WorkerThread::run` | `<unknown>` |

##### `forward_copy_longs` (`<unknown>`)

|     % | Samples | Caller                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 83.3% |      60 | `arrayof_jint_disjoint_arraycopy` | `<unknown>` |
| 16.7% |      12 | `arrayof_oop_disjoint_arraycopy`  | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |      68 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |      68 | `C2Compiler::compile_method` | `<unknown>` |

##### `arrayof_jint_disjoint_arraycopy` (`<unknown>`)

|      % | Samples | Caller   | Location           |
| -----: | ------: | -------- | ------------------ |
| 100.0% |      63 | `copyOf` | `java.util.Arrays` |

##### `MarkFromRootsTask::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      53 | `WorkerThread::run` | `<unknown>` |

##### `steal_marking_work` (`<unknown>`)

|      % | Samples | Caller                    | Location    |
| -----: | ------: | ------------------------- | ----------- |
| 100.0% |      53 | `MarkFromRootsTask::work` | `<unknown>` |

##### `PlatformMonitor::wait` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 67.3% |      35 | `Monitor::wait`                         | `<unknown>` |
| 32.7% |      17 | `Monitor::wait_without_safepoint_check` | `<unknown>` |

##### `steal_work` (`<unknown>`)

|      % | Samples | Caller                    | Location    |
| -----: | ------: | ------------------------- | ----------- |
| 100.0% |      43 | `ScavengeRootsTask::work` | `<unknown>` |

##### `ParCompactionManager::follow_array` (`<unknown>`)

|     % | Samples | Caller                                              | Location    |
| ----: | ------: | --------------------------------------------------- | ----------- |
| 69.8% |      30 | `ParCompactionManager::publish_and_drain_oop_tasks` | `<unknown>` |
| 30.2% |      13 | `steal_marking_work`                                | `<unknown>` |

##### `PSParallelCompact::mark_obj` (`<unknown>`)

|      % | Samples | Caller                                                | Location    |
| -----: | ------: | ----------------------------------------------------- | ----------- |
| 100.0% |      42 | `void ParCompactionManager::mark_and_push<narrowOop>` | `<unknown>` |

##### `void ParCompactionManager::mark_and_push<narrowOop>` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |      42 | `ParCompactionManager::follow_array` | `<unknown>` |

##### `swtch_pri` (`<unknown>`)

|     % | Samples | Caller                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 80.0% |      32 | `PSCardTable::scavenge_contents_parallel` | `<unknown>` |
| 12.5% |       5 | `TaskTerminator::offer_termination`       | `<unknown>` |
|  7.5% |       3 | `CompileBroker::make_thread`              | `<unknown>` |

##### `zero_blocks` (`<unknown>`)

|     % | Samples | Caller                | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 61.5% |      24 | `merge`               | `java.util.HashMap`                                        |
| 23.1% |       9 | `copyOf`              | `java.util.Arrays`                                         |
| 12.8% |       5 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  2.6% |       1 | `resize`              | `java.util.HashMap`                                        |

##### `ParallelCompactData::add_obj` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |      38 | `PSParallelCompact::mark_obj` | `<unknown>` |

##### `Monitor::wait` (`<unknown>`)

|     % | Samples | Caller                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 94.6% |      35 | `CompileQueue::get`             | `<unknown>` |
|  5.4% |       2 | `VMThread::wait_until_executed` | `<unknown>` |

##### `ParCompactionManager::follow_marking_stacks` (`<unknown>`)

|      % | Samples | Caller               | Location    |
| -----: | ------: | -------------------- | ----------- |
| 100.0% |      36 | `steal_marking_work` | `<unknown>` |

##### `ParCompactionManager::publish_and_drain_oop_tasks` (`<unknown>`)

|      % | Samples | Caller                                        | Location    |
| -----: | ------: | --------------------------------------------- | ----------- |
| 100.0% |      36 | `ParCompactionManager::follow_marking_stacks` | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |      36 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `Compiler::compile_method` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |      33 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `PSPromotionManager::drain_stacks_depth` (`<unknown>`)

|      % | Samples | Caller       | Location    |
| -----: | ------: | ------------ | ----------- |
| 100.0% |      33 | `steal_work` | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      33 | `Compiler::compile_method` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      33 | `Compilation::Compilation` | `<unknown>` |

##### `PSCardTable::scavenge_contents_parallel` (`<unknown>`)

|      % | Samples | Caller                    | Location    |
| -----: | ------: | ------------------------- | ----------- |
| 100.0% |      32 | `ScavengeRootsTask::work` | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |      31 | `Compilation::compile_method` | `<unknown>` |

##### `Compile::Optimize` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      28 | `Compile::Compile` | `<unknown>` |

##### `Compile::Code_Gen` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      27 | `Compile::Compile` | `<unknown>` |

##### `Unsafe_Unpark` (`<unknown>`)

|      % | Samples | Caller   | Location                   |
| -----: | ------: | -------- | -------------------------- |
| 100.0% |      25 | `unpark` | `jdk.internal.misc.Unsafe` |

##### `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>` (`<unknown>`)

|     % | Samples | Caller                                              | Location    |
| ----: | ------: | --------------------------------------------------- | ----------- |
| 89.5% |      17 | `PSPromotionManager::drain_stacks_depth`            | `<unknown>` |
| 10.5% |       2 | `PSPromotionManager::process_popped_location_depth` | `<unknown>` |

##### `PSParallelCompact::fill_region` (`<unknown>`)

|     % | Samples | Caller                                             | Location    |
| ----: | ------: | -------------------------------------------------- | ----------- |
| 44.4% |       8 | `PSParallelCompact::fill_and_update_region`        | `<unknown>` |
| 33.3% |       6 | `PSParallelCompact::fill_and_update_shadow_region` | `<unknown>` |
| 22.2% |       4 | `UpdateDensePrefixAndCompactionTask::work`         | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |      16 | `Compilation::compile_java_method` | `<unknown>` |

##### `ParMarkBitMap::iterate` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |      15 | `PSParallelCompact::fill_region` | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

|     % | Samples | Caller                    | Location    |
| ----: | ------: | ------------------------- | ----------- |
| 78.6% |      11 | `Compile::Optimize`       | `<unknown>` |
| 21.4% |       3 | `Compile::optimize_loops` | `<unknown>` |

##### `GraphBuilder::GraphBuilder` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      13 | `IRScope::IRScope` | `<unknown>` |

##### `GraphBuilder::iterate_all_blocks` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |      12 | `GraphBuilder::GraphBuilder`    | `<unknown>` |
|  50.0% |       6 | `GraphBuilder::try_inline_full` | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |      11 | `Compilation::compile_java_method` | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |      11 | `GraphBuilder::iterate_all_blocks` | `<unknown>` |

##### `PhaseChaitin::Register_Allocate` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      11 | `Compile::Code_Gen` | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      11 | `PhaseIdealLoop::optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |      11 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |

##### `ParMarkBitMap::live_words_in_range` (`<unknown>`)

|     % | Samples | Caller                                                                                                 | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
| 90.0% |       9 | `ParallelCompactData::calc_new_pointer`                                                                | `<unknown>` |
| 10.0% |       1 | `void OopOopIterateDispatch<PCAdjustPointerClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |

##### `ParMarkBitMap::live_words_in_range_helper` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |      10 | `ParMarkBitMap::live_words_in_range` | `<unknown>` |

##### `ParallelCompactData::calc_new_pointer` (`<unknown>`)

|     % | Samples | Caller                                                                                                 | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
| 90.0% |       9 | `void OopOopIterateDispatch<PCAdjustPointerClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>` |
| 10.0% |       1 | `MoveAndUpdateClosure::do_addr`                                                                        | `<unknown>` |

##### `PhaseIterGVN::optimize` (`<unknown>`)

|     % | Samples | Caller                                     | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 50.0% |       5 | `Compile::Optimize`                        | `<unknown>` |
| 30.0% |       3 | `PhaseIdealLoop::optimize`                 | `<unknown>` |
| 10.0% |       1 | `Compile::process_for_post_loop_opts_igvn` | `<unknown>` |
| 10.0% |       1 | `PhaseMacroExpand::expand_macro_nodes`     | `<unknown>` |

##### `PSParallelCompact::fill_and_update_region` (`<unknown>`)

|      % | Samples | Caller                                      | Location    |
| -----: | ------: | ------------------------------------------- | ----------- |
| 100.0% |       8 | `ParCompactionManager::drain_region_stacks` | `<unknown>` |

##### `ParCompactionManager::drain_region_stacks` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |       8 | `UpdateDensePrefixAndCompactionTask::work` | `<unknown>` |

##### `PSParallelCompact::fill_and_update_shadow_region` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |       6 | `UpdateDensePrefixAndCompactionTask::work` | `<unknown>` |

##### `PSParallelCompact::update_deferred_object` (`<unknown>`)

|      % | Samples | Caller                                         | Location    |
| -----: | ------: | ---------------------------------------------- | ----------- |
| 100.0% |       3 | `ParCompactionManager::drain_deferred_objects` | `<unknown>` |

##### `ParCompactionManager::drain_deferred_objects` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |       3 | `UpdateDensePrefixAndCompactionTask::work` | `<unknown>` |

##### `PSPromotionManager::process_popped_location_depth` (`<unknown>`)

|      % | Samples | Caller       | Location    |
| -----: | ------: | ------------ | ----------- |
| 100.0% |       2 | `steal_work` | `<unknown>` |

##### `I2C/C2I adapters(0xaa)` (`<unknown>`)

|      % | Samples | Caller   | Location                 |
| -----: | ------: | -------- | ------------------------ |
| 100.0% |       1 | `<init>` | `java.util.jar.Manifest` |

##### `I2C/C2I adapters(0xb)` (`<unknown>`)

|      % | Samples | Caller                | Location                            |
| -----: | ------: | --------------------- | ----------------------------------- |
| 100.0% |       1 | `evaluateToArrayNode` | `java.util.stream.AbstractPipeline` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `run` (`java.util.concurrent.ForkJoinWorkerThread`)

|      % | Samples | Callee      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |   2,363 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee      | Location                            |
| ----: | ------: | ----------- | ----------------------------------- |
| 75.4% |   1,781 | `scan`      | `java.util.concurrent.ForkJoinPool` |
| 24.5% |     579 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee                | Location                                      |
| ----: | ------: | --------------------- | --------------------------------------------- |
| 99.7% |   1,776 | `topLevelExec`        | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  0.2% |       4 | `signalWork`          | `java.util.concurrent.ForkJoinPool`           |
|  0.1% |       1 | `resolve_static_call` | `<unknown>`                                   |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Callee    | Location                                            |
| ----: | ------: | --------- | --------------------------------------------------- |
| 99.5% |   1,767 | `exec`    | `java.util.concurrent.RecursiveTask`                |
| 16.9% |     300 | `exec`    | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |
|  1.0% |      17 | `setDone` | `java.util.concurrent.ForkJoinTask`                 |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Callee   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |   1,776 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

|     % | Samples | Callee            | Location                                                   |
| ----: | ------: | ----------------- | ---------------------------------------------------------- |
| 97.1% |   1,716 | `join`            | `java.util.concurrent.ForkJoinTask`                        |
| 38.4% |     679 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| 37.9% |     670 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 23.7% |     418 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |
|  6.8% |     121 | `combineResults`  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `exec` (`java.util.concurrent.RecursiveTask`)

|      % | Samples | Callee    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |   1,767 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Callee             | Location                                      |
| ----: | ------: | ------------------ | --------------------------------------------- |
| 93.6% |   1,607 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| 21.7% |     372 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |
| 14.3% |     246 | `park`             | `java.util.concurrent.locks.LockSupport`      |
|  0.1% |       1 | `signalWaiters`    | `java.util.concurrent.ForkJoinTask`           |

##### `join` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Callee              | Location                            |
| -----: | ------: | ------------------- | ----------------------------------- |
| 100.0% |   1,716 | `awaitDone`         | `java.util.concurrent.ForkJoinTask` |
|   0.1% |       2 | `wrong_method_stub` | `<unknown>`                         |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Callee            | Location                                      |
| -----: | ------: | ----------------- | --------------------------------------------- |
| 100.0% |   1,607 | `doExec`          | `java.util.concurrent.ForkJoinTask`           |
|   0.1% |       1 | `getAndClearSlot` | `java.util.concurrent.ForkJoinPool$WorkQueue` |

##### `park` (`jdk.internal.misc.Unsafe`)

|     % | Samples | Callee                                | Location    |
| ----: | ------: | ------------------------------------- | ----------- |
| 99.8% |     823 | `Unsafe_Park`                         | `<unknown>` |
|  0.1% |       1 | `java_lang_Thread::set_thread_status` | `<unknown>` |
|  0.1% |       1 | `os::current_thread_enable_wx`        | `<unknown>` |

##### `Unsafe_Park` (`<unknown>`)

|     % | Samples | Callee                         | Location    |
| ----: | ------: | ------------------------------ | ----------- |
| 99.5% |     819 | `Parker::park`                 | `<unknown>` |
|  0.4% |       3 | `pthread_jit_write_protect_np` | `<unknown>` |

##### `Parker::park` (`<unknown>`)

|     % | Samples | Callee                  | Location    |
| ----: | ------: | ----------------------- | ----------- |
| 99.8% |     817 | `__psynch_cvwait`       | `<unknown>` |
|  0.1% |       1 | `__psynch_cvclrprepost` | `<unknown>` |

##### `park` (`java.util.concurrent.locks.LockSupport`)

|      % | Samples | Callee | Location                   |
| -----: | ------: | ------ | -------------------------- |
| 100.0% |     755 | `park` | `jdk.internal.misc.Unsafe` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Callee            | Location                                                  |
| -----: | ------: | ----------------- | --------------------------------------------------------- |
| 100.0% |     679 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
| 100.0% |     679 | `vectorSum`       | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|     % | Samples | Callee                           | Location                                                  |
| ----: | ------: | -------------------------------- | --------------------------------------------------------- |
| 56.3% |     382 | `accumulate`                     | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
| 10.2% |      69 | `get`                            | `java.util.ArrayList`                                     |
|  0.3% |       2 | `counter_overflow Runtime1 stub` | `<unknown>`                                               |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Callee                | Location                                                   |
| -----: | ------: | --------------------- | ---------------------------------------------------------- |
| 100.0% |     670 | `computeDirectly`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  72.2% |     484 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  27.8% |     186 | `collectClusters`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `invoke` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Callee   | Location                            |
| ----: | ------: | -------- | ----------------------------------- |
| 99.8% |     586 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `awaitWork` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee      | Location                                 |
| ----: | ------: | ----------- | ---------------------------------------- |
| 87.9% |     509 | `park`      | `java.util.concurrent.locks.LockSupport` |
| 12.1% |      70 | `parkUntil` | `java.util.concurrent.locks.LockSupport` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Callee                           | Location                                                   |
| ----: | ------: | -------------------------------- | ---------------------------------------------------------- |
| 46.3% |     224 | `distance`                       | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  3.7% |      18 | `get`                            | `java.util.ArrayList`                                      |
|  1.0% |       5 | `zero_blocks`                    | `<unknown>`                                                |
|  0.2% |       1 | `counter_overflow Runtime1 stub` | `<unknown>`                                                |
|  0.2% |       1 | `size`                           | `java.util.ArrayList`                                      |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|     % | Samples | Callee                   | Location                                               |
| ----: | ------: | ------------------------ | ------------------------------------------------------ |
| 99.5% |     416 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| 99.5% |     416 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|     % | Samples | Callee    | Location                                               |
| ----: | ------: | --------- | ------------------------------------------------------ |
| 99.0% |     412 | `average` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
|  1.0% |       4 | `boxed`   | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|     % | Samples | Callee      | Location                                                  |
| ----: | ------: | ----------- | --------------------------------------------------------- |
| 99.0% |     408 | `invoke`    | `java.util.concurrent.ForkJoinTask`                       |
|  0.2% |       1 | `<init>`    | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|  0.2% |       1 | `div`       | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`    |
|  0.2% |       1 | `loadClass` | `java.lang.ClassLoader`                                   |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|     % | Samples | Callee        | Location           |
| ----: | ------: | ------------- | ------------------ |
| 14.1% |      54 | `doubleValue` | `java.lang.Double` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee          | Location                            |
| ----: | ------: | --------------- | ----------------------------------- |
| 98.1% |     365 | `doExec`        | `java.util.concurrent.ForkJoinTask` |
|  0.5% |       2 | `tryCompensate` | `java.util.concurrent.ForkJoinPool` |

##### `_pthread_start` (`<unknown>`)

|      % | Samples | Callee                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |     304 | `thread_native_entry` | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

|     % | Samples | Callee                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 99.7% |     303 | `Thread::call_run`                      | `<unknown>` |
|  0.3% |       1 | `Monitor::wait_without_safepoint_check` | `<unknown>` |

##### `thread_start` (`<unknown>`)

|      % | Samples | Callee           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |     304 | `_pthread_start` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

|     % | Samples | Callee                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 49.5% |     150 | `WorkerThread::run`             | `<unknown>` |
| 48.2% |     146 | `JavaThread::thread_main_inner` | `<unknown>` |
|  2.0% |       6 | `WatcherThread::run`            | `<unknown>` |
|  0.3% |       1 | `VMThread::run`                 | `<unknown>` |

##### `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d0011a21c8`)

|      % | Samples | Callee         | Location                                    |
| -----: | ------: | -------------- | ------------------------------------------- |
| 100.0% |     300 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Callee      | Location                            |
| ----: | ------: | ----------- | ----------------------------------- |
| 99.7% |     299 | `invoke`    | `java.util.concurrent.ForkJoinTask` |
|  0.3% |       1 | `loadClass` | `java.lang.ClassLoader`             |

##### `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`)

|      % | Samples | Callee | Location                                                               |
| -----: | ------: | ------ | ---------------------------------------------------------------------- |
| 100.0% |     300 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d0011a21c8` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|    % | Samples | Callee        | Location           |
| ---: | ------: | ------------- | ------------------ |
| 3.1% |       7 | `doubleValue` | `java.lang.Double` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Callee            | Location              |
| ----: | ------: | ----------------- | --------------------- |
| 31.2% |      58 | `add`             | `java.util.ArrayList` |
| 30.6% |      57 | `computeIfAbsent` | `java.util.HashMap`   |
| 10.8% |      20 | `get`             | `java.util.ArrayList` |

##### `WorkerThread::run` (`<unknown>`)

|     % | Samples | Callee                                     | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 50.0% |      75 | `ScavengeRootsTask::work`                  | `<unknown>` |
| 35.3% |      53 | `MarkFromRootsTask::work`                  | `<unknown>` |
| 14.0% |      21 | `UpdateDensePrefixAndCompactionTask::work` | `<unknown>` |
|  0.7% |       1 | `semaphore_wait_trap`                      | `<unknown>` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

|     % | Samples | Callee                                                   | Location    |
| ----: | ------: | -------------------------------------------------------- | ----------- |
| 97.9% |     143 | `CompileBroker::compiler_thread_loop`                    | `<unknown>` |
|  1.4% |       2 | `MonitorDeflationThread::monitor_deflation_thread_entry` | `<unknown>` |
|  0.7% |       1 | `ServiceThread::service_thread_entry`                    | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|     % | Samples | Callee                                         | Location    |
| ----: | ------: | ---------------------------------------------- | ----------- |
| 72.0% |     103 | `CompileBroker::invoke_compiler_on_method`     | `<unknown>` |
| 25.2% |      36 | `CompileQueue::get`                            | `<unknown>` |
|  2.8% |       4 | `CompileBroker::possibly_add_compiler_threads` | `<unknown>` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Callee           | Location                                                   |
| ----: | ------: | ---------------- | ---------------------------------------------------------- |
| 99.2% |     120 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 99.2% |     120 | `merge`          | `org.renaissance.jdk.concurrent.JavaKMeans`                |

##### `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Callee    | Location            |
| ----: | ------: | --------- | ------------------- |
| 95.8% |     115 | `forEach` | `java.util.HashMap` |
|  4.2% |       5 | `<init>`  | `java.util.HashMap` |

##### `forEach` (`java.util.HashMap`)

|     % | Samples | Callee   | Location                                                               |
| ----: | ------: | -------- | ---------------------------------------------------------------------- |
| 99.1% |     114 | `accept` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d0011a3188` |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d0011a3188`)

|      % | Samples | Callee           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |     114 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Callee  | Location            |
| -----: | ------: | ------- | ------------------- |
| 100.0% |     114 | `merge` | `java.util.HashMap` |

##### `merge` (`java.util.HashMap`)

|     % | Samples | Callee        | Location                                                               |
| ----: | ------: | ------------- | ---------------------------------------------------------------------- |
| 74.6% |      85 | `apply`       | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d0011a33d0` |
| 21.1% |      24 | `zero_blocks` | `<unknown>`                                                            |
|  0.9% |       1 | `hash`        | `java.util.HashMap`                                                    |

##### `get` (`java.util.ArrayList`)

|     % | Samples | Callee        | Location              |
| ----: | ------: | ------------- | --------------------- |
| 86.9% |      93 | `elementData` | `java.util.ArrayList` |
| 12.1% |      13 | `checkIndex`  | `java.util.Objects`   |

##### `launchHarnessClass` (`org.renaissance.core.Launcher`)

|     % | Samples | Callee                      | Location                            |
| ----: | ------: | --------------------------- | ----------------------------------- |
| 97.1% |     101 | `loadAndInvokeHarnessClass` | `org.renaissance.core.Launcher`     |
|  1.9% |       2 | `createScratchRoot`         | `org.renaissance.core.Launcher`     |
|  1.0% |       1 | `create`                    | `org.renaissance.core.ModuleLoader` |

##### `main` (`org.renaissance.core.Launcher`)

|      % | Samples | Callee               | Location                        |
| -----: | ------: | -------------------- | ------------------------------- |
| 100.0% |     104 | `launchHarnessClass` | `org.renaissance.core.Launcher` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

|     % | Samples | Callee                       | Location    |
| ----: | ------: | ---------------------------- | ----------- |
| 66.0% |      68 | `C2Compiler::compile_method` | `<unknown>` |
| 32.0% |      33 | `Compiler::compile_method`   | `<unknown>` |
|  1.9% |       2 | `ciEnv::ciEnv`               | `<unknown>` |

##### `loadAndInvokeHarnessClass` (`org.renaissance.core.Launcher`)

|     % | Samples | Callee                       | Location                            |
| ----: | ------: | ---------------------------- | ----------------------------------- |
| 88.1% |      89 | `invoke`                     | `java.lang.reflect.Method`          |
| 11.9% |      12 | `createClassLoaderForModule` | `org.renaissance.core.ModuleLoader` |

##### `invokeExact_MT` (`java.lang.invoke.Invokers$Holder`)

|     % | Samples | Callee             | Location                                            |
| ----: | ------: | ------------------ | --------------------------------------------------- |
| 96.7% |      89 | `invoke`           | `java.lang.invoke.LambdaForm$MH.0x000000d001009800` |
|  4.3% |       4 | `invokeStatic`     | `java.lang.invoke.DirectMethodHandle$Holder`        |
|  1.1% |       1 | `newInvokeSpecial` | `java.lang.invoke.DirectMethodHandle$Holder`        |

##### `ScavengeRootsTask::work` (`<unknown>`)

|     % | Samples | Callee                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 57.3% |      43 | `steal_work`                              | `<unknown>` |
| 42.7% |      32 | `PSCardTable::scavenge_contents_parallel` | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

|      % | Samples | Callee             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      68 | `Compile::Compile` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

|     % | Samples | Callee                     | Location    |
| ----: | ------: | -------------------------- | ----------- |
| 41.2% |      28 | `Compile::Optimize`        | `<unknown>` |
| 39.7% |      27 | `Compile::Code_Gen`        | `<unknown>` |
| 13.2% |       9 | `ParseGenerator::generate` | `<unknown>` |
|  1.5% |       1 | `Compile::Init`            | `<unknown>` |
|  1.5% |       1 | `PhaseGVN::transform`      | `<unknown>` |

##### `arrayof_jint_disjoint_arraycopy` (`<unknown>`)

|     % | Samples | Callee               | Location    |
| ----: | ------: | -------------------- | ----------- |
| 95.2% |      60 | `forward_copy_longs` | `<unknown>` |

##### `MarkFromRootsTask::work` (`<unknown>`)

|      % | Samples | Callee               | Location    |
| -----: | ------: | -------------------- | ----------- |
| 100.0% |      53 | `steal_marking_work` | `<unknown>` |

##### `steal_marking_work` (`<unknown>`)

|     % | Samples | Callee                                        | Location    |
| ----: | ------: | --------------------------------------------- | ----------- |
| 67.9% |      36 | `ParCompactionManager::follow_marking_stacks` | `<unknown>` |
| 24.5% |      13 | `ParCompactionManager::follow_array`          | `<unknown>` |
|  7.5% |       4 | `TaskTerminator::offer_termination`           | `<unknown>` |

##### `PlatformMonitor::wait` (`<unknown>`)

|     % | Samples | Callee               | Location    |
| ----: | ------: | -------------------- | ----------- |
| 96.2% |      50 | `__psynch_cvwait`    | `<unknown>` |
|  3.8% |       2 | `_pthread_cond_wait` | `<unknown>` |

##### `steal_work` (`<unknown>`)

|     % | Samples | Callee                                                         | Location    |
| ----: | ------: | -------------------------------------------------------------- | ----------- |
| 76.7% |      33 | `PSPromotionManager::drain_stacks_depth`                       | `<unknown>` |
| 16.3% |       7 | `TaskTerminator::offer_termination`                            | `<unknown>` |
|  4.7% |       2 | `PSPromotionManager::process_popped_location_depth`            | `<unknown>` |
|  2.3% |       1 | `void PSPromotionManager::process_array_chunk_work<narrowOop>` | `<unknown>` |

##### `ParCompactionManager::follow_array` (`<unknown>`)

|     % | Samples | Callee                                                | Location    |
| ----: | ------: | ----------------------------------------------------- | ----------- |
| 97.7% |      42 | `void ParCompactionManager::mark_and_push<narrowOop>` | `<unknown>` |

##### `PSParallelCompact::mark_obj` (`<unknown>`)

|     % | Samples | Callee                         | Location    |
| ----: | ------: | ------------------------------ | ----------- |
| 90.5% |      38 | `ParallelCompactData::add_obj` | `<unknown>` |

##### `void ParCompactionManager::mark_and_push<narrowOop>` (`<unknown>`)

|      % | Samples | Callee                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |      42 | `PSParallelCompact::mark_obj` | `<unknown>` |

##### `Monitor::wait` (`<unknown>`)

|     % | Samples | Callee                                                                        | Location    |
| ----: | ------: | ----------------------------------------------------------------------------- | ----------- |
| 94.6% |      35 | `PlatformMonitor::wait`                                                       | `<unknown>` |
|  5.4% |       2 | `ThreadBlockInVMPreprocess<InFlightMutexRelease>::~ThreadBlockInVMPreprocess` | `<unknown>` |

##### `ParCompactionManager::follow_marking_stacks` (`<unknown>`)

|      % | Samples | Callee                                              | Location    |
| -----: | ------: | --------------------------------------------------- | ----------- |
| 100.0% |      36 | `ParCompactionManager::publish_and_drain_oop_tasks` | `<unknown>` |

##### `ParCompactionManager::publish_and_drain_oop_tasks` (`<unknown>`)

|     % | Samples | Callee                                                                                                      | Location    |
| ----: | ------: | ----------------------------------------------------------------------------------------------------------- | ----------- |
| 83.3% |      30 | `ParCompactionManager::follow_array`                                                                        | `<unknown>` |
|  8.3% |       3 | `void OopOopIterateDispatch<PCIterateMarkAndPushClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |
|  2.8% |       1 | `ClassLoaderData::oops_do`                                                                                  | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

|     % | Samples | Callee          | Location    |
| ----: | ------: | --------------- | ----------- |
| 97.2% |      35 | `Monitor::wait` | `<unknown>` |
|  2.8% |       1 | `Mutex::lock`   | `<unknown>` |

##### `Compiler::compile_method` (`<unknown>`)

|      % | Samples | Callee                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      33 | `Compilation::Compilation` | `<unknown>` |

##### `PSPromotionManager::drain_stacks_depth` (`<unknown>`)

|     % | Samples | Callee                                                                | Location    |
| ----: | ------: | --------------------------------------------------------------------- | ----------- |
| 51.5% |      17 | `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>` | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

|      % | Samples | Callee                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |      33 | `Compilation::compile_method` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

|     % | Samples | Callee                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 93.9% |      31 | `Compilation::compile_java_method` | `<unknown>` |
|  3.0% |       1 | `_platform_memset`                 | `<unknown>` |
|  3.0% |       1 | `ciEnv::register_method`           | `<unknown>` |

##### `PSCardTable::scavenge_contents_parallel` (`<unknown>`)

|      % | Samples | Callee      | Location    |
| -----: | ------: | ----------- | ----------- |
| 100.0% |      32 | `swtch_pri` | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

|     % | Samples | Callee                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 51.6% |      16 | `Compilation::build_hir`      | `<unknown>` |
| 35.5% |      11 | `Compilation::emit_lir`       | `<unknown>` |
| 12.9% |       4 | `Compilation::emit_code_body` | `<unknown>` |

##### `Compile::Optimize` (`<unknown>`)

|     % | Samples | Callee                     | Location    |
| ----: | ------: | -------------------------- | ----------- |
| 39.3% |      11 | `PhaseIdealLoop::optimize` | `<unknown>` |
| 17.9% |       5 | `PhaseIterGVN::optimize`   | `<unknown>` |
| 10.7% |       3 | `Compile::optimize_loops`  | `<unknown>` |
| 10.7% |       3 | `PhaseCCP::PhaseCCP`       | `<unknown>` |
|  7.1% |       2 | `PhaseCCP::do_transform`   | `<unknown>` |

##### `Compile::Code_Gen` (`<unknown>`)

|     % | Samples | Callee                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 40.7% |      11 | `PhaseChaitin::Register_Allocate`    | `<unknown>` |
| 22.2% |       6 | `PhaseOutput::Output`                | `<unknown>` |
| 18.5% |       5 | `PhaseCFG::do_global_code_motion`    | `<unknown>` |
| 11.1% |       3 | `Matcher::match`                     | `<unknown>` |
|  3.7% |       1 | `PhaseBlockLayout::PhaseBlockLayout` | `<unknown>` |

##### `Unsafe_Unpark` (`<unknown>`)

|     % | Samples | Callee                         | Location    |
| ----: | ------: | ------------------------------ | ----------- |
| 88.0% |      22 | `__psynch_cvsignal`            | `<unknown>` |
|  8.0% |       2 | `pthread_jit_write_protect_np` | `<unknown>` |

##### `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>` (`<unknown>`)

|     % | Samples | Callee                                                                                                                   | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------ | ----------- |
| 10.5% |       2 | `void OopOopIterateBackwardsDispatch<PSPushContentsClosure>::Table::oop_oop_iterate_backwards<ObjArrayKlass, narrowOop>` | `<unknown>` |

##### `PSParallelCompact::fill_region` (`<unknown>`)

|     % | Samples | Callee                                   | Location    |
| ----: | ------: | ---------------------------------------- | ----------- |
| 83.3% |      15 | `ParMarkBitMap::iterate`                 | `<unknown>` |
|  5.6% |       1 | `MoveAndUpdateClosure::copy_partial_obj` | `<unknown>` |
|  5.6% |       1 | `_Copy_disjoint_words`                   | `<unknown>` |
|  5.6% |       1 | `fwd_copy_again`                         | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|     % | Samples | Callee                      | Location    |
| ----: | ------: | --------------------------- | ----------- |
| 81.3% |      13 | `IR::IR`                    | `<unknown>` |
| 12.5% |       2 | `IR::eliminate_null_checks` | `<unknown>` |
|  6.3% |       1 | `IR::compute_use_counts`    | `<unknown>` |

##### `ParMarkBitMap::iterate` (`<unknown>`)

|     % | Samples | Callee                                                                                                 | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
| 86.7% |      13 | `MoveAndUpdateClosure::do_addr`                                                                        | `<unknown>` |
|  6.7% |       1 | `void OopOopIterateDispatch<PCAdjustPointerClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

|     % | Samples | Callee                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 78.6% |      11 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |
| 21.4% |       3 | `PhaseIterGVN::optimize`         | `<unknown>` |

##### `GraphBuilder::GraphBuilder` (`<unknown>`)

|     % | Samples | Callee                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 92.3% |      12 | `GraphBuilder::iterate_all_blocks` | `<unknown>` |
|  7.7% |       1 | `GraphBuilder::setup_start_block`  | `<unknown>` |

##### `GraphBuilder::iterate_all_blocks` (`<unknown>`)

|     % | Samples | Callee                                      | Location    |
| ----: | ------: | ------------------------------------------- | ----------- |
| 91.7% |      11 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |
|  8.3% |       1 | `ValueStack::ValueStack`                    | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

|     % | Samples | Callee                       | Location    |
| ----: | ------: | ---------------------------- | ----------- |
| 81.8% |       9 | `LinearScan::do_linear_scan` | `<unknown>` |
| 18.2% |       2 | `BlockList::iterate_forward` | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`<unknown>`)

|     % | Samples | Callee                       | Location    |
| ----: | ------: | ---------------------------- | ----------- |
| 81.8% |       9 | `GraphBuilder::invoke`       | `<unknown>` |
|  9.1% |       1 | `GraphBuilder::access_field` | `<unknown>` |
|  9.1% |       1 | `GraphBuilder::load_indexed` | `<unknown>` |
|  9.1% |       1 | `_tlv_get_addr`              | `<unknown>` |

##### `PhaseChaitin::Register_Allocate` (`<unknown>`)

|     % | Samples | Callee                                     | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 27.3% |       3 | `PhaseChaitin::post_allocate_copy_removal` | `<unknown>` |
| 18.2% |       2 | `PhaseLive::compute`                       | `<unknown>` |
|  9.1% |       1 | `MachNode::in_RegMask`                     | `<unknown>` |
|  9.1% |       1 | `Node::jvms`                               | `<unknown>` |
|  9.1% |       1 | `PhaseChaitin::Select`                     | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

|      % | Samples | Callee                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |      11 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|     % | Samples | Callee                                 | Location    |
| ----: | ------: | -------------------------------------- | ----------- |
| 27.3% |       3 | `PhaseIdealLoop::build_loop_early`     | `<unknown>` |
| 27.3% |       3 | `PhaseIdealLoop::build_loop_late`      | `<unknown>` |
| 18.2% |       2 | `PhaseIdealLoop::split_if_with_blocks` | `<unknown>` |
|  9.1% |       1 | `PhaseIdealLoop::Dominators`           | `<unknown>` |
|  9.1% |       1 | `PhaseIdealLoop::build_loop_tree`      | `<unknown>` |

##### `ParMarkBitMap::live_words_in_range` (`<unknown>`)

|      % | Samples | Callee                                      | Location    |
| -----: | ------: | ------------------------------------------- | ----------- |
| 100.0% |      10 | `ParMarkBitMap::live_words_in_range_helper` | `<unknown>` |

##### `ParallelCompactData::calc_new_pointer` (`<unknown>`)

|     % | Samples | Callee                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 90.0% |       9 | `ParMarkBitMap::live_words_in_range` | `<unknown>` |

##### `PhaseIterGVN::optimize` (`<unknown>`)

|     % | Samples | Callee                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 80.0% |       8 | `PhaseIterGVN::transform_old` | `<unknown>` |
| 10.0% |       1 | `Conv2BNode::Ideal`           | `<unknown>` |
| 10.0% |       1 | `PhiNode::Value`              | `<unknown>` |

##### `PSParallelCompact::fill_and_update_region` (`<unknown>`)

|      % | Samples | Callee                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |       8 | `PSParallelCompact::fill_region` | `<unknown>` |

##### `ParCompactionManager::drain_region_stacks` (`<unknown>`)

|      % | Samples | Callee                                      | Location    |
| -----: | ------: | ------------------------------------------- | ----------- |
| 100.0% |       8 | `PSParallelCompact::fill_and_update_region` | `<unknown>` |

##### `PSParallelCompact::fill_and_update_shadow_region` (`<unknown>`)

|      % | Samples | Callee                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |       6 | `PSParallelCompact::fill_region` | `<unknown>` |

##### `PSParallelCompact::update_deferred_object` (`<unknown>`)

|      % | Samples | Callee                                                                                                 | Location    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
| 100.0% |       3 | `void OopOopIterateDispatch<PCAdjustPointerClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>` |

##### `ParCompactionManager::drain_deferred_objects` (`<unknown>`)

|      % | Samples | Callee                                      | Location    |
| -----: | ------: | ------------------------------------------- | ----------- |
| 100.0% |       3 | `PSParallelCompact::update_deferred_object` | `<unknown>` |

##### `PSPromotionManager::process_popped_location_depth` (`<unknown>`)

|      % | Samples | Callee                                                                | Location    |
| -----: | ------: | --------------------------------------------------------------------- | ----------- |
| 100.0% |       2 | `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>` | `<unknown>` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

|     % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 18.1% |     504 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitWork` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  2.5% |      69 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  2.5% |      69 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `parkUntil` (`java.util.concurrent.locks.LockSupport`) ← `awaitWork` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  1.5% |      43 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d0011a21c8`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)         |
|  1.4% |      38 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  1.3% |      37 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  1.3% |      36 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  1.2% |      34 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  1.2% |      34 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d0011a21c8`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                      |
|  1.2% |      32 | `__psynch_cvwait` ← `PlatformMonitor::wait` ← `Monitor::wait` ← `CompileQueue::get` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  1.2% |      32 | `swtch_pri` ← `PSCardTable::scavenge_contents_parallel` ← `ScavengeRootsTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  1.0% |      28 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  1.0% |      27 | `ParallelCompactData::add_obj` ← `PSParallelCompact::mark_obj` ← `void ParCompactionManager::mark_and_push<narrowOop>` ← `ParCompactionManager::follow_array` ← `ParCompactionManager::publish_and_drain_oop_tasks` ← `ParCompactionManager::follow_marking_stacks` ← `steal_marking_work` ← `MarkFromRootsTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  0.9% |      26 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  0.9% |      26 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  0.9% |      26 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  0.9% |      26 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  0.9% |      25 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  0.9% |      25 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d0011a21c8`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`) |
|  0.9% |      24 | `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
