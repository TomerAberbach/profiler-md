# Sampling profile

Collected 1,686 samples.

| Category          |     % | Samples |
| ----------------- | ----: | ------: |
| Ours              | 48.6% |     819 |
| Native            | 30.7% |     518 |
| Standard library  | 11.2% |     188 |
| Garbage collector |  5.6% |      94 |
| JIT               |  2.0% |      34 |
| Compiler          |  1.9% |      32 |
| Unknown           |  0.1% |       1 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 1,449 samples (85.9%) run at java.util.concurrent.ForkJoinWorkerThread
│   └── 1,449 samples (85.9%) runWorker at java.util.concurrent.ForkJoinPool
│       ├── … 1,234 samples (73.2%) doExec at java.util.concurrent.ForkJoinTask
│       │   ├── … 1,225 samples (72.7%) exec at java.util.concurrent.RecursiveTask
│       │   │   └── 1,224 samples (72.6%) compute at org.renaissance.jdk.concurrent.JavaKMeans$RangedTask
│       │   │       ├── 573 samples (34.0%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │       │   ├── … 408 samples (24.2%, self 10.5%) findNearestCentroid at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │       │   │   ├── 206 samples (12.2%, self 11.6%) distance
│       │   │       │   │   │   └── 8 samples (0.5%) zero_blocks
│       │   │       │   │   └── 25 samples (1.5%) 3 more callees, led by (1.0%) get at java.util.ArrayList
│       │   │       │   └── … 165 samples (9.8%, self 2.7%) collectClusters at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │       │       ├── 60 samples (3.6%, self 2.9%) computeIfAbsent at java.util.HashMap
│       │   │       │       │   └── 10 samples (0.6%) hash
│       │   │       │       ├── 34 samples (2.0%, self 1.5%) add at java.util.ArrayList
│       │   │       │       └── 25 samples (1.5%) 3 more callees, led by (1.1%) get at java.util.ArrayList
│       │   │       ├── 416 samples (24.7%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask
│       │   │       │   └── … 416 samples (24.7%, self 5.2%) vectorSum at org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask
│       │   │       │       ├── 307 samples (18.2%) accumulate
│       │   │       │       └── 21 samples (1.2%) get at java.util.ArrayList
│       │   │       │           └── 21 samples (1.2%, self 2.8% globally) elementData
│       │   │       ├── … 87 samples (5.2%) merge at java.util.HashMap
│       │   │       │   ├── 66 samples (3.9%) apply at org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x0000007801186fd0
│       │   │       │   │   └── 66 samples (3.9%) lambda$merge$6 at org.renaissance.jdk.concurrent.JavaKMeans
│       │   │       │   │       ├── 41 samples (2.4%) addAll at java.util.ArrayList …
│       │   │       │   │       └── … 20 samples (1.2%, self 3.4% globally) forward_copy_longs
│       │   │       │   └── 19 samples (1.1%, self 2.0% globally) zero_blocks
│       │   │       └── 143 samples (8.5%) 5 more callees, led by (8.2%) join at java.util.concurrent.ForkJoinTask
│       │   └── … 8 samples (0.5%) __psynch_cvsignal
│       └── 209 samples (12.4%) awaitWork
│           ├── … 194 samples (11.5%, self 20.1% globally) __psynch_cvwait
│           └── 14 samples (0.8%) 2 more callees, led by (0.8%) parkUntil at java.util.concurrent.locks.LockSupport
├── … 189 samples (11.2%) Thread::call_run
│   ├── 108 samples (6.4%) WorkerThread::run
│   │   ├── 45 samples (2.7%) MarkFromRootsTask::work
│   │   │   └── 44 samples (2.6%) steal_marking_work
│   │   │       ├── … 27 samples (1.6%) ParallelCompactData::add_obj
│   │   │       └── 9 samples (0.5%) ParCompactionManager::follow_array …
│   │   └── 63 samples (3.7%) 3 more callees, led by (3.0%) ScavengeRootsTask::work
│   └── 81 samples (4.8%) 2 more callees, led by (4.6%) JavaThread::thread_main_inner
└── 48 samples (2.8%) 5 more root frames, led by (2.6%) main at org.renaissance.core.Launcher
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Samples | Function                                                              | Location                                                   |
| ----: | ------: | --------------------------------------------------------------------- | ---------------------------------------------------------- |
| 20.1% |     339 | `__psynch_cvwait`                                                     | `<unknown>`                                                |
| 18.2% |     307 | `accumulate`                                                          | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| 11.6% |     196 | `distance`                                                            | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 10.5% |     177 | `findNearestCentroid`                                                 | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  5.2% |      88 | `vectorSum`                                                           | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  3.4% |      58 | `forward_copy_longs`                                                  | `<unknown>`                                                |
|  2.9% |      49 | `computeIfAbsent`                                                     | `java.util.HashMap`                                        |
|  2.8% |      47 | `elementData`                                                         | `java.util.ArrayList`                                      |
|  2.7% |      46 | `collectClusters`                                                     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  2.0% |      34 | `ParallelCompactData::add_obj`                                        | `<unknown>`                                                |
|  2.0% |      34 | `zero_blocks`                                                         | `<unknown>`                                                |
|  1.5% |      26 | `add`                                                                 | `java.util.ArrayList`                                      |
|  1.4% |      23 | `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>` | `<unknown>`                                                |
|  0.8% |      14 | `__psynch_cvsignal`                                                   | `<unknown>`                                                |
|  0.8% |      14 | `__psynch_mutexwait`                                                  | `<unknown>`                                                |
|  0.8% |      13 | `PSPromotionManager::drain_stacks_depth`                              | `<unknown>`                                                |
|  0.6% |      10 | `checkIndex`                                                          | `java.util.Objects`                                        |
|  0.5% |       9 | `hash`                                                                | `java.util.HashMap`                                        |
|  0.5% |       9 | `helpJoin`                                                            | `java.util.concurrent.ForkJoinPool`                        |
|  0.4% |       7 | `pthread_jit_write_protect_np`                                        | `<unknown>`                                                |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Ours

|     % | Samples | Function                   | Location                                                   |
| ----: | ------: | -------------------------- | ---------------------------------------------------------- |
| 18.2% |     307 | `accumulate`               | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| 11.6% |     196 | `distance`                 | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 10.5% |     177 | `findNearestCentroid`      | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  5.2% |      88 | `vectorSum`                | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  2.7% |      46 | `collectClusters`          | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  0.1% |       2 | `lambda$generateData$3`    | `org.renaissance.jdk.concurrent.JavaKMeans`                |
|  0.1% |       1 | `average`                  | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |
|  0.1% |       1 | `forkThreshold`            | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  0.1% |       1 | `lambda$collectClusters$0` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### Native

|     % | Samples | Function                                                                                                                                                                 | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| 20.1% |     339 | `__psynch_cvwait`                                                                                                                                                        | `<unknown>` |
|  3.4% |      58 | `forward_copy_longs`                                                                                                                                                     | `<unknown>` |
|  0.8% |      14 | `__psynch_cvsignal`                                                                                                                                                      | `<unknown>` |
|  0.8% |      14 | `__psynch_mutexwait`                                                                                                                                                     | `<unknown>` |
|  0.4% |       7 | `pthread_jit_write_protect_np`                                                                                                                                           | `<unknown>` |
|  0.4% |       6 | `GenericTaskQueueSet<OverflowTaskQueue<ScannerTask, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>::steal_best_of_2`                                                                | `<unknown>` |
|  0.3% |       5 | `arrayof_jint_disjoint_arraycopy`                                                                                                                                        | `<unknown>` |
|  0.2% |       4 | `write`                                                                                                                                                                  | `<unknown>` |
|  0.2% |       3 | `ClassLoaderData::oops_do`                                                                                                                                               | `<unknown>` |
|  0.2% |       3 | `InstanceKlass::find_method_index`                                                                                                                                       | `<unknown>` |
|  0.2% |       3 | `__bzero`                                                                                                                                                                | `<unknown>` |
|  0.1% |       2 | `_platform_memmove`                                                                                                                                                      | `<unknown>` |
|  0.1% |       2 | `fwd_copy_again`                                                                                                                                                         | `<unknown>` |
|  0.1% |       2 | `methodHandle::~methodHandle`                                                                                                                                            | `<unknown>` |
|  0.1% |       1 | `AccessInternal::PostRuntimeDispatch<CardTableBarrierSet::AccessBarrier<548964ull, CardTableBarrierSet>, (AccessInternal::BarrierType)2, 548964ull>::oop_access_barrier` | `<unknown>` |
|  0.1% |       1 | `Arena::Arena`                                                                                                                                                           | `<unknown>` |
|  0.1% |       1 | `BarrierSetC2::has_load_barrier_nodes`                                                                                                                                   | `<unknown>` |
|  0.1% |       1 | `BitMap::at_put`                                                                                                                                                         | `<unknown>` |
|  0.1% |       1 | `BytecodeStream::next`                                                                                                                                                   | `<unknown>` |
|  0.1% |       1 | `ClassFileParser::verify_legal_method_name`                                                                                                                              | `<unknown>` |

##### Standard library

|    % | Samples | Function               | Location                                                 |
| ---: | ------: | ---------------------- | -------------------------------------------------------- |
| 2.9% |      49 | `computeIfAbsent`      | `java.util.HashMap`                                      |
| 2.8% |      47 | `elementData`          | `java.util.ArrayList`                                    |
| 1.5% |      26 | `add`                  | `java.util.ArrayList`                                    |
| 0.6% |      10 | `checkIndex`           | `java.util.Objects`                                      |
| 0.5% |       9 | `hash`                 | `java.util.HashMap`                                      |
| 0.5% |       9 | `helpJoin`             | `java.util.concurrent.ForkJoinPool`                      |
| 0.2% |       3 | `copyOf`               | `java.util.Arrays`                                       |
| 0.2% |       3 | `putMapEntries`        | `java.util.HashMap`                                      |
| 0.1% |       2 | `accept`               | `java.util.stream.Collectors$$Lambda.0x000000780106fdf8` |
| 0.1% |       2 | `doubleValue`          | `java.lang.Double`                                       |
| 0.1% |       2 | `grow`                 | `java.util.ArrayList`                                    |
| 0.1% |       2 | `merge`                | `java.util.HashMap`                                      |
| 0.1% |       2 | `tryRemoveAndExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue`            |
| 0.1% |       1 | `<init>`               | `java.util.ArrayList`                                    |
| 0.1% |       1 | `<init>`               | `jdk.internal.org.objectweb.asm.ClassWriter`             |
| 0.1% |       1 | `appendParameterTypes` | `java.lang.invoke.MethodType`                            |
| 0.1% |       1 | `awaitDone`            | `java.util.concurrent.ForkJoinTask`                      |
| 0.1% |       1 | `awaitWork`            | `java.util.concurrent.ForkJoinPool`                      |
| 0.1% |       1 | `build`                | `java.util.stream.Nodes$FixedNodeBuilder`                |
| 0.1% |       1 | `checkAccess`          | `java.lang.invoke.MethodHandles$Lookup`                  |

##### Garbage collector

|    % | Samples | Function                                                                                                                 | Location    |
| ---: | ------: | ------------------------------------------------------------------------------------------------------------------------ | ----------- |
| 2.0% |      34 | `ParallelCompactData::add_obj`                                                                                           | `<unknown>` |
| 1.4% |      23 | `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>`                                                    | `<unknown>` |
| 0.8% |      13 | `PSPromotionManager::drain_stacks_depth`                                                                                 | `<unknown>` |
| 0.3% |       5 | `PSParallelCompact::mark_obj`                                                                                            | `<unknown>` |
| 0.2% |       3 | `PSParallelCompact::fill_blocks`                                                                                         | `<unknown>` |
| 0.2% |       3 | `ParMarkBitMap::live_words_in_range_helper`                                                                              | `<unknown>` |
| 0.2% |       3 | `void OopOopIterateBackwardsDispatch<PSPushContentsClosure>::Table::oop_oop_iterate_backwards<ObjArrayKlass, narrowOop>` | `<unknown>` |
| 0.1% |       2 | `PSParallelCompact::skip_live_words`                                                                                     | `<unknown>` |
| 0.1% |       2 | `ParCompactionManager::publish_and_drain_oop_tasks`                                                                      | `<unknown>` |
| 0.1% |       2 | `void OopOopIterateBackwardsDispatch<PSPushContentsClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` | `<unknown>` |
| 0.1% |       1 | `ParCompactionManager::follow_array`                                                                                     | `<unknown>` |
| 0.1% |       1 | `ParMarkBitMap::iterate`                                                                                                 | `<unknown>` |
| 0.1% |       1 | `ParMarkBitMap::live_words_in_range`                                                                                     | `<unknown>` |
| 0.1% |       1 | `ParallelCompactData::calc_new_pointer`                                                                                  | `<unknown>` |

##### JIT

|    % | Samples | Function      | Location    |
| ---: | ------: | ------------- | ----------- |
| 2.0% |      34 | `zero_blocks` | `<unknown>` |

##### Compiler

|    % | Samples | Function                                                           | Location    |
| ---: | ------: | ------------------------------------------------------------------ | ----------- |
| 0.1% |       2 | `PhaseChaitin::elide_copy`                                         | `<unknown>` |
| 0.1% |       1 | `BlockListBuilder::mark_loops`                                     | `<unknown>` |
| 0.1% |       1 | `Compile::identify_useful_nodes`                                   | `<unknown>` |
| 0.1% |       1 | `ConPNode::Opcode`                                                 | `<unknown>` |
| 0.1% |       1 | `IndexSetIterator::advance_and_next`                               | `<unknown>` |
| 0.1% |       1 | `LinearScan::assign_reg_num`                                       | `<unknown>` |
| 0.1% |       1 | `LinearScanWalker::free_collect_inactive_fixed`                    | `<unknown>` |
| 0.1% |       1 | `LinearScanWalker::spill_collect_inactive_any`                     | `<unknown>` |
| 0.1% |       1 | `MacroAssembler::set_narrow_klass`                                 | `<unknown>` |
| 0.1% |       1 | `MacroAssembler::wrap_add_sub_imm_insn`                            | `<unknown>` |
| 0.1% |       1 | `Matcher::match_tree`                                              | `<unknown>` |
| 0.1% |       1 | `Node::jvms`                                                       | `<unknown>` |
| 0.1% |       1 | `NodeHash::hash_delete`                                            | `<unknown>` |
| 0.1% |       1 | `PhaseAggressiveCoalesce::insert_copies`                           | `<unknown>` |
| 0.1% |       1 | `PhaseCCP::transform`                                              | `<unknown>` |
| 0.1% |       1 | `PhaseCFG::implicit_null_check`                                    | `<unknown>` |
| 0.1% |       1 | `PhaseCFG::sched_call`                                             | `<unknown>` |
| 0.1% |       1 | `PhaseChaitin::merge_multidefs`                                    | `<unknown>` |
| 0.1% |       1 | `PhaseChaitin::remove_bound_register_from_interfering_live_ranges` | `<unknown>` |
| 0.1% |       1 | `PhaseIdealLoop::Dominators`                                       | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `__psynch_cvwait` (`<unknown>`)

|     % | Samples | Caller                  | Location    |
| ----: | ------: | ----------------------- | ----------- |
| 95.0% |     322 | `Parker::park`          | `<unknown>` |
|  5.0% |      17 | `PlatformMonitor::wait` | `<unknown>` |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller      | Location                                                  |
| -----: | ------: | ----------- | --------------------------------------------------------- |
| 100.0% |     307 | `vectorSum` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller                | Location                                                   |
| -----: | ------: | --------------------- | ---------------------------------------------------------- |
| 100.0% |     196 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |     177 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller            | Location                                                  |
| -----: | ------: | ----------------- | --------------------------------------------------------- |
| 100.0% |      88 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `forward_copy_longs` (`<unknown>`)

|     % | Samples | Caller                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 86.2% |      50 | `arrayof_jint_disjoint_arraycopy` | `<unknown>` |
| 13.8% |       8 | `arrayof_oop_disjoint_arraycopy`  | `<unknown>` |

##### `computeIfAbsent` (`java.util.HashMap`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |      49 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `elementData` (`java.util.ArrayList`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |      47 | `get`  | `java.util.ArrayList` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |      46 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `ParallelCompactData::add_obj` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |      34 | `PSParallelCompact::mark_obj` | `<unknown>` |

##### `zero_blocks` (`<unknown>`)

|     % | Samples | Caller                | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 55.9% |      19 | `merge`               | `java.util.HashMap`                                        |
| 23.5% |       8 | `distance`            | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 20.6% |       7 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `add` (`java.util.ArrayList`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |      26 | `add`  | `java.util.ArrayList` |

##### `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>` (`<unknown>`)

|     % | Samples | Caller                                   | Location    |
| ----: | ------: | ---------------------------------------- | ----------- |
| 87.0% |      20 | `PSPromotionManager::drain_stacks_depth` | `<unknown>` |
| 13.0% |       3 | `steal_work`                             | `<unknown>` |

##### `__psynch_cvsignal` (`<unknown>`)

|      % | Samples | Caller          | Location    |
| -----: | ------: | --------------- | ----------- |
| 100.0% |      14 | `Unsafe_Unpark` | `<unknown>` |

##### `__psynch_mutexwait` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |      14 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `PSPromotionManager::drain_stacks_depth` (`<unknown>`)

|      % | Samples | Caller       | Location    |
| -----: | ------: | ------------ | ----------- |
| 100.0% |      13 | `steal_work` | `<unknown>` |

##### `checkIndex` (`java.util.Objects`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |      10 | `get`  | `java.util.ArrayList` |

##### `hash` (`java.util.HashMap`)

|     % | Samples | Caller            | Location            |
| ----: | ------: | ----------------- | ------------------- |
| 88.9% |       8 | `computeIfAbsent` | `java.util.HashMap` |
| 11.1% |       1 | `putMapEntries`   | `java.util.HashMap` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |       9 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `pthread_jit_write_protect_np` (`<unknown>`)

|     % | Samples | Caller          | Location                   |
| ----: | ------: | --------------- | -------------------------- |
| 28.6% |       2 | `JVM_IHashCode` | `<unknown>`                |
| 28.6% |       2 | `Unsafe_Park`   | `<unknown>`                |
| 14.3% |       1 | `JVM_ArrayCopy` | `<unknown>`                |
| 14.3% |       1 | `JVM_Clone`     | `<unknown>`                |
| 14.3% |       1 | `park`          | `jdk.internal.misc.Unsafe` |

##### `GenericTaskQueueSet<OverflowTaskQueue<ScannerTask, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>::steal_best_of_2` (`<unknown>`)

|      % | Samples | Caller       | Location    |
| -----: | ------: | ------------ | ----------- |
| 100.0% |       6 | `steal_work` | `<unknown>` |

##### `arrayof_jint_disjoint_arraycopy` (`<unknown>`)

|      % | Samples | Caller   | Location           |
| -----: | ------: | -------- | ------------------ |
| 100.0% |       5 | `copyOf` | `java.util.Arrays` |

##### `PSParallelCompact::mark_obj` (`<unknown>`)

|      % | Samples | Caller                                                | Location    |
| -----: | ------: | ----------------------------------------------------- | ----------- |
| 100.0% |       5 | `void ParCompactionManager::mark_and_push<narrowOop>` | `<unknown>` |

##### `write` (`<unknown>`)

|      % | Samples | Caller   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |       4 | `write0` | `sun.nio.ch.UnixFileDispatcherImpl` |

##### `ClassLoaderData::oops_do` (`<unknown>`)

|      % | Samples | Caller                                              | Location    |
| -----: | ------: | --------------------------------------------------- | ----------- |
| 100.0% |       3 | `ParCompactionManager::publish_and_drain_oop_tasks` | `<unknown>` |

##### `InstanceKlass::find_method_index` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 33.3% |       1 | `InstanceKlass::find_local_method`      | `<unknown>` |
| 33.3% |       1 | `InstanceKlass::find_method`            | `<unknown>` |
| 33.3% |       1 | `InstanceKlass::uncached_lookup_method` | `<unknown>` |

##### `__bzero` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |       3 | `MemAllocator::allocate` | `<unknown>` |

##### `copyOf` (`java.util.Arrays`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |       3 | `grow` | `java.util.ArrayList` |

##### `putMapEntries` (`java.util.HashMap`)

|      % | Samples | Caller   | Location            |
| -----: | ------: | -------- | ------------------- |
| 100.0% |       3 | `<init>` | `java.util.HashMap` |

##### `PSParallelCompact::fill_blocks` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 66.7% |       2 | `ParallelCompactData::calc_new_pointer` | `<unknown>` |
| 33.3% |       1 | `PCAdjustPointerClosure::do_oop`        | `<unknown>` |

##### `ParMarkBitMap::live_words_in_range_helper` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       3 | `ParMarkBitMap::live_words_in_range` | `<unknown>` |

##### `void OopOopIterateBackwardsDispatch<PSPushContentsClosure>::Table::oop_oop_iterate_backwards<ObjArrayKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                                                | Location    |
| -----: | ------: | --------------------------------------------------------------------- | ----------- |
| 100.0% |       3 | `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>` | `<unknown>` |

##### `lambda$generateData$3` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller  | Location                                                               |
| -----: | ------: | ------- | ---------------------------------------------------------------------- |
| 100.0% |       2 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x0000007801125b10` |

##### `_platform_memmove` (`<unknown>`)

|     % | Samples | Caller                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 50.0% |       1 | `Java_java_lang_ClassLoader_defineClass1` | `<unknown>` |
| 50.0% |       1 | `PhaseGVN::transform_no_reclaim`          | `<unknown>` |

##### `fwd_copy_again` (`<unknown>`)

|      % | Samples | Caller                                   | Location    |
| -----: | ------: | ---------------------------------------- | ----------- |
| 100.0% |       2 | `PSPromotionManager::drain_stacks_depth` | `<unknown>` |

##### `methodHandle::~methodHandle` (`<unknown>`)

|     % | Samples | Caller                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 50.0% |       1 | `DirectiveSet::should_not_inline`    | `<unknown>` |
| 50.0% |       1 | `InterpreterRuntime::resolve_invoke` | `<unknown>` |

##### `accept` (`java.util.stream.Collectors$$Lambda.0x000000780106fdf8`)

|      % | Samples | Caller   | Location                                   |
| -----: | ------: | -------- | ------------------------------------------ |
| 100.0% |       2 | `accept` | `java.util.stream.ReduceOps$3ReducingSink` |

##### `doubleValue` (`java.lang.Double`)

|      % | Samples | Caller     | Location                                                   |
| -----: | ------: | ---------- | ---------------------------------------------------------- |
| 100.0% |       2 | `distance` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `grow` (`java.util.ArrayList`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |       2 | `grow` | `java.util.ArrayList` |

##### `merge` (`java.util.HashMap`)

|      % | Samples | Caller           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |       2 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |       2 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `PSParallelCompact::skip_live_words` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |       2 | `PSParallelCompact::fill_region` | `<unknown>` |

##### `ParCompactionManager::publish_and_drain_oop_tasks` (`<unknown>`)

|      % | Samples | Caller                                        | Location    |
| -----: | ------: | --------------------------------------------- | ----------- |
| 100.0% |       2 | `ParCompactionManager::follow_marking_stacks` | `<unknown>` |

##### `void OopOopIterateBackwardsDispatch<PSPushContentsClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` (`<unknown>`)

|     % | Samples | Caller                                                                | Location    |
| ----: | ------: | --------------------------------------------------------------------- | ----------- |
| 50.0% |       1 | `PSPromotionManager::drain_stacks_depth`                              | `<unknown>` |
| 50.0% |       1 | `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>` | `<unknown>` |

##### `PhaseChaitin::elide_copy` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |       2 | `PhaseChaitin::post_allocate_copy_removal` | `<unknown>` |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller                   | Location                                               |
| -----: | ------: | ------------------------ | ------------------------------------------------------ |
| 100.0% |       1 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `forkThreshold` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `lambda$collectClusters$0` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller  | Location                                                                              |
| -----: | ------: | ------- | ------------------------------------------------------------------------------------- |
| 100.0% |       1 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask$$Lambda.0x0000007801186b38` |

##### `AccessInternal::PostRuntimeDispatch<CardTableBarrierSet::AccessBarrier<548964ull, CardTableBarrierSet>, (AccessInternal::BarrierType)2, 548964ull>::oop_access_barrier` (`<unknown>`)

|      % | Samples | Caller | Location                   |
| -----: | ------: | ------ | -------------------------- |
| 100.0% |       1 | `park` | `jdk.internal.misc.Unsafe` |

##### `Arena::Arena` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       1 | `PhaseCFG::do_global_code_motion` | `<unknown>` |

##### `BarrierSetC2::has_load_barrier_nodes` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |       1 | `PhaseIterGVN::add_users_to_worklist` | `<unknown>` |

##### `BitMap::at_put` (`<unknown>`)

|      % | Samples | Caller                                               | Location    |
| -----: | ------: | ---------------------------------------------------- | ----------- |
| 100.0% |       1 | `MethodLiveness::BasicBlock::compute_gen_kill_range` | `<unknown>` |

##### `BytecodeStream::next` (`<unknown>`)

|      % | Samples | Caller                 | Location    |
| -----: | ------: | ---------------------- | ----------- |
| 100.0% |       1 | `MethodData::allocate` | `<unknown>` |

##### `ClassFileParser::verify_legal_method_name` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |       1 | `ClassFileParser::parse_method` | `<unknown>` |

##### `<init>` (`java.util.ArrayList`)

|      % | Samples | Caller           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |       1 | `lambda$merge$6` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `<init>` (`jdk.internal.org.objectweb.asm.ClassWriter`)

|      % | Samples | Caller   | Location                                     |
| -----: | ------: | -------- | -------------------------------------------- |
| 100.0% |       1 | `<init>` | `jdk.internal.org.objectweb.asm.ClassWriter` |

##### `appendParameterTypes` (`java.lang.invoke.MethodType`)

|      % | Samples | Caller                   | Location                              |
| -----: | ------: | ------------------------ | ------------------------------------- |
| 100.0% |       1 | `makePreparedLambdaForm` | `java.lang.invoke.DirectMethodHandle` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller | Location                            |
| -----: | ------: | ------ | ----------------------------------- |
| 100.0% |       1 | `join` | `java.util.concurrent.ForkJoinTask` |

##### `awaitWork` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |       1 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `build` (`java.util.stream.Nodes$FixedNodeBuilder`)

|      % | Samples | Caller     | Location                            |
| -----: | ------: | ---------- | ----------------------------------- |
| 100.0% |       1 | `evaluate` | `java.util.stream.AbstractPipeline` |

##### `checkAccess` (`java.lang.invoke.MethodHandles$Lookup`)

|      % | Samples | Caller                       | Location                                |
| -----: | ------: | ---------------------------- | --------------------------------------- |
| 100.0% |       1 | `getDirectConstructorCommon` | `java.lang.invoke.MethodHandles$Lookup` |

##### `ParCompactionManager::follow_array` (`<unknown>`)

|      % | Samples | Caller                                              | Location    |
| -----: | ------: | --------------------------------------------------- | ----------- |
| 100.0% |       1 | `ParCompactionManager::publish_and_drain_oop_tasks` | `<unknown>` |

##### `ParMarkBitMap::iterate` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |       1 | `PSParallelCompact::fill_region` | `<unknown>` |

##### `ParMarkBitMap::live_words_in_range` (`<unknown>`)

|      % | Samples | Caller                                  | Location    |
| -----: | ------: | --------------------------------------- | ----------- |
| 100.0% |       1 | `ParallelCompactData::calc_new_pointer` | `<unknown>` |

##### `ParallelCompactData::calc_new_pointer` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |       1 | `MoveAndUpdateClosure::do_addr` | `<unknown>` |

##### `BlockListBuilder::mark_loops` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       1 | `BlockListBuilder::BlockListBuilder` | `<unknown>` |

##### `Compile::identify_useful_nodes` (`<unknown>`)

|      % | Samples | Caller                                   | Location    |
| -----: | ------: | ---------------------------------------- | ----------- |
| 100.0% |       1 | `PhaseRemoveUseless::PhaseRemoveUseless` | `<unknown>` |

##### `ConPNode::Opcode` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |       1 | `PhaseValues::uncached_makecon` | `<unknown>` |

##### `IndexSetIterator::advance_and_next` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |       1 | `PhaseChaitin::Simplify` | `<unknown>` |

##### `LinearScan::assign_reg_num` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |       1 | `LinearScan::do_linear_scan` | `<unknown>` |

##### `LinearScanWalker::free_collect_inactive_fixed` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |       1 | `LinearScanWalker::alloc_free_reg` | `<unknown>` |

##### `LinearScanWalker::spill_collect_inactive_any` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       1 | `LinearScanWalker::activate_current` | `<unknown>` |

##### `MacroAssembler::set_narrow_klass` (`<unknown>`)

|      % | Samples | Caller                    | Location    |
| -----: | ------: | ------------------------- | ----------- |
| 100.0% |       1 | `loadConNKlassNode::emit` | `<unknown>` |

##### `MacroAssembler::wrap_add_sub_imm_insn` (`<unknown>`)

|      % | Samples | Caller                                             | Location    |
| -----: | ------: | -------------------------------------------------- | ----------- |
| 100.0% |       1 | `AbstractAssembler::generate_stack_overflow_check` | `<unknown>` |

##### `Matcher::match_tree` (`<unknown>`)

|      % | Samples | Caller           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |       1 | `Matcher::xform` | `<unknown>` |

##### `Node::jvms` (`<unknown>`)

|      % | Samples | Caller           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |       1 | `Matcher::match` | `<unknown>` |

##### `NodeHash::hash_delete` (`<unknown>`)

|      % | Samples | Caller                         | Location    |
| -----: | ------: | ------------------------------ | ----------- |
| 100.0% |       1 | `IfNode::fold_compares_helper` | `<unknown>` |

##### `PhaseAggressiveCoalesce::insert_copies` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       1 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseCCP::transform` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |       1 | `PhaseCCP::do_transform` | `<unknown>` |

##### `PhaseCFG::implicit_null_check` (`<unknown>`)

|      % | Samples | Caller                         | Location    |
| -----: | ------: | ------------------------------ | ----------- |
| 100.0% |       1 | `PhaseCFG::global_code_motion` | `<unknown>` |

##### `PhaseCFG::sched_call` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |       1 | `PhaseCFG::schedule_local` | `<unknown>` |

##### `PhaseChaitin::merge_multidefs` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       1 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseChaitin::remove_bound_register_from_interfering_live_ranges` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |       1 | `PhaseChaitin::build_ifg_physical` | `<unknown>` |

##### `PhaseIdealLoop::Dominators` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       1 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function              | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 85.9% |   1,449 | `run`                 | `java.util.concurrent.ForkJoinWorkerThread`                |
| 85.9% |   1,449 | `runWorker`           | `java.util.concurrent.ForkJoinPool`                        |
| 73.5% |   1,239 | `scan`                | `java.util.concurrent.ForkJoinPool`                        |
| 73.2% |   1,234 | `doExec`              | `java.util.concurrent.ForkJoinTask`                        |
| 73.2% |   1,234 | `topLevelExec`        | `java.util.concurrent.ForkJoinPool$WorkQueue`              |
| 73.0% |   1,231 | `compute`             | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |
| 73.0% |   1,231 | `exec`                | `java.util.concurrent.RecursiveTask`                       |
| 70.8% |   1,193 | `awaitDone`           | `java.util.concurrent.ForkJoinTask`                        |
| 70.8% |   1,193 | `join`                | `java.util.concurrent.ForkJoinTask`                        |
| 67.4% |   1,137 | `tryRemoveAndExec`    | `java.util.concurrent.ForkJoinPool$WorkQueue`              |
| 34.0% |     573 | `computeDirectly`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 24.7% |     416 | `computeDirectly`     | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| 24.7% |     416 | `vectorSum`           | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| 24.2% |     408 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 20.1% |     339 | `__psynch_cvwait`     | `<unknown>`                                                |
| 19.4% |     327 | `park`                | `jdk.internal.misc.Unsafe`                                 |
| 19.3% |     325 | `Unsafe_Park`         | `<unknown>`                                                |
| 19.3% |     325 | `invoke`              | `java.util.concurrent.ForkJoinTask`                        |
| 19.2% |     323 | `Parker::park`        | `<unknown>`                                                |
| 18.6% |     314 | `park`                | `java.util.concurrent.locks.LockSupport`                   |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Ours

|     % | Samples | Function                 | Location                                                               |
| ----: | ------: | ------------------------ | ---------------------------------------------------------------------- |
| 73.0% |   1,231 | `compute`                | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`                 |
| 34.0% |     573 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 24.7% |     416 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| 24.7% |     416 | `vectorSum`              | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| 24.2% |     408 | `findNearestCentroid`    | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 18.2% |     307 | `accumulate`             | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| 13.2% |     223 | `average`                | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
| 13.2% |     223 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
| 13.2% |     223 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
| 12.2% |     206 | `distance`               | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  9.8% |     165 | `collectClusters`        | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  9.4% |     158 | `call`                   | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x0000007801183d68` |
|  9.4% |     158 | `lambda$run$0`           | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
|  5.5% |      93 | `merge`                  | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
|  5.5% |      92 | `combineResults`         | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  5.2% |      87 | `accept`                 | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x0000007801186d88` |
|  5.2% |      87 | `lambda$merge$7`         | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
|  3.9% |      66 | `apply`                  | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x0000007801186fd0` |
|  3.9% |      66 | `lambda$merge$6`         | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
|  2.6% |      43 | `launchHarnessClass`     | `org.renaissance.core.Launcher`                                        |

##### Native

|     % | Samples | Function                          | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 20.1% |     339 | `__psynch_cvwait`                 | `<unknown>` |
| 19.3% |     325 | `Unsafe_Park`                     | `<unknown>` |
| 19.2% |     323 | `Parker::park`                    | `<unknown>` |
| 11.2% |     189 | `Thread::call_run`                | `<unknown>` |
| 11.2% |     189 | `_pthread_start`                  | `<unknown>` |
| 11.2% |     189 | `thread_native_entry`             | `<unknown>` |
| 11.2% |     189 | `thread_start`                    | `<unknown>` |
|  6.4% |     108 | `WorkerThread::run`               | `<unknown>` |
|  4.6% |      77 | `JavaThread::thread_main_inner`   | `<unknown>` |
|  3.4% |      58 | `forward_copy_longs`              | `<unknown>` |
|  3.3% |      55 | `arrayof_jint_disjoint_arraycopy` | `<unknown>` |
|  3.0% |      51 | `ScavengeRootsTask::work`         | `<unknown>` |
|  3.0% |      51 | `steal_work`                      | `<unknown>` |
|  2.7% |      45 | `MarkFromRootsTask::work`         | `<unknown>` |
|  2.6% |      44 | `steal_marking_work`              | `<unknown>` |
|  1.1% |      19 | `Compiler::compile_method`        | `<unknown>` |
|  1.0% |      17 | `PlatformMonitor::wait`           | `<unknown>` |
|  0.9% |      16 | `Unsafe_Unpark`                   | `<unknown>` |
|  0.8% |      14 | `__psynch_cvsignal`               | `<unknown>` |
|  0.8% |      14 | `__psynch_mutexwait`              | `<unknown>` |

##### Standard library

|     % | Samples | Function           | Location                                            |
| ----: | ------: | ------------------ | --------------------------------------------------- |
| 85.9% |   1,449 | `run`              | `java.util.concurrent.ForkJoinWorkerThread`         |
| 85.9% |   1,449 | `runWorker`        | `java.util.concurrent.ForkJoinPool`                 |
| 73.5% |   1,239 | `scan`             | `java.util.concurrent.ForkJoinPool`                 |
| 73.2% |   1,234 | `doExec`           | `java.util.concurrent.ForkJoinTask`                 |
| 73.2% |   1,234 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue`       |
| 73.0% |   1,231 | `exec`             | `java.util.concurrent.RecursiveTask`                |
| 70.8% |   1,193 | `awaitDone`        | `java.util.concurrent.ForkJoinTask`                 |
| 70.8% |   1,193 | `join`             | `java.util.concurrent.ForkJoinTask`                 |
| 67.4% |   1,137 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue`       |
| 19.4% |     327 | `park`             | `jdk.internal.misc.Unsafe`                          |
| 19.3% |     325 | `invoke`           | `java.util.concurrent.ForkJoinTask`                 |
| 18.6% |     314 | `park`             | `java.util.concurrent.locks.LockSupport`            |
| 16.9% |     285 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`                 |
| 12.4% |     209 | `awaitWork`        | `java.util.concurrent.ForkJoinPool`                 |
|  9.4% |     158 | `exec`             | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |
|  5.2% |      88 | `forEach`          | `java.util.HashMap`                                 |
|  5.2% |      87 | `merge`            | `java.util.HashMap`                                 |
|  3.7% |      62 | `copyOf`           | `java.util.Arrays`                                  |
|  3.6% |      60 | `computeIfAbsent`  | `java.util.HashMap`                                 |
|  3.4% |      57 | `get`              | `java.util.ArrayList`                               |

##### Garbage collector

|    % | Samples | Function                                                                                                                 | Location    |
| ---: | ------: | ------------------------------------------------------------------------------------------------------------------------ | ----------- |
| 2.4% |      41 | `PSPromotionManager::drain_stacks_depth`                                                                                 | `<unknown>` |
| 2.4% |      40 | `ParCompactionManager::follow_array`                                                                                     | `<unknown>` |
| 2.3% |      39 | `PSParallelCompact::mark_obj`                                                                                            | `<unknown>` |
| 2.3% |      39 | `void ParCompactionManager::mark_and_push<narrowOop>`                                                                    | `<unknown>` |
| 2.1% |      36 | `ParCompactionManager::follow_marking_stacks`                                                                            | `<unknown>` |
| 2.1% |      36 | `ParCompactionManager::publish_and_drain_oop_tasks`                                                                      | `<unknown>` |
| 2.0% |      34 | `ParallelCompactData::add_obj`                                                                                           | `<unknown>` |
| 1.7% |      28 | `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>`                                                    | `<unknown>` |
| 0.5% |       8 | `PSParallelCompact::fill_region`                                                                                         | `<unknown>` |
| 0.4% |       7 | `ParallelCompactData::calc_new_pointer`                                                                                  | `<unknown>` |
| 0.4% |       6 | `PSParallelCompact::fill_and_update_shadow_region`                                                                       | `<unknown>` |
| 0.4% |       6 | `ParMarkBitMap::iterate`                                                                                                 | `<unknown>` |
| 0.2% |       4 | `ParMarkBitMap::live_words_in_range`                                                                                     | `<unknown>` |
| 0.2% |       3 | `PSParallelCompact::fill_blocks`                                                                                         | `<unknown>` |
| 0.2% |       3 | `ParMarkBitMap::live_words_in_range_helper`                                                                              | `<unknown>` |
| 0.2% |       3 | `void OopOopIterateBackwardsDispatch<PSPushContentsClosure>::Table::oop_oop_iterate_backwards<ObjArrayKlass, narrowOop>` | `<unknown>` |
| 0.1% |       2 | `PSParallelCompact::fill_and_update_region`                                                                              | `<unknown>` |
| 0.1% |       2 | `PSParallelCompact::skip_live_words`                                                                                     | `<unknown>` |
| 0.1% |       2 | `PSParallelCompact::update_deferred_object`                                                                              | `<unknown>` |
| 0.1% |       2 | `ParCompactionManager::drain_deferred_objects`                                                                           | `<unknown>` |

##### JIT

|    % | Samples | Function      | Location    |
| ---: | ------: | ------------- | ----------- |
| 2.0% |      34 | `zero_blocks` | `<unknown>` |

##### Compiler

|    % | Samples | Function                                      | Location    |
| ---: | ------: | --------------------------------------------- | ----------- |
| 4.6% |      77 | `CompileBroker::compiler_thread_loop`         | `<unknown>` |
| 3.8% |      64 | `CompileBroker::invoke_compiler_on_method`    | `<unknown>` |
| 2.6% |      43 | `C2Compiler::compile_method`                  | `<unknown>` |
| 2.6% |      43 | `Compile::Compile`                            | `<unknown>` |
| 1.5% |      25 | `Compile::Code_Gen`                           | `<unknown>` |
| 1.1% |      19 | `Compilation::Compilation`                    | `<unknown>` |
| 1.1% |      19 | `Compilation::compile_method`                 | `<unknown>` |
| 1.0% |      17 | `Compilation::compile_java_method`            | `<unknown>` |
| 0.8% |      13 | `CompileQueue::get`                           | `<unknown>` |
| 0.5% |       9 | `PhaseChaitin::Register_Allocate`             | `<unknown>` |
| 0.4% |       7 | `CompilationPolicy::event`                    | `<unknown>` |
| 0.4% |       7 | `Compile::Optimize`                           | `<unknown>` |
| 0.4% |       6 | `Compilation::build_hir`                      | `<unknown>` |
| 0.4% |       6 | `CompileBroker::compile_method`               | `<unknown>` |
| 0.4% |       6 | `Matcher::match`                              | `<unknown>` |
| 0.3% |       5 | `Compilation::emit_lir`                       | `<unknown>` |
| 0.3% |       5 | `CompilationPolicy::method_back_branch_event` | `<unknown>` |
| 0.3% |       5 | `Matcher::xform`                              | `<unknown>` |
| 0.3% |       5 | `PhaseCFG::do_global_code_motion`             | `<unknown>` |
| 0.2% |       4 | `Compilation::emit_code_body`                 | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |   1,449 | `run`  | `java.util.concurrent.ForkJoinWorkerThread` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |   1,239 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller             | Location                                      |
| -----: | ------: | ------------------ | --------------------------------------------- |
| 100.0% |   1,234 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  92.1% |   1,137 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  26.3% |     325 | `invoke`           | `java.util.concurrent.ForkJoinTask`           |
|  22.0% |     272 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Caller | Location                            |
| -----: | ------: | ------ | ----------------------------------- |
| 100.0% |   1,234 | `scan` | `java.util.concurrent.ForkJoinPool` |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

|      % | Samples | Caller | Location                             |
| -----: | ------: | ------ | ------------------------------------ |
| 100.0% |   1,231 | `exec` | `java.util.concurrent.RecursiveTask` |

##### `exec` (`java.util.concurrent.RecursiveTask`)

|      % | Samples | Caller   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |   1,231 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller | Location                            |
| -----: | ------: | ------ | ----------------------------------- |
| 100.0% |   1,193 | `join` | `java.util.concurrent.ForkJoinTask` |

##### `join` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |   1,193 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |   1,137 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |     573 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |
| 100.0% |     573 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller            | Location                                                  |
| -----: | ------: | ----------------- | --------------------------------------------------------- |
| 100.0% |     416 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`    |
| 100.0% |     416 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller            | Location                                                  |
| -----: | ------: | ----------------- | --------------------------------------------------------- |
| 100.0% |     416 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |     408 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `__psynch_cvwait` (`<unknown>`)

|     % | Samples | Caller                  | Location    |
| ----: | ------: | ----------------------- | ----------- |
| 95.0% |     322 | `Parker::park`          | `<unknown>` |
|  5.0% |      17 | `PlatformMonitor::wait` | `<unknown>` |

##### `park` (`jdk.internal.misc.Unsafe`)

|     % | Samples | Caller      | Location                                 |
| ----: | ------: | ----------- | ---------------------------------------- |
| 96.0% |     314 | `park`      | `java.util.concurrent.locks.LockSupport` |
|  4.0% |      13 | `parkUntil` | `java.util.concurrent.locks.LockSupport` |

##### `Unsafe_Park` (`<unknown>`)

|      % | Samples | Caller | Location                   |
| -----: | ------: | ------ | -------------------------- |
| 100.0% |     325 | `park` | `jdk.internal.misc.Unsafe` |

##### `invoke` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Caller         | Location                                               |
| ----: | ------: | -------------- | ------------------------------------------------------ |
| 68.3% |     222 | `average`      | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| 48.6% |     158 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans`            |

##### `Parker::park` (`<unknown>`)

|      % | Samples | Caller        | Location    |
| -----: | ------: | ------------- | ----------- |
| 100.0% |     323 | `Unsafe_Park` | `<unknown>` |

##### `park` (`java.util.concurrent.locks.LockSupport`)

|     % | Samples | Caller      | Location                            |
| ----: | ------: | ----------- | ----------------------------------- |
| 61.8% |     194 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |
| 38.2% |     120 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller      | Location                                                  |
| -----: | ------: | ----------- | --------------------------------------------------------- |
| 100.0% |     307 | `vectorSum` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |     285 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller                   | Location                                               |
| -----: | ------: | ------------------------ | ------------------------------------------------------ |
| 100.0% |     223 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller            | Location                                               |
| -----: | ------: | ----------------- | ------------------------------------------------------ |
| 100.0% |     223 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller            | Location                                               |
| -----: | ------: | ----------------- | ------------------------------------------------------ |
| 100.0% |     223 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |
| 100.0% |     223 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `awaitWork` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |     209 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller                | Location                                                   |
| -----: | ------: | --------------------- | ---------------------------------------------------------- |
| 100.0% |     206 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `Thread::call_run` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |     189 | `thread_native_entry` | `<unknown>` |

##### `_pthread_start` (`<unknown>`)

|      % | Samples | Caller         | Location    |
| -----: | ------: | -------------- | ----------- |
| 100.0% |     189 | `thread_start` | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

|      % | Samples | Caller           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |     189 | `_pthread_start` | `<unknown>` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |     165 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x0000007801183d68`)

|      % | Samples | Caller | Location                                            |
| -----: | ------: | ------ | --------------------------------------------------- |
| 100.0% |     158 | `exec` | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller | Location                                                               |
| -----: | ------: | ------ | ---------------------------------------------------------------------- |
| 100.0% |     158 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x0000007801183d68` |

##### `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`)

|      % | Samples | Caller   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |     158 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `WorkerThread::run` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |     108 | `Thread::call_run` | `<unknown>` |

##### `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Caller           | Location                                                   |
| ----: | ------: | ---------------- | ---------------------------------------------------------- |
| 98.9% |      92 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  1.1% |       1 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller           | Location                                                   |
| -----: | ------: | ---------------- | ---------------------------------------------------------- |
| 100.0% |      92 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 100.0% |      92 | `compute`        | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |

##### `forEach` (`java.util.HashMap`)

|      % | Samples | Caller  | Location                                    |
| -----: | ------: | ------- | ------------------------------------------- |
| 100.0% |      88 | `merge` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x0000007801186d88`)

|      % | Samples | Caller    | Location            |
| -----: | ------: | --------- | ------------------- |
| 100.0% |      87 | `forEach` | `java.util.HashMap` |

##### `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller   | Location                                                               |
| -----: | ------: | -------- | ---------------------------------------------------------------------- |
| 100.0% |      87 | `accept` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x0000007801186d88` |

##### `merge` (`java.util.HashMap`)

|      % | Samples | Caller           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |      87 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      77 | `Thread::call_run` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |      77 | `JavaThread::thread_main_inner` | `<unknown>` |

##### `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x0000007801186fd0`)

|      % | Samples | Caller  | Location            |
| -----: | ------: | ------- | ------------------- |
| 100.0% |      66 | `merge` | `java.util.HashMap` |

##### `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller  | Location                                                               |
| -----: | ------: | ------- | ---------------------------------------------------------------------- |
| 100.0% |      66 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x0000007801186fd0` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |      64 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `copyOf` (`java.util.Arrays`)

|     % | Samples | Caller    | Location              |
| ----: | ------: | --------- | --------------------- |
| 75.8% |      47 | `toArray` | `java.util.ArrayList` |
| 24.2% |      15 | `grow`    | `java.util.ArrayList` |

##### `computeIfAbsent` (`java.util.HashMap`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |      60 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `forward_copy_longs` (`<unknown>`)

|     % | Samples | Caller                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 86.2% |      50 | `arrayof_jint_disjoint_arraycopy` | `<unknown>` |
| 13.8% |       8 | `arrayof_oop_disjoint_arraycopy`  | `<unknown>` |

##### `get` (`java.util.ArrayList`)

|     % | Samples | Caller                | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 36.8% |      21 | `vectorSum`           | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| 33.3% |      19 | `collectClusters`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 29.8% |      17 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `arrayof_jint_disjoint_arraycopy` (`<unknown>`)

|      % | Samples | Caller   | Location           |
| -----: | ------: | -------- | ------------------ |
| 100.0% |      55 | `copyOf` | `java.util.Arrays` |

##### `ScavengeRootsTask::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      51 | `WorkerThread::run` | `<unknown>` |

##### `steal_work` (`<unknown>`)

|      % | Samples | Caller                    | Location    |
| -----: | ------: | ------------------------- | ----------- |
| 100.0% |      51 | `ScavengeRootsTask::work` | `<unknown>` |

##### `MarkFromRootsTask::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      45 | `WorkerThread::run` | `<unknown>` |

##### `steal_marking_work` (`<unknown>`)

|      % | Samples | Caller                    | Location    |
| -----: | ------: | ------------------------- | ----------- |
| 100.0% |      44 | `MarkFromRootsTask::work` | `<unknown>` |

##### `launchHarnessClass` (`org.renaissance.core.Launcher`)

|      % | Samples | Caller | Location                        |
| -----: | ------: | ------ | ------------------------------- |
| 100.0% |      43 | `main` | `org.renaissance.core.Launcher` |

##### `C2Compiler::compile_method` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |      43 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |      43 | `C2Compiler::compile_method` | `<unknown>` |

##### `PSPromotionManager::drain_stacks_depth` (`<unknown>`)

|      % | Samples | Caller       | Location    |
| -----: | ------: | ------------ | ----------- |
| 100.0% |      41 | `steal_work` | `<unknown>` |

##### `ParCompactionManager::follow_array` (`<unknown>`)

|     % | Samples | Caller                                              | Location    |
| ----: | ------: | --------------------------------------------------- | ----------- |
| 77.5% |      31 | `ParCompactionManager::publish_and_drain_oop_tasks` | `<unknown>` |
| 22.5% |       9 | `steal_marking_work`                                | `<unknown>` |

##### `PSParallelCompact::mark_obj` (`<unknown>`)

|      % | Samples | Caller                                                | Location    |
| -----: | ------: | ----------------------------------------------------- | ----------- |
| 100.0% |      39 | `void ParCompactionManager::mark_and_push<narrowOop>` | `<unknown>` |

##### `void ParCompactionManager::mark_and_push<narrowOop>` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |      39 | `ParCompactionManager::follow_array` | `<unknown>` |

##### `ParCompactionManager::follow_marking_stacks` (`<unknown>`)

|     % | Samples | Caller                                          | Location    |
| ----: | ------: | ----------------------------------------------- | ----------- |
| 97.2% |      35 | `steal_marking_work`                            | `<unknown>` |
|  2.8% |       1 | `PCAddThreadRootsMarkingTaskClosure::do_thread` | `<unknown>` |

##### `ParCompactionManager::publish_and_drain_oop_tasks` (`<unknown>`)

|      % | Samples | Caller                                        | Location    |
| -----: | ------: | --------------------------------------------- | ----------- |
| 100.0% |      36 | `ParCompactionManager::follow_marking_stacks` | `<unknown>` |

##### `ParallelCompactData::add_obj` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |      34 | `PSParallelCompact::mark_obj` | `<unknown>` |

##### `zero_blocks` (`<unknown>`)

|     % | Samples | Caller                | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 55.9% |      19 | `merge`               | `java.util.HashMap`                                        |
| 23.5% |       8 | `distance`            | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 20.6% |       7 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>` (`<unknown>`)

|     % | Samples | Caller                                   | Location    |
| ----: | ------: | ---------------------------------------- | ----------- |
| 89.3% |      25 | `PSPromotionManager::drain_stacks_depth` | `<unknown>` |
| 10.7% |       3 | `steal_work`                             | `<unknown>` |

##### `Compile::Code_Gen` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      25 | `Compile::Compile` | `<unknown>` |

##### `Compiler::compile_method` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |      19 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      19 | `Compiler::compile_method` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      19 | `Compilation::Compilation` | `<unknown>` |

##### `PlatformMonitor::wait` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 76.5% |      13 | `Monitor::wait`                         | `<unknown>` |
| 23.5% |       4 | `Monitor::wait_without_safepoint_check` | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |      17 | `Compilation::compile_method` | `<unknown>` |

##### `Unsafe_Unpark` (`<unknown>`)

|      % | Samples | Caller   | Location                   |
| -----: | ------: | -------- | -------------------------- |
| 100.0% |      16 | `unpark` | `jdk.internal.misc.Unsafe` |

##### `__psynch_cvsignal` (`<unknown>`)

|      % | Samples | Caller          | Location    |
| -----: | ------: | --------------- | ----------- |
| 100.0% |      14 | `Unsafe_Unpark` | `<unknown>` |

##### `__psynch_mutexwait` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |      14 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |      13 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `PhaseChaitin::Register_Allocate` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |       9 | `Compile::Code_Gen` | `<unknown>` |

##### `PSParallelCompact::fill_region` (`<unknown>`)

|     % | Samples | Caller                                             | Location    |
| ----: | ------: | -------------------------------------------------- | ----------- |
| 75.0% |       6 | `PSParallelCompact::fill_and_update_shadow_region` | `<unknown>` |
| 25.0% |       2 | `PSParallelCompact::fill_and_update_region`        | `<unknown>` |

##### `ParallelCompactData::calc_new_pointer` (`<unknown>`)

|     % | Samples | Caller                                                                                                 | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
| 85.7% |       6 | `void OopOopIterateDispatch<PCAdjustPointerClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>` |
| 14.3% |       1 | `MoveAndUpdateClosure::do_addr`                                                                        | `<unknown>` |

##### `CompilationPolicy::event` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |       7 | `Runtime1::counter_overflow` | `<unknown>` |

##### `Compile::Optimize` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |       7 | `Compile::Compile` | `<unknown>` |

##### `PSParallelCompact::fill_and_update_shadow_region` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |       6 | `UpdateDensePrefixAndCompactionTask::work` | `<unknown>` |

##### `ParMarkBitMap::iterate` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |       6 | `PSParallelCompact::fill_region` | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |       6 | `Compilation::compile_java_method` | `<unknown>` |

##### `CompileBroker::compile_method` (`<unknown>`)

|     % | Samples | Caller                                        | Location    |
| ----: | ------: | --------------------------------------------- | ----------- |
| 83.3% |       5 | `CompilationPolicy::method_back_branch_event` | `<unknown>` |
| 16.7% |       1 | `CompilationPolicy::event`                    | `<unknown>` |
| 16.7% |       1 | `CompileBroker::compile_method`               | `<unknown>` |

##### `Matcher::match` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |       6 | `Compile::Code_Gen` | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |       5 | `Compilation::compile_java_method` | `<unknown>` |

##### `CompilationPolicy::method_back_branch_event` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |       5 | `CompilationPolicy::event` | `<unknown>` |

##### `Matcher::xform` (`<unknown>`)

|      % | Samples | Caller           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |       5 | `Matcher::match` | `<unknown>` |

##### `PhaseCFG::do_global_code_motion` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |       5 | `Compile::Code_Gen` | `<unknown>` |

##### `ParMarkBitMap::live_words_in_range` (`<unknown>`)

|      % | Samples | Caller                                  | Location    |
| -----: | ------: | --------------------------------------- | ----------- |
| 100.0% |       4 | `ParallelCompactData::calc_new_pointer` | `<unknown>` |

##### `Compilation::emit_code_body` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |       4 | `Compilation::compile_java_method` | `<unknown>` |

##### `PSParallelCompact::fill_blocks` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 66.7% |       2 | `ParallelCompactData::calc_new_pointer` | `<unknown>` |
| 33.3% |       1 | `PCAdjustPointerClosure::do_oop`        | `<unknown>` |

##### `ParMarkBitMap::live_words_in_range_helper` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       3 | `ParMarkBitMap::live_words_in_range` | `<unknown>` |

##### `void OopOopIterateBackwardsDispatch<PSPushContentsClosure>::Table::oop_oop_iterate_backwards<ObjArrayKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                                                | Location    |
| -----: | ------: | --------------------------------------------------------------------- | ----------- |
| 100.0% |       3 | `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>` | `<unknown>` |

##### `PSParallelCompact::fill_and_update_region` (`<unknown>`)

|      % | Samples | Caller                                      | Location    |
| -----: | ------: | ------------------------------------------- | ----------- |
| 100.0% |       2 | `ParCompactionManager::drain_region_stacks` | `<unknown>` |

##### `PSParallelCompact::skip_live_words` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |       2 | `PSParallelCompact::fill_region` | `<unknown>` |

##### `PSParallelCompact::update_deferred_object` (`<unknown>`)

|      % | Samples | Caller                                         | Location    |
| -----: | ------: | ---------------------------------------------- | ----------- |
| 100.0% |       2 | `ParCompactionManager::drain_deferred_objects` | `<unknown>` |

##### `ParCompactionManager::drain_deferred_objects` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |       2 | `UpdateDensePrefixAndCompactionTask::work` | `<unknown>` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `run` (`java.util.concurrent.ForkJoinWorkerThread`)

|      % | Samples | Callee      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |   1,449 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee      | Location                            |
| ----: | ------: | ----------- | ----------------------------------- |
| 85.5% |   1,239 | `scan`      | `java.util.concurrent.ForkJoinPool` |
| 14.4% |     209 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee          | Location                                      |
| ----: | ------: | --------------- | --------------------------------------------- |
| 99.6% |   1,234 | `topLevelExec`  | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  0.2% |       3 | `signalWork`    | `java.util.concurrent.ForkJoinPool`           |
|  0.1% |       1 | `casSlotToNull` | `java.util.concurrent.ForkJoinPool$WorkQueue` |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Callee                 | Location                                            |
| ----: | ------: | ---------------------- | --------------------------------------------------- |
| 99.8% |   1,231 | `exec`                 | `java.util.concurrent.RecursiveTask`                |
| 12.8% |     158 | `exec`                 | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |
|  0.6% |       8 | `setDone`              | `java.util.concurrent.ForkJoinTask`                 |
|  0.1% |       1 | `resolve_virtual_call` | `<unknown>`                                         |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Callee   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |   1,234 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

|     % | Samples | Callee            | Location                                                   |
| ----: | ------: | ----------------- | ---------------------------------------------------------- |
| 96.9% |   1,193 | `join`            | `java.util.concurrent.ForkJoinTask`                        |
| 46.5% |     573 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 33.8% |     416 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| 18.1% |     223 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |
|  7.5% |      92 | `combineResults`  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `exec` (`java.util.concurrent.RecursiveTask`)

|      % | Samples | Callee    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |   1,231 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Callee             | Location                                      |
| ----: | ------: | ------------------ | --------------------------------------------- |
| 95.3% |   1,137 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| 23.9% |     285 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |
| 10.1% |     120 | `park`             | `java.util.concurrent.locks.LockSupport`      |

##### `join` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Callee      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |   1,193 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Callee   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |   1,137 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Callee                | Location                                                   |
| -----: | ------: | --------------------- | ---------------------------------------------------------- |
| 100.0% |     573 | `computeDirectly`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  71.2% |     408 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  28.8% |     165 | `collectClusters`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Callee            | Location                                                  |
| -----: | ------: | ----------------- | --------------------------------------------------------- |
| 100.0% |     416 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
| 100.0% |     416 | `vectorSum`       | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|     % | Samples | Callee       | Location                                                  |
| ----: | ------: | ------------ | --------------------------------------------------------- |
| 73.8% |     307 | `accumulate` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|  5.0% |      21 | `get`        | `java.util.ArrayList`                                     |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Callee                           | Location                                                   |
| ----: | ------: | -------------------------------- | ---------------------------------------------------------- |
| 50.5% |     206 | `distance`                       | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  4.2% |      17 | `get`                            | `java.util.ArrayList`                                      |
|  1.7% |       7 | `zero_blocks`                    | `<unknown>`                                                |
|  0.2% |       1 | `counter_overflow Runtime1 stub` | `<unknown>`                                                |

##### `park` (`jdk.internal.misc.Unsafe`)

|     % | Samples | Callee                                                                                                                                                                   | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| 99.4% |     325 | `Unsafe_Park`                                                                                                                                                            | `<unknown>` |
|  0.3% |       1 | `AccessInternal::PostRuntimeDispatch<CardTableBarrierSet::AccessBarrier<548964ull, CardTableBarrierSet>, (AccessInternal::BarrierType)2, 548964ull>::oop_access_barrier` | `<unknown>` |
|  0.3% |       1 | `pthread_jit_write_protect_np`                                                                                                                                           | `<unknown>` |

##### `Unsafe_Park` (`<unknown>`)

|     % | Samples | Callee                         | Location    |
| ----: | ------: | ------------------------------ | ----------- |
| 99.4% |     323 | `Parker::park`                 | `<unknown>` |
|  0.6% |       2 | `pthread_jit_write_protect_np` | `<unknown>` |

##### `invoke` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Callee   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |     325 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `Parker::park` (`<unknown>`)

|     % | Samples | Callee               | Location    |
| ----: | ------: | -------------------- | ----------- |
| 99.7% |     322 | `__psynch_cvwait`    | `<unknown>` |
|  0.3% |       1 | `pthread_testcancel` | `<unknown>` |

##### `park` (`java.util.concurrent.locks.LockSupport`)

|      % | Samples | Callee | Location                   |
| -----: | ------: | ------ | -------------------------- |
| 100.0% |     314 | `park` | `jdk.internal.misc.Unsafe` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee                     | Location                            |
| ----: | ------: | -------------------------- | ----------------------------------- |
| 95.4% |     272 | `doExec`                   | `java.util.concurrent.ForkJoinTask` |
|  1.8% |       5 | `tryCompensate`            | `java.util.concurrent.ForkJoinPool` |
|  0.7% |       2 | `resolve_opt_virtual_call` | `<unknown>`                         |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|     % | Samples | Callee   | Location                            |
| ----: | ------: | -------- | ----------------------------------- |
| 99.6% |     222 | `invoke` | `java.util.concurrent.ForkJoinTask` |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Callee    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |     223 | `average` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Callee                   | Location                                               |
| -----: | ------: | ------------------------ | ------------------------------------------------------ |
| 100.0% |     223 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| 100.0% |     223 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `awaitWork` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee       | Location                                 |
| ----: | ------: | ------------ | ---------------------------------------- |
| 92.8% |     194 | `park`       | `java.util.concurrent.locks.LockSupport` |
|  6.2% |      13 | `parkUntil`  | `java.util.concurrent.locks.LockSupport` |
|  0.5% |       1 | `onSpinWait` | `java.lang.Thread`                       |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|    % | Samples | Callee        | Location           |
| ---: | ------: | ------------- | ------------------ |
| 3.9% |       8 | `zero_blocks` | `<unknown>`        |
| 1.0% |       2 | `doubleValue` | `java.lang.Double` |

##### `Thread::call_run` (`<unknown>`)

|     % | Samples | Callee                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 57.1% |     108 | `WorkerThread::run`             | `<unknown>` |
| 40.7% |      77 | `JavaThread::thread_main_inner` | `<unknown>` |
|  2.1% |       4 | `WatcherThread::run`            | `<unknown>` |

##### `_pthread_start` (`<unknown>`)

|      % | Samples | Callee                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |     189 | `thread_native_entry` | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

|      % | Samples | Callee             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |     189 | `Thread::call_run` | `<unknown>` |

##### `thread_start` (`<unknown>`)

|      % | Samples | Callee           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |     189 | `_pthread_start` | `<unknown>` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Callee                           | Location                           |
| ----: | ------: | -------------------------------- | ---------------------------------- |
| 36.4% |      60 | `computeIfAbsent`                | `java.util.HashMap`                |
| 20.6% |      34 | `add`                            | `java.util.ArrayList`              |
| 11.5% |      19 | `get`                            | `java.util.ArrayList`              |
|  3.0% |       5 | `counter_overflow Runtime1 stub` | `<unknown>`                        |
|  0.6% |       1 | `linkToTargetMethod`             | `java.lang.invoke.Invokers$Holder` |

##### `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x0000007801183d68`)

|      % | Samples | Callee         | Location                                    |
| -----: | ------: | -------------- | ------------------------------------------- |
| 100.0% |     158 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Callee   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |     158 | `invoke` | `java.util.concurrent.ForkJoinTask` |

##### `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`)

|      % | Samples | Callee | Location                                                               |
| -----: | ------: | ------ | ---------------------------------------------------------------------- |
| 100.0% |     158 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x0000007801183d68` |

##### `WorkerThread::run` (`<unknown>`)

|     % | Samples | Callee                                     | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 47.2% |      51 | `ScavengeRootsTask::work`                  | `<unknown>` |
| 41.7% |      45 | `MarkFromRootsTask::work`                  | `<unknown>` |
|  9.3% |      10 | `UpdateDensePrefixAndCompactionTask::work` | `<unknown>` |
|  1.9% |       2 | `PSAdjustTask::work`                       | `<unknown>` |

##### `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Callee                     | Location                               |
| ----: | ------: | -------------------------- | -------------------------------------- |
| 94.6% |      88 | `forEach`                  | `java.util.HashMap`                    |
|  4.3% |       4 | `<init>`                   | `java.util.HashMap`                    |
|  1.1% |       1 | `linkMethodHandleConstant` | `java.lang.invoke.MethodHandleNatives` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Callee           | Location                                                   |
| -----: | ------: | ---------------- | ---------------------------------------------------------- |
| 100.0% |      92 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 100.0% |      92 | `merge`          | `org.renaissance.jdk.concurrent.JavaKMeans`                |

##### `forEach` (`java.util.HashMap`)

|     % | Samples | Callee   | Location                                                               |
| ----: | ------: | -------- | ---------------------------------------------------------------------- |
| 98.9% |      87 | `accept` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x0000007801186d88` |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x0000007801186d88`)

|      % | Samples | Callee           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |      87 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Callee  | Location            |
| -----: | ------: | ------- | ------------------- |
| 100.0% |      87 | `merge` | `java.util.HashMap` |

##### `merge` (`java.util.HashMap`)

|     % | Samples | Callee        | Location                                                               |
| ----: | ------: | ------------- | ---------------------------------------------------------------------- |
| 75.9% |      66 | `apply`       | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x0000007801186fd0` |
| 21.8% |      19 | `zero_blocks` | `<unknown>`                                                            |

##### `JavaThread::thread_main_inner` (`<unknown>`)

|      % | Samples | Callee                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |      77 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|     % | Samples | Callee                                     | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 83.1% |      64 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |
| 16.9% |      13 | `CompileQueue::get`                        | `<unknown>` |

##### `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x0000007801186fd0`)

|      % | Samples | Callee           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |      66 | `lambda$merge$6` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Callee   | Location              |
| ----: | ------: | -------- | --------------------- |
| 62.1% |      41 | `addAll` | `java.util.ArrayList` |
| 37.9% |      25 | `<init>` | `java.util.ArrayList` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

|     % | Samples | Callee                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 67.2% |      43 | `C2Compiler::compile_method`  | `<unknown>` |
| 29.7% |      19 | `Compiler::compile_method`    | `<unknown>` |
|  1.6% |       1 | `CompilationLog::log_compile` | `<unknown>` |
|  1.6% |       1 | `ciEnv::ciEnv`                | `<unknown>` |

##### `copyOf` (`java.util.Arrays`)

|     % | Samples | Callee                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 88.7% |      55 | `arrayof_jint_disjoint_arraycopy` | `<unknown>` |
|  6.5% |       4 | `_new_array_Java`                 | `<unknown>` |

##### `computeIfAbsent` (`java.util.HashMap`)

|     % | Samples | Callee  | Location                                                                              |
| ----: | ------: | ------- | ------------------------------------------------------------------------------------- |
| 16.7% |      10 | `hash`  | `java.util.HashMap`                                                                   |
|  1.7% |       1 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask$$Lambda.0x0000007801186b38` |

##### `get` (`java.util.ArrayList`)

|     % | Samples | Callee        | Location              |
| ----: | ------: | ------------- | --------------------- |
| 82.5% |      47 | `elementData` | `java.util.ArrayList` |
| 17.5% |      10 | `checkIndex`  | `java.util.Objects`   |

##### `arrayof_jint_disjoint_arraycopy` (`<unknown>`)

|     % | Samples | Callee               | Location    |
| ----: | ------: | -------------------- | ----------- |
| 90.9% |      50 | `forward_copy_longs` | `<unknown>` |

##### `ScavengeRootsTask::work` (`<unknown>`)

|      % | Samples | Callee       | Location    |
| -----: | ------: | ------------ | ----------- |
| 100.0% |      51 | `steal_work` | `<unknown>` |

##### `steal_work` (`<unknown>`)

|     % | Samples | Callee                                                                                                    | Location    |
| ----: | ------: | --------------------------------------------------------------------------------------------------------- | ----------- |
| 80.4% |      41 | `PSPromotionManager::drain_stacks_depth`                                                                  | `<unknown>` |
| 11.8% |       6 | `GenericTaskQueueSet<OverflowTaskQueue<ScannerTask, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>::steal_best_of_2` | `<unknown>` |
|  5.9% |       3 | `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>`                                     | `<unknown>` |
|  2.0% |       1 | `TaskTerminator::offer_termination`                                                                       | `<unknown>` |

##### `MarkFromRootsTask::work` (`<unknown>`)

|     % | Samples | Callee                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 97.8% |      44 | `steal_marking_work`                    | `<unknown>` |
|  2.2% |       1 | `Threads::possibly_parallel_threads_do` | `<unknown>` |

##### `steal_marking_work` (`<unknown>`)

|     % | Samples | Callee                                        | Location    |
| ----: | ------: | --------------------------------------------- | ----------- |
| 79.5% |      35 | `ParCompactionManager::follow_marking_stacks` | `<unknown>` |
| 20.5% |       9 | `ParCompactionManager::follow_array`          | `<unknown>` |

##### `launchHarnessClass` (`org.renaissance.core.Launcher`)

|     % | Samples | Callee                      | Location                            |
| ----: | ------: | --------------------------- | ----------------------------------- |
| 95.3% |      41 | `loadAndInvokeHarnessClass` | `org.renaissance.core.Launcher`     |
|  2.3% |       1 | `create`                    | `org.renaissance.core.ModuleLoader` |
|  2.3% |       1 | `createScratchRoot`         | `org.renaissance.core.Launcher`     |

##### `C2Compiler::compile_method` (`<unknown>`)

|      % | Samples | Callee             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      43 | `Compile::Compile` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

|     % | Samples | Callee                                   | Location    |
| ----: | ------: | ---------------------------------------- | ----------- |
| 58.1% |      25 | `Compile::Code_Gen`                      | `<unknown>` |
| 18.6% |       8 | `ParseGenerator::generate`               | `<unknown>` |
| 16.3% |       7 | `Compile::Optimize`                      | `<unknown>` |
|  4.7% |       2 | `CallGenerator::for_inline`              | `<unknown>` |
|  2.3% |       1 | `PhaseRemoveUseless::PhaseRemoveUseless` | `<unknown>` |

##### `PSPromotionManager::drain_stacks_depth` (`<unknown>`)

|     % | Samples | Callee                                                                                                                   | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------ | ----------- |
| 61.0% |      25 | `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>`                                                    | `<unknown>` |
|  4.9% |       2 | `fwd_copy_again`                                                                                                         | `<unknown>` |
|  2.4% |       1 | `void OopOopIterateBackwardsDispatch<PSPushContentsClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` | `<unknown>` |

##### `ParCompactionManager::follow_array` (`<unknown>`)

|     % | Samples | Callee                                                | Location    |
| ----: | ------: | ----------------------------------------------------- | ----------- |
| 97.5% |      39 | `void ParCompactionManager::mark_and_push<narrowOop>` | `<unknown>` |

##### `PSParallelCompact::mark_obj` (`<unknown>`)

|     % | Samples | Callee                         | Location    |
| ----: | ------: | ------------------------------ | ----------- |
| 87.2% |      34 | `ParallelCompactData::add_obj` | `<unknown>` |

##### `void ParCompactionManager::mark_and_push<narrowOop>` (`<unknown>`)

|      % | Samples | Callee                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |      39 | `PSParallelCompact::mark_obj` | `<unknown>` |

##### `ParCompactionManager::follow_marking_stacks` (`<unknown>`)

|      % | Samples | Callee                                              | Location    |
| -----: | ------: | --------------------------------------------------- | ----------- |
| 100.0% |      36 | `ParCompactionManager::publish_and_drain_oop_tasks` | `<unknown>` |

##### `ParCompactionManager::publish_and_drain_oop_tasks` (`<unknown>`)

|     % | Samples | Callee                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 86.1% |      31 | `ParCompactionManager::follow_array` | `<unknown>` |
|  8.3% |       3 | `ClassLoaderData::oops_do`           | `<unknown>` |

##### `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>` (`<unknown>`)

|     % | Samples | Callee                                                                                                                   | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------ | ----------- |
| 10.7% |       3 | `void OopOopIterateBackwardsDispatch<PSPushContentsClosure>::Table::oop_oop_iterate_backwards<ObjArrayKlass, narrowOop>` | `<unknown>` |
|  3.6% |       1 | `YoungGCTracer::should_send_promotion_in_new_plab_event`                                                                 | `<unknown>` |
|  3.6% |       1 | `void OopOopIterateBackwardsDispatch<PSPushContentsClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` | `<unknown>` |

##### `Compile::Code_Gen` (`<unknown>`)

|     % | Samples | Callee                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 36.0% |       9 | `PhaseChaitin::Register_Allocate`    | `<unknown>` |
| 24.0% |       6 | `Matcher::match`                     | `<unknown>` |
| 20.0% |       5 | `PhaseCFG::do_global_code_motion`    | `<unknown>` |
| 12.0% |       3 | `PhaseOutput::Output`                | `<unknown>` |
|  4.0% |       1 | `PhaseBlockLayout::PhaseBlockLayout` | `<unknown>` |

##### `Compiler::compile_method` (`<unknown>`)

|      % | Samples | Callee                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      19 | `Compilation::Compilation` | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

|      % | Samples | Callee                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |      19 | `Compilation::compile_method` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

|     % | Samples | Callee                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 89.5% |      17 | `Compilation::compile_java_method` | `<unknown>` |
| 10.5% |       2 | `ciEnv::register_method`           | `<unknown>` |

##### `PlatformMonitor::wait` (`<unknown>`)

|      % | Samples | Callee            | Location    |
| -----: | ------: | ----------------- | ----------- |
| 100.0% |      17 | `__psynch_cvwait` | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

|     % | Samples | Callee                         | Location    |
| ----: | ------: | ------------------------------ | ----------- |
| 35.3% |       6 | `Compilation::build_hir`       | `<unknown>` |
| 29.4% |       5 | `Compilation::emit_lir`        | `<unknown>` |
| 23.5% |       4 | `Compilation::emit_code_body`  | `<unknown>` |
| 11.8% |       2 | `ciMethod::ensure_method_data` | `<unknown>` |

##### `Unsafe_Unpark` (`<unknown>`)

|     % | Samples | Callee              | Location    |
| ----: | ------: | ------------------- | ----------- |
| 87.5% |      14 | `__psynch_cvsignal` | `<unknown>` |
|  6.3% |       1 | `Parker::unpark`    | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

|      % | Samples | Callee          | Location    |
| -----: | ------: | --------------- | ----------- |
| 100.0% |      13 | `Monitor::wait` | `<unknown>` |

##### `PhaseChaitin::Register_Allocate` (`<unknown>`)

|     % | Samples | Callee                                     | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 22.2% |       2 | `PhaseChaitin::post_allocate_copy_removal` | `<unknown>` |
| 11.1% |       1 | `PhaseAggressiveCoalesce::insert_copies`   | `<unknown>` |
| 11.1% |       1 | `PhaseChaitin::Simplify`                   | `<unknown>` |
| 11.1% |       1 | `PhaseChaitin::build_ifg_physical`         | `<unknown>` |
| 11.1% |       1 | `PhaseChaitin::merge_multidefs`            | `<unknown>` |

##### `PSParallelCompact::fill_region` (`<unknown>`)

|     % | Samples | Callee                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 75.0% |       6 | `ParMarkBitMap::iterate`             | `<unknown>` |
| 25.0% |       2 | `PSParallelCompact::skip_live_words` | `<unknown>` |

##### `ParallelCompactData::calc_new_pointer` (`<unknown>`)

|     % | Samples | Callee                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 57.1% |       4 | `ParMarkBitMap::live_words_in_range` | `<unknown>` |
| 28.6% |       2 | `PSParallelCompact::fill_blocks`     | `<unknown>` |

##### `CompilationPolicy::event` (`<unknown>`)

|     % | Samples | Callee                                        | Location    |
| ----: | ------: | --------------------------------------------- | ----------- |
| 71.4% |       5 | `CompilationPolicy::method_back_branch_event` | `<unknown>` |
| 14.3% |       1 | `CompilationPolicy::call_event`               | `<unknown>` |
| 14.3% |       1 | `CompileBroker::compile_method`               | `<unknown>` |

##### `Compile::Optimize` (`<unknown>`)

|     % | Samples | Callee                                 | Location    |
| ----: | ------: | -------------------------------------- | ----------- |
| 28.6% |       2 | `PhaseMacroExpand::expand_macro_nodes` | `<unknown>` |
| 14.3% |       1 | `Compile::optimize_loops`              | `<unknown>` |
| 14.3% |       1 | `PhaseCCP::do_transform`               | `<unknown>` |
| 14.3% |       1 | `PhaseIdealLoop::optimize`             | `<unknown>` |
| 14.3% |       1 | `PhaseIterGVN::PhaseIterGVN`           | `<unknown>` |

##### `PSParallelCompact::fill_and_update_shadow_region` (`<unknown>`)

|      % | Samples | Callee                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |       6 | `PSParallelCompact::fill_region` | `<unknown>` |

##### `ParMarkBitMap::iterate` (`<unknown>`)

|     % | Samples | Callee                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 83.3% |       5 | `MoveAndUpdateClosure::do_addr` | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|     % | Samples | Callee                      | Location    |
| ----: | ------: | --------------------------- | ----------- |
| 66.7% |       4 | `IR::IR`                    | `<unknown>` |
| 16.7% |       1 | `IR::compute_code`          | `<unknown>` |
| 16.7% |       1 | `IR::eliminate_null_checks` | `<unknown>` |

##### `CompileBroker::compile_method` (`<unknown>`)

|     % | Samples | Callee                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 83.3% |       5 | `DirectivesStack::getMatchingDirective` | `<unknown>` |
| 16.7% |       1 | `CompileBroker::compile_method`         | `<unknown>` |
| 16.7% |       1 | `Method::load_signature_classes`        | `<unknown>` |

##### `Matcher::match` (`<unknown>`)

|     % | Samples | Callee           | Location    |
| ----: | ------: | ---------------- | ----------- |
| 83.3% |       5 | `Matcher::xform` | `<unknown>` |
| 16.7% |       1 | `Node::jvms`     | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

|     % | Samples | Callee                       | Location    |
| ----: | ------: | ---------------------------- | ----------- |
| 80.0% |       4 | `LinearScan::do_linear_scan` | `<unknown>` |
| 20.0% |       1 | `BlockList::iterate_forward` | `<unknown>` |

##### `CompilationPolicy::method_back_branch_event` (`<unknown>`)

|      % | Samples | Callee                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |       5 | `CompileBroker::compile_method` | `<unknown>` |

##### `Matcher::xform` (`<unknown>`)

|     % | Samples | Callee                | Location    |
| ----: | ------: | --------------------- | ----------- |
| 80.0% |       4 | `Matcher::match_tree` | `<unknown>` |
| 20.0% |       1 | `Arena::grow`         | `<unknown>` |

##### `PhaseCFG::do_global_code_motion` (`<unknown>`)

|     % | Samples | Callee                         | Location    |
| ----: | ------: | ------------------------------ | ----------- |
| 80.0% |       4 | `PhaseCFG::global_code_motion` | `<unknown>` |
| 20.0% |       1 | `Arena::Arena`                 | `<unknown>` |

##### `ParMarkBitMap::live_words_in_range` (`<unknown>`)

|     % | Samples | Callee                                      | Location    |
| ----: | ------: | ------------------------------------------- | ----------- |
| 75.0% |       3 | `ParMarkBitMap::live_words_in_range_helper` | `<unknown>` |

##### `Compilation::emit_code_body` (`<unknown>`)

|     % | Samples | Callee                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 75.0% |       3 | `LIR_Assembler::emit_code`      | `<unknown>` |
| 25.0% |       1 | `Compilation::emit_code_epilog` | `<unknown>` |

##### `PSParallelCompact::fill_and_update_region` (`<unknown>`)

|      % | Samples | Callee                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |       2 | `PSParallelCompact::fill_region` | `<unknown>` |

##### `PSParallelCompact::update_deferred_object` (`<unknown>`)

|      % | Samples | Callee                                                                                                 | Location    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
| 100.0% |       2 | `void OopOopIterateDispatch<PCAdjustPointerClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>` |

##### `ParCompactionManager::drain_deferred_objects` (`<unknown>`)

|      % | Samples | Callee                                      | Location    |
| -----: | ------: | ------------------------------------------- | ----------- |
| 100.0% |       2 | `PSParallelCompact::update_deferred_object` | `<unknown>` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

|     % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 11.5% |     194 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitWork` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  2.6% |      43 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  2.3% |      38 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  2.1% |      35 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  1.7% |      29 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  1.7% |      29 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  1.7% |      28 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  1.6% |      27 | `ParallelCompactData::add_obj` ← `PSParallelCompact::mark_obj` ← `void ParCompactionManager::mark_and_push<narrowOop>` ← `ParCompactionManager::follow_array` ← `ParCompactionManager::publish_and_drain_oop_tasks` ← `ParCompactionManager::follow_marking_stacks` ← `steal_marking_work` ← `MarkFromRootsTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  1.6% |      27 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  1.5% |      26 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x0000007801183d68`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`) |
|  1.5% |      26 | `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  1.5% |      25 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  1.4% |      24 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  1.4% |      24 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  1.2% |      20 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  1.2% |      20 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  1.2% |      20 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  1.2% |      20 | `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>` ← `PSPromotionManager::drain_stacks_depth` ← `steal_work` ← `ScavengeRootsTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  0.9% |      16 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x0000007801183d68`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                 |
|  0.9% |      16 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
